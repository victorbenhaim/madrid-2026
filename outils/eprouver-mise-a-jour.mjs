// Essai réel de la mise à jour seule (src/lib/miseAJour.ts), sur la version de production (aperçu 5322) :
// la version A est ouverte, une version B est publiée pendant qu'elle tourne. B doit prendre la main sans recharger
// l'écran sous les yeux de Victor, puis l'app doit passer à B d'elle-même quand il la quitte, ses données gardées.
// Construit A puis B deux fois (pnpm verifier) : B ajoute une ligne à src/main.tsx, remise aussitôt ; dist est reconstruit à la fin.
// node outils/eprouver-mise-a-jour.mjs   (il faut l'aperçu madrid-apercu sur 5322)
import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const RACINE = path.resolve(import.meta.dirname, '..');
const APERCU = 'http://localhost:5322/madrid-2026/';
const MAIN = path.join(RACINE, 'src/main.tsx');
const echecs = [];
const verifier = (ok, quoi) => { console.log(`${ok ? 'OK    ' : 'ÉCHEC '} ${quoi}`); if (!ok) echecs.push(quoi); };
const construire = () => execSync('pnpm verifier', { cwd: RACINE, stdio: 'ignore' });

construire(); // la version A
const nav = await chromium.launch();
try {
  const ctx = await nav.newContext({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true, locale: 'fr-FR' });
  // L'app qui passe en arrière-plan puis revient, comme sur l'iPhone.
  await ctx.addInitScript(() => {
    let visibleNow = true;
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (visibleNow ? 'visible' : 'hidden') });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => !visibleNow });
    window.__visibilite = (v) => { visibleNow = v; document.dispatchEvent(new Event('visibilitychange')); };
  });
  const page = await ctx.newPage();
  let chargements = 0;
  page.on('load', () => { chargements += 1; });
  const version = () => page.evaluate(() => document.documentElement.dataset.essaiVersion ?? 'A');

  await page.goto(APERCU, { waitUntil: 'load' });
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload({ waitUntil: 'load' });
  verifier(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), 'La version A est installée (le service worker contrôle la page)');
  await page.evaluate(() => localStorage.setItem('madrid26.v1.coffre', JSON.stringify({ pnr: 'GARDE1' })));

  // La version B est publiée pendant que A tourne.
  const origine = readFileSync(MAIN, 'utf8');
  try {
    writeFileSync(MAIN, `${origine}\ndocument.documentElement.dataset.essaiVersion = 'B';\n`);
    construire();
  } finally { writeFileSync(MAIN, origine); }

  // Victor revient dans l'app : elle demande s'il y a du nouveau, B est téléchargée et prend la main.
  const priseEnMain = page.evaluate(() => new Promise((ok) => {
    navigator.serviceWorker.addEventListener('controllerchange', () => ok(true), { once: true });
    setTimeout(() => ok(false), 30000);
  }));
  await page.evaluate(() => { window.__visibilite(false); window.__visibilite(true); });
  const pris = await priseEnMain;
  const avant = chargements;
  await page.waitForTimeout(1500);
  verifier(pris && chargements === avant && (await version()) === 'A', `B prend la main sans recharger l’écran sous ses yeux (prise ${pris}, rechargée ${chargements > avant})`);

  // Il quitte l'app : elle se recharge seule sur B, ses données gardées.
  await page.evaluate(() => window.__visibilite(false));
  await page.waitForLoadState('load');
  await page.waitForTimeout(1500);
  const pnr = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.coffre') ?? '{}').pnr);
  verifier(chargements > avant && (await version()) === 'B' && pnr === 'GARDE1', `En quittant l’app, elle passe seule à B, ses données gardées (version ${await version()}, Coffre ${pnr})`);

  // Autre cas : B a pris la main et il ouvre un écran pas encore chargé. Le morceau de A n'existe plus :
  // l'écran tombe dans sa Barriere, qui recharge l'app une fois, sur B, et l'écran s'ouvre.
  construire(); // A de nouveau
  const ctx2 = await nav.newContext({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true, locale: 'fr-FR' });
  await ctx2.addInitScript(() => {
    let visibleNow = true;
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (visibleNow ? 'visible' : 'hidden') });
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => !visibleNow });
    window.__visibilite = (v) => { visibleNow = v; document.dispatchEvent(new Event('visibilitychange')); };
  });
  const p2 = await ctx2.newPage();
  let charges2 = 0;
  p2.on('load', () => { charges2 += 1; });
  await p2.goto(APERCU, { waitUntil: 'load' });
  await p2.evaluate(async () => { await navigator.serviceWorker.ready; });
  await p2.reload({ waitUntil: 'load' });
  const origine2 = readFileSync(MAIN, 'utf8');
  try {
    writeFileSync(MAIN, `${origine2}\ndocument.documentElement.dataset.essaiVersion = 'B';\n`);
    construire();
  } finally { writeFileSync(MAIN, origine2); }
  const prise2 = p2.evaluate(() => new Promise((ok) => {
    navigator.serviceWorker.addEventListener('controllerchange', () => ok(true), { once: true });
    setTimeout(() => ok(false), 30000);
  }));
  await p2.evaluate(() => { window.__visibilite(false); window.__visibilite(true); });
  const pris2 = await prise2;
  const avant2 = charges2;
  await p2.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Explorer' }).click();
  await p2.waitForTimeout(4000);
  const v2 = await p2.evaluate(() => document.documentElement.dataset.essaiVersion ?? 'A');
  const ouvert = await p2.getByRole('searchbox', { name: 'Chercher un lieu' }).isVisible().catch(() => false);
  verifier(pris2 && charges2 - avant2 === 1 && v2 === 'B' && ouvert, `Après la bascule, un écran pas encore chargé recharge l’app une fois, sur B, et s’ouvre (prise ${pris2}, rechargements ${charges2 - avant2}, version ${v2}, Explorer ${ouvert})`);
  await ctx2.close();
} finally {
  await nav.close();
  construire(); // dist redevient la version normale
}
verifier(!readFileSync(MAIN, 'utf8').includes('essaiVersion'), 'src/main.tsx est remis en état');
console.log(echecs.length ? `\n${echecs.length} échec(s).` : '\nLa mise à jour seule fonctionne.');
process.exit(echecs.length ? 1 : 0);
