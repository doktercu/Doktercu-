/* Service worker cangkang: hanya menyimpan tampilan & layar login agar bisa
   dibuka offline. Isi medis TIDAK lewat sini (disimpan kunci.js di IndexedDB
   setelah akun terbukti aktif). Network-first: perubahan cepat sampai. */
const VERSI = 'doktercu-cangkang-1';
const FILES = ['./', 'index.html', 'config.js', 'supabase.js', 'kunci.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-96.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/admin.html')) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSI);
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 5000);
      const res = await fetch(e.request, { signal: ctl.signal, cache: 'no-cache' });
      clearTimeout(t);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    } catch (_) {
      return (await c.match(e.request, { ignoreSearch: true })) || (await c.match('index.html'));
    }
  })());
});
