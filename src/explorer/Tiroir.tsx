// La feuille posée sur le plan, à trois crans (bas, milieu, haut), qu'on tire par sa poignée.
// Au lâcher, l'élan est projeté (comme un défilement iOS) et un ressort la pose au cran le plus proche ;
// un léger rebond seulement après un geste vif. Mouvement réduit : elle saute au cran, sans glisser.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useDragControls, useMotionValue, useReducedMotion, type PanInfo } from 'motion/react';

export type Cran = 'bas' | 'milieu' | 'haut';

function projeter(vitesse: number, freinage = 0.998) {
  return ((vitesse / 1000) * freinage) / (1 - freinage);
}

export function Tiroir({ cran, onCran, entete, children, onHauteurVisible, page }: {
  cran: Cran;
  onCran: (c: Cran) => void;
  entete: ReactNode;
  children: ReactNode;
  /** Ce que montre la feuille (« lieux », « agenda », « fiche:<lieu> ») : chacun garde sa place de défilement. */
  page: string;
  /** Hauteur de plan cachée par la feuille, pour que le plan centre ce qui reste visible. */
  onHauteurVisible?: (px: number) => void;
}) {
  const boite = useRef<HTMLDivElement>(null);
  const contenu = useRef<HTMLDivElement>(null);
  const [hauteur, setHauteur] = useState(800);
  // Une fiche s'ouvre toujours en haut ; la liste se retrouve là où on l'a laissée (pas à la hauteur de la fiche).
  const positions = useRef(new Map<string, number>());
  const pageVue = useRef(page);
  useLayoutEffect(() => {
    if (pageVue.current === page) return;
    pageVue.current = page;
    if (contenu.current) contenu.current.scrollTop = page.startsWith('fiche:') ? 0 : positions.current.get(page) ?? 0;
  }, [page]);
  const controles = useDragControls();
  const reduit = useReducedMotion();
  const y = useMotionValue(10_000);

  useLayoutEffect(() => {
    const el = boite.current?.parentElement;
    if (!el) return;
    const mesurer = () => setHauteur(el.clientHeight);
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const style = getComputedStyle(document.documentElement);
  const haut = parseFloat(style.getPropertyValue('--haut')) || 0;
  const bas = parseFloat(style.getPropertyValue('--bas')) || 0;
  const crans: Record<Cran, number> = {
    haut: haut + 10,
    milieu: Math.round(hauteur * 0.46),
    bas: hauteur - (56 + bas) - 152,
  };

  useEffect(() => {
    const cible = crans[cran];
    if (y.get() > hauteur || reduit) y.set(cible);
    else animate(y, cible, { type: 'spring', bounce: 0, duration: 0.42 });
    onHauteurVisible?.(hauteur - cible);
    // crans dépend de hauteur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cran, hauteur]);

  const lacher = (_: unknown, info: PanInfo) => {
    const projete = y.get() + projeter(info.velocity.y);
    const choix = (Object.entries(crans) as [Cran, number][]).reduce((a, b) => (Math.abs(b[1] - projete) < Math.abs(a[1] - projete) ? b : a));
    const vif = Math.abs(info.velocity.y) > 700;
    if (reduit) y.set(choix[1]);
    else animate(y, choix[1], { type: 'spring', bounce: vif ? 0.15 : 0, duration: 0.42, velocity: info.velocity.y });
    onCran(choix[0]);
    onHauteurVisible?.(hauteur - choix[1]);
  };

  return (
    <motion.div
      ref={boite}
      className="absolute inset-x-0 top-0 z-10 flex flex-col rounded-t-[24px] bg-surface shadow-[0_-1px_0_var(--filet),0_-12px_40px_-16px_rgb(0_0_0/0.35)]"
      style={{ y, height: hauteur - crans.haut }}
      drag="y"
      dragListener={false}
      dragControls={controles}
      dragConstraints={{ top: crans.haut, bottom: crans.bas }}
      dragElastic={0.12}
      dragMomentum={false}
      onDragEnd={lacher}
    >
      <div className="shrink-0 touch-none cursor-grab" onPointerDown={(e) => controles.start(e)}>
        <button type="button" aria-label={cran === 'haut' ? 'Réduire la liste' : 'Agrandir la liste'} onClick={() => onCran(cran === 'haut' ? 'milieu' : 'haut')}
          className="-mb-4 flex h-11 w-full items-start justify-center pt-2">
          <span aria-hidden className="block h-[5px] w-[38px] rounded-[3px] bg-[var(--gris-ui)]" />
        </button>
        {entete}
      </div>
      <div ref={contenu} onScroll={(e) => positions.current.set(pageVue.current, e.currentTarget.scrollTop)}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none]" style={{ paddingBottom: `calc(56px + ${bas}px + 24px)` }}>
        {children}
      </div>
    </motion.div>
  );
}
