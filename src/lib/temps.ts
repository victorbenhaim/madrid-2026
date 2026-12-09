// Le temps du voyage : quel jour on est, combien de temps avant le vol, et l'heure en français.
// Les formateurs Intl sont créés une fois (en créer à chaque rendu fige l'écran sur iPhone).
import { JOURS_DU_SEJOUR, FUSEAU_MADRID, FUSEAU_ISRAEL, VOLS } from '../data/sejour';
import { PROGRAMME } from '../data/programme';

const formateurs = new Map<string, Intl.DateTimeFormat>();
function formateur(fuseau: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const cle = fuseau + JSON.stringify(options);
  let f = formateurs.get(cle);
  if (!f) {
    f = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, ...options });
    formateurs.set(cle, f);
  }
  return f;
}

/** Les morceaux d'une date dans un fuseau, en nombres (jamais via Number(« 01 h »)). */
export function morceaux(date: Date, fuseau = FUSEAU_MADRID) {
  const p = formateur(fuseau, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(date);
  const val = (type: string) => Number(p.find((x) => x.type === type)?.value ?? 0);
  return { annee: val('year'), mois: val('month'), jour: val('day'), heure: val('hour') % 24, minute: val('minute') };
}

/** AAAA-MM-JJ dans un fuseau. */
export function dateLocale(date: Date, fuseau = FUSEAU_MADRID): string {
  const m = morceaux(date, fuseau);
  return `${m.annee}-${String(m.mois).padStart(2, '0')}-${String(m.jour).padStart(2, '0')}`;
}

/** « 16:05 » → « 16 h 05 » (espaces insécables). */
export function heureFr(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  return `${h} h ${String(m).padStart(2, '0')}`;
}

/** Heure d'un instant dans un fuseau, au format « 16 h 05 ». */
export function heureDe(date: Date, fuseau = FUSEAU_MADRID): string {
  const m = morceaux(date, fuseau);
  return `${m.heure} h ${String(m.minute).padStart(2, '0')}`;
}

const JOURS_SEMAINE = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** « 2026-12-17 » → « jeudi 17 décembre ». */
export function dateLongue(iso: string): string {
  const [a = 2026, mo = 1, j = 1] = iso.split('-').map(Number);
  const d = new Date(Date.UTC(a, mo - 1, j, 12));
  return `${JOURS_SEMAINE[d.getUTCDay()]} ${j} ${MOIS[mo - 1]}`;
}

export const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Durée en minutes → « 6 h 24 », « 2 j 6 h » ou « 45 min ». */
export function duree(minutes: number): string {
  if (minutes >= 24 * 60) {
    const j = Math.floor(minutes / (24 * 60));
    const h = Math.floor((minutes % (24 * 60)) / 60);
    return h ? `${j} j ${h} h` : `${j} j`;
  }
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`;
}

export const minutesEntre = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 60000);

export type Phase =
  | { nom: 'avant'; joursAvant: number }
  | { nom: 'pendant'; jour: 1 | 2 | 3 | 4 | 5 | 6 }
  | { nom: 'apres' };

/**
 * Où en est le voyage. Avant le 17, on compte les jours (en heure d'Israël, où Victor se trouve).
 * Du 17 au 22, le numéro du jour suit la date ; après l'atterrissage du retour, le voyage est fini.
 * Avant 5 h, la nuit appartient encore à la veille (à 1 h, la YASS du vendredi est toujours au programme du 18),
 * sauf le jour qui commence tôt (le départ du 22, réveil à 4 h 15).
 */
export function phase(maintenant: Date): Phase {
  const retour = VOLS[1];
  if (retour && maintenant >= new Date(retour.arrivee.iso)) return { nom: 'apres' };
  const aujourdIsrael = dateLocale(maintenant, FUSEAU_ISRAEL);
  const aujourdMadrid = dateLocale(maintenant, FUSEAU_MADRID);
  const premier = JOURS_DU_SEJOUR[0];
  if (aujourdIsrael < premier && aujourdMadrid < premier) {
    const ms = new Date(`${premier}T00:00:00+02:00`).getTime() - maintenant.getTime();
    return { nom: 'avant', joursAvant: Math.ceil(ms / 86400000) };
  }
  const index = JOURS_DU_SEJOUR.findIndex((d) => d === aujourdMadrid);
  let numero = index === -1 ? (aujourdMadrid > JOURS_DU_SEJOUR[5] ? 6 : 1) : index + 1;
  if (index > 0 && morceaux(maintenant).heure < 5 && !PROGRAMME.find((j) => j.date === aujourdMadrid)?.debutTot) numero -= 1;
  return { nom: 'pendant', jour: numero as 1 | 2 | 3 | 4 | 5 | 6 };
}
