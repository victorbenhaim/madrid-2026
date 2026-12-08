// L'heure qu'il est, rafraîchie toutes les 30 s et au retour dans l'app.
// Pour essayer l'app à un autre moment : ?maintenant=2026-12-17T09:41:00%2B02:00 dans l'adresse.
import { useEffect, useState } from 'react';

function lireForcage(): Date | null {
  const brut = new URLSearchParams(location.search).get('maintenant')
    ?? new URLSearchParams(location.hash.split('?')[1] ?? '').get('maintenant');
  if (!brut) return null;
  const d = new Date(brut);
  return Number.isNaN(d.getTime()) ? null : d;
}

const forcage = lireForcage();
export const tempsForce = forcage !== null;

export function useMaintenant(): Date {
  const [maintenant, setMaintenant] = useState(() => forcage ?? new Date());
  useEffect(() => {
    if (forcage) return;
    const tic = () => setMaintenant(new Date());
    const minuteur = setInterval(tic, 30_000);
    const visible = () => { if (document.visibilityState === 'visible') tic(); };
    document.addEventListener('visibilitychange', visible);
    return () => { clearInterval(minuteur); document.removeEventListener('visibilitychange', visible); };
  }, []);
  return maintenant;
}
