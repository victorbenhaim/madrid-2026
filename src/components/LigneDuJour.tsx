// La ligne du jour : les étapes en stations, le trait dit comment on rejoint la suivante
// (plein : bus, métro ou attente ; tirets : vol ; pointillés : à pied). Toucher une station la coche.
// Signature : à la première ouverture, la ligne se trace de haut en bas, station après station.
import { useEffect, useRef, useState } from 'react';
import { Navigation, Clock } from 'lucide-react';
import type { Etape, Jour } from '../data/types';
import { heureFr } from '../lib/temps';

export function LigneDuJour({ jour, etapes, coches, prochaineId, onCocher, tracer = true }: {
  jour: Jour;
  etapes: Etape[];
  coches: string[];
  prochaineId: string | null;
  onCocher: (id: string) => void;
  tracer?: boolean;
}) {
  const [part, setPart] = useState(!tracer);
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (!tracer) return;
    const fige = document.documentElement.classList.contains('fige') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fige) { setPart(true); return; }
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPart(true)));
    return () => cancelAnimationFrame(id);
  }, [tracer]);

  let precedent: Etape['vers'] = null;
  return (
    <ol ref={ref} className={`ligne-du-jour ${part ? 'part' : 'trace'}`} data-jour={jour.numero}>
      {etapes.map((e, i) => {
        const faite = coches.includes(e.id);
        const suivante = e.id === prochaineId;
        const classes = [precedent ? `avant-${precedent}` : '', e.vers ? `apres-${e.vers}` : '', faite ? 'station-faite' : '', suivante ? 'station-suivante' : ''].join(' ');
        precedent = e.vers;
        const changement = jour.changementFuseauApres === e.id;
        return (
          <li key={e.id} style={{ ['--t' as string]: `${380 + i * 150}ms` }}>
            <div className={`station grid grid-cols-[58px_30px_minmax(0,1fr)] gap-x-2.5 ${classes}`}>
              <time className={`num whitespace-nowrap pt-[13px] text-right text-legende font-semibold ${suivante ? 'text-ligne-texte' : 'text-encre-2'}`}>
                {heureFr(e.heure)}
              </time>
              <span className="rail">
                <button
                  type="button"
                  onClick={() => onCocher(e.id)}
                  aria-pressed={faite}
                  aria-label={faite ? `${e.titre} : fait, toucher pour décocher` : `Marquer « ${e.titre} » comme fait`}
                  className="station-bouton absolute left-1/2 top-0 z-[2] h-11 w-11 -translate-x-1/2"
                >
                  <span className="station-point" />
                </button>
              </span>
              <div className="min-w-0 pb-[18px] pt-[11px]">
                {suivante ? <span className="mb-1 inline-block text-note font-semibold text-ligne-texte">Prochaine station</span> : null}
                <h3 className={`text-corps font-semibold tracking-[-0.02em] ${faite ? 'text-encre-3' : ''}`}>
                  {e.titre}
                  {e.option ? <span className="ml-2 align-[2px] text-mini font-semibold text-encre-2">en option</span> : null}
                </h3>
                {e.detail ? <p className="mt-0.5 text-[14px] leading-[19px] text-encre-2">{e.detail}</p> : null}
                {e.aConfirmer ? <p className="mt-1 text-mini font-semibold text-attention">À confirmer</p> : null}
                {suivante && e.lien ? (
                  <a href={e.lien} target="_blank" rel="noopener" className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-bouton bg-ligne-fonce px-4 text-legende font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
                    <Navigation aria-hidden size={18} strokeWidth={2} /> Itinéraire
                  </a>
                ) : null}
              </div>
            </div>
            {changement ? (
              <div className="grid grid-cols-[58px_30px_minmax(0,1fr)] items-center gap-x-2.5 apres-vol avant-vol">
                <span />
                <span className="rail h-[34px] [&::after]:hidden [&::before]:!h-full" />
                <p className="inline-flex items-center gap-1.5 justify-self-start rounded-segment bg-surface-2 px-2.5 py-1 text-note font-semibold text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
                  <Clock aria-hidden size={14} strokeWidth={2} /> À Madrid, une heure de moins
                </p>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
