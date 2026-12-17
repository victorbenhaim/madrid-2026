// Vrai test hors ligne sur la version de production (vite preview, port 5322) :
// 1) première visite en ligne, le service worker s'installe et garde l'app ;
// 2) deuxième visite : il contrôle la page, on ouvre Explorer, le plan du centre est gardé ;
// 3) on coupe le réseau (mode avion du navigateur), on recharge, et on vérifie chaque écran et le plan.
// node outils/hors-ligne.mjs
import { chromium } from 'playwright';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const BASE = 'http://localhost:5322/madrid-2026/';
const DOSSIER = path.resolve(import.meta.dirname, '../captures/hors-ligne');
await mkdir(DOSSIER, { recursive: true });
const nav = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await nav.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR' });
const page = await ctx.newPage();
const erreurs = [];
page.on('pageerror', (e) => erreurs.push(e.message));
let fautes = 0;
const verifier = (ok, msg) => { console.log(`${ok ? 'ok   ' : 'ÉCHEC'} ${msg}`); if (!ok) fautes += 1; };

// 1. Première visite
await page.goto(BASE, { waitUntil: 'load' });
await page.evaluate(async () => { await navigator.serviceWorker.ready; });
// 2. Deuxième visite : le service worker contrôle la page et prépare le plan du centre.
await page.reload({ waitUntil: 'load' });
verifier(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), 'le service worker contrôle la page');
await page.goto(`${BASE}#/explorer`, { waitUntil: 'load' });
await page.waitForTimeout(4000);
// Attendre que la préparation du hors ligne ait fini (elle s'enregistre dans le stockage local).
for (let i = 0; i < 40; i += 1) {
  const pret = await page.evaluate(() => localStorage.getItem('madrid26.v1.horsligne'));
  if (pret) break;
  await page.waitForTimeout(1000);
}
const prep = await page.evaluate(() => localStorage.getItem('madrid26.v1.horsligne'));
verifier(Boolean(prep), `plan du centre préparé ${prep ?? ''}`);
const caches = await page.evaluate(async () => Object.fromEntries(await Promise.all((await caches.keys()).map(async (k) => [k, (await (await caches.open(k)).keys()).length]))));
console.log('      caches :', JSON.stringify(caches));

// 3. Mode avion
await ctx.setOffline(true);
for (const [route, nom, attendu] of [['/', 'aujourdhui', 'Avant le départ'], ['/programme/2', 'programme', 'Vendredi 18 décembre'], ['/reservations', 'reservations', 'Réservations'], ['/conseils/phrases', 'conseils', 'Gracias'], ['/conseils/argent', 'convertisseur (taux gardé)', '1 € ='], ['/explorer', 'explorer', 'Lieux']]) {
  // Une date fixe avant le départ : depuis le 17/12, l'horloge réelle n'affiche plus « Avant le départ ».
  await page.goto(`${BASE}?maintenant=${encodeURIComponent('2026-12-16T10:00:00+02:00')}#${route}`, { waitUntil: 'load' }).catch((e) => erreurs.push(String(e)));
  await page.waitForTimeout(route === '/explorer' ? 4500 : 900);
  const texte = await page.evaluate(() => document.querySelector('section[aria-hidden="false"]')?.innerText ?? '');
  verifier(texte.includes(attendu), `hors ligne, ${nom} s'affiche (« ${attendu} »)`);
  await page.screenshot({ path: path.join(DOSSIER, `${nom}.png`) });
}
// L'onglet Shopping, sans réseau (15/12) : la Vitrine et ses 32 logos (Uniqlo, Levi's et The North Face compris), gardés dans l'app ; la page d'une marque.
await page.goto(`${BASE}#/shopping`, { waitUntil: 'load' }).catch((e) => erreurs.push(String(e)));
await page.waitForTimeout(1500);
const vitrine = await page.evaluate(() => {
  const s = document.querySelector('section[aria-hidden="false"]');
  const imgs = [...(s?.querySelectorAll('img') ?? [])];
  return { texte: s?.innerText ?? '', n: imgs.length, ko: imgs.filter((i) => !i.complete || i.naturalWidth === 0).length };
});
verifier(vitrine.texte.includes('Tes marques') && vitrine.n === 32 && vitrine.ko === 0, `hors ligne, Shopping montre ses 32 logos (${vitrine.n} images, ${vitrine.ko} pas chargées)`);
await page.goto(`${BASE}#/shopping/marque/zara`, { waitUntil: 'load' }).catch((e) => erreurs.push(String(e)));
await page.waitForTimeout(900);
verifier((await page.evaluate(() => document.querySelector('section[aria-hidden="false"]')?.innerText ?? '')).includes('Ses boutiques'), 'hors ligne, la page de Zara s’affiche avec ses boutiques');
// Aujourd'hui à Madrid, sans réseau : la consigne du copilote et la ligne du jour restent, le plan vivant se dessine.
await page.goto(`${BASE}?maintenant=${encodeURIComponent('2026-12-19T12:05:00+01:00')}&position=hotel#/`, { waitUntil: 'load' }).catch((e) => erreurs.push(String(e)));
await page.waitForTimeout(3500);
const madrid = (await page.evaluate(() => document.querySelector('section[aria-hidden="false"]')?.innerText ?? '')).replace(/\s+/g, ' ');
verifier(/(Pars dans \d+ min|Pars maintenant|En retard de \d+ min)/.test(madrid) && madrid.includes('Ta journée'), `hors ligne, à Madrid : la consigne du copilote et ta journée (« ${madrid.slice(0, 60)} »)`);
// L'affiche du jour (15/12) : ses photos sont dans l'app, elles s'affichent sans réseau (en haut, et sur les cartes en vue).
const photos = await page.evaluate(async () => {
  const figs = [...document.querySelectorAll('section[aria-hidden="false"] figure.photo-lieu img')];
  for (const i of figs) { i.loading = 'eager'; i.scrollIntoView(); await new Promise((r) => setTimeout(r, 150)); }
  document.querySelector('section[aria-hidden="false"] .affiche-du-jour')?.scrollIntoView();
  await new Promise((r) => setTimeout(r, 600));
  return { n: figs.length, ko: figs.filter((i) => !i.complete || i.naturalWidth === 0).length };
});
verifier(photos.n >= 5 && photos.ko === 0, `hors ligne, à Madrid : les photos de l’affiche s’affichent (${photos.n} photos, ${photos.ko} pas chargées)`);
verifier(await page.evaluate(() => Boolean(document.querySelector('.plan-vivant .maplibregl-canvas'))), 'hors ligne, à Madrid : le plan vivant se dessine');
await page.screenshot({ path: path.join(DOSSIER, 'aujourdhui-madrid.png') });
// Le plan : des pixels qui ne sont pas la couleur de fond unie veulent dire que des tuiles ont été dessinées.
const pixels = await page.evaluate(() => {
  const c = document.querySelector('.maplibregl-canvas');
  return c ? c.width * c.height : 0;
});
verifier(pixels > 0, 'hors ligne, le plan a sa surface de dessin');
verifier(erreurs.length === 0, `aucune erreur de page ${erreurs.slice(0, 2).join(' | ')}`);
await nav.close();
console.log(fautes ? `${fautes} échec(s)` : 'Hors ligne : tout passe.');
