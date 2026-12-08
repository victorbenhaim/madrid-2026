// Calculs sur le programme : l'instant de chaque étape, l'ordre choisi au doigt, la prochaine station.
import type { Etape, Jour } from '../data/types';

// En décembre, ni l'Espagne ni Israël ne sont à l'heure d'été : décalages fixes pour toute la durée du séjour.
const DECALAGE: Record<string, string> = { 'Europe/Madrid': '+01:00', 'Asia/Jerusalem': '+02:00' };

/** L'instant d'une étape. Une heure avant 5 h appartient à la nuit du jour (donc au lendemain). */
export function instantEtape(jour: Jour, etape: Etape): Date {
  const [h = 0, m = 0] = etape.heure.split(':').map(Number);
  const base = new Date(`${jour.date}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00${DECALAGE[etape.fuseau ?? 'Europe/Madrid']}`);
  if (h < 5) base.setUTCDate(base.getUTCDate() + 1);
  return base;
}

/** Les étapes dans l'ordre choisi par Victor (les nouvelles étapes se rangent à leur place d'origine). */
export function ordonner(jour: Jour, ordre: string[] | undefined): Etape[] {
  if (!ordre?.length) return jour.etapes;
  const rang = new Map(ordre.map((id, i) => [id, i]));
  return [...jour.etapes].sort((a, b) => (rang.get(a.id) ?? jour.etapes.indexOf(a) + 1000) - (rang.get(b.id) ?? jour.etapes.indexOf(b) + 1000));
}

/** La prochaine station : la première étape pas encore cochée dont l'heure n'est pas passée depuis plus de 30 min. */
export function prochaine(jour: Jour, etapes: Etape[], maintenant: Date, coches: string[]): Etape | null {
  return etapes.find((e) => !coches.includes(e.id) && instantEtape(jour, e).getTime() + 30 * 60000 >= maintenant.getTime()) ?? null;
}
