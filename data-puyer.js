/* Komponen puyer anak.
   d = dosis mg/kg/HARI (dibagi frekuensi puyer)  atau  k = mg/kg/KALI (per bungkus)
   mx = maks per hari (mg) untuk anak <12 th;  tab = kekuatan tablet (mg);  usia = usia minimal
   fornas: true bila tablet tercantum di Fornas 2026 */
window.PUYER = [
 {id:'amb',n:'Ambroksol',d:1.5,mx:45,tab:[30],usia:'≥2 th',fornas:false,on:1,
  x:'Mukolitik. Label: 2–5 th 22,5 mg/hari; 6–12 th 30–45 mg/hari dibagi 2–3. Tidak tercantum di Fornas 2026.',src:'SmPC ambroksol'},
 {id:'sal',n:'Salbutamol',d:0.3,mx:6,tab:[2,4],usia:'≥2 th',fornas:true,on:1,
  x:'Hanya bila ada wheezing/bronkospasme. 0,1 mg/kg/kali 3x/hari (maks 2 mg/kali). Inhalasi lebih baik.',src:'BNFc; GINA'},
 {id:'dex',n:'Deksametason',d:0.15,mx:4.5,tab:[0.5],usia:'',fornas:true,on:1,
  x:'Antiinflamasi 0,08–0,3 mg/kg/hari dibagi tiap 6–12 jam. Hanya bila ada indikasi (alergi berat, asma, croup), bukan rutin batuk-pilek; singkat 3–5 hari.',src:'Lexicomp pediatric dexamethasone; Cochrane croup'},
 {id:'cet',n:'Setirizin',d:0.25,mx:10,tab:[10],usia:'≥6 bln',fornas:true,on:1,
  x:'Dosis harian 0,25 mg/kg (6–23 bln 2,5 mg; 2–5 th 2,5–5 mg; ≥6 th 5–10 mg). Idealnya 1x/hari; bila dicampur puyer, dosis harian dibagi rata.',src:'FDA label cetirizine'},
 {id:'ctm',n:'Klorfeniramin (CTM)',d:0.35,mx:12,tab:[4],usia:'≥2 th (batuk-pilek ≥4 th)',fornas:true,
  x:'0,35 mg/kg/hari dibagi 3–4 (maks 2 mg/kali pada <12 th). Sedatif; hindari pada batuk berdahak.',src:'NHS; Children\'s Colorado'},
 {id:'brm',n:'Bromheksin',d:0.45,mx:12,tab:[8],usia:'≥2 th',fornas:false,
  x:'Label: 2–5 th 2 mg 3x; 6–12 th 4 mg 3x. Pilih salah satu dengan ambroksol. Tidak tercantum di Fornas 2026.',src:'HealthHub Singapore'},
 {id:'gg',n:'Gliseril guaiakolat (GG)',d:15,mx:600,tab:[100],usia:'≥4 th',fornas:false,
  x:'4–6 th 50–100 mg/kali; 6–12 th 100–200 mg/kali. Tidak tercantum di Fornas 2026.',src:'Mayo Clinic/USP'},
 {id:'pred',n:'Prednison',d:1,mx:40,tab:[5],usia:'',fornas:true,
  x:'1–2 mg/kg/hari (maks 20 mg <2 th, 30 mg 2–5 th, 40 mg 6–11 th). Lebih baik 1x pagi, bukan dicampur puyer batuk.',src:'GINA 2024'},
 {id:'mp',n:'Metilprednisolon',d:0.8,mx:32,tab:[4],usia:'',fornas:true,
  x:'Setara prednison (4 mg MP = 5 mg prednison). Hanya bila indikasi steroid.',src:'BNFc'},
 {id:'pct',n:'Parasetamol',k:10,mx:2000,tab:[500],usia:'',fornas:true,
  x:'10–15 mg/kg/kali. Lebih baik terpisah (diberikan hanya saat demam), maks 60 mg/kg/hari.',src:'BNFc; IDAI'},
 {id:'dom',n:'Domperidon',k:0.25,mx:30,tab:[10],usia:'',fornas:true,
  x:'0,25 mg/kg/kali maks 3x/hari, maks 7 hari. EMA: tidak dianjurkan <12 th/<35 kg.',src:'EMA 2014'},
];
