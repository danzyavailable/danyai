self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("fetch", e => {
  if (e.request.mode === "navigate")
    e.respondWith(fetch(e.request).catch(() => new Response("Tidak ada koneksi internet.", { headers: { "Content-Type": "text/plain; charset=utf-8" } })));
});
