/* Status verifikasi dosis (dicocokkan langsung ke sumber yang dibuka pada 27–28 Des 2026).
   VER[nama obat] = {r:[indeks regimen yang sudah dicocokkan, mulai 0] atau 'all', s:'sumber yang dibuka', n:'catatan perbedaan'}
   Regimen yang TIDAK tercantum di sini tampil "belum terverifikasi". */
window.VER_DATE = '28 Des 2026';
(function () {
const QLD = 'QLD Children\'s Health – Resuscitation emergency drug dosage (Paediatric Sepsis Program)';
const RCHab = 'RCH Melbourne Antimicrobial guidelines (Okt 2026)';
const RCHan = 'RCH Melbourne Acute pain management (Okt 2024)';
const QAS = 'QLD CHQ-GDL-60002 Asthma flowchart v5.0';
window.VER = {
'Parasetamol': {r: 'all', s: RCHan},
'Ibuprofen': {r: 'all', s: RCHan},
'Morfin': {r: 'all', s: QLD + '; ' + RCHan},
'Fentanil': {r: 'all', s: QLD + '; ' + RCHan},
'Tramadol': {r: 'all', s: 'FDA Drug Safety Communication 2017; ' + RCHan + ' (boleh >12 th)'},
'Ketorolak': {r: [], s: '', n: 'Label FDA (Drugs.com, Jul 2026): ketorolak tidak diindikasikan untuk anak. Dosis anak ini off-label dan belum dicocokkan ke pedoman.'},
'Amoksisilin': {r: [0, 1], s: RCHab + '; MSF Clinical guidelines'},
'Amoksisilin-klavulanat': {r: 'all', s: RCHab},
'Ampisilin': {r: [0], s: RCHab},
'Gentamisin': {r: 'all', s: RCHab},
'Seftriakson': {r: 'all', s: RCHab + '; MSF Enteric fevers (Mar 2024)'},
'Sefotaksim': {r: 'all', s: RCHab},
'Seftazidim': {r: 'all', s: RCHab},
'Sefiksim': {r: [1], s: 'MSF Enteric fevers (Mar 2024)'},
'Kotrimoksazol': {r: 'all', s: RCHab},
'Azitromisin': {r: 'all', s: RCHab + '; MSF Enteric fevers (Mar 2024)'},
'Klindamisin': {r: 'all', s: RCHab},
'Metronidazol': {r: [0], s: RCHab},
'Benzatin benzilpenisilin': {r: 'all', s: RCHab, n: 'RCH memakai batas BB 20 kg (<20 kg 600.000 IU; >20 kg 1,2 juta IU); AHA memakai 27 kg.'},
'Asiklovir': {r: [1], s: RCHab},
'Klorfeniramin (CTM)': {r: 'all', s: 'NHS; FDA OTC (dicek 27 Des 2026)'},
'Setirizin': {r: [0], s: 'Label cetirizine oral solution (rev. 08/2025): 6–23 bln 2,5 mg 1x (12–23 bln maks 2,5 mg 2x); 2–5 th maks 5 mg/hari'},
'Deksametason': {r: 'all', s: 'Micromedex via Drugs.com (Feb 2026); ' + QAS},
'Metilprednisolon': {r: [0], s: QAS},
'Hidrokortison': {r: [0], s: QAS + '; ' + QLD},
'Prednison / prednisolon': {r: 'all', s: QAS + '; GINA'},
'Salbutamol': {r: 'all', s: QAS + '; NSW ECAT; Mayo Clinic/Micromedex (oral, Nov 2026)'},
'Ipratropium bromida': {r: 'all', s: QAS},
'Epinefrin nebul (croup)': {r: 'all', s: 'MSF Medical Guidelines; Queensland Children\'s Health'},
'Ambroksol': {r: 'all', s: 'SmPC ambroksol (Thailand FDA); EMA PRAC 2016'},
'Bromheksin': {r: 'all', s: 'HealthHub Singapore; SmPC'},
'Gliseril guaiakolat (guaifenesin)': {r: 'all', s: 'FDA OTC monograph; Mayo Clinic'},
'Aminofilin': {r: [0], s: QLD},
'Magnesium sulfat (asma)': {r: 'all', s: 'RCH Acute asthma (Jul 2023); ' + QAS},
'Ondansetron': {r: 'all', s: 'RCH Gastroenteritis CPG'},
'Domperidon': {r: 'all', s: 'EMA 2014; MHRA 2019'},
'Epinefrin (adrenalin)': {r: [0, 1], s: QLD + '; SOP anafilaksis anak (dimuat di WHO platform, 2017)'},
'Atropin': {r: [0], s: QLD + '; AHA PALS 2025'},
'Amiodaron': {r: [0], s: QLD},
'Adenosin': {r: 'all', s: QLD + ' (dosis ke-3: 0,3 mg/kg)'},
'Kalsium glukonas 10%': {r: 'all', s: QLD + '; AHA PALS'},
'Natrium bikarbonat 8,4%': {r: 'all', s: QLD},
'Dekstrosa': {r: [0], s: QLD},
'Flumazenil': {r: 'all', s: QLD},
'Kristaloid (NaCl 0,9% / RL)': {r: [0], s: QLD},
'Kalium klorida (KCl)': {r: 'all', s: 'RCH Hypokalaemia (Okt 2024)'},
'Insulin reguler': {r: 'all', s: 'RCH Diabetic ketoacidosis (Jul 2025): 0,1 unit/kg/jam; 0,05 bila <5 th, transfer, atau GD awal <15 mmol/L; tanpa bolus'},
'Manitol 20%': {r: 'all', s: QLD + '; RCH DKA (Jul 2025)'},
'NaCl 3%': {r: [0], s: QLD + '; RCH DKA (Jul 2025)'},
'Diazepam': {r: [0], s: 'AES 2016 (Glauser dkk.)'},
'Midazolam': {r: [1, 2], s: 'AES 2016; ' + QLD + ' (QLD: IM 0,2 mg/kg; intranasal/bukal 0,3 mg/kg)'},
'Fenitoin': {r: [0], s: QLD},
'Fenobarbital': {r: [0], s: QLD},
'Levetiracetam': {r: [0], s: QLD + '; ESETT (NEJM 2019)'},
'Ketamin': {r: [0], s: QLD},
'Propofol': {r: 'all', s: QLD + ' (anak 2–3 mg/kg)'},
'Rokuronium': {r: 'all', s: QLD},
'Suksinilkolin': {r: 'all', s: QLD + ' (anak 2 mg/kg)'},
'Asam traneksamat': {r: 'all', s: QLD},
'Magnesium sulfat (preeklampsia/eklampsia)': {r: 'all', s: 'Cochrane CD007388 (Duley dkk.): Zuspan 4 g IV + 1 g/jam; Pritchard 4 g IV + 5 g IM tiap 4 jam'},
};
/* Komponen puyer */
window.VER_PUY = {
amb: 'SmPC ambroksol (Thailand FDA)', sal: 'Mayo Clinic/Micromedex (Nov 2026)', dex: 'Micromedex via Drugs.com: anti-inflamasi 0,02–0,3 mg/kg/hari',
cet: 'Label cetirizine (rev. 08/2025)', ctm: 'NHS; FDA OTC', brm: 'HealthHub Singapore; SmPC', gg: 'FDA OTC monograph', pct: RCHan, dom: 'EMA 2014'
};
})();
