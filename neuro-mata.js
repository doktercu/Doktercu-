/* Doktercu Jaga IGD: Panduan pemeriksaan neurologis & mata (permintaan user 30 Des 2026).
   Isi: nervus kranialis I–XII, motorik, refleks fisiologis & patologis, pasien tidak sadar, cek nistagmus + HINTS,
   Dix-Hallpike + manuver Epley, jenis pupil & interpretasinya, kebutaan mendadak + kegawatannya.
   Tab: DOKTERCU.R.neuromata (ubin "Alat lain") + bagian tautan di kartu terkait (KARTU_EKSTRA slot 'penunjang').
   Dimuat SESUDAH app.js. Tidak ada dosis baru kecuali kortikosteroid arteritis sel raksasa (BSR 2020).
   Sumber (dibuka 30 Des 2026):
   [SK]   MSD Manual Professional, How To Assess the Cranial Nerves (review Agu 2025, diperbarui Sep 2026)
   [MOT]  MSD Manual Professional, How To Assess Muscle Strength & How To Assess the Motor System (review Agu 2025)
   [RF]   MSD Manual Professional, How To Assess Reflexes (review Agu 2025, diperbarui Sep 2026)
   [CM]   Walker HK. Deep Tendon Reflexes. Clinical Methods, 3rd ed. (NCBI Bookshelf NBK396): skala 0–4+
   [KOMA] MSD Manual Professional, Overview of Coma and Impaired Consciousness (review Jul 2026, diperbarui Okt 2026)
   [GR3]  SAEM GRACE-3: Acute Dizziness and Vertigo in the ED (Edlow dkk., Acad Emerg Med 2023)
   [AAO]  AAO-HNS Clinical Practice Guideline: BPPV (Update), Bhattacharyya dkk., Otolaryngol Head Neck Surg 2017
   [BPPV] MSD Manual Professional, Benign Paroxysmal Positional Vertigo (review Okt 2025)
   [EPL]  StatPearls, Epley Maneuver (diperbarui 10 Sep 2024)
   [ANI]  MSD Manual Professional, Anisocoria (review Okt 2025)
   [HOR]  MSD Manual Professional, Horner Syndrome (review Mei 2025)
   [N3]   MSD Manual Professional, Third Cranial Nerve (Oculomotor) Disorders (review Agu 2025)
   [RAPD] AAO EyeWiki, Relative Afferent Pupillary Defect (diperbarui Jan 2026)
   [AVL]  MSD Manual Professional, Acute Vision Loss (review Okt 2025, diperbarui Sep 2026)
   [AHA]  AHA Scientific Statement: Management of Central Retinal Artery Occlusion (Mac Grory dkk., Stroke 2021)
   [PPP]  AAO Preferred Practice Pattern: Retinal and Ophthalmic Artery Occlusions (2019)
   [SPC]  StatPearls, Chaddock Reflex (edisi 2026): Gordon & Schaeffer
   [GAIT] MSD Manual Professional, How To Assess Gait, Stance, and Coordination (review Agu 2025)
   [LEM]  Lempert manoeuvre, figur dari Bhattacharyya 2017 (AAO-HNS) diadaptasi dari Fife 2008 (richtlijnendatabase.nl)
   [BSR]  BSR Guideline on Diagnosis and Treatment of Giant Cell Arteritis (Mackie dkk., Rheumatology 2020)
*/
(function () {
  let esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const OK = t => `<span class="tag t-ok">✓ ${t}</span>`;
  const UV = t => `<span class="tag t-uv">${t}</span>`;
  const ol = a => `<ol class="nm-ol">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const ul = a => `<ul class="nm-ul">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const tb = (h, rows) => `<div class="nm-tw"><table class="nm-t"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const fh = t => `<div class="fh">${t}</div>`;
  const src = t => `<div class="src">Sumber: ${t}</div>`;
  const red = t => `<div class="nm-red">${t}</div>`;

  const CSS = `.nm-ol,.nm-ul{margin:4px 0 8px;padding-left:22px}.nm-ol li,.nm-ul li{margin:3px 0;line-height:1.45}
.nm-tw{overflow-x:auto;margin:6px 0}.nm-t{border-collapse:collapse;width:100%;font-size:13.5px}.nm-t th,.nm-t td{border:1px solid var(--line);padding:5px 6px;vertical-align:top;text-align:left}.nm-t th{background:var(--hi,rgba(0,0,0,.04))}
.nm-red{border-left:4px solid var(--red);padding:6px 10px;margin:8px 0;background:rgba(200,22,76,.07);border-radius:6px}
.nm-sec{border:1px solid var(--line);border-radius:12px;margin:10px 0;padding:0 12px;background:var(--card)}.nm-sec>summary{cursor:pointer;padding:12px 0;font-weight:700;font-size:15.5px;list-style:none}.nm-sec>summary::-webkit-details-marker{display:none}.nm-sec>summary:before{content:'▸ ';color:var(--teal)}.nm-sec[open]>summary:before{content:'▾ '}
.nm-nav{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.nm-nav a{font-size:13px;padding:4px 9px;border:1px solid var(--line);border-radius:14px;text-decoration:none;color:var(--ink)}`;

  /* ============ 1. NERVUS KRANIALIS ============ */
  const NK = `
${fh('Persiapan')}
${ol(['Pasien duduk, ruangan cukup terang.', 'Siapkan senter, kapas, benda tajam steril (ujung patah lidi kapas), bahan bau (kopi/sabun), kartu Snellen atau kartu baca dekat, garputala (bila ada).', 'Bandingkan selalu kanan vs kiri.'])}
${tb(['Saraf', 'Cara periksa (step by step)', 'Abnormal berarti'], [
    ['<b>N.I</b> Olfaktorius', ol(['Tutup satu lubang hidung.', 'Mata pasien terpejam.', 'Dekatkan bau yang dikenal (kopi, sabun, cengkeh) ke lubang hidung yang terbuka.', 'Ulangi sisi lain.', 'JANGAN pakai alkohol/amonia (itu menguji nyeri N.V, bukan penciuman).']), 'Hilang penciuman: pikirkan cedera kepala, lesi fossa anterior (mis. meningioma). Diperiksa terutama setelah trauma kepala atau keluhan bau/rasa.'],
    ['<b>N.II</b> Optikus', ol(['Visus tiap mata (mata lain ditutup): Snellen jauh atau kartu dekat.', 'Bila tak bisa baca: hitung jari → lambaian tangan → persepsi cahaya.', 'Lapang pandang konfrontasi 4 kuadran.', 'Refleks pupil langsung & tidak langsung (konsensual).', 'Penglihatan warna (Ishihara) bila ada.', 'Funduskopi.']), 'Visus turun mendadak → lihat bagian <b>Kebutaan mendadak</b>. RAPD = lesi saraf optik/retina (depan kiasma).'],
    ['<b>N.III, IV, VI</b> Okulomotor, troklearis, abdusens', ol(['Lihat simetri mata, posisi bola mata, ptosis.', 'Minta pasien mengikuti jari/senter ke 4 kuadran (bentuk huruf H), menyeberangi garis tengah, dan ke arah hidung (konvergensi).', 'Tanyakan pandangan ganda di arah mana.', 'Amati nistagmus selama gerakan.', 'Ukur pupil di ruang redup → cari anisokor.', 'Uji refleks cahaya: simetris & cepat?']), 'Ptosis, gerak bola mata tidak simetris, nistagmus, anisokor, refleks pupil lambat. Nistagmus halus singkat di ujung lirikan lateral = NORMAL. N.III: mata sedikit ke bawah-luar + ptosis ± pupil lebar.'],
    ['<b>N.V</b> Trigeminus', ol(['Sensorik: sentuh tajam dahi (V1), pipi (V2), dagu (V3), kanan vs kiri.', 'Bila rasa wajah hilang: cek sudut rahang (dipersarafi C2, bukan N.V). Sudut rahang normal = lesi trigeminus.', 'Refleks kornea: sentuh kornea bawah/lateral dengan ujung kapas → normal berkedip.', 'Motorik: raba masseter saat pasien menggigit kuat.', 'Minta buka mulut melawan tahanan.']), 'Rahang menyimpang ke sisi yang lemah (kelemahan pterigoid). Kedip lemah karena paresis N.VII berbeda dengan sensasi kornea hilang (pada paresis N.VII kapas tetap terasa kedua sisi).'],
    ['<b>N.VII</b> Fasialis', ol(['Amati wajah saat bicara dan tersenyum.', 'Bandingkan lipatan nasolabial dan celah mata.', 'Minta: angkat alis/kerutkan dahi → pejamkan mata kuat → senyum/tunjukkan gigi → gembungkan pipi.', 'Pasien tidak sadar: beri rangsang nyeri, lihat meringis simetris?', 'Pengecapan 2/3 depan lidah (manis, asam, asin, pahit) bila perlu.']), 'Lipatan nasolabial datar + celah mata lebar = sisi lemah. <b>Dahi masih bisa dikerutkan & mata menutup (hanya wajah bawah lemah) = lesi SENTRAL</b> (curiga stroke). Seluruh sisi wajah termasuk dahi = perifer (mis. Bell\'s palsy).'],
    ['<b>N.VIII</b> Vestibulokoklearis', ol(['Pendengaran: bisikkan kata/angka di dekat satu telinga, telinga lain ditutup. Atau gesek jari di depan telinga (finger rub).', 'Weber & Rinne bila ada garputala.', 'Vestibular: lihat bagian <b>Cek nistagmus</b> & <b>HINTS</b>.']), 'Tuli satu sisi mendadak + vertigo: perifer, tetapi bisa juga stroke AICA (GRACE-3). Curiga tuli → audiometri.'],
    ['<b>N.IX, X</b> Glosofaringeus, vagus', ol(['Minta pasien bilang "aaa" → lihat langit-langit terangkat simetris.', 'Sentuh dinding faring belakang kanan & kiri dengan spatula → bandingkan refleks muntah.', 'Dengarkan suara: serak?']), 'Uvula menyimpang MENJAUHI sisi yang lemah. Refleks muntah tidak ada sering normal pada lansia sehat. Serak saja (palatum & refleks muntah normal) → pikirkan kompresi n. laringeus rekuren (tumor mediastinum, aneurisma aorta).'],
    ['<b>N.XI</b> Aksesorius', ol(['Pasien menoleh melawan tahanan tangan pemeriksa → raba sternokleidomastoid sisi berlawanan.', 'Pasien mengangkat bahu melawan tahanan (trapezius).']), 'Lemah sesisi.'],
    ['<b>N.XII</b> Hipoglosus', ol(['Minta julurkan lidah.', 'Lihat atrofi, fasikulasi, kelemahan.']), 'Lidah menyimpang KE ARAH sisi lesi.']
  ])}
${OK('teknik & interpretasi dicocokkan MSD 2025')}
${src('MSD Manual Professional, How To Assess the Cranial Nerves (review Agu 2025, diperbarui Sep 2026); finger rub & stroke AICA: GRACE-3 2023. Urutan "angkat alis–pejam–senyum–gembung pipi" dan susunan huruf H = penataan praktis.')}`;

  /* ============ 2. MOTORIK ============ */
  const MOT = `
${fh('Langkah pemeriksaan motorik')}
${ol([
    '<b>Inspeksi</b>: buka anggota gerak & bahu. Cari atrofi (massa otot berkurang), fasikulasi (kedutan halus tak teratur), tremor, gerakan involunter.',
    '<b>Tonus</b>: pasien rileks, gerakkan pasif sendi siku, pergelangan, lutut (fleksi–ekstensi).',
    '<b>Kekuatan</b>: uji kelompok otot melawan tahanan, kanan dibanding kiri. Nyeri bisa membuat usaha tidak maksimal.',
    '<b>Tanda kelemahan halus</b>: lengan diluruskan ke depan → lengan yang lemah turun/berputar ke dalam (pronator drift).',
    '<b>Uji fungsional</b>: jongkok-berdiri & naik tangga (otot proksimal tungkai), jalan tumit & jinjit (distal). Tanda Gowers = kelemahan gelang panggul.',
    'Lanjutkan ke refleks (bagian berikut).'
  ])}
${OK('MSD 2025')}
${fh('Kekuatan otot (skala MRC 0–5)')}
${tb(['Nilai', 'Arti'], [['0', 'Tidak ada kontraksi terlihat'], ['1', 'Kontraksi terlihat, gerakan tidak ada/sangat sedikit'], ['2', 'Bisa bergerak, tetapi tidak melawan gravitasi (geser di bidang datar)'], ['3', 'Melawan gravitasi, tidak melawan tahanan'], ['4', 'Melawan sebagian tahanan pemeriksa'], ['5', 'Kekuatan penuh']])}
<div class="meta">Rentang antara 4 dan 5 lebar; banyak pemeriksa memakai 4−/4/4+. Penulisan rekam medis lazim: 5555 | 5555 (atas) / 5555 | 5555 (bawah), kanan | kiri.</div>
${OK('skala MRC: MSD 2025')} ${UV('cara tulis 5555 = kebiasaan klinis')}
${fh('Tonus')}
${tb(['Temuan', 'Ciri', 'Arti'], [['Spastisitas', 'Tahanan meningkat lalu tiba-tiba lepas (clasp-knife)', 'Lesi UMN (otak/medula spinalis)'], ['Rigiditas', 'Tahanan rata sepanjang gerak (lead-pipe), sering patah-patah (cogwheel)', 'Gangguan ganglia basal (mis. parkinsonisme)'], ['Flaksid', 'Lemas, tanpa tahanan', 'LMN, atau fase akut lesi UMN/syok spinal']])}
${OK('spastisitas & rigiditas: MSD 2025')} ${UV('baris flaksid: penalaran klinis, belum dicocokkan')}
${fh('UMN atau LMN?')}
${tb(['', 'UMN (otak, batang otak, medula spinalis)', 'LMN (kornu anterior, radiks, saraf tepi)'], [['Tonus', 'Spastik', 'Lemas'], ['Refleks fisiologis', 'Meningkat / klonus', 'Menurun / hilang'], ['Refleks patologis', 'Positif (Babinski dll.)', 'Negatif'], ['Atrofi & fasikulasi', 'Tidak khas (atrofi ringan karena tidak dipakai)', 'Atrofi jelas, fasikulasi']])}
${OK('spastik=UMN, fasikulasi=LMN (MSD); refleks meningkat=jaras desenden, menurun=lengkung refleks (Clinical Methods); patologis=UMN (MSD)')}
${fh('Koordinasi (serebelum)')}
${ol(['Telunjuk–hidung: pasien menunjuk hidungnya sendiri lalu jari pemeriksa, bergantian.', 'Tumit–lutut–kering: tumit digeser dari lutut sisi lain turun sepanjang tulang kering.', 'Gerakan cepat bergantian: ketuk telunjuk ke ibu jari cepat; pronasi–supinasi tangan makin cepat.', 'Tremor intensi (bergoyang ke samping makin dekat target) saat telunjuk–hidung atau tumit–lutut = disfungsi serebelum. Kelemahan kortikospinal juga bisa membuat uji ini abnormal.', 'Jalan: ataksia serebelar = jalan dengan kaki lebar; steppage = foot drop; waddling = kelemahan otot panggul; spastik = gunting/sirkumduksi; gangguan propriosepsi = harus terus melihat kaki.'])}
<div class="meta">Pada vertigo akut: tidak bisa berdiri tanpa bantuan (derajat 3) = 100% stroke pada studi Carmona; derajat 2 (sangat tidak seimbang / perlu pegangan) 28% (GRACE-3).</div>
${OK('koordinasi & pola jalan: MSD How To Assess Gait, Stance, and Coordination (Agu 2025); derajat gait: GRACE-3')}
${src('MSD Manual Professional, How To Assess Muscle Strength & How To Assess the Motor System (review Agu 2025); Walker HK, Clinical Methods (NBK396); GRACE-3 2023 Tabel 3 (Carmona dkk.).')}`;

  /* ============ 3. REFLEKS FISIOLOGIS ============ */
  const RF = `
${fh('Cara umum')}
${ol(['Pasien rileks, posisi sendi setengah ditekuk.', 'Ketuk tendon dengan palu refleks, cepat dan lentur dari pergelangan.', 'Bandingkan kanan dan kiri; yang penting adalah ASIMETRI.', 'Refleks lemah/tidak muncul → perkuat dengan <b>Jendrassik</b>: tungkai: pasien mengaitkan kedua tangan lalu menarik kuat saat diketuk; lengan: pasien merapatkan kedua lutut kuat saat diketuk.'])}
${tb(['Refleks', 'Cara (step by step)', 'Respons normal', 'Segmen'], [
    ['Biseps (BPR)', ol(['Lengan bawah disangga, siku setengah fleksi.', 'Ibu jari pemeriksa di tendon biseps (lipat siku).', 'Ketuk ibu jari pemeriksa.']), 'Siku fleksi', 'C5–C6'],
    ['Brakioradialis', ol(['Lengan disangga.', 'Ketuk radius distal ±1 cm lateral arteri radialis (di atas pergelangan).']), 'Siku fleksi + supinasi', 'C6'],
    ['Triseps (TPR)', ol(['Lengan bawah disangga, siku setengah fleksi.', 'Ketuk tendon triseps tepat di atas olekranon.']), 'Siku ekstensi', 'C7'],
    ['Patela (KPR)', ol(['Tungkai menggantung bebas (duduk) atau lutut sedikit ditekuk bila berbaring (tangan pemeriksa di bawah lutut).', 'Ketuk tendon patela di bawah tempurung lutut.']), 'Lutut ekstensi, kuadriseps teraba berkontraksi', 'L4 (MSD; banyak buku menulis L2–L4)'],
    ['Achilles (APR)', ol(['Kaki sedikit didorsofleksikan.', 'Ketuk tendon Achilles tepat di atas kalkaneus.', 'Tidak muncul: pasien berlutut di kursi, kaki menggantung, ulangi.']), 'Plantar fleksi', 'S1'],
    ['Rahang (jaw jerk)', 'Mulut sedikit terbuka, ketuk jari pemeriksa di dagu.', 'Rahang menutup ringan', 'N.V']
  ])}
${OK('teknik: Clinical Methods; segmen: MSD 2025')}
${fh('Derajat refleks tendon')}
${tb(['Derajat', 'Arti'], [['0', 'Tidak ada respons (selalu abnormal)'], ['1+', 'Lemah tapi ada (bisa normal, bisa tidak)'], ['2+', 'Cepat, normal'], ['3+', 'Sangat cepat (bisa normal, bisa tidak)'], ['4+', 'Berulang / klonus (selalu abnormal)']])}
<div class="meta">Menurun/hilang = gangguan pada lengkung refleks (saraf tepi, radiks, kornu anterior). Meningkat/klonus = putusnya jaras desenden (kortikospinal) di atas segmen refleks.</div>
${OK('Clinical Methods (NBK396)')}
${fh('Refleks superfisial')}
${ol(['<b>Dinding perut</b>: gores ringan tiap kuadran di dekat pusar ke arah pusar → normal pusar bergerak ke arah goresan. Menurun: lesi sentral, obesitas, otot kendur. Hilang: bisa cedera medula spinalis.', '<b>Kremaster (L2)</b>: gores paha dalam ±7,6 cm di bawah lipat paha, ke arah atas → testis sisi itu terangkat.', '<b>Anal (S2–S4)</b>: sentuh kulit sekitar anus dengan kapas → sfingter berkontraksi. Saat colok dubur minta pasien menjepit jari. Tonus lemah pada cedera medula spinalis akut / sindrom kauda ekuina.', '<b>Bulbokavernosus (S2–S4)</b>: ketuk dorsum penis → otot bulbospongiosus berkontraksi.'])}
${OK('MSD 2025')}
${src('MSD Manual Professional, How To Assess Reflexes (review Agu 2025, diperbarui Sep 2026); Walker HK, Deep Tendon Reflexes, Clinical Methods 3rd ed. (NBK396).')}`;

  /* ============ 4. REFLEKS PATOLOGIS ============ */
  const RP = `
<div class="meta">Refleks patologis = kembalinya respons primitif karena hilangnya hambatan korteks → tanda lesi UMN.</div>
${tb(['Refleks', 'Cara (step by step)', 'Positif bila'], [
    ['<b>Babinski</b>', ol(['Pasien berbaring, tungkai lurus rileks.', 'Gores KUAT telapak kaki sisi LATERAL dari tumit ke arah pangkal jari (bola kaki).', 'Jangan terlalu ke medial (bisa memicu refleks genggam).']), 'Ibu jari kaki ekstensi (ke atas) lambat + jari lain mengembang, sering disertai fleksi lutut-panggul. Normal: ibu jari fleksi. Menarik kaki sukarela bisa menutupi respons.'],
    ['<b>Chaddock</b>', ol(['Gores sisi lateral kaki dari bawah maleolus lateral ke arah jari kelingking dengan benda tumpul.']), 'Sama dengan Babinski'],
    ['<b>Oppenheim</b>', ol(['Urut kuat tulang kering (tibia anterior) dengan buku jari dari bawah lutut ke kaki.', 'Bisa digabung dengan Babinski/Chaddock untuk mengurangi kaki ditarik.']), 'Sama dengan Babinski'],
    ['<b>Gordon</b>', ol(['Remas kuat otot betis.']), 'Sama dengan Babinski'],
    ['<b>Schaeffer</b>', ol(['Remas kuat tendon Achilles.']), 'Sama dengan Babinski'],
    ['<b>Hoffmann</b>', ol(['Pegang jari tengah (atau jari manis) pasien, pergelangan sedikit ekstensi.', 'Jentikkan kuku jari itu ke bawah.']), 'Ujung ibu jari & telunjuk fleksi tanpa disengaja'],
    ['<b>Trömner</b>', ol(['Seperti Hoffmann, tetapi ujung jari tengah dijentik dari bawah ke atas (sisi telapak).']), 'Ibu jari & telunjuk fleksi'],
    ['<b>Klonus</b>', ol(['Lutut sedikit fleksi, disangga.', 'Dorsofleksikan kaki dengan cepat dan tahan.']), 'Kontraksi–relaksasi berirama. Klonus yang menetap (sustained) = gangguan UMN.']
  ])}
${OK('Babinski, Chaddock, Oppenheim, Hoffmann, Trömner, klonus: MSD 2025; Gordon & Schaeffer: StatPearls Chaddock Reflex 2026')}
${fh('Refleks primitif (pelepasan frontal) pada dewasa')}
${ol(['<b>Snout</b>: ketuk spatula melintang di bibir → bibir mencucu.', '<b>Rooting</b>: gores bibir atas lateral → mulut bergerak ke arah rangsang.', '<b>Genggam (grasp)</b>: gores telapak tangan → jari menggenggam jari pemeriksa.', '<b>Palmomental</b>: gores telapak tangan → otot dagu (mentalis) sisi sama berkontraksi.', '<b>Glabela</b>: ketuk dahi berulang → normalnya kedip berhenti setelah ±5 ketukan; terus berkedip = disfungsi otak difus.'])}
${OK('MSD 2025')}
${red('Babinski/klonus baru + kelemahan/kebas mendadak = curiga stroke atau kompresi medula spinalis: ikuti kartu Stroke akut / Kompresi medula spinalis akut. Konsul Sp.N (Sp.BS bila kompresi/trauma).')}
${src('MSD Manual Professional, How To Assess Reflexes (review Agu 2025, diperbarui Sep 2026). Gordon & Schaeffer: StatPearls, Chaddock Reflex (edisi 2026).')}`;

  /* ============ 5. PASIEN TIDAK SADAR ============ */
  const KOMA = `
${ol([
    'Amankan ABC dulu. Nilai GCS (lihat kartu Cedera kepala / panduan GCS).',
    '<b>Pupil</b>: ukuran, kesamaan, refleks cahaya (lihat bagian Jenis pupil).',
    '<b>Refleks okulosefalik (doll\'s eye)</b>: pegang kepala, putar ke kanan-kiri. Normal (batang otak utuh): mata bergerak berlawanan arah kepala, tetap menatap ke atas. Tidak ada: mata ikut arah kepala. <b>JANGAN lakukan bila curiga cedera/instabilitas servikal.</b>',
    '<b>Kalori dingin (okulovestibular)</b>, bila doll\'s eye tidak ada atau leher difiksasi: pastikan membran timpani utuh → kepala 30° → bilas liang telinga 50 mL air es selama 30 detik. Kedua mata bergerak ke telinga yang dibilas = batang otak berfungsi. Nistagmus menjauhi telinga yang dibilas = pasien sebenarnya sadar (psikogenik). Mata tidak bergerak / tidak searah = koma lebih dalam.',
    '<b>Respons motorik</b>: dekortikasi (siku fleksi, bahu adduksi, tungkai ekstensi) = lesi hemisfer, batang otak atas masih utuh. Deserebrasi (semua ekstensi + rotasi interna bahu) = lesi batang otak atas. Flaksid tanpa gerak = paling buruk.',
    '<b>Pola napas</b>: Cheyne-Stokes = kedua hemisfer/diensefalon; hiperventilasi neurogenik sentral (&gt;25×/menit) = mesensefalon/pons atas; apneustik = pons/medula, sering lanjut henti napas.'
  ])}
${OK('MSD Overview of Coma, review Jul 2026')}
${src('MSD Manual Professional, Overview of Coma and Impaired Consciousness (review Jul 2026, diperbarui Okt 2026).')}`;

  /* ============ 6. NISTAGMUS + HINTS ============ */
  const NIS = `
${fh('Cek nistagmus step by step')}
${ol([
    '<b>Posisi primer</b>: pasien menatap lurus ke depan (jari/benda di depan wajah) selama beberapa detik → ada nistagmus spontan?',
    '<b>Lirikan</b>: minta melirik ke kanan, kiri, atas, bawah; tahan beberapa detik di tiap arah (jangan di ujung paling ekstrem).',
    '<b>Tentukan arah</b>: arah nistagmus = arah <b>fase cepat</b> (fase lambat = sinyal vestibular, fase cepat = koreksi).',
    '<b>Tentukan jenis</b>: horizontal, vertikal (ke atas/bawah), atau torsional (berputar).',
    '<b>Apakah berubah arah</b> saat melirik kanan vs kiri?',
    '<b>Hilangkan fiksasi bila bisa</b> (kacamata Frenzel): nistagmus perifer ditekan oleh fiksasi pandangan, nistagmus sentral tidak.',
    '<b>Posisional</b> bila vertigo dipicu perubahan posisi: Dix-Hallpike (kanal posterior) lalu supine roll test (kanal horizontal), lihat bagian Epley.'
  ])}
<div class="meta">Normal: nistagmus halus, singkat, hanya di ujung lirikan lateral, tidak menetap. Nistagmus lirikan yang MENETAP dianggap patologis.</div>
${OK('MSD 2025; GRACE-3 2023')}
${fh('Perifer atau sentral?')}
${tb(['Pola nistagmus', 'Arah ke'], [
    ['Satu arah, horizontal, tidak berubah saat melirik, makin kuat saat melirik ke arah fase cepat (hukum Alexander)', 'PERIFER (neuritis vestibularis), tapi stroke juga bisa'],
    ['Upbeat-torsional singkat saat Dix-Hallpike, ada latensi, hilang &lt;1 menit, lelah bila diulang', 'PERIFER: BPPV kanal posterior'],
    ['Horizontal geotropik singkat saat supine roll', 'PERIFER: BPPV kanal horizontal'],
    ['Berubah arah saat melirik kanan vs kiri (gaze-evoked)', '<b>SENTRAL</b>'],
    ['Dominan vertikal (terutama downbeat menetap) atau torsional murni spontan', '<b>SENTRAL</b>'],
    ['Posisional tanpa latensi, tidak lelah, menetap selama posisi ditahan, arah tak terduga', '<b>SENTRAL</b>']
  ])}
${OK('GRACE-3 Tabel 2; MSD BPPV 2025; Sutherland 2025')}
${fh('HINTS (hanya untuk sindrom vestibular akut)')}
<div class="meta">Syarat: vertigo/pusing TERUS-MENERUS (sindrom vestibular akut, biasanya &gt;24 jam) DAN sedang ada nistagmus spontan. Jangan dipakai pada vertigo yang hanya muncul saat ganti posisi (itu BPPV) atau pasien tanpa nistagmus. Hanya oleh pemeriksa terlatih.</div>
${ol([
    '<b>H – Head impulse</b>: pasien menatap hidung pemeriksa; pemeriksa memutar kepala pasien cepat dan singkat ke satu sisi. Mata "terlepas" lalu ada sakade koreksi balik ke hidung = <b>perifer</b>. Mata tetap terkunci tanpa sakade (head impulse NORMAL) pada pasien vertigo berat dengan nistagmus = <b>curiga sentral</b>.',
    '<b>N – Nistagmus</b>: satu arah = perifer; berubah arah / vertikal / torsional = <b>sentral</b>.',
    '<b>TS – Test of skew</b> (alternate cover): tutup satu mata bergantian cepat. Mata yang baru dibuka bergerak naik/turun untuk koreksi (deviasi vertikal) = <b>sentral</b>.',
    '<b>Plus – Pendengaran</b> (HINTS plus): finger rub tiap telinga. Tuli baru satu sisi = curiga stroke AICA walau HINTS lain tampak perifer.',
    '<b>Gait</b>: tidak bisa berdiri/berjalan tanpa bantuan = curiga sentral.'
  ])}
${red('SATU saja temuan sentral = anggap SENTRAL (stroke batang otak/serebelum) → aktifkan alur stroke, konsul Sp.N, MRI (+MRA). CT kepala TIDAK cukup untuk menyingkirkan stroke serebelum/batang otak (GRACE-3: jangan rutin CT untuk membedakan sentral vs perifer).')}
<div class="meta">Akurasi HINTS (gabungan studi): sensitivitas 92,9%, spesifisitas 83,4%; HINTS plus sensitivitas 99,0%. Oleh dokter IGD terlatih (Gerlier): sensitivitas 97,9%, spesifisitas 64,5%.</div>
${OK('GRACE-3 2023')} ${UV('cara menggerakkan kepala pada head impulse diringkas; latih langsung dengan Sp.N/Sp.THT')}
${src('SAEM GRACE-3 (Edlow dkk., Acad Emerg Med 2023); MSD How To Assess the Cranial Nerves & BPPV (2025); Sutherland & Gummerson, Neurology: Education 2025.')}`;

  /* ============ 7. DIX-HALLPIKE & EPLEY ============ */
  const EPL = `
<div class="meta">"Appley" yang sering terdengar = <b>manuver Epley</b> (canalith repositioning) untuk BPPV kanal posterior. Rekomendasi KUAT (AAO-HNS 2017, GRACE-3 2023).</div>
${fh('A. Dix-Hallpike (diagnosis), contoh sisi kanan')}
${ol([
    'Pasien duduk tegak di brankar. Lepas kacamata. Jelaskan akan terasa pusing sebentar.',
    'Putar kepala 45° ke KANAN.',
    'Mata tetap terbuka, menatap pemeriksa.',
    'Baringkan pasien dengan cepat sambil menyangga kepala sampai kepala menggantung ±20° di bawah tepi brankar (masih menoleh 45°).',
    'Amati mata: latensi, lama, arah nistagmus. Tanyakan pusing.',
    'Tunggu sampai nistagmus & pusing hilang.',
    'Dudukkan kembali; amati nistagmus berbalik arah.',
    'Negatif? Ulangi sisi kiri.'
  ])}
<div class="meta"><b>Positif BPPV kanal posterior</b>: nistagmus torsional + upbeat, berputar ke arah telinga yang di bawah, latensi ±5–10 detik (kadang sampai 30), lama 10–30 detik (&lt;1 menit), melemah bila diulang. Sisi positif = sisi yang sakit.<br>Dix-Hallpike horizontal/negatif tapi riwayat khas → <b>supine roll test</b>: pasien terlentang, kepala netral → putar kepala cepat 90° ke satu sisi, amati → kembali lurus → putar 90° ke sisi lain.</div>
${OK('AAO-HNS 2017; MSD BPPV 2025')}
${fh('B. Manuver Epley, contoh BPPV KANAN (Dix-Hallpike kanan positif)')}
${ol([
    'Pasien duduk tegak di brankar. Bantal di bawah bahu boleh (agar leher ekstensi).',
    'Pemeriksa berdiri di belakang/samping kepala pasien.',
    'Putar kepala 45° ke KANAN.',
    'Baringkan cepat ke belakang, kepala menggantung (posisi Dix-Hallpike kanan).',
    'Tahan minimal 30 detik, sampai nistagmus/pusing reda.',
    'Putar kepala 90° ke KIRI (kini kepala menoleh 45° ke kiri, masih menggantung). Tahan minimal 30 detik.',
    'Gulingkan pasien ke sisi KIRI (badan miring kiri) sambil kepala ikut berputar, sampai wajah menghadap ke bawah ke lantai (kepala ±135° dari posisi terlentang). Tahan minimal 30 detik.',
    'Dudukkan pasien perlahan dari posisi miring kiri, kepala tetap menoleh ke kiri.',
    'Luruskan kepala.',
    'Ulangi bila perlu (boleh beberapa kali dalam satu kunjungan).',
    'BPPV KIRI: lakukan bayangan cermin (semua "kanan" jadi "kiri").'
  ])}
${OK('langkah & ≥30 detik: StatPearls 2024; manuver Epley termodifikasi tanpa vibrasi: GRACE-3')}
${fh('C. Setelah manuver')}
${ol([
    'Pantau mual/muntah selama dan setelah manuver.',
    'Pembatasan posisi (tidur setengah duduk, tidak menunduk) <b>tidak dianjurkan</b> setelah manuver (AAO-HNS 2017, rekomendasi kuat). MSD masih menulis "hindari fleksi/ekstensi leher 1–2 hari": boleh disampaikan sebagai pilihan, bukan kewajiban.',
    'Obat supresan vestibular (antihistamin, benzodiazepin) <b>tidak rutin</b>; hanya singkat untuk mual berat.',
    'Edukasi: risiko jatuh, bisa kambuh, kontrol ulang.',
    'Evaluasi ulang dalam 1 bulan; bila menetap → Konsul Sp.THT/Sp.N (BPPV kanal lain atau penyebab sentral).',
    'Latihan Brandt-Daroff di rumah (alternatif): dari duduk, miring ke satu sisi dengan hidung menghadap ±45° ke atas, tahan ±30 detik atau sampai pusing reda → duduk → sisi lain. 5 siklus, 3 kali sehari, ±2 minggu.'
  ])}
${OK('AAO-HNS 2017; MSD BPPV 2025; StatPearls 2024')}
${fh('D. Alternatif & kanal lain')}
${ul([
    '<b>Semont</b> (contoh kanan): duduk di tengah brankar, kepala menoleh ke telinga SEHAT dan dipertahankan → jatuhkan cepat ke sisi telinga sakit (hidung ke atas), tahan ≥30 detik → ayun cepat melewati posisi duduk ke sisi sebaliknya (hidung ke bawah), tahan ≥30 detik → duduk perlahan, luruskan kepala. ' + OK('MSD 2025'),
    '<b>BPPV kanal horizontal tipe geotropik</b> (supine roll: nistagmus horizontal ke arah telinga yang di bawah; sisi dengan nistagmus LEBIH KUAT = sisi sakit) → <b>manuver Lempert (barbecue roll)</b>, contoh sisi KANAN sakit:' + ol(['Pasien terlentang, kepala lurus.', 'Putar kepala (atau seluruh badan) 90° ke sisi SEHAT (kiri). Tahan 15–30 detik atau sampai nistagmus berhenti.', 'Lanjut berguling ke arah yang sama 90° lagi sampai tengkurap/hidung menghadap ke bawah. Tahan 15–30 detik.', 'Lanjut 90° lagi (total 270°). Sebagian ahli berhenti di sini lalu duduk.', 'Versi asli: lanjut 90° terakhir (total 360°, kembali terlentang), lalu duduk.']) + OK('Bhattacharyya 2017 (AAO-HNS) / Fife 2008, figur Lempert'),
    'Tipe apogeotropik (nistagmus menjauhi telinga yang di bawah) atau tidak membaik → Konsul Sp.THT/Sp.N; ingat apogeotropik menetap bisa tanda sentral (GRACE-3). Gufoni: alternatif, langkah tidak dicantumkan. ' + UV('Gufoni belum dicocokkan')
  ])}
${fh('E. Kontraindikasi / hati-hati')}
${ul(['Stenosis spinal servikal atau gerak leher terbatas: bisa tidak tahan gerak cepat & hiperekstensi (StatPearls 2024).', 'Curiga sentral (lihat HINTS) → jangan dianggap BPPV.'])}
${red('Vertigo + defisit neurologis (diplopia, disartria, disfagia, ataksia, kelemahan), nyeri kepala hebat, tidak bisa berjalan, nistagmus pola sentral = BUKAN BPPV. Aktifkan alur stroke, Konsul Sp.N.')}
${src('AAO-HNS Clinical Practice Guideline: BPPV (Update), Bhattacharyya dkk., Otolaryngol Head Neck Surg 2017; SAEM GRACE-3 2023; MSD Manual Professional, BPPV (review Okt 2025); StatPearls, Epley Maneuver (Sep 2024).')}`;

  /* ============ 8. PUPIL ============ */
  const PUP = `
${fh('Cara periksa pupil')}
${ol([
    'Catat ukuran kedua pupil (mm) dan bentuk.',
    'Bandingkan di ruang <b>terang</b> dan ruang <b>redup</b>.',
    'Refleks cahaya langsung: senter ke satu mata, lihat pupil itu mengecil.',
    'Refleks tidak langsung (konsensual): pupil mata lain ikut mengecil.',
    '<b>Swinging flashlight</b> (cari RAPD): pasien menatap jauh; senter diayun cepat bolak-balik antara kedua mata. Pupil yang MELEBAR saat disinari = sisi dengan defek aferen (RAPD / Marcus Gunn).',
    'Refleks dekat (akomodasi): pasien melihat jari yang didekatkan ke hidung → pupil mengecil.',
    'Periksa gerak bola mata & ptosis (curiga N.III / Horner).',
    'Tanya obat tetes mata, koyo skopolamin, paparan organofosfat; lihat foto lama (KTP) untuk anisokor lama.',
    'Tulis: "pupil bulat isokor 3 mm/3 mm, RC +/+" atau sebutkan kelainannya.'
  ])}
${OK('MSD Anisocoria 2025; EyeWiki RAPD 2026')} ${UV('format penulisan = kebiasaan klinis')}
${fh('Anisokor: pupil mana yang sakit?')}
${ul(['Beda <b>lebih besar di ruang gelap</b> → pupil yang KECIL abnormal (Horner, atau anisokor fisiologis).', 'Beda <b>lebih besar di ruang terang</b> → pupil yang BESAR abnormal (N.III, Adie, obat/farmakologis, trauma iris).', 'Beda ≤1 mm, refleks normal, tanpa gejala lain = anisokor fisiologis (sering, jinak).'])}
${OK('MSD Anisocoria 2025')}
${fh('Jenis pupil & interpretasinya')}
${tb(['Jenis', 'Ciri', 'Interpretasi', 'Kegawatan / tindakan'], [
    ['<b>Isokor, refleks cahaya +/+</b>', 'Sama besar, mengecil cepat', 'Normal', '-'],
    ['<b>Anisokor fisiologis</b>', 'Beda ≤1 mm, refleks normal', 'Varian normal', 'Tidak gawat'],
    ['<b>Midriasis satu sisi, refleks (−), pasien turun kesadaran</b>', 'Satu pupil lebar, tidak bereaksi', 'Kompresi N.III, sering herniasi transtentorial dari lesi sisi yang SAMA (mis. EDH/SDH)', '<b style="color:var(--red)">GAWAT</b>: ABC, kepala 30°, CT kepala segera, Konsul Sp.BS (lihat kartu Cedera kepala)'],
    ['<b>Paresis N.III dengan pupil lebar (sadar)</b>', 'Ptosis + mata ke bawah-luar + pupil lebar, diplopia', 'Aneurisma a. komunikans posterior, herniasi, jarang meningitis TB', '<b style="color:var(--red)">GAWAT</b> bila + nyeri kepala hebat mendadak (aneurisma pecah) → CT segera ± CTA/MRA, Konsul Sp.N/Sp.BS'],
    ['<b>Paresis N.III pupil normal (pupil sparing)</b>', 'Ptosis + gerak mata terganggu, pupil normal', 'Paling sering iskemia saraf (DM, hipertensi); kadang tetap aneurisma', 'Konsul Sp.N; pencitraan tetap dipertimbangkan'],
    ['<b>Pinpoint bilateral</b> (±1 mm)', 'Sangat kecil kedua sisi', 'Opioid, organofosfat/karbamat, perdarahan pons masif', '<b style="color:var(--red)">GAWAT</b>: ABC; opioid → nalokson (tab Obat); OP → kartu Keracunan organofosfat; curiga pons → CT, Konsul Sp.N/Sp.BS'],
    ['<b>Midposisi, terfiksasi</b> (ukuran sedang, tidak bereaksi)', 'Ukuran tengah, refleks (−) kedua sisi', 'Lesi mesensefalon, herniasi sentral, depresi berat obat/toksin', '<b style="color:var(--red)">GAWAT</b>'],
    ['<b>Midriasis bilateral, refleks (−)</b>', 'Lebar kedua sisi', 'Herniasi lanjut/anoksia berat, atau obat (antikolinergik, simpatomimetik)', '<b style="color:var(--red)">GAWAT</b>; cari toksidrom'],
    ['<b>Refleks lambat tapi masih ada</b> sampai refleks batang otak lain hilang', '-', 'Disfungsi otak difus toksik-metabolik', 'Cari penyebab metabolik (GDS, elektrolit, AGD)'],
    ['<b>RAPD (Marcus Gunn)</b>', 'Pupil melebar saat senter diayun ke mata itu', 'Lesi saraf optik (neuritis optik, neuropati optik iskemik, kompresi, trauma) atau retina berat/asimetris (CRAO, ablasi luas). Katarak saja tidak menyebabkan RAPD.', 'Bila + visus turun mendadak → lihat <b>Kebutaan mendadak</b>'],
    ['<b>Horner</b>', 'Pupil KECIL + ptosis ringan + anhidrosis wajah sesisi', 'Lesi jaras simpatis: sentral (iskemia batang otak), perifer (tumor Pancoast, <b>diseksi karotis/aorta</b>, trauma leher)', 'Horner baru + nyeri leher/kepala = curiga diseksi → CTA/MRA kepala-leher, Konsul Sp.N'],
    ['<b>Pupil tonik Adie</b>', 'Pupil BESAR, reaksi cahaya sangat lambat, reaksi dekat lebih baik', 'Gangguan ganglion siliaris, biasanya jinak', 'Tidak gawat; pilokarpin 0,1% mengecilkan pupil Adie (oleh Sp.M)'],
    ['<b>Argyll Robertson</b>', 'Pupil kecil, tidak teratur, reaksi cahaya (−) tapi reaksi dekat (+)', 'Neurosifilis', 'Skrining sifilis/IMS; Konsul Sp.N'],
    ['<b>Farmakologis</b>', 'Pupil lebar/kecil, tidak mengecil dengan pilokarpin 0,1%', 'Tetes midriatik, koyo skopolamin, kokain; miosis: pilokarpin, organofosfat, klonidin', 'Tanya paparan'],
    ['<b>Midriasis traumatik</b>', 'Setelah trauma tumpul mata', 'Kerusakan sfingter iris', 'Periksa trauma bola mata (kartu Trauma bola mata)']
  ])}
${OK('MSD Anisocoria 2025, Horner 2025, N.III 2025, Coma 2026; EyeWiki RAPD 2026')} ${UV('tindakan per kolom = penataan klinis')} <span class="meta">Ukuran mm pupil midposisi sengaja tidak ditulis: MSD & EyeWiki 2026 tidak memberi angka.</span>
${red('Tanda bahaya pupil: anisokor + ptosis, + gerak mata terganggu, + nyeri kepala hebat, + penurunan kesadaran, atau + defisit neurologis fokal.')}
${src('MSD Manual Professional: Anisocoria (Okt 2025), Horner Syndrome (Mei 2025), Third Cranial Nerve Disorders (Agu 2025), Overview of Coma (Jul 2026); AAO EyeWiki: Relative Afferent Pupillary Defect (Jan 2026). Ilustrasi pupil juga ada di kartu Cedera kepala.')}`;

  /* ============ 9. KEBUTAAN MENDADAK ============ */
  const BUTA = `
${red('Kehilangan penglihatan mendadak SELALU tanda bahaya: sebagian besar penyebabnya serius. Hampir semua perlu Konsul Sp.M segera (MSD 2025).')}
${fh('Langkah di IGD')}
${ol([
    '<b>Trauma kimia?</b> (asam/basa masuk mata) → <b>irigasi SEGERA</b> sebelum pemeriksaan lain (lihat kartu Trauma kimia mata).',
    '<b>Curiga bola mata robek?</b> (trauma tajam, isi mata keluar, pupil lonjong) → jangan tekan bola mata, pasang pelindung (shield), lihat kartu Trauma bola mata terbuka.',
    'TTV + gula darah. Catat <b>jam mulai</b> gejala.',
    'Anamnesis: satu atau dua mata? detik/menit/jam? nyeri? kilatan cahaya/floaters/tirai? sakit kepala temporal, nyeri rahang saat mengunyah, nyeri otot bahu-panggul? trauma/operasi mata baru? minum alkohol oplosan (metanol)? gejala neurologis lain?',
    'Visus tiap mata: Snellen → hitung jari → lambaian tangan → persepsi cahaya.',
    'Lapang pandang konfrontasi tiap mata.',
    'Pupil + <b>swinging flashlight (RAPD)</b>.',
    'Lihat mata merah? kornea keruh? bilik mata depan dangkal?',
    'Refleks merah fundus / funduskopi.',
    'Tekanan intraokular bila ada tonometer.',
    'Raba arteri temporalis (nyeri tekan, nodul).',
    'Pemeriksaan neurologis singkat (wajah, lengan, bicara).',
    'Cocokkan pola di tabel bawah → tindakan → konsul.'
  ])}
${fh('Petunjuk cepat')}
${ul([
    'Satu mata = lesi di DEPAN kiasma (mata, saraf optik). Kedua mata simetris (hemianopia homonim) = di BELAKANG kiasma (stroke oksipital).',
    'RAPD dengan pemeriksaan lain normal = saraf optik atau retina.',
    'Refleks merah sulit terlihat = kekeruhan (ulkus kornea, perdarahan vitreus, endoftalmitis berat).',
    'Nyeri terus-menerus = kornea, radang bilik depan, atau TIO tinggi. Nyeri saat bola mata digerakkan = neuritis optik.',
    'Sakit kepala temporal = arteritis sel raksasa atau migren.'
  ])}
${OK('MSD Acute Vision Loss 2025')}
${fh('TANPA nyeri mata')}
${tb(['Penyebab', 'Ciri khas', 'Kegawatan & tindakan awal'], [
    ['<b>Oklusi arteri retina sentral (CRAO)</b>', 'Mendadak dalam detik, satu mata, sangat berat; RAPD; retina pucat + cherry-red spot (baru tampak setelah beberapa jam), kadang plak Hollenhorst', '<b style="color:var(--red)">GAWAT = STROKE MATA</b>' + ol(['Catat jam mulai.', 'Aktifkan alur stroke: Konsul Sp.N SEGERA (AHA 2021: rujuk segera ke IGD/pusat stroke; trombolisis IV dalam 4,5 jam "mungkin efektif", bukti masih terbatas, keputusan Sp.N/Sp.M).', 'Konsul Sp.M segera.', 'Usia &gt;50: LED, CRP, trombosit (singkirkan arteritis sel raksasa).', 'EKG + monitor irama (AF), CT/MRI kepala, USG karotis, ekokardiografi.', 'Pijat bola mata, parasentesis, asetazolamid: TIDAK terbukti memulihkan penglihatan (AAO PPP 2019).']) + 'Detail: kartu Oklusi arteri retina sentral (CRAO).'],
    ['<b>Amaurosis fugax</b>', 'Buta satu mata beberapa menit (biasanya &lt;5 menit) lalu pulih', '<b style="color:var(--red)">GAWAT</b>: = TIA mata, risiko stroke. Evaluasi stroke (CT/MRI, EKG, USG karotis), Konsul Sp.N.'],
    ['<b>Arteritis sel raksasa (neuropati optik iskemik arteritik)</b>', 'Usia &gt;50, sakit kepala temporal, nyeri rahang saat mengunyah, nyeri tekan a. temporalis, nyeri/kaku bahu-panggul; diskus optik pucat-bengkak', '<b style="color:var(--red)">GAWAT</b>: mata satunya bisa ikut buta.' + ol(['Periksa LED, CRP, trombosit, tetapi JANGAN tunggu hasil.', 'Visus turun/amaurosis: <b>metilprednisolon IV 500 mg–1 g, 1×/hari, sampai 3 hari berturut-turut</b>, lalu lanjut oral.', 'IV tidak bisa segera: <b>prednisolon oral 60–100 mg, 1×/hari, sampai 3 hari</b>; jangan menunda oral karena menunggu IV.', 'Tanpa gangguan visus: <b>prednis(ol)on oral 40–60 mg, 1×/hari</b>.', 'Biopsi a. temporalis tetap positif beberapa minggu setelah steroid, jadi steroid tidak menunggu biopsi.', 'Konsul Sp.M hari yang sama + Sp.PD (reumatologi).', 'Aspirin/antikoagulan tidak rutin untuk GCA.']) + OK('BSR 2020')],
    ['<b>Ablasi retina</b>', 'Floaters bertambah, kilatan cahaya, lalu seperti tirai/bayangan menutup lapang pandang; risiko: miopia tinggi, trauma, operasi mata', 'Urgen: Konsul Sp.M hari yang sama (terutama bila makula belum lepas, visus sentral masih baik). Detail: kartu Ablasi retina.'],
    ['<b>Perdarahan vitreus</b>', 'Floaters/"sarang laba-laba" lalu buram; refleks merah suram; DM, sickle cell, trauma', 'Konsul Sp.M; USG mata bila fundus tak tampak.'],
    ['<b>Oklusi vena retina sentral</b>', 'Buram satu mata; perdarahan retina banyak & luas ("blood and thunder"); DM, HT, hiperviskositas', 'Konsul Sp.M (tidak segawat CRAO).'],
    ['<b>Neuropati optik iskemik non-arteritik</b>', 'Bangun tidur buram, defek lapang pandang bawah, diskus bengkak; DM, HT, hipotensi', 'Konsul Sp.M; tetap periksa LED/CRP untuk menyingkirkan GCA.'],
    ['<b>Stroke/TIA oksipital</b>', 'Hemianopia homonim kedua mata, visus di lapang yang utuh normal', '<b style="color:var(--red)">GAWAT</b>: alur stroke (kartu Stroke akut), Konsul Sp.N.'],
    ['<b>Migren dengan aura</b>', 'Skotoma berkilau/zigzag 10–60 menit, lalu sakit kepala; usia muda', 'Diagnosis setelah penyebab berbahaya disingkirkan.'],
    ['<b>Fungsional</b>', 'Refleks pupil normal, nistagmus optokinetik (+), mata normal', 'Jarang; singkirkan organik dulu.']
  ])}
${fh('DENGAN nyeri mata')}
${tb(['Penyebab', 'Ciri khas', 'Kegawatan & tindakan awal'], [
    ['<b>Trauma kimia</b>', 'Riwayat terpercik zat kimia', '<b style="color:var(--red)">GAWAT</b>: irigasi segera & banyak (kartu Trauma kimia mata).'],
    ['<b>Glaukoma akut sudut tertutup</b>', 'Halo di sekitar lampu, mual-muntah, sakit kepala, mata merah, kornea keruh, pupil midriasis sedang tidak bereaksi, bilik depan dangkal, TIO biasanya &gt;30–35 mmHg', '<b style="color:var(--red)">GAWAT</b>: turunkan TIO segera (dosis lengkap di kartu Glaukoma akut sudut tertutup), Konsul Sp.M segera.'],
    ['<b>Endoftalmitis</b>', 'Setelah operasi/suntikan mata atau trauma tembus; floaters, mata merah, hipopion, refleks merah turun', '<b style="color:var(--red)">GAWAT</b>: Konsul Sp.M segera (kultur & antibiotik intravitreal oleh Sp.M); kultur darah bila curiga endogen.'],
    ['<b>Trauma bola mata terbuka</b>', 'Trauma tajam/tumpul berat, pupil lonjong, isi mata keluar', '<b style="color:var(--red)">GAWAT</b>: shield, jangan tekan, puasa, Konsul Sp.M (kartu Trauma bola mata terbuka).'],
    ['<b>Ulkus kornea</b>', 'Lensa kontak/trauma; ulkus tampak dengan fluoresein', 'Konsul Sp.M segera (kartu Keratitis & ulkus kornea).'],
    ['<b>Neuritis optik</b>', 'Usia muda, nyeri saat bola mata digerakkan, RAPD, warna pudar (terutama merah), skotoma sentral', 'Konsul Sp.M/Sp.N; MRI otak & orbita dengan kontras (skrining sklerosis multipel).'],
    ['<b>Keracunan metanol</b>', 'Minum alkohol oplosan, penglihatan kabur/buta kedua mata, asidosis', '<b style="color:var(--red)">GAWAT</b>: ikuti kartu <b>Keracunan metanol (miras oplosan)</b> (antidot, AGD, dialisis, konsul).']
  ])}
${OK('MSD Acute Vision Loss 2025; AHA CRAO 2021; AAO PPP 2019; BSR GCA 2020')} <div class="meta">Tindakan metanol sengaja tidak ditulis ulang di sini agar sama dengan kartunya (sumber ada di kartu).</div>
${src('MSD Manual Professional, Acute Vision Loss (review Okt 2025, diperbarui Sep 2026); AHA Scientific Statement, Management of CRAO (Mac Grory dkk., Stroke 2021); AAO PPP Retinal and Ophthalmic Artery Occlusions (2019); BSR Guideline GCA (Mackie dkk., Rheumatology 2020).')}`;

  const SEK = [
    ['nk', '🧠', 'Nervus kranialis I–XII', NK],
    ['mot', '💪', 'Pemeriksaan motorik (kekuatan, tonus, UMN vs LMN)', MOT],
    ['rf', '🔨', 'Refleks fisiologis', RF],
    ['rp', '🦶', 'Refleks patologis', RP],
    ['koma', '😶', 'Pasien tidak sadar: pupil, doll\'s eye, kalori, postur', KOMA],
    ['nis', '👁️', 'Cek nistagmus & HINTS (vertigo perifer vs sentral)', NIS],
    ['epl', '🔄', 'Dix-Hallpike & manuver Epley (BPPV)', EPL],
    ['pup', '⚫', 'Jenis pupil & interpretasinya', PUP],
    ['buta', '🚨', 'Kebutaan mendadak & kegawatannya', BUTA]
  ];
  const KEYB = 'dc-nm-buka';

  function rNM() {
    const $ = id => document.getElementById(id);
    if ($('chips')) $('chips').innerHTML = '';
    if ($('q')) $('q').placeholder = 'Pemeriksaan neurologis & mata';
    let buka = ''; try {buka = sessionStorage.getItem(KEYB) || ''; sessionStorage.removeItem(KEYB)} catch (e) {}
    $('view').innerHTML = `<div class="card"><h3>🧠👁️ Pemeriksaan neurologis & mata</h3>
      <div class="meta">Langkah per poin untuk IGD. Tanda hijau = dicocokkan dengan sumber; oranye = belum dicocokkan / kebiasaan klinis. Sumber ada di tiap bagian.</div>
      <div class="nm-nav">${SEK.map(s => `<a href="#neuromata" data-nm="${s[0]}">${s[1]} ${esc(s[2].split(' (')[0].split(':')[0])}</a>`).join('')}</div></div>
      ${SEK.map(s => `<details class="nm-sec" id="nm-${s[0]}"${buka === s[0] ? ' open' : ''}><summary>${s[1]} ${esc(s[2])}</summary>${s[3]}</details>`).join('')}`;
    $('view').querySelectorAll('.nm-nav a').forEach(a => a.onclick = e => {e.preventDefault(); const d = $('nm-' + a.dataset.nm); if (d) {d.open = true; d.scrollIntoView({behavior: 'smooth', block: 'start'})}});
    if (buka) {const d = $('nm-' + buka); if (d) setTimeout(() => d.scrollIntoView({block: 'start'}), 30)}
  }

  /* Tautan dari kartu penyakit */
  const PETA = [
    [/^Vertigo \(BPPV\)/, [['epl', 'Dix-Hallpike & manuver Epley step by step'], ['nis', 'Cek nistagmus & HINTS']]],
    [/^Neuritis vestibularis/, [['nis', 'Cek nistagmus & HINTS'], ['epl', 'Dix-Hallpike (singkirkan BPPV)']]],
    [/^Stroke akut/, [['nk', 'Nervus kranialis'], ['mot', 'Motorik'], ['rp', 'Refleks patologis'], ['nis', 'Vertigo sentral (HINTS)'], ['buta', 'Gangguan penglihatan mendadak']]],
    [/^Cedera kepala/, [['pup', 'Jenis pupil & interpretasinya'], ['koma', 'Pasien tidak sadar'], ['mot', 'Motorik']]],
    [/^(Guillain-Barré|Kompresi medula spinalis|Cedera tulang belakang servikal)/, [['mot', 'Motorik (UMN vs LMN)'], ['rf', 'Refleks fisiologis & superfisial'], ['rp', 'Refleks patologis']]],
    [/^Bell's palsy/, [['nk', 'N.VII: sentral vs perifer']]],
    [/^(Oklusi arteri retina sentral|Ablasi retina|Glaukoma akut|Trauma bola mata terbuka|Trauma kimia mata|Keratitis & ulkus kornea|Selulitis orbita)/, [['buta', 'Kebutaan mendadak & kegawatannya'], ['pup', 'Jenis pupil & RAPD']]],
    [/^Keracunan metanol/, [['buta', 'Kebutaan mendadak & kegawatannya'], ['pup', 'Jenis pupil']]],
    [/^Migren/, [['buta', 'Gangguan penglihatan mendadak (singkirkan penyebab gawat)']]]
  ];
  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'neuromata', slot: 'penunjang', urut: 40, ikon: '🧠', judul: 'Panduan pemeriksaan neurologis & mata', buka: false,
    render: p => {
      const m = PETA.find(x => x[0].test(p.n)); if (!m) return '';
      return `<div class="nm-nav">${m[1].map(([k, t]) => `<a href="#neuromata" onclick="try{sessionStorage.setItem('${KEYB}','${k}')}catch(e){}">${esc(t)} →</a>`).join('')}</div><div class="meta">Langkah per poin + sumber (MSD 2025–2026, GRACE-3, AAO-HNS, BSR, AHA).</div>`;
    }
  });

  function pasang() {
    const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    const D = window.DOKTERCU; if (!D) return;
    esc = D.esc || esc; D.R.neuromata = rNM;
    if (location.hash.slice(1) === 'neuromata') {D.st.t = 'neuromata'; D.render()}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
  window.NEURO_MATA = {SEK: SEK.map(s => s[0])};
})();
