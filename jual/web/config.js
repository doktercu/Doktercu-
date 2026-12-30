/* Pengaturan akun & pembayaran. Diisi saat siap jual (lihat jual/PANDUAN.md).
   url & key = "Project URL" dan "Publishable key" dari Supabase
   (Project Settings > API Keys). Keduanya memang publik, aman ditaruh di sini.
   JANGAN pernah menaruh "secret"/"service_role" key di berkas ini. */
window.DOKTERCU_KONF = {
  url: '',            // mis. 'https://abcdefgh.supabase.co'
  key: '',            // mis. 'sb_publishable_xxx' (atau anon key lama)
  harga: 'Rp …',      // ditampilkan ke calon pembeli
  bayar: 'Transfer ke …\nQRIS: …\nCantumkan email akun di berita transfer.',
  wa: '',             // nomor WhatsApp admin, format 62812xxxx (boleh kosong)
  batasOfflineHari: 30  // berapa lama boleh dipakai tanpa internet
};
