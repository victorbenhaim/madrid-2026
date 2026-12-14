// Les notifications du voyage (src/lib/notifs.ts, serveur dans notifs/) : le service worker de l'app les affiche,
// et un toucher ouvre la page voulue. Chargé par le service worker de vite-plugin-pwa (workbox.importScripts).
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let d = {};
    try {
      d = e.data ? e.data.json() : {};
    } catch {
      // une charge illisible donne quand même une notification : iOS l'exige pour chaque envoi
    }
    await self.registration.showNotification(d.titre || 'Madrid · Diciembre 2026', {
      body: d.corps || '',
      tag: d.tag || undefined,
      icon: 'icones/icone-192.png',
      data: { url: d.url || './' },
    });
  })());
});

// Toucher la notification ouvre l'app sur la bonne page (la fenêtre déjà ouverte si elle existe).
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const adresse = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const ouverte = fenetres.find((f) => f.url.startsWith(self.registration.scope));
    if (ouverte) {
      try {
        await ouverte.focus();
        await ouverte.navigate(adresse);
        return;
      } catch {
        // une page que ce service worker ne contrôle pas refuse d'être menée ailleurs : on en ouvre une
      }
    }
    await self.clients.openWindow(adresse);
  })());
});
