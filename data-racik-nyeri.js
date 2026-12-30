/* Racikan puyer/kapsul NYERI (dewasa & anak) untuk Doktercu Jaga IGD.
   Berkas mandiri: mendaftar ke slot window.PUYER_EKSTRA di tab Puyer (lihat FORMAT-TAMBAHAN.md).
   Boleh dimuat sebelum atau sesudah app.js.
   Disusun 28 Des 2026. Setiap racikan memberi status:
     p = didukung pedoman/uji klinis,  s = dukungan terbatas/sebagian,  k = kebiasaan praktik, TIDAK dianjurkan.
   Setiap sumber bertanda v:1 bila sudah dibuka & dicocokkan; v:0 = belum terverifikasi.
   Dosis disamakan dengan tab Obat (data-obat.js) bila obatnya ada di sana. */
(function () {
'use strict';

/* ---------- Sumber (dibuka 28 Des 2026) ---------- */
const S = {
  steiner: ['Steiner TJ dkk. Aids to management of headache disorders in primary care, 2nd ed. (EHF & Lifting The Burden). J Headache Pain 2019;20:57', 1],
  bendtsen: ['Bendtsen L. Ulasan pedoman EFNS nyeri kepala tegang. Ther Adv Neurol Disord 2009 (PMC3002628)', 1],
  derry: ['Derry S dkk. Paracetamol ± antiemetik untuk migren akut dewasa. Cochrane CD008040 (2010)', 1],
  snnoop: ['Do TP dkk. Red and orange flags for secondary headaches: SNNOOP10. Neurology 2019;92:134–44', 1],
  neupsig: ['NeuPSIG/IASP: Soliman dkk. Lancet Neurol 2025;24:413–28 (ringkasan IASP, Sep 2026)', 1],
  niceNP: ['NICE CG173 Neuropathic pain in adults (rek. 1.1.8–1.1.14)', 1],
  gilron: ['Gilron I dkk. Nortriptilin + gabapentin, tunggal & kombinasi. Lancet 2009 (uji silang acak)', 1],
  amiSmPC: ['SmPC amitriptilin (emc UK, revisi 06/10/2026)', 1],
  gabaLbl: ['Label Neurontin/gabapentin (Pfizer, revisi 10/2021): titrasi PHN & tabel CrCl', 1],
  pregLbl: ['Label Lyrica/pregabalin (DailyMed): dosis PDN/PHN & tabel CrCl', 1],
  cbzLbl: ['Label Tegretol/karbamazepin (DailyMed, Jul 2026): neuralgia trigeminal, kotak peringatan HLA-B*1502', 1],
  fdaGaba: ['FDA Drug Safety Communication 19 Des 2019: gabapentinoid & depresi napas (via IHS)', 1],
  niceLBP: ['NICE NG59 Low back pain and sciatica (rek. 1.2.16–1.2.30, 2016/2020)', 1],
  acp: ['ACP 2017 (Qaseem dkk. Ann Intern Med 2017;166:514) via AFP 2017', 1],
  friedman: ['Friedman BW dkk. Diazepam tidak lebih baik dari plasebo bila ditambahkan naproksen pada NPB akut. Ann Emerg Med 2017;70:169', 1],
  precise: ['Mathieson S dkk. PRECISE: pregabalin untuk iskialgia akut & kronik. NEJM 2017;376:1111', 1],
  eperSG: ['Informasi produk Myonal 50 mg (HSA Singapura): 3 tab/hari dibagi 3 setelah makan', 1],
  eperRCT: ['Cabitza P dkk. Eperison vs tiokolkikosid pada NPB akut. Eur Rev Med Pharmacol Sci 2008;12:229', 1],
  ergot: ['Label ergotamin 1 mg + kafein 100 mg (Drugs.com, rev. 11/24)', 1],
  fdaCod: ['FDA Drug Safety Communication 20 Apr 2017: kodein & tramadol pada anak', 1],
  fdaNsaid: ['FDA 15 Okt 2020: hindari NSAID mulai usia kehamilan 20 minggu', 1],
  beers: ['AGS Beers Criteria 2023 (J Am Geriatr Soc 2023;71:2052) via AFP 2024', 1],
  cochB: ['Cochrane CD004573 (2008): vitamin B untuk neuropati perifer', 1],
  tgaB6: ['TGA Australia: vitamin B6 & neuropati perifer (aturan label 1 Mar 2023)', 1],
  crush: ['Daftar "Do not crush": ISMP 2016; Egyptian Drug Authority 2026', 1],
  fornas: ['Fornas 2026 (KMK HK.01.07/MENKES/1451/2026): sediaan & restriksi', 1],
  obat: ['Tab Obat aplikasi ini (data-obat.js: BNFc 2024–25, EMA 2013/2014)', 1],
  aan: ['AAN/AHS 2019 migren anak (ringkasan JAMA Neurol 2020;77:388): ibuprofen untuk nyeri', 1],
  msdHNP: ['MSD Manual Lumbar Disc Herniation (Okt 2026); Cauda Equina (Mar 2025) — kartu HNP aplikasi', 1],
  flunSmPC: ['SmPC flunarizin (kontraindikasi depresi & parkinsonisme)', 0],
  ppi: ['Gastroproteksi PPI saat NSAID pada risiko tinggi saluran cerna', 0],
  bukaKaps: ['Membuka kapsul gabapentin/pregabalin untuk dicampur (label: telan utuh; membuka tidak dibahas)', 0],
  eperGerus: ['Menggerus tablet salut gula eperison (tidak ada data)', 0],
  reye: ['Asetosal pada anak/remaja <16 th (sindrom Reye)', 0],
  pctHamil: ['Parasetamol sebagai analgetik pilihan saat hamil', 0]
};

/* ---------- Obat ---------- */
const O = {
  pct: {n: 'Parasetamol', tab: 500, sat: 'tab', fn: 1, maxD: 4000, catatan: 'maks 4 g/hari; 2–3 g bila gangguan hati, alkoholik, BB <50 kg (tab Obat)'},
  ibu: {n: 'Ibuprofen', tab: 400, tabs: [200, 400], sat: 'tab', fn: 1, maxD: 2400, catatan: 'maks 1,2 g/hari (resep s/d 2,4 g) (tab Obat)'},
  meto: {n: 'Metoklopramid', tab: 10, tabs: [5, 10], sat: 'tab', fn: 1, maxD: 30, catatan: '10 mg s/d 3x/hari, maks 5 hari (EMA 2013, tab Obat)'},
  dom: {n: 'Domperidon', tab: 10, sat: 'tab', fn: 1, maxD: 30, catatan: '10 mg maks 3x/hari, maks 7 hari (EMA 2014, tab Obat)'},
  ami: {n: 'Amitriptilin', tab: 25, sat: 'tab', fn: 1, maxD: 75, catatan: 'mulai 10–25 mg malam; dosis tunggal >75 mg tidak dianjurkan (SmPC)'},
  gaba: {n: 'Gabapentin', tab: 300, tabs: [100, 300], sat: 'kaps', fn: 1, maxD: 1800, catatan: 'PHN maks 1.800 mg/hari; sesuaikan CrCl (label)'},
  preg: {n: 'Pregabalin', tab: 75, tabs: [50, 75], sat: 'kaps', fn: 1, maxD: 300, catatan: 'PDN maks 300 mg/hari; PHN s/d 600 mg; sesuaikan CrCl (label)'},
  cbz: {n: 'Karbamazepin', tab: 200, sat: 'tab', fn: 1, maxD: 1200, catatan: 'maks 1.200 mg/hari (label)'},
  eper: {n: 'Eperison', tab: 50, sat: 'tab', fn: 0, maxD: 150, catatan: '150 mg/hari dibagi 3 setelah makan (label Myonal)'},
  dzp: {n: 'Diazepam', tab: 2, tabs: [2, 5], sat: 'tab', fn: 1, maxD: 0, catatan: 'benzodiazepin: ketergantungan, sedasi'},
  dik: {n: 'Natrium diklofenak', tab: 50, tabs: [25, 50], sat: 'tab', fn: 1, maxD: 150, catatan: 'Fornas: TABLET SALUT ENTERIK, tidak boleh digerus'},
  vitb: {n: 'Vitamin B1/B6/B12 (neurotropik)', tab: 0, sat: 'tab', fn: 1, maxD: 0, catatan: 'B6 dapat menyebabkan neuropati'},
  ergk: {n: 'Ergotamin 1 mg + kafein 100 mg', tab: 1, sat: 'tab', fn: 1, maxD: 0, catatan: 'maks 6 tab/serangan, 10 tab/minggu (label)'}
};

/* ---------- Racikan ----------
   u: 'd' dewasa | 'a' anak;  g: kelompok;  st: p/s/k;  b: 'pulv' | 'caps' | 'utuh'
   k: komponen [{o, mg (dewasa, per bungkus), pilih:[opsi mg], kg (anak mg/kg/kali), max1 (mg/kali), maxKgD (mg/kg/hari)}]
   fr: kali per hari maksimal (cek dosis harian);  N: jumlah bawaan;  S: aturan pakai */
const R = [
 /* ===== DEWASA: Nyeri kepala tegang ===== */
 {id: 'tth-ibu', u: 'd', g: 'tth', st: 'p', b: 'utuh', t: 'Ibuprofen 400 mg tunggal (serangan)',
  k: [{o: 'ibu', mg: 400}], fr: 3, N: 10, S: 'prn 1 tab bila nyeri, sesudah makan, maks 3x/hari',
  why: 'Pilihan pertama TTH episodik: ibuprofen 400–800 mg. Tidak perlu diracik; tablet utuh lebih tepat dosis.',
  src: ['steiner', 'bendtsen', 'obat'], w: ['nsaid', 'moh']},
 {id: 'tth-pct', u: 'd', g: 'tth', st: 'p', b: 'utuh', t: 'Parasetamol 1.000 mg (bila NSAID kontraindikasi)',
  k: [{o: 'pct', mg: 1000}], fr: 4, N: 10, S: 'prn 2 tab bila nyeri, jarak ≥4–6 jam, maks 4x/hari',
  why: 'Efikasi lebih rendah dari NSAID; dipakai bila NSAID kontraindikasi (hamil ≥20 mgg, gangguan ginjal, riwayat perdarahan lambung).',
  src: ['steiner', 'obat'], w: ['pct', 'moh']},
 {id: 'tth-kebiasaan', u: 'd', g: 'tth', st: 'k', b: 'pulv', t: 'Kebiasaan: parasetamol + diazepam (± CTM) puyer',
  k: [{o: 'pct', mg: 500}, {o: 'dzp', mg: 2}], fr: 3, N: 10, S: '3 dd pulv I',
  why: 'Relaksan otot tidak terbukti efektif untuk TTH episodik dan pedoman tidak memasukkan benzodiazepin. Diazepam menambah sedasi dan risiko ketergantungan. Ganti dengan ibuprofen tunggal; bila TTH sering/kronik, pertimbangkan amitriptilin dosis rendah.',
  ganti: ['tth-ibu', 'ami-low'], src: ['bendtsen', 'steiner'], w: ['benzo', 'sedasi', 'moh']},

 /* ===== DEWASA: Migren ===== */
 {id: 'mig-pct-meto', u: 'd', g: 'mig', st: 'p', b: 'pulv', t: 'Parasetamol 1.000 mg + metoklopramid 10 mg (per serangan)',
  k: [{o: 'pct', mg: 1000}, {o: 'meto', mg: 10}], fr: 3, N: 6, S: '1 bungkus saat serangan; boleh ulang setelah ≥4–6 jam; maks 3 bungkus/hari, maks 5 hari berturut-turut',
  why: 'Cochrane: parasetamol 1.000 mg + metoklopramid 10 mg setara sumatriptan 100 mg oral untuk jangka pendek. Puyer berisi 2 tab parasetamol cukup besar; bila pasien mampu menelan, tablet terpisah yang diminum bersamaan sama efektifnya.',
  src: ['derry', 'steiner', 'obat'], w: ['pct', 'meto', 'moh']},
 {id: 'mig-ibu-dom', u: 'd', g: 'mig', st: 'p', b: 'pulv', t: 'Ibuprofen 400 mg + domperidon 10 mg (per serangan)',
  k: [{o: 'ibu', mg: 400, pilih: [400, 800]}, {o: 'dom', mg: 10}], fr: 3, N: 6, S: '1 bungkus saat serangan, sesudah makan; maks 3 bungkus/hari',
  why: 'Langkah pertama migren: NSAID (ibuprofen 400–800 mg) + antiemetik prokinetik (domperidon 10 mg) yang juga membantu penyerapan. Bila memilih ibuprofen 800 mg, maks 2.400 mg/hari hanya dengan resep dan jangka pendek.',
  src: ['steiner', 'obat'], w: ['nsaid', 'dom', 'moh']},
 {id: 'mig-ergot', u: 'd', g: 'mig', st: 'k', b: 'utuh', t: 'Ergotamin + kafein (Fornas): tidak untuk rutin',
  k: [{o: 'ergk', mg: 1}], fr: 0, N: 0, S: '2 tab awal serangan, lalu 1 tab tiap ½ jam bila perlu; maks 6 tab/serangan dan 10 tab/minggu',
  why: 'Pedoman EHF 2019: ergotamin tidak lagi dianjurkan untuk penggunaan rutin. Kontraindikasi: hamil, PJK, penyakit vaskular perifer, hipertensi, gangguan hati/ginjal, sepsis, dan bersama penghambat CYP3A4 kuat (makrolid seperti klaritromisin/eritromisin, antivirus protease) karena iskemia berat. Ada laporan ketergantungan dan nyeri kepala rebound.',
  ganti: ['mig-pct-meto', 'mig-ibu-dom'], src: ['steiner', 'ergot', 'fornas'], w: ['ergot', 'moh']},
 {id: 'mig-opioid', u: 'd', g: 'mig', st: 'k', b: 'utuh', t: 'Kebiasaan: tramadol/kodein untuk nyeri kepala',
  k: [], fr: 0, N: 0, S: '',
  why: 'Opioid (termasuk kodein) dan barbiturat dinyatakan TIDAK dianjurkan untuk migren dan TTH. Risiko ketergantungan dan medication-overuse headache lebih cepat (≥10 hari/bulan sudah cukup). Kodein di Fornas pun hanya untuk nyeri kanker di FKRTL.',
  ganti: ['mig-pct-meto', 'mig-ibu-dom'], src: ['steiner', 'fornas'], w: ['opioid', 'serotonin', 'moh']},
 {id: 'mig-flun', u: 'd', g: 'mig', st: 'p', b: 'utuh', t: 'Profilaksis (dari poli): flunarizin 5–10 mg malam',
  k: [], fr: 0, N: 0, S: 'Flunarizin 5–10 mg 1x/hari malam (tidak ada di Fornas 2026)',
  why: 'Profilaksis dipertimbangkan bila serangan sering/berat; umumnya dimulai di poli Sp.N, bukan dari IGD. Pilihan pedoman: propranolol, metoprolol, bisoprolol, amitriptilin 10–100 mg malam, topiramat 50 mg 2x, kandesartan 16 mg, flunarizin 5–10 mg. Valproat: hindari pada perempuan usia subur. Kontraindikasi flunarizin (depresi, parkinsonisme) belum dicocokkan ke SmPC.',
  src: ['steiner', 'flunSmPC', 'fornas'], w: []},

 /* ===== DEWASA: Neuropatik ===== */
 {id: 'ami-low', u: 'd', g: 'neu', st: 'p', b: 'pulv', t: 'Amitriptilin dosis rendah malam (puyer pemecah tablet)',
  k: [{o: 'ami', mg: 10, pilih: [10, 12.5, 25]}], fr: 1, N: 14, S: '1 dd pulv I malam hari (2 jam sebelum tidur)',
  why: 'Racikan yang paling masuk akal: tablet Fornas hanya 25 mg, sedangkan dosis awal 10 mg. Indikasi: nyeri neuropatik (lini pertama NeuPSIG/NICE), profilaksis TTH kronik dan migren. Naikkan 10–25 mg tiap 3–7 hari (TTH: tiap 1–2 minggu) sampai 25–75 mg; efek analgesik baru terasa 2–4 minggu. Lansia/penyakit jantung: mulai 10 mg.',
  src: ['amiSmPC', 'neupsig', 'niceNP', 'steiner', 'fornas'], w: ['ami', 'sedasi', 'serotonin', 'lansia']},
 {id: 'gaba', u: 'd', g: 'neu', st: 'p', b: 'utuh', t: 'Gabapentin titrasi (kapsul utuh)',
  k: [{o: 'gaba', mg: 300}], fr: 3, N: 21, S: 'Hari 1: 1x300 mg malam; hari 2: 2x300 mg; hari 3: 3x300 mg; naikkan bila perlu s/d maks 1.800 mg/hari (PHN)',
  why: 'Lini pertama nyeri neuropatik. Tidak perlu diracik: kapsul 100 mg tersedia untuk dosis kecil (lansia/CrCl rendah). Fornas: hanya neuralgia pascaherpes atau neuropati diabetik. Dosis menurut CrCl: ≥60 → 900–3.600 mg/hari dibagi 3; 30–59 → 400–1.400 dibagi 2; 15–29 → 200–700 1x; <15 → 100–300 1x.',
  src: ['gabaLbl', 'neupsig', 'niceNP', 'fornas'], w: ['gaba', 'sedasi', 'ginjal']},
 {id: 'preg', u: 'd', g: 'neu', st: 'p', b: 'utuh', t: 'Pregabalin 75 mg 2x (kapsul utuh)',
  k: [{o: 'preg', mg: 75}], fr: 2, N: 14, S: '2 dd kaps I (150 mg/hari); dapat dinaikkan ke 300 mg/hari dalam 1 minggu',
  why: 'Lini pertama nyeri neuropatik. PDN maks 300 mg/hari; PHN boleh 600 mg/hari bila 2–4 minggu dengan 300 mg belum cukup. CrCl 30–60: dosis harian separuh; 15–30: 25–150 mg/hari; <15: 25–75 mg 1x. Fornas: hanya PHN atau PDN.',
  src: ['pregLbl', 'neupsig', 'fornas'], w: ['gaba', 'sedasi', 'ginjal']},
 {id: 'neu-kombi', u: 'd', g: 'neu', st: 's', b: 'caps', t: 'Kapsul malam: amitriptilin + gabapentin (respons sebagian)',
  k: [{o: 'ami', mg: 10, pilih: [10, 12.5, 25]}, {o: 'gaba', mg: 100, pilih: [100, 300]}], fr: 1, N: 14, S: '1 dd caps I malam hari',
  why: 'NeuPSIG 2025: bukti belum cukup untuk merekomendasikan kombinasi tertentu, tetapi obat kedua boleh ditambahkan dengan hati-hati bila respons obat pertama hanya sebagian. Uji acak Gilron 2009 menunjukkan kombinasi trisiklik (nortriptilin, bukan amitriptilin) + gabapentin lebih baik dari masing-masing. Gabapentin tetap perlu dosis siang bila target >300 mg/hari, jadi racikan ini hanya dosis malam. Membuka kapsul gabapentin untuk diracik belum terverifikasi (label: telan utuh).',
  src: ['neupsig', 'gilron', 'amiSmPC', 'gabaLbl', 'bukaKaps'], w: ['ami', 'gaba', 'sedasi', 'serotonin', 'lansia', 'ginjal']},
 {id: 'neu-vitb', u: 'd', g: 'neu', st: 'k', b: 'caps', t: 'Kebiasaan: + vitamin B1/B6/B12 atau mekobalamin, ± diazepam',
  k: [], fr: 0, N: 0, S: '',
  why: 'Cochrane 2008: bukti tidak cukup untuk menilai manfaat atau bahaya vitamin B pada neuropati (kecuali ada defisiensi, misalnya B12 pada metformin/vegetarian, B1 pada alkoholik). Vitamin B6 sendiri dapat MENYEBABKAN neuropati, bahkan <50 mg/hari, terutama bila pasien juga minum suplemen lain. Diazepam tidak termasuk terapi nyeri neuropatik. Mekobalamin tidak ada di Fornas 2026.',
  ganti: ['ami-low', 'gaba', 'preg'], src: ['cochB', 'tgaB6', 'neupsig', 'fornas'], w: ['vitb', 'benzo']},

 /* ===== DEWASA: Neuralgia trigeminal ===== */
 {id: 'tn-cbz', u: 'd', g: 'tn', st: 'p', b: 'pulv', t: 'Karbamazepin 100 mg 2x (puyer ½ tablet)',
  k: [{o: 'cbz', mg: 100, pilih: [100, 200]}], fr: 2, N: 14, S: '2 dd pulv I (hari 1: 2x100 mg); naik ≤200 mg/hari bertahap sesuai nyeri',
  why: 'Pilihan pertama neuralgia trigeminal (Fornas: indikasi ini saja). Pemeliharaan umumnya 400–800 mg/hari, maks 1.200 mg/hari; coba turunkan tiap 3 bulan. Hanya tablet biasa yang boleh digerus; tablet CR/XR tidak boleh.',
  src: ['cbzLbl', 'niceNP', 'fornas', 'crush'], w: ['cbz']},

 /* ===== DEWASA: Nyeri punggung bawah akut ===== */
 {id: 'lbp-nsaid', u: 'd', g: 'lbp', st: 'p', b: 'utuh', t: 'Ibuprofen 400 mg 3x sesudah makan (singkat)',
  k: [{o: 'ibu', mg: 400}], fr: 3, N: 15, S: '3 dd tab I pc, 3–5 hari',
  why: 'NICE/ACP: NSAID oral dosis efektif terendah, sesingkat mungkin; utamakan tetap aktif dan kompres hangat. Parasetamol saja TIDAK dianjurkan (tidak efektif untuk NPB). Bila Na-diklofenak dipakai: berikan tablet utuh (salut enterik).',
  src: ['niceLBP', 'acp', 'obat', 'ppi'], w: ['nsaid']},
 {id: 'lbp-eper', u: 'd', g: 'lbp', st: 's', b: 'utuh', t: 'Tambahan relaksan otot: eperison 50 mg 3x (non-Fornas)',
  k: [{o: 'eper', mg: 50}], fr: 3, N: 15, S: '3 dd tab I pc, maks ±1 minggu',
  why: 'ACP 2017: relaksan otot memberi perbaikan nyeri jangka pendek (bukti sedang; data terutama relaksan otot lain, bukan eperison). Eperison: uji acak kecil (Cabitza 2008, memakai 100 mg 3x) setara tiokolkikosid. Dosis label 150 mg/hari dibagi 3. Tablet salut gula; data menggerus tidak ada, berikan utuh.',
  src: ['acp', 'eperSG', 'eperRCT', 'eperGerus', 'fornas'], w: ['sedasi']},
 {id: 'lbp-kebiasaan', u: 'd', g: 'lbp', st: 'k', b: 'pulv', t: 'Kebiasaan: Na-diklofenak + eperison + diazepam (puyer)',
  k: [{o: 'dik', mg: 50}, {o: 'eper', mg: 50}, {o: 'dzp', mg: 2}], fr: 3, N: 10, S: '3 dd pulv I',
  why: 'Tiga masalah: (1) Na-diklofenak di Fornas adalah TABLET SALUT ENTERIK, digerus = lapisan rusak dan iritasi lambung naik; (2) diazepam tidak lebih baik dari plasebo bila ditambahkan NSAID pada NPB akut (uji acak IGD, Friedman 2017), dan NICE tidak menganjurkan benzodiazepin; (3) sedasi bertumpuk dengan relaksan otot. Ganti dengan NSAID tablet utuh ± eperison tablet utuh.',
  ganti: ['lbp-nsaid', 'lbp-eper'], src: ['fornas', 'crush', 'friedman', 'niceLBP'], w: ['crush', 'benzo', 'sedasi', 'nsaid']},

 /* ===== DEWASA: Radikular / iskialgia ===== */
 {id: 'rad-nsaid', u: 'd', g: 'rad', st: 's', b: 'utuh', t: 'NSAID singkat untuk iskialgia',
  k: [{o: 'ibu', mg: 400}], fr: 3, N: 15, S: '3 dd tab I pc, sesingkat mungkin',
  why: 'NICE NG59: manfaat NSAID pada iskialgia terbatas; bila dipakai, dosis terendah dan tersingkat. ±85% HNP membaik tanpa operasi dalam 6 minggu (kartu HNP). Cari red flags kauda ekuina lebih dulu.',
  src: ['niceLBP', 'msdHNP'], w: ['nsaid']},
 {id: 'rad-gaba', u: 'd', g: 'rad', st: 'k', b: 'caps', t: 'Kebiasaan: gabapentin/pregabalin + vitamin B + steroid untuk HNP',
  k: [], fr: 0, N: 0, S: '',
  why: 'NICE NG59 (2020): JANGAN beri gabapentinoid, antiepilepsi lain, kortikosteroid oral, atau benzodiazepin untuk iskialgia; jangan opioid untuk iskialgia kronik. Uji PRECISE (NEJM 2017): pregabalin tidak lebih baik dari plasebo pada minggu 8 maupun 52, efek samping lebih banyak (pusing). Bila nyeri neuropatik menetap >6 minggu, konsul Sp.N.',
  ganti: ['rad-nsaid'], src: ['niceLBP', 'precise', 'cochB'], w: ['gaba', 'vitb']},

 /* ===== ANAK ===== */
 {id: 'a-ibu', u: 'a', g: 'akep', st: 'p', b: 'pulv', t: 'Puyer ibuprofen per BB (nyeri kepala/TTH/migren)',
  k: [{o: 'ibu', kg: 10, max1: 400, maxKgD: 30, tabs: [200, 400]}], fr: 3, N: 6, S: 'prn 1 bungkus bila nyeri, sesudah makan, jarak 6–8 jam, maks 3x/hari',
  why: 'Ibuprofen adalah obat pilihan nyeri kepala anak (AAN 2019; EHF 2019). Usia >3 bulan. Utamakan SIRUP (Fornas: 100 mg/5 mL dan 200 mg/5 mL); puyer bila sirup tidak ada. Dosis 10 mg/kg/kali masih dalam rentang tab Obat (5–10 mg/kg, maks 400 mg/kali, 30 mg/kg/hari). Tablet ibuprofen pahit bila digerus.',
  src: ['aan', 'steiner', 'obat', 'crush'], w: ['nsaidA', 'mohA']},
 {id: 'a-pct', u: 'a', g: 'akep', st: 'p', b: 'pulv', t: 'Puyer parasetamol per BB',
  k: [{o: 'pct', kg: 15, max1: 1000, maxKgD: 60, tabs: [500]}], fr: 4, N: 8, S: 'prn 1 bungkus bila nyeri, jarak 4–6 jam, maks 4x/hari',
  why: 'Parasetamol juga punya bukti untuk nyeri kepala anak (AAN 2019). Utamakan sirup/drops (Fornas: sirup 120 mg/5 mL, drops 100 mg/mL). 15 mg/kg/kali = batas atas tab Obat (10–15 mg/kg, maks 60 mg/kg/hari).',
  src: ['aan', 'obat'], w: ['pctA', 'mohA']},
 {id: 'a-larang', u: 'a', g: 'akep', st: 'k', b: 'utuh', t: 'Jangan untuk anak: kodein/tramadol, asetosal, kombinasi + sedatif',
  k: [], fr: 0, N: 0, S: '',
  why: 'Kodein dan tramadol: kontraindikasi <12 th; tramadol kontraindikasi <18 th pascatonsilektomi; hindari pada remaja obesitas/OSA/penyakit paru berat (FDA 2017). Asetosal: pedoman EHF hanya untuk dewasa (risiko sindrom Reye <16 th: belum dicocokkan). Domperidon: EMA tidak lagi menganjurkan <12 th/<35 kg; metoklopramid hanya lini kedua ≥1 th (tab Obat). Jangan mencampur antihistamin sedatif atau diazepam ke puyer nyeri. Bila langkah pertama gagal: konsul Sp.A/Sp.N.',
  src: ['fdaCod', 'steiner', 'reye', 'obat'], w: []},
 {id: 'a-neu', u: 'a', g: 'aneu', st: 'k', b: 'utuh', t: 'Nyeri neuropatik anak: tidak ada racikan IGD',
  k: [], fr: 0, N: 0, S: '',
  why: 'Amitriptilin untuk nyeri/nyeri kepala tidak diindikasikan <18 th (SmPC); gabapentin/pregabalin untuk nyeri anak juga di luar label. Atasi nyeri akut dengan parasetamol/ibuprofen per BB dan konsul Sp.A (Sp.N anak bila ada).',
  src: ['amiSmPC', 'obat'], w: []}
];

const G = {
  d: [['tth', 'Nyeri kepala tegang (TTH)'], ['mig', 'Migren'], ['neu', 'Nyeri neuropatik (PDN, PHN)'], ['tn', 'Neuralgia trigeminal'], ['lbp', 'Nyeri punggung bawah akut'], ['rad', 'Iskialgia / HNP (radikular)']],
  a: [['akep', 'Nyeri kepala anak'], ['aneu', 'Nyeri neuropatik anak']]
};
const KEPALA = ['tth', 'mig', 'akep'], PUNGGUNG = ['lbp', 'rad'];

/* ---------- Peringatan keamanan (kode w) ---------- */
const W = {
  moh: ['Medication-overuse headache', 'Batasi: analgetik sederhana <15 hari/bulan; triptan, ergotamin, opioid, atau analgetik kombinasi <10 hari/bulan. Tulis jumlah kecil dan catat frekuensi pemakaian.', 'steiner'],
  mohA: ['Medication-overuse headache', 'Ajarkan orang tua: obat nyeri kepala tidak lebih dari 2–3 hari/minggu; bila sering, konsul Sp.A/Sp.N untuk profilaksis.', 'aan'],
  pct: ['Parasetamol ganda', 'Tanyakan obat warung/kombinasi yang juga berisi parasetamol. Total maks 4 g/hari; 2–3 g bila gangguan hati, alkoholik, BB <50 kg.', 'obat'],
  pctA: ['Parasetamol ganda', 'Pastikan anak tidak juga minum sirup demam berisi parasetamol. Maks 60 mg/kg/hari.', 'obat'],
  nsaid: ['NSAID', 'Jangan dobel NSAID (ibuprofen + asam mefenamat/diklofenak/ketorolak). Hindari pada gangguan ginjal, dehidrasi, riwayat ulkus/perdarahan saluran cerna, gagal jantung, curiga DBD, asma sensitif NSAID. Hamil: hindari mulai 20 minggu, terutama ≥30 minggu. Gastroproteksi PPI pada risiko tinggi: belum dicocokkan.', 'fdaNsaid'],
  nsaidA: ['NSAID anak', 'Hindari pada dehidrasi (muntah-diare), curiga DBD, gangguan ginjal, asma sensitif NSAID. Usia >3 bulan.', 'obat'],
  meto: ['Metoklopramid', 'Maks 30 mg/hari dan 5 hari (risiko distonia/ekstrapiramidal, terutama dewasa muda). Hindari bersama antipsikotik.', 'obat'],
  dom: ['Domperidon', 'Maks 30 mg/hari dan 7 hari; risiko aritmia/QT, hindari pada penyakit jantung atau obat pemanjang QT.', 'obat'],
  ami: ['Amitriptilin', 'Kontraindikasi: infark miokard baru, blok jantung/aritmia, insufisiensi koroner, penyakit hati berat, bersama MAOI. Antikolinergik kuat (Beers 2023): mulut kering, retensi urin, konstipasi, bingung, jatuh pada lansia. Overdosis (≥750 mg) dapat fatal: berikan jumlah kecil pada pasien depresi/risiko bunuh diri.', 'amiSmPC'],
  gaba: ['Gabapentin/pregabalin', 'Depresi napas bila bersama opioid, benzodiazepin, antihistamin sedatif, atau pada lansia dan penyakit paru: mulai dosis terendah. Ada risiko penyalahgunaan/ketergantungan; hentikan dengan tapering.', 'fdaGaba'],
  ginjal: ['Fungsi ginjal', 'Gabapentin dan pregabalin dikeluarkan ginjal: hitung CrCl lalu pakai tabel dosis (lihat penjelasan racikan).', 'gabaLbl'],
  sedasi: ['Sedasi bertumpuk', 'Jangan menumpuk amitriptilin + gabapentinoid + benzodiazepin + opioid + CTM/relaksan otot. Beers 2023: hindari ≥3 obat SSP sekaligus pada lansia. Pesan: jangan menyetir/kerja di ketinggian sampai tahu efeknya.', 'beers'],
  serotonin: ['Risiko serotonin', 'Tramadol + amitriptilin menaikkan risiko kejang dan sindrom serotonin (dan kadar tramadol naik). Hati-hati juga dengan SSRI/SNRI (fluoksetin, paroksetin, duloksetin).', 'amiSmPC'],
  lansia: ['Lansia', 'Mulai amitriptilin 10 mg; dosis >75 mg hati-hati. Pertimbangkan gabapentinoid dosis rendah sesuai CrCl atau terapi topikal.', 'amiSmPC'],
  benzo: ['Benzodiazepin', 'Diazepam: ketergantungan, jatuh pada lansia, depresi napas bila bersama opioid/gabapentinoid. Tidak terbukti menambah efek analgetik pada NPB akut.', 'friedman'],
  opioid: ['Opioid', 'Kodein/tramadol: ketergantungan, MOH, mual; tramadol menurunkan ambang kejang. Kontraindikasi <12 th.', 'fdaCod'],
  ergot: ['Ergotamin', 'Kontraindikasi hamil, PJK, hipertensi, penyakit vaskular perifer, gangguan hati/ginjal, sepsis, bersama makrolid/penghambat CYP3A4 kuat. Maks 6 tab/serangan, 10 tab/minggu.', 'ergot'],
  cbz: ['Karbamazepin', 'Risiko SJS/TEN ±10x lebih tinggi pada sebagian populasi Asia: skrining HLA-B*1502 bila tersedia. Periksa darah lengkap awal (anemia aplastik/agranulositosis), natrium, fungsi hati. Banyak interaksi (CYP3A4): makrolid/azol menaikkan kadar; menurunkan efek kontrasepsi hormonal, warfarin, DOAC. Hamil: risiko malformasi.', 'cbzLbl'],
  vitb: ['Vitamin B6', 'B6 dapat menyebabkan neuropati perifer, termasuk <50 mg/hari, terutama bila dijumlah dari beberapa produk. Hentikan bila kesemutan/baal bertambah.', 'tgaB6'],
  crush: ['Jangan digerus', 'Tablet salut enterik (Na-diklofenak Fornas, asetosal salut enterik), lepas lambat (valproat lepas lambat, karbamazepin CR, tramadol SR, gabapentin ER), kapsul pelet (duloksetin, omeprazol, lansoprazol) tidak boleh digerus/dipuyerkan.', 'crush']
};
const UMUM = [
  ['Kehamilan', 'NSAID: hindari mulai 20 minggu (FDA 2020). Ergotamin, valproat, topiramat: kontraindikasi. Karbamazepin: risiko malformasi. Parasetamol umumnya dipilih (belum dicocokkan).', ['fdaNsaid', 'ergot', 'steiner', 'cbzLbl', 'pctHamil']],
  ['Jangan digerus', W.crush[1], ['crush', 'fornas']],
  ['Sedasi & ketergantungan', 'Diazepam, kodein, tramadol, ergotamin, gabapentinoid: semua berpotensi ketergantungan/penyalahgunaan. Jangan menumpuk obat sedatif dalam satu racikan.', ['fdaGaba', 'ergot', 'fdaCod', 'neupsig']],
  ['Ginjal, hati, lambung', 'Ginjal: hindari NSAID, sesuaikan gabapentin/pregabalin dengan CrCl. Hati: parasetamol maks 2–3 g/hari; hindari amitriptilin pada penyakit hati berat. Lambung: NSAID hindari pada riwayat ulkus/perdarahan.', ['gabaLbl', 'pregLbl', 'obat', 'amiSmPC']]
];

/* ---------- Tanda bahaya ---------- */
const RF_KEPALA = ['Gejala sistemik, termasuk demam', 'Riwayat keganasan', 'Defisit neurologis atau penurunan kesadaran', 'Onset mendadak (thunderclap)', 'Usia tua: onset baru >50–65 th', 'Pola berubah atau nyeri kepala baru', 'Posisional (memberat berdiri/berbaring)', 'Dipicu bersin, batuk, atau olahraga', 'Papiledema', 'Progresif atau tidak khas', 'Hamil atau masa nifas', 'Mata nyeri dengan gejala otonom', 'Pascatrauma kepala', 'Gangguan imun (mis. HIV)', 'Penggunaan analgetik berlebih atau obat baru saat onset'];
const RF_PUNGGUNG = ['Retensi/inkontinensia urin atau feses, saddle anesthesia (kauda ekuina: MRI & konsul bedah SEGERA)', 'Kelemahan progresif atau bilateral', 'Demam, riwayat kanker, BB turun, nyeri malam', 'Trauma, osteoporosis/steroid jangka panjang', 'Usia >50 th dengan nyeri onset baru'];

/* ---------- Util ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const f = (x, d) => (Math.round(x * Math.pow(10, d || 1)) / Math.pow(10, d || 1)).toLocaleString('id-ID');
const frac = x => {const w = Math.floor(x + 1e-9), r = Math.round((x - w) * 4); const q = ['', '¼', '½', '¾'][r] || ''; return (w ? w : (q ? '' : '0')) + q;};
const roman = n => {let s = '', m = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; for (const [v, r] of m) while (n >= v) {s += r; n -= v} return s;};
const KEY = 'racikNyeri';
const load = () => {try {return JSON.parse(localStorage.getItem(KEY)) || {}} catch (e) {return {}}};
const save = s => {try {localStorage.setItem(KEY, JSON.stringify(s))} catch (e) {}};
const ST = {p: ['Didukung pedoman', 'background:#1f7a4d'], s: ['Dukungan terbatas', 'background:#f4a34b;color:#1b1111'], k: ['Kebiasaan, tidak dianjurkan', 'background:var(--red)']};
const badge = st => `<span class="tag" style="${ST[st][1]}">${ST[st][0]}</span>`;
const vtag = id => S[id] && S[id][1] ? '<span class="tag t-ok">✓</span>' : '<span class="tag t-uv">belum terverifikasi</span>';
const srcList = ids => `<ul style="margin:4px 0 0;padding-left:18px">${ids.map(i => `<li class="meta">${esc(S[i][0])} ${vtag(i)}</li>`).join('')}</ul>`;

/* ---------- Hitung ---------- */
function hitung(r, st, bb) {
  const N = Math.max(1, Math.round(st.N || r.N || 10));
  const rows = r.k.map((c, i) => {
    const o = O[c.o];
    let mg, cap = false, ket = '';
    if (r.u === 'a') {
      if (!bb) return null;
      mg = c.kg * bb;
      if (c.max1 && mg > c.max1) {mg = c.max1; cap = true; ket = 'maks ' + f(c.max1, 0) + ' mg/kali'}
      const capD = Math.min(c.maxKgD * bb, o.maxD || 1e9);
      if (mg * r.fr > capD) {mg = capD / r.fr; cap = true; ket = 'dibatasi dosis harian'}
    } else {
      mg = (st.mg && st.mg[i]) || c.mg;
    }
    const tabs = (c.tabs || o.tabs || [o.tab]).slice().sort((a, b) => a - b);
    let tb, total, real, exact = mg * N / (tabs[0] || 1);
    if (r.u === 'a') {
      tb = tabs.slice().reverse().find(t => t <= mg) || tabs[0];
      total = Math.round(mg * N / tb * 4) / 4;
      const capD = Math.min(c.maxKgD * bb, o.maxD || 1e9);
      if (total * tb / N * r.fr > capD + 1e-9) total = Math.floor(mg * N / tb * 4) / 4;
      if (total < 0.25) total = 0.25;
      real = total * tb / N; exact = total;
    } else {
      tb = o.tabs ? (o.tabs.slice().reverse().find(t => mg % t === 0) || o.tabs[0]) : o.tab;
      exact = mg * N / tb; total = Math.ceil(exact - 1e-9); real = mg;
    }
    const daily = (r.u === 'a' ? real : mg) * (r.fr || 1);
    const over = o.maxD && daily > o.maxD + 1e-9;
    return {c, o, mg, tb, total, exact, real, cap, ket, daily, over};
  });
  return {N, rows};
}

function rxText(r, h) {
  if (!h.rows.length || h.rows.some(x => !x)) return '';
  const bentuk = r.b === 'caps' ? 'caps.' : 'pulv.';
  if (r.b === 'utuh') {
    const x = h.rows[0];
    const per = x.mg / x.tb, nTab = Math.ceil(per * h.N);
    return `R/ ${x.o.n} ${x.o.sat} ${f(x.tb, 1)} mg no. ${roman(nTab)} (${nTab})\n   S ${r.S}`;
  }
  const lines = h.rows.map(x => {
    const per = x.real / x.tb, q = Math.abs(per * 4 - Math.round(per * 4)) < 1e-6;
    const tq = Math.abs(x.exact * 4 - Math.round(x.exact * 4)) < 1e-6;
    return `${x.o.n} ${f(x.real, 1)} mg${q ? `  (${frac(per)} ${x.o.sat} ${f(x.tb, 1)} mg)` : `  (total ${tq ? frac(x.exact) : f(x.exact, 2)} ${x.o.sat} ${f(x.tb, 1)} mg dibagi ${h.N})`}`;
  });
  return `R/ ${lines.join('\n   ')}\n   m.f. ${bentuk} dtd no. ${roman(h.N)} (${h.N})\n   S ${r.S}`;
}

/* ---------- Tampilan ---------- */
function render(el, bb) {
  const st = load();
  st.u = st.u || 'd';
  if (!G[st.u].some(g => g[0] === st.g)) st.g = G[st.u][0][0];
  const list = R.filter(r => r.u === st.u && r.g === st.g);
  if (!list.some(r => r.id === st.r)) st.r = list[0].id;
  save(st);
  el.innerHTML = `<h3>Racikan nyeri (puyer / kapsul)</h3>
   <div class="meta">Per jenis nyeri, dewasa dan anak. Label hijau = didukung pedoman, oranye = dukungan terbatas, merah = kebiasaan praktik yang tidak dianjurkan (ditampilkan beserta alasannya, tanpa tombol salin). Banyak pilihan terbaik justru tablet utuh, bukan racikan.</div>
   <div class="f" style="display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:8px">
    <div><label for="rnU">Pasien</label><select id="rnU"><option value="d"${st.u === 'd' ? ' selected' : ''}>Dewasa</option><option value="a"${st.u === 'a' ? ' selected' : ''}>Anak</option></select></div>
    <div><label for="rnG">Jenis nyeri</label><select id="rnG">${G[st.u].map(g => `<option value="${g[0]}"${g[0] === st.g ? ' selected' : ''}>${esc(g[1])}</option>`).join('')}</select></div>
   </div>
   <div id="rnRF"></div>
   <div id="rnList" style="margin-top:8px">${list.map(r => `<label class="pr"><input type="radio" name="rnR" value="${r.id}"${r.id === st.r ? ' checked' : ''}><span style="flex:1"><b>${esc(r.t)}</b> ${badge(r.st)}</span></label>`).join('')}</div>
   <div id="rnOut"></div>
   <details style="margin-top:10px"><summary><b>⚠️ Keamanan umum racikan nyeri</b></summary><div class="sec"><ul>${UMUM.map(u => `<li><b>${esc(u[0])}:</b> ${esc(u[1])}<br>${u[2].map(i => `<span class="meta">${esc(S[i][0].split(':')[0].split('(')[0].trim())}</span> ${vtag(i)}`).join(' · ')}</li>`).join('')}</ul></div></details>`;
  const rf = KEPALA.includes(st.g) ? ['Cari dulu tanda bahaya nyeri kepala sekunder (SNNOOP10)', RF_KEPALA, 'snnoop', 'Bila ada: jangan pulangkan dengan racikan; periksa (CT/LP/lab sesuai curiga) dan konsul Sp.N.']
    : PUNGGUNG.includes(st.g) ? ['Cari dulu tanda bahaya nyeri punggung', RF_PUNGGUNG, 'msdHNP', 'Bila ada: MRI dan konsul Sp.BS/Sp.OT (kauda ekuina: segera).'] : null;
  el.querySelector('#rnRF').innerHTML = rf ? `<div class="ver" style="margin-top:8px"><b>🚩 ${esc(rf[0])}</b> ${vtag(rf[2])}<ul style="margin:4px 0 0;padding-left:18px">${rf[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul><div style="margin-top:4px">${esc(rf[3])}</div><div class="meta">${esc(S[rf[2]][0])}</div></div>` : '';
  el.querySelector('#rnU').onchange = e => {const s = load(); s.u = e.target.value; s.g = ''; s.r = ''; save(s); render(el, bb)};
  el.querySelector('#rnG').onchange = e => {const s = load(); s.g = e.target.value; s.r = ''; save(s); render(el, bb)};
  el.querySelectorAll('input[name=rnR]').forEach(x => x.onchange = () => {const s = load(); s.r = x.value; save(s); out(el, bb)});
  out(el, bb);
}

function out(el, bb) {
  const st = load(), r = R.find(x => x.id === st.r); if (!r) return;
  const rs = (st.per || {})[r.id] || {};
  const box = el.querySelector('#rnOut');
  let calc = '';
  if (r.k.length && r.st === 'k') calc = '<div class="meta" style="color:var(--red)">Dosis racikan kebiasaan ini tidak ditampilkan (belum terverifikasi & tidak dianjurkan). Lihat pengganti di bawah.</div>';
  else if (r.k.length) {
    const h = hitung(r, rs, bb);
    if (r.u === 'a' && !bb) calc = '<div class="out">Isi berat badan di atas dulu.</div>';
    else {
      const ctl = `<div class="f" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">
        ${r.N ? `<div><label for="rnN">Jumlah ${r.b === 'utuh' ? 'dosis' : r.b === 'caps' ? 'kapsul' : 'bungkus'}</label><input id="rnN" inputmode="numeric" value="${h.N}"></div>` : ''}
        ${r.u === 'd' ? r.k.map((c, i) => c.pilih ? `<div><label for="rnM${i}">${esc(O[c.o].n)} per ${r.b === 'caps' ? 'kapsul' : 'bungkus'}</label><select id="rnM${i}" data-i="${i}">${c.pilih.map(m => `<option value="${m}"${m === h.rows[i].mg ? ' selected' : ''}>${f(m, 1)} mg</option>`).join('')}</select></div>` : '').join('') : ''}
      </div>`;
      const tbl = `<table class="pt"><thead><tr><th>Obat</th><th>Per ${r.b === 'caps' ? 'kapsul' : r.b === 'utuh' ? 'dosis' : 'bungkus'}</th><th>Total ${h.N}</th></tr></thead><tbody>
        ${h.rows.map(x => `<tr><td><b>${esc(x.o.n)}</b> ${x.o.fn ? '<span class="tag t-fn">Fornas</span>' : '<span class="tag t-nf">non-Fornas</span>'}${x.cap ? '<span class="tag t-max">maks</span>' : ''}${x.over ? '<span class="tag" style="background:var(--red)">melebihi maks harian</span>' : ''}<br><span class="meta">${esc(x.o.sat)} ${f(x.tb, 1)} mg · ${esc(x.o.catatan)}</span></td>
         <td>${f(x.real, 2)} mg${r.u === 'a' ? `<br><span class="meta">hitung ${f(x.mg, 1)} mg${x.ket ? ' (' + esc(x.ket) + ')' : ''}</span>` : ''}</td>
         <td>${Math.abs(x.exact * 4 - Math.round(x.exact * 4)) < 1e-6 ? `<b style="font-size:18px;color:var(--teal)">${frac(x.exact)} ${esc(x.o.sat)}</b>` : `<b style="font-size:18px;color:var(--teal)">${f(x.exact, 2)} ${esc(x.o.sat)}</b><br><span class="meta">siapkan ${x.total} ${esc(x.o.sat)}, apotek membagi rata</span>`}</td></tr>`).join('')}</tbody></table>
        <div class="meta">Dosis harian bila ${r.fr}x: ${h.rows.map(x => `${esc(x.o.n)} ${f(x.daily, 1)} mg`).join(' · ')}</div>`;
      const rx = rxText(r, h);
      calc = ctl + (r.N ? tbl : '') + (rx && r.N ? `<div class="rx" id="rnRx">${esc(rx)}</div>` + (r.st === 'k' ? '<div class="meta" style="color:var(--red)">Komposisi ditampilkan untuk dikenali, bukan untuk disalin.</div>' : '<button class="btn" id="rnCpy" style="margin-top:8px">Salin resep</button>') : '');
    }
  }
  const ganti = r.ganti ? `<div class="sec"><h4>Pengganti yang dianjurkan</h4>${r.ganti.map(id => {const g = R.find(x => x.id === id); return g ? `<button class="btn" data-go="${id}" style="margin:3px 4px 0 0;background:var(--teal)">${esc(g.t)}</button>` : ''}).join('')}</div>` : '';
  const warn = r.w.length ? `<div class="sec"><h4>⚠️ Peringatan</h4><ul>${r.w.map(k => W[k] ? `<li><b>${esc(W[k][0])}:</b> ${esc(W[k][1])} ${vtag(W[k][2])}</li>` : '').join('')}</ul></div>` : '';
  box.innerHTML = `<div class="card" style="margin-top:10px;${r.st === 'k' ? 'border-left:4px solid var(--red)' : ''}">
    <div><b>${esc(r.t)}</b> ${badge(r.st)}</div>
    ${r.S && !r.N ? `<div class="meta" style="margin-top:4px">Aturan: ${esc(r.S)}</div>` : ''}
    <div class="sec"><p>${esc(r.why)}</p></div>
    ${calc}${ganti}${warn}
    <div class="sec"><h4>Sumber</h4>${srcList(r.src)}</div></div>`;
  const nI = box.querySelector('#rnN');
  if (nI) nI.oninput = () => {const s = load(); s.per = s.per || {}; s.per[r.id] = Object.assign({}, s.per[r.id], {N: Math.max(1, Math.round(+nI.value.replace(',', '.') || 0)) || r.N}); save(s); const p = nI.selectionStart; out(el, bb); const n2 = el.querySelector('#rnN'); if (n2) {n2.focus(); try {n2.setSelectionRange(p, p)} catch (e) {}}};
  box.querySelectorAll('select[data-i]').forEach(sl => sl.onchange = () => {const s = load(); s.per = s.per || {}; const cur = s.per[r.id] || {}; const mg = (cur.mg || r.k.map(c => c.mg)).slice(); mg[+sl.dataset.i] = +sl.value; s.per[r.id] = Object.assign({}, cur, {mg}); save(s); out(el, bb)});
  box.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {const s = load(); s.r = b.dataset.go; save(s); render(el, bb)});
  const cp = box.querySelector('#rnCpy');
  if (cp) cp.onclick = () => {const t = box.querySelector('#rnRx').textContent; const ok = () => {cp.textContent = 'Tersalin ✓'; setTimeout(() => cp.textContent = 'Salin resep', 1500)}; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ok); else ok();};
}

window.RACIK_NYERI = {R, O, S, W, G};
(window.PUYER_EKSTRA = window.PUYER_EKSTRA || []).push({id: 'nyeri', render: (el, bbKg) => render(el, +bbKg || 0)});
})();
