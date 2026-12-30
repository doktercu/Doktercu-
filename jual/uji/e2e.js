const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs');
const B = 'http://localhost:8787/web/';
const psql = s => execSync(`su postgres -c "psql -q -t -d uji -c \\"${s}\\""`).toString().trim();
const ok = (c, m) => { console.log((c ? 'LULUS ' : 'GAGAL ') + m); if (!c) process.exitCode = 1; };
const lapis = p => p.evaluate(() => [...document.querySelectorAll('#kunci .k-lay')].filter(e => !e.hidden).map(e => e.id).join(','));
const terbuka = p => p.evaluate(() => !document.body.classList.contains('terkunci') && document.querySelector('#view').children.length > 0);

(async () => {
  const br = await chromium.launch();
  const errs = [];
  const ctx = async () => { const c = await br.newContext({ viewport: { width: 390, height: 800 } }); return c; };
  const halaman = async c => { const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept(d.type() === 'prompt' ? 'BCA 30/12' : undefined)); return p; };

  // 1. calon pembeli daftar
  const c1 = await ctx(), p1 = await halaman(c1);
  await p1.goto(B); await p1.waitForTimeout(800);
  ok(await lapis(p1) === 'k-masuk', 'layar awal = login, isi tersembunyi');
  await p1.click('[data-ke=k-daftar]');
  await p1.fill('#k-daftar [name=nama]', 'dr. Uji'); await p1.fill('#k-daftar [name=email]', 'beli@uji.id'); await p1.fill('#k-daftar [name=pass]', 'rahasia123');
  await p1.click('#k-daftar button[type=submit]'); await p1.waitForTimeout(1200);
  ok(await lapis(p1) === 'k-tunggu', 'setelah daftar: menunggu aktivasi');
  ok((await p1.textContent('#k-bayar')).includes('Rp 150.000'), 'instruksi bayar tampil');
  ok((await p1.getAttribute('#k-wa', 'href')).includes('wa.me/6281234'), 'tombol WhatsApp');
  await p1.screenshot({ path: '/tmp/uji/s1-tunggu.png' });
  ok(!(await terbuka(p1)), 'isi belum dimuat');

  // 2. admin
  const c0 = await ctx(), p0 = await halaman(c0);
  await p0.goto(B); await p0.waitForTimeout(500);
  await p0.click('[data-ke=k-daftar]');
  await p0.fill('#k-daftar [name=nama]', 'Admin'); await p0.fill('#k-daftar [name=email]', 'admin@uji.id'); await p0.fill('#k-daftar [name=pass]', 'adminadmin1');
  await p0.click('#k-daftar button[type=submit]'); await p0.waitForTimeout(800);
  psql("insert into public.admin select id from auth.users where email='admin@uji.id'");
  await p0.goto(B + 'admin.html'); await p0.waitForTimeout(500);
  await p0.fill('[name=email]', 'admin@uji.id'); await p0.fill('[name=pass]', 'adminadmin1'); await p0.click('#masuk button');
  await p0.waitForTimeout(1000);
  ok((await p0.textContent('#daftar')).includes('beli@uji.id'), 'admin melihat pembeli menunggu');
  await p0.screenshot({ path: '/tmp/uji/s2-admin.png' });
  await p0.click('[data-u]:has-text("beli@uji.id") [data-a=on]'); await p0.waitForTimeout(1000);
  ok(psql("select aktif::text||catatan from public.pembeli where email='beli@uji.id'") === 'trueBCA 30/12', 'admin mengaktifkan + catatan');

  // 3. pembeli cek lagi -> isi terbuka
  await p1.click('#k-tunggu [data-aksi=cek]'); await p1.waitForTimeout(2500);
  ok(await terbuka(p1), 'setelah aktif: aplikasi terbuka');
  ok((await p1.textContent('.k-akunbar')).includes('beli@uji.id'), 'bar akun + Keluar tampil');
  await p1.screenshot({ path: '/tmp/uji/s3-terbuka.png' });
  await p1.click('nav [data-t=penyakit]'); await p1.waitForTimeout(400);
  ok((await p1.textContent('#view')).length > 200, 'tab Penyakit berisi');

  // 4. buka ulang & offline
  await p1.reload(); await p1.waitForTimeout(1500);
  ok(await terbuka(p1), 'buka ulang: terbuka dari simpanan HP');
  execSync('curl -s "localhost:8787/__offline?v=1"');
  await p1.reload(); await p1.waitForTimeout(2500);
  ok(await terbuka(p1), 'offline: tetap terbuka');
  execSync('curl -s "localhost:8787/__offline?v=0"');

  // 5. batas HP
  const login = async p => { await p.goto(B); await p.waitForTimeout(500); await p.fill('#k-masuk [name=email]', 'beli@uji.id'); await p.fill('#k-masuk [name=pass]', 'rahasia123'); await p.click('#k-masuk button[type=submit]'); await p.waitForTimeout(2500); };
  const c2 = await ctx(), p2 = await halaman(c2); await login(p2);
  ok(await terbuka(p2), 'HP ke-2: terbuka');
  const c3 = await ctx(), p3 = await halaman(c3); await login(p3);
  ok(await lapis(p3) === 'k-penuh', 'HP ke-3: ditolak (batas 2 HP)');
  await p3.screenshot({ path: '/tmp/uji/s4-penuh.png' });
  ok(psql("select count(*) from public.perangkat") === '2', 'tercatat 2 HP');
  // sandi salah
  const c4 = await ctx(), p4 = await halaman(c4); await p4.goto(B); await p4.waitForTimeout(400);
  await p4.fill('#k-masuk [name=email]', 'beli@uji.id'); await p4.fill('#k-masuk [name=pass]', 'salahsalah'); await p4.click('#k-masuk button[type=submit]'); await p4.waitForTimeout(800);
  ok((await p4.textContent('#k-pesan')).includes('salah'), 'sandi salah: pesan Indonesia');

  // 6. pembaruan isi tanpa bayar lagi
  const zlib = require('zlib');
  const lama = fs.readFileSync('/tmp/uji/isi/versi.txt', 'utf8').trim();
  const pk = JSON.parse(zlib.gunzipSync(fs.readFileSync(`/tmp/uji/isi/paket-${lama}.json.gz`)));
  pk.versi = 'v-baru'; pk.files.push({ n: 'tanda.js', t: 'window.TANDA_BARU = 1;' });
  fs.writeFileSync('/tmp/uji/isi/paket-v-baru.json.gz', zlib.gzipSync(JSON.stringify(pk)));
  fs.writeFileSync('/tmp/uji/isi/versi.txt', 'v-baru');
  psql("insert into storage.objects(bucket_id,name) values ('konten','paket-v-baru.json.gz')");
  await p1.reload(); await p1.waitForTimeout(2500);
  ok(await p1.isVisible('text=Isi baru sudah diunduh'), 'isi baru terunduh di belakang layar + spanduk');
  await p1.screenshot({ path: '/tmp/uji/s5-update.png' });
  await p1.click('text=Isi baru sudah diunduh'); await p1.waitForTimeout(1500);
  ok(await p1.evaluate(() => window.TANDA_BARU === 1), 'setelah muat ulang: isi versi baru berjalan');
  fs.writeFileSync('/tmp/uji/isi/versi.txt', lama);

  // 7. reset HP oleh admin -> HP3 bisa
  await p0.reload(); await p0.waitForTimeout(800);
  await p0.click('[data-f=aktif]'); await p0.click('[data-u]:has-text("beli@uji.id") [data-a=reset]'); await p0.waitForTimeout(800);
  await p3.goto(B); await p3.waitForTimeout(2500);
  ok(await terbuka(p3), 'setelah admin reset HP: HP baru bisa masuk');

  // 8. nonaktif -> isi terhapus
  await p0.reload(); await p0.waitForTimeout(800); await p0.click('[data-f=aktif]');
  await p0.click('[data-u]:has-text("beli@uji.id") [data-a=off]'); await p0.waitForTimeout(800);
  await p2.reload(); await p2.waitForTimeout(3000);
  ok(await lapis(p2) === 'k-tunggu' && !(await terbuka(p2)), 'dinonaktifkan: isi dihapus, kembali ke layar tunggu');
  ok(await p2.evaluate(() => new Promise(r => { const q = indexedDB.open('doktercu-isi', 1); q.onsuccess = () => { const g = q.result.transaction('kv').objectStore('kv').count(); g.onsuccess = () => r(g.result === 0); }; })), 'IndexedDB kosong setelah nonaktif');

  // 9. keluar
  await p3.click('.k-akunbar [data-aksi=keluar]'); await p3.waitForTimeout(1500);
  ok(await lapis(p3) === 'k-masuk', 'Keluar: kembali ke login');

  console.log('galat halaman:', errs.length ? errs : 'tidak ada');
  await br.close();
})();
