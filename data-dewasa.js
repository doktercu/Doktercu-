/* Dosis DEWASA: status verifikasi terpisah dari dosis anak/per BB. Dibangun dari aplikasi/dewasa/*.json oleh build-dewasa.py.
   DW[nama obat] = {d: teks dosis dewasa (menggantikan field dw bila ada), s: sumber yang dibuka, n: catatan}. Tanpa s = belum terverifikasi. */
window.DW_DATE = '28 Des 2026';
window.DW = {
"Epinefrin (adrenalin)": {
"s": "MSD tabel Medications Commonly Used for Resuscitation (2026)",
"n": "infus 2–10 mcg/menit (MSD); dosis anafilaksis IM dicocokkan di regimen anak/WAO"
},
"Atropin": {
"d": "Bradikardia 1 mg IV tiap 3–5 menit, total maks 3 mg; organofosfat 1–2 mg digandakan tiap 5 menit sampai sekret kering",
"s": "MSD tabel resusitasi (2026)",
"n": "bagian organofosfat: lihat sumber kartu keracunan organofosfat"
},
"Amiodaron": {
"s": "MSD tabel resusitasi (2026)"
},
"Adenosin": {
"s": "MSD tabel resusitasi (2026)"
},
"Kalsium glukonas 10%": {
"s": "MSD Hyperkalemia (Jun 2025); MSD tabel resusitasi (2026)",
"d": "Hiperkalemia: 10–20 mL IV dalam 5–10 menit (EKG sine wave/asistol: 5–10 mL dalam 2 menit), ulang bila EKG belum membaik (efek hanya 20–30 menit). Henti jantung (MSD tabel resusitasi): 3 g = 30 mL"
},
"Dekstrosa": {
"s": "MSD tabel resusitasi (2026): 25 g dekstrosa"
},
"Nalokson": {
"d": "0,4 mg IV/IM (titrasi 0,04–0,4 mg pada pengguna opioid kronis agar tidak putus obat mendadak); intranasal 2–4 mg; henti napas: 2 mg",
"s": "MSD tabel resusitasi (2026)",
"n": "titrasi 0,04 mg = praktik toksikologi (sekunder)"
},
"Natrium bikarbonat 8,4%": {
"d": "50 mEq (50 mL 8,4%) IV pelan; hanya kondisi tertentu (hiperkalemia, keracunan TCA/penyekat kanal natrium, asidosis berat)",
"s": "MSD tabel resusitasi (2026)"
},
"Diazepam": {
"s": "MSD Seizure Disorders (2026): 0,15–0,2 mg/kg IV, maks 10 mg"
},
"Midazolam": {
"d": "Status epileptikus: 10 mg IM/bukal (BB >40 kg) atau 0,2 mg/kg maks 10 mg; sedasi prosedural 1–2,5 mg IV tiap 2 menit (biasanya ≤5 mg); induksi intubasi 0,02–0,03 mg/kg, dosis tunggal maks 2,5 mg",
"s": "MSD Seizure Disorders (2026); NHS Highland TAM286 (Apr 2026); MSD Medications to Aid Intubation (Jun 2026)"
},
"Fenitoin": {
"d": "Loading 20 mg/kg IV, maks 2.000 mg, kecepatan ≤50 mg/menit (25 mg/menit pada lansia/penyakit jantung), monitor EKG; rumatan 100 mg 3x/hari",
"s": "NHS Highland TAM286 status epileptikus dewasa (Apr 2026)",
"n": "rumatan 100 mg 3x/hari = label (sekunder)"
},
"Levetiracetam": {
"d": "Status epileptikus: 60 mg/kg IV (maks 4.500 mg) dalam 10 menit. Rumatan: 500 mg 2x/hari, naik 500 mg/dosis tiap 2 minggu, maks 3.000 mg/hari (CrCl <30: 250–500 mg tiap 12 jam)",
"s": "NHS Highland TAM286 (Apr 2026); Drugs.com dosage"
},
"Asam valproat": {
"d": "Status epileptikus: 40 mg/kg IV (maks 3.000 mg) dalam 5–10 menit. Hindari pada perempuan usia subur, penyakit hati/mitokondria",
"s": "NHS Highland TAM286 (Apr 2026)"
},
"Fenobarbital": {
"d": "Status epileptikus (lini 3): 15 mg/kg IV dosis tunggal, kecepatan maks 100 mg/menit; siapkan bantuan napas. Hindari pada porfiria",
"s": "NHS Highland TAM286 (Apr 2026)"
},
"Ketamin": {
"d": "Induksi intubasi 1–2 mg/kg IV dalam 1–2 menit, rumatan 0,25–0,5 mg/kg (obesitas: pakai BB ideal); analgesia dosis rendah 0,1–0,3 mg/kg",
"s": "MSD Medications to Aid Intubation (Jun 2026)",
"n": "dosis analgesia rendah: sekunder"
},
"Propofol": {
"d": "Induksi 1,5–3 mg/kg IV (MSD teks; tabel MSD 0,5–1 mg/kg) — pakai dosis rendah pada syok/lansia; rumatan 0,25–0,5 mg/kg",
"s": "MSD Medications to Aid Intubation (Jun 2026)",
"n": "tabel & teks MSD berbeda"
},
"Suksinilkolin": {
"d": "1,5 mg/kg IV. Hindari: hiperkalemia, luka bakar/cedera crush >1–2 hari, gagal ginjal akut, cedera medula spinalis, penyakit neuromuskular, riwayat hipertermia maligna",
"s": "MSD Medications to Aid Intubation (Jun 2026)"
},
"Insulin reguler": {
"d": "Hiperkalemia: 5–10 unit IV + 50 mL D50% (25 g), lalu D10% 50 mL/jam cegah hipoglikemia. KAD: 0,1 unit/kg/jam (K harus ≥3,5)",
"s": "MSD Hyperkalemia (Jun 2025)",
"n": "dosis KAD: lihat kartu KAD (sumber tersendiri)"
},
"Salbutamol": {
"d": "Asma/PPOK: nebul 5 mg (2,5–5 mg) tiap 20 menit x3; oral 2–4 mg 3–4x/hari. Hiperkalemia: nebul 10–20 mg dalam 10 menit (hindari pada angina tidak stabil/IMA)",
"s": "MSD Hyperkalemia (Jun 2025) untuk dosis hiperkalemia",
"n": "dosis asma dewasa: sekunder (GINA)"
},
"Kalium klorida (KCl)": {
"d": "Perifer rutin maks 10 mEq/jam, konsentrasi ≤40 mEq/L; aritmia akibat hipokalemia: s/d 40 mEq/jam lewat vena sentral dengan monitor EKG & K tiap jam. Oral 20–80 mEq/hari terbagi. Koreksi Mg juga",
"s": "MSD Hypokalemia (Des 2025)"
},
"NaCl 3%": {
"d": "Hiponatremia berat bergejala neurologis (onset cepat): 100 mL IV dalam 15 menit, boleh ulang 1x; onset lambat dengan kejang/koma: ≤100 mL/jam selama 4–6 jam. Target naik 4–6 mEq/L, maks 8 mEq/L dalam 24 jam pertama",
"s": "MSD Hyponatremia (2025)"
},
"Parasetamol": {
"d": "500–1000 mg oral/IV tiap 4–6 jam; ≥50 kg: dosis tunggal maks 1 g, maks 4 g/24 jam (semua rute & produk), jarak minimal 4 jam. <50 kg: 15 mg/kg tiap 6 jam, maks 75 mg/kg/hari (≤3750 mg). Gangguan hati, alkoholik, malnutrisi: kurangi dosis harian (BNF: 2–3 g); KI pada penyakit hati berat aktif",
"s": "Label FDA asetaminofen injeksi (rev. Okt 2025)",
"n": "angka 2–3 g = kebiasaan BNF (sekunder)"
},
"Ibuprofen": {
"d": "200–400 mg tiap 4–6 jam (dosis >400 mg tidak menambah efek analgesik). Bebas: maks 1,2 g/hari. Resep: label FDA maks 3,2 g/hari (RA/OA 1,2–3,2 g/hari terbagi); BNF/UK umumnya maks 2,4 g/hari",
"s": "Label FDA ibuprofen tablet (rev. Jul 2024)",
"n": "batas 2,4 g = BNF (sekunder)"
},
"Asam mefenamat": {
"d": "Label FDA: 500 mg dosis awal lalu 250 mg tiap 6 jam bila perlu, maks 7 hari (≥14 th). SmPC Inggris (Ponstan): 500 mg 3x/hari setelah makan",
"s": "Label FDA asam mefenamat (rev. Feb 2026)",
"n": "500 mg 3x/hari = SmPC Inggris (sekunder)"
},
"Natrium diklofenak": {
"d": "Oral 50 mg 2–3x/hari (maks 150 mg/hari). Injeksi (SmPC Voltarol): 75 mg IM dalam di gluteus 1x/hari (berat: 2x/hari, bokong berbeda); KOLIK RENAL: 75 mg IM, dosis kedua boleh setelah 30 MENIT bila perlu; maks 150 mg/hari, injeksi maks 2 hari lalu ganti oral/supositoria. IV hanya infus (encerkan 100–500 mL, 30 menit–2 jam), jangan bolus",
"s": "SmPC Voltarol ampul 75 mg/3 mL (rev. Sep 2025)",
"n": "Koreksi: dulu tertulis ulang setelah 12 jam"
},
"Ketorolak": {
"d": "Label FDA: IV/IM 30 mg tiap 6 jam, maks 120 mg/hari; ≥65 th, gangguan ginjal, atau BB <50 kg: 15 mg tiap 6 jam, maks 60 mg/hari; total IV/IM + oral maks 5 hari; bolus IV ≥15 detik. SmPC Inggris (Toradol): awal 10 mg, lalu 10–30 mg tiap 4–6 jam, maks 90 mg/hari (60 mg pada lansia/ginjal/<50 kg), maks 2 hari. Efek analgesik IGD setara pada 10 mg (Motov 2017)",
"s": "Label FDA ketorolak injeksi (rev. Apr 2024); SmPC Toradol 30 mg/mL (Mar 2024)",
"n": "Koreksi: dulu maks 90 mg/hari & 5 hari dicampur dari dua label"
},
"Metamizol (dipiron)": {
"d": "≥15 th: dosis tunggal oral maks 1000 mg, sampai 4x/hari (maks 4 g/hari oral); injeksi total maks 5 g/hari; mulai dari dosis terendah. Waspada agranulositosis",
"s": "EMA referral metamizol (CHMP 13 Des 2018; keputusan EC 20 Mar 2019)"
},
"Tramadol": {
"d": "50–100 mg tiap 4–6 jam bila perlu, maks 400 mg/hari; >75 th maks 300 mg/hari; CrCl <30: tiap 12 jam, maks 200 mg/hari; sirosis/hati berat: 50 mg tiap 12 jam. Waspada sindrom serotonin & kejang",
"s": "Label FDA tramadol (rev. Des 2026)"
},
"Morfin": {
"d": "Label FDA: IV 0,1–0,2 mg/kg tiap 4 jam bila perlu, suntik pelan (cepat → kaku dinding dada). Praktik IGD: titrasi 2–5 mg IV pelan tiap 5–15 menit sesuai nyeri; pantau RR & kesadaran; gagal ginjal: metabolit menumpuk",
"s": "Label FDA morfin injeksi (rev. Jul 2026)",
"n": "titrasi 2–5 mg tiap 5–15 menit = praktik IGD (sekunder)"
},
"Fentanil": {
"d": "Label FDA: tambahan analgesia 50–100 mcg IV pelan 1–2 menit (atau IM); prosedur kecil 2 mcg/kg; rumatan 25–100 mcg bila perlu. Lansia: mulai dosis terendah, titrasi pelan. Praktik IGD: 0,5–1 mcg/kg IV",
"s": "Label FDA fentanil sitrat injeksi (rev. Mar 2026)",
"n": "0,5–1 mcg/kg = praktik IGD (sekunder)"
},
"Amoksisilin": {
"d": "Label FDA (>40 kg): ringan-sedang 500 mg tiap 12 jam atau 250 mg tiap 8 jam; berat & saluran napas bawah 875 mg tiap 12 jam atau 500 mg tiap 8 jam; GFR <30: jangan 875 mg. Pneumonia komunitas dewasa (ATS/IDSA 2019) 1 g 3x/hari",
"s": "Label FDA amoksisilin (rev. Sep 2026)",
"n": "1 g 3x/hari = ATS/IDSA CAP 2019 (belum dibuka ulang)"
},
"Ampisilin": {
"d": "Label FDA: saluran napas 250–500 mg tiap 6 jam; GI/GU 500 mg tiap 6 jam; meningitis & septikemia 150–200 mg/kg/hari terbagi tiap 3–4 jam (≈2 g tiap 4 jam pada 60–70 kg)",
"s": "Label FDA ampisilin injeksi (rev. Jan 2024)",
"n": "dosis 1–2 g tiap 4–6 jam untuk infeksi berat = pedoman klinis (sekunder)"
},
"Amoksisilin-klavulanat": {
"d": "500/125 mg tiap 12 jam atau 250/125 mg tiap 8 jam; infeksi berat & saluran napas: 875/125 mg tiap 12 jam atau 500/125 mg tiap 8 jam (2 tab 250 ≠ 1 tab 500). GFR 10–30: 250–500 mg tiap 12 jam (jangan 875); GFR <10/HD: 250–500 mg tiap 24 jam",
"s": "Label FDA Augmentin (rev. Sep 2016)"
},
"Gentamisin": {
"d": "Label FDA: 3 mg/kg/hari IV/IM terbagi tiap 8 jam; mengancam jiwa s/d 5 mg/kg/hari terbagi 3–4 dosis, turunkan ke 3 mg/kg/hari setelah membaik; 7–10 hari. Gangguan ginjal: interval (jam) ≈ kreatinin serum (mg/dL) × 8. Dosis sekali sehari 5–7 mg/kg = praktik luas (pedoman), sesuaikan fungsi ginjal & kadar",
"s": "Label FDA gentamisin injeksi (rev. Okt 2023)",
"n": "5–7 mg/kg 1x/hari = pedoman (sekunder)"
},
"Seftriakson": {
"d": "1–2 g IV/IM 1x/hari atau terbagi 2x/hari, maks 4 g/hari. Meningitis dewasa: 2 g tiap 12 jam (IDSA)",
"s": "Label FDA seftriakson (rev. Des 2021)",
"n": "dosis meningitis dewasa = IDSA (label hanya mencantumkan anak 100 mg/kg/hari maks 4 g)"
},
"Sefotaksim": {
"d": "Tanpa komplikasi 1 g tiap 12 jam; sedang-berat 1–2 g tiap 8 jam; septikemia 2 g tiap 6–8 jam; mengancam jiwa (meningitis) 2 g tiap 4 jam IV; maks 12 g/hari",
"s": "Label FDA sefotaksim (rev. Agu 2026)"
},
"Seftazidim": {
"d": "Umum 1 g IV/IM tiap 8–12 jam; pneumonia ringan/kulit 0,5–1 g tiap 8 jam; berat, intraabdomen, meningitis, imunokompromais 2 g IV tiap 8 jam. CrCl 31–50: 1 g tiap 12 jam; 16–30: 1 g tiap 24 jam; 6–15: 500 mg tiap 24 jam",
"s": "Label FDA seftazidim (rev. Jun 2025)"
},
"Sefiksim": {
"d": "400 mg 1x/hari (label FDA dewasa); gonore tanpa komplikasi 400 mg dosis tunggal. 200 mg 2x/hari = kebiasaan/pedoman tifoid",
"s": "Label FDA sefiksim (rev. Okt 2025)",
"n": "200 mg 2x/hari & tifoid = WHO/IDAI (sekunder)"
},
"Sefadroksil": {
"d": "ISK bawah 1–2 g/hari (1x atau terbagi 2x); ISK lain 1 g 2x/hari; kulit 1 g/hari (1x atau terbagi 2x); faringitis streptokokus 1 g/hari 10 hari",
"s": "Label FDA sefadroksil (rev. Jan 2016)"
},
"Kotrimoksazol": {
"d": "960 mg (1 tab forte 800/160 atau 2 tab 400/80) tiap 12 jam: ISK 10–14 hari (pedoman kini lebih singkat untuk sistitis), shigelosis 5 hari. PCP: 15–20 mg/kg/hari trimetoprim terbagi tiap 6 jam 14–21 hari; profilaksis PCP 1 tab forte/hari",
"s": "Label FDA sulfametoksazol-trimetoprim (DailyMed via Drugs.com, Jul 2026)"
},
"Azitromisin": {
"d": "Pneumonia komunitas, faringitis, kulit: 500 mg hari 1 lalu 250 mg hari 2–5; eksaserbasi PPOK & sinusitis: 500 mg 1x/hari 3 hari; uretritis non-gonore/chancroid 1 g dosis tunggal. Pertusis (CDC): 500 mg hari 1 lalu 250 mg hari 2–5",
"s": "Label FDA azitromisin (rev. Okt 2026)",
"n": "Koreksi: dulu 500 mg 1x/hari 3 hari untuk semua indikasi; regimen pertusis = CDC (belum dibuka ulang)"
},
"Eritromisin": {
"d": "250 mg 4x/hari (tiap 6 jam) atau 500 mg tiap 12 jam; bisa dinaikkan sampai 4 g/hari sesuai berat infeksi; bila >1 g/hari jangan dibagi 2x",
"s": "Label FDA eritromisin tablet (rev. Jul 2025)"
},
"Kloramfenikol": {
"d": "SmPC Inggris: 1 g IV tiap 6–8 jam; septikemia/meningitis s/d 100 mg/kg/hari (kurangi segera setelah membaik). Tifoid (pedoman Kemenkes/WHO lama): 500 mg 4x/hari oral. Pantau darah lengkap (supresi sumsum)",
"s": "SmPC Chloramphenicol 1 g injeksi (rev. Mar 2022)",
"n": "500 mg 4x/hari tifoid = pedoman lokal (sekunder)"
},
"Siprofloksasin": {
"d": "Oral tiap 12 jam: ISK 250–500 mg 7–14 hari; diare infeksius 500 mg 5–7 hari; tifoid 500 mg 10 hari; saluran napas bawah 500–750 mg. IV setara: 400 mg tiap 12 jam (= 500 mg oral), 400 mg tiap 8 jam (= 750 mg oral)",
"s": "Label FDA siprofloksasin (rev. Okt 2024)"
},
"Levofloksasin": {
"d": "1x/hari: pneumonia komunitas 500 mg 7–14 hari atau 750 mg 5 hari; pneumonia nosokomial 750 mg 7–14 hari; ISK berkomplikasi/pielonefritis 750 mg 5 hari. CrCl 20–49: 750 mg tiap 48 jam (atau 500 mg lalu 250 mg/24 jam); CrCl 10–19: 750 lalu 500 mg tiap 48 jam",
"s": "Label FDA levofloksasin (rev. Mei 2025)"
},
"Metronidazol": {
"d": "Anaerob: 7,5 mg/kg (±500 mg) tiap 6 jam, maks 4 g/hari, 7–10 hari (praktik: 500 mg tiap 8 jam oral/IV). Amebiasis usus 750 mg 3x/hari 5–10 hari; abses hati 500–750 mg 3x/hari. Trikomoniasis 2 g dosis tunggal atau 250 mg 3x/hari 7 hari",
"s": "Label FDA metronidazol oral (Drugs.com, Sep 2026)",
"n": "500 mg tiap 8 jam = pedoman (sekunder)"
},
"Doksisiklin": {
"d": "Hari 1: 200 mg (100 mg tiap 12 jam), lalu 100 mg/hari; infeksi berat 100 mg tiap 12 jam. Profilaksis malaria 100 mg/hari mulai 1–2 hari sebelum sampai 4 minggu setelah. Leptospirosis: 100 mg 2x/hari 7 hari (WHO); profilaksis leptospirosis 200 mg 1x/minggu",
"s": "Label FDA doksisiklin hiklat tablet (rev. Sep 2025)",
"n": "dosis leptospirosis = WHO (sekunder)"
},
"Klindamisin": {
"d": "Oral: berat 150–300 mg tiap 6 jam; lebih berat 300–450 mg tiap 6 jam. IV 600–900 mg tiap 8 jam (IDSA SSTI)",
"s": "Label FDA klindamisin kapsul (rev. Sep 2026)",
"n": "dosis IV = IDSA SSTI 2014 (sekunder)"
},
"Benzatin benzilpenisilin": {
"d": "Faringitis streptokokus: 1,2 juta IU IM dosis tunggal. Sifilis primer, sekunder, laten dini: 2,4 juta IU IM dosis tunggal; sifilis lanjut/tersier: 2,4 juta IU tiap minggu × 3. Profilaksis demam rematik: 1,2 juta IU tiap bulan (atau 600.000 IU tiap 2 minggu)",
"s": "Label FDA Bicillin L-A (rev. Jun 2026)"
},
"Asiklovir": {
"d": "Herpes zoster: 800 mg tiap 4 jam (5x/hari) 7–10 hari. VARISELA: 800 mg 4x/hari 5 hari (dewasa & anak >40 kg). Ensefalitis HSV: 10 mg/kg IV tiap 8 jam",
"s": "Label FDA asiklovir (rev. Jul 2026)",
"n": "Koreksi: varisela 4x/hari 5 hari (dulu disamakan dengan zoster 5x/hari 7 hari); dosis IV ensefalitis = IDSA (sekunder)"
},
"Oseltamivir": {
"d": "Terapi 75 mg 2x/hari 5 hari (mulai ≤48 jam; pasien rawat/berat tetap diberi walau >48 jam menurut CDC). Profilaksis 75 mg 1x/hari ≥10 hari. CrCl 30–60: 30 mg 2x/hari; CrCl 10–30: 30 mg 1x/hari",
"s": "Label FDA oseltamivir (rev. Mei 2026)",
"n": "pemberian >48 jam pada pasien rawat = CDC (sekunder)"
},
"Flukonazol": {
"d": "Kandidiasis vagina 150 mg dosis tunggal. Orofaring: 200 mg hari 1 lalu 100 mg/hari ≥2 minggu. Esofagus: 200 mg hari 1 lalu 100 mg/hari (s/d 400 mg/hari) ≥3 minggu",
"s": "Label FDA flukonazol (Drugs.com, Okt 2026)"
},
"Difenhidramin": {
"d": "10–50 mg IV (≤25 mg/menit) atau IM dalam; s/d 100 mg bila perlu; maks 400 mg/hari",
"s": "Label FDA difenhidramin injeksi (Drugs.com, Jul 2026)"
},
"Artesunat injeksi": {
"d": "2,4 mg/kg IV (anak <20 kg: 3 mg/kg) pada jam 0, 12, 24, lalu 1x/hari; minimal 24 jam & 3 dosis, lalu bila bisa minum: ACT oral penuh 3 hari (DHP), dosis pertama 8–12 jam (CDC: 8–24 jam) setelah injeksi terakhir; bila belum bisa minum lanjut 1x/hari s/d 7 hari",
"s": "MSF Essential Drugs artesunat injeksi (Jun 2025); CDC Treatment of Severe Malaria (Agu 2026)"
},
"Ondansetron": {
"d": "Mual-muntah pascaoperasi: 4 mg IV pelan ≥30 detik (2–5 menit). Kemoterapi: 0,15 mg/kg IV (maks 16 mg/dosis) 3x; oral 8 mg tiap 12 jam. Hati berat: maks 8 mg/hari. Praktik IGD: 4–8 mg IV/oral tiap 8 jam",
"s": "Label FDA ondansetron injeksi (rev. Apr 2026) & tablet (rev. Jun 2025)",
"n": "4–8 mg tiap 8 jam di IGD = praktik (sekunder)"
},
"Domperidon": {
"d": "10 mg maks 3x/hari (maks 30 mg/hari), umumnya ≤1 minggu; supositoria 30 mg 2x/hari. Hindari pada gangguan konduksi jantung/obat pemanjang QT",
"s": "EMA referral domperidon (CMDh Apr 2014; EC 1 Sep 2014)"
},
"Metoklopramid": {
"d": "10 mg sampai 3x/hari (semua rute), maks 0,5 mg/kg/hari (±30 mg/hari), maks 5 hari; IV bolus pelan ≥3 menit. Risiko diskinesia tardif/ekstrapiramidal",
"s": "EMA metoklopramid (26 Jul 2013); label FDA metoklopramid injeksi (rev. Mar 2026)"
},
"Flumazenil": {
"d": "Reversal sedasi: 0,2 mg IV dalam 15 detik; bila belum sadar setelah 45 detik ulang 0,2 mg tiap 60 detik, maks total 1 mg. Curiga overdosis benzodiazepin: 0,2 mg → 0,3 mg → 0,5 mg tiap menit sampai kumulatif 3 mg (maks 5 mg); sedasi ulang: tiap 20 menit, ≤1 mg sekali & ≤3 mg/jam. Waspada kejang pada pengguna kronis/overdosis campuran (trisiklik)",
"s": "Label FDA flumazenil (rev. Jul 2020)",
"n": "Koreksi: dulu ulang 0,1 mg tiap menit"
},
"Deksametason": {
"d": "Label: 0,5–9 mg/hari IV/IM sesuai penyakit; edema serebri 10 mg IV lalu 4 mg IM tiap 6 jam sampai respons maksimal, lalu oral 1–3 mg 3x/hari dan tappering 5–7 hari; syok: 1–6 mg/kg IV dosis tunggal atau 40 mg lalu ulang tiap 2–6 jam. Pematangan paru janin: 6 mg IM tiap 12 jam × 4 (MSD Preterm Labor)",
"s": "Label FDA deksametason natrium fosfat injeksi (DailyMed, Des 2024); MSD Preterm Labor (Mar 2024)"
},
"Metilprednisolon": {
"d": "Label: awal 10–40 mg IV; dosis tinggi 30 mg/kg IV ≥30 menit (maks 48–72 jam); >0,5 g IV <10 menit → risiko aritmia. Asma eksaserbasi (MSD): IV 60–80 mg/hari terbagi 3–4 dosis 48 jam lalu 30–40 mg/hari; oral 40–80 mg/hari terbagi 2",
"s": "Label FDA Solu-Medrol (rev. Nov 2025); MSD Acute Asthma Exacerbations (Des 2025)"
},
"Hidrokortison": {
"d": "Krisis adrenal (MSD): 100 mg IV dalam 30 detik, ulang tiap 6–8 jam selama 24 jam pertama (atau infus 1–2 mg/jam), + 1 L D5-NaCl 0,9% dalam 1–2 jam; hari 2 ±150 mg, hari 3 75 mg. Endocrine Society 2016: 100 mg IV lalu 200 mg/24 jam. Asma berat (BTS/SIGN): 100 mg tiap 6 jam. Syok sepsis refrakter (SSC 2021): 200 mg/hari",
"s": "MSD Primary Adrenal Insufficiency (Jan 2026); BTS/SIGN 158 (2019); label FDA Solu-Cortef (Jul 2024)",
"n": "Endocrine Society & SSC = sekunder (belum dibuka ulang)"
},
"Prednison / prednisolon": {
"d": "Asma eksaserbasi: prednisolon 40–50 mg 1x/hari minimal 5 hari (BTS/SIGN); MSD: prednison 40–60 mg/hari 5–7 hari (rawat inap 50–60 mg, rawat jalan 40 mg). PPOK eksaserbasi: 40 mg 5 hari (GOLD)",
"s": "BTS/SIGN 158 (2019); MSD Acute Asthma Exacerbations (Des 2025)",
"n": "dosis PPOK = GOLD (sekunder)"
},
"Ipratropium bromida": {
"d": "Nebul 0,5 mg tiap 20 menit × 3 lalu tiap 2–4 jam bila perlu (MSD), BTS: 0,5 mg tiap 4–6 jam; selalu sebagai tambahan beta-2 agonis",
"s": "MSD Acute Asthma Exacerbations (Des 2025); BTS/SIGN 158 (2019)"
},
"Aminofilin": {
"d": "Loading 5,7 mg/kg aminofilin (label; BTS: 5 mg/kg) dalam 20–30 menit, LEWATI bila sudah minum teofilin; rumatan 0,5 mg/kg/jam (BTS 0,5–0,7); >60 th, gagal jantung, gangguan hati: maks 21 mg/jam aminofilin. Target kadar teofilin 10–15 mcg/mL, cek ±8 jam. Hanya setelah konsul senior; manfaat tambahan kecil",
"s": "Label FDA aminofilin (rev. Mar 2018); BTS/SIGN 158 (2019); MSD (Des 2025)"
},
"Magnesium sulfat (asma)": {
"d": "1,2–2 g IV dalam 20 menit dosis tunggal (setelah konsul senior) bila APE <50% dengan respons bronkodilator awal buruk; dosis ulang belum dinilai",
"s": "BTS/SIGN 158 (2019)"
},
"Omeprazol": {
"d": "GERD/ulkus duodenum 20 mg 1x/hari 4 minggu; esofagitis erosif 20 mg 4–8 minggu; H. pylori 20 mg 2x/hari + amoksisilin 1 g + klaritromisin 500 mg 2x/hari 10–14 hari. Perdarahan SCBA: PPI dimulai saat datang; setelah endoskopi dosis tinggi 72 jam (mis. 80 mg IV bolus lalu 8 mg/jam, atau intermiten 40 mg 2x/hari), lalu 2x/hari sampai hari 14 untuk lesi risiko tinggi",
"s": "Label FDA omeprazol (rev. Feb 2022); AAFP Upper GI Bleeding 2020 (ACG)",
"n": "rincian 80 mg bolus + 8 mg/jam = regimen ACG (sekunder)"
},
"Loperamid": {
"d": "Diare akut: 4 mg lalu 2 mg tiap BAB cair, maks 16 mg/hari; jangan pada diare berdarah/demam tinggi (disentri)",
"s": "Label FDA loperamid (Drugs.com, Agu 2026)"
},
"Vitamin K1 (fitomenadion)": {
"d": "Reversal antikoagulan: 2,5–10 mg SC/IM/IV (s/d 25–50 mg dosis tunggal); IV ≤1 mg/menit; cek INR 6–8 jam, ulang bila masih memanjang. Peringatan kotak: anafilaksis pada IV/IM, pakai rute itu hanya bila SC tak memungkinkan (perdarahan mayor: IV + PCC)",
"s": "Label FDA fitomenadion injeksi (rev. Okt 2025)"
},
"Furosemid": {
"d": "Edema paru akut: 40 mg IV pelan 1–2 menit; bila respons kurang dalam 1 jam naikkan ke 80 mg IV pelan. Edema: 20–40 mg IV/IM, ulang atau naikkan 20 mg setelah ≥2 jam. Pengguna furosemid kronis: 1–2,5× dosis oral harian (ESC HF)",
"s": "Label FDA furosemid injeksi (rev. Nov 2024)",
"n": "1–2,5× dosis oral = ESC HF 2021 (sekunder)"
},
"Heparin (UFH)": {
"d": "Label: bolus 5000 unit IV lalu 20.000–40.000 unit/24 jam; profilaksis 5000 unit SC tiap 8–12 jam. Berbasis BB untuk DVT/EP: bolus 80 unit/kg lalu 18 unit/kg/jam (nomogram Raschke), target aPTT 1,5–2,5× (MSD). SKA: lihat regimen PNPK di atas",
"s": "Label FDA heparin (rev. Nov 2024); MSD Medications for DVT (2026)",
"n": "80/18 unit/kg = nomogram Raschke/ACCP (sekunder)"
},
"Klorfeniramin (CTM)": {
"d": "4 mg tiap 4–6 jam, maks 24 mg/hari",
"s": "SmPC Chlorphenamine 4 mg (rev. Sep 2024)"
},
"Setirizin": {
"d": "10 mg 1x/hari; eGFR 30–59: 5 mg/hari; 15–29: 5 mg tiap 2 hari; <15/dialisis: KI",
"s": "SmPC Zirtek 10 mg (Jul 2021)"
},
"Loratadin": {
"d": "10 mg 1x/hari; gangguan hati berat: mulai 10 mg selang sehari",
"s": "SmPC Loratadine 10 mg (Apr 2022)"
},
"Dimenhidrinat": {
"d": "50–100 mg oral tiap 4–6 jam, maks 400 mg/24 jam",
"s": "FDA OTC monograph 21 CFR 336.50"
},
"Dekstrometorfan": {
"d": "10–20 mg tiap 4 jam atau 30 mg tiap 6–8 jam, maks 120 mg/24 jam",
"s": "FDA OTC monograph 21 CFR 341.74"
},
"Gliseril guaiakolat (guaifenesin)": {
"d": "200–400 mg tiap 4 jam, maks 2,4 g/24 jam",
"s": "FDA OTC monograph 21 CFR 341.78"
},
"Ambroksol": {
"d": "30 mg 3x/hari",
"s": "HealthHub Singapura/HSA ambroksol (2016, ditinjau Nov 2023)"
},
"Bromheksin": {
"d": "8 mg 3x/hari",
"s": "SmPC Bisolvon 8 mg (Swedia, Sep 2023)"
},
"Hiosin butilbromida": {
"d": "Injeksi: 20 mg IV/IM, ulang setelah 30 menit bila perlu, maks 100 mg/hari. Oral 10–20 mg 3–4x/hari",
"s": "SmPC Buscopan ampul 20 mg/mL (rev. Des 2025)",
"n": "dosis oral belum dibuka ulang"
},
"Albendazol": {
"d": "Askariasis & cacing tambang: 400 mg dosis tunggal (perut kosong); trikuriasis 400 mg 1x/hari 3 hari (dosis dewasa = anak ≥2 th). Label FDA hanya untuk hidatid/neurosistiserkosis: 400 mg 2x/hari (≥60 kg)",
"s": "CDC Clinical Care of STH (Jun 2024); label FDA albendazol (rev. Jul 2026)"
},
"Pirantel pamoat": {
"d": "Askariasis/enterobiasis: 11 mg/kg dosis tunggal (maks 1 g; kartu lama 10 mg/kg). Cacing tambang (CDC): 11 mg/kg 1x/hari 3 hari, maks 1 g",
"s": "CDC Clinical Care of STH (Jun 2024)",
"n": "dosis tunggal askariasis/enterobiasis = label OTC (belum dibuka ulang)"
},
"Asam traneksamat": {
"d": "Trauma: 1 g IV dalam 10 menit lalu 1 g dalam 8 jam, mulai ≤3 jam sejak cedera (CRASH-2; >3 jam kemungkinan tidak bermanfaat). HPP: 1 g IV dalam 10 menit ≤3 jam, ulang 1 g bila masih berdarah setelah 30 menit (WHO)",
"s": "CRASH-2 (Health Technol Assess 2013;17(10))",
"n": "regimen HPP = WHO 2017 (dicocokkan di kartu HPP)"
},
"Enoksaparin": {
"s": "PNPK SKA KMK 876/2026 Tabel 10; MSD Medications for DVT (2026): DVT 1 mg/kg tiap 12 jam atau 1,5 mg/kg 1x/hari"
},
"Alteplase": {
"s": "PNPK SKA KMK 876/2026 Tabel 10 (STEMI); AHA/ASA 2026 (stroke)"
},
"Transfusi PRC": {
"d": "1 kantong PRC dewasa menaikkan Hb ±1 g/dL; beri satu kantong lalu nilai ulang. Ambang restriktif dewasa stabil Hb ≤7 g/dL; bedah ortopedi/jantung atau penyakit kardiovaskular ≤8 g/dL; perdarahan SCBA ≤8 (ACG 2021). Risiko TACO: transfusi pelan (s/d 4 jam/kantong)",
"s": "AAFP Blood Product Transfusion in Adults (Jul 2020); AAFP Upper GI Bleeding 2020"
}
};
