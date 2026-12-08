// Transforme la recherche (.recherche/*.json, sources et dates comprises) en fichiers typés de l'app :
// src/data/lieux.ts, src/data/agenda.ts, src/data/pratique.ts. À relancer après chaque passe de vérification.
// node outils/donnees.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const lire = async (f) => JSON.parse(await readFile(path.join(racine, '.recherche', f), 'utf8'));
const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const CATEGORIES = new Set(['restaurant', 'tapas', 'cafe', 'bar', 'lgbt', 'soiree', 'shopping', 'visite']);
const problemes = [];

function lieu(x, fichier) {
  const cats = (x.categories ?? []).filter((c) => CATEGORIES.has(c));
  if (!cats.length) problemes.push(`${fichier}:${x.id} sans catégorie valide`);
  if (typeof x.lat !== 'number' || typeof x.lon !== 'number') problemes.push(`${fichier}:${x.id} sans coordonnées`);
  if (!x.sources?.length) problemes.push(`${fichier}:${x.id} sans source`);
  const horaires = x.horaires ? Object.fromEntries(JOURS.map((j) => [j, x.horaires[j] ?? null])) : null;
  return {
    id: x.id, nom: x.nom, categories: cats, quartier: x.quartier ?? '', adresse: x.adresse ?? '',
    lat: x.lat, lon: x.lon, pourquoi: x.pourquoi ?? '', aFaire: x.aFaire ?? [], horaires,
    horairesNote: x.horairesNote ?? null, bonHoraire: x.bonHoraire ?? null, prix: x.prix ?? null, site: x.site ?? null,
    sources: (x.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-08' })),
    statut: x.statut === 'verifie' ? 'verifie' : 'a-confirmer', aConfirmer: x.aConfirmer ?? [], pertinence: x.pertinence ?? 3,
  };
}

// Le même lieu trouvé par deux recherches : on garde une fiche et on réunit les catégories.
const ALIAS = { 'azotea-circulo-bellas-artes': 'azotea-circulo-de-bellas-artes' };
const lieux = [];
const vus = new Set();
const enAttente = [];
for (const f of ['tables.json', 'nuit.json', 'shopping.json', 'visites.json']) {
  for (const x of await lire(f)) {
    if (ALIAS[x.id]) { enAttente.push(x); continue; }
    if (vus.has(x.id)) { problemes.push(`${f}:${x.id} en double`); continue; }
    vus.add(x.id);
    lieux.push(lieu(x, f));
  }
}
for (const x of enAttente) {
  const garde = lieux.find((l) => l.id === ALIAS[x.id]);
  if (garde) garde.categories = [...new Set([...garde.categories, ...(x.categories ?? []).filter((c) => CATEGORIES.has(c))])];
}
lieux.sort((a, b) => b.pertinence - a.pertinence || a.nom.localeCompare(b.nom, 'fr'));

const agenda = (await lire('agenda.json')).map((x) => ({
  id: x.id, titre: x.titre, date: x.date ?? null, du: x.du ?? null, au: x.au ?? null, heure: x.heure ?? null,
  lieu: x.lieu, adresse: x.adresse ?? null, lat: x.lat ?? null, lon: x.lon ?? null, prixAPartirDe: x.prixAPartirDe ?? null,
  billetterie: x.billetterie ?? null, description: x.description ?? '',
  sources: (x.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-08' })),
  statut: x.statut === 'verifie' ? 'verifie' : 'a-confirmer', aConfirmer: x.aConfirmer ?? [], pertinence: x.pertinence ?? 3,
}));

const pratique = await lire('pratique.json');

const entete = (quoi) => `// ${quoi} : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :\n// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.\n`;
await writeFile(path.join(racine, 'src/data/lieux.ts'), `${entete('Lieux')}import type { Lieu } from './types';\n\nexport const LIEUX: Lieu[] = ${JSON.stringify(lieux, null, 1)};\n\nexport const lieuParId = (id: string) => LIEUX.find((l) => l.id === id);\n`);
await writeFile(path.join(racine, 'src/data/agenda.ts'), `${entete('Agenda')}import type { Evenement } from './types';\n\nexport const AGENDA: Evenement[] = ${JSON.stringify(agenda, null, 1)};\n\nexport const evenementParId = (id: string) => AGENDA.find((e) => e.id === id);\n`);
await writeFile(path.join(racine, 'src/data/pratique.ts'), `${entete('Infos pratiques')}import type { Source, Statut } from './types';\n\nexport interface Fait { fait: string; sources: Source[]; statut: Statut }\n\nexport const PRATIQUE: Record<string, Fait[]> = ${JSON.stringify(pratique, null, 1)};\n`);

// Repères légers pour l'écran « Aujourd'hui » : seulement les lieux et événements cités dans le programme.
const programme = await readFile(path.join(racine, 'src/data/programme.ts'), 'utf8');
const cites = new Set([...programme.matchAll(/(?:lieuId|evenementId): '([^']+)'/g)].map((m) => m[1]));
const reperes = {};
for (const l of lieux) if (cites.has(l.id)) reperes[l.id] = { lat: l.lat, lon: l.lon, nom: l.nom, adresse: l.adresse };
for (const e of agenda) if (cites.has(e.id) && e.lat != null) reperes[e.id] = { lat: e.lat, lon: e.lon, nom: e.lieu, adresse: e.adresse ?? 'Madrid' };
const manquants = [...cites].filter((id) => !reperes[id]);
if (manquants.length) problemes.push(`programme : repères introuvables ${manquants.join(', ')}`);
await writeFile(path.join(racine, 'src/data/reperes.ts'), `${entete('Repères du programme')}export const REPERES: Record<string, { lat: number; lon: number; nom: string; adresse: string }> = ${JSON.stringify(reperes, null, 1)};\n`);

const compte = (cat) => lieux.filter((l) => l.categories.includes(cat)).length;
console.log(`${lieux.length} lieux (${lieux.filter((l) => l.statut === 'verifie').length} vérifiés) :`,
  ['restaurant', 'tapas', 'cafe', 'bar', 'lgbt', 'soiree', 'shopping', 'visite'].map((c) => `${c} ${compte(c)}`).join(', '));
console.log(`${agenda.length} événements (${agenda.filter((e) => e.statut === 'verifie').length} vérifiés)`);
if (problemes.length) console.log('À regarder :', problemes.join(' | '));
