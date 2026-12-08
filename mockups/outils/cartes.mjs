// Fabrique les fonds de carte des maquettes à partir de vraies données :
//  - le trajet du vol TLV → MAD sur les côtes de Natural Earth (paquet world-atlas) ;
//  - le plan du centre de Madrid (OpenStreetMap, © les contributeurs d'OpenStreetMap, ODbL),
//    téléchargé une fois dans .brut/osm/centre.json ;
//  - les lieux et l'itinéraire à pied décrits dans shared/data/points.json (s'il existe).
// Sortie : shared/data/cartes.js (window.CARTES), géométrie seule ; chaque piste la colore en CSS.
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { geoMercator, geoOrthographic, geoPath, geoInterpolate } from 'd3-geo';
import { feature } from 'topojson-client';

const racine = path.resolve(import.meta.dirname, '../..');
const lire = async (f) => JSON.parse(await readFile(path.join(racine, f), 'utf8'));

// ---------- 1. Le vol ----------
const AEROPORTS = { TLV: [34.8854, 32.0094], MAD: [-3.5668, 40.4936] }; // [lon, lat]
const monde = await lire('node_modules/world-atlas/land-50m.json');
const terres = feature(monde, monde.objects.land);
const [LV, HV] = [400, 220];
const projVol = geoOrthographic()
  .rotate([-15.5, -37.5])
  .scale(560)
  .translate([LV / 2, HV / 2 + 18])
  .clipExtent([[-4, -4], [LV + 4, HV + 4]]);
const cheminVol = geoPath(projVol).digits(1);
const arc = { type: 'LineString', coordinates: [] };
const interp = geoInterpolate(AEROPORTS.TLV, AEROPORTS.MAD);
for (let i = 0; i <= 64; i += 1) arc.coordinates.push(interp(i / 64));
const vol = {
  vb: [LV, HV],
  terres: cheminVol(terres),
  arc: cheminVol(arc),
  tlv: projVol(AEROPORTS.TLV).map((n) => +n.toFixed(1)),
  mad: projVol(AEROPORTS.MAD).map((n) => +n.toFixed(1)),
};

// ---------- 2. Le centre de Madrid ----------
const osm = await lire('.brut/osm/centre.json');
const [S, O, N, E] = [40.412, -3.712, 40.43, -3.69];
const LP = 1000;
// MultiPoint plutôt que Polygon : un anneau mal orienté couvrirait toute la Terre.
const projPlan = geoMercator().fitWidth(LP, { type: 'MultiPoint', coordinates: [[O, S], [E, N]] });
const HP = Math.round(projPlan([E, S])[1]);
const ligne = (pts) => {
  let d = '';
  pts.forEach(({ lon, lat }, i) => {
    const [x, y] = projPlan([lon, lat]);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return d;
};
const CLASSES = {
  majeures: ['trunk', 'primary', 'secondary', 'primary_link', 'secondary_link'],
  voies: ['tertiary', 'tertiary_link', 'residential', 'unclassified', 'living_street'],
  pietonnes: ['pedestrian'],
  service: ['service'],
  sentiers: ['footway'],
};
const plan = { vb: [LP, HP], majeures: '', voies: '', pietonnes: '', service: '', sentiers: '', batiments: '', parcs: '', places: '' };
for (const el of osm.elements) {
  const t = el.tags ?? {};
  if (!el.geometry) continue;
  if (t.building) plan.batiments += `${ligne(el.geometry)}Z`;
  else if (t.leisure === 'park') plan.parcs += `${ligne(el.geometry)}Z`;
  else if (t.place === 'square' || (t.highway === 'pedestrian' && t.area === 'yes')) plan.places += `${ligne(el.geometry)}Z`;
  else if (t.highway) {
    if (t.highway === 'footway' && ['sidewalk', 'crossing', 'traffic_island'].includes(t.footway)) continue;
    const cls = Object.entries(CLASSES).find(([, liste]) => liste.includes(t.highway))?.[0];
    if (cls) plan[cls] += ligne(el.geometry);
  }
}

// ---------- 3. Les lieux et l'itinéraire ----------
const fichierPoints = path.join(racine, 'mockups/shared/data/points.json');
if (existsSync(fichierPoints)) {
  const { lieux = {}, trajets = {} } = JSON.parse(await readFile(fichierPoints, 'utf8'));
  plan.lieux = Object.fromEntries(Object.entries(lieux).map(([cle, { lon, lat }]) =>
    [cle, projPlan([lon, lat]).map((n) => +n.toFixed(1))]));
  plan.trajets = Object.fromEntries(Object.entries(trajets).map(([cle, { coordonnees }]) =>
    [cle, ligne(coordonnees.map(([lon, lat]) => ({ lon, lat })))]));
  // Le point au milieu du trajet (en distance), pour y poser la durée à pied.
  plan.milieux = Object.fromEntries(Object.entries(trajets).map(([cle, { coordonnees }]) => {
    const pts = coordonnees.map((c) => projPlan(c));
    const longueurs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let reste = longueurs.reduce((a, b) => a + b, 0) / 2;
    for (let i = 0; i < longueurs.length; i += 1) {
      if (reste <= longueurs[i]) {
        const t = reste / longueurs[i];
        return [cle, [pts[i][0] + t * (pts[i + 1][0] - pts[i][0]), pts[i][1] + t * (pts[i + 1][1] - pts[i][1])].map((n) => +n.toFixed(1))];
      }
      reste -= longueurs[i];
    }
    return [cle, pts.at(-1)];
  }));
}

// Les bâtiments pèsent lourd : fichier à part, chargé seulement par la piste qui les dessine.
const { batiments } = plan;
delete plan.batiments;
await writeFile(path.join(racine, 'mockups/shared/data/batiments.js'),
  `// Généré par outils/cartes.mjs. © les contributeurs d'OpenStreetMap (ODbL).\nwindow.BATIMENTS = ${JSON.stringify(batiments)};\n`);
const js = `// Généré par outils/cartes.mjs. Côtes : Natural Earth (domaine public). Plan : © les contributeurs d'OpenStreetMap (ODbL).\nwindow.CARTES = ${JSON.stringify({ vol, plan })};\n`;
await writeFile(path.join(racine, 'mockups/shared/data/cartes.js'), js);
console.log(`cartes.js : ${Math.round(js.length / 1024)} Ko (vol ${Math.round(vol.terres.length / 1024)} Ko, bâtiments à part ${Math.round(batiments.length / 1024)} Ko)`);
console.log('TLV', vol.tlv, 'MAD', vol.mad, 'plan', plan.vb, plan.lieux ?? '(pas encore de lieux)');
