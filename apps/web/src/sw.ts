import { type PrecacheEntry, Serwist } from 'serwist';

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: PrecacheEntry[];
};

const worker = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  precacheOptions: { directoryIndex: 'index.html' },
});

worker.addEventListeners();

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => /^gamri-[a-f0-9]{10}$/u.test(key))
          .map((key) => caches.delete(key)),
      );

      const clients = await self.clients.matchAll({
        includeUncontrolled: true,
        type: 'window',
      });

      for (const client of clients) {
        if (client.url.startsWith(self.registration.scope)) {
          client.postMessage('cached');
        }
      }
    })(),
  );
});
