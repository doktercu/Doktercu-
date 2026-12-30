/* Kalkulator skor Alvarado (MANTRELS) & Pediatric Appendicitis Score (PAS) untuk curiga apendisitis akut.
   Sumber: Alvarado 1986 & PAS Samuel 2002, komponen dan poin sebagaimana ditabulasi di
   - AAFP Point-of-Care Guide "Clinical Scoring Systems for Adults With Acute Appendicitis" (Jun 2026): poin Alvarado, batas <4 / 4–6 / ≥7.
   - AAFP POC Guide "Diagnosing Appendicitis in Children and Adolescents With Abdominal Pain" (Mar 2023): meta-analisis 11 studi anak; Alvarado <4 ≈1–2% apendisitis, ≥9 ≈81–90%; PAS ≥8 risiko tinggi, PAS <4 TIDAK cukup aman sebagai risiko rendah.
   - Studi prospektif PMC5006246 (BMC 2016): tabel poin Alvarado & PAS, pita asli Alvarado <5 / 5–6 / 7–8 / 9–10; PAS demam >37,5 °C, neutrofil >75%.
   Dimuat SESUDAH app.js. Tab: DOKTERCU.R.alvarado (ubin "Alat lain" di Skor) + bagian di kartu Apendisitis. */
(function () {
  const ALV = [['al_mig', 'Nyeri berpindah ke kanan bawah (migrasi)', 1], ['al_ano', 'Anoreksia (tidak nafsu makan)', 1], ['al_mual', 'Mual atau muntah', 1], ['al_nt', 'Nyeri tekan kuadran kanan bawah', 2], ['al_reb', 'Nyeri lepas (rebound)', 1], ['al_dem', 'Suhu >37,3 °C', 1], ['al_leu', 'Leukosit >10.000/µL', 2], ['al_shf', 'Shift to the left (neutrofil >75%)', 1]];
  const PAS = [['pa_mig', 'Nyeri berpindah ke kanan bawah (migrasi)', 1], ['pa_ano', 'Anoreksia', 1], ['pa_mual', 'Mual atau muntah', 1], ['pa_nt', 'Nyeri tekan fossa iliaka kanan', 2], ['pa_hop', 'Nyeri kanan bawah saat batuk, perkusi, atau melompat', 2], ['pa_dem', 'Demam (>37,5 °C dipakai studi; definisi asli tidak baku)', 1], ['pa_leu', 'Leukosit ≥10.000/µL', 1], ['pa_pmn', 'Neutrofil ≥75%', 1]];
  const KEY = 'dc-alv';
  let esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const get = () => {try {return JSON.parse(localStorage.getItem(KEY)) || {}} catch (e) {return {}}};
  const put = v => {try {localStorage.setItem(KEY, JSON.stringify(v))} catch (e) {}};
  const CSS = `.alv-g label{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--line)}.alv-g .pts{margin-left:auto;color:var(--mut);white-space:nowrap}.alv-res{font-size:1.05em;line-height:1.5}.alv-k{display:inline-block;padding:2px 8px;border-radius:8px;font-weight:700;color:#fff}`;
  const box = (arr, v) => arr.map(([id, l, p]) => `<label><input type="checkbox" id="${id}"${v[id] ? ' checked' : ''}><span>${esc(l)}</span><span class="pts">+${p}</span></label>`).join('');
  const pill = (t, c) => `<span class="alv-k" style="background:${c}">${t}</span>`;
  function hitung() {
    const v = {}; document.querySelectorAll('[id^=al_],[id^=pa_]').forEach(e => {v[e.id] = e.checked}); put(v);
    const sum = a => a.reduce((t, [id, , p]) => t + (v[id] ? p : 0), 0);
    const a = sum(ALV), p = sum(PAS), oa = document.getElementById('alvOut'), op = document.getElementById('pasOut');
    if (oa) {
      const k = a < 4 ? ['Rendah', '#2e7d32', 'Apendisitis kecil kemungkinannya, tetapi BELUM tersingkir sepenuhnya. Periksa ulang bila nyeri menetap atau memburuk (kontrol 12–24 jam / observasi); pikirkan diagnosis lain.']
        : a <= 6 ? ['Sedang', '#f9a825', 'Mungkin apendisitis → pencitraan (USG; CT bila USG tidak jelas pada dewasa) atau observasi dengan pemeriksaan ulang.']
        : ['Tinggi', '#c62828', 'Curiga kuat → puasa, infus, analgetik, konsul Sp.B segera.'];
      oa.innerHTML = `<div class="alv-res">Alvarado <b>${a}</b>/10 · ${pill(k[0], k[1])}<br><b>${esc(k[2])}</b></div><div class="meta" style="margin-top:6px">Pita asli Alvarado 1986: &lt;5 kecil kemungkinan (penulis asli: "non-appendicitis") · 5–6 cocok (observasi) · 7–8 mungkin · 9–10 sangat mungkin. Skor rendah lebih berguna untuk <i>menyingkirkan</i> daripada memastikan; skor tinggi tidak menggantikan penilaian Sp.B. Hamil, lansia, dan imunokompromais sering atipikal.</div>`;
    }
    if (op) {
      const k = p >= 8 ? ['Tinggi', '#c62828', 'Risiko tinggi → konsul Sp.B (anak) segera; USG untuk konfirmasi.'] : p >= 4 ? ['Tidak pasti', '#f9a825', 'Zona tengah → USG abdomen dan/atau observasi dengan pemeriksaan ulang berkala.'] : ['Lebih rendah', '#ef6c00', 'PAS <4 TIDAK cukup aman untuk memulangkan tanpa evaluasi lanjut (AAFP 2023). Edukasi tanda bahaya, kontrol ulang 12–24 jam, atau USG.'];
      op.innerHTML = `<div class="alv-res">PAS <b>${p}</b>/10 · ${pill(k[0], k[1])}<br><b>${esc(k[2])}</b></div>`;
    }
  }
  function rAlv() {
    const $ = id => document.getElementById(id);
    $('chips').innerHTML = ''; $('q').placeholder = 'Skor Alvarado / PAS';
    const v = get();
    $('view').innerHTML = `<div class="card"><h3>🩺 Skor Alvarado (MANTRELS), apendisitis akut</h3>
      <div class="meta">Dipakai terutama untuk DEWASA dengan nyeri perut kanan bawah. <span class="tag t-ok">✓ poin & batas dicocokkan AAFP 2026</span></div>
      <div class="alv-g" style="margin-top:6px"><div class="meta"><b>Gejala</b></div>${box(ALV.slice(0, 3), v)}<div class="meta"><b>Tanda</b></div>${box(ALV.slice(3, 6), v)}<div class="meta"><b>Lab (darah lengkap)</b></div>${box(ALV.slice(6), v)}</div>
      <div class="out" id="alvOut"></div>
      <div class="src">Alvarado 1986; batas &lt;4 / 4–6 / ≥7: AAFP POC Guide Jun 2026 (batas berbeda antar studi).</div></div>
      <div class="card"><h3>👧 Anak: batas pemakaian Alvarado & PAS</h3>
      <div class="meta">Pada anak, kedua skor hanya <b>alat bantu</b>, bukan penentu operasi atau pulang. <span class="tag t-ok">✓ AAFP 2023</span></div>
      <ul><li>Meta-analisis 11 studi anak: Alvarado <b>&lt;4</b> → peluang apendisitis ±1–2% (risiko rendah, bukan nol: periksa ulang bila nyeri menetap/memburuk); <b>≥9</b> → ±81–90%.</li><li>PAS <b>≥8</b> = risiko tinggi (setara Alvarado). PAS <b>&lt;4</b> tidak cukup rendah untuk dianggap aman.</li><li>Skor di tengah (Alvarado 4–8 / PAS 4–7): USG abdomen (lini pertama pada anak, hindari radiasi CT) atau observasi + periksa ulang.</li><li>Jangan pakai skor untuk menunda konsul bila ada peritonitis difus, syok, atau curiga perforasi.</li></ul><div class="meta">Dua butir terakhir = penataan klinis, bukan kutipan AAFP.</div></div>
      <div class="card"><h3>Pediatric Appendicitis Score (PAS)</h3>
      <div class="alv-g">${box(PAS, v)}</div><div class="out" id="pasOut"></div>
      <div class="src">Samuel 2002; poin sesuai tabel studi PMC5006246 (2016) & AAFP 2023. Studi lain memakai PAS ≤3 rendah / ≥7 tinggi.</div></div>
      <button class="btn" id="alvReset">Kosongkan</button>`;
    document.querySelectorAll('.alv-g input').forEach(e => e.onchange = hitung);
    $('alvReset').onclick = () => {put({}); rAlv()};
    hitung();
  }
  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'alvarado', slot: 'tatalaksana', urut: 5, ikon: '🩺', judul: 'Skor Alvarado / PAS', buka: false,
    render: p => /^Apendisitis/.test(p.n) ? `<p>Alvarado (dewasa): &lt;4 kecil kemungkinan (belum tersingkir, periksa ulang bila nyeri menetap/memburuk) · 4–6 pencitraan/observasi · ≥7 konsul Sp.B dini. Anak: Alvarado &lt;4 risiko rendah; PAS ≥8 risiko tinggi, PAS &lt;4 belum aman.</p><a class="btn" href="#alvarado" style="display:inline-block;text-decoration:none">Hitung skor Alvarado / PAS →</a> <span class="tag t-ok">✓ AAFP 2023/2026</span>` : ''
  });
  function pasang() {
    const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    const D = window.DOKTERCU; if (!D) return;
    esc = D.esc || esc; D.R.alvarado = rAlv;
    if (location.hash.slice(1) === 'alvarado') {D.st.t = 'alvarado'; D.render()}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
