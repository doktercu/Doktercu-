/* Doktercu Jaga IGD: gambar ilustrasi skematik untuk kartu penyakit.
   Semua gambar = SVG/HTML buatan sendiri (tanpa foto, tanpa gambar pihak ketiga), jadi bebas dipakai ulang.
   Dipasang lewat window.KARTU_EKSTRA (lihat FORMAT-TAMBAHAN.md). Boleh dimuat sebelum atau sesudah app.js.
   Setiap gambar menyebut sumber angkanya. Bila menambah gambar: cek anatomi & angka ke sumber dulu. */
(function () {
  const css = `
.gbw{margin:8px 0 14px}.gbw:last-child{margin-bottom:4px}
.gbw h5{margin:0 0 4px;font-size:14.5px}
.gbw svg{display:block;width:100%;height:auto;max-width:440px;margin:4px auto}
.gbw .cap{font-size:12.5px;color:var(--mut);margin-top:4px}
.gb-ln{stroke:var(--ink);fill:none;stroke-width:1.4}
.gb-th{stroke:var(--mut);fill:none;stroke-width:1;stroke-dasharray:3 3}
.gb-bd{fill:var(--hi);stroke:var(--ink);stroke-width:1.2}
.gb-bg{fill:var(--card);stroke:var(--line);stroke-width:1}
.gb-tx{fill:var(--ink);font:600 10px -apple-system,system-ui,sans-serif}
.gb-sm{fill:var(--mut);font:500 8.6px -apple-system,system-ui,sans-serif}
.gb-bg9{fill:var(--ink);font:800 11px -apple-system,system-ui,sans-serif}
.gb-red{fill:#c8164c;stroke:#c8164c}.gb-redt{fill:#c8164c;font:800 10px -apple-system,system-ui,sans-serif}
.gb-tl{fill:#13a589;stroke:#13a589}.gb-org{fill:#f4a34b;stroke:#f4a34b}
.gb-l1{fill:#f6d7c3;stroke:#8a5a3c}.gb-l2{fill:#e9a98b;stroke:#8a5a3c}.gb-l3{fill:#f3e6b8;stroke:#8a5a3c}.gb-l4{fill:#d9c7a0;stroke:#8a5a3c}
.gbf{display:flex;flex-direction:column;align-items:stretch;gap:0;margin:6px 0}
.gbf .st{background:var(--hi);border:1px solid var(--line);border-radius:10px;padding:7px 10px;font-size:14px;line-height:1.35}
.gbf .st.r{border-left:4px solid #c8164c}.gbf .st.t{border-left:4px solid #13a589}
.gbf .ar{text-align:center;color:var(--mut);font-size:16px;line-height:1.2}
.gbf .br{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px}
.gbt{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.gbx{overflow-x:auto}
.gbt th,.gbt td{border-bottom:1px solid var(--line);padding:5px 4px;text-align:left;vertical-align:top}
.gbt th{font-size:12.5px;color:var(--mut)}`;
  if (typeof document !== 'undefined' && !document.getElementById('gb-css')) {
    const s = document.createElement('style'); s.id = 'gb-css'; s.textContent = css; document.head.appendChild(s);
  }
  const ok = '<span class="tag t-ok">✓ angka dicocokkan</span>';
  const box = (judul, svg, cap, src) => `<div class="gbw"><h5>${judul}</h5>${svg}<div class="cap">${cap}</div><div class="src">${ok} Sumber: ${src}</div></div>`;
  const T = (x, y, t, c = 'gb-tx', a = 'middle') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${t}</text>`;
  const svg = (vb, label, body) => `<svg viewBox="${vb}" role="img" aria-label="${label}">${body}</svg>`;

  /* ---------- 1. Peta luka bakar (siluet geometris) ---------- */
  function figur(ox, k, lab, judul) {
    // k: 'd' dewasa, 'a' bayi (kepala relatif lebih besar). lab = {kp, tg, bd, tk}
    const hr = k === 'a' ? 17 : 13, hy = 22 + hr, by = hy + hr + 3, bh = k === 'a' ? 58 : 68, lh = k === 'a' ? 64 : 88, x = ox;
    let s = `<circle cx="${x + 32}" cy="${hy}" r="${hr}" class="gb-bd"/>`;
    s += `<rect x="${x + 12}" y="${by}" width="40" height="${bh}" rx="6" class="gb-bd"/>`;
    s += `<rect x="${x - 6}" y="${by + 2}" width="16" height="${bh + 6}" rx="7" class="gb-bd"/><rect x="${x + 54}" y="${by + 2}" width="16" height="${bh + 6}" rx="7" class="gb-bd"/>`;
    s += `<rect x="${x + 13}" y="${by + bh + 3}" width="18" height="${lh}" rx="7" class="gb-bd"/><rect x="${x + 33}" y="${by + bh + 3}" width="18" height="${lh}" rx="7" class="gb-bd"/>`;
    s += T(x + 32, hy + 4, lab.kp, 'gb-bg9') + T(x + 32, by + bh / 2 + 4, lab.bd, 'gb-bg9');
    s += T(x + 2, by + bh / 2 + 4, lab.tg, 'gb-tx') + T(x + 62, by + bh / 2 + 4, lab.tg, 'gb-tx');
    s += T(x + 22, by + bh + 3 + lh / 2, lab.tk, 'gb-tx') + T(x + 42, by + bh + 3 + lh / 2, lab.tk, 'gb-tx');
    s += T(x + 32, by + bh + lh + 16, judul, 'gb-sm');
    return s;
  }
  const lukaBakarPeta = () => box('Luas luka bakar (% LPT): Rule of Nines',
    svg('0 0 340 248', 'Peta luas luka bakar dewasa dan bayi, tampak depan dan belakang',
      T(85, 12, 'DEWASA', 'gb-tx') + T(255, 12, 'BAYI (<1 tahun)', 'gb-tx') +
      figur(14, 'd', {kp: '4½', tg: '4½', bd: '18', tk: '9'}, 'depan') +
      figur(92, 'd', {kp: '4½', tg: '4½', bd: '18', tk: '9'}, 'belakang') +
      figur(186, 'a', {kp: '9', tg: '4½', bd: '18', tk: '7'}, 'depan') +
      figur(264, 'a', {kp: '9', tg: '4½', bd: '18', tk: '7'}, 'belakang') +
      T(85, 244, '+ perineum 1%', 'gb-tx') +
      `<line x1="172" y1="18" x2="172" y2="222" class="gb-th"/>`),
    'Angka = % luas permukaan tubuh per bagian. <b>Dewasa</b>: kepala 9, tiap lengan 9, badan depan 18, badan belakang 18, tiap tungkai 18, perineum 1. <b>Bayi</b>: kepala 18, tiap tungkai 14. Tiap tahun setelah usia 1 tahun: kepala −1%, tiap tungkai +½% (sampai ±10 tahun mendekati dewasa). Untuk anak lebih tepat pakai tabel Lund-Browder. <b>Luka kecil/tersebar: telapak tangan pasien + jari ≈ 1%.</b> Eritema saja (derajat 1/superfisial) <b>tidak dihitung</b>.',
    'ATLS 10th ed. (2018) bab Cedera Termal; NSW ACI ECAT Paediatric burns; StatPearls "Rule of Nines". Perhitungan cairan: pakai kalkulator luka bakar.');

  const lukaBakarDalam = () => box('Kedalaman luka bakar (penampang kulit)',
    svg('0 0 330 138', 'Penampang kulit dengan empat tingkat kedalaman luka bakar',
      `<rect x="10" y="22" width="230" height="12" class="gb-l1"/><rect x="10" y="34" width="230" height="22" class="gb-l2"/><rect x="10" y="56" width="230" height="34" class="gb-l3" style="fill:#f0c9a8"/><rect x="10" y="90" width="230" height="22" class="gb-l3"/>` +
      T(246, 31, 'epidermis', 'gb-sm', 'start') + T(246, 48, 'dermis papiler', 'gb-sm', 'start') + T(246, 76, 'dermis retikuler', 'gb-sm', 'start') + T(246, 104, 'subkutis', 'gb-sm', 'start') +
      [[38, 32, '1'], [95, 54, '2a'], [152, 88, '2b'], [209, 110, '3']].map(([x, d, n]) => `<line x1="${x}" y1="16" x2="${x}" y2="${d}" stroke="#c8164c" stroke-width="5" stroke-linecap="round"/>` + T(x, 12, n, 'gb-redt')).join('') +
      T(38, 124, 'superfisial', 'gb-sm') + T(95, 124, 'partial', 'gb-sm') + T(95, 134, 'superfisial', 'gb-sm') + T(152, 124, 'partial', 'gb-sm') + T(152, 134, 'dalam', 'gb-sm') + T(209, 124, 'full', 'gb-sm') + T(209, 134, 'thickness', 'gb-sm')),
    '<b>1 Superfisial</b>: merah, nyeri, tanpa bula. <b>2a Partial superfisial</b>: bula, dasar merah basah, sangat nyeri, pucat bila ditekan. <b>2b Partial dalam</b>: merah-putih belang, kering, nyeri berkurang, pucat lambat kembali. <b>3 Full thickness</b>: putih/kecokelatan/hitam, kaku seperti kulit, tidak nyeri. Garis merah = lapisan terdalam yang terkena. Derajat 1 tidak masuk hitungan % LPT. Konsul Sp.BP (bedah plastik) bila: full thickness berapa pun luasnya, partial thickness &gt;10% LPT, atau mengenai wajah, tangan, kaki, genital/perineum, sendi besar, melingkar, luka listrik/kimia, atau cedera inhalasi.',
    'ATLS 10th ed. (2018); StatPearls "Burn Evaluation and Management"; kriteria rujukan American Burn Association.');

  /* ---------- 2. Dekompresi jarum pneumotoraks tension ---------- */
  function dada() {
    let s = `<path d="M40 40 Q38 20 70 16 L150 16 Q182 20 180 40 L186 170 Q110 188 34 170 Z" class="gb-bg"/>`;
    s += `<rect x="103" y="24" width="14" height="78" rx="4" class="gb-bd"/>`; // sternum
    s += `<path d="M103 28 Q75 18 48 24" class="gb-ln" stroke-width="3"/><path d="M117 28 Q145 18 172 24" class="gb-ln" stroke-width="3"/>`; // klavikula
    for (let i = 1; i <= 7; i++) {
      const y = 22 + i * 14, yl = y - 8;
      s += `<path d="M117 ${y} Q150 ${y - 2} 178 ${yl}" class="gb-ln" stroke-width="2.4"/><path d="M103 ${y} Q70 ${y - 2} 42 ${yl}" class="gb-th"/>`;
      s += T(194, yl + 3, String(i), 'gb-sm', 'start');
    }
    s += T(200, 18, 'iga', 'gb-sm');
    s += `<line x1="140" y1="18" x2="140" y2="180" class="gb-th"/>` + T(140, 194, 'MCL', 'gb-sm');
    s += `<line x1="165" y1="20" x2="165" y2="178" class="gb-th"/>` + T(164, 194, 'AAL', 'gb-sm');
    s += `<line x1="184" y1="22" x2="186" y2="172" style="stroke:#c8164c;stroke-width:1.2;stroke-dasharray:3 3;fill:none"/>` + T(192, 194, 'MAL', 'gb-redt');
    s += `<circle cx="140" cy="56.5" r="5.5" class="gb-org" style="fill-opacity:.9"/>`; // ICS 2 MCL
    s += `<circle cx="178" cy="90" r="5.5" class="gb-red" style="fill-opacity:.9"/>`;   // ICS 5, tepat anterior MAL
    s += T(14, 210, '← kanan pasien', 'gb-sm', 'start') + T(205, 210, 'kiri pasien →', 'gb-sm', 'end');
    return s;
  }
  function iga() {
    let s = T(110, 12, 'Penampang sela iga (tampak samping)', 'gb-sm');
    s += `<ellipse cx="80" cy="30" rx="42" ry="10" class="gb-bd"/>` + T(80, 33, 'iga atas', 'gb-sm');
    s += `<circle cx="62" cy="46" r="3.5" style="fill:#3d7be0"/><circle cx="74" cy="47" r="3.5" class="gb-red"/><circle cx="86" cy="46" r="3" class="gb-org"/>`;
    s += T(96, 50, 'vena, arteri, saraf (di tepi BAWAH iga)', 'gb-sm', 'start');
    s += `<ellipse cx="80" cy="92" rx="42" ry="10" class="gb-bd"/>` + T(80, 95, 'iga bawah', 'gb-sm');
    s += `<line x1="20" y1="77" x2="140" y2="77" stroke="#13a589" stroke-width="3"/><polygon points="140,73 149,77 140,81" class="gb-tl"/>`;
    s += T(153, 80, 'jarum: tepi ATAS iga bawah', 'gb-sm', 'start');
    return s;
  }
  const dekompresi = () => box('Lokasi dekompresi jarum (pneumotoraks tension)',
    svg('0 0 215 216', 'Skema dinding dada depan dengan titik dekompresi jarum', dada()) +
    svg('0 0 280 108', 'Penampang sela iga: jarum masuk di tepi atas iga bawah', iga()),
    '<b style="color:#c8164c">● Merah</b>: dewasa (terutama bertubuh besar): <b>sela iga ke-4 atau ke-5, tepat di depan garis midaksila</b> (setinggi puting, di "segitiga aman"). <b style="color:#c07a1c">● Oranye</b>: anak dan dewasa bertubuh kecil: <b>sela iga ke-2, garis midklavikula</b>. Hitung iga dari angulus sterni (Louis) = iga ke-2. Tusuk di <b>tepi atas iga bawah</b> karena vena-arteri-saraf interkostal berjalan di tepi bawah iga. Lanjutkan dengan torakostomi/chest tube. Jangan tunda menunggu foto toraks.',
    'ATLS Student Course Manual 10th ed. (2018), bab Trauma Toraks (dikutip Leeds RRAPID e-book "Tension pneumothorax"); RCEM Learning "Tension pneumothorax".');

  /* ---------- 3. Pupil ---------- */
  const mata = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="14" style="fill:#f7f7f2;stroke:var(--ink)"/><circle cx="${cx}" cy="${cy}" r="12" style="fill:#5d8aa8"/><circle cx="${cx}" cy="${cy}" r="${r}" style="fill:#0b1418"/>`;
  const pupil = (cx, cy, ra, rb) => mata(cx, cy, ra) + mata(cx + 50, cy, rb);
  const pupilGb = () => box('Pola pupil pada penurunan kesadaran',
    svg('0 0 330 132', 'Empat pola pupil: normal, pinpoint, dilatasi bilateral, anisokor',
      pupil(30, 24, 4, 4) + T(55, 50, 'Normal 2–4 mm, isokor', 'gb-sm') +
      pupil(200, 24, 1.3, 1.3) + T(225, 50, 'Pinpoint (miosis berat)', 'gb-sm') +
      pupil(30, 84, 10, 10) + T(55, 110, 'Dilatasi bilateral', 'gb-sm') +
      pupil(200, 84, 4, 10) + T(225, 110, 'Anisokor (beda >1 mm)', 'gb-sm') +
      T(165, 128, 'tampak depan: mata di kiri gambar = mata kanan pasien', 'gb-sm')),
    '<b>Pinpoint</b>: opioid, organofosfat/karbamat (bersama hipersalivasi, bradikardia, fasikulasi), perdarahan pons. <b>Dilatasi bilateral</b>: antikolinergik, simpatomimetik (umumnya masih bereaksi), anoksia berat/henti jantung lama (tidak bereaksi). <b>Anisokor + penurunan kesadaran</b>: curigai herniasi unkus; pupil yang lebar biasanya <b>sesisi dengan lesi</b> (kompresi saraf III) → CT kepala dan konsul Sp.BS segera.',
    'ATLS 10th ed. bab Cedera Kepala; StatPearls "Anisocoria", "Organophosphate Toxicity", "Opioid Toxicity".');

  /* ---------- 4. Lucid interval hematoma epidural ---------- */
  const lucid = () => box('Perjalanan kesadaran klasik pada hematoma epidural',
    svg('0 -10 330 150', 'Grafik kesadaran terhadap waktu: pingsan, lucid interval, lalu menurun',
      `<line x1="40" y1="110" x2="320" y2="110" class="gb-ln"/><line x1="40" y1="110" x2="40" y2="14" class="gb-ln"/>` +
      T(180, 126, 'waktu sejak trauma (menit–jam)', 'gb-sm') + T(36, 27, '15', 'gb-sm', 'end') + T(36, 110, 'koma', 'gb-sm', 'end') + T(36, 16, 'GCS', 'gb-sm', 'end') +
      `<path d="M40 24 L70 24 L80 84 L95 30 L180 26 C210 28 230 50 250 80 S290 104 315 106" stroke="#c8164c" stroke-width="2.6" fill="none"/>` +
      `<polygon points="66,8 74,8 70,18" class="gb-red"/>` + T(70, 6, 'trauma', 'gb-redt') +
      T(84, 96, 'pingsan sesaat', 'gb-sm') + `<line x1="98" y1="40" x2="178" y2="40" stroke="#13a589" stroke-width="1.2" stroke-dasharray="3 2"/>` + T(138, 52, 'LUCID INTERVAL', 'gb-sm') + T(138, 61, '(sadar, "baik-baik saja")', 'gb-sm') +
      T(312, 34, 'hematoma membesar:', 'gb-sm', 'end') + T(312, 45, 'kesadaran turun,', 'gb-sm', 'end') + T(312, 56, 'pupil anisokor', 'gb-sm', 'end')),
    'Perdarahan arteri (sering a. meningea media akibat fraktur temporal) mengisi ruang antara tulang dan dura. Setelah pingsan singkat pasien bisa sadar penuh, lalu memburuk cepat saat hematoma mendesak otak. <b>Pola ini tidak selalu ada</b>: tidak adanya lucid interval tidak menyingkirkan EDH. Pasien cedera kepala yang tampak baik tetap diobservasi dan dinilai ulang GCS + pupil serial.',
    'StatPearls "Epidural Hematoma"; ATLS 10th ed. bab Cedera Kepala.');

  /* ---------- 5. Fase dengue ---------- */
  const dengue = () => box('Tiga fase infeksi dengue',
    svg('0 0 330 154', 'Grafik suhu, hematokrit, dan trombosit pada fase demam, kritis, dan penyembuhan',
      `<rect x="40" y="12" width="110" height="104" class="gb-bg"/><rect x="150" y="12" width="70" height="104" style="fill:#c8164c22;stroke:#c8164c"/><rect x="220" y="12" width="100" height="104" class="gb-bg"/>` +
      T(95, 24, 'DEMAM', 'gb-tx') + T(185, 24, 'KRITIS', 'gb-redt') + T(270, 24, 'PENYEMBUHAN', 'gb-tx') +
      `<path d="M42 40 C70 34 120 34 140 44 S158 92 175 96 L318 98" stroke="#f4a34b" stroke-width="2.4" fill="none"/>` +
      `<path d="M42 92 L140 88 C160 80 175 50 195 46 C215 48 230 80 318 88" stroke="#c8164c" stroke-width="2.4" fill="none"/>` +
      `<path d="M42 58 C90 62 130 78 160 100 C185 108 205 108 228 96 C260 74 300 62 318 60" stroke="#3d7be0" stroke-width="2.4" fill="none" stroke-dasharray="5 3"/>` +
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d, i) => T(40 + i * 33 + 8, 128, String(d), 'gb-sm')).join('') + T(180, 139, 'hari sakit (perkiraan; berbeda per pasien)', 'gb-sm') +
      `<line x1="44" y1="146" x2="54" y2="146" stroke="#f4a34b" stroke-width="3"/>` + T(57, 148, 'suhu', 'gb-sm', 'start').replace('y="148"', 'y="149"') +
      `<line x1="200" y1="146" x2="210" y2="146" stroke="#c8164c" stroke-width="3"/>` + T(213, 149, 'Ht', 'gb-sm', 'start') +
      `<line x1="240" y1="146" x2="250" y2="146" stroke="#3d7be0" stroke-width="3" stroke-dasharray="4 2"/>` + T(253, 149, 'trombosit', 'gb-sm', 'start')),
    '<b>Fase kritis dimulai saat demam turun</b> (sering hari ke-3–7) dan berlangsung ±24–48 jam: kebocoran plasma → hematokrit naik, trombosit turun. Justru saat pasien "sudah tidak demam" risiko syok paling tinggi. Tanda bahaya: nyeri perut, muntah terus, akumulasi cairan, perdarahan mukosa, letargi/gelisah, hepatomegali, Ht naik bersama trombosit turun cepat. Fase penyembuhan: cairan kembali ke pembuluh → Ht turun, diuresis; kurangi infus agar tidak kelebihan cairan.',
    'WHO Dengue Guidelines 2009; CDC "Clinical Features of Dengue" (2024); PNPK Tata Laksana Infeksi Dengue Anak dan Remaja (KMK HK.01.07/MENKES/4636/2021). Kurva skematik, bukan nilai sebenarnya.');

  /* ---------- 6. Titik McBurney ---------- */
  const mcburney = () => box('Migrasi nyeri apendisitis & titik McBurney',
    svg('0 0 330 170', 'Skema perut tampak depan dengan migrasi nyeri dari periumbilikal ke titik McBurney',
      `<path d="M60 14 L200 14 Q212 80 204 150 L56 150 Q48 80 60 14 Z" class="gb-bg"/>` +
      `<line x1="130" y1="14" x2="130" y2="150" class="gb-th"/><line x1="52" y1="82" x2="208" y2="82" class="gb-th"/>` +
      `<circle cx="130" cy="76" r="17" style="fill:#f4a34b55;stroke:#f4a34b;stroke-dasharray:3 2"/>` +
      `<circle cx="130" cy="82" r="4.5" class="gb-bd"/>` + T(160, 100, 'umbilikus', 'gb-sm') +
      `<circle cx="66" cy="136" r="4" class="gb-bd"/>` + T(66, 163, 'SIAS kanan', 'gb-sm') +
      `<line x1="66" y1="136" x2="130" y2="82" stroke="var(--mut)" stroke-width="1.2"/>` +
      `<circle cx="87.3" cy="118" r="7" class="gb-red" style="fill-opacity:.85"/>` + T(100, 146, 'McBurney', 'gb-redt', 'start') +
      `<path d="M117 90 Q104 98 96 108" stroke="#c8164c" stroke-width="2" fill="none"/><polygon points="91,105 93,115 100,109" class="gb-red"/>` +
      T(218, 50, '1. Awal: nyeri samar', 'gb-sm', 'start') + T(218, 61, 'ulu hati/periumbilikal', 'gb-sm', 'start') + T(218, 72, '(nyeri viseral)', 'gb-sm', 'start') +
      T(218, 112, '2. ±12–24 jam: nyeri', 'gb-sm', 'start') + T(218, 123, 'tajam kanan bawah', 'gb-sm', 'start') + T(218, 134, '(peritoneum parietal)', 'gb-sm', 'start') +
      T(92, 28, 'KANAN pasien', 'gb-sm') + T(170, 28, 'kiri pasien', 'gb-sm')),
    'Titik McBurney = <b>1/3 jarak dari SIAS kanan ke umbilikus</b>. Gambar tampak depan: sisi kiri gambar = kanan pasien. Nyeri awal dirasakan di tengah karena apendiks dipersarafi serabut viseral T10; setelah peradangan mengenai peritoneum parietal, nyeri berpindah dan terlokalisasi. Letak apendiks bervariasi (retrosekal, pelvis; pada kehamilan terdorong ke atas), jadi nyeri tidak selalu tepat di titik ini. Gunakan skor Alvarado/AIR, USG/CT, dan konsul Sp.B.',
    'StatPearls "Appendicitis" dan "McBurney Point".');

  /* ---------- 7. Pleksus Kiesselbach ---------- */
  const kiesselbach = () => box('Sumber perdarahan epistaksis',
    svg('0 0 330 150', 'Skema septum hidung tampak samping dengan pleksus Kiesselbach di bagian depan bawah',
      `<path d="M40 128 L40 90 Q60 30 120 22 L270 22 Q290 60 290 128 Z" class="gb-bg" style="stroke:var(--ink)"/>` +
      T(165, 16, 'Septum nasi, tampak dari samping (depan = kiri)', 'gb-sm') +
      `<ellipse cx="78" cy="104" rx="26" ry="16" style="fill:#c8164c33;stroke:#c8164c;stroke-width:1.5"/>` +
      `<path d="M150 30 Q110 60 85 100 M268 70 Q170 80 90 104 M200 126 Q130 120 92 110 M44 116 Q60 112 72 106" stroke="#c8164c" stroke-width="1.5" fill="none"/>` +
      `<ellipse cx="262" cy="104" rx="20" ry="13" style="fill:#3d7be033;stroke:#3d7be0;stroke-dasharray:3 2"/>` +
      T(78, 140, 'Kiesselbach (Little\'s area)', 'gb-redt') + T(150, 46, 'a. etmoidalis anterior', 'gb-sm', 'start') + T(220, 64, 'a. sfenopalatina', 'gb-sm') +
      T(205, 120, 'a. palatina mayor', 'gb-sm') + T(44, 84, 'a. labialis sup.', 'gb-sm', 'start') +
      T(262, 140, 'posterior (Woodruff)', 'gb-sm')),
    '<b>±90% epistaksis berasal dari anterior</b>, yaitu pleksus Kiesselbach di septum bagian depan bawah, tempat bertemunya cabang a. etmoidalis anterior, a. sfenopalatina, a. palatina mayor, dan a. labialis superior. Karena itu tekan <b>cuping hidung (bagian lunak)</b>, bukan tulang hidung, 10–15 menit dengan kepala condong ke depan. Perdarahan dari posterior (area Woodruff, a. sfenopalatina) lebih deras, sering pada usia tua/hipertensi/antikoagulan, mengalir ke faring, dan tidak berhenti dengan tekanan depan atau tampon anterior → konsul Sp.THT-KL.',
    'StatPearls "Epistaxis" dan "Anatomy, Head and Neck, Nose Kiesselbach Plexus"; AAO-HNS Clinical Practice Guideline: Nosebleed (Epistaxis) 2020. Arah pembuluh skematik.');

  /* ---------- 8. RJP per usia (tabel visual) ---------- */
  const rjp = () => `<div class="gbw"><h5>Kompresi dada per usia</h5>
    <div class="gbx"><table class="gbt"><tr><th></th><th>Dewasa</th><th>Anak (1 th–pubertas)</th><th>Bayi (&lt;1 th)</th></tr>
    <tr><td><b>Letak</b></td><td>setengah bawah sternum, tengah dada</td><td>setengah bawah sternum</td><td>tepat di bawah garis antarputing, di sternum</td></tr>
    <tr><td><b>Teknik</b></td><td>2 tangan</td><td>1 atau 2 tangan</td><td>2 ibu jari melingkar, atau tumit 1 tangan (teknik 2 jari tidak lagi dianjurkan)</td></tr>
    <tr><td><b>Kedalaman</b></td><td>≥5 cm, tidak &gt;6 cm</td><td>≥1/3 diameter AP (±5 cm)</td><td>≥1/3 diameter AP (±4 cm)</td></tr>
    <tr><td><b>Kecepatan</b></td><td colspan="3">100–120 x/menit, dada mengembang penuh, jeda &lt;10 detik</td></tr>
    <tr><td><b>Rasio</b></td><td>30:2</td><td colspan="2">30:2 (1 penolong) · 15:2 (2 penolong)</td></tr></table></div>
    <div class="src">${ok} Sumber: 2025 AHA Guidelines for CPR and ECC (BLS dewasa & anak; "Top Things to Know").</div></div>`;

  /* ---------- 9. Alur patomekanisme (HTML) ---------- */
  const alur = (judul, langkah, cap, src) => `<div class="gbw"><h5>${judul}</h5><div class="gbf">${langkah.map(x =>
    Array.isArray(x) ? `<div class="br">${x.map(y => `<div class="st">${y}</div>`).join('')}</div>` : `<div class="st${x.startsWith('!') ? ' r' : ''}">${x.replace(/^!/, '')}</div>`).join('<div class="ar">↓</div>')}</div>${cap ? `<div class="cap">${cap}</div>` : ''}<div class="src">${ok} Sumber: ${src}</div></div>`;

  const ALUR = {
    tension: () => alur('Alur patomekanisme pneumotoraks tension', [
      'Robekan pleura bersifat katup satu arah: udara masuk saat inspirasi, tidak bisa keluar',
      'Tekanan intrapleura terus naik → paru sesisi kolaps',
      'Mediastinum terdorong ke sisi sehat; vena kava tertekuk/tertekan',
      ['Aliran balik vena (preload) ↓ → curah jantung ↓', 'Paru sisi sehat ikut tertekan → hipoksemia'],
      '!Syok obstruktif: hipotensi, takikardia, JVP meningkat (bisa tidak tampak bila hipovolemia), trakea deviasi (tanda lambat), suara napas hilang sesisi',
    ], 'Diagnosis klinis. Terapi = dekompresi segera, bukan menunggu foto toraks.', 'ATLS 10th ed. bab Trauma Toraks; StatPearls "Tension Pneumothorax".'),
    anafilaksis: () => alur('Alur patomekanisme anafilaksis', [
      'Alergen pada orang tersensitisasi → mengikat IgE di sel mast & basofil (atau aktivasi langsung tanpa IgE: opioid, vankomisin, kontras)',
      'Degranulasi masif: histamin, triptase, leukotrien, prostaglandin, PAF',
      ['Vasodilatasi + kebocoran kapiler → syok distributif', 'Bronkospasme → mengi, hipoksia', 'Edema laring/lidah → stridor, sumbatan napas atas', 'Kulit & GI: urtikaria, angioedema, kram, muntah'],
      '!Epinefrin IM paha anterolateral: α1 (vasokonstriksi, edema ↓), β1 (inotropik), β2 (bronkodilatasi, stabilkan sel mast)',
    ], 'Dosis epinefrin: lihat tab Obat.', 'WAO Anaphylaxis Guidance 2020; Resuscitation Council UK Anaphylaxis 2021; StatPearls "Anaphylaxis".'),
    kad: () => alur('Alur patomekanisme ketoasidosis diabetik', [
      'Defisiensi insulin (absolut/relatif) + hormon kontraregulasi naik (glukagon, kortisol, katekolamin, GH); pemicu tersering: infeksi, putus insulin, DM baru',
      ['Glukoneogenesis & glikogenolisis ↑, ambilan glukosa ↓ → hiperglikemia', 'Lipolisis → asam lemak bebas → ketogenesis di hati (β-hidroksibutirat, asetoasetat)'],
      ['Diuresis osmotik → dehidrasi berat, hilang Na, K, fosfat', 'Asidosis metabolik anion gap tinggi → napas Kussmaul, bau keton, muntah, nyeri perut'],
      '!Kalium total tubuh habis walau K serum awal normal/tinggi (K keluar sel karena asidosis & kurang insulin) → insulin menurunkan K tajam: cek K sebelum insulin',
    ], null, 'ADA Hyperglycemic Crises Consensus 2024 (Umpierrez dkk., Diabetes Care 2024); StatPearls "Diabetic Ketoacidosis".'),
  };

  const syok = () => `<div class="gbw"><h5>Empat jenis syok: profil hemodinamik</h5>
    <div class="gbx"><table class="gbt"><tr><th>Jenis</th><th>CO</th><th>SVR</th><th>JVP</th><th>Penyebab & petunjuk</th></tr>
    <tr><td><b>Hipovolemik</b></td><td>↓</td><td>↑</td><td>↓</td><td>perdarahan, diare, luka bakar; akral dingin, vena leher kolaps</td></tr>
    <tr><td><b>Kardiogenik</b></td><td>↓</td><td>↑</td><td>↑</td><td>SKA, aritmia; ronki, edema paru, EKG abnormal</td></tr>
    <tr><td><b>Obstruktif</b></td><td>↓</td><td>↑</td><td>↑</td><td>tension, tamponade, emboli paru masif; trakea deviasi, suara jantung jauh, RV dilatasi</td></tr>
    <tr><td><b>Distributif</b></td><td>↑/N</td><td>↓</td><td>↓/N</td><td>sepsis, anafilaksis, neurogenik; akral hangat di awal; neurogenik: bradikardia</td></tr></table></div>
    <div class="cap">CO = curah jantung, SVR = resistensi vaskular sistemik. Pasien bisa memiliki lebih dari satu jenis (mis. sepsis + kardiomiopati). USG point-of-care (RUSH) membantu membedakan.</div>
    <div class="src">${ok} Sumber: Vincent & De Backer, NEJM 2013 "Circulatory Shock"; StatPearls "Shock".</div></div>`;

  /* ---------- Peta penyakit → gambar ---------- */
  const PETA = {
    'Luka bakar derajat 1 & 2 (ringan)': [lukaBakarPeta, lukaBakarDalam],
    'Luka bakar berat, luka listrik & luka kimia': [lukaBakarPeta, lukaBakarDalam],
    'Pneumotoraks & pneumotoraks ventil (tension)': [dekompresi, ALUR.tension],
    'Trauma multipel (primary survey ATLS)': [dekompresi, syok],
    'Syok (hipovolemik, distributif, kardiogenik, obstruktif)': [syok],
    'Sepsis & syok sepsis': [syok],
    'Reaksi anafilaktik': [ALUR.anafilaksis],
    'Ketoasidosis diabetik (KAD)': [ALUR.kad],
    'Cedera kepala': [lucid, pupilGb],
    'Hematoma epidural': [lucid, pupilGb],
    'Koma & penurunan kesadaran': [pupilGb],
    'Koma / penurunan kesadaran (pendekatan awal)': [pupilGb],
    'Keracunan insektisida (organofosfat/karbamat)': [pupilGb],
    'Intoksikasi zat psikoaktif & alcohol withdrawal': [pupilGb],
    'Demam dengue & demam berdarah dengue (tanpa syok)': [dengue],
    'Apendisitis akut & abses apendiks': [mcburney],
    'Epistaksis': [kiesselbach],
    'Henti jantung (cardiorespiratory arrest)': [rjp],
  };
  const cache = {};
  const render = p => {
    const f = PETA[p && p.n]; if (!f) return '';
    return cache[p.n] || (cache[p.n] = f.map(g => g()).join('') + '<div class="meta">Gambar skematik buatan Doktercu (bukan skala anatomi sebenarnya). Hak cipta bebas dipakai di aplikasi ini.</div>');
  };
  window.GAMBAR_PENYAKIT = Object.keys(PETA);
  // dipakai ulang oleh tab/kalkulator lain, mis. kalkulator luka bakar: el.innerHTML = GAMBAR_SVG.lukaBakarPeta()
  window.GAMBAR_SVG = {lukaBakarPeta, lukaBakarDalam, dekompresi, pupil: pupilGb, lucid, dengue, mcburney, kiesselbach, rjp, syok};
  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({id: 'gambar', slot: 'penunjang', urut: 80, ikon: '🖼️', judul: 'Gambar ilustrasi', buka: false, render});
})();
