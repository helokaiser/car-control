// sayfayi tablete kaydeder, boylece internetsiz acilir
const ONBELLEK = "araba-v1";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(["./", "./index.html"])));
  self.skipWaiting();
});

// internet varsa yenisini al, yoksa kayitli olani kullan
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(cevap => {
        if (cevap.ok) {
          const kopya = cevap.clone();
          caches.open(ONBELLEK).then(c => c.put(e.request, kopya));
        }
        return cevap;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
