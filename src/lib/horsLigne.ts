// Prépare le hors ligne : une fois l'app installée et en ligne, on demande les tuiles du plan qui couvrent
// le centre de Madrid et la route de l'aéroport, ses polices et ses pictogrammes. Le service worker les garde :
// le plan s'affiche ensuite sans réseau. Refait au plus une fois par semaine, une fois TOUT gardé : après un essai
// raté (mauvais réseau), on recommence au lancement suivant (ce qui est déjà gardé revient du cache, sans réseau).
import { lire, ecrire } from './stockage';

const CLE = 'horsligne';
const ZONES = [
  // Centre : du Palacio Real au Retiro, d'Atocha à Chamberí, Movistar Arena compris.
  { o: -3.728, s: 40.392, e: -3.665, n: 40.445, zooms: [12, 13, 14] },
  // De l'hôtel à l'aéroport (terminal 1).
  { o: -3.72, s: 40.39, e: -3.55, n: 40.5, zooms: [10, 11, 12] },
];
const POLICES = ['Noto Sans Regular', 'Noto Sans Bold', 'Noto Sans Italic'];

const tuile = (lon: number, lat: number, z: number) => {
  const n = 2 ** z;
  const x = Math.floor(((lon + 180) / 360) * n);
  const r = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n);
  return [x, y] as const;
};

/** Le service worker est là pour garder ce qu'on télécharge (sinon, rien à préparer). */
async function serviceWorkerPret(): Promise<boolean> {
  if (!navigator.onLine || !('serviceWorker' in navigator)) return false;
  await navigator.serviceWorker.ready;
  return Boolean(navigator.serviceWorker.controller); // première visite : il prendra la main au prochain lancement
}

/** pret et chercher se remplacent pour les essais (outils/eprouver-automates.mjs). */
export async function preparerHorsLigne({ pret = serviceWorkerPret, chercher = (u: string) => fetch(u) }: { pret?: () => Promise<boolean>; chercher?: (u: string) => Promise<Response> } = {}): Promise<void> {
  const etat = lire<{ date: string } | null>(CLE, null);
  if (etat && Date.now() - new Date(etat.date).getTime() < 7 * 86400000) return;
  if (!(await pret())) return;
  try {
    const tj = await (await chercher('https://tiles.openfreemap.org/planet')).json();
    const modele: string = tj.tiles[0];
    const adresses = new Set<string>();
    for (const zone of ZONES) {
      for (const z of zone.zooms) {
        const [x0, y0] = tuile(zone.o, zone.n, z);
        const [x1, y1] = tuile(zone.e, zone.s, z);
        for (let x = x0; x <= x1; x += 1) for (let y = y0; y <= y1; y += 1) adresses.add(modele.replace('{z}', String(z)).replace('{x}', String(x)).replace('{y}', String(y)));
      }
    }
    for (const police of POLICES) for (const plage of ['0-255', '256-511']) adresses.add(`https://tiles.openfreemap.org/fonts/${encodeURIComponent(police)}/${plage}.pbf`);
    for (const suffixe of ['.json', '.png', '@2x.json', '@2x.png']) adresses.add(`https://tiles.openfreemap.org/sprites/ofm_f384/ofm${suffixe}`);
    const liste = [...adresses];
    // Par petits paquets, pour ne pas saturer le réseau du téléphone.
    let gardees = 0;
    for (let i = 0; i < liste.length; i += 6) {
      const paquet = await Promise.allSettled(liste.slice(i, i + 6).map((u) => chercher(u)));
      gardees += paquet.filter((r) => r.status === 'fulfilled' && r.value.ok).length;
    }
    if (gardees === liste.length) ecrire(CLE, { date: new Date().toISOString(), adresses: liste.length });
  } catch {
    /* réseau absent ou coupé : on réessaiera au prochain lancement */
  }
}
