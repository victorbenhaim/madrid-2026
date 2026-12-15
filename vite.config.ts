import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { rappelsDuVoyage } from './src/lib/calendrier';

// Les rappels du voyage pour le Calendrier de l'iPhone : un fichier .ics fait des données de l'app,
// servi en développement et écrit dans le site à la construction (src/lib/calendrier.ts).
const ICS = 'madrid-rappels.ics';
const calendrier = (): Plugin => ({
  name: 'madrid-rappels-ics',
  configureServer(server) {
    server.middlewares.use(`/madrid-2026/${ICS}`, (_req, res) => {
      res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
      res.end(rappelsDuVoyage());
    });
  },
  generateBundle() { this.emitFile({ type: 'asset', fileName: ICS, source: rappelsDuVoyage() }); },
});

// Le site vit sous https://victorbenhaim.github.io/madrid-2026/ : toutes les adresses partent de là.
export default defineConfig({
  base: '/madrid-2026/',
  plugins: [
    react(),
    tailwindcss(),
    calendrier(),
    // App installable et hors ligne : tout le code, les données et les icônes sont gardés à la première visite ;
    // le plan (tuiles, polices, pictogrammes) est gardé dès qu'il est vu. La météo, elle, n'est PAS gardée ici :
    // l'app garde son dernier relevé avec son heure (src/lib/meteo.ts). Un cache ici le resservait sans réseau
    // comme s'il était frais.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icones/*.png', 'demarrage/*.png'],
      manifest: {
        name: 'Madrid · Diciembre 2026',
        short_name: 'Madrid',
        description: 'Le guide du séjour à Madrid, du 17 au 22 décembre 2026.',
        lang: 'fr',
        dir: 'ltr',
        start_url: '/madrid-2026/',
        scope: '/madrid-2026/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0a0e14',
        theme_color: '#0a0e14',
        icons: [
          { src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icones/icone-masquable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Les notifications du voyage (public/notifs-sw.js) : afficher ce que le serveur envoie, ouvrir la bonne page.
        importScripts: ['notifs-sw.js'],
        // Les photos des lieux (jpg) aussi : l'affiche du jour reste belle sans réseau.
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,woff2}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        // Ouvrir le fichier du Calendrier ne doit pas renvoyer l'app à sa place.
        navigateFallbackDenylist: [/\.ics$/],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/tiles\.openfreemap\.org\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'plan', expiration: { maxEntries: 4000, maxAgeSeconds: 60 * 60 * 24 * 45 }, cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
  worker: { format: 'es' },
  server: { port: 5321, host: true },
  preview: { port: 5322, host: true },
});
