// Une station de la ligne : l'heure, le rail (le trait dit le mode du trajet), le point qu'on coche, le contenu.
import type { ReactNode } from 'react';
import { Footprints } from 'lucide-react';
import type { Etape, Mode } from '../data/types';
import { heureFr } from '../lib/temps';

export function Station({ etape: e, precedent, faite, suivante, onCocher, trajet, poignee, children }: {
  etape: Etape;
  precedent: Mode;
  faite: boolean;
  suivante: boolean;
  onCocher: () => void;
  trajet?: string | null;
  poignee?: ReactNode;
  children?: ReactNode;
}) {
  const classes = [precedent ? `avant-${precedent}` : '', e.vers ? `apres-${e.vers}` : '', faite ? 'station-faite' : '', suivante ? 'station-suivante' : ''].join(' ');
  return (
    <div className={`station grid grid-cols-[58px_30px_minmax(0,1fr)_auto] gap-x-2.5 ${classes}`}>
      <time className={`num whitespace-nowrap pt-[13px] text-right text-legende font-semibold ${suivante ? 'text-ligne-texte' : 'text-encre-2'}`}>{heureFr(e.heure)}</time>
      <span className="rail">
        <button type="button" onClick={onCocher} aria-pressed={faite}
          aria-label={faite ? `${e.titre} : fait, toucher pour décocher` : `Marquer « ${e.titre} » comme fait`}
          className="station-bouton absolute left-1/2 top-0 z-[2] h-11 w-11 -translate-x-1/2">
          <span className="station-point" />
        </button>
      </span>
      <div className="min-w-0 pb-[18px] pt-[11px]">
        {suivante ? <span className="mb-1 inline-block text-note font-semibold text-ligne-texte">Prochaine station</span> : null}
        {children}
        {trajet ? <p className="mt-2 flex items-center gap-1.5 text-mini text-encre-3"><Footprints aria-hidden size={14} strokeWidth={1.9} /> Puis {trajet}</p> : null}
      </div>
      {poignee ?? <span />}
    </div>
  );
}
