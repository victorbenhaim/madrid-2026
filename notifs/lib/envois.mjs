// Ce que le serveur décide, sans réseau ni fichier : planning recevable, rappels à envoyer, rappels ratés.
// L'app calcule elle-même le planning (son programme choisi est sur l'iPhone) ; le serveur ne fait que
// l'envoyer à l'heure. Chaque rappel part une seule fois, même si l'app renvoie son planning.

export const MAX_RAPPELS = 60;
export const MAX_ABONNES = 5;
// Un rappel en retard de plus de 3 h (serveur arrêté, par exemple) n'a plus de sens : il est sauté.
export const RETARD_MAX = 3 * 3600 * 1000;
const ID = /^[a-z0-9][a-z0-9-]{0,59}$/;
// Toucher la notification ouvre une page de l'app : rien d'autre qu'une adresse interne (#/…).
const ADRESSE = /^(\.\/)?(#\/[A-Za-z0-9/_-]*)?$/;

/** Le planning reçu, nettoyé ; null s'il n'est pas recevable. */
export function planningValide(planning, maintenant = Date.now()) {
  if (!Array.isArray(planning) || !planning.length || planning.length > MAX_RAPPELS) return null;
  const vus = new Set();
  const propre = [];
  for (const r of planning) {
    if (!r || typeof r !== 'object') return null;
    const { id, quand, titre, corps = '', url = './' } = r;
    if (typeof id !== 'string' || !ID.test(id) || vus.has(id)) return null;
    if (typeof quand !== 'string' || quand.length > 40) return null;
    const t = Date.parse(quand);
    // Entre hier et dans trois mois : au-delà, ce n'est plus le voyage.
    if (!Number.isFinite(t) || t < maintenant - 2 * 86400_000 || t > maintenant + 92 * 86400_000) return null;
    if (typeof titre !== 'string' || !titre.trim() || titre.length > 120) return null;
    if (typeof corps !== 'string' || corps.length > 600) return null;
    if (typeof url !== 'string' || url.length > 200 || !ADRESSE.test(url)) return null;
    vus.add(id);
    propre.push({ id, quand: new Date(t).toISOString(), titre: titre.trim(), corps: corps.trim(), url });
  }
  return propre.sort((a, b) => Date.parse(a.quand) - Date.parse(b.quand));
}

/** Ajoute ou remplace l'abonné (repéré par son adresse) ; ce qui est déjà parti le reste. */
export function avecAbonne(liste, abonnement, planning, maintenant = Date.now()) {
  const ancien = (liste || []).find((a) => a.endpoint === abonnement.endpoint);
  const reste = (liste || []).filter((a) => a.endpoint !== abonnement.endpoint);
  reste.push({
    endpoint: abonnement.endpoint,
    keys: { p256dh: abonnement.keys.p256dh, auth: abonnement.keys.auth },
    planning,
    envoyes: ancien?.envoyes ?? [],
    depuis: ancien?.depuis ?? maintenant,
  });
  return reste.slice(-MAX_ABONNES);
}

const pasEncore = (a) => (r) => !(a.envoyes || []).includes(r.id);

/** Les rappels à envoyer maintenant : leur heure est passée depuis moins de 3 h, et ils ne sont pas partis. */
export const dus = (a, maintenant = Date.now()) =>
  (a.planning || []).filter(pasEncore(a)).filter((r) => {
    const t = Date.parse(r.quand);
    return t <= maintenant && maintenant - t <= RETARD_MAX;
  });

/** Les rappels ratés (plus de 3 h de retard) : on les marque pour ne plus y revenir. */
export const rates = (a, maintenant = Date.now()) =>
  (a.planning || []).filter(pasEncore(a)).filter((r) => maintenant - Date.parse(r.quand) > RETARD_MAX);

/** Le prochain rappel à venir, pour le dire à l'app. */
export const prochain = (a, maintenant = Date.now()) =>
  (a.planning || []).filter(pasEncore(a)).map((r) => r.quand).find((q) => Date.parse(q) > maintenant) ?? null;

/** Ce qui part chiffré vers le téléphone : le service worker de l'app en fait la notification. */
export const charge = (r) => JSON.stringify({ titre: r.titre, corps: r.corps, url: r.url, tag: r.id });
