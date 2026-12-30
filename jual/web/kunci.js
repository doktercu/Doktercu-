/* Doktercu Jaga IGD — kunci akun pembeli.
   Alur: login -> server memeriksa akun aktif + HP terdaftar -> isi aplikasi
   diunduh dari bucket privat -> disimpan di HP (IndexedDB) -> dijalankan.
   Isi tidak pernah dikirim ke akun yang belum dibeli: aturan aksesnya ada di
   server (lihat supabase/setup.sql), bukan di berkas ini. */
(() => {
'use strict';
const K = window.DOKTERCU_KONF || {};
const $ = id => document.getElementById(id);
const BATAS = (K.batasOfflineHari || 30) * 864e5;
const PULIH = /type=recovery/.test(location.hash);   // datang dari email lupa sandi
const BALIK = location.origin + location.pathname;

/* ---------- penyimpanan isi di HP ---------- */
function idb(mode, kerja) {
  return new Promise((ok, gagal) => {
    const r = indexedDB.open('doktercu-isi', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onerror = () => gagal(r.error);
    r.onsuccess = () => {
      const tx = r.result.transaction('kv', mode), q = kerja(tx.objectStore('kv'));
      tx.oncomplete = () => { r.result.close(); ok(q && q.result); };
      tx.onerror = tx.onabort = () => { r.result.close(); gagal(tx.error); };
    };
  });
}
const ambil = k => idb('readonly', s => s.get(k)).catch(() => null);
const simpan = (k, v) => idb('readwrite', s => s.put(v, k));
const hapusIsi = () => idb('readwrite', s => s.clear()).catch(() => {});

function idHP() {
  let d = localStorage.getItem('dc-perangkat');
  if (!d) {
    d = crypto.randomUUID ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    localStorage.setItem('dc-perangkat', d);
  }
  return d;
}
function namaHP() {
  const u = navigator.userAgent;
  const os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android'
    : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'Lainnya';
  const ikon = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  return os + (ikon ? ' (ikon layar)' : ' (browser)');
}

/* ---------- tampilan ---------- */
function tampil(id, pesan = '', ok = false) {
  document.body.classList.add('terkunci');
  document.querySelectorAll('#kunci .k-lay').forEach(e => { e.hidden = e.id !== id; });
  const p = $('k-pesan'); p.textContent = pesan; p.classList.toggle('ok', ok);
}
function pesan(t, ok = false) { const p = $('k-pesan'); p.textContent = t; p.classList.toggle('ok', ok); }
function terjemah(e) {
  const m = (e && (e.message || e.error_description || String(e))) || 'Terjadi kesalahan';
  if (/Invalid login credentials/i.test(m)) return 'Email atau kata sandi salah.';
  if (/Email not confirmed/i.test(m)) return 'Email belum dikonfirmasi. Buka tautan konfirmasi di email Anda.';
  if (/already registered|already been registered/i.test(m)) return 'Email sudah terdaftar. Silakan masuk.';
  if (/Password should be|weak/i.test(m)) return 'Kata sandi terlalu lemah (min. 8 karakter, kombinasikan huruf dan angka).';
  if (/rate limit|too many/i.test(m)) return 'Terlalu banyak percobaan. Tunggu beberapa menit.';
  if (/fetch|network|Load failed|Failed to/i.test(m)) return 'Tidak tersambung ke internet.';
  return m;
}
function linkWA(email) {
  if (!K.wa) return null;
  const t = 'Halo, saya sudah membayar Doktercu Jaga IGD. Email akun: ' + (email || '');
  return 'https://wa.me/' + String(K.wa).replace(/\D/g, '') + '?text=' + encodeURIComponent(t);
}
function barAkun(email) {
  if (document.querySelector('.k-akunbar')) return;
  const p = document.createElement('p');
  p.className = 'k-akunbar';
  p.innerHTML = 'Akun: <span></span> · <a href="#" data-aksi="keluar">Keluar</a>';
  p.querySelector('span').textContent = email || '';
  const disc = document.querySelector('main .disc');
  (disc ? disc.parentNode : document.querySelector('main')).insertBefore(p, disc ? disc.nextSibling : null);
}
function spanduk(teks, aksi) {
  const b = document.createElement('button');
  b.className = 'btn';
  b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom));z-index:20;box-shadow:0 4px 14px #0005';
  b.textContent = teks; b.onclick = aksi;
  document.body.appendChild(b);
}

/* ---------- jalankan isi ---------- */
let berjalan = false;
function jalankan(paket, email) {
  if (berjalan) return;
  berjalan = true;
  document.body.classList.remove('terkunci');
  for (const f of paket.files) {
    const s = document.createElement('script');
    s.text = f.t + '\n//# sourceURL=' + f.n;
    document.body.appendChild(s);       // dijalankan berurutan, sama seperti <script src>
  }
  barAkun(email);
}

if (!K.url || !K.key || !window.supabase) { tampil('k-belum'); return; }
const sb = window.supabase.createClient(K.url, K.key, {
  auth: { storageKey: 'dc-auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
let modePulih = PULIH;
sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') { modePulih = true; tampil('k-sandi'); } });

/* ---------- server ---------- */
async function daftarHP() {
  const { data, error } = await sb.rpc('daftar_perangkat', { p_device: idHP(), p_nama: namaHP() });
  if (error) throw error;
  return data;                         // 'ok' | 'belum_aktif' | 'penuh' | 'tanpa_sesi'
}
async function unduh(nama) {
  const { data, error } = await sb.storage.from('konten').download(nama);
  if (error) throw error;
  return data;
}
async function muatIsi(cache) {
  const v = (await (await unduh('versi.txt')).text()).trim();
  if (cache && cache.versi === v) return cache;
  const gz = await unduh('paket-' + v + '.json.gz');
  const teks = await new Response(gz.stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const p = JSON.parse(teks);
  if (p.versi !== v || !Array.isArray(p.files)) throw new Error('Paket isi rusak, coba lagi.');
  await simpan('paket', p);
  return p;
}
async function tolak(hasil, sesi) {
  await hapusIsi();
  if (hasil === 'belum_aktif') {
    $('k-bayar').textContent = (K.harga ? 'Harga: ' + K.harga + ' (sekali bayar, termasuk pembaruan isi)\n\n' : '') + (K.bayar || '');
    const wa = linkWA(sesi.user.email), a = $('k-wa');
    a.hidden = !wa; if (wa) a.href = wa;
    tampil('k-tunggu');
  } else if (hasil === 'penuh') {
    const { data } = await sb.rpc('status_saya');
    if (data && data.maks) $('k-maks').textContent = data.maks;
    const wa = linkWA(sesi.user.email), a = document.querySelector('#k-penuh [data-wa]');
    a.hidden = !wa; if (wa) a.href = wa.replace(/sudah%20membayar/, 'minta%20atur%20ulang%20HP%20untuk');
    tampil('k-penuh');
  } else {
    await sb.auth.signOut({ scope: 'local' });
    tampil('k-masuk', 'Silakan masuk lagi.');
  }
  $('k-akun').hidden = false; $('k-email').textContent = sesi.user.email;
}

/* Cek penuh (layar menunggu): dipakai saat pertama kali / lama offline. */
async function periksa(sesi, cache) {
  tampil('k-muat');
  let hasil;
  try { hasil = await daftarHP(); }
  catch (e) { return tampil('k-offline', terjemah(e)); }
  if (hasil !== 'ok') return tolak(hasil, sesi);
  try {
    $('k-muat').querySelector('p').textContent = 'Mengunduh isi aplikasi…';
    const p = await muatIsi(cache);
    await simpan('meta', { uid: sesi.user.id, email: sesi.user.email, cek: Date.now() });
    jalankan(p, sesi.user.email);
  } catch (e) { tampil('k-offline', 'Gagal mengunduh isi: ' + terjemah(e)); }
}

/* Cek di belakang layar saat isi sudah ada di HP: aplikasi langsung terbuka. */
async function periksaLatar(sesi, cache) {
  let hasil;
  try { hasil = await daftarHP(); } catch (e) { return; }      // offline: biarkan
  if (hasil !== 'ok') { await hapusIsi(); location.reload(); return; }
  await simpan('meta', { uid: sesi.user.id, email: sesi.user.email, cek: Date.now() });
  try {
    const p = await muatIsi(cache);
    if (p.versi !== cache.versi) spanduk('Isi baru sudah diunduh · ketuk untuk memuat ulang', () => location.reload());
  } catch (e) { /* coba lagi lain kali */ }
}

async function mulai() {
  const cache = await ambil('paket'), meta = await ambil('meta');
  let sesi = null, galat = null;
  try { const r = await sb.auth.getSession(); sesi = r.data.session; galat = r.error; }
  catch (e) { galat = e; }
  if (modePulih && sesi) return tampil('k-sandi');

  const masihBoleh = cache && meta && Date.now() - meta.cek < BATAS;
  if (!sesi) {
    if (galat && masihBoleh) return jalankan(cache, meta.email);   // offline & token kedaluwarsa
    if (cache) await hapusIsi();
    return tampil('k-masuk');
  }
  if (meta && meta.uid !== sesi.user.id) await hapusIsi();
  if (masihBoleh && meta.uid === sesi.user.id) {
    jalankan(cache, sesi.user.email);
    periksaLatar(sesi, cache);
    return;
  }
  periksa(sesi, meta && meta.uid === sesi.user.id ? cache : null);
}

/* ---------- formulir ---------- */
function kirim(id, kerja) {
  $(id).addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = ev.target, btn = f.querySelector('button[type=submit]');
    btn.disabled = true; pesan('');
    try { await kerja(Object.fromEntries(new FormData(f))); }
    catch (e) { pesan(terjemah(e)); }
    finally { btn.disabled = false; }
  });
}
kirim('k-masuk', async d => {
  const { data, error } = await sb.auth.signInWithPassword({ email: d.email.trim(), password: d.pass });
  if (error) throw error;
  await periksa(data.session, null);
});
kirim('k-daftar', async d => {
  const { data, error } = await sb.auth.signUp({
    email: d.email.trim(), password: d.pass,
    options: { data: { nama: d.nama.trim() }, emailRedirectTo: BALIK }
  });
  if (error) throw error;
  if (data.session) return periksa(data.session, null);
  tampil('k-masuk', 'Pendaftaran berhasil. Buka email Anda dan ketuk tautan konfirmasi, lalu masuk di sini.', true);
});
kirim('k-lupa', async d => {
  const { error } = await sb.auth.resetPasswordForEmail(d.email.trim(), { redirectTo: BALIK });
  if (error) throw error;
  pesan('Tautan atur ulang sandi sudah dikirim ke email Anda.', true);
});
kirim('k-sandi', async d => {
  const { data, error } = await sb.auth.updateUser({ password: d.pass });
  if (error) throw error;
  modePulih = false;
  const { data: s } = await sb.auth.getSession();
  await periksa(s.session || data.session, null);
});

document.addEventListener('click', async ev => {
  const ke = ev.target.closest('#kunci [data-ke]');
  if (ke) { ev.preventDefault(); tampil(ke.dataset.ke); return; }
  const a = ev.target.closest('[data-aksi]');
  if (!a) return;
  if (a.dataset.aksi === 'keluar') {
    ev.preventDefault();
    if (berjalan && !confirm('Keluar dari akun? Isi aplikasi akan dihapus dari HP ini sampai Anda masuk lagi.')) return;
    await hapusIsi();
    await sb.auth.signOut({ scope: 'local' }).catch(() => {});
    location.replace(BALIK);
  } else if (a.dataset.aksi === 'cek') {
    const { data } = await sb.auth.getSession();
    if (data.session) periksa(data.session, await ambil('paket')); else tampil('k-masuk');
  }
});

mulai();
})();
