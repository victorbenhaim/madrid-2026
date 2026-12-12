// Une feuille modale qui monte du bas (ressort sans rebond), avec un voile qui assombrit l'écran derrière.
// Elle se ferme d'un geste vers le bas, par le bouton, la touche Échap ou en touchant le voile.
// Elle se pose sur toute l'app (au-dessus des onglets), pas dans l'écran qui l'ouvre : dans une fiche d'Explorer,
// décalée par la feuille du plan, elle était coupée en haut et passait sous la barre d'onglets.
import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import { X } from 'lucide-react';

/** Le calque de l'app (posé par la Coque) où s'affichent les feuilles. */
export const ContexteCalque = createContext<HTMLElement | null>(null);

export function Feuille({ ouverte, onFermer, titre, children }: { ouverte: boolean; onFermer: () => void; titre: string; children: ReactNode }) {
  const calque = useContext(ContexteCalque);
  const reduit = useReducedMotion();
  const panneau = useRef<HTMLDivElement>(null);
  // La fonction de fermeture change à chaque affichage de l'écran (toutes les 30 s) : on garde la dernière,
  // pour que la feuille ne prenne le focus qu'à son ouverture, jamais au milieu d'une saisie.
  const fermer = useRef(onFermer);
  fermer.current = onFermer;
  useEffect(() => {
    if (!ouverte) return;
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') fermer.current(); };
    document.addEventListener('keydown', echap);
    panneau.current?.focus();
    return () => document.removeEventListener('keydown', echap);
  }, [ouverte]);
  const lacher = (_: unknown, info: PanInfo) => {
    // Un geste vif ou assez long vers le bas ferme la feuille ; sinon elle revient.
    if (info.velocity.y > 500 || info.offset.y > 140) onFermer();
  };
  const feuille = (
    <AnimatePresence>
      {ouverte ? (
        <div className="fixed inset-0 z-40">
          <motion.button type="button" aria-label="Fermer" className="absolute inset-0 bg-black/40" onClick={onFermer}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
          <motion.div
            ref={panneau}
            role="dialog" aria-modal="true" aria-label={titre} tabIndex={-1}
            className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-[24px] bg-surface px-[var(--marge)] pt-2 shadow-haute outline-none"
            style={{ paddingBottom: 'calc(var(--bas) + 20px)' }}
            initial={reduit ? { opacity: 0 } : { y: '100%' }}
            animate={reduit ? { opacity: 1 } : { y: 0 }}
            exit={reduit ? { opacity: 0 } : { y: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.42 }}
            drag={reduit ? false : 'y'} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.05, bottom: 0.6 }} onDragEnd={lacher}
          >
            <span aria-hidden className="mx-auto mb-2 block h-[5px] w-[38px] rounded-[3px] bg-[var(--gris-ui)]" />
            <div className="flex items-center justify-between">
              <h2 className="text-titre-3 font-bold tracking-[-0.02em]">{titre}</h2>
              <button type="button" onClick={onFermer} aria-label="Fermer" className="grid h-11 w-11 place-items-center rounded-full text-encre-2"><X aria-hidden size={22} /></button>
            </div>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
  return calque ? createPortal(feuille, calque) : feuille;
}
