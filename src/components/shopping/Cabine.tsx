// « En cabine » (le styliste, 15/12) : Victor choisit ce qu'il essaie, voit sa taille notée et coche les points à
// vérifier avant de payer (les cases repartent de zéro à chaque pièce). Puis la taille selon la marque.
import { useState } from 'react';
import { Check } from 'lucide-react';
import { CABINE, TAILLES_MARQUES } from '../../data/shopping';
import { ESSAYAGE, type PieceEssayee } from '../../data/styliste';
import type { RegleCabine } from '../../data/types';
import { useStockage } from '../../lib/stockage';
import type { Tailles } from '../../lib/shopping';
import { PiedSource } from '../PiedSource';
import { Depliable } from './Depliable';

const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';

export function EnCabine({ tailles }: { tailles: Tailles }) {
  const [quoi, setQuoi] = useStockage<PieceEssayee>('cabine-piece', 'veste');
  const [faits, setFaits] = useState<string[]>([]);
  const e = ESSAYAGE.find((x) => x.id === quoi) ?? ESSAYAGE[0];
  if (!e) return null;
  const regles = e.regles.map((id) => CABINE.find((r) => r.id === id)).filter((r): r is RegleCabine => Boolean(r));
  const taille = tailles[e.taille]?.trim();
  const basculer = (id: string) => setFaits((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  return (
    <section aria-labelledby="titre-cabine" className="mx-[var(--marge)]">
      <h2 id="titre-cabine" className={titre}>En cabine</h2>
      <p className="mb-3 text-legende leading-[1.45] text-encre-2">Ce que tu essaies, puis ce qu’il faut vérifier avant de payer.</p>
      <div role="radiogroup" aria-label="Ce que tu essaies" className="flex flex-wrap gap-2">
        {ESSAYAGE.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === e.id} onClick={() => { setQuoi(x.id); setFaits([]); }}
            className={`min-h-11 rounded-full px-4 text-legende font-semibold ${x.id === e.id ? 'bg-ligne-fonce text-white' : 'bg-surface shadow-carte'}`}>
            {x.nom}
          </button>
        ))}
      </div>
      <div className="mt-3 overflow-hidden rounded-carte bg-surface shadow-carte">
        {taille ? <p className="px-4 pt-3.5 text-legende">Ta taille : <b className="font-semibold">{taille}</b></p> : null}
        <ul aria-label={`À vérifier : ${e.nom}`}>
          {regles.map((r) => {
            const fait = faits.includes(r.id);
            return (
              <li key={r.id} className={ligne}>
                <button type="button" role="checkbox" aria-checked={fait} onClick={() => basculer(r.id)} className="flex w-full items-start gap-3 px-4 pt-3.5 pb-1 text-left">
                  <span aria-hidden className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${fait ? 'bg-ok text-white' : 'shadow-[inset_0_0_0_1.5px_var(--filet-fort)]'}`}>
                    {fait ? <Check size={15} strokeWidth={3} /> : null}
                  </span>
                  <span className={`text-legende leading-[1.45] ${fait ? 'text-encre-2' : ''}`}>{r.regle}</span>
                </button>
                <div className="pr-4 pb-3 pl-[52px]"><PiedSource statut={r.statut} sources={r.sources} /></div>
              </li>
            );
          })}
        </ul>
      </div>
      {TAILLES_MARQUES.length ? (
        <>
          <h3 className="mt-5 mb-2 text-corps font-semibold">Ta taille selon la marque</h3>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte" aria-label="Ta taille selon la marque">
            {TAILLES_MARQUES.map((t) => (
              <Depliable key={t.marque} titre={t.marque} bref={t.resume}>
                {t.detail.length ? <ul className="list-disc space-y-1 pl-5 text-legende leading-[1.45]">{t.detail.map((d) => <li key={d}>{d}</li>)}</ul> : null}
                <PiedSource statut={t.statut} sources={t.sources} />
              </Depliable>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
