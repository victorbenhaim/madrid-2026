// Le shopping de Victor, gardé sur l'iPhone seulement : sa liste, son budget, ses tailles.
/**
 * url : la page de la pièce sur la boutique en ligne, quand elle vient d'« À acheter ».
 * detaxe : ancien champ, plus lu. Le suivi de la détaxe fait foi (voir lib/detaxe.ts).
 */
export interface Article { id: string; nom: string; magasin: string; prix: number | null; achete: boolean; detaxe?: boolean; url?: string }
export interface Tailles { haut: string; bas: string; chaussures: string; manteau: string }

export const CLE_LISTE = 'shopping-liste';
export const CLE_BUDGET = 'shopping-budget';
export const CLE_TAILLES = 'mes-tailles';
/** Taux général de la TVA espagnole (Agencia Tributaria) : la part de TVA d'un prix TTC est 21/121. */
export const TVA = 0.21;
export const SOURCE_TVA = { nom: 'Agencia Tributaria, taux de TVA', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/calculo-iva-repercutido-clientes/tipos-impositivos-iva.html' };

export const euros = (n: number) => `${n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} €`;
export const shekels = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} ₪`;
/** « 49,90 », « 1 200 » ou « 49.9 » ; null si vide ou illisible. */
export const nombre = (s: string) => {
  const n = Number(s.replace(/\s/g, '').replace(',', '.'));
  return s.trim() !== '' && Number.isFinite(n) ? n : null;
};
