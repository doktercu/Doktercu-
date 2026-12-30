/* Panduan TINDAKAN IGD (prosedur): langkah per poin pendek, alat, dosis + berapa kali, kapan konsul.
   Permintaan user 30 Des 2026: NGT, chest tube, pasang EKG, pasang DC (kateter urin) & DC shock, ekstraksi kuku, intubasi + indikasi,
   aff hecting, aff drain, cara & jenis hecting, benang & jarum, cuci luka, rawat luka diabetik, rawat luka bakar (salep), rawat luka post hecting,
   insisi abses, injeksi keloid, suntik KB, dosis oksigen, GCS & tingkat kesadaran, dll.
   ATURAN VALIDITAS: tiap tindakan menyebut sumbernya. Butir yang diawali "⚠" BELUM dicocokkan ke sumber primer (praktik umum/buku ajar,
   atau sumber berbeda pendapat) dan tampil oranye. Butir tanpa ⚠ sudah dicocokkan ke sumber yang tertulis (dibuka 29–30 Des 2026).
   Dosis obat sistemik mengikuti tab Obat (data-obat.js / data-dewasa.js); berkas ini tidak membuat angka tandingan.
   Dimuat SESUDAH app.js. Tab: DOKTERCU.R.tindakan (ubin "Alat lain") + bagian di kartu penyakit terkait (slot 'tatalaksana'). */
(function () {
  const G = [['napas', '🫁 Jalan napas & oksigen'], ['jantung', '💓 Jantung'], ['selang', '🧷 Selang, kateter & akses'], ['luka', '🩹 Luka & jahit'], ['minor', '🔪 Bedah minor & perawatan luka'], ['lain', '🧭 Lain-lain']];
  const T = [
/* ================= JALAN NAPAS & OKSIGEN ================= */
{id: 'o2', g: 'napas', n: 'Dosis oksigen: nasal kanul, sungkup, NRM, venturi, HFNC', kw: 'oksigen o2 liter nasal kanul sungkup simple mask nrm rebreathing venturi hfnc target saturasi spo2',
 src: 'BTS Guideline Oxygen Use in Adults 2017 (Tabel 2); UCSF Hospital Handbook – Oxygen Therapy; MSD Manual BVM (2026); RCH Melbourne Oxygen delivery (anak)',
 s: [
  ['Tabel alat & aliran (dewasa)', {h: ['Alat', 'Aliran', 'FiO2 kira-kira'], r: [
    ['Nasal kanul', '1–6 L/menit (BTS: 2–6)', '24–44% (±4% per liter); turun bila napas cepat'],
    ['Sungkup sederhana (simple mask)', '5–10 L/menit (BTS); UCSF 5–12', '35–55%'],
    ['Venturi', 'sesuai angka di adaptor', '24 / 28 / 31 / 35 / 40 / 50% (tetap)'],
    ['NRM (sungkup + kantong reservoir)', '15 L/menit (BTS); UCSF 8–15', '60–90%'],
    ['HFNC', 's/d 40–60 L/menit', 's/d 100%, dilembapkan'],
    ['BVM + reservoir', '15 L/menit', '±100%']]}],
  ['Target saturasi', [
    'Tanpa risiko retensi CO2: target **SpO2 94–98%**.',
    'PPOK / risiko hiperkapnia: target **88–92%** sampai hasil AGD ada.',
    'Risiko hiperkapnia: cek AGD ulang **30–60 menit** setelah mulai atau ubah oksigen.',
    'PaCO2 normal pada AGD: target boleh dinaikkan ke 94–98% (kecuali riwayat gagal napas hiperkapnia yang butuh NIV/ventilator).',
    'Hipoksemia akut, SpO2 **<85%**: NRM **15 L/menit**, lalu evaluasi senior segera.',
    'SpO2 ≥85%: mulai nasal kanul atau sungkup sederhana.']],
  ['Cara memberi (langkah)', [
    'Pasang oksimetri dulu.',
    'Pilih alat sesuai tabel & target.',
    'NRM: isi penuh kantong reservoir sebelum ditempel ke wajah.',
    'Sungkup sederhana: dewasa 5–10 L/menit (BTS); anak minimal 4 L/menit (RCH).',
    'Titrasi turun bila SpO2 di atas target (hindari hiperoksia).',
    'Sesak berat menetap dengan NRM: nilai NIV/HFNC atau intubasi (lihat Indikasi intubasi).']],
  ['Situasi khusus (BTS 2017)', [
    'Pneumotoraks yang hanya diobservasi: NRM 15 L/menit, target mendekati 100% (mempercepat resorpsi udara).',
    'Edema paru akut: pertimbangkan CPAP/NIV.',
    'Anemia berat: koreksi anemianya; sebagian besar tidak perlu oksigen.',
    'Emboli paru ringan: umumnya tidak perlu oksigen.',
    'Anak (RCH): nasal kanul tanpa pelembap maks **1 L/menit neonatus**, **2 L/menit <2 th**, **4 L/menit >2 th**.',
    'Anak (RCH): target SpO2 94–98%; neonatus 91–95%; bronkiolitis ≥90%.']]]},

{id: 'bvm', g: 'napas', n: 'Bebaskan jalan napas & ventilasi BVM (ambu bag)', kw: 'bvm ambu bag valve mask jaw thrust chin lift opa npa guedel mayo ventilasi',
 src: 'MSD Manual – How To Do Bag-Valve-Mask Ventilation, Insert an Oropharyngeal / Nasopharyngeal Airway (2026); AHA 2025 ALS',
 s: [
  ['Indikasi', ['Apnea, gagal napas, atau mau henti napas.', 'Preoksigenasi / ventilasi sementara saat intubasi.']],
  ['Langkah', [
    'Telentang, posisi sniffing: liang telinga sejajar takik sternum (ganjal kepala/leher dengan handuk).',
    'Anak: ganjal di bawah bahu.',
    'Curiga cedera servikal: stabilisasi kepala, pakai jaw thrust / chin lift **tanpa** head tilt.',
    'Refleks muntah (–): pasang OPA (guedel).',
    'Refleks muntah masih ada: pakai NPA (1–2 buah), bukan OPA.',
    'Ukuran OPA: pangkal di sudut mulut, ujung tepat mencapai angulus mandibula.',
    'Ukuran NPA: ujung hidung → tragus telinga.',
    'NPA JANGAN pada curiga fraktur basis kranii (lamina kribrosa).',
    'Sambung O2 **15 L/menit** + kantong reservoir.',
    'Paling baik 2 orang: satu memegang sungkup (pegangan C-E atau thenar), satu meremas kantong.',
    'Tarik mandibula (tulang), jangan menekan jaringan lunak di bawah dagu atau mata.',
    'Volume **6–8 mL/kg** (±500 mL dewasa); kantong 1.000 mL diremas ±setengah.',
    'Remas pelan selama **1 detik**, cukup sampai dada terangkat.',
    'Henti jantung: **8–10 napas/menit** (1 napas tiap 6 detik bila airway lanjut terpasang).',
    'Tidak henti jantung: atur laju agar EtCO2 35–45 mmHg.']],
  ['Tanda ventilasi efektif', ['Dada terangkat.', 'Suara napas terdengar.', 'Gelombang EtCO2 muncul.', 'Kebocoran sungkup minimal.']],
  ['Masalah', [
    'SpO2 tetap rendah dengan teknik benar + O2 100%: pasang katup PEEP mulai 5 (hindari pada hipotensi).',
    'Lambung kembung: pasang NGT/OGT.']]]},

{id: 'intind', g: 'napas', n: 'Indikasi intubasi', kw: 'indikasi intubasi ett gcs 8 gagal napas proteksi jalan napas',
 src: 'UCSF Hospital Handbook – Indications for Intubation; MSD Manual Tracheal Intubation, Treatment of Acute COPD Exacerbation, Traumatic Brain Injury, Smoke Inhalation (2026); RCH Burns acute management',
 s: [
  ['Indikasi', [
    'Gagal napas hipoksemia: PaO2 **<55 mmHg** meski oksigen noninvasif sudah maksimal.',
    'Gagal napas hiperkapnia: PaCO2 **>45** dengan pH **<7,35**.',
    'PPOK eksaserbasi berat (pH <7,30), hemodinamik stabil, tidak segera henti napas: NIV menurunkan kebutuhan intubasi & kematian (MSD).',
    'PPOK: intubasi bila AGD memburuk, kesadaran memburuk, atau kelelahan napas progresif, termasuk saat memburuk dengan NIV (MSD).',
    'Proteksi jalan napas: **GCS <8**, apnea, atau tidak mampu membersihkan sekret.',
    'Cedera kepala berat (GCS 3–8): intubasi cepat (RSI) (MSD TBI).',
    'Sumbatan jalan napas atas: angioedema, tumor, stenosis trakea.',
    'Trauma inhalasi: edema atau jelaga banyak di saluran napas atas (terutama faring posterior) → intubasi secepatnya, makin lama makin sulit (MSD).',
    'Stridor atau suara serak pada luka bakar → pertimbangkan intubasi dini (RCH).',
    'Kerja napas berat, mis. asidosis metabolik berat yang butuh ventilasi menit tinggi.',
    'Kelemahan neuromuskular: MIP atau KVP turun (GBS: lihat kartu GBS, KV <20 mL/kg siap intubasi).',
    'Relatif: hemodinamik tidak stabil, atau agar prosedur/pencitraan aman.']],
  ['Ingat', ['Konsul Sp.An / tim ICU sedini mungkin.', 'Sambil menunggu: oksigenasi dengan BVM / NRM, posisi, suction.']]]},

{id: 'intubasi', g: 'napas', n: 'Intubasi (RSI) langkah demi langkah', kw: 'intubasi rsi ett laringoskop rapid sequence ketamin propofol rokuronium suksinilkolin',
 src: 'MSD Manual Tracheal Intubation & Medications to Aid Intubation (Jun 2026); DAS 2015 & 2025; StatPearls Endotracheal Tube; LITFL Direct Laryngoscopy (Levitan); dosis = tab Obat (DAS 2015, BNF)',
 s: [
  ['1. Persiapan', [
    'Panggil bantuan; bagi tugas (airway, obat, monitor).',
    'Monitor EKG, SpO2, TD; minimal 1–2 jalur IV lancar.',
    'Suction menyala di dekat kepala.',
    'BVM + O2 15 L/menit siap.',
    'Laringoskop: cek lampu.',
    'ETT: siapkan ukuran pilihan + satu ukuran lebih kecil.',
    'Dewasa: sebagian besar menerima ETT ID **≥8 mm** (MSD).',
    'Rata-rata: laki-laki **8,0 mm**, perempuan **7,0 mm** (StatPearls; tergantung kebiasaan RS).',
    'Anak ≥1 th: tanpa cuff = **(usia + 16) / 4** mm; dengan cuff kurangi **0,5 mm** (kalkulator ETT anak ada di tab Skor).',
    'Stilet, spuit 10 mL (cuff), pelumas, plester/pengikat ETT.',
    'Detektor CO2 (kapnografi gelombang lebih baik).',
    'Alat cadangan: SGA generasi kedua (Plan B) & set krikotirotomi: skalpel no. 10, bougie, ETT cuff 6.0 (Plan D, DAS 2015).']],
  ['2. Preoksigenasi & posisi', [
    'O2 100% (NRM 15 L/menit atau BVM).',
    'NIV untuk preoksigenasi → hipoksemia saat intubasi lebih sedikit daripada sungkup biasa (MSD).',
    'DAS 2015: O2 100% lewat sungkup sampai **EtO2 0,87–0,9** (tanpa preoksigenasi, apnea aman hanya ±1–2 menit; dengan preoksigenasi s/d 8 menit).',
    'Pasien risiko tinggi: tambah nasal kanul O2 selama upaya intubasi (DAS 2015).',
    'Obesitas: posisi ramp / kepala naik 20–25° (DAS 2015).',
    'Posisi: angkat oksiput; jangan ekstensi kepala bila curiga cedera servikal.']],
  ['3. Obat induksi (pilih SATU)', [
    'Ketamin **1–2 mg/kg IV, 1 kali** dalam 1–2 menit.',
    'Propofol: MSD teks 1,5–3 mg/kg vs tabel MSD 0,5–1 mg/kg; tab Obat 1–2,5 mg/kg. Syok/lansia: pakai dosis rendah.',
    'Etomidat 0,3 mg/kg IV, 1 kali (MSD teks; tabel 0,1–0,15). Etomidat tidak ada di Fornas 2026.',
    'Midazolam 0,02–0,03 mg/kg IV (dosis tunggal maks 2,5 mg).',
    'Tambahan analgesia bila perlu: fentanil 0,5–2 mcg/kg IV (dewasa mulai 50–100 mcg).']],
  ['4. Pelumpuh otot (pilih SATU, langsung setelah induksi)', [
    'Rokuronium **1–1,2 mg/kg IV, 1 kali** (tab Obat, DAS 2015; MSD tidak menulis angka).',
    'Suksinilkolin **1,5 mg/kg IV, 1 kali** (bayi 2 mg/kg); mula kerja 30–60 detik, lama 3–5 menit.',
    'Suksinilkolin JANGAN pada: hiperkalemia, luka bakar/crush >1–2 hari, cedera medula spinalis, penyakit neuromuskular, riwayat hipertermia maligna.']],
  ['5. Memasukkan ETT', [
    'Buka mulut dengan teknik gunting (ibu jari & telunjuk), masukkan bilah ±2,5 cm.',
    'Kendalikan lidah agar tidak tumpah ke sisi bilah (menyapu lidah agresif ke kiri tidak perlu) (LITFL/Levitan).',
    'Ujung bilah di valekula: angkat lidah → epiglotis ikut terangkat (sudut angkat ±40° dari horizontal).',
    '⚠ Jangan mengungkit dengan gigi atas sebagai tumpuan (praktik umum; tidak tertulis di sumber).',
    'Masukkan ETT di depan takik interaritenoid sampai cuff berada di bawah pita suara.',
    'Ujung ETT ideal ±4 cm (±2) di atas karina (StatPearls).',
    'Kedalaman: dewasa **21–23 cm** di gigi; anak **3 × ukuran ETT** (mis. ETT 4,0 → 12 cm).',
    'Kembangkan cuff; tekanan cuff **<30 cmH2O**.',
    'Tekanan krikoid (Sellick) tidak lagi rutin: mungkin kurang efektif dan bisa mengganggu pandangan.']],
  ['6. Konfirmasi', [
    'Kapnografi gelombang = standar.',
    'Lihat dada mengembang & auskultasi.',
    'Foto toraks setelah stabil.',
    'Ragu posisi → lihat ulang dengan laringoskop atau cabut & ventilasi BVM.']],
  ['7. Gagal intubasi', [
    'Laringoskopi **≥3 kali** → hipoksemia, aspirasi & henti jantung jauh lebih sering.',
    'Prioritaskan oksigenasi, kurangi upaya alat jalan napas berulang.',
    'DAS: maks **3 kali** laringoskopi (+1 oleh yang lebih berpengalaman) → nyatakan gagal → Plan B.',
    'Plan B: SGA, maks 3 kali pasang.',
    'Plan C: ventilasi sungkup; berhasil → bangunkan pasien.',
    'Plan D (tidak bisa intubasi, tidak bisa oksigenasi/CICO): krikotirotomi skalpel "tusuk, putar, bougie, ETT 6.0".',
    'DAS 2025 tetap memakai urutan Plan A–D, menekankan keberhasilan percobaan pertama & oksigen terus-menerus.']],
  ['8. Setelah intubasi', [
    'Fiksasi ETT, catat angka di gigi.',
    'Cek posisi ETT berkala (mudah bergeser saat pasien dipindah).',
    'Cek tekanan cuff ±tiap 8 jam.',
    'Sedasi & analgesia lanjutan: bersama Sp.An (dosis di tab Obat).',
    'Lambung kembung (mis. setelah BVM): pasang NGT/OGT (MSD).',
    'Konsul Sp.An / ICU.']]]},

{id: 'wsd', g: 'napas', n: 'Chest tube / WSD (torakostomi)', kw: 'chest tube wsd torakostomi pneumotoraks hemotoraks efusi empiema selang dada',
 src: 'MSD Manual – How To Do Tube and Catheter Thoracostomy & Hemothorax (2026); LITFL Underwater seal; ATLS 10 (dekompresi jarum, sama dengan tab Gambar)',
 s: [
  ['Indikasi', [
    'Pneumotoraks: berulang, menetap, traumatik, besar, tension, bilateral, atau pasien dengan ventilator.',
    'Efusi pleura besar bergejala/berulang.',
    'Empiema / efusi parapneumonia terkomplikasi.',
    'Hemotoraks; kilotoraks.']],
  ['Kontraindikasi (relatif)', ['Koagulopati.', 'Infeksi kulit di lokasi (pilih tempat lain).']],
  ['Tension pneumotoraks = dekompresi jarum dulu', [
    'Dewasa: ICS 4/5 di depan linea aksilaris media (ATLS 10).',
    'Anak / dewasa kecil: ICS 2 linea midklavikula.',
    'Lanjutkan dengan chest tube.']],
  ['Ukuran selang (French)', {h: ['Indikasi', 'Ukuran'], r: [['Pneumotoraks / efusi ganas', '20–24 Fr (kateter ≤14 Fr juga bisa)'], ['Empiema, efusi parapneumonia terkomplikasi, fistula bronkopleura', '28–36 Fr'], ['Hemotoraks', '32–36 Fr']]}],
  ['Alat', ['APD steril (gaun, masker, kacamata, sarung tangan), duk.', 'Klorheksidin 2% / povidon iodin.', 'Lidokain 1%, jarum 25G & 21G, spuit 10 & 20 mL.', 'Skalpel no. 11, 2 klem Kelly.', 'Benang silk/nilon 0 atau 1-0 untuk fiksasi.', 'Kasa vaselin, plester.', 'Botol WSD + selang, suction.']],
  ['Langkah', [
    'Siapkan botol WSD (sambung ke suction bila perlu).',
    'Ujung selang di botol terendam air **±3 cm** (water seal) (LITFL).',
    'Gelembung terus-menerus di botol water seal = kebocoran udara dari paru (fistula bronkopleura).',
    'Posisi: kepala tempat tidur naik 30–60°.',
    'Lengan sisi sakit diangkat ke atas kepala (tangan di belakang kepala).',
    'Lokasi: **ICS 4** (pneumotoraks) atau **ICS 5** (indikasi lain), di linea aksilaris media atau anterior.',
    'Tandai lokasi, antisepsis, pasang duk.',
    'Infiltrasi lidokain 1%: kulit → subkutan → periosteum iga → pleura parietal (dosis total lihat Anestesi lokal).',
    'Aspirasi sebelum tiap suntikan (hindari masuk pembuluh darah).',
    'Udara/cairan masuk spuit anestesi = sudah di rongga pleura.',
    'Perkirakan kedalaman selang agar semua lubang masuk rongga pleura; catat angkanya.',
    'Insisi kulit **1,5–2 cm**.',
    'Diseksi tumpul dengan klem tepat di **tepi atas iga** (hindari pembuluh & saraf di tepi bawah).',
    'Tembus pleura, lebarkan lubang dengan jari (finger sweep).',
    'Masukkan selang (ujung dijepit klem): ke apeks untuk pneumotoraks, ke posteroinferior untuk cairan.',
    'Jahit fiksasi selang ke kulit.',
    'Tutup kasa vaselin, plester, sambung ke WSD.',
    'Foto toraks AP di tempat tidur.',
    'Lubang selang ada di luar dada → GANTI selang, jangan didorong masuk (selang sudah tidak steril).']],
  ['Pemantauan & aff (cabut)', [
    'Pneumotoraks: hentikan suction, biarkan water seal beberapa jam, foto ulang **12–24 jam** setelah kebocoran udara terakhir.',
    'Efusi / hemotoraks: cabut bila cairan serosa **<100–200 mL/hari**.',
    'Pasien ventilator / risiko tinggi: konsul Sp.P sebelum mencabut.',
    'Cabut saat **ekspirasi paksa**, pasien setengah duduk.',
    'Tutup kasa vaselin; foto toraks beberapa jam kemudian.',
    'Hemotoraks: torakotomi segera bila drainase awal **>1.500 mL**, atau **>200 mL/jam selama 2–4 jam** dengan gangguan napas/hemodinamik atau butuh transfusi berulang → konsul Sp.BTKV/Sp.B (MSD).']],
  ['Komplikasi', ['Selang salah posisi (parenkim paru, fisura, bawah diafragma, subkutan).', 'Tersumbat, terlepas.', 'Perdarahan, infeksi, efusi berulang.', 'Edema paru re-ekspansi.', 'Emfisema subkutis.', 'Laserasi paru/diafragma, neuralgia interkostal.']]]},

/* ================= JANTUNG ================= */
{id: 'ekg', g: 'jantung', n: 'Pasang EKG 12 sadapan', kw: 'ekg pasang elektroda sadapan v1 v2 v3 v4 v5 v6 lead posisi kabel warna v4r v7 v8 v9',
 src: 'SCST Clinical Guidelines: Recording a standard 12-lead ECG; Duke – EKG Lead Placement; ESC 2023 ACS Guidelines (sadapan tambahan)',
 s: [
  ['Persiapan', [
    'Pasien telentang, dada terbuka, tenang, tidak bicara saat rekam.',
    'Bersihkan kulit (sabun ringan/alkohol); cukur bulu dada bila perlu (minta izin, pisau sekali pakai).']],
  ['Elektroda ekstremitas', [
    'Empat elektroda berjarak kira-kira sama dari jantung, di posisi yang setara pada tiap anggota gerak.',
    'Warna standar IEC (Eropa): lengan kanan **merah**, lengan kiri **kuning**, tungkai kiri **hijau**, tungkai kanan **hitam** (SCST; warna bisa beda antar-pabrik).',
    '⚠ Warna standar AHA (Amerika): RA putih, LA hitam, LL merah, RL hijau (tidak dicocokkan).',
    'Selalu baca label huruf (RA/LA/LL/RL atau R/L/F/N) di kabel.']],
  ['Elektroda dada', [
    'Cari angulus sterni (Louis) = sambungan iga 2; sela di bawahnya = ICS 2; hitung turun.',
    '**V1**: ICS 4, tepi kanan sternum.',
    '**V2**: ICS 4, tepi kiri sternum.',
    '**V4**: ICS 5, linea midklavikula kiri.',
    '**V3**: di tengah antara V2 dan V4.',
    '**V5**: sejajar V4, linea aksilaris anterior.',
    '**V6**: sejajar V4, linea aksilaris media.',
    'Perempuan: V4–V6 di BAWAH payudara kiri bila payudara menutupi posisi (angkat dengan punggung tangan).']],
  ['Sadapan tambahan', [
    'ESC 2023 (kelas I): rekam V3R, V4R & V7–V9 pada STEMI inferior, atau curiga oklusi total dengan sadapan standar tidak jelas.',
    'V3R–V6R: posisi cermin di dada KANAN (V4R = ICS 5 midklavikula kanan).',
    'V7–V9 sebidang dengan V4: V7 aksilaris posterior kiri, V8 midskapula kiri, V9 tepi kiri tulang belakang.',
    'Elevasi ST di V7–V9 sangat mendukung oklusi koroner posterior.',
    'Tulis jelas di kertas (mis. "V4R", "V8").']],
  ['Rekam', [
    'Kalibrasi standar **25 mm/detik**, **10 mm/mV** (bila kompleks bertumpuk boleh 5 mm/mV, wajib ditandai).',
    'Tulis jam rekam & ada/tidaknya nyeri dada.',
    'Cara membaca: tab Panduan baca EKG.']]]},

{id: 'dcshock', g: 'jantung', n: 'DC shock: defibrilasi & kardioversi tersinkron', kw: 'dc shock defibrilasi kardioversi sinkron joule af flutter svt vt vf energi',
 src: 'AHA 2025 Adult ALS & Algoritma Electrical Cardioversion (2025); AHA 2025 PALS Cardiac Arrest & PALS 2025 Tachycardia code card; Resuscitation Council UK 2025 ALS (posisi pad, keamanan O2); OpenAnesthesia; sedasi: MSD (tab Obat)',
 s: [
  ['Catatan istilah', ['"Pasang DC" di IGD sering berarti kateter urin (Dower catheter): lihat "Pasang kateter urin".']],
  ['Defibrilasi (TIDAK tersinkron)', [
    'Untuk: VF, VT tanpa nadi, VT polimorfik.',
    'Dewasa bifasik: energi **sesuai rekomendasi pabrik** alat; bila tidak tahu → energi **maksimal**.',
    'Kejut berikutnya: boleh dinaikkan.',
    'Satu kejut, lalu langsung RJP 2 menit (bukan kejut beruntun).',
    'Anak: **2 J/kg** → **4 J/kg** → berikutnya ≥4 J/kg, maks **10 J/kg** atau dosis dewasa.']],
  ['Kardioversi TERSINKRON: kapan', [
    'Takiaritmia dengan nadi + tidak stabil (hipotensi, penurunan kesadaran, syok, nyeri dada iskemik, gagal jantung akut).',
    'Laju **>150/menit** → siapkan kardioversi segera.',
    'Laju ≤150/menit → umumnya tidak perlu kardioversi segera.']],
  ['Energi kardioversi (dewasa, AHA 2025)', {h: ['Irama', 'Energi awal'], r: [['Fibrilasi atrium', '≥200 J, naikkan bila gagal'], ['Flutter atrium', '200 J, naikkan bila gagal'], ['QRS sempit teratur (SVT)', '100 J'], ['VT monomorfik dengan nadi', '100 J'], ['VT polimorfik', 'defibrilasi (tidak tersinkron)']]}],
  ['Anak', ['Kardioversi tersinkron anak: **0,5–1 J/kg**, bila gagal **2 J/kg** (PALS 2025).']],
  ['Pembanding Resuscitation Council UK 2025', ['AF: kejut tersinkron awal langsung energi maksimal alat.', 'Flutter & SVT: 70–120 J, naik bertahap.', 'VT dengan nadi: 120–150 J, naik bertahap.', 'Gagal & tetap tidak stabil: amiodaron 300 mg IV dalam 10–20 menit, lalu kardioversi ulang.']],
  ['Langkah kardioversi', [
    'Siapkan di samping pasien: oksimetri, suction, jalur IV, alat intubasi.',
    'Sedasi bila memungkinkan (AHA: sedatif ± analgetik).',
    'Contoh: midazolam **1–2,5 mg IV tiap 2 menit**, biasanya total ≤5 mg (dosis MSD di tab Obat).',
    '± fentanil 0,5–2 mcg/kg IV (dewasa mulai 50–100 mcg).',
    'Tempel pad anterolateral (pilihan awal): pad apeks tepat di bawah ketiak, linea aksilaris media kiri; pad lain di bawah klavikula kanan.',
    'Anteroposterior: kiri sternum (hindari payudara) + punggung sebidang, tepat medial skapula kiri (dipakai juga untuk ganti vektor).',
    'Ada ICD/pacu jantung: pad >8 cm dari alat.',
    'Tekan tombol **SYNC**; pastikan penanda muncul di tiap QRS.',
    'Pilih energi → charge.',
    'Lepas sungkup/nasal kanul/BVM, letakkan **≥1 m** dari dada (risiko api).',
    'Pastikan tidak ada yang menyentuh pasien.',
    'Kejut tersinkron keluar tepat pada gelombang R (bisa ada jeda sesaat).',
    '⚠ Tahan tombol kejut sampai kejut keluar (petunjuk umum; cek manual alat Anda).',
    'Nilai irama; gagal → naikkan energi.',
    'Kejut ulang: tekan SYNC lagi (alat bisa kembali ke mode tidak tersinkron).',
    'Sinkronisasi tertunda & pasien kritis → pakai kejut tidak tersinkron.']],
  ['Setelah', ['Pantau napas & kesadaran sampai efek sedasi hilang.', 'EKG 12 sadapan ulang.', 'Konsul Sp.JP.']]]},

/* ================= SELANG, KATETER & AKSES ================= */
{id: 'ngt', g: 'selang', n: 'Pasang NGT (selang nasogastrik)', kw: 'ngt nasogastrik selang lambung sonde ogt dekompresi',
 src: 'MSD Manual – How To Insert a Nasogastric Tube (2026); StatPearls Nasogastric Tube; NHS England Patient Safety Alert NG tube (NPSA 2011/2013)',
 s: [
  ['Indikasi', ['Dekompresi lambung/usus (ileus, obstruksi).', 'Mengosongkan lambung (pasien terintubasi, perdarahan SCBA).', 'Memberi arang aktif/antidot, kontras, atau makanan.']],
  ['Kontraindikasi', [
    'Absolut: trauma maksilofasial berat; sumbatan nasofaring/esofagus; kelainan esofagus (baru tertelan zat korosif, divertikel, striktur).',
    'Relatif: koagulopati belum terkoreksi; baru ligasi varises (diskusi dulu dengan Sp.PD-KGEH).',
    'Curiga fraktur basis kranii & trauma kraniofasial berat: jangan NGT (risiko masuk intrakranial) (StatPearls).',
    '⚠ Pada kondisi itu dekompresi lambung lewat mulut (OGT) (praktik ATLS; tidak tertulis di sumber).']],
  ['Langkah', [
    'Ukuran dewasa tersering (Salem sump): **14 Fr** atau **18 Fr** (StatPearls).',
    'Pakai gaun, sarung tangan, pelindung wajah.',
    'Cek lubang hidung yang lebih lapang.',
    'Semprot anestesi topikal (lidokain spray 10% ada di Fornas) ke hidung & faring **≥5 menit** sebelum pasang.',
    'Ukur panjang: ujung hidung → cuping telinga (atau angulus mandibula) → xifoid, lalu **tambah 15 cm**. Tandai.',
    'Lumasi ujung selang.',
    'Dorong menyusuri **dasar hidung** (lurus ke belakang, di bawah konka), bukan ke atas.',
    'Minta pasien minum sedikit air dengan sedotan; dorong saat menelan.',
    'Dorong sampai tanda.',
    'Tidak bisa bicara, suara serak, tersedak hebat, atau sesak → **cabut segera** (kemungkinan masuk trakea).']],
  ['Cek posisi', [
    'Aspirasi isi lambung (kadang tidak keluar walau posisi benar).',
    'NHS/NPSA: cara yang diterima untuk posisi awal hanya **pH aspirat 1–5,5** atau **foto toraks**.',
    'Tes tiup udara + dengar epigastrium (masih ditulis MSD) dinilai TIDAK andal oleh StatPearls: selang di bronkus kiri bisa terdengar sama.',
    'Jangan masukkan apa pun lewat selang sebelum posisi terkonfirmasi.',
    'Foto toraks **sangat dianjurkan** sebelum memberi makan atau kontras.']],
  ['Fiksasi', ['Plester 10–12,5 cm dibelah setengah panjang.', 'Bagian lebar di hidung, dua ekor dililit berlawanan arah ke selang.', 'Dekompresi: sambung ke suction intermiten rendah.']],
  ['Komplikasi', ['Trauma & perdarahan nasofaring.', 'Sinusitis, nyeri tenggorok.', 'Aspirasi paru.', 'Perforasi esofagus/lambung.', 'Sangat jarang: masuk intrakranial / mediastinum.']]]},

{id: 'kateter', g: 'selang', n: 'Pasang DC / kateter urin (Foley) & aff kateter', kw: 'dc dower kateter urin foley retensi urin balon kateterisasi aff kateter',
 src: 'MSD Manual – How To Do Urethral Catheterization in a Male & in a Female (2026); Nursing Skills 2e (WTCS/Open RN) 21.6 Removing an Indwelling Urinary Catheter',
 s: [
  ['Indikasi', ['Retensi urin akut/kronik.', 'Memantau produksi urin (syok, sepsis, luka bakar).', 'Mengukur residu urin.', 'Urin steril untuk kultur.', 'Irigasi kandung kemih.']],
  ['Kontraindikasi absolut: curiga cedera uretra', [
    'Darah di meatus (tanda terpenting).',
    'Tidak bisa BAK setelah trauma.',
    'Memar/bengkak perineum, skrotum, atau penis.',
    '→ JANGAN pasang. Konsul Sp.U (uretrografi retrograd).']],
  ['Kontraindikasi relatif', ['Riwayat striktur/rekonstruksi uretra.', 'ISK aktif.', 'Baru operasi urologi.', 'Riwayat kateter sulit.']],
  ['Alat', ['Kateter Foley **16 Fr** untuk sebagian besar laki-laki.', 'BPH berat: kateter coudé (ujung bengkok).', 'Spuit 10 mL berisi **aquades** (bukan NaCl) untuk balon.', 'Lidokain jeli 2% **5–10 mL**.', 'Povidon iodin, duk & sarung tangan steril, kantong urin tertutup.']],
  ['Langkah laki-laki', [
    'Siapkan lapangan steril; sambung kateter ke kantong.',
    'Tes balon (kembangkan lalu kempiskan), lumasi ujung kateter.',
    'Tarik prepusium (bila tidak sirkumsisi).',
    'Bersihkan glans melingkar dari meatus ke luar.',
    'Tangan yang memegang penis = tangan tidak steril.',
    'Masukkan **±5 mL** lidokain jeli ke uretra, jepit meatus **≥1 menit**.',
    'Tegakkan penis lurus ke atas.',
    'Dorong kateter pelan (coudé: ujung menghadap atas).',
    'Teruskan sampai urin keluar **dan** sampai pangkal percabangan kateter.',
    'BARU kembangkan balon **5–10 mL** aquades, pelan.',
    'Nyeri/tahanan saat balon diisi → kempiskan, dorong penuh lagi, ulangi.',
    'Tarik pelan sampai tertahan (balon di leher kandung kemih).',
    '**Kembalikan prepusium** (cegah parafimosis).',
    'Fiksasi kateter di paha (atau perut bawah).',
    'Kantong selalu di bawah kandung kemih.']],
  ['Langkah perempuan', [
    'Telentang, posisi litotomi atau frog-leg (lutut ditekuk, tumit di kasur, paha dibuka).',
    'Buka labia dengan tangan TIDAK dominan; tangan ini tetap di labia sampai selesai (sudah tidak steril).',
    'Bersihkan melingkar mulai dari meatus ke arah luar; satu kapas/kasa sekali usap.',
    'Meatus = celah depan-belakang di depan lubang vagina, ±2,5 cm di belakang klitoris.',
    'Kateter Foley **16 Fr** untuk sebagian besar perempuan dewasa.',
    'Dorong kateter berpelumas sampai urin mengalir lancar.',
    'Kembangkan balon dengan aquades sesuai label, biasanya **10 mL**; nyeri/tahanan → kempiskan, dorong penuh, ulang.',
    'Tarik pelan sampai tertahan di leher kandung kemih.',
    'Kateter masuk vagina → buang, pakai kateter BARU.']],
  ['Aff kateter', [
    '⚠ Kosongkan balon dengan spuit sampai habis (sesuai volume isi) (praktik umum; tidak dicocokkan).',
    '⚠ Jangan memotong selang balon (praktik umum; tidak dicocokkan).',
    '⚠ Tarik pelan (praktik umum; tidak dicocokkan).',
    'Target BAK spontan dalam **6 jam** setelah aff; catat jam & volume BAK pertama.',
    'Tidak BAK dalam 4–6 jam atau terasa penuh → nilai pengosongan.',
    'BAK <180 mL → bladder scan residu; tidak ada alat → kateter intermiten (straight cath).']],
  ['Komplikasi', ['Perdarahan uretra/prostat (sering).', 'ISK (sering).', 'Jalan palsu, striktur.', 'Parafimosis bila prepusium tidak dikembalikan.']]]},

{id: 'infus', g: 'selang', n: 'Pasang infus perifer (IV line)', kw: 'infus iv line kanul abocath venflon vena perifer ukuran gauge',
 src: 'MSD Manual – How To Insert a Peripheral Intravenous Catheter (2026); Salisbury NHS Peripheral IV cannulation policy (kode warna)',
 s: [
  ['Pilih ukuran', [
    'Dewasa rutin: **18G atau 20G**.',
    'Volume besar / resusitasi: **14G atau 16G**.',
    'Bayi & anak kecil: **22G atau 24G**.',
    'Warna kanul: 14G oranye, 16G abu-abu, 18G hijau, 20G merah muda, 22G biru, 24G kuning (kebijakan kanulasi NHS Salisbury).',
    'Laju tetesan tiap ukuran beda antar-pabrik: lihat kemasan.']],
  ['Pilih vena', ['Vena lurus, tidak bergerak, kenyal; idealnya di atas pertemuan dua cabang.', 'Utamakan lengan; tungkai atau v. jugularis eksterna hanya bila lengan tidak bisa.', 'Hindari di atas sendi (fossa kubiti) bila bisa.', 'Mulai dari distal, pindah ke proksimal.', 'Bantu vena muncul: kepal tangan, lengan digantung, ketuk, kompres hangat.']],
  ['Langkah', [
    'Siapkan set infus/saline lock (sudah diisi cairan).',
    'Pasang tourniquet longgar (tekanan vena), cari vena, lalu lepas.',
    'Sarung tangan, antisepsis, tunggu kering.',
    'Pasang tourniquet lagi; tegangkan kulit di distal vena.',
    'Tusuk dengan sudut **10–30°**, bevel menghadap atas, 1–2 cm sebelum titik masuk vena.',
    'Darah di flash chamber → dorong 1–2 mm lagi.',
    'Geser kanul masuk, tarik jarum.',
    'Tidak ada darah setelah 1–2 cm → tarik pelan; bila perlu tarik hampir ke kulit lalu arahkan ulang (jangan gerak menyamping).',
    'Lepas tourniquet, tekan ujung vena, sambung infus.',
    'Bilas ±5 mL NaCl, pastikan lancar.',
    'Tutup dengan dressing transparan, tulis tanggal & jam.',
    'Selang dilingkarkan & diplester menjauh dari lokasi; spalk bila melewati sendi.']],
  ['Lama pakai & komplikasi', [
    'Ganti atau lepas dalam **72 jam**.',
    'Komplikasi: infeksi lokal, flebitis, ekstravasasi, hematoma, tertusuk arteri, cedera saraf, emboli udara.',
    'Akses sulit pada syok/henti jantung → Akses intraoseus.']]]},

{id: 'io', g: 'selang', n: 'Akses intraoseus (IO)', kw: 'intraoseus io tibia humerus akses darurat henti jantung syok',
 src: 'MSD Manual – How To Place an Intraosseous Catheter, Manually and With a Power Drill (2026)',
 s: [
  ['Indikasi', ['Akses sementara bila IV perifer & sentral sulit, terutama syok atau henti jantung.']],
  ['Kontraindikasi', ['Absolut: fraktur atau bekas tusukan IO di tulang itu; cedera vena kava inferior (pakai lokasi lengan).', 'Relatif: infeksi/luka bakar di lokasi; osteoporosis, osteogenesis imperfekta.']],
  ['Lokasi', {h: ['Pasien', 'Lokasi'], r: [
    ['Anak <6 th (utama)', 'Tibia proksimal, permukaan anteromedial, **1–3 cm di bawah tuberositas tibia**'],
    ['Anak (alternatif)', 'Femur distal, 2–3 cm di atas kondilus lateral, garis tengah, miring 10–15° ke arah kepala'],
    ['Anak lebih besar', 'Tibia distal medial, ±2 cm di atas maleolus medial'],
    ['Dewasa (manual, utama)', 'Tibia distal medial, di pertemuan maleolus medial & batang tibia, di belakang v. safena magna'],
    ['Dewasa (alternatif)', 'Humerus proksimal (tuberkulum mayus): lengan adduksi, telapak di atas pusar'],
    ['Dewasa', 'Tibia proksimal 2 cm di bawah tuberositas (lebih baik pakai bor)']]}],
  ['Jarum', ['Dewasa: 25 mm atau 45 mm (sesuai tebal jaringan lunak).', 'Anak: 15 mm.']],
  ['Langkah', [
    'Isi semua selang dengan NaCl; siapkan spuit 5–10 mL NaCl.',
    'Antisepsis melingkar ke luar, tunggu kering ≥1 menit.',
    'Pegang tungkai dengan tangan tidak dominan (bukan tepat di belakang lokasi tusuk).',
    'Jarum tegak lurus tulang, miring 10–15° menjauhi sendi/lempeng pertumbuhan.',
    'Manual: dorong sambil memutar bolak-balik; berhenti saat terasa "pop".',
    'Bor: tekan pelan menembus kulit, lalu tekan stabil; lepas pelatuk saat tahanan hilang.',
    'Jarum berdiri sendiri tanpa dipegang.',
    'Lepas stilet, sambung selang, aspirasi: sumsum keluar = posisi benar.',
    'Tidak keluar → dorong 5–10 mL NaCl; tahanan atau bengkak → cabut, pindah tulang lain.']],
  ['Anestesi pasien sadar', [
    'Kulit–periosteum: lidokain 1% **3–5 mL**.',
    'Intramedular dewasa: lidokain 2% bebas pengawet **2 mL (40 mg)** pelan 2–3 menit; boleh ulang 20 mg, maks total **100 mg**.',
    'Intramedular anak: **0,5 mg/kg** (0,025 mL/kg lidokain 2%), maks **20 mg**.',
    'Tunggu 1 menit, lalu bilas 5–10 mL NaCl.']],
  ['Lepas', ['Cabut begitu IV perifer/sentral terpasang.', 'Maksimal **24 jam**; idealnya dalam 3–4 jam.', 'Komplikasi: ekstravasasi, sindrom kompartemen, osteomielitis (jarang), emboli lemak.']]]},

{id: 'agd', g: 'selang', n: 'Ambil darah arteri (AGD) radialis', kw: 'agd bga analisa gas darah pungsi arteri radialis allen',
 src: 'LSU Health – Procedure Manual: Arterial Blood Gas. Cara membaca: tab AGD',
 s: [
  ['Kontraindikasi relatif', ['Koagulopati.', 'Aterosklerosis berat.', 'Infeksi, luka bakar, atau bekas operasi di lokasi.', 'Aliran kolateral kurang (tes Allen abnormal).']],
  ['Tes Allen', [
    'Pasien mengepal kuat.',
    'Tekan a. radialis dan a. ulnaris bersamaan; pasien membuka tangan (tampak pucat).',
    'Lepas a. ulnaris: warna kembali dalam **±6 detik** = kolateral cukup.',
    'Jauh lebih lambat → pilih lokasi lain.']],
  ['Langkah', [
    'Telapak menghadap atas, pergelangan sedikit dorsofleksi; tanpa tourniquet.',
    'Raba nadi radialis **±2 cm** proksimal lipatan pergelangan.',
    'Antisepsis.',
    'Spuit heparin 3–5 mL dengan jarum 25G.',
    'Spuit belum berheparin: isi ±1 mL heparin 1:1.000, lapisi dinding, buang semua heparin yang tampak.',
    'Jepit arteri di antara jari telunjuk & tengah (berjarak ±1 cm).',
    'Pegang spuit seperti pensil, bevel atas, arahkan melawan aliran darah, masuk di antara dua jari.',
    'Biarkan darah mengisi sendiri (tanda arteri); ambil **2–3 mL**.',
    'Tidak keluar darah: tarik sedikit; masih tidak → tarik sampai bawah kulit lalu arahkan ulang.',
    'Cabut cepat, tekan kuat dengan kasa **≥5 menit** (koagulopati 10–15 menit).']],
  ['Penanganan sampel', ['Buang jarum, keluarkan gelembung udara, tutup rapat.', 'Gulirkan spuit di antara telapak untuk mencampur.', 'Taruh di es; kirim segera.', 'Tulis jam, suhu pasien, dan FiO2/aliran O2 di formulir.']]]},

/* ================= LUKA & JAHIT ================= */
{id: 'cuci', g: 'luka', n: 'Cara membersihkan luka sebelum hecting', kw: 'cuci luka irigasi debridemen eksplorasi benda asing sebelum jahit vulnus',
 src: 'AAFP – Laceration Repair: A Practical Approach (Am Fam Physician 2017;95(10):628); MSD How To Do Local Wound Infiltration (2026)',
 s: [
  ['Langkah', [
    'Tanya: status tetanus, alergi, jam & mekanisme cedera.',
    'Hentikan perdarahan dengan tekanan langsung (lalu klem/ligasi/jahit bila perlu).',
    'Anestesi lokal dulu (lihat Anestesi lokal).',
    'Eksplorasi: pembuluh darah, tendon, saraf, sendi, otot, tulang.',
    'Curiga benda asing → foto/USG (±1/3 benda asing terlewat saat inspeksi awal).',
    'Pakai APD (masker dengan pelindung wajah).',
    'Irigasi: **air keran layak minum sama aman dengan NaCl 0,9%**.',
    'Volume **50–100 mL per 1 cm** panjang luka.',
    'Tekanan **5–8 psi**: spuit 35 mL + jarum 19G, atau langsung di bawah air keran mengalir.',
    'Buang jaringan mati (debridemen).',
    'Antiseptik untuk kulit SEKITAR luka, melingkar dari tepi luka ke luar; **jangan memasukkan cairan antiseptik ke dalam luka** (MSD).',
    'Rambut kulit kepala jarang perlu dicukur.',
    '**Alis jangan dicukur** (tepi alis = patokan menyejajarkan).']],
  ['Boleh dijahit primer?', [
    'Tidak ada "golden period" baku.',
    'Luka tidak terinfeksi dari benda bersih: boleh ditutup s/d **18 jam**.',
    'Luka kepala: s/d **24 jam**.',
    'Risiko infeksi naik: kontaminasi, panjang >5 cm, tungkai bawah, diabetes.',
    'Gigitan kucing: hasil lebih baik tanpa jahit primer, kecuali di wajah/kulit kepala.',
    'Luka tusuk: risiko infeksi tinggi (pertimbangkan antibiotik profilaksis).']],
  ['Konsul (jangan dijahit sendiri)', [
    'Fraktur terbuka → Sp.OT.',
    'Laserasi tendon/otot tangan, cedera saraf fungsional, curiga cedera bantalan kuku (nail bed), pembuluh, atau tulang tangan → Sp.OT / Sp.BP.',
    'Duktus saliva atau kanalikuli air mata.',
    'Luka kelopak mata lebih dalam dari subkutan, atau medial dari punctum → Sp.M / Sp.BP.']]]},

{id: 'anestesi', g: 'luka', n: 'Anestesi lokal & blok digital (lidokain)', kw: 'anestesi lokal lidokain pehacain infiltrasi blok digital jari epinefrin dosis maksimal',
 src: 'Dosis maksimal = tab Obat (AAGBI LAST 2010; BNF); MSD How To Do Local Wound Infiltration & Digital Nerve Block (2026); AAFP 2017 (epinefrin, buffer); AAFP 2019 (blok digital kuku)',
 s: [
  ['Kalkulator dosis maksimal', 'CALC_LIDO'],
  ['Dosis maksimal (sekali tindakan)', [
    'Lidokain **tanpa** epinefrin: **4,5 mg/kg**, maks **300 mg** (tab Obat; MSD menulis 5 mg/kg).',
    'Lidokain **dengan** epinefrin: **7 mg/kg**, maks **500 mg**.',
    'Lidokain 1% = 10 mg/mL; lidokain 2% = 20 mg/mL.']],
  ['Epinefrin', [
    'Lidokain + epinefrin s/d 1:100.000 aman di jari (termasuk blok digital) bila tidak ada gangguan vaskular.',
    'Lidokain + epinefrin 1:200.000 aman di hidung & telinga.',
    'JANGAN epinefrin bila curiga gangguan perfusi perifer.']],
  ['Teknik infiltrasi', [
    'Buffer agar tidak perih: **1 mL Na bikarbonat + 9 mL lidokain 1%**.',
    'Jarum **25–27G**, spuit 1–10 mL.',
    'Luka bersih: suntik langsung ke tepi luka (lebih tidak nyeri, tidak menaikkan infeksi).',
    'Luka sangat kotor/terinfeksi: suntik lewat kulit utuh di sekeliling luka (blok lapangan).',
    'Aspirasi dulu, lalu suntik pelan **30–60 detik** sambil menarik jarum.',
    'Hangatkan cairan sesuai suhu tubuh & buffer → kurang nyeri.',
    'Tunggu **beberapa menit**; pijat ringan kulit di atasnya membantu menyebar.',
    'Catat pemeriksaan saraf distal SEBELUM anestesi.']],
  ['Blok digital (jari)', [
    'Teknik dorsal (ring): tusuk di sela jari dorsal dekat kepala metakarpal; ±**1 mL** untuk saraf dorsal lalu ±**1,5 mL** untuk saraf palmar (±2,5 mL per sisi); ulangi sisi lain.',
    'Teknik volar tunggal: tusuk tegak di tengah lipatan jari-telapak, ±**3 mL**; mula kerja ±5–10 menit.',
    'Jarum 25–27G, spuit 3 mL; lidokain 2% + epinefrin 1:100.000.',
    'Penyakit jantung: epinefrin 1:100.000 maks 3,5 mL, atau pakai tanpa epinefrin.',
    'Tunggu **5–10 menit**, tes sensasi.',
    'Tourniquet jari tidak dianjurkan (AAFP 2019, kuku).']],
  ['Toksisitas (LAST)', ['Tanda: kesemutan sekitar mulut, telinga berdenging, kejang, aritmia.', 'Hentikan suntikan, ABC.', 'Emulsi lipid 20% **1,5 mL/kg** bolus (tab Obat).']]]},

{id: 'hecting', g: 'luka', n: 'Cara hecting luka yang benar', kw: 'cara hecting jahit luka teknik simpul eversi jarak jahitan',
 src: 'MSD How To Repair a Laceration With Simple Interrupted Sutures & With Buried Deep Dermal Sutures (2026); AAFP 2017 (ukuran benang, patokan, lem & strip)',
 s: [
  ['Sebelum menjahit', ['Luka sudah dibersihkan & dieksplorasi (lihat Cara membersihkan luka).', 'Anestesi cukup.', 'Pilih benang **terkecil yang masih cukup kuat** (lihat Benang & jarum).']],
  ['Langkah', [
    'Jahitan pertama di patokan: satu jahitan di tiap tepi alis (AAFP).',
    '⚠ Batas vermilion bibir juga patokan (praktik umum; tidak dicocokkan).',
    'Jarum masuk & keluar kulit tegak lurus (**90°**); ikuti lengkung jarum dengan memutar pergelangan.',
    'Titik masuk & keluar berjarak SAMA dari tepi luka dan SAMA dalamnya.',
    'Gigitan lebih lebar di dasar daripada di permukaan → tepi luka terangkat (eversi).',
    'Jarak antar-jahitan ≈ jarak titik masuk ke tepi luka.',
    'Simpul instrumen ±**4 lilitan**: lilitan pertama ganda (dasar surgeon\'s knot), berikutnya tunggal, arah bergantian agar simpul persegi.',
    'Lilitan pertama mantap tapi tidak kencang; terlalu kencang → iskemia.',
    '⚠ Letakkan simpul di satu sisi, bukan di atas garis luka (praktik umum; tidak dicocokkan).',
    'Potong ujung benang ±**1 cm**.']],
  ['Luka dalam / tegang', [
    'Galea robek >0,5 cm: jahit absorbable **2-0 atau 3-0**.',
    'Otot bibir & mukosa mulut: absorbable **3-0 atau 4-0**.',
    'Telinga: kulit + perikondrium dijahit bersama, polipropilen 6-0.',
    'Luka wajah satu lapis: hasil kosmetik mirip dengan berlapis.',
    'Jahitan dalam (deep dermal) bila: luka dalam (ada ruang mati), tegangan tinggi, rawan keloid.',
    'Benang jahitan dalam: absorbable monofilamen **4-0 atau 5-0** (3-0 untuk tegangan tinggi, mis. di atas sendi).']],
  ['Alternatif tanpa jahit', [
    'Lem jaringan: luka <12 jam, lurus, tidak berdarah, tidak menyeberangi sendi/batas mukokutan, tidak di area berambut, tegangan rendah, tidak kotor/terinfeksi, bukan gigitan mamalia.',
    'Lem lebih sering terbuka daripada jahitan (NNH 25).',
    'Strip plester (steri-strip): luka tegangan rendah, ditempel tegak lurus garis luka.']]]},

{id: 'jenis', g: 'luka', n: 'Jenis-jenis hecting (jahitan) & kegunaannya', kw: 'jenis hecting jahitan simple interrupted jelujur matras vertikal horizontal subkutikuler',
 src: 'AAFP 2017 Tabel 1',
 s: [
  ['Tabel', {h: ['Jenis', 'Kegunaan', 'Catatan'], r: [
    ['Simple interrupted (satu-satu)', 'Sebagian besar luka', 'Paling umum'],
    ['Simple running (jelujur)', 'Luka panjang, cepat', 'Satu putus → seluruh jahitan longgar'],
    ['Matras vertikal', 'Paling efektif mengangkat (eversi) tepi luka', 'Bisa nekrosis kulit & bekas lebih jelek'],
    ['Matras horizontal', 'Eversi tepi luka', 'Risiko sama: nekrosis, bekas'],
    ['Subkutikuler jelujur', 'Luka bersih; tepi rapi, tanpa bekas titik', 'Tidak ada jalan drainase'],
    ['Half-buried mattress (sudut)', 'Ujung flap segitiga', 'Menjaga perdarahan ujung flap'],
    ['Interrupted dermal (dalam)', 'Luka bersih, mengurangi tegangan', 'Pakai benang absorbable']]}]]},

{id: 'benang', g: 'luka', n: 'Jenis benang & jarum: untuk jahit apa', kw: 'benang jarum nilon silk vicryl catgut chromic prolene monocryl pds ukuran 3-0 4-0 5-0 6-0 cutting taper',
 src: 'AAFP 2017 Tabel 2 & teks (ukuran per lokasi); StatPearls Sutures and Needles (jenis jarum)',
 s: [
  ['Ukuran benang per lokasi', {h: ['Lokasi', 'Ukuran'], r: [
    ['Wajah', '5-0 atau 6-0'], ['Kulit bibir', '6-0 atau 7-0 nilon'], ['Telinga', '6-0 polipropilen'],
    ['Sebagian besar area lain (lengan, tungkai, badan)', '4-0'], ['Kulit tebal: punggung, kulit kepala, telapak tangan & kaki', '3-0'],
    ['Otot bibir, mukosa mulut', '3-0 atau 4-0 absorbable'], ['Galea', '2-0 atau 3-0 absorbable']]}],
  ['Cara membaca ukuran', ['Angka makin besar (6-0) = benang makin halus.']],
  ['Benang ABSORBABLE (diserap)', {h: ['Benang', 'Untuk'], r: [
    ['Chromic (catgut kromik)', 'Mukosa, mata'], ['Polyglactin 910 (Vicryl)', 'Dermis dalam, otot, fasia, mukosa mulut, genitalia'],
    ['Poliglecaprone (Monocryl)', 'Dermal, subkutikuler'], ['Polydioxanone (PDS II)', 'Otot, fasia, dermal']]}],
  ['Benang NON-ABSORBABLE (harus diaff)', {h: ['Benang', 'Untuk'], r: [
    ['Nilon (Ethilon)', 'Kulit'], ['Polipropilen (Prolene)', 'Terutama vaskular; kulit, tendon, ligamen (sesuai jarum)'],
    ['Silk', 'Hemostasis, ligasi, ikatan di atas bolster (bukan pilihan utama jahit kulit)']]}],
  ['Absorbable vs non-absorbable di kulit', ['Meta-analisis: tidak ada beda bermakna pada hasil kosmetik, infeksi, atau luka terbuka.']],
  ['Jarum', [
    'Conventional cutting: 3 sisi tajam, sisi tajam di bagian DALAM lengkung.',
    'Reverse cutting: 3 sisi tajam, sisi tajam di bagian LUAR lengkung; **paling sering untuk menjahit kulit**.',
    'Taper point / round body: bulat, menembus tanpa memotong; untuk jaringan lunak & halus serta tendon.',
    'Telinga: reverse cutting atau taper (AAFP).',
    'Lengkung: sebagian besar jahitan kulit memakai **3/8 lingkaran**.',
    '⚠ 1/2 lingkaran untuk ruang sempit/dalam (praktik umum; StatPearls hanya menyebut sebagai lengkung umum).']]]},

{id: 'aff', g: 'luka', n: 'Aff hecting: kapan & caranya', kw: 'aff hecting lepas jahitan buka jahitan angkat jahitan hari ke',
 src: 'AAFP 2017 (waktu aff); MSD How To Repair a Laceration With Simple Interrupted Sutures (2026); BCcampus Clinical Procedures – Suture care and removal (Checklist 34–35)',
 s: [
  ['Kapan aff (hari)', {h: ['Lokasi', 'Hari'], r: [['Wajah', '3–5'], ['Kulit kepala', '7–10'], ['Lengan', '7–10'], ['Badan', '10–14'], ['Tungkai', '10–14'], ['Tangan atau kaki', '10–14'], ['Telapak tangan atau kaki', '14–21']]}],
  ['Waktu menurut MSD (pembanding)', ['Wajah 3–5 hari; kulit kepala & badan 6–10; lengan & tungkai 10–14; di atas sendi 14.', 'Wajah: aff selang-seling hari ke-3, sisanya hari ke-5; atau semua hari ke-3 lalu pasang plester luka.']],
  ['Cara aff (jahitan satu-satu)', [
    'Periksa luka dulu: tepi menyatu rata? ada rembesan, merah, bengkak? Ragu → tunda & nilai ulang.',
    'Bersihkan garis jahitan (NaCl).',
    'Gunting di tangan dominan, pinset di tangan tidak dominan.',
    'Angkat simpul dengan pinset, selipkan ujung gunting di bawah benang dekat kulit.',
    'Gunting tepat di bawah simpul sedekat mungkin dengan kulit; jangan gunting kedua ujung.',
    'Tarik dari sisi simpul dalam satu gerakan; bagian benang yang tadinya di luar kulit tidak boleh melewati jaringan.',
    'Cabut selang-seling dulu, cek luka tiap selesai satu.',
    'Tepi luka terbuka → STOP, rapatkan dengan strip plester, nilai ulang.',
    'Sisa jahitan dicabut hanya bila luka menyatu baik; tempel strip plester di bekas jahitan.']],
  ['Jahitan jelujur', ['Gunting jahitan pertama dekat kulit di sisi yang jauh dari simpul.', 'Gunting jahitan kedua di sisi yang sama, tarik segmen dari ujung bersimpul.', 'Lanjutkan per segmen; jangan menarik benang kotor masuk ke bawah kulit.']],
  ['Edukasi', ['Mandi siram, keringkan dengan ditepuk.', 'Strip plester jangan ditarik; lepas sendiri dalam 1–3 minggu.', 'Hindari mengejan/tegangan di area luka.']]]},

{id: 'post', g: 'luka', n: 'Rawat luka post hecting', kw: 'rawat luka post hecting setelah jahit salep antibiotik ganti perban mandi',
 src: 'AAFP 2017; MSD How To Repair a Laceration With Simple Interrupted Sutures (2026)',
 s: [
  ['Langkah', [
    'Oles **salep antibiotik** di laserasi yang dijahit (kecuali alergi).',
    'Basitrasin/neomisin = angka infeksi terendah. ⚠ Basitrasin tidak ada di Fornas 2026; pakai salep antibiotik yang tersedia.',
    'Tradisi: tutup kering 24 jam.',
    'Satu studi: dibuka untuk mandi dalam 12 jam pertama tidak menaikkan infeksi.',
    'Luka tidak merembes: film transparan atau hidrokoloid.',
    'Luka merembes: kasa + vaselin (dengan/tanpa antibiotik).',
    'Ganti balutan tiap **3–7 hari**, atau bila terangkat cairan.',
    'Aff sesuai lokasi (lihat Aff hecting).']],
  ['Edukasi kembali segera (MSD)', ['Nyeri bertambah, bengkak, kemerahan.', 'Demam.', 'Garis merah menjalar ke atas (limfangitis).', 'Kontrol cek luka **hari ke-2**.']]]},

{id: 'tetanus', g: 'luka', n: 'Profilaksis tetanus pada luka', kw: 'tetanus td tdap tt htig ats imunoglobulin vaksin luka',
 src: 'AAFP 2017 Tabel 4 (CDC). Dosis HTIG = tab Obat (WHO 2018; CDC)',
 s: [
  ['Tabel', {h: ['Status vaksin', 'Luka bersih & kecil', 'Luka kotor / risiko tinggi'], r: [
    ['Tidak tahu / <3 dosis', 'Td atau Tdap; tanpa HTIG', 'Td atau Tdap **+ HTIG**'],
    ['≥3 dosis', 'Vaksin hanya bila dosis terakhir **>10 tahun**', 'Vaksin hanya bila dosis terakhir **>5 tahun**; tanpa HTIG']]}],
  ['Luka risiko tinggi', ['Kotor tanah, feses, atau ludah; tusukan dalam; avulsi; remuk (crush); luka bakar; frostbite.']],
  ['Dosis HTIG (tab Obat)', ['Profilaksis: **250 IU IM, 1 kali** (500 IU bila luka >24 jam / kontaminasi berat).', 'Suntik di tempat berbeda dari vaksin.']]]},

/* ================= BEDAH MINOR & PERAWATAN LUKA ================= */
{id: 'abses', g: 'minor', n: 'Insisi & drainase abses minor', kw: 'insisi drainase abses bisul furunkel karbunkel i&d nanah',
 src: 'MSD Manual – How To Incise and Drain an Abscess (2026)',
 s: [
  ['Indikasi', ['Abses jaringan lunak: sebagian besar perlu didrainase.', 'Abses kecil/superfisial: kompres hangat ± antibiotik oral, nilai ulang 24–48 jam.', 'Ragu selulitis atau abses: USG.']],
  ['Konsul / jangan di IGD', [
    'Dekat struktur neurovaskular besar: aksila, fossa kubiti, poplitea, lipat paha, leher.',
    'Perirektal/perianal → Sp.B.',
    'Infeksi tangan lebih dari ujung jari.',
    'Abses wajah, terutama di atas bibir atas & bawah alis (risiko trombosis sinus kavernosus).',
    'Abses besar atau dalam.',
    'Abses payudara: tidak dibahas sumber ini; lihat kartu Mastitis laktasi & abses payudara.']],
  ['Alat', ['Povidon iodin/klorheksidin.', 'Jarum 21G & 25G, spuit 10 mL, lidokain 1%.', 'Skalpel no. 11, klem/pinset kecil.', 'Spuit irigasi, kasa penyerap.', 'Swab kultur (bila perlu).']],
  ['Langkah', [
    'Nyeri hebat/abses besar: pertimbangkan fentanil **1–2 mcg/kg IV, 1 kali**.',
    'Opsional: USG untuk melihat luas & sekat.',
    'Antisepsis.',
    'Anestesi blok lapangan berbentuk wajik (diamond) di sekeliling abses, jangan menyuntik ke rongga abses.',
    'Insisi lurus sepanjang abses dengan skalpel no. 11, ikuti garis kulit bila bisa.',
    'Tekan pelan untuk mengeluarkan nanah.',
    'Sapukan klem ke seluruh rongga untuk memecah sekat (lokulasi).',
    'Irigasi NaCl 0,9% bila nanah sulit keluar tuntas.',
    'Atasi penyebab (lipatan kulit, benda asing).',
    '**Tampon (packing) tidak perlu rutin.**',
    'Tutup kasa penyerap; di ekstremitas balut melingkar; bidai bila di atas sendi.']],
  ['Kultur bila', ['Gejala sistemik, selulitis berat, berulang, gagal antibiotik, usia ekstrem, imunokompromais.']],
  ['Antibiotik setelah drainase hanya bila', [
    'Selulitis luas / tromboflebitis septik.',
    'Abses dalam.',
    'Multipel atau berulang.',
    'Gejala sistemik.',
    'Imunokompromais.',
    'Abses wajah (di atas bibir atas & bawah alis).',
    'Lama minimal **5–7 hari**, aktif terhadap MRSA & streptokokus beta-hemolitikus.',
    'Pilihan & dosis per BB: lihat kartu Furunkel/karbunkel & Selulitis di tab Penyakit.']],
  ['Kontrol', [
    'Nilai ulang & ganti balutan **24–48 jam**.',
    'Tinggikan bagian yang sakit.',
    'Setelah itu rendam hangat; ganti balutan tiap 1–2 hari sampai sembuh.',
    'Kembali bila nyeri bertambah, cairan bertambah, atau merah meluas.']]]},

{id: 'kuku', g: 'minor', n: 'Ekstraksi kuku (kuku tumbuh ke dalam / unguis inkarnatus)', kw: 'ekstraksi kuku cabut kuku unguis inkarnatus ingrown toenail avulsi parsial fenol',
 src: 'AAFP – Ingrown Toenail Management (Am Fam Physician 2019;100(3):158)',
 s: [
  ['Pilih terapi', ['Derajat I–II: konservatif.', 'Derajat II–III: operasi (avulsi parsial) agar tidak kambuh.', 'Avulsi parsial lebih dipilih daripada cabut seluruh kuku (trauma lebih kecil).']],
  ['Konservatif', [
    'Sepatu ujung lebar/terbuka; atasi kaki berkeringat & jamur kuku.',
    'Rendam air hangat sabun **10–20 menit**, lalu oles steroid potensi sedang–tinggi beberapa kali/hari selama **2–14 hari**.',
    'Selipkan kapas atau benang gigi di bawah tepi kuku.',
    'Plester lipatan kuku menjauhi lempeng kuku.',
    'Gutter splint (selang infus dibelah) setelah blok digital.',
    'Lanjutkan sampai kuku melewati lipatan lateral (2–12 minggu).']],
  ['Kontraindikasi tindakan', ['Alergi anestesi lokal.', 'Penyakit arteri perifer.', 'Pasien tidak kooperatif.', 'Gangguan perdarahan.']],
  ['Langkah avulsi parsial', [
    'Informed consent; pasien telentang.',
    'Blok digital lidokain 1% atau 2% (epinefrin 1:100.000–1:200.000 aman di blok digital).',
    'Tunggu **5–10 menit**, tes rasa.',
    '**Tourniquet tidak dianjurkan.**',
    'Antisepsis (povidon iodin, klorheksidin, atau alkohol).',
    'Lepaskan kutikula dari lempeng kuku dengan elevator/klem.',
    'Angkat tepi lateral, jepit klem lurus, goyang sampai lepas dari bantalan kuku.',
    'Gunting tepi lateral kuku dari ujung ke arah kutikula (tidak sampai di bawah lipatan), minimal **30%** lebar kuku sisi itu.',
    'Tarik potongan ke arah pergelangan kaki.',
    'Cek tidak ada sisa kuku di sulkus lateral.']],
  ['Matriksektomi fenol (cegah kambuh)', [
    'Fenol **80–88%** dengan lidi kapas yang sedikit lembap.',
    'Oles hanya ke matriks (bukan bantalan kuku), **2–3 kali × 30–60 detik**.',
    'Bilas alkohol 70% atau NaCl.',
    'Fenol KONTRAINDIKASI pada kehamilan; relatif pada DM tidak terkontrol & penyakit arteri perifer.',
    'Alternatif: NaOH 10% selama 1 menit.']],
  ['Setelah tindakan', [
    'Istirahat & tinggikan kaki **12–24 jam**.',
    'Analgetik: parasetamol atau NSAID (dosis di tab Obat).',
    'Kasa vaselin + perban; ganti pertama **24–48 jam**.',
    'Rendam air hangat beberapa kali/hari, ganti kasa, selama **1–3 minggu**.',
    'Cairan steril dari bantalan kuku normal selama 2–3 minggu.',
    'Antibiotik oral/topikal **tidak** memperbaiki hasil; hanya bila selulitis jelas.']]]},

{id: 'keloid', g: 'minor', n: 'Injeksi keloid (triamsinolon intralesi)', kw: 'injeksi keloid triamsinolon kenacort intralesi hipertrofik parut',
 src: 'DermNet (Intralesional injection); scoping review injeksi kortikosteroid intralesi keloid (Dermatology 2024, PMC10906477); Fornas 2026 (triamsinolon asetonid inj 10 & 40 mg/mL, "hanya untuk keloid")',
 s: [
  ['Sediaan', ['Fornas 2026: triamsinolon asetonid injeksi **10 mg/mL** dan **40 mg/mL**, restriksi hanya untuk keloid.']],
  ['Konsentrasi', {h: ['Lesi', 'Triamsinolon'], r: [['Keloid besar & tebal', '**40 mg/mL**'], ['Parut hipertrofik sedang', '5–10 mg/mL'], ['Lesi kecil / di wajah', '2,5–5 mg/mL']]}],
  ['Langkah', [
    'Encerkan (bila perlu) dengan NaCl atau anestesi lokal tanpa epinefrin.',
    'Spuit Luer-lock atau spuit insulin, jarum **25–30G**.',
    'Lesi menonjol: suntik ke DALAM lesi (sudut lebih curam).',
    'Lesi datar: ke dermis, sudut 10–20°.',
    'Volume **0,1–0,2 mL per cm²** lesi.',
    '**Jangan ke subkutan** (atrofi).',
    'Ulang tiap **4–6 minggu**, 2–3 siklus atau lebih.']],
  ['Efek samping', ['Nyeri lokal, reaksi radang, jarang infeksi.', 'Hipopigmentasi/hiperpigmentasi.', 'Atrofi (lebih sering bila masuk subkutan), telangiektasia.']],
  ['Dosis maksimal per sesi', ['**Belum ada konsensus.** Tinjauan 2024 (37 studi): batas per sesi yang dipakai studi **20–80 mg**; dosis per luas 1–20 mg/cm².', 'Lesi besar/multipel atau anak → konsul Sp.DVE.']]]},

{id: 'lukabakar', g: 'minor', n: 'Rawat luka bakar: salep & balutan', kw: 'luka bakar salep silver sulfadiazin ssd burnazin mupirosin framisetin sofratulle bula debridemen',
 src: 'MSD Manual – How To Debride and Dress a Burn (2026); RCH Melbourne Burns acute management (pendinginan); label FDA Silvadene (DailyMed); Fornas 2026. Luas luka & cairan: tab Hitung + tab Gambar',
 s: [
  ['Langkah', [
    'Dinginkan dengan **air mengalir sejuk total 20 menit**, selama masih **≤3 jam** sejak terbakar (RCH).',
    'Tidak ada air mengalir: kompres dingin yang sering diganti. **Jangan es.** Jeda bila pasien kedinginan (RCH).',
    'Analgesia sejak mulai irigasi:',
    'Nyeri berat: fentanil **1 mcg/kg IV** atau morfin **0,1 mg/kg IV**, titrasi.',
    'Nyeri ringan–sedang: NSAID + parasetamol (dosis di tab Obat).',
    'Bersihkan pelan dengan kasa + sabun-air atau pembersih antibakteri ringan (mis. klorheksidin 2%).',
    'Irigasi NaCl atau air.',
    'Bula pecah & kulit terkelupas: buang (debridemen).',
    'Bula utuh: dokter berbeda pendapat (dibiarkan atau dibuka steril).',
    'Oles salep antibiotik (lihat tabel).',
    'Tutup kasa halus/non-lengket, lalu kasa gembung & perban elastis.',
    'Jari dibalut satu per satu.',
    'Tinggikan ekstremitas.']],
  ['Salep / topikal', {h: ['Pilihan', 'Catatan'], r: [
    ['Basitrasin atau mupirosin', 'MSD: pertimbangkan pada semua luka bakar kecuali superfisial (derajat 1). Basitrasin tidak ada di Fornas 2026; mupirosin di Fornas berestriksi (MRSA).'],
    ['Perak sulfadiazin krim 1%', 'Fornas 2026 ("hanya untuk luka bakar"). MSD: **tidak lagi dianjurkan** (tidak lebih efektif & bisa menghambat penyembuhan); kadang masih dipakai untuk derajat 2 (partial thickness).'],
    ['Framisetin tulle 1%', 'Fornas 2026. ⚠ Termasuk balutan berimpregnasi antimikroba (MSD menyebut jenisnya secara umum, tidak menyebut framisetin).'],
    ['Derajat 1 (superfisial)', 'Tidak perlu salep antibiotik (MSD).']]}],
  ['Perak sulfadiazin: kontraindikasi & cara pakai (label FDA)', ['Hipersensitif terhadap perak sulfadiazin.', 'Hamil mendekati/saat aterm.', 'Bayi prematur & bayi baru lahir **2 bulan pertama** (risiko kernikterus).', 'Oles **1–2 kali/hari**, tebal ±1,5 mm (1/16 inci).']],
  ['Wajah', ['Bersihkan klorheksidin, buang bula & kulit lepas.', 'Oles basitrasin (atau salep antibiotik tersedia), **biarkan terbuka**.', 'Cuci & oles ulang **2–3 kali/hari**.', 'Tidur dengan kepala ditinggikan.']],
  ['Ganti balutan & kontrol', ['Sebagian besar balutan diganti **1 kali/hari**; luka kering lebih jarang.', 'Kontrol **±24 jam**: buka balutan, nilai ulang kedalaman, debridemen lagi, balut ulang.']],
  ['Konsul / rujuk ke unit luka bakar (Sp.BP)', ['Full thickness **>1%** LPT.', 'Partial thickness **>5%** LPT.', 'Partial thickness atau lebih dalam di tangan, wajah, kaki, atau perineum.', 'Luka bakar di genitalia atau sendi besar, melingkar, atau luas.']]]},

{id: 'diabetik', g: 'minor', n: 'Rawat luka / ulkus kaki diabetik', kw: 'luka diabetik ulkus kaki diabetes diabetic foot debridemen offloading balutan',
 src: 'IWGDF 2023 – Practical Guidelines & Guidelines on interventions to enhance healing (Chen dkk.)',
 s: [
  ['Dasar terapi (best standard of care, IWGDF)', ['Debridemen lokal.', 'Offloading (bebaskan tekanan dari luka).', 'Revaskularisasi bila iskemia.', 'Obati infeksi bila ada.']],
  ['Langkah di IGD', [
    'Infeksi sedang–berat (dalam/luas, mengancam tungkai): evaluasi bedah SEGERA (buang jaringan nekrotik, drainase abses, dekompresi) → konsul Sp.B.',
    'Demam atau CRP/LED tinggi → curiga abses.',
    'Foto polos bila curiga gas jaringan atau benda asing.',
    'Raba nadi kaki & tanya klaudikasio; nadi tidak teraba → Doppler, ABI, tekanan jari kaki.',
    'ABI **<0,9** atau **>1,3** = abnormal (curiga PAD).',
    'Tekanan pergelangan kaki **<50 mmHg** atau ABI **<0,4** → pencitraan vaskular & revaskularisasi segera (konsul Sp.B(K)V).',
    'Optimalkan gula darah (pakai insulin bila perlu).',
    'Debridemen **tajam** (skalpel/gunting) = pilihan utama; bisa dilakukan di luar kamar operasi.',
    'Frekuensi debridemen sesuai kebutuhan klinis (mingguan vs dua mingguan tidak berbeda).',
    'Jangan pakai debridemen bedah di OK bila debridemen tajam cukup.',
    'Balutan dasar: menyerap eksudat & menjaga lembap, pilih yang **termurah** tersedia.',
    'Offloading: kurangi tumpuan pada luka (alas kaki/alat offloading; detail di pedoman offloading IWGDF).',
    'Infeksi = minimal **2 tanda radang** (merah, hangat, indurasi, nyeri) ATAU nanah; neuropati/iskemia bisa menyamarkan tanda.',
    'Derajat infeksi ringan/sedang/berat (IWGDF/IDSA); antibiotik sesuai kartu Selulitis/Osteomielitis.',
    'Probe steril menyentuh tulang + foto polos abnormal → osteomielitis mungkin.',
    'Cuci kaki, tapi jangan direndam (maserasi).']],
  ['JANGAN (IWGDF 2023)', [
    'Balutan/oles antiseptik atau antimikroba (perak, iodin) **untuk mempercepat penyembuhan**.',
    'Madu / produk lebah.',
    'Balutan kolagen atau alginat untuk penyembuhan.',
    'Fenitoin topikal.',
    'Ramuan herbal sebagai terapi tunggal.',
    'Terapi tekanan negatif pada ulkus non-bedah (boleh dipertimbangkan pada luka pasca operasi).']],
  ['Bila tidak membaik ≥2 minggu', ['Ulkus neuro-iskemik tanpa infeksi: pertimbangkan balutan sucrose-octasulfate (IWGDF).', 'Konsul Sp.B / klinik kaki diabetik.']]]},

{id: 'drain', g: 'minor', n: 'Aff drain (drain luka tertutup)', kw: 'aff drain cabut drain jackson pratt hemovac redon penrose',
 src: 'BCcampus Clinical Procedures for Safer Patient Care – Drain Management & Removal (Checklist 40). Penrose: ⚠ tidak dicakup sumber',
 s: [
  ['Sebelum mencabut', [
    'Pastikan ada instruksi cabut dari dokter operator (Sp.B/Sp.OG/dll.).',
    'Cek produksi 24 jam terakhir: menurun jelas = siap dicabut.',
    'Umumnya drain bertahan **24–48 jam**.',
    'Jelaskan; tawarkan analgetik; alas kedap air di bawah lokasi.']],
  ['Langkah (drain tertutup: Jackson-Pratt / Hemovac)', [
    'Cuci tangan, sarung tangan, pelindung wajah.',
    'Lepas vakum (buka tutup reservoir), kosongkan, ukur & catat isi.',
    'Buka plester & balutan, bersihkan lokasi.',
    'Gunting benang fiksasi tepat di bawah simpul, cabut benangnya.',
    'Tahan kulit sekitar dengan tangan tidak dominan.',
    'Minta pasien tarik napas dalam lalu hembuskan pelan.',
    'Cabut **saat ekspirasi**, pegang selang dekat kulit, tarik dengan gerakan cepat & stabil.',
    'Tahanan ringan = wajar.',
    'Tahanan kuat → STOP, tutup lokasi, hubungi operator.',
    'Cek ujung drain utuh & rata.',
    'Ganti sarung tangan, bersihkan lokasi, tutup kasa steril.',
    'Cek balutan **30 menit** kemudian (rembesan berlebih?).',
    'Dokumentasi.']],
  ['Lain', ['⚠ Penrose (drain terbuka) & pemendekan drain: ikuti instruksi operator (tidak dicakup sumber ini).', 'WSD: lihat Chest tube / WSD.']]]},

/* ================= LAIN-LAIN ================= */
{id: 'gcs', g: 'lain', n: 'GCS & tingkat kesadaran (CM, apatis, somnolen, sopor, koma)', kw: 'gcs glasgow coma scale kesadaran compos mentis cm apatis somnolen delirium sopor stupor semikoma koma avpu',
 src: 'Komponen GCS: skala Glasgow standar (Teasdale & Jennett); glasgowcomascale.org FAQ (NT); MSD TBI & CAM. Pita "CM–koma": sumber edukasi Indonesia (HonestDocs) — ⚠ BUKAN standar internasional, berbeda antar-buku',
 s: [
  ['GCS dewasa', {h: ['Komponen', 'Skor'], r: [
    ['**E** Mata', '4 spontan · 3 dengan suara · 2 dengan nyeri · 1 tidak ada'],
    ['**V** Verbal', '5 orientasi baik · 4 bingung (disorientasi) · 3 kata tidak tepat · 2 suara tanpa arti (mengerang) · 1 tidak ada'],
    ['**M** Motorik', '6 ikut perintah · 5 melokalisasi nyeri · 4 menarik dari nyeri · 3 fleksi abnormal (dekortikasi) · 2 ekstensi abnormal (deserebrasi) · 1 tidak ada']]}],
  ['GCS bayi/anak (verbal & motorik berbeda)', {h: ['Komponen', 'Skor'], r: [
    ['**E**', 'sama dengan dewasa'],
    ['**V**', '5 mengoceh normal · 4 menangis lemah · 3 menangis hanya bila nyeri · 2 merintih bila nyeri · 1 tidak ada'],
    ['**M**', '6 gerak spontan · 5 menarik bila disentuh · 4 menarik bila nyeri · 3 fleksi abnormal · 2 ekstensi abnormal · 1 tidak ada']]}],
  ['Cara menulis', ['Tulis per komponen, mis. **E3V4M6 = 13**, bukan angka total saja.', 'Komponen yang tidak bisa dinilai (mis. V saat diintubasi) tulis **NT** (not testable), BUKAN angka 1; jangan laporkan total (glasgowcomascale.org).', 'Nilai motorik terbaik dari sisi yang lebih baik.']],
  ['Istilah tingkat kesadaran (⚠ pita berbeda antar-buku)', {h: ['GCS', 'Istilah', 'Gambaran'], r: [
    ['14–15', 'Compos mentis (CM)', 'Sadar penuh, menjawab baik'],
    ['12–13', 'Apatis', 'Acuh tak acuh terhadap sekitar'],
    ['10–11', 'Delirium', 'Gelisah, disorientasi, siklus tidur terganggu'],
    ['7–9', 'Somnolen', 'Mengantuk, bangun dengan rangsang, tidur lagi bila rangsang berhenti'],
    ['5–6', 'Sopor (stupor)', 'Bangun hanya dengan rangsang nyeri kuat, tidak sempurna, tidak bisa menjawab baik'],
    ['4', 'Semikoma', 'Tidak bangun; respons minimal terhadap nyeri; refleks kornea & pupil masih ada'],
    ['3', 'Koma', 'Tidak ada respons sama sekali, termasuk terhadap nyeri']]}],
  ['Catatan penting', [
    '⚠ Pembagian di atas = kebiasaan pendidikan Indonesia; sebagian buku memakai pita lain (mis. somnolen 10–11). Untuk serah terima & konsul, sebut angka E-V-M.',
    'Delirium didiagnosis dengan CAM, bukan angka GCS: (1) onset akut & berfluktuasi + (2) gangguan atensi, ditambah (3) pikiran kacau ATAU (4) kesadaran berubah (MSD).',
    'Cedera kepala: GCS 13–15 ringan, 9–12 sedang, 3–8 berat (MSD TBI).',
    'GCS <8 = indikasi intubasi untuk proteksi jalan napas (lihat Indikasi intubasi).']]]},

{id: 'kb', g: 'lain', n: 'Suntik KB (3 bulan & 1 bulan)', kw: 'suntik kb dmpa depo provera depo progestin 3 bulan cyclofem 1 bulan kontrasepsi injeksi',
 src: 'WHO/JHU Family Planning Global Handbook 2022 (Bab 4–5); MSD Manual Progestin Contraceptive Injections (2026); WHO EML; Fornas 2026',
 s: [
  ['Sediaan', [
    'KB 3 bulan: DMPA **150 mg IM** (Fornas 2026: inj 150 mg/mL). Versi SC 104 mg (MSD).',
    'KB 2 bulan: NET-EN **200 mg IM** (WHO).',
    'KB 1 bulan (kombinasi): WHO EML = MPA **25 mg** + estradiol sipionat **5 mg** IM.',
    '⚠ Fornas 2026 menulis kombinasi "medroksiprogesteron asetat 120 mg + estradiol sipionat 10 mg"; tidak cocok dengan WHO EML. Ikuti label kemasan di RS Anda.']],
  ['Jadwal ulang', {h: ['Jenis', 'Interval', 'Boleh lebih awal / terlambat'], r: [
    ['DMPA (3 bulan)', 'tiap **13 minggu**', 's/d 2 minggu lebih awal / s/d **4 minggu terlambat**'],
    ['NET-EN (2 bulan)', 'tiap 8 minggu', 's/d 2 minggu lebih awal / 2 minggu terlambat'],
    ['Kombinasi (1 bulan)', 'tiap **4 minggu**', 's/d **7 hari** terlambat']]}],
  ['Kapan mulai (DMPA)', [
    'Siklus haid: dalam **7 hari** sejak hari pertama haid → tanpa kontrasepsi cadangan.',
    'Lewat 7 hari: mulai bila yakin tidak hamil + kontrasepsi cadangan **7 hari**.',
    'Menyusui penuh/sebagian: mulai paling cepat **6 minggu** pascapersalinan.',
    'Tidak menyusui: <4 minggu pascapersalinan boleh kapan saja tanpa cadangan.']],
  ['Teknik suntik IM (DMPA)', [
    'Cuci tangan; usap antiseptik tidak wajib.',
    'Vial dingin dihangatkan sampai suhu kulit.',
    'DMPA: kocok vial pelan.',
    'Spuit 2 mL, jarum **21–23G**.',
    'Lokasi: gluteus (kuadran atas luar), ventrogluteal, atau deltoid; suntik IM dalam.',
    '**Jangan dipijat** setelah suntik.']],
  ['Edukasi efek samping', [
    'Bulan awal: perdarahan tidak teratur/lama; kemudian sering tidak haid (±70% setelah 2 tahun).',
    'Berat badan naik ±1–2 kg/tahun.',
    'Sakit kepala, pusing, kembung, perubahan mood.',
    'Kepadatan tulang turun sedikit, pulih setelah berhenti; scan tulang rutin tidak perlu.',
    'Kesuburan kembali: ±50% dalam 6 bulan, ±75% dalam 1 tahun (ovulasi bisa tertunda s/d 18 bulan).',
    'Jeda >15 minggu sejak suntikan terakhir (MSD): tes kehamilan dulu.']]]},

{id: 'epistaksis', g: 'lain', n: 'Tampon hidung anterior (epistaksis)', kw: 'tampon hidung epistaksis mimisan anterior packing kauter',
 src: 'MSD Manual – How To Treat Anterior Epistaxis With Nasal Packing (2026)',
 s: [
  ['Langkah', [
    'Duduk condong ke depan.',
    'Tekan kuat 1/3 bawah hidung **minimal 10 menit penuh**.',
    'Masih berdarah: tampon kapas berisi vasokonstriktor ± anestesi (mis. lidokain 4% + oksimetazolin 0,5%, atau oksimetazolin 0,5% saja), biarkan **10–15 menit**.',
    'Sumber perdarahan tampak & terlokalisasi: kauterisasi.',
    'Masih berdarah: pasang tampon anterior.',
    'Pilihan: tampon spons (masuk tegak lurus wajah, lalu sejajar dasar hidung), balon (isi UDARA, bukan air), atau kasa vaselin 1,25 cm berlapis akordeon sampai rongga penuh.']],
  ['Setelah', [
    'Tampon tidak diserap: biarkan **3–5 hari**.',
    'Pertimbangkan antibiotik (risiko sinusitis & toxic shock syndrome, kecil).',
    'Kontrol dalam 5 hari untuk mencabut tampon.',
    'Darah mengalir di faring posterior tapi tidak dari depan → curiga epistaksis posterior → konsul Sp.THT-BKL.']]]},

{id: 'bendaasing', g: 'lain', n: 'Ambil benda asing telinga (& hidung)', kw: 'benda asing telinga hidung serangga baterai kancing irigasi',
 src: 'MSD Manual – How To Remove a Foreign Body From the External Ear & From the Nose (2026); Queensland Paediatric Guideline Foreign body in the nose',
 s: [
  ['JANGAN irigasi bila', ['Curiga perforasi membran timpani (vertigo, tinitus, tuli berat, darah di belakang benda).', 'Benda lunak, biji/sayuran (mengembang bila basah).', 'Baterai atau magnet.', 'Relatif: liang telinga infeksi/bengkak, benda terjepit.']],
  ['Cara', [
    'Serangga hidup: matikan dulu dengan minyak mineral atau lidokain ke liang telinga.',
    'Lalu jepit badan/sayap/kaki dengan forsep aligator, tarik pelan.',
    'Pasir/kotoran kecil (<2 mm) lepas: irigasi.',
    'Benda bulat halus atau serangga kecil: suction.',
    'Kertas, kapas: forsep aligator.',
    'Benda keras: kait siku / loop.']],
  ['Konsul Sp.THT-BKL bila', ['Beberapa kali gagal.', 'Liang telinga luka/infeksi; membran timpani cedera.', 'Benda bulat halus tidak terjepit (mudah terdorong).', 'Benda di liang medial / menempel membran timpani.', 'Kaca, benda tajam, **baterai kancing** (segera), magnet.']],
  ['Setelah', ['Liang/membran timpani cedera: telinga kering sampai dinilai ulang.', 'Perforasi: jaga kering 1 minggu; pertimbangkan tetes siprofloksasin/kortikosteroid 3–5 hari.']],
  ['Hidung', ['Baterai kancing & magnet: ambil SEGERA (baterai bisa melubangi jaringan dalam ±7 jam) → konsul Sp.THT-BKL segera.', 'Baterai di hidung: JANGAN tetes hidung (anestesi/vasokonstriktor) (Queensland).', 'Parent\'s kiss (benda kecil, halus, bulat): orang tua menutup mulut anak dengan mulutnya, menutup lubang hidung yang bersih, lalu meniup singkat & kuat.', 'Coba dulu: minta pasien membuang ingus pelan.', 'Forsep aligator/bayonet (benda lunak/ada tepi), kait/loop di belakang benda keras, suction (benda bulat halus).', 'Jangan mencoba buta & jangan sedasi (risiko benda terdorong ke belakang & aspirasi).', 'Lihat juga kartu "Benda asing di hidung & telinga".']]]},

{id: 'irigasimata', g: 'lain', n: 'Irigasi mata (trauma kimia)', kw: 'irigasi mata trauma kimia asam basa ph eversi kelopak',
 src: 'MSD Manual – How To Irrigate the Eye and Do Eyelid Eversion (2026)',
 s: [
  ['Langkah', [
    'Mulai irigasi **secepatnya** (jangan menunggu dokter mata).',
    'Cek pH di forniks bawah sebelum irigasi bila kertas pH ada; bila belum ada, cek segera setelah mulai.',
    'Tetes anestesi (proparakain 0,5%) ke forniks bawah; ulang tiap **5–10 menit**.',
    'Cairan: NaCl 0,9% atau Ringer laktat, hangat bila bisa; sering butuh beberapa liter.',
    'Irigasi lama: tambah lidokain 1% **10 mL per liter** cairan.',
    'Lama: sering **15–20 menit**, lanjut sampai pH normal (±7,0).',
    'Asam: sebagian ahli 1–2 jam; basa: bisa berjam-jam.',
    'Selesai: cek pH; normal → cek ulang **20 menit** kemudian.',
    'Eversi kelopak atas dengan lidi kapas; sapu kedua forniks (sisa partikel).',
    'Curiga perforasi bola mata: tunda irigasi sampai diperiksa dokter mata.']],
  ['Setelah', [
    'Periksa visus, TIO, fluoresein.',
    'Kerusakan kornea ringan: air mata buatan bebas pengawet + salep, antibiotik topikal (mis. fluorokuinolon).',
    'Sikloplegik: homatropin 5% atau siklopentolat 1% **2 kali/hari**; hindari fenilefrin.',
    'Konsul Sp.M segera untuk trauma kimia berat / cedera kornea dalam (tanpa menunda irigasi).',
    'Kembali dalam 24 jam bila tidak membaik.']]]},

{id: 'bidai', g: 'lain', n: 'Pasang bidai / spalk gips (prinsip)', kw: 'bidai spalk gips splint fraktur imobilisasi',
 src: 'MSD Manual – How To Apply a Long Arm Splint & Overview of Fractures (2026)',
 s: [
  ['Prinsip', [
    'Imobilisasi sendi di proksimal DAN distal cedera (MSD Overview of Fractures).',
    'Periksa & catat neurovaskular distal saat evaluasi awal: baal, paresis, perfusi buruk (MSD).',
    'Fraktur tidak stabil: bidai segera; fraktur sedang–berat: reposisi lalu bidai.',
    'Lapisi stockinette, lalu kapas gulung (tumpang tindih setengah lebar).',
    'Tambah bantalan di tonjolan tulang; hindari tebal di lipatan sendi.',
    'Gips: 8–10 lapis; celup air suam-suam kuku, peras tanpa memeras-pilin.',
    'Air lebih hangat = lebih cepat keras; air lebih dingin = waktu kerja lebih lama.',
    'Balut perban elastis dari distal ke proksimal, tumpang tindih setengah, tidak terlalu kencang.',
    'Ratakan dengan telapak tangan (bukan ujung jari).',
    'Contoh long arm splint: siku fleksi 90°, pergelangan ekstensi 10–20°, MCP & ibu jari bebas.',
    'Cek neurovaskular distal SETELAH keras: CRT, sensasi, gerak jari.',
    'Beri sling untuk lengan.']],
  ['Edukasi', ['Tinggikan anggota gerak di atas jantung 2 hari pertama.', 'Kompres es (dibungkus) 15–20 menit, sesering mungkin, 24–48 jam pertama.', 'Jaga bidai kering.', 'Kembali bila nyeri bertambah tidak hilang dengan obat oral, kesemutan/baal, atau jari berubah warna (waspada sindrom kompartemen).', 'Kontrol ke Sp.OT sesuai jadwal.']]]}
  ];

  /* ---------- tautan ke kartu penyakit ---------- */
  const PETA = [
    [/Pneumotoraks|hematotoraks|Efusi pleura/i, ['wsd', 'o2']],
    [/Henti jantung/i, ['dcshock', 'bvm', 'intubasi', 'io']],
    [/Takiaritmia|Bradiaritmia/i, ['dcshock', 'ekg']],
    [/Sindrom koroner akut/i, ['ekg', 'dcshock']],
    [/Gagal napas|Status asmatikus|PPOK|Pneumonia|Asma bronkial|Edema paru|Gagal jantung/i, ['o2', 'intind', 'bvm']],
    [/Cedera kepala|Koma|Hematoma (epi|sub)dural|Stroke|Fraktur basis/i, ['gcs', 'intind']],
    [/Vulnus|Luka akibat kekerasan|Laserasi kelopak/i, ['cuci', 'anestesi', 'hecting', 'jenis', 'benang', 'aff', 'post', 'tetanus']],
    [/Luka bakar/i, ['lukabakar', 'tetanus']],
    [/Furunkel|Abses perianal|Bartolin|Paronikia|abses payudara|Selulitis/i, ['abses']],
    [/Kuku tumbuh|unguis/i, ['kuku']],
    [/Keloid/i, ['keloid']],
    [/diabet|Ulkus tungkai/i, ['diabetik']],
    [/Epistaksis/i, ['epistaksis']],
    [/Benda asing di hidung/i, ['bendaasing']],
    [/Trauma kimia mata/i, ['irigasimata']],
    [/Fraktur terbuka|Dislokasi/i, ['bidai']],
    [/Retensi urin/i, ['kateter']],
    [/Ileus/i, ['ngt', 'kateter']],
    [/^Syok|Sepsis|Sindrom syok dengue/i, ['infus', 'io', 'kateter']],
    [/KB|kontrasepsi/i, ['kb']],
    [/Tetanus/i, ['tetanus']]
  ];

  const KEY = 'dc-td';
  let esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const CSS = `.td-uv{color:#e65100}.td-uv::before{content:"⚠ ";font-weight:700}.td-l li{margin:3px 0}.td-it>summary{cursor:pointer;padding:9px 2px;font-weight:600;list-style:none;border-bottom:1px solid var(--line)}.td-it>summary::-webkit-details-marker{display:none}.td-it>summary::before{content:"▸ ";color:var(--teal)}.td-it[open]>summary::before{content:"▾ "}.td-b{padding:6px 2px 12px}.td-b h4{margin:12px 0 4px;color:var(--teal);font-size:.98em}.td-t{border-collapse:collapse;width:100%;font-size:.92em;margin:4px 0}.td-t th,.td-t td{border:1px solid var(--line);padding:5px 6px;text-align:left;vertical-align:top}.td-t th{background:rgba(0,128,128,.08)}.td-src{font-size:.85em;color:var(--mut);margin-top:10px}.td-n{font-size:.8em;color:var(--mut);font-weight:400}.td-calc input{width:90px;padding:6px;font-size:1em}.td-calc .out{margin-top:6px}`;
  const uvCount = it => it.s.reduce((t, [, b]) => t + (Array.isArray(b) ? b.filter(x => x.startsWith('⚠')).length : 0), 0);
  const li = x => x.startsWith('⚠') ? `<li class="td-uv">${md(x.replace(/^⚠\s*/, ''))}</li>` : `<li>${md(x)}</li>`;
  const tabel = t => `<table class="td-t"><tr>${t.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${t.r.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  const calc = () => {
    const D = window.DOKTERCU, bb = D && D.kg ? D.kg() : 0;
    return `<div class="td-calc">BB <input type="number" inputmode="decimal" id="tdBB" value="${bb || ''}" placeholder="kg"> kg<div class="out" id="tdBBo"></div></div>`;
  };
  function hitLido() {
    const e = document.getElementById('tdBB'), o = document.getElementById('tdBBo'); if (!e || !o) return;
    const bb = parseFloat(String(e.value).replace(',', '.'));
    if (!(bb > 0)) {o.innerHTML = '<span class="meta">Isi BB untuk menghitung.</span>'; return}
    const a = Math.min(4.5 * bb, 300), b = Math.min(7 * bb, 500), f = x => (Math.round(x * 10) / 10).toLocaleString('id-ID');
    o.innerHTML = `<b>Tanpa epinefrin:</b> maks ${f(a)} mg = <b>${f(a / 10)} mL lidokain 1%</b> atau <b>${f(a / 20)} mL lidokain 2%</b><br><b>Dengan epinefrin:</b> maks ${f(b)} mg = <b>${f(b / 10)} mL 1%</b> atau <b>${f(b / 20)} mL 2%</b><div class="meta">4,5 mg/kg (maks 300 mg) / 7 mg/kg (maks 500 mg), sama dengan tab Obat. Total untuk SATU tindakan, termasuk semua suntikan.</div>`;
  }
  function isi(it) {
    const n = uvCount(it);
    const tag = n ? `<span class="tag t-ok">✓ dicocokkan</span> <span class="tag t-uv">${n} butir ⚠ belum dicocokkan</span>` : `<span class="tag t-ok">✓ semua butir dicocokkan</span>`;
    return `<div class="td-b"><div>${tag}</div>${it.s.map(([h, b]) => `<h4>${esc(h)}</h4>${b === 'CALC_LIDO' ? calc() : Array.isArray(b) ? `<ul class="td-l">${b.map(li).join('')}</ul>` : tabel(b)}`).join('')}<div class="td-src"><b>Sumber:</b> ${esc(it.src)}. Butir oranye (⚠) = belum dicocokkan ke sumber primer / sumber berbeda pendapat: pakai dengan hati-hati, ikuti protokol RS.</div></div>`;
  }
  const pasangCalc = () => {const e = document.getElementById('tdBB'); if (e) {e.oninput = hitLido; hitLido()}};
  function rTd() {
    const D = window.DOKTERCU, $ = id => document.getElementById(id);
    const st = D.st, q = (D.norm || (s => s.toLowerCase()))((st.q || '').trim());
    let buka = ''; try {buka = localStorage.getItem(KEY) || ''; localStorage.removeItem(KEY)} catch (e) {}
    $('chips').innerHTML = ''; $('q').placeholder = 'Cari tindakan (NGT, hecting, WSD, KB…)';
    const nm = s => (D.norm ? D.norm(s) : s.toLowerCase());
    const L = T.filter(it => !q || nm(it.n + ' ' + it.kw).includes(q));
    const total = T.reduce((t, it) => t + it.s.reduce((u, [, b]) => u + (Array.isArray(b) ? b.length : 0), 0), 0), uv = T.reduce((t, it) => t + uvCount(it), 0);
    $('view').innerHTML = `<div class="card"><h3>🛠️ Panduan tindakan IGD</h3><div class="meta">${T.length} tindakan · langkah per poin · dosis + berapa kali. <span class="tag t-uv">⚠ oranye = belum dicocokkan (${uv} dari ${total} butir)</span> Selalu ikuti protokol RS & kompetensi Anda.</div></div>` +
      G.map(([g, gj]) => {const A = L.filter(it => it.g === g); return A.length ? `<div class="card"><h3>${esc(gj)}</h3>${A.map(it => `<details class="td-it" id="td-${it.id}"${buka === it.id || (q && L.length <= 3) ? ' open' : ''}><summary>${esc(it.n)}${uvCount(it) ? ` <span class="td-n">· ${uvCount(it)} ⚠</span>` : ''}</summary>${isi(it)}</details>`).join('')}</div>` : ''}).join('') +
      (L.length ? '' : '<div class="card">Tidak ditemukan. Coba kata lain.</div>');
    pasangCalc();
    document.querySelectorAll('.td-it').forEach(d => d.addEventListener('toggle', pasangCalc));
    if (buka) {const el = $('td-' + buka); if (el) setTimeout(() => el.scrollIntoView({behavior: 'smooth', block: 'start'}), 50)}
  }
  window.TINDAKAN = T;
  (window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
    id: 'tindakan', slot: 'tatalaksana', urut: 60, ikon: '🛠️', judul: 'Panduan tindakan terkait', buka: false,
    render: p => {
      const ids = []; PETA.forEach(([re, a]) => {if (re.test(p.n || '')) a.forEach(x => {if (!ids.includes(x)) ids.push(x)})});
      if (!ids.length) return '';
      return `<div class="meta">Ketuk untuk membuka langkah lengkap di tab Tindakan.</div><ul>${ids.map(id => {const it = T.find(t => t.id === id); return it ? `<li><a href="#tindakan" onclick="try{localStorage.setItem('${KEY}','${id}')}catch(e){}">${esc(it.n)}</a></li>` : ''}).join('')}</ul>`;
    }
  });
  function pasang() {
    const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    const D = window.DOKTERCU; if (!D) return;
    esc = D.esc || esc; D.R.tindakan = rTd;
    if (location.hash.slice(1) === 'tindakan') {D.st.t = 'tindakan'; D.render()}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
