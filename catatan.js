/* Doktercu Jaga IGD — Catatan pasien jaga & rekap diagnosis (catatan.js)
   Dimuat SESUDAH app.js. Memasang window.DOKTERCU.R.catatan (tab sendiri; tombol <button data-t="catatan"> di <nav> dipasang thread isi).
   Data HANYA disimpan di perangkat (IndexedDB "doktercu-catatan"; cadangan localStorage bila IndexedDB tidak ada).
   Tidak ada kolom nama, nomor RM, atau alamat. Tidak ada pengiriman data ke server mana pun.
   Cadangan: ekspor/impor berkas .json (dan ekspor .csv). Dibuat 28 Des 2026. */
(() => {
const D = window.DOKTERCU; if (!D || !D.R) return;
const {st, esc, norm} = D;
const $ = id => document.getElementById(id);
const PEN = window.PENYAKIT || [];
const PBY = {}; PEN.forEach(p => {PBY[norm(p.n).trim()] = p});
const cardOf = n => PBY[norm(n || '').trim()] || null;

/* ---------- Singkatan umum di IGD → kartu penyakit ---------- */
const ALIAS = {
  'DF / DHF / DBD (dengue)': 'Demam dengue & demam berdarah dengue (tanpa syok)', 'DSS (dengue syok)': 'Syok (hipovolemik, distributif, kardiogenik, obstruktif)',
  'GEA / GE / diare akut': 'Gastroenteritis akut dengan dehidrasi', 'ISK / UTI / pielonefritis': 'Infeksi saluran kemih & pielonefritis tanpa komplikasi',
  'CAP / BP / bronkopneumonia': 'Pneumonia & bronkopneumonia', 'PPOK / COPD eksaserbasi (AECOPD)': 'PPOK eksaserbasi akut',
  'CHF / ADHF / EAP (edema paru)': 'Gagal jantung akut & edema paru', 'ACS / SKA / STEMI / NSTEMI / UAP': 'Sindrom koroner akut (angina tidak stabil, NSTEMI, STEMI)',
  'Stroke / CVA / SNH / SH / ICH / SAH': 'Stroke akut (infark serebral, perdarahan intraserebral, perdarahan subarakhnoid) & TIA',
  'CKR / CKS / CKB / COB / TBI': 'Cedera kepala', 'KAD / DKA': 'Ketoasidosis diabetik (KAD)', 'HHS / HONK': 'Hiperglikemia hiperosmolar (HHS)',
  'KDS / KDK (kejang demam)': 'Kejang demam', 'SE (status epileptikus)': 'Status epileptikus', 'OMA': 'Otitis media akut', 'OMSK / CSOM': 'Otitis media supuratif kronik (OMSK)',
  'ISPA atas / common cold / rhinofaringitis': 'Common cold (rinitis akut / ISPA atas)', 'Tonsilofaringitis / faringitis': 'Faringitis & tonsilitis akut (termasuk abses peritonsil)',
  'VL / VE / vulnus': 'Vulnus laseratum & punctum', 'Combustio / LB (luka bakar)': 'Luka bakar derajat 1 & 2 (ringan)',
  'Dispepsia / gastritis / sindrom dispepsia': 'Gastritis & dispepsia', 'GERD': 'Refluks gastroesofagus (GERD)', 'Tifoid / typhoid / demam tifoid': 'Demam tifoid',
  'Appendisitis / apendisitis': 'Apendisitis akut & abses apendiks', 'Ileus / hernia inkarserata': 'Ileus obstruksi & hernia inkarserata/strangulata',
  'SCBA / hematemesis / melena / SCBB': 'Perdarahan saluran cerna (SCBA & SCBB)', 'KPD / PROM / PPROM': 'Ketuban pecah dini (KPD/PPROM)',
  'HPP / PPH': 'Perdarahan pascapersalinan (atonia/hipotonia uteri, retensio plasenta)', 'PEB / PE / eklampsia / HELLP': 'Preeklampsia berat, eklampsia & sindrom HELLP',
  'HEG / hiperemesis': 'Hiperemesis gravidarum', 'KET': 'Kehamilan ektopik terganggu (KET)', 'Abortus / AI / abortus inkomplit': 'Abortus (iminens, insipiens, inkomplit, komplit)',
  'BSK / urolitiasis / kolik renal': 'Kolik renal (batu saluran kemih)', 'RUA (retensi urin)': 'Retensi urin akut', 'AKI / ARF': 'Acute kidney injury (AKI)',
  'Hipokalemia / hiperkalemia / hiponatremia': 'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)', 'Hipoglikemia': 'Hipoglikemia berat',
  'Anafilaksis / syok anafilaktik': 'Reaksi anafilaktik', 'Urtikaria / biduran': 'Urtikaria akut & reaksi gigitan serangga',
  'HT urgensi': 'Hipertensi urgensi', 'HT emergensi / krisis hipertensi': 'Krisis hipertensi emergensi & ensefalopati hipertensi',
  'AF / SVT / VT / takikardia': 'Takiaritmia (SVT, VT, fibrilasi atrium/flutter)', 'AV block / bradikardia': 'Bradiaritmia & blok AV',
  'Cardiac arrest / HCA / RJP': 'Henti jantung (cardiorespiratory arrest)', 'Serangan asma / asma eksaserbasi': 'Asma bronkial (serangan ringan–sedang)',
  'Vertigo / BPPV': 'Vertigo (BPPV)', 'Cephalgia / migren': 'Migren (serangan akut)', 'TTH / sakit kepala tegang': 'Tension-type headache',
  'LBP / HNP / ischialgia': 'HNP lumbal & sindrom radikular', 'Fraktur / fx': 'Fraktur terbuka & tertutup', 'Snake bite / gigitan ular': 'Keracunan racun alam (jengkol, jamur, singkong/sianida, bisa ular)',
  'Sinkop / syncope': 'Sinkop vasovagal', 'Penurunan kesadaran / koma': 'Koma & penurunan kesadaran', 'Multitrauma / KLL': 'Trauma multipel (primary survey ATLS)',
  'Febris / demam': '', 'Observasi febris': ''
};
const ALIAS_L = Object.entries(ALIAS).filter(([, v]) => v).map(([k, v]) => [norm(k), k, v]);

/* ---------- Pilihan isian ---------- */
const DISP = ['Pulang', 'Rawat inap', 'ICU/HCU/NICU/PICU', 'Rujuk RS lain', 'Pulang APS', 'Meninggal', 'DOA'];
const SPS = ['Sp.PD', 'Sp.A', 'Sp.B', 'Sp.OG', 'Sp.JP', 'Sp.N', 'Sp.P', 'Sp.OT', 'Sp.U', 'Sp.BS', 'Sp.An', 'Sp.THT', 'Sp.M', 'Sp.KK', 'Sp.KJ', 'Sp.BA', 'Sp.Rad'];
const TDK = ['Observasi', 'Infus', 'Oksigen', 'Nebulisasi', 'Injeksi obat', 'Jahit luka', 'Rawat luka', 'Kateter urin', 'NGT', 'EKG', 'Bidai/spalk', 'Transfusi', 'RJP', 'Intubasi', 'Reposisi', 'Bilas lambung'];
const TRI = [['Merah', '#c8164c'], ['Kuning', '#e8a10c'], ['Hijau', '#13a589'], ['Hitam', '#333']];
const SHIFTS = ['Pagi', 'Siang', 'Malam'];

/* ---------- Penyimpanan (IndexedDB, hanya di perangkat) ---------- */
const DBN = 'doktercu-catatan', OS = 'pasien';
let dbp = null, E = null, mode = 'idb', loading = null, lastDel = null, persisted = null;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('IndexedDB tidak ada'));
    const r = indexedDB.open(DBN, 1);
    r.onupgradeneeded = () => {if (!r.result.objectStoreNames.contains(OS)) r.result.createObjectStore(OS, {keyPath: 'id'})};
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('IndexedDB terblokir'));
  });
  return dbp;
}
function tx(m, fn) {
  return db().then(d => new Promise((res, rej) => {const t = d.transaction(OS, m); const out = fn(t.objectStore(OS)); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error)}));
}
function load() {
  if (!loading) loading = tx('readonly', s => s.getAll()).then(a => {E = a || []}).catch(() => {mode = 'ls'; E = D.store.get('catatan', [])})
    .then(() => {if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => {persisted = p}).catch(() => {})});
  return loading;
}
function lsSave() {try {localStorage.setItem('dc-catatan', JSON.stringify(E)); return true} catch (e) {return false}}
async function putAll(list) {
  if (mode === 'ls') {if (!lsSave()) throw new Error('Memori penuh'); return}
  await tx('readwrite', s => {list.forEach(x => s.put(x))});
}
async function saveEntry(e) {
  e.upd = Date.now(); const i = E.findIndex(x => x.id === e.id); if (i >= 0) E[i] = e; else E.push(e);
  await putAll([e]); askPersist();
}
async function delEntry(id) {
  const i = E.findIndex(x => x.id === id); if (i < 0) return; lastDel = E[i]; E.splice(i, 1);
  if (mode === 'ls') lsSave(); else await tx('readwrite', s => s.delete(id));
}
async function delAll() {E = []; if (mode === 'ls') lsSave(); else await tx('readwrite', s => s.clear())}
function askPersist() {
  if (persisted || !navigator.storage || !navigator.storage.persist) return;
  navigator.storage.persist().then(p => {persisted = p}).catch(() => {});
}

/* ---------- Tanggal & shift ---------- */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pd = s => {const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d)};
const addD = (s, n) => {const d = pd(s); d.setDate(d.getDate() + n); return ymd(d)};
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const tglTxt = (s, hari) => {const d = pd(s); return `${hari ? HARI[d.getDay()] + ', ' : ''}${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`};
const shiftJam = () => {const a = D.store.get('ctShift', [7, 14, 21]); return Array.isArray(a) && a.length === 3 ? a.map(Number) : [7, 14, 21]};
function autoShift(now = new Date()) {
  const [a, b, c] = shiftJam(), h = now.getHours() + now.getMinutes() / 60, base = new Date(now);
  let s;
  if (h >= a && h < b) s = 'Pagi'; else if (h >= b && h < c) s = 'Siang'; else {s = 'Malam'; if (h < a) base.setDate(base.getDate() - 1)}
  return {shift: s, tgl: ymd(base), jam: `${pad(now.getHours())}:${pad(now.getMinutes())}`};
}

/* ---------- Status tampilan ---------- */
const U = {v: D.store.get('ctView', 'isi'), per: D.store.get('ctPer', '7'), dari: '', sampai: '', del: '', msg: '', note: false, draft: null, edit: null};
function blank() {const a = autoShift(); return {tgl: a.tgl, shift: a.shift, jam: a.jam, usia: '', usiaU: 'th', bb: '', jk: '', tri: '', dx: [], tdk: [], tdkL: '', sp: [], disp: '', cat: ''}}
U.draft = Object.assign(blank(), D.store.get('ctDraft', {}) || {});
if (!U.draft.edit && U.draft.tgl && U.draft.tgl !== autoShift().tgl && !U.draft.dx.length && !U.draft.cat) U.draft = blank();
const keepDraft = () => D.store.set('ctDraft', U.draft);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* ---------- Bantuan umur ---------- */
function umurTh(e) {const u = +String(e.usia).replace(',', '.'); if (!(u >= 0) || e.usia === '') return null; return e.usiaU === 'hr' ? u / 365 : e.usiaU === 'bln' ? u / 12 : u}
function kelUsia(e) {
  const t = umurTh(e); if (t == null) return 'Usia tidak diisi';
  if (e.usiaU === 'hr' && +e.usia < 28) return 'Neonatus (<28 hari)';
  return t < 1 ? 'Bayi (<1 th)' : t < 18 ? 'Anak (1–17 th)' : t < 60 ? 'Dewasa (18–59 th)' : 'Lansia (≥60 th)';
}
const usiaTxt = e => e.usia === '' || e.usia == null ? '' : `${e.usia} ${({th: 'th', bln: 'bln', hr: 'hr'})[e.usiaU] || 'th'}`;

/* ---------- Saran diagnosis ---------- */
function dxKey(n) {const c = cardOf(n); return c ? norm(c.n).trim() : norm(n).replace(/\s+/g, ' ').trim()}
function freq(list) {
  const m = new Map();
  list.forEach(e => (e.dx || []).forEach(n => {const k = dxKey(n); const o = m.get(k) || {n: (cardOf(n) || {}).n || n, c: 0}; o.c++; m.set(k, o)}));
  return [...m.values()].sort((a, b) => b.c - a.c || a.n.localeCompare(b.n));
}
function saran(q) {
  q = norm(q).trim(); if (!q) return [];
  const out = [], seen = new Set(), add = (n, why) => {const k = dxKey(n); if (!seen.has(k)) {seen.add(k); out.push([n, why])}};
  freq(E || []).filter(o => norm(o.n).includes(q)).slice(0, 4).forEach(o => add(o.n, `pernah ${o.c}×`));
  ALIAS_L.filter(([k]) => k.split(/[\s/()]+/).some(w => w.startsWith(q)) || k.startsWith(q)).slice(0, 4).forEach(([, k, v]) => add(v, k));
  const w = PEN.filter(p => norm(p.n).split(/[\s(/&,–-]+/).some(x => x.startsWith(q))), r = PEN.filter(p => norm(p.n).includes(q));
  [...w, ...r].slice(0, 12).forEach(p => add(p.n, ''));
  return out.slice(0, 8);
}

/* ---------- Gaya ---------- */
const css = document.createElement('style');
css.textContent = `.ct-seg{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 2px}.ct-b{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:8px 11px;font:600 14px inherit;min-height:40px;cursor:pointer}
.ct-b.on{background:var(--teal);border-color:var(--teal);color:#fff}.ct-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ct-g3{display:grid;grid-template-columns:1.2fr .9fr 1fr;gap:8px}
.ct-l{display:block;font-size:12.5px;font-weight:700;color:var(--mut);margin:10px 0 3px}.ct-i{width:100%;box-sizing:border-box;font-size:16px;padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
textarea.ct-i{min-height:70px;resize:vertical}.ct-dx{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ct-dxc{background:var(--hi);border-radius:99px;padding:6px 6px 6px 11px;font-size:14px;display:flex;align-items:center;gap:6px}
.ct-dxc button{border:0;background:var(--line);color:var(--ink);border-radius:50%;width:26px;height:26px;font-size:15px;cursor:pointer}.ct-sug{border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:4px}
.ct-sug:empty{display:none}.ct-sug button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:var(--card);color:var(--ink);padding:9px 11px;font:15px inherit;cursor:pointer;min-height:44px}
.ct-sug button small{display:block;color:var(--mut);font-size:12px}.ct-warn{background:var(--warn);border-radius:10px;padding:9px 11px;font-size:13.5px;margin:8px 0}.ct-ok{background:var(--hi);border-radius:10px;padding:9px 11px;font-size:14px;margin:8px 0}
.ct-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.ct-row .btn{flex:1}.btn.ct-2{background:var(--card);color:var(--ink);border:1px solid var(--line)}.btn.ct-r{background:var(--red)}
.ct-kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0}.ct-kpi div{background:var(--hi);border-radius:10px;padding:8px;text-align:center}.ct-kpi b{display:block;font-size:22px;color:var(--teal)}.ct-kpi small{font-size:12px;color:var(--mut)}
.ct-bar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;margin:7px 0}.ct-bar .tr{grid-column:1/3;height:7px;background:var(--line);border-radius:4px;overflow:hidden}.ct-bar .tr i{display:block;height:100%;background:var(--teal)}
.ct-bar a,.ct-bar span.nm{font-size:14.5px;color:var(--ink);text-decoration:none}.ct-bar a{color:var(--teal);font-weight:600}.ct-bar .n{font-size:13.5px;color:var(--mut);white-space:nowrap}
.ct-ch{display:flex;align-items:flex-end;gap:2px;height:90px;border-bottom:1px solid var(--line);margin-top:8px}.ct-ch div{flex:1;background:var(--teal);border-radius:3px 3px 0 0;min-height:1px;position:relative}
.ct-chl{display:flex;justify-content:space-between;font-size:11px;color:var(--mut);margin-top:3px}.ct-e{border-top:1px solid var(--line);padding:9px 0}.ct-e:first-child{border-top:0}
.ct-e .ac{display:flex;gap:6px;margin-top:6px}.ct-e .ac button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:8px;padding:6px 10px;font:600 13px inherit;min-height:36px;cursor:pointer}
.ct-pill{display:inline-block;font-size:12px;border-radius:6px;padding:1px 6px;background:var(--line);margin:2px 3px 0 0}.ct-toast{position:fixed;left:12px;right:12px;bottom:76px;background:var(--navy);color:#fff;border-radius:12px;padding:11px 13px;z-index:9;font-size:14.5px;display:flex;gap:10px;align-items:center}
.ct-toast button{margin-left:auto;background:#fff;color:var(--navy);border:0;border-radius:8px;padding:6px 10px;font-weight:700}.ct-h{font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);margin:12px 0 4px}`;
document.head.appendChild(css);

/* ---------- Gambar tampilan ---------- */
const seg = (name, opts, val, multi) => `<div class="ct-seg" data-cg="${name}"${multi ? ' data-multi="1"' : ''}>${opts.map(o => {const [v, col] = Array.isArray(o) ? o : [o];
  const on = multi ? (val || []).includes(v) : val === v; return `<button type="button" class="ct-b${on ? ' on' : ''}" data-cb="${esc(v)}"${col && on ? ` style="background:${col};border-color:${col}"` : ''} data-col="${col || ''}">${esc(v)}</button>`}).join('')}</div>`;
function dxChips() {
  return U.draft.dx.map((n, i) => `<span class="ct-dxc">${esc(n)}${cardOf(n) ? '' : ' <span class="ct-pill">ketik sendiri</span>'}<button type="button" data-cx="${i}" aria-label="Hapus diagnosis">×</button></span>`).join('');
}
function quickDx() {
  const f = freq(E || []).filter(o => !U.draft.dx.some(n => dxKey(n) === dxKey(o.n))).slice(0, 8);
  return f.length ? `<div class="meta" style="margin-top:6px">Sering Anda isi:</div><div class="ct-seg">${f.map(o => `<button type="button" class="ct-b" data-cq="${esc(o.n)}">${esc(o.n.length > 38 ? o.n.slice(0, 36) + '…' : o.n)}</button>`).join('')}</div>` : '';
}
function backupBanner() {
  if (!E || !E.length) return '';
  const lb = D.store.get('ctBackup', 0), sejak = E.filter(e => (e.upd || 0) > lb).length;
  if (lb && (Date.now() - lb < 7 * 864e5) && sejak < 20) return '';
  return `<div class="ct-warn">💾 ${lb ? `Cadangan terakhir ${tglTxt(ymd(new Date(lb)))}; ${sejak} catatan baru/berubah sejak itu.` : `${E.length} catatan belum pernah dicadangkan.`} Data hanya ada di HP ini. <a href="#" data-cv="cadangan">Buat cadangan</a></div>`;
}
function vIsi() {
  const d = U.draft, today = E.filter(e => e.tgl === d.tgl && e.shift === d.shift).length;
  return `${backupBanner()}<div class="card">
  <h3>${U.edit ? 'Ubah catatan pasien' : 'Catat pasien'}</h3>
  <p class="meta">Jangan tulis nama, nomor RM, alamat, atau tanggal lahir. Usia, BB, dan diagnosis sudah cukup untuk rekap. ${U.edit ? '' : `Pasien ke-<b>${today + 1}</b> pada jaga ${esc(d.shift)} ${esc(tglTxt(d.tgl))}.`}</p>
  <div class="ct-g3"><div><label class="ct-l" for="ctTgl">Tanggal jaga</label><input class="ct-i" type="date" id="ctTgl" data-cf="tgl" value="${esc(d.tgl)}"></div>
   <div><label class="ct-l" for="ctJam">Jam</label><input class="ct-i" type="time" id="ctJam" data-cf="jam" value="${esc(d.jam)}"></div>
   <div><label class="ct-l">Shift</label><select class="ct-i" data-cf="shift" aria-label="Shift">${SHIFTS.map(s => `<option${s === d.shift ? ' selected' : ''}>${s}</option>`).join('')}</select></div></div>
  <div class="ct-g"><div><label class="ct-l" for="ctUsia">Usia</label><div style="display:flex;gap:6px"><input class="ct-i" id="ctUsia" inputmode="decimal" data-cf="usia" value="${esc(d.usia)}" placeholder="mis. 4">
    <select class="ct-i" style="width:76px;flex:none" data-cf="usiaU" aria-label="Satuan usia">${[['th', 'th'], ['bln', 'bln'], ['hr', 'hari']].map(([v, t]) => `<option value="${v}"${v === d.usiaU ? ' selected' : ''}>${t}</option>`).join('')}</select></div></div>
   <div><label class="ct-l" for="ctBB">BB (kg)</label><input class="ct-i" id="ctBB" inputmode="decimal" data-cf="bb" value="${esc(d.bb)}" placeholder="mis. 14"></div></div>
  <label class="ct-l">Jenis kelamin</label>${seg('jk', ['L', 'P'], d.jk)}
  <label class="ct-l">Triase</label>${seg('tri', TRI, d.tri)}
  <label class="ct-l" for="ctDxI">Diagnosis (bisa lebih dari satu)</label>
  <div class="ct-dx" id="ctDx">${dxChips()}</div>
  <div style="display:flex;gap:6px"><input class="ct-i" id="ctDxI" placeholder="Ketik: DBD, GEA, ISK, stroke…" autocomplete="off" enterkeyhint="done"><button type="button" class="btn" id="ctDxAdd">Tambah</button></div>
  <div class="ct-sug" id="ctSug"></div><div id="ctQuick">${quickDx()}</div>
  <label class="ct-l">Tindakan</label>${seg('tdk', TDK, d.tdk, true)}
  <input class="ct-i" style="margin-top:6px" data-cf="tdkL" value="${esc(d.tdkL)}" placeholder="Tindakan lain / obat utama (opsional)">
  <label class="ct-l">Konsul</label>${seg('sp', SPS, d.sp, true)}
  <label class="ct-l">Akhir di IGD</label>${seg('disp', DISP, d.disp)}
  <label class="ct-l" for="ctCat">Catatan belajar (opsional)</label>
  <textarea class="ct-i" id="ctCat" data-cf="cat" placeholder="Apa yang ingin dipelajari dari kasus ini? Tanpa identitas pasien.">${esc(d.cat)}</textarea>
  <div id="ctId"></div>
  <div class="ct-row">${U.edit ? '<button type="button" class="btn ct-2" data-ca="batal">Batal</button>' : '<button type="button" class="btn ct-2" data-ca="kosong">Kosongkan</button>'}<button type="button" class="btn" data-ca="simpan">${U.edit ? 'Simpan perubahan' : 'Simpan pasien'}</button></div>
  ${U.msg ? `<div class="ct-warn">${U.msg}</div>` : ''}</div>`;
}

/* ---------- Rekap ---------- */
function periode() {
  const t = autoShift().tgl, d = pd(t);
  switch (U.per) {
    case 'jaga': return {a: t, b: t, nm: `Jaga ${autoShift().shift} ini`, shift: autoShift().shift};
    case 'hari': return {a: t, b: t, nm: 'Hari ini'};
    case '7': return {a: addD(t, -6), b: t, nm: '7 hari terakhir', len: 7};
    case '30': return {a: addD(t, -29), b: t, nm: '30 hari terakhir', len: 30};
    case 'bulan': return {a: ymd(new Date(d.getFullYear(), d.getMonth(), 1)), b: t, nm: 'Bulan ini'};
    case 'blnlalu': return {a: ymd(new Date(d.getFullYear(), d.getMonth() - 1, 1)), b: ymd(new Date(d.getFullYear(), d.getMonth(), 0)), nm: 'Bulan lalu'};
    case 'tahun': return {a: `${d.getFullYear()}-01-01`, b: t, nm: 'Tahun ini'};
    case 'pilih': return {a: U.dari || addD(t, -6), b: U.sampai || t, nm: 'Tanggal pilihan'};
    default: {const s = (E || []).map(e => e.tgl).sort(); return {a: s[0] || t, b: s[s.length - 1] || t, nm: 'Semua catatan'}}
  }
}
const inP = (e, p) => e.tgl >= p.a && e.tgl <= p.b && (!p.shift || e.shift === p.shift);
function count(list, fn) {const m = {}; list.forEach(e => [].concat(fn(e)).forEach(k => {if (k) m[k] = (m[k] || 0) + 1})); return Object.entries(m).sort((a, b) => b[1] - a[1])}
function bars(rows, tot, link) {
  const mx = Math.max(1, ...rows.map(r => r[1]));
  return rows.map(([n, c, ex]) => `<div class="ct-bar">${link && cardOf(n) ? `<a href="#" data-cpd="${esc(cardOf(n).n)}">${esc(n)}</a>` : `<span class="nm">${esc(n)}</span>`}<span class="n">${c} · ${Math.round(100 * c / Math.max(1, tot))}%${ex || ''}</span><div class="tr"><i style="width:${100 * c / mx}%"></i></div></div>`).join('');
}
function rekapData() {
  const p = periode(), L = (E || []).filter(e => inP(e, p));
  const days = new Set(L.map(e => e.tgl)).size, shiftsN = new Set(L.map(e => e.tgl + e.shift)).size;
  const dx = freq(L);
  let prev = null;
  const len = p.len || (U.per === 'pilih' || U.per === 'bulan' ? Math.round((pd(p.b) - pd(p.a)) / 864e5) + 1 : 0);
  if (len && !p.shift) {const pb = addD(p.a, -1), pa = addD(p.a, -len); prev = {a: pa, b: pb, L: (E || []).filter(e => e.tgl >= pa && e.tgl <= pb)}; prev.f = {}; freq(prev.L).forEach(o => {prev.f[dxKey(o.n)] = o.c})}
  return {p, L, days, shiftsN, dx, prev};
}
function vRekap() {
  const {p, L, days, shiftsN, dx, prev} = rekapData(), n = L.length;
  const pick = `<div class="ct-seg">${[['jaga', 'Jaga ini'], ['hari', 'Hari ini'], ['7', '7 hari'], ['30', '30 hari'], ['bulan', 'Bulan ini'], ['blnlalu', 'Bulan lalu'], ['tahun', 'Tahun ini'], ['semua', 'Semua'], ['pilih', 'Pilih tanggal']]
    .map(([v, t]) => `<button type="button" class="ct-b${U.per === v ? ' on' : ''}" data-cper="${v}">${t}</button>`).join('')}</div>
    ${U.per === 'pilih' ? `<div class="ct-g"><div><label class="ct-l" for="ctDari">Dari</label><input class="ct-i" type="date" id="ctDari" value="${esc(p.a)}"></div><div><label class="ct-l" for="ctSampai">Sampai</label><input class="ct-i" type="date" id="ctSampai" value="${esc(p.b)}"></div></div>` : ''}`;
  const head = `${backupBanner()}<div class="card"><h3>Rekap pasien</h3>${pick}<p class="meta">${esc(p.nm)}: ${esc(tglTxt(p.a))}${p.a !== p.b ? ' – ' + esc(tglTxt(p.b)) : ''}</p>`;
  if (!n) return head + `<div class="ct-ok">Belum ada pasien tercatat pada periode ini.</div></div>`;
  const ex = o => {if (!prev) return ''; const b = prev.f[dxKey(o.n)] || 0, d = o.c - b; return d ? ` <span title="dibanding periode sebelumnya">${d > 0 ? '↑' : '↓'}${Math.abs(d)}</span>` : ' ='};
  // grafik harian (≤62 hari) atau bulanan
  const nd = Math.round((pd(p.b) - pd(p.a)) / 864e5) + 1;
  let chart = '';
  if (nd > 1) {
    let pts = [];
    if (nd <= 62) {for (let i = 0; i < nd; i++) {const t = addD(p.a, i); pts.push([t, L.filter(e => e.tgl === t).length])}}
    else {const m = {}; L.forEach(e => {const k = e.tgl.slice(0, 7); m[k] = (m[k] || 0) + 1}); let c = p.a.slice(0, 7); while (c <= p.b.slice(0, 7)) {pts.push([c, m[c] || 0]); const [y, mo] = c.split('-').map(Number); c = mo === 12 ? `${y + 1}-01` : `${y}-${pad(mo + 1)}`}}
    const mx = Math.max(1, ...pts.map(x => x[1]));
    const lab = x => x.length === 7 ? BLN[+x.slice(5) - 1] + ' ' + x.slice(2, 4) : (pd(x).getDate() + ' ' + BLN[pd(x).getMonth()]);
    chart = `<div class="ct-h">Pasien per ${nd <= 62 ? 'hari' : 'bulan'}</div><div class="ct-ch" role="img" aria-label="Grafik jumlah pasien">${pts.map(([t, c]) => `<div style="height:${100 * c / mx}%" title="${esc(lab(t))}: ${c}"></div>`).join('')}</div>
      <div class="ct-chl"><span>${esc(lab(pts[0][0]))}</span><span>puncak ${mx}</span><span>${esc(lab(pts[pts.length - 1][0]))}</span></div>`;
  }
  const sys = count(L, e => [...new Set((e.dx || []).map(n => (cardOf(n) || {}).s || 'Belum ada kartu'))]);
  const nDx = L.reduce((s, e) => s + (e.dx || []).length, 0);
  return head + `<div class="ct-kpi"><div><b>${n}</b><small>pasien</small></div><div><b>${days > 1 ? (Math.round(10 * n / days) / 10).toLocaleString('id-ID') : n}</b><small>${days > 1 ? 'rata-rata/hari' : 'hari ini'}</small></div><div><b>${dx.length}</b><small>diagnosis berbeda</small></div></div>
   <p class="meta">${days} hari, ${shiftsN} shift jaga. ${nDx} diagnosis tercatat (satu pasien bisa lebih dari satu).${prev ? ` Periode sebelumnya: ${prev.L.length} pasien.` : ''}</p>
   <button type="button" class="btn" style="width:100%" data-ca="salin">📋 Salin rekap untuk chat</button>
   <label class="meta" style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="ctNote"${U.note ? ' checked' : ''}> Sertakan catatan belajar</label>
   ${chart}
   <div class="ct-h">Diagnosis tersering</div>${bars(dx.slice(0, 15).map(o => [o.n, o.c, ex(o)]), n, true)}
   ${dx.length > 15 ? `<details><summary class="meta">Lihat ${dx.length - 15} diagnosis lain</summary>${bars(dx.slice(15).map(o => [o.n, o.c, ex(o)]), n, true)}</details>` : ''}
   ${prev ? '<p class="meta">↑/↓ = selisih dengan periode yang sama panjang sebelumnya. Ketuk nama diagnosis untuk membuka kartunya.</p>' : '<p class="meta">Ketuk nama diagnosis untuk membuka kartunya.</p>'}
   <div class="ct-h">Sistem organ</div>${bars(sys, n)}
   <div class="ct-h">Shift</div>${bars(count(L, e => e.shift), n)}
   <div class="ct-h">Kelompok usia</div>${bars(count(L, kelUsia), n)}
   <div class="ct-h">Jenis kelamin</div>${bars(count(L, e => e.jk === 'L' ? 'Laki-laki' : e.jk === 'P' ? 'Perempuan' : 'Tidak diisi'), n)}
   <div class="ct-h">Triase</div>${bars(count(L, e => e.tri || 'Tidak diisi'), n)}
   <div class="ct-h">Akhir di IGD</div>${bars(count(L, e => e.disp || 'Tidak diisi'), n)}
   <div class="ct-h">Konsul</div>${bars(count(L, e => e.sp && e.sp.length ? e.sp : 'Tanpa konsul'), n)}
   <div class="ct-h">Tindakan</div>${bars(count(L, e => e.tdk || []), n) || '<p class="meta">Belum diisi.</p>'}
  </div>`;
}
function rekapTeks() {
  const {p, L, days, shiftsN, dx, prev} = rekapData(), n = L.length, j = rows => rows.map(([k, c]) => `${k} ${c}`).join(' · ');
  const t = [`Rekap jaga IGD — ${p.nm} (${tglTxt(p.a)}${p.a !== p.b ? ' – ' + tglTxt(p.b) : ''})`, `Total pasien: ${n} (${days} hari, ${shiftsN} shift${days > 1 ? `, rata-rata ${(Math.round(10 * n / days) / 10).toLocaleString('id-ID')}/hari` : ''})${prev ? `; periode sebelumnya ${prev.L.length}` : ''}`];
  if (!n) return t.join('\n');
  t.push(`Shift: ${j(count(L, e => e.shift))}`, `Usia: ${j(count(L, kelUsia))}`, `Akhir di IGD: ${j(count(L, e => e.disp || 'tidak diisi'))}`);
  const k = count(L, e => e.sp || []); if (k.length) t.push(`Konsul: ${j(k)}`);
  t.push('', 'Diagnosis tersering:');
  dx.slice(0, 20).forEach((o, i) => t.push(`${i + 1}. ${o.n} — ${o.c} pasien (${Math.round(100 * o.c / n)}%)`));
  if (dx.length > 20) t.push(`…dan ${dx.length - 20} diagnosis lain`);
  if (U.note) {
    const c = L.filter(e => (e.cat || '').trim()).sort((a, b) => (a.tgl + a.jam).localeCompare(b.tgl + b.jam));
    if (c.length) {t.push('', 'Catatan belajar:'); c.forEach(e => t.push(`- ${tglTxt(e.tgl)} ${e.shift}, ${[usiaTxt(e), e.bb ? e.bb + ' kg' : '', e.jk].filter(Boolean).join(' ')}: ${(e.dx || []).join(', ')} — ${e.cat.trim().replace(/\s+/g, ' ')}`))}
  }
  return t.join('\n');
}

/* ---------- Daftar ---------- */
function entryHtml(e) {
  const meta = [e.jam, usiaTxt(e), e.bb ? e.bb + ' kg' : '', e.jk].filter(Boolean).join(' · ');
  const tri = TRI.find(x => x[0] === e.tri);
  return `<div class="ct-e"><div>${tri ? `<span class="dot" style="background:${tri[1]}"></span> ` : ''}<b>${esc((e.dx || []).join(', ') || '(tanpa diagnosis)')}</b></div>
   <div class="meta">${esc(e.shift)} · ${esc(meta)}${e.disp ? ' · ' + esc(e.disp) : ''}${e.sp && e.sp.length ? ' · Konsul ' + esc(e.sp.join(', ')) : ''}</div>
   ${(e.tdk || []).length || e.tdkL ? `<div>${(e.tdk || []).map(x => `<span class="ct-pill">${esc(x)}</span>`).join('')}${e.tdkL ? `<span class="ct-pill">${esc(e.tdkL)}</span>` : ''}</div>` : ''}
   ${e.cat ? `<div class="meta" style="margin-top:3px">📝 ${esc(e.cat)}</div>` : ''}
   ${U.del === e.id ? `<div class="ct-warn">Hapus catatan ini? <div class="ac"><button type="button" data-ca="hapusya" data-id="${esc(e.id)}" style="background:var(--red);color:#fff;border-color:var(--red)">Ya, hapus</button><button type="button" data-ca="hapusbatal">Batal</button></div></div>`
     : `<div class="ac"><button type="button" data-ca="ubah" data-id="${esc(e.id)}">✏️ Ubah</button><button type="button" data-ca="hapus" data-id="${esc(e.id)}">🗑 Hapus</button></div>`}</div>`;
}
function vDaftar() {
  const q = norm((st.q || '').trim());
  const L = (E || []).filter(e => !q || norm([...(e.dx || []), e.cat, e.tdkL, e.disp, ...(e.sp || []), ...(e.tdk || [])].join(' ')).includes(q))
    .sort((a, b) => (b.tgl + ({Pagi: 1, Siang: 2, Malam: 3}[b.shift] || 0) + (b.jam || '')).localeCompare(a.tgl + ({Pagi: 1, Siang: 2, Malam: 3}[a.shift] || 0) + (a.jam || '')) || b.upd - a.upd);
  if (!L.length) return `<div class="card"><h3>Daftar pasien</h3><div class="ct-ok">${q ? 'Tidak ada catatan yang cocok.' : 'Belum ada catatan. Mulai di "Catat pasien".'}</div></div>`;
  const g = {}; L.forEach(e => {(g[e.tgl] = g[e.tgl] || []).push(e)});
  const maxG = U.allDays ? 1e9 : 14, keys = Object.keys(g);
  return `${backupBanner()}<div class="card"><h3>Daftar pasien</h3><p class="meta">${L.length} catatan${q ? ` cocok dengan "${esc(st.q)}"` : ''}. Kotak cari di atas juga mencari di sini.</p></div>` +
    keys.slice(0, maxG).map(k => `<div class="card"><h3>${esc(tglTxt(k, true))} <span class="meta">· ${g[k].length} pasien</span></h3>${g[k].map(entryHtml).join('')}</div>`).join('') +
    (keys.length > maxG ? `<button type="button" class="btn ct-2" style="width:100%" data-ca="semuahari">Tampilkan ${keys.length - maxG} hari lebih lama</button>` : '');
}

/* ---------- Cadangan & pengaturan ---------- */
function vCadangan() {
  const lb = D.store.get('ctBackup', 0), [a, b, c] = shiftJam();
  const share = !!(navigator.canShare && window.File && (() => {try {return navigator.canShare({files: [new File(['x'], 'x.json', {type: 'application/json'})]})} catch (e) {return false}})());
  return `<div class="card"><h3>Di mana catatan disimpan?</h3>
   <p>Catatan pasien <b>hanya tersimpan di HP ini</b>, di dalam aplikasi Doktercu. Tidak dikirim ke internet, ke GitHub, atau ke Claude.</p>
   <div class="ct-warn"><b>Catatan bisa hilang bila:</b> ikon aplikasi dihapus dari layar utama, data situs Safari dibersihkan, atau Anda ganti HP. Memperbarui aplikasi <b>tidak</b> menghapus catatan.<br>Karena itu, buat cadangan rutin (misalnya tiap minggu) dan simpan berkasnya di app Files / iCloud Drive.</div>
   <p class="meta">Tersimpan: <b>${E.length}</b> catatan · ${mode === 'idb' ? 'penyimpanan IndexedDB' : 'penyimpanan cadangan (localStorage)'}${persisted ? ' · ditandai permanen' : ''} · cadangan terakhir: ${lb ? esc(tglTxt(ymd(new Date(lb)))) : 'belum pernah'}</p>
   <div class="ct-row"><button type="button" class="btn" data-ca="unduh">💾 Unduh cadangan (.json)</button>${share ? '<button type="button" class="btn" data-ca="bagi">📤 Simpan ke Files / bagikan</button>' : ''}</div>
   <div class="ct-row"><button type="button" class="btn ct-2" data-ca="csv">📊 Ekspor tabel (.csv, untuk Excel)</button></div>
   <h3 style="margin-top:16px">Pulihkan dari cadangan</h3>
   <p class="meta">Pilih berkas .json hasil "Unduh cadangan". Catatan digabung: yang sudah ada tidak terduplikasi, versi yang lebih baru dipakai.</p>
   <input type="file" id="ctImp" accept=".json,application/json" class="ct-i">
   ${U.msg ? `<div class="ct-ok">${U.msg}</div>` : ''}</div>
   <div class="card"><h3>Jam pergantian shift</h3><p class="meta">Dipakai untuk mengisi shift otomatis. Pasien jaga malam setelah tengah malam tetap masuk tanggal jaga malam itu.</p>
   <div class="ct-g3"><div><label class="ct-l" for="ctS0">Pagi mulai</label><input class="ct-i" id="ctS0" type="number" min="0" max="23" value="${a}"></div><div><label class="ct-l" for="ctS1">Siang mulai</label><input class="ct-i" id="ctS1" type="number" min="0" max="23" value="${b}"></div><div><label class="ct-l" for="ctS2">Malam mulai</label><input class="ct-i" id="ctS2" type="number" min="0" max="23" value="${c}"></div></div>
   <div class="ct-row"><button type="button" class="btn ct-2" data-ca="shift">Simpan jam shift</button></div></div>
   <div class="card"><h3>Hapus semua catatan</h3><p class="meta">Tidak bisa dibatalkan. Unduh cadangan dulu.</p>
   ${U.del === '*' ? `<label class="ct-l" for="ctHapusK">Ketik HAPUS untuk memastikan</label><input class="ct-i" id="ctHapusK" autocomplete="off"><div class="ct-row"><button type="button" class="btn ct-2" data-ca="hapusbatal">Batal</button><button type="button" class="btn ct-r" data-ca="hapussemuaya">Hapus semua</button></div>`
     : '<div class="ct-row"><button type="button" class="btn ct-r" data-ca="hapussemua">Hapus semua catatan…</button></div>'}</div>`;
}
function backupObj() {return {app: 'doktercu-catatan', versi: 1, dibuat: new Date().toISOString(), jumlah: E.length, entri: E}}
const fname = ext => `doktercu-catatan-${ymd(new Date())}.${ext}`;
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], {type})), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => {URL.revokeObjectURL(url); a.remove()}, 4000);
}
function csv() {
  const cols = ['tgl', 'shift', 'jam', 'usia', 'usiaU', 'bb', 'jk', 'tri', 'dx', 'tdk', 'tdkL', 'sp', 'disp', 'cat'];
  const q = v => {const s = Array.isArray(v) ? v.join('; ') : String(v ?? ''); return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s};
  return '\ufeff' + ['tanggal,shift,jam,usia,satuan_usia,bb_kg,jk,triase,diagnosis,tindakan,tindakan_lain,konsul,akhir,catatan_belajar',
    ...[...E].sort((a, b) => (a.tgl + a.jam).localeCompare(b.tgl + b.jam)).map(e => cols.map(c => q(e[c])).join(','))].join('\r\n');
}
const S = (v, n = 300) => String(v ?? '').slice(0, n);
const A = (v, n = 20) => (Array.isArray(v) ? v : v ? [v] : []).map(x => S(x, 200)).filter(Boolean).slice(0, n);
function clean(x) {
  if (!x || typeof x !== 'object' || !/^\d{4}-\d{2}-\d{2}$/.test(x.tgl || '')) return null;
  return {id: S(x.id || uid(), 40), tgl: x.tgl, shift: SHIFTS.includes(x.shift) ? x.shift : 'Pagi', jam: /^\d{2}:\d{2}$/.test(x.jam || '') ? x.jam : '', usia: S(x.usia, 8), usiaU: ['th', 'bln', 'hr'].includes(x.usiaU) ? x.usiaU : 'th',
    bb: S(x.bb, 8), jk: ['L', 'P'].includes(x.jk) ? x.jk : '', tri: S(x.tri, 10), dx: A(x.dx), tdk: A(x.tdk, 30), tdkL: S(x.tdkL), sp: A(x.sp), disp: S(x.disp, 40), cat: S(x.cat, 4000), dibuat: +x.dibuat || +x.upd || Date.now(), upd: +x.upd || Date.now()};
}
async function importFile(file) {
  let data; try {data = JSON.parse(await file.text())} catch (e) {U.msg = '⚠️ Berkas tidak bisa dibaca sebagai cadangan Doktercu (.json).'; return}
  const list = Array.isArray(data) ? data : data && data.entri;
  if (!Array.isArray(list)) {U.msg = '⚠️ Berkas ini bukan cadangan catatan Doktercu.'; return}
  let baru = 0, ganti = 0, sama = 0, salah = 0; const put = [];
  list.forEach(r => {
    const x = clean(r); if (!x) {salah++; return}
    const i = E.findIndex(e => e.id === x.id);
    if (i < 0) {E.push(x); put.push(x); baru++} else if ((x.upd || 0) > (E[i].upd || 0)) {E[i] = x; put.push(x); ganti++} else sama++;
  });
  try {await putAll(put); askPersist(); U.msg = `✓ Dipulihkan: ${baru} catatan baru, ${ganti} diperbarui, ${sama} sudah ada${salah ? `, ${salah} dilewati (rusak)` : ''}. Total sekarang ${E.length}.`}
  catch (e) {U.msg = '⚠️ Gagal menyimpan: ' + esc(e.message)}
}

/* ---------- Render tab ---------- */
function rCatatan() {
  $('q').placeholder = 'Cari di catatan: diagnosis, tindakan, catatan…';
  if (st.q && U.v !== 'daftar') U.v = 'daftar';
  $('chips').innerHTML = [['isi', '✍️ Catat pasien'], ['rekap', '📊 Rekap'], ['daftar', '📋 Daftar'], ['cadangan', '💾 Cadangan']]
    .map(([v, t]) => `<button class="chip${U.v === v ? ' on' : ''}" data-cv="${v}">${t}</button>`).join('');
  if (!E) {$('view').innerHTML = '<div class="card meta">Membuka catatan…</div>'; load().then(() => {if (st.t === 'catatan') rCatatan()}); return}
  const v = {isi: vIsi, rekap: vRekap, daftar: vDaftar, cadangan: vCadangan}[U.v] || vIsi;
  $('view').innerHTML = (mode === 'ls' ? '<div class="ct-warn">Penyimpanan utama (IndexedDB) tidak tersedia di browser ini; catatan disimpan di penyimpanan cadangan yang lebih kecil. Rajin unduh cadangan.</div>' : '') + v();
  U.msg = '';
}
D.R.catatan = rCatatan;
const go = v => {U.v = v; U.del = ''; D.store.set('ctView', v); if (v !== 'daftar' && st.q) {st.q = ''; $('q').value = ''} rCatatan(); scrollTo(0, 0)};

function toast(html, undo) {
  document.querySelectorAll('.ct-toast').forEach(x => x.remove());
  const t = document.createElement('div'); t.className = 'ct-toast'; t.innerHTML = `<span>${html}</span>${undo ? '<button type="button">Urungkan</button>' : ''}`;
  document.body.appendChild(t); if (undo) t.querySelector('button').onclick = () => {t.remove(); undo()};
  setTimeout(() => t.remove(), undo ? 7000 : 3500);
}
async function copyText(s) {
  try {await navigator.clipboard.writeText(s); return true} catch (e) {
    const ta = document.createElement('textarea'); ta.value = s; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(ta); ta.select();
    let ok = false; try {ok = document.execCommand('copy')} catch (er) {} ta.remove(); return ok;
  }
}
const idWarn = s => /\b\d{6,}\b/.test(s) || /\b(tn|ny|nn|an|by)\.?\s+[a-z]{3,}/i.test(s) || /\b(jl|jln|jalan|rt|rw)\.?\s*\d*/i.test(s);
function checkId() {
  const el = $('ctId'); if (!el) return;
  const s = [U.draft.cat, U.draft.tdkL, ...U.draft.dx].join(' ');
  el.innerHTML = idWarn(s) ? '<div class="ct-warn">⚠️ Sepertinya ada nama (Tn/Ny/An), nomor panjang (seperti nomor RM), atau alamat. Mohon hapus agar catatan tetap tanpa identitas.</div>' : '';
}

/* ---------- Diagnosis ---------- */
function addDx(n) {
  n = String(n || '').replace(/\s+/g, ' ').trim(); if (!n) return;
  const c = cardOf(n); if (c) n = c.n;
  if (!U.draft.dx.some(x => dxKey(x) === dxKey(n))) U.draft.dx.push(n);
  keepDraft(); const i = $('ctDxI'); if (i) {i.value = ''; i.focus()}
  $('ctDx').innerHTML = dxChips(); $('ctSug').innerHTML = ''; $('ctQuick').innerHTML = quickDx(); checkId();
}
function showSug(q) {
  const el = $('ctSug'); if (!el) return;
  const s = saran(q);
  el.innerHTML = s.map(([n, why]) => `<button type="button" data-cs="${esc(n)}">${esc(n)}${why ? `<small>${esc(why)}</small>` : ''}</button>`).join('') +
    (q.trim() && !s.some(([n]) => norm(n) === norm(q.trim())) ? `<button type="button" data-cs="${esc(q.trim())}"><b>+ Pakai “${esc(q.trim())}”</b><small>ketik sendiri (tidak ada kartu)</small></button>` : '');
}

/* ---------- Kejadian ---------- */
$('chips').addEventListener('click', e => {if (st.t !== 'catatan') return; const b = e.target.closest('[data-cv]'); if (b) go(b.dataset.cv)});
$('view').addEventListener('input', e => {
  if (st.t !== 'catatan') return;
  const t = e.target;
  if (t.dataset.cf) {U.draft[t.dataset.cf] = t.value; keepDraft(); if (t.dataset.cf === 'cat' || t.dataset.cf === 'tdkL') checkId()}
  if (t.id === 'ctDxI') showSug(t.value);
});
$('view').addEventListener('change', async e => {
  if (st.t !== 'catatan') return;
  const t = e.target;
  if (t.dataset.cf) {U.draft[t.dataset.cf] = t.value; keepDraft(); if (t.dataset.cf === 'tgl' || t.dataset.cf === 'shift') rCatatan()}
  if (t.id === 'ctDari' || t.id === 'ctSampai') {U.dari = $('ctDari').value; U.sampai = $('ctSampai').value; if (U.dari && U.sampai && U.dari > U.sampai) [U.dari, U.sampai] = [U.sampai, U.dari]; rCatatan()}
  if (t.id === 'ctNote') U.note = t.checked;
  if (t.id === 'ctImp' && t.files && t.files[0]) {await importFile(t.files[0]); rCatatan()}
});
$('view').addEventListener('keydown', e => {
  if (st.t !== 'catatan' || e.target.id !== 'ctDxI' || e.key !== 'Enter') return;
  e.preventDefault(); const v = e.target.value.trim(); if (!v) return;
  const s = saran(v), exact = s.find(([n]) => norm(n) === norm(v)); addDx(exact ? exact[0] : v);
});
$('view').addEventListener('click', async e => {
  if (st.t !== 'catatan') return;
  const t = e.target.closest('[data-cb],[data-cx],[data-cs],[data-cq],[data-ca],[data-cper],[data-cpd],[data-cv],#ctDxAdd'); if (!t) return;
  const d = t.dataset;
  if (d.cv) {e.preventDefault(); go(d.cv); return}
  if (d.cpd) {e.preventDefault(); st.t = 'penyakit'; st.pd = d.cpd; st.q = ''; $('q').value = ''; D.render(); scrollTo(0, 0); return}
  if (t.id === 'ctDxAdd') {const i = $('ctDxI'); if (i.value.trim()) addDx(i.value); else i.focus(); return}
  if (d.cs != null) {addDx(d.cs); return}
  if (d.cq != null) {addDx(d.cq); return}
  if (d.cx != null) {U.draft.dx.splice(+d.cx, 1); keepDraft(); $('ctDx').innerHTML = dxChips(); $('ctQuick').innerHTML = quickDx(); return}
  if (d.cb != null) {
    const g = t.closest('[data-cg]'), k = g.dataset.cg, v = d.cb;
    if (g.dataset.multi) {const a = U.draft[k] = U.draft[k] || []; const i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); t.classList.toggle('on', i < 0)}
    else {U.draft[k] = U.draft[k] === v ? '' : v; g.querySelectorAll('.ct-b').forEach(b => {const on = b.dataset.cb === U.draft[k]; b.classList.toggle('on', on); b.style.background = on && b.dataset.col ? b.dataset.col : ''; b.style.borderColor = on && b.dataset.col ? b.dataset.col : ''})}
    keepDraft(); return;
  }
  if (d.cper) {U.per = d.cper; D.store.set('ctPer', U.per); rCatatan(); return}
  const a = d.ca;
  if (a === 'simpan') {
    const pend = $('ctDxI') && $('ctDxI').value.trim(); if (pend) addDx(pend);
    const x = U.draft;
    if (!x.dx.length) {U.msg = 'Isi minimal satu diagnosis dulu.'; rCatatan(); const i = $('ctDxI'); if (i) i.focus(); return}
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.tgl)) {U.msg = 'Tanggal belum benar.'; rCatatan(); return}
    const old = U.edit ? E.find(o => o.id === U.edit) : null;
    const rec = clean(Object.assign({}, x, {id: U.edit || uid(), dibuat: old ? old.dibuat : Date.now()}));
    try {await saveEntry(rec)} catch (er) {U.msg = '⚠️ Gagal menyimpan: ' + esc(er.message) + '. Unduh cadangan segera.'; rCatatan(); return}
    const wasEdit = !!U.edit, n = E.filter(o => o.tgl === rec.tgl && o.shift === rec.shift).length;
    U.edit = null; U.draft = Object.assign(blank(), wasEdit ? {} : {tgl: x.tgl, shift: x.shift}); keepDraft();
    if (wasEdit) go('daftar'); else {rCatatan(); scrollTo(0, 0)}
    toast(wasEdit ? '✓ Perubahan disimpan' : `✓ Tersimpan · pasien ke-${n} jaga ${esc(rec.shift)}`);
    return;
  }
  if (a === 'kosong') {U.draft = blank(); keepDraft(); rCatatan(); return}
  if (a === 'batal') {U.edit = null; U.draft = blank(); keepDraft(); go('daftar'); return}
  if (a === 'ubah') {const o = E.find(x => x.id === d.id); if (!o) return; U.edit = o.id; U.draft = JSON.parse(JSON.stringify(o)); keepDraft(); go('isi'); return}
  if (a === 'hapus') {U.del = d.id; rCatatan(); return}
  if (a === 'hapusbatal') {U.del = ''; rCatatan(); return}
  if (a === 'hapusya') {
    await delEntry(d.id); U.del = ''; if (U.edit === d.id) {U.edit = null; U.draft = blank(); keepDraft()} rCatatan();
    toast('Catatan dihapus', async () => {if (lastDel) {E.push(lastDel); await putAll([lastDel]); lastDel = null; if (st.t === 'catatan') rCatatan()}}); return;
  }
  if (a === 'semuahari') {U.allDays = true; rCatatan(); return}
  if (a === 'salin') {const ok = await copyText(rekapTeks()); toast(ok ? '✓ Rekap tersalin. Tempel di chat project.' : 'Tidak bisa menyalin otomatis.'); return}
  if (a === 'unduh') {download(fname('json'), JSON.stringify(backupObj(), null, 1), 'application/json'); D.store.set('ctBackup', Date.now()); toast('✓ Cadangan diunduh. Simpan di Files / iCloud Drive.'); rCatatan(); return}
  if (a === 'bagi') {
    try {await navigator.share({files: [new File([JSON.stringify(backupObj(), null, 1)], fname('json'), {type: 'application/json'})], title: 'Cadangan catatan Doktercu'}); D.store.set('ctBackup', Date.now()); rCatatan()}
    catch (er) {if (er && er.name !== 'AbortError') toast('Tidak bisa membagikan; pakai "Unduh cadangan".')} return;
  }
  if (a === 'csv') {download(fname('csv'), csv(), 'text/csv'); return}
  if (a === 'shift') {const v = [0, 1, 2].map(i => Math.min(23, Math.max(0, parseInt($('ctS' + i).value, 10) || 0))); if (!(v[0] < v[1] && v[1] < v[2])) {toast('Urutan jam harus pagi < siang < malam.'); return} D.store.set('ctShift', v); if (!U.edit) {const s = autoShift(); U.draft.tgl = s.tgl; U.draft.shift = s.shift; keepDraft()} toast('✓ Jam shift disimpan'); return}
  if (a === 'hapussemua') {U.del = '*'; rCatatan(); return}
  if (a === 'hapussemuaya') {if (($('ctHapusK').value || '').trim().toUpperCase() !== 'HAPUS') {toast('Ketik HAPUS dulu.'); return} await delAll(); U.del = ''; U.msg = 'Semua catatan dihapus.'; rCatatan(); return}
});

/* Buka langsung lewat #catatan, atau bila tab terakhir adalah catatan */
if (location.hash === '#catatan') st.t = 'catatan';
if (st.t === 'catatan') D.render();
window.DOKTERCU_CATATAN = {rekapTeks: () => (E ? rekapTeks() : ''), jumlah: () => (E ? E.length : 0)};
})();
