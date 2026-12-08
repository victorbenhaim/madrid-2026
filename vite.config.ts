import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Le site vit sous https://victorbenhaim.github.io/madrid-2026/ : toutes les adresses partent de là.
export default defineConfig({
  base: '/madrid-2026/',
  plugins: [react(), tailwindcss()],
  worker: { format: 'es' },
  server: { port: 5321, host: true },
  preview: { port: 5322, host: true },
});
