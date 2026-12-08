import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// Le site vit sous https://victorbenhaim.github.io/madrid-2026/ : toutes les adresses partent de là.
export default defineConfig({
  base: '/madrid-2026/',
  plugins: [
    react(),
    tailwindcss(),
    // App installable et hors ligne : tout le code, les données et les icônes sont gardés à la première visite ;
    // le plan (tuiles, polices, pictogrammes) est gardé dès qu'il est vu, la météo au dernier relevé.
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
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/tiles\.openfreemap\.org\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'plan', expiration: { maxEntries: 4000, maxAgeSeconds: 60 * 60 * 24 * 45 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: /^https:\/\/api\.open-meteo\.com\/.*/i,
            handler: 'NetworkFirst',
            options: { cacheName: 'meteo', networkTimeoutSeconds: 5, expiration: { maxEntries: 6, maxAgeSeconds: 60 * 60 * 24 * 3 } },
          },
        ],
      },
    }),
  ],
  worker: { format: 'es' },
  server: { port: 5321, host: true },
  preview: { port: 5322, host: true },
});
