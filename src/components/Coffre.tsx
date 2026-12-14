// Le Coffre : références de réservation saisies une fois, gardées sur cet iPhone seulement (jamais dans le code,
// le dépôt ou le site). Masquées par défaut ; on les affiche, on les copie, on les corrige.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Copy, Check, Eye, EyeOff, Plus, X } from 'lucide-react';
import { useStockage } from '../lib/stockage';
import { copier } from '../lib/copier';

export type CleCoffre = 'flyall' | 'pnr' | 'billet' | 'hotel';
export const LIBELLES_COFFRE: Record<CleCoffre, string> = {
  flyall: 'Référence FlyAll',
  pnr: 'PNR Air Europa',
  billet: 'Numéro de billet',
  hotel: 'Numéro de confirmation de l’hôtel',
};

export function useCoffre() {
  return useStockage<Partial<Record<CleCoffre, string>>>('coffre', {});
}

export function BoutonCopier({ texte, libelle }: { texte: string; libelle: string }) {
  // « Copié » quand c'est fait, « Pas copié » quand l'iPhone refuse : jamais un geste qui semble marcher sans marcher.
  const [etat, setEtat] = useState<'copie' | 'rate' | null>(null);
  const minuteur = useRef(0);
  useEffect(() => () => clearTimeout(minuteur.current), []);
  const copie = etat === 'copie';
  return (
    <button
      type="button"
      aria-label={`Copier ${libelle}`}
      onClick={async () => {
        const ok = await copier(texte);
        clearTimeout(minuteur.current);
        setEtat(ok ? 'copie' : 'rate');
        minuteur.current = window.setTimeout(() => setEtat(null), ok ? 1600 : 2600);
      }}
      className="inline-flex min-h-11 min-w-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-semibold text-ligne-texte transition-transform duration-150 active:scale-95 active:bg-surface-2"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={etat ?? 'copier'} className={`inline-flex items-center gap-1.5 ${etat === 'rate' ? 'text-danger' : ''}`}
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
          transition={{ type: 'spring', bounce: 0, duration: 0.3 }}>
          {copie ? <Check aria-hidden size={18} strokeWidth={2.2} /> : etat === 'rate' ? <X aria-hidden size={18} strokeWidth={2.2} /> : <Copy aria-hidden size={18} strokeWidth={1.9} />}
          <span aria-live="polite">{copie ? 'Copié' : etat === 'rate' ? 'Pas copié' : 'Copier'}</span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/** Une ligne du Coffre : libellé, valeur masquée, afficher, copier, ou saisir. */
export function LigneCoffre({ cle, sansBordure = false }: { cle: CleCoffre; sansBordure?: boolean }) {
  const [coffre, setCoffre] = useCoffre();
  const [visible, setVisible] = useState(false);
  const [edition, setEdition] = useState(false);
  const [brouillon, setBrouillon] = useState('');
  const valeur = coffre[cle];
  const libelle = LIBELLES_COFFRE[cle];
  const v = brouillon.trim();
  // « OK » (ou la touche du clavier) enregistre ; un champ vidé n'efface rien par mégarde : effacer une référence
  // passe par le bouton « Effacer », qui remplace « OK » quand le champ est vide. « Annuler » ne change rien.
  const enregistrer = () => {
    if (!v) return;
    setCoffre((c) => ({ ...c, [cle]: v }));
    setEdition(false);
  };
  const effacer = () => {
    setCoffre((c) => { const n = { ...c }; delete n[cle]; return n; });
    setEdition(false);
  };
  const bord = sansBordure ? '' : '[&:not(:first-child)]:shadow-[inset_0_1px_0_var(--filet)]';

  if (edition) {
    return (
      <form className={`flex min-h-[58px] items-center gap-2 py-2 pl-4 pr-2 ${bord}`} onSubmit={(e) => { e.preventDefault(); enregistrer(); }}>
        <label className="min-w-0 flex-1">
          <span className="block text-note text-encre-2">{libelle}</span>
          <input autoFocus value={brouillon} onChange={(e) => setBrouillon(e.target.value)} autoCapitalize="characters" autoComplete="off" spellCheck={false}
            className="num w-full bg-transparent text-corps tracking-[0.04em] outline-none placeholder:text-encre-3" placeholder="À saisir" />
        </label>
        <button type="button" onClick={() => setEdition(false)} className="min-h-11 px-2 text-[14px] font-semibold text-encre-2">Annuler</button>
        {!v && valeur ? (
          <button type="button" onClick={effacer} className="min-h-11 rounded-bouton bg-danger px-3.5 text-legende font-semibold text-white">Effacer</button>
        ) : (
          <button type="submit" disabled={!v} className="min-h-11 rounded-bouton bg-ligne-fonce px-4 text-legende font-semibold text-white disabled:opacity-40">OK</button>
        )}
      </form>
    );
  }
  return (
    <div className={`flex min-h-[58px] items-center justify-between gap-2 py-1.5 pl-4 pr-2 ${bord}`}>
      <button type="button" className="min-h-11 min-w-0 flex-1 text-left" disabled={!valeur}
        onClick={() => setVisible((v) => !v)} aria-label={valeur ? `${visible ? 'Masquer' : 'Afficher'} ${libelle}` : undefined}>
        <span className="block text-corps">{libelle}</span>
        {valeur ? (
          <span className="num mt-0.5 flex items-center gap-1.5 text-note text-encre-3">
            {visible ? <><span className="tracking-[0.06em] text-encre">{valeur}</span><EyeOff aria-hidden size={14} /></> : <><span className="tracking-[0.2em]">••••••</span><Eye aria-hidden size={14} /></>}
          </span>
        ) : <span className="mt-0.5 block text-note text-encre-3">Pas encore saisie</span>}
      </button>
      {valeur ? (
        <div className="flex items-center">
          {visible ? <button type="button" onClick={() => { setBrouillon(valeur); setEdition(true); }} className="min-h-11 px-2 text-[14px] font-semibold text-encre-2">Modifier</button> : null}
          <BoutonCopier texte={valeur} libelle={libelle} />
        </div>
      ) : (
        <button type="button" onClick={() => { setBrouillon(''); setEdition(true); }} className="inline-flex min-h-11 items-center gap-1 rounded-[10px] px-3 text-[14px] font-semibold text-ligne-texte">
          <Plus aria-hidden size={17} strokeWidth={2.2} /> Ajouter
        </button>
      )}
    </div>
  );
}
