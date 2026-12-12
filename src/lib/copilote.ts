// Le copilote « Maintenant » : avec l'heure, la position (si Victor la partage) et la journée choisie,
// une seule réponse à « je fais quoi, là ? ». Fonction pure ; éprouvée par outils/eprouver-copilote.mjs.
//
// - sur place : Victor est à moins de 150 m d'une étape du jour qui a commencé (ou commence dans 20 min)
//   et n'est pas finie (elle dure jusqu'au début de la suivante) ;
// - en route : la prochaine étape, le temps de marche depuis lui (ou depuis l'étape d'avant), l'heure de départ,
//   et si le lieu sera ouvert à son arrivée ;
// - le soir, la journée finie : les bars et clubs vérifiés ouverts à moins de 20 min à pied ;
// - et, à côté, la pluie si elle est probable dans les trois heures.
import type { Etape, Horaires, Jour } from '../data/types';
import type { Repere } from '../data/reperes';
import type { Meteo } from './meteo';
import { instantEtape } from './programme';
import { metres, minutesAPied } from './distances';
import { ouvertA } from './horaires';
import { morceaux, dateLocale } from './temps';

export interface Point { lat: number; lon: number }
export interface LieuNuit { id: string; nom: string; lat: number; lon: number; horaires: Horaires; lgbt: boolean }

export interface EntreeCopilote {
  maintenant: Date;
  jour: Jour;
  /** Les étapes du programme choisi, dans l'ordre de Victor, ajouts compris. */
  etapes: Etape[];
  coches: string[];
  /** Position récente de Victor, ou null s'il ne la partage pas. */
  position: Point | null;
  reperes: Record<string, Repere>;
  hotel: Point | null;
  nuit: LieuNuit[];
  meteo: Meteo | null;
}

export type Moment =
  | { type: 'sur-place'; etape: Etape; repere: Repere; suivante: Etape | null; resteMinutes: number | null }
  | {
    type: 'en-route'; etape: Etape; repere: Repere | null; heure: Date;
    /** Minutes de marche estimées, et depuis où (lui, ou l'étape d'avant faute de position). */
    marche: number | null; depuis: 'toi' | 'etape-precedente' | null;
    /** Minutes avant de devoir partir (négatif : en retard). */
    partirDans: number | null; ouvertALArrivee: boolean | null;
  }
  | { type: 'soiree'; depuis: 'toi' | 'hotel'; autour: { id: string; nom: string; marche: number; jusqua: string | null; lgbt: boolean }[] }
  | { type: 'fini' };

export interface Copilote { moment: Moment; pluie: { heure: string; probabilite: number } | null }

const PRES_M = 150;
const MIN = 60000;
/** Au-delà, on ne marche plus : métro, taxi ou train (Tolède est à 70 km). Pas d'heure de départ inventée. */
const MARCHE_MAX = 45;

/** Où se trouve une étape : son lieu, son événement, ou l'hôtel pour « Pause à l'hôtel ». */
function ouEst(e: Etape, reperes: Record<string, Repere>, hotel: Point | null): { point: Point; repere: Repere | null } | null {
  const r = (e.lieuId && reperes[e.lieuId]) || (e.evenementId && reperes[e.evenementId]) || null;
  if (r) return { point: r, repere: r };
  if (hotel && /h[ôo]tel/i.test(e.titre)) return { point: hotel, repere: null };
  return null;
}

/** Jour de la semaine (0 = dimanche) et minute du jour à Madrid, pour un instant donné. */
function aMadrid(d: Date): { jourSemaine: number; minute: number } {
  const m = morceaux(d);
  return { jourSemaine: new Date(Date.UTC(m.annee, m.mois - 1, m.jour, 12)).getUTCDay(), minute: m.heure * 60 + m.minute };
}

const CLES = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'] as const;
const enMinutes = (hhmm: string) => { const [h = '0', m = '0'] = hhmm.trim().split(':'); return Number(h) * 60 + Number(m); };

/** L'heure de fermeture de la plage en cours (« 3:30 »), en tenant compte des nuits qui passent minuit. */
function fermeture(h: Horaires, d: Date): string | null {
  const { jourSemaine, minute } = aMadrid(d);
  const essayer = (plages: string | null | undefined, decalage: number) => {
    if (!plages || /^ferm/i.test(plages.trim())) return null;
    for (const p of plages.split(',')) {
      const [a, b] = p.split('-');
      if (!a || !b) continue;
      const debut = enMinutes(a);
      let fin = enMinutes(b);
      if (fin <= debut) fin += 1440;
      const t = minute + decalage;
      if (debut <= t && t < fin) return b.trim();
    }
    return null;
  };
  return essayer(h[CLES[jourSemaine]!], 0) ?? essayer(h[CLES[(jourSemaine + 6) % 7]!], 1440);
}

/** La pluie dans les trois heures, si sa probabilité atteint 50 %. */
function pluieProche(meteo: Meteo | null, maintenant: Date): Copilote['pluie'] {
  if (!meteo) return null;
  const m = morceaux(maintenant);
  const cle = `${dateLocale(maintenant)}T${String(m.heure).padStart(2, '0')}:00`;
  const i = meteo.horaire.heures.indexOf(cle);
  if (i < 0) return null;
  for (let k = i; k <= i + 3 && k < meteo.horaire.heures.length; k++) {
    const p = meteo.horaire.pluie[k];
    if (p !== null && p !== undefined && p >= 50) return { heure: meteo.horaire.heures[k]!.slice(11, 16), probabilite: p };
  }
  return null;
}

export function copilote(e: EntreeCopilote): Copilote {
  const n = e.maintenant.getTime();
  const pluie = pluieProche(e.meteo, e.maintenant);
  const restantes = e.etapes.filter((x) => !e.coches.includes(x.id));
  const quand = (x: Etape) => instantEtape(e.jour, x).getTime();
  const suivanteDe = (x: Etape) => e.etapes.slice(e.etapes.indexOf(x) + 1).find((s) => !e.coches.includes(s.id)) ?? null;
  // Une étape dure jusqu'au début de l'étape suivante (au moins 30 min) ; la dernière, jusqu'au bout de la nuit.
  // Repasser le soir devant une étape sautée le matin n'est donc pas « Tu y es ».
  const debuts = e.etapes.map(quand).sort((a, b) => a - b);
  const finDe = (x: Etape) => {
    const apres = debuts.find((d) => d > quand(x));
    return apres === undefined ? Infinity : Math.max(quand(x) + 30 * MIN, apres);
  };

  // 1. Sur place : à moins de 150 m d'une étape non cochée, commencée (ou qui commence dans 20 min) et pas finie.
  if (e.position) {
    for (const x of restantes) {
      const ou = ouEst(x, e.reperes, e.hotel);
      if (!ou?.repere || n < quand(x) - 20 * MIN || n >= finDe(x)) continue;
      if (metres(e.position, ou.point) > PRES_M) continue;
      const suivante = suivanteDe(x);
      return { pluie, moment: { type: 'sur-place', etape: x, repere: ou.repere, suivante, resteMinutes: suivante ? Math.round((quand(suivante) - n) / MIN) : null } };
    }
  }

  // 2. En route vers la prochaine étape (la première non cochée qui n'a pas commencé depuis plus de 30 min).
  const prochaine = restantes.find((x) => quand(x) + 30 * MIN >= n) ?? null;
  if (prochaine) {
    const ou = ouEst(prochaine, e.reperes, e.hotel);
    let marche: number | null = null;
    let depuis: 'toi' | 'etape-precedente' | null = null;
    if (ou && e.position) {
      marche = minutesAPied(metres(e.position, ou.point));
      depuis = 'toi';
    } else if (ou) {
      const avant = e.etapes.slice(0, e.etapes.indexOf(prochaine)).reverse().map((x) => ouEst(x, e.reperes, e.hotel)).find(Boolean);
      if (avant) { marche = minutesAPied(metres(avant.point, ou.point)); depuis = 'etape-precedente'; }
    }
    if (marche !== null && marche > MARCHE_MAX) { marche = null; depuis = null; }
    const t = quand(prochaine);
    const partirDans = marche !== null ? Math.round((t - n) / MIN) - marche : null;
    // Ouvert à l'arrivée : à l'heure de l'étape, ou maintenant + la marche si Victor est déjà en retard.
    const arrivee = new Date(Math.max(t, n + (marche ?? 0) * MIN));
    const { jourSemaine, minute } = aMadrid(arrivee);
    const ouvertALArrivee = ou?.repere?.horaires && !prochaine.exterieur ? ouvertA(ou.repere.horaires, jourSemaine, minute) : null;
    return { pluie, moment: { type: 'en-route', etape: prochaine, repere: ou?.repere ?? null, heure: new Date(t), marche, depuis, partirDans, ouvertALArrivee } };
  }

  // 3. La journée est finie. Le soir (21 h à 5 h) : les bars et clubs vérifiés ouverts à moins de 20 min à pied.
  const { jourSemaine, minute } = aMadrid(e.maintenant);
  const heure = Math.floor(minute / 60);
  const depuisPoint = e.position ?? e.hotel;
  if (depuisPoint && (heure >= 21 || heure < 5)) {
    const autour = e.nuit
      .filter((l) => ouvertA(l.horaires, jourSemaine, minute))
      .map((l) => ({ id: l.id, nom: l.nom, marche: minutesAPied(metres(depuisPoint, l)), jusqua: fermeture(l.horaires, e.maintenant), lgbt: l.lgbt }))
      .filter((l) => l.marche <= 20)
      .sort((a, b) => Number(b.lgbt) - Number(a.lgbt) || a.marche - b.marche)
      .slice(0, 4);
    return { pluie, moment: { type: 'soiree', depuis: e.position ? 'toi' : 'hotel', autour } };
  }
  return { pluie, moment: { type: 'fini' } };
}
