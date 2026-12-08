// Fabrique l'icône de l'app et les écrans de démarrage iPhone (clair et sombre) dans public/.
// L'icône reprend l'idée de l'app : une ligne de métro rose à angles de 45°, trois stations.
// node outils/icones-app.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const dossierIcones = path.join(racine, 'public/icones');
const dossierDemarrage = path.join(racine, 'public/demarrage');
await mkdir(dossierIcones, { recursive: true });
await mkdir(dossierDemarrage, { recursive: true });

const ROSE = '#e3368c';
// Le tracé, dans un carré de 1024 : une ligne de métro qui dessine le M de Madrid, à angles de 45°.
const trace = (echelle = 1, dx = 0, dy = 0) => {
  const p = (x, y) => `${(x * echelle + dx).toFixed(1)} ${(y * echelle + dy).toFixed(1)}`;
  const chemin = `M${p(232, 727)}L${p(232, 297)}L${p(512, 577)}L${p(792, 297)}L${p(792, 727)}`;
  const station = (x, y, r = 54) => `<circle cx="${(x * echelle + dx).toFixed(1)}" cy="${(y * echelle + dy).toFixed(1)}" r="${(r * echelle).toFixed(1)}" fill="#fff" stroke="${ROSE}" stroke-width="${(34 * echelle).toFixed(1)}"/>`;
  return `<path d="${chemin}" fill="none" stroke="${ROSE}" stroke-width="${(92 * echelle).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>
    ${station(232, 727)}${station(512, 577, 44)}${station(792, 727)}`;
};

const icone = (taille, { masquable = false } = {}) => {
  // Version masquable : le dessin tient dans le cercle de sécurité (80 % du centre).
  const e = masquable ? 0.72 : 1;
  const d = masquable ? (1024 - 1024 * e) / 2 : 0;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${taille}" height="${taille}" viewBox="0 0 1024 1024">
    <defs><radialGradient id="g" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="#1a2230"/><stop offset="1" stop-color="#0a0e14"/></radialGradient></defs>
    <rect width="1024" height="1024" fill="url(#g)"/>
    ${trace(e, d, d)}
  </svg>`);
};

for (const [nom, taille, opts] of [['icone-180.png', 180], ['icone-192.png', 192], ['icone-512.png', 512], ['icone-masquable-512.png', 512, { masquable: true }]]) {
  await sharp(icone(taille, opts)).png().toFile(path.join(dossierIcones, nom));
}
await writeFile(path.join(racine, 'public/favicon.svg'), icone(64).toString());

// Écrans de démarrage : [largeur, hauteur, densité] en pixels d'écran, pour les iPhone récents.
const ECRANS = [[393, 852, 3], [430, 932, 3], [390, 844, 3], [428, 926, 3], [375, 812, 3], [402, 874, 3], [440, 956, 3], [375, 667, 2]];
const liens = [];
for (const [l, h, r] of ECRANS) {
  for (const [theme, fond] of [['clair', '#f2f3f6'], ['sombre', '#0a0e14']]) {
    const L = l * r;
    const H = h * r;
    const marque = 300 * r / 3;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}"><rect width="100%" height="100%" fill="${fond}"/>
      <g transform="translate(${(L - marque) / 2} ${(H - marque) / 2 - 40 * r}) scale(${marque / 1024})">${trace()}</g></svg>`;
    const nom = `demarrage-${l}x${h}-${theme}.png`;
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(path.join(dossierDemarrage, nom));
    liens.push(`<link rel="apple-touch-startup-image" media="(prefers-color-scheme: ${theme === 'clair' ? 'light' : 'dark'}) and (device-width: ${l}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${r}) and (orientation: portrait)" href="demarrage/${nom}" />`);
  }
}
await writeFile(path.join(racine, 'outils/demarrage-liens.html'), `${liens.join('\n')}\n`);
console.log('Icônes et', liens.length, 'écrans de démarrage prêts.');
