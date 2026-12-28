/* Doktercu Jaga IGD — Tab "EKG": panduan baca EKG sistematis + SKA/STEMI + aritmia + gangguan lain.
   Berkas mandiri, dimuat SESUDAH app.js (lihat FORMAT-TAMBAHAN.md). Semua gambar = SVG SKEMATIK buatan sendiri
   (dibangkitkan dari rumus di bawah, bukan rekaman pasien), jadi bebas lisensi dan jalan offline.
   Tiap butir: [teks, kunci sumber, status] — status 1 = dicocokkan ke sumber primer/pedoman, 2 = sumber sekunder, 0 = belum terverifikasi. */
(() => {
const EKG_DATE = '28 Des 2026';

/* ---------- Sumber ---------- */
const SRC = {
  PNPK: 'PNPK Tata Laksana Sindrom Koroner Akut, KMK HK.01.07/MENKES/876/2026',
  UDMI: 'Fourth Universal Definition of Myocardial Infarction (Thygesen dkk., Circulation/EHJ 2018), Tabel 2–3',
  ESC23: 'ESC Guidelines for the management of ACS 2023 (Byrne dkk.), bagian EKG',
  ACC22: 'ACC Expert Consensus Decision Pathway nyeri dada akut, J Am Coll Cardiol 2022;80:1925–60, Tabel 1',
  AHA25: 'AHA 2025 Adult Advanced Life Support (algoritma bradikardia & takiaritmia dengan nadi)',
  BMJ: 'Meek S, Morris F. ABC of clinical electrocardiography: leads, rate, rhythm, axis. BMJ 2002;324:415–8',
  MECG: 'MSD Manual Professional: Electrocardiography (review Mei 2026)',
  MMI: 'MSD Manual Professional: Acute Myocardial Infarction (review Jul 2026)',
  MAVB: 'MSD Manual Professional: Atrioventricular Block (review Sep 2024)',
  MVT: 'MSD Manual Professional: Ventricular Tachycardia (review Sep 2024)',
  MAF: 'MSD Manual Professional: Atrial Fibrillation (review Sep 2024)',
  MAFL: 'MSD Manual Professional: Atrial Flutter (review Sep 2024)',
  MTDP: 'MSD Manual Professional: Long QT Syndrome & Torsades de Pointes (review Nov 2026)',
  MWPW: 'MSD Manual Professional: Wolff-Parkinson-White Syndrome (review Nov 2026)',
  MPER: 'MSD Manual Professional: Pericarditis (review Apr 2026)',
  MBRU: 'MSD Manual Professional: Brugada Syndrome',
  MHK: 'MSD Manual Professional: Hyperkalemia (review Jun 2025)',
  FORNAS: 'Formularium Nasional 2026 (KMK HK.01.07/MENKES/1451/2026), subkelas 17.5 Trombolitik',
  OBAT: 'Tab Obat aplikasi ini (dosis sudah dicocokkan: AHA 2025, UK Kidney Association 2023)',
  SPS: 'StatPearls: Acute ST-Segment Elevation Myocardial Infarction (keterangan gambar oklusi LAD proksimal)',
  M2: '2 Minute Medicine: STEMI Equivalents (merujuk de Winter dkk. NEJM 2008; de Zwaan dkk. Am Heart J 1982) — sumber sekunder',
};

/* ---------- Mesin gambar EKG skematik ---------- */
const PX = 4;                                   // 1 mm = 4 px; 25 mm/dtk, 10 mm/mV
const g = (t, c, a, s) => a * Math.exp(-0.5 * ((t - c) / s) ** 2);
const NORM = {pa: 0.15, pr: 0.16, qrs: [[0.012, -0.08, 0.005], [0.04, 1.1, 0.010], [0.066, -0.25, 0.008]], qd: 0.09, st: 0, sts: 'flat', ta: 0.3, tp: 0.30, tl: 0.055, tr: 0.035, u: 0, prd: 0, t2: null};
const L12 = {  // morfologi normal tiap sadapan (skematik)
  I: {pa: 0.1, qrs: [[0.015, -0.05, 0.005], [0.04, 0.8, 0.010], [0.065, -0.1, 0.008]], ta: 0.25},
  II: {pa: 0.15, qrs: [[0.015, -0.06, 0.005], [0.04, 1.2, 0.010], [0.066, -0.2, 0.008]], ta: 0.3},
  III: {pa: 0.07, qrs: [[0.04, 0.5, 0.010], [0.066, -0.2, 0.008]], ta: 0.12},
  aVR: {pa: -0.12, qrs: [[0.03, 0.1, 0.006], [0.055, -0.85, 0.012]], ta: -0.22},
  aVL: {pa: 0.05, qrs: [[0.015, -0.08, 0.005], [0.04, 0.45, 0.010], [0.066, -0.15, 0.008]], ta: 0.12},
  aVF: {pa: 0.12, qrs: [[0.04, 0.8, 0.010], [0.066, -0.15, 0.008]], ta: 0.2},
  V1: {pa: 0.08, qrs: [[0.025, 0.2, 0.007], [0.058, -1.0, 0.012]], ta: 0.1},
  V2: {pa: 0.1, qrs: [[0.028, 0.4, 0.008], [0.06, -1.3, 0.012]], ta: 0.4},
  V3: {pa: 0.1, qrs: [[0.035, 0.8, 0.010], [0.064, -0.8, 0.010]], ta: 0.45},
  V4: {pa: 0.1, qrs: [[0.04, 1.4, 0.010], [0.068, -0.5, 0.009]], ta: 0.45},
  V5: {pa: 0.1, qrs: [[0.015, -0.06, 0.005], [0.04, 1.5, 0.010], [0.068, -0.2, 0.008]], ta: 0.35},
  V6: {pa: 0.1, qrs: [[0.015, -0.08, 0.005], [0.04, 1.2, 0.010], [0.066, -0.1, 0.008]], ta: 0.3},
};
/* satu denyut: q0 = awal QRS (dtk); o = templat; noP = tanpa gelombang P */
function beat(t, q0, o, noP) {
  o = Object.assign({}, NORM, o);
  let v = 0;
  if (!noP && o.pa) v += g(t, q0 - o.pr + 0.05, o.pa, 0.022);
  if (o.prd && t > q0 - o.pr + 0.1 && t < q0) v += o.prd * Math.min(1, (t - (q0 - o.pr + 0.1)) / 0.02, (q0 - t) / 0.01);
  if (o.dl) v += o.dl * Math.max(0, Math.min(1, (t - q0) / 0.05)) * (t < q0 + 0.06 ? 1 : Math.exp(-0.5 * ((t - q0 - 0.06) / 0.012) ** 2));
  for (const [c, a, s] of o.qrs) v += g(t, q0 + c, a, s);
  const J = q0 + o.qd, TP = q0 + o.tp;
  // gelombang T asimetris (lereng naik lebih landai)
  if (o.ta) v += t < TP ? g(t, TP, o.ta, o.tl) : g(t, TP, o.ta, o.tr);
  if (o.t2) v += g(t, q0 + o.t2[0], o.t2[1], o.t2[2]);
  if (o.u) v += g(t, TP + 0.17, o.u, 0.03);
  // pergeseran segmen ST dari titik J
  if (o.st && t > J - 0.012) {
    const up = Math.min(1, (t - (J - 0.012)) / 0.012);
    let w;
    if (t <= TP) {
      const x = (t - J) / (TP - J);
      w = o.sts === 'up' ? 1 - Math.max(0, x) : o.sts === 'down' ? 1 - 0.9 * Math.max(0, x) : 1;  // 'up' = ST naik landai (de Winter); 'down' = coved
    } else w = (o.sts === 'flat' ? 1 : o.sts === 'down' ? 0.1 : 0) * Math.exp(-0.5 * ((t - TP) / o.tr) ** 2);
    v += o.st * up * w;
  }
  return v;
}
/* acak berbiji agar gambar selalu sama */
function rng(seed) {let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)}
/* spesifikasi strip: {d:dtk, h:mm, y0:mm garis dasar, b:[[q0, templat, noP]], p:[[pusat P, amp]], f:(t)=>mV tambahan, lab:'II'} */
function stripSVG(sp, alt) {
  const d = sp.d || 6, h = sp.h || 30, y0 = sp.y0 ?? h * 0.62, W = d * 25 * PX, H = h * PX, dt = 0.004;
  const pts = [];
  for (let t = 0; t <= d + 1e-9; t += dt) {
    let v = sp.f ? sp.f(t) : 0;
    if (sp.b) for (const [q0, o, noP] of sp.b) if (t > q0 - 0.35 && t < q0 + 0.8) v += beat(t, q0, o, noP);
    if (sp.p) for (const [c, a] of sp.p) v += g(t, c, a ?? 0.15, 0.022);
    pts.push(`${(t * 25 * PX).toFixed(1)},${((y0 - v * 10) * PX).toFixed(1)}`);
  }
  let grid = '';
  for (let x = 0; x <= d * 25; x++) grid += `<line x1="${x * PX}" y1="0" x2="${x * PX}" y2="${H}" class="${x % 5 ? 'gs' : 'gb'}"/>`;
  for (let y = 0; y <= h; y++) grid += `<line x1="0" y1="${y * PX}" x2="${W}" y2="${y * PX}" class="${y % 5 ? 'gs' : 'gb'}"/>`;
  const k = W / 600, fs = (17 * k).toFixed(1);
  const marks = (sp.m || []).map(([t, txt, dy]) => `<text x="${t * 25 * PX}" y="${((dy ?? 4) * PX * Math.max(k, 0.75)).toFixed(1)}" class="mk" font-size="${fs}">${esc(txt)}</text>`).join('');
  return `<svg class="ekgsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(alt || '')}" preserveAspectRatio="xMinYMin meet"><rect width="${W}" height="${H}" class="pp"/>${grid}<polyline points="${pts.join(' ')}" class="tr"/>${sp.lab ? (sp.lt ? `<text x="8" y="24" class="lb" font-size="22">${esc(sp.lab)}</text>` : `<text x="6" y="${H - 8}" class="lb" font-size="${(15 * Math.max(k, 0.6)).toFixed(1)}">${esc(sp.lab)}</text>`) : ''}${marks}</svg>`;
}
/* 12 sadapan: mods[lead] = override templat; hi[lead] = 'e' (elevasi, merah) / 'd' (depresi/resiprokal, biru) */
function twelveSVG(mods, hi, alt) {
  const L = [['I', 'aVR', 'V1', 'V4'], ['II', 'aVL', 'V2', 'V5'], ['III', 'aVF', 'V3', 'V6']];
  const cw = 0.8, ch = 26, out = [];
  L.forEach((row, r) => row.forEach((ld, c) => {
    const o = Object.assign({}, L12[ld], (mods || {})[ld] || {});
    const sp = {d: cw, h: ch, y0: 16, b: [[0.35, o]], lab: ld, lt: 1};
    const svg = stripSVG(sp, ld).replace('<svg class="ekgsvg"', `<svg class="ekgc${hi && hi[ld] ? ' h' + hi[ld] : ''}"`);
    out.push(`<div class="ekg12c">${svg}</div>`);
  }));
  return `<div class="ekg12" role="img" aria-label="${esc(alt || '')}">${out.join('')}</div>`;
}

/* ---------- Strip contoh (semua SKEMATIK) ---------- */
const reg = (rate, d, o, start) => {const rr = 60 / rate, b = []; for (let t = start ?? 0.3; t < d - 0.25; t += rr) b.push([t, o]); return b};
const STRIP = {
  kalib: () => ({d: 3, h: 30, b: [[0.9, {}], [1.9, {}]], f: t => (t > 0.1 && t < 0.3 ? 1 : 0), lab: 'II', m: [[0.06, '1 mV = 10 mm', 3]]}),
  sinus: () => ({d: 6, b: reg(75, 6, {}), lab: 'II'}),
  avb1: () => ({d: 6, b: reg(65, 6, {pr: 0.30}), lab: 'II', m: [[0.2, 'PR 0,30 dtk (tetap)']]}),
  wenck: () => {const b = [], P = []; let t = 0.4; const prs = [0.16, 0.26, 0.32]; for (let k = 0; k < 2; k++) {prs.forEach(pr => {b.push([t + pr, {pr}]); t += 0.8}); P.push([t + 0.05]); t += 0.8} return {d: 6.6, b, p: P, lab: 'II', m: [[0.2, 'PR makin panjang → P tidak dihantar']]}},
  mob2: () => {const b = [], P = []; let t = 0.4; for (let k = 0; k < 9; k++) {if (k % 3 === 2) P.push([t + 0.05]); else b.push([t + 0.16, {pr: 0.16}]); t += 0.7} return {d: 6.5, b, p: P, lab: 'II', m: [[0.2, 'PR tetap, P tiba-tiba tidak dihantar (3:2)']]}},
  avb3: () => {const P = [], b = []; for (let t = 0.25; t < 6.4; t += 0.72) P.push([t]); const W = {qrs: [[0.05, 1.0, 0.03], [0.12, -0.35, 0.025]], qd: 0.16, ta: -0.3, tp: 0.4, tl: 0.07, tr: 0.06}; for (let t = 0.55; t < 6.2; t += 1.55) b.push([t, W, true]); return {d: 6.5, b, p: P, lab: 'II', m: [[0.2, 'P teratur ±83/mnt, QRS lebar ±39/mnt, tidak berhubungan']]}},
  svt: () => ({d: 5, b: reg(190, 5, {pr: 0.0, pa: 0, tp: 0.2, tl: 0.035, tr: 0.03, ta: 0.25}), lab: 'II', m: [[0.2, '±190/mnt, teratur, QRS sempit, P tak tampak']]}),
  af: () => {const r = rng(7), b = []; let t = 0.3; while (t < 6) {b.push([t, {}, true]); t += 0.42 + r() * 0.55} const ph = [r() * 6, r() * 6, r() * 6]; return {d: 6.3, b, f: t => 0.045 * Math.sin(2 * Math.PI * 6.3 * t + ph[0]) + 0.03 * Math.sin(2 * Math.PI * 8.9 * t + ph[1]) + 0.02 * Math.sin(2 * Math.PI * 4.7 * t + ph[2]), lab: 'II', m: [[0.2, 'Tak teratur total, tanpa P, garis dasar bergetar (f)']]}},
  flut: () => {const saw = t => {const x = ((t * 5) % 1 + 1) % 1; return x < 0.8 ? 0.1 - 0.3 * (x / 0.8) : -0.2 + 0.3 * ((x - 0.8) / 0.2)}; const b = []; for (let t = 0.3 + 0.12; t < 6; t += 0.8) b.push([t, {ta: 0.08}, true]); return {d: 6.2, b, f: saw, lab: 'II', m: [[0.2, 'Gigi gergaji ±300/mnt, konduksi 4:1 → ±75/mnt']]}},
  vt: () => {const W = {qrs: [[0.04, 1.3, 0.035], [0.13, -0.5, 0.03]], qd: 0.17, ta: -0.45, tp: 0.25, tl: 0.05, tr: 0.045}; return {d: 5, b: reg(180, 5, W).map(x => [x[0], x[1], true]), lab: 'II', m: [[0.2, '±180/mnt, QRS lebar seragam (monomorfik)']]}},
  tdp: () => ({d: 6, f: t => (0.2 + 1.3 * Math.abs(Math.cos(Math.PI * t / 2.6))) * Math.sin(2 * Math.PI * 4 * t) * (Math.cos(Math.PI * t / 2.6) >= 0 ? 1 : -1) * Math.min(1, Math.max(0, (t - 0.3) / 0.4)), h: 40, y0: 23, lab: 'II', m: [[0.2, 'QRS polimorfik "memelintir" sekitar garis dasar']]}),
  vf: () => {const r = rng(3), ph = Array.from({length: 4}, () => r() * 6); return {d: 6, h: 30, y0: 15, f: t => 0.35 * Math.sin(2 * Math.PI * 4.3 * t + ph[0]) + 0.22 * Math.sin(2 * Math.PI * 6.1 * t + ph[1]) + 0.15 * Math.sin(2 * Math.PI * 2.9 * t + ph[2]) * Math.sin(2 * Math.PI * 0.35 * t + ph[3]), lab: 'II', m: [[0.2, 'Kacau, tanpa QRS yang jelas']]}},
  wpw: () => ({d: 5, b: reg(70, 5, {pr: 0.10, dl: 0.35, qrs: [[0.075, 0.75, 0.011], [0.105, -0.2, 0.008]], qd: 0.13, tp: 0.36, ta: -0.12}), lab: 'II', m: [[0.2, 'PR pendek, gelombang delta, QRS lebar']]}),
  hk: () => {const b = [[0.35, {ta: 0.95, tl: 0.04, tr: 0.03, tp: 0.27}], [1.25, {ta: 0.95, tl: 0.04, tr: 0.03, tp: 0.27}],
      [2.45, {pa: 0.04, pr: 0.24, qrs: [[0.04, 0.8, 0.025], [0.11, -0.35, 0.025]], qd: 0.15, ta: 0.85, tp: 0.34, tl: 0.05, tr: 0.04}], [3.45, {pa: 0.04, pr: 0.24, qrs: [[0.04, 0.8, 0.025], [0.11, -0.35, 0.025]], qd: 0.15, ta: 0.85, tp: 0.34, tl: 0.05, tr: 0.04}]];
    return {d: 6.6, b, f: t => t > 4.6 ? 0.75 * Math.sin(2 * Math.PI * 2.2 * (t - 4.6)) * Math.min(1, (t - 4.6) / 0.15) : 0, h: 34, y0: 18, lab: 'II', m: [[0.15, 'T runcing'], [2.25, 'P datar, QRS lebar'], [4.65, 'Gelombang sinus']]}},
  hipok: () => ({d: 5, b: reg(70, 5, {ta: 0.1, st: -0.08, u: 0.18, tp: 0.3}), lab: 'II', m: [[0.2, 'T datar, ST turun, gelombang U menonjol']]}),
  lqt: () => ({d: 6, b: reg(60, 6, {tp: 0.46, tl: 0.09, tr: 0.04}), lab: 'II', m: [[0.2, 'QT ±0,56 dtk pada laju 60 → QTc ±560 ms']]}),
  peri: () => ({d: 3, h: 26, b: [[0.4, {prd: -0.1, st: 0.2, ta: 0.3, tl: 0.085}], [1.6, {prd: -0.1, st: 0.2, ta: 0.3, tl: 0.085}]], lab: 'II', m: [[0.1, 'ST naik cekung + PR turun']]}),
  periR: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.aVR, {prd: 0.08, st: -0.15})], [1.6, Object.assign({}, L12.aVR, {prd: 0.08, st: -0.15})]], lab: 'aVR', m: [[0.1, 'aVR: PR naik, ST turun']]}),
  bru: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.V1, {qrs: [[0.025, 0.2, 0.007], [0.058, -0.8, 0.012], [0.09, 0.35, 0.01]], qd: 0.1, st: 0.3, sts: 'down', ta: -0.25, tp: 0.32})], [1.6, Object.assign({}, L12.V1, {qrs: [[0.025, 0.2, 0.007], [0.058, -0.8, 0.012], [0.09, 0.35, 0.01]], qd: 0.1, st: 0.3, sts: 'down', ta: -0.25, tp: 0.32})]], lab: 'V1', m: [[0.1, 'ST kubah (coved) turun ke T terbalik']]}),
  rbbb: () => ({d: 3, h: 26, b: [[0.4, {qrs: [[0.025, 0.3, 0.009], [0.06, -0.35, 0.01], [0.105, 0.75, 0.018]], qd: 0.14, ta: -0.2, tp: 0.36}], [1.6, {qrs: [[0.025, 0.3, 0.009], [0.06, -0.35, 0.01], [0.105, 0.75, 0.018]], qd: 0.14, ta: -0.2, tp: 0.36}]], lab: 'V1', m: [[0.1, 'rSR\' ("telinga kelinci"), QRS ≥0,12 dtk']]}),
  lbbb: () => ({d: 3, h: 30, y0: 12, b: [[0.4, {pa: 0.08, qrs: [[0.02, 0.1, 0.008], [0.075, -1.4, 0.035]], qd: 0.15, st: 0.15, ta: 0.3, tp: 0.36}], [1.6, {pa: 0.08, qrs: [[0.02, 0.1, 0.008], [0.075, -1.4, 0.035]], qd: 0.15, st: 0.15, ta: 0.3, tp: 0.36}]], lab: 'V1', m: [[0.1, 'QS lebar, ST & T berlawanan arah (diskordan) = wajar']]}),
  evo: () => ({d: 5, h: 32, y0: 20, b: [[0.4, {ta: 0.75, tl: 0.06, tr: 0.045}], [1.65, {qrs: [[0.03, 0.9, 0.01]], qd: 0.05, st: 0.35, ta: 0.3, tl: 0.07}], [2.9, {qrs: [[0.03, -0.7, 0.015], [0.065, 0.25, 0.01]], st: 0.25, ta: 0.3}], [4.15, {qrs: [[0.03, -0.7, 0.015], [0.065, 0.25, 0.01]], ta: 0.25}]],
    lab: 'V3', m: [[0.1, 'T hiperakut'], [1.35, 'Elevasi ST'], [2.6, 'Q + ST'], [3.85, 'Q menetap']]}),
  std: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.V5, {st: -0.15, ta: 0.15})], [1.6, Object.assign({}, L12.V5, {st: -0.15, ta: 0.15})]], lab: 'V5', m: [[0.1, 'Depresi ST horizontal 1,5 mm']]}),
  dew: () => ({d: 3, h: 32, y0: 20, b: [[0.4, Object.assign({}, L12.V3, {st: -0.2, sts: 'up', ta: 0.9, tl: 0.05, tr: 0.04})], [1.6, Object.assign({}, L12.V3, {st: -0.2, sts: 'up', ta: 0.9, tl: 0.05, tr: 0.04})]], lab: 'V3', m: [[0.1, 'ST turun di J lalu naik ke T tinggi simetris']]}),
  welA: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.V2, {ta: 0.25, tp: 0.25, tl: 0.035, tr: 0.03, t2: [0.36, -0.3, 0.04]})], [1.6, Object.assign({}, L12.V2, {ta: 0.25, tp: 0.25, tl: 0.035, tr: 0.03, t2: [0.36, -0.3, 0.04]})]], lab: 'V2', m: [[0.1, 'Wellens A: T bifasik (naik lalu turun)']]}),
  welB: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.V2, {ta: -0.55, tl: 0.05, tr: 0.05})], [1.6, Object.assign({}, L12.V2, {ta: -0.55, tl: 0.05, tr: 0.05})]], lab: 'V2', m: [[0.1, 'Wellens B: T terbalik dalam & simetris']]}),
  v4r: () => ({d: 3, h: 26, b: [[0.4, Object.assign({}, L12.V1, {st: 0.1, ta: 0.15})], [1.6, Object.assign({}, L12.V1, {st: 0.1, ta: 0.15})]], lab: 'V4R', m: [[0.1, 'Elevasi ST 1 mm di V4R']]}),
  v8: () => ({d: 3, h: 26, b: [[0.4, {pa: 0.05, qrs: [[0.03, -0.35, 0.01], [0.06, 0.25, 0.01]], st: 0.08, ta: 0.15}], [1.6, {pa: 0.05, qrs: [[0.03, -0.35, 0.01], [0.06, 0.25, 0.01]], st: 0.08, ta: 0.15}]], lab: 'V8', m: [[0.1, 'Elevasi ST 0,8 mm di V8']]}),
};
const STE = {st: 0.25, ta: 0.45}, STD = {st: -0.12, ta: 0.05};
const TWELVE = {
  inf: [{II: STE, III: Object.assign({}, STE, {st: 0.3}), aVF: STE, aVL: Object.assign({}, STD, {ta: -0.1}), I: {st: -0.05}}, {II: 'e', III: 'e', aVF: 'e', aVL: 'd'}, 'STEMI inferior: elevasi ST II, III, aVF; resiprokal di aVL'],
  ant: [{V1: {st: 0.2, ta: 0.4}, V2: {st: 0.35, ta: 0.7}, V3: {st: 0.35, ta: 0.7}, V4: {st: 0.25, ta: 0.6}, III: STD, aVF: {st: -0.08}}, {V1: 'e', V2: 'e', V3: 'e', V4: 'e', III: 'd', aVF: 'd'}, 'STEMI anterior: elevasi ST V1–V4'],
  lat: [{I: {st: 0.15, ta: 0.35}, aVL: {st: 0.15, ta: 0.3}, V5: {st: 0.2, ta: 0.5}, V6: {st: 0.2, ta: 0.45}, III: Object.assign({}, STD, {ta: -0.05}), aVF: {st: -0.08}}, {I: 'e', aVL: 'e', V5: 'e', V6: 'e', III: 'd', aVF: 'd'}, 'STEMI lateral: elevasi ST I, aVL, V5–V6; resiprokal inferior'],
  post: [{V1: {qrs: [[0.03, 0.6, 0.01], [0.06, -0.4, 0.01]], st: -0.15, ta: 0.35}, V2: {qrs: [[0.03, 0.9, 0.01], [0.062, -0.5, 0.01]], st: -0.2, ta: 0.4}, V3: {st: -0.15, ta: 0.4}}, {V1: 'd', V2: 'd', V3: 'd'}, 'Infark posterior: depresi ST horizontal V1–V3, R tinggi, T tegak'],
  avr: [{aVR: {st: 0.15}, V1: {st: 0.1}, I: STD, II: STD, aVF: STD, aVL: {st: -0.08}, V3: {st: -0.1}, V4: STD, V5: STD, V6: STD}, {aVR: 'e', V1: 'e', I: 'd', II: 'd', aVF: 'd', V4: 'd', V5: 'd', V6: 'd'}, 'Elevasi ST aVR (± V1) dengan depresi ST di ≥6 sadapan'],
};

/* ---------- Isi ---------- */
/* status: 1 = ✓ dicocokkan, 2 = sumber sekunder, 0 = belum terverifikasi */
const ITEMS = [
// ===== CARA BACA =====
{id: 'cara', g: 'Cara baca', n: 'Cara baca EKG sistematis (8 langkah)', img: [['kalib', 'Kalibrasi 10 mm/mV dan dua denyut sinus'], ['sinus', 'Irama sinus normal ±75/menit']],
 kr: [
  ['1. Cek kalibrasi: kecepatan 25 mm/dtk; 1 kotak kecil = 1 mm = 0,04 dtk; 1 kotak besar = 5 mm = 0,2 dtk; 10 mm = 1 mV.', 'BMJ', 1],
  ['2. Laju (irama teratur): 300 ÷ jumlah kotak besar antar-R, atau 1500 ÷ jumlah kotak kecil. Irama tidak teratur: hitung interval QRS dalam strip 10 detik × 6. Bila kertas 50 mm/dtk: 600 ÷ kotak besar.', 'BMJ', 1],
  ['3. Irama: teratur atau tidak? Ada P sebelum tiap QRS dan QRS sesudah tiap P? P tegak di sebagian besar sadapan kecuali aVR (irama sinus).', 'MECG', 1],
  ['4. Aksis QRS: normal −30° s/d +90°; deviasi kiri −30° s/d −90°; deviasi kanan +90° s/d 180°. Cara cepat: QRS dominan positif di I dan II = normal; positif di I tetapi negatif di II = deviasi kiri; negatif di I (positif di aVF) = deviasi kanan.', 'MECG BMJ', 1],
  ['5. Gelombang P & interval PR: PR normal 0,10–0,20 dtk (>0,20 = blok AV derajat 1). P runcing >2 mm di II, III, aVF = pembesaran atrium kanan.', 'MECG', 1],
  ['6. QRS: lebar normal 0,07–0,10 dtk; 0,10–0,11 = blok berkas tidak lengkap/gangguan konduksi; ≥0,12 = blok berkas lengkap atau gangguan konduksi intraventrikel. Q patologis: lihat bagian SKA.', 'MECG', 1],
  ['7. Segmen ST: normal datar setinggi garis PR/TP. Nilai elevasi/depresi di titik J dan cari pola resiprokal (lihat bagian SKA).', 'MECG UDMI', 1],
  ['8. Gelombang T & QT: T biasanya searah QRS. QTc normal dewasa 350–450 ms (pria) dan 360–460 ms (wanita); risiko torsades meningkat terutama bila QTc >500 ms.', 'MECG MTDP', 1],
  ['Bandingkan dengan EKG lama bila ada, dan ulang EKG serial bila keluhan menetap atau EKG pertama tidak diagnostik.', '', 0],
 ],
 tx: [['Gambar di sini SKEMATIK (dibangkitkan komputer untuk belajar), bukan rekaman pasien. Bentuk asli bervariasi; selalu nilai 12 sadapan dan klinis pasien.', '', 1]]},

// ===== SKA =====
{id: 'stemi', g: 'SKA', n: 'Kriteria EKG STEMI & urutan perubahan', img: [['evo', 'Urutan khas: T hiperakut, elevasi ST, gelombang Q']],
 kr: [
  ['Elevasi ST baru di titik J pada ≥2 sadapan bersebelahan: ≥1 mm di semua sadapan selain V2–V3.', 'UDMI ESC23 PNPK', 1],
  ['V2–V3: ≥2 mm pria ≥40 th; ≥2,5 mm pria <40 th; ≥1,5 mm wanita usia berapa pun.', 'UDMI ESC23 PNPK', 1],
  ['Tidak berlaku pada hipertrofi ventrikel kiri atau LBBB (pakai kriteria khusus, lihat "LBBB/pacu").', 'ESC23', 1],
  ['Depresi ST resiprokal di sadapan lain menguatkan STEMI.', 'MMI', 1],
  ['T hiperakut (tinggi, lebar, simetris di ≥2 sadapan bersebelahan) bisa mendahului elevasi ST: tanda paling dini, ulang EKG.', 'UDMI ACC22', 1],
  ['Evolusi: elevasi ST awal → setelah ±24 jam elevasi berkurang dan Q patologis muncul → beberapa hari kemudian ST hampir isoelektrik, Q menetap.', 'MMI', 1],
  ['Q patologis: Q apa pun di V2–V3 >0,02 dtk atau QS di V2–V3; atau Q ≥0,03 dtk dan ≥1 mm dalam di 2 sadapan bersebelahan (I, aVL, II, aVF, V4–V6).', 'UDMI', 1],
  ['EKG 12 sadapan dalam 10 menit sejak pasien tiba; diagnosis STEMI ditegakkan ≤10 menit dari kontak medis pertama (KMP).', 'PNPK', 1],
 ],
 tx: [['STEMI = aktifkan alur reperfusi segera. Lihat "Tatalaksana STEMI di IGD".', '', 1]]},

{id: 'lokasi', g: 'SKA', n: 'Lokasi infark menurut sadapan', tw: ['inf', 'ant', 'lat'],
 kr: [
  ['V1–V4: anterior.', 'PNPK', 1],
  ['I, aVL, V5–V6: lateral.', 'PNPK MMI', 1],
  ['II, III, aVF: inferior. Elevasi ST inferior bisa halus: perhatikan depresi resiprokal di aVL.', 'PNPK MMI', 1],
  ['V7–V9: posterior. V3R–V4R: ventrikel kanan (lihat kartu masing-masing).', 'PNPK', 1],
  ['Oklusi LAD proksimal: elevasi ST V1–V4 dan I, aVL dengan resiprokal di II, III, aVF.', 'SPS', 1],
  ['Arteri yang biasanya terlibat: anterior = LAD; inferior = RCA (lebih sering) atau LCx; lateral = LCx/diagonal; posterior = LCx atau RCA; ventrikel kanan = RCA proksimal. Hanya perkiraan; dipastikan dengan angiografi.', '', 0],
 ],
 tx: [['Elevasi ST inferior → rekam V3R–V4R dan V7–V9.', 'PNPK', 1]]},

{id: 'post', g: 'SKA', n: 'Infark posterior (STEMI tersembunyi)', tw: ['post'], img: [['v8', 'Elevasi ST kecil di V8']],
 kr: [
  ['Curigai bila depresi ST horizontal maksimal di V1–V3 (sering dengan R tinggi, rasio R/S >1 di V2, T tegak).', 'ESC23 ACC22', 1],
  ['Konfirmasi dengan V7–V9: elevasi ST ≥0,5 mm (≥1 mm pada pria <40 th).', 'UDMI', 1],
  ['Cara rekam: V7 garis aksila posterior, V8 ujung skapula, V9 paravertebral kiri, setinggi V6.', '', 0],
 ],
 tx: [['Dianggap setara STEMI → alur reperfusi (konsul Sp.JP segera / aktifkan cath lab).', 'ACC22 ESC23', 1]]},

{id: 'rv', g: 'SKA', n: 'Infark ventrikel kanan', img: [['v4r', 'Elevasi ST di V4R']],
 kr: [
  ['Rekam V3R–V4R pada setiap STEMI inferior, terutama bila hipotensi.', 'PNPK ESC23', 1],
  ['Elevasi ST ≥0,5 mm di V3R/V4R (≥1 mm pada pria <30 th) mendukung diagnosis; normal tidak menyingkirkan.', 'UDMI', 1],
  ['Klinis khas: trias hipotensi, paru bersih, JVP meningkat.', 'PNPK', 1],
 ],
 tx: [
  ['Pertahankan preload: cairan untuk hipotensi; hindari diuretik dan vasodilator.', 'PNPK', 1],
  ['JANGAN beri nitrat (kontraindikasi pada infark ventrikel kanan).', 'PNPK', 1],
  ['Pertahankan irama sinus dan sinkroni AV; AF atau blok AV segera ditangani.', 'PNPK', 1],
 ]},

{id: 'ekuiv', g: 'SKA', n: 'Ekuivalen STEMI (tanpa elevasi ST klasik)', tw: ['avr'], img: [['dew', 'Pola de Winter di V3']],
 kr: [
  ['LBBB, RBBB, atau irama pacu dengan kecurigaan iskemia tinggi: tatalaksana seperti elevasi ST jelas.', 'ESC23', 1],
  ['Infark posterior (lihat kartunya).', 'ACC22', 1],
  ['Depresi ST ≥1 mm di ≥6 sadapan + elevasi ST di aVR dan/atau V1: curiga iskemia multivessel atau obstruksi left main.', 'ESC23 UDMI', 1],
  ['de Winter: depresi ST naik landai (upsloping) >1 mm di titik J pada sadapan prekordial, lanjut ke T tinggi simetris; bisa elevasi 0,5–1 mm di aVR. Tanda oklusi LAD proksimal.', 'ACC22 M2', 1],
  ['T hiperakut di satu teritori koroner: sering tanda oklusi paling awal.', 'UDMI ACC22', 1],
 ],
 tx: [['Konsul Sp.JP segera untuk angiografi darurat; jangan menunggu troponin.', 'ESC23', 1]]},

{id: 'lbbb', g: 'SKA', n: 'Iskemia pada LBBB / irama pacu (Sgarbossa)', img: [['lbbb', 'LBBB di V1: QS lebar dengan ST-T diskordan (wajar)']],
 kr: [
  ['Sgarbossa (skor ≥3 = positif): elevasi ST konkordan ≥1 mm di sadapan dengan QRS positif (5 poin); depresi ST konkordan ≥1 mm di V1–V3 (3 poin); elevasi ST diskordan ≥5 mm di sadapan dengan QRS negatif (2 poin).', 'ACC22', 1],
  ['Sgarbossa modifikasi Smith (positif bila salah satu): elevasi ST konkordan ≥1 mm; depresi ST konkordan ≥1 mm di V1–V3; elevasi ST diskordan ≥1 mm yang ≥25% dalamnya gelombang S sebelumnya.', 'ACC22', 1],
  ['LBBB baru saja tidak lagi dianggap ekuivalen STEMI (MSD 2026); namun PNPK 2026 memasukkan LBBB baru dengan gejala persisten sebagai indikasi reperfusi, dan ESC 2023: kelola seperti STE bila kecurigaan iskemia tinggi. Putuskan bersama Sp.JP.', 'MMI PNPK ESC23', 1],
 ],
 tx: [['Nyeri dada iskemik + LBBB/pacu dengan Sgarbossa positif atau hemodinamik tidak stabil → konsul Sp.JP segera.', 'ESC23', 1]]},

{id: 'nste', g: 'SKA', n: 'NSTE-ACS: depresi ST, T inversi, Wellens', img: [['std', 'Depresi ST horizontal di V5'], ['welA', 'Wellens tipe A di V2'], ['welB', 'Wellens tipe B di V2']],
 kr: [
  ['Depresi ST baru horizontal/turun (downsloping) ≥0,5 mm di 2 sadapan bersebelahan.', 'UDMI', 1],
  ['Inversi T >1 mm di 2 sadapan bersebelahan dengan R menonjol atau R/S >1.', 'UDMI', 1],
  ['Wellens: T bifasik (tipe A) atau T terbalik dalam simetris (tipe B) di V2–V3, saat bebas nyeri, tanpa/minim elevasi ST, R masih ada. Tanda stenosis LAD proksimal kritis.', 'M2', 2],
  ['EKG normal TIDAK menyingkirkan SKA: periksa hs-troponin (algoritma 0/1 jam atau 0/2 jam).', 'PNPK', 1],
 ],
 tx: [
  ['Risiko sangat tinggi (syok kardiogenik, nyeri refrakter, gagal jantung akut, aritmia mengancam nyawa) → strategi invasif SEGERA.', 'PNPK', 1],
  ['Risiko tinggi (hs-troponin positif, GRACE >140, perubahan ST/T dinamis, elevasi ST sementara) → angiografi <24 jam.', 'PNPK', 1],
  ['Stratifikasi dengan skor GRACE: ≤108 rendah, 109–140 menengah, >140 tinggi.', 'PNPK', 1],
  ['Antikoagulan NSTE-ACS: fondaparinuks 2,5 mg SC 1x/hari (lihat tab Obat).', 'OBAT', 1],
 ]},

{id: 'tlstemi', g: 'SKA', n: 'Tatalaksana SKA/STEMI di IGD (alur & dosis)', buka: true,
 kr: [
  ['0–10 menit: EKG 12 sadapan, monitor, akses IV, siapkan defibrilator. Diagnosis STEMI ≤10 menit dari KMP.', 'PNPK', 1],
  ['O2 hanya bila SpO2 <90%.', 'PNPK', 1],
  ['Aspirin loading 160–320 mg dikunyah, lanjut 80–100 mg/hari.', 'PNPK', 1],
  ['Nitrat sublingual bila nyeri, boleh diulang sampai 3x dengan memantau TD. Kontraindikasi: hipotensi, bradikardia/takikardia ekstrem, infark ventrikel kanan, stenosis aorta berat, penghambat PDE-5 (sildenafil/vardenafil 24 jam, tadalafil 48 jam). Dosis ISDN: lihat tab Obat.', 'PNPK', 1],
  ['Morfin IV bila nyeri berat (PNPK 2026 menyebut 5–10 mg; tab Obat: 2–5 mg pelan, diulang & dititrasi). Siapkan nalokson.', 'PNPK OBAT', 1],
  ['P2Y12: klopidogrel loading 600 mg bila direncanakan PCI primer; 300 mg bila fibrinolisis (usia ≥75 th: 75 mg); lanjut 75 mg/hari. Alternatif PCI: tikagrelor 180 mg lalu 90 mg 2x/hari (tidak bersama fibrinolitik).', 'PNPK OBAT', 1],
 ],
 tx: [
  ['PILIH REPERFUSI: PCI primer bila dapat dikerjakan; target <90 menit dari KMP.', 'PNPK', 1],
  ['Bila PCI primer tidak mungkin <120 menit dari KMP dan onset <12 jam → fibrinolisis, mulai <30 menit dari KMP (target bolus litik).', 'PNPK', 1],
  ['Titik awal berbeda antarpedoman: PNPK 2026 mengukur dari kontak medis pertama (bolus litik <30 menit). Target ESC "bolus litik ≤10 menit sejak diagnosis STEMI" (dipakai di kartu SKA) dihitung dari saat diagnosis; teks lengkap ESC 2023 belum bisa saya baca untuk mencocokkannya. Kedua target bisa dipenuhi bersamaan: secepatnya setelah diagnosis.', '', 0],
  ['Setelah fibrinolisis: segera transfer ke sentra PCI. Berhasil (resolusi ST ≥50% dalam 60–90 menit) → angiografi 2–24 jam. Gagal (resolusi <50%), hemodinamik/elektrik tidak stabil, iskemia memburuk, atau nyeri menetap → PCI rescue. Re-oklusi: angiografi segera; fibrinolisis ulang tidak dianjurkan.', 'PNPK', 1],
  ['Konsul Sp.JP segera untuk semua STEMI (aktifkan cath lab/jejaring); triase reperfusi darurat tanpa menunggu troponin.', 'ESC23', 1],
 ]},

{id: 'litik', g: 'SKA', n: 'Fibrinolitik: dosis, antikoagulan, kontraindikasi',
 kr: [
  ['Streptokinase 1,5 juta unit IV dalam 30–60 menit. Jangan bila pernah mendapat streptokinase/anistreplase. (Ada di Fornas 2026: IMA onset <12 jam, di FKRTL dengan ICCU/ICU.)', 'PNPK FORNAS', 1],
  ['Alteplase: 15 mg bolus IV → 0,75 mg/kg dalam 30 menit (maks 50 mg) → 0,5 mg/kg dalam 60 menit (maks 35 mg). (Ada di Fornas 2026, serbuk inj 50 mg.)', 'PNPK FORNAS', 1],
  ['Tenekteplase bolus tunggal: <60 kg 30 mg; 60–<70 kg 35 mg; 70–<80 kg 40 mg; 80–<90 kg 45 mg; ≥90 kg 50 mg. Usia ≥75 th: separuh dosis. (Tidak tercantum di Fornas 2026.)', 'PNPK FORNAS', 1],
  ['Antikoagulan pendamping — enoksaparin (<75 th): 30 mg IV bolus lalu 1 mg/kg SC tiap 12 jam (maks 8 hari). ≥75 th: tanpa bolus, 0,75 mg/kg SC (maks 75 mg untuk 2 dosis pertama). eGFR <30: 1x/24 jam.', 'PNPK OBAT', 1],
  ['UFH: bolus 60 U/kg IV (maks 4000 U) lalu 12 U/kg/jam (maks 1000 U/jam).', 'PNPK OBAT', 1],
  ['Fondaparinuks (hanya bersama streptokinase): 2,5 mg IV bolus lalu 2,5 mg SC 1x/hari.', 'PNPK', 1],
 ],
 tx: [
  ['KONTRAINDIKASI ABSOLUT: riwayat perdarahan intrakranial atau stroke yang tidak diketahui penyebabnya; stroke iskemik dalam 6 bulan; lesi/neoplasma SSP; trauma/bedah besar baru; perdarahan saluran cerna dalam 1 bulan; gangguan perdarahan (kecuali menstruasi); diseksi aorta; tusukan yang tidak dapat ditekan dalam 24 jam.', 'PNPK', 1],
  ['KONTRAINDIKASI RELATIF: TIA dalam 6 bulan; antikoagulan oral; hamil atau ≤1 minggu pascapersalinan; hipertensi refrakter; penyakit hati lanjut; endokarditis infektif; tukak peptik aktif; resusitasi lama atau traumatik.', 'PNPK', 1],
 ]},

{id: 'tiruan', g: 'SKA', n: 'Tiruan STEMI: perikarditis', img: [['peri', 'Perikarditis di II'], ['periR', 'Perikarditis di aVR']],
 kr: [
  ['Perikarditis akut: elevasi ST cekung (concave) difus, PR bisa turun; aVR berlawanan arah.', 'MPER', 1],
  ['Beda dengan STEMI: tidak ada depresi ST resiprokal (kecuali aVR dan V1) dan tidak ada Q patologis.', 'MPER', 1],
  ['Troponin sering naik juga, sehingga tidak bisa sendirian membedakan perikarditis dari infark atau emboli paru.', 'MPER', 1],
  ['Tiruan lain: LBBB, hipertrofi ventrikel kiri, Brugada, hiperkalemia (lihat bagian "Lainnya").', 'ESC23 MHK MBRU', 1],
 ],
 tx: [['Perikarditis: aspirin 325–650 mg tiap 4–6 jam atau ibuprofen 600–800 mg tiap 6–8 jam, ditambah kolkisin 0,5–0,6 mg 1–2x/hari. Ragu antara STEMI dan perikarditis → konsul Sp.JP.', 'MPER', 1]]},

// ===== BRADIKARDIA =====
{id: 'avb', g: 'Bradikardia', n: 'Blok AV derajat 1, 2, dan 3', img: [['avb1', 'Blok AV derajat 1'], ['wenck', 'Mobitz I (Wenckebach)'], ['mob2', 'Mobitz II'], ['avb3', 'Blok AV total']],
 kr: [
  ['Derajat 1: PR >0,20 dtk, semua P dihantar.', 'MAVB', 1],
  ['Mobitz I (Wenckebach): PR makin panjang sampai satu QRS hilang; PR sesudahnya paling pendek, lalu berulang. QRS sempit hampir selalu di nodus AV.', 'MAVB', 1],
  ['Mobitz II: PR tetap, P tiba-tiba tidak dihantar (sering 3:1 atau 4:1); RR yang mengapit blok = 2x RR biasa.', 'MAVB', 1],
  ['Blok derajat tinggi: tiap P kedua (atau lebih) tidak dihantar.', 'MAVB', 1],
  ['Derajat 3 (total): tidak ada P yang dihantar; laju P > laju QRS. Escape junctional (QRS sempit, ±35–50/mnt, lebih andal) atau ventrikular (QRS lebar, ±20–40/mnt, tidak andal, risiko asistol).', 'MAVB', 1],
 ],
 tx: [
  ['Mobitz II dan blok total umumnya butuh pacu jantung kecuali sementara/reversibel. Blok pada infark anterior: pacu transvena segera (pacu transkutan sementara).', 'MAVB', 1],
  ['Bila diduga akibat obat: hentikan obatnya (kadang tetap perlu pacu sementara).', 'MAVB', 1],
  ['Konsul Sp.JP untuk pacu.', 'MAVB', 1],
 ]},

{id: 'bradi', g: 'Bradikardia', n: 'Bradikardia simtomatik: langkah ACLS',
 kr: [
  ['Tanda tidak stabil: hipotensi, penurunan kesadaran akut, tanda syok, nyeri dada iskemik, gagal jantung akut.', 'AHA25', 1],
 ],
 tx: [
  ['Atropin 1 mg IV bolus, ulang tiap 3–5 menit, maks total 3 mg.', 'AHA25 OBAT', 1],
  ['Atropin tidak efektif → pacu transkutan, ATAU infus dopamin 5–20 mcg/kg/menit, ATAU infus epinefrin 2–10 mcg/menit (titrasi).', 'AHA25', 1],
  ['Pertimbangkan pacu transvena bersama ahli (konsul Sp.JP). Cari penyebab: iskemia/infark inferior, hiperkalemia, obat.', 'AHA25', 1],
 ]},

// ===== TAKIKARDIA =====
{id: 'svt', g: 'Takikardia', n: 'SVT (takikardia QRS sempit teratur)', img: [['svt', 'SVT ±190/menit']],
 kr: [
  ['QRS sempit, teratur, cepat; P sering tidak tampak (tertanam di QRS) atau tampak sesudah QRS.', '', 0],
  ['AVRT ortodromik (jalur aksesori): 120–250/mnt, QRS biasanya sempit, P di paruh pertama RR, negatif di II, III, aVF.', 'MWPW', 1],
 ],
 tx: [
  ['Tidak stabil → kardioversi tersinkron (energi sesuai rekomendasi alat; bila tidak tahu, energi maksimum).', 'AHA25', 1],
  ['Stabil → manuver vagal, lalu adenosin 6 mg IV bolus cepat + flush NaCl; bila perlu 12 mg.', 'AHA25 OBAT', 1],
 ]},

{id: 'af', g: 'Takikardia', n: 'Fibrilasi atrium', img: [['af', 'Fibrilasi atrium']],
 kr: [
  ['Tanpa gelombang P; gelombang f di antara QRS; interval R-R tidak teratur total.', 'MAF', 1],
  ['AF dengan QRS lebar dan sangat cepat → curigai pre-eksitasi (WPW).', 'MAF MWPW', 1],
 ],
 tx: [
  ['Tidak stabil → kardioversi tersinkron, awal ≥200 J, dinaikkan bila gagal.', 'AHA25', 1],
  ['Stabil → kontrol laju IV: beta-bloker atau diltiazem; digoksin (paling lemah) bila gagal jantung; amiodaron bila lainnya gagal. Dosis: tab Obat.', 'MAF', 1],
  ['AF >48 jam: antikoagulan >3 minggu sebelum kardioversi elektif (atau TEE bila harus segera), lanjut ≥4 minggu sesudahnya.', 'MAF', 1],
  ['AF pre-eksitasi (WPW): JANGAN penghambat nodus AV (beta-bloker, diltiazem, verapamil, digoksin) karena bisa memicu VF. Tidak stabil → kardioversi; stabil → prokainamid/ibutilid IV atau kardioversi. Konsul Sp.JP.', 'MWPW MAF', 1],
 ]},

{id: 'flut', g: 'Takikardia', n: 'Flutter atrium', img: [['flut', 'Flutter atrium konduksi 4:1']],
 kr: [
  ['Aktivasi atrium teratur bergerigi (gigi gergaji), paling jelas di II, III, aVF; laju atrium 250–350/mnt (khas 300).', 'MAFL', 1],
  ['Sering blok 2:1 → laju ventrikel teratur ±150/mnt: curigai flutter bila takikardia QRS sempit tepat ±150.', 'MAFL', 1],
 ],
 tx: [
  ['Tidak stabil → kardioversi tersinkron, awal 200 J, naikkan bila gagal.', 'AHA25', 1],
  ['Kontrol laju, kontrol irama, dan cegah tromboemboli (antikoagulan sebelum kardioversi elektif).', 'MAFL', 1],
 ]},

{id: 'vt', g: 'Takikardia', n: 'VT monomorfik (takikardia QRS lebar)', img: [['vt', 'VT monomorfik ±180/menit']],
 kr: [
  ['Takikardia QRS lebar (≥0,12 dtk) = VT sampai terbukti bukan, walaupun pasien tampak stabil.', 'MVT', 1],
  ['Petunjuk VT: disosiasi AV (P berjalan sendiri), fusion beat, capture beat, konkordans QRS di V1–V6, aksis "northwest".', 'MVT', 1],
 ],
 tx: [
  ['Tanpa nadi → algoritma henti jantung (defibrilasi, epinefrin 1 mg tiap 3–5 menit; amiodaron/lidokain bila refrakter).', 'AHA25 OBAT', 1],
  ['Ada nadi, tidak stabil → kardioversi tersinkron.', 'AHA25', 1],
  ['Stabil → amiodaron 150 mg IV dalam 10 menit (ulang bila kambuh), lalu 1 mg/menit 6 jam pertama; atau prokainamid 20–50 mg/menit (maks 17 mg/kg; hindari bila QT panjang/gagal jantung). Adenosin hanya bila QRS lebar teratur monomorfik.', 'AHA25 OBAT', 1],
  ['JANGAN verapamil/diltiazem pada takikardia QRS lebar: bisa kolaps bila ternyata VT.', 'MVT', 1],
 ]},

{id: 'tdp', g: 'Takikardia', n: 'Torsades de pointes & QT panjang', img: [['tdp', 'Torsades de pointes'], ['lqt', 'QT memanjang']],
 kr: [
  ['Torsades: VT polimorfik dengan aksis QRS "memelintir" berganti polaritas di sekitar garis dasar; sering dimulai urutan RR pendek-panjang-pendek.', 'MTDP', 1],
  ['QTc memanjang: >0,44–0,45 dtk (pria), >0,46–0,47 dtk (wanita); risiko terutama >0,50 dtk.', 'MTDP', 1],
 ],
 tx: [
  ['Tanpa nadi/tidak stabil → syok TIDAK tersinkron (defibrilasi).', 'AHA25 MTDP', 1],
  ['Magnesium sulfat 2 g IV dalam 1–2 menit; ulang bolus kedua 5–10 menit bila gagal; infus bila fungsi ginjal baik.', 'MTDP', 1],
  ['Jaga kalium 4,5–5,0 mEq/L; hentikan obat pemanjang QT; pacu sementara/isoproterenol menaikkan laju.', 'MTDP', 1],
 ]},

{id: 'vf', g: 'Takikardia', n: 'Fibrilasi ventrikel (VF)', img: [['vf', 'Fibrilasi ventrikel']],
 kr: [['Aktivitas listrik kacau tanpa QRS yang jelas, pasien tanpa nadi.', '', 0]],
 tx: [
  ['RJP berkualitas + defibrilasi secepatnya.', 'AHA25', 1],
  ['Epinefrin 1 mg IV/IO tiap 3–5 menit.', 'AHA25 OBAT', 1],
  ['VF refrakter: amiodaron 300 mg lalu 150 mg, atau lidokain.', 'AHA25 OBAT', 1],
 ]},

{id: 'wpw', g: 'Takikardia', n: 'WPW (pre-eksitasi)', img: [['wpw', 'Pola WPW saat irama sinus']],
 kr: [
  ['Saat irama sinus: PR pendek (<0,12 dtk), QRS lebar (≥0,12 dtk) dengan awal landai (gelombang delta), perubahan ST-T sekunder.', 'MWPW', 1],
  ['AVRT antidromik: takikardia QRS lebar teratur 120–250/mnt.', 'MWPW', 1],
 ],
 tx: [['Lihat AF pre-eksitasi di kartu "Fibrilasi atrium". Konsul Sp.JP (ablasi).', 'MWPW', 1]]},

// ===== LAINNYA =====
{id: 'hk', g: 'Lainnya', n: 'Hiperkalemia', img: [['hk', 'Perburukan EKG hiperkalemia']],
 kr: [
  ['Perubahan EKG sering tampak bila K >5,5 mEq/L: T tinggi runcing simetris (paling awal), PR memanjang, QT memendek.', 'MHK', 1],
  ['K >6,5: QRS melebar, P hilang, irama nodal/escape ventrikel.', 'MHK', 1],
  ['Lanjut: QRS menjadi gelombang sinus, lalu VF atau asistol.', 'MHK', 1],
 ],
 tx: [
  ['Kalsium glukonas 10%: 30 mL IV dalam 5–10 menit, ulang bila EKG belum membaik (UKKA 2023, tab Obat). MSD: 10–20 mL dalam 5–10 menit; 5–10 mL dalam 2 menit bila gelombang sinus/asistol. Kalsium klorida hanya lewat vena sentral.', 'OBAT MHK', 1],
  ['Insulin reguler 10 unit IV + dekstrosa 25 g (tab Obat; MSD: 5–10 unit + 50 mL glukosa 50%), lalu D10 50 mL/jam cegah hipoglikemia.', 'OBAT MHK', 1],
  ['Salbutamol inhalasi 10–20 mg dalam 10 menit (hindari pada angina tidak stabil/IMA).', 'MHK', 1],
 ]},

{id: 'hipok', g: 'Lainnya', n: 'Hipokalemia', img: [['hipok', 'Hipokalemia']],
 kr: [['T kecil/datar, gelombang U menonjol, depresi ST, QT panjang.', 'MECG', 1]],
 tx: [['Koreksi kalium (dan magnesium); dosis lihat kartu gangguan elektrolit/tab Obat.', '', 0]]},

{id: 'bbb', g: 'Lainnya', n: 'Blok berkas kanan & kiri (RBBB/LBBB)', img: [['rbbb', 'RBBB di V1'], ['lbbb', 'LBBB di V1']],
 kr: [
  ['QRS ≥0,12 dtk = blok berkas lengkap atau gangguan konduksi intraventrikel.', 'MECG', 1],
  ['RBBB: depresi ST di V1–V3 wajar. LBBB: elevasi ST di V1–V3 dan depresi ST di V5–V6 wajar (diskordan).', 'MECG', 1],
  ['Morfologi: RBBB = rSR\' di V1, S lebar di I/V6; LBBB = QS/rS lebar di V1, R lebar berlekuk di I, aVL, V5–V6.', '', 0],
 ],
 tx: [['Nyeri dada + LBBB/RBBB: lihat kartu Sgarbossa dan ekuivalen STEMI.', 'ESC23', 1]]},

{id: 'bru', g: 'Lainnya', n: 'Pola Brugada', img: [['bru', 'Pola Brugada tipe 1 di V1']],
 kr: [
  ['Tipe 1: elevasi ST menonjol di V1–V2 (kadang V3) berbentuk kubah (coved) yang turun ke T terbalik.', 'MBRU', 1],
  ['Dapat dipicu demam dan obat (penghambat kanal natrium, beta-bloker, trisiklik, litium, kokain).', 'MBRU', 1],
 ],
 tx: [['Turunkan demam segera; hindari obat pemicu; pasang monitor. Riwayat sinkop/henti jantung → konsul Sp.JP (risiko VF).', '', 0]]},
];
const GRUP = ['Cara baca', 'SKA', 'Bradikardia', 'Takikardia', 'Lainnya'];

/* ---------- Tampilan ---------- */
let esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const CSS = `.ekgsvg,.ekgc{display:block;width:100%;height:auto;border-radius:8px;margin:6px 0 2px}
.ekgsvg .pp,.ekgc .pp{fill:#fff7f7}.ekgsvg .gs,.ekgc .gs{stroke:#f6c9cf;stroke-width:.5}.ekgsvg .gb,.ekgc .gb{stroke:#ec8f9c;stroke-width:1}
.ekgsvg .tr,.ekgc .tr{fill:none;stroke:#111;stroke-width:2;stroke-linejoin:round}.ekgsvg .lb,.ekgc .lb{font-weight:700;font-family:system-ui,sans-serif;fill:#111}
.ekgsvg .mk{font-weight:600;font-family:system-ui,sans-serif;fill:#7a1020}
.ekgc.he .pp{fill:#ffe1e1}.ekgc.he .tr{stroke:#c8164c}.ekgc.hd .pp{fill:#e3edff}.ekgc.hd .tr{stroke:#2456b5}
.ekgc .gs{stroke-width:1.2}.ekgc .gb{stroke-width:2.2}.ekgc .tr{stroke-width:4}.ekgc .tr{stroke-width:3}
.ekg12{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;margin:6px 0 2px}.ekg12 .ekgc{margin:0;border-radius:4px}
.ekgfig{margin:6px 0 10px}.ekgfig figcaption{font-size:12.5px;color:var(--mut)}
.ekgln{margin:0 0 7px;line-height:1.45}.ekgln .tag{margin-left:4px}.ekgsk{display:inline-block;font-size:11px;font-weight:700;color:var(--mut);border:1px solid var(--line);border-radius:6px;padding:0 5px;margin-left:4px}
details[id^="ekg-"]{scroll-margin-top:180px}
.ekgsrc{font-size:12px;color:var(--mut);margin-top:8px}.ekgsrc li{margin-bottom:3px}`;
function ln([t, k, s]) {
  const ks = (k || '').split(' ').filter(Boolean);
  const tag = s === 1 && ks.length ? '<span class="tag t-ok">✓ dicocokkan</span>' : s === 2 ? '<span class="tag t-uv">sumber sekunder</span>' : !ks.length && s === 1 ? '' : '<span class="tag t-uv">belum terverifikasi</span>';
  return `<li class="ekgln">${esc(t)}${tag}${ks.length ? ` <span class="ekgsk">${ks.map(x => esc(x)).join(' · ')}</span>` : ''}</li>`;
}
function figs(it) {
  let h = '';
  (it.tw || []).forEach(k => {const [m, hi, alt] = TWELVE[k]; h += `<figure class="ekgfig">${twelveSVG(m, hi, alt)}<figcaption>${esc(alt)} · merah = elevasi ST, biru = depresi ST · <b>skematik</b></figcaption></figure>`});
  (it.img || []).forEach(([k, alt]) => {h += `<figure class="ekgfig">${stripSVG(STRIP[k](), alt)}<figcaption>${esc(alt)} · <b>skematik</b>, 25 mm/dtk, 10 mm/mV</figcaption></figure>`});
  return h;
}
function itemBody(it) {
  const keys = [...new Set([...it.kr, ...(it.tx || [])].flatMap(x => (x[1] || '').split(' ').filter(Boolean)))];
  const all = [...it.kr, ...(it.tx || [])], n = all.length, ok = all.filter(x => x[2] === 1).length;
  return figs(it)
    + `<div class="fh">Kriteria & temuan</div><ul>${it.kr.map(ln).join('')}</ul>`
    + (it.tx && it.tx.length ? `<div class="fh">Tindakan di IGD</div><ul>${it.tx.map(ln).join('')}</ul>` : '')
    + `<div class="ekgsrc"><b>Sumber</b> (${ok} dari ${n} butir dicocokkan):<ul>${keys.map(k => `<li><b>${esc(k)}</b>: ${esc(SRC[k] || k)}</li>`).join('')}</ul></div>`;
}
const sxF = (icon, title, body, open, id) => {
  const D = window.DOKTERCU;
  const h = D && D.sx ? D.sx(icon, title, body, open) : `<details class="sx card"${open ? ' open' : ''}><summary><span>${icon} ${title}</span></summary><div class="sxb">${body}</div></details>`;
  return id ? h.replace('<details', `<details id="ekg-${id}"`) : h;
};
const IC = {'Cara baca': '📏', SKA: '🫀', Bradikardia: '🐢', Takikardia: '⚡', Lainnya: '🧪'};
let grp = 'Semua', openId = '';
function rEkg() {
  const D = window.DOKTERCU || {};
  const st = D.st || {q: ''}, $ = id => document.getElementById(id);
  $('q').placeholder = 'Cari pola EKG (mis. STEMI, blok AV, hiperkalemia)…';
  $('chips').innerHTML = ['Semua', ...GRUP].map(g => `<button class="chip${g === grp ? ' on' : ''}" data-ekgg="${esc(g)}">${esc(g)}</button>`).join('');
  const q = norm((st.q || '').trim());
  const L = ITEMS.filter(it => (grp === 'Semua' || it.g === grp) && (!q || norm(it.n + ' ' + it.kr.map(x => x[0]).join(' ') + ' ' + (it.tx || []).map(x => x[0]).join(' ')).includes(q)));
  const head = `<div class="card"><h3>📈 Panduan baca EKG</h3><div class="meta">Langkah sistematis, kriteria pola yang sering dan mengancam nyawa, lalu tindakan awal di IGD. Gambar adalah <b>ilustrasi skematik</b> buatan aplikasi ini, bukan rekaman pasien, dan bukan pembaca EKG otomatis. Tiap butir diberi tanda ✓ dicocokkan, "sumber sekunder", atau "belum terverifikasi". Diperbarui ${EKG_DATE}.</div></div>`;
  let body = '';
  for (const g of GRUP) {
    const G = L.filter(it => it.g === g);
    if (!G.length) continue;
    body += `<h3 class="gh">${IC[g]} ${esc(g)} <small>${G.length} topik</small></h3>` + G.map(it => sxF('', esc(it.n), itemBody(it), it.buka || it.id === openId || !!q, it.id)).join('');
  }
  $('view').innerHTML = head + (body || '<div class="empty">Tidak ditemukan.</div>');
  if (openId) {const el = $('ekg-' + openId); openId = ''; if (el) setTimeout(() => el.scrollIntoView({block: 'start'}), 30)}
}
function goEkg(id) {
  const D = window.DOKTERCU; if (!D) return;
  openId = id || ''; grp = 'Semua'; D.st.t = 'ekg'; D.st.q = ''; const q = document.getElementById('q'); if (q) q.value = '';
  D.render(); scrollTo(0, 0);
}

/* ---------- Pasang ---------- */
function pasang() {
  const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  const D = window.DOKTERCU;
  if (D) {
    esc = D.esc || esc;
    D.R.ekg = rEkg;
    // Tab dibuka lewat ubin "Panduan baca EKG" di tab Skor (app.js) atau tautan #ekg dari kartu penyakit.
    if (location.hash.slice(1) === 'ekg') {D.st.t = 'ekg'; D.render()}
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-ekgg]'); if (c) {grp = c.dataset.ekgg; rEkg(); return}
    const a = e.target.closest('[data-ekg-go]'); if (a) {e.preventDefault(); goEkg(a.dataset.ekgGo)}
  });
}
/* Bagian di kartu penyakit (slot 'tatalaksana') */
const KARTU = {
  'Sindrom koroner akut (angina tidak stabil, NSTEMI, STEMI)': ['tlstemi', 'stemi', 'lokasi', 'post', 'rv', 'ekuiv', 'lbbb', 'nste', 'litik'],
  'Takiaritmia (SVT, VT, fibrilasi atrium/flutter)': ['svt', 'af', 'flut', 'vt', 'tdp', 'wpw'],
  'Bradiaritmia & blok AV': ['avb', 'bradi'],
  'Henti jantung (cardiorespiratory arrest)': ['vf', 'tdp'],
  'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)': ['hk', 'hipok'],
};
(window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
  id: 'ekg', slot: 'tatalaksana', urut: 20, ikon: '📈', judul: 'Panduan EKG', buka: false,
  render: p => {
    const ids = KARTU[p.n]; if (!ids) return '';
    const it0 = ids.map(id => ITEMS.find(x => x.id === id)).find(x => (x.img && x.img.length) || (x.tw && x.tw.length));
    return `<p class="meta">Gambar skematik & kriteria bersumber; buka topik untuk detail lengkap di tab EKG.</p>${figs({img: (it0.img || []).slice(0, 1), tw: (it0.tw || []).slice(0, 1)})}<ul>${ids.map(id => {const it = ITEMS.find(x => x.id === id); return `<li><a href="#ekg" data-ekg-go="${id}">${esc(it.n)}</a></li>`}).join('')}</ul>`;
  }
});
// ekspor untuk pengujian / berkas lain
window.EKG_PANDUAN = {ITEMS, SRC, STRIP, TWELVE, stripSVG, twelveSVG, go: goEkg};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
