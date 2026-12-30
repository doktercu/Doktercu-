/* Doktercu Jaga IGD — tab "Hitung": kalkulator cairan/tetesan, dehidrasi, luka bakar, transfusi, insulin, elektrolit, gizi & diet.
   Dimuat SESUDAH app.js. Mendaftar window.DOKTERCU.R.hitung dan menambah tombol tab "Hitung" di <nav>.
   Rumus murni ada di window.HITUNG_CALC (dipakai juga oleh uji otomatis uji-hitung.js).
   Status tiap butir: 1 = dicocokkan ke sumber (hijau), 0 = belum terverifikasi (oranye), 2 = praktik umum/penalaran, bukan angka pedoman (abu).
   Dicocokkan 28 Des 2026. */
(function () {
'use strict';

/* ================= SUMBER ================= */
const SRC = {
  NG29: 'NICE NG29 IV fluid therapy in children & young people in hospital (rek. 1.3.1–1.3.2, 1.4.1–1.4.3, 1.4.7, 1.4.9, 1.6.1)',
  CG174: 'NICE CG174 IV fluid therapy in adults in hospital (rek. 1.4.1–1.4.3)',
  CG174A: 'NICE CG174 algoritma 2 resusitasi (bolus 500 mL <15 menit) — algoritma belum dibuka langsung',
  MSF14: 'MSF Medical Guidelines, Appendix 14: WHO rehydration plan (Tabel 14.1, Rencana A/B/C)',
  MTBS: 'Tab Obat aplikasi ini: Oralit (MTBS Kemenkes 2022 = 3 jam; WHO = 4 jam), Zinc (WHO/UNICEF; Kemenkes)',
  ISPAD: 'ISPAD Clinical Practice Consensus Guidelines 2022, Ch.11 DKA & HHS (Glaser dkk. Pediatr Diabetes 2022)',
  KONS24: 'Umpierrez dkk. Hyperglycaemic crises in adults: consensus report ADA/EASD/JBDS/AACE/DTS 2024 (PMC11343900)',
  JBDS23: 'JBDS-IP DKA in adults, single page pathway, Maret 2023',
  KUVERJI: 'Kuverji dkk. DKA pada hemodialisis rutin, Br J Diabetes 2020; Al Sadhan dkk. Oman Med J 2021 (lihat bagian komorbid)',
  ADA25: 'ADA Standards of Care 2025, Section 16 Diabetes Care in the Hospital (Diabetes Care 2025;48 Suppl 1:S321–S334)',
  UKKA: 'UK Kidney Association, Clinical Practice Guideline Management of Hyperkalaemia in Adults (diperbarui Juli 2026)',
  RCHK: 'RCH Melbourne Clinical Practice Guideline: Hyperkalaemia',
  SFENA: 'Society for Endocrinology Emergency Guidance: severe & moderately severe symptomatic hyponatraemia in adults (2022)',
  ESE14: 'Pedoman Eropa hiponatremia 2014 (ESE/ESICM/ERBP), melalui Beck dkk. Eur J Endocrinol 2025;192(6):754–762',
  QCHNA: 'Queensland Children\'s Hospital: Treatment of severe hyponatraemia in children (gdl-04112)',
  RCHNA: 'RCH Melbourne Clinical Practice Guideline: Hyponatraemia',
  MSDHN: 'MSD Manual Professional: Hypernatremia',
  MSDHO: 'MSD Manual Professional: Hyponatremia',
  NSWK: 'NSW Clinical Excellence Commission, High-Risk Medicines Standard: Potassium (IV)',
  PCHK: 'Perth Children\'s Hospital Medication Monograph: Potassium chloride',
  NHSHK: 'NHS Highland TAM: Hypokalaemia guidelines',
  FORNAS: 'Fornas 2026 (KMK HK.01.07/MENKES/1451/2026): kalium klorida tab lepas lambat 600 mg',
  SFECA: 'Society for Endocrinology Emergency Guidance: acute hypocalcaemia in adults',
  SPSMG: 'NHS Specialist Pharmacy Service: Treating acute hypomagnesaemia in adults',
  RCHMG: 'RCH Melbourne Clinical Practice Guideline: Hypomagnesaemia',
  RCHBP: 'RCH Melbourne Clinical Practice Guideline: Blood product prescription',
  BSHB: 'BSH/SHOT Paediatric Transfusion Bookmark 2020 (berdasar BSH 2016 + addendum 2020)',
  AABB23: 'Carson dkk. Red blood cell transfusion: 2023 AABB International Guidelines. JAMA 2023;330(19):1892–1902',
  AABB25: 'Platelet transfusion: 2025 AABB & ICTMG International Guidelines, JAMA 2025 (ringkasan resmi AABB 29 Mei 2025)',
  LIFEB: 'Australian Red Cross Lifeblood: Use of red cells',
  SNBTS: 'SNBTS/NHS Scotland Single unit transfusion guidance: 4 mL/kg sel darah merah menaikkan Hb ±10 g/L',
  NHSBTA: 'NHSBT Blood component administration guide: PRC 90–120 menit/unit, trombosit 1 dosis dewasa 30–60 menit, plasma 10–20 mL/kg/jam',
  ISBTP: 'ISBT Educational modules on clinical use of blood: Platelet transfusion (1 unit/10 kg, naik 5.000–10.000/µL per unit)',
  MSDBP: 'MSD Manual Professional: Blood Products',
  RCHPL: 'RCH Melbourne: Platelet dose, storage and administration (2018)',
  LB: 'Lund & Browder chart (University of South Alabama Burn Center; JTS Pediatric Lund-Browder)',
  ABA: 'American Burn Association guideline resusitasi luka bakar (ringkasan Am Fam Physician 2025;112(2):219–220)',
  VUMC: 'Vanderbilt Burn Center, Pediatric Burn Fluid Resuscitation protocol 3.2025 (berbasis ABLS/ABA)',
  INFUS: 'Tab Infus aplikasi ini (Parkland 4 mL/kg/%TBSA; ABA 2–4)',
  PERKENI: 'PERKENI 2021, melalui artikel Kemenkes keslan "Terapi nutrisi medis pada DM tipe 2" seri 2–3 (2023)',
  KDOQI: 'KDOQI Clinical Practice Guideline for Nutrition in CKD 2020, melalui ringkasan ISRNM (J Ren Nutr, PMC8045140)',
  ESPEN: 'ESPEN guideline clinical nutrition in the ICU 2019, melalui ulasan Crit Care 2023 (PMC10318839)',
  ESCHF: 'ESC Heart Failure (tabel restriksi cairan), melalui Kato dkk. J Pers Med 2024 (PMC11277838)',
  RG: 'Artikel Kemenkes (RSUP dr. Soeradji Tirtonegoro, 2024) "Mengenal diet rendah garam" — sumber sekunder',
  PRAKTIK: 'Praktik umum / hitungan turunan, bukan angka dari pedoman'
};

/* ================= RUMUS MURNI ================= */
const LB_COL = ['<1 th', '1–4 th', '5–9 th', '10–14 th', '15–17 th', 'Dewasa ≥18 th'];
/* [nama, persen per kolom usia] — tiap baris = satu bagian tubuh (kanan & kiri terpisah) */
const LB_REG = [
  ['Kepala', [19, 17, 13, 11, 9, 7]], ['Leher', [2, 2, 2, 2, 2, 2]],
  ['Badan depan (dada–perut)', [13, 13, 13, 13, 13, 13]], ['Badan belakang (punggung)', [13, 13, 13, 13, 13, 13]],
  ['Bokong kanan', [2.5, 2.5, 2.5, 2.5, 2.5, 2.5]], ['Bokong kiri', [2.5, 2.5, 2.5, 2.5, 2.5, 2.5]], ['Genitalia', [1, 1, 1, 1, 1, 1]],
  ['Lengan atas kanan', [4, 4, 4, 4, 4, 4]], ['Lengan atas kiri', [4, 4, 4, 4, 4, 4]],
  ['Lengan bawah kanan', [3, 3, 3, 3, 3, 3]], ['Lengan bawah kiri', [3, 3, 3, 3, 3, 3]],
  ['Tangan kanan', [2.5, 2.5, 2.5, 2.5, 2.5, 2.5]], ['Tangan kiri', [2.5, 2.5, 2.5, 2.5, 2.5, 2.5]],
  ['Paha kanan', [5.5, 6.5, 8, 8.5, 9, 9.5]], ['Paha kiri', [5.5, 6.5, 8, 8.5, 9, 9.5]],
  ['Tungkai bawah kanan', [5, 5, 5.5, 6, 6.5, 7]], ['Tungkai bawah kiri', [5, 5, 5.5, 6, 6.5, 7]],
  ['Kaki kanan', [3.5, 3.5, 3.5, 3.5, 3.5, 3.5]], ['Kaki kiri', [3.5, 3.5, 3.5, 3.5, 3.5, 3.5]]
];
const C = {
  ok: x => typeof x === 'number' && isFinite(x),
  tpm: (mlJam, faktor) => mlJam * faktor / 60,
  /* Holliday-Segar mL/24 jam (NICE NG29 1.4.1) */
  hs: w => w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 20 * (w - 20),
  /* dewasa NICE CG174 1.4.1: 25–30 mL/kg/hari */
  dewasaRumatan: w => [25 * w, 30 * w],
  /* usia (tahun) → kolom Lund-Browder */
  lbCol: th => th < 1 ? 0 : th < 5 ? 1 : th < 10 ? 2 : th < 15 ? 3 : th < 18 ? 4 : 5,
  /* pct = array persen tiap bagian yang terbakar (0–100) */
  tbsa: (col, pct) => LB_REG.reduce((t, r, i) => t + r[1][col] * Math.min(100, Math.max(0, pct[i] || 0)) / 100, 0),
  /* cairan luka bakar 24 jam: ml/kg/% × BB × TBSA; setengah di 8 jam pertama SEJAK KEJADIAN */
  lukaBakar(w, tb, mlkg, jamSejak, sudahMasuk) {
    const total = mlkg * w * tb, paruh = total / 2, j = Math.max(0, jamSejak || 0), m = Math.max(0, sudahMasuk || 0);
    if (j < 8) {
      const sisa = Math.max(0, paruh - m), jamSisa = 8 - j;
      return {total, paruh, fase: 1, sisa, jamSisa, laju: sisa / jamSisa, lajuFase2: paruh / 16};
    }
    const sisa = Math.max(0, total - m), jamSisa = Math.max(0, 24 - j);
    return {total, paruh, fase: 2, sisa, jamSisa, laju: jamSisa > 0 ? sisa / jamSisa : NaN, lajuFase2: paruh / 16};
  },
  /* PRC anak: mL = BB × faktor × ΔHb (g/dL). RCH faktor 5 (=0,5 per g/L); BSH faktor 4 (=4/10 per g/L) */
  prcAnak: (w, hbNow, hbTarget, faktor) => w * faktor * (hbTarget - hbNow),
  /* Adrogué-Madias: perubahan Na serum per 1 L cairan infus */
  dNaPerL: (naS, naInf, kInf, tbw) => (naInf + kInf - naS) / (tbw + 1),
  /* fraksi air tubuh total */
  tbwFrac: (anak, lp, th) => anak ? 0.6 : lp === 'P' ? (th >= 65 ? 0.45 : 0.5) : (th >= 65 ? 0.5 : 0.6),
  /* defisit air bebas (L) = TBW × (Na/140 − 1) */
  defisitAir: (tbw, na) => tbw * (na / 140 - 1),
  /* BB ideal PERKENI (Broca modifikasi) */
  bbi: (tb, lp) => ((lp === 'L' && tb < 160) || (lp === 'P' && tb < 150)) ? (tb - 100) : 0.9 * (tb - 100),
  imt: (w, tb) => w / Math.pow(tb / 100, 2),
  /* Kalori PERKENI: basal × (1 − koreksi usia + aktivitas + stres ± BB) */
  kaloriPerkeni({bbi, lp, th, akt, stres, statusBB}) {
    const basal = (lp === 'P' ? 25 : 30) * bbi;
    const usia = th >= 70 ? -0.2 : th >= 60 ? -0.1 : th >= 40 ? -0.05 : 0;
    const bb = statusBB === 'gemuk' ? -0.2 : statusBB === 'kurus' ? 0.2 : 0;
    const total = basal * (1 + usia + akt + stres + bb);
    const min = lp === 'P' ? 1000 : 1200;
    return {basal, usia, bb, total, min};
  },
  /* Insulin-glukosa hiperkalemia: glukosa gram → mL larutan dekstrosa */
  mlDekstrosa: (gram, persen) => gram / (persen / 100)
};
window.HITUNG_CALC = Object.assign(C, {LB_REG, LB_COL, SRC});

const D = window.DOKTERCU;
if (!D || typeof document === 'undefined') return;
const {esc, $, kg, store} = D;
const num = s => {const t = String(s ?? '').trim().replace(',', '.'); return t === '' ? NaN : Number(t)};
const f = (x, d = 1) => C.ok(x) ? (+(+x).toFixed(d)).toLocaleString('id-ID', {maximumFractionDigits: d}) : '–';
const f0 = x => f(x, 0);

/* ---------- penanda sumber ---------- */
function V(st, ...keys) {
  const s = keys.map(k => SRC[k] || k).join('; ');
  if (st === 1) return `<div class="src"><span class="tag t-ok">✓ dicocokkan</span> ${esc(s)}</div>`;
  if (st === 2) return `<div class="src"><span class="tag t-nf">praktik umum</span> ${esc(s)}</div>`;
  return `<div class="src"><span class="tag t-uv">belum terverifikasi</span> ${esc(s)}</div>`;
}
const warn = t => `<div class="note" style="border-left-color:var(--red)">⚠️ ${t}</div>`;
const info = t => `<div class="note">${t}</div>`;
const out = t => `<div class="out">${t}</div>`;

/* ---------- state isian (disimpan agar tidak hilang saat pindah tab) ---------- */
const S = store.get('hitung', {});
const val = (id, d = '') => S[id] != null ? S[id] : d;
const save = () => store.set('hitung', S);
const inp = (id, label, d = '', ph = '') => `<div><label for="${id}">${label}</label><input id="${id}" data-hc="1" inputmode="decimal" value="${esc(val(id, d))}" placeholder="${esc(ph)}"></div>`;
const sel = (id, label, opts, d) => `<div><label for="${id}">${label}</label><select id="${id}" data-hc="1">${opts.map(([v, t]) => `<option value="${esc(v)}"${String(val(id, d)) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`;
const chk = (id, label) => `<label style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-bottom:1px solid var(--line)"><input type="checkbox" id="${id}" data-hc="1" style="width:22px;height:22px;flex:none"${val(id) ? ' checked' : ''}><span>${label}</span></label>`;
const n = id => num(S[id]);
const on = id => !!S[id];

/* ---------- konteks pasien ---------- */
function pasien() {
  const w = kg();
  const u = n('pxU'), sat = val('pxUs', 'th');
  const th = C.ok(u) && u >= 0 ? (sat === 'bl' ? u / 12 : u) : NaN;
  const anak = C.ok(th) ? th < 18 : (w > 0 ? w <= 40 : true);
  return {w, th, anak, lp: val('pxLP', 'L'), fk: +val('pxF', 20), usiaDiisi: C.ok(th)};
}
function bbCek(P) {
  if (!P.w) return warn('Isi <b>berat badan</b> di kolom atas dulu.');
  if (P.w > 250) return warn('BB lebih dari 250 kg, periksa isian.');
  return '';
}

/* ---------- baris tetesan ---------- */
function rowTpm(label, vol, jam, fk, ket) {
  const mlj = vol / jam, mk = C.tpm(mlj, fk), mi = C.tpm(mlj, 60);
  const cepat = mk > 120;
  return `<tr><td><b>${label}</b>${ket ? `<div class="meta">${ket}</div>` : ''}</td>
    <td>${f0(vol)} mL<br><span class="meta">dalam ${jam < 1 ? f0(jam * 60) + ' menit' : f(jam, 1) + ' jam'}</span></td>
    <td><b>${f(mlj, 1)}</b> mL/jam</td>
    <td><b style="color:var(--teal);font-size:18px">${f0(mk)}</b> tpm<br><span class="meta">makro ${fk}</span></td>
    <td><b>${mi > 250 ? '–' : f0(mi)}</b>${mi > 250 ? '' : ' tpm'}<br><span class="meta">mikro 60</span></td></tr>${cepat ? `<tr><td colspan="5" class="meta">⚡ Terlalu cepat untuk dihitung per tetes: buka klem penuh/pressure bag, atau dorong dengan spuit 50 mL (≈ ${f0(vol / Math.max(1, jam * 60))} mL/menit). Set mikro tidak dipakai untuk laju ini.</td></tr>` : ''}`;
}
const tabTpm = rows => `<div style="overflow-x:auto"><table class="pt"><thead><tr><th>Keadaan</th><th>Volume</th><th>Laju</th><th>Makro</th><th>Mikro</th></tr></thead><tbody>${rows}</tbody></table></div>`;

/* ================= 1. TETESAN INFUS DARI BB ================= */
function secInfus(P) {
  let h = bbCek(P); if (h) return h;
  const w = P.w, fk = P.fk;
  const neo = P.usiaDiisi && P.th < 1 / 12;
  let r = '';
  if (neo) {
    h += info(`<b>Neonatus (&lt;28 hari): Holliday-Segar tidak dipakai.</b> Kebutuhan per hari kehidupan (NICE NG29 1.4.2): hari 1: 50–60 · hari 2: 70–80 · hari 3: 80–100 · hari 4: 100–120 · hari 5–28: 120–150 mL/kg/hari. Untuk BB ${f(w, 2)} kg = ${f0(50 * w)}–${f0(150 * w)} mL/hari. Cairan: isotonik + glukosa 5–10% (≥8 hari).`);
    const d = n('neoH');
    h += `<div class="f">${inp('neoH', 'Hari kehidupan ke-', '', 'mis. 3')}</div>`;
    const rng = d >= 5 ? [120, 150] : d >= 4 ? [100, 120] : d >= 3 ? [80, 100] : d >= 2 ? [70, 80] : d >= 0 ? [50, 60] : null;
    if (rng) r += rowTpm(`Rumatan hari ke-${f0(d)} (batas bawah ${rng[0]} mL/kg)`, rng[0] * w, 24, fk) + rowTpm(`Rumatan (batas atas ${rng[1]} mL/kg)`, rng[1] * w, 24, fk);
    r += rowTpm('Syok/resusitasi neonatus: bolus 10 mL/kg', 10 * w, 1 / 6, fk, 'NICE NG29 1.3.2: 10–20 mL/kg dalam &lt;10 menit, nilai ulang') ;
    h += tabTpm(r) + V(1, 'NG29');
    return h;
  }
  if (P.anak) {
    const m = C.hs(w);
    r += rowTpm('Rumatan (Holliday-Segar)', m, 24, fk, `100/50/20 mL/kg/hari = ${f0(m)} mL/24 jam`);
    r += rowTpm('Rumatan dibatasi 70% (risiko SIADH)', 0.7 * m, 24, fk, 'NICE: 50–80% rumatan pada pneumonia, meningitis, cedera kepala, pascaoperasi, nyeri/mual (ADH non-osmotik)');
    const bayi = P.usiaDiisi ? P.th < 1 : w < 10;
    const j1 = bayi ? 1 : 0.5, j2 = bayi ? 5 : 2.5;
    r += rowTpm(`Dehidrasi berat (Rencana C) tahap 1: 30 mL/kg`, 30 * w, j1, fk, bayi ? 'usia &lt;12 bulan: dalam 1 jam' : 'usia ≥12 bulan: dalam 30 menit; ulang bila nadi radial masih lemah');
    r += rowTpm(`Dehidrasi berat (Rencana C) tahap 2: 70 mL/kg`, 70 * w, j2, fk, bayi ? 'dalam 5 jam berikutnya' : 'dalam 2½ jam berikutnya');
    r += rowTpm('Syok: bolus 10 mL/kg', 10 * w, 1 / 6, fk, 'kristaloid isotonik dalam &lt;10 menit, lalu nilai ulang (NICE NG29 1.3.1)');
    r += rowTpm('Syok (KAD anak dengan syok): 20 mL/kg', 20 * w, 1 / 6, fk, 'ISPAD 2022: NaCl 0,9% 20 mL/kg secepatnya; KAD tanpa syok 10–20 mL/kg dalam 20–30 menit');
    h += out(`<div class="meta">BB ${f(w, 1)} kg${P.usiaDiisi ? ` · usia ${f(P.th, 1)} th` : ' · usia tidak diisi (dianggap anak karena BB ≤40 kg)'} · set makro ${fk} tts/mL</div>
      <div class="big">${f0(C.tpm(m / 24, fk))} tpm makro · ${f0(C.tpm(m / 24, 60))} tpm mikro</div>
      <div>Rumatan ${f0(m)} mL/24 jam = ${f(m / 24, 1)} mL/jam</div>`);
    if (!bayi && !P.usiaDiisi) h += info('Usia belum diisi: lama Rencana C memakai patokan BB ≥10 kg = usia ≥12 bulan. Isi usia untuk hasil pasti.');
    h += tabTpm(r);
    h += info('<b>Dehidrasi ringan–sedang (Rencana B):</b> bukan infus, tetapi oralit 75 mL/kg = <b>' + f0(75 * w) + ' mL</b> dalam 3 jam (MTBS 2022) = ' + f0(25 * w) + ' mL/jam, atau 4 jam (WHO) = ' + f0(75 * w / 4) + ' mL/jam. Lihat bagian Dehidrasi.');
    h += info('Cairan rumatan anak: kristaloid isotonik Na 131–154 mmol/L (mis. NaCl 0,9% + glukosa 5%, atau RL + glukosa sesuai kebutuhan). Gizi buruk, gagal jantung, gagal ginjal, KAD: jangan pakai baris di atas apa adanya; lihat bagian Dehidrasi/Insulin dan bagian komorbid di kartu penyakit.');
    h += V(1, 'NG29', 'MSF14', 'ISPAD', 'MTBS') + V(2, 'PRAKTIK') ;
    return h;
  }
  const [lo, hi] = C.dewasaRumatan(w);
  r += rowTpm('Rumatan 25 mL/kg/hari', lo, 24, fk);
  r += rowTpm('Rumatan 30 mL/kg/hari', hi, 24, fk);
  r += rowTpm('Rumatan dikurangi 20 mL/kg/hari', 20 * w, 24, fk, 'lansia/ringkih, gagal ginjal, gagal jantung, malnutrisi (NICE: 20–25 mL/kg/hari)');
  r += rowTpm('Dehidrasi berat (WHO Rencana C) tahap 1: 30 mL/kg', 30 * w, 0.5, fk, 'RL/NaCl 0,9% dalam 30 menit (rencana usia ≥12 bulan berlaku juga dewasa)');
  r += rowTpm('Dehidrasi berat tahap 2: 70 mL/kg', 70 * w, 2.5, fk, 'dalam 2½ jam berikutnya; nilai ulang tiap 1–2 jam');
  r += rowTpm('Syok/resusitasi: bolus 500 mL', 500, 0.25, fk, 'kristaloid dalam &lt;15 menit, nilai ulang. Ginjal/jantung/lansia: 250 mL');
  h += out(`<div class="meta">Dewasa · BB ${f(w, 1)} kg · set makro ${fk} tts/mL</div><div class="big">${f0(C.tpm(lo / 24, fk))}–${f0(C.tpm(hi / 24, fk))} tpm makro</div><div>Rumatan ${f0(lo)}–${f0(hi)} mL/24 jam (${f(lo / 24, 0)}–${f(hi / 24, 0)} mL/jam) + K, Na, Cl ±1 mmol/kg/hari + glukosa 50–100 g/hari</div>`);
  h += info('Obesitas: hitung dengan BB ideal dan pakai angka per kg yang lebih rendah (NICE CG174 1.4.2).');
  h += tabTpm(r) + V(1, 'CG174', 'MSF14', 'KONS24') + V(0, 'CG174A');
  return h;
}

/* ================= 2. DEHIDRASI (GEA) ================= */
function secDehidrasi(P) {
  let h = `<div class="sc">
    ${sel('dKU', 'Keadaan umum', [['0', 'baik, sadar'], ['1', 'gelisah, rewel'], ['2', 'letargis / tidak sadar']], '0')}
    ${sel('dMt', 'Mata', [['0', 'normal'], ['1', 'cekung']], '0')}
    ${sel('dMn', 'Minum', [['0', 'normal, tidak haus'], ['1', 'haus, minum lahap'], ['2', 'malas minum / tidak bisa minum']], '0')}
    ${sel('dTg', 'Cubitan kulit perut (turgor)', [['0', 'kembali cepat'], ['1', 'kembali lambat'], ['2', 'kembali sangat lambat (>2 detik)']], '0')}
    ${chk('dGB', 'Gizi buruk / sangat kurus atau edema (gizi buruk)')}
  </div>`;
  const ku = +val('dKU', 0), mt = +val('dMt', 0), mn = +val('dMn', 0), tg = +val('dTg', 0);
  const berat = (ku === 2) + (mt === 1) + (mn === 2) + (tg === 2);
  const sedang = (ku >= 1) + (mt === 1) + (mn >= 1) + (tg >= 1);
  const kls = berat >= 2 ? 'C' : sedang >= 2 ? 'B' : 'A';
  const nama = {A: 'Tanpa dehidrasi → Rencana A', B: 'Dehidrasi ringan–sedang → Rencana B', C: 'Dehidrasi berat → Rencana C'}[kls];
  h += out(`<div class="big" style="font-size:24px">${nama}</div><div class="meta">Tanda dehidrasi berat: ${berat} · tanda ringan–sedang: ${sedang} (perlu ≥2 tanda)</div>`);
  h += V(1, 'MSF14');
  if (on('dGB')) h += warn('<b>Gizi buruk:</b> jangan pakai Rencana B/C standar. Tanda dehidrasi sulit dinilai (mata cekung bisa tanpa dehidrasi); rehidrasi dengan ReSoMal oral sesuai protokol gizi buruk, infus hanya bila syok. Lihat kartu Gizi buruk di tab Penyakit.');
  const bb = bbCek(P); if (bb) return h + bb;
  const w = P.w, fk = P.fk;
  if (kls === 'A') {
    const a = w < 5 ? 50 : w < 10 ? 100 : w <= 20 ? 200 : 300;
    h += out(`<b>Rencana A</b>: oralit <b>${a} mL</b> tiap kali mencret (BB ${f(w, 1)} kg), lanjutkan ASI/makan.${P.anak ? `<br>Zinc 10 hari: ${P.usiaDiisi && P.th < 0.5 ? '<b>10 mg</b> (½ tablet 20 mg) 1×/hari (usia &lt;6 bulan)' : '<b>20 mg</b> (1 tablet) 1×/hari (usia ≥6 bulan)'}` : ''}`) + V(1, 'MSF14', 'MTBS');
  }
  if (kls === 'B') {
    h += out(`<b>Rencana B</b>: oralit 75 mL/kg = <b>${f0(75 * w)} mL</b><br>MTBS 2022: dalam <b>3 jam</b> = ${f0(25 * w)} mL/jam<br>WHO: dalam <b>4 jam</b> = ${f0(75 * w / 4)} mL/jam<br>Beri sedikit-sedikit dengan sendok/gelas; bila muntah tunggu 10 menit lalu lanjut lebih pelan. Nilai ulang setelah selesai.${P.anak ? `<br>Zinc 10 hari: ${P.usiaDiisi && P.th < 0.5 ? '10 mg' : '20 mg'} 1×/hari.` : ''}`) + V(1, 'MTBS', 'MSF14');
  }
  if (kls === 'C' || kls === 'B') {
    const bayi = P.anak && (P.usiaDiisi ? P.th < 1 : w < 10);
    const j1 = bayi ? 1 : 0.5, j2 = bayi ? 5 : 2.5;
    h += `<div class="fh">${kls === 'C' ? 'Rencana C (infus RL / NaCl 0,9%)' : 'Bila memburuk menjadi dehidrasi berat (Rencana C)'}</div>`;
    h += tabTpm(rowTpm('Tahap 1: 30 mL/kg', 30 * w, j1, fk, bayi ? 'usia &lt;12 bulan: 1 jam' : (P.anak ? 'usia ≥12 bulan: 30 menit' : 'dewasa: 30 menit') + '; ulang sekali bila nadi radial masih lemah/tak teraba')
      + rowTpm('Tahap 2: 70 mL/kg', 70 * w, j2, fk, bayi ? '5 jam' : '2½ jam'));
    h += info(`Total 100 mL/kg = <b>${f0(100 * w)} mL</b> dalam ${bayi ? 6 : 3} jam. Nilai ulang tiap 15–30 menit sampai nadi radial kuat, lalu tiap 1–2 jam. Mulai oralit ±5 mL/kg/jam begitu bisa minum. Setelah selesai, klasifikasikan ulang lalu pilih Rencana A/B/C.`) + V(1, 'MSF14');
    if (!P.anak) h += info('Dewasa: Rencana C WHO memakai baris "≥12 bulan" (100 mL/kg dalam 3 jam). Pada lansia, gagal jantung, atau gagal ginjal berikan bertahap 250 mL dan nilai ulang tiap bolus.') + V(1, 'MSF14', 'KONS24');
  }
  return h;
}

/* ================= 3. LUKA BAKAR ================= */
function secLukaBakar(P) {
  let h = `<div class="fh">Derajat (kedalaman)</div><table class="pjt"><tbody>
    <tr><td><b>Superfisial (derajat 1)</b></td><td>Merah, nyeri, kering, TANPA bula (mis. sunburn). <b>Tidak dihitung</b> dalam %TBSA.</td></tr>
    <tr><td><b>Superficial partial thickness (derajat 2 dangkal)</b></td><td>Bula, dasar merah muda basah, pucat bila ditekan, sangat nyeri. Sembuh ±2 minggu.</td></tr>
    <tr><td><b>Deep partial thickness (derajat 2 dalam)</b></td><td>Dasar merah gelap/bercak putih, kurang pucat bila ditekan, nyeri berkurang. Sering perlu graft.</td></tr>
    <tr><td><b>Full thickness (derajat 3)</b></td><td>Putih/cokelat/hitam, kering seperti kulit samak, tidak nyeri, tidak pucat bila ditekan.</td></tr></tbody></table>
    ${V(0, 'Deskripsi kedalaman mengikuti ABLS (belum dicocokkan ke naskah)')}`;
  const G = window.GAMBAR_SVG;
  if (G && (G.lukaBakarPeta || G.lukaBakarDalam)) {
    let g = '';
    try {g = (G.lukaBakarDalam ? G.lukaBakarDalam() : '') + (G.lukaBakarPeta ? G.lukaBakarPeta() : '')} catch (e) {g = ''}
    if (g) h += `<details style="margin:8px 0"><summary style="cursor:pointer;font-weight:700">🖼️ Gambar kedalaman & peta Rule of Nines</summary>${g}</details>`;
  }
  const col = C.ok(P.th) ? C.lbCol(P.th) : (P.anak ? null : 5);
  h += `<div class="fh">Luas (%TBSA) — Lund & Browder</div>`;
  if (col == null) h += warn('Isi <b>usia</b> di atas: persentase kepala dan tungkai anak berubah menurut usia.');
  const c = col == null ? 5 : col;
  h += `<p class="meta">Isi berapa persen dari tiap bagian yang terbakar derajat 2–3 (0–100). Kolom usia: <b>${LB_COL[c]}</b>. Luka kecil/tersebar: telapak tangan pasien termasuk jari ≈ 1%.</p>
   <div class="f">${LB_REG.map((r, i) => inp('lb' + i, `${esc(r[0])} (${f(r[1][c], 1)}%)`, '', '0')).join('')}</div>
   <div class="f">${inp('lbX', 'atau langsung isi %TBSA', '', 'mis. 20')}</div>`;
  const pct = LB_REG.map((r, i) => n('lb' + i));
  const bad = pct.some(x => C.ok(x) && (x < 0 || x > 100));
  const tbL = C.tbsa(c, pct.map(x => C.ok(x) ? x : 0));
  const tx = n('lbX');
  if (bad) h += warn('Isian per bagian harus 0–100 (persen bagian itu yang terbakar, bukan %TBSA).');
  if (C.ok(tx) && (tx < 0 || tx > 100)) h += warn('%TBSA harus 0–100.');
  const tb = C.ok(tx) && tx > 0 && tx <= 100 ? tx : tbL;
  h += out(`Luas luka bakar derajat 2–3: <b>${f(tb, 1)}% TBSA</b>${C.ok(tx) && tx > 0 ? ' (dari isian langsung)' : ''}`) + V(1, 'LB');
  const bb = bbCek(P); if (bb) return h + bb;
  if (col == null) return h;
  const w = P.w, fk = P.fk;
  h += `<div class="fh">Cairan 24 jam pertama</div><div class="f">${inp('lbJ', 'Jam sejak kejadian', '0')}${inp('lbM', 'Cairan sudah masuk (mL)', '0')}${sel('lbF', 'Rumus', P.anak ? [['3', 'Anak 3 mL/kg/%TBSA (ABLS)'], ['4', 'Parkland 4 mL/kg/%TBSA'], ['2', '2 mL/kg/%TBSA']] : [['2', 'ABA: 2 mL/kg/%TBSA'], ['4', 'Parkland 4 mL/kg/%TBSA'], ['3', '3 mL/kg/%TBSA']], P.anak ? '3' : '2')}</div>`;
  const batas = P.anak ? 15 : 20;
  if (!(tb > 0)) return h + info('Isi luas luka bakar untuk menghitung cairan.');
  if (tb < batas) h += info(`Luas ${f(tb, 1)}% &lt; ${batas}%: resusitasi formal umumnya tidak perlu bila bisa minum; beri rumatan oral/IV dan pantau urin. Tetap konsul Sp.BP bila memenuhi kriteria (wajah, tangan, kaki, genitalia, sendi besar, sirkumferensial, inhalasi, listrik/kimia, derajat 3).`);
  const mlkg = +val('lbF', P.anak ? 3 : 2), jam = n('lbJ'), sudah = n('lbM');
  if (C.ok(jam) && (jam < 0 || jam > 24)) h += warn('Jam sejak kejadian harus 0–24.');
  const L = C.lukaBakar(w, tb, mlkg, C.ok(jam) ? Math.min(24, Math.max(0, jam)) : 0, C.ok(sudah) ? sudah : 0);
  let r = '';
  if (L.fase === 1) r += rowTpm(`Sisa 8 jam pertama (½ total − yang sudah masuk)`, L.sisa, L.jamSisa, fk, `RL; dihitung sejak KEJADIAN, bukan sejak tiba`);
  else r += rowTpm('Sisa sampai jam ke-24', L.sisa, L.jamSisa || 1, fk, 'fase 2');
  r += rowTpm('16 jam berikutnya (½ total)', L.paruh, 16, fk);
  if (P.anak) { const m = C.hs(w); r += rowTpm('+ Rumatan berglukosa (anak kecil)', m, 24, fk, 'D5 dalam RL/NaCl, Holliday-Segar; VUMC: usia &lt;6 tahun (diberikan TERPISAH, tidak dikurangi dari rumus)'); }
  h += out(`${mlkg} mL × ${f(w, 1)} kg × ${f(tb, 1)}% = <b>${f0(L.total)} mL RL / 24 jam</b><br>½ = ${f0(L.paruh)} mL dalam 8 jam pertama sejak kejadian, ½ dalam 16 jam berikutnya.`) + tabTpm(r);
  if (L.fase === 1 && L.sisa > 0 && L.jamSisa < 2) h += warn('Waktu 8 jam pertama hampir habis: jangan mengejar defisit dengan bolus besar; titrasi menurut urin dan hemodinamik.');
  const uo = P.anak && w < 30 ? [1, 1] : [0.5, 0.5];
  h += info(`<b>Titrasi ke urin, bukan ke rumus:</b> target ${P.anak && w < 30 ? '±1 mL/kg/jam (0,9–1,1)' : '±0,5 mL/kg/jam (0,4–0,6)'} = <b>${f0(uo[0] * w)} mL/jam</b>. Urin kurang → naikkan laju 10–20%; urin berlebih → turunkan. Mioglobinuria/listrik: 1–2 mL/kg/jam (${f0(w)}–${f0(2 * w)} mL/jam). Pasang kateter urin.`);
  h += info('Albumin dipertimbangkan dalam 24 jam pertama bila kebutuhan kristaloid terus naik (ABA).');
  h += V(1, 'ABA', 'VUMC', 'INFUS') + V(0, 'Rumus 4 mL/kg/% untuk luka bakar listrik tegangan tinggi (ABLS) belum dicocokkan');
  return h;
}

/* ================= 4. TRANSFUSI ================= */
function secTransfusi(P) {
  let h = `<div class="f">${inp('tHb', 'Hb sekarang (g/dL)', '', 'mis. 6')}${inp('tHt', 'Hb target (g/dL)', '', 'mis. 8')}${inp('tPl', 'Trombosit (×10³/µL)', '', 'mis. 15')}
    ${inp('tVp', 'Isi 1 kantong PRC (mL, lihat label)', '250', 'mis. 250')}${inp('tVt', 'Isi 1 kantong TC (mL, lihat label)', '50', 'mis. 50')}
    ${sel('tSet', 'Set transfusi (tetes/mL)', [['15', '15 tetes/mL'], ['20', '20 tetes/mL'], ['10', '10 tetes/mL']], '15')}</div>
    <div class="sc">${chk('tTaco', 'Risiko kelebihan cairan (gagal jantung, gagal ginjal, lansia, BB kecil, hipoalbumin)')}</div>`;
  const bb = bbCek(P); if (bb) return h + bb;
  const w = P.w, hb = n('tHb'), ht = n('tHt'), pl = n('tPl');
  const vp = C.ok(n('tVp')) && n('tVp') > 20 ? n('tVp') : 250, vt = C.ok(n('tVt')) && n('tVt') > 10 ? n('tVt') : 50, fs = +val('tSet', 15);
  const tp = mlj => `${f0(mlj)} mL/jam ≈ <b>${f0(C.tpm(mlj, fs))} tpm</b> (set ${fs} tetes/mL)`;
  const satuanSalah = x => C.ok(x) && x > 25;
  const anakKecil = P.anak && w < 40;

  /* ---------- PRC ---------- */
  h += `<div class="fh">🩸 PRC (packed red cells)</div>`;
  h += info(`<b>Rumus (semua usia):</b> Volume PRC (mL) = <b>BB (kg) × 4 × (Hb target − Hb sekarang)</b><br>Artinya 4 mL/kg PRC menaikkan Hb ±1 g/dL. RCH (anak) memakai faktor 5. Pada dewasa, 1 kantong menaikkan Hb ±1 g/dL (pasien ±70 kg).`) + V(1, 'SNBTS', 'BSHB', 'RCHBP', 'MSDBP');
  if (satuanSalah(hb) || satuanSalah(ht)) h += warn('Hb di atas 25: sepertinya dalam g/L. Isi dalam <b>g/dL</b> (mis. 70 g/L = 7 g/dL).');
  else if (C.ok(hb) && C.ok(ht) && ht <= hb) h += warn('Hb target harus lebih tinggi dari Hb sekarang.');
  else if (C.ok(hb) && C.ok(ht) && hb > 0) {
    const dh = ht - hb;
    const dPakai = anakKecil ? Math.min(dh, 2) : dh;
    const v4 = C.prcAnak(w, hb, hb + dPakai, 4), v5 = C.prcAnak(w, hb, hb + dPakai, 5);
    let vol = v4, batas = '';
    if (anakKecil && v4 > 20 * w) {vol = 20 * w; batas = `<br><b>Dibatasi 20 mL/kg = ${f0(vol)} mL</b> per transfusi.`}
    const kt = vol / vp;
    h += out(`<b>Hitungan:</b> ${f(w, 1)} kg × 4 × (${f(hb + dPakai, 1)} − ${f(hb, 1)}) = <b>${f0(v4)} mL PRC</b>${anakKecil ? ` (RCH ×5 = ${f0(v5)} mL)` : ''}${anakKecil && dh > 2 ? `<br>Kenaikan dipakai 2 g/dL (diminta ${f(dh, 1)}): anak maks naik ±2 g/dL per transfusi, lalu cek ulang.` : ''}${batas}<br>
      <b>Jumlah kantong</b> (isi ${f0(vp)} mL): ${f0(vol)} ÷ ${f0(vp)} = ${f(kt, 1)} → ${anakKecil ? `<b>minta ${f0(Math.max(1, Math.ceil(kt)))} kantong</b>, berikan <b>${f0(vol)} mL</b> saja (sisa jangan dimasukkan)` : `<b>±${f0(Math.max(1, Math.round(kt)))} kantong</b>`}.`) + V(1, 'SNBTS', 'BSHB', 'RCHBP');
    if (!anakKecil) h += out(`<b>Cara memberi (dewasa):</b> pasien stabil tanpa perdarahan: <b>1 kantong dulu</b>, lalu nilai klinis & cek Hb sebelum kantong berikutnya (single unit). BB kecil (&lt;50 kg) atau risiko kelebihan cairan: pakai volume hasil rumus, bukan per kantong.`) + V(1, 'SNBTS', 'AABB23');
    const laju = anakKecil ? Math.min(5 * w, 150) : (on('tTaco') ? null : vp / 1.5);
    h += out(`<b>Kecepatan:</b> ${anakKecil ? `5 mL/kg/jam = ${tp(laju)}, maks ±150 mL/jam. Lama ±${f(vol / laju, 1)} jam.` : on('tTaco') ? `risiko kelebihan cairan: <b>lebih pelan</b>, 1 kantong selama ±3–4 jam = ${tp(vp / 3.5)}; nilai sesak/ronki tiap jam (diuretik bila perlu, sesuai DPJP).` : `1 kantong dalam <b>90–120 menit</b> = ${tp(vp / 2)} sampai ${tp(vp / 1.5)}.`}<br>
      15 menit pertama: pelan (±separuh laju) dan pasien diawasi. Satu kantong harus <b>habis ≤4 jam</b> sejak keluar bank darah. Perdarahan masif/syok: boleh secepat mungkin (dorong), jangan menunggu rumus.`) + V(1, anakKecil ? 'RCHBP' : 'NHSBTA') + (on('tTaco') && !anakKecil ? V(0, 'Laju 3–4 jam/kantong pada risiko TACO (NHSBT hanya menyebut "lebih pelan")') : '');
  } else h += info('Isi <b>Hb sekarang</b> dan <b>Hb target</b> untuk menghitung volume, jumlah kantong, dan tetesan.');
  h += info(`<b>Kapan PRC:</b> dewasa stabil Hb &lt;7 g/dL; bedah jantung 7,5; bedah ortopedi atau penyakit kardiovaskular 8. Anak stabil (tanpa sianosis/hemoglobinopati) &lt;7 g/dL; PJB: 7 (repair biventrikel), 9 (paliasi ventrikel tunggal), 7–9 (belum dikoreksi). Perdarahan aktif/syok: jangan menunggu angka Hb.`) + V(1, 'AABB23');

  /* ---------- TC ---------- */
  h += `<div class="fh">🟡 Trombosit (TC)</div>`;
  if (C.ok(pl) && pl > 1500) h += warn('Trombosit di atas 1.500: isi dalam ribuan (×10³/µL), mis. 15.000/µL ditulis 15.');
  if (P.anak && w < 30) {
    const vol = 10 * w, kt = vol / vt;
    h += info(`<b>Rumus anak &lt;30 kg:</b> Volume TC = <b>10 mL/kg</b> (BSH: 10–20 mL/kg).`) + V(1, 'RCHPL', 'BSHB');
    h += out(`<b>Hitungan:</b> ${f(w, 1)} kg × 10 = <b>${f0(vol)} mL</b> (BSH sampai 20 mL/kg = ${f0(20 * w)} mL)<br>
      <b>Jumlah kantong</b> TC darah lengkap (isi ${f0(vt)} mL): ${f0(vol)} ÷ ${f0(vt)} = ${f(kt, 1)} → <b>±${f0(Math.max(1, Math.round(kt)))} kantong</b>.<br>
      <b>Kecepatan:</b> dalam 30–60 menit (10–20 mL/kg/jam) = ${tp(vol)} sampai ${tp(vol * 2)}; RCH: boleh 1–2 jam. Habis ≤4 jam. Perkiraan naik ±20.000/µL (anak 18 kg per 1 pedipak).`) + V(1, 'RCHPL', 'BSHB');
  } else {
    const kt = w / 10, ktB = Math.max(1, Math.round(kt));
    h += info(`<b>Rumus ${P.anak ? 'anak ≥30 kg' : 'dewasa'} (TC dari darah lengkap):</b> Jumlah kantong = <b>BB (kg) ÷ 10</b> (1 kantong per 10 kg BB). Tiap kantong menaikkan ±5.000–10.000/µL. Dewasa 70 kg = 4–6 kantong dikumpulkan (pooled) = <b>1 dosis dewasa</b>, naik ±20.000–40.000/µL. TC apheresis: 1 kantong = 1 dosis dewasa.`) + V(1, 'ISBTP', 'MSDBP', 'RCHPL');
    h += out(`<b>Hitungan:</b> ${f(w, 1)} kg ÷ 10 = ${f(kt, 1)} → <b>${ktB} kantong TC</b> (± ${f0(ktB * vt)} mL bila isi ${f0(vt)} mL/kantong)${P.anak && w < 40 ? '<br>Anak 30–39 kg (RCH): sampai 1 dosis dewasa.' : ''}<br>
      <b>Kecepatan:</b> 1 dosis dewasa dalam <b>30–60 menit</b> = ${tp(ktB * vt)} sampai ${tp(ktB * vt * 2)}. Habis ≤4 jam. Pakai filter baru (jangan bekas PRC).<br>
      Cek trombosit 10–60 menit setelah transfusi bila perlu menilai kenaikan.`) + V(1, 'NHSBTA', 'ISBTP', 'RCHPL') + V(2, 'Cek trombosit pasca-transfusi 10–60 menit (praktik umum)');
  }
  let tr = `<b>Ambang trombosit:</b> profilaksis tanpa perdarahan &lt;10 (kemoterapi, sakit kritis); CVC situs dapat ditekan &lt;10; pungsi lumbal &lt;20; bedah mayor &lt;50; neonatus konsumtif &lt;25. <b>Dengue tanpa perdarahan mayor: TIDAK dianjurkan transfusi trombosit</b>. ITP/TTP/HIT: hanya bila perdarahan mengancam nyawa. Perdarahan berat &lt;50–75; intrakranial &lt;100.`;
  if (C.ok(pl) && pl <= 1500) tr += `<br>Trombosit pasien <b>${f0(pl)}×10³/µL</b>: ${pl < 10 ? 'di bawah ambang profilaksis 10.' : pl < 20 ? 'di bawah 20: transfusi sebelum pungsi lumbal; profilaksis hanya bila ada faktor risiko perdarahan.' : pl < 50 ? 'di bawah 50: transfusi bila perdarahan aktif atau sebelum bedah mayor.' : pl < 100 ? 'transfusi hanya untuk perdarahan berat/intrakranial atau bedah risiko tinggi.' : 'di atas 100: umumnya tidak perlu transfusi.'}`;
  h += info(tr) + V(1, 'AABB25', 'RCHBP');
  h += `<div class="fh">FFP & kriopresipitat</div>`;
  h += out(`<b>FFP</b>: ${P.anak ? `10–20 mL/kg (RCH) / 15–20 mL/kg (BSH) = <b>${f0(10 * w)}–${f0(20 * w)} mL</b>` : `10–15 mL/kg (Lifeblood) = <b>${f0(10 * w)}–${f0(15 * w)} mL</b>`}, laju 10–20 mL/kg/jam.<br>
     Indikasi: koagulopati bermakna DENGAN perdarahan, DIC dengan perdarahan, transfusi masif, reversal warfarin perdarahan mengancam nyawa (bersama vitamin K + konsentrat kompleks protrombin). Bukan untuk PT/APTT sedikit memanjang tanpa perdarahan.<br>
     <b>Kriopresipitat</b>: ${P.anak ? `5–10 mL/kg = <b>${f0(5 * w)}–${f0(10 * w)} mL</b>` : `fibrinogen 3–4 g (Vic Health 2026); ±250 mg fibrinogen per unit (MSD) → ±12–16 unit (cek kandungan kantong lokal)`}, laju 10–20 mL/kg/jam. Indikasi: perdarahan dengan fibrinogen &lt;1,5 g/L; DIC/sebelum tindakan dengan fibrinogen &lt;1,0 g/L.`)
    + V(1, 'RCHBP', 'BSHB') + (P.anak ? '' : V(1, 'Lifeblood (FFP dewasa)', 'Vic Health 2026 (kriopresipitat)', 'MSD (isi fibrinogen/unit)'));
  h += info('Semua produk darah selesai ≤4 jam sejak keluar bank darah. Pantau tanda vital sebelum, 15 menit pertama, dan akhir transfusi; hentikan bila reaksi (demam, sesak, urtikaria, hipotensi).') + V(1, 'RCHBP');
  return h;
}

/* ================= 5. INSULIN ================= */
function secInsulin(P) {
  let h = `<div class="f">${inp('iGD', 'Gula darah (mg/dL)', '', 'mis. 450')}${inp('iK', 'Kalium (mmol/L)', '', 'mis. 4,2')}${inp('iPH', 'pH vena', '', 'mis. 7,15')}${inp('iHC', 'HCO₃ (mmol/L)', '', 'mis. 10')}</div>`;
  const bb = bbCek(P); if (bb) return h + bb;
  const w = P.w, gd = n('iGD'), k = n('iK'), ph = n('iPH'), hc = n('iHC');
  if (C.ok(gd) && gd > 0 && gd < 35) h += warn('Gula darah di bawah 35: sepertinya dalam mmol/L. Isi dalam <b>mg/dL</b> (mmol/L × 18).');
  if (C.ok(k) && (k < 1 || k > 10)) h += warn('Kalium di luar 1–10 mmol/L: periksa isian.');
  if (C.ok(ph) && (ph < 6.5 || ph > 7.8)) h += warn('pH di luar 6,5–7,8: periksa isian (mis. 7,15).');
  const kCat = !C.ok(k) || k < 1 || k > 10 ? '' : k < 3.5 ? `<b style="color:var(--red)">K ${f(k, 1)} &lt;3,5: TUNDA insulin</b>. Beri KCl 10 mmol/jam (lihat Elektrolit → Kalium) sampai K ≥3,5, cek tiap jam.`
    : k <= 5.0 ? `K ${f(k, 1)}: tambahkan kalium ke cairan. Konsensus 2024: 20–30 mmol/L bila K &lt;5,0 (target 4–5). JBDS: 40 mmol/L bila K 3,5–5,5.`
    : k <= 5.5 ? `K ${f(k, 1)}: konsensus 2024 belum menambah K (mulai bila &lt;5,0); JBDS menambah 40 mmol/L bila 3,5–5,5. Pastikan pasien berkemih.`
    : `K ${f(k, 1)} &gt;5,5: jangan tambah kalium; cek ulang tiap 2 jam setelah insulin mulai.`;
  if (P.anak) {
    h += `<div class="fh">KAD anak (ISPAD 2022)</div>`;
    const sev = (C.ok(ph) && ph < 7.1) || (C.ok(hc) && hc < 5) ? 3 : (C.ok(ph) && ph < 7.2) || (C.ok(hc) && hc < 10) ? 2 : (C.ok(ph) && ph < 7.3) || (C.ok(hc) && hc < 18) ? 1 : 0;
    const pct = [0, 5, 7, 10][sev];
    const sevT = ['belum memenuhi kriteria asidosis KAD (pH ≥7,3 dan HCO₃ ≥18) — isi pH/HCO₃', 'ringan (pH &lt;7,3 atau HCO₃ &lt;18) → asumsi dehidrasi 5%', 'sedang (pH &lt;7,2 atau HCO₃ &lt;10) → asumsi 7%', 'berat (pH &lt;7,1 atau HCO₃ &lt;5) → asumsi 10%'][sev];
    h += out(`Derajat: <b>${sevT}</b>`);
    if (pct) {
      const bolus = 10 * w, def = pct * 10 * w, m = C.hs(w);
      h += `<div class="f">${sel('iJam', 'Ganti defisit dalam', [['24', '24 jam'], ['36', '36 jam'], ['48', '48 jam']], '36')}</div>`;
      const jam = +val('iJam', 36);
      const sisa = Math.max(0, def - bolus), laju = sisa / jam + m / 24;
      h += tabTpm(rowTpm('Bolus awal 10 mL/kg (bila perfusi buruk 20 mL/kg)', bolus, 0.5, P.fk, 'NaCl 0,9%/RL dalam 20–30 menit; syok: 20 mL/kg secepatnya')
        + rowTpm(`Defisit ${pct}% − bolus + rumatan`, laju * jam, jam, P.fk, `defisit ${f0(def)} − bolus ${f0(bolus)} = ${f0(sisa)} mL dalam ${jam} jam + rumatan ${f0(m)} mL/24 jam`));
      h += out(`Insulin reguler <b>0,05–0,1 U/kg/jam = ${f(0.05 * w, 2)}–${f(0.1 * w, 2)} U/jam</b> (larutan 50 U/50 mL → mL/jam sama dengan U/jam). Mulai <b>1 jam setelah cairan dimulai</b>, TANPA bolus. Pakai 0,05 bila pH &gt;7,15.<br>
        Kalium: mulai 40 mmol/L dalam cairan; K &gt;5,5 tunda sampai ada urin; K rendah: tunda insulin, beri K dulu.<br>
        Dekstrosa 5% ditambahkan saat GD ±250–300 mg/dL (atau lebih awal bila turun &gt;90 mg/dL/jam); bisa perlu D10–12,5% agar insulin tetap jalan.<br>
        Bikarbonat: tidak dianjurkan kecuali pH &lt;6,9 dengan gangguan kontraktilitas jantung atau hiperkalemia mengancam nyawa.<br>
        <b>Edema serebri</b> (sakit kepala, bradikardia, penurunan kesadaran): manitol 0,5–1 g/kg = <b>${f(2.5 * w, 0)}–${f(5 * w, 0)} mL manitol 20%</b> dalam 10–15 menit, atau NaCl 3% 2,5–5 mL/kg = <b>${f(2.5 * w, 0)}–${f(5 * w, 0)} mL</b>.`);
    }
    if (kCat) h += info(kCat.replace('Konsensus 2024: 20–30 mmol/L bila K &lt;5,0 (target 4–5). JBDS: 40 mmol/L bila K 3,5–5,5.', 'ISPAD: 40 mmol/L dalam cairan.'));
    h += V(1, 'ISPAD');
  } else {
    h += `<div class="fh">KAD dewasa</div>`;
    const kad = 0.1 * w;
    h += out(`Cairan: NaCl 0,9%/kristaloid seimbang 500–1000 mL/jam selama 2–4 jam pertama (tanpa gangguan ginjal/jantung); defisit diganti dalam 24–48 jam. <b>Gagal ginjal, gagal jantung, lansia: bolus 250 mL lalu nilai ulang</b> (lihat bagian komorbid di kartu KAD).<br>
      Insulin reguler <b>0,1 U/kg/jam = ${f(kad, 1)} U/jam</b> (50 U dalam 50 mL NaCl 0,9% → <b>${f(kad, 1)} mL/jam</b>). Bolus 0,1 U/kg (${f(kad, 1)} U) IV/IM hanya bila akses infus tertunda.<br>
      GD &lt;250 mg/dL: tambah dekstrosa 5–10% dan turunkan insulin ke <b>0,05 U/kg/jam = ${f(0.05 * w, 1)} U/jam</b>; jaga GD ±200 mg/dL sampai KAD teratasi.<br>
      Teratasi bila keton darah &lt;0,6 mmol/L DAN pH ≥7,3 atau HCO₃ ≥18. Bikarbonat hanya bila pH &lt;7,0: 100 mmol (100 mL Na bikarbonat 8,4%) dalam 400 mL aquades selama 2 jam.`);
    if (C.ok(gd) && gd >= 35) h += info(gd < 250 ? `GD ${f0(gd)} mg/dL (&lt;250): pakai laju 0,05 U/kg/jam + dekstrosa.` : `GD ${f0(gd)} mg/dL: laju penuh 0,1 U/kg/jam.`);
    if (C.ok(gd) && gd < 200 && gd >= 35) h += info('KAD euglikemik (GD &lt;200, mis. pengguna SGLT2i): dekstrosa 5–10% sejak awal bersama NaCl 0,9%, hentikan SGLT2i.');
    if (kCat) h += info(kCat);
    h += V(1, 'KONS24', 'JBDS23');
    h += `<div class="fh">HHS dewasa</div>` + out(`Insulin <b>0,05 U/kg/jam = ${f(0.05 * w, 1)} U/jam</b> bila tanpa ketosis atau keton 1–3 mmol/L tanpa asidosis; campuran KAD-HHS (keton bermakna): 0,1 U/kg/jam. Sebagian klinisi menunda insulin sampai GD tidak turun lagi dengan cairan saja.<br>
      Target: GD turun tidak lebih cepat dari 90–120 mg/dL/jam (5–6,7 mmol/L/jam); Na tidak berubah &gt;10 mmol/L per 24 jam; osmolalitas turun 3–8 mOsm/kg/jam.<br>
      Teratasi: osmolalitas &lt;300, urin &gt;0,5 mL/kg/jam (${f0(0.5 * w)} mL/jam), kognisi membaik, GD &lt;250 mg/dL.`) + V(1, 'KONS24');
    h += info('Gagal ginjal stadium akhir/dialisis: ulasan menyarankan 0,05–0,07 U/kg/jam (' + f(0.05 * w, 1) + '–' + f(0.07 * w, 1) + ' U/jam) atau separuh dosis; pasien anurik tidak diberi KCl rutin, ganti hanya bila K &lt;3,5.') + V(1, 'KUVERJI');
  }
  /* hiperkalemia */
  h += `<div class="fh">Insulin untuk hiperkalemia</div>`;
  if (P.anak) {
    const ins = Math.min(0.1 * w, 10);
    h += out(`Insulin reguler <b>0,1 U/kg = ${f(ins, 1)} U</b> IV (maks 10 U) + glukosa 10% <b>5 mL/kg = ${f0(5 * w)} mL</b> IV, lalu infus (sedang: insulin 0,1 U/kg/jam + glukosa 10% dalam NaCl). Cek GD tiap 30–60 menit. Efek puncak ±60 menit, bertahan 2–3 jam.`) + V(1, 'RCHK');
  } else {
    h += out(`Insulin reguler <b>10 U</b> + glukosa <b>25 g</b> IV (= D40 ${f(C.mlDekstrosa(25, 40), 1)} mL, atau D10 ${f0(C.mlDekstrosa(25, 10))} mL). Bila GD sebelum terapi &lt;126 mg/dL (7 mmol/L): lanjut D10 50 mL/jam selama 5 jam. Cek GD menit 0, 30, 60, 90, 120, 180, 240, 300, 360.`) + V(1, 'UKKA') + V(2, 'Konversi 25 g ke mL D40/D10');
  }
  /* subkutan */
  h += `<div class="fh">Insulin subkutan (rawat inap / transisi dari drip)</div>`;
  if (P.anak) h += info('Anak: dosis subkutan diatur bersama Sp.A (endokrin anak); kalkulator dewasa di bawah tidak berlaku.');
  else {
    const risk = on('iRisk');
    h += `<div class="sc">${chk('iRisk', 'Risiko hipoglikemia tinggi (gagal ginjal, ringkih/lansia, asupan buruk)')}</div>`;
    const tdd = risk ? [0.3 * w, 0.3 * w] : [0.5 * w, 0.6 * w];
    h += out(`Belum pernah insulin: dosis total harian <b>${f0(tdd[0])}${tdd[1] !== tdd[0] ? '–' + f0(tdd[1]) : ''} U/hari</b> (${risk ? '0,3' : '0,5–0,6'} U/kg).<br>
      Pola basal-bolus: basal ±50% = <b>${f0(tdd[0] / 2)}${tdd[1] !== tdd[0] ? '–' + f0(tdd[1] / 2) : ''} U</b> 1×/hari; prandial ±50% dibagi 3 = <b>${f0(tdd[0] / 6)}${tdd[1] !== tdd[0] ? '–' + f0(tdd[1] / 6) : ''} U</b> sebelum tiap makan + koreksi. Sudah pakai insulin: pakai dosis rumah.<br>
      Transisi dari drip: suntik basal SC <b>2 jam sebelum drip dihentikan</b> (KAD/HHS: 2–4 jam; konsensus 2024: tumpang tindih 1–2 jam). Target GD rawat inap non-kritis 100–180 mg/dL. Asupan buruk: basal + koreksi saja; jangan hanya sliding scale tanpa basal.`)
      + V(1, 'KONS24', 'ADA25') + V(2, 'Pembagian 50% basal / 50% prandial dibagi 3 (pola umum basal-bolus)');
  }
  return h;
}

/* ================= 6. ELEKTROLIT ================= */
function secElektrolit(P) {
  const pil = val('eSub', 'k');
  let h = `<div class="chips">${[['k', 'Kalium rendah'], ['kh', 'Kalium tinggi'], ['na', 'Natrium rendah'], ['nah', 'Natrium tinggi'], ['ca', 'Kalsium'], ['mg', 'Magnesium']].map(([v, t]) => `<button class="chip${pil === v ? ' on' : ''}" data-esub="${v}">${t}</button>`).join('')}</div>`;
  const NN = {k: 'Kalium 3,5–5,0 mmol/L (= mEq/L)', kh: 'Kalium 3,5–5,0 mmol/L (neonatus sampai ±6,0)', na: 'Natrium 135–145 mmol/L; osmolalitas serum 275–295 mOsm/kg', nah: 'Natrium 135–145 mmol/L; osmolalitas serum 275–295 mOsm/kg', ca: 'Kalsium total 8,5–10,5 mg/dL (2,1–2,6 mmol/L); Ca ion 1,1–1,3 mmol/L. Ca terkoreksi = Ca + 0,8 × (4 − albumin g/dL)', mg: 'Magnesium 0,7–1,0 mmol/L (±1,7–2,4 mg/dL)'}[pil];
  h += info(`<b>Nilai normal:</b> ${NN}. Tiap laboratorium RS punya rentang sendiri; pakai rentang di hasil lab.`) + V(2, 'Rentang rujukan umum dewasa');
  h += info(`<b>Langkah 0 (semua gangguan elektrolit):</b> 1) ABCDE + TTV, pasang monitor/EKG 12 sadapan. 2) Akses IV, ambil darah: elektrolit lengkap, GDS, ureum-kreatinin, AGD bila ada${pil === 'kh' ? ', ulang K bila curiga hemolisis (sampel lisis, trombositosis) tetapi JANGAN tunda terapi bila EKG berubah' : ''}${pil === 'na' || pil === 'nah' ? ', osmolalitas serum & urin, Na urin' : ''}. 3) Nilai gejala & berat ringan. 4) Hentikan obat/cairan penyebab. 5) Ikuti langkah di bawah. Kartu lengkap: tab Penyakit → Endokrin.`) + V(2, 'Urutan kerja IGD (penalaran klinis)');
  const bb = bbCek(P); if (bb) return h + bb;
  const w = P.w;
  if (pil === 'k') return h + secHipoK(P);
  if (pil === 'kh') {
    h += `<div class="f">${inp('khK', 'Kalium (mmol/L)', '', 'mis. 6,8')}</div><div class="sc">${chk('khE', 'Ada perubahan EKG (T tinggi, PR panjang, QRS lebar, sine wave, bradikardia)')}</div>`;
    const k = n('khK');
    if (C.ok(k) && (k < 2 || k > 12)) h += warn('Kalium di luar 2–12 mmol/L: periksa isian (hemolisis sampel?).');
    if (P.anak) {
      const sev = C.ok(k) ? (k > 7 ? 'berat (&gt;7,0)' : k > 6 ? 'sedang (6,1–7,0)' : k > 5.5 ? 'ringan (5,5–6,0)' : 'tidak hiperkalemia (≤5,5; neonatus ≤6,0)') : '–';
      h += out(`Derajat (RCH): <b>${sev}</b><br>
        1. Kalsium glukonas 10% <b>0,68 mL/kg = ${f(Math.min(0.68 * w, 30), 1)} mL</b> (maks 30 mL) IV pelan bila ada perubahan EKG; pantau ekstravasasi.<br>
        2. Salbutamol nebul ${w < 25 ? '<b>2,5 mg</b>' : '<b>5 mg</b>'} tiap 1–2 jam.<br>
        3. Insulin 0,1 U/kg (${f(Math.min(0.1 * w, 10), 1)} U, maks 10) + glukosa 10% 5 mL/kg (${f0(5 * w)} mL); cek GD tiap 30–60 menit.<br>
        4. Na bikarbonat 8,4% hanya bila asidosis metabolik: 1–3 mL/kg (${f0(w)}–${f0(3 * w)} mL) IV 5 menit; jangan bersama kalsium.<br>
        5. Resonium 0,5–1 g/kg (${f(Math.min(0.5 * w, 30), 1)}–${f(Math.min(w, 30), 1)} g, maks 30 g) per oral/rektal tiap 6 jam.<br>Monitor jantung kontinu pada sedang–berat.`) + V(1, 'RCHK');
      h += info('Catatan: tab Obat saat ini menulis kalsium glukonas 0,5–0,6 mL/kg (50–60 mg/kg, maks 3 g); RCH memakai 0,68 mL/kg (0,15 mmol/kg, maks 30 mL). Keduanya dalam batas maks 30 mL.');
    } else {
      const sev = C.ok(k) ? (k >= 6.5 ? 'berat (≥6,5)' : k >= 6 ? 'sedang (6,0–6,4)' : k >= 5.5 ? 'ringan (5,5–5,9)' : 'tidak hiperkalemia (&lt;5,5)') : '–';
      h += out(`Derajat (UKKA): <b>${sev}</b><br>
        1. ${on('khE') ? '<b>Ada perubahan EKG → segera</b> ' : 'Bila ada perubahan EKG: '}kalsium glukonas 10% <b>30 mL IV dalam 10 menit</b> (atau CaCl 10% 10 mL dalam 5 menit, utama saat resusitasi). EKG ulang; ulangi bila belum membaik.<br>
        2. Insulin reguler <b>10 U + glukosa 25 g</b> (D40 62,5 mL / D10 250 mL) IV — berat: wajib; sedang: dianjurkan. GD awal &lt;126 mg/dL → lanjut D10 50 mL/jam 5 jam. Cek GD 0–360 menit.<br>
        3. Salbutamol nebul <b>10–20 mg</b> sebagai tambahan (bukan terapi tunggal pada hiperkalemia berat).<br>
        4. Na bikarbonat TIDAK rutin.<br>
        5. Pengikat kalium (Na zirkonium siklosilikat / patiromer bila ada); kalsium resonium tidak lagi rutin untuk kasus akut.<br>
        6. Cek K jam ke-1, 2, 4, 6, dan 24. Cari penyebab: gagal ginjal, obat (ACEi/ARB/spironolakton/OAINS), KAD, rabdomiolisis. Konsul Sp.PD-KGH bila refrakter/dialisis.`) + V(1, 'UKKA');
    }
    return h;
  }
  if (pil === 'na') {
    h += `<div class="f">${inp('naS', 'Natrium serum (mmol/L)', '', 'mis. 118')}${sel('naC', 'Cairan', [['513', 'NaCl 3% (Na 513)'], ['154', 'NaCl 0,9% (Na 154)'], ['130', 'Ringer laktat (Na 130, K 4)'], ['0', 'Dekstrosa 5% (Na 0)']], '513')}</div>
      <div class="f">${sel('naV', 'Status volume (bila gejala tidak berat)', [['hipo', 'Hipovolemia (muntah/diare, diuretik, turgor ↓, takikardia)'], ['eu', 'Euvolemia (SIADH, hipotiroid, insufisiensi adrenal, obat)'], ['hiper', 'Hipervolemia (gagal jantung, sirosis, sindrom nefrotik, gagal ginjal)']], 'hipo')}</div>
      <div class="sc">${chk('naB', 'Gejala berat: kejang, GCS ≤8, muntah terus, henti napas/jantung')}${chk('naM', 'Gejala sedang: mual tanpa muntah, bingung, nyeri kepala')}${chk('naR', 'Risiko tinggi demielinasi osmotik: hipokalemia, malnutrisi, alkoholisme, Na ≤105')}</div>`;
    const na = n('naS');
    if (C.ok(na) && (na < 90 || na > 180)) h += warn('Natrium di luar 90–180: periksa isian.');
    const tbw = C.tbwFrac(P.anak, P.lp, C.ok(P.th) ? P.th : 40) * w;
    const naGej = on('naB') || on('naM');
    if (!on('naB')) {
      const v = val('naV', 'hipo');
      h += out(`<b>${on('naM') ? 'Langkah setelah bolus 3% (gejala sedang)' : 'Tanpa gejala berat'} — sesuai status volume (MSD):</b><br>` + (v === 'hipo' ? `Hipovolemia: <b>NaCl 0,9%</b> (${P.anak ? `bolus 10 mL/kg = ${f0(10 * w)} mL bila syok, lalu sesuai defisit` : 'mulai 500–1.000 mL, nilai ulang'}). Begitu volume pulih, ADH turun dan Na bisa naik CEPAT: cek Na tiap 2–4 jam & catat urin.` : v === 'eu' ? `Euvolemia (umumnya SIADH): <b>restriksi cairan</b> (dewasa ±500–1.000 mL/hari), hentikan obat penyebab (tiazid, SSRI, karbamazepin), cari & obati penyebab (cek TSH, kortisol bila curiga). Jangan beri NaCl 0,9% pada SIADH (dapat menurunkan Na).` : `Hipervolemia: <b>restriksi cairan dan garam</b>, diuretik loop bila sesuai, obati penyakit dasar (gagal jantung/sirosis/ginjal). Konsul Sp.PD.`) + `<br>Batas koreksi tetap: ≤8–10 mmol/L dalam 24 jam pertama.`) + V(1, 'MSDHO') + (v === 'hipo' && P.anak ? V(1, 'NG29') : '');
    }
    if (on('naM') && !on('naB') && !P.anak) h += out(`<b>Gejala sedang (dewasa, ESE)</b>: NaCl 3% <b>150 mL dalam 20 menit, SATU kali</b>, lalu cari penyebab; target naik ±5 mmol/L dalam 24 jam, batas ≤10 dalam 24 jam pertama dan ≤8 per 24 jam berikutnya. Cek Na tiap 6 jam.`) + V(1, 'ESE14');
    if (!naGej) h += info('Blok NaCl 3% tampil bila centang <b>gejala berat</b> atau <b>gejala sedang</b>. Hiponatremia tanpa gejala: jangan beri NaCl 3%.');
    if (!naGej) {} else if (on('naM') && !on('naB') && !P.anak) {} else if (P.anak) {
      h += out(`<b>Hiponatremia bergejala berat (anak)</b>: NaCl 3% <b>3 mL/kg = ${f0(3 * w)} mL</b> (1,5 mmol/kg) dalam 30 menit, sebaiknya vena sentral tapi jangan ditunda bila tidak ada. Cek Na segera; ulang dosis yang sama bila masih bergejala dan Na &lt;125. Target naik ±6 mmol/L.<br>
        Batas: naik ≤10 mmol/L dalam 24 jam pertama dan ≤18 dalam 48 jam (QCH). Anak tidak kejang: 6–8 mmol/L per 24 jam, jangan &gt;8 (RCH).`) + V(1, 'QCHNA', 'RCHNA');
    } else {
      h += out(`<b>Gejala berat (dewasa)</b>: NaCl 3% <b>150 mL dalam 20 menit</b> (bolus). Ulang sampai 2× lagi atau sampai Na naik 5 mmol/L; bila gejala belum membaik setelah naik 5, satu bolus lagi untuk tambahan ±1 mmol/L.<br>
        Batas: ≤10 mmol/L dalam 24 jam pertama, lalu ≤8 mmol/L per 24 jam sampai Na 130. ${on('naR') ? '<b>Risiko tinggi: ≤8 mmol/L dalam 24 jam pertama.</b>' : 'Risiko tinggi (hipokalemia, malnutrisi, alkoholisme): ≤8 mmol/L dalam 24 jam pertama.'}<br>
        Hentikan NaCl 3% bila naik &gt;10 atau Na mencapai 130. Cek Na jam ke-6 dan ke-12, lalu harian; urin banyak = tanda akuaresis (risiko koreksi berlebih). Koreksi berlebih: hentikan cairan hipertonik, konsul; pilihan cairan hipotonik ± desmopresin.`) + V(1, 'SFENA', 'ESE14');
    }
    if (C.ok(na) && na >= 90 && na <= 180) {
      const ci = +val('naC', 513), ki = ci === 130 ? 4 : 0;
      const d = C.dNaPerL(na, ci, ki, tbw);
      const tgt = on('naR') ? 8 : (P.anak ? 8 : 10);
      h += out(`Air tubuh total ≈ ${f(C.tbwFrac(P.anak, P.lp, C.ok(P.th) ? P.th : 40), 2)} × ${f(w, 1)} = <b>${f(tbw, 1)} L</b><br>
        1 L cairan ini mengubah Na ±<b>${f(d, 1)} mmol/L</b> (Adrogué-Madias).${d > 0 ? ` Untuk naik ${tgt} mmol/L dalam 24 jam ≈ <b>${f0(tgt / d * 1000)} mL/24 jam = ${f(tgt / d * 1000 / 24, 1)} mL/jam</b>.` : ' Cairan ini <b>tidak menaikkan</b> Na.'}`)
        + warn('Rumus ini sering MEREMEHKAN kenaikan Na (akuaresis saat ADH turun, mis. setelah hipovolemia/obat dihentikan). Pakai hanya sebagai perkiraan awal; cek Na tiap 2–4 jam.') + V(0, 'Rumus Adrogué-Madias (NEJM 2000) belum dicocokkan ke naskah') + V(1, 'MSDHO');
    }
    return h;
  }
  if (pil === 'nah') {
    h += `<div class="f">${inp('nhS', 'Natrium serum (mmol/L)', '', 'mis. 160')}${sel('nhA', 'Lama terjadi', [['k', 'kronik / tidak diketahui (>24 jam)'], ['a', 'akut (<24 jam)']], 'k')}</div>`;
    h += out(`<b>Langkah awal hipernatremia (Na &gt;145):</b><br>
      1. Nilai gejala: haus, lemah, letargi → bingung, kejang, koma (berat bila Na &gt;160 atau naik cepat). Bayi: iritabel, tangis melengking.<br>
      2. Nilai volume: syok/hipovolemia → <b>resusitasi dulu dengan NaCl 0,9%</b> (${P.anak ? `bolus 10 mL/kg = ${f0(10 * w)} mL` : '500 mL, nilai ulang'}) sampai hemodinamik stabil.<br>
      3. Cari penyebab: kurang minum (lansia, bayi, penurunan kesadaran), diare, diuresis osmotik (hiperglikemia/HHS), diabetes insipidus (urin banyak & encer), cairan/bikarbonat hipertonik.<br>
      4. Setelah stabil: ganti defisit air bebas pelan (hitung di bawah); cek Na tiap 2–4 jam di awal.<br>
      5. Konsul Sp.PD/Sp.A bila Na &gt;160, kejang/penurunan kesadaran, atau curiga diabetes insipidus.`) + V(1, 'MSDHN') + V(2, 'Urutan langkah (penalaran klinis)');
    const na = n('nhS');
    if (C.ok(na) && (na < 140 || na > 200)) h += warn('Natrium untuk hipernatremia harus >145 dan ≤200: periksa isian.');
    else if (C.ok(na) && na > 145) {
      const fr = C.tbwFrac(P.anak, P.lp, C.ok(P.th) ? P.th : 40), tbw = fr * w, def = C.defisitAir(tbw, na);
      const jam = val('nhA', 'k') === 'a' ? 24 : 48;
      h += out(`Air tubuh total ${f(fr, 2)} × ${f(w, 1)} = ${f(tbw, 1)} L<br>Defisit air bebas = ${f(tbw, 1)} × (${f0(na)}/140 − 1) = <b>${f(def, 2)} L = ${f0(def * 1000)} mL</b><br>
        Ganti dalam <b>${jam} jam</b> = <b>${f0(def * 1000 / jam)} mL/jam</b> ditambah rumatan dan kehilangan yang sedang berlangsung. Osmolalitas turun tidak lebih cepat dari 0,5 mOsm/L/jam (±10–12 mmol/L Na per hari).<br>
        Cairan: sadar & saluran cerna baik → air minum/oral. Euvolemia: D5W atau NaCl 0,45%. Hipovolemia: NaCl 0,45% (atau NaCl 0,9% + D5W). Kelebihan cairan: D5W ± diuretik loop.${P.anak ? '<br><b>Anak (NICE):</b> hitung defisit air, ganti dalam 48 jam, awalnya dengan NaCl 0,9%.' : ''}`) + V(1, 'MSDHN', ...(P.anak ? ['NG29'] : [])) + V(2, 'Rumus defisit air bebas TBW × (Na/140 − 1) (rumus pada MSD tampil sebagai gambar)');
    }
    return h;
  }
  if (pil === 'ca') {
    if (P.anak) {
      h += out(`Hipokalsemia bergejala/toksisitas Mg (anak): kalsium glukonas 10% IV pelan 5–10 menit dengan monitor EKG, vena besar; jangan dicampur bikarbonat. Hipokalsemia (RCH Jul 2026): 0,07–0,14 mmol/kg (maks 4,4 mmol) dalam 10–60 menit, ulang tiap 4–6 jam bila perlu = Ca glukonas 10% (0,22 mmol/mL) <b>${f(Math.min(0.32 * w, 20), 1)}–${f(Math.min(0.64 * w, 20), 1)} mL</b> (maks 20 mL; konversi mL dihitung dari kadar 0,22 mmol/mL). Hiperkalemia (RCH): 0,68 mL/kg maks 30 mL = <b>${f(Math.min(0.68 * w, 30), 1)} mL</b>.`) + V(1, 'RCH Hypocalcaemia (Jul 2026)', 'RCH (hiperkalemia)');
    } else {
      h += out(`Hipokalsemia akut bergejala (Ca terkoreksi biasanya &lt;1,9 mmol/L ≈ 7,6 mg/dL):<br>
        1. Bolus kalsium glukonas 10% <b>10–20 mL dalam 50–100 mL D5</b> IV dalam 10 menit, dengan monitor EKG. Ulang sampai gejala hilang.<br>
        2. Lanjut infus: <b>100 mL kalsium glukonas 10% dalam 1 L NaCl 0,9%/D5</b>, laju <b>50–100 mL/jam</b>, titrasi ke kadar Ca normal.<br>
        3. Koreksi magnesium bila rendah (Mg IV 24 mmol/24 jam ≈ 6 g MgSO₄). Pasien digoksin/aritmia: monitor kontinu. Hitung Ca terkoreksi albumin di tab Skor.`) + V(1, 'SFECA');
    }
    return h;
  }
  if (pil === 'mg') {
    h += `<div class="f">${inp('mgS', 'Magnesium serum (mmol/L)', '', 'mis. 0,4')}</div><div class="sc">${chk('mgG', 'Gangguan ginjal (eGFR <60 / AKI)')}</div>`;
    const mg = n('mgS');
    if (C.ok(mg) && mg > 3) h += warn('Mg di atas 3: mungkin dalam mg/dL. Konversi: mg/dL × 0,411 = mmol/L.');
    if (P.anak) {
      const lo = Math.min(0.1 * w, 8), hi = Math.min(0.2 * w, 8), mx = Math.min(0.4 * w, 8);
      h += out(`Anak bergejala berat (tetani, aritmia, kejang): Mg <b>0,1–0,2 mmol/kg = ${f(lo, 1)}–${f(hi, 1)} mmol</b> (bisa sampai 0,4 mmol/kg = ${f(mx, 1)} mmol; maks 8 mmol) dalam 2–4 jam (lebih cepat bila gejala berat).<br>
        = MgSO₄ ${f0(lo * 250)}–${f0(hi * 250)} mg = <b>MgSO₄ 20%: ${f(lo * 250 / 200, 1)}–${f(hi * 250 / 200, 1)} mL</b> (diencerkan). Oral ringan: 0,1–0,2 mmol/kg 3×/hari.`) + V(1, 'RCHMG') + V(2, 'Konversi 1 g MgSO₄ = 4 mmol (SPS)');
    } else {
      const berat = C.ok(mg) ? mg < 0.5 : null;
      const red = on('mgG') ? ' Gangguan ginjal: kurangi dosis awal 25–50%; CKD 4–5/AKI/dialisis: minta saran spesialis.' : '';
      h += out(`${berat === true ? '<b>Berat (&lt;0,5 mmol/L)</b>' : berat === false ? (mg < 0.7 ? '<b>Ringan (0,5–0,7 mmol/L)</b>' : 'Mg ≥0,7: bukan hipomagnesemia') : 'Isi Mg untuk menentukan derajat.'}<br>
        Berat/bergejala: MgSO₄ <b>5 g (20 mmol)</b> IV = <b>MgSO₄ 20% 25 mL</b> atau <b>40% 12,5 mL</b>, diencerkan, laju 1–2 g/jam (jangan &gt;9 g/jam) → ±3–5 jam. Ringan (tidak bisa oral): 1–5 g sesuai kadar.<br>
        Total sampai 40 g dalam 5 hari mungkin perlu. Oral ringan: 10–24 mmol Mg/hari terbagi. Cek Mg setelah tiap dosis IV, juga Ca, K, fungsi ginjal, tekanan darah.${red}<br>
        Torsades de pointes: lihat dosis MgSO₄ di tab Obat/kartu takiaritmia.`) + V(1, 'SPSMG');
    }
    return h;
  }
  return h;
}

/* ----- KALIUM RENDAH: kapan oral, kapan infus ----- */
function secHipoK(P) {
  const w = P.w;
  let h = `<div class="f">${inp('kK', 'Kalium (mmol/L)', '', 'mis. 2,8')}</div>
    <div class="sc">${chk('kE', 'Ada perubahan EKG / aritmia (gelombang U, T datar, ST depresi, ekstrasistol, VT/VF, torsades)')}
    ${chk('kG', 'Gejala berat: kelemahan otot/paralisis, ileus, gangguan napas, rabdomiolisis')}
    ${chk('kM', 'Tidak bisa minum / muntah / gangguan absorpsi / puasa')}
    ${chk('kD', 'Pasien digoksin atau penyakit jantung berat')}
    ${chk('kR', 'Gangguan ginjal / oliguria, atau pakai ACEi/ARB/spironolakton')}
    ${chk('kKAD', 'Pasien KAD/HHS yang akan diberi insulin')}</div>`;
  h += warn('<b>KCl pekat (7,46% = 1 mmol/mL) TIDAK BOLEH di-bolus atau disuntik langsung IV.</b> Selalu diencerkan ke dalam cairan infus, dibolak-balik minimal 10 kali agar tercampur, label jelas, pakai pompa infus bila ada. Bolus KCl pekat bisa menyebabkan henti jantung.');
  const k = n('kK');
  if (C.ok(k) && (k < 1 || k > 7)) return h + warn('Kalium di luar 1–7 mmol/L: periksa isian.');
  if (C.ok(k) && k >= 3.5) return h + out(`K ${f(k, 1)} mmol/L: bukan hipokalemia (normal 3,5–5,0). ${on('kKAD') ? 'KAD: insulin boleh mulai; tambahkan K ke cairan sesuai bagian Insulin.' : ''}${k > 5 ? ' K &gt;5: JANGAN beri kalium.' : ''}`);
  const ivPerlu = (C.ok(k) && k < 2.5) || on('kE') || on('kG') || on('kM');
  const alasan = [C.ok(k) && k < 2.5 ? 'K &lt;2,5' : '', on('kE') ? 'perubahan EKG/aritmia' : '', on('kG') ? 'gejala berat' : '', on('kM') ? 'tidak bisa oral' : ''].filter(Boolean).join(', ');
  if (on('kKAD')) h += warn('<b>KAD/HHS dengan K &lt;3,5: tunda insulin.</b> Beri KCl IV 10 mmol/jam dulu sampai K ≥3,5 (insulin akan memindahkan K ke dalam sel dan dapat memicu aritmia).') + V(1, 'KONS24');
  if (P.anak) {
    const jamRate = Math.min(0.2 * w, 10);
    h += out(`<b>Keputusan (anak):</b> ${ivPerlu ? `<b>INFUS</b> (${alasan}).` : C.ok(k) ? '<b>ORAL</b> cukup bila bisa minum, tanpa gejala berat & tanpa perubahan EKG.' : 'isi kadar K.'}`);
    h += out(`<b>Oral</b>: 2–5 mmol/kg/hari terbagi = <b>${f0(2 * w)}–${f0(5 * w)} mmol/hari</b>, maks 20 mmol per dosis${on('kR') ? '; <b>gangguan ginjal: kurangi dosis awal ≥50%</b>' : ''}. Tablet KSR 600 mg = 8 mmol (lepas lambat, jangan digerus/dibelah); untuk anak kecil pakai sediaan cair/racikan RS bila ada.<br>
      <b>Infus (perifer, bangsal)</b>: maks <b>0,2 mmol/kg/jam = ${f(jamRate, 1)} mmol/jam</b> (dan ≤10 mmol/jam), ganti defisit dalam ≥2–3 jam. Kadar perifer maks <b>40 mmol/L</b>: mis. ${f(jamRate * 3, 1)} mmol dalam ${f0(jamRate * 3 / 0.04)} mL cairan selama 3 jam = ${f0(jamRate / 0.04)} mL/jam.<br>
      Berat/K &lt;2,5: konsul Sp.A/ICU; s/d 0,4 mmol/kg/jam (maks 20 mmol/jam) via vena sentral; &gt;0,2 mmol/kg/jam atau &gt;10 mmol/jam wajib EKG kontinu.<br>
      Pantau: K tiap 1–4 jam saat koreksi akut (tiap 30 menit bila berat), EKG, lokasi infus tiap jam; hentikan bila K &gt;4,5 atau flebitis.`) + V(1, 'PCHK', 'NSWK');
  } else {
    h += out(`<b>Keputusan (dewasa):</b> ${ivPerlu ? `<b>INFUS</b> (${alasan}).` : C.ok(k) ? `<b>ORAL</b> cukup: K ${f(k, 1)} (${k >= 3 ? '3,0–3,5' : '2,5–2,9'}), bisa minum, tanpa gejala berat dan tanpa perubahan EKG.` : 'isi kadar K.'}`);
    h += `<div class="fh">Oral (dewasa)</div>` + out(`K 3,0–3,5: ±<b>72 mmol/hari</b> (NHS: Sando-K 2 tab 3×/hari) = KSR 600 mg (8 mmol) ±<b>9 tablet/hari, mis. 3×3 tablet</b>. Cek K setelah 2 hari, lalu 2×/minggu.<br>
      K 2,5–2,9: ±<b>108 mmol/hari</b> (Sando-K 3 tab 3×/hari) ≈ KSR <b>3×4–5 tablet</b>. Cek K harian sampai &gt;2,9.<br>
      Telan utuh dengan air banyak sesudah makan, posisi tegak (tablet lepas lambat bisa melukai esofagus). Di Fornas 2026: KCl tab lepas lambat 600 mg (FKRTL).`)
      + V(1, 'NHSHK', 'FORNAS') + V(2, 'Konversi mmol Sando-K (12 mmol/tab) ke jumlah tablet KSR 8 mmol');
    h += `<div class="fh">Infus (dewasa)</div>` + out(`Standar: <b>KCl 40 mmol dalam 1.000 mL NaCl 0,9%</b> (ambil 40 mL KCl 7,46%) selama <b>≥4 jam</b> = 250 mL/jam = <b>10 mmol/jam</b> (makro ${P.fk}: ${f0(C.tpm(250, P.fk))} tpm). Pakai cairan tanpa glukosa di awal (glukosa menurunkan K).<br>
      Perifer: maks <b>10 mmol/jam</b> dan kadar maks <b>40 mmol/L</b>. Contoh kantong 500 mL: maks 20 mmol (20 mL KCl 7,46%), habis ≥2 jam.<br>
      &gt;10 mmol/jam: hanya atas instruksi senior, dengan monitor EKG; &gt;20 mmol/jam: EKG kontinu wajib (ICU). Kadar &gt;40 mmol/L: vena sentral.<br>
      Pantau: K serum tiap 12–24 jam (lebih sering bila berat; cek 1–2 jam setelah tiap 40 mmol pada kasus berat), EKG, lokasi infus tiap 4 jam, gula darah. Hentikan kalium bila K &gt;5.`)
      + V(1, 'NHSHK', 'NSWK') + V(2, 'Konversi ke mL KCl 7,46% (1 mmol/mL) dan tpm');
    h += info(`Perkiraan kasar: tiap penurunan K 1 mmol/L di bawah 3,5 ≈ defisit 200–400 mmol pada dewasa — jangan dikejar cepat.`) + V(0, 'Perkiraan defisit kalium total (buku ajar)');
  }
  h += info(`<b>Magnesium:</b> cek Mg. Hipokalemia sulit naik bila Mg rendah; koreksi Mg dulu/bersamaan (lihat chip Magnesium).${on('kR') ? '<br><b>Gangguan ginjal/obat penahan K:</b> pakai dosis lebih kecil, cek K lebih sering; jangan beri K bila oliguria berat tanpa kadar terbaru.' : ''}${on('kD') ? '<br><b>Digoksin:</b> hipokalemia memperberat toksisitas digoksin; pertahankan K 4–5 dan monitor EKG.' : ''}`) + V(1, 'NHSHK', 'PCHK') + V(2, 'Saran digoksin K 4–5 (praktik umum)');
  return h;
}

/* ================= 7. GIZI & DIET ================= */
function secGizi(P) {
  let h = `<div class="f">${inp('gTB', 'Tinggi badan (cm)', '', 'mis. 160')}${sel('gAk', 'Aktivitas', [['0.1', 'istirahat/tirah baring +10%'], ['0.2', 'ringan +20%'], ['0.3', 'sedang +30%'], ['0.4', 'berat +40%']], '0.1')}${sel('gSt', 'Stres metabolik', [['0', 'tidak ada'], ['0.1', 'ringan +10% (infeksi ringan)'], ['0.2', 'sedang +20% (operasi, infeksi)'], ['0.3', 'berat +30% (sepsis, trauma berat, luka bakar)']], '0')}${sel('gK', 'Kondisi', [['umum', 'Umum / DM tanpa komplikasi ginjal'], ['ckd', 'Gagal ginjal kronik belum dialisis'], ['ckddm', 'Gagal ginjal kronik belum dialisis + DM'], ['hd', 'Dialisis (HD/CAPD)'], ['kritis', 'Sakit kritis (ICU)'], ['hf', 'Gagal jantung'], ['ht', 'Hipertensi']], 'umum')}</div>`;
  const bb = bbCek(P); if (bb) return h + bb;
  if (P.anak) return h + info('Kalkulator ini untuk dewasa (PERKENI). Anak: kebutuhan energi rumatan = rumus Holliday-Segar (100/50/20 kkal/kg/hari, sama dengan cairan); gizi buruk lihat kartu Gizi buruk (F-75/F-100). Konsul ahli gizi/Sp.A.') + V(2, 'Kesetaraan kkal Holliday-Segar');
  const w = P.w, tb = n('gTB'), lp = P.lp, th = C.ok(P.th) ? P.th : null;
  if (!C.ok(tb)) return h + info('Isi tinggi badan untuk menghitung BB ideal dan kalori.');
  if (tb < 100 || tb > 230) return h + warn('Tinggi badan harus 100–230 cm (isi dalam cm, mis. 1,60 m = 160).');
  if (th == null) h += info('Usia belum diisi: koreksi usia PERKENI tidak dihitung.');
  const bbi = C.bbi(tb, lp), imt = C.imt(w, tb);
  const statusBB = w > 1.1 * bbi ? 'gemuk' : w < 0.9 * bbi ? 'kurus' : 'normal';
  const K = C.kaloriPerkeni({bbi, lp, th: th || 0, akt: +val('gAk', 0.1), stres: +val('gSt', 0), statusBB});
  const kond = val('gK', 'umum');
  h += out(`BB ideal (Broca modifikasi) = ${(lp === 'L' && tb < 160) || (lp === 'P' && tb < 150) ? `${f0(tb)} − 100` : `90% × (${f0(tb)} − 100)`} = <b>${f(bbi, 1)} kg</b> · IMT ${f(imt, 1)} kg/m² (${imt < 18.5 ? 'kurang' : imt < 23 ? 'normal' : imt < 25 ? 'lebih, berisiko' : imt < 30 ? 'obesitas 1' : 'obesitas 2'}) · BB aktual ${statusBB === 'gemuk' ? '&gt;110% BBI (gemuk −20%)' : statusBB === 'kurus' ? '&lt;90% BBI (kurus +20%)' : 'dalam BBI ±10%'}<br>
    Kalori basal ${lp === 'P' ? 25 : 30} kkal × ${f(bbi, 1)} = ${f0(K.basal)} kkal<br>
    Koreksi: usia ${f0(K.usia * 100)}% · aktivitas +${f0(+val('gAk', 0.1) * 100)}% · stres +${f0(+val('gSt', 0) * 100)}% · BB ${K.bb > 0 ? '+' : ''}${f0(K.bb * 100)}%<br>
    <div class="big">${f0(Math.max(K.total, K.min))} kkal/hari</div>${K.total < K.min ? `<div class="meta">Hasil hitung ${f0(K.total)} dinaikkan ke batas minimal ${K.min} kkal (${lp === 'P' ? 'wanita 1.000–1.200' : 'pria 1.200–1.600'}).</div>` : ''}`)
    + V(1, 'PERKENI') + V(2, 'Batas BB gemuk/kurus = BBI ±10% dan koreksi tetap ±20% (rentang PERKENI 20–30%)');
  const prot = {umum: [0.8, 1.0, 0, 'DM/umum'], ckd: [0.55, 0.6, 1, 'CKD 3–5 belum dialisis, tanpa DM'], ckddm: [0.6, 0.8, 1, 'CKD 3–5 belum dialisis dengan DM'], hd: [1.0, 1.2, 1, 'dialisis rutin (HD/PD), stabil'], kritis: [1.3, 1.3, 1, 'sakit kritis, dinaikkan bertahap'], hf: [0.8, 1.0, 0, 'gagal jantung'], ht: [0.8, 1.0, 0, 'hipertensi']}[kond];
  const bbP = statusBB === 'gemuk' ? bbi : w;
  h += out(`<b>Protein</b> (${prot[3]}): ${f(prot[0], 2)}${prot[1] !== prot[0] ? '–' + f(prot[1], 1) : ''} g/kg × ${f(bbP, 1)} kg${statusBB === 'gemuk' ? ' (BBI)' : ''} = <b>${f0(prot[0] * bbP)}${prot[1] !== prot[0] ? '–' + f0(prot[1] * bbP) : ''} g/hari</b>`)
    + (prot[2] ? V(1, kond === 'kritis' ? 'ESPEN' : 'KDOQI') : V(0, 'Protein 0,8–1 g/kg/hari untuk dewasa umum/DM (PERKENI: 10–20% energi) — belum dicocokkan'));
  let cair = '';
  const [c25, c30] = C.dewasaRumatan(w);
  if (kond === 'hf') cair = `Gagal jantung berat atau hiponatremia: restriksi cairan <b>1,5–2 L/hari</b> dapat dipertimbangkan; hindari cairan berlebih.`;
  else if (kond === 'ckd' || kond === 'ckddm' || kond === 'hd') cair = `Ginjal: bila oliguria/anuria, cairan ≈ urin 24 jam + ±500 mL (insensible water loss); bila urin cukup, ikuti kebutuhan biasa ${f0(c25)}–${f0(c30)} mL/hari.`;
  else cair = `Kebutuhan air rumatan dewasa 25–30 mL/kg/hari = <b>${f0(c25)}–${f0(c30)} mL/hari</b> (termasuk dari makanan/minuman).`;
  h += out(`<b>Cairan</b>: ${cair}`) + (kond === 'hf' ? V(1, 'ESCHF') : kond.startsWith('ckd') || kond === 'hd' ? V(0, 'Rumus urin + 500 mL (praktik umum nefrologi)') : V(1, 'CG174'));
  h += `<div class="fh">Jenis diet di RS & kapan dipakai</div><table class="pjt"><tbody>
    <tr><td><b>Diet DM</b> (sesuai kkal di atas, mis. DM 1.700 kkal)</td><td>DM, KAD/HHS setelah bisa makan. Makan 3× utama + 2–3 selingan, karbohidrat kompleks, batasi gula sederhana. Insulin prandial disesuaikan jadwal makan.</td></tr>
    <tr><td><b>Diet Rendah Garam</b> RG I: 200–400 mg Na · RG II: 600–800 mg (½ sdt garam) · RG III: 1.000–1.200 mg (1 sdt garam)</td><td>RG I: edema/asites berat, hipertensi berat; RG II: edema, asites, hipertensi sedang; RG III: hipertensi ringan. Dipakai pada gagal jantung, sirosis dengan asites, gagal ginjal dengan edema/hipertensi.</td></tr>
    <tr><td><b>Diet Rendah Protein</b> (RP, mis. 40 g)</td><td>Gagal ginjal kronik belum dialisis (protein sesuai hitungan di atas), sering dipadukan dengan rendah garam dan pengaturan kalium/fosfat menurut lab.</td></tr>
    <tr><td><b>Diet Protein Tinggi untuk dialisis</b></td><td>HD/CAPD: protein 1,0–1,2 g/kg; garam, kalium, fosfat dan cairan dibatasi menurut lab dan urin.</td></tr>
    <tr><td><b>Diet Tinggi Kalori Tinggi Protein (TKTP)</b></td><td>Luka bakar, sepsis, TB, malnutrisi, pascaoperasi besar (bukan pada gagal ginjal belum dialisis atau ensefalopati hepatik akut).</td></tr>
    <tr><td><b>Diet Jantung</b></td><td>Gagal jantung/SKA: rendah garam, porsi kecil sering, lunak bertahap pada fase akut, cairan sesuai restriksi.</td></tr>
    <tr><td><b>Diet Hati</b>, <b>Diet Lambung</b>, <b>Diet Rendah Purin</b>, <b>Diet Rendah Lemak</b></td><td>Sirosis/hepatitis; gastritis/ulkus/dispepsia; gout; pankreatitis/kolesistitis.</td></tr>
    <tr><td><b>Bentuk makanan</b>: biasa → lunak → saring → cair (sonde/NGT)</td><td>Sesuai kemampuan mengunyah/menelan dan kesadaran. Penurunan kesadaran/disfagia: diet cair via NGT, nilai risiko aspirasi.</td></tr>
  </tbody></table>${V(1, 'RG', 'PERKENI', 'KDOQI')}${V(0, 'Nama dan isi diet RS (DM, RP, TKTP, jantung, hati, lambung, purin) mengikuti Penuntun Diet RS/AsDI — belum dicocokkan ke buku Penuntun Diet')}`;
  h += info('<b>Contoh kombinasi (KAD/HHS + gagal ginjal):</b> setelah krisis teratasi dan bisa makan → <b>Diet DM rendah protein rendah garam</b> (kkal sesuai PERKENI, protein 0,6–0,8 g/kg bila belum dialisis, Na sesuai edema/TD), kalium dan cairan menurut lab dan urin. Konsul ahli gizi dan Sp.PD.') + V(2, 'Penggabungan aturan di atas');
  return h;
}

/* ================= RENDER TAB ================= */
const SEC = [
  ['infus', '💧', 'Tetesan infus dari BB', 'rumatan · dehidrasi · syok · makro & mikro', secInfus, 'tetes tpm cairan rumatan holliday segar makro mikro syok bolus'],
  ['dehidrasi', '🥤', 'Dehidrasi / GEA', 'penilaian + Rencana A/B/C anak & dewasa', secDehidrasi, 'diare muntah gea oralit zinc rencana a b c rehidrasi'],
  ['lukabakar', '🔥', 'Luka bakar', 'derajat · %TBSA Lund-Browder · cairan', secLukaBakar, 'luka bakar combustio parkland tbsa rule of nines lund browder'],
  ['transfusi', '🩸', 'Transfusi', 'PRC · trombosit · FFP · kriopresipitat', secTransfusi, 'darah prc trombosit tc ffp kriopresipitat hb'],
  ['insulin', '💉', 'Insulin', 'KAD/HHS · hiperkalemia · subkutan', secInsulin, 'kad hhs ketoasidosis diabetes gula drip sliding scale hiperkalemia'],
  ['elektrolit', '⚗️', 'Koreksi elektrolit', 'K (oral vs infus) · Na · Ca · Mg', secElektrolit, 'kalium kcl ksr hipokalemia hiperkalemia natrium hiponatremia hipernatremia kalsium magnesium mgso4'],
  ['gizi', '🍽️', 'Gizi & jenis diet', 'kalori · protein · cairan · diet RS', secGizi, 'diet kalori protein nutrisi bbi perkeni ginjal jantung garam']
];
function rHitung() {
  $('chips').innerHTML = '';
  $('q').placeholder = 'Cari kalkulator, mis. "kalium"';
  const q = D.norm(D.st.q || '').trim();
  const list = SEC.filter(s => !q || D.norm(s[2] + ' ' + s[3] + ' ' + s[5]).includes(q));
  const cur = S._sec && SEC.some(s => s[0] === S._sec) ? S._sec : 'infus';
  $('view').innerHTML = `<div class="chips" id="hcTiles">${list.map(s => `<button class="chip${s[0] === cur ? ' on' : ''}" data-hsec="${s[0]}">${s[1]} ${esc(s[2])}</button>`).join('')}</div>${list.length ? '' : '<div class="empty">Tidak ada kalkulator yang cocok.</div>'}
   <div class="card" style="margin-top:10px"><div class="f">
     ${inp('pxU', 'Usia', '', 'mis. 2')}${sel('pxUs', 'Satuan usia', [['th', 'tahun'], ['bl', 'bulan']], 'th')}${sel('pxLP', 'Jenis kelamin', [['L', 'Laki-laki'], ['P', 'Perempuan']], 'L')}${sel('pxF', 'Set infus makro', [['20', '20 tetes/mL'], ['15', '15 tetes/mL']], '20')}
   </div><div class="meta" id="hcPx"></div></div>
   <div class="card" id="hcSec"></div>
   <p class="disc">Kalkulator bantu hitung; keputusan klinis tetap pada dokter. Tiap angka diberi tanda sumber: hijau = dicocokkan, oranye = belum terverifikasi, abu = praktik umum/hitungan turunan. Faktor tetes set infus berbeda antarmerek; lihat kemasan (makro 15 atau 20 tetes/mL, mikro 60).</p>`;
  hitungUlang();
}
function hitungUlang() {
  const box = $('hcSec'); if (!box) return;
  const P = pasien();
  const cur = S._sec && SEC.some(s => s[0] === S._sec) ? S._sec : 'infus';
  const s = SEC.find(x => x[0] === cur);
  $('hcPx').innerHTML = P.w ? `BB <b>${f(P.w, 1)} kg</b> (ubah di kolom atas) · ${P.anak ? 'anak' : 'dewasa'}${P.usiaDiisi ? '' : ' (usia belum diisi)'}` : 'Isi BB di kolom atas.';
  const fokus = document.activeElement && document.activeElement.id, pos = fokus && document.activeElement.selectionStart;
  let isi;
  try {isi = s[4](P)} catch (e) {isi = warn('Periksa isian (nilai tidak valid).'); if (window.console) console.error(e)}
  box.innerHTML = `<h3>${s[1]} ${esc(s[2])}</h3>${isi}`;
  if (fokus) {const el = $(fokus); if (el && el !== document.activeElement) {el.focus(); try {if (pos != null) el.setSelectionRange(pos, pos)} catch (e) {}}}
}

/* ---------- event ---------- */
const view = $('view');
const isHitung = () => D.st.t === 'hitung';
view.addEventListener('input', e => {
  if (!isHitung() || !e.target.dataset.hc) return;
  const el = e.target; S[el.id] = el.type === 'checkbox' ? el.checked : el.value; save();
  if (el.tagName === 'INPUT' && el.type !== 'checkbox') hitungUlang();
});
view.addEventListener('change', e => {
  if (!isHitung() || !e.target.dataset.hc) return;
  const el = e.target; S[el.id] = el.type === 'checkbox' ? el.checked : el.value; save();
  /* isian teks sudah dihitung saat 'input'; jangan render ulang saat 'change' (terjadi ketika pindah ke kolom lain → ketukan ke kolom baru hilang) */
  if (el.tagName === 'SELECT' || el.type === 'checkbox') hitungUlang();
});
view.addEventListener('click', e => {
  if (!isHitung()) return;
  const t = e.target.closest('[data-hsec]');
  if (t) {S._sec = t.dataset.hsec; save(); rHitung(); return}
  const c = e.target.closest('[data-esub]');
  if (c) {S.eSub = c.dataset.esub; save(); hitungUlang()}
});
['bb', 'age'].forEach(id => {const el = $(id); if (el) el.addEventListener(id === 'bb' ? 'input' : 'change', () => {if (isHitung()) hitungUlang()})});

/* ---------- daftar tab & tombol nav ---------- */
D.R.hitung = rHitung;
const nav = document.querySelector('nav');
if (nav && !nav.querySelector('[data-t="hitung"]')) {
  const b = document.createElement('button');
  b.dataset.t = 'hitung';
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M8 8h3M9.5 6.5v3M13 8h3M8 15.5l3 -3M8 12.5l3 3M13 14h3M13 16h3"/></svg>Hitung';
  nav.appendChild(b);
}
const h0 = location.hash.slice(1);
if (h0 === 'hitung' || D.st.t === 'hitung') {D.st.t = 'hitung'; D.render()}
})();
