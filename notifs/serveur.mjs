// Les notifications du guide « Madrid · Diciembre 2026 » : un petit serveur Node sans dépendance.
// En ligne derrière le Caddy d'Afterz : https://afterz.today/madrid-notifs/ (Caddy retire ce préfixe).
//
// L'app (sur l'iPhone de Victor) s'abonne et envoie son planning : chaque rappel a une heure, un titre, un
// texte et la page de l'app à ouvrir. Ce serveur les envoie à l'heure, une seule fois, et rien d'autre.
// Aucune référence de réservation ici : le planning ne contient que le programme du voyage.
//
//   GET  /sante        état (pour Docker)        GET  /cle      la clé publique VAPID
//   POST /abonnement   abonnement + planning     POST /essai    une notification tout de suite
//   POST /couper       oublier l'abonnement      POST /journal  où l'activation a coincé (iPhone)

import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { abonnementMort, abonnementValide, clesVapid, ecrireJson, envoyer, lireJson } from './lib/push.mjs';
import { avecAbonne, charge, dus, planningValide, prochain, rates } from './lib/envois.mjs';

const PORT = Number(process.env.PORT) || 5240;
const DONNEES = process.env.NOTIFS_DONNEES || fileURLToPath(new URL('./donnees/', import.meta.url));
// Seule l'app a le droit d'appeler ce serveur depuis un navigateur.
const ORIGINES = (process.env.NOTIFS_ORIGINES || 'https://victorbenhaim.github.io').split(',').map((o) => o.trim());
// Apple refuse un sujet qui n'est pas une vraie adresse (403 BadJwtToken) : celle du site qui héberge ce serveur.
const SUJET = process.env.NOTIFS_CONTACT || 'https://afterz.today';
const TOUR = Number(process.env.NOTIFS_TOUR_MS) || 30_000;
const TAILLE_MAX = 64 * 1024;

let clesP = null;
const cles = () => (clesP ??= clesVapid(DONNEES));

// Une seule lecture-écriture du fichier des abonnés à la fois (requêtes et tournée d'envoi).
let file = Promise.resolve();
const enSerie = (f) => {
  const suite = file.then(f, f);
  file = suite.catch(() => {});
  return suite;
};
const abonnes = () => lireJson(DONNEES, 'abonnes.json', []);
const garder = (liste) => ecrireJson(DONNEES, 'abonnes.json', liste);

// ---------------------------------------------------------------- la tournée : toutes les 30 s
export async function tournee(maintenant = Date.now()) {
  return enSerie(async () => {
    const liste = await abonnes();
    const morts = new Set();
    let change = false;
    for (const a of liste) {
      a.envoyes ??= [];
      for (const r of rates(a, maintenant)) {
        a.envoyes.push(r.id);
        change = true;
        console.log(`[notifs] ${r.id} : trop tard, sautée`);
      }
      for (const r of dus(a, maintenant)) {
        try {
          const res = await envoyer(a, charge(r), await cles(), { sujet: SUJET, ttl: 3 * 3600 });
          if (res.statut < 300) {
            a.envoyes.push(r.id);
            change = true;
            console.log(`[notifs] ${r.id} : envoyée (${res.statut})`);
          } else if (abonnementMort(res.statut)) {
            morts.add(a.endpoint);
            console.log(`[notifs] abonnement oublié (${res.statut})`);
            break;
          } else {
            console.error(`[notifs] ${r.id} : refusée ${res.statut} ${res.detail || ''}`);
          }
        } catch (e) {
          console.error(`[notifs] ${r.id} : échec ${e.message}`);
        }
      }
    }
    if (change || morts.size) await garder(liste.filter((a) => !morts.has(a.endpoint)));
  });
}

// ---------------------------------------------------------------- les requêtes
function entetes(req) {
  const origine = req.headers.origin;
  const h = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  if (origine && ORIGINES.includes(origine)) {
    h['Access-Control-Allow-Origin'] = origine;
    h.Vary = 'Origin';
  }
  return h;
}

function json(req, res, statut, corps) {
  res.writeHead(statut, { ...entetes(req), 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(corps));
}

async function lireCorps(req) {
  let taille = 0;
  const morceaux = [];
  for await (const m of req) {
    taille += m.length;
    if (taille > TAILLE_MAX) throw Object.assign(new Error('trop gros'), { statut: 413 });
    morceaux.push(m);
  }
  try {
    return JSON.parse(Buffer.concat(morceaux).toString('utf8') || '{}');
  } catch {
    throw Object.assign(new Error('JSON illisible'), { statut: 400 });
  }
}

const net = (v, n) => String(v ?? '').replace(/[^\p{L}\p{N} .,:;'’()/_-]/gu, ' ').slice(0, n);

async function repondre(req, res) {
  const p = new URL(req.url, 'http://x').pathname;
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { ...entetes(req), 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' });
    return res.end();
  }
  if (req.method === 'GET' && p === '/sante') return json(req, res, 200, { ok: true, abonnes: (await abonnes()).length });
  if (req.method === 'GET' && p === '/cle') return json(req, res, 200, { cle: (await cles()).publique });
  if (req.method !== 'POST') return json(req, res, 404, { erreur: 'introuvable' });

  const d = await lireCorps(req);
  if (p === '/journal') {
    console.log(`[notifs] téléphone : étape ${net(d.etape, 20)} → ${net(d.erreur, 160)}`);
    return json(req, res, 200, { ok: true });
  }
  if (p === '/couper') {
    await enSerie(async () => garder((await abonnes()).filter((a) => a.endpoint !== d.endpoint)));
    return json(req, res, 200, { ok: true });
  }
  if (p === '/abonnement') {
    if (!abonnementValide(d.abonnement)) return json(req, res, 400, { erreur: 'abonnement invalide' });
    const planning = planningValide(d.planning);
    if (!planning) return json(req, res, 400, { erreur: 'planning invalide' });
    const a = await enSerie(async () => {
      const liste = avecAbonne(await abonnes(), d.abonnement, planning);
      await garder(liste);
      return liste.find((x) => x.endpoint === d.abonnement.endpoint);
    });
    return json(req, res, 200, { ok: true, total: planning.length, prochain: prochain(a) });
  }
  if (p === '/essai') {
    const a = (await abonnes()).find((x) => x.endpoint === d.endpoint);
    if (!a) return json(req, res, 404, { erreur: 'abonnement inconnu' });
    const r = await envoyer(a, charge({ id: 'essai', titre: 'Notifications du voyage', corps: 'C’est activé : ta journée chaque matin, les gratuités du jour, YASS! une heure avant, l’arrivée et le départ.', url: './#/conseils/avant' }), await cles(), { sujet: SUJET, ttl: 600 });
    if (abonnementMort(r.statut)) await enSerie(async () => garder((await abonnes()).filter((x) => x.endpoint !== d.endpoint)));
    return json(req, res, 200, { ok: r.statut < 300, statut: r.statut });
  }
  return json(req, res, 404, { erreur: 'introuvable' });
}

const serveur = http.createServer((req, res) => {
  repondre(req, res).catch((e) => {
    if (!e.statut) console.error(`[notifs] ${e.message}`);
    if (!res.headersSent) json(req, res, e.statut || 500, { erreur: e.statut ? e.message : 'erreur' });
  });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  serveur.listen(PORT, () => console.log(`[notifs] prêt sur le port ${PORT}`));
  setInterval(() => { tournee().catch((e) => console.error(`[notifs] tournée : ${e.message}`)); }, TOUR);
}
