// Le taux euro → shekel de la Banque centrale européenne (api.frankfurter.dev, gratuit, sans clé).
// Relevé au calme au lancement et gardé sur l'iPhone avec sa date : sans réseau, on convertit avec le dernier connu.
import { lire, ecrire, useStockage } from './stockage';

export interface Taux { taux: number; date: string; releve: string }
const CLE = 'taux-eur-ils';
const SIX_HEURES = 6 * 3600 * 1000;

/** Relève le taux s'il date de plus de six heures. Renvoie false si le réseau ou le service manque. */
export async function rafraichirTaux(): Promise<boolean> {
  const actuel = lire<Taux | null>(CLE, null);
  if (actuel && Date.now() - new Date(actuel.releve).getTime() < SIX_HEURES) return true;
  try {
    const r = await fetch('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=ILS');
    if (!r.ok) return false;
    const d = (await r.json()) as { date?: string; rates?: { ILS?: number } };
    const taux = Number(d.rates?.ILS);
    if (!Number.isFinite(taux) || taux <= 0 || !d.date) return false;
    ecrire<Taux>(CLE, { taux, date: d.date, releve: new Date().toISOString() });
    return true;
  } catch {
    return false;
  }
}

export const useTaux = (): Taux | null => useStockage<Taux | null>(CLE, null)[0];
