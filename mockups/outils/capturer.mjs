// Photographie chaque maquette au format iPhone 15 Pro (393 × 852), en sombre et en clair,
// avec le moteur de Safari (WebKit) par défaut, et relève ce qui déborde ou casse.
// node mockups/outils/capturer.mjs [--moteur webkit|chromium] [--pistes a,b,c] [--ecrans aujourdhui,vol,lieu]
import { webkit, chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const arg = (nom, defaut) => {
  const i = process.argv.indexOf(`--${nom}`);
  return i > -1 ? process.argv[i + 1] : defaut;
};
const BASE = arg('base', 'http://localhost:5320');
const MOTEUR = arg('moteur', 'webkit');
const PISTES = { a: 'a-nuit', b: 'b-linea', c: 'c-cartel' };
const pistes = arg('pistes', 'a,b,c').split(',');
const ecrans = arg('ecrans', 'aujourdhui,vol,lieu').split(',');
const themes = arg('themes', 'sombre,clair').split(',');
const PLEIN = process.argv.includes('--plein'); // toute la hauteur du contenu, pour relire le bas des écrans
const DOSSIER = path.resolve(import.meta.dirname, '../captures', PLEIN ? 'plein' : '', MOTEUR === 'webkit' ? '' : MOTEUR);
await mkdir(DOSSIER, { recursive: true });

const navigateur = await (MOTEUR === 'chromium' ? chromium : webkit).launch();
const contexte = await navigateur.newContext({
  viewport: { width: 393, height: PLEIN ? 1500 : 852 }, deviceScaleFactor: 2, isMobile: MOTEUR === 'webkit', hasTouch: true,
});
const rapport = [];

for (const p of pistes) {
  for (const e of ecrans) {
    for (const t of themes) {
      const page = await contexte.newPage();
      const erreurs = [];
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.text()); });
      page.on('pageerror', (err) => erreurs.push(err.message));
      await page.goto(`${BASE}/${PISTES[p]}/?ecran=${e}&theme=${t}&cadre=1&fige=1`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      const mesure = await page.evaluate(() => {
        const ecran = document.querySelector('.ecran.actif');
        const L = innerWidth;
        // Tout élément visible qui sort à droite ou à gauche de l'écran (hors filets décoratifs SVG).
        const dehors = [...ecran.querySelectorAll('*')].filter((el) => {
          if (el.closest('svg') && el.tagName !== 'svg') return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.right > L + 0.5 || r.left < -0.5) && getComputedStyle(el).visibility !== 'hidden';
        }).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} [${Math.round(el.getBoundingClientRect().left)}→${Math.round(el.getBoundingClientRect().right)}]`);
        // Zones tactiles : liens et boutons de moins de 44 px de côté.
        const petits = [...document.querySelectorAll('.ecran.actif a, .ecran.actif button, .onglets a')].filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.width < 44 || r.height < 44);
        }).map((el) => `${el.textContent.trim().slice(0, 24) || el.getAttribute('aria-label')} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`);
        return { defileH: document.scrollingElement.scrollWidth > L || ecran.scrollWidth > ecran.clientWidth, dehors: dehors.slice(0, 8), petits: petits.slice(0, 8), hauteur: ecran.scrollHeight };
      });
      const fichier = path.join(DOSSIER, `${p}-${e}-${t}.png`);
      await page.screenshot({ path: fichier });
      rapport.push({ capture: `${p}-${e}-${t}`, ...mesure, erreurs: erreurs.slice(0, 5) });
      await page.close();
    }
  }
}
await navigateur.close();
for (const r of rapport) {
  const soucis = [r.defileH && 'DÉFILEMENT HORIZONTAL', r.dehors.length && `dehors: ${r.dehors.join(' | ')}`, r.petits.length && `petits: ${r.petits.join(' | ')}`, r.erreurs.length && `console: ${r.erreurs.join(' | ')}`].filter(Boolean);
  console.log(`${r.capture.padEnd(22)} h=${r.hauteur} ${soucis.length ? soucis.join(' ; ') : 'ok'}`);
}
