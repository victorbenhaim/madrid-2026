// Ce qui reste sur l'iPhone seulement : favoris, notes, cases cochées, ordre du programme, Coffre, hôtel saisi.
// Chaque accès est protégé (navigation privée, stockage plein) : l'app ne doit jamais planter pour ça.
import { useCallback, useSyncExternalStore } from 'react';

const PREFIXE = 'madrid26.v1.';
const abonnes = new Map<string, Set<() => void>>();

export function lire<T>(cle: string, defaut: T): T {
  try {
    const brut = localStorage.getItem(PREFIXE + cle);
    return brut === null ? defaut : (JSON.parse(brut) as T);
  } catch {
    return defaut;
  }
}

export function ecrire<T>(cle: string, valeur: T): boolean {
  try {
    localStorage.setItem(PREFIXE + cle, JSON.stringify(valeur));
    abonnes.get(cle)?.forEach((f) => f());
    return true;
  } catch {
    return false;
  }
}

export function effacer(cle: string): void {
  try {
    localStorage.removeItem(PREFIXE + cle);
  } catch {
    /* rien à faire */
  }
  abonnes.get(cle)?.forEach((f) => f());
}

// Les instantanés sont gardés par clé pour que useSyncExternalStore reçoive toujours le même objet.
const cache = new Map<string, { brut: string | null; valeur: unknown }>();
function instantane<T>(cle: string, defaut: T): T {
  let brut: string | null = null;
  try {
    brut = localStorage.getItem(PREFIXE + cle);
  } catch {
    brut = null;
  }
  const c = cache.get(cle);
  if (c && c.brut === brut) return c.valeur as T;
  let valeur: T = defaut;
  if (brut !== null) {
    try {
      valeur = JSON.parse(brut) as T;
    } catch {
      valeur = defaut;
    }
  }
  cache.set(cle, { brut, valeur });
  return valeur;
}

/** Une valeur gardée sur l'iPhone, partagée entre les écrans et mise à jour partout à la fois. */
export function useStockage<T>(cle: string, defaut: T): [T, (v: T | ((ancien: T) => T)) => void] {
  const abonner = useCallback(
    (f: () => void) => {
      if (!abonnes.has(cle)) abonnes.set(cle, new Set());
      abonnes.get(cle)!.add(f);
      const ailleurs = (e: StorageEvent) => { if (e.key === PREFIXE + cle) f(); };
      window.addEventListener('storage', ailleurs);
      return () => {
        abonnes.get(cle)?.delete(f);
        window.removeEventListener('storage', ailleurs);
      };
    },
    [cle],
  );
  const valeur = useSyncExternalStore(abonner, () => instantane(cle, defaut), () => defaut);
  const changer = useCallback(
    (v: T | ((ancien: T) => T)) => {
      const suivant = typeof v === 'function' ? (v as (a: T) => T)(instantane(cle, defaut)) : v;
      ecrire(cle, suivant);
    },
    // defaut est une valeur littérale stable par appelant
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cle],
  );
  return [valeur, changer];
}
