/* Doktercu Jaga IGD — alat bantu OBGIN (dibuat thread "Lengkapi kasus obgin di IGD", 28 Des 2026).
   Dimuat SESUDAH app.js. Isi:
   1) Tab "obgin" lewat window.DOKTERCU.R.obgin: usia kehamilan/HPL, kalkulator MgSO4, steroid-tokolitik-neuroproteksi,
      shock index, obat yang dihindari saat hamil & menyusui.
   2) KARTU_EKSTRA: tautan ke tab di kartu obgin (slot 'atas') dan panel "menurut pedoman" di 4 kartu prioritas (slot 'tatalaksana').
   Status tiap angka: ok = dicocokkan ke sumber yang dibuka (hijau), uv = belum terverifikasi (oranye), pr = hitungan turunan/praktik (abu). */
(function () {
'use strict';
const D = window.DOKTERCU;
if (!D) return;
const esc = D.esc, $ = D.$;

const SRC = {
  PNPK: 'PNPK Tata Laksana Hipertensi dalam Kehamilan, KMK HK.01.07/MENKES/701/2026 (ditetapkan 6 Jul 2026)',
  WHO22: 'WHO recommendations on antenatal corticosteroids for improving preterm birth outcomes (2022), rek. 1.0, 1.5, 1.9, 1.10',
  WHOT: 'WHO recommendation on tocolytic therapy (29 Sep 2022), lewat ringkasan Lancet Glob Health 2022 (PMC9681658)',
  WHOMG: 'WHO 2015 recommendations on interventions to improve preterm birth outcomes (MgSO4 neuroproteksi <32 minggu): belum dibuka langsung',
  NHS: 'NHS Lanarkshire: Magnesium sulphate for neuroprotection of the pre-term fetus (v4, Mar 2026)',
  MSDP: 'MSD Manual Preterm Labor (Jul 2024)',
  WHOPPH: 'WHO/FIGO/ICM Consolidated guidelines on PPH (Okt 2025)',
  AHA: 'AHA 2025 Algorithm: Cardiac Arrest in Pregnancy',
  AAFP: 'AAFP Trauma in Pregnancy (2014)',
  MSDH: 'MSD Manual Professional, tabel Safety of Selected Drugs in Pregnancy',
  MSDL: 'MSD Manual Professional, tabel Some Medications Contraindicated for Breastfeeding Mothers (berdasar AAP, Sachs 2013)',
  FORNAS: 'Fornas 2026 (KMK HK.01.07/MENKES/1451/2026): MgSO4 inj 20% & 40%; kalsium glukonat inj 10%; nikardipin inj 1 mg/mL (hanya untuk hipertensi berat yang dirawat); metildopa tab 250 mg (untuk hipertensi pada wanita hamil); labetalol & hidralazin tidak tercantum',
  NATHAN: 'Nathan dkk. 2015 (shock index obstetri >0,9), seperti di kartu HPP',
  MSDAPH: 'MSD Manual Placenta Previa / Placental Abruption (Mar 2024)',
  MSDRU: 'MSD Manual Uterine Rupture (Jan 2024, upd. Feb 2025)',
  NAEG: 'Aturan Naegele: HPL = HPHT + 280 hari (praktik standar)',
  HIT: 'Hitungan turunan dari dosis di atas'
};
const TAG = {ok: ['t-ok', '✓ dicocokkan'], uv: ['t-uv', 'belum terverifikasi'], pr: ['', 'hitungan/praktik']};
function tag(s) {const t = TAG[s] || TAG.uv; return `<span class="tag ${t[0]}"${s === 'pr' ? ' style="background:var(--line);color:var(--ink)"' : ''}>${t[1]}</span>`}
function src(k, s) {return `<div class="src">${tag(s)} ${esc(SRC[k] || k)}</div>`}
const f = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('id-ID');
function tbl(rows) {return `<table class="pjt">${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`}
function warn(t) {return `<div class="ver">${t}</div>`}

/* ================= STATE ================= */
const KEY = 'dc_obgin';
let S = {};
try {S = JSON.parse(localStorage.getItem(KEY) || '{}')} catch (e) {S = {}}
const save = () => {try {localStorage.setItem(KEY, JSON.stringify(S))} catch (e) {}};
const val = (id, d) => (S[id] != null && S[id] !== '' ? S[id] : d);

/* ================= RUMUS MURNI ================= */
const DAY = 864e5;
function parseTgl(s) {if (!s) return null; const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return null; return Date.UTC(+m[1], +m[2] - 1, +m[3])}
function hariIni() {const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())}
function fmtTgl(t) {return new Date(t).toLocaleDateString('id-ID', {timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'})}
/* usia kehamilan (hari) per hari ini dari HPHT, atau dari USG (tanggal USG + UK saat USG) */
function ukHari({hpht, tUsg, mUsg, hUsg}, today) {
  if (tUsg != null && mUsg != null) return Math.round((today - tUsg) / DAY) + mUsg * 7 + (hUsg || 0);
  if (hpht != null) return Math.round((today - hpht) / DAY);
  return null;
}
function mgso4(c /* g per mL */, fTetes) {
  const vLoad = 4 / c, vRum = 6 / c, vIM = 5 / c, vUlang = 2 / c;
  return {
    vLoad, mlMenitLoad: (100 + vLoad) / 20, tpmLoad: (100 + vLoad) / 20 * fTetes,
    vRum, mlJamRum: (500 + vRum) / 6, tpmRum: (500 + vRum) / 6 * fTetes / 60,
    spJam: 1 / c, vIM, vUlang
  };
}
window.OBGIN_CALC = {ukHari, mgso4};

/* ================= BAGIAN TAB ================= */
function inp(id, label, d, ph, type) {return `<div><label for="${id}">${esc(label)}</label><input id="${id}" data-og="1" ${type ? `type="${type}"` : 'inputmode="decimal"'} value="${esc(val(id, d))}" placeholder="${esc(ph || '')}"></div>`}
function sel(id, label, opts, d) {const v = val(id, d); return `<div><label for="${id}">${esc(label)}</label><select id="${id}" data-og="1">${opts.map(([k, t]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`}
const num = s => {const n = parseFloat(String(s).replace(',', '.')); return isNaN(n) ? null : n};

function secUK() {
  return `<div class="f">${inp('ogHpht', 'HPHT (hari pertama haid terakhir)', '', '', 'date')}</div>
  <div class="meta" style="margin:6px 0 2px">Atau dari USG (lebih tepat bila HPHT ragu): tanggal USG dan usia kehamilan saat USG</div>
  <div class="f">${inp('ogTUsg', 'Tanggal USG', '', '', 'date')}${inp('ogMUsg', 'UK saat USG (minggu)', '', 'mis. 12')}${inp('ogHUsg', '+ hari', '', '0–6')}</div>
  <div class="out" id="ogUKo"></div>`;
}
function hitUK() {
  const o = $('ogUKo'); if (!o) return;
  const hpht = parseTgl(S.ogHpht), tUsg = parseTgl(S.ogTUsg), mUsg = num(S.ogMUsg), hUsg = num(S.ogHUsg) || 0;
  const pakaiUsg = tUsg != null && mUsg != null;
  const today = hariIni();
  const h = ukHari({hpht, tUsg: pakaiUsg ? tUsg : null, mUsg: pakaiUsg ? mUsg : null, hUsg}, today);
  if (h == null) {o.innerHTML = 'Isi HPHT, atau tanggal USG + usia kehamilan saat USG.'; return}
  if (h < 0 || h > 45 * 7) {o.innerHTML = 'Tanggal tidak masuk akal (usia kehamilan di luar 0–45 minggu). Periksa isian.'; return}
  const m = Math.floor(h / 7), d = h % 7, hpl = today + (280 - h) * DAY;
  const tri = m < 14 ? 'trimester 1' : m < 28 ? 'trimester 2' : 'trimester 3';
  const L = [];
  if (m < 20) L.push(['Perdarahan <20 minggu', 'pikirkan abortus, KET, mola (lihat kartu masing-masing)', 'pr']);
  if (m >= 20) L.push(['Fundus ±setinggi pusar (≥20 minggu)', 'saat RJP/trauma: geser uterus ke kiri; henti jantung tanpa ROSC → siapkan SC perimortem, bayi lahir dalam 5 menit', 'ok', 'AHA']);
  if (h >= 24 * 7 && h <= 34 * 7) L.push(['24–34 minggu', 'kortikosteroid antenatal bila persalinan prematur sangat mungkin dalam 7 hari (WHO 2022; PNPK 2026: <34 minggu) + tokolitik nifedipin untuk memberi waktu steroid bekerja', 'ok', 'WHO22']);
  if (h >= 24 * 7 && h < 30 * 7) L.push(['24+0 s/d 29+6 minggu', 'MgSO4 neuroproteksi janin bila lahir diperkirakan dalam 24 jam (NHS 2026)', 'ok', 'NHS']);
  if (h >= 24 * 7 && h < 32 * 7) L.push(['<32 minggu', 'MgSO4 neuroproteksi menurut WHO/ACOG (batas lebih longgar dari NHS)', 'uv', 'WHOMG']);
  if (h > 34 * 7 && h < 37 * 7) L.push(['34+0 s/d 36+6 minggu', 'WHO 2022: kortikosteroid TIDAK direkomendasikan untuk SC terencana; PNPK 2026: dosis tunggal dapat dipertimbangkan pada hipertensi dengan risiko lahir dalam 7 hari', 'ok', 'WHO22']);
  if (m >= 37) L.push(['≥37 minggu (aterm)', 'preeklampsia tanpa gejala berat: persalinan direkomendasikan (PNPK 2026)', 'ok', 'PNPK']);
  o.innerHTML = `Usia kehamilan hari ini: <b style="font-size:18px">${m} minggu ${d} hari</b> (${tri})<br>HPL: <b>${fmtTgl(hpl)}</b> ${pakaiUsg ? '(dari USG)' : '(dari HPHT)'}
   ${tbl(L.map(x => [`<b>${esc(x[0])}</b>`, `${esc(x[1])}${x[3] ? `<div class="src">${tag(x[2])} ${esc(SRC[x[3]])}</div>` : ''}`]))}
   ${src('NAEG', 'pr')}${pakaiUsg && hpht != null ? `<div class="meta">Dari HPHT: ${Math.floor(ukHari({hpht}, today) / 7)} minggu ${ukHari({hpht}, today) % 7} hari. Bila beda jauh, umumnya USG trimester 1 lebih dipercaya (cocokkan dengan Sp.OG).</div>` : ''}`;
}

function secMg() {
  return `<div class="f">${sel('ogMgC', 'Sediaan MgSO4 (Fornas 2026)', [['0.2', 'MgSO4 20% (0,2 g/mL)'], ['0.4', 'MgSO4 40% (0,4 g/mL)']], '0.4')}${sel('ogTetes', 'Set infus makro', [['20', '20 tetes/mL'], ['15', '15 tetes/mL']], '20')}</div>
  <div id="ogMgo"></div>`;
}
function hitMg() {
  const o = $('ogMgo'); if (!o) return;
  const c = num(val('ogMgC', '0.4')) || 0.4, ft = num(val('ogTetes', '20')) || 20, p = c === 0.2 ? '20%' : '40%';
  const r = mgso4(c, ft);
  o.innerHTML = `<div class="fh">Preeklampsia berat / eklampsia (PNPK 2026)</div>
  ${tbl([
    ['<b>Loading</b>', `4 g IV dalam 100 mL NaCl 0,9% habis 20 menit<br>= <b>${f(r.vLoad)} mL MgSO4 ${p}</b> + 100 mL NaCl → ${f(r.mlMenitLoad)} mL/menit ≈ <b>${f(r.tpmLoad, 0)} tetes/menit</b> (makro ${ft})`],
    ['<b>Rumatan IV</b>', `1 g/jam dalam 500 mL NaCl 0,9% (PNPK: 28 tetes/menit)<br>= <b>${f(r.vRum)} mL MgSO4 ${p}</b> (6 g) dalam 500 mL → ${f(r.mlJamRum, 0)} mL/jam ≈ <b>${f(r.tpmRum, 0)} tetes/menit</b>, habis 6 jam lalu ganti`],
    ['Rumatan pompa', `1 g/jam = <b>${f(r.spJam, 2)} mL/jam</b> MgSO4 ${p} tanpa pengenceran (hitungan turunan; ikuti protokol RS)`],
    ['<b>Rumatan IM</b> (bila akses IV sulit)', `5 g IM ke SATU bokong tiap 4 jam = <b>${f(r.vIM)} mL MgSO4 ${p}</b>${c === 0.2 ? ' (volume besar: untuk IM lebih praktis 40%)' : ''}`],
    ['<b>Kejang berulang</b>', `2 g IV pelan 5–10 menit = <b>${f(r.vUlang)} mL MgSO4 ${p}</b> (PNPK menulis 2 g sediaan 20% = 10 mL)`],
    ['Lama', 'Sampai 24 jam pascasalin atau 24 jam setelah kejang terakhir, mana yang lebih akhir'],
    ['Indikasi', 'Hanya preeklampsia dengan gejala berat atau impending eklampsia; eklampsia: mulai MgSO4 tanpa menunggu lab']
  ])}
  ${src('PNPK', 'ok')}<div class="src">${tag('pr')} Volume mL, mL/jam, dan tetes/menit: ${esc(SRC.HIT)}</div>
  <div class="fh">Pantau toksisitas — dua acuan (tampil keduanya)</div>
  ${tbl([
    ['<b>PNPK 2026</b> (tanda toksik, hentikan/kurangi & evaluasi)', 'RR <12/menit selama 15 menit; SpO2 <94% selama 15 menit; urin <30 mL/jam selama 4 jam; refleks patela menurun/hilang'],
    ['<b>Syarat lanjut di kartu lama</b> (WHO 2011/POGI 2016)', 'Refleks patela +, RR ≥16/menit, urin ≥30 mL/jam (WHO: ≥100 mL/4 jam)'],
    ['<b>Antidot</b>', '<b>Kalsium glukonas 10% 10 mL (1 g) IV perlahan 10 menit</b>; henti napas: ventilasi']
  ])}
  ${src('PNPK', 'ok')}<div class="src">${tag('uv')} Syarat lama: WHO 2011 / POGI 2016 (seperti di kartu Preeklampsia berat, belum dibuka ulang)</div>
  <div class="fh">Neuroproteksi janin (persalinan prematur)</div>
  ${tbl([
    ['Usia kehamilan', 'NHS 2026: 24+0 s/d 29+6 minggu · WHO/ACOG: <32 minggu'],
    ['Dosis', `Loading 4 g IV dalam 15 menit (= <b>${f(r.vLoad)} mL ${p}</b>), lalu 1 g/jam maksimal 24 jam atau sampai lahir`],
    ['Pantau', 'RR/SpO2/TD tiap 15 menit, refleks tiap 4 jam, urin ≥100 mL/4 jam; RR <12 → hentikan']
  ])}
  ${src('NHS', 'ok')}${src('WHOMG', 'uv')}${src('FORNAS', 'ok')}`;
}

function secSteroid() {
  return `<div class="fh">Kortikosteroid pematangan paru</div>
  ${tbl([
    ['<b>PNPK HDK 2026</b>', '<34 minggu, rencana lahir dalam 7 hari: deksametason 2×6 mg selama 48 jam ATAU betametason 1×12 mg selama 48 jam (tulisan asli; maknanya deksametason 6 mg IM tiap 12 jam × 4 dan betametason 12 mg IM tiap 24 jam × 2, sama-sama total 24 mg). Ulang 1 kali boleh setelah 7 hari bila masih ekspektatif'],
    ['<b>WHO 2022</b>', '24+0 s/d 34+0 minggu bila: usia kehamilan dapat dinilai akurat, persalinan prematur sangat mungkin dalam 7 hari, tidak ada tanda infeksi ibu, persalinan prematur dapat ditangani dengan aman, dan perawatan bayi prematur memadai (resusitasi, PMK, termal, minum, infeksi, CPAP). Deksametason atau betametason IM total 24 mg dalam dosis terbagi. Satu kali ulangan bila ≥7 hari setelah kursus pertama dan masih berisiko lahir dalam 7 hari'],
    ['<b>MSD 2024</b> (kartu)', 'Betametason 12 mg IM tiap 24 jam × 2, atau deksametason 6 mg IM tiap 12 jam × 4, pada 24–34 minggu']
  ])}
  ${src('PNPK', 'ok')}${src('WHO22', 'ok')}${src('MSDP', 'ok')}
  <div class="fh">Tokolitik</div>
  <p>WHO 2022: tokolitik dipakai untuk menunda persalinan 48 jam (sampai 7 hari) agar steroid bekerja; nifedipin, antagonis reseptor oksitosin, dan donor NO punya profil manfaat-risiko terbaik. Dosis nifedipin tokolitik: lihat tab Obat (Nifedipin › Tokolisis). Jangan bersamaan dengan MgSO4 atau salbutamol IV; kontraindikasi hipotensi dan penyakit jantung.</p>
  ${src('WHOT', 'ok')}
  <div class="fh">Profilaksis GBS & lain-lain</div>
  <p>Profilaksis GBS (ampisilin 2 g IV lalu 1 g tiap 4 jam), atasi penyebab (ISK/pielonefritis), dan konsul Sp.OG; rujuk in utero ke RS dengan NICU bila prematur jauh. Detail di kartu Persalinan preterm.</p>${src('MSDP', 'ok')}`;
}

function secSI() {
  return `<div class="f">${inp('ogHR', 'Nadi (x/menit)', '', 'mis. 110')}${inp('ogSBP', 'TD sistolik (mmHg)', '', 'mis. 100')}</div><div class="out" id="ogSIo"></div>`;
}
function hitSI() {
  const o = $('ogSIo'); if (!o) return;
  const hr = num(S.ogHR), sb = num(S.ogSBP);
  if (!hr || !sb) {o.innerHTML = 'Isi nadi dan TD sistolik. Pada HPP, perkiraan darah hilang sering terlalu rendah; shock index membantu mengenali syok lebih awal.'; return}
  const si = hr / sb;
  o.innerHTML = `Shock index = <b style="font-size:18px">${f(si, 2)}</b> · ${si > 0.9 ? '<b style="color:var(--red)">>0,9: waspada perdarahan bermakna, siapkan darah, panggil bantuan</b>' : '≤0,9'}${si >= 1.4 ? '<br><b style="color:var(--red)">≥1,4: butuh intervensi segera (transfusi, kendali sumber perdarahan)</b>' : ''}
   <div class="src">${tag('ok')} ${esc(SRC.NATHAN)}</div><div class="src">${tag('uv')} Ambang ≥1,4 (Nathan 2015 / literatur shock index obstetri): belum dibuka langsung</div>`;
}

const HAMIL = [
  ['ACE inhibitor (kaptopril, lisinopril, dll.)', 'Trimester 2–3: kelainan & gagal ginjal janin, oligohidramnion'],
  ['Warfarin', 'Trimester 1: sindrom warfarin janin (kontraindikasi); trimester 2–3: kelainan mata/otak, perdarahan. Pilihan saat hamil: heparin/LMWH'],
  ['Valproat, fenitoin, karbamazepin, fenobarbital', 'Malformasi kongenital (valproat: defek tabung saraf, jantung, wajah, anggota gerak); penyakit perdarahan neonatus'],
  ['Isotretinoin', 'Teratogen kuat: kontraindikasi'],
  ['Metotreksat & sitostatika', 'Malformasi (metotreksat kontraindikasi kecuali untuk KET)'],
  ['Tetrasiklin (termasuk doksisiklin)', 'Gangguan pertumbuhan tulang, hipoplasia enamel, gigi berubah warna'],
  ['Aminoglikosida (streptomisin, gentamisin)', 'Ototoksik pada janin; gentamisin tetap dipakai pada korioamnionitis/endometritis karena manfaat > risiko (ACOG)'],
  ['Kloramfenikol', 'Gray baby syndrome; hemolisis pada G6PD'],
  ['Fluorokuinolon (siprofloksasin, levofloksasin)', 'Kemungkinan artralgia; risiko muskuloskeletal teoritis'],
  ['Sulfonamid (kotrimoksazol)', 'Setelah ±34 minggu: ikterus/kernikterus neonatus; hemolisis G6PD'],
  ['Trimetoprim', 'Trimester 1: defek tabung saraf (antagonis folat)'],
  ['Nitrofurantoin', 'Hindari trimester 1 dan menjelang persalinan; hemolisis G6PD'],
  ['OAINS (ibuprofen, asam mefenamat, ketorolak, natrium diklofenak); aspirin dosis tinggi', 'Oligohidramnion (mulai trimester 2), penutupan duktus arteriosus prematur, perdarahan. Aspirin dosis rendah 81–160 mg tidak teratogenik bermakna'],
  ['Litium', 'Trimester 1: kelainan jantung; kemudian hipotonia, hipotiroid, DI nefrogenik pada bayi'],
  ['Metimazol (tiamazol)', 'Kontraindikasi trimester 1 (aplasia kutis, goiter janin); PTU: hepatotoksik ibu'],
  ['Iodium radioaktif', 'Kontraindikasi mutlak (merusak tiroid janin)'],
  ['Benzodiazepin, opioid (dekat persalinan)', 'Depresi napas/sindrom putus obat neonatus'],
  ['Metoklopramid (akhir kehamilan)', 'Gejala ekstrapiramidal/methemoglobinemia neonatus bila diberikan dekat persalinan'],
  ['Ondansetron (trimester 1)', 'Kemungkinan kelainan jantung (bukti lemah)'],
  ['Tiazid; atenolol/propranolol', 'Tiazid: perfusi plasenta turun, gangguan elektrolit neonatus. Penyekat beta nonselektif/atenolol: bradikardia, hipoglikemia, PJT'],
  ['Spironolakton', 'Kemungkinan feminisasi janin laki-laki'],
  ['Flukonazol dosis tinggi', '>400 mg/hari sepanjang trimester 1: malformasi'],
  ['Vaksin hidup (MMR, varisela, polio oral, demam kuning)', 'Kontraindikasi saat hamil'],
  ['Vitamin A dosis tinggi', '>10.000 IU/hari di awal kehamilan: malformasi'],
  ['Pseudoefedrin', 'Vasokonstriksi plasenta, kemungkinan gastroskisis'],
  ['Kortikosteroid (trimester 1)', 'Kemungkinan celah bibir; steroid pematangan paru tetap diberikan sesuai indikasi']
];
const HAMIL_UV = [
  ['Misoprostol, metilergometrin, oksitosin', 'Uterotonika: jangan diberikan sebelum janin lahir kecuali untuk induksi/terminasi oleh Sp.OG. Metilergometrin kontraindikasi pada hipertensi/preeklampsia (lihat tab Obat)'],
  ['Statin', 'Umumnya dihentikan saat hamil'],
  ['ARB (losartan, valsartan, dll.)', 'Efek pada ginjal janin seperti ACE inhibitor']
];
const SUSUI = [
  ['Sitostatika (siklofosfamid, siklosporin, doksorubisin, metotreksat)', 'Supresi imun/neutropenia bayi'],
  ['Amiodaron', 'Hipotiroid bayi'],
  ['Kloramfenikol', 'Supresi sumsum tulang (risiko teoritis)'],
  ['Metronidazol/tinidazol dosis tunggal 2 g', 'Hentikan menyusui 12–24 jam setelah dosis'],
  ['Litium', 'Kadar bayi ⅓–½ kadar ibu'],
  ['Fenobarbital, primidon', 'Sedasi, sulit menyusu'],
  ['Ergotamin', 'Muntah, diare, kejang'],
  ['Bromokriptin', 'Menekan produksi ASI'],
  ['Atenolol, asebutolol', 'Hipotensi, bradikardia bayi'],
  ['Aspirin dosis tinggi jangka panjang', 'Asidosis; hemolisis pada bayi G6PD <1 bulan'],
  ['Iodida', 'Goiter bayi'],
  ['Sulfonamid, nitrofurantoin, sulfasalazin', 'Hati-hati pada bayi ikterik, prematur, atau G6PD (hemolisis); sulfasalazin: diare berdarah'],
  ['Benzodiazepin, antidepresan, antipsikotik', 'Efek tidak jelas pada saraf bayi (fluoksetin: rewel, sulit tidur, BB naik lambat)'],
  ['Kortikosteroid dosis tinggi berminggu-minggu', 'Gangguan pertumbuhan'],
  ['Estradiol', 'Perdarahan lucut'],
  ['Alkohol, rokok, amfetamin, kokain, heroin', 'Hindari']
];
function secObat() {
  const tb = L => tbl(L.map(x => [`<b>${esc(x[0])}</b>`, esc(x[1])]));
  return `<div class="fh">Saat hamil: hindari atau pertimbangkan risiko</div>${tb(HAMIL)}${src('MSDH', 'ok')}
  <div class="fh">Catatan tambahan IGD</div>${tb(HAMIL_UV)}<div class="src">${tag('uv')} Ringkasan Claude dari label obat & pengetahuan umum; belum dicocokkan ke satu sumber</div>
  <div class="fh">Saat menyusui: dihindari atau perlu hati-hati</div>${tb(SUSUI)}${src('MSDL', 'ok')}
  <p class="meta">Daftar ini tidak lengkap. Sebagian besar obat lain aman untuk menyusui; cek LactMed (NIH) untuk obat spesifik. Heparin tidak keluar di ASI.</p>`;
}

const SEC = [
  ['uk', '🗓️', 'Usia kehamilan & HPL', 'HPHT atau USG → minggu+hari, HPL, apa yang berlaku', secUK, hitUK],
  ['mg', '💉', 'MgSO4', 'loading, rumatan, IM, kejang ulang, toksisitas, neuroproteksi', secMg, hitMg],
  ['st', '🫁', 'Steroid · tokolitik', 'PNPK 2026 vs WHO 2022 vs MSD', secSteroid, null],
  ['si', '🩸', 'Shock index (HPP)', 'nadi / sistolik', secSI, hitSI],
  ['ob', '⚠️', 'Obat hamil & menyusui', 'yang dihindari + alasannya', secObat, null]
];
function rObgin() {
  $('chips').innerHTML = '';
  $('q').placeholder = 'Cari alat obgin, mis. "MgSO4"';
  const q = D.norm(D.st.q || '').trim();
  const list = SEC.filter(s => !q || D.norm(s[2] + ' ' + s[3]).includes(q));
  const cur = SEC.some(s => s[0] === S._sec) ? S._sec : 'uk';
  const s = SEC.find(x => x[0] === cur);
  $('view').innerHTML = `<div class="tiles">${list.map(x => `<button class="tile" data-ogsec="${x[0]}"${x[0] === cur ? ' style="border-color:var(--teal);box-shadow:0 0 0 2px var(--teal) inset"' : ''}><span class="ti">${x[1]}</span><span><b>${esc(x[2])}</b><small>${esc(x[3])}</small></span></button>`).join('')}</div>
   <div class="card" style="margin-top:10px"><h3>${s[1]} ${esc(s[2])}</h3>${s[4]()}</div>
   <p class="disc">Alat bantu obgin untuk dokter jaga IGD; keputusan tetap bersama Sp.OG. Hijau = dicocokkan ke sumber yang tertulis, oranye = belum terverifikasi, abu = hitungan turunan.</p>`;
  if (s[5]) s[5]();
}
function hitungSemua() {[hitUK, hitMg, hitSI].forEach(fn => fn())}

/* ---------- event ---------- */
const view = $('view');
const aktif = () => D.st.t === 'obgin';
view.addEventListener('input', e => {
  if (!aktif() || !e.target.dataset.og) return;
  S[e.target.id] = e.target.value; save();
  if (e.target.tagName === 'INPUT') hitungSemua();
});
view.addEventListener('change', e => {
  if (!aktif() || !e.target.dataset.og) return;
  S[e.target.id] = e.target.value; save(); hitungSemua();
});
view.addEventListener('click', e => {
  if (!aktif()) return;
  const t = e.target.closest('[data-ogsec]');
  if (t) {S._sec = t.dataset.ogsec; save(); rObgin()}
});
D.R.obgin = rObgin;
if (location.hash.slice(1) === 'obgin' || D.st.t === 'obgin') {D.st.t = 'obgin'; D.render()}

/* ================= PANEL DI KARTU PENYAKIT ================= */
const OBG = /Reproduksi/;
const OBG_N = /hamil|partus|persalinan|preterm|eklamp|HELLP|abortus|ektopik|plasenta|pascapersalinan|antepartum|tali pusat|hiperemesis|ketuban|distosia|inversio|mola|malpresentasi|ruptur uteri|emboli air|korioamnion|jalan lahir|antenatal/i;
const isObg = p => OBG_N.test(p.n) || (OBG.test(p.s || '') && /uterus|uteri|nifas/i.test(p.n));
const EK = window.KARTU_EKSTRA = window.KARTU_EKSTRA || [];
EK.push({id: 'obgin-alat', slot: 'atas', urut: 30, mentah: true,
  render: p => isObg(p) ? `<a class="tile" href="#obgin" style="text-decoration:none;color:inherit;margin:8px 0"><span class="ti">🤰</span><span><b>Alat obgin</b><small>Usia kehamilan/HPL · kalkulator MgSO4 · steroid & tokolitik · shock index · obat hamil & menyusui</small></span><span class="chev">›</span></a>` : ''});

const PANEL = {
  'Preeklampsia berat, eklampsia & sindrom HELLP': () => `
   <div class="fh">Kriteria (PNPK 2026)</div>
   <p>Preeklampsia: hipertensi + proteinuria, atau hipertensi baru setelah 20 minggu + satu tanda organ (trombosit <100.000/µL, kreatinin >1,1 mg/dL atau naik 2x, SGOT/SGPT >40 IU/L, edema paru, gejala neurologis). <b>Gejala berat</b>: sistolik ≥160 atau diastolik ≥110 pada dua pemeriksaan berjarak minimal 4 jam, atau tanda organ di atas. (Untuk memulai antihipertensi akut, jangan menunggu 4 jam: TD ≥160/110 kehamilan = kegawatan.)</p>
   <div class="fh">MgSO4 (PNPK 2026)</div>
   <p>Loading 4 g IV dalam 100 mL NaCl 0,9% selama 20 menit; rumatan 1 g/jam dalam 500 mL NaCl 0,9% (28 tetes/menit) atau 5 g IM ke satu bokong tiap 4 jam; sampai 24 jam pascasalin/kejang terakhir. Kejang berulang: 2 g IV 5–10 menit. Toksik bila RR <12, SpO2 <94% (15 menit), urin <30 mL/jam (4 jam), refleks hilang → kalsium glukonas 1 g (10 mL) IV pelan 10 menit. Hitungan mL dan tetes: tab Alat obgin.</p>
   <div class="fh">Antihipertensi akut (PNPK 2026)</div>
   ${tbl([
     ['Nifedipin kerja cepat (oral)', '10–20 mg, ulang/titrasi tiap 20–30 menit sesuai protokol; jangan sublingual'],
     ['Nikardipin IV (pompa)', '5 mg/jam, naikkan 2,5 mg/jam tiap 15–30 menit (Fornas: inj 1 mg/mL, untuk hipertensi berat yang dirawat)'],
     ['Labetalol IV', '20 mg, lalu 40–80 mg tiap 10–15 menit (maks 300 mg) — tidak tercantum di Fornas 2026'],
     ['Hidralazin IV', '5–10 mg pelan, ulang tiap 20–30 menit — tidak tercantum di Fornas 2026'],
     ['Target', 'PNPK 2026 (eklampsia): akut <160/110. Kartu ini (ACOG/Safe Motherhood) menulis 140–150/90–100. Keduanya ditampilkan; hindari penurunan terlalu cepat']
   ])}
   <div class="fh">Eklampsia: 0–10 menit pertama (PNPK 2026)</div>
   <ol><li>Miring kiri, jangan menahan gerakan kejang dengan paksa, lindungi dari trauma</li><li>Jalan napas, O2, dua akses IV besar, cek gula darah</li><li>MgSO4 tanpa menunggu hasil lab</li><li>Kejang refrakter: benzodiazepin (diazepam 5–10 mg IV, lorazepam 4 mg IV, atau midazolam titrasi), lalu levetirasetam/fenitoin, pertimbangkan ICU</li><li>Stabilkan dulu, lalu persalinan; eklampsia sendiri bukan indikasi SC</li></ol>
   <div class="fh">HELLP (PNPK 2026)</div>
   ${tbl([
     ['Mississippi', 'Lengkap: trombosit <100.000/µL + SGOT ≥70 IU/L + LDH ≥600 IU/L atau bilirubin total ≥1,2 mg/dL; parsial = 1–2 kriteria'],
     ['Tennessee', 'Kelas I trombosit ≤50.000; II 50.000–100.000 (SGOT/SGPT ≥70, LDH ≥600); III 100.000–150.000 (SGOT/SGPT ≥40, LDH ≥600)'],
     ['Transfusi', 'Trombosit bila <20.000/µL, atau <50.000/µL dengan perdarahan aktif; PRC bila Hb <7 g/dL; FFP bila DIC'],
     ['Steroid', 'Deksametason 10 mg IV tiap 12 jam (maks 48 jam) boleh dipertimbangkan bila trombosit <50.000 atau sebelum operasi, tetapi PNPK juga menyatakan tidak direkomendasikan khusus (bukti lemah)'],
     ['Persalinan', '≥34 minggu dengan perburukan ibu/janin: terminasi segera; <34 minggu: konservatif dengan steroid bisa dipertimbangkan, terminasi bila memburuk dalam 48 jam']
   ])}
   <div class="fh">Indikasi terminasi (PNPK 2026)</div>
   <p>TD sulit dikendalikan dengan ≥3 antihipertensi, SpO2 ibu <90%, perburukan hati/ginjal/hemolisis/trombosit progresif, gejala neurologis menetap (nyeri kepala hebat, skotoma, kejang), aliran diastolik a. umbilikalis absen/terbalik, CTG buruk, atau janin mati.</p>
   ${src('PNPK', 'ok')}${src('FORNAS', 'ok')}`,
  'Persalinan preterm (partus prematurus iminens)': () => `${secSteroid()}<div class="meta" style="margin-top:6px">MgSO4 neuroproteksi (mL dan tetes): buka tab Alat obgin › MgSO4.</div>`,
  'Perdarahan antepartum (plasenta previa, solusio plasenta)': () => `
   ${tbl([
     ['', '<b>Plasenta previa</b>', '<b>Solusio plasenta</b>', '<b>Ruptur uteri</b>'],
     ['Nyeri', 'Tanpa nyeri', 'Nyeri, uterus tegang seperti papan', 'Nyeri hebat/menetap, kontraksi tiba-tiba berhenti'],
     ['Darah', 'Merah segar, tampak', 'Bisa tersembunyi: syok tidak sebanding darah tampak', 'Pervaginam bisa sedikit; syok'],
     ['Janin', 'DJJ biasanya baik', 'Gawat janin sering', 'Bradikardia/deselerasi variabel, bagian terendah naik'],
     ['Faktor risiko', 'Bekas SC, multipara, gemeli', 'Hipertensi/preeklampsia, trauma, merokok', 'Bekas SC/miomektomi, oksitosin berlebih, partus macet'],
     ['Penunjang', 'USG lokasi plasenta (jangan VT)', 'USG normal tidak menyingkirkan; fibrinogen, koagulasi', 'Jangan menunda operasi']
   ])}
   ${src('MSDAPH', 'ok')}${src('MSDRU', 'ok')}
   <p class="meta">Bila <34 minggu dan ibu stabil: steroid; <32 minggu: MgSO4 neuroproteksi; Rh negatif: anti-D. Lihat tab Alat obgin.</p>`,
  'Perdarahan pascapersalinan (atonia/hipotonia uteri, retensio plasenta)': () => `
   ${tbl([
     ['Kenali', 'Perdarahan ≥500 mL, atau ≥300 mL dengan tanda vital abnormal (WHO 2025); hitung shock index (tab Alat obgin)'],
     ['Tone (±70–80%)', 'Masase + oksitosin + asam traneksamat 1 g IV dalam 10 menit (≤3 jam; ulang 1 g bila masih berdarah setelah 30 menit) → uterotonika tambahan → kompresi bimanual/aorta → tampon balon'],
     ['Trauma', 'Uterus keras tetapi tetap berdarah: inspeksi serviks/vagina/perineum, cari hematoma, pikirkan ruptur uteri/inversio (kartu Robekan jalan lahir, Ruptur uteri, Inversio uteri)'],
     ['Tissue', 'Plasenta tidak lengkap/retensio: plasenta manual (bila kompeten), konsul Sp.OG'],
     ['Thrombin', 'Darah tidak membeku: uji bekuan, fibrinogen; pikirkan solusio, HELLP, emboli air ketuban; transfusi komponen']
   ])}
   ${src('WHOPPH', 'ok')}
   <div class="fh">WHO 2025 vs PNPK Indonesia 2017 (tampil keduanya)</div>
   ${tbl([
     ['', '<b>WHO/FIGO/ICM 2025</b>', '<b>PNPK KMK 91/2017</b>'],
     ['Definisi', '≥500 mL, atau ≥300 mL dengan tanda vital abnormal', '>500 mL pervaginam atau >1000 mL pada SC; minor 500–1000, mayor >1000 (sedang 1000–2000, berat >2000)'],
     ['Langkah', 'Paket MOTIVE (masase, oksitosik, asam traneksamat, cairan IV, periksa jalan lahir, eskalasi)', 'HAEMOSTASIS: minta bantuan, nilai & resusitasi (RIMOT, abocath 14–16G 2 jalur), tentukan etiologi, masase, oksitosin, ke OK, tamponade, jahitan kompresi, devaskularisasi, histerektomi'],
     ['Oksitosin', '10 IU IV pelan/IM lalu infus (lihat kartu)', 'Infus 40 unit dalam 500 mL NaCl 0,9% 125 mL/jam; awasi kelebihan cairan (efek mirip ADH)'],
     ['Ergometrin', 'Lihat tab Obat', '0,2 mg IM/IV pelan, ulang 0,2 mg setelah 15 menit, lalu tiap 2–4 jam bila perlu; maks 1 mg (5 dosis)/hari; KI preeklampsia, penyakit jantung, hipertensi'],
     ['Misoprostol', '800 mcg sublingual', '800–1000 mcg per rektal bila masih berdarah'],
     ['Asam traneksamat', '1 g IV dalam 10 menit ≤3 jam, ulang 1 g setelah 30 menit', 'Disebut sebagai pilihan, tanpa dosis'],
     ['Transfusi', '—', 'FFP 15 mL/kg (±1 L) tiap 6 unit darah; trombosit dipertahankan >50.000; kriopresipitat bila fibrinogen <1 g/L (DIC)'],
     ['Tamponade', 'Tampon balon', 'Bakri atau kondom kateter (metode Sayeba), isi 300–400 mL']
   ])}
   <div class="src">${tag('ok')} PNPK Tata Laksana Komplikasi Kehamilan, KMK HK.01.07/MENKES/91/2017, Lampiran IV Perdarahan Pascasalin (tatalaksana hal. 131–135)</div>
   <div class="meta">PNPK 2017 lebih lama dari WHO 2025; untuk definisi dan asam traneksamat, WHO 2025 lebih baru. Teks PNPK menulis fibrinogen "<1 gr/dl (10 gr/L)"; angka 1 g/L yang dipakai di sini sesuai kebiasaan, cocokkan dengan protokol RS.</div>`
};
EK.push({id: 'obgin-pedoman', slot: 'tatalaksana', urut: 40, ikon: '📘', judul: 'Menurut pedoman terbaru (PNPK/WHO) & tabel bantu', buka: false,
  render: p => PANEL[p.n] ? PANEL[p.n]() : ''});
})();
