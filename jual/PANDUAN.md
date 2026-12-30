# Jual Doktercu Jaga IGD dengan akun pembeli (sekali bayar)

Status: **disiapkan, belum dipasang.** Belum ada layanan yang didaftarkan dan
belum ada yang diterbitkan. Panduan ini dipakai saat isi aplikasi sudah siap jual.

## Cara kerjanya

1. Calon pembeli membuka link, lalu **mendaftar** (nama, email, kata sandi).
2. Layar menampilkan harga, cara bayar, dan tombol konfirmasi WhatsApp.
   Isi aplikasi **belum terkirim** ke HP-nya.
3. Dokter mengecek transfer, lalu membuka `admin.html` dan menekan **Aktifkan**.
4. Pembeli menekan "cek lagi". Server memeriksa akun aktif dan HP terdaftar,
   baru isi aplikasi diunduh, disimpan di HP, dan aplikasi terbuka.
5. Sesudah itu aplikasi langsung terbuka (juga **offline**). Saat online,
   akun dicek diam-diam di belakang layar dan **isi baru diunduh otomatis**.
   Pembeli tidak membayar lagi untuk pembaruan.

Aturan akses ada di server (Supabase, Row Level Security), bukan sekadar
disembunyikan di tampilan. Akun yang belum aktif, HP ke-3, atau sesi login
lama tidak bisa mengunduh isi walau tahu alamat filenya.

| Situasi | Yang terjadi |
|---|---|
| Belum bayar / belum diaktifkan | Layar tunggu + cara bayar. Isi tidak terkirim. |
| Login di HP ke-3 (batas 2) | Ditolak. Admin bisa **Reset HP** atau menaikkan batas. |
| Offline | Tetap jalan sampai 30 hari sejak cek terakhir (bisa diubah). |
| Dinonaktifkan admin | Isi terhapus dari HP saat online berikutnya. |
| Keluar (logout) | Isi dihapus dari HP. Slot HP tetap terpakai (mencegah gonta-ganti akun). |

## Isi folder

- `supabase/setup.sql`: tabel pembeli, HP, admin, fungsi, bucket privat `konten`.
- `web/`: **cangkang publik** (tampilan + layar login, tanpa isi medis):
  `index.html`, `kunci.js`, `config.js`, `admin.html`, `sw.js`, `supabase.js`, ikon.
- `alat/buat-paket.py`: membangun cangkang dari aplikasi terbaru dan membungkus
  isi menjadi `paket-<versi>.json.gz` + `versi.txt`.
- `alat/unggah-isi.sh`: mengunggah paket ke bucket privat.
- `uji/`: uji otomatis (Postgres asli + server tiruan + browser).

## Pemasangan (sekali, ±30–45 menit, saat siap jual)

1. **Supabase** (gratis): daftar di supabase.com → New project → region Singapore.
2. **SQL Editor** → tempel seluruh `supabase/setup.sql` → Run.
3. **Authentication**:
   - Sign In / Providers → Email: aktif. "Confirm email" boleh **dimatikan**
     (pembeli sudah diverifikasi lewat pembayaran manual).
   - URL Configuration → Site URL dan Redirect URLs = alamat situs jual.
   - **SMTP sendiri wajib** sebelum jual (mis. Brevo/Resend, ada paket gratis):
     email bawaan Supabase hanya 2 email/jam dan hanya ke anggota tim proyek,
     jadi email "lupa sandi" tidak akan sampai ke pembeli tanpa ini.
4. **Project Settings → API Keys**: Project URL + *Publishable key* boleh
   dikirim ke Claude (memang publik) untuk diisi ke `web/config.js` bersama
   harga, cara bayar, dan nomor WhatsApp.
   *Secret key* **jangan** ditempel di chat. Simpan sebagai secret.
5. **Hosting cangkang**: isi folder `web/` diterbitkan di GitHub Pages
   (cangkang tidak berisi isi medis, jadi aman di repo publik).
6. Daftar akun Dokter sendiri lewat aplikasi, lalu di SQL Editor:
   ```sql
   insert into public.admin (user_id) select id from auth.users where email = 'EMAIL-DOKTER';
   update public.pembeli set aktif = true, maks_perangkat = 5 where email = 'EMAIL-DOKTER';
   ```
7. **Unggah isi**:
   ```bash
   python3 jual/alat/buat-paket.py /mnt/project-files/aplikasi/saku-jaga-v2 /tmp/isi
   SUPABASE_URL=... SUPABASE_SECRET_KEY=... bash jual/alat/unggah-isi.sh /tmp/isi
   ```
   Cara manual: Supabase → Storage → bucket `konten` → upload
   `paket-<versi>.json.gz` lalu `versi.txt`.
8. **Tutup akses lama** sebelum mulai jual: situs `doktercu.github.io/Doktercu-`
   dan branch Pages-nya masih memuat isi lengkap secara publik.

## Memperbarui isi setelah dijual

Jalankan langkah 7 lagi. `versi.txt` berubah. Pembeli yang membuka aplikasi
sambil online mengunduh paket baru di belakang layar dan melihat tombol
"Isi baru sudah diunduh · ketuk untuk memuat ulang". Tidak perlu bayar lagi.
Paket lama di bucket boleh dihapus setelah beberapa minggu.

## Melayani pembeli (dari HP)

Buka `<alamat situs>/admin.html` → masuk dengan akun admin:
- **Aktifkan** (+ catatan pembayaran, mis. "BCA 30/12 Rp150rb").
- **Reset HP**: pembeli ganti HP.
- **Batas HP**: ubah jumlah HP per akun (1–10).
- **Nonaktifkan**: refund/penyalahgunaan.

## Batasan yang perlu diketahui

- Di iPhone, Safari dan ikon di layar utama menyimpan data terpisah, jadi
  terhitung **2 HP**. Minta pembeli langsung masuk dari ikon di layar utama.
- Penyalinan isi hanya dipersulit, tidak bisa dicegah 100%: setelah terbuka,
  isi berada di HP pembeli dan orang yang paham teknis bisa menyalinnya.
- Supabase gratis: proyek dijeda bila 7 hari tanpa aktivitas (selama ada
  pembeli yang membuka aplikasi, tetap aktif); paket Pro sekitar US$25/bulan.
- Pembayaran manual (transfer/QRIS + aktivasi admin). Bila pembeli sudah
  banyak, aktivasi bisa diotomatiskan lewat payment gateway (Midtrans/Xendit)
  memakai fungsi server tambahan.
- Sebelum jual: bagian yang masih oranye ("belum terverifikasi") sebaiknya
  dicocokkan, izin pemakaian isi sumber (mis. MSD) dicek, dan aturan usaha/pajak.

## Uji

`uji/` berisi 22 skenario browser (daftar → menunggu → admin aktifkan → terbuka
→ buka ulang → offline → HP ke-2 → HP ke-3 ditolak → sandi salah → pembaruan
isi → reset HP → nonaktif menghapus isi → keluar) dan uji aturan SQL. Semua lulus
(30 Des 2026) dengan Postgres 16 dan server tiruan Supabase.
