// Les billets (capture d'un QR code, PDF) gardés dans IndexedDB, sur cet iPhone seulement :
// jamais dans le code ni en ligne, et visibles sans réseau. Stockés en ArrayBuffer (le plus sûr sur Safari).
import { useCallback, useEffect, useState } from 'react';

export interface BilletGarde { id: string; nom: string; type: string; donnees: ArrayBuffer; ajoute: number }

const BASE = 'madrid26-billets';
const MAGASIN = 'billets';
const abonnes = new Set<() => void>();
const prevenir = () => abonnes.forEach((f) => f());

function ouvrir(): Promise<IDBDatabase> {
  return new Promise((ok, ko) => {
    const r = indexedDB.open(BASE, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(MAGASIN)) r.result.createObjectStore(MAGASIN, { keyPath: 'id' });
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => ko(r.error ?? new Error('IndexedDB indisponible'));
  });
}

async function operer<T>(mode: IDBTransactionMode, faire: (m: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await ouvrir();
  try {
    return await new Promise<T>((ok, ko) => {
      const t = db.transaction(MAGASIN, mode);
      const r = faire(t.objectStore(MAGASIN));
      t.oncomplete = () => ok(r.result as T);
      t.onerror = () => ko(t.error ?? new Error('transaction'));
      t.onabort = () => ko(t.error ?? new Error('transaction annulée'));
    });
  } finally {
    db.close();
  }
}

/** Un nom d'appareil photo (« IMG_2041 ») ne dit rien : on le laisse vide pour que Victor le nomme. */
const nomDe = (f: File) => {
  const base = f.name.replace(/\.[a-z0-9]+$/i, '').trim();
  return /^(img|image|photo|screenshot|capture|scan)(?![a-z])|^[\d_ -]+$/i.test(base) ? '' : base;
};

export async function ajouterBillets(fichiers: File[]): Promise<void> {
  let i = 0;
  for (const f of fichiers) {
    const donnees = await f.arrayBuffer();
    const billet: BilletGarde = { id: crypto.randomUUID(), nom: nomDe(f), type: f.type || 'image/jpeg', donnees, ajoute: Date.now() + i++ };
    await operer('readwrite', (m) => m.put(billet));
  }
  // Demander à Safari de ne jamais effacer ces données pour gagner de la place.
  void navigator.storage?.persist?.().catch(() => false);
  prevenir();
}

export async function renommerBillet(b: BilletGarde, nom: string): Promise<void> {
  await operer('readwrite', (m) => m.put({ ...b, nom }));
  prevenir();
}

export async function retirerBillet(id: string): Promise<void> {
  await operer('readwrite', (m) => m.delete(id));
  prevenir();
}

export function useBillets(): { billets: BilletGarde[] | null; indisponible: boolean } {
  const [etat, setEtat] = useState<{ billets: BilletGarde[] | null; indisponible: boolean }>({ billets: null, indisponible: false });
  const charger = useCallback(() => {
    operer<BilletGarde[]>('readonly', (m) => m.getAll())
      .then((l) => setEtat({ billets: [...l].sort((a, b) => a.ajoute - b.ajoute), indisponible: false }))
      .catch(() => setEtat({ billets: [], indisponible: true }));
  }, []);
  useEffect(() => {
    charger();
    abonnes.add(charger);
    return () => { abonnes.delete(charger); };
  }, [charger]);
  return etat;
}
