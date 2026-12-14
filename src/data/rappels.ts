// Rappels contextuels de l'écran « Aujourd'hui » : chacun sait quand il doit apparaître, et quand il est fait
// (la case cochée qui lui correspond). Au plus trois peuvent être là ensemble (le 21 au soir) : tous s'affichent.
import type { Hotel } from './types';
import { VOLS, hotelAJour } from './sejour';

export interface Rappel {
  id: string;
  titre: string;
  detail: string;
  action?: { libelle: string; url?: string; vers?: string };
  /** Plus petit = plus important. */
  priorite: number;
}

/** derAValider : documents tax free notés dans Conseils › Détaxe, à valider aux bornes DIVA avant le vol retour. */
interface Contexte { maintenant: Date; hotel: Hotel; coches: string[]; derAValider?: number; notifs?: boolean }

const t = (iso: string) => new Date(iso).getTime();
/** La veille du départ, le taxi de 5 h à réserver (repris par le fichier du Calendrier, src/lib/calendrier.ts). */
export const DEBUT_RAPPEL_TAXI = '2026-12-21T09:00:00+01:00';
export const DETAIL_RAPPEL_TAXI = 'Réserve le taxi (33 € fixe jusqu’au terminal 1) et demande un petit-déjeuner à emporter à la réception';

export function rappelsDu({ maintenant, hotel, coches, derAValider = 0, notifs = true }: Contexte): Rappel[] {
  const n = maintenant.getTime();
  const [aller, retour] = VOLS;
  const liste: Rappel[] = [];
  // L'enregistrement de l'aller s'en va une fois « S'enregistrer en ligne » coché (Avant de partir).
  if (aller && !coches.includes('avant-enregistrement')) {
    if (n >= t(aller.enregistrement) && n < t(aller.depart.iso)) {
      liste.push({ id: 'enregistrement-aller', titre: 'Enregistrement ouvert', detail: 'Depuis mardi 16 h 05, choisis ta place', action: { libelle: 'S’enregistrer', url: 'https://www.aireuropa.com/' }, priorite: 1 });
    } else if (n < t(aller.enregistrement) && n >= t(aller.enregistrement) - 7 * 86400000) {
      liste.push({ id: 'enregistrement-bientot', titre: 'Enregistrement en ligne', detail: 'Il ouvre mardi 15 décembre à 16 h 05', priorite: 3 });
    }
  }
  // Les notifications du voyage (src/lib/notifs.ts) : tant qu'elles ne sont pas activées, jusqu'au départ du 22.
  if (!notifs && retour && n < t(retour.depart.iso)) {
    liste.push({ id: 'notifs', titre: 'Notifications du voyage', detail: 'Ta journée chaque matin, les gratuités du jour, YASS! une heure avant', action: { libelle: 'Activer', vers: '/conseils/avant' }, priorite: 3 });
  }
  if (hotelAJour(hotel).statut === 'a-reserver' && aller && n < t(aller.depart.iso)) {
    liste.push({ id: 'hotel', titre: 'Hôtel à réserver', detail: 'Déjà fait ? Indique-le ici, ça reste sur ton iPhone', action: { libelle: 'C\u2019est réservé', vers: '/reservations/hotel/modifier' }, priorite: 2 });
  }
  if (!coches.includes('avant-assurance') && aller && n < t(aller.depart.iso)) {
    liste.push({ id: 'assurance', titre: 'Assurance Harel à souscrire', detail: 'Offerte par ta carte, 10 jours, sur le site de Cal', action: { libelle: 'Cal', url: 'https://www.cal-online.co.il/' }, priorite: 4 });
  }
  if (retour && n >= t(retour.enregistrement) && n < t(retour.depart.iso)) {
    liste.push({ id: 'enregistrement-retour', titre: 'Enregistrement du retour ouvert', detail: 'Vol UX1301, mardi 8 h 30', action: { libelle: 'S’enregistrer', url: 'https://www.aireuropa.com/' }, priorite: 1 });
  }
  // Le 21, la veille du départ : le taxi de 5 h et le petit-déjeuner, à régler à la réception dans la journée.
  // Après minuit, le départ n'est plus « demain ».
  if (retour && n >= t(DEBUT_RAPPEL_TAXI) && n < t(retour.depart.iso) - 4 * 3600000) {
    const demain = n < t(`${retour.depart.iso.slice(0, 10)}T00:00:00+01:00`);
    liste.push({ id: 'depart-5h', titre: demain ? 'Départ demain à 5 h' : 'Départ à 5 h', detail: DETAIL_RAPPEL_TAXI, priorite: 2 });
  }
  // La veille au soir et le matin du départ : les documents tax free à valider avant l'enregistrement.
  if (retour && derAValider > 0 && n >= t(retour.depart.iso) - 16 * 3600000 && n < t(retour.depart.iso)) {
    const s = derAValider > 1 ? 's' : '';
    liste.push({ id: 'detaxe', titre: `Détaxe : ${derAValider} document${s} à valider`, detail: 'Aux bornes DIVA du terminal 1, avant d’enregistrer la valise', action: { libelle: 'Voir', vers: '/conseils/detaxe' }, priorite: 1 });
  }
  return liste.sort((a, b) => a.priorite - b.priorite);
}
