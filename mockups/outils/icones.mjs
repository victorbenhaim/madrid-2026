// Extrait les icônes utilisées par les maquettes dans un seul fichier (shared/icones.js).
// Piste A : Phosphor « light » ; piste B : Lucide ; piste C : Phosphor « bold » et « fill ».
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '../..');
const phosphor = (nom, graisse) =>
  path.join(racine, 'node_modules/@phosphor-icons/core/assets', graisse,
    graisse === 'regular' ? `${nom}.svg` : `${nom}-${graisse}.svg`);
const lucide = (nom) => path.join(racine, 'node_modules/lucide-static/icons', `${nom}.svg`);

// nom dans les maquettes → [nom Phosphor, nom Lucide]
const ICONES = {
  aujourdhui: ['sun-horizon', 'sunrise'],
  programme: ['path', 'route'],
  explorer: ['compass', 'compass'],
  resas: ['ticket', 'ticket'],
  conseils: ['lightbulb', 'lightbulb'],
  decollage: ['airplane-takeoff', 'plane-takeoff'],
  atterrissage: ['airplane-landing', 'plane-landing'],
  avion: ['airplane-tilt', 'plane'],
  horloge: ['clock', 'clock'],
  lieu: ['map-pin', 'map-pin'],
  marche: ['person-simple-walk', 'footprints'],
  bus: ['bus', 'bus'],
  taxi: ['taxi', 'car-taxi-front'],
  metro: ['train-simple', 'train-front'],
  diner: ['fork-knife', 'utensils'],
  verre: ['martini', 'martini'],
  averse: ['cloud-rain', 'cloud-drizzle'],
  nuit: ['cloud-moon', 'cloud-moon'],
  rappel: ['bell-simple', 'bell'],
  verifie: ['seal-check', 'badge-check'],
  aconfirmer: ['seal-question', 'badge-help'],
  ouvrir: ['arrow-up-right', 'arrow-up-right'],
  itineraire: ['navigation-arrow', 'navigation'],
  valise: ['suitcase-rolling', 'luggage'],
  cabine: ['backpack', 'backpack'],
  copier: ['copy', 'copy'],
  coche: ['check', 'check'],
  cadenas: ['lock-simple', 'lock'],
  favori: ['heart', 'heart'],
  retour: ['caret-left', 'chevron-left'],
  partager: ['export', 'share'],
  info: ['info', 'info'],
  siege: ['armchair', 'armchair'],
  hotel: ['bed', 'bed-double'],
  carte: ['map-trifold', 'map'],
  sablier: ['hourglass-medium', 'hourglass'],
  plus: ['plus', 'plus'],
};

const nettoyer = (svg) =>
  svg.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();

const sortie = { a: {}, b: {}, c: {}, cPlein: {} };
const manquants = [];
for (const [cle, [nomP, nomL]] of Object.entries(ICONES)) {
  for (const [piste, fichier] of [
    ['a', phosphor(nomP, 'light')],
    ['b', lucide(nomL)],
    ['c', phosphor(nomP, 'bold')],
    ['cPlein', phosphor(nomP, 'fill')],
  ]) {
    try {
      sortie[piste][cle] = nettoyer(await readFile(fichier, 'utf8'));
    } catch {
      manquants.push(`${piste}:${cle} (${path.basename(fichier)})`);
    }
  }
}

const js = `// Généré par outils/icones.mjs. Phosphor (MIT) et Lucide (ISC).\nwindow.ICONES = ${JSON.stringify(sortie)};\n`;
await writeFile(path.join(racine, 'mockups/shared/icones.js'), js);
console.log(`${Object.keys(ICONES).length} icônes × 4 jeux, ${Math.round(js.length / 1024)} Ko`);
if (manquants.length) console.log('Manquantes :', manquants.join(', '));
