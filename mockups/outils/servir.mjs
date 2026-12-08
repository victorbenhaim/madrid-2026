// Petit serveur statique pour regarder les maquettes (polices et iframes ne marchent pas en file://).
// node mockups/outils/servir.mjs [port]   → http://localhost:5320/
// Écoute aussi sur le réseau local pour pouvoir ouvrir la page sur l'iPhone.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const RACINE = path.resolve(import.meta.dirname, '..');
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 5320);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.webm': 'video/webm', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json',
};

createServer(async (req, res) => {
  try {
    const chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let fichier = path.resolve(RACINE, `.${chemin}`);
    if (!fichier.startsWith(RACINE)) { res.writeHead(403).end(); return; }
    if ((await stat(fichier)).isDirectory()) fichier = path.join(fichier, 'index.html');
    const corps = await readFile(fichier);
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(fichier)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    }).end(corps);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Introuvable');
  }
}).listen(PORT, '0.0.0.0', () => console.log(`Maquettes : http://localhost:${PORT}/`));
