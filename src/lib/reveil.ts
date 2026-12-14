// Le réveil du matin : Victor dépose l'heure à laquelle il s'est levé (ou se lèvera), et la journée glisse d'autant.
// Ce qui a une heure fixe ne bouge pas : une soirée ou un concert à heure précise, un créneau marqué « fixe », et tout
// le soir à partir de 20 h. Ce qui, décalé, ne tient plus avant cette heure fixe est marqué « plus le temps » ; un lieu
// fermé à sa nouvelle heure est signalé. Le jour de l'arrivée (J1) et celui du départ (J6) ne bougent jamais.
import type { Etape, Jour } from '../data/types';
import { evenementParId } from '../data/agenda';
// Les repères (horaires des lieux du programme) et non les fiches complètes : Aujourd'hui part avec l'app, pas Explorer.
import { REPERES } from '../data/reperes';
import { ouvertA } from './horaires';

/** Du réveil à la première étape : se préparer, prendre le petit-déjeuner de l'hôtel, sortir. */
export const PREPARATION = 75;
const SOIR = 20 * 60;
const JOURNEE = 24 * 60;
/** Une étape décalée qui arriverait à moins de 15 min de l'heure fixe suivante ne tient plus. */
const MARGE = 15;

const enMinutes = (hhmm: string) => { const [h = 0, m = 0] = hhmm.split(':').map(Number); return h * 60 + m; };
const enHeure = (min: number) => { const t = ((min % JOURNEE) + JOURNEE) % JOURNEE; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
/** Le rang d'une étape dans la journée : avant 5 h, c'est la nuit d'après (sauf un jour qui commence tôt). */
const rang = (jour: Jour, e: Etape) => { const t = enMinutes(e.heure); return t < 5 * 60 && !jour.debutTot ? t + JOURNEE : t; };

/** Une heure fixe : à ne jamais décaler. */
export function estFixe(jour: Jour, e: Etape): boolean {
  if (e.fixe || e.option || e.fuseau || rang(jour, e) >= SOIR) return true;
  const ev = e.evenementId ? evenementParId(e.evenementId) : undefined;
  // Un événement à heure précise (« 20:30 », « 00:15 (portes…) ») ; une plage (« 18:30-24:00 ») ou des départs réguliers restent souples.
  return Boolean(ev?.heure && /^\d{1,2}:\d{2}(?!\s*-)/.test(ev.heure));
}

/** Le décalage, en minutes (arrondi à 5), qu'impose un réveil à cette journée ; 0 si rien ne bouge. */
export function decalageDu(jour: Jour, etapes: Etape[], reveil: string | undefined): number {
  if (!reveil || !/^\d{1,2}:\d{2}$/.test(reveil) || jour.numero === 1 || jour.numero === 6) return 0;
  const premiere = etapes.filter((e) => !e.fuseau).map((e) => rang(jour, e)).filter((t) => t < SOIR).sort((a, b) => a - b)[0];
  if (premiere === undefined) return 0;
  const retard = enMinutes(reveil) + PREPARATION - premiere;
  return retard > 0 ? Math.ceil(retard / 5) * 5 : 0;
}

/** Les étapes du jour après le réveil : décalées, ou telles quelles si le réveil ne retarde rien. */
export function decalerSelonReveil(jour: Jour, etapes: Etape[], reveil: string | undefined): Etape[] {
  const decalage = decalageDu(jour, etapes, reveil);
  if (!decalage) return etapes;
  // Seul le début de journée glisse, jusqu'à la première heure fixe : après elle, la journée reprend son horaire prévu.
  const ancre = Math.min(...etapes.filter((e) => estFixe(jour, e)).map((e) => rang(jour, e)), Infinity);
  const jourSemaine = new Date(`${jour.date}T12:00:00Z`).getUTCDay();
  return etapes.map((e) => {
    const avant = rang(jour, e);
    if (estFixe(jour, e) || avant >= ancre) return e;
    const apres = avant + decalage;
    const plusLeTemps = apres > ancre - MARGE;
    const lieu = e.lieuId ? REPERES[e.lieuId] : undefined;
    const fermee = !plusLeTemps && !e.exterieur && lieu?.horaires ? ouvertA(lieu.horaires, jourSemaine, apres % JOURNEE) === false : false;
    return { ...e, heure: enHeure(apres), heurePrevue: e.heure, ...(plusLeTemps ? { plusLeTemps: true } : {}), ...(fermee ? { fermee: true } : {}) };
  });
}
