/* Doktercu Jaga IGD — Tatalaksana pasien dengan KOMORBID yang mengubah pilihan terapi
   Dimuat SESUDAH app.js. Memasang:
   1) window.KARTU_EKSTRA slot 'tatalaksana' → bagian "Pasien dengan komorbid" di kartu penyakit terkait (KAD, HHS, edema paru, sepsis, dengue, AKI, elektrolit)
   2) window.DOKTERCU.R.komorbid → tab sendiri (butuh tombol <button data-t="komorbid"> di <nav>, dipasang thread isi)
   Tiap langkah: [teks, kode sumber, status]  status 1 = dicocokkan ke sumber (hijau), 0 = belum terverifikasi (oranye),
   2 = penalaran klinis/praktik umum, bukan angka dari pedoman (abu).
   Token {{x|satuan}} = x per kg → dihitung dari BB di kepala aplikasi.
   Dicocokkan 28 Des 2026. */
(function () {
const SRC = {
  KONS24: 'Umpierrez GE dkk. Hyperglycaemic crises in adults with diabetes: a consensus report (ADA/EASD/JBDS/AACE/DTS). Diabetologia & Diabetes Care 2024 — PMC11343900',
  JBDS23: 'JBDS-IP. Management of DKA in adults, single page pathway, Maret 2023',
  JBDS11: 'JBDS-IP 11. Management of adults with diabetes on dialysis, ringkasan rekomendasi Maret 2023',
  SADHAN: 'Al Sadhan A dkk. Diabetic ketoacidosis in patients with end-stage kidney disease: a review. Oman Med J 2021;36(2):e241 — PMC8070071',
  KUVERJI: 'Kuverji A dkk. Diabetic ketoacidosis in people on maintenance haemodialysis: case reports and review of literature. Br J Diabetes 2020:89–95',
  SSC21: 'Surviving Sepsis Campaign: International Guidelines 2021 (rekomendasi 5, 6, 8)',
  JONES: 'Jones TW dkk. Sepsis with preexisting heart failure: management of confounding clinical features. J Intensive Care Med 2021;36(9):989–1012 — PMC7970342',
  CLOVERS: 'Jorda A dkk. Fluid management for sepsis-induced hypotension in patients with advanced CKD: secondary analysis of the CLOVERS trial. Crit Care 2024;28:231',
  PALS25: 'Kartu referensi PALS 2025 Pediatric General Shock (American Red Cross, Nov 2025)',
  PNPKDW: 'PNPK Tata Laksana Infeksi Dengue pada Dewasa, KMK HK.01.07/MENKES/9845/2020',
  PNPKAN: 'PNPK Infeksi Dengue Anak & Remaja, KMK HK.01.07/MENKES/4636/2021',
  PAHO: 'PAHO 2022 Guidelines for dengue, chikungunya & Zika (melalui CDC Dengue Clinical Management Pocket Guide, Mei 2024)',
  WHO12: 'WHO/TDR Handbook for Clinical Management of Dengue 2012',
  KALAYA: 'Kalayanarooj S dkk. Case management of dengue: lessons learned. J Infect Dis 2017;215(S2):S79–88',
  REDDY: 'Reddy KRBK dkk. Furosemide infusion in children with dengue fever and hypoxemia. Indian Pediatr 2014;51:303–5 (studi kecil, kontrol historis)',
  FELKER: 'Felker GM, Ellison DH, Mullens W dkk. Diuretic therapy for patients with heart failure: JACC State-of-the-Art Review. J Am Coll Cardiol 2020;75:1178–95',
  ESC21: 'ESC Guidelines for heart failure 2021 (tabel rekomendasi gagal jantung akut)',
  KLINIS: 'Penalaran klinis / praktik umum IGD (bukan angka dari pedoman)'
};

const SKEN = [
{id: 'kad-ginjal', judul: 'KAD / HHS + gagal ginjal kronik atau pasien dialisis', kel: 'Dewasa',
 kait: ['Ketoasidosis diabetik (KAD)', 'Hiperglikemia hiperosmolar (HHS)', 'Acute kidney injury (AKI)', 'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)'],
 inti: 'Pasien dialisis yang anurik tidak mengalami diuresis osmotik, jadi sering TIDAK dehidrasi berat dan bisa datang dengan kelebihan cairan serta hiperkalemia. Insulin tetap wajib; cairan dan kalium diberikan hanya sesuai kebutuhan, bukan protokol standar.',
 bukti: 'Tidak ada uji acak untuk KAD/HHS pada gagal ginjal. Konsensus 2024 hanya menyebut "cairan dan kalium hati-hati" dan bolus kecil 250 mL; dosis insulin yang lebih rendah berasal dari ulasan dan laporan kasus, dan angkanya berbeda antarsumber.',
 fase: [
  ['1. Nilai status volume dulu', [
    ['Bandingkan BB sekarang dengan BB kering / BB pra-dialisis terakhir; periksa ronki, JVP, edema, SpO2, TD. Tanyakan masih berkemih atau anurik, dan jadwal dialisis terakhir.', 'SADHAN', 1],
    ['Pada gagal ginjal stadium akhir, KAD/HHS datang dengan hiperglikemia lebih tinggi, hiponatremia lebih sering, osmolalitas lebih tinggi, hiperkalemia, dan β-hidroksibutirat lebih rendah dibanding pasien tanpa gagal ginjal. Kriteria diagnosis KAD tetap sama.', 'KONS24', 1],
    ['Kriteria diagnosis KAD pada pasien dialisis sama dengan pasien fungsi ginjal normal.', 'JBDS11', 1]]],
  ['2. Cairan', [
    ['JANGAN pakai protokol standar 500–1000 mL/jam (itu untuk pasien tanpa gangguan ginjal/jantung).', 'KONS24', 1],
    ['Hipovolemik atau hipotensi: bolus kecil kristaloid isotonik 250 mL, nilai ulang hemodinamik dan paru setelah tiap bolus.', 'KONS24', 1],
    ['Euvolemik atau di atas BB pra-dialisis: cairan IV umumnya tidak perlu kecuali terjadi hipotensi; target BB pra-dialisis.', 'SADHAN', 1],
    ['Gagal ginjal kronik non-dialisis yang masih berkemih dan dehidrasi: cairan tetap diberikan, tetapi "lebih hati-hati" (JBDS menggolongkan gagal ginjal sebagai kelompok khusus; pertimbangkan HDU).', 'JBDS23', 1],
    ['Pasien sesak dengan overload: insulin menurunkan glukosa sehingga air kembali ke dalam sel; sebagian pasien membaik dengan insulin saja. Pada pasien anurik, pergeseran cairan mendadak ke intravaskular dapat memicu hipertensi dan edema paru.', 'SADHAN', 1]]],
  ['3. Insulin', [
    ['Insulin wajib untuk menghentikan ketogenesis; jangan ditunda karena gagal ginjal.', 'SADHAN', 1],
    ['Dosis: konsensus 2024 tidak memberi angka khusus gagal ginjal. Ulasan kasus HD menyarankan 0,05–0,07 U/kg/jam {{0.05|U/jam (0,05)}} {{0.07|U/jam (0,07)}}; ulasan lain menyarankan separuh dosis biasa. Satu laporan kasus justru menunjukkan 0,1 U/kg/jam kurang efektif. Titrasi dengan GD dan keton tiap jam.', 'KUVERJI', 1],
    ['Alasan dosis lebih rendah: klirens insulin turun pada gagal ginjal sehingga kerja insulin memanjang dan risiko hipoglikemia naik.', 'SADHAN', 1],
    ['HHS: 0,05 U/kg/jam {{0.05|U/jam}}; KAD-HHS campuran 0,1 U/kg/jam. Penurunan osmolalitas ≤3–8 mOsm/kg/jam, Na tidak berubah >10 mmol/L per 24 jam.', 'KONS24', 1],
    ['Tambahkan dekstrosa 5–10% saat GD <250 mg/dL, sama seperti kartu KAD. Pertimbangan (bukan dari pedoman): D10 memberi glukosa yang sama dengan separuh volume D5, berguna pada pasien anurik.', 'KONS24', 1]]],
  ['4. Kalium', [
    ['Hiperkalemia sering; insulin infus saja sering sudah menurunkan K.', 'KUVERJI', 1],
    ['Pasien anurik: JANGAN tambah KCl rutin ke cairan. Ganti K hanya bila K <3,5 (dan asidosis sudah terkoreksi).', 'KUVERJI', 1],
    ['Aturan standar JBDS (KCl 40 mmol/L bila K 3,5–5,5) hanya berlaku bila pasien berkemih.', 'KUVERJI', 1],
    ['Hiperkalemia dengan perubahan EKG: kalsium glukonas dan langkah lain sesuai kartu Gangguan elektrolit, lalu dialisis.', 'KUVERJI', 1],
    ['Periksa K lebih sering daripada protokol biasa (mis. tiap 1–2 jam di awal).', 'KLINIS', 2]]],
  ['5. Konsul, dialisis, ICU', [
    ['Konsul Sp.PD-KGH (atau Sp.PD) segera untuk dialisis bila hiperkalemia berat dengan perubahan EKG, atau BB di atas BB pra-dialisis disertai hiperkalemia mengancam.', 'SADHAN', 1],
    ['Edema paru: ultrafiltrasi terisolasi untuk membuang cairan; dialisis darurat bila edema paru berat refrakter.', 'KUVERJI', 1],
    ['Hati-hati: ultrafiltrasi bersamaan dengan infus insulin dapat menyebabkan deplesi volume cepat dan hipotensi. Koordinasikan dengan tim HD.', 'SADHAN', 1],
    ['ICU/HCU: KAD berat, HHS, penyebab pencetus yang kritis, atau penurunan kesadaran. Risiko komplikasi jantung lebih tinggi pada kelompok ini.', 'KONS24', 1]]]
 ],
 anak: [
   ['Belum ditemukan pedoman khusus KAD pada anak dengan gagal ginjal kronik/dialisis. Ikuti kartu KAD anak (ISPAD 2022) dengan prinsip yang sama: nilai volume dulu, bolus hanya bila syok, kalium sesuai produksi urin. Konsul Sp.A (nefrologi anak) dan PICU sejak awal.', 'KLINIS', 0]],
 src: ['KONS24', 'JBDS23', 'JBDS11', 'SADHAN', 'KUVERJI']},

{id: 'kad-jantung', judul: 'KAD / HHS + gagal jantung (risiko edema paru)', kel: 'Dewasa & anak',
 kait: ['Ketoasidosis diabetik (KAD)', 'Hiperglikemia hiperosmolar (HHS)', 'Gagal jantung akut & edema paru'],
 inti: 'Cairan tetap dibutuhkan, tetapi dalam bolus kecil 250 mL dengan nilai ulang tiap bolus. Pasien gagal jantung yang minum SGLT2i (dapagliflozin, empagliflozin) bisa datang dengan KAD euglikemik.',
 bukti: 'Konsensus 2024 menyebut bolus kecil untuk gagal jantung tanpa batas total; tidak ada uji klinis khusus.',
 fase: [
  ['1. Nilai', [
    ['Ronki, JVP, edema, SpO2, TD, perfusi; POCUS (B-lines, fungsi jantung kasar, IVC) bila tersedia; EKG dan troponin karena SKA sering menjadi pencetus.', 'KLINIS', 2],
    ['Lansia sering datang sebagai HHS atau campuran KAD-HHS; laju cairan harus memperhitungkan komorbid dan kejadian akut.', 'KONS24', 1]]],
  ['2. Cairan', [
    ['Bolus kecil kristaloid isotonik 250 mL, pantau hemodinamik sering; bukan 500–1000 mL/jam.', 'KONS24', 1],
    ['Kristaloid seimbang (RL) dikaitkan dengan resolusi KAD lebih cepat dan lebih sedikit asidosis hiperkloremik dibanding NaCl 0,9% volume besar.', 'KONS24', 1],
    ['Hentikan bolus bila ronki bertambah, SpO2 turun, atau JVP naik; pertimbangkan HDU/ICU dan konsul Sp.JP.', 'KLINIS', 2]]],
  ['3. Insulin & SGLT2i', [
    ['KAD 0,1 U/kg/jam {{0.1|U/jam}}, turunkan ke 0,05 U/kg/jam dan tambah dekstrosa saat GD <250 mg/dL; HHS 0,05 U/kg/jam.', 'KONS24', 1],
    ['KAD euglikemik (GD <200 mg/dL dengan ketosis dan asidosis): curigai pada pengguna SGLT2i. Hentikan SGLT2i saat masuk; dekstrosa 5–10% diberikan SEJAK AWAL bersama NaCl 0,9%; insulin seperti KAD biasa.', 'KONS24', 1]]],
  ['4. Kalium & obat jantung', [
    ['Kalium mengikuti kartu KAD.', 'KONS24', 1],
    ['Banyak pasien gagal jantung memakai ACEi/ARB/ARNI/spironolakton yang menaikkan K; tahan sementara bila hiperkalemia atau AKI.', 'KLINIS', 0]]],
  ['5. Konsul & ICU', [
    ['ICU: KAD berat, HHS, penurunan kesadaran, atau pencetus kritis (mis. SKA, edema paru).', 'KONS24', 1]]]
 ],
 anak: [
   ['Anak dengan fungsi jantung buruk/gagal jantung yang syok: bolus lebih kecil 5–10 mL/kg {{5|mL (5 mL/kg)}} {{10|mL (10 mL/kg)}} dalam 10–20 menit, nilai ulang setelah tiap bolus.', 'PALS25', 1],
   ['Di luar syok, kartu KAD anak sudah membatasi bolus (10 mL/kg hanya bila syok, defisit diganti 24–48 jam). Tidak ada aturan ISPAD khusus untuk penyakit jantung; konsul Sp.A dan PICU.', 'KLINIS', 0]],
 src: ['KONS24', 'PALS25']},

{id: 'sepsis-jantung', judul: 'Sepsis / syok sepsis + gagal jantung', kel: 'Dewasa & anak',
 kait: ['Sepsis & syok sepsis', 'Gagal jantung akut & edema paru'],
 inti: 'Jangan menahan cairan hanya karena riwayat gagal jantung; beri bertahap dengan penilaian ulang setelah tiap bolus, dan mulai norepinefrin lebih dini bila respons cairan habis.',
 bukti: 'Tidak ada rekomendasi pedoman khusus untuk sepsis dengan gagal jantung; data hanya dari subgrup dan studi observasional. Target 30 mL/kg SSC sendiri rekomendasi lemah.',
 fase: [
  ['1. Cairan', [
    ['SSC 2021: minimal 30 mL/kg kristaloid dalam 3 jam pertama {{30|mL total}} (rekomendasi lemah, bukti rendah); pakai ukuran dinamis dan CRT untuk memandu, bukan pemeriksaan fisik saja.', 'SSC21', 1],
    ['30 mL/kg dalam 3 jam tetap target yang wajar pada sepsis dengan gagal jantung; hati-hati pada gagal jantung lanjut (EF sangat rendah, mis. <15%).', 'JONES', 1],
    ['HFrEF: target konservatif <3 L dalam 6 jam, tetapi cairan jangan ditahan bila indikator jelas menunjukkan manfaat. Setelah resusitasi, strategi cairan konservatif.', 'JONES', 1],
    ['Nilai ulang setelah tiap bolus: ronki, SpO2, JVP, CRT, TD, urin. POCUS membantu, tetapi jangan menunda resusitasi bila pembacanya belum terlatih.', 'JONES', 1]]],
  ['2. Vasopresor & inotropik', [
    ['Norepinefrin = vasopresor paling didukung; vasopresin sebagai tambahan. Hindari dopamin; epinefrin dihindari bila bisa.', 'JONES', 1],
    ['Dobutamin hati-hati: dapat ditambahkan ke norepinefrin bila curah jantung rendah, terutama HFrEF berat. Milrinon tidak dipakai saat resusitasi akut.', 'JONES', 1]]],
  ['3. Obat jantung rutin', [
    ['Beta-bloker: boleh dilanjutkan bila tidak ada dekompensasi hemodinamik akut.', 'JONES', 1],
    ['ACEi/ARB: sering ditahan bila TD tidak stabil atau ada gangguan ginjal, mulai lagi setelah stabil.', 'JONES', 1]]],
  ['4. Konsul', [
    ['Konsul ICU dan Sp.JP bila butuh vasopresor/inotropik atau muncul edema paru; Sp.PD untuk sumber infeksi.', 'KLINIS', 2]]]
 ],
 anak: [
   ['Anak dengan fungsi jantung buruk/gagal jantung: bolus 5–10 mL/kg {{5|mL (5 mL/kg)}} {{10|mL (10 mL/kg)}} dalam 10–20 menit, ulang sesuai kebutuhan, nilai ulang setelah tiap bolus (tanda hipervolemia: gagal jantung memburuk, perfusi memburuk).', 'PALS25', 1],
   ['Syok kardiogenik anak: milrinon dapat dipertimbangkan sebagai lini pertama; epinefrin, dopamin, atau dobutamin sesuai klinis. Pada syok sepsis anak, vasoaktif mengikuti kartu Sepsis (epinefrin/norepinefrin).', 'PALS25', 1]],
 src: ['SSC21', 'JONES', 'PALS25']},

{id: 'sepsis-ginjal', judul: 'Sepsis / syok sepsis + gagal ginjal kronik lanjut atau dialisis', kel: 'Dewasa',
 kait: ['Sepsis & syok sepsis', 'Acute kidney injury (AKI)'],
 inti: 'Pada CKD lanjut dan dialisis, strategi cairan restriktif dengan vasopresor dini dikaitkan dengan kematian lebih rendah. Pasien anurik tidak bisa membuang kelebihan cairan sendiri.',
 bukti: 'Bukti berasal dari analisis post-hoc subgrup kecil (n=196) uji CLOVERS; menghasilkan hipotesis, bukan rekomendasi pedoman.',
 fase: [
  ['1. Cairan', [
    ['CLOVERS (CKD eGFR <30 atau dialisis): kelompok restriktif (vasopresor diutamakan) kematian 21,7% vs liberal 39,4% (HR 0,5), manfaat terbesar pada pasien dialisis (HR 0,37); hari bebas ventilator lebih banyak.', 'CLOVERS', 1],
    ['Praktis: bolus kecil dengan nilai ulang tiap bolus (volume per bolus untuk kondisi ini belum terverifikasi, tidak ditampilkan), bukan langsung 30 mL/kg.', 'KONS24', 0],
    ['Ukur BB dan bandingkan dengan BB kering; tanyakan jadwal dan sesi HD terakhir.', 'KLINIS', 2]]],
  ['2. Vasopresor', [
    ['Norepinefrin bila MAP <65 meski cairan, mulai lebih dini daripada pasien tanpa gagal ginjal.', 'CLOVERS', 1]]],
  ['3. Antibiotik & lain-lain', [
    ['Antibiotik ≤1 jam seperti kartu Sepsis; dosis awal (loading) diberikan penuh, penyesuaian fungsi ginjal untuk dosis berikutnya.', 'KLINIS', 0],
    ['Cari sumber khas dialisis: infeksi akses (kateter dialisis, fistula), peritonitis pada CAPD.', 'KLINIS', 2],
    ['Jangan pasang infus atau manset tensi di lengan fistula AV.', 'KLINIS', 2]]],
  ['4. Konsul', [
    ['Konsul Sp.PD-KGH untuk dialisis bila hiperkalemia, asidosis, atau overload refrakter (AEIOU, lihat kartu AKI); ICU untuk syok yang butuh vasopresor.', 'KLINIS', 2]]]
 ],
 anak: [
   ['Belum ditemukan data khusus anak; ikuti kartu Sepsis anak (SSC Pediatric 2020) dengan bolus kecil dan nilai ulang, konsul Sp.A dan PICU.', 'KLINIS', 0]],
 src: ['CLOVERS', 'SSC21', 'KONS24']},

{id: 'dengue-overload', judul: 'Dengue + risiko kelebihan cairan (jantung, ginjal, lansia, obesitas, hamil)', kel: 'Dewasa & anak',
 kait: ['Demam dengue & demam berdarah dengue (tanpa syok)', 'Syok (hipovolemik, distributif, kardiogenik, obstruktif)'],
 inti: 'Berikan cairan minimal yang cukup menjaga perfusi. Hitung dengan BB ideal bila gemuk. Diuretik hanya setelah fase kritis lewat dan hemodinamik stabil; JANGAN saat masih fase kebocoran plasma.',
 bukti: 'PNPK dan PAHO menyebut kelompok ini perlu cairan lebih sedikit, tetapi TIDAK memberi angka laju khusus. Dosis furosemid berasal dari PNPK.',
 fase: [
  ['1. Siapa yang berisiko', [
    ['Dewasa: lansia, obesitas, hamil, asma, hipertensi, DM, penyakit jantung (bawaan/iskemik), gagal ginjal kronik, sirosis, pemakai steroid/NSAID.', 'PNPKDW', 1],
    ['Anak: penyakit jantung bawaan, penyakit paru, penyakit ginjal; bayi, obesitas, DM, gagal ginjal → kelompok B (rawat).', 'PNPKAN', 1],
    ['Gagal jantung, penyakit hati kronik, dan gagal ginjal stadium akhir = kondisi sensitif volume: laju IV dan rumatan lebih rendah. Pasien >65 tahun dan hamil juga butuh volume lebih sedikit.', 'PAHO', 1]]],
  ['2. Cairan', [
    ['Obesitas/gemuk: hitung cairan dengan BB IDEAL, bukan BB aktual.', 'PNPKAN', 1],
    ['Regimen tanda bahaya tetap dari kartu Dengue (PNPK 5–7 → 3–5 → 2–3 mL/kg/jam), tetapi pakai batas bawah dan nilai ulang lebih sering. Angka khusus untuk komorbid tidak ada di pedoman.', 'PNPKDW', 0],
    ['Hanya kristaloid isotonik; hindari NaCl 0,45% (bocor ke rongga ketiga, memperburuk efusi/asites).', 'PAHO', 1],
    ['Ht naik/tinggi tetapi hemodinamik stabil dan urin cukup: tidak perlu cairan tambahan, pantau. Ht turun dengan hemodinamik stabil dan urin cukup (hemodilusi/reabsorpsi): HENTIKAN cairan IV segera.', 'WHO12', 1],
    ['Target urin ±0,5 mL/kg/jam {{0.5|mL/jam}}.', 'WHO12', 1],
    ['DM: hiperglikemia menyebabkan diuresis osmotik sehingga urin tampak "cukup" padahal belum. Pakai kristaloid tanpa glukosa; insulin IV bila hiperglikemia menetap, hindari insulin SC saat syok.', 'WHO12', 1]]],
  ['3. Tanda kelebihan cairan', [
    ['Edema palpebra, distres napas, efusi pleura masif, asites masif, JVP naik. Penyebab: cairan IV terlalu banyak/terlalu cepat.', 'PNPKAN', 1],
    ['Reabsorpsi cairan mulai ±12–24 jam setelah kebocoran berhenti; takipnea ringan bisa muncul.', 'KALAYA', 1]]],
  ['4. Bila kelebihan cairan', [
    ['Masih fase kritis (kebocoran plasma) tetapi hemodinamik stabil: kurangi cairan bertahap; HINDARI diuretik (bisa menyebabkan kehilangan volume intravaskular).', 'PNPKDW', 1],
    ['Sudah lewat fase kritis dan hemodinamik stabil: hentikan cairan IV; bila perlu furosemid 0,1–0,5 mg/kg/dosis oral/IV 1–2x sehari {{0.1|mg}} – {{0.5|mg}}, atau infus kontinu 0,1 mg/kg/jam; pantau kalium.', 'PNPKDW', 1],
    ['Dosis furosemid yang sama (0,1–0,5 mg/kg/dosis 1–2x sehari) untuk anak.', 'PNPKAN', 1],
    ['Overload dengan gagal ginjal oligurik: dialisis mungkin diperlukan.', 'KALAYA', 1],
    ['Syok bersamaan dengan overload, atau gagal napas: konsul ICU/PICU dan Sp.PD/Sp.A.', 'KLINIS', 2]]]
 ],
 anak: [
   ['Infus furosemid 0,05–0,1 mg/kg/jam pada anak dengue dengan hipoksemia dilaporkan memperbaiki oksigenasi; studi kecil dengan kontrol historis, bukti lemah.', 'REDDY', 1]],
 src: ['PNPKDW', 'PNPKAN', 'PAHO', 'WHO12', 'KALAYA', 'REDDY']},

{id: 'edema-ginjal', judul: 'Edema paru akut + gagal ginjal (CKD, AKI, dialisis)', kel: 'Dewasa',
 kait: ['Gagal jantung akut & edema paru', 'Acute kidney injury (AKI)'],
 inti: 'Fungsi ginjal turun berarti butuh furosemid lebih besar. Nilai respons diuresis dalam 2 jam dan gandakan dosis bila kurang. Pasien anurik tidak akan merespons: siapkan ultrafiltrasi atau dialisis.',
 bukti: 'Ambang respons diuretik berasal dari ulasan ahli (JACC 2020) dan position paper HFA; dosis awal berbeda antarsumber.',
 fase: [
  ['1. Awal', [
    ['Duduk tegak, O2 bila hipoksemia, NIV bila distres napas. Vasodilator IV bila TDS >110 mmHg (IIb; hipertensif IIa). Opiat tidak rutin.', 'ESC21', 1],
    ['Tanpa riwayat diuretik: furosemid 40 mg IV (kartu edema paru) atau 40–80 mg IV (JACC 2020). Pengguna kronik: 2,5x dosis oral harian dalam mg IV (DOSE), mis. oral 40 mg 2x/hari → IV 100 mg 2x/hari.', 'FELKER', 1],
    ['Waktu paruh furosemid memanjang pada gagal ginjal; bolus besar meningkatkan risiko ototoksik, terutama pada AKI.', 'FELKER', 1]]],
  ['2. Nilai respons', [
    ['Urin harus naik dalam 2 jam. Na urin sewaktu 1–2 jam setelah dosis <50–70 mmol/L = respons kurang. Urin <150 mL/jam pada 2 jam = kurang.', 'FELKER', 1],
    ['Respons kurang: gandakan dosis segera tanpa menunggu jadwal berikutnya (eskalasi dosis tunggal sampai ±300 mg ekuivalen furosemid). Dosis efektif diulang tiap 6–12 jam. Data keamanan >1000 mg/hari terbatas.', 'FELKER', 1],
    ['Kreatinin naik ≤0,5 mg/dL sering terjadi dan tidak wajib menghentikan diuretik bila masih kongesti.', 'FELKER', 1],
    ['Resisten: tambah tiazid (metolazon/HCT), waspadai gangguan elektrolit.', 'ESC21', 1]]],
  ['3. Dialisis', [
    ['Pasien dialisis anurik: diuretik umumnya tidak bermanfaat; ultrafiltrasi terisolasi untuk membuang cairan, dialisis darurat bila edema paru berat refrakter.', 'KUVERJI', 1],
    ['Konsul Sp.PD-KGH bila edema paru refrakter terhadap diuretik, hiperkalemia, asidosis berat, atau uremia (AEIOU, kartu AKI); Sp.JP bila syok kardiogenik/SKA.', 'KLINIS', 2]]]
 ],
 anak: [
   ['Dosis furosemid anak: lihat tab Obat. Belum ditemukan pedoman khusus edema paru pada anak dengan gagal ginjal; konsul Sp.A dan PICU.', 'KLINIS', 0]],
 src: ['ESC21', 'FELKER', 'KUVERJI']}
];

const D = () => window.DOKTERCU || {};
const E = s => (D().esc ? D().esc(s) : String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])));
const fmt = n => (Math.round(n * 10) / 10).toLocaleString('id-ID');
function txt(t) {
  const w = D().kg ? D().kg() : 0;
  return E(t).replace(/\{\{([\d.]+)\|([^}]*)\}\}/g, (m, x, u) => `<b class="kmbv" data-x="${x}" data-u="${u}">${w ? `(≈ ${fmt(+x * w)} ${u})` : ''}</b>`);
}
const TAG = ['<span class="tag t-uv">belum terverifikasi</span>', '<span class="tag t-ok">✓ dicocokkan</span>', '<span class="tag" style="background:var(--mut)">penalaran klinis</span>'];
function step([t, s, v]) {
  return `<li>${txt(t)} ${TAG[v]}<br><span class="meta">${v === 2 ? 'Bukan angka pedoman' : 'Sumber: ' + E(SRC[s] || s)}</span></li>`;
}
function body(k) {
  const w = D().kg ? D().kg() : 0;
  return `<p><b>Inti:</b> ${E(k.inti)}</p>
   <div class="ver"><b>Kekuatan bukti:</b> ${E(k.bukti)}</div>
   <p class="meta kmbbb"${w ? ' style="display:none"' : ''}>Isi BB di atas agar dosis per kg dihitung otomatis.</p>
   ${k.fase.map(([f, l]) => `<div class="sec"><h4>${E(f)}</h4><ol>${l.map(step).join('')}</ol></div>`).join('')}
   <div class="sec"><h4>Anak</h4><ol>${k.anak.map(step).join('')}</ol></div>
   <div class="src">Sumber: ${k.src.map(s => E(SRC[s])).join(' · ')}. Dicocokkan 28 Des 2026.</div>`;
}
function lipat(k, open) {
  return `<details class="card"${open ? ' open' : ''}><summary><span><span class="cat">${E(k.kel)}</span><br><b>${E(k.judul)}</b></span></summary>${body(k)}
   <p class="meta">Kartu terkait: ${k.kait.map(n => `<a href="#" data-kmb="${E(n)}">${E(n)}</a>`).join(' · ')}</p></details>`;
}

/* 1) Bagian di kartu penyakit */
(window.KARTU_EKSTRA = window.KARTU_EKSTRA || []).push({
  id: 'komorbid', slot: 'tatalaksana', urut: 50, ikon: '⚖', judul: 'Pasien dengan komorbid', buka: false,
  render: p => {
    const L = SKEN.filter(k => k.kait.includes(p.n));
    return L.length ? `<p class="meta">Pilihan cairan, insulin, kalium, dan diuretik berubah bila ada komorbid berikut.</p>` + L.map(k => lipat(k, false)).join('') : '';
  }
});

/* 2) Tab sendiri */
function rKomorbid() {
  const d = D(); const $ = d.$ || (id => document.getElementById(id));
  if ($('chips')) $('chips').innerHTML = '';
  if ($('q')) $('q').placeholder = 'Cari komorbid, mis. dialisis, SGLT2, dengue…';
  const q = d.norm ? d.norm(((d.st || {}).q || '').trim()) : '';
  const L = SKEN.filter(k => !q || d.norm([k.judul, k.inti, ...k.kait, ...k.fase.flatMap(f => f[1].map(x => x[0]))].join(' ')).includes(q));
  $('view').innerHTML = `<div class="card"><h3>Pasien dengan komorbid</h3><p class="meta">Saat komorbid mengubah pilihan cairan, insulin, kalium, diuretik, atau vasopresor. Tiap langkah diberi tanda: hijau = dicocokkan ke sumber, oranye = belum terverifikasi, abu = penalaran klinis (bukan angka pedoman). Angka dasar tetap mengikuti kartu penyakitnya.</p></div>`
    + (L.map(k => lipat(k, !!q)).join('') || '<div class="empty">Tidak ditemukan.</div>');
}
if (window.DOKTERCU && window.DOKTERCU.R) window.DOKTERCU.R.komorbid = rKomorbid;

/* Tautan ke kartu penyakit + hitung ulang saat BB berubah */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('[data-kmb]'); if (!a) return;
  e.preventDefault(); const d = D(); if (!d.st) return;
  d.st.t = 'penyakit'; d.st.lvl = 'Semua'; d.st.q = a.dataset.kmb; const q = d.$ && d.$('q'); if (q) q.value = a.dataset.kmb;
  d.render(); scrollTo(0, 0);
});
const bb = document.getElementById('bb');
if (bb) bb.addEventListener('input', () => {const w = D().kg ? D().kg() : 0;
  document.querySelectorAll('.kmbv').forEach(b => {b.textContent = w ? `(≈ ${fmt(+b.dataset.x * w)} ${b.dataset.u})` : ''});
  document.querySelectorAll('.kmbbb').forEach(b => {b.style.display = w ? 'none' : ''})});
if (window.DOKTERCU && window.DOKTERCU.st && window.DOKTERCU.st.t === 'komorbid') window.DOKTERCU.render();
window.KOMORBID = SKEN;
})();
