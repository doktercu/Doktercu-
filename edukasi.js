/* Add-on "Edukasi pasien" — Doktercu Jaga IGD.
   Memakai pola resmi window.KARTU_EKSTRA (slot 'konsul', lihat FORMAT-TAMBAHAN.md): tampil tepat setelah
   bagian Konsul di kartu penyakit yang punya entri di window.EDUKASI (data-edukasi.js).
   Muat SETELAH data-edukasi.js (boleh sebelum atau sesudah app.js). */
(function () {
  const esc = s => (window.DOKTERCU && window.DOKTERCU.esc || (s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))))(s);
  const BAG = [
    ['apa', '🧠', 'Penyakitnya apa'],
    ['obat', '💊', 'Cara memakai obat'],
    ['rumah', '🏠', 'Perawatan di rumah'],
    ['cegah', '🛡️', 'Pencegahan'],
    ['bahaya', '🚨', 'SEGERA kembali ke IGD bila'],
    ['kontrol', '📅', 'Kapan kontrol'],
    ['tb', '❓', 'Cek pemahaman (minta pasien/keluarga mengulang)'],
    ['rawat', '🛏️', 'Bila dirawat: penjelasan untuk keluarga']
  ];
  const arr = v => Array.isArray(v) ? v : v ? [v] : [];

  const css = document.createElement('style');
  css.textContent = `.edu h4{margin:12px 0 4px;font-size:.95rem}.edu h4:first-child{margin-top:2px}.edu ul{margin:0 0 4px;padding-left:20px}.edu li{margin:3px 0}
.edu .bhy{background:var(--warn);border-left:4px solid var(--red);border-radius:8px;padding:6px 10px 6px 6px}
.edu .tbq{background:var(--hi);border-radius:8px;padding:6px 10px 6px 6px}
.edu .ebtn{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 8px}.edu .ebtn button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:8px 12px;font:inherit;font-weight:600}
.edu .vt{font-size:.72rem;font-weight:500;margin-left:4px}
#eduOv{position:fixed;inset:0;z-index:9999;background:var(--bg);color:var(--ink);overflow:auto;padding:max(16px,env(safe-area-inset-top)) 18px 40px;font-size:1.25rem;line-height:1.55}
#eduOv h2{font-size:1.5rem;margin:0 0 6px}#eduOv h3{font-size:1.25rem;margin:22px 0 6px}#eduOv ul{padding-left:24px;margin:0}#eduOv li{margin:6px 0}
#eduOv .bhy{background:var(--warn);border-left:6px solid var(--red);border-radius:10px;padding:8px 12px 8px 8px}
#eduOv .x{position:sticky;top:0;float:right;font-size:1.1rem;border:0;border-radius:12px;padding:10px 16px;background:var(--navy);color:#fff;font-weight:700}`;
  document.head.appendChild(css);

  function ver(e, k) {
    if (k === 'tb') return '';
    const ok = String(e.vb || '').split(',').map(s => s.trim()).includes(k);
    return ok ? '<span class="tag t-ok vt">✓ sumber</span>' : '<span class="tag t-uv vt">belum terverifikasi</span>';
  }
  function list(k, v) {
    const L = arr(v);
    const cls = k === 'bahaya' ? ' class="bhy"' : k === 'tb' ? ' class="tbq"' : '';
    return `<ul${cls}>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }
  function eduHTML(p, e) {
    const body = BAG.filter(([k]) => arr(e[k]).length).map(([k, ic, t]) => `<h4>${ic} ${t}${ver(e, k)}</h4>${list(k, e[k])}`).join('');
    return `<div class="ebtn"><button type="button" data-eduv="${esc(p.n)}">🔍 Tunjukkan ke pasien</button><button type="button" data-educ="${esc(p.n)}">📋 Salin untuk WhatsApp</button></div>
      <div class="meta">Bahasa sehari-hari, siap dibacakan. Sesuaikan dengan obat & jadwal yang benar-benar Anda berikan.</div>
      ${body}
      ${e.cat ? `<div class="ver"><b>Catatan untuk dokter:</b> ${esc(e.cat)}</div>` : ''}
      <div class="src">Rujukan acuan: ${esc(arr(e.src).join('; '))}. ${e.vb?'Hanya bagian berlabel hijau yang sudah dicocokkan ke sumber; bagian oranye belum, jangan dianggap pasti.':'Belum ada bagian yang dicocokkan ke sumber: seluruh isi masih perlu dicek dokter.'}</div>`;
  }
  function plain(p, e) {
    const out = [`EDUKASI: ${p.n}`];
    BAG.filter(([k]) => k !== 'tb' && k !== 'rawat' && arr(e[k]).length).forEach(([k, , t]) => {
      out.push('', `*${t}*`); arr(e[k]).forEach(x => out.push('- ' + x));
    });
    out.push('', 'Bila ragu, segera datang ke IGD terdekat.');
    return out.join('\n');
  }
  function overlay(p, e) {
    const o = document.createElement('div'); o.id = 'eduOv';
    const big = BAG.filter(([k]) => k !== 'tb' && k !== 'rawat' && arr(e[k]).length)
      .map(([k, ic, t]) => `<h3>${ic} ${t}</h3>${list(k, e[k])}`).join('');
    o.innerHTML = `<button class="x" type="button" data-eduz>Tutup ✕</button><h2>${esc(p.n)}</h2>${big}`;
    document.body.appendChild(o); document.body.style.overflow = 'hidden';
    o.addEventListener('click', ev => {if (ev.target.closest('[data-eduz]')) {o.remove(); document.body.style.overflow = ''}});
  }
  function find(n) {return (window.PENYAKIT || []).find(x => x.n === n)}

  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'edukasi', slot: 'konsul', urut: 10, ikon: '🗣️', judul: 'Edukasi pasien & keluarga', buka: true, kelas: 'edu',
    render: p => {const e = (window.EDUKASI || {})[p.n]; return e ? eduHTML(p, e) : ''}
  });

  document.addEventListener('click', async ev => {
    const v = ev.target.closest('[data-eduv]'), c = ev.target.closest('[data-educ]');
    if (!v && !c) return;
    const n = (v || c).dataset[v ? 'eduv' : 'educ'], e = (window.EDUKASI || {})[n], p = find(n);
    if (!e || !p) return;
    if (v) {overlay(p, e); return}
    try {await navigator.clipboard.writeText(plain(p, e)); c.textContent = 'Tersalin ✓'} catch (err) {c.textContent = 'Gagal menyalin'}
  });
})();
