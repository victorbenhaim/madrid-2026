// La position de Victor, seulement s'il l'accorde (bouton « Me situer », une fois). Gardée en mémoire le temps
// de la séance : jamais enregistrée, jamais envoyée. Seul « il a dit oui » est retenu, pour reprendre à l'ouverture.
// Suivie seulement quand l'écran qui s'en sert est devant lui (actif) : pas de GPS pour rien.
// Pour les captures et les tests : ?position=hotel ou ?position=40.4157,-3.7144 dans l'adresse.
import { useCallback, useEffect, useRef, useState } from 'react';
import { lire, ecrire } from './stockage';
import type { Point } from './copilote';

export type EtatPosition = 'eteinte' | 'recherche' | 'active' | 'refusee' | 'indisponible';
const CLE = 'position-accord';

function forcee(hotel: Point): Point | null {
  const v = new URLSearchParams(location.search).get('position');
  if (!v) return null;
  if (v === 'hotel') return { lat: hotel.lat, lon: hotel.lon };
  const [lat, lon] = v.split(',').map(Number);
  return Number.isFinite(lat) && Number.isFinite(lon) ? { lat: lat!, lon: lon! } : null;
}

export function usePosition(hotel: Point, actif: boolean): { position: Point | null; etat: EtatPosition; activer: () => void } {
  const [force] = useState(() => forcee(hotel));
  const [position, setPosition] = useState<Point | null>(force);
  const [etat, setEtat] = useState<EtatPosition>(force ? 'active' : 'eteinte');
  const suivi = useRef<number | null>(null);
  const estForcee = force !== null;

  const arreter = useCallback(() => {
    if (suivi.current !== null) navigator.geolocation.clearWatch(suivi.current);
    suivi.current = null;
  }, []);

  const demarrer = useCallback(() => {
    if (estForcee || suivi.current !== null) return;
    if (!('geolocation' in navigator)) { setEtat('indisponible'); return; }
    setEtat((x) => (x === 'active' ? x : 'recherche'));
    suivi.current = navigator.geolocation.watchPosition(
      (p) => { setPosition({ lat: p.coords.latitude, lon: p.coords.longitude }); setEtat('active'); ecrire(CLE, true); },
      (e) => {
        if (e.code === e.PERMISSION_DENIED) { ecrire(CLE, false); arreter(); setPosition(null); setEtat('refusee'); }
        else setEtat((x) => (x === 'active' ? x : 'indisponible'));
      },
      { enableHighAccuracy: true, maximumAge: 30_000, timeout: 20_000 },
    );
  }, [estForcee, arreter]);

  // Déjà accordée une fois : on reprend en silence quand l'écran revient devant ; on s'arrête quand il part.
  useEffect(() => {
    if (!actif) return;
    if (lire<boolean>(CLE, false)) demarrer();
    return arreter;
  }, [actif, demarrer, arreter]);

  return { position, etat, activer: demarrer };
}
