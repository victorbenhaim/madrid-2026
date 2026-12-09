// Éprouve le moteur du copilote « Maintenant » (src/lib/copilote.ts) sur des moments réels du séjour.
// Les modules sont chargés par le serveur de dev Vite dans Chromium : le vrai code, sans copie.
// node outils/eprouver-copilote.mjs [--base http://localhost:5321/madrid-2026/]
import { chromium } from 'playwright';

const arg = (nom, defaut) => { const i = process.argv.indexOf(`--${nom}`); return i > -1 ? process.argv[i + 1] : defaut; };
const BASE = arg('base', 'http://localhost:5321/madrid-2026/');
const nav = await chromium.launch();
const page = await nav.newPage();
await page.goto(BASE, { waitUntil: 'load' });

const resultats = await page.evaluate(async (base) => {
  const racine = new URL(base).pathname;
  const { copilote } = await import(`${racine}src/lib/copilote.ts`);
  const { REPERES, NUIT } = await import(`${racine}src/data/reperes.ts`);
  const { PROGRAMME } = await import(`${racine}src/data/programme.ts`);
  const { HOTEL_PAR_DEFAUT } = await import(`${racine}src/data/sejour.ts`);
  const jour = (n) => PROGRAMME.find((j) => j.numero === n);
  const hotel = { lat: HOTEL_PAR_DEFAUT.lat, lon: HOTEL_PAR_DEFAUT.lon };
  const base0 = { reperes: REPERES, nuit: NUIT, hotel, meteo: null, coches: [], position: null };
  const cas = [];
  const essai = (nom, entree, verif) => {
    let r = null; let ok = false; let erreur = null;
    try { r = copilote({ ...base0, ...entree }); ok = verif(r); } catch (e) { erreur = String(e); }
    cas.push({ nom, ok, erreur, resume: r ? JSON.stringify({ type: r.moment.type, etape: r.moment.etape?.id, marche: r.moment.marche, depuis: r.moment.depuis, partirDans: r.moment.partirDans, ouvert: r.moment.ouvertALArrivee, reste: r.moment.resteMinutes, autour: r.moment.autour?.map((a) => `${a.id} ${a.marche}min jusqu'à ${a.jusqua}`), pluie: r.pluie }) : null });
  };
  const j3 = jour(3);
  const almudena = REPERES['catedral-de-la-almudena'];

  // Samedi 19, 12 h 05, à 100 m de la cathédrale : il y est, la Plaza Mayor suit à 12 h 30.
  essai('sur place à 100 m de l’Almudena', { maintenant: new Date('2026-12-19T12:05:00+01:00'), jour: j3, etapes: j3.etapes, coches: ['j3-palais'], position: { lat: almudena.lat + 0.0009, lon: almudena.lon } },
    (r) => r.moment.type === 'sur-place' && r.moment.etape.id === 'j3-almudena' && r.moment.suivante?.id === 'j3-plaza-mayor' && r.moment.resteMinutes === 25);
  // À 300 m, il n'y est pas encore : en route, quelques minutes de marche.
  essai('à 300 m, pas encore sur place', { maintenant: new Date('2026-12-19T12:05:00+01:00'), jour: j3, etapes: j3.etapes, coches: ['j3-palais'], position: { lat: almudena.lat + 0.0027, lon: almudena.lon } },
    (r) => r.moment.type === 'en-route' && r.moment.etape.id === 'j3-almudena' && r.moment.marche >= 3 && r.moment.marche <= 8);
  // Même heure, depuis l'hôtel, cathédrale cochée : en route vers la Plaza Mayor, ouverte, départ dans un quart d'heure environ.
  essai('en route depuis l’hôtel', { maintenant: new Date('2026-12-19T12:05:00+01:00'), jour: j3, etapes: j3.etapes, coches: ['j3-palais', 'j3-almudena'], position: hotel },
    (r) => r.moment.type === 'en-route' && r.moment.etape.id === 'j3-plaza-mayor' && r.moment.depuis === 'toi' && r.moment.marche > 5 && r.moment.marche < 20 && r.moment.partirDans === 25 - r.moment.marche && r.moment.ouvertALArrivee === true);
  // Sans position : la marche se compte depuis l'étape d'avant.
  essai('sans position', { maintenant: new Date('2026-12-19T12:05:00+01:00'), jour: j3, etapes: j3.etapes, coches: ['j3-palais', 'j3-almudena'] },
    (r) => r.moment.type === 'en-route' && r.moment.depuis === 'etape-precedente' && r.moment.marche !== null);
  // En retard : 12 h 40, Plaza Mayor (12 h 30) pas cochée, depuis l'hôtel : départ négatif.
  essai('en retard', { maintenant: new Date('2026-12-19T12:40:00+01:00'), jour: j3, etapes: j3.etapes, coches: ['j3-palais', 'j3-almudena'], position: hotel },
    (r) => r.moment.type === 'en-route' && r.moment.partirDans < 0);
  // Samedi soir 23 h 50, tout coché : les bars et clubs ouverts autour de l'hôtel, LGBT d'abord.
  essai('soirée autour de l’hôtel', { maintenant: new Date('2026-12-19T23:50:00+01:00'), jour: j3, etapes: [], coches: [] },
    (r) => r.moment.type === 'soiree' && r.moment.depuis === 'hotel' && r.moment.autour.length > 0 && r.moment.autour[0].lgbt && r.moment.autour.every((a) => a.marche <= 20));
  // Lundi 21, 16 h 50 : le Templo de Debod (intérieur fermé le lundi, on y va pour les jardins) n'est pas « fermé ».
  const j5 = jour(5);
  essai('extérieur non jugé fermé', { maintenant: new Date('2026-12-21T16:50:00+01:00'), jour: j5, etapes: j5.etapes, coches: ['j5-thyssen', 'j5-dejeuner', 'j5-serrano'], position: hotel },
    (r) => r.moment.type === 'en-route' && r.moment.etape.id === 'j5-debod' && r.moment.ouvertALArrivee === null);
  // Pluie à 70 % à 14 h : signalée à 12 h 05, pas à 9 h.
  const heures = Array.from({ length: 24 }, (_, h) => `2026-12-19T${String(h).padStart(2, '0')}:00`);
  const meteo = { actuel: { temperature: 9, code: 3, jour: true }, horaire: { heures, temperatures: heures.map(() => 9), codes: heures.map(() => 3), pluie: heures.map((_, h) => (h === 14 ? 70 : 10)) }, quotidien: { dates: [], codes: [], max: [], min: [], pluie: [], lever: [], coucher: [] } };
  essai('pluie dans les 3 h', { maintenant: new Date('2026-12-19T12:05:00+01:00'), jour: j3, etapes: j3.etapes, meteo },
    (r) => r.pluie?.heure === '14:00' && r.pluie.probabilite === 70);
  essai('pas de pluie annoncée trop tôt', { maintenant: new Date('2026-12-19T09:05:00+01:00'), jour: j3, etapes: j3.etapes, meteo },
    (r) => r.pluie === null);
  // Retour de Tolède : l'hôtel est à 70 km de la dernière étape située, pas « en retard de 14 h ».
  const j3t = j3.variantes.find((v) => v.id === 'tolede');
  essai('Tolède : pas de marche de 70 km', { maintenant: new Date('2026-12-19T17:00:00+01:00'), jour: j3, etapes: j3t.etapes, coches: ['j3t-atocha', 'j3t-blanca', 'j3t-sefardi', 'j3t-retour'] },
    (r) => r.moment.type === 'en-route' && r.moment.etape.id === 'j3t-pause' && r.moment.marche === null && r.moment.partirDans === null);

  // Le jour du séjour : avant 5 h, la nuit appartient à la veille (sauf le 22, qui commence à 4 h 15).
  const { phase } = await import(`${racine}src/lib/temps.ts`);
  const essaiJour = (nom, iso, attendu) => {
    const p = phase(new Date(iso)); const obtenu = p.nom === 'pendant' ? p.jour : p.nom;
    cas.push({ nom, ok: obtenu === attendu, erreur: null, resume: `jour obtenu : ${obtenu}, attendu : ${attendu}` });
  };
  essaiJour('1 h du matin à la YASS : encore le 18', '2026-12-19T01:00:00+01:00', 2);
  essaiJour('5 h 30 : le 19 commence', '2026-12-19T05:30:00+01:00', 3);
  essaiJour('le 17 à 2 h : premier jour, pas avant', '2026-12-17T02:00:00+01:00', 1);
  essaiJour('le 22 à 4 h 30 : jour du départ', '2026-12-22T04:30:00+01:00', 6);
  // Le 22 à 4 h 30 (journée qui commence avant 5 h) : en route vers le taxi de 5 h, pas vers le lendemain.
  const j6 = jour(6);
  essai('le matin du départ', { maintenant: new Date('2026-12-22T04:30:00+01:00'), jour: j6, etapes: j6.etapes, coches: ['j6-reveil'], position: hotel },
    (r) => r.moment.type === 'en-route' && r.moment.etape.id === 'j6-taxi');
  return cas;
}, BASE);

let echecs = 0;
for (const c of resultats) {
  console.log(`${c.ok ? 'OK    ' : 'ÉCHEC '} ${c.nom}${c.erreur ? ` (${c.erreur})` : ''}\n        ${c.resume}`);
  if (!c.ok) echecs++;
}
await nav.close();
console.log(echecs ? `\n${echecs} échec(s).` : '\nLe copilote répond juste.');
process.exit(echecs ? 1 : 0);
