// Récupère les polices Google utilisées par les maquettes et les héberge dans le dépôt
// (hors ligne, aucune requête vers Google au moment d'afficher).
// Règle : une adresse = un fichier, même si plusieurs graisses la partagent (polices variables).
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const DOSSIER = path.resolve(import.meta.dirname, '../shared/fonts');
const NAVIGATEUR =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const FAMILLES = [
  'Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900',
  'Jost:wght@300..700',
  'Archivo:wdth,wght@62..125,100..900',
];

const url = `https://fonts.googleapis.com/css2?${FAMILLES.map((f) => `family=${f}`).join('&')}&display=swap`;
const css = await (await fetch(url, { headers: { 'User-Agent': NAVIGATEUR } })).text();

// Chaque bloc est précédé de son sous-ensemble en commentaire : on ne garde que « latin ».
const blocs = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*{[^}]+})/g)]
  .filter(([, sousEnsemble]) => sousEnsemble === 'latin')
  .map(([, , bloc]) => bloc);

await mkdir(DOSSIER, { recursive: true });
const fichiers = new Map();
const sortie = [];

for (const bloc of blocs) {
  const adresse = bloc.match(/url\((https:[^)]+)\)/)[1];
  const famille = bloc.match(/font-family:\s*'([^']+)'/)[1];
  const style = bloc.match(/font-style:\s*(\w+)/)[1];
  if (!fichiers.has(adresse)) {
    const octets = Buffer.from(await (await fetch(adresse)).arrayBuffer());
    const nom = `${famille.toLowerCase().replace(/\s+/g, '-')}-${style}-${createHash('md5').update(adresse).digest('hex').slice(0, 6)}.woff2`;
    await writeFile(path.join(DOSSIER, nom), octets);
    fichiers.set(adresse, { nom, taille: octets.length });
  }
  sortie.push(bloc.replace(/url\([^)]+\)/, `url('./${fichiers.get(adresse).nom}')`));
}

await writeFile(path.join(DOSSIER, 'polices.css'), `${sortie.join('\n')}\n`);
for (const { nom, taille } of fichiers.values()) console.log(nom, `${Math.round(taille / 1024)} Ko`);
console.log(`${blocs.length} règles @font-face, ${fichiers.size} fichiers`);
