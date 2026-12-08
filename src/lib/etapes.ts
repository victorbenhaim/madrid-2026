// Ce qu'on sait d'une étape grâce à son lieu ou à son événement : coordonnées, lien d'itinéraire, trajet suivant.
import type { Etape } from '../data/types';
// Repères légers (générés) plutôt que tous les lieux : l'écran d'accueil reste rapide à ouvrir.
import { REPERES } from '../data/reperes';
import { metres, trajetLibelle } from './distances';

const repere = (e: Etape) => REPERES[e.lieuId ?? e.evenementId ?? ''];

export function coordsEtape(e: Etape): { lat: number; lon: number } | null {
  const r = repere(e);
  return r ? { lat: r.lat, lon: r.lon } : null;
}

export function lienEtape(e: Etape): string | null {
  if (e.lien) return e.lien;
  const r = repere(e);
  return r ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r.nom}, ${r.adresse}`)}` : null;
}

/** Le trajet à pied vers l'étape suivante, quand les deux ont un lieu sur le plan. */
export function trajetVers(e: Etape, suivante: Etape | undefined): string | null {
  if (!suivante || e.vers === 'vol') return null;
  const a = coordsEtape(e);
  const b = coordsEtape(suivante);
  if (!a || !b) return null;
  const m = metres(a, b);
  return m < 60 ? null : trajetLibelle(m);
}
