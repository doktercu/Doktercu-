/* Doktercu Jaga IGD — Alur kejang berdasarkan menit (kejang demam anak, status epileptikus anak & dewasa)
   Berkas mandiri, dimuat SESUDAH app.js. Dipasang lewat window.KARTU_EKSTRA slot 'tatalaksana'.
   Semua dosis obat yang ada di tab Obat DIBACA LANGSUNG dari window.OBAT (data-obat.js), jadi angkanya selalu sama dengan tab Obat.
   Dosis yang tidak ada di tab Obat (infus midazolam/propofol refrakter, dekstrosa AES) ditulis di sini beserta sumbernya.
   Sumber yang sudah dicocokkan ke dokumen aslinya (28 Des 2026):
   - IDAI 2016: Rekomendasi Penatalaksanaan Kejang Demam, UKK Neurologi IDAI, cetakan 1 2016, hlm. 2, 4–8, 10–11.
   - AES 2016: Glauser dkk., Evidence-based guideline: treatment of convulsive status epilepticus in children and adults, Epilepsy Curr 2016;16:48–61 (bagan algoritme).
   - NCS 2012: Brophy dkk., Guidelines for the evaluation and management of status epilepticus, Neurocrit Care 2012;17:3–23 (Tabel 2, 3, 4, 7, 8).
   - Singh, Stredny, Loddenkemper. Pharmacotherapy for pediatric convulsive status epilepticus. CNS Drugs 2020;34:47–63 (Tabel 1–2).
   - ESETT: Kapur dkk. NEJM 2019;381:2103–13.
   Belum dicocokkan: PNPK Tata Laksana Epilepsi pada Anak (Kemenkes 2017) — situs kemkes tidak dapat dibuka saat penulisan. */
(function () {
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const F = (x, d = 1) => {const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); return String(r).replace('.', ',')};
  const BB = () => {const e = document.getElementById('bb'); const v = e ? parseFloat(String(e.value).replace(',', '.')) : NaN; return v > 0 ? v : 0};
  const OB = n => (window.OBAT || []).find(o => o.n === n);
  const REG = (n, re) => {const o = OB(n); return o && o.r.find(r => re.test(r.i))};
  const OK = '<span class="tag t-ok">✓ dicocokkan</span>', UV = '<span class="tag t-uv">belum terverifikasi</span>';

  /* Dosis mg/kg dari tab Obat → teks per kg + hasil untuk BB saat ini. id = kunci untuk pembaruan langsung saat BB diubah */
  function dk(n, re, opt = {}) {
    const r = REG(n, re);
    if (!r || !r.mg) return `<i>${E(n)}: lihat tab Obat</i>`;
    const [a, b] = r.mg, u = r.u || 'mg', mx = opt.max != null ? opt.max : r.max;
    const per = `${F(a, 2)}${b !== a ? '–' + F(b, 2) : ''} ${u}/kg${mx ? ` (maks ${F(mx, 2)} ${u})` : ''}`;
    return `${per} <b class="alur-d" data-n="${E(n)}" data-re="${E(re.source)}" data-mx="${mx || ''}" data-u="${E(u)}" data-c="${opt.c || ''}"></b>`;
  }
  function hitung(el) {
    const w = BB(), r = REG(el.dataset.n, new RegExp(el.dataset.re));
    if (!w || !r || !r.mg) {el.textContent = w ? '' : '→ isi BB di atas'; return}
    const mx = parseFloat(el.dataset.mx) || Infinity, u = el.dataset.u;
    const lo = Math.min(r.mg[0] * w, mx), hi = Math.min(r.mg[1] * w, mx);
    const c = parseFloat(el.dataset.c);
    let s = `→ ${F(lo)}${hi !== lo ? '–' + F(hi) : ''} ${u}`;
    if (c) s += ` = ${F(lo / c, 2)}${hi !== lo ? '–' + F(hi / c, 2) : ''} mL`;
    if (r.mg[1] * w > mx) s += ' (kena batas maks)';
    el.textContent = s;
  }
  /* Pita berat badan dari tab Obat (mis. midazolam IM, diazepam rektal) */
  function pita(n, re) {
    const r = REG(n, re);
    if (!r || !r.b) return `<i>${E(n)}: lihat tab Obat</i>`;
    const bt = v => (v % 1 > 0.9 ? '<' + F(Math.ceil(v)) : '≤' + F(v)) + ' kg';
    const t = r.b.map((x, i) => `${x[0] >= 999 ? (r.b[i - 1][0] % 1 > 0.9 ? '≥' + F(Math.ceil(r.b[i - 1][0])) : '>' + F(r.b[i - 1][0])) + ' kg' : bt(x[0])}: ${E(x[1])}`).join('; ');
    return `${t} <b class="alur-p" data-n="${E(n)}" data-re="${E(re.source)}"></b>`;
  }
  function hitungPita(el) {
    const w = BB(), r = REG(el.dataset.n, new RegExp(el.dataset.re));
    if (!w || !r || !r.b) {el.textContent = w ? '' : '→ isi BB di atas'; return}
    const x = r.b.find(b => w <= b[0]); el.textContent = x ? `→ BB ${F(w)} kg: ${x[1]}` : '';
  }
  /* Dosis per kg yang TIDAK ada di tab Obat (ditulis dari sumber di sini) */
  function dx(a, b, u, mx, satuanHasil) {
    return `${F(a, 2)}${b !== a ? '–' + F(b, 2) : ''} ${u}/kg${mx ? ` (maks ${F(mx)} ${satuanHasil || u.split('/')[0]})` : ''} <b class="alur-x" data-a="${a}" data-b="${b}" data-u="${E(satuanHasil || u)}" data-mx="${mx || ''}"></b>`;
  }
  function hitungX(el) {
    const w = BB(); if (!w) {el.textContent = '→ isi BB di atas'; return}
    const mx = parseFloat(el.dataset.mx) || Infinity, lo = Math.min(el.dataset.a * w, mx), hi = Math.min(el.dataset.b * w, mx);
    el.textContent = `→ ${F(lo)}${hi !== lo ? '–' + F(hi) : ''} ${el.dataset.u}`;
  }
  function perbarui() {
    document.querySelectorAll('.alur-d').forEach(hitung);
    document.querySelectorAll('.alur-p').forEach(hitungPita);
    document.querySelectorAll('.alur-x').forEach(hitungX);
    document.querySelectorAll('.alur-bb').forEach(el => {const w = BB(); el.innerHTML = w ? `Dihitung untuk BB <b>${F(w)} kg</b>.` : '<b>Isi berat badan di atas</b> agar dosis dihitung otomatis.'});
  }
  /* Cek konsistensi: bila angka IDAI di tab Obat berubah, alur memberi peringatan alih-alih menulis angka tandingan */
  function idaiDiazepam() {
    const r = REG('Diazepam', /^IV/);
    const ok = r && /0,2–0,5 mg\/kg/.test(r.h || '') && /maks 10 mg/.test(r.h || '');
    return ok ? `IDAI 2016: 0,2–0,5 mg/kg IV pelan 2 mg/menit (atau dalam 3–5 menit), maks 10 mg <b class="alur-x" data-a="0.2" data-b="0.5" data-u="mg" data-mx="10"></b> ${OK}`
      : `IDAI 2016: ${E(r ? r.h : 'lihat tab Obat')} <span class="tag t-uv">cek tab Obat</span>`;
  }

  const fase = (t, judul, isi) => `<div class="fase"><div class="fh">${E(t)} · ${E(judul)}</div><ul>${isi.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const kotak = (h, warna) => `<div class="out" style="border-left:3px solid var(${warna || '--red'})">${h}</div>`;

  /* ===================== KEJANG DEMAM (ANAK) ===================== */
  function alurKD() {
    return `<p class="alur-bb meta"></p>
    ${kotak('<b>Pastikan benar kejang demam:</b> usia 6 bulan–5 tahun, suhu >38 °C, tanpa infeksi SSP atau gangguan elektrolit/metabolik (IDAI 2016 hlm. 1). Usia &lt;6 bulan dengan kejang + demam: pikirkan infeksi SSP. ' + OK, '--org')}
    ${fase('Menit 0–5', 'Stabilisasi (pasien datang masih kejang)', [
      'Catat jam mulai kejang. Posisi miring, longgarkan pakaian, jangan masukkan apa pun ke mulut, isap lendir, O2.',
      'Pasang monitor & akses IV; cek GDS (kejang + hipoglikemia → lihat alur Status epileptikus anak).',
      'Kejang pada demam dengan kesadaran tidak pulih, tanda meningeal, petekie, atau ubun-ubun membonjol: tangani sebagai kejang bergejala/infeksi SSP, bukan kejang demam.'])}
    ${fase('Bila kejang ≥5 menit atau masih kejang saat tiba', 'Benzodiazepin', [
      `<b>Diazepam IV</b> (pilihan tercepat di RS). Dua pedoman ditampilkan berdampingan:<br>• ${idaiDiazepam()}<br>• AES 2016 (tab Obat): ${dk('Diazepam', /^IV/, {c: 5})} ${OK}<br><span class="meta">Sediaan 5 mg/mL. Keduanya maks 10 mg per dosis.</span>`,
      `<b>Bila akses IV belum ada: diazepam rektal</b> (tab Obat, IDAI 2016): ${pita('Diazepam', /^Rektal/)} ${OK}<br><span class="meta">IDAI juga menulis 0,5–0,75 mg/kg.</span>`,
      `Alternatif tanpa IV (AES 2016): <b>midazolam IM</b> ${pita('Midazolam', /IM$/)} ${OK}`,
      'Kejang belum berhenti setelah 5 menit: <b>ulangi 1x</b> dengan cara dan dosis sama (IDAI 2016 hlm. 8). ' + OK])}
    ${fase('Masih kejang setelah 2 dosis benzodiazepin', 'Masuk alur status epileptikus', [
      'Lanjut ke <b>alur Status epileptikus anak</b> (buka kartu "Status epileptikus"): obat lini 2 IV (levetiracetam / fenitoin / valproat / fenobarbital). IDAI 2016 hlm. 8 merujuk ke algoritme status epileptikus. ' + OK])}
    ${fase('Setelah kejang berhenti', 'Evaluasi', [
      'Cari sumber demam; antipiretik untuk kenyamanan (IDAI 2016: antipiretik tidak terbukti mengurangi risiko kejang demam, hlm. 9). ' + OK,
      'Pungsi lumbal bila ada tanda rangsang meningeal, curiga infeksi SSP, atau sudah mendapat antibiotik yang dapat mengaburkan gejala meningitis. Tidak rutin pada &lt;12 bulan dengan kejang demam sederhana dan keadaan umum baik (IDAI 2016 hlm. 4). ' + OK,
      'EEG tidak perlu kecuali kejang fokal; pencitraan hanya bila ada defisit neurologis fokal menetap (IDAI 2016 hlm. 5). ' + OK,
      'Kejang demam sederhana: &lt;15 menit, umum, tidak berulang dalam 24 jam. Kompleks: >15 menit, fokal, atau berulang >1x dalam 24 jam (IDAI 2016 hlm. 2). ' + OK])}
    ${fase('Pulang', 'Profilaksis & edukasi', [
      `Profilaksis intermiten (selektif) saat demam: diazepam oral ${dk('Diazepam', /Profilaksis/)} tiap 8 jam selama 48 jam pertama demam (IDAI 2016 hlm. 10). ${OK}`,
      'Rumatan hanya bila kejang fokal, kejang >15 menit, atau kelainan neurologis nyata; valproat 15–40 mg/kg/hari dibagi 2, atau fenobarbital 3–4 mg/kg/hari, selama 1 tahun (IDAI 2016 hlm. 10–11). Keputusan rumatan: konsul Sp.A. ' + OK,
      'Edukasi: prognosis umumnya baik, cara menangani kejang di rumah (miring, jangan masukkan apa pun ke mulut, diazepam rektal), kemungkinan berulang (IDAI 2016 hlm. 12–13). Bawa ke IGD bila kejang ≥5 menit, tidak berhenti dengan diazepam rektal, kejang fokal, tidak sadar setelah kejang, atau ada kelumpuhan. ' + OK])}
    <div class="src">Sumber: IDAI. Rekomendasi Penatalaksanaan Kejang Demam. UKK Neurologi IDAI 2016. AES 2016 (Glauser dkk., Epilepsy Curr 2016). Dosis di atas dibaca dari tab Obat.</div>`;
  }

  /* ===================== STATUS EPILEPTIKUS ANAK ===================== */
  function alurSEanak() {
    return `<p class="alur-bb meta"></p>
    ${kotak('<b>Definisi praktis:</b> kejang tonik-klonik ≥5 menit, atau ≥2 kejang tanpa pulih kesadaran di antaranya. Target: kejang terkendali dalam 60 menit sejak awitan (NCS 2012). Mulai hitung dari awitan kejang, bukan saat tiba di IGD. ' + OK)}
    ${fase('Menit 0–5', 'Stabilisasi (AES 2016; NCS 2012)', [
      'ABC, posisi miring, O2, monitor SpO2/EKG/TD, catat waktu. Akses IV (bila gagal 2x: intraoseus).',
      'Ambil darah: GDS, elektrolit (Na, Ca, Mg), darah lengkap, fungsi ginjal/hati, kadar OAE bila minum, toksikologi sesuai kasus (NCS 2012 Tabel 3). ' + OK,
      `<b>GDS &lt;60 mg/dL</b> → dekstrosa. Tab Obat (ISPAD 2022): ${dk('Dekstrosa', /anak/, {})} (= D10 2–5 mL/kg). AES 2016: 0,5 g/kg (≥2 tahun D25 2 mL/kg; &lt;2 tahun D12,5 4 mL/kg). ${OK}`])}
    ${fase('Menit 5–20', 'Terapi awal: benzodiazepin (pilih SATU, dosis penuh)', [
      `<b>Midazolam IM</b> (tab Obat; AES 2016/RAMPART): ${pita('Midazolam', /IM$/)} — dosis tunggal. ${OK}`,
      `<b>ATAU diazepam IV</b>: AES 2016 (tab Obat) ${dk('Diazepam', /^IV/, {c: 5})}, boleh ulang 1x. ${OK}<br>${idaiDiazepam()}`,
      `Tanpa akses IV/IM: diazepam rektal ${pita('Diazepam', /^Rektal/)}, atau midazolam intranasal/bukal ${dk('Midazolam', /intranasal/, {c: 5})} (AES 2016: alternatif). ${OK}`,
      'AES 2016: berikan dosis penuh sekaligus, jangan dipecah-pecah; hanya diazepam/lorazepam IV yang boleh diulang 1x. Siapkan bag-mask (depresi napas). ' + OK])}
    ${fase('Menit 20–40', 'Terapi kedua (pilih SATU; ESETT 2019: ketiganya setara)', [
      `<b>Levetiracetam IV</b> (tab Obat): ${dk('Levetiracetam', /Status/, {c: 100})} dalam 10–15 menit. ${OK}`,
      `<b>ATAU fenitoin IV</b> (tab Obat): ${dk('Fenitoin', /Loading/, {c: 50})}, kecepatan ≤1 mg/kg/menit (NCS 2012), encerkan NaCl 0,9% saja, pantau EKG & TD. ${OK}`,
      `<b>ATAU asam valproat IV</b> (tab Obat; bila tersedia): ${dk('Asam valproat', /Status/)}. Hindari &lt;2 tahun, penyakit hati/mitokondria. ${OK}`,
      `Bila ketiganya tidak ada: <b>fenobarbital IV</b> — tab Obat ${dk('Fenobarbital', /Loading/, {c: 50})}; <span class="meta">AES 2016 memakai 15 mg/kg, NCS 2012 dan Singh 2020 20 mg/kg (+5–10 mg/kg tambahan).</span> ${OK}`])}
    ${fase('Menit 40–60+', 'Refrakter: konsul Sp.An/PICU & Sp.A', [
      'Konsul segera Sp.An dan Sp.A (PICU). Amankan jalan napas (intubasi), pertimbangkan obat lini 2 yang lain dulu (AES 2016). ' + OK,
      `<b>Midazolam infus</b> (NCS 2012 Tabel 8; Singh 2020): bolus ${dx(0.2, 0.2, 'mg', 0, 'mg')}, kecepatan ±2 mg/menit, lalu infus 0,05–2 mg/kg/jam <b class="alur-x" data-a="0.05" data-b="2" data-u="mg/jam" data-mx=""></b>; kejang tembus: bolus 0,1–0,2 mg/kg. ${OK}`,
      `<b>Propofol</b> (NCS 2012; Singh 2020): bolus 1–2 mg/kg, infus 20–200 mcg/kg/menit; hati-hati >65 mcg/kg/menit pada anak (sindrom infus propofol); relatif dikontraindikasikan pada penyakit mitokondria. Dosis infus ini tidak ada di tab Obat. ${OK}`,
      'Ketamin (Singh 2020): bolus 1–3 mg/kg, infus 10–100 mcg/kg/menit; bukti masih terbatas. ' + OK])}
    ${fase('Sepanjang alur', 'Cari & obati penyebab', [
      'Hipoglikemia, hiponatremia, hipokalsemia, hipomagnesemia, infeksi SSP (antibiotik empiris jangan ditunda bila curiga meningitis), trauma kepala/kekerasan, intoksikasi, putus OAE, ensefalopati hipertensi/PRES (NCS 2012 Tabel 2). ' + OK,
      'CT kepala setelah stabil bila penyebab tidak jelas atau ada tanda fokal/trauma; pungsi lumbal bila curiga infeksi dan tidak ada kontraindikasi (NCS 2012 Tabel 3). ' + OK])}
    <div class="src">Sumber: AES 2016 (bagan algoritme, Epilepsy Curr 2016;16:48–61); NCS 2012 (Neurocrit Care 2012;17:3–23); Singh dkk. CNS Drugs 2020;34:47–63; ESETT NEJM 2019. PNPK Tata Laksana Epilepsi pada Anak (Kemenkes 2017): ${UV} (dokumen belum bisa dibuka).</div>`;
  }

  /* ===================== STATUS EPILEPTIKUS DEWASA ===================== */
  function alurSEdewasa() {
    const dwDex = (OB('Dekstrosa') || {}).dw || '';
    return `<p class="alur-bb meta"></p>
    ${kotak('<b>Definisi praktis (ILAE 2015):</b> kejang tonik-klonik ≥5 menit (t1), kerusakan neuron mulai ±30 menit (t2); atau kejang berulang tanpa pulih kesadaran ' + UV + ' (ILAE 2015, belum dicocokkan langsung). Target terkendali &lt;60 menit (NCS 2012) ' + OK)}
    ${fase('Menit 0–5', 'Stabilisasi (AES 2016; NCS 2012)', [
      'ABC, miring, O2, monitor EKG/SpO2/TD, catat waktu, 2 jalur IV. Kehamilan ≥20 minggu/nifas: anggap eklampsia sampai terbukti lain. ' + UV,
      'Lab: GDS, elektrolit (Na, Ca ion, Mg), darah lengkap, ureum/kreatinin, fungsi hati, kadar OAE, toksikologi, troponin bila perlu (NCS 2012 Tabel 3). ' + OK,
      `<b>GDS &lt;60 mg/dL</b> → <b>tiamin 100 mg IV DULU</b>, lalu dekstrosa (AES 2016: D50 50 mL). Tab Obat: ${E(dwDex)}. ${OK}`])}
    ${fase('Menit 5–20', 'Terapi awal: benzodiazepin (pilih SATU)', [
      `<b>Midazolam IM 10 mg</b> (BB >40 kg; AES 2016/RAMPART) — dosis tunggal. ${pita('Midazolam', /IM$/)} ${OK}`,
      `<b>ATAU diazepam IV</b> (tab Obat; AES 2016): ${dk('Diazepam', /^IV/, {c: 5})}, boleh ulang 1x setelah 5 menit. ${OK}`,
      'Lorazepam IV 0,1 mg/kg maks 4 mg (AES 2016) bila tersedia; umumnya tidak ada di Fornas. Alternatif bila tak ada benzodiazepin: fenobarbital 15 mg/kg IV (AES 2016). ' + OK])}
    ${fase('Menit 20–40', 'Terapi kedua (pilih SATU)', [
      `<b>Levetiracetam IV</b>: ${dk('Levetiracetam', /Status/, {c: 100})} dalam 10–15 menit (ESETT; AES). ${OK}`,
      `<b>ATAU fenitoin IV</b>: ${dk('Fenitoin', /Loading/, {c: 50})}, kecepatan ≤50 mg/menit; boleh tambah 5–10 mg/kg (NCS 2012). Pantau EKG/TD (hipotensi, aritmia), encerkan NaCl 0,9% saja. ${OK}`,
      `<b>ATAU asam valproat IV</b>: ${dk('Asam valproat', /Status/)} (ESETT; AES). Hindari pada kehamilan/perempuan usia subur bila ada pilihan lain, penyakit hati. ${OK}`,
      `Bila ketiganya tidak ada: fenobarbital IV — tab Obat ${dk('Fenobarbital', /Loading/, {c: 50})}, 50–100 mg/menit (NCS 2012); AES 2016 15 mg/kg. ${OK}`,
      'Eklampsia: MgSO4 4 g IV dalam 15–20 menit lalu rumatan (lihat tab Obat "Magnesium sulfat (preeklampsia/eklampsia)"), bukan alur OAE biasa.'])}
    ${fase('Menit 40–60+', 'Refrakter: konsul Sp.An/ICU & Sp.N', [
      'Konsul Sp.An (ICU) dan Sp.N. Intubasi, ventilasi mekanik, EEG kontinu bila tersedia (NCS 2012: mulai dalam 1 jam). ' + OK,
      `<b>Midazolam</b> (NCS 2012 Tabel 8): bolus ${dx(0.2, 0.2, 'mg', 0, 'mg')} dengan kecepatan 2 mg/menit, infus 0,05–2 mg/kg/jam <b class="alur-x" data-a="0.05" data-b="2" data-u="mg/jam" data-mx=""></b>; kejang tembus: bolus 0,1–0,2 mg/kg + naikkan 0,05–0,1 mg/kg/jam tiap 3–4 jam. ${OK}`,
      '<b>Propofol</b> (NCS 2012): bolus 1–2 mg/kg, mulai 20 mcg/kg/menit, infus 30–200 mcg/kg/menit; hati-hati >80 mcg/kg/menit lebih dari 48 jam (sindrom infus propofol). ' + OK,
      'Pentobarbital (NCS 2012): bolus 5–15 mg/kg, infus 0,5–5 mg/kg/jam; jarang tersedia. ' + OK])}
    ${fase('Sepanjang alur', 'Cari & obati penyebab (NCS 2012 Tabel 2)', [
      'Putus/tidak minum OAE, putus alkohol/benzodiazepin, hipoglikemia, hiponatremia, hipokalsemia, stroke/perdarahan, trombosis sinus vena, trauma kepala, infeksi SSP, sepsis, gagal ginjal/hati, intoksikasi obat, hipoksia pascahenti jantung, ensefalopati hipertensi/PRES, ensefalitis autoimun, tumor otak. ' + OK,
      'CT kepala setelah stabil pada semua status epileptikus tanpa penyebab yang jelas; pungsi lumbal bila curiga infeksi (NCS 2012 Tabel 3). ' + OK,
      'Kesadaran tidak pulih >20–30 menit setelah kejang berhenti: curigai status epileptikus nonkonvulsif → EEG / konsul Sp.N. ' + UV])}
    <div class="src">Sumber: AES 2016 (bagan algoritme); NCS 2012 (Brophy dkk., Neurocrit Care 2012;17:3–23); ESETT (Kapur dkk., NEJM 2019); ILAE 2015 (Trinh dkk., Epilepsia 2015) untuk t1/t2. Pedoman Indonesia untuk SE dewasa (PERDOSNI): ${UV}.</div>`;
  }

  const ALUR = {
    'Kejang demam': [['⏱️', 'Alur kejang demam per menit (anak)', alurKD, true]],
    'Status epileptikus': [['⏱️', 'Alur per menit — ANAK', alurSEanak, true], ['⏱️', 'Alur per menit — DEWASA', alurSEdewasa, false]]
  };
  window.ALUR = ALUR;
  const daftar = window.KARTU_EKSTRA = window.KARTU_EKSTRA || [];
  [0, 1].forEach(i => daftar.push({
    id: 'alur-kejang-' + i, slot: 'tatalaksana', urut: 10 + i, ikon: '⏱️', buka: i === 0,
    render: p => {
      const a = ALUR[p.n] && ALUR[p.n][i];
      if (!a) return '';
      this_judul[i] = a[1];
      setTimeout(perbarui, 0);
      return a[2]();
    }
  }));
  /* judul berbeda per kartu: KARTU_EKSTRA memakai satu judul; kita isi judul sesuai kartu yang sedang dirender */
  const this_judul = ['', ''];
  daftar.filter(x => /^alur-kejang-/.test(x.id)).forEach((x, i) => Object.defineProperty(x, 'judul', {get: () => this_judul[i] || 'Alur per menit'}));
  document.addEventListener('input', e => {if (e.target && e.target.id === 'bb') setTimeout(perbarui, 0)});
  document.addEventListener('change', e => {if (e.target && (e.target.id === 'bb' || e.target.id === 'age')) setTimeout(perbarui, 50)});
})();
