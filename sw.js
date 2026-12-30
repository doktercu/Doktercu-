/* Doktercu Saku IGD — service worker.
   Prinsip: SELALU ambil versi terbaru dari internet bila ada sinyal (network-first),
   dan hanya memakai salinan tersimpan saat offline. Ini supaya dosis yang sudah
   diperbaiki tidak tersangkut di cache iPhone. */
const VERSI = 'doktercu-20261230-1016-b1f696b8';
const FILES = ["./", "index.html", "manifest.webmanifest", "agd.js", "alvarado.js", "app.js", "catatan.js", "data-alur.js", "data-ddx.js", "data-dewasa.js", "data-edukasi.js", "data-fornas.js", "data-gambar.js", "data-konsul-2.js", "data-konsul.js", "data-langkah.js", "data-obat.js", "data-obgin.js", "data-penyakit-1.js", "data-penyakit-2.js", "data-penyakit-3.js", "data-penyakit-4.js", "data-puyer.js", "data-racik-nyeri.js", "data-verifikasi-2.js", "data-verifikasi-isi.js", "data-verifikasi.js", "edukasi.js", "ekg.js", "hitung.js", "komorbid.js", "neuro-mata.js", "nilai-normal.js", "psi.js", "tindakan.js", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/logo-96.png"];
const TUNGGU_MS = 5000; // sinyal IGD sering lemah: setelah 5 detik pakai salinan offline

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function dariJaringan(req) {
  return fetch(req, {cache: 'no-cache'}).then(res => {
    if (res && res.ok && res.type === 'basic') {
      const copy = res.clone();
      caches.open(VERSI).then(c => c.put(req, copy));
    }
    return res;
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const jaringan = dariJaringan(req);
  const tersimpan = () => caches.match(req, {ignoreSearch: true})
    .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
  e.respondWith(new Promise(resolve => {
    let selesai = false;
    const pakai = r => { if (!selesai && r) { selesai = true; resolve(r); } };
    const timer = setTimeout(() => tersimpan().then(pakai), TUNGGU_MS);
    jaringan.then(r => { clearTimeout(timer); pakai(r); })
      .catch(() => { clearTimeout(timer); tersimpan().then(r => r ? pakai(r) : pakai(Response.error())); });
  }));
  e.waitUntil(jaringan.catch(() => {}));
});
