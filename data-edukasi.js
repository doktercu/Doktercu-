/* Edukasi pasien & keluarga per penyakit — Doktercu Jaga IGD
   Kunci = nama kartu penyakit PERSIS (p.n). Bahasa sehari-hari, kalimat pendek, siap dibacakan.
   Bagian: apa (penyakitnya apa), obat (cara pakai obat), rumah (perawatan di rumah), cegah (pencegahan),
   bahaya (segera kembali ke IGD bila), kontrol (kapan kontrol), tb (pertanyaan teach-back),
   rawat (penjelasan untuk keluarga bila pasien dirawat).
   vb = bagian yang SUDAH dicocokkan ke sumber di src; bagian lain tampil "belum terverifikasi".
   cat = catatan untuk dokter (perbedaan pedoman, hal yang perlu disesuaikan). Tidak ditampilkan ke pasien. */
window.EDUKASI = Object.assign(window.EDUKASI || {}, {

'Kejang demam': {
 apa: [
  'Kejang demam adalah kejang yang muncul karena demam pada anak kecil, biasanya usia 6 bulan sampai 5 tahun.',
  'Otak anak kecil belum matang, jadi saat suhu badan naik, otaknya lebih mudah "korsleting" sebentar.',
  'Kejang ini memang terlihat menakutkan, tetapi kejang demam yang singkat tidak merusak otak dan tidak membuat anak jadi bodoh.',
  'Ini bukan epilepsi (ayan). Risiko epilepsi di kemudian hari hanya sedikit lebih tinggi dan tetap jarang.',
  'Sekitar 3 dari 10 anak bisa kejang lagi saat demam berikutnya. Ini bukan salah orang tua.'
 ],
 obat: [
  'Obat penurun panas (parasetamol) diberikan supaya anak nyaman. Obat ini TIDAK mencegah kejang, jadi kejang tetap bisa terjadi walau sudah minum obat.',
  'Berikan parasetamol sesuai takaran berat badan yang ditulis dokter. Jangan lebih sering dari yang ditulis.',
  'Bila dokter membekali obat kejang lewat dubur, pakai hanya sesuai cara dan waktu yang diajarkan dokter.'
 ],
 rumah: [
  'Bila anak kejang lagi: tetap tenang dan lihat jam, catat kapan kejang mulai dan berhenti.',
  'Baringkan anak di tempat datar dan aman. Jauhkan benda keras atau tajam. Lindungi kepalanya dengan bantal atau tangan.',
  'JANGAN memasukkan apa pun ke mulut anak: sendok, jari, kopi, gula, atau minyak.',
  'JANGAN menahan atau memegangi gerakan anak, dan jangan memberi minum saat kejang.',
  'JANGAN menyiram atau mengompres dengan air dingin atau es.',
  'Setelah kejang berhenti, miringkan badan anak supaya ludah keluar dan napasnya lega. Anak mengantuk sebentar itu wajar.',
  'Saat demam: beri minum cukup, pakaikan baju tipis, biarkan anak istirahat.'
 ],
 cegah: [
  'Kejang demam tidak bisa dicegah sepenuhnya, bahkan dengan obat panas.',
  'Tetap lanjutkan imunisasi anak sesuai jadwal.'
 ],
 bahaya: [
  'Kejang lebih dari 5 menit.',
  'Kejang lagi dalam 24 jam.',
  'Kejang atau kaku hanya di satu sisi badan.',
  'Anak masih sangat mengantuk atau sulit dibangunkan lebih dari 1 jam setelah kejang berhenti.',
  'Leher kaku, muntah terus, ubun-ubun menonjol, atau muncul bintik merah keunguan di kulit.',
  'Anak sesak, bibir kebiruan, atau tidak mau minum sama sekali.'
 ],
 kontrol: 'Kontrol ke dokter bila demam belum turun dalam 2–3 hari, untuk mencari sumber demamnya.',
 tb: [
  'Coba Bapak/Ibu ulangi: apa yang dilakukan bila anak kejang lagi di rumah?',
  'Apa yang tidak boleh dimasukkan ke mulut anak saat kejang?',
  'Sebutkan 2 tanda yang membuat anak harus langsung dibawa ke IGD.'
 ],
 rawat: [
  'Anak dirawat supaya bisa diamati, karena kejangnya lama, berulang, atau anak belum sadar penuh.',
  'Dokter akan mencari sumber demam dan memastikan tidak ada infeksi di otak.',
  'Bila kejang muncul lagi di rumah sakit, obat kejang bisa langsung diberikan.'
 ],
 src: ['NHS: Febrile seizures (diakses 28 Des 2026)', 'IDAI: Rekomendasi Penatalaksanaan Kejang Demam 2016', 'AAP Febrile Seizures 2011'],
 vb: 'apa,obat,rumah,bahaya',
 cat: 'Tanda bahaya dicocokkan ke NHS (kejang >5 menit, berulang <24 jam, satu sisi, mengantuk >1 jam) + kriteria konsul di kartu. Waktu kontrol adalah saran umum, belum dicocokkan. NHS: jangan mendinginkan anak dengan air dingin.'
},

'Gastroenteritis akut dengan dehidrasi': {
 apa: [
  'Diare adalah buang air besar cair 3 kali atau lebih dalam sehari.',
  'Penyebab tersering adalah kuman, paling sering virus. Biasanya sembuh sendiri dalam beberapa hari.',
  'Yang berbahaya bukan diarenya, tetapi tubuh kehilangan banyak air dan garam (dehidrasi). Karena itu cairan harus terus diganti.'
 ],
 obat: [
  'Oralit: larutkan 1 bungkus dalam 1 gelas (200 mL) air matang. Jangan ditambah gula atau air lebih sedikit.',
  'Beri oralit setiap kali mencret: anak di bawah 2 tahun ½ gelas (50–100 mL), anak 2 tahun ke atas ½–1 gelas (100–200 mL). Dewasa minum sebanyak mungkin.',
  'Minumkan sedikit-sedikit tapi sering, pakai sendok atau gelas. Bila muntah, tunggu 10 menit lalu lanjutkan lebih pelan.',
  'Oralit yang sudah dilarutkan dibuang setelah 24 jam.',
  'Zinc (anak): 1 kali sehari selama 10 hari berturut-turut, walau diare sudah berhenti. Bayi di bawah 6 bulan ½ tablet, 6 bulan ke atas 1 tablet.',
  'Jangan beri obat penghenti diare pada anak. Antibiotik hanya bila dokter meresepkan (misalnya diare berdarah).'
 ],
 rumah: [
  'Teruskan ASI, bahkan lebih sering dan lebih lama dari biasanya.',
  'Tetap makan seperti biasa, porsi kecil tapi sering. Jangan dipuasakan.',
  'Hindari minuman bersoda dan minuman sangat manis karena bisa memperberat diare.',
  'Cuci tangan dengan sabun setelah membersihkan anak atau mengganti popok.'
 ],
 cegah: [
  'Cuci tangan dengan sabun sebelum makan, sebelum menyiapkan makanan, dan setelah buang air atau mengganti popok.',
  'Minum air yang sudah dimasak. Simpan makanan tertutup.',
  'ASI eksklusif 6 bulan. Lengkapi imunisasi, termasuk rotavirus.'
 ],
 bahaya: [
  'Anak sangat lemas, sulit dibangunkan, atau tidak sadar.',
  'Kejang.',
  'Tidak bisa minum atau menyusu, atau memuntahkan semua yang diminum.',
  'Tinja berdarah.',
  'Timbul demam, atau anak tampak makin sakit.',
  'Mata cekung, mulut sangat kering, atau sangat jarang kencing.'
 ],
 kontrol: 'Kontrol kembali bila diare belum membaik dalam 5 hari.',
 tb: [
  'Coba tunjukkan cara membuat oralit: berapa banyak air untuk 1 bungkus?',
  'Berapa banyak oralit setiap kali anak mencret?',
  'Berapa hari zinc diminum?',
  'Sebutkan tanda yang membuat anak harus segera dibawa kembali.'
 ],
 rawat: [
  'Pasien dirawat karena kekurangan cairan cukup berat atau tidak bisa minum, sehingga cairan perlu diberikan lewat infus.',
  'Dokter dan perawat akan menghitung cairan masuk dan keluar, termasuk kencing. Tolong catat atau sampaikan setiap kali pasien BAB, muntah, atau kencing.',
  'Bila sudah bisa minum dengan baik dan tidak lemas, infus dihentikan dan pasien bisa pulang.'
 ],
 src: ['WHO Pocket Book of Hospital Care for Children (Rencana A: jumlah oralit, tanda kembali segera, kontrol 5 hari)', 'Kemenkes: LINTAS Diare & MTBS 2022 (zinc 10 hari)', 'WHO The Treatment of Diarrhoea 2005'],
 vb: 'apa,obat,bahaya,kontrol',
 cat: 'Zinc: Kemenkes/LINTAS Diare 10 hari (sesuai kartu); WHO Pocket Book 2013 menulis 10–14 hari. Tanda kembali segera WHO: letargi, tidak sadar, kejang, tidak bisa makan/minum; ditambah tinja berdarah & demam dari MTBS (belum dicocokkan langsung ke buku MTBS 2022).'
},

'Asma bronkial (serangan ringan–sedang)': {
 apa: [
  'Asma adalah saluran napas yang sangat sensitif. Saat kambuh, saluran napas menyempit, bengkak, dan berlendir, sehingga napas berbunyi (mengi) dan terasa sesak.',
  'Asma tidak menular. Asma tidak bisa hilang total, tetapi bisa dikendalikan sehingga hidup bisa normal: sekolah, kerja, dan olahraga.',
  'Kekambuhan biasanya dipicu oleh flu, asap rokok, debu, udara dingin, bulu hewan, atau lupa memakai obat pengendali.'
 ],
 obat: [
  'Obat pelega (salbutamol, biasanya inhaler warna biru) dipakai saat sesak. Kocok dulu, pakai spacer bila ada.',
  'Bila dokter memberi tablet atau sirup steroid, minum sampai habis sesuai jumlah hari yang ditulis, walau sesak sudah hilang.',
  'Bila diberi obat pengendali (inhaler steroid atau kombinasi), pakai SETIAP HARI walau tidak sesak. Berkumur dan buang airnya setelah memakai inhaler steroid.',
  'Minta perawat atau dokter mengecek cara Bapak/Ibu memakai inhaler sebelum pulang.'
 ],
 rumah: [
  'Bila sesak kambuh: duduk tegak dan tetap tenang.',
  'Semprot obat pelega 1 kali setiap 30–60 detik sampai lega, paling banyak 10 semprotan. Kocok inhaler di antara semprotan. Bila dokter memberi rencana tertulis dengan jumlah berbeda, ikuti rencana itu.',
  'Bila tidak membaik setelah 10 semprotan, atau memburuk kapan saja, langsung ke IGD. Jangan menyetir sendiri.',
  'Jauhi asap rokok, asap obat nyamuk bakar, dan debu. Jangan merokok di dalam rumah.'
 ],
 cegah: [
  'Pakai obat pengendali setiap hari sesuai resep.',
  'Kenali dan hindari pemicu asma Bapak/Ibu.',
  'Bawa obat pelega ke mana pun.',
  'Vaksin influenza tiap tahun dianjurkan bila tersedia.'
 ],
 bahaya: [
  'Sesak sampai sulit bicara, hanya bisa mengucapkan kata per kata, atau tidak bisa makan atau menyusu.',
  'Bibir atau kuku kebiruan.',
  'Sangat lemas, mengantuk, atau bingung.',
  'Obat pelega tidak menolong, atau sesak kambuh lagi dalam waktu singkat.',
  'Tarikan dada ke dalam yang kuat atau napas sangat cepat (pada anak).'
 ],
 kontrol: 'Kontrol ke dokter dalam 2 hari, paling lambat 1 minggu, walau sudah merasa baik, untuk mengatur obat pengendali.',
 tb: [
  'Coba tunjukkan cara memakai inhaler dan spacer.',
  'Bila sesak kambuh di rumah, berapa semprot obat pelega yang dipakai, dan kapan harus ke IGD?',
  'Obat mana yang dipakai setiap hari, dan obat mana yang hanya saat sesak?'
 ],
 rawat: [
  'Pasien dirawat karena sesaknya berat atau belum membaik setelah obat uap berulang di IGD.',
  'Di ruangan, pasien mendapat oksigen, obat uap berkala, dan obat anti radang. Napas dan kadar oksigen dipantau.',
  'Tolong jauhkan dari asap rokok dan beri tahu perawat bila sesak bertambah atau pasien tampak mengantuk.'
 ],
 src: ['NHS: Asthma attack (diakses 28 Des 2026)', 'GINA 2024', 'PNPK Asma Kemenkes'],
 vb: 'rumah,bahaya,kontrol',
 cat: 'Langkah serangan di rumah (1 semprot tiap 30–60 dtk, maks 10) & kontrol "dalam 2 hari" dari NHS; kartu menulis kontrol 2–7 hari (GINA). Inhaler AIR/MART (ICS-formoterol): NHS 1 semprot tiap 1–3 menit maks 6; sesuaikan bila pasien memakai budesonid-formoterol sebagai pelega.'
},

'Demam dengue & demam berdarah dengue (tanpa syok)': {
 apa: [
  'Demam berdarah disebabkan virus yang ditularkan gigitan nyamuk Aedes. Tidak menular langsung dari orang ke orang.',
  'Demam tinggi biasanya berlangsung 2–7 hari, disertai pegal, sakit kepala, nyeri di belakang mata, atau bintik merah.',
  'PENTING: masa paling berbahaya justru saat demam mulai turun, sekitar hari ke-3 sampai ke-7 sakit. Saat itu pembuluh darah bisa bocor. Demam turun belum tentu sembuh.',
  'Tidak ada obat pembunuh virusnya. Kunci sembuh adalah cukup minum dan diawasi ketat.'
 ],
 obat: [
  'Untuk demam dan pegal, pakai parasetamol saja sesuai takaran dokter (umumnya tiap 6 jam bila perlu, maksimal 4 kali sehari).',
  'JANGAN minum ibuprofen, aspirin, asam mefenamat, atau obat pereda nyeri lain tanpa tanya dokter, karena bisa memicu perdarahan.',
  'Hindari suntikan ke otot selama sakit.',
  'Jamu atau suplemen tidak menggantikan minum yang cukup.'
 ],
 rumah: [
  'Istirahat sebanyak mungkin.',
  'Minum banyak: air putih, oralit, jus buah, susu, atau kuah sup.',
  'Perhatikan kencing. Kencing yang jarang atau sedikit adalah tanda kurang cairan.',
  'Bila demam tinggi, boleh diseka dengan air biasa (tidak dingin).',
  'Tidur memakai kelambu atau losion anti nyamuk selama demam, supaya nyamuk tidak menularkan ke anggota keluarga lain.'
 ],
 cegah: [
  '3M Plus: menguras dan menutup tempat air, mendaur ulang barang bekas yang bisa menampung air.',
  'Pasang kasa nyamuk di jendela, pakai losion anti nyamuk, baju lengan panjang.',
  'Bila ada anggota keluarga lain yang demam, segera periksakan.'
 ],
 bahaya: [
  'Nyeri perut hebat, atau muntah terus (3 kali atau lebih dalam sehari).',
  'Mimisan, gusi berdarah, muntah darah, atau BAB hitam atau berdarah.',
  'Bintik atau bercak merah di kulit bertambah banyak.',
  'Sangat lemas, gelisah, rewel, atau mengantuk terus.',
  'Tangan dan kaki dingin, pucat, atau lembap.',
  'Sesak napas.',
  'Jarang kencing, atau tidak kencing lebih dari 4–6 jam.',
  'Tanda-tanda ini sering muncul 1–2 hari setelah demam turun. Jangan menunggu: datang ke IGD saat itu juga.'
 ],
 kontrol: 'Kontrol setiap hari (periksa darah) sampai 2 hari bebas demam, walau merasa sudah baik.',
 tb: [
  'Kapan masa paling berbahaya demam berdarah?',
  'Obat apa yang boleh diminum untuk demam, dan obat apa yang tidak boleh?',
  'Sebutkan 3 tanda yang membuat Bapak/Ibu harus segera kembali.'
 ],
 rawat: [
  'Pasien dirawat karena ada tanda bahaya atau perlu cairan infus dan pemantauan darah.',
  'Darah akan diperiksa berulang (biasanya beberapa kali sehari). Ini untuk mengatur jumlah infus, bukan karena kondisinya pasti memburuk.',
  'Trombosit rendah tidak selalu butuh transfusi. Yang paling penting adalah cairan yang pas: tidak kurang, tidak berlebihan.',
  'Tolong catat jumlah minum dan kencing, dan segera panggil perawat bila pasien nyeri perut, muntah, gelisah, atau tangan kaki dingin.'
 ],
 src: ['CDC: Dengue treatment / home care (diakses 28 Des 2026)', 'CDC: Home care for a dengue patient (lembar keluarga)', 'PNPK Tata Laksana Infeksi Dengue Anak & Remaja Kemenkes 2021', 'WHO Dengue Guidelines 2009'],
 vb: 'apa,obat,rumah,bahaya,cegah',
 cat: 'Tanda bahaya & waktu munculnya (24–48 jam setelah demam turun) dari CDC. "Tidak kencing 4–6 jam" dari kartu perawatan rumah WHO 2009 (belum dicocokkan langsung). Kontrol harian sampai 48 jam bebas demam mengikuti kartu.'
},

'Cedera kepala': {
 apa: [
  'Benturan di kepala bisa membuat sakit kepala, pusing, mual, atau sulit konsentrasi. Pada cedera ringan, keluhan ini biasanya membaik sendiri dalam 2 minggu.',
  'Saat ini dokter menilai cederanya ringan dan aman dirawat di rumah.',
  'Namun ada perdarahan di dalam kepala yang bisa muncul belakangan. Karena itu pasien harus diawasi di rumah dan keluarga perlu tahu tanda bahayanya.'
 ],
 obat: [
  'Untuk sakit kepala pakai parasetamol sesuai takaran.',
  'Jangan minum obat tidur atau obat penenang kecuali dari dokter.',
  'Bila pasien minum obat pengencer darah, beri tahu dokter.'
 ],
 rumah: [
  'Harus ada orang dewasa yang menemani pasien paling tidak 24 jam pertama.',
  'Istirahat dan hindari stres. Pasien boleh tidur bila mengantuk.',
  'Kompres dingin (es dibungkus kain) pada benjolan, sebentar-sebentar, pada beberapa hari pertama.',
  'Jangan minum alkohol atau memakai obat terlarang.',
  'Jangan menyetir sampai benar-benar pulih. Jangan kembali bekerja atau sekolah sebelum merasa baik.',
  'Jangan olahraga kontak (sepak bola, bela diri) paling tidak 3 minggu. Anak sebaiknya tidak bermain kasar beberapa hari.'
 ],
 cegah: [
  'Pakai helm saat naik motor atau sepeda, dan sabuk pengaman di mobil.',
  'Awasi anak di tempat tinggi, tangga, dan jendela.',
  'Untuk lansia: lantai tidak licin, penerangan cukup, pegangan di kamar mandi.'
 ],
 bahaya: [
  'Sulit dibangunkan atau tidak bisa tetap terjaga.',
  'Muntah berulang.',
  'Sakit kepala makin hebat.',
  'Kejang.',
  'Bingung, bicara pelo, sulit memahami, atau perilaku berubah (lebih rewel, gelisah, tidak seperti biasanya).',
  'Lemah atau baal pada lengan atau tungkai, sulit berjalan atau keseimbangan terganggu.',
  'Pandangan kabur, ganda, atau pendengaran terganggu.',
  'Keluar cairan bening atau darah dari hidung atau telinga, atau memar di belakang telinga.'
 ],
 kontrol: 'Kontrol ke dokter bila keluhan masih ada setelah 2 minggu, atau bila ragu kapan aman menyetir, bekerja, sekolah, atau berolahraga.',
 tb: [
  'Siapa yang akan menemani di rumah selama 24 jam?',
  'Sebutkan 3 tanda yang membuat pasien harus segera dibawa kembali.',
  'Obat apa yang boleh dipakai untuk sakit kepala?'
 ],
 rawat: [
  'Pasien dirawat untuk diawasi ketat karena ada tanda cedera yang lebih berat atau perlu pemeriksaan CT scan kepala.',
  'Perawat akan memeriksa kesadaran, pupil mata, dan kekuatan anggota gerak berulang kali, termasuk malam hari.',
  'Bila ada perdarahan di dalam kepala, dokter bedah saraf akan menentukan perlu operasi atau tidak.',
  'Tolong segera beri tahu perawat bila pasien makin mengantuk, muntah, gelisah, atau bicaranya berubah.'
 ],
 src: ['NHS: Head injury and concussion (diakses 28 Des 2026)', 'NICE NG232 Head injury 2023'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Untuk cedera kepala RINGAN yang dipulangkan (sesuai butir kartu "pengawas 24 jam"). NHS: tidak perlu terus terjaga bila mengantuk; olahraga kontak tunda ≥3 minggu.'
},

'Vulnus laseratum & punctum': {
 apa: [
  'Luka robek atau luka tusuk sudah dibersihkan dan, bila perlu, dijahit.',
  'Luka butuh waktu untuk menyatu. Bekas luka akan memudar perlahan dalam beberapa bulan.',
  'Yang perlu dijaga: luka tetap bersih, tidak terinfeksi, dan jahitan dilepas pada waktunya.'
 ],
 obat: [
  'Untuk nyeri pakai parasetamol sesuai takaran.',
  'Bila diberi antibiotik, minum sampai habis sesuai jadwal.',
  'Bila mendapat suntikan tetanus, simpan catatannya. Tanyakan apakah perlu suntikan lanjutan.'
 ],
 rumah: [
  'Jaga luka tetap bersih dan kering. Ikuti petunjuk perawat kapan perban boleh dibuka dan luka boleh terkena air.',
  'Jangan menggaruk luka atau jahitan. Jangan berenang sampai luka sembuh dan jahitan dilepas.',
  'Angkat bagian yang luka (misalnya tangan atau kaki) lebih tinggi dari jantung untuk mengurangi bengkak.',
  'Jangan oleskan ramuan, kopi, atau pasta gigi ke luka.'
 ],
 cegah: [
  'Lengkapi imunisasi tetanus. Orang dewasa perlu ulangan tiap 10 tahun.',
  'Pakai sarung tangan dan alas kaki saat bekerja dengan benda tajam.'
 ],
 bahaya: [
  'Luka makin bengkak, makin merah, terasa panas, atau makin nyeri.',
  'Keluar nanah, berbau tidak sedap, atau berdarah lagi dan tidak berhenti dengan ditekan 10 menit.',
  'Demam atau badan terasa tidak enak.',
  'Garis merah menjalar dari luka, atau kelenjar di ketiak atau lipat paha membengkak.',
  'Jari terasa baal, kesemutan terus, atau sulit digerakkan.',
  'Kaku rahang atau sulit membuka mulut (curiga tetanus).'
 ],
 kontrol: 'Jahitan dilepas: kepala dan wajah 5–7 hari, di atas sendi (lutut, siku) 10–14 hari, bagian tubuh lain 7–10 hari. Kontrol luka lebih awal (sekitar 2 hari) bila luka kotor atau akibat gigitan.',
 tb: [
  'Kapan jahitannya harus dilepas, dan di mana?',
  'Sebutkan 3 tanda luka terinfeksi.',
  'Apa yang Bapak/Ibu lakukan bila luka berdarah lagi?'
 ],
 src: ['NHS: Cuts and grazes; How should I care for my stitches? (diakses 28 Des 2026)', 'CDC Tetanus 2024'],
 vb: 'rumah,bahaya,kontrol',
 cat: 'Waktu lepas jahitan dari NHS. "Kontrol ±2 hari untuk luka kotor/gigitan" belum dicocokkan (saran umum). Kaku rahang = tanda tetanus (CDC).'
},

'Luka bakar derajat 1 & 2 (ringan)': {
 apa: [
  'Luka bakar ringan merusak lapisan kulit bagian atas. Kulit merah, nyeri, dan kadang melepuh.',
  'Luka bakar kecil biasanya sembuh dalam sekitar 2 minggu bila dirawat bersih.',
  'Yang perlu dijaga: luka tidak terinfeksi dan balutan diganti sesuai jadwal.'
 ],
 obat: [
  'Untuk nyeri pakai parasetamol (atau obat nyeri lain dari dokter) sesuai takaran.',
  'Oleskan krim atau salep luka bakar hanya yang diberikan dokter.',
  'Bila mendapat suntikan tetanus, simpan catatannya.'
 ],
 rumah: [
  'Jangan memecahkan lepuh (gelembung).',
  'Jangan oleskan pasta gigi, mentega, minyak, kecap, atau ramuan.',
  'Jaga balutan tetap bersih dan kering. Jangan dibuka sendiri sebelum waktunya kontrol.',
  'Angkat tangan atau kaki yang terbakar lebih tinggi untuk mengurangi bengkak.',
  'Setelah sembuh, lindungi kulit baru dari sinar matahari.'
 ],
 cegah: [
  'Pertolongan pertama bila terkena luka bakar lagi: alirkan air mengalir biasa (bukan es) selama 20 menit, lepaskan cincin atau baju di sekitarnya (kecuali yang lengket), lalu tutup dengan plastik wrap bersih.',
  'Jauhkan anak dari dapur, air panas, setrika, dan kabel listrik.',
  'Letakkan termos dan panci panas di tempat yang tidak terjangkau anak.'
 ],
 bahaya: [
  'Luka makin merah, bengkak, berbau, atau bernanah.',
  'Demam, atau nyeri justru makin hebat.',
  'Balutan basah oleh cairan atau darah, atau lepas.',
  'Anak tampak lemas, tidak mau minum, atau jarang kencing.'
 ],
 kontrol: 'Kontrol untuk ganti dan periksa balutan sekitar 2 hari lagi (48 jam), atau sesuai jadwal dari dokter.',
 tb: [
  'Apa pertolongan pertama yang benar bila terkena luka bakar, dan berapa lama dialiri air?',
  'Apa yang tidak boleh dioleskan ke luka bakar?',
  'Kapan Bapak/Ibu harus kembali?'
 ],
 src: ['NHS: Burns and scalds (diakses 28 Des 2026)', 'ISBI Practice Guidelines for Burn Care 2016'],
 vb: 'apa,rumah,cegah',
 cat: 'Pertolongan pertama (air mengalir 20 menit, jangan pecahkan lepuh, jangan krim/minyak/mentega, plastik wrap) dari NHS. Tanda infeksi & waktu kontrol 48 jam mengikuti kartu; tanda bahaya belum dicocokkan ke sumber pasien.'
},

'Hipoglikemia ringan': {
 apa: [
  'Hipoglikemia artinya gula darah terlalu rendah. Otak sangat butuh gula, jadi saat gula turun muncul gemetar, keringat dingin, lapar, berdebar, pusing, atau bingung.',
  'Pada pasien diabetes, ini paling sering karena obat atau suntik insulin, telat atau kurang makan, olahraga berat, atau minum alkohol.',
  'Gula darah rendah yang tidak segera diatasi bisa membuat kejang atau pingsan, jadi pasien dan keluarga harus tahu cara menolongnya.'
 ],
 obat: [
  'Jangan menghentikan obat diabetes sendiri. Dokter mungkin mengubah dosis obat atau insulin; ikuti dosis baru yang ditulis.',
  'Bila memakai obat diabetes golongan sulfonilurea (misalnya glibenklamid, glimepirid) atau insulin kerja panjang, gula bisa turun lagi dalam 1–2 hari. Perhatikan lebih ketat.'
 ],
 rumah: [
  'Bila muncul gejala: segera makan atau minum yang manis, misalnya setengah gelas jus atau teh manis, atau 3–4 sendok teh gula dilarutkan dalam air.',
  'Bila punya alat, cek gula darah lagi 10–15 menit kemudian. Bila masih rendah atau masih bergejala, ulangi minum manis.',
  'Setelah membaik, makan makanan yang lebih "tahan lama": roti, biskuit, nasi, atau langsung makan besar.',
  'JANGAN memasukkan makanan atau minuman ke mulut orang yang tidak sadar, karena bisa tersedak. Baringkan miring dan segera bawa ke IGD.'
 ],
 cegah: [
  'Jangan melewatkan atau menunda waktu makan, terutama setelah minum obat atau suntik insulin.',
  'Selalu bawa permen atau gula di tas atau saku.',
  'Jangan minum alkohol tanpa makan. Saat olahraga berat, makan camilan tambahan.',
  'Cek gula darah teratur sesuai anjuran dokter. Beri tahu keluarga atau teman cara menolong.',
  'Setelah gula rendah, jangan menyetir paling tidak 45 menit setelah gula kembali normal.'
 ],
 bahaya: [
  'Pasien tidak sadar, kejang, atau tidak bisa menelan.',
  'Bingung atau tidak merespons normal walau sudah diberi minum manis.',
  'Gula tetap rendah atau gejala muncul lagi berulang dalam beberapa jam.',
  'Gula rendah terjadi setelah minum alkohol.'
 ],
 kontrol: 'Kontrol ke dokter yang biasa mengobati diabetes dalam beberapa hari untuk menyesuaikan dosis obat atau insulin.',
 tb: [
  'Apa yang Bapak/Ibu lakukan bila tiba-tiba gemetar dan keringat dingin?',
  'Berapa lama menunggu sebelum cek ulang, dan apa yang dimakan setelahnya?',
  'Apa yang TIDAK boleh dilakukan bila pasien tidak sadar?'
 ],
 rawat: [
  'Pasien dirawat karena gula darahnya bisa turun lagi, terutama akibat obat diabetes jenis tertentu yang bekerja lama.',
  'Gula darah akan dicek berkala dan pasien mungkin mendapat infus gula.',
  'Dokter akan meninjau ulang obat diabetesnya sebelum pulang.'
 ],
 src: ['NHS: Low blood sugar (hypoglycaemia) (diakses 28 Des 2026)', 'ADA Standards of Care 2026 (aturan 15–15)'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Langkah di rumah (minuman manis, cek ulang 10–15 menit, lalu makanan tahan lama), larangan menyetir 45 menit, dan kriteria darurat dari NHS. Waktu kontrol belum dicocokkan. Sulfonilurea: pantau ≥24 jam (kartu).'
},

'Urtikaria akut & reaksi gigitan serangga': {
 apa: [
  'Biduran (kaligata) adalah bentol merah yang gatal dan berpindah-pindah, karena kulit bereaksi terhadap sesuatu: makanan, obat, gigitan serangga, infeksi, panas atau dingin.',
  'Sering penyebabnya tidak ketemu. Biduran biasanya membaik dalam beberapa hari.',
  'Biduran sendiri tidak berbahaya, tetapi bisa menjadi bagian dari reaksi alergi berat. Itu sebabnya tanda bahaya di bawah harus diingat.'
 ],
 obat: [
  'Minum obat antialergi (misalnya setirizin) teratur sesuai takaran setiap hari selama beberapa hari, bukan hanya saat gatal.',
  'Bila diberi tablet steroid, minum sesuai jumlah hari yang ditulis saja, jangan diperpanjang sendiri.',
  'Hindari obat pereda nyeri jenis ibuprofen atau aspirin bila pernah memicu biduran.'
 ],
 rumah: [
  'Kompres dingin pada bagian yang gatal. Pakai baju longgar dan berbahan katun.',
  'Jangan menggaruk atau menggosok kulit.',
  'Catat makanan, obat, atau kejadian sebelum biduran muncul untuk mencari pemicunya.',
  'Sengatan lebah: cabut sengat secepatnya (kerok dengan kuku atau kartu), lalu kompres dingin.'
 ],
 cegah: [
  'Hindari pemicu yang sudah diketahui.',
  'Bila alergi obat, ingat nama obatnya dan selalu beri tahu dokter atau apoteker.'
 ],
 bahaya: [
  'Bibir, lidah, mulut, atau tenggorokan tiba-tiba bengkak.',
  'Sesak napas, napas berbunyi, atau tenggorokan terasa tercekik atau sulit menelan.',
  'Pusing berat, lemas, pingsan, atau bingung.',
  'Bibir atau kulit kebiruan atau pucat.',
  'Anak lemas atau tidak merespons seperti biasa.',
  'Muntah hebat atau nyeri perut hebat setelah makan atau tersengat.'
 ],
 kontrol: 'Kontrol ke dokter bila tidak membaik dalam 2 hari, makin menyebar, demam, atau sering kambuh. Bila biduran berlangsung lebih dari 6 minggu, perlu diperiksa dokter kulit.',
 tb: [
  'Sebutkan tanda yang membuat Bapak/Ibu harus langsung ke IGD.',
  'Obat antialergi diminum kapan saja dan sampai kapan?'
 ],
 src: ['NHS: Hives (diakses 28 Des 2026)', 'MSD Manual 2026'],
 vb: 'apa,bahaya,kontrol',
 cat: 'Tanda darurat & kontrol 2 hari dari NHS; ">6 minggu = kronik" dari kartu. Kompres dingin & baju longgar tidak disebut NHS (saran umum).'
},

'Reaksi anafilaktik': {
 apa: [
  'Anafilaksis adalah reaksi alergi yang sangat berat dan cepat. Bisa membuat tenggorokan bengkak, sesak, tekanan darah turun, dan pingsan. Ini bisa mengancam nyawa.',
  'Pemicu tersering: obat, makanan (misalnya kacang, udang), dan sengatan lebah atau tawon.',
  'Obat penyelamatnya adalah adrenalin (epinefrin) yang disuntikkan ke otot paha. Obat antialergi biasa tidak cukup.'
 ],
 obat: [
  'Bila dokter meresepkan adrenalin auto-injector (pena suntik), bawa 2 buah ke mana pun, cek tanggal kedaluwarsanya, dan jauhkan dari panas atau dingin ekstrem.',
  'Obat antialergi atau steroid yang dibawa pulang hanya untuk gatal dan bentol, BUKAN pengganti adrenalin.'
 ],
 rumah: [
  'Bila gejala berat muncul lagi: segera suntik adrenalin ke paha bagian luar (bila punya), lalu segera ke IGD atau telepon ambulans 119.',
  'Berbaring dengan kaki diangkat. Bila sesak, boleh setengah duduk. Ibu hamil berbaring miring kiri.',
  'JANGAN berdiri atau berjalan, walau sudah merasa lebih baik.',
  'Bila tidak membaik dalam 5 menit, suntik pena kedua.',
  'Bila tersengat dan sengatnya masih menempel, cabut secepatnya.'
 ],
 cegah: [
  'Hindari pemicu. Ingat dan catat nama obat atau makanan penyebabnya.',
  'Selalu beri tahu dokter, bidan, dan apoteker bahwa Bapak/Ibu punya alergi berat.',
  'Pakai gelang atau kartu tanda alergi bila memungkinkan.',
  'Minta rujukan ke dokter alergi untuk pemeriksaan lebih lanjut.'
 ],
 bahaya: [
  'Bibir, lidah, atau tenggorokan bengkak, suara serak, atau sulit menelan.',
  'Sesak napas, napas berbunyi, atau batuk terus.',
  'Pusing berat, lemas, pucat, kulit dingin, atau pingsan.',
  'Bingung atau sangat mengantuk.',
  'Gejala dapat muncul kembali beberapa jam setelah pulang walau tanpa paparan baru. Bila muncul lagi, segera kembali.'
 ],
 kontrol: 'Kontrol ke dokter dan minta rujukan ke dokter alergi (Sp.PD-KAI / Sp.A konsultan alergi) untuk mencari pemicu pasti.',
 tb: [
  'Apa nama obat atau makanan yang memicu alergi berat Bapak/Ibu?',
  'Bila gejala muncul lagi, apa yang pertama dilakukan, dan posisi tubuh seperti apa?',
  'Sebutkan 3 tanda reaksi alergi berat.'
 ],
 rawat: [
  'Pasien diobservasi paling tidak beberapa jam setelah suntikan adrenalin terakhir, karena reaksi bisa muncul lagi.',
  'Bila reaksinya berat atau butuh lebih dari satu kali adrenalin, pasien dirawat lebih lama dan diawasi ketat.',
  'Tolong segera panggil perawat bila pasien sesak, suaranya serak, gatal hebat, atau pusing.'
 ],
 src: ['NHS: Anaphylaxis (diakses 28 Des 2026)', 'Resuscitation Council UK 2021', 'WAO Anaphylaxis Guidance 2020'],
 vb: 'apa,obat,rumah,bahaya',
 cat: 'Langkah di rumah, posisi, pena kedua setelah 5 menit, bawa 2 pena dari NHS. Reaksi bifasik (muncul lagi tanpa paparan) dari kartu/WAO, tidak disebut NHS. Auto-injector epinefrin belum ada di Fornas; sesuaikan bila pasien tidak punya. Telepon darurat Indonesia 119 (PSC).'
},

'Epistaksis': {
 apa: [
  'Mimisan paling sering berasal dari pembuluh darah kecil di bagian depan hidung yang mudah pecah, misalnya karena udara kering, mengorek hidung, pilek, atau benturan.',
  'Sebagian besar mimisan tidak berbahaya dan bisa dihentikan dengan menekan hidung dengan benar.'
 ],
 obat: [
  'Bila memakai obat pengencer darah, jangan menghentikan sendiri. Beri tahu dokter yang meresepkannya.',
  'Bila diberi salep untuk bagian dalam hidung, oleskan tipis sesuai petunjuk.'
 ],
 rumah: [
  'Bila mimisan lagi: duduk, badan dan kepala condong ke DEPAN (jangan mendongak), buka mulut untuk bernapas.',
  'Pencet bagian hidung yang lunak (tepat di atas lubang hidung) terus-menerus selama 10–15 menit tanpa dilepas.',
  'Ludahkan darah yang masuk ke mulut, jangan ditelan.',
  'Selama 24 jam setelah mimisan berhenti: jangan membuang ingus keras-keras atau mengorek hidung, jangan minum minuman panas atau alkohol, jangan angkat berat atau olahraga berat, dan jangan berbaring datar.',
  'Bila dipasang tampon, jangan dicabut sendiri. Tunggu jadwal kontrol.'
 ],
 cegah: [
  'Jangan mengorek hidung. Potong kuku anak pendek.',
  'Jaga udara tidak terlalu kering.',
  'Kontrol tekanan darah bila punya darah tinggi.'
 ],
 bahaya: [
  'Mimisan tidak berhenti setelah ditekan 10–15 menit.',
  'Darah sangat banyak, banyak tertelan sampai muntah darah.',
  'Lemas, pusing, atau pucat.',
  'Sulit bernapas.',
  'Mimisan setelah benturan di kepala.',
  'Bila memakai tampon: demam, nyeri hebat, atau tampon terlepas ke tenggorokan.'
 ],
 kontrol: 'Kontrol ke dokter bila sering mimisan, anak di bawah 2 tahun, memakai obat pengencer darah, punya kelainan pembekuan darah, atau tampak pucat. Bila dipasang tampon, kontrol sesuai jadwal pelepasan dari dokter.',
 tb: [
  'Coba peragakan cara menekan hidung yang benar. Kepala condong ke mana dan berapa lama?',
  'Apa saja yang harus dihindari selama 24 jam ke depan?'
 ],
 src: ['NHS: Nosebleed (diakses 28 Des 2026)', 'AAO-HNS Clinical Practice Guideline: Nosebleed 2020'],
 vb: 'apa,rumah,bahaya,kontrol',
 cat: 'Posisi, lama penekanan, larangan 24 jam, kriteria IGD & kontrol dari NHS. Tanda bahaya terkait tampon & jadwal lepas tampon belum dicocokkan (umumnya 24–72 jam, ikuti kebiasaan Sp.THT RS).'
},

'Infeksi saluran kemih & pielonefritis tanpa komplikasi': {
 apa: [
  'Infeksi saluran kencing terjadi karena kuman masuk ke saluran kencing. Gejalanya nyeri atau perih saat kencing, sering ingin kencing, kencing keruh atau berbau.',
  'Bila kuman naik sampai ginjal, muncul demam, menggigil, nyeri pinggang, mual atau muntah. Ini infeksi ginjal yang lebih serius.',
  'Pada anak kecil, gejalanya kadang hanya demam, rewel, atau mengompol lagi.'
 ],
 obat: [
  'Minum antibiotik sesuai jadwal sampai HABIS, walau sudah merasa sembuh.',
  'Untuk nyeri dan demam pakai parasetamol. Pada infeksi ginjal, jangan minum ibuprofen kecuali disarankan dokter.'
 ],
 rumah: [
  'Minum cukup air sampai kencing berwarna kuning muda.',
  'Jangan menahan kencing. Kosongkan kandung kemih sampai tuntas.',
  'Kurangi kopi, alkohol, dan minuman bersoda selama sakit.',
  'Infeksi ginjal bisa membuat lemas sampai 2 minggu. Istirahat cukup.'
 ],
 cegah: [
  'Basuh atau cebok dari depan ke belakang.',
  'Kencing segera setelah berhubungan suami istri.',
  'Minum air putih cukup dan jangan menahan kencing.',
  'Pakai celana dalam katun, hindari sabun wangi di area kelamin.'
 ],
 bahaya: [
  'Bingung, sangat mengantuk, atau sulit bicara.',
  'Demam sangat tinggi, menggigil hebat, atau suhu justru sangat rendah.',
  'Muntah terus sehingga obat tidak bisa masuk.',
  'Nyeri pinggang hebat atau kencing berdarah.',
  'Tidak kencing seharian.',
  'Sedang hamil dan muncul demam atau nyeri pinggang.'
 ],
 kontrol: 'Kembali bila keluhan tidak membaik dalam 2 hari (48 jam) setelah mulai antibiotik, atau memburuk kapan saja. Kontrol juga bila keluhan belum hilang setelah antibiotik habis.',
 tb: [
  'Berapa hari antibiotik diminum, dan apa yang dilakukan bila sudah enak di hari ketiga?',
  'Bila 2 hari minum obat belum membaik, apa yang Bapak/Ibu lakukan?',
  'Sebutkan 2 cara mencegah infeksi kencing berulang.'
 ],
 rawat: [
  'Pasien dirawat karena infeksi sudah sampai ginjal dengan demam tinggi, muntah sehingga obat minum tidak bisa masuk, atau kondisinya lemah.',
  'Antibiotik diberikan lewat infus dulu, lalu diganti obat minum bila sudah membaik.',
  'Contoh urine dan darah mungkin diperiksa untuk menentukan kuman dan antibiotik yang tepat.'
 ],
 src: ['NHS: Urinary tract infections; Kidney infection (diakses 28 Des 2026)', 'MSD Manual 2026'],
 vb: 'apa,obat,rumah,cegah,bahaya,kontrol',
 cat: 'Pencegahan, tanda darurat, dan batas 48 jam tidak membaik dari NHS. NHS menyarankan menghindari ibuprofen pada infeksi ginjal. Untuk anak <3 bulan/ISK berulang ikuti kriteria konsul di kartu.'
},

'Gastritis & dispepsia': {
 apa: [
  'Maag (gastritis/dispepsia) adalah iritasi atau luka ringan di lambung. Gejalanya perih atau nyeri ulu hati, kembung, mual, cepat kenyang, atau sendawa.',
  'Pemicunya antara lain makan tidak teratur, obat pereda nyeri jenis tertentu (ibuprofen, asam mefenamat, aspirin), rokok, alkohol, stres, dan kuman Helicobacter pylori.'
 ],
 obat: [
  'Obat lambung (misalnya omeprazol) diminum 30–60 menit SEBELUM makan pagi, setiap hari selama yang ditulis dokter.',
  'Obat antasida (sirup maag) dipakai saat perih bila perlu, sesuai takaran.',
  'Hindari ibuprofen, asam mefenamat, atau aspirin kecuali diresepkan dokter. Untuk nyeri pakai parasetamol.'
 ],
 rumah: [
  'Makan teratur, porsi kecil tapi sering. Jangan telat makan.',
  'Kurangi makanan sangat pedas, berlemak, dan asam bila memicu keluhan. Kurangi kopi, teh kental, dan minuman bersoda.',
  'Jangan makan 3–4 jam sebelum tidur. Tinggikan kepala dan bahu saat tidur bila sering perih di malam hari.',
  'Berhenti merokok dan hindari alkohol.'
 ],
 cegah: [
  'Jaga berat badan dan tetap aktif bergerak.',
  'Kelola stres dan tidur cukup.'
 ],
 bahaya: [
  'Muntah darah atau muntah berwarna seperti kopi.',
  'BAB hitam seperti aspal atau berdarah.',
  'Nyeri perut hebat yang tiba-tiba, perut keras seperti papan.',
  'Pusing berat, pucat, atau pingsan.',
  'Muntah terus-menerus.'
 ],
 kontrol: 'Kontrol ke dokter bila tidak membaik dengan obat, sering kambuh, sulit menelan, berat badan turun tanpa sebab, atau usia di atas 55 tahun dengan keluhan baru. Mungkin perlu pemeriksaan teropong lambung.',
 tb: [
  'Obat lambung diminum kapan, sebelum atau sesudah makan?',
  'Obat nyeri apa yang sebaiknya dihindari?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['NHS: Indigestion (diakses 28 Des 2026)', 'ACG/CAG Dyspepsia Guideline 2017'],
 vb: 'apa,rumah,kontrol',
 cat: 'Gaya hidup & alasan kontrol dari NHS. Tanda bahaya (hematemesis, melena, nyeri hebat/perforasi) mengikuti kriteria konsul kartu; NHS hanya menyebut darah di muntah/tinja sebagai alasan mendesak. Aturan minum PPI sebelum makan dari label obat (belum dicocokkan per sumber).'
},

'Pneumonia & bronkopneumonia': {
 apa: [
  'Pneumonia (radang paru) adalah infeksi di paru, biasanya oleh kuman bakteri atau virus. Kantong udara di paru terisi cairan sehingga napas jadi cepat atau sesak, disertai demam dan batuk.',
  'Saat ini dokter menilai pasien cukup aman dirawat di rumah dengan antibiotik minum.',
  'Batuk dan lemas bisa bertahan 2–4 minggu walau infeksinya sudah membaik.'
 ],
 obat: [
  'Minum antibiotik sesuai jadwal sampai HABIS, walau sudah merasa enak.',
  'Untuk demam pakai parasetamol sesuai takaran.',
  'Obat penekan batuk umumnya tidak perlu, karena batuk membantu mengeluarkan dahak.'
 ],
 rumah: [
  'Istirahat cukup. Anak tidak perlu sekolah sampai demam turun.',
  'Minum banyak. Anak tetap disusui atau diberi makan sedikit-sedikit tapi sering.',
  'Tutup mulut saat batuk dan sering cuci tangan.',
  'Jauhkan pasien dari asap rokok dan asap dapur atau obat nyamuk bakar.'
 ],
 cegah: [
  'Lengkapi imunisasi anak (termasuk PCV, Hib, campak, dan pertusis).',
  'ASI eksklusif dan gizi cukup.',
  'Lansia dan penderita penyakit kronis: tanyakan vaksin pneumokokus dan influenza.',
  'Berhenti merokok.'
 ],
 bahaya: [
  'Sesak bertambah, napas sangat cepat, atau dada bagian bawah tertarik ke dalam saat bernapas (anak).',
  'Bibir, lidah, atau kulit kebiruan atau pucat.',
  'Tidak bisa minum atau menyusu, atau muntah semua yang diminum.',
  'Kejang, sangat mengantuk, sulit dibangunkan, atau bingung.',
  'Batuk darah.'
 ],
 kontrol: 'Kontrol 2–3 hari lagi, atau lebih cepat bila tidak membaik setelah 2–3 hari minum antibiotik.',
 tb: [
  'Antibiotik diminum berapa kali sehari dan sampai kapan?',
  'Sebutkan tanda sesak yang membuat pasien harus segera kembali.',
  'Kapan jadwal kontrol berikutnya?'
 ],
 rawat: [
  'Pasien dirawat karena pneumonianya berat: kadar oksigen rendah, sesak, tidak bisa minum, atau ada penyakit lain yang memperberat.',
  'Di ruangan pasien mendapat oksigen, antibiotik lewat infus, dan cairan bila perlu.',
  'Bila membaik, antibiotik bisa diganti obat minum dan pasien dipulangkan.',
  'Tolong segera panggil perawat bila pasien makin sesak, kebiruan, atau sulit dibangunkan.'
 ],
 src: ['NHS: Pneumonia (diakses 28 Des 2026)', 'WHO Pocket Book of Hospital Care for Children 2013', 'Kemenkes MTBS 2022'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Lama pemulihan 2–4 minggu, larangan obat penekan batuk, tanda darurat, dan "tidak membaik setelah 2–3 hari antibiotik" dari NHS. Kartu: evaluasi 48–72 jam. Tanda anak (tarikan dinding dada, tidak bisa minum, kejang, letargi) mengikuti kriteria pneumonia berat di kartu (WHO).'
},

'Demam tifoid': {
 apa: [
  'Tifus (demam tifoid) adalah infeksi kuman Salmonella typhi di usus yang menyebar ke darah. Kuman masuk lewat makanan atau minuman yang tercemar tinja.',
  'Demam bisa naik bertahap dan biasanya lebih tinggi di sore atau malam hari, disertai sakit kepala, lemas, nyeri perut, sembelit atau diare.',
  'Dengan antibiotik yang tepat, demam biasanya turun dalam sekitar 5 hari. Jadi jangan cemas bila hari pertama-kedua belum turun.'
 ],
 obat: [
  'Minum antibiotik sesuai jadwal sampai HABIS, walau demam sudah turun. Bila berhenti di tengah jalan, tifus bisa kambuh dan kuman bisa kebal.',
  'Untuk demam pakai parasetamol sesuai takaran.'
 ],
 rumah: [
  'Istirahat di rumah sampai demam turun dan badan bertenaga.',
  'Makan makanan yang lunak dan mudah dicerna, porsi kecil tapi sering. Minum cukup.',
  'Cuci tangan dengan sabun setelah dari toilet dan sebelum makan.',
  'Jangan menyiapkan atau menyajikan makanan untuk orang lain selama sakit.'
 ],
 cegah: [
  'Minum air yang sudah dimasak. Hindari es batu yang tidak jelas asal airnya.',
  'Makan makanan yang dimasak matang dan masih panas. Cuci buah dan sayur dengan air bersih atau kupas sendiri.',
  'Biasakan cuci tangan pakai sabun.',
  'Vaksin tifoid tersedia; tanyakan ke dokter.'
 ],
 bahaya: [
  'Nyeri perut hebat yang tiba-tiba atau makin berat.',
  'BAB hitam atau merah tua, muntah darah atau muntah seperti ampas kopi.',
  'Mengigau, bingung, atau sangat mengantuk.',
  'Muntah terus sehingga obat tidak bisa masuk.',
  'Demam tidak membaik setelah 3–5 hari minum antibiotik, atau demam muncul lagi setelah sembuh.'
 ],
 kontrol: 'Kontrol 3–5 hari lagi, atau lebih cepat bila memburuk. Kontrol lagi bila demam kembali setelah pengobatan selesai.',
 tb: [
  'Apa yang terjadi bila antibiotik berhenti saat demam sudah turun?',
  'Sebutkan 2 tanda bahaya pada perut atau BAB.',
  'Bagaimana cara mencegah keluarga tertular?'
 ],
 rawat: [
  'Pasien dirawat karena tifusnya berat: sangat lemas, muntah sehingga tidak bisa minum obat, atau ada tanda komplikasi.',
  'Antibiotik diberikan lewat infus dan perut dipantau, karena komplikasi tersering adalah perdarahan atau kebocoran usus.',
  'Tolong segera panggil perawat bila pasien nyeri perut hebat, BAB hitam, atau gelisah.'
 ],
 src: ['NHS: Typhoid fever (diakses 28 Des 2026)', 'WHO Typhoid fact sheet', 'PPK FKTP KMK 1936/2022'],
 vb: 'apa,obat,rumah,cegah,bahaya',
 cat: 'Demam turun ±5 hari setelah antibiotik, kebersihan, larangan menyajikan makanan, dan tanda darurat perut/perdarahan dari NHS. "Tidak membaik 3–5 hari" & waktu kontrol mengikuti kartu.'
},

'Vertigo (BPPV)': {
 apa: [
  'Vertigo jenis ini (BPPV) terjadi karena butiran kristal kecil di telinga bagian dalam berpindah tempat. Akibatnya, setiap kepala bergerak (menoleh, menunduk, berbaring, bangun tidur) muncul rasa berputar beberapa detik sampai 1 menit.',
  'Ini bukan stroke dan bukan penyakit berbahaya. Gerakan khusus kepala (manuver) bisa mengembalikan kristal ke tempatnya.',
  'Vertigo bisa kambuh lagi kapan saja, tetapi bisa ditangani dengan cara yang sama.'
 ],
 obat: [
  'Obat antimual atau antipusing hanya untuk 1–2 hari bila mual berat. Obat ini tidak menyembuhkan BPPV dan bila diminum lama justru memperlambat pemulihan.'
 ],
 rumah: [
  'Bangun dari tidur pelan-pelan: duduk dulu beberapa saat sebelum berdiri.',
  'Tidur dengan kepala lebih tinggi (2 bantal).',
  'Jongkok untuk mengambil barang, jangan membungkuk. Jangan mendongak terlalu jauh.',
  'Segera duduk bila terasa pusing, supaya tidak jatuh.',
  'Jangan menyetir atau bekerja di ketinggian selama masih sering berputar.',
  'Latihan yang diajarkan dokter (misalnya Brandt-Daroff) dilakukan sesuai petunjuk.'
 ],
 cegah: [
  'Untuk lansia: lantai tidak licin, penerangan cukup, dan pegangan di kamar mandi untuk mencegah jatuh.'
 ],
 bahaya: [
  'Pandangan ganda atau hilang penglihatan.',
  'Bicara pelo, wajah mencong, sulit menelan.',
  'Lengan atau tungkai lemah, baal, atau kesemutan.',
  'Tidak bisa berjalan atau berdiri sama sekali.',
  'Pendengaran tiba-tiba berkurang.',
  'Sakit kepala sangat hebat, demam tinggi, atau muntah terus.'
 ],
 kontrol: 'Kontrol ke dokter bila vertigo tidak membaik dalam 1–2 minggu atau sering kambuh. Mungkin perlu manuver ulang atau konsul dokter THT/saraf.',
 tb: [
  'Bagaimana cara bangun dari tidur yang aman?',
  'Sebutkan 3 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['NHS: Vertigo (diakses 28 Des 2026)', 'AAO-HNS Clinical Practice Guideline: BPPV 2017'],
 vb: 'rumah,bahaya',
 cat: 'Perawatan di rumah & tanda darurat dari NHS (penglihatan ganda/hilang, tuli, sulit bicara, lemah/baal; urgen bila sakit kepala hebat, muntah, demam). Waktu kontrol 1–2 minggu belum dicocokkan. Supresan vestibular singkat sesuai kartu & AAO-HNS.'
},

'Migren (serangan akut)': {
 apa: [
  'Migren adalah sakit kepala berdenyut yang sering di satu sisi, bisa disertai mual, muntah, dan tidak tahan cahaya atau suara. Bisa berlangsung beberapa jam sampai 3 hari.',
  'Migren bukan tanda tumor atau stroke. Migren cenderung kambuh, sering dipicu kurang tidur, telat makan, stres, haid, atau makanan tertentu.'
 ],
 obat: [
  'Minum obat sakit kepala SEDINI mungkin saat serangan mulai. Obat bekerja lebih baik bila diminum awal.',
  'Jangan minum obat sakit kepala lebih dari 2 hari dalam seminggu. Terlalu sering justru membuat sakit kepala makin sering.',
  'Bila diberi obat khusus migren (triptan), ikuti dosis dan jarak minum yang ditulis dokter.'
 ],
 rumah: [
  'Saat serangan: berbaring atau tidur di ruangan yang gelap dan tenang.',
  'Minum cukup dan kompres dingin di dahi bila nyaman.',
  'Buat catatan harian migren: tanggal, pemicu, dan obat yang diminum. Bawa saat kontrol.'
 ],
 cegah: [
  'Tidur dan makan teratur, cukup minum.',
  'Kenali dan hindari pemicu pribadi.',
  'Bila serangan sering (lebih dari sekali seminggu), dokter bisa memberi obat pencegah.'
 ],
 bahaya: [
  'Sakit kepala sangat hebat yang muncul mendadak, seperti disambar petir.',
  'Bicara pelo, sulit mengingat, bingung, atau sangat mengantuk.',
  'Pandangan hilang atau ganda.',
  'Lemah atau baal di satu sisi tubuh, wajah mencong.',
  'Kejang.',
  'Demam tinggi dengan leher kaku atau ruam.',
  'Sakit kepala setelah benturan kepala.'
 ],
 kontrol: 'Kontrol ke dokter bila serangan lebih dari sekali seminggu, makin berat atau lama, sulit dikendalikan, atau berkaitan dengan haid. Segera periksa bila satu serangan lebih dari 3 hari, aura lebih dari 1 jam, atau sedang hamil atau baru melahirkan.',
 tb: [
  'Kapan sebaiknya obat migren diminum?',
  'Paling banyak berapa hari seminggu boleh minum obat sakit kepala?',
  'Sebutkan 2 tanda sakit kepala yang berbahaya.'
 ],
 src: ['NHS: Migraine (diakses 28 Des 2026)', 'AHS 2021 Consensus Statement'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Batas obat nyeri ≤2 hari/minggu, catatan harian, tanda darurat, dan alasan kontrol dari NHS.'
},

'Otitis media akut': {
 apa: [
  'Infeksi telinga tengah sering terjadi pada anak, biasanya setelah pilek. Cairan dan kuman terkumpul di balik gendang telinga sehingga terasa nyeri, demam, dan anak rewel atau menarik-narik telinga.',
  'Sebagian besar membaik dalam 3 hari, kadang sampai 1 minggu.',
  'Bila gendang telinga pecah, keluar cairan dari telinga dan nyeri biasanya berkurang. Gendang telinga umumnya menutup sendiri.'
 ],
 obat: [
  'Obat nyeri (parasetamol atau ibuprofen) sesuai takaran berat badan adalah obat terpenting di 1–2 hari pertama.',
  'Bila diberi antibiotik, minum sampai habis sesuai jumlah hari yang ditulis.',
  'Bila dokter memilih menunggu dulu tanpa antibiotik, kembali bila 2–3 hari tidak membaik.',
  'Obat pilek (dekongestan) dan antihistamin tidak membantu infeksi telinga pada anak.'
 ],
 rumah: [
  'Jangan memasukkan apa pun ke telinga: cotton bud, jari, minyak, atau obat tetes tanpa resep.',
  'Bersihkan cairan yang keluar hanya di bagian luar dengan kapas.',
  'Jaga telinga tetap kering, jangan berenang selama masih sakit atau keluar cairan.'
 ],
 cegah: [
  'Jauhkan anak dari asap rokok.',
  'Susui bayi dengan posisi kepala lebih tinggi; jangan menyusui dari botol sambil berbaring.',
  'Lengkapi imunisasi, termasuk PCV dan influenza.'
 ],
 bahaya: [
  'Bengkak, merah, atau nyeri di belakang telinga, atau daun telinga terdorong ke depan.',
  'Wajah mencong atau kelopak mata tidak bisa menutup.',
  'Sangat pusing berputar, sakit kepala hebat, leher kaku, kejang, atau sangat mengantuk.',
  'Demam sangat tinggi atau anak tampak sangat sakit.'
 ],
 kontrol: 'Kontrol bila nyeri tidak membaik setelah 2–3 hari, cairan dari telinga tidak berhenti, pendengaran berkurang, atau sering kambuh.',
 tb: [
  'Obat apa yang paling penting untuk nyerinya?',
  'Apa yang tidak boleh dimasukkan ke telinga?',
  'Kapan Bapak/Ibu harus kembali bila belum membaik?'
 ],
 src: ['NHS: Ear infections (diakses 28 Des 2026)', 'AAP Clinical Practice Guideline AOM 2013', 'MSD Manual 2026'],
 vb: 'apa,obat,rumah',
 cat: 'Lama penyakit, larangan memasukkan benda ke telinga, dan "dekongestan/antihistamin tidak dianjurkan" dari NHS; observasi 48–72 jam dari kartu (MSD/AAP). Tanda bahaya mengikuti kriteria konsul kartu (mastoiditis, paresis wajah, vertigo, intrakranial); NHS hanya menyebut tanda mendesak umum.'
},

'Faringitis & tonsilitis akut (termasuk abses peritonsil)': {
 apa: [
  'Radang tenggorokan atau amandel paling sering karena virus dan membaik sendiri dalam 3–4 hari sampai 1 minggu.',
  'Sebagian karena kuman bakteri (streptokokus). Bila dokter memberi antibiotik, itu untuk mencegah komplikasi ke jantung, ginjal, atau terbentuknya nanah di sekitar amandel.'
 ],
 obat: [
  'Untuk nyeri dan demam pakai parasetamol atau ibuprofen sesuai takaran. Anak di bawah 16 tahun jangan diberi aspirin.',
  'Bila diberi antibiotik, minum sampai HABIS, biasanya 10 hari, walau nyeri sudah hilang dalam 2–3 hari.'
 ],
 rumah: [
  'Istirahat dan minum cukup. Minuman dingin atau hangat boleh, pilih yang nyaman.',
  'Dewasa dan anak besar boleh berkumur dengan ½ sendok teh garam dalam segelas air hangat, lalu dibuang. Anak kecil jangan berkumur garam.',
  'Makan makanan lunak.'
 ],
 cegah: [
  'Cuci tangan, tutup mulut saat batuk atau bersin, dan jangan berbagi alat makan atau minum.'
 ],
 bahaya: [
  'Nyeri tenggorokan yang cepat memburuk, terutama di satu sisi.',
  'Sulit membuka mulut, sulit menelan sampai ludah menetes, atau suara seperti bicara sambil mengulum.',
  'Bengkak di dalam mulut atau leher.',
  'Sesak napas atau napas berbunyi.',
  'Tidak bisa minum sama sekali.'
 ],
 kontrol: 'Kontrol bila keluhan tidak membaik dalam 1 minggu atau sering kambuh.',
 tb: [
  'Berapa hari antibiotik diminum?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 rawat: [
  'Pasien dirawat karena ada nanah di sekitar amandel (abses) atau tidak bisa minum.',
  'Dokter THT mungkin akan menyedot atau membuka nanahnya, dan antibiotik diberikan lewat infus.',
  'Tolong segera panggil perawat bila pasien makin sulit bernapas atau menelan.'
 ],
 src: ['NHS: Tonsillitis (diakses 28 Des 2026)', 'CDC Group A Strep pharyngitis (Nov 2025)'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Lama penyakit, kumur garam (bukan anak kecil), tanda abses peritonsil, dan kontrol 1 minggu dari NHS. Lama antibiotik 10 hari sesuai kartu (CDC).'
},

'Hipertensi urgensi': {
 apa: [
  'Tekanan darah Bapak/Ibu tadi sangat tinggi, tetapi pemeriksaan tidak menunjukkan kerusakan mendadak pada jantung, otak, atau ginjal.',
  'Karena itu tekanan darah tidak perlu diturunkan cepat-cepat. Penurunan yang terlalu cepat justru berbahaya. Tekanan diturunkan bertahap dalam 1–2 hari dengan obat minum.',
  'Darah tinggi sering tanpa gejala, tetapi lama-lama merusak jantung, otak, ginjal, dan mata. Karena itu obat harus diminum teratur.'
 ],
 obat: [
  'Minum obat darah tinggi setiap hari pada jam yang sama, walau merasa sehat dan tidak pusing.',
  'Jangan menghentikan atau mengurangi obat sendiri. Bila ada efek samping, konsultasikan ke dokter.',
  'Jangan minum obat darah tinggi milik orang lain, dan jangan menggigit atau menaruh obat di bawah lidah kecuali disuruh dokter.'
 ],
 rumah: [
  'Kurangi garam: jangan menambah garam saat makan, kurangi makanan asin, ikan asin, mi instan, dan makanan kemasan.',
  'Bila punya alat tensi di rumah, ukur tekanan darah saat santai dan catat untuk dibawa saat kontrol.',
  'Istirahat cukup dan kelola cemas atau stres.'
 ],
 cegah: [
  'Olahraga teratur, paling tidak 150 menit per minggu (misalnya jalan cepat 30 menit, 5 hari seminggu).',
  'Turunkan berat badan bila berlebih.',
  'Berhenti merokok, hindari alkohol, kurangi kopi.'
 ],
 bahaya: [
  'Nyeri dada yang tidak hilang, menjalar ke lengan, leher, rahang, atau punggung, apalagi disertai keringat dingin atau sesak.',
  'Sesak napas.',
  'Wajah mencong, bicara pelo, lemah atau baal di satu sisi tubuh.',
  'Sakit kepala sangat hebat, penglihatan kabur mendadak, bingung, atau kejang.',
  'Ibu hamil dengan tekanan darah tinggi, sakit kepala, pandangan kabur, atau nyeri ulu hati.'
 ],
 kontrol: 'Kontrol ke dokter (Puskesmas, klinik, atau poli) dalam 1 minggu untuk memeriksa ulang tekanan darah dan menyesuaikan obat.',
 tb: [
  'Obat darah tinggi diminum kapan, dan sampai kapan?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.',
  'Apa saja makanan yang harus dikurangi?'
 ],
 src: ['NHS: High blood pressure (diakses 28 Des 2026)', 'MSD Manual 2026 (hipertensi urgensi)', 'ESC 2024 Hypertension Guidelines'],
 vb: 'cegah,bahaya',
 cat: 'Gaya hidup (olahraga 150 menit/minggu, berhenti merokok) & gejala darurat nyeri dada dari NHS. Penurunan bertahap 24–48 jam & kontrol ≤1 minggu mengikuti kartu (MSD). Tanda stroke/preeklampsia mengikuti kriteria konsul kartu. Target garam Indonesia ≤5 g/hari (Permenkes 30/2013) belum dicantumkan.'
}

});
