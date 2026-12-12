// Entrée d'un élément : opacité, 8 px de glissement et un flou de 4 px qui se dissipe (ressort sans rebond, 0,45 s),
// avec un décalage de 60 ms entre éléments. Ne joue qu'à la première ouverture de l'écran : changer d'onglet
// cent fois par jour ne doit pas rejouer un spectacle. Mouvement réduit : un simple fondu.
import { motion, useReducedMotion } from 'motion/react';
import { createContext, useContext, type ReactNode } from 'react';

export const ContexteEntree = createContext<{ jouer: boolean }>({ jouer: true });

export function Revele({ i = 0, children, className, as = 'div' }: { i?: number; children: ReactNode; className?: string; as?: 'div' | 'li' | 'section' | 'header' | 'p' | 'aside' }) {
  const { jouer } = useContext(ContexteEntree);
  const reduit = useReducedMotion();
  const Balise = motion[as];
  if (!jouer || document.documentElement.classList.contains('fige')) return <Balise className={className}>{children}</Balise>;
  return (
    <Balise
      className={className}
      initial={reduit ? { opacity: 0 } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
      // Une fois entré, le bloc redevient un bloc simple : un flou, même nul, enfermerait ce qui est « fixé à l'écran »
      // à l'intérieur (la carte du taxi s'ouvrait au milieu de la page) et coûterait de la mémoire à l'iPhone.
      animate={reduit ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      transition={reduit ? { duration: 0.2, delay: Math.min(i, 8) * 0.03 } : { type: 'spring', bounce: 0, duration: 0.45, delay: Math.min(i, 8) * 0.06 }}
    >
      {children}
    </Balise>
  );
}
