// Les faits de chaque marque de l'onglet Shopping, calculés sur les relevés (jamais inventés), chacun avec son
// statut et ses sources : l'écart de prix avec Israël (le même calcul que « Où l'Espagne vaut le coup »),
// « introuvable en Israël », ses pièces, ses boutiques du jour.
import { COMPARAISON, COMPARAISON_MARQUES, INDISPENSABLES, MARQUES_ISRAEL, PIECES_COMPAREES } from '../data/shopping';
import { lieuParId } from '../data/lieux';
import type { MarqueVitrine } from '../data/marques';
import type { Indispensable, Lieu, Source, Statut } from '../data/types';
import { horaireDuJour, ouvertA } from './horaires';
import { metres, minutesAPied } from './distances';
import { dateLocale, morceaux } from './temps';

/** Au-delà, la boutique est « hors du centre » : on n'y va pas à pied (Las Rozas Village est à 25 km). */
const MARCHE_MAX = 45;

export interface ArticleEcart { nom: string; prixEspagne: number; prixIsrael: number; urlEs: string; urlIl: string; note?: string }
/** Une marque comparée : ses articles, l'écart moyen (non arrondi), le relevé, le statut (« à confirmer » si un prix l'est). */
export interface ComparaisonMarque { marque: string; taux: number; articles: ArticleEcart[]; ecart: number; releve: string; sources: Source[]; statut: Statut }

/** Ce qu'on paie en moins ici pour cet article, en % : (prix Israël − prix Espagne × taux) ÷ prix Israël. */
export const ecartDe = (a: { prixEspagne: number; prixIsrael: number }, taux: number) => ((a.prixIsrael - a.prixEspagne * taux) / a.prixIsrael) * 100;
const moyenne = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
const jourMois = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/** Toutes les marques comparées, de la plus avantageuse à la moins avantageuse. Calculé une fois. */
export const COMPARAISONS: ComparaisonMarque[] = (() => {
  const l: ComparaisonMarque[] = [];
  if (COMPARAISON?.articles.length) {
    const c = COMPARAISON;
    const arts = c.articles.map((a) => ({ ...a, nom: a.nom.replace(/\s*\(.*\)\s*$/, '') }));
    l.push({ marque: 'Zara', taux: c.taux, articles: arts, ecart: moyenne(arts.map((a) => ecartDe(a, c.taux))), releve: `le ${jourMois(c.consulte)} sur zara.com Espagne et Israël, au taux de la BCE`, statut: c.statut,
      sources: arts.slice(0, 1).flatMap((a) => [{ nom: 'zara.com Espagne', url: a.urlEs, consulte: c.consulte }, { nom: 'zara.com Israël', url: a.urlIl, consulte: c.consulte }]) });
  }
  const cm = COMPARAISON_MARQUES;
  if (cm) {
    for (const m of [...new Set(cm.articles.map((a) => a.marque))]) {
      const arts = cm.articles.filter((a) => a.marque === m);
      l.push({ marque: m, taux: cm.taux, articles: arts, ecart: moyenne(arts.map((a) => ecartDe(a, cm.taux))), statut: arts.every((a) => a.statut === 'verifie') ? 'verifie' : 'a-confirmer',
        releve: `le ${jourMois(arts[0]?.consulte ?? cm.tauxDate)} sur les sites officiels de ${m}, au taux de la Banque d’Israël`,
        sources: arts.flatMap((a) => [{ nom: `${m} Espagne`, url: a.urlEs, consulte: a.consulte }, { nom: `${m} Israël`, url: a.urlIl, consulte: a.consulte }]) });
    }
  }
  return l.sort((a, b) => b.ecart - a.ecart);
})();

export const comparaisonDe = (nom: string): ComparaisonMarque | null => COMPARAISONS.find((c) => c.marque === nom) ?? null;
/** Ce qu'on paie en moins ici, en % arrondi (positif = moins cher en Espagne) ; null si la marque n'a pas été comparée. */
export const ecartIsrael = (nom: string): number | null => {
  const c = comparaisonDe(nom);
  return c ? Math.round(c.ecart) : null;
};
/** Le nombre d'articles identiques comparés pour cette marque (0 si aucun). */
export const articlesComparesDe = (nom: string): number => comparaisonDe(nom)?.articles.length ?? 0;

const israel = (nom: string) => MARQUES_ISRAEL.find((m) => m.marque === nom && m.boutique === false && m.livraison === false && m.statut === 'verifie');
/** Vérifié : ni boutique ni livraison en Israël. */
export const introuvableEnIsrael = (nom: string): boolean => Boolean(israel(nom));
/** Les sources qui le disent (le site de la marque). */
export const sourcesIntrouvable = (nom: string): Source[] => israel(nom)?.sources ?? [];

export const piecesDe = (nom: string): Indispensable[] => [...INDISPENSABLES, ...PIECES_COMPAREES].filter((p) => p.marque === nom);

/**
 * Une boutique de la marque ce jour-là : l'horaire, ouverte ou non à cet instant (null si l'horaire du jour est
 * inconnu : on ne dit pas « fermée » sans le savoir), la marche depuis `depuis` (null : hors du centre).
 */
export interface BoutiqueDuJour { l: Lieu; horaire: string | null; ouverte: boolean | null; minutes: number | null }

export function boutiquesDe(m: MarqueVitrine, maintenant: Date, depuis: { lat: number; lon: number }): BoutiqueDuJour[] {
  const date = dateLocale(maintenant);
  const { heure, minute } = morceaux(maintenant);
  const jourSemaine = new Date(`${date}T12:00:00Z`).getUTCDay();
  return m.lieux.map((id) => lieuParId(id)).filter((l): l is Lieu => Boolean(l)).map((l) => {
    const min = minutesAPied(metres(depuis, l));
    const horaire = horaireDuJour(l.horaires, date);
    return { l, horaire, ouverte: horaire === null ? null : ouvertA(l.horaires, jourSemaine, heure * 60 + minute), minutes: min > MARCHE_MAX ? null : min };
  }).sort((a, b) => (a.minutes ?? Infinity) - (b.minutes ?? Infinity));
}
