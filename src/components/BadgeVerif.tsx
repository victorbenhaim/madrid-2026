// Le badge de fiabilité d'une donnée : vérifiée (avec la date) ou à confirmer.
import { BadgeCheck, BadgeHelp } from 'lucide-react';
import type { Source, Statut } from '../data/types';

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export const dateCourte = (iso: string) => {
  const [, m = 1, j = 1] = iso.split('-').map(Number);
  return `${j} ${MOIS[m - 1]}`;
};

export function BadgeVerif({ statut, sources }: { statut: Statut; sources: Source[] }) {
  const date = sources[0]?.consulte;
  return statut === 'verifie' ? (
    <span className="inline-flex items-center gap-1 text-mini font-semibold text-ok"><BadgeCheck aria-hidden size={15} strokeWidth={2} /> Vérifié{date ? ` le ${dateCourte(date)}` : ''}</span>
  ) : (
    <span className="inline-flex items-center gap-1 text-mini font-semibold text-attention"><BadgeHelp aria-hidden size={15} strokeWidth={2} /> À confirmer</span>
  );
}
