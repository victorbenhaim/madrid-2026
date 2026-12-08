// Éprouve les maquettes en vrai (WebKit, sans « fige ») : animations terminées, onglets, copier,
// favori, mouvement réduit. Chaque contrôle est d'abord mis en échec pour prouver qu'il voit le défaut.
import { webkit } from 'playwright';

const BASE = 'http://localhost:5320';
const PISTES = ['a-nuit', 'b-linea', 'c-cartel'];
const nav = await webkit.launch();
let fautes = 0;
const verifier = (ok, message) => { if (!ok) { fautes += 1; console.log('  ÉCHEC', message); } };

async function ouvrir(dossier, options = {}) {
  const ctx = await nav.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, ...options });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  await page.goto(`${BASE}/${dossier}/?ecran=aujourdhui&theme=sombre&cadre=1`, { waitUntil: 'networkidle' });
  return { ctx, page, erreurs };
}

// Combien d'éléments à révéler restent invisibles (opacité < 0,99) sur l'écran actif.
const invisibles = (page) => page.evaluate(() =>
  [...document.querySelectorAll('.ecran.actif .revele, .ecran.actif .volet')].filter((el) => Number(getComputedStyle(el).opacity) < 0.99).length);

for (const dossier of PISTES) {
  console.log(dossier);
  // 1. Après l'ouverture animée, tout finit visible et posé.
  const { ctx, page, erreurs } = await ouvrir(dossier);
  // Témoin : juste après le chargement, il DOIT rester des éléments en cours d'apparition.
  const auDebut = await invisibles(page);
  verifier(auDebut > 0, `le contrôle ne voit pas l'animation d'entrée (0 invisible au départ)`);
  await page.waitForTimeout(3200);
  verifier(await invisibles(page) === 0, `${await invisibles(page)} éléments encore invisibles après 3,2 s`);
  if (dossier === 'a-nuit') verifier(await page.locator('.ampoule.allumee').count() === await page.locator('.ampoule').count(), 'guirlande pas entièrement allumée');
  if (dossier === 'c-cartel') verifier(await page.evaluate(() => [...document.querySelectorAll('.ecran.actif .flap')].every((f) => f.textContent === f.dataset.c)), 'palettes pas revenues au bon chiffre');

  // 2. Les onglets changent d'écran.
  for (const ecran of ['vol', 'lieu', 'aujourdhui']) {
    await page.locator(`.onglets [data-vers="${ecran}"]`).click();
    await page.waitForTimeout(900);
    verifier(await page.evaluate(() => document.documentElement.dataset.ecran) === ecran, `onglet ${ecran} sans effet`);
    verifier(await page.locator(`.ecran[data-ecran="${ecran}"]`).isVisible(), `écran ${ecran} invisible`);
  }
  // 3. Copier une référence du Coffre : retour visuel, puis retour à l'état de départ.
  await page.locator('.onglets [data-vers="vol"]').click();
  await page.waitForTimeout(700);
  const copier = page.locator('.ecran.actif [data-copier]').first();
  await copier.scrollIntoViewIfNeeded();
  await copier.click();
  verifier(await copier.evaluate((b) => b.classList.contains('copie') && b.textContent.includes('Copié')), 'copier sans retour « Copié »');
  await page.waitForTimeout(1800);
  verifier(await copier.evaluate((b) => !b.classList.contains('copie')), 'copier ne revient pas à son état');
  // 4. Favori.
  await page.locator('.onglets [data-vers="lieu"]').click();
  await page.waitForTimeout(700);
  const favori = page.locator('.ecran.actif [data-favori]').first();
  await favori.scrollIntoViewIfNeeded();
  await favori.click();
  verifier(await favori.getAttribute('aria-pressed') === 'true', 'favori pas enregistré');
  verifier(erreurs.length === 0, `erreurs console : ${erreurs.join(' | ')}`);
  await ctx.close();

  // 5. Mouvement réduit : tout est visible tout de suite, rien ne se déplace.
  const r = await ouvrir(dossier, { reducedMotion: 'reduce' });
  await r.page.waitForTimeout(450);
  verifier(await invisibles(r.page) === 0, `mouvement réduit : ${await invisibles(r.page)} éléments encore invisibles à 450 ms`);
  const bouge = await r.page.evaluate(() => [...document.querySelectorAll('.ecran.actif .revele, .ecran.actif .volet')]
    .some((el) => getComputedStyle(el).transform !== 'none'));
  verifier(!bouge, 'mouvement réduit : un élément garde un déplacement');
  await r.ctx.close();
}
await nav.close();
console.log(fautes ? `${fautes} échec(s)` : 'Tout passe.');
