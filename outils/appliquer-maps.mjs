// Reporte les fiches Google Maps lues (.recherche/verif/maps.jsonl) dans la recherche (.recherche/*.json).
// - fiche « fermé définitivement » : le lieu est retiré (et listé) ;
// - semaine complète lue : horaires remplacés, source Google Maps datée, statut « verifie » si l'adresse concorde ;
// - lecture partielle ou ambiguë : rien n'est changé, le lieu reste « à confirmer ».
// node outils/appliquer-maps.mjs [--essai]
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const essai = process.argv.includes('--essai');
const JOUR = '2026-12-09';
const CLES = { lunes: 'lun', martes: 'mar', 'miércoles': 'mer', jueves: 'jeu', viernes: 'ven', 'sábado': 'sam', domingo: 'dim' };
const lus = (await readFile(path.join(racine, '.recherche/verif/maps.jsonl'), 'utf8')).split('\n').filter(Boolean).map((l) => JSON.parse(l));
const parId = new Map(lus.map((l) => [l.id, l]));

// « jueves 12:30–16:30, 19:30–0:30 » → ['jeu', '12:30-16:30, 19:30-0:30'] ; « domingo Cerrado » → ['dim', 'fermé'].
function jour(ligne) {
  const m = ligne.match(/^(lunes|martes|miércoles|jueves|viernes|sábado|domingo)\b(?:\s*\([^)]*\))?\s*(.*)$/i);
  if (!m) return null;
  const reste = m[2].replace(/El horario puede variar.*$/i, '').trim();
  let val;
  if (/^Cerrado/i.test(reste)) val = 'fermé';
  else if (/Abierto 24 horas/i.test(reste)) val = '0:00-24:00';
  else {
    const plages = [...reste.matchAll(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/g)].map((p) => `${Number(p[1])}:${p[2]}-${Number(p[3])}:${p[4]}`);
    if (!plages.length) return null;
    val = plages.join(', ');
  }
  return [CLES[m[1].toLowerCase()], val];
}

// L'adresse concorde si le code postal et le numéro de rue de notre fiche se retrouvent sur Google Maps.
function concorde(notre, sienne) {
  if (!sienne) return false;
  const cp = notre.match(/\b28\d{3}\b/)?.[0];
  const num = notre.match(/\b(\d{1,3})\b(?=[^\d]*28\d{3})/)?.[1];
  return Boolean(cp && sienne.includes(cp) && (!num || new RegExp(`\\b${num}\\b`).test(sienne)));
}

const bilan = { verifies: [], fermes: [], partiels: [], adresses: [] };
for (const f of ['tables.json', 'nuit.json', 'shopping.json', 'visites.json']) {
  const p = path.join(racine, '.recherche', f);
  const data = JSON.parse(await readFile(p, 'utf8'));
  const garde = [];
  for (const x of data) {
    const l = parId.get(x.id);
    if (!l || x.statut === 'verifie') { garde.push(x); continue; }
    if (l.ferme) { bilan.fermes.push(`${x.nom} (${l.nom || 'fiche'})`); continue; }
    const jours = Object.fromEntries((l.jours ?? []).map(jour).filter(Boolean));
    const complet = Object.keys(jours).length === 7;
    const ok = complet && !l.fermeTemp && concorde(x.adresse ?? '', l.adresse);
    if (complet && !concorde(x.adresse ?? '', l.adresse)) bilan.adresses.push(`${x.nom} : notre « ${x.adresse} », Maps « ${l.adresse} »`);
    if (!ok) { bilan.partiels.push(`${x.nom} (${Object.keys(jours).length} jours lus${l.fermeTemp ? ', fermé temporairement' : ''}${l.erreur ? `, ${l.erreur}` : ''})`); garde.push(x); continue; }
    const avant = x.horaires;
    x.horaires = { lun: jours.lun, mar: jours.mar, mer: jours.mer, jeu: jours.jeu, ven: jours.ven, sam: jours.sam, dim: jours.dim };
    x.horairesNote = `Horaires de sa fiche Google Maps au 9 décembre 2026${JSON.stringify(avant) !== JSON.stringify(x.horaires) ? ' (ils remplacent ceux d’une source plus ancienne)' : ''}.`;
    x.sources = [{ nom: 'Google Maps, fiche de l’établissement', url: l.url, consulte: JOUR }, ...(x.sources ?? [])];
    x.statut = 'verifie';
    x.aConfirmer = (x.aConfirmer ?? []).filter((a) => !/horaire|ouvert|ferm|adresse/i.test(a));
    bilan.verifies.push(x.nom);
    garde.push(x);
  }
  if (!essai) await writeFile(p, `${JSON.stringify(garde, null, 1)}\n`);
}
console.log(`Vérifiés : ${bilan.verifies.length}\n  ${bilan.verifies.join(', ')}`);
console.log(`Fermés définitivement (retirés) : ${bilan.fermes.length}\n  ${bilan.fermes.join(', ')}`);
console.log(`Restent à confirmer : ${bilan.partiels.length}\n  ${bilan.partiels.join('\n  ')}`);
if (bilan.adresses.length) console.log(`Adresses à regarder :\n  ${bilan.adresses.join('\n  ')}`);
if (essai) console.log('(essai : aucun fichier modifié)');
