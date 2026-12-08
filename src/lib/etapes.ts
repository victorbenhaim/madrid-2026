// Ce qu'on sait d'une étape grâce à son lieu ou à son événement : coordonnées, lien d'itinéraire, trajet suivant.
import type { Etape } from '../data/types';
import { lieuParId } from '../data/lieux';
import { evenementParId } from '../data/agenda';
import { metres, trajetLibelle } from './distances';

export function coordsEtape(e: Etape): { lat: number; lon: number } | null {
  const l = e.lieuId ? lieuParId(e.lieuId) : undefined;
  if (l) return { lat: l.lat, lon: l.lon };
  const ev = e.evenementId ? evenementParId(e.evenementId) : undefined;
  if (ev?.lat != null && ev.lon != null) return { lat: ev.lat, lon: ev.lon };
  return null;
}

export function lienEtape(e: Etape): string | null {
  if (e.lien) return e.lien;
  const l = e.lieuId ? lieuParId(e.lieuId) : undefined;
  const ev = e.evenementId ? evenementParId(e.evenementId) : undefined;
  const q = l ? `${l.nom}, ${l.adresse}` : ev ? `${ev.lieu}, ${ev.adresse ?? 'Madrid'}` : null;
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : null;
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
