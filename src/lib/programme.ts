// Calculs sur le programme : l'instant de chaque étape, l'ordre choisi au doigt, la prochaine station.
import type { Etape, Jour, Variante } from '../data/types';

// En décembre, ni l'Espagne ni Israël ne sont à l'heure d'été : décalages fixes pour toute la durée du séjour.
const DECALAGE: Record<string, string> = { 'Europe/Madrid': '+01:00', 'Asia/Jerusalem': '+02:00' };

/** L'instant d'une étape. Une heure avant 5 h appartient à la nuit du jour (donc au lendemain). */
export function instantEtape(jour: Jour, etape: Etape): Date {
  const [h = 0, m = 0] = etape.heure.split(':').map(Number);
  const base = new Date(`${jour.date}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00${DECALAGE[etape.fuseau ?? 'Europe/Madrid']}`);
  if (h < 5 && !jour.debutTot) base.setUTCDate(base.getUTCDate() + 1);
  return base;
}

/**
 * Les étapes dans l'ordre choisi par Victor. Une étape absente de cet ordre (un lieu ajouté depuis Explorer après
 * le réordonnancement) se range à son heure : juste avant la première étape qui venait après elle à l'origine.
 * `etapes` arrive rangé par heure (voir etapesDuJour).
 */
export function ordonner(etapes: Etape[], ordre: string[] | undefined): Etape[] {
  if (!ordre?.length) return etapes;
  const origine = new Map(etapes.map((e, i) => [e.id, i]));
  const range: Etape[] = [];
  const places = new Set<string>();
  for (const id of ordre) {
    const i = origine.get(id);
    if (i === undefined || places.has(id)) continue; // un ajout retiré depuis, ou un doublon
    range.push(etapes[i]!);
    places.add(id);
  }
  etapes.forEach((e, i) => {
    if (places.has(e.id)) return;
    const avant = range.findIndex((x) => origine.get(x.id)! > i);
    range.splice(avant === -1 ? range.length : avant, 0, e);
    places.add(e.id);
  });
  return range;
}

/** La clé d'ordre : un ordre par jour ET par programme choisi. */
export const cleOrdre = (date: string, variante: string) => (variante === 'prevu' ? date : `${date}:${variante}`);

/** La prochaine station : la première étape pas encore cochée dont l'heure n'est pas passée depuis plus de 30 min. */
export function prochaine(jour: Jour, etapes: Etape[], maintenant: Date, coches: string[]): Etape | null {
  return etapes.find((e) => !e.plusLeTemps && !coches.includes(e.id) && instantEtape(jour, e).getTime() + 30 * 60000 >= maintenant.getTime()) ?? null;
}

/** Les programmes du jour : le prévu, puis les variantes. */
export function programmesDu(jour: Jour): Variante[] {
  return [{ id: 'prevu', nom: jour.nomPrevu ?? 'Le prévu', idee: jour.titre, etapes: jour.etapes }, ...(jour.variantes ?? [])];
}

/** Un lieu ajouté par Victor depuis Explorer, à une heure de son choix. */
export interface Ajout { id: string; lieuId: string; titre: string; heure: string }

/** Les étapes du programme choisi, plus les lieux ajoutés, rangées par heure (la nuit après minuit à la fin). */
export function etapesDuJour(jour: Jour, choix: string | undefined, ajouts: Ajout[] = []): { variante: Variante; etapes: Etape[] } {
  const programmes = programmesDu(jour);
  const variante = programmes.find((v) => v.id === choix) ?? programmes[0]!;
  if (!ajouts.length) return { variante, etapes: variante.etapes };
  const rang = (h: string) => { const [a = 0, b = 0] = h.split(':').map(Number); return (a < 5 && !jour.debutTot ? a + 24 : a) * 60 + b; };
  const supplementaires: Etape[] = ajouts.map((a) => ({ id: a.id, heure: a.heure, titre: a.titre, lieuId: a.lieuId, vers: 'pied', ajout: true }));
  // Le trajet vers l'étape suivante reste celui de l'étape d'avant (à pied par défaut pour un ajout).
  const toutes = [...variante.etapes, ...supplementaires].sort((x, y) => rang(x.heure) - rang(y.heure));
  return { variante, etapes: toutes };
}
