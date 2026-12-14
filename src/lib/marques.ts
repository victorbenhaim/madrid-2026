// Les faits de chaque marque de l'onglet Shopping, calculés sur les relevés (jamais inventés) :
// l'écart de prix avec Israël, « introuvable en Israël », ses pièces, ses boutiques du jour.
import { COMPARAISON, COMPARAISON_MARQUES, INDISPENSABLES, MARQUES_ISRAEL, PIECES_COMPAREES } from '../data/shopping';
import { lieuParId } from '../data/lieux';
import type { MarqueVitrine } from '../data/marques';
import type { Indispensable, Lieu } from '../data/types';
import { horaireDuJour, ouvertA } from './horaires';
import { metres, minutesAPied } from './distances';
import { dateLocale, morceaux } from './temps';

/** Au-delà, la boutique est « hors du centre » : on n'y va pas à pied (Las Rozas Village est à 25 km). */
const MARCHE_MAX = 45;

// Écart moyen par marque : (prix Israël − prix Espagne × taux) ÷ prix Israël, au taux du jour du relevé.
const COMPTES: Record<string, number> = {};
const ECARTS: Record<string, number> = (() => {
  const r: Record<string, number> = {};
  const ajoute = (marque: string, xs: { prixEspagne: number; prixIsrael: number }[], taux: number) => {
    if (xs.length) r[marque] = Math.round(xs.reduce((s, a) => s + ((a.prixIsrael - a.prixEspagne * taux) / a.prixIsrael) * 100, 0) / xs.length);
    COMPTES[marque] = xs.length;
  };
  if (COMPARAISON) ajoute('Zara', COMPARAISON.articles, COMPARAISON.taux);
  const cm = COMPARAISON_MARQUES;
  if (cm) for (const m of new Set(cm.articles.map((a) => a.marque))) ajoute(m, cm.articles.filter((a) => a.marque === m), cm.taux);
  return r;
})();

/** Ce qu'on paie en moins ici, en % (positif = moins cher en Espagne) ; null si la marque n'a pas été comparée. */
export const ecartIsrael = (nom: string): number | null => ECARTS[nom] ?? null;
/** Le nombre d'articles identiques comparés pour cette marque (0 si aucun). */
export const articlesComparesDe = (nom: string): number => COMPTES[nom] ?? 0;

/** Vérifié : ni boutique ni livraison en Israël. */
export const introuvableEnIsrael = (nom: string): boolean =>
  MARQUES_ISRAEL.some((m) => m.marque === nom && m.boutique === false && m.livraison === false && m.statut === 'verifie');

export const piecesDe = (nom: string): Indispensable[] => [...INDISPENSABLES, ...PIECES_COMPAREES].filter((p) => p.marque === nom);

/** Une boutique de la marque ce jour-là : l'horaire, ouverte ou non à cet instant, la marche depuis `depuis` (null : hors du centre). */
export interface BoutiqueDuJour { l: Lieu; horaire: string | null; ouverte: boolean | null; minutes: number | null }

export function boutiquesDe(m: MarqueVitrine, maintenant: Date, depuis: { lat: number; lon: number }): BoutiqueDuJour[] {
  const date = dateLocale(maintenant);
  const { heure, minute } = morceaux(maintenant);
  const jourSemaine = new Date(`${date}T12:00:00Z`).getUTCDay();
  return m.lieux.map((id) => lieuParId(id)).filter((l): l is Lieu => Boolean(l)).map((l) => {
    const min = minutesAPied(metres(depuis, l));
    return { l, horaire: horaireDuJour(l.horaires, date), ouverte: ouvertA(l.horaires, jourSemaine, heure * 60 + minute), minutes: min > MARCHE_MAX ? null : min };
  }).sort((a, b) => (a.minutes ?? Infinity) - (b.minutes ?? Infinity));
}
