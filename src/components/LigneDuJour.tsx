// La ligne du jour (lecture, sur « Aujourd'hui ») : les étapes en stations, la prochaine mise en avant.
// Signature : à la première ouverture, la ligne se trace de haut en bas, station après station.
import { useEffect, useState } from 'react';
import { Navigation, Clock } from 'lucide-react';
import type { Etape, Jour } from '../data/types';
import { Station } from './Station';
import { lienEtape, trajetVers } from '../lib/etapes';

export function LigneDuJour({ jour, etapes, coches, prochaineId, onCocher, tracer = true, itineraire = true }: {
  jour: Jour; etapes: Etape[]; coches: string[]; prochaineId: string | null; onCocher: (id: string) => void; tracer?: boolean;
  /** Le bouton « Itinéraire » sous la prochaine station (pas à Madrid : le copilote le donne déjà, juste au-dessus). */
  itineraire?: boolean;
}) {
  const [part, setPart] = useState(!tracer);
  useEffect(() => {
    if (!tracer) return;
    const fige = document.documentElement.classList.contains('fige') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fige) { setPart(true); return; }
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPart(true)));
    return () => cancelAnimationFrame(id);
  }, [tracer]);

  return (
    <ol className={`ligne-du-jour ${part ? 'part' : 'trace'}`} data-jour={jour.numero}>
      {etapes.map((e, i) => {
        const suivante = e.id === prochaineId;
        const lien = suivante && itineraire ? lienEtape(e) : null;
        return (
          <li key={e.id} style={{ ['--t' as string]: `${380 + i * 150}ms` }}>
            <Station etape={e} precedent={etapes[i - 1]?.vers ?? null} faite={coches.includes(e.id)} suivante={suivante}
              onCocher={() => onCocher(e.id)} trajet={trajetVers(e, etapes[i + 1])}>
              <h3 className={`text-corps font-semibold tracking-[-0.02em] ${coches.includes(e.id) ? 'text-encre-3' : ''}`}>
                {e.titre}{e.option ? <span className="ml-2 align-[2px] text-mini font-semibold text-encre-2">en option</span> : null}
              </h3>
              {e.detail ? <p className="mt-0.5 text-[14px] leading-[19px] text-encre-2">{e.detail}</p> : null}
              {e.aConfirmer ? <p className="mt-1 text-mini font-semibold text-attention">À confirmer</p> : null}
              {lien ? (
                <a href={lien} target="_blank" rel="noopener" className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-bouton bg-ligne-fonce px-4 text-legende font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
                  <Navigation aria-hidden size={18} strokeWidth={2} /> Itinéraire
                </a>
              ) : null}
            </Station>
            {jour.changementFuseau?.apres === e.id ? (
              <div className="grid grid-cols-[58px_30px_minmax(0,1fr)] items-center gap-x-2.5 avant-vol">
                <span />
                <span className="rail h-[34px] [&::after]:hidden [&::before]:!h-full" />
                <p className="inline-flex items-center gap-1.5 justify-self-start rounded-segment bg-surface-2 px-2.5 py-1 text-note font-semibold text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
                  <Clock aria-hidden size={14} strokeWidth={2} /> {jour.changementFuseau.texte}
                </p>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
