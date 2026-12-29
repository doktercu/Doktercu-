/* Doktercu Jaga IGD — Tab "AGD": panduan baca analisa gas darah + interpretasi otomatis.
   Permintaan user 29 Des 2026: "Masukkan juga cara baca AGD, panduan bacanya, dan langsung bisa diinterpretasikan".
   Berkas mandiri, dimuat SESUDAH app.js (lihat FORMAT-TAMBAHAN.md). Mendaftar window.DOKTERCU.R.agd
   (tampil sebagai ubin "Alat lain" di tab Skor) + KARTU_EKSTRA slot 'penunjang' di kartu penyakit terkait.
   Rumus murni di window.AGD_CALC (dipakai uji otomatis).
   Status tiap butir: 1 = dicocokkan ke sumber (hijau), 2 = praktik umum/penalaran (abu), 0 = belum terverifikasi (oranye).
   Dicocokkan 29 Des 2026. */
(function () {
'use strict';

const SRC = {
  MAB: 'MSD Manual Professional: Acid-Base Disorders (Lewis JL, full review Mar 2025, diperbarui Sep 2026) — langkah diagnosis, anion gap, delta gap, Winter',
  MTAB: 'MSD Manual Professional, tabel "Primary Changes and Compensations in Simple Acid-Base Disorders" (aturan praktis kompensasi)',
  MMA: 'MSD Manual Professional: Metabolic Acidosis (Mar 2025, diperbarui Sep 2026) — penyebab AG tinggi/normal, bikarbonat, osmolar gap',
  MMK: 'MSD Manual Professional: Metabolic Alkalosis (Mar 2025, diperbarui Sep 2026) — Cl urin <20, responsif klorida',
  MRA: 'MSD Manual Professional: Respiratory Acidosis (Mar 2025, diperbarui Sep 2026)',
  MRK: 'MSD Manual Professional: Respiratory Alkalosis (Mar 2025, diperbarui Sep 2026)',
  MAA: 'MSD Manual Professional, tabel persamaan PAO₂ & gradien A-a (Patm 760, PH₂O 47, R 0,8; A-a biasanya <20)',
  BERLIN: 'ARDS Definition Task Force. The Berlin definition. JAMA 2012;307:2526–33 (melalui tabel MSD Manual)',
  VBG: 'Bloom BM dkk. The role of venous blood gas in the emergency department: systematic review & meta-analysis. Eur J Emerg Med 2014;21:81–88',
  SEP3: 'Singer M dkk. Sepsis-3. JAMA 2016;315:801–10 (syok septik: vasopresor + laktat >2 mmol/L)',
  SSC: 'Surviving Sepsis Campaign Hour-1 Bundle (Levy dkk. 2018): ukur laktat, ulang bila >2; 30 mL/kg kristaloid bila hipotensi atau laktat ≥4',
  SCV: 'Safer Care Victoria: Blood gas interpretation for neonates (2019; peninjauan ditunda)',
  BTSNIV: 'BTS/ICS Guideline ventilasi non-invasif pada gagal napas hiperkapnik akut dewasa (Davidson dkk. Thorax 2016)',
  BTSA: 'BTS/SIGN British Guideline on the Management of Asthma 2019 (kriteria asma mengancam nyawa)',
  KONS24: 'Umpierrez dkk. Hyperglycaemic crises in adults: konsensus ADA/EASD/JBDS/AACE/DTS 2024',
  APP: 'Kartu penyakit di aplikasi ini (sudah bersumber)',
  PU: 'Praktik umum / hitungan turunan (bukan angka pedoman)'
};

/* ---------- util ---------- */
let esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const num = v => {if (v == null) return NaN; const s = String(v).trim().replace(',', '.'); return s === '' ? NaN : Number(s)};
const ok = x => typeof x === 'number' && isFinite(x);
const f = (x, d = 1) => ok(x) ? x.toFixed(d).replace('.', ',') : '–';
const tag = s => s === 1 ? '<span class="tag t-ok">✓ dicocokkan</span>' : s === 2 ? '<span class="tag" style="background:var(--line);color:var(--ink)">praktik umum</span>' : '<span class="tag t-uv">belum terverifikasi</span>';
const srcLine = (s, k) => `<div class="agd-src">${tag(s)} ${esc(SRC[k] || k)}</div>`;

/* ---------- nilai normal ---------- */
const NORMAL = {
  dewasa: {ph: [7.35, 7.45], co2: [35, 45], hco3: [22, 28], be: [-2, 2], lab: 'Dewasa & anak di luar neonatus'},
  neonatus: {ph: [7.35, 7.45], co2: [35, 49.9], hco3: [18, 25], be: [-4, 4], lab: 'Neonatus (Safer Care Victoria: PaCO₂ ≥50 = asidosis respiratorik; HCO₃ <18 / >25; BE <−4 / >+4)'}
};

/* ================= INTERPRETASI (rumus murni) ================= */
function interp(raw) {
  const v = {
    ph: num(raw.ph), co2: num(raw.co2), h: num(raw.hco3), be: num(raw.be), po2: num(raw.po2), fio2: num(raw.fio2),
    na: num(raw.na), cl: num(raw.cl), alb: num(raw.alb), lak: num(raw.lak), usia: num(raw.usia)
  };
  const grp = raw.grp === 'neonatus' ? 'neonatus' : 'dewasa';
  const vena = raw.sampel === 'vena';
  const N = NORMAL[grp];
  const R = {langkah: [], simpulan: [], penyebab: [], peringatan: [], kartu: [], v, grp, vena, nama: []};
  const L = (judul, teks, s, k) => R.langkah.push({judul, teks, s, k});
  if (!ok(v.ph) || !ok(v.co2) || !ok(v.h)) {R.kurang = true; return R}
  if (v.ph < 6.5 || v.ph > 7.9 || v.co2 < 5 || v.co2 > 200 || v.h < 1 || v.h > 70) R.peringatan.push('Angka di luar rentang yang mungkin secara fisiologis: periksa salah ketik (pH 7,xx; PaCO₂ dalam mmHg, bukan kPa; HCO₃ mmol/L).');

  /* Langkah 0: konsistensi Henderson-Hasselbalch */
  const phHit = 6.1 + Math.log10(v.h / (0.03 * v.co2));
  const sel = v.ph - phHit;
  R.phHit = phHit;
  if (Math.abs(sel) > 0.03) {
    L('0. Cek konsistensi angka', `pH dihitung dari PaCO₂ & HCO₃ (Henderson-Hasselbalch) = <b>${f(phHit, 2)}</b>, berbeda ${f(Math.abs(sel), 2)} dari pH yang diisi. Periksa salah ketik, atau HCO₃ diambil dari kimia darah pada waktu berbeda. Bila HCO₃ AGD dan HCO₃ kimia darah berbeda, MSD menganggap HCO₃ kimia (diukur langsung) lebih akurat.`, 1, 'MAB');
    R.peringatan.push('Angka pH, PaCO₂ dan HCO₃ tidak saling cocok (selisih pH >0,03). Cek ulang isian sebelum percaya interpretasi.');
  } else L('0. Cek konsistensi angka', `pH dihitung dari PaCO₂ & HCO₃ = ${f(phHit, 2)} → cocok dengan pH yang diisi. Angka bisa dipercaya.`, 2, 'PU');

  if (vena) L('Catatan sampel vena', `Rata-rata pH vena <b>±0,03 lebih rendah</b> dan HCO₃ <b>±1 mmol/L lebih tinggi</b> dari arteri (cukup sesuai). PCO₂ vena rata-rata ±4,4 mmHg lebih tinggi tetapi batas kesesuaiannya lebar (−20 s.d. +26 mmHg), jadi PCO₂ vena <b>tidak bisa</b> menggantikan PaCO₂; namun PCO₂ vena normal hampir menyingkirkan hiperkapnia. Bagian kompensasi respiratorik di bawah hanya perkiraan; oksigenasi tidak dinilai.`, 1, 'VBG');

  /* Langkah 1: pH */
  const asid = v.ph < N.ph[0], alk = v.ph > N.ph[1];
  L('1. Lihat pH', asid ? `pH ${f(v.ph, 2)} <b>&lt;${f(N.ph[0], 2)}</b> → <b>asidemia</b>.` : alk ? `pH ${f(v.ph, 2)} <b>&gt;${f(N.ph[1], 2)}</b> → <b>alkalemia</b>.` : `pH ${f(v.ph, 2)} dalam batas normal (${f(N.ph[0], 2)}–${f(N.ph[1], 2)}). Bila PaCO₂ atau HCO₃ abnormal, curigai gangguan <b>campuran</b> (kompensasi jarang menormalkan pH).`, 1, 'MAB');

  /* Langkah 2: gangguan primer */
  const co2T = v.co2 > N.co2[1], co2R = v.co2 < N.co2[0], hR = v.h < N.hco3[0], hT = v.h > N.hco3[1];
  let primer = '';   // 'MA','MK','RA','RK','MA+RA','MK+RK','RA+MK','MA+RK','normal'
  if (asid) {
    if (hR && co2T) primer = 'MA+RA';
    else if (hR) primer = 'MA';
    else if (co2T) primer = 'RA';
    else primer = (24 - v.h) / 24 >= (v.co2 - 40) / 40 ? 'MA' : 'RA';
  } else if (alk) {
    if (hT && co2R) primer = 'MK+RK';
    else if (hT) primer = 'MK';
    else if (co2R) primer = 'RK';
    else primer = (v.h - 24) / 24 >= (40 - v.co2) / 40 ? 'MK' : 'RK';
  } else {
    if (co2T && hT) primer = 'RA+MK';
    else if (co2R && hR) primer = 'MA+RK';
    else if (co2T || co2R || hT || hR) primer = 'aneh';
    else primer = 'normal';
  }
  const NM = {MA: 'Asidosis metabolik', MK: 'Alkalosis metabolik', RA: 'Asidosis respiratorik', RK: 'Alkalosis respiratorik'};
  let t2;
  if (primer === 'MA+RA') t2 = `HCO₃ rendah (${f(v.h, 0)}) <b>dan</b> PaCO₂ tinggi (${f(v.co2, 0)}) → keduanya menurunkan pH: <b>asidosis campuran metabolik + respiratorik</b> (berbahaya, pH jatuh cepat).`;
  else if (primer === 'MK+RK') t2 = `HCO₃ tinggi (${f(v.h, 0)}) <b>dan</b> PaCO₂ rendah (${f(v.co2, 0)}) → keduanya menaikkan pH: <b>alkalosis campuran metabolik + respiratorik</b>.`;
  else if (primer === 'RA+MK') t2 = `pH normal tetapi PaCO₂ tinggi (${f(v.co2, 0)}) <b>dan</b> HCO₃ tinggi (${f(v.h, 0)}) → <b>asidosis respiratorik + alkalosis metabolik</b> (mis. PPOK kronik yang diberi diuretik atau muntah). pH ${v.ph < 7.40 ? '&lt;7,40 → kemungkinan asidosis respiratorik lebih dominan' : '≥7,40 → kemungkinan alkalosis metabolik lebih dominan'}.`;
  else if (primer === 'MA+RK') t2 = `pH normal tetapi HCO₃ rendah (${f(v.h, 0)}) <b>dan</b> PaCO₂ rendah (${f(v.co2, 0)}) → <b>asidosis metabolik + alkalosis respiratorik</b> (klasik: sepsis awal, keracunan salisilat). Pengecualian: alkalosis respiratorik kronik (mis. kehamilan, sirosis) bisa terkompensasi hampir penuh.`;
  else if (primer === 'normal') t2 = 'pH, PaCO₂ dan HCO₃ semuanya normal → tidak ada gangguan asam-basa primer yang tampak. Tetap hitung anion gap bila ada Na & Cl (asidosis AG tinggi + alkalosis metabolik bisa saling menutupi).';
  else if (primer === 'aneh') t2 = 'pH normal, hanya satu dari PaCO₂/HCO₃ yang abnormal: pola ini tidak khas. Kemungkinan salah ketik, sampel tidak tepat, atau angka di perbatasan rentang normal. Ulangi bila ragu.';
  else {
    const arah = {MA: `HCO₃ ${f(v.h, 0)} rendah searah pH (asam)`, MK: `HCO₃ ${f(v.h, 0)} tinggi searah pH (basa)`, RA: `PaCO₂ ${f(v.co2, 0)} tinggi berlawanan arah pH`, RK: `PaCO₂ ${f(v.co2, 0)} rendah berlawanan arah pH`}[primer];
    t2 = `${arah} → gangguan primer: <b>${NM[primer].toLowerCase()}</b>. (Ingat <i>ROME</i>: Respiratorik = arah pH dan PaCO₂ berlawanan; Metabolik = arah pH dan HCO₃ sama.)`;
  }
  L('2. Tentukan gangguan primer', t2, primer === 'aneh' || primer === 'normal' ? 2 : 1, primer.length > 2 ? 'PU' : 'MAB');
  R.primer = primer;
  if (NM[primer]) R.nama.push(NM[primer]);
  if (primer === 'MA+RA') R.nama.push('Asidosis metabolik', 'Asidosis respiratorik');
  if (primer === 'MK+RK') R.nama.push('Alkalosis metabolik', 'Alkalosis respiratorik');
  if (primer === 'RA+MK') R.nama.push('Asidosis respiratorik', 'Alkalosis metabolik');
  if (primer === 'MA+RK') R.nama.push('Asidosis metabolik', 'Alkalosis respiratorik');

  /* Langkah 3: kompensasi */
  const ket = vena ? ' (sampel vena: hanya perkiraan)' : '';
  if (primer === 'MA') {
    const e = 1.5 * v.h + 8, lo = e - 2, hi = e + 2;
    let t = `Rumus Winter: PaCO₂ harapan = 1,5 × HCO₃ + 8 ± 2 = 1,5 × ${f(v.h, 0)} + 8 = <b>${f(lo, 0)}–${f(hi, 0)} mmHg</b>${ket}. Cek cepat: PaCO₂ ≈ dua angka terakhir pH (${f((v.ph - 7) * 100, 0)}). PaCO₂ terukur ${f(v.co2, 0)} → `;
    if (v.co2 > hi) {t += '<b>lebih tinggi</b> dari harapan → ada <b>asidosis respiratorik</b> juga (kompensasi napas gagal: kelelahan otot napas, penurunan kesadaran, obat sedatif). Waspada henti napas.'; R.nama.push('+ asidosis respiratorik (kompensasi tidak cukup)')}
    else if (v.co2 < lo) {t += '<b>lebih rendah</b> dari harapan → ada <b>alkalosis respiratorik</b> juga (mis. sepsis, salisilat, nyeri, emboli paru).'; R.nama.push('+ alkalosis respiratorik')}
    else t += 'sesuai → <b>terkompensasi respiratorik sesuai harapan</b> (gangguan tunggal).';
    L('3. Cek kompensasi', t, 1, 'MAB'); R.harapan = [lo, hi];
  } else if (primer === 'MK') {
    const d = v.h - 24, lo = Math.min(40 + 0.6 * d, 55) - 2, hi = Math.min(40 + 0.75 * d, 55) + 2;
    let t = `PaCO₂ naik ±0,6–0,75 mmHg tiap HCO₃ naik 1 mmol/L, dan kompensasi jarang membuat PaCO₂ &gt;55. Harapan = <b>${f(lo, 0)}–${f(hi, 0)} mmHg</b>${ket} (±2). PaCO₂ terukur ${f(v.co2, 0)} → `;
    if (v.co2 > hi) {t += `<b>lebih tinggi</b> → ada <b>asidosis respiratorik</b> juga${v.co2 > 55 ? ' (PaCO₂ &gt;55 bukan lagi kompensasi)' : ''}.`; R.nama.push('+ asidosis respiratorik')}
    else if (v.co2 < lo) {t += '<b>lebih rendah</b> → ada <b>alkalosis respiratorik</b> juga.'; R.nama.push('+ alkalosis respiratorik')}
    else t += 'sesuai → kompensasi respiratorik sesuai harapan.';
    L('3. Cek kompensasi', t, 1, 'MTAB'); R.harapan = [lo, hi];
  } else if (primer === 'RA' || primer === 'RK') {
    const asR = primer === 'RA', d = Math.abs(v.co2 - 40) / 10, s = asR ? 1 : -1;
    const aA = [24 + s * 1 * d, 24 + s * 2 * d].sort((a, b) => a - b), aK = asR ? [24 + 3 * d, 24 + 4 * d] : [24 - 5 * d, 24 - 4 * d];
    let t = `PaCO₂ ${asR ? 'naik' : 'turun'} ${f(d * 10, 0)} mmHg dari 40. HCO₃ harapan: <b>akut ${f(aA[0], 0)}–${f(aA[1], 0)}</b> (${asR ? 'naik' : 'turun'} 1–2 per 10 mmHg), <b>kronik ${f(aK[0], 0)}–${f(aK[1], 0)}</b> (${asR ? 'naik 3–4' : 'turun 4–5'} per 10 mmHg). HCO₃ terukur ${f(v.h, 0)} → `;
    const tol = 1;
    let fase = '';
    if (asR) {
      if (v.h < aA[0] - tol) {t += '<b>lebih rendah</b> dari harapan akut → ada <b>asidosis metabolik</b> juga.'; R.nama.push('+ asidosis metabolik')}
      else if (v.h <= aA[1] + tol) {t += 'sesuai <b>akut</b> (ginjal belum sempat kompensasi; terjadi dalam menit–jam).'; fase = 'akut'}
      else if (v.h < aK[0] - tol) {t += 'di antara akut dan kronik → <b>akut pada kronik</b> (mis. PPOK eksaserbasi) atau kompensasi sedang berjalan.'; fase = 'akut pada kronik'}
      else if (v.h <= aK[1] + tol) {t += 'sesuai <b>kronik</b> (ginjal sudah menahan HCO₃; butuh beberapa hari).'; fase = 'kronik'}
      else {t += '<b>lebih tinggi</b> dari harapan kronik → ada <b>alkalosis metabolik</b> juga (mis. diuretik, muntah, steroid).'; R.nama.push('+ alkalosis metabolik')}
    } else {
      if (v.h > aA[1] + tol) {t += '<b>lebih tinggi</b> dari harapan akut → ada <b>alkalosis metabolik</b> juga.'; R.nama.push('+ alkalosis metabolik')}
      else if (v.h >= aA[0] - tol) {t += 'sesuai <b>akut</b>.'; fase = 'akut'}
      else if (v.h > aK[1] + tol) {t += 'di antara akut dan kronik → kompensasi sedang berjalan.'; fase = 'subakut'}
      else if (v.h >= aK[0] - tol) {t += 'sesuai <b>kronik</b>.'; fase = 'kronik'}
      else {t += '<b>lebih rendah</b> dari harapan kronik → ada <b>asidosis metabolik</b> juga (mis. sepsis, salisilat).'; R.nama.push('+ asidosis metabolik')}
    }
    if (fase) R.nama[0] = R.nama[0] + ' ' + fase;
    L('3. Cek kompensasi', t + ' <span class="meta">Aturan praktis MSD, bukan angka mutlak (toleransi ±1).</span>', 1, 'MTAB');
  } else if (primer.includes('+')) {
    L('3. Cek kompensasi', 'Dua gangguan primer sekaligus: rumus kompensasi tunggal tidak dipakai. Cari penyebab masing-masing.', 2, 'PU');
  }

  /* Langkah 4: anion gap */
  const adaAG = ok(v.na) && ok(v.cl);
  if (adaAG) {
    const ag = v.na - v.cl - v.h;
    const agN = ok(v.alb) && v.alb < 4 ? 12 - 2.5 * (4 - v.alb) : 12;
    const dAG = ag - agN, hk = v.h + dAG;
    R.ag = ag; R.agN = agN;
    let t = `AG = Na − (Cl + HCO₃) = ${f(v.na, 0)} − (${f(v.cl, 0)} + ${f(v.h, 0)}) = <b>${f(ag, 0)}</b>. Normal ±12 (10–12)`;
    if (ok(v.alb) && v.alb < 4) t += `; albumin ${f(v.alb, 1)} g/dL → batas normal diturunkan 2,5 per 1 g/dL di bawah 4 = <b>${f(agN, 1)}</b>`;
    else if (!ok(v.alb)) t += ' (albumin belum diisi: bila hipoalbuminemia, AG tinggi bisa tersamar)';
    t += '. ';
    const tinggi = ag > agN + 4, batas = !tinggi && ag > agN;
    if (tinggi) {
      t += `→ <b>AG tinggi</b> (asidosis metabolik AG tinggi). Delta gap = ${f(ag, 0)} − ${f(agN, 0)} = ${f(dAG, 0)}; HCO₃ + delta gap = <b>${f(hk, 0)}</b> → `;
      if (hk > N.hco3[1]) {t += '<b>di atas normal</b> → ada <b>alkalosis metabolik</b> tersembunyi (mis. muntah, NGT, diuretik).'; R.nama.push('+ alkalosis metabolik (dari delta gap)')}
      else if (hk < N.hco3[0]) {t += '<b>di bawah normal</b> → ada juga <b>asidosis metabolik AG normal</b> (mis. diare, NaCl 0,9% banyak, fase pemulihan KAD).'; R.nama.push('+ asidosis metabolik AG normal (dari delta gap)')}
      else t += 'normal → asidosis AG tinggi murni.';
      if (!R.nama.some(x => x.startsWith('Asidosis metabolik'))) R.nama.unshift('Asidosis metabolik AG tinggi tersembunyi (HCO₃ tidak rendah karena tertutup alkalosis metabolik)');
      R.agTipe = 'tinggi';
    } else if (batas) {t += `→ <b>sedikit di atas batas</b> (${f(agN, 0)}–${f(agN + 4, 0)}): nilai bersama klinis dan laktat/keton; tiap lab punya rentang sendiri.`; R.agTipe = 'batas'}
    else {t += '→ <b>AG normal</b>.' + (primer.startsWith('MA') || primer === 'MA+RK' ? ' Asidosis metabolik AG normal (hiperkloremik).' : ''); R.agTipe = 'normal'}
    L('4. Hitung anion gap' + (R.agTipe === 'tinggi' ? ' & delta gap' : ''), t, 1, 'MAB');
    if (R.agTipe === 'tinggi') L('', 'Batas "tinggi" = >4 di atas normal dan pembagian "di bawah normal → tambah asidosis AG normal" adalah praktik umum; MSD hanya menuliskan arah "di atas normal → alkalosis metabolik".', 2, 'PU');
  } else L('4. Hitung anion gap', 'Isi <b>Na</b> dan <b>Cl</b> (dari elektrolit) untuk menghitung anion gap. Langkah ini wajib pada setiap asidosis metabolik, dan juga berguna saat HCO₃ normal (AG tinggi bisa tersembunyi).', 1, 'MAB');

  /* Penyebab */
  const adaMA = R.nama.some(x => /asidosis metabolik/i.test(x)), adaMK = R.nama.some(x => /alkalosis metabolik/i.test(x));
  const adaRA = R.nama.some(x => /asidosis respiratorik/i.test(x)), adaRK = R.nama.some(x => /alkalosis respiratorik/i.test(x));
  if (adaMA && R.agTipe === 'tinggi') R.penyebab.push(['Asidosis metabolik AG tinggi', 'Ketoasidosis (DM, alkohol, kelaparan); asidosis laktat (syok, sepsis, hipoksia, kejang, metformin, CO, sianida/singkong, isoniazid, besi); gagal ginjal; rabdomiolisis; racun (metanol, etilen glikol, salisilat). Curiga metanol/etilen glikol → hitung osmolar gap (>10 bermakna).', 1, 'MMA', ['Ketoasidosis diabetik (KAD)', 'Sepsis & syok sepsis', 'Syok (hipovolemik, distributif, kardiogenik, obstruktif)', 'Acute kidney injury (AKI)', 'Status epileptikus', 'Keracunan racun alam (jengkol, jamur, singkong/sianida, bisa ular)', 'Intoksikasi zat psikoaktif & alcohol withdrawal']]);
  else if (adaMA && R.agTipe === 'normal') R.penyebab.push(['Asidosis metabolik AG normal', 'Kehilangan HCO₃ lewat saluran cerna (diare, fistula, ileostomi); infus NaCl 0,9% cepat/banyak; ginjal (asetazolamid, asidosis tubulus ginjal tipe 1/2/4, hipoaldosteronisme, hiperkalemia); ureterosigmoidostomi.', 1, 'MMA', ['Gastroenteritis akut dengan dehidrasi', 'Acute kidney injury (AKI)']]);
  else if (adaMA) R.penyebab.push(['Asidosis metabolik', 'Isi Na & Cl untuk membedakan AG tinggi (keto, laktat, ginjal, racun) dari AG normal (diare, NaCl banyak, RTA).', 1, 'MMA', []]);
  if (adaMK) R.penyebab.push(['Alkalosis metabolik', 'Responsif klorida (Cl urin <20 mmol/L): muntah/NGT, diuretik (setelah efeknya hilang), pasca-hiperkapnia, laksatif. Tidak responsif klorida (Cl urin >20): hipokalemia, hipomagnesemia, hiperaldosteronisme, Bartter/Gitelman, licorice. Responsif klorida → NaCl 0,9%; tidak responsif → koreksi K & Mg. pH >7,6 = berat.', 1, 'MMK', ['Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)', 'Hiperemesis gravidarum']]);
  if (adaRA) R.penyebab.push(['Asidosis respiratorik (hipoventilasi)', 'Dorongan napas turun (opioid, sedatif, alkohol, stroke batang otak); kelemahan neuromuskular (GBS, miastenia, organofosfat); penyakit paru/jalan napas (asma berat, PPOK, OSA, edema jalan napas). Terapi = perbaiki ventilasi (NIV/intubasi); bikarbonat hampir selalu kontraindikasi. Pada hiperkapnia kronik turunkan PaCO₂ perlahan (berjam-jam) agar tidak terjadi alkalosis pasca-hiperkapnia.', 1, 'MRA', ['PPOK eksaserbasi akut', 'Status asmatikus (asma akut berat)', 'Guillain-Barré syndrome & krisis miastenia', 'Keracunan insektisida (organofosfat/karbamat)', 'Gagal napas akut & ARDS', 'Intoksikasi zat psikoaktif & alcohol withdrawal']]);
  if (adaRK) R.penyebab.push(['Alkalosis respiratorik (hiperventilasi)', 'Hipoksia, kompensasi asidosis metabolik, demam/sepsis, nyeri, cemas, gangguan SSP (stroke, pasca-kejang), ventilator berlebih. Sebelum menyebut "cemas", <b>pikirkan emboli paru</b> (sering tanpa hipoksia). Jangan napas ke kantong kertas bila asidosis metabolik belum disingkirkan.', 1, 'MRK', ['Emboli paru', 'Sepsis & syok sepsis', 'Pneumonia & bronkopneumonia']]);

  /* Langkah 5: BE */
  if (ok(v.be)) {
    let t = `BE ${v.be > 0 ? '+' : ''}${f(v.be, 1)} (normal ${N.be[0]} s.d. +${N.be[1]}) → `;
    t += v.be < N.be[0] ? 'komponen metabolik <b>asam</b>.' : v.be > N.be[1] ? 'komponen metabolik <b>basa</b>.' : 'komponen metabolik netral.';
    if ((v.be < N.be[0] && v.h > N.hco3[1]) || (v.be > N.be[1] && v.h < N.hco3[0])) t += ' <b>Berlawanan dengan HCO₃</b>: cek ulang isian.';
    L('Base excess (BE)', t, grp === 'neonatus' ? 1 : 2, grp === 'neonatus' ? 'SCV' : 'PU');
  }

  /* Laktat */
  if (ok(v.lak)) {
    let t = `Laktat ${f(v.lak, 1)} mmol/L → `;
    if (v.lak >= 4) t += '<b>≥4: tinggi berat</b>. Bundel sepsis jam-1: kristaloid 30 mL/kg bila hipotensi atau laktat ≥4, ulang laktat. Laktat >2 + butuh vasopresor untuk MAP ≥65 = syok septik.';
    else if (v.lak > 2) t += '<b>&gt;2: meningkat</b> (hipoperfusi?). Ulangi untuk menilai respons resusitasi; laktat >2 + vasopresor = syok septik.';
    else t += 'normal (≤2).';
    L('Laktat', t, 1, v.lak >= 4 ? 'SSC' : 'SEP3');
    if (v.lak > 2 && !R.agTipe) R.peringatan.push('Laktat tinggi: isi Na & Cl untuk melihat apakah ada asidosis AG tinggi.');
  }

  /* Langkah 6: oksigenasi */
  if (!vena && ok(v.po2)) {
    let fi = v.fio2; if (ok(fi) && fi > 1) fi = fi / 100;
    let t = `PaO₂ ${f(v.po2, 0)} mmHg`;
    if (v.po2 < 60) t += ' → <b>hipoksemia berat (&lt;60)</b>' + (v.co2 > 45 ? ' dengan PaCO₂ tinggi = <b>gagal napas tipe 2 (hiperkapnik)</b>.' : ' dengan PaCO₂ normal/rendah = <b>gagal napas tipe 1 (hipoksemik)</b>.');
    else if (v.po2 < 80) t += ' → hipoksemia ringan–sedang (60–79).';
    else t += ' → tidak hipoksemia (≥80)' + (ok(fi) && fi > 0.3 ? ', tetapi pasien memakai O₂ tambahan: nilai dengan P/F.' : '.');
    L('6. Oksigenasi', t + ' <span class="meta">Batas 80 & 60 = praktik umum.</span>', 2, 'PU');
    if (ok(fi) && fi >= 0.21 && fi <= 1) {
      const pf = v.po2 / fi;
      let tp = `P/F = ${f(v.po2, 0)} / ${f(fi, 2)} = <b>${f(pf, 0)}</b> → `;
      tp += pf <= 100 ? '<b>≤100</b> (setara ARDS berat bila memenuhi kriteria lain).' : pf <= 200 ? '<b>101–200</b> (setara ARDS sedang).' : pf <= 300 ? '<b>201–300</b> (setara ARDS ringan).' : '&gt;300 (bukan kisaran ARDS).';
      tp += ' Kategori Berlin hanya sah dengan PEEP/CPAP ≥5 cmH₂O, onset ≤1 minggu, infiltrat bilateral, bukan karena gagal jantung/overload.';
      L('P/F rasio', tp, 1, 'BERLIN'); R.pf = pf;
      const PA = fi * (760 - 47) - v.co2 / 0.8, aa = PA - v.po2;
      const harap = ok(v.usia) && grp === 'dewasa' ? v.usia / 4 + 4 : null;
      let ta = `PAO₂ = FiO₂ × (760 − 47) − PaCO₂/0,8 = ${f(PA, 0)}; gradien A-a = ${f(PA, 0)} − ${f(v.po2, 0)} = <b>${f(aa, 0)} mmHg</b>. Biasanya &lt;20 (naik dengan usia dan FiO₂)`;
      if (harap) ta += `; perkiraan normal usia ${f(v.usia, 0)} th ≈ usia/4 + 4 = ${f(harap, 0)} (praktik umum)`;
      ta += aa > Math.max(20, harap || 0) ? '. → <b>Meningkat</b>: masalah di paru (V/Q mismatch, shunt, difusi: pneumonia, edema paru, emboli paru, ARDS).' : '. → Normal: hipoksemia (bila ada) lebih mungkin karena <b>hipoventilasi</b> (lihat PaCO₂) atau FiO₂ rendah.';
      if (fi > 0.5) ta += ' Pada FiO₂ tinggi gradien A-a kurang bisa diandalkan; pakai P/F.';
      L('Gradien A-a (pada permukaan laut)', ta, 1, 'MAA'); R.aa = aa;
    } else L('P/F rasio', 'Isi FiO₂ (udara ruang 21%; nasal kanul ±24% + 4% tiap L/menit adalah perkiraan kasar) untuk menghitung P/F dan gradien A-a.', 2, 'PU');
  }

  /* Peringatan bahaya */
  if (v.ph < 7.0) R.peringatan.push('pH <7,0: asidemia berat. Bikarbonat IV dipertimbangkan pada asidosis metabolik berat pH <7,0 (target ≥7,1; MSD), tetapi aturan berbeda per penyakit: lihat kartu (KAD, sepsis, AKI). Pada asidosis respiratorik obatnya ventilasi, bukan bikarbonat.');
  else if (v.ph < 7.2) R.peringatan.push('pH <7,2: asidemia bermakna. Cari dan obati penyebab segera; nilai ulang AGD setelah resusitasi.');
  if (v.ph > 7.6) R.peringatan.push('pH >7,6: alkalemia berat (MSD): risiko aritmia & kejang; cek K, Mg, Ca ion.');
  if (adaRA && ok(v.co2) && !vena && v.co2 > 48.8 && v.ph < 7.35) R.peringatan.push('Gagal napas hiperkapnik akut (pH <7,35 & PaCO₂ >6,5 kPa ≈ 49 mmHg): pada PPOK eksaserbasi, bila menetap meski terapi standar maksimal → NIV (BTS/ICS 2016). Turunkan target SpO₂ 88–92%.');
  if (primer === 'MA' && R.harapan && v.co2 > R.harapan[1]) R.peringatan.push('Asidosis metabolik dengan PaCO₂ lebih tinggi dari rumus Winter = pasien lelah bernapas. Siapkan bantuan napas; konsul anestesi/ICU.');

  /* Kesimpulan */
  if (primer === 'normal' && !R.nama.length) R.simpulan.push('AGD dalam batas normal');
  else R.simpulan = R.nama.slice();
  if (R.agTipe === 'tinggi') R.simpulan = R.simpulan.map(x => x === 'Asidosis metabolik' ? 'Asidosis metabolik anion gap tinggi' : x);
  if (R.agTipe === 'normal') R.simpulan = R.simpulan.map(x => x === 'Asidosis metabolik' ? 'Asidosis metabolik anion gap normal (hiperkloremik)' : x);
  if (R.pf != null && R.pf <= 300) R.simpulan.push(`Gangguan oksigenasi (P/F ${f(R.pf, 0)})`);
  else if (!vena && ok(v.po2) && v.po2 < 60) R.simpulan.push('Hipoksemia berat');
  return R;
}

/* ================= CONTOH KASUS ================= */
const CONTOH = [
  ['KAD', 'Laki-laki 25 th DM tipe 1, muntah, napas Kussmaul', {ph: '7,17', co2: '20', hco3: '7', na: '135', cl: '100', alb: '4', lak: '1,8', sampel: 'arteri', grp: 'dewasa'}],
  ['PPOK', 'Laki-laki 68 th PPOK, sesak memberat 3 hari, mengantuk', {ph: '7,27', co2: '75', hco3: '33', na: '138', cl: '93', po2: '52', fio2: '28', usia: '68', sampel: 'arteri', grp: 'dewasa'}],
  ['Muntah', 'Perempuan 30 th muntah berulang 4 hari', {ph: '7,52', co2: '48', hco3: '38', na: '136', cl: '86', sampel: 'arteri', grp: 'dewasa'}],
  ['Salisilat', 'Perempuan 22 th minum banyak tablet aspirin, telinga berdenging', {ph: '7,45', co2: '22', hco3: '15', na: '140', cl: '103', sampel: 'arteri', grp: 'dewasa'}],
  ['Syok sepsis', 'Laki-laki 60 th pneumonia, TD 80/50, dapat O₂ masker 40%', {ph: '7,29', co2: '28', hco3: '13', na: '138', cl: '102', lak: '5,2', po2: '70', fio2: '40', usia: '60', sampel: 'arteri', grp: 'dewasa'}],
  ['Diare', 'Anak 3 th diare cair 10×/hari, dehidrasi sedang', {ph: '7,30', co2: '30', hco3: '15', na: '138', cl: '115', sampel: 'vena', grp: 'dewasa'}],
  ['Hiperventilasi', 'Perempuan 19 th kesemutan, napas cepat setelah bertengkar', {ph: '7,55', co2: '26', hco3: '22', po2: '105', fio2: '21', usia: '19', sampel: 'arteri', grp: 'dewasa'}]
];

/* ================= TAMPILAN ================= */
const CSS = `
.agd-src{font-size:.82em;color:var(--mut);margin-top:3px}
.agd-step{border-left:3px solid var(--teal);padding:6px 8px;margin:8px 0;background:rgba(0,128,128,.05);border-radius:0 6px 6px 0}
.agd-step b{color:var(--ink)}
.agd-step .j{font-weight:700;margin-bottom:2px}
.agd-in{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.agd-in label{font-size:.8em;color:var(--mut);display:block}
.agd-in input,.agd-in select{width:100%;box-sizing:border-box;font-size:16px;padding:6px;border:1px solid var(--line);border-radius:6px;background:transparent;color:var(--ink)}
.agd-sim{border:2px solid var(--teal);border-radius:8px;padding:8px 10px;margin:10px 0;font-size:1.05em}
.agd-sim li{margin:2px 0}
.agd-warn{border-left:4px solid var(--red);padding:6px 8px;margin:6px 0;background:rgba(200,0,0,.06);border-radius:0 6px 6px 0}
.agd-chip{display:inline-block;border:1px solid var(--line);border-radius:14px;padding:3px 10px;margin:2px;font-size:.85em;cursor:pointer;background:transparent;color:var(--ink)}
.agd-chip.on{background:var(--teal);color:#fff;border-color:var(--teal)}
.agd-tab{width:100%;border-collapse:collapse;font-size:.92em}
.agd-tab td,.agd-tab th{border-bottom:1px solid var(--line);padding:4px 5px;text-align:left;vertical-align:top}
.agd-link{color:var(--teal);text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;font:inherit;text-align:left}
`;
const KEY = 'dc-agd';
let S = {};
try {S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}} catch (e) {S = {}}
const save = () => {try {localStorage.setItem(KEY, JSON.stringify(S))} catch (e) {}};
if (!S.sampel) S.sampel = 'arteri';
if (!S.grp) S.grp = 'dewasa';
if (!S.sec) S.sec = 'baca';
const $ = id => document.getElementById(id);

const FIELD = [
  ['ph', 'pH', '7,40'], ['co2', 'PaCO₂ (mmHg)', '40'], ['hco3', 'HCO₃ (mmol/L)', '24'],
  ['na', 'Na (mmol/L)', '140'], ['cl', 'Cl (mmol/L)', '104'], ['alb', 'Albumin (g/dL)', '4,0'],
  ['po2', 'PaO₂ (mmHg)', '95'], ['fio2', 'FiO₂ (% atau 0,xx)', '21'], ['be', 'BE (opsional)', '0'],
  ['lak', 'Laktat (mmol/L)', '1,0'], ['usia', 'Usia (tahun)', '40']
];

function formHTML() {
  const inp = ([id, l, ph]) => `<div><label for="agd_${id}">${esc(l)}</label><input id="agd_${id}" data-agd="${id}" inputmode="decimal" placeholder="${esc(ph)}" value="${esc(S[id] || '')}"></div>`;
  return `<div class="agd-in">
    <div><label for="agd_sampel">Sampel</label><select id="agd_sampel" data-agd="sampel"><option value="arteri"${S.sampel === 'arteri' ? ' selected' : ''}>Arteri</option><option value="vena"${S.sampel === 'vena' ? ' selected' : ''}>Vena</option></select></div>
    <div><label for="agd_grp">Pasien</label><select id="agd_grp" data-agd="grp"><option value="dewasa"${S.grp === 'dewasa' ? ' selected' : ''}>Dewasa/anak</option><option value="neonatus"${S.grp === 'neonatus' ? ' selected' : ''}>Neonatus</option></select></div>
    ${FIELD.map(inp).join('')}
  </div>
  <div style="margin-top:6px"><span class="meta">Contoh kasus (untuk latihan):</span><br>${CONTOH.map(([k, d], i) => `<button class="agd-chip" data-agd-ex="${i}" title="${esc(d)}">${esc(k)}</button>`).join('')} <button class="agd-chip" data-agd-clr="1">Kosongkan</button></div>`;
}

function hasilHTML() {
  const R = interp(S);
  if (R.kurang) return '<div class="meta" style="margin-top:8px">Isi minimal <b>pH, PaCO₂, HCO₃</b>. Tambah Na, Cl, albumin untuk anion gap; PaO₂ + FiO₂ untuk P/F & gradien A-a; laktat bila ada.</div>';
  const ex = S._ex != null && CONTOH[S._ex] ? `<div class="meta">Kasus: ${esc(CONTOH[S._ex][1])}</div>` : '';
  const sim = `<div class="agd-sim">${ex}<b>Kesimpulan:</b><ul style="margin:4px 0 0 18px;padding:0">${R.simpulan.map(x => `<li><b>${x}</b></li>`).join('')}</ul></div>`;
  const warn = R.peringatan.map(w => `<div class="agd-warn">⚠️ ${w}</div>`).join('');
  const steps = R.langkah.map(l => `<div class="agd-step">${l.judul ? `<div class="j">${esc(l.judul)}</div>` : ''}<div>${l.teks}</div>${srcLine(l.s, l.k)}</div>`).join('');
  const peny = R.penyebab.length ? `<h4 style="margin:12px 0 4px">🔎 Pikirkan penyebab</h4>` + R.penyebab.map(([j, t, s, k, kartu]) => `<div class="agd-step"><div class="j">${esc(j)}</div><div>${t}</div>${kartu.length ? `<div style="margin-top:4px">Kartu terkait: ${kartu.map(n => `<button class="agd-link" data-agd-pd="${esc(n)}">${esc(n.replace(/ \(.*\)$/, ''))}</button>`).join(' · ')}</div>` : ''}${srcLine(s, k)}</div>`).join('') : '';
  return sim + warn + `<h4 style="margin:12px 0 4px">🧭 Langkah demi langkah</h4>` + steps + peny +
    '<p class="disc meta" style="margin-top:10px">Interpretasi otomatis membantu membaca angka; selalu cocokkan dengan klinis pasien. Aturan kompensasi adalah aturan praktis (MSD), bukan angka mutlak.</p>';
}

const PANDUAN = [
  ['Sebelum membaca', [
    ['Mulai dari pasien: apa klinisnya (sesak, muntah, diare, syok, penurunan kesadaran, obat yang diminum)? AGD selalu dibaca bersama elektrolit (Na, Cl, K) dan bila ada albumin, laktat, gula darah, keton.', 1, 'MAB'],
    ['pH menunjukkan arah gangguan; PaCO₂ = komponen respiratorik; HCO₃ = komponen metabolik.', 1, 'MAB'],
    ['Arteri paling akurat. Gas vena: pH & HCO₃ cukup sesuai (pH vena ±0,03 lebih rendah, HCO₃ ±1 lebih tinggi), PCO₂ vena tidak bisa menggantikan PaCO₂, tetapi PCO₂ vena normal menyingkirkan hiperkapnia.', 1, 'VBG'],
    ['Sampel: spuit berheparin, buang gelembung udara, segera diperiksa. Gelembung udara menggeser PaO₂ ke arah ±150 dan menurunkan PaCO₂.', 2, 'PU']
  ]],
  ['Langkah 1 — pH', [
    ['pH <7,35 = asidemia; pH >7,45 = alkalemia. pH normal tidak berarti AGD normal: periksa PaCO₂ dan HCO₃.', 1, 'MAB']
  ]],
  ['Langkah 2 — Gangguan primer', [
    ['Asidemia + HCO₃ rendah → asidosis metabolik. Asidemia + PaCO₂ tinggi → asidosis respiratorik.', 1, 'MAB'],
    ['Alkalemia + HCO₃ tinggi → alkalosis metabolik. Alkalemia + PaCO₂ rendah → alkalosis respiratorik.', 1, 'MAB'],
    ['Jembatan keledai ROME: Respiratory Opposite (pH dan PaCO₂ berlawanan arah), Metabolic Equal (pH dan HCO₃ searah).', 2, 'PU'],
    ['Bila PaCO₂ dan HCO₃ sama-sama mendorong pH ke arah yang sama (mis. HCO₃ turun DAN PaCO₂ naik) → gangguan campuran.', 1, 'MAB']
  ]],
  ['Langkah 3 — Kompensasi sesuai harapan?', [
    ['Asidosis metabolik — Winter: PaCO₂ harapan = 1,5 × HCO₃ + 8 ± 2. Cek cepat: PaCO₂ ≈ HCO₃ + 15, atau ≈ dua angka terakhir pH.', 1, 'MTAB'],
    ['Alkalosis metabolik: PaCO₂ naik 0,6–0,75 per HCO₃ naik 1; jarang >55 mmHg.', 1, 'MTAB'],
    ['Asidosis respiratorik: HCO₃ naik 1–2 (akut) atau 3–4 (kronik) per PaCO₂ naik 10.', 1, 'MTAB'],
    ['Alkalosis respiratorik: HCO₃ turun 1–2 (akut) atau 4–5 (kronik) per PaCO₂ turun 10.', 1, 'MTAB'],
    ['PaCO₂/HCO₃ di luar harapan → ada gangguan primer kedua. Kompensasi tidak pernah "kebablasan" melewati pH normal.', 1, 'MAB']
  ]],
  ['Langkah 4 — Anion gap (setiap asidosis metabolik)', [
    ['AG = Na − (Cl + HCO₃), normal ±12 (10–12). Turunkan batas normal 2,5 tiap albumin turun 1 g/dL di bawah 4.', 1, 'MAB'],
    ['AG tinggi: keto (DM, alkohol, kelaparan), laktat (syok, sepsis, kejang, metformin, sianida/singkong), gagal ginjal, rabdomiolisis, metanol/etilen glikol, salisilat.', 1, 'MMA'],
    ['AG normal: diare/fistula, NaCl 0,9% banyak, asetazolamid, asidosis tubulus ginjal, hipoaldosteronisme.', 1, 'MMA'],
    ['Metanol/etilen glikol dicurigai → osmolar gap (osmolalitas terukur − hitung) >10 bermakna.', 1, 'MMA']
  ]],
  ['Langkah 5 — Delta gap (bila AG tinggi)', [
    ['Delta gap = AG pasien − AG normal. HCO₃ + delta gap di atas normal → ada alkalosis metabolik tersembunyi.', 1, 'MAB'],
    ['HCO₃ + delta gap di bawah normal → ada juga asidosis metabolik AG normal.', 2, 'PU']
  ]],
  ['Langkah 6 — Oksigenasi (sampel arteri)', [
    ['P/F = PaO₂ / FiO₂ (desimal). Berlin: 201–300 ringan, 101–200 sedang, ≤100 berat (dengan PEEP/CPAP ≥5).', 1, 'BERLIN'],
    ['Gradien A-a = [FiO₂ × (760 − 47) − PaCO₂/0,8] − PaO₂; biasanya <20, naik dengan usia dan FiO₂. Normal + hipoksemia → hipoventilasi; meningkat → masalah paru.', 1, 'MAA'],
    ['Hipoksemia: PaO₂ <80; gagal napas: PaO₂ <60 (tipe 1) ± PaCO₂ >45 (tipe 2, hiperkapnik).', 2, 'PU']
  ]]
];

const POLA = [
  ['Asidosis metabolik', '↓', '↓ HCO₃', '↓ PaCO₂', 'PaCO₂ = 1,5 × HCO₃ + 8 ± 2'],
  ['Alkalosis metabolik', '↑', '↑ HCO₃', '↑ PaCO₂', '+0,6–0,75 per HCO₃ +1 (maks ±55)'],
  ['Asidosis respiratorik', '↓', '↑ PaCO₂', '↑ HCO₃', 'akut +1–2 / kronik +3–4 per PaCO₂ +10'],
  ['Alkalosis respiratorik', '↑', '↓ PaCO₂', '↓ HCO₃', 'akut −1–2 / kronik −4–5 per PaCO₂ −10']
];

function panduanHTML() {
  return PANDUAN.map(([j, L]) => `<div class="agd-step"><div class="j">${esc(j)}</div>${L.map(([t, s, k]) => `<div style="margin:4px 0">• ${esc(t)}${srcLine(s, k)}</div>`).join('')}</div>`).join('') +
    `<h4 style="margin:12px 0 4px">Tabel cepat 4 gangguan primer</h4><table class="agd-tab"><tr><th>Gangguan</th><th>pH</th><th>Primer</th><th>Kompensasi</th><th>Harapan</th></tr>${POLA.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>${srcLine(1, 'MTAB')}`;
}
function normalHTML() {
  const rows = [
    ['pH', '7,35–7,45', '7,35–7,45', 1, 'MAB'],
    ['PaCO₂', '35–45 mmHg', 'asidosis bila ≥50', 2, 'PU'],
    ['HCO₃', '22–28 mmol/L (sama dengan tab elektrolit)', '18–25', 2, 'PU'],
    ['Base excess', '−2 s.d. +2', '−4 s.d. +4', 2, 'PU'],
    ['PaO₂ (udara ruang)', '80–100 mmHg', 'lebih rendah; ikuti target neonatus RS', 2, 'PU'],
    ['SaO₂', '≥95%', '', 2, 'PU'],
    ['Anion gap', '±12 (10–12) mmol/L', '', 1, 'MAB'],
    ['Laktat', '≤2 mmol/L', '', 1, 'SEP3'],
    ['Gradien A-a', '<20 mmHg (naik dengan usia)', '', 1, 'MAA']
  ];
  return `<table class="agd-tab"><tr><th>Parameter</th><th>Dewasa/anak</th><th>Neonatus</th></tr>${rows.map(([a, b, c, s]) => `<tr><td>${esc(a)}</td><td>${esc(b)} ${s === 1 ? '<span class="tag t-ok">✓</span>' : ''}</td><td>${esc(c)}</td></tr>`).join('')}</table>
  <div class="agd-src">${tag(1)} pH, AG, laktat, A-a: ${esc(SRC.MAB)}; ${esc(SRC.SEP3)}; ${esc(SRC.MAA)}</div>
  <div class="agd-src">${tag(1)} Kolom neonatus: ${esc(SRC.SCV)}</div>
  <div class="agd-src">${tag(2)} Rentang PaCO₂, HCO₃, BE, PaO₂, SaO₂ dewasa = rentang rujukan umum. Tiap laboratorium RS punya rentang sendiri: pakai yang tertulis di hasil lab.</div>`;
}

function rAgd() {
  const D = window.DOKTERCU;
  const chips = $('chips'); if (chips) chips.innerHTML = '';
  const q = $('q'); if (q) q.placeholder = 'AGD';
  const sec = [['baca', '🧮 Interpretasi'], ['panduan', '📖 Cara baca'], ['normal', '📏 Nilai normal']];
  $('view').innerHTML = `<div class="card"><h3>🩸 Analisa gas darah (AGD)</h3>
    <div>${sec.map(([k, l]) => `<button class="agd-chip${S.sec === k ? ' on' : ''}" data-agd-sec="${k}">${l}</button>`).join('')}</div></div>
    <div class="card">${S.sec === 'panduan' ? panduanHTML() : S.sec === 'normal' ? normalHTML() : formHTML() + '<div id="agdOut">' + hasilHTML() + '</div>'}</div>`;
}
function hitungUlang() {const o = $('agdOut'); if (o) o.innerHTML = hasilHTML()}

/* ---------- Bagian di kartu penyakit ---------- */
const KARTU = {
  'Ketoasidosis diabetik (KAD)': ['Asidosis metabolik <b>anion gap tinggi</b> (ketoasidosis). Kriteria asidosis KAD: pH &lt;7,3 atau HCO₃ &lt;18. Cek Winter: PaCO₂ di atas harapan = kelelahan napas. Saat pemulihan dengan NaCl 0,9% banyak, AG bisa normal tetapi HCO₃ tetap rendah (asidosis hiperkloremik).', 1, 'KONS24'],
  'Hiperglikemia hiperosmolar (HHS)': ['Biasanya pH ≥7,3 dan HCO₃ ≥15 (asidosis tidak bermakna). AG tinggi + keton bermakna → campuran KAD/HHS, ikuti protokol KAD.', 1, 'APP'],
  'Sepsis & syok sepsis': ['Asidosis metabolik AG tinggi karena <b>laktat</b>. Laktat &gt;2 + vasopresor = syok septik; laktat ≥4 → kristaloid 30 mL/kg. Fase awal sering alkalosis respiratorik (hiperventilasi): PaCO₂ lebih rendah dari Winter.', 1, 'SEP3'],
  'Syok (hipovolemik, distributif, kardiogenik, obstruktif)': ['Asidosis laktat (AG tinggi) menandakan hipoperfusi; laktat serial menilai respons resusitasi.', 1, 'MMA'],
  'Acute kidney injury (AKI)': ['Asidosis metabolik karena gagal ginjal (AG tinggi; bisa campur AG normal). Sering disertai hiperkalemia: cek K & EKG.', 1, 'MMA'],
  'Gastroenteritis akut dengan dehidrasi': ['Diare → kehilangan HCO₃ → asidosis metabolik <b>AG normal</b> (hiperkloremik). Syok/dehidrasi berat → laktat ikut naik (AG tinggi). Muntah dominan → alkalosis metabolik hipokloremik.', 1, 'MMA'],
  'Status asmatikus (asma akut berat)': ['Awal: alkalosis respiratorik (PaCO₂ rendah). PaCO₂ <b>normal (35–45)</b> pada serangan berat = tanda mengancam nyawa (lelah); PaCO₂ naik = hampir fatal → siapkan intubasi.', 1, 'BTSA'],
  'PPOK eksaserbasi akut': ['Asidosis respiratorik <b>akut pada kronik</b> (HCO₃ sudah tinggi dari dasar). NIV bila pH &lt;7,35 dan PaCO₂ &gt;6,5 kPa (≈49 mmHg) menetap meski terapi standar maksimal. Target SpO₂ 88–92%.', 1, 'BTSNIV'],
  'Gagal napas akut & ARDS': ['Tipe 1 (hipoksemik): PaO₂ &lt;60, PaCO₂ normal/rendah. Tipe 2 (hiperkapnik): PaCO₂ &gt;45 + asidemia. Derajat ARDS dari P/F (Berlin: ≤300/≤200/≤100 dengan PEEP ≥5).', 1, 'BERLIN'],
  'Guillain-Barré syndrome & krisis miastenia': ['Kelemahan otot napas → asidosis respiratorik, tetapi hiperkapnia muncul <b>terlambat</b>: jangan menunggu AGD, pakai kapasitas vital/klinis untuk memutuskan intubasi.', 1, 'MRA'],
  'Status epileptikus': ['Pasca-kejang sering asidosis laktat (AG tinggi) dan bisa asidosis respiratorik; ulangi AGD setelah kejang berhenti sebelum memberi koreksi.', 1, 'MMA'],
  'Keracunan insektisida (organofosfat/karbamat)': ['Bronkorea, bronkospasme dan kelemahan otot napas → asidosis respiratorik + hipoksemia; kejang/syok → asidosis laktat.', 2, 'PU'],
  'Keracunan racun alam (jengkol, jamur, singkong/sianida, bisa ular)': ['Sianida (singkong) → asidosis laktat berat (AG tinggi) walau PaO₂ normal.', 1, 'MMA'],
  'Intoksikasi zat psikoaktif & alcohol withdrawal': ['Opioid/sedatif/alkohol → asidosis respiratorik (hipoventilasi). Alkohol → ketoasidosis alkoholik (AG tinggi). Metanol → AG tinggi + osmolar gap &gt;10.', 1, 'MMA'],
  'Emboli paru': ['Sering alkalosis respiratorik + hipoksemia dengan gradien A-a meningkat; AGD normal tidak menyingkirkan emboli paru.', 1, 'MRK'],
  'Pneumonia & bronkopneumonia': ['Nilai oksigenasi: P/F dan gradien A-a; alkalosis respiratorik sering. PaCO₂ naik = kelelahan napas.', 2, 'PU'],
  'Gagal jantung akut & edema paru': ['Hipoksemia dengan gradien A-a meningkat; awal alkalosis respiratorik. PaCO₂ naik/asidosis = lelah napas → NIV/CPAP.', 2, 'PU'],
  'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)': ['Hipokalemia & hipomagnesemia mempertahankan alkalosis metabolik (tidak responsif klorida). Asidosis menggeser K keluar sel (K bisa tampak tinggi).', 1, 'MMK'],
  'Hiperemesis gravidarum': ['Muntah berulang → alkalosis metabolik hipokloremik (responsif klorida, Cl urin &lt;20) + hipokalemia; kelaparan → ketosis.', 1, 'MMK']
};
(window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
  id: 'agd', slot: 'penunjang', urut: 30, ikon: '🩸', judul: 'Pola AGD yang diharapkan', buka: false,
  render: p => {
    const k = KARTU[p.n]; if (!k) return '';
    return `<div>${k[0]}</div>${srcLine(k[1], k[2])}<div style="margin-top:6px"><button class="agd-chip on" data-agd-go="1">🩸 Buka interpretasi AGD</button></div>`;
  }
});

/* ---------- event & pasang ---------- */
function pasang() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const D = window.DOKTERCU;
  if (!D) return;
  esc = D.esc || esc;
  D.R.agd = rAgd;
  const isAgd = () => D.st.t === 'agd';
  const view = $('view');
  view.addEventListener('input', e => {
    const el = e.target; if (!isAgd() || !el.dataset.agd) return;
    S[el.dataset.agd] = el.value; delete S._ex; save();
    if (el.tagName === 'INPUT') hitungUlang();
  });
  view.addEventListener('change', e => {
    const el = e.target; if (!isAgd() || !el.dataset.agd) return;
    S[el.dataset.agd] = el.value; save(); if (el.tagName === 'SELECT') hitungUlang();
  });
  document.addEventListener('click', e => {
    const go = e.target.closest('[data-agd-go]');
    if (go) {e.preventDefault(); D.st.t = 'agd'; D.st.q = ''; const q = $('q'); if (q) q.value = ''; S.sec = 'baca'; save(); D.render(); scrollTo(0, 0); return}
    if (!isAgd()) return;
    const sc = e.target.closest('[data-agd-sec]'); if (sc) {S.sec = sc.dataset.agdSec; save(); rAgd(); return}
    const ex = e.target.closest('[data-agd-ex]');
    if (ex) {const c = CONTOH[+ex.dataset.agdEx]; FIELD.forEach(([k]) => {S[k] = ''}); Object.assign(S, c[2]); S._ex = +ex.dataset.agdEx; save(); rAgd(); return}
    if (e.target.closest('[data-agd-clr]')) {FIELD.forEach(([k]) => {S[k] = ''}); delete S._ex; save(); rAgd(); return}
    const pd = e.target.closest('[data-agd-pd]');
    if (pd) {D.st.t = 'penyakit'; D.st.pd = pd.dataset.agdPd; D.st.q = ''; const q = $('q'); if (q) q.value = ''; D.render(); scrollTo(0, 0)}
  });
  /* label ubin di tab Skor (sampai app.js punya entri TL.agd sendiri) */
  const ubin = () => {const a = view.querySelector('a.tile[href="#agd"]'); if (a && !a.dataset.agdL) {a.dataset.agdL = 1; a.innerHTML = '<span class="ti">🩸</span><span><b>Analisa gas darah (AGD)</b><small>cara baca + interpretasi otomatis</small></span>'}};
  if (window.MutationObserver) new MutationObserver(ubin).observe(view, {childList: true}); ubin();
  if (location.hash.slice(1) === 'agd') {D.st.t = 'agd'; D.render()}
}
window.AGD_CALC = {interp, CONTOH, KARTU};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
