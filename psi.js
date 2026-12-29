/* Kalkulator PSI/PORT (Pneumonia Severity Index) untuk pneumonia komunitas DEWASA.
   Sumber poin & kelas: Fine MJ dkk. NEJM 1997;336:243-50, sebagaimana dicantumkan tabel MSD Manual Professional
   "Risk Stratification for Community-Acquired Pneumonia (the Pneumonia Severity Index)" (dibuka 29 Des 2026).
   Kriteria kelas I (langkah 1), mortalitas per kelas & saran tempat rawat per kelas: Fine 1997 (dikutip sekunder).
   Dimuat SESUDAH app.js. Tab: DOKTERCU.R.psi (ubin "Alat lain" di Skor) + bagian di kartu pneumonia. */
(function () {
  const KOM = [['psi_ca', 'Keganasan (aktif / dalam 1 tahun, kecuali kanker kulit sel basal/skuamosa)', 30], ['psi_liv', 'Penyakit hati', 20], ['psi_hf', 'Gagal jantung kongestif', 10], ['psi_cvd', 'Penyakit serebrovaskular', 10], ['psi_ren', 'Penyakit ginjal', 10]];
  const PF = [['psi_ams', 'Perubahan status mental', 20], ['psi_rr', 'RR ≥30 x/menit', 20], ['psi_sbp', 'TD sistolik <90 mmHg', 20], ['psi_t', 'Suhu <35 °C atau ≥40 °C', 15], ['psi_hr', 'Nadi ≥125 x/menit', 10]];
  const LAB = [['psi_ph', 'pH arteri <7,35', 30], ['psi_bun', 'BUN ≥30 mg/dL (≈ ureum ≥64 mg/dL; 11 mmol/L)', 20], ['psi_na', 'Natrium <130 mEq/L', 20], ['psi_glu', 'Glukosa ≥250 mg/dL (14 mmol/L)', 10], ['psi_hct', 'Hematokrit <30%', 10], ['psi_o2', 'PaO₂ <60 mmHg atau SpO₂ <90% (udara ruang)', 10], ['psi_ef', 'Efusi pleura (foto toraks)', 10]];
  const KEY = 'dc-psi';
  let esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const get = () => {try {return JSON.parse(localStorage.getItem(KEY)) || {}} catch (e) {return {}}};
  const put = v => {try {localStorage.setItem(KEY, JSON.stringify(v))} catch (e) {}};
  const CSS = `.psi-g label{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--line)}.psi-g .pts{margin-left:auto;color:var(--mut);white-space:nowrap}.psi-res{font-size:1.05em;line-height:1.5}.psi-k{display:inline-block;padding:2px 8px;border-radius:8px;font-weight:700;color:#fff}.psi-tb{width:100%;border-collapse:collapse;font-size:.92em}.psi-tb td,.psi-tb th{border-bottom:1px solid var(--line);padding:5px 4px;text-align:left}`;
  const box = (arr, v) => arr.map(([id, l, p]) => `<label><input type="checkbox" id="${id}"${v[id] ? ' checked' : ''}><span>${esc(l)}</span><span class="pts">+${p}</span></label>`).join('');
  const KLS = [
    ['I', 'Langkah 1 terpenuhi', '0,1–0,4%', 'Rawat jalan, antibiotik oral', '#2e7d32'],
    ['II', '≤70', '0,6–0,7%', 'Rawat jalan, antibiotik oral', '#2e7d32'],
    ['III', '71–90', '0,9–2,8%', 'Rawat jalan, atau rawat singkat/observasi sesuai faktor lain', '#f9a825'],
    ['IV', '91–130', '8,5–9,3%', 'Rawat inap', '#ef6c00'],
    ['V', '>130', '27–31%', 'Rawat inap; nilai kebutuhan ICU', '#c62828']];
  function hitung() {
    const v = {}; document.querySelectorAll('[id^=psi_]').forEach(e => {v[e.id] = e.type === 'checkbox' ? e.checked : e.value}); put(v);
    const u = parseFloat(String(v.psi_age || '').replace(',', '.')), out = document.getElementById('psiOut'); if (!out) return;
    if (!(u >= 18)) {out.innerHTML = '<span class="tag t-uv">Isi usia (dewasa ≥18 tahun). PSI tidak dipakai untuk anak.</span>'; return}
    const sum = a => a.reduce((t, [id, , p]) => t + (v[id] ? p : 0), 0);
    const tot = Math.round(u) + (v.psi_sex === 'P' ? -10 : 0) + (v.psi_nh ? 10 : 0) + sum(KOM) + sum(PF) + sum(LAB);
    const step1 = u <= 50 && !KOM.some(([id]) => v[id]) && !PF.some(([id]) => v[id]);
    const k = step1 ? 0 : tot <= 70 ? 1 : tot <= 90 ? 2 : tot <= 130 ? 3 : 4, K = KLS[k];
    out.innerHTML = `<div class="psi-res">Total <b>${step1 ? '—' : tot}</b> poin${step1 ? ' (langkah 1: usia ≤50, tanpa komorbid & PF abnormal di atas → kelas I tanpa perlu lab)' : ''}<br>Kelas <span class="psi-k" style="background:${K[4]}">${K[0]}</span> · mortalitas 30 hari ±${K[2]}<br><b>${esc(K[3])}</b></div>`
      + `<div class="meta" style="margin-top:6px">MSD: ≤70 &lt;1%, 71–90 &lt;5% (rawat jalan); 91–130 5–15%, &gt;130 &gt;15% (rawat inap). Hipoksemia (SpO₂ &lt;90%/PaO₂ &lt;60) oleh banyak klinisi dianggap indikasi mutlak rawat, apa pun kelasnya. Pertimbangkan juga kondisi sosial (tinggal sendiri, tak bisa minum obat oral, tak stabil). Untuk kebutuhan ICU pakai kriteria pneumonia berat ATS/IDSA, bukan PSI.</div>`;
  }
  function rPsi() {
    const D = window.DOKTERCU, $ = id => document.getElementById(id);
    $('chips').innerHTML = ''; $('q').placeholder = 'PSI / PORT';
    const v = get();
    $('view').innerHTML = `<div class="card"><h3>🫁 PSI / PORT score (pneumonia komunitas dewasa)</h3>
      <div class="meta">Hanya untuk DEWASA dengan pneumonia komunitas (bukan anak, bukan pneumonia nosokomial/imunokompromais berat). ATS/IDSA 2019 menganjurkan PSI (lebih dari CURB-65) ditambah penilaian klinis untuk memutuskan rawat jalan atau inap. <span class="tag t-ok">✓ poin dicocokkan MSD</span></div>
      <div class="f" style="margin-top:8px"><div><label for="psi_age">Usia (tahun)</label><input id="psi_age" inputmode="decimal" value="${esc(v.psi_age || '')}"></div>
      <div><label for="psi_sex">Jenis kelamin</label><select id="psi_sex"><option value="L"${v.psi_sex !== 'P' ? ' selected' : ''}>Laki-laki (poin = usia)</option><option value="P"${v.psi_sex === 'P' ? ' selected' : ''}>Perempuan (usia − 10)</option></select></div></div>
      <div class="psi-g"><label><input type="checkbox" id="psi_nh"${v.psi_nh ? ' checked' : ''}><span>Tinggal di panti werdha/perawatan jangka panjang</span><span class="pts">+10</span></label></div>
      <div class="fh">Komorbid</div><div class="psi-g">${box(KOM, v)}</div>
      <div class="fh">Pemeriksaan fisik</div><div class="psi-g">${box(PF, v)}</div>
      <div class="fh">Laboratorium & radiologi</div><div class="psi-g">${box(LAB, v)}</div>
      <div class="out" id="psiOut" style="margin-top:10px"></div>
      <button class="btn" id="psiReset" style="margin-top:8px">Kosongkan</button>
      <div class="fh" style="margin-top:12px">Kelas risiko</div>
      <table class="psi-tb"><tr><th>Kelas</th><th>Poin</th><th>Mortalitas 30 hr</th><th>Tempat rawat</th></tr>${KLS.map(k => `<tr><td><b>${k[0]}</b></td><td>${esc(k[1])}</td><td>${k[2]}</td><td>${esc(k[3])}</td></tr>`).join('')}</table>
      <div class="src">Poin & batas kelas: MSD Manual Professional, tabel Pneumonia Severity Index (Fine dkk. NEJM 1997;336:243-50) <span class="tag t-ok">✓</span>. Kriteria langkah 1 (kelas I), mortalitas per kelas (kohort derivasi/validasi PORT) & saran tempat rawat per kelas: Fine 1997 dikutip sekunder <span class="tag t-uv">sekunder</span>. Rekomendasi PSI > CURB-65: ATS/IDSA CAP 2019 (dikutip sekunder).</div></div>`;
    document.querySelectorAll('#view [id^=psi_]').forEach(e => e.addEventListener(e.tagName === 'INPUT' && e.type !== 'checkbox' ? 'input' : 'change', hitung));
    $('psiReset').onclick = () => {put({}); rPsi()};
    hitung();
  }
  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'psi', slot: 'tatalaksana', urut: 20, ikon: '🫁', judul: 'PSI/PORT: rawat jalan atau inap? (dewasa)', buka: false,
    render: p => /^Pneumonia/.test(p.n) ? `<div class="meta">Khusus pasien DEWASA dengan pneumonia komunitas. Untuk anak pakai tanda bahaya WHO/MTBS di kartu ini, bukan PSI.</div><p>Kelas I–II: rawat jalan · III: rawat jalan atau observasi singkat · IV–V: rawat inap. Hipoksemia = rawat, apa pun kelasnya.</p><a class="btn" href="#psi" style="display:inline-block;text-decoration:none">Hitung PSI/PORT →</a> <span class="tag t-ok">✓ MSD/Fine 1997</span>` : ''
  });
  function pasang() {
    const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    const D = window.DOKTERCU; if (!D) return;
    esc = D.esc || esc; D.R.psi = rPsi;
    if (location.hash.slice(1) === 'psi') {D.st.t = 'psi'; D.render()}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
