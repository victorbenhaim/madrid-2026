// Distances à vol d'oiseau et temps de marche estimé : détour moyen de 20 % en ville, 4,8 km/h. Réglé le 14/12/2026 sur
// 6 trajets mesurés sur Google Maps depuis l'hôtel (Chueca 5 min, Sol 3 à 5, Santa Ana 5, Gran Vía 2, EME puis Scuffers 14) :
// avec 30 %, Sol, Santa Ana et Gran Vía sortaient 1 à 2 min trop longs.
// Toujours présentés comme des estimations (« environ ») : seul un itinéraire réel donne le temps exact.
export function metres(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371000;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const minutesAPied = (m: number) => Math.max(1, Math.round((m * 1.2) / 80));

/** « 12 min à pied » ou, au-delà de 35 min, une suggestion de métro ou de taxi. */
export function trajetLibelle(m: number): string {
  const min = minutesAPied(m);
  if (min <= 35) return `environ ${min} min à pied`;
  return `environ ${min} min à pied, plutôt métro ou taxi`;
}

export function kmLibelle(m: number): string {
  return m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`;
}
