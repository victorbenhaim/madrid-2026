// Filme l'ouverture de chaque piste puis un geste (moteur de Safari), et monte les trois côte à côte.
// Sortie : captures/signatures.mp4
import { webkit } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdir, readdir, rm, rename } from 'node:fs/promises';
import path from 'node:path';

const DOSSIER = path.resolve(import.meta.dirname, '../captures/films');
await rm(DOSSIER, { recursive: true, force: true });
await mkdir(DOSSIER, { recursive: true });
const nav = await webkit.launch();

const scenes = {
  'a-nuit': async (page) => {
    await page.waitForTimeout(3600);
    await page.locator('.onglets [data-vers="vol"]').click();
    await page.waitForTimeout(2400);
  },
  'b-linea': async (page) => {
    await page.waitForTimeout(3600);
    await page.locator('.onglets [data-vers="lieu"]').click();
    await page.waitForTimeout(900);
    // On tire la feuille vers le haut d'un geste vif : l'élan la porte au cran du haut.
    const poignee = page.locator('.ecran.actif .feuille h1');
    const b = await poignee.boundingBox();
    await page.mouse.move(b.x + 40, b.y + 10);
    await page.mouse.down();
    for (let i = 1; i <= 6; i += 1) { await page.mouse.move(b.x + 40, b.y + 10 - i * 22); await page.waitForTimeout(16); }
    await page.mouse.up();
    await page.waitForTimeout(1500);
  },
  'c-cartel': async (page) => {
    await page.waitForTimeout(3000);
    await page.locator('.onglets [data-vers="vol"]').click();
    await page.waitForTimeout(3000);
  },
};

for (const [dossier, scene] of Object.entries(scenes)) {
  const ctx = await nav.newContext({
    viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: false,
    recordVideo: { dir: DOSSIER, size: { width: 393, height: 852 } },
  });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:5320/${dossier}/?ecran=aujourdhui&theme=sombre&cadre=1`, { waitUntil: 'load' });
  await scene(page);
  await ctx.close();
  const brut = (await readdir(DOSSIER)).find((f) => f.endsWith('.webm') && !f.startsWith('piste'));
  await rename(path.join(DOSSIER, brut), path.join(DOSSIER, `piste-${dossier}.webm`));
}
await nav.close();

// Montage : trois téléphones côte à côte, coins arrondis, fond neutre, en H.264 lisible sur iPhone.
const entrees = Object.keys(scenes).flatMap((d) => ['-ss', '0.35', '-i', path.join(DOSSIER, `piste-${d}.webm`)]);
const filtre = [0, 1, 2].map((i) => `[${i}:v]scale=393:852,format=yuva420p,geq=lum='p(X,Y)':a='if(gt(abs(X-196.5)-142,0)*gt(abs(Y-426)-372,0),if(lte(hypot(abs(X-196.5)-142,abs(Y-426)-372),54),255,0),255)':cb='p(X,Y)':cr='p(X,Y)'[v${i}]`).join(';');
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...entrees,
  '-filter_complex', `${filtre};color=c=0x2b2b2e:s=1300x972:d=8[fond];[fond][v0]overlay=36:60:shortest=1[f1];[f1][v1]overlay=453:60[f2];[f2][v2]overlay=870:60,format=yuv420p[sortie]`,
  '-map', '[sortie]', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', '-r', '30',
  path.resolve(DOSSIER, '../signatures.mp4')]);
console.log('signatures.mp4 prêt');
