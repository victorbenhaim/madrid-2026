// Un double toucher ne coche qu'une chose. Entre les deux touchers, la liste se décale sous le doigt
// (l'étape cochée laisse sa place à la suivante) : le second toucher, trop proche du premier, est ignoré.
import { useCallback, useRef } from 'react';

export function useUnSeulToucher(delaiMs = 700): (agir: () => void) => void {
  const dernier = useRef(-Infinity);
  return useCallback((agir: () => void) => {
    const t = performance.now();
    if (t - dernier.current < delaiMs) return;
    dernier.current = t;
    agir();
  }, [delaiMs]);
}
