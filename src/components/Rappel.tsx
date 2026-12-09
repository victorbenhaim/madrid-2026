// Un rappel contextuel : une icône, une phrase, une action. Un seul à la fois sur l'écran.
import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router';
import type { Rappel as R } from '../data/rappels';
import { Revele } from './Revele';

/** suite : un deuxième rappel, collé au premier. */
export function Rappel({ rappel, i = 0, suite = false }: { rappel: R; i?: number; suite?: boolean }) {
  const naviguer = useNavigate();
  const bouton = 'inline-flex min-h-11 shrink-0 items-center rounded-bouton bg-ligne-fonce px-3.5 text-legende font-semibold text-white transition-transform duration-150 active:scale-[0.97]';
  return (
    <Revele as="aside" i={i} className={`mx-[var(--marge)] ${suite ? 'mt-2.5' : 'mt-5'} grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-[18px] bg-surface py-3 pl-3.5 pr-3 shadow-carte`}>
      <Bell aria-hidden size={22} strokeWidth={1.85} className="text-ligne-texte" />
      <p className="text-legende font-semibold leading-[1.3]">
        {rappel.titre}
        <span className="mt-0.5 block text-note font-normal text-encre-2">{rappel.detail}</span>
      </p>
      {rappel.action?.url ? (
        <a className={bouton} href={rappel.action.url} target="_blank" rel="noopener">{rappel.action.libelle}</a>
      ) : rappel.action?.vers ? (
        <button type="button" className={bouton} onClick={() => naviguer(rappel.action!.vers!)}>{rappel.action.libelle}</button>
      ) : null}
    </Revele>
  );
}
