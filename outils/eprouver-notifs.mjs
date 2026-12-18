// Les notifications du voyage, éprouvées de bout en bout (src/lib/notifs.ts, src/components/NotifsVoyage.tsx,
// public/notifs-sw.js, serveur notifs/) :
//  1. le planning : les heures (Madrid, Israël), le programme CHOISI, YASS! seulement, rien qui double le Calendrier,
//     chaque gratuité recoupée avec la fiche du lieu, rien de privé ;
//  2. dans l'app (WebKit, profil iPhone, posée sur l'écran d'accueil) : activer, essai, couper, le rappel
//     d'Aujourd'hui, le planning renvoyé quand le programme change, avec le VRAI serveur lancé ici et un faux service
//     push qui déchiffre l'essai. Le WebKit de Playwright n'a pas de service push : l'abonnement est un double ;
//  3. le service worker : la notification affichée, la bonne page ouverte au toucher.
// node outils/eprouver-notifs.mjs   (il faut le serveur de développement madrid-app sur 5321)
import { webkit, devices } from 'playwright';
import http from 'node:http';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createDecipheriv, createECDH, hkdfSync, randomBytes } from 'node:crypto';
import { planningValide } from '../notifs/lib/envois.mjs';

const RACINE = path.resolve(import.meta.dirname, '..');
const BASE = 'http://localhost:5321/madrid-2026/';
const echecs = [];
const verifier = (ok, quoi) => { console.log(`${ok ? 'OK    ' : 'ÉCHEC '} ${quoi}`); if (!ok) echecs.push(quoi); };
const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
const b64u = (o) => Buffer.from(o).toString('base64url');

// ---------------------------------------------------------------- le faux service push et le vrai serveur
const recus = [];
const service = http.createServer((req, res) => {
  const m = [];
  req.on('data', (x) => m.push(x));
  req.on('end', () => { recus.push({ chemin: req.url, corps: Buffer.concat(m) }); res.writeHead(201).end(); });
});
await new Promise((ok) => service.listen(0, '127.0.0.1', ok));
const SERVICE = `http://127.0.0.1:${service.address().port}`;
const tel = createECDH('prime256v1');
tel.generateKeys();
const auth = randomBytes(16);
const ABONNEMENT = { endpoint: `${SERVICE}/push/iphone`, expirationTime: null, keys: { p256dh: b64u(tel.getPublicKey()), auth: b64u(auth) } };
function dechiffrer(corps) {
  const sel = corps.subarray(0, 16);
  const n = corps[20];
  const cleServeur = corps.subarray(21, 21 + n);
  const chiffre = corps.subarray(21 + n);
  const ikm = Buffer.from(hkdfSync('sha256', tel.computeSecret(cleServeur), auth, Buffer.concat([Buffer.from('WebPush: info\0'), tel.getPublicKey(), cleServeur]), 32));
  const d = createDecipheriv('aes-128-gcm', Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: aes128gcm\0'), 16)), Buffer.from(hkdfSync('sha256', ikm, sel, Buffer.from('Content-Encoding: nonce\0'), 12)));
  d.setAuthTag(chiffre.subarray(-16));
  const clair = Buffer.concat([d.update(chiffre.subarray(0, -16)), d.final()]);
  return JSON.parse(clair.subarray(0, clair.lastIndexOf(2)).toString('utf8'));
}

const DONNEES = await mkdtemp(path.join(tmpdir(), 'madrid-notifs-app-'));
const PORT = 5900 + Math.floor(Math.random() * 90);
const LOCAL = `http://127.0.0.1:${PORT}`;
let journal = '';
const serveur = spawn(process.execPath, ['serveur.mjs'], {
  cwd: path.join(RACINE, 'notifs'),
  env: { ...process.env, PORT: String(PORT), NOTIFS_DONNEES: DONNEES, NOTIFS_SERVICE_ESSAI: SERVICE, NOTIFS_TOUR_MS: '400', NOTIFS_ORIGINES: 'http://localhost:5321', NOTIFS_CONTACT: 'https://afterz.today' },
});
serveur.stdout.on('data', (d) => { journal += d; });
serveur.stderr.on('data', (d) => { journal += d; });
for (let i = 0; i < 50 && !journal.includes('prêt'); i += 1) await attendre(100);
const abonnesDuServeur = async () => JSON.parse(await readFile(path.join(DONNEES, 'abonnes.json'), 'utf8').catch(() => '[]'));

const nav = await webkit.launch();
try {
  // ---------------------------------------------------------------- 1. le planning
  {
    const ctx = await nav.newContext({ ...devices['iPhone 15 Pro'], locale: 'fr-FR' });
    const page = await ctx.newPage();
    await page.goto(`${BASE}?fige=1#/`);
    await page.waitForTimeout(800);
    const r = await page.evaluate(async (racine) => {
      const { planningNotifs } = await import(`${racine}src/lib/notifs.ts`);
      const { LIEUX } = await import(`${racine}src/data/lieux.ts`);
      const { AGENDA } = await import(`${racine}src/data/agenda.ts`);
      const { PROGRAMME } = await import(`${racine}src/data/programme.ts`);
      const vide = { choix: {}, ordres: {}, ajouts: {} };
      const base = planningNotifs(vide);
      const j2 = PROGRAMME.find((j) => j.numero === 2);
      const autre = j2.variantes[0];
      const choisi = planningNotifs({ choix: { '2026-12-18': autre.id }, ordres: {}, ajouts: { '2026-12-19': [{ id: 'ajout-1', lieuId: 'lovo-cocktail-bar', titre: 'Un verre au Lovo', heure: '23:30' }] } });
      const fiche = (id) => { const l = LIEUX.find((x) => x.id === id); return `${l.prix} ${l.aFaire.join(' ')}`; };
      const ev = (id) => AGENDA.find((x) => x.id === id);
      return {
        base, choisi, autre: { id: autre.id, nom: autre.nom, premiere: autre.etapes[0] }, bus: PROGRAMME.find((j) => j.numero === 1).etapes.find((e) => e.id === 'j1-bus'),
        faits: { prado: fiche('museo-del-prado'), reina: fiche('museo-reina-sofia'), thyssen: fiche('museo-thyssen-bornemisza'), palais: fiche('palacio-real-de-madrid'), galeria: fiche('galeria-de-las-colecciones-reales'), jeronimos: ev('navidad-en-los-jeronimos')?.heure, funk: ev('nacion-funk-sabatini')?.heure },
      };
    }, BASE);
    // Les heures s'écrivent avec des espaces insécables (« 13 h 05 ») : on les lit comme des espaces ordinaires.
    const clair = (x) => ({ ...x, titre: x.titre.replace(/\u00a0/g, ' '), corps: x.corps.replace(/\u00a0/g, ' ') });
    const p = r.base.map(clair);
    const ids = p.map((n) => n.id).join(',');
    verifier(ids === 'aller-ben-gurion,arrivee-madrid,journee-2026-12-18,gratuit-2026-12-18,yass,journee-2026-12-19,gratuit-2026-12-19,journee-2026-12-20,gratuit-2026-12-20,journee-2026-12-21,gratuit-2026-12-21,depart-cle,depart-detaxe',
      `1. Planning : 13 notifications, dans l’ordre (${ids})`);
    const q = Object.fromEntries(p.map((n) => [n.id, n.quand]));
    const heures = {
      'aller-ben-gurion': '2026-12-17T09:00:00.000Z', // 11 h en Israël, 2 h 05 avant le terminal 3 à 13 h 05
      'arrivee-madrid': '2026-12-17T19:40:00.000Z', // 20 h 40 à Madrid, 10 min après l'atterrissage
      'journee-2026-12-18': '2026-12-18T08:00:00.000Z', // 9 h à Madrid
      'yass': '2026-12-18T22:15:00.000Z', // 23 h 15 le vendredi 18, une heure avant 0 h 15
      'gratuit-2026-12-18': '2026-12-18T16:30:00.000Z', 'gratuit-2026-12-20': '2026-12-20T15:30:00.000Z', 'gratuit-2026-12-21': '2026-12-21T14:00:00.000Z',
      'depart-cle': '2026-12-22T03:50:00.000Z', // 4 h 50, dix minutes avant le taxi de 5 h
      'depart-detaxe': '2026-12-22T04:25:00.000Z', // 5 h 25, au terminal 1
    };
    const fausses = Object.entries(heures).filter(([id, h]) => q[id] !== h).map(([id]) => `${id} ${q[id]}`);
    verifier(!fausses.length, `1. Heures justes, à Madrid et en Israël (${fausses.join(' ; ') || 'toutes'})`);
    const n = (id) => p.find((x) => x.id === id);
    verifier(/terminal 3 à 13 h 05/.test(n('aller-ben-gurion').corps) && /UX1302 décolle à 16 h 05/.test(n('aller-ben-gurion').corps), `1. Le 17 : terminal 3 à 13 h 05, vol à 16 h 05 (« ${n('aller-ben-gurion').corps} »)`);
    const bus = `${r.bus.titre} : ${r.bus.detail}.`.replace(/\u00a0/g, ' ');
    verifier(n('arrivee-madrid').corps === bus && /Taxi : 33 € fixe/.test(bus), `1. À l’atterrissage : le bus Exprés et le taxi, tels que dans le programme (« ${n('arrivee-madrid').corps} »)`);
    verifier(/^Vendredi 18 : /.test(n('journee-2026-12-18').titre) && /^12 h Fuencarral/.test(n('journee-2026-12-18').corps.split('\n')[0]), `1. Chaque matin : « ${n('journee-2026-12-18').titre} », puis heure par heure (« ${n('journee-2026-12-18').corps.split('\n')[0]} »)`);
    verifier(/Sala But, Calle de Barceló 11 : 0 h 15 \(portes à 23 h 59\)/.test(n('yass').corps), `1. YASS! une heure avant, avec la salle (« ${n('yass').corps} »)`);
    const soirees = p.filter((x) => /Zahara|Raphael|Melendi|Poveda|Mesías|SIX/.test(`${x.titre}`));
    verifier(!soirees.length, '1. Soirées : YASS! seulement (aucune notification pour Zahara, Raphael, Melendi…)');
    const doublons = p.filter((x) => /S’enregistrer|Enregistrement|^Vol |Réveil|Taxi pour le terminal|Réserver le taxi/.test(x.titre));
    verifier(!doublons.length, '1. Rien ne double les 8 rappels du Calendrier (enregistrements, vols, réveil, taxi)');
    // Les gratuités, recoupées avec les fiches : le 18 est un vendredi, le 19 un samedi, le 20 un dimanche, le 21 un lundi.
    const f = r.faits;
    const recoupe = [
      ['Prado lun-sam 18-20 h', /lun-sam 18:00-20:00/.test(f.prado) && /Prado de 18 h à 20 h/.test(n('gratuit-2026-12-18').corps)],
      ['Prado dimanche 17-19 h', /dim\/jours fériés 17:00-19:00/.test(f.prado) && /Prado de 17 h à 19 h/.test(n('gratuit-2026-12-20').corps)],
      ['Reina Sofía lun et mer-sam 19-21 h', /lun et mer-sam 19:00-21:00/.test(f.reina) && /Reina Sofía de 19 h à 21 h/.test(n('gratuit-2026-12-19').corps)],
      ['Thyssen samedi 21-23 h', /samedi 21:00-23:00/.test(f.thyssen) && /Thyssen de 21 h à 23 h/.test(n('gratuit-2026-12-19').corps) && !/Thyssen/.test(n('gratuit-2026-12-18').corps)],
      ['Thyssen lundi jusqu’à 16 h', /lundi 12:00-16:00/.test(f.thyssen) && /Thyssen jusqu’à 16 h/.test(n('gratuit-2026-12-21').corps)],
      ['Palais royal : entrer avant 17 h', /entre avant 17 h/.test(f.palais) && /ni la pharmacie/.test(f.palais) && /entre avant 17 h/.test(n('gratuit-2026-12-21').corps)],
      ['Galería : entrer avant 19 h 15', /entre avant 19 h 15/.test(f.galeria) && /entre avant 19 h 15/.test(n('gratuit-2026-12-21').corps)],
      ['Jerónimos dès 18 h 30', /^18:30/.test(f.jeronimos ?? '') && /Jerónimos dès 18 h 30/.test(n('gratuit-2026-12-21').corps)],
      ['Nación Funk à 19 h, gratuité à confirmer', f.funk === '19:00' && /Nación Funk All-Stars à 19 h .*gratuité à confirmer/.test(n('gratuit-2026-12-21').corps)],
    ].filter(([, ok]) => !ok).map(([nom]) => nom);
    verifier(!recoupe.length, `1. Chaque gratuité est celle de la fiche du lieu (${recoupe.join(' ; ') || 'toutes recoupées'})`);
    verifier(!/Regina|Alcal|PNR|FlyAll|Coffre|Référence|513883/i.test(JSON.stringify(p).replace('rien du Coffre', '')), '1. Rien de privé dans le planning (ni hôtel, ni référence)');
    const valide = planningValide(p, Date.parse('2026-12-15T12:00:00Z'));
    verifier(valide?.length === 13, '1. Le serveur accepte ce planning tel quel (mêmes règles que notifs/lib/envois.mjs)');
    const c = r.choisi.map(clair);
    const matin = c.find((x) => x.id === 'journee-2026-12-18');
    verifier(matin.titre === `Vendredi 18 : ${r.autre.nom}` && matin.corps.includes(r.autre.premiere.titre), `1. Le programme CHOISI : « ${matin.titre} » (variante ${r.autre.id})`);
    verifier(c.find((x) => x.id === 'journee-2026-12-19').corps.includes('23 h 30 Un verre au Lovo'), '1. Un lieu ajouté au programme apparaît dans la journée');
    await ctx.close();
  }

  // ---------------------------------------------------------------- 2. dans l'app
  const doubles = (installee, permission = 'default') => ({ installee, permission, abonnement: ABONNEMENT });
  const preparer = async (ctx) => {
    await ctx.addInitScript((o) => {
      if (o.installee) Object.defineProperty(navigator, 'standalone', { configurable: true, get: () => true });
      // Comme sur l'iPhone, la permission accordée reste acquise d'une ouverture à l'autre.
      const permission = () => sessionStorage.getItem('__permission') || o.permission;
      class FausseNotification { static get permission() { return permission(); } static async requestPermission() { sessionStorage.setItem('__permission', 'granted'); return 'granted'; } }
      Object.defineProperty(window, 'Notification', { configurable: true, writable: true, value: FausseNotification });
      if (!('PushManager' in window)) window.PushManager = function PushManager() {};
      const lire = () => { try { return JSON.parse(sessionStorage.getItem('__abonnement') || 'null'); } catch { return null; } };
      const ecrire = (v) => (v ? sessionStorage.setItem('__abonnement', JSON.stringify(v)) : sessionStorage.removeItem('__abonnement'));
      const abonnement = (v) => v && { endpoint: v.endpoint, toJSON: () => v, unsubscribe: async () => { ecrire(null); return true; } };
      const reg = { pushManager: {
        getSubscription: async () => abonnement(lire()),
        subscribe: async () => { ecrire(o.abonnement); return abonnement(o.abonnement); },
      } };
      if (navigator.serviceWorker) Object.defineProperty(navigator.serviceWorker, 'ready', { configurable: true, get: () => Promise.resolve(reg) });
    }, doubles(...(ctx.__doubles ?? [true])));
    // Le serveur en ligne est remplacé par celui lancé ici (même code, données dans un dossier temporaire).
    await ctx.route('https://afterz.today/madrid-notifs/**', async (route) => {
      const req = route.request();
      const chemin = new URL(req.url()).pathname.replace('/madrid-notifs', '');
      const r = await fetch(`${LOCAL}${chemin}`, { method: req.method(), headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5321', 'Access-Control-Request-Method': 'POST' }, body: req.method() === 'POST' ? req.postData() : undefined });
      await route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers.entries()), body: Buffer.from(await r.arrayBuffer()) });
    });
  };
  const nouveau = async (installee = true, permission = 'default') => {
    const ctx = await nav.newContext({ ...devices['iPhone 15 Pro'], locale: 'fr-FR' });
    ctx.__doubles = [installee, permission];
    await preparer(ctx);
    return { ctx, page: await ctx.newPage() };
  };
  const bloc = (page) => page.getByRole('region', { name: 'Notifications du voyage' });
  const AVANT = `${BASE}?fige=1&maintenant=${encodeURIComponent('2026-12-15T10:00:00+02:00')}#/conseils/avant`;
  const AUJ = `${BASE}?fige=1&maintenant=${encodeURIComponent('2026-12-15T10:00:00+02:00')}#/`;

  {
    const { ctx, page } = await nouveau(false);
    await page.goto(AVANT);
    await page.waitForTimeout(1200);
    verifier(/ouvre l’app depuis son icône sur ton écran d’accueil/.test(await bloc(page).innerText()), '2. Dans Safari (pas l’app installée) : le bloc dit d’ouvrir l’app depuis l’écran d’accueil');
    await ctx.close();
  }
  {
    const { ctx, page } = await nouveau(true, 'denied');
    await page.goto(AVANT);
    await page.waitForTimeout(1200);
    verifier(/Bloquées\. Pour les ouvrir : Réglages › Notifications › Madrid/.test(await bloc(page).innerText()), '2. Notifications refusées : le bloc dit où les rouvrir');
    await ctx.close();
  }
  {
    const { ctx, page } = await nouveau(true);
    await page.goto(AUJ);
    await page.waitForTimeout(1200);
    const ecran = page.locator('section[aria-hidden="false"]');
    const rappel = ecran.getByText('Notifications du voyage');
    verifier(await rappel.isVisible().catch(() => false), '2. Aujourd’hui : un rappel « Notifications du voyage » tant qu’elles ne sont pas activées');
    await ecran.getByRole('button', { name: 'Activer' }).first().click();
    await page.waitForTimeout(1200);
    verifier(page.url().includes('#/conseils/avant') && await bloc(page).isVisible(), '2. « Activer » sur le rappel mène au bloc, dans Avant le départ');

    await bloc(page).getByRole('button', { name: 'Activer les notifications' }).click();
    await page.waitForTimeout(1500);
    const texteActif = await bloc(page).innerText();
    const serveurApres = await abonnesDuServeur();
    // « Prochaine » suit la vraie horloge (Date.now) : depuis le 17/12 à 11 h, ce n'est plus le départ pour Ben Gurion.
    verifier(/Activées/.test(texteActif) && /Prochaine : .+, « .+ »/.test(texteActif.replace(/\s+/g, ' ')),
      `2. Activées : la prochaine est annoncée (« ${texteActif.replace(/\s+/g, ' ').slice(0, 140)} »)`);
    verifier(serveurApres.length === 1 && serveurApres[0].planning.length === 13 && serveurApres[0].endpoint === ABONNEMENT.endpoint, `2. Le serveur a l’abonnement et les 13 rappels (${serveurApres.length} abonné, ${serveurApres[0]?.planning.length} rappels)`);
    verifier(await page.evaluate(() => localStorage.getItem('madrid26.v1.notifs')) === 'true', '2. L’app retient qu’elles sont activées');

    await bloc(page).getByRole('button', { name: 'Envoyer un essai' }).click();
    await page.waitForTimeout(1500);
    const essai = recus.filter((x) => x.chemin === '/push/iphone').map((x) => dechiffrer(x.corps)).find((x) => x.tag === 'essai');
    verifier(essai && /C’est activé/.test(essai.corps) && /Essai envoyé/.test(await bloc(page).innerText()), `2. « Envoyer un essai » : le téléphone reçoit une notification lisible (« ${essai?.titre} »)`);

    await page.goto(AUJ);
    await page.waitForTimeout(1200);
    verifier(!(await page.locator('section[aria-hidden="false"]').getByText('Notifications du voyage').isVisible().catch(() => false)), '2. Aujourd’hui : le rappel disparaît une fois activées');

    // Il change son programme du vendredi : le serveur reçoit le nouveau planning (renvoyé 2 s après).
    const variante = await page.evaluate(async (racine) => (await import(`${racine}src/data/programme.ts`)).PROGRAMME.find((j) => j.numero === 2).variantes[0], BASE);
    await page.evaluate((v) => localStorage.setItem('madrid26.v1.choix-programme', JSON.stringify({ '2026-12-18': v })), variante.id);
    await page.goto(`${BASE}?fige=1&maintenant=${encodeURIComponent('2026-12-15T10:05:00+02:00')}#/programme/2`);
    await page.waitForTimeout(4000);
    const titre = (await abonnesDuServeur())[0]?.planning.find((x) => x.id === 'journee-2026-12-18')?.titre;
    verifier(titre === `Vendredi 18 : ${variante.nom}`, `2. Programme changé : le serveur a la nouvelle journée (« ${titre} »)`);

    await page.goto(AVANT);
    await page.waitForTimeout(1200);
    await bloc(page).getByRole('button', { name: /Couper/ }).click();
    await page.waitForTimeout(1200);
    verifier((await abonnesDuServeur()).length === 0 && await bloc(page).getByRole('button', { name: 'Activer les notifications' }).isVisible(), '2. « Couper » : le serveur oublie l’abonnement, le bouton « Activer » revient');
    await ctx.close();
  }

  // ---------------------------------------------------------------- 3. le service worker
  {
    const code = await readFile(path.join(RACINE, 'public/notifs-sw.js'), 'utf8');
    const ecouteurs = {};
    const appels = [];
    let fenetres = [];
    const self = {
      addEventListener: (nom, f) => { ecouteurs[nom] = f; },
      registration: { scope: 'https://victorbenhaim.github.io/madrid-2026/', showNotification: async (t, o) => { appels.push(['montrer', t, o]); } },
      clients: { matchAll: async () => fenetres, openWindow: async (u) => { appels.push(['ouvrir', u]); } },
    };
    vm.runInNewContext(code, { self, URL });
    const lancer = async (nom, evenement) => { const promesses = []; ecouteurs[nom]({ ...evenement, waitUntil: (p) => promesses.push(p) }); await Promise.all(promesses); };
    await lancer('push', { data: { json: () => ({ titre: 'Vendredi 18 : Gran Vía', corps: '10 h 30 Zara', url: './#/', tag: 'journee-2026-12-18' }) } });
    const [, t, o] = appels[0] ?? [];
    verifier(t === 'Vendredi 18 : Gran Vía' && o?.body === '10 h 30 Zara' && o?.tag === 'journee-2026-12-18' && o?.data?.url === './#/', '3. Service worker : la notification reprend titre, texte et étiquette');
    await lancer('push', { data: { json: () => { throw new Error('illisible'); } } });
    verifier(appels[1]?.[1] === 'Madrid · Diciembre 2026', '3. Une charge illisible donne quand même une notification (iOS l’exige)');
    await lancer('notificationclick', { notification: { close() {}, data: { url: './#/conseils/detaxe' } } });
    verifier(appels.some(([q, u]) => q === 'ouvrir' && u === 'https://victorbenhaim.github.io/madrid-2026/#/conseils/detaxe'), '3. Toucher la notification ouvre la bonne page de l’app');
    const menees = [];
    fenetres = [{ url: 'https://victorbenhaim.github.io/madrid-2026/#/', focus: async () => {}, navigate: async (u) => { menees.push(u); } }];
    await lancer('notificationclick', { notification: { close() {}, data: { url: './#/reservations' } } });
    verifier(menees[0] === 'https://victorbenhaim.github.io/madrid-2026/#/reservations', '3. L’app déjà ouverte est menée à la page, sans en ouvrir une autre');
    const sw = await readFile(path.join(RACINE, 'dist/sw.js'), 'utf8').catch(() => '');
    verifier(/importScripts\(["']notifs-sw\.js["']\)/.test(sw), '3. Le service worker construit (dist/sw.js) charge notifs-sw.js');
  }
} finally {
  await nav.close();
  serveur.kill();
  service.close();
  await rm(DONNEES, { recursive: true, force: true });
}
console.log(echecs.length ? `\n${echecs.length} échec(s).` : '\nLes notifications du voyage tiennent.');
process.exit(echecs.length ? 1 : 0);
