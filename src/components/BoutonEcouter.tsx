// Le petit haut-parleur qui fait entendre une phrase en espagnol.
import { Volume2 } from 'lucide-react';
import { parler, peutParler } from '../lib/parler';

export function BoutonEcouter({ texte, libelle }: { texte: string; libelle?: string }) {
  if (!peutParler) return null;
  return (
    <button type="button" onClick={() => parler(texte)} aria-label={libelle ?? `Écouter « ${texte} »`}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ligne-texte active:bg-surface-2">
      <Volume2 aria-hidden size={21} strokeWidth={1.9} />
    </button>
  );
}
