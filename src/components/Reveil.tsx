// Le réveil du matin : un toucher dépose l'heure (ou il la choisit, même la veille), et la journée glisse d'autant.
// Le calcul est dans src/lib/reveil.ts ; l'heure reste sur cet iPhone, une par jour.
import { useState } from 'react';
import { AlarmClock } from 'lucide-react';
import type { Jour } from '../data/types';
import { useStockage } from '../lib/stockage';
import { useMaintenant } from '../lib/maintenant';
import { duree, heureFr, morceaux } from '../lib/temps';

export function useReveils() {
  return useStockage<Record<string, string>>('reveil', {});
}

const deux = (n: number) => String(n).padStart(2, '0');

/** Le réveil d'une journée de Madrid (J2 à J5) : le demander, ou dire ce qu'il change. */
export function CarteReveil({ jour, decalage, compacte = false }: { jour: Jour; decalage: number; compacte?: boolean }) {
  const maintenant = useMaintenant();
  const [reveils, setReveils] = useReveils();
  const [edition, setEdition] = useState(false);
  const m = morceaux(maintenant);
  const tout = `${deux(m.heure)}:${deux(m.minute)}`;
  const [saisie, setSaisie] = useState('');
  const depose = reveils[jour.date];
  const deposer = (h: string) => { setReveils((r) => ({ ...r, [jour.date]: h })); setEdition(false); setSaisie(''); };
  const retirer = () => { setReveils((r) => { const { [jour.date]: _retire, ...reste } = r; return reste; }); setEdition(false); };
  const bouton = 'flex min-h-11 items-center justify-center rounded-bouton px-4 text-legende font-semibold active:scale-[0.97]';

  if (depose && !edition) {
    return (
      <section aria-label="Ton réveil" className={`${compacte ? '' : 'mx-[var(--marge)] mb-3 '}flex items-center gap-3 rounded-carte bg-surface p-3.5 shadow-carte`}>
        <AlarmClock aria-hidden size={22} strokeWidth={1.9} className="shrink-0 text-ligne-texte" />
        <p className="min-w-0 flex-1 text-legende leading-[1.4]">
          Réveil à <b>{heureFr(depose)}</b> : {decalage ? <>ta journée glisse de <b>{duree(decalage)}</b>, les heures fixes restent.</> : 'le programme tient tel quel.'}
        </p>
        <button type="button" onClick={() => setEdition(true)} className={`${bouton} shrink-0 bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]`}>Changer</button>
      </section>
    );
  }
  return (
    <section aria-label="Ton réveil" className={`${compacte ? '' : 'mx-[var(--marge)] mb-3 '}rounded-carte bg-surface p-4 shadow-carte`}>
      <h2 className="flex items-center gap-2 text-titre-3 font-bold tracking-[-0.02em]"><AlarmClock aria-hidden size={22} strokeWidth={1.9} className="text-ligne-texte" /> Réveillé à quelle heure ?</h2>
      <p className="mt-1 text-legende leading-[1.45] text-encre-2">Ta journée glisse d’autant. Les soirées et les heures fixes ne bougent pas.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => deposer(tout)} className={`${bouton} bg-ligne-fonce text-white`}>Maintenant, {heureFr(tout)}</button>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (/^\d{2}:\d{2}$/.test(saisie)) deposer(saisie); }}>
          <label className="sr-only" htmlFor={`reveil-${jour.date}`}>Une autre heure de réveil</label>
          <input id={`reveil-${jour.date}`} type="time" step={300} value={saisie} onChange={(e) => setSaisie(e.target.value)}
            className="min-h-11 rounded-[12px] bg-surface-2 px-3 text-corps text-encre outline-none shadow-[inset_0_0_0_1px_var(--filet)] focus:shadow-[inset_0_0_0_2px_var(--ligne)]" />
          <button type="submit" disabled={!/^\d{2}:\d{2}$/.test(saisie)} className={`${bouton} bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)] disabled:opacity-50`}>OK</button>
        </form>
      </div>
      {depose ? <button type="button" onClick={retirer} className="mt-2 min-h-11 text-legende font-semibold text-ligne-texte">Revenir au programme prévu</button> : null}
    </section>
  );
}
