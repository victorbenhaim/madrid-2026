// Les essais du serveur des notifications, de bout en bout : un faux service push local reçoit les envois,
// vérifie la signature VAPID et DÉCHIFFRE chaque message avec la clé du « téléphone ».
// node --test test/*.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDecipheriv, createECDH, createPublicKey, hkdfSync, randomBytes, verify } from 'node:crypto';
import { planningValide, dus, rates, avecAbonne, prochain } from '../lib/envois.mjs';

const b64u = (o) => Buffer.from(o).toString('base64url');
const deB64u = (t) => Buffer.from(String(t), 'base64url');

// ---------------------------------------------------------------- le faux service push
const recus = [];
let refuser = new Set();
const service = http.createServer((req, res) => {
  const morceaux = [];
  req.on('data', (m) => morceaux.push(m));
  req.on('end', () => {
    const chemin = new URL(req.url, 'http://x').pathname;
    recus.push({ chemin, entetes: req.headers, corps: Buffer.concat(morceaux) });
    res.writeHead(refuser.has(chemin) ? 410 : 201).end();
  });
});

// Un « téléphone » : sa paire de clés et son secret, comme ceux qu'iOS fabrique en s'abonnant.
function telephone(nom) {
  const ecdh = createECDH('prime256v1');
  ecdh.generateKeys();
  const auth = randomBytes(16);
  return { ecdh, auth, abonnement: { endpoint: `${ORIGINE_SERVICE}/push/${nom}`, keys: { p256dh: b64u(ecdh.getPublicKey()), auth: b64u(auth) } } };
}

// RFC 8291 à l'envers : ce que fait l'iPhone en recevant le message.
function dechiffrer(corps, tel) {
  const sel = corps.subarray(0, 16);
  const longueur = corps[20];
  const cleServeur = corps.subarray(21, 21 + longueur);
  const chiffre = corps.subarray(21 + longueur);
  const partage = tel.ecdh.computeSecret(cleServeur);
  const info = Buffer.concat([Buffer.from('WebPush: info\0'), tel.ecdh.getPublicKey(), cleServeur]);
  const ikm = Buffer.from(hkdfSync('sha256', partage, tel.auth, info, 32));
  const cle = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: nonce\0'), 12));
  const d = createDecipheriv('aes-128-gcm', cle, nonce);
  d.setAuthTag(chiffre.subarray(-16));
  const clair = Buffer.concat([d.update(chiffre.subarray(0, -16)), d.final()]);
  return JSON.parse(clair.subarray(0, clair.lastIndexOf(2)).toString('utf8'));
}

// La signature VAPID, vérifiée avec la clé publique que donne /cle.
function verifierVapid(entete, clePublique) {
  const [, jwt, k] = /^vapid t=([^,]+), k=(.+)$/.exec(entete) ?? [];
  assert.equal(k, clePublique, 'la clé annoncée est celle de /cle');
  const [e, c, s] = jwt.split('.');
  const brute = deB64u(clePublique);
  const cle = createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: b64u(brute.subarray(1, 33)), y: b64u(brute.subarray(33)) }, format: 'jwk' });
  assert.ok(verify('sha256', Buffer.from(`${e}.${c}`), { key: cle, dsaEncoding: 'ieee-p1363' }, deB64u(s)), 'signature VAPID valide');
  return JSON.parse(deB64u(c).toString('utf8'));
}

// ---------------------------------------------------------------- le serveur des notifications
let ORIGINE_SERVICE = '';
let BASE = '';
let dossier = '';
let processus = null;
let journal = '';
const APP = 'http://localhost:5321';

before(async () => {
  await new Promise((ok) => service.listen(0, '127.0.0.1', ok));
  ORIGINE_SERVICE = `http://127.0.0.1:${service.address().port}`;
  dossier = await mkdtemp(join(tmpdir(), 'madrid-notifs-'));
  const port = 5600 + Math.floor(Math.random() * 300);
  BASE = `http://127.0.0.1:${port}`;
  processus = spawn(process.execPath, ['serveur.mjs'], {
    cwd: new URL('..', import.meta.url).pathname,
    env: { ...process.env, PORT: String(port), NOTIFS_DONNEES: dossier, NOTIFS_SERVICE_ESSAI: ORIGINE_SERVICE, NOTIFS_TOUR_MS: '150', NOTIFS_ORIGINES: APP, NOTIFS_CONTACT: 'https://afterz.today' },
  });
  processus.stdout.on('data', (d) => { journal += d; });
  processus.stderr.on('data', (d) => { journal += d; });
  for (let i = 0; i < 50 && !journal.includes('prêt'); i += 1) await new Promise((ok) => setTimeout(ok, 100));
  assert.ok(journal.includes('prêt'), `le serveur démarre (${journal})`);
});

after(async () => {
  processus?.kill();
  service.close();
  await rm(dossier, { recursive: true, force: true });
});

const appel = (chemin, corps, entetes = {}) => fetch(`${BASE}${chemin}`, {
  method: corps === undefined ? 'GET' : 'POST',
  headers: { 'Content-Type': 'application/json', Origin: APP, ...entetes },
  body: corps === undefined ? undefined : typeof corps === 'string' ? corps : JSON.stringify(corps),
});
const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
const iso = (decalageMin) => new Date(Date.now() + decalageMin * 60_000).toISOString();
const rappel = (id, decalageMin, extra = {}) => ({ id, quand: iso(decalageMin), titre: `Titre ${id}`, corps: `Texte ${id}`, url: './#/', ...extra });

// ---------------------------------------------------------------- les règles, sans réseau
test('planning : refusé s’il sort du voyage ou ouvre autre chose que l’app', () => {
  assert.ok(planningValide([rappel('a', 10)]));
  assert.equal(planningValide([]), null, 'vide');
  assert.equal(planningValide([rappel('a', 10), rappel('a', 20)]), null, 'deux fois le même id');
  assert.equal(planningValide([rappel('a', 10, { url: 'javascript:alert(1)' })]), null, 'adresse javascript:');
  assert.equal(planningValide([rappel('a', 10, { url: 'https://exemple.com/' })]), null, 'adresse extérieure');
  assert.equal(planningValide([rappel('a', 200 * 24 * 60)]), null, 'dans plus de trois mois');
  assert.equal(planningValide([rappel('a', 10, { titre: 'x'.repeat(121) })]), null, 'titre trop long');
  assert.equal(planningValide(Array.from({ length: 61 }, (_, i) => rappel(`r${i}`, 10 + i))), null, 'plus de 60 rappels');
  assert.equal(planningValide([rappel('a', 10, { quand: 'demain' })]), null, 'heure illisible');
});

test('rappels dus : l’heure passée de moins de 3 h, jamais deux fois ; au-delà, ratés', () => {
  const a = { planning: planningValide([rappel('passe', -1), rappel('vieux', -4 * 60), rappel('futur', 60)]), envoyes: [] };
  assert.deepEqual(dus(a).map((r) => r.id), ['passe']);
  assert.deepEqual(rates(a).map((r) => r.id), ['vieux']);
  assert.equal(Date.parse(prochain(a)) > Date.now(), true);
  a.envoyes.push('passe');
  assert.deepEqual(dus(a).map((r) => r.id), [], 'déjà parti');
});

test('renvoyer le planning garde ce qui est déjà parti', () => {
  const ab = { endpoint: 'https://web.push.apple.com/x', keys: { p256dh: 'p', auth: 'a' } };
  let liste = avecAbonne([], ab, planningValide([rappel('a', -1)]));
  liste[0].envoyes.push('a');
  liste = avecAbonne(liste, ab, planningValide([rappel('a', -1), rappel('b', 5)]));
  assert.equal(liste.length, 1);
  assert.deepEqual(liste[0].envoyes, ['a']);
});

// ---------------------------------------------------------------- de bout en bout
test('santé, clé publique, et CORS réservé à l’app', async () => {
  const s = await (await appel('/sante')).json();
  assert.equal(s.ok, true);
  const { cle } = await (await appel('/cle')).json();
  assert.equal(deB64u(cle).length, 65);
  const pre = await fetch(`${BASE}/abonnement`, { method: 'OPTIONS', headers: { Origin: APP, 'Access-Control-Request-Method': 'POST' } });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get('access-control-allow-origin'), APP);
  const autre = await fetch(`${BASE}/abonnement`, { method: 'OPTIONS', headers: { Origin: 'https://ailleurs.example' } });
  assert.equal(autre.headers.get('access-control-allow-origin'), null, 'une autre origine n’est pas autorisée');
});

test('abonnement : un rappel dû part une seule fois, chiffré et signé ; le futur attend, le raté est sauté', async () => {
  const tel = telephone('victor');
  const { cle } = await (await appel('/cle')).json();
  const planning = [rappel('maintenant', -1, { titre: 'Ta journée', corps: '10 h 30 Zara, Gran Vía 34', url: './#/' }), rappel('trop-vieux', -5 * 60), rappel('plus-tard', 90)];
  const r = await appel('/abonnement', { abonnement: tel.abonnement, planning });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('access-control-allow-origin'), APP);
  const j = await r.json();
  assert.equal(j.ok, true);
  assert.equal(j.total, 3);
  assert.equal(Date.parse(j.prochain) > Date.now(), true);
  await attendre(900);
  const pour = recus.filter((x) => x.chemin === '/push/victor');
  assert.equal(pour.length, 1, 'un seul envoi : le rappel dû');
  const e = pour[0].entetes;
  assert.equal(e['content-encoding'], 'aes128gcm');
  assert.equal(e.ttl, String(3 * 3600));
  const jeton = verifierVapid(e.authorization, cle);
  assert.equal(jeton.aud, ORIGINE_SERVICE);
  assert.equal(jeton.sub, 'https://afterz.today');
  assert.deepEqual(dechiffrer(pour[0].corps, tel), { titre: 'Ta journée', corps: '10 h 30 Zara, Gran Vía 34', url: './#/', tag: 'maintenant' });
  // L'app renvoie son planning (un choix de programme a changé) : rien ne repart.
  await appel('/abonnement', { abonnement: tel.abonnement, planning });
  await attendre(600);
  assert.equal(recus.filter((x) => x.chemin === '/push/victor').length, 1, 'pas de second envoi');
  assert.match(journal, /trop-vieux : trop tard, sautée/);
});

test('essai : une notification tout de suite, déchiffrable', async () => {
  const tel = telephone('essai');
  await appel('/abonnement', { abonnement: tel.abonnement, planning: [rappel('loin', 600)] });
  const r = await (await appel('/essai', { endpoint: tel.abonnement.endpoint })).json();
  assert.equal(r.ok, true);
  const m = recus.filter((x) => x.chemin === '/push/essai');
  assert.equal(m.length, 1);
  const contenu = dechiffrer(m[0].corps, tel);
  assert.equal(contenu.tag, 'essai');
  assert.match(contenu.corps, /C’est activé/);
  assert.equal((await appel('/essai', { endpoint: `${ORIGINE_SERVICE}/push/inconnu` })).status, 404);
});

test('un abonnement mort (410) est oublié ; « couper » l’oublie aussi', async () => {
  const tel = telephone('mort');
  refuser.add('/push/mort');
  const avant = (await (await appel('/sante')).json()).abonnes;
  await appel('/abonnement', { abonnement: tel.abonnement, planning: [rappel('du', -1)] });
  await attendre(900);
  assert.equal((await (await appel('/sante')).json()).abonnes, avant, 'oublié après le 410');
  const tel2 = telephone('coupe');
  await appel('/abonnement', { abonnement: tel2.abonnement, planning: [rappel('loin', 600)] });
  const n = (await (await appel('/sante')).json()).abonnes;
  await appel('/couper', { endpoint: tel2.abonnement.endpoint });
  assert.equal((await (await appel('/sante')).json()).abonnes, n - 1);
});

test('refus : service inconnu, planning invalide, corps trop gros, JSON illisible', async () => {
  const tel = telephone('x');
  const faux = { ...tel.abonnement, endpoint: 'https://ailleurs.example/push/1' };
  assert.equal((await appel('/abonnement', { abonnement: faux, planning: [rappel('a', 10)] })).status, 400);
  assert.equal((await appel('/abonnement', { abonnement: tel.abonnement, planning: [rappel('a', 10, { url: 'javascript:x' })] })).status, 400);
  assert.equal((await appel('/abonnement', 'x'.repeat(70 * 1024))).status, 413);
  assert.equal((await appel('/abonnement', '{pas du json')).status, 400);
  assert.equal((await appel('/rien')).status, 404);
});
