/* Doktercu Jaga IGD — logika aplikasi */
(() => {
const OBAT = window.OBAT || [], PUY = window.PUYER || [], PEN = window.PENYAKIT || [], FORNAS = window.FORNAS || [];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = s => parseFloat(String(s).replace(',', '.'));
const f = (x, d = 2) => isFinite(x) ? (+(+x).toFixed(d)).toLocaleString('id-ID', {maximumFractionDigits: d}) : '–';
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const store = {get(k, d) {try {const v = localStorage.getItem('dc-' + k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
               set(k, v) {try {localStorage.setItem('dc-' + k, JSON.stringify(v))} catch (e) {}}};

const st = Object.assign({t: 'obat', cat: 'Semua', lvl: 'Semua', q: ''}, store.get('ui', {}));
st.q = '';
const kg = () => {const v = num($('bb').value); return v > 0 ? v : 0};

/* ---------- Berat badan & usia ---------- */
const AGES = [['Neonatus cukup bulan', 3.5], ['3 bulan', 6], ['6 bulan', 7.5], ['9 bulan', 8.5], ['1 tahun', 10],
  ...[2, 3, 4, 5].map(y => [y + ' tahun', (y + 4) * 2]), ...[6, 7, 8, 9, 10, 11, 12].map(y => [y + ' tahun', 3 * y + 7]), ['Dewasa', 60]];
$('age').innerHTML += AGES.map((a, i) => `<option value="${i}">${a[0]} (±${a[1]} kg)</option>`).join('');
$('bb').value = store.get('bb', '');
$('age').onchange = e => {const a = AGES[e.target.value]; if (a) {$('bb').value = a[1]; $('ageInfo').textContent = `BB estimasi usia ${a[0]} (rumus APLS). Pakai BB timbang bila ada.`; changed()}};
$('bb').oninput = () => {$('ageInfo').textContent = ''; changed()};
function changed() {store.set('bb', $('bb').value); refresh()}

/* ---------- Fornas ---------- */
const FN_KEY = {'Amoksisilin-klavulanat': 'amoksisilin 125 mg + asam klavulanat', 'Aspirin (asam asetilsalisilat)': 'asam asetilsalisilat',
  'Levetiracetam': 'levetirasetam', 'N-asetilsistein (overdosis parasetamol)': 'n-asetil sistein', 'Epinefrin (adrenalin)': 'epinefrin (adrenalin)',
  'Epinefrin nebul (croup)': 'epinefrin (adrenalin)', 'Dihidroartemisinin-piperakuin (DHP)': 'dihidroartemisinin 40', 'Kotrimoksazol': 'kotrimoksazol',
  'Vitamin K1 (fitomenadion)': 'fitomenadion', 'Imunoglobulin rabies (HRIG)': 'serum antirabies', 'Anti tetanus (HTIG)': 'human tetanus imunoglobulin',
  'Ipratropium bromida': 'ipratropium 0,5 mg + salbutamol', 'Prednison / prednisolon': 'prednison', 'Enoksaparin': 'enoksaparin',
  'Heparin (UFH)': 'heparin', 'Isosorbid dinitrat (ISDN)': 'isosorbid dinitrat', 'Insulin reguler': 'insulin regular', 'Gliseril guaiakolat (guaifenesin)': 'guaifenesin',
  'Magnesium sulfat (asma)': 'magnesium sulfat', 'Magnesium sulfat (preeklampsia/eklampsia)': 'magnesium sulfat', 'Natrium bikarbonat 8,4%': 'natrium bikarbonat',
  'Kalsium glukonas 10%': 'kalsium glukonat', 'Kalium klorida (KCl)': 'kalium klorida', 'Manitol 20%': 'manitol', 'Lidokain 2% (anestesi lokal)': 'lidokain',
  'Benzatin benzilpenisilin': 'benzatin benzilpenisilin', 'Budesonid nebul': 'budesonid', 'Klorfeniramin (CTM)': 'klorfeniramin', 'Metamizol (dipiron)': 'metamizol',
  'Hiosin butilbromida': 'hiosin butilbromida', 'Antasida doen': 'antasida', 'Bisakodil supositoria': 'bisakodil', 'Asam valproat': 'valproat', 'Natrium diklofenak': 'natrium diklofenak',
  'Artesunat injeksi': 'artesunat', 'Asam traneksamat': 'asam traneksamat', 'Asam mefenamat': 'asam mefenamat', 'Serum antibisa ular (SABU)': 'serum anti bisa ular'};
const FN_GENERIC = {'Kristaloid (NaCl 0,9% / RL)': 'Tercantum generik di Fornas 2026 bab 20.2 "Larutan mengandung elektrolit".',
  'Dekstrosa': 'Tercantum generik di Fornas 2026 bab 20.2 "Larutan mengandung karbohidrat".', 'NaCl 3%': 'Fornas 2026 bab 20.2 "larutan elektrolit pekat".',
  'Transfusi PRC': 'Produk darah (bukan item Fornas obat).'};
function fornasFor(o) {
  if (FN_GENERIC[o.n]) return {generic: FN_GENERIC[o.n]};
  const key = norm(FN_KEY[o.n] || o.n.split(/[ (\/]/)[0]);
  const hits = FORNAS.filter(x => norm(x[2]).includes(key));
  if (!hits.length) return null;
  const seen = new Set(), forms = []; let restr = '';
  hits.forEach(h => {h[4].forEach(([l, tp]) => {const k = l + tp; if (!seen.has(k)) {seen.add(k); forms.push([l, tp])}}); if (h[3] && !restr) restr = h[3]});
  return {forms, restr, cls: hits[0][0]};
}
const FN_NAMES = new Set();
OBAT.forEach(o => {o._fn = fornasFor(o); o._s = norm(o.n + ' ' + (o.al || '') + ' ' + o.k)});

/* ---------- Kartu obat ---------- */
const fr = x => {if (!isFinite(x)) return '–'; const q = Math.round(x * 4) / 4; const w = Math.floor(q), r = q - w;
  const fx = r === 0.25 ? '¼' : r === 0.5 ? '½' : r === 0.75 ? '¾' : ''; return (w ? w : (fx ? '' : '0')) + fx};
const VERI = (window.VER || {});
function isVer(o, j) {const v = VERI[o.n]; return !!(v && (v.r === 'all' || (Array.isArray(v.r) && v.r.includes(j))))}
function vb(o, j) {return isVer(o, j) ? '<span class="tag t-ok">✓ dicocokkan</span>' : '<span class="tag t-uv">belum terverifikasi</span>'}
function regHTML(o, r, j) {
  const w = kg(), u = r.u || o.u || 'mg';
  let h = `<div class="reg${isVer(o, j) ? '' : ' uv'}"><div class="ind">${esc(r.i)} ${vb(o, j)}</div>`;
  if (r.f) return h + `<div class="freq">${esc(r.f)}</div></div>`;
  if (r.b) {
    if (!w) return h + `<div class="meta">${r.b.map(b => esc(b[1]) + (b[0] < 999 ? ` (BB ≤${b[0]} kg)` : '')).join(' · ')}</div><div class="meta">Isi BB untuk memilih otomatis.</div></div>`;
    const b = r.b.find(b => w <= b[0]) || r.b[r.b.length - 1];
    return h + `<div class="res">${esc(b[1])}</div><div class="meta">sesuai BB ${f(w, 1)} kg</div></div>`;
  }
  const [lo, hi = lo] = r.mg, per = lo === hi ? f(lo, 3) : `${f(lo, 3)}–${f(hi, 3)}`;
  if (!w) return h + `<div class="res"><small>${per} ${u}/kg per kali</small></div><div class="freq">${esc(r.x || '')}</div>${r.max ? `<div class="meta">maks ${f(r.max, 3)} ${u}/kali</div>` : ''}${r.h ? `<div class="meta">${esc(r.h)}</div>` : ''}</div>`;
  let a = lo * w, b = hi * w, cap = false;
  if (r.max) {if (b > r.max) {b = r.max; cap = true} if (a > r.max) a = r.max}
  const dose = Math.abs(a - b) < 1e-9 ? f(a, 3) : `${f(a, 3)}–${f(b, 3)}`;
  const sed = (r.s || o.s || []).filter(s => s.c || s.t).map(s => {
    if (s.c) {const va = a / s.c, vb = b / s.c; return `<span>${esc(s.l)}: <b>${Math.abs(va - vb) < 1e-9 ? f(va, 2) : f(va, 2) + '–' + f(vb, 2)} mL</b></span>`}
    const ta = a / s.t, tb = b / s.t; if (tb < 0.2) return ''; return `<span>${esc(s.l)}: <b>${fr(ta) === fr(tb) ? fr(ta) : fr(ta) + '–' + fr(tb)} tab</b></span>`;
  }).join('');
  return h + `<div class="res">${dose} ${u}${cap ? '<span class="tag t-max">dosis maks</span>' : ''} <small>per kali</small></div>
    <div class="freq">${esc(r.x || '')}</div>${sed ? `<div class="sed">${sed}</div>` : ''}
    <div class="meta">${per} ${u}/kg${r.max ? ` · maks ${f(r.max, 3)} ${u}/kali` : ''}${r.h ? ` · ${esc(r.h)}` : ''}</div></div>`;
}
function verHTML(o) {
  const v = VERI[o.n], n = o.r.length, k = o.r.filter((r, j) => isVer(o, j)).length;
  let t = k === n ? `<b>Semua dosis anak di kartu ini sudah dicocokkan</b> ke: ${esc(v.s)}.`
    : k ? `<b>${k} dari ${n} regimen dicocokkan</b> ke: ${esc(v.s)}. Regimen bertanda oranye belum dicocokkan.`
    : `<b>Belum terverifikasi.</b> Dosis ditulis dari referensi asal di bawah tetapi belum dicocokkan langsung ke dokumennya. Cek ulang sebelum dipakai.`;
  if (v && v.n) t += ` <i>${esc(v.n)}</i>`;
  return `<div class="ver${k === n ? ' ok' : ''}">${t} <span class="meta">(cek ${esc(window.VER_DATE || '')}; dosis dewasa belum dicocokkan)</span></div>`;
}
function fnHTML(o) {
  const x = o._fn;
  if (!x) return `<div class="fn"><span class="tag t-nf">bukan Fornas 2026</span> Tidak tercantum di Formularium Nasional 2026.</div>`;
  if (x.generic) return `<div class="fn"><span class="tag t-fn">Fornas 2026</span> ${esc(x.generic)}</div>`;
  return `<div class="fn"><span class="tag t-fn">Fornas 2026</span> ${x.forms.map(([l, tp]) => esc(l) + (tp ? ' (FKTP ✓)' : ' (FKRTL)')).join('; ')}${x.restr ? `<br><i>Restriksi: ${esc(x.restr)}</i>` : ''}</div>`;
}
function drugCard(o) {
  return `<div class="card"><div class="cat">${esc(o.k)}</div><h3>${esc(o.n)}</h3>
    ${o.r.map((r, j) => regHTML(o, r, j)).join('')}
    ${o.dw ? `<div class="reg"><div class="ind">Dewasa</div><div class="freq">${esc(o.dw)}</div></div>` : ''}
    ${o.c ? `<div class="note">${esc(o.c)}</div>` : ''}${fnHTML(o)}${verHTML(o)}<div class="src">Referensi asal: ${esc(o.src || '-')}</div></div>`;
}
function fornasOnlyCard(x) {
  return `<div class="card"><div class="cat">${esc(x[0])}${x[1] ? ' · ' + esc(x[1]) : ''}</div><h3>${esc(x[2])} <span class="tag t-fn">Fornas 2026</span></h3>
    <div class="sed">${x[4].map(([l, tp]) => `<span>${esc(l)}${tp ? ' · FKTP ✓' : ' · FKRTL'}</span>`).join('')}</div>
    ${x[3] ? `<div class="meta" style="margin-top:6px"><i>Restriksi: ${esc(x[3])}</i></div>` : ''}
    <div class="fn">Dosis per BB belum diisi di aplikasi ini.</div></div>`;
}
const CATS = ['Semua', ...new Set(OBAT.map(o => o.k)), 'Fornas lengkap'];
function rObat() {
  $('q').placeholder = 'Ketik nama obat (mis. amoksisilin, ondansetron)…';
  $('chips').innerHTML = CATS.map(c => `<button class="chip${c === st.cat ? ' on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const q = norm(st.q.trim());
  if (st.cat === 'Fornas lengkap') {
    const L = FORNAS.filter(x => !q || norm(x[2] + ' ' + x[0] + ' ' + x[1]).includes(q));
    $('view').innerHTML = `<div class="meta" style="margin-bottom:8px">${L.length} entri Fornas 2026${q ? '' : ' (ketik untuk menyaring)'}.</div>` + L.slice(0, 120).map(x => {
      const o = OBAT.find(o => o._fn && o._fn.forms && norm(x[2]).includes(norm(FN_KEY[o.n] || o.n.split(/[ (\/]/)[0])));
      return o ? drugCard(o) : fornasOnlyCard(x);
    }).join('') + (L.length > 120 ? '<div class="empty">Ketik nama untuk melihat sisanya.</div>' : '');
    return;
  }
  const L = OBAT.filter(o => (st.cat === 'Semua' || o.k === st.cat) && (!q || o._s.includes(q)));
  let html = L.map(drugCard).join('');
  if (q) {
    const extra = FORNAS.filter(x => norm(x[2]).includes(q) && !L.some(o => o._fn && o._fn.forms && norm(x[2]).includes(norm(FN_KEY[o.n] || o.n.split(/[ (\/]/)[0]))));
    if (extra.length) html += `<div class="meta" style="margin:12px 0 6px">Juga ada di Fornas 2026 (dosis belum diisi):</div>` + extra.slice(0, 15).map(fornasOnlyCard).join('');
  }
  $('view').innerHTML = html || '<div class="empty">Obat tidak ditemukan. Coba nama generik, atau pilih "Fornas lengkap".</div>';
}

/* ---------- Puyer ---------- */
const pState = Object.assign({n: 10, fr: 3, on: {}}, store.get('puyer', {}));
PUY.forEach(p => {if (pState.on[p.id] == null) pState.on[p.id] = !!p.on});
function rPuyer() {
  $('chips').innerHTML = '';
  $('q').placeholder = 'Saring komponen puyer…';
  const q = norm(st.q.trim());
  $('view').innerHTML = `<div class="card"><h3>Racikan puyer otomatis dari BB</h3>
    <div class="meta">Centang obat yang ingin dipuyerkan. Dosis per bungkus dihitung dari BB, jumlah tablet dibulatkan ke ¼ tablet.</div>
    <div class="f"><div><label for="pN">Jumlah bungkus</label><input id="pN" inputmode="numeric" value="${pState.n}"></div>
    <div><label for="pF">Diminum sehari</label><select id="pF">${[2, 3, 4].map(x => `<option value="${x}"${x == pState.fr ? ' selected' : ''}>${x} x 1 bungkus</option>`).join('')}</select></div></div>
    <div id="pList">${PUY.filter(p => !q || norm(p.n).includes(q)).map(p => `<label class="pr"><input type="checkbox" data-p="${p.id}" ${pState.on[p.id] ? 'checked' : ''}>
      <span style="flex:1"><b>${esc(p.n)}</b> ${p.fornas ? '<span class="tag t-fn">Fornas</span>' : '<span class="tag t-nf">non-Fornas</span>'}<br>
      <span class="meta">${p.d ? f(p.d, 2) + ' mg/kg/hari' : f(p.k, 2) + ' mg/kg/kali'} · tab ${p.tab.map(t => f(t, 2)).join('/')} mg${p.usia ? ' · usia ' + esc(p.usia) : ''}</span></span></label>`).join('')}</div>
    <div id="pOut"></div></div><div id="pNotes"></div>`;
  $('pNotes').innerHTML = `<div class="card"><h3>Catatan penting puyer batuk anak</h3><div class="sec"><ul>
    <li>Obat batuk-pilek bebas tidak dianjurkan untuk anak &lt;2 tahun (FDA); label produsen menulis jangan untuk &lt;4 tahun.</li>
    <li>Madu ½–1 sendok teh sebelum tidur (usia &gt;1 tahun) lebih efektif daripada obat batuk.</li>
    <li>Jangan gabungkan antihistamin sedatif (CTM) pada batuk berdahak, dan jangan gabungkan mukolitik dengan antitusif.</li>
    <li>Steroid & salbutamol hanya bila ada indikasi (wheezing/asma/alergi berat), bukan untuk batuk-pilek biasa.</li>
    <li>Ambroksol, bromheksin, dan GG tidak tercantum di Formularium Nasional 2026.</li></ul></div>
    ${PUY.map(p => `<div class="meta" style="margin-top:6px"><b>${esc(p.n)}:</b> ${esc(p.x)} <i>(${esc(p.src)})</i> ${(window.VER_PUY || {})[p.id] ? '<span class="tag t-ok">✓ dicocokkan: ' + esc(window.VER_PUY[p.id]) + '</span>' : '<span class="tag t-uv">belum terverifikasi</span>'}</div>`).join('')}</div>`;
  puyer();
}
function puyer() {
  const o = $('pOut'); if (!o) return;
  pState.n = Math.max(1, Math.round(num($('pN').value) || 10)); pState.fr = +$('pF').value;
  document.querySelectorAll('[data-p]').forEach(e => pState.on[e.dataset.p] = e.checked);
  store.set('puyer', pState);
  const w = kg(); if (!w) {o.innerHTML = '<div class="out">Isi berat badan di atas dulu.</div>'; return}
  const N = pState.n, F = pState.fr, days = N / F;
  const rows = PUY.filter(p => pState.on[p.id]).map(p => {
    let per = p.d ? p.d * w / F : p.k * w, cap = false;
    const daily = per * F; if (daily > p.mx) {per = p.mx / F; cap = true}
    const t = p.tab.find(t => per * N / t >= 1) || p.tab[0];
    const tabs = Math.ceil(per * N / t * 4 - 1e-9) / 4, real = tabs * t / N;
    return {p, per, cap, t, tabs, real};
  });
  if (!rows.length) {o.innerHTML = '<div class="out">Pilih minimal satu obat.</div>'; return}
  o.innerHTML = `<div class="out">BB <b>${f(w, 1)} kg</b> · ${N} bungkus · ${F}x sehari = cukup <b>${f(days, 1)} hari</b></div>
   <table class="pt"><thead><tr><th>Obat</th><th>Per bungkus</th><th>Untuk ${N} bks</th></tr></thead><tbody>
   ${rows.map(r => `<tr><td><b>${esc(r.p.n)}</b>${r.cap ? '<span class="tag t-max">maks</span>' : ''}${(window.VER_PUY || {})[r.p.id] ? '' : '<span class="tag t-uv">belum terverifikasi</span>'}<br><span class="meta">tab ${f(r.t, 2)} mg</span></td>
     <td>${f(r.per, 2)} mg<br><span class="meta">nyata ${f(r.real, 2)} mg</span></td><td><b style="font-size:18px;color:var(--teal)">${fr(r.tabs)} tab</b></td></tr>`).join('')}</tbody></table>
   <div class="rx" id="rx">R/ ${rows.map(r => `${r.p.n} ${f(r.t, 2)} mg  ${fr(r.tabs)} tab`).join('\n    ')}\n    m.f. pulv. dtd no. ${N}\n    S ${F} dd pulv I</div>
   <button class="btn" id="cpy" style="margin-top:8px">Salin resep</button>`;
}

/* ---------- Infus ---------- */
const iState = Object.assign({cair: 'RL', vol: 500, jam: 8, fak: 20}, store.get('infus', {}));
const CAIR = ['RL', 'NaCl 0,9%', 'D5%', 'D5 ½NS', 'D5 ¼NS', 'KaEN 3B', 'Asering', 'Lainnya'];
function rInfus() {
  $('chips').innerHTML = '';
  $('q').placeholder = 'Ketik cepat, mis. "RL 500/8 jam"';
  $('view').innerHTML = `<div class="card"><h3>Tetesan infus (tetes per menit)</h3>
   <div class="f"><div><label for="iC">Cairan</label><select id="iC">${CAIR.map(c => `<option${c === iState.cair ? ' selected' : ''}>${c}</option>`).join('')}</select></div>
   <div><label for="iV">Volume (mL)</label><input id="iV" inputmode="decimal" value="${iState.vol}"></div>
   <div><label for="iJ">Habis dalam (jam)</label><input id="iJ" inputmode="decimal" value="${iState.jam}"></div>
   <div><label for="iF">Set infus</label><select id="iF"><option value="20"${iState.fak == 20 ? ' selected' : ''}>Makro 20 tts/mL</option><option value="15"${iState.fak == 15 ? ' selected' : ''}>Makro 15 tts/mL</option><option value="60"${iState.fak == 60 ? ' selected' : ''}>Mikro 60 tts/mL</option></select></div></div>
   <div id="iOut"></div></div>
   <div class="card"><h3>Infus obat vasoaktif (mcg/kg/menit ↔ mL/jam)</h3>
   <div class="f"><div><label for="vO">Obat (mg) dalam spuit</label><input id="vO" inputmode="decimal" value="4"></div><div><label for="vV">Total volume (mL)</label><input id="vV" inputmode="decimal" value="50"></div>
   <div><label for="vD">Dosis (mcg/kg/menit)</label><input id="vD" inputmode="decimal" value="0,1"></div><div><label for="vR">atau kecepatan (mL/jam)</label><input id="vR" inputmode="decimal" value=""></div></div>
   <div id="vOut"></div></div>
   <div class="card"><h3>Rehidrasi diare anak (WHO) & luka bakar (Parkland)</h3>
   <div class="f"><div><label for="pT">% luas luka bakar (TBSA)</label><input id="pT" inputmode="decimal" value="20"></div></div><div id="rOut"></div></div>`;
  infus();
}
function parseQuick(s) {
  const m = s.match(/([a-z0-9%½¼ ,.]+?)?\s*(\d+[.,]?\d*)\s*(ml|cc)?\s*(\/|per|dalam)\s*(\d+[.,]?\d*)\s*(jam|j|h|menit|mnt)?/i);
  if (!m) return;
  $('iV').value = m[2]; let j = num(m[5]); if (/men|mnt/i.test(m[6] || '')) j = j / 60; $('iJ').value = f(j, 3);
  const nm = (m[1] || '').trim().toLowerCase();
  const c = CAIR.find(c => nm && norm(c).startsWith(norm(nm).slice(0, 2))); if (c) $('iC').value = c;
}
function maint(w) {return w <= 10 ? w * 100 : w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20}
function infus() {
  if (!$('iOut')) return;
  const w = kg(), vol = num($('iV').value), jam = num($('iJ').value), fak = +$('iF').value;
  Object.assign(iState, {cair: $('iC').value, vol, jam, fak}); store.set('infus', iState);
  let h = '';
  if (vol > 0 && jam > 0) {
    const mlj = vol / jam, tpm = mlj * fak / 60;
    h += `<div class="out"><div class="meta">${esc(iState.cair)} ${f(vol, 0)} mL dalam ${f(jam, 2)} jam</div>
      <div class="big">${f(tpm, 0)} tpm</div><div>${fak == 60 ? 'mikro' : 'makro ' + fak} · = ${f(mlj, 1)} mL/jam · 1 tetes tiap ${f(60 / tpm, 1)} detik</div>
      <div class="meta">Set lain: makro 20 = ${f(mlj * 20 / 60, 0)} tpm · makro 15 = ${f(mlj * 15 / 60, 0)} tpm · mikro = ${f(mlj, 0)} tpm</div></div>`;
    if (w) {
      const m = maint(w), mj = m / 24, pct = mlj / mj * 100;
      h += `<div class="note">Kebutuhan rumatan BB ${f(w, 1)} kg (Holliday-Segar): <b>${f(m, 0)} mL/hari = ${f(mj, 1)} mL/jam</b> (makro 20: ${f(mj / 3, 0)} tpm). Tetesan ini = <b>${f(pct, 0)}%</b> rumatan${pct > 150 ? ' — melebihi rumatan, pastikan memang untuk resusitasi/defisit.' : pct < 60 ? ' — di bawah rumatan.' : '.'}</div>`;
    }
  } else h = '<div class="out">Isi volume dan lama infus.</div>';
  $('iOut').innerHTML = h;
  const o = num($('vO').value), v = num($('vV').value), d = num($('vD').value), r = num($('vR').value);
  let s = '';
  if (o > 0 && v > 0) {const c = o * 1000 / v; s = `Konsentrasi <b>${f(c, 1)}</b> mcg/mL<br>`;
    if (!w) s += 'Isi BB untuk menghitung.'; else {if (d > 0) s += `${f(d, 3)} mcg/kg/menit = <b>${f(d * w * 60 / c, 2)} mL/jam</b><br>`; if (r > 0) s += `${f(r, 2)} mL/jam = <b>${f(r * c / 60 / w, 3)} mcg/kg/menit</b><br>`}
    s += '<span class="meta">Rentang lazim: norepinefrin 0,05–0,5 · epinefrin 0,05–0,5 · dobutamin 2–20 · dopamin 5–20 mcg/kg/menit.</span>'}
  $('vOut').innerHTML = `<div class="out">${s}</div>`;
  const t = num($('pT').value);
  $('rOut').innerHTML = w ? `<div class="out"><b style="font-size:16px">Rencana B</b> oralit 75 mL/kg = <b>${f(w * 75, 0)} mL</b> dalam 3 jam<br>
    <b style="font-size:16px">Rencana C</b> RL 100 mL/kg = ${f(w * 100, 0)} mL: 30 mL/kg (<b>${f(w * 30, 0)} mL</b>) dalam 1 jam bila &lt;12 bulan / 30 menit bila ≥1 th, lalu 70 mL/kg (<b>${f(w * 70, 0)} mL</b>) dalam 5 jam / 2½ jam
    ${t > 0 ? `<br><b style="font-size:16px">Parkland</b> 4 mL × ${f(w, 1)} kg × ${f(t, 0)}% = <b>${f(4 * w * t, 0)} mL/24 jam</b>: ½ (${f(2 * w * t, 0)} mL) dalam 8 jam pertama sejak kejadian, ½ dalam 16 jam berikutnya. Titrasi urin 0,5 mL/kg/jam (anak 1 mL/kg/jam). Pedoman ABA 2023 memakai rentang 2–4 mL/kg/%TBSA; titrasi ke urin lebih penting daripada rumus.` : ''}</div>` : '<div class="out">Isi BB dulu.</div>';
}

/* ---------- Penyakit ---------- */
/* SKD 2026 (Kepkonsil KKI HK.01.02/KKI/2183/2026): T = Tuntas, R = Tatalaksana awal dan rujuk, - = tidak tercantum eksplisit */
const K26 = {'Reaksi anafilaktik':['T'],'Urtikaria akut & reaksi gigitan serangga':['T'],'Hipoglikemia ringan':['T'],
 'Kejang demam':['T','Kejang demam sederhana = Tuntas; kejang demam komplikata = Tatalaksana awal & rujuk'],
 'Asma bronkial (serangan ringan–sedang)':['T','Asma bronkial = Tuntas; status asmatikus = rujuk'],
 'Pneumonia & bronkopneumonia':['R','BERUBAH: SKDI 2012 tingkat 4A, SKD 2026 memasukkan bronkopneumonia & CAP ke Tatalaksana awal & rujuk'],
 'Gastroenteritis akut dengan dehidrasi':['T'],'Demam dengue & demam berdarah dengue (tanpa syok)':['T','Demam dengue, DHF = Tuntas; syok = rujuk'],
 'Gastritis & dispepsia':['T'],'Infeksi saluran kemih & pielonefritis tanpa komplikasi':['T'],
 'Hipertensi urgensi':['R','SKD 2026: hipertensi derajat 1–2 stabil = Tuntas; krisis hipertensi (termasuk urgensi) = Tatalaksana awal & rujuk'],
 'Epistaksis':['T','Epistaksis anterior/ringan = Tuntas; posterior/sedang-berat = rujuk'],'Benda asing di hidung & telinga':['T'],
 'Vulnus laseratum & punctum':['T'],'Luka bakar derajat 1 & 2 (ringan)':['T','Luka bakar derajat 1 = Tuntas; derajat 2 >10% = Tatalaksana awal & rujuk'],
 'Malaria (tanpa komplikasi)':['T','Malaria serebral = rujuk'],'Tetanus':['-','Tidak tercantum di SKD 2026 (SKDI 2012: 4A)'],'Vertigo (BPPV)':['T'],
 'Henti jantung (cardiorespiratory arrest)':['R'],'Syok (hipovolemik, distributif, kardiogenik, obstruktif)':['R'],
 'Sepsis & syok sepsis':['R','SKD 2026 mencantumkan syok septik; sepsis tanpa syok tidak disebut eksplisit'],
 'Sindrom koroner akut (angina tidak stabil, NSTEMI, STEMI)':['R'],'Gagal jantung akut & edema paru':['R'],
 'Takiaritmia (SVT, VT, fibrilasi atrium/flutter)':['R'],'Bradiaritmia & blok AV':['R','SKD 2026: sinus bradikardi = Tuntas; bradikardi simtomatik = rujuk'],
 'Krisis hipertensi emergensi & ensefalopati hipertensi':['R'],'Status asmatikus (asma akut berat)':['R'],'PPOK eksaserbasi akut':['R'],
 'Bronkiolitis akut':['R'],'Pneumotoraks & pneumotoraks ventil (tension)':['R'],'Aspirasi benda asing (tersedak)':['R'],
 'Efusi pleura masif & hematotoraks':['R'],'Difteri':['R'],'Status epileptikus':['R'],'Meningitis & ensefalitis':['R'],
 'Stroke akut (infark serebral, perdarahan intraserebral, perdarahan subarakhnoid) & TIA':['R'],'Koma & penurunan kesadaran':['R'],
 'Cedera kepala':['R','SKD 2026: hematom epidural/subdural, fraktur basis kranii, amnesia pasca trauma = rujuk'],
 'Guillain-Barré syndrome & krisis miastenia':['R'],'Kompresi medula spinalis akut':['R'],'Rabies':['R']};
PEN.forEach(p => {if (!p.k26) {const m = K26[p.n] || ['-']; p.k26 = m[0]; if (m[1]) p.kn = m[1]} if (p.k26 === 'T' && !p.kn) {} });
const LV = {T: 'Tuntas oleh dokter', R: 'Tatalaksana awal & konsul spesialis', '-': 'Tidak tercantum eksplisit di SKD 2026'};
const ORD = {T: 0, R: 1, '-': 2};
function rPenyakit() {
  $('q').placeholder = 'Cari penyakit, gejala, atau obat…';
  const lv = [['Semua','Semua'],['T','Tuntas'],['R','Awal & konsul'],['-','Tidak eksplisit']];
  if (!lv.some(x => x[0] === st.lvl)) st.lvl = 'Semua';
  $('chips').innerHTML = lv.map(([c, l]) => `<button class="chip${c === st.lvl ? ' on' : ''}" data-l="${c}">${l} (${c === 'Semua' ? PEN.length : PEN.filter(p => p.k26 === c).length})</button>`).join('');
  const q = norm(st.q.trim());
  const L = PEN.filter(p => (st.lvl === 'Semua' || p.k26 === st.lvl) && (!q || norm([p.n, p.s, p.pato, ...(p.px || []), ...(p.pp || [])].join(' ')).includes(q)))
    .sort((a, b) => (ORD[a.k26] ?? 9) - (ORD[b.k26] ?? 9) || a.s.localeCompare(b.s) || a.n.localeCompare(b.n));
  let last = '';
  $('view').innerHTML = `<div class="meta" style="margin-bottom:8px"><b>Tampil ${L.length} dari total ${PEN.length} penyakit</b> · dikelompokkan menurut Standar Kompetensi Dokter 2026 (Kepkonsil KKI HK.01.02/KKI/2183/2026). Tingkat SKDI 2012 ditampilkan sebagai pembanding.</div>` +
    L.map(p => {const head = p.k26 !== last ? `<h3 style="margin:14px 2px 8px;font-size:15px">${esc(LV[p.k26])}</h3>` : ''; last = p.k26;
      const KS = (window.KONSUL || {})[p.n];
      const tg = p.k26 === 'T' ? '<span class="tag t-4A">Tuntas</span>' : p.k26 === 'R' ? `<span class="tag t-3B">Konsul ${esc(KS ? KS.sp.split(/[;(\/]/)[0].trim() : 'spesialis')}</span>` : '<span class="tag t-nf">—</span>';
      return head + `<details class="card"${q ? ' open' : ''}><summary><span><span class="cat">${esc(p.s)}</span><br><b style="font-size:16.5px">${esc(p.n)}</b> ${tg} ${((window.VER_PEN || {})[p.n] || (window.VER_ISI || {})[p.n]) ? '<span class="tag t-ok">✓ sebagian</span>' : '<span class="tag t-uv">belum terverifikasi</span>'}</span></summary>
      <div class="meta">SKD 2026: ${esc(p.k26 === 'R' ? 'Tatalaksana awal dan rujuk (istilah resmi)' : LV[p.k26])}${p.k && p.k !== '-' ? ' · SKDI 2012: ' + esc(p.k) : ''}${p.kn ? '<br>' + esc(p.kn) : ''}</div>
      <div class="sec"><h4>Patomekanisme</h4><p>${esc(p.pato)}</p></div>
      <div class="sec"><h4>Pemeriksaan fisik yang relevan</h4><ul>${p.px.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      ${p.pj ? `<div class="sec"><h4>Penunjang</h4><p>${esc(p.pj)}</p></div>` : ''}
      <div class="sec"><h4>Pertolongan pertama & tatalaksana awal</h4><ol>${p.pp.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
      <div class="sec"><h4>Konsul ke siapa & kapan</h4>${KS ? `<p><b>Konsul: ${esc(KS.sp)}</b></p><p>${esc(KS.ks)}</p>` : `<p>${esc(p.rj)}</p>`}<p class="meta">${/rj/.test(((window.VER_ISI||{})[p.n]||[""])[0]) ? "Kriteria konsul dicocokkan ke sumber di atas." : "Saran mengikuti kebiasaan IGD RS; belum dicocokkan ke sumber. Ikuti alur konsul RS Anda."} Bila spesialis atau fasilitas yang dibutuhkan tidak ada di RS ini, rujuk ke RS yang memilikinya.</p></div>
      ${(w => w ? `<div class="ver ok"><span class="tag t-ok">✓ isi dicocokkan</span> Bagian <b>${esc(w[0].replace('pato', 'patomekanisme').replace('px', 'pemeriksaan fisik').replace('rj', 'kriteria konsul/rujuk'))}</b> sudah dicocokkan ke: ${esc(w[1])}.</div>` : '')((window.VER_ISI || {})[p.n])}
      ${(v => v ? `<div class="ver"><b>Kelompok kompetensi</b> dicocokkan ke dokumen SKD 2026. <span class="tag t-ok">✓ sebagian dicocokkan</span> Bagian ${esc(v[0])} sudah dicocokkan ke: ${esc(v[1])}. <b>Bagian lain yang tidak disebut belum terverifikasi.</b></div>`
        : `<div class="ver"><b>Kelompok kompetensi</b> dicocokkan ke dokumen SKD 2026. <span class="tag t-uv">belum terverifikasi</span> <b>Tatalaksana & dosis belum dicocokkan</b> satu per satu ke referensi di bawah${(window.VER_ISI || {})[p.n] ? '' : '; patomekanisme & PF juga belum'}. Cek dosis di tab Obat.</div>`)((window.VER_PEN || {})[p.n])}
      <div class="src">Referensi asal: ${esc(p.ref)}</div></details>`}).join('') || '<div class="empty">Tidak ditemukan.</div>';
}

/* ---------- Skor & kalkulator ---------- */
const SKOR = [
 {n:'GCS (dewasa)',g:[['Mata (E)',[['4 spontan',4],['3 terhadap suara',3],['2 terhadap tekanan/nyeri',2],['1 tidak ada',1]]],['Verbal (V)',[['5 orientasi baik',5],['4 bingung',4],['3 kata-kata',3],['2 suara',2],['1 tidak ada',1]]],['Motorik (M)',[['6 ikut perintah',6],['5 lokalisasi',5],['4 fleksi normal (menarik)',4],['3 fleksi abnormal',3],['2 ekstensi',2],['1 tidak ada',1]]]],r:s=>s<=8?'≤8: koma/cedera kepala berat, pertimbangkan proteksi airway.':s<=12?'9–12: sedang.':'13–15: ringan.',src:'Teasdale 2014'},
 {n:'qSOFA',i:[['RR ≥22 x/menit',1],['Perubahan status mental',1],['TD sistolik ≤100 mmHg',1]],r:s=>s>=2?'≥2: risiko luaran buruk; cari sepsis, cek laktat, mulai bundle.':'<2: tidak menyingkirkan sepsis.',src:'Sepsis-3 2016; SSC 2021'},
 {n:'CURB-65',i:[['Confusion baru',1],['Ureum >42 mg/dL (BUN >19)',1],['RR ≥30',1],['TD sistolik <90 atau diastolik ≤60',1],['Usia ≥65',1]],r:s=>s<=1?'0–1: rawat jalan.':s==2?'2: pertimbangkan rawat inap.':'3–5: pneumonia berat, pertimbangkan ICU.',src:'BTS'},
 {n:'HEART (nyeri dada)',g:[['History',[['0 sedikit curiga',0],['1 cukup curiga',1],['2 sangat curiga',2]]],['EKG',[['0 normal',0],['1 repolarisasi nonspesifik',1],['2 depresi ST bermakna',2]]],['Usia',[['0 <45',0],['1 45–64',1],['2 ≥65',2]]],['Faktor risiko',[['0 tidak ada',0],['1 1–2',1],['2 ≥3 / riwayat aterosklerosis',2]]],['Troponin',[['0 normal',0],['1 1–3x batas',1],['2 >3x batas',2]]]],r:s=>s<=3?'0–3: risiko rendah (MACE ±1–2%).':s<=6?'4–6: sedang, observasi & troponin serial.':'7–10: tinggi, strategi invasif dini.',src:'Six dkk. 2008'},
 {n:'Wells emboli paru',i:[['Tanda klinis DVT',3],['Diagnosis lain lebih kecil kemungkinannya',3],['Nadi >100',1.5],['Imobilisasi ≥3 hari / operasi <4 minggu',1.5],['Riwayat DVT/EP',1.5],['Hemoptisis',1],['Keganasan aktif',1]],r:s=>s>4?'>4: EP mungkin → CTPA.':'≤4: EP tidak mungkin → D-dimer.',src:'Wells 2000'},
 {n:'Centor/McIsaac',i:[['Demam >38 °C',1],['Tidak batuk',1],['KGB servikal anterior nyeri',1],['Eksudat/bengkak tonsil',1],['Usia 3–14 th',1],['Usia ≥45 th',-1]],r:s=>s<=1?'≤1: tanpa antibiotik.':s<=3?'2–3: tes strep bila ada.':'≥4: pertimbangkan antibiotik.',src:'McIsaac 1998'},
 {n:'APGAR',g:[['Warna',[['0 biru/pucat',0],['1 akrosianosis',1],['2 merah',2]]],['Nadi',[['0 tidak ada',0],['1 <100',1],['2 ≥100',2]]],['Refleks',[['0 tidak ada',0],['1 meringis',1],['2 menangis',2]]],['Tonus',[['0 lemas',0],['1 fleksi sedikit',1],['2 aktif',2]]],['Napas',[['0 tidak ada',0],['1 lemah',1],['2 kuat',2]]]],r:s=>s>=7?'7–10 normal.':s>=4?'4–6 depresi sedang.':'0–3 depresi berat (resusitasi tidak menunggu APGAR).',src:'AAP/ACOG'},
];
const HIT = [
 {id:'map',n:'MAP & shock index',f:[['mS','Sistolik',100],['mD','Diastolik',60],['mH','Nadi',110]],c:v=>`MAP <b>${f((+v.mS+2*v.mD)/3,0)}</b> mmHg · Shock index <b>${f(v.mH/v.mS,2)}</b>${v.mH/v.mS>=1?' (≥1: curiga syok)':''}`},
 {id:'ag',n:'Anion gap',f:[['aNa','Na',140],['aCl','Cl',100],['aHc','HCO3',24],['aAl','Albumin (g/dL)',4]],c:v=>{const g=v.aNa-v.aCl-v.aHc;return`AG <b>${f(g,1)}</b> · koreksi albumin <b>${f(g+2.5*(4-v.aAl),1)}</b> (normal ±8–12)`}},
 {id:'na',n:'Na terkoreksi hiperglikemia',f:[['gNa','Na',130],['gG','Glukosa (mg/dL)',600]],c:v=>`<b>${f(+v.gNa+1.6*(v.gG-100)/100,1)}</b> mEq/L (Katz) · ${f(+v.gNa+2.4*(v.gG-100)/100,1)} (Hillier)`},
 {id:'ca',n:'Ca terkoreksi albumin',f:[['cC','Ca total (mg/dL)',8],['cA','Albumin (g/dL)',3]],c:v=>`<b>${f(+v.cC+0.8*(4-v.cA),2)}</b> mg/dL`},
 {id:'eg',n:'eGFR CKD-EPI 2021',f:[['eC','Kreatinin (mg/dL)',1],['eU','Usia',50],['eS','L/P','L']],c:v=>{const p=/^p/i.test(v.eS),k=p?.7:.9,a=p?-.241:-.302,r=v.eC/k;return`<b>${f(142*Math.min(r,1)**a*Math.max(r,1)**-1.2*.9938**v.eU*(p?1.012:1),0)}</b> mL/menit/1,73 m²`}},
 {id:'et',n:'ETT anak (usia ≥1 th)',f:[['tU','Usia (tahun)',4]],c:v=>`Cuffed <b>${f(v.tU/4+3.5,1)}</b> · uncuffed <b>${f(v.tU/4+4,1)}</b> mm · kedalaman ±<b>${f((v.tU/4+4)*3,0)}</b> cm di bibir`},
];
function rAlat() {
  $('chips').innerHTML = ''; $('q').placeholder = 'Cari skor/kalkulator…';
  const q = norm(st.q.trim());
  const S = SKOR.map((s, i) => [s, i]).filter(([s]) => !q || norm(s.n).includes(q));
  const H = HIT.filter(h => !q || norm(h.n).includes(q));
  $('view').innerHTML = S.map(([s, i]) => `<div class="card" data-s="${i}"><h3>${esc(s.n)}</h3><div class="sc">${s.i ? s.i.map(([l, p], j) => `<label><input type="checkbox" id="s${i}_${j}" data-pt="${p}"><span>${esc(l)}</span><span class="pts">${p > 0 ? '+' : ''}${f(p, 1)}</span></label>`).join('')
    : s.g.map(([l, o], j) => `<div><label for="s${i}_${j}" class="meta" style="border:0;padding:4px 0 0">${esc(l)}</label><select id="s${i}_${j}">${o.map(([t, p]) => `<option value="${p}">${esc(t)}</option>`).join('')}</select></div>`).join('')}</div><div class="out" id="so${i}"></div><div class="src">${esc(s.src)}</div></div>`).join('')
   + H.map(h => `<div class="card" data-h="${h.id}"><h3>${esc(h.n)}</h3><div class="f">${h.f.map(([id, l, d]) => `<div><label for="${id}">${esc(l)}</label><input id="${id}" value="${esc(d)}"${typeof d === 'number' ? ' inputmode="decimal"' : ''}></div>`).join('')}</div><div class="out" id="ho${h.id}"></div></div>`).join('');
  S.forEach(([, i]) => score(i)); H.forEach(calc);
}
function score(i) {let t = 0; document.querySelectorAll(`[data-s="${i}"] input:checked`).forEach(e => t += +e.dataset.pt); document.querySelectorAll(`[data-s="${i}"] select`).forEach(e => t += +e.value); $('so' + i).innerHTML = `Skor <b>${f(t, 1)}</b> · ${esc(SKOR[i].r(t))}`}
function calc(h) {const v = {}; h.f.forEach(([id]) => {const e = $(id), n = num(e.value); v[id] = isNaN(n) ? e.value.trim() : n}); try {$('ho' + h.id).innerHTML = h.c(v)} catch (e) {$('ho' + h.id).textContent = 'Periksa isian.'}}

/* ---------- Navigasi ---------- */
const R = {obat: rObat, puyer: rPuyer, infus: rInfus, penyakit: rPenyakit, alat: rAlat};
function render() {
  store.set('ui', {t: st.t, cat: st.cat, lvl: st.lvl});
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === st.t));
  (R[st.t] || rObat)();
}
function refresh() {
  if (st.t === 'puyer') puyer(); else if (st.t === 'infus') infus(); else if (st.t === 'obat') rObat();
}
document.querySelector('nav').onclick = e => {const b = e.target.closest('button'); if (!b) return; st.t = b.dataset.t; st.q = ''; $('q').value = ''; render(); scrollTo(0, 0)};
$('chips').onclick = e => {const b = e.target.closest('.chip'); if (!b) return; if (b.dataset.c) st.cat = b.dataset.c; if (b.dataset.l) st.lvl = b.dataset.l; render()};
$('q').oninput = e => {st.q = e.target.value; if (st.t === 'infus') {parseQuick(st.q); infus()} else if (st.t === 'puyer') {rPuyer()} else render()};
$('view').addEventListener('input', e => {
  if (st.t === 'puyer') puyer(); else if (st.t === 'infus') infus();
  const h = e.target.closest('[data-h]'); if (h) calc(HIT.find(x => x.id === h.dataset.h));
  const s = e.target.closest('[data-s]'); if (s) score(+s.dataset.s);
});
$('view').addEventListener('change', e => {
  if (st.t === 'puyer') puyer(); else if (st.t === 'infus') infus();
  const s = e.target.closest('[data-s]'); if (s) score(+s.dataset.s);
});
$('view').addEventListener('click', async e => {
  if (e.target.id !== 'cpy') return;
  try {await navigator.clipboard.writeText($('rx').textContent); e.target.textContent = 'Tersalin ✓'} catch (err) {e.target.textContent = 'Tidak bisa menyalin, blok teks manual'}
});
const hash = location.hash.slice(1); if (R[hash]) st.t = hash;
addEventListener('hashchange', () => {const h = location.hash.slice(1); if (R[h]) {st.t = h; render()}});
render();

/* ---------- Offline (PWA) ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|claudeusercontent/.test(location.hostname)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
})();
