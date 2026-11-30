// The app moved to https://talal2ali.github.io/majalis/. This replaces the
// old offline copy's service worker: it removes itself and sends any open
// window to the new address (keeping ?invite=…). The new app's own service
// worker clears the old cached files when it starts.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    for (const w of windows) {
      const u = new URL(w.url);
      w.navigate('https://talal2ali.github.io/majalis/' + u.search + u.hash);
    }
  })());
});
