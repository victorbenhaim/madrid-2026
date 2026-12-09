// Contrôle de tous les programmes (le prévu et ses variantes) : chaque lieu existe et est ouvert à l'heure
// de l'étape, chaque événement a lieu ce jour-là, les heures se suivent, les identifiants sont uniques.
// node outils/controle-programme.mjs   (code de sortie 1 s'il y a un problème)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PROGRAMME } from '../src/data/programme.ts';
import { ouvertA } from '../src/lib/horaires.ts';

const racine = path.resolve(import.meta.dirname, '..');
const tableau = async (f) => {
  const s = await readFile(path.join(racine, 'src/data', f), 'utf8');
  return JSON.parse(s.slice(s.indexOf('= [') + 2, s.lastIndexOf(']') + 1));
};
const LIEUX = new Map((await tableau('lieux.ts')).map((l) => [l.id, l]));
const AGENDA = new Map((await tableau('agenda.ts')).map((e) => [e.id, e]));

const problemes = [];
const avertissements = [];
let etapesVues = 0;
for (const jour of PROGRAMME) {
  const programmes = [{ id: 'prevu', nom: jour.nomPrevu ?? 'prévu', etapes: jour.etapes }, ...(jour.variantes ?? [])];
  if (new Set(programmes.map((p) => p.id)).size !== programmes.length) problemes.push(`J${jour.numero} : deux programmes portent le même id`);
  for (const p of programmes) {
    const ou = `J${jour.numero} « ${p.nom} »`;
    if (new Set(p.etapes.map((e) => e.id)).size !== p.etapes.length) problemes.push(`${ou} : identifiants d'étape en double`);
    let avant = -1;
    for (const e of p.etapes) {
      etapesVues++;
      if (e.fuseau) continue; // heure d'Israël (vols)
      const [hh, mm] = e.heure.split(':').map(Number);
      const lendemain = hh < 5 && !jour.debutTot;
      const minute = (lendemain ? hh + 24 : hh) * 60 + mm;
      if (minute < avant) problemes.push(`${ou} : ${e.heure} « ${e.titre} » arrive avant l'étape précédente`);
      avant = minute;
      const [a, m, j] = jour.date.split('-').map(Number);
      const date = new Date(Date.UTC(a, m - 1, j + (lendemain ? 1 : 0), 12));
      if (e.lieuId) {
        const l = LIEUX.get(e.lieuId);
        if (!l) { problemes.push(`${ou} : lieu inconnu ${e.lieuId}`); continue; }
        const ouvert = ouvertA(l.horaires, date.getUTCDay(), (hh % 24) * 60 + mm);
        if (ouvert === false && e.exterieur) avertissements.push(`${ou} : ${e.heure} ${l.nom} fermé, mais on y va pour l'extérieur`);
        else if (ouvert === false) problemes.push(`${ou} : ${e.heure} « ${e.titre} », ${l.nom} est fermé à cette heure`);
        if (ouvert === null) avertissements.push(`${ou} : ${e.heure} ${l.nom} sans horaires (${l.statut})`);
        else if (l.statut !== 'verifie') avertissements.push(`${ou} : ${l.nom} encore « à confirmer »`);
      }
      if (e.evenementId) {
        const ev = AGENDA.get(e.evenementId);
        if (!ev) { problemes.push(`${ou} : événement inconnu ${e.evenementId}`); continue; }
        const d = jour.date;
        const ceJour = ev.date ? ev.date === d : (!ev.du || ev.du <= d) && (!ev.au || d <= ev.au);
        if (!ceJour) problemes.push(`${ou} : « ${ev.titre} » n'a pas lieu le ${d}`);
      }
    }
  }
}
console.log(`${PROGRAMME.length} jours, ${etapesVues} étapes contrôlées.`);
if (avertissements.length) console.log(`À savoir (${avertissements.length}) :\n  ${avertissements.join('\n  ')}`);
if (problemes.length) { console.log(`PROBLÈMES (${problemes.length}) :\n  ${problemes.join('\n  ')}`); process.exit(1); }
console.log('Aucun problème.');
