// Clean self-unregistering service worker to safely remove legacy push ad registrations
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.registration.unregister().then(() => self.clients.matchAll()).then((clients) => {
      clients.forEach((client) => {
        if ('navigate' in client && client.url) {
          // Do not force-reload active user work; simply let unregister take effect on next visit
        }
      });
    })
  );
});
