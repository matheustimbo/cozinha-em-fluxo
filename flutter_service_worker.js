// The first game at this address was a Flutter app, and it left a service
// worker in the browsers that played it. This one takes its place, empties
// what it cached and removes itself, so those browsers load the game of today.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
