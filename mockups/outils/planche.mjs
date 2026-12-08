// Assemble des captures en planche, coins arrondis comme un iPhone, sur un fond neutre.
// node mockups/outils/planche.mjs sortie.png colonnes échelle capture1.png capture2.png …
import sharp from 'sharp';
import path from 'node:path';

const [sortie, colonnes = '3', echelle = '0.5', ...fichiers] = process.argv.slice(2);
const nCol = Number(colonnes);
const k = Number(echelle);
const meta = await sharp(fichiers[0]).metadata();
const L = Math.round(meta.width * k);
const H = Math.round(meta.height * k);
const ecart = Math.round(36 * k * 2);
const rayon = Math.round(55 * 2 * k);
const masque = Buffer.from(`<svg width="${L}" height="${H}"><rect width="${L}" height="${H}" rx="${rayon}" ry="${rayon}"/></svg>`);
const nLig = Math.ceil(fichiers.length / nCol);
const vignettes = await Promise.all(fichiers.map((f) => sharp(f).resize(L, H)
  .composite([{ input: masque, blend: 'dest-in' }]).png().toBuffer()));
await sharp({ create: { width: nCol * L + (nCol + 1) * ecart, height: nLig * H + (nLig + 1) * ecart, channels: 4, background: '#2b2b2e' } })
  .composite(vignettes.map((input, i) => ({ input, left: ecart + (i % nCol) * (L + ecart), top: ecart + Math.floor(i / nCol) * (H + ecart) })))
  .png().toFile(sortie);
console.log(path.basename(sortie), `${nCol * L + (nCol + 1) * ecart}×${nLig * H + (nLig + 1) * ecart}`);
