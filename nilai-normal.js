/* Nilai normal elektrolit di bagian PALING ATAS kartu elektrolit (permintaan user 28 Des 2026: "Cantumkan nilai normalnya").
   KARTU_EKSTRA slot 'atas', tampil langsung tanpa dibuka. Dimuat sesudah app.js. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  // [nama, nilai normal, catatan anak/konversi]
  const NN = {
    na: ['Natrium (Na)', '135–145 mmol/L', 'sama untuk anak'],
    k: ['Kalium (K)', '3,5–5,0 mmol/L', 'neonatus sampai ±6,0'],
    cl: ['Klorida (Cl)', '98–106 mmol/L', ''],
    hco3: ['Bikarbonat (HCO₃)', '22–28 mmol/L', ''],
    ca: ['Kalsium total', '8,5–10,5 mg/dL (2,1–2,6 mmol/L)', 'koreksi bila albumin rendah'],
    cai: ['Kalsium ion', '1,1–1,3 mmol/L', ''],
    mg: ['Magnesium (Mg)', '0,7–1,0 mmol/L (±1,7–2,4 mg/dL)', ''],
    osm: ['Osmolalitas serum', '275–295 mOsm/kg', '']
  };
  // Derajat per kartu: [label, rentang, sumber, terverifikasi?]
  const DER = {
    Hiperkalemia: {fokus: 'k', d: [['Ringan', 'K 5,5–5,9'], ['Sedang', 'K 6,0–6,4'], ['Berat', 'K ≥6,5 (atau ada perubahan EKG)']], src: 'UK Kidney Association 2026 (dewasa); anak RCH: ringan 5,5–6,0, sedang 6,1–7,0, berat >7,0', ok: 1},
    Hipokalemia: {fokus: 'k', d: [['Ringan', 'K 3,0–3,4'], ['Sedang', 'K 2,5–2,9'], ['Berat', 'K <2,5 (atau ada gejala/perubahan EKG)']], src: 'Batas 3,0 dan 2,5 mengikuti NHS Highland (dosis oral per kadar); label ringan/sedang/berat = pembagian lazim', ok: 2},
    Hiponatremia: {fokus: 'na', d: [['Ringan', 'Na 130–134'], ['Sedang', 'Na 125–129'], ['Berat', 'Na <125']], src: 'Pedoman Eropa hiponatremia 2014 (ESE/ESICM/ERBP). Gejala lebih menentukan terapi daripada angka. Hiperglikemia: hitung Na terkoreksi dulu', ok: 1},
    Hipernatremia: {fokus: 'na', d: [['Hipernatremia', 'Na >145'], ['Waspada berat', 'Na >160 atau naik cepat (<24 jam)']], src: 'Batas >145: MSD Manual. Batas 160 = ambang praktik umum untuk konsul/rawat intensif', ok: 2}
  };
  const GAB = 'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)';
  const tag = ok => ok === 1 ? '<span class="tag t-ok">✓ dicocokkan</span>' : ok === 2 ? '<span class="tag" style="background:var(--line);color:var(--ink)">praktik umum</span>' : '<span class="tag t-uv">belum terverifikasi</span>';

  function tabel(fokus) {
    const urut = fokus === 'k' ? ['k', 'na', 'cl', 'hco3', 'ca', 'cai', 'mg', 'osm'] : ['na', 'k', 'osm', 'cl', 'hco3', 'ca', 'cai', 'mg'];
    return `<table class="pjt" style="width:100%;border-collapse:collapse;font-size:.95em">${urut.map(k => {
      const [n, v, c] = NN[k], f = fokus === k || (fokus === 'na' && k === 'osm');
      return `<tr style="${f ? 'font-weight:700;background:rgba(0,128,128,.10)' : ''}"><td style="padding:4px 6px;border-bottom:1px solid var(--line)">${esc(n)}</td><td style="padding:4px 6px;border-bottom:1px solid var(--line)">${esc(v)}${c ? `<div style="font-weight:400;color:var(--mut);font-size:.9em">${esc(c)}</div>` : ''}</td></tr>`;
    }).join('')}</table>`;
  }

  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'nilai-normal', slot: 'atas', urut: 5, mentah: true,
    render: p => {
      const x = DER[p.n] || (p.n === GAB ? {fokus: 'k'} : null);
      if (!x) return '';
      const der = x.d ? `<div style="margin-top:8px"><b>Derajat</b></div><table style="width:100%;border-collapse:collapse">${x.d.map(([a, b]) => `<tr><td style="padding:3px 6px;border-bottom:1px solid var(--line);width:38%">${esc(a)}</td><td style="padding:3px 6px;border-bottom:1px solid var(--line)"><b>${esc(b)}</b> mmol/L</td></tr>`).join('')}</table><div class="meta" style="margin-top:4px">${tag(x.ok)} ${esc(x.src)}</div>` : '';
      return `<div class="card" style="border-left:4px solid var(--teal);margin:8px 0">
        <div style="font-weight:700;margin-bottom:6px">📏 Nilai normal elektrolit (dewasa)</div>
        ${tabel(x.fokus)}
        <div class="meta" style="margin-top:4px">${tag(2)} Rentang rujukan umum (dicocokkan dengan MSD Manual untuk Na &amp; K). Tiap laboratorium RS punya rentang sendiri: pakai rentang yang tertulis di hasil lab.</div>
        ${der}
      </div>`;
    }
  });
})();
