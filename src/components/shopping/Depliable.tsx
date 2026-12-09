// Une ligne de liste qui s'ouvre d'un toucher : le titre et l'essentiel d'abord, le détail et les sources ensuite.
import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export function Depliable({ titre, bref, children }: { titre: ReactNode; bref?: string; children: ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  const id = useId();
  return (
    <li className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
      <button type="button" aria-expanded={ouvert} aria-controls={id} onClick={() => setOuvert((o) => !o)} className="flex w-full items-start gap-3 px-4 py-3.5 text-left">
        <span className="min-w-0 flex-1">
          <span className="block text-legende font-semibold">{titre}</span>
          {bref ? <span className="mt-0.5 block text-legende leading-[1.4] text-encre-2">{bref}</span> : null}
        </span>
        <ChevronDown aria-hidden size={18} className={`mt-0.5 shrink-0 text-encre-3 transition-transform duration-200 motion-reduce:transition-none ${ouvert ? 'rotate-180' : ''}`} />
      </button>
      {ouvert ? <div id={id} className="-mt-1 px-4 pb-3.5">{children}</div> : null}
    </li>
  );
}
