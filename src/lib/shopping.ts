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
/**
 * Un montant tel qu'on le tape ou le lit : à la française (« 49,90 », « 1 299,90 »), à l'espagnole (« 1.299,90 »,
 * comme sur les étiquettes de Madrid) ou à l'israélienne (« 1,299.90 »). null si vide, illisible ou négatif.
 * Un seul séparateur suivi de trois chiffres sépare les milliers (« 1.299 » = 1 299) : aucun prix n'a trois décimales.
 * La seule lecture des montants de l'app (liste, budget, comparateur, détaxe, convertisseur).
 */
export const nombre = (s: string): number | null => {
  const t = s.replace(/[\s\u00a0\u202f]/g, '');
  if (!/^\d[\d.,]*$/.test(t)) return null;
  const separateurs: string[] = t.match(/[.,]/g) ?? [];
  let chiffres = t;
  if (separateurs.includes('.') && separateurs.includes(',')) {
    // Les deux : le dernier sépare les décimales, l'autre les milliers.
    const decimal = t.lastIndexOf('.') > t.lastIndexOf(',') ? '.' : ',';
    chiffres = t.split(decimal === '.' ? ',' : '.').join('').replace(decimal, '.');
  } else if (separateurs.length > 1) {
    chiffres = t.replace(/[.,]/g, ''); // « 1.299.000 » : des milliers
  } else if (separateurs.length === 1) {
    const [avant = '', apres = ''] = t.split(/[.,]/);
    chiffres = apres.length === 3 && /^[1-9]\d{0,2}$/.test(avant) ? avant + apres : `${avant}.${apres}`;
  }
  if (!/^\d+(\.\d+)?$/.test(chiffres)) return null;
  return Number(chiffres);
};
