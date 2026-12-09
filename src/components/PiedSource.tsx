// Le pied de chaque fait : son statut (vérifié ou à confirmer) et ses sources, en liens.
import { BadgeCheck, BadgeHelp } from 'lucide-react';
import type { Source, Statut } from '../data/types';

export function PiedSource({ statut, sources }: { statut: Statut; sources: Source[] }) {
  return (
    <p className={`mt-1.5 flex flex-wrap items-center gap-x-1.5 text-mini font-semibold ${statut === 'verifie' ? 'text-ok' : 'text-attention'}`}>
      {statut === 'verifie' ? <BadgeCheck aria-hidden size={14} /> : <BadgeHelp aria-hidden size={14} />}
      {statut === 'verifie' ? 'Vérifié' : 'À confirmer'}
      {sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener" className="font-normal text-encre-2 underline decoration-[var(--filet-fort)] underline-offset-2">{s.nom}</a>)}
    </p>
  );
}
