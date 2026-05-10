const CACHE_NAME = 'image-to-prompt-v2';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll([
        './index.html',
        './manifest.json',
        'https://cdn.tailwindcss.com',
        'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.1'
      ]);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetched = fetch(event.request).then(response => {
        const resClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, resClone));
        return response;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
