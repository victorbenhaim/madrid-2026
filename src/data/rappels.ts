// Rappels contextuels de l'écran « Aujourd'hui » : chacun sait quand il doit apparaître.
import type { Hotel } from './types';
import { VOLS } from './sejour';

export interface Rappel {
  id: string;
  titre: string;
  detail: string;
  action?: { libelle: string; url?: string; vers?: string };
  /** Plus petit = plus important. */
  priorite: number;
}

/** derAValider : documents tax free notés dans Conseils › Détaxe, à valider aux bornes DIVA avant le vol retour. */
interface Contexte { maintenant: Date; hotel: Hotel; coches: string[]; derAValider?: number }

const t = (iso: string) => new Date(iso).getTime();

export function rappelsDu({ maintenant, hotel, coches, derAValider = 0 }: Contexte): Rappel[] {
  const n = maintenant.getTime();
  const [aller, retour] = VOLS;
  const liste: Rappel[] = [];
  if (aller && n >= t(aller.enregistrement) && n < t(aller.depart.iso)) {
    liste.push({ id: 'enregistrement-aller', titre: 'Enregistrement ouvert', detail: 'Depuis mardi 16 h 05, choisis ta place', action: { libelle: 'S’enregistrer', url: 'https://www.aireuropa.com/' }, priorite: 1 });
  } else if (aller && n < t(aller.enregistrement) && n >= t(aller.enregistrement) - 7 * 86400000) {
    liste.push({ id: 'enregistrement-bientot', titre: 'Enregistrement en ligne', detail: 'Il ouvre mardi 15 décembre à 16 h 05', priorite: 3 });
  }
  if (hotel.statut === 'a-reserver' && aller && n < t(aller.depart.iso)) {
    liste.push({ id: 'hotel', titre: 'Hôtel à réserver', detail: 'Déjà fait ? Indique-le ici, ça reste sur ton iPhone', action: { libelle: 'C\u2019est réservé', vers: '/reservations/hotel/modifier' }, priorite: 2 });
  }
  if (!coches.includes('avant-assurance') && aller && n < t(aller.depart.iso)) {
    liste.push({ id: 'assurance', titre: 'Assurance Harel à souscrire', detail: 'Offerte par ta carte, 10 jours, sur le site de Cal', action: { libelle: 'Cal', url: 'https://www.cal-online.co.il/' }, priorite: 4 });
  }
  if (retour && n >= t(retour.enregistrement) && n < t(retour.depart.iso)) {
    liste.push({ id: 'enregistrement-retour', titre: 'Enregistrement du retour ouvert', detail: 'Vol UX1301, mardi 8 h 30', action: { libelle: 'S’enregistrer', url: 'https://www.aireuropa.com/' }, priorite: 1 });
  }
  // La veille au soir et le matin du départ : les documents tax free à valider avant l'enregistrement.
  if (retour && derAValider > 0 && n >= t(retour.depart.iso) - 16 * 3600000 && n < t(retour.depart.iso)) {
    const s = derAValider > 1 ? 's' : '';
    liste.push({ id: 'detaxe', titre: `Détaxe : ${derAValider} document${s} à valider`, detail: 'Aux bornes DIVA du terminal 1, avant d’enregistrer la valise', action: { libelle: 'Voir', vers: '/conseils/detaxe' }, priorite: 1 });
  }
  return liste.sort((a, b) => a.priorite - b.priorite);
}
