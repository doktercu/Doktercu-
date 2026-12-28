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
}
};
