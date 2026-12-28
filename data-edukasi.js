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
},

'Sindroma croup (laringotrakeobronkitis)': {
 apa: [
  'Croup adalah radang tenggorokan dan saluran napas atas karena virus, sering pada anak 6 bulan sampai 6 tahun. Ciri khasnya batuk menggonggong seperti anjing laut, suara serak, dan kadang bunyi "ngik" saat menarik napas.',
  'Gejala biasanya lebih berat di malam hari dan umumnya membaik dalam 2 hari.',
  'Obat steroid yang diberikan di IGD (biasanya 1 kali) membantu mengurangi bengkak di saluran napas.'
 ],
 obat: [
  'Bila dokter memberi steroid untuk di rumah, minum sesuai jumlah hari yang ditulis.',
  'Parasetamol atau ibuprofen boleh untuk demam atau rewel, sesuai takaran berat badan.',
  'Obat batuk, antibiotik, atau uap tidak membantu croup.'
 ],
 rumah: [
  'Tenangkan anak dan peluk di pangkuan. Menangis membuat sesak lebih berat.',
  'Posisikan anak duduk tegak, jangan dipaksa berbaring.',
  'Beri minum cukup, sedikit-sedikit tapi sering.',
  'Jangan menguapi anak atau mengajak masuk ruang penuh uap panas.',
  'Tengok anak berkala, termasuk malam hari.',
  'Jauhkan dari asap rokok.'
 ],
 cegah: [
  'Cuci tangan dan tutup mulut saat batuk untuk mengurangi penularan virus.',
  'Lengkapi imunisasi anak, termasuk campak dan Hib.'
 ],
 bahaya: [
  'Anak sulit bernapas: bunyi "ngik" terdengar walau anak tenang atau tidur, perut atau sela iga tertarik ke dalam, merintih.',
  'Bibir, lidah, atau kulit kebiruan, keabuan, atau pucat.',
  'Anak sangat mengantuk, sulit dibangunkan, lemas terkulai, atau sangat gelisah dan tidak bisa ditenangkan.',
  'Ngiler lebih banyak dari biasanya, sulit menelan, atau anak hanya mau duduk dan tidak mau berbaring.'
 ],
 kontrol: 'Kontrol ke dokter bila tidak membaik dalam 2 hari atau memburuk setelah pulang.',
 tb: [
  'Apa yang dilakukan bila anak batuk menggonggong lagi malam ini?',
  'Sebutkan 2 tanda sesak yang membuat anak harus segera dibawa kembali.'
 ],
 rawat: [
  'Anak dirawat karena sesaknya cukup berat atau butuh obat uap adrenalin lebih dari sekali.',
  'Perawat akan memantau napas dan kadar oksigen. Tetap dampingi anak supaya tenang.',
  'Segera panggil perawat bila anak tampak kebiruan, sangat gelisah, atau justru sangat mengantuk.'
 ],
 src: ['NHS: Croup (diakses 28 Des 2026)', 'RCH Melbourne Croup 2021'],
 vb: 'apa,rumah,bahaya',
 cat: 'Perawatan di rumah (duduk tegak, tenang, TANPA uap) dan tanda darurat dari NHS. Waktu kontrol 2 hari belum dicocokkan (NHS: membaik dalam 48 jam).'
},

'Bronkiolitis akut': {
 apa: [
  'Bronkiolitis adalah infeksi virus pada saluran napas kecil di paru bayi, biasanya di bawah 1 tahun. Awalnya pilek, lalu batuk, napas cepat, dan kadang mengi.',
  'Gejala biasanya paling berat di hari ke-3 sampai ke-5. Batuk bisa bertahan sampai sekitar 3 minggu.',
  'Tidak ada obat yang menyembuhkan. Antibiotik dan obat uap biasanya tidak membantu. Yang terpenting adalah bayi cukup minum dan bernapas dengan baik.'
 ],
 obat: [
  'Parasetamol (bayi di atas 2 bulan) atau ibuprofen (di atas 3 bulan) hanya bila demam atau rewel, sesuai takaran. Jangan diberikan bersamaan.',
  'Tetes hidung garam (NaCl) boleh dipakai sebelum menyusu untuk melegakan hidung.'
 ],
 rumah: [
  'Susui lebih sering, sedikit-sedikit. Bersihkan hidung sebelum menyusu.',
  'Saat bangun, gendong bayi agak tegak.',
  'Tengok bayi berkala, termasuk malam hari.',
  'Jangan merokok di dekat bayi atau di dalam rumah.'
 ],
 cegah: [
  'Cuci tangan sebelum memegang bayi. Jauhkan bayi dari orang yang sedang pilek atau batuk.',
  'ASI dan lingkungan bebas asap rokok.'
 ],
 bahaya: [
  'Sulit bernapas: merintih, perut atau sela iga tertarik ke dalam, napas sangat cepat.',
  'Ada jeda napas (berhenti bernapas sebentar).',
  'Bibir atau lidah kebiruan atau keabuan.',
  'Lemas terkulai, tidak bisa bangun, atau tidak bisa tetap terjaga.',
  'Minum atau menyusu jauh berkurang (kurang dari setengah biasanya).',
  'Popok kering 12 jam atau lebih.',
  'Bayi di bawah 3 bulan dengan suhu 38 °C atau lebih.'
 ],
 kontrol: 'Kontrol 1–2 hari lagi, atau lebih cepat bila pilek makin berat, minum berkurang, atau bayi tampak tidak seperti biasanya.',
 tb: [
  'Hari ke berapa biasanya paling berat?',
  'Berapa lama popok kering yang membuat bayi harus segera dibawa kembali?',
  'Sebutkan tanda sesak pada bayi.'
 ],
 rawat: [
  'Bayi dirawat karena butuh oksigen, sesak cukup berat, ada jeda napas, atau minumnya kurang sehingga perlu bantuan cairan atau selang susu.',
  'Perawat akan menyedot lendir hidung, memantau oksigen, dan menghitung minum dan popok basah.',
  'Bayi bisa pulang bila sudah bisa menyusu cukup dan tidak butuh oksigen.'
 ],
 src: ['NHS: Bronchiolitis (diakses 28 Des 2026)', 'AAP Bronchiolitis Guideline 2014', 'NICE NG9'],
 vb: 'apa,obat,rumah,bahaya',
 cat: 'Perjalanan penyakit (puncak hari 3–5, batuk ±3 minggu), aturan antipiretik, dan tanda darurat dari NHS. "Asupan <50%" dari kriteria kartu (NHS: "jauh lebih sedikit"). Waktu kontrol 1–2 hari belum dicocokkan.'
},

'Influenza (flu musiman)': {
 apa: [
  'Flu adalah infeksi virus influenza. Gejalanya muncul mendadak: demam tinggi, badan pegal, sakit kepala, lemas, batuk, dan sakit tenggorokan.',
  'Kebanyakan orang membaik sendiri dalam sekitar 1 minggu. Antibiotik tidak bekerja untuk flu.',
  'Flu paling mudah menular pada 5 hari pertama.'
 ],
 obat: [
  'Untuk demam dan pegal pakai parasetamol atau ibuprofen sesuai takaran. Anak dan remaja jangan diberi aspirin.',
  'Bila dokter memberi obat antivirus (oseltamivir), minum 2 kali sehari selama 5 hari sampai habis.'
 ],
 rumah: [
  'Istirahat dan tidur cukup. Minum air banyak.',
  'Tetap di rumah dan hindari orang lain selama masih demam atau belum cukup sehat untuk beraktivitas.',
  'Tutup mulut dan hidung saat batuk atau bersin, buang tisu, cuci tangan. Pakai masker bila harus keluar rumah.'
 ],
 cegah: [
  'Vaksin influenza setiap tahun, terutama untuk lansia, ibu hamil, penderita penyakit kronis, dan tenaga kesehatan.',
  'Rajin cuci tangan.'
 ],
 bahaya: [
  'Sesak napas berat atau napas sangat cepat.',
  'Nyeri dada mendadak.',
  'Batuk darah.',
  'Bingung, sangat mengantuk, atau kejang.',
  'Bibir kebiruan, atau tidak kencing seharian.',
  'Membaik lalu memburuk lagi dengan demam dan batuk yang lebih berat.'
 ],
 kontrol: 'Kontrol bila tidak membaik setelah 7 hari, atau segera bila termasuk kelompok berisiko (usia 65 tahun ke atas, hamil, baru melahirkan, penyakit kronis, daya tahan tubuh lemah) dan merasa sangat sakit atau sesak.',
 tb: [
  'Berapa lama Bapak/Ibu sebaiknya di rumah dan menjauhi orang lain?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['NHS: Flu (diakses 28 Des 2026)', 'CDC Influenza Antiviral Medications 2025'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Isi dari NHS (menular terbanyak 5 hari pertama, kontrol bila >7 hari). "Membaik lalu memburuk" = tanda pneumonia sekunder (CDC), tidak disebut NHS. Oseltamivir tidak ada di Fornas 2026.'
},

'Common cold (rinitis akut / ISPA atas)': {
 apa: [
  'Pilek biasa (selesma) disebabkan virus. Gejalanya hidung tersumbat atau meler, bersin, sakit tenggorokan, batuk, dan kadang demam ringan.',
  'Biasanya membaik dalam 1–2 minggu. Selama masih bergejala, masih bisa menular.',
  'Antibiotik TIDAK membantu pilek karena antibiotik hanya membunuh bakteri, bukan virus.'
 ],
 obat: [
  'Parasetamol atau ibuprofen untuk demam dan pegal, sesuai takaran. Anak di bawah 16 tahun jangan diberi aspirin.',
  'Semprot hidung pelega (dekongestan) paling lama 3–5 hari. Lebih lama justru membuat hidung makin tersumbat.',
  'Obat flu, antihistamin, atau dekongestan minum tidak dianjurkan untuk anak di bawah 4 tahun.',
  'Untuk batuk anak di atas 1 tahun boleh madu. JANGAN beri madu pada bayi di bawah 1 tahun.'
 ],
 rumah: [
  'Istirahat, minum banyak, dan makan makanan bergizi.',
  'Cuci hidung atau tetes hidung air garam (NaCl) membantu melegakan hidung.',
  'Dewasa boleh berkumur air garam hangat. Anak kecil jangan berkumur air garam.',
  'Jangan merokok dan jauhkan anak dari asap rokok.'
 ],
 cegah: [
  'Cuci tangan dengan sabun. Tutup mulut saat batuk atau bersin, buang tisu bekas.',
  'Jangan berbagi handuk atau alat makan dengan yang sedang pilek.'
 ],
 bahaya: [
  'Sesak napas, napas cepat, atau nyeri dada.',
  'Anak tidak mau minum, sangat lemas, atau sulit dibangunkan.',
  'Demam sangat tinggi atau menggigil hebat.',
  'Bayi di bawah 3 bulan yang demam.'
 ],
 kontrol: 'Kontrol ke dokter bila demam lebih dari 3 hari, keluhan memburuk, tidak membaik setelah 10 hari, atau batuk lebih dari 3 minggu.',
 tb: [
  'Mengapa antibiotik tidak diberikan untuk pilek?',
  'Berapa hari paling lama boleh memakai semprot hidung pelega?',
  'Kapan harus kontrol bila belum sembuh?'
 ],
 src: ['NHS: Common cold (diakses 28 Des 2026)', 'FDA/AAP: obat batuk-pilek anak <4 tahun'],
 vb: 'apa,obat,rumah,kontrol',
 cat: 'Lama penyakit, perawatan, dan alasan kontrol dari NHS. NHS: semprot dekongestan ≤1 minggu; kartu menulis 3–5 hari (dipakai yang lebih ketat). Tanda bahaya disusun dari alasan kontrol mendesak NHS + tanda bahaya umum anak (belum dicocokkan penuh).'
},

'Sprain pergelangan kaki (ankle sprain)': {
 apa: [
  'Keseleo (terkilir) adalah cedera pada ligamen, yaitu tali jaringan yang mengikat tulang di sendi pergelangan kaki. Ligamen tertarik atau robek sebagian.',
  'Pemeriksaan hari ini tidak menunjukkan tanda patah tulang yang perlu ditangani segera.',
  'Kebanyakan keseleo membaik dalam sekitar 2 minggu, tetapi olahraga berat seperti lari sebaiknya ditunda sampai 8 minggu. Keseleo berat bisa butuh berbulan-bulan.'
 ],
 obat: [
  'Untuk nyeri pakai parasetamol, atau obat anti nyeri dan bengkak yang diresepkan dokter, sesuai takaran.',
  'Gel atau semprot anti nyeri boleh dioleskan di bagian yang bengkak.'
 ],
 rumah: [
  'Lindungi kaki: pakai bebat atau sepatu yang menopang.',
  'Istirahatkan: kurangi menapak pada 2–3 hari pertama. Pakai tongkat bila dianjurkan.',
  'Kompres es yang dibungkus kain paling lama 20 menit, setiap 2–3 jam. Jangan tempelkan es langsung ke kulit.',
  'Balut dengan perban elastis di siang hari, jangan terlalu kencang. Lepas saat tidur.',
  'Angkat kaki lebih tinggi dari jantung dengan bantal saat duduk atau berbaring.',
  'Pada 2–3 hari pertama hindari kompres panas, pijat atau urut, dan alkohol.',
  'Mulai gerakkan pergelangan kaki pelan-pelan begitu nyeri berkurang supaya tidak kaku.'
 ],
 cegah: [
  'Pemanasan sebelum olahraga dan pakai sepatu yang pas.',
  'Latihan keseimbangan setelah sembuh untuk mencegah keseleo berulang.'
 ],
 bahaya: [
  'Kaki atau jari terasa baal, kesemutan terus, dingin, atau berwarna kebiruan atau pucat.',
  'Bentuk kaki berubah atau bengkok.',
  'Nyeri sangat hebat atau makin berat, bengkak makin besar.',
  'Sama sekali tidak bisa menapak atau berjalan lebih dari beberapa langkah.',
  'Betis bengkak, nyeri, dan merah setelah lama tidak berjalan.'
 ],
 kontrol: 'Kontrol ke dokter bila tidak membaik atau makin buruk setelah perawatan di rumah. Konsul dokter ortopedi bila nyeri masih ada setelah 6 minggu.',
 tb: [
  'Berapa lama kompres es, dan berapa kali sehari?',
  'Apa yang harus dihindari pada 2–3 hari pertama?',
  'Sebutkan tanda yang membuat Bapak/Ibu harus segera kembali.'
 ],
 src: ['NHS: Sprains and strains (diakses 28 Des 2026)'],
 vb: 'apa,rumah,bahaya,kontrol',
 cat: 'PRICE, durasi es (≤20 menit tiap 2–3 jam), larangan panas/pijat/alkohol, waktu pemulihan, dan tanda darurat dari NHS. Larangan "urut" ditambahkan sesuai konteks Indonesia (NHS: hindari massage). Nyeri >6 minggu → Sp.OT dari kartu. Nyeri betis = curiga DVT (saran umum, belum dicocokkan).'
},

'Kolik renal (batu saluran kemih)': {
 apa: [
  'Nyeri hebat yang hilang timbul di pinggang sampai ke perut bawah atau kemaluan ini disebabkan batu kecil di saluran kencing yang sedang turun.',
  'Batu kecil (sekitar 5 mm atau kurang) sering keluar sendiri bersama kencing dalam beberapa hari sampai beberapa minggu.',
  'Batu yang besar, atau batu yang disertai infeksi, perlu ditangani dokter urologi.'
 ],
 obat: [
  'Minum obat anti nyeri sesuai takaran saat nyeri muncul.',
  'Bila diberi obat pelancar keluarnya batu (tamsulosin), minum 1 kali sehari sesuai resep. Obat ini bisa membuat pusing saat berdiri; bangun pelan-pelan.',
  'Obat antimual boleh diminum bila mual.'
 ],
 rumah: [
  'Minum cukup air seperti biasa sampai kencing berwarna kuning muda. Minum berlebihan tidak mempercepat keluarnya batu.',
  'Bila dokter meminta, saring kencing untuk menampung batu yang keluar, lalu bawa saat kontrol untuk diperiksa.'
 ],
 cegah: [
  'Dewasa minum 2,5–3 liter air sehari (anak 1–2 liter), kecuali dokter membatasi.',
  'Kurangi garam, minuman bersoda, kopi, dan alkohol.',
  'Perhatikan warna kencing: kencing pekat berarti kurang minum.'
 ],
 bahaya: [
  'Demam, menggigil, atau badan panas dingin bersama nyeri pinggang. Ini bisa berarti infeksi di belakang batu yang perlu ditangani segera.',
  'Nyeri sangat hebat yang tidak membaik dengan obat.',
  'Muntah terus sehingga tidak bisa minum atau minum obat.',
  'Tidak bisa kencing sama sekali, atau kencing sangat sedikit.',
  'Hanya punya satu ginjal.'
 ],
 kontrol: 'Kontrol ke dokter (sebaiknya ke dokter urologi) dalam 1–2 minggu, atau sesuai jadwal dari dokter, untuk memastikan batu sudah keluar.',
 tb: [
  'Sebutkan tanda yang membuat Bapak/Ibu harus segera kembali, terutama soal demam.',
  'Berapa banyak air yang sebaiknya diminum setiap hari untuk mencegah batu?'
 ],
 rawat: [
  'Pasien dirawat karena nyeri sulit diatasi, ada infeksi, gangguan ginjal, atau batunya besar.',
  'Bila ada infeksi di belakang batu, dokter urologi perlu segera membuat jalan keluar kencing (misalnya memasang selang kecil/stent).'
 ],
 src: ['NHS: Kidney stones (diakses 28 Des 2026)', 'EAU Urolithiasis Guidelines 2025'],
 vb: 'apa,cegah,bahaya',
 cat: 'Pencegahan (air 2,5–3 L dewasa, 1–2 L anak) & tanda mendesak (nyeri hebat, demam/menggigil) dari NHS. "Hidrasi berlebihan tidak mempercepat" dari kartu (NHS menulis "drink lots of water"; disampaikan sebagai minum cukup). Waktu kontrol belum dicocokkan.'
},

'Konjungtivitis akut': {
 apa: [
  'Mata merah dengan belekan atau berair ini adalah radang selaput bening mata (konjungtivitis), bisa karena virus, bakteri, atau alergi.',
  'Biasanya membaik dalam 1–2 minggu. Jenis virus dan bakteri mudah menular.'
 ],
 obat: [
  'Bila diberi tetes mata, cuci tangan dulu, tarik kelopak bawah, teteskan tanpa ujung botol menyentuh mata. Pakai sesuai jadwal dan lama yang ditulis dokter.',
  'Satu botol obat untuk satu orang. Jangan berbagi obat tetes mata.'
 ],
 rumah: [
  'Bersihkan belekan dan bulu mata dengan kapas yang dibasahi air matang yang sudah dingin. Satu kapas untuk satu mata, lalu buang.',
  'Kompres dingin beberapa menit untuk mengurangi rasa tidak nyaman.',
  'Jangan memakai lensa kontak sampai mata sembuh.',
  'Jangan mengucek mata.'
 ],
 cegah: [
  'Sering cuci tangan dengan sabun, terutama setelah menyentuh mata.',
  'Jangan berbagi handuk, sapu tangan, bantal, atau kosmetik mata. Cuci sarung bantal dan handuk dengan air panas.'
 ],
 bahaya: [
  'Nyeri mata yang nyata (bukan sekadar gatal atau mengganjal).',
  'Silau atau sakit bila melihat cahaya.',
  'Penglihatan kabur atau berubah yang tidak hilang setelah berkedip.',
  'Mata sangat merah, atau bengkak hebat pada kelopak.',
  'Bayi di bawah 1 bulan dengan mata merah dan belekan.'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 2–3 hari dengan obat, atau belum sembuh setelah 7 hari.',
 tb: [
  'Bagaimana cara membersihkan belekan?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera kembali.',
  'Bagaimana cara supaya keluarga tidak tertular?'
 ],
 src: ['NHS: Conjunctivitis (diakses 28 Des 2026)', 'AAO Conjunctivitis PPP 2023'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Perawatan, pencegahan penularan, dan tanda mendesak dari NHS. NHS: kontrol bila tidak sembuh dalam 7 hari; kartu: konsul Sp.M bila tidak membaik 2–3 hari (keduanya dicantumkan). NHS: tidak wajib libur sekolah kecuali sangat sakit.'
},

'Varisela (cacar air)': {
 apa: [
  'Cacar air disebabkan virus varisela. Muncul bintik merah yang berubah menjadi lenting berisi cairan, sangat gatal, lalu mengering menjadi keropeng.',
  'Sangat menular, mulai 2 hari sebelum bintik muncul sampai SEMUA lenting menjadi keropeng (biasanya sekitar 5 hari setelah bintik pertama).',
  'Pada anak sehat biasanya ringan dan sembuh sendiri. Pada dewasa, ibu hamil, bayi baru lahir, dan orang dengan daya tahan tubuh lemah bisa berat.'
 ],
 obat: [
  'Untuk demam dan nyeri pakai parasetamol sesuai takaran.',
  'JANGAN beri ibuprofen kecuali disuruh dokter (bisa memicu infeksi kulit berat). JANGAN beri aspirin pada anak dan remaja.',
  'Obat antigatal (antihistamin) sesuai resep, biasanya diminum malam hari.',
  'Bila diberi obat antivirus (asiklovir), minum sesuai jadwal sampai habis.'
 ],
 rumah: [
  'Jangan menggaruk. Potong kuku pendek; pada bayi bisa dipakaikan sarung tangan.',
  'Pakai baju longgar dan berbahan katun. Mandi seperti biasa dengan air biasa, keringkan dengan menepuk lembut.',
  'Minum cukup.',
  'Tetap di rumah, tidak sekolah atau bekerja, sampai semua lenting menjadi keropeng.'
 ],
 cegah: [
  'Jauhkan dari ibu hamil, bayi baru lahir, dan orang dengan daya tahan tubuh lemah selama masih menular.',
  'Vaksin varisela tersedia untuk anak dan dewasa yang belum pernah cacar air.'
 ],
 bahaya: [
  'Kulit di sekitar lenting menjadi merah, panas, bengkak, dan sangat nyeri, atau bernanah.',
  'Sesak napas atau batuk berat.',
  'Sakit kepala hebat, leher kaku, kejang, sangat mengantuk, bingung, atau jalan sempoyongan.',
  'Anak tidak mau minum, jarang kencing, atau sangat lemas.',
  'Lenting berdarah atau memar luas.',
  'Ibu hamil, bayi baru lahir, atau orang dengan daya tahan tubuh lemah yang terkena atau kontak cacar air.'
 ],
 kontrol: 'Kontrol bila demam lebih dari 4–5 hari atau muncul tanda bahaya. Bila pasien termasuk kelompok berisiko, periksa dalam 24 jam pertama munculnya bintik karena obat antivirus paling bermanfaat bila dimulai dini.',
 tb: [
  'Sampai kapan pasien harus tinggal di rumah?',
  'Obat penurun panas apa yang boleh, dan apa yang tidak boleh?',
  'Siapa saja yang harus dijauhkan dari pasien?'
 ],
 src: ['NHS: Chickenpox (diakses 28 Des 2026)', 'AAP Red Book 2024'],
 vb: 'apa,obat,rumah,cegah,bahaya',
 cat: 'Masa menular, larangan ibuprofen/aspirin, dan tanda mendesak dari NHS. Tanda neurologis (ensefalitis/ataksia) & perdarahan ditambahkan dari kartu (konsul bila ensefalitis/pneumonia). "Demam >4–5 hari" belum dicocokkan.'
},

'Herpes zoster': {
 apa: [
  'Herpes zoster (cacar api atau dompo) muncul karena virus cacar air yang "tidur" di saraf aktif kembali. Biasanya muncul lenting berkelompok di satu sisi tubuh, mengikuti jalur saraf, dengan rasa nyeri atau panas.',
  'Ruam bisa butuh sampai 4 minggu untuk sembuh. Nyeri kadang bertahan berminggu-minggu sampai berbulan-bulan setelah ruam hilang.',
  'Herpes zoster tidak menular sebagai herpes zoster, tetapi cairan lentingnya bisa menularkan cacar air ke orang yang belum pernah cacar air.'
 ],
 obat: [
  'Minum obat antivirus sesuai jadwal sampai habis. Obat ini paling bermanfaat bila dimulai dalam 3 hari sejak ruam muncul.',
  'Minum obat nyeri sesuai takaran. Bila nyeri seperti terbakar atau tersetrum tetap berat, beri tahu dokter karena ada obat khusus nyeri saraf.'
 ],
 rumah: [
  'Jaga ruam tetap bersih dan kering. Jangan dipecahkan atau digaruk.',
  'Pakai baju longgar berbahan lembut.',
  'Kompres dingin beberapa kali sehari untuk mengurangi nyeri.',
  'Bila ditutup kasa, pilih yang tidak lengket ke luka.',
  'Jangan bekerja atau sekolah selama lenting masih basah dan tidak bisa ditutup.'
 ],
 cegah: [
  'Jauhkan dari ibu hamil, bayi di bawah 1 bulan, dan orang dengan daya tahan tubuh lemah yang belum pernah cacar air, sampai lenting mengering.',
  'Vaksin herpes zoster tersedia untuk usia 50 tahun ke atas; tanyakan ke dokter.'
 ],
 bahaya: [
  'Ruam di sekitar mata, dahi, atau ujung hidung.',
  'Penglihatan kabur, mata merah, atau nyeri mata.',
  'Wajah mencong, telinga nyeri dengan lenting, atau pendengaran berkurang.',
  'Ruam menyebar luas ke banyak bagian tubuh.',
  'Demam tinggi, sakit kepala hebat, leher kaku, atau bingung.'
 ],
 kontrol: 'Kontrol bila nyeri sangat berat atau masih ada setelah ruam sembuh, atau bila ruam tidak membaik dalam 1–2 minggu.',
 tb: [
  'Siapa saja yang harus dijauhkan selama lenting masih basah?',
  'Sebutkan tanda yang membuat Bapak/Ibu harus segera kembali, terutama yang berhubungan dengan mata.'
 ],
 src: ['NHS: Shingles (diakses 28 Des 2026)', 'MSD Manual 2026'],
 vb: 'apa,obat,rumah,cegah,bahaya',
 cat: 'Lama ruam, penularan, perawatan, dan tanda mendesak (mata/hidung, penglihatan, hamil, imunokompromais) dari NHS. Wajah mencong/telinga (Ramsay Hunt), diseminata, & meningitis dari kriteria konsul kartu. Waktu kontrol belum dicocokkan.'
},

'Artritis gout (serangan akut)': {
 apa: [
  'Asam urat (gout) terjadi karena kristal asam urat menumpuk di sendi sehingga sendi tiba-tiba sangat nyeri, bengkak, merah, dan panas. Paling sering di jempol kaki.',
  'Dengan obat, serangan biasanya mulai membaik dalam 2 hari.',
  'Serangan bisa berulang. Bila sering kambuh, dokter akan memberi obat penurun asam urat untuk jangka panjang.'
 ],
 obat: [
  'Minum obat anti nyeri dan radang sesegera mungkin sesuai resep.',
  'Bila sudah rutin minum obat penurun asam urat (misalnya alopurinol), TERUSKAN, jangan dihentikan saat serangan.',
  'Obat penurun asam urat jangka panjang diminum setiap hari walau tidak nyeri.'
 ],
 rumah: [
  'Istirahatkan dan angkat sendi yang sakit.',
  'Kompres es dibungkus kain paling lama 20 menit sekali kompres.',
  'Jauhkan selimut dari sendi yang sakit saat tidur dan hindari tekanan atau benturan pada sendi.',
  'Minum air cukup, kecuali dokter membatasi.'
 ],
 cegah: [
  'Turunkan berat badan bila berlebih, tetapi jangan dengan diet ketat mendadak.',
  'Kurangi alkohol, minuman manis, dan camilan manis. Kurangi jeroan, daging merah, dan makanan laut yang banyak.',
  'Minum air cukup dan berhenti merokok.',
  'Olahraga teratur, hindari olahraga terlalu berat.'
 ],
 bahaya: [
  'Nyeri sendi makin berat disertai demam tinggi atau menggigil (bisa infeksi sendi).',
  'Mual sampai tidak bisa makan.',
  'Banyak sendi bengkak sekaligus.',
  'Diare berat atau muntah setelah minum kolkisin.'
 ],
 kontrol: 'Kontrol ke dokter setelah serangan reda untuk memeriksa kadar asam urat dan fungsi ginjal, dan membicarakan obat pencegah bila sering kambuh.',
 tb: [
  'Bila sudah minum alopurinol, apa yang dilakukan saat serangan?',
  'Sebutkan 2 makanan atau minuman yang perlu dikurangi.',
  'Tanda apa yang membuat Bapak/Ibu harus segera ke IGD?'
 ],
 src: ['NHS: Gout (diakses 28 Des 2026)', 'ACR Gout Guideline 2020'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Perawatan & gaya hidup dari NHS; tanda mendesak NHS (nyeri makin berat + demam/menggigil atau mual tidak bisa makan = curiga artritis septik). "Lanjutkan alopurinol saat serangan" dari kartu/ACR (tidak disebut NHS). Diare karena kolkisin = efek samping umum (belum dicocokkan).'
},

'Skabies': {
 apa: [
  'Kudis (skabies) disebabkan tungau sangat kecil yang menggali terowongan di kulit. Akibatnya sangat gatal, terutama malam hari, di sela jari, pergelangan tangan, ketiak, pinggang, dan kemaluan.',
  'Kudis menular lewat sentuhan kulit lama, misalnya tidur bersama. Karena itu SEMUA orang serumah harus diobati bersamaan, walau tidak gatal.',
  'Gatal bisa tetap ada 2–4 minggu setelah pengobatan berhasil. Itu tidak berarti obatnya gagal.'
 ],
 obat: [
  'Krim permetrin dioleskan malam hari ke SELURUH tubuh dari leher sampai ujung kaki, termasuk sela jari, bawah kuku, lipatan, dan kemaluan. Bayi dan anak kecil juga di kepala dan leher, hindari mata dan mulut.',
  'Biarkan 8–14 jam (semalaman), lalu mandi dan bilas.',
  'Oles ulang bila mencuci tangan sebelum waktunya habis.',
  'ULANGI pengobatan 1 minggu kemudian.',
  'Obat minum antigatal boleh dipakai bila sulit tidur.'
 ],
 rumah: [
  'Di hari pertama pengobatan, cuci semua pakaian, handuk, dan seprai yang dipakai 3 hari terakhir dengan air panas, lalu jemur di bawah matahari.',
  'Barang yang tidak bisa dicuci dimasukkan ke kantong plastik tertutup paling tidak 3 hari (lebih aman 1 minggu).',
  'Potong kuku pendek dan jangan menggaruk sampai luka.'
 ],
 cegah: [
  'Obati semua orang serumah dan pasangan pada hari yang sama.',
  'Jangan berbagi handuk, pakaian, atau tempat tidur dengan penderita sampai pengobatan dimulai.',
  'Hindari kontak kulit dekat selama 24 jam pertama pengobatan.'
 ],
 bahaya: [
  'Kulit bernanah, sangat merah, bengkak, dan nyeri (infeksi bakteri).',
  'Demam.',
  'Kulit menebal berkerak luas (kudis berkrusta).'
 ],
 kontrol: 'Kontrol bila gatal masih ada 2–4 minggu setelah pengobatan kedua, atau muncul bintil baru.',
 tb: [
  'Coba jelaskan cara mengoles krimnya: dari mana sampai mana, berapa lama, dan kapan diulang?',
  'Siapa saja yang harus ikut diobati?',
  'Apa yang dilakukan dengan pakaian dan seprai?'
 ],
 src: ['NHS: Scabies (diakses 28 Des 2026)', 'CDC Scabies 2024', 'PPK FKTP KMK 1936/2022'],
 vb: 'apa,obat,rumah,cegah,kontrol',
 cat: 'Pengobatan serumah serentak, ulang 7 hari, laundry, gatal 2–4 minggu, dan kontrol dari NHS. NHS: oles termasuk kulit kepala & wajah (kecuali mata); kartu: dewasa dari leher ke bawah, anak kecil termasuk kepala (dipakai kartu). Suhu cuci: NHS ≥60 °C, kartu ≥50 °C. Plastik: NHS ≥3 hari, kartu 1 minggu.'
},

'Sinkop vasovagal': {
 apa: [
  'Pingsan jenis ini terjadi karena refleks tubuh: denyut jantung melambat dan pembuluh darah melebar sehingga darah ke otak berkurang sebentar. Biasanya pulih sendiri dalam kurang dari 1 menit.',
  'Pemicunya antara lain berdiri lama, panas, kurang minum, lapar, nyeri, takut melihat darah atau jarum, dan ruangan pengap.',
  'Pemeriksaan hari ini tidak menunjukkan tanda penyakit jantung yang berbahaya.'
 ],
 obat: [
  'Biasanya tidak perlu obat khusus.',
  'Bila minum obat darah tinggi atau obat lain, tanyakan ke dokter apakah perlu disesuaikan.'
 ],
 rumah: [
  'Bila terasa akan pingsan (pandangan gelap, keringat dingin, mual): SEGERA berbaring dan angkat kaki. Bila tidak bisa, duduk dan tundukkan kepala di antara lutut.',
  'Manuver penahan: silangkan kaki sambil mengencangkan otot paha, kepalkan dan tegangkan tangan.',
  'Minum air yang cukup. Bila dokter mengizinkan, makanan jangan terlalu kurang garam.',
  'Hindari berdiri lama, ruangan panas, dan bangun mendadak.'
 ],
 cegah: [
  'Jangan melewatkan makan dan cukup minum, terutama saat cuaca panas.',
  'Saat diambil darah atau disuntik, minta posisi berbaring.'
 ],
 bahaya: [
  'Pingsan saat olahraga atau saat sedang berbaring.',
  'Nyeri dada, berdebar kencang atau tidak teratur sebelum atau sesudah pingsan.',
  'Tidak sadar lebih dari 1 menit atau tidak pulih penuh.',
  'Sulit bicara, lemah sebelah, atau kejang.',
  'Cedera serius akibat jatuh.',
  'Ada anggota keluarga yang meninggal mendadak di usia muda.'
 ],
 kontrol: 'Kontrol ke dokter untuk evaluasi lanjutan, terutama bila pingsan berulang. Jangan menyetir bila sering pingsan sampai diperiksa dokter.',
 tb: [
  'Apa yang Bapak/Ibu lakukan saat terasa mau pingsan?',
  'Sebutkan 2 tanda pingsan yang berbahaya.'
 ],
 src: ['NHS: Fainting (diakses 28 Des 2026)', 'ESC Syncope Guidelines 2018'],
 vb: 'rumah,bahaya,kontrol',
 cat: 'Langkah saat mau pingsan, manuver kontra-tekanan, dan kriteria 999 dari NHS; NHS: setiap orang yang pingsan sebaiknya ke dokter, dan sering pingsan memengaruhi izin mengemudi. Riwayat keluarga mati mendadak dari kriteria konsul kartu.'
},

'Keracunan makanan': {
 apa: [
  'Keracunan makanan terjadi setelah makan makanan atau minuman yang tercemar kuman atau racunnya. Gejalanya mual, muntah, diare, dan nyeri perut, kadang demam.',
  'Biasanya tidak berbahaya dan membaik dalam 1 minggu. Yang penting adalah mengganti cairan yang hilang.'
 ],
 obat: [
  'Minum oralit sedikit-sedikit tapi sering, terutama setiap habis muntah atau mencret.',
  'Obat antimual boleh diminum bila diresepkan, supaya bisa minum.',
  'Antibiotik umumnya tidak diperlukan.',
  'Jangan beri obat penghenti diare pada anak.'
 ],
 rumah: [
  'Istirahat di rumah. Minum banyak, sedikit-sedikit bila mual.',
  'Makan bila sudah bisa, mulai dari makanan lunak. Hindari makanan berlemak dan pedas.',
  'Hindari jus buah dan minuman bersoda karena bisa memperberat diare.',
  'Jangan memasak untuk orang lain sampai sembuh.'
 ],
 cegah: [
  'Cuci tangan sebelum memasak dan makan.',
  'Masak makanan sampai matang. Simpan sisa makanan di kulkas, jangan dibiarkan lama di suhu ruang.',
  'Jangan makan makanan yang sudah basi, berbau, atau lewat tanggal kedaluwarsa.'
 ],
 bahaya: [
  'Muntah darah atau muntah seperti ampas kopi.',
  'Sakit kepala atau sakit perut hebat mendadak.',
  'Bibir atau kulit pucat atau kebiruan, sesak napas berat.',
  'Bingung atau tidak merespons seperti biasa.',
  'Penglihatan ganda, kelopak mata turun, sulit menelan atau bicara, atau lemas yang menjalar (curiga botulisme).',
  'Tidak bisa minum sama sekali, diare berdarah, atau tanda kurang cairan (sangat jarang kencing, lemas).'
 ],
 kontrol: 'Kontrol bila diare lebih dari 7 hari atau muntah lebih dari 2 hari.',
 tb: [
  'Bagaimana cara minum oralit bila masih mual?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera kembali.'
 ],
 rawat: [
  'Pasien dirawat karena kekurangan cairan berat atau tidak bisa minum, sehingga perlu infus.',
  'Bila banyak orang sakit setelah makan makanan yang sama, rumah sakit akan melapor ke Puskesmas atau Dinas Kesehatan.'
 ],
 src: ['NHS: Food poisoning (diakses 28 Des 2026)'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Isi dari NHS (sembuh ±1 minggu; kontrol bila diare >7 hari/muntah >2 hari; tanda 999). Tanda botulisme dari kriteria konsul kartu (Sp.N). Pelaporan KLB dari kartu.'
},

'Selulitis & erisipelas': {
 apa: [
  'Selulitis adalah infeksi bakteri pada lapisan kulit dan jaringan di bawahnya, membuat kulit merah, bengkak, panas, dan nyeri. Kuman biasanya masuk dari luka kecil, gigitan, atau kutu air di sela jari.',
  'Batas kemerahan sudah ditandai dengan pena. Ini untuk melihat apakah infeksi menyebar atau mengecil.',
  'Pada 2 hari pertama minum antibiotik, kemerahan bisa sedikit melebar. Setelah itu seharusnya membaik. Kebanyakan sembuh dalam 7–10 hari.'
 ],
 obat: [
  'Minum antibiotik sesuai jadwal sampai HABIS, walau sudah membaik.',
  'Untuk nyeri pakai parasetamol atau ibuprofen sesuai takaran.'
 ],
 rumah: [
  'Angkat bagian yang sakit (misalnya kaki) lebih tinggi dengan bantal untuk mengurangi bengkak.',
  'Gerakkan sendi di dekatnya secara teratur supaya tidak kaku.',
  'Minum cukup.',
  'Jangan memakai stoking ketat sampai sembuh.',
  'Perhatikan batas tanda pena: apakah merahnya keluar dari garis?'
 ],
 cegah: [
  'Jaga kulit tetap bersih dan lembap. Bersihkan setiap luka kecil.',
  'Obati kutu air atau jamur di sela jari kaki.',
  'Pakai alas kaki dan sarung tangan saat bekerja di luar.',
  'Penderita diabetes: periksa kaki setiap hari.'
 ],
 bahaya: [
  'Demam sangat tinggi, menggigil, jantung berdebar kencang, atau napas cepat.',
  'Muncul bercak ungu atau kehitaman, lenting berisi darah, atau kulit terasa baal.',
  'Nyeri sangat hebat, jauh lebih berat dari tampaknya.',
  'Pusing, pingsan, bingung, atau kulit dingin dan pucat.',
  'Merah menyebar cepat jauh keluar dari garis tanda pena.'
 ],
 kontrol: 'Kontrol 2–3 hari lagi. Kembali lebih cepat bila tidak membaik setelah 2–3 hari minum antibiotik.',
 tb: [
  'Apa arti garis pena di sekitar kemerahan?',
  'Kapan Bapak/Ibu harus kembali bila belum membaik?',
  'Sebutkan 2 tanda bahaya yang perlu segera ke IGD.'
 ],
 rawat: [
  'Pasien dirawat karena infeksinya luas, ada demam tinggi atau penyakit lain (misalnya diabetes), atau tidak membaik dengan obat minum.',
  'Antibiotik diberikan lewat infus dan batas kemerahan dipantau setiap hari.',
  'Bila ada nanah, dokter bedah mungkin perlu membukanya.'
 ],
 src: ['NHS: Cellulitis (diakses 28 Des 2026)', 'IDSA SSTI Guideline 2014'],
 vb: 'apa,obat,rumah,cegah,bahaya,kontrol',
 cat: 'Isi dari NHS (bisa memburuk 48 jam pertama; hubungi dokter bila tidak membaik 2–3 hari; sembuh 7–10 hari; tanda 999). Tanda fasiitis nekrotikans (bula hemoragik, nyeri tidak sebanding, baal) dari kriteria konsul kartu.'
},

'Otitis eksterna akut': {
 apa: [
  'Otitis eksterna adalah radang kulit liang telinga, sering karena telinga lembap (berenang, mandi) atau sering dikorek. Telinga nyeri, terutama bila daun telinga ditarik, gatal, dan kadang keluar cairan.',
  'Dengan obat tetes, biasanya membaik dalam beberapa hari dan sembuh dalam sekitar 1 minggu.'
 ],
 obat: [
  'Cara meneteskan: berbaring miring dengan telinga yang sakit di atas, teteskan sesuai jumlah, tekan-tekan lembut tonjolan di depan liang telinga, lalu tetap berbaring 5 menit.',
  'Pakai tetes telinga sesuai jadwal sampai hari terakhir yang ditulis dokter, walau nyeri sudah hilang.',
  'Bila dipasang sumbu kapas (wick) di telinga, teteskan obat ke sumbunya. Sumbu dilepas dokter atau lepas sendiri dalam 1–3 hari.',
  'Obat nyeri sesuai takaran, terutama 1–2 hari pertama.'
 ],
 rumah: [
  'Jaga telinga tetap KERING. Saat mandi, sumbat telinga dengan kapas yang diolesi vaselin.',
  'Jangan berenang sampai sembuh.',
  'Jangan memasukkan cotton bud, jari, atau benda lain ke telinga.',
  'Bersihkan cairan yang keluar hanya di bagian luar dengan kapas.'
 ],
 cegah: [
  'Jangan mengorek telinga. Kotoran telinga keluar sendiri.',
  'Setelah berenang, miringkan kepala supaya air keluar dan keringkan bagian luar telinga.'
 ],
 bahaya: [
  'Bengkak dan merah menyebar ke daun telinga, pipi, atau leher.',
  'Demam tinggi atau badan terasa sangat sakit.',
  'Nyeri sangat hebat, terutama pada penderita diabetes atau lansia.',
  'Wajah mencong, pusing berputar, atau pendengaran turun mendadak.'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 3 hari setelah memakai obat tetes, atau keluhan belum hilang dalam 1 minggu.',
 tb: [
  'Coba jelaskan cara meneteskan obat telinga yang benar.',
  'Bagaimana cara menjaga telinga tetap kering saat mandi?'
 ],
 src: ['NHS: Otitis externa (diakses 28 Des 2026)', 'AAO-HNS Acute Otitis Externa Guideline 2014'],
 vb: 'apa,obat,rumah,kontrol',
 cat: 'Cara meneteskan, menjaga kering (kapas + vaselin), dan kontrol 3 hari dari NHS. Tanda bahaya mengikuti kriteria konsul kartu (otitis eksterna maligna pada DM, selulitis meluas, paresis saraf) + tanda mendesak NHS.'
},

'Sinusitis akut (rinosinusitis)': {
 apa: [
  'Sinusitis adalah radang rongga di tulang wajah sekitar hidung (sinus), biasanya setelah pilek. Gejalanya hidung tersumbat, ingus kental, nyeri atau rasa penuh di wajah, dan penciuman berkurang.',
  'Kebanyakan karena virus dan membaik sendiri, biasanya dalam 2–3 minggu, paling lama sekitar 4 minggu.',
  'Antibiotik hanya diperlukan bila ada tanda infeksi bakteri.'
 ],
 obat: [
  'Obat nyeri (parasetamol atau ibuprofen) sesuai takaran. Anak di bawah 16 tahun jangan diberi aspirin.',
  'Semprot hidung pelega (dekongestan) paling lama 3–5 hari.',
  'Bila diberi antibiotik, minum sesuai jadwal sampai habis.'
 ],
 rumah: [
  'Cuci hidung dengan air garam (NaCl) beberapa kali sehari.',
  'Hirup uap air hangat dan kompres hangat di wajah bila nyaman.',
  'Istirahat, minum cukup, dan jangan merokok.',
  'Hindari pemicu alergi bila punya alergi.'
 ],
 cegah: [
  'Obati alergi hidung dengan baik.',
  'Cuci tangan untuk mencegah pilek.'
 ],
 bahaya: [
  'Bengkak, merah, atau nyeri di sekitar mata, atau kelopak mata bengkak sampai sulit dibuka.',
  'Penglihatan kabur atau ganda, atau mata sulit digerakkan.',
  'Sakit kepala sangat hebat, leher kaku, bingung, atau sangat mengantuk.',
  'Demam tinggi dan tampak sangat sakit.',
  'Bengkak di dahi.'
 ],
 kontrol: 'Kontrol bila tidak membaik setelah 3–5 hari minum antibiotik, setelah 7 hari pengobatan, atau setelah 3 minggu bila tanpa antibiotik. Juga bila sering kambuh.',
 tb: [
  'Berapa hari paling lama memakai semprot hidung pelega?',
  'Sebutkan 2 tanda bahaya di sekitar mata atau kepala.'
 ],
 src: ['NHS: Sinusitis (diakses 28 Des 2026)', 'IDSA Rhinosinusitis Guideline 2012', 'EPOS 2020'],
 vb: 'apa,obat,rumah,kontrol',
 cat: 'Lama penyakit, perawatan, dan kontrol dari NHS; evaluasi 3–5 hari dari kartu. NHS tidak menyebut tanda komplikasi orbita/intrakranial; tanda bahaya disusun dari kriteria konsul kartu (EPOS 2020, belum dicocokkan ke sumber pasien).'
},

'Tension-type headache': {
 apa: [
  'Sakit kepala tegang terasa seperti diikat atau ditekan di kedua sisi kepala, dahi, atau tengkuk. Biasanya tidak berdenyut dan tidak disertai muntah.',
  'Sakit kepala ini tidak menandakan penyakit berbahaya di otak. Pemicunya antara lain stres, kurang tidur, posisi duduk yang salah, mata lelah, telat makan, dan kopi.'
 ],
 obat: [
  'Parasetamol atau ibuprofen sesuai takaran saat sakit kepala.',
  'JANGAN minum obat sakit kepala terlalu sering. Batasi kurang dari 10 hari dalam sebulan. Terlalu sering justru membuat sakit kepala makin sering.'
 ],
 rumah: [
  'Istirahat, olahraga ringan, peregangan leher, atau pijat ringan.',
  'Kompres hangat atau dingin di tengkuk.',
  'Tidur cukup dan teratur. Pakai bantal yang rendah dan padat bila tengkuk pegal.',
  'Kurangi kopi, teh kental, dan minuman bersoda berkafein.'
 ],
 cegah: [
  'Kelola stres, tidur cukup, makan teratur, dan minum cukup.',
  'Atur posisi duduk saat bekerja dan istirahatkan mata dari layar.',
  'Catat sakit kepala dan pemicunya.'
 ],
 bahaya: [
  'Sakit kepala sangat hebat yang muncul mendadak.',
  'Sulit bicara, sulit mengingat, bingung, atau sangat mengantuk.',
  'Pandangan hilang, mata merah dengan nyeri hebat.',
  'Demam tinggi dengan leher kaku atau ruam.',
  'Sakit kepala setelah jatuh atau benturan kepala.',
  'Anak dengan sakit kepala disertai gangguan penglihatan, sulit menelan, berjalan sempoyongan, atau terus lemas.'
 ],
 kontrol: 'Kontrol ke dokter bila sakit kepala muncul beberapa kali seminggu, berat, tidak membaik dengan obat dan istirahat, atau berubah sifat (berdenyut, mual, silau).',
 tb: [
  'Paling banyak berapa hari dalam sebulan boleh minum obat sakit kepala?',
  'Sebutkan 2 tanda sakit kepala yang berbahaya.'
 ],
 src: ['NHS: Tension headaches (diakses 28 Des 2026)', 'EFNS Tension-type Headache Guideline 2010'],
 vb: 'apa,rumah,bahaya,kontrol',
 cat: 'Pemicu, perawatan, tanda 999, dan alasan kontrol dari NHS. Batas analgesik <10 hari/bulan dari kartu (<10–15 hari, ICHD-3); NHS tidak memberi angka.'
},

'Dermatitis kontak (iritan & alergi)': {
 apa: [
  'Dermatitis kontak adalah radang kulit karena bersentuhan dengan bahan yang mengiritasi atau membuat alergi, misalnya sabun, deterjen, logam (perhiasan, kancing celana), karet, kosmetik, atau tanaman.',
  'Kulit menjadi merah, gatal, kering, kadang melenting atau basah.',
  'Kunci sembuh adalah menemukan dan menghindari pemicunya. Bila pemicu dihindari, kulit akan pulih.'
 ],
 obat: [
  'Krim atau salep steroid dioleskan tipis 1–2 kali sehari hanya di kulit yang meradang, selama yang ditulis dokter. Jangan dipakai lebih lama tanpa kontrol, apalagi di wajah dan lipatan.',
  'Obat antigatal diminum malam hari bila sulit tidur.',
  'Bila diberi tablet steroid, minum sesuai jumlah hari yang ditulis.'
 ],
 rumah: [
  'Segera bilas kulit dengan air setelah terkena bahan pemicu.',
  'Oleskan pelembap sesering mungkin dan banyak. Pakai pengganti sabun yang lembut.',
  'Kompres dingin pada bagian yang basah.',
  'Jangan menggaruk.'
 ],
 cegah: [
  'Hindari bahan pemicu. Periksa label sabun dan kosmetik.',
  'Pakai sarung tangan katun di dalam sarung tangan karet saat mencuci, lepas sesekali agar tidak berkeringat.'
 ],
 bahaya: [
  'Wajah, bibir, atau mata bengkak, atau sesak napas.',
  'Lenting luas atau kulit mengelupas.',
  'Kulit bernanah, sangat nyeri, atau demam (curiga infeksi).'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu, sering kambuh, atau luas. Dokter kulit bisa melakukan uji tempel untuk mencari pemicunya.',
 tb: [
  'Menurut Bapak/Ibu, bahan apa yang memicu ruam ini, dan bagaimana menghindarinya?',
  'Bagaimana cara memakai krim steroid yang benar?'
 ],
 src: ['NHS: Contact dermatitis (diakses 28 Des 2026)', 'AAD Contact dermatitis'],
 vb: 'apa,rumah,cegah',
 cat: 'Penghindaran pemicu, emolien, pengganti sabun, sarung tangan katun dari NHS. Lama steroid topikal & tanda bahaya mengikuti kartu (belum dicocokkan ke sumber pasien).'
},

'Impetigo & ektima': {
 apa: [
  'Impetigo adalah infeksi bakteri di kulit permukaan, sering pada anak. Muncul luka atau lenting yang pecah dan meninggalkan keropeng berwarna kuning seperti madu, biasanya di sekitar hidung, mulut, atau kaki.',
  'Sangat mudah menular lewat sentuhan, handuk, dan mainan.',
  'Dengan pengobatan, biasanya membaik dalam beberapa hari.'
 ],
 obat: [
  'Sebelum mengoles salep, bersihkan keropeng dengan sabun dan air, lalu keringkan. Oles tipis sesuai jadwal.',
  'Cuci tangan sebelum dan sesudah mengoles salep.',
  'Bila diberi antibiotik minum, minum sampai habis walau luka sudah membaik.'
 ],
 rumah: [
  'Jangan menggaruk atau menyentuh luka. Potong kuku pendek.',
  'Pakai handuk, sarung bantal, dan alat makan sendiri. Cuci dengan air panas.',
  'Cuci mainan anak dengan sabun dan air hangat.',
  'Anak tidak sekolah sampai paling tidak 24 jam setelah mulai antibiotik (lebih aman 48 jam) atau sampai luka mengering.'
 ],
 cegah: [
  'Jaga kebersihan kulit dan kuku. Obati luka kecil, gigitan serangga, dan kudis supaya tidak terinfeksi.'
 ],
 bahaya: [
  'Demam, atau luka cepat meluas, bengkak, merah, dan nyeri.',
  'Kencing berwarna merah atau seperti air teh, wajah atau kelopak mata bengkak, atau kencing sedikit (1–3 minggu setelah infeksi).',
  'Luka dalam dan bernanah (ektima).'
 ],
 kontrol: 'Kontrol bila tidak membaik setelah 7 hari pengobatan atau sering kambuh.',
 tb: [
  'Kapan anak boleh kembali ke sekolah?',
  'Bagaimana mencegah saudara di rumah tertular?'
 ],
 src: ['NHS: Impetigo (diakses 28 Des 2026)', 'CDC Impetigo 2024'],
 vb: 'apa,obat,rumah',
 cat: 'Kebersihan & masa menular dari NHS. NHS: tidak menular 48 jam setelah mulai antibiotik; kartu: sekolah setelah 24 jam (AAP/CDC) — keduanya dicantumkan. Tanda GNAPS dari kriteria konsul kartu. Waktu kontrol belum dicocokkan.'
},

'Hand, foot and mouth disease (HFMD/flu Singapura)': {
 apa: [
  'Flu Singapura disebabkan virus. Muncul sariawan di mulut, bintik atau lenting di telapak tangan, telapak kaki, dan kadang bokong, disertai demam.',
  'Biasanya sembuh sendiri dalam 7–10 hari. Tidak ada antibiotik atau obat yang menyembuhkannya.',
  'Beberapa minggu kemudian kuku bisa terlepas. Itu tidak berbahaya dan kuku akan tumbuh kembali.'
 ],
 obat: [
  'Parasetamol atau ibuprofen sesuai takaran untuk demam dan nyeri mulut, supaya anak mau makan dan minum.'
 ],
 rumah: [
  'Beri minuman dingin. Hindari minuman asam seperti jus jeruk.',
  'Beri makanan lunak dan dingin (misalnya bubur, puding, yogurt). Hindari makanan panas, asin, dan pedas.',
  'Anak di rumah selama masih demam dan terlalu sakit untuk sekolah.'
 ],
 cegah: [
  'Cuci tangan sesering mungkin, terutama setelah mengganti popok.',
  'Jangan berbagi handuk, gelas, dan alat makan. Buang tisu bekas segera.',
  'Penularan paling mudah pada 5 hari pertama sakit.'
 ],
 bahaya: [
  'Anak tidak mau minum dan jarang kencing.',
  'Demam sangat tinggi atau menggigil.',
  'Sangat mengantuk, sulit dibangunkan, rewel terus, atau tersentak-sentak saat tidur.',
  'Muntah berulang, tangan atau kaki gemetar atau lemah, jalan sempoyongan.',
  'Napas cepat, sesak, atau tangan dan kaki dingin dan pucat.'
 ],
 kontrol: 'Kontrol bila demam lebih dari 3 hari atau anak tampak makin sakit.',
 tb: [
  'Makanan dan minuman apa yang sebaiknya diberikan?',
  'Sebutkan 2 tanda yang membuat anak harus segera dibawa kembali.'
 ],
 src: ['NHS: Hand, foot and mouth disease (diakses 28 Des 2026)', 'WHO WPRO Guide to clinical management of HFMD 2011'],
 vb: 'apa,obat,rumah,cegah',
 cat: 'Lama penyakit, perawatan, & penularan dari NHS (NHS: anak boleh sekolah begitu merasa baik, tidak perlu menunggu lenting sembuh; kartu: sampai demam turun & lesi kering). Tanda neurologis/kardiorespirasi (enterovirus 71) dari kriteria konsul kartu/WHO WPRO, belum dicocokkan langsung. Waktu kontrol belum dicocokkan.'
},

'Campak (morbili)': {
 apa: [
  'Campak adalah infeksi virus yang sangat menular. Diawali demam, batuk, pilek, dan mata merah, lalu muncul ruam merah dari wajah ke seluruh tubuh.',
  'Biasanya mulai membaik dalam sekitar 1 minggu, tetapi bisa menimbulkan komplikasi seperti radang paru, diare, radang telinga, dan radang otak, terutama pada anak kurang gizi.',
  'Menular sejak 4 hari sebelum sampai 4 hari sesudah ruam muncul.'
 ],
 obat: [
  'Vitamin A diberikan 1 kali sehari selama 2 hari sesuai usia. Ini penting untuk mencegah kerusakan mata dan mengurangi komplikasi.',
  'Parasetamol atau ibuprofen sesuai takaran untuk demam.',
  'Antibiotik hanya bila dokter menemukan infeksi bakteri.'
 ],
 rumah: [
  'Istirahat dan minum banyak. Beri makan sedikit-sedikit tapi sering.',
  'Bersihkan kotoran mata dengan kapas yang dibasahi air matang dingin.',
  'Tetap di rumah, tidak sekolah atau bekerja, paling tidak 4 hari sejak ruam muncul.'
 ],
 cegah: [
  'Imunisasi campak-rubela (MR) sesuai jadwal adalah perlindungan terbaik.',
  'Jauhkan pasien dari bayi, ibu hamil, dan orang dengan daya tahan tubuh lemah. Mereka yang sempat kontak perlu segera konsultasi ke dokter.',
  'Anggota keluarga yang belum imunisasi lengkap tanyakan ke Puskesmas.'
 ],
 bahaya: [
  'Kejang.',
  'Sesak napas berat, napas cepat, atau tidak bisa bicara.',
  'Sangat mengantuk, tidak bisa tetap terjaga, bingung, atau lemas terkulai.',
  'Ruam yang tidak memudar saat ditekan gelas.',
  'Leher kaku atau silau.',
  'Tidak mau makan atau minum, atau jarang kencing.',
  'Diare berat, atau demam tidak turun dengan obat.'
 ],
 kontrol: 'Kontrol bila demam tidak turun dengan obat atau anak tampak makin sakit. Sebelum datang ke fasilitas kesehatan, beri tahu bahwa anak sakit campak supaya disiapkan ruang terpisah.',
 tb: [
  'Berapa lama anak harus tinggal di rumah?',
  'Siapa saja yang harus dijauhkan dari anak?',
  'Sebutkan 3 tanda bahaya.'
 ],
 rawat: [
  'Pasien dirawat di ruang isolasi karena campak sangat menular lewat udara.',
  'Pasien dirawat karena ada komplikasi seperti radang paru, diare berat, atau gizi kurang.',
  'Pengunjung dibatasi. Bayi, ibu hamil, dan yang belum imunisasi sebaiknya tidak menjenguk.'
 ],
 src: ['NHS: Measles (diakses 28 Des 2026)', 'WHO Measles fact sheet', 'Kemenkes Pedoman Surveilans Campak-Rubela'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Masa menular, perawatan, kontak berisiko, dan tanda 999 dari NHS. Vitamin A 2 hari sesuai kartu (WHO). Wajib lapor surveilans (kartu).'
},

"Bell's palsy": {
 apa: [
  'Bell\'s palsy adalah kelumpuhan sementara saraf wajah di satu sisi. Akibatnya wajah mencong, mata sulit menutup, dan sudut mulut turun.',
  'Ini BUKAN stroke. Pemeriksaan tidak menemukan tanda stroke: lengan dan tungkai tetap kuat dan bicara jelas.',
  'Kebanyakan orang pulih, biasanya mulai membaik dalam 3 minggu dan pulih dalam 6 bulan, kadang lebih lama.'
 ],
 obat: [
  'Minum tablet steroid sesuai jadwal selama 10 hari (dosis bisa menurun di akhir). Jangan berhenti mendadak. Lebih efektif bila dimulai dalam 3 hari sejak gejala.',
  'Bila diberi obat antivirus, minum bersama steroid sampai habis.'
 ],
 rumah: [
  'Lindungi mata yang sulit menutup: tetes air mata buatan beberapa kali sehari, salep atau gel mata di malam hari.',
  'Saat tidur, tutup kelopak mata dengan plester khusus sesuai petunjuk.',
  'Pakai kacamata saat keluar rumah untuk melindungi dari debu dan angin.',
  'Latih otot wajah di depan cermin: mengangkat alis, menutup mata, tersenyum, mengembungkan pipi.',
  'Makan dan minum pelan-pelan dari sisi yang sehat.'
 ],
 cegah: [
  'Bell\'s palsy umumnya tidak bisa dicegah.'
 ],
 bahaya: [
  'Lengan atau tungkai lemah, tidak bisa mengangkat kedua lengan dan menahannya.',
  'Bicara pelo atau sulit bicara.',
  'Pandangan ganda, sakit kepala hebat, atau pusing berputar hebat.',
  'Mata merah, nyeri, atau penglihatan kabur.',
  'Lenting di telinga atau mulut, atau kedua sisi wajah lumpuh.'
 ],
 kontrol: 'Kontrol bila belum ada perbaikan setelah 3 minggu, atau lebih cepat bila mata merah atau nyeri.',
 tb: [
  'Bagaimana cara melindungi mata saat tidur?',
  'Apa bedanya dengan stroke, dan tanda apa yang membuat Bapak/Ibu harus segera kembali?'
 ],
 src: ['NHS: Bell\'s palsy (diakses 28 Des 2026)', 'AAO-HNS Bell\'s Palsy Guideline 2013'],
 vb: 'apa,obat,rumah,bahaya,kontrol',
 cat: 'Pemulihan (6 bulan; kontrol bila tidak membaik 3 minggu), steroid 10 hari mulai ≤72 jam, perawatan mata, dan tanda stroke dari NHS. Kacamata & latihan wajah belum dicocokkan. Lenting telinga = Ramsay Hunt, bilateral = atipik (kriteria konsul kartu).'
},

'Benda asing di hidung & telinga': {
 apa: [
  'Benda kecil di hidung atau telinga sering terjadi pada anak. Benda sudah dikeluarkan atau sedang ditangani dokter.',
  'Benda yang tertinggal lama bisa menimbulkan bau, keluar cairan, atau infeksi.',
  'Baterai kancing dan magnet sangat berbahaya karena bisa membakar jaringan dalam beberapa jam.'
 ],
 obat: [
  'Bila diberi tetes atau salep, pakai sesuai petunjuk.'
 ],
 rumah: [
  'Jangan mencoba mengeluarkan sendiri benda di hidung atau telinga dengan pinset, cotton bud, atau jari. Benda bisa terdorong lebih dalam.',
  'Bila serangga masuk telinga dan gendang telinga tidak bermasalah, bisa diteteskan sedikit minyak sayur untuk mematikannya, lalu segera ke dokter.'
 ],
 cegah: [
  'Simpan benda kecil, manik-manik, kacang, baterai kancing, dan magnet jauh dari jangkauan anak.',
  'Periksa mainan, remote, dan jam: pastikan tutup baterainya kuat.'
 ],
 bahaya: [
  'Anak menelan atau memasukkan baterai kancing atau magnet: segera ke IGD.',
  'Sesak napas, batuk terus, atau napas berbunyi (benda bisa masuk saluran napas).',
  'Mimisan yang tidak berhenti, nyeri hebat, atau keluar darah dari telinga.',
  'Demam, bengkak, atau keluar cairan berbau dari hidung atau telinga.'
 ],
 kontrol: 'Kontrol bila keluar cairan atau bau dari hidung atau telinga setelah benda dikeluarkan, atau bila dokter belum berhasil mengeluarkannya dan menjadwalkan ke dokter THT.',
 tb: [
  'Benda apa saja yang paling berbahaya bila masuk hidung, telinga, atau tertelan?',
  'Apa yang sebaiknya tidak dilakukan di rumah bila ini terjadi lagi?'
 ],
 src: ['MSD Manual Professional 2025–2026 (benda asing hidung & telinga)', 'AAP: button battery safety'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber untuk pasien. Bahaya baterai kancing/magnet sesuai kartu (MSD). Minyak untuk serangga: kartu menyebut lidokain/alkohol/minyak mineral oleh tenaga kesehatan; saran minyak di rumah belum dicocokkan, hapus bila tidak sesuai kebiasaan RS.'
},

'Hemoroid (termasuk trombosis eksterna)': {
 apa: [
  'Wasir (ambeien) adalah pelebaran pembuluh darah di sekitar dubur. Bisa menyebabkan benjolan, gatal, nyeri, dan darah segar saat BAB.',
  'Pemicunya sering sembelit, mengejan keras, duduk lama di toilet, kehamilan, dan kurang serat.',
  'Kebanyakan membaik dengan perawatan di rumah dalam beberapa hari.'
 ],
 obat: [
  'Untuk nyeri pakai parasetamol. Hindari obat nyeri yang mengandung kodein karena membuat sembelit. Jangan minum ibuprofen bila wasir berdarah.',
  'Salep atau supositoria wasir dipakai sesuai petunjuk, biasanya tidak lebih dari 1 minggu.',
  'Obat pelunak BAB diminum sesuai resep.'
 ],
 rumah: [
  'Makan banyak serat (sayur, buah, roti gandum) dan minum air cukup supaya BAB lunak.',
  'Berendam di air hangat (duduk di baskom) sekitar 10 menit setelah BAB untuk mengurangi nyeri dan gatal. Keringkan dengan menepuk lembut.',
  'Kompres es dibungkus kain untuk nyeri.',
  'Bila benjolan keluar, coba dorong masuk perlahan.',
  'Jangan menahan BAB, jangan mengejan keras, dan jangan duduk lama di toilet (termasuk main HP).'
 ],
 cegah: [
  'Makan serat dan minum cukup setiap hari.',
  'Olahraga teratur. Kurangi alkohol dan kopi.'
 ],
 bahaya: [
  'Perdarahan banyak, ada gumpalan darah besar, atau tidak berhenti.',
  'Nyeri sangat hebat.',
  'Demam atau menggigil, atau keluar nanah.',
  'Benjolan keras, kebiruan, dan tidak bisa dimasukkan kembali.',
  'Lemas, pusing, atau pucat.'
 ],
 kontrol: 'Kontrol bila tidak membaik dengan perawatan di rumah dalam 1 minggu, sering kambuh, atau ada perubahan kebiasaan BAB. Darah dari dubur pada usia di atas 40–50 tahun perlu diperiksa lebih lanjut.',
 tb: [
  'Apa yang Bapak/Ibu makan dan minum supaya BAB lunak?',
  'Apa saja kebiasaan di toilet yang harus dihindari?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['NHS: Piles (haemorrhoids) (diakses 28 Des 2026)', 'ASCRS Hemorrhoids Guideline 2018'],
 vb: 'apa,obat,rumah,cegah,bahaya',
 cat: 'Perawatan, larangan kodein/ibuprofen saat berdarah, dan tanda IGD dari NHS. Lama pemakaian salep ≤1 minggu & evaluasi perdarahan usia >40–50 th belum dicocokkan. Benjolan keras kebiruan = trombosis/strangulasi (kriteria konsul kartu).'
},

'Disentri (basiler & amuba)': {
 apa: [
  'Disentri adalah diare berdarah atau berlendir karena kuman yang merusak dinding usus besar. Sering disertai demam, mulas, dan rasa ingin BAB terus.',
  'Penularannya lewat tangan, makanan, atau air yang tercemar tinja.',
  'Hal terpenting adalah mencegah kekurangan cairan dan minum antibiotik yang tepat.'
 ],
 obat: [
  'Oralit diminum setiap habis BAB. Untuk anak, zinc 1 kali sehari selama 10 hari.',
  'Minum antibiotik sesuai jadwal sampai habis.',
  'JANGAN minum obat penghenti diare (misalnya loperamid). Obat itu menahan kuman di usus.'
 ],
 rumah: [
  'Minum banyak dan tetap makan, porsi kecil tapi sering. ASI diteruskan.',
  'Cuci tangan dengan sabun setelah BAB dan sebelum menyiapkan makanan atau makan.',
  'Tidak bekerja, sekolah, atau ke penitipan anak sampai 48 jam setelah diare berhenti.',
  'Jangan menyiapkan makanan untuk orang lain selama sakit.'
 ],
 cegah: [
  'Cuci tangan pakai sabun, minum air matang, dan makan makanan yang dimasak matang.',
  'Gunakan jamban yang bersih.'
 ],
 bahaya: [
  'Tanda kurang cairan: sangat lemas, mata cekung, sangat haus atau tidak bisa minum, jarang kencing.',
  'Demam tinggi, kejang, atau sangat mengantuk.',
  'Darah dalam tinja makin banyak, atau nyeri perut makin hebat.',
  'Kencing sangat sedikit, wajah pucat, atau bengkak di wajah dan kaki.',
  'Tidak membaik setelah 2 hari minum antibiotik.'
 ],
 kontrol: 'Kontrol 2 hari lagi, atau lebih cepat bila memburuk.',
 tb: [
  'Mengapa obat penghenti diare tidak boleh diminum?',
  'Kapan boleh kembali bekerja atau sekolah?',
  'Sebutkan 2 tanda kekurangan cairan.'
 ],
 src: ['NHS: Dysentery (diakses 28 Des 2026)', 'WHO Pocket Book of Hospital Care for Children 2013', 'Kemenkes MTBS 2022'],
 vb: 'apa,obat,rumah',
 cat: 'Pencegahan dehidrasi, larangan obat antidiare, dan libur 48 jam setelah diare berhenti dari NHS. Evaluasi 2 hari dari WHO Pocket Book (belum dicocokkan ulang). Tanda HUS (oliguria, pucat, edema) dari kriteria konsul kartu.'
},

'Hepatitis A': {
 apa: [
  'Hepatitis A adalah radang hati karena virus yang menular lewat makanan, minuman, atau tangan yang tercemar tinja.',
  'Gejalanya lemas, mual, tidak nafsu makan, nyeri perut kanan atas, kencing seperti teh, mata dan kulit kuning.',
  'Hampir semua sembuh sendiri, biasanya dalam kurang dari 2 bulan. Tidak menjadi penyakit hati menahun.'
 ],
 obat: [
  'Tidak ada obat pembunuh virusnya. Yang penting istirahat dan cukup makan dan minum.',
  'Jangan minum jamu, suplemen, atau obat-obatan tanpa tanya dokter, karena bisa membebani hati.',
  'Parasetamol hanya dalam jumlah kecil sesuai anjuran dokter.'
 ],
 rumah: [
  'Istirahat sesuai kemampuan. Tidak perlu tirah baring total.',
  'Makan seperti biasa, porsi kecil tapi sering. Tidak perlu pantang makanan khusus.',
  'Jangan minum alkohol.',
  'Cuci tangan dengan sabun setelah dari toilet dan sebelum makan atau menyiapkan makanan. Jangan menyiapkan makanan untuk orang lain.'
 ],
 cegah: [
  'Vaksin hepatitis A adalah pencegahan terbaik. Anggota keluarga yang belum divaksin dan baru kontak, tanyakan ke dokter tentang vaksinasi dalam 2 minggu.',
  'Minum air matang dan cuci tangan.'
 ],
 bahaya: [
  'Muntah terus sehingga tidak bisa makan atau minum.',
  'Sangat mengantuk, bingung, gelisah, atau perilaku berubah.',
  'Mudah berdarah: gusi, hidung, memar, muntah darah, atau BAB hitam.',
  'Kuning makin pekat dan perut membesar atau kaki bengkak.'
 ],
 kontrol: 'Kontrol sesuai jadwal untuk cek fungsi hati, biasanya 1–2 minggu, atau lebih cepat bila memburuk.',
 tb: [
  'Bagaimana penyakit ini menular, dan bagaimana mencegah keluarga tertular?',
  'Sebutkan 2 tanda bahaya yang membuat Bapak/Ibu harus segera kembali.'
 ],
 src: ['CDC: About Hepatitis A (diakses 28 Des 2026)', 'CDC Pink Book 2024 (profilaksis pascapajanan)'],
 vb: 'apa,cegah',
 cat: 'Cara penularan, lama gejala (<2 bulan), menular sampai 2 minggu sebelum gejala dari CDC. Profilaksis kontak ≤2 minggu & larangan alkohol/hepatotoksik dari kartu. Tanda gagal hati dari kriteria konsul kartu. Waktu kontrol belum dicocokkan.'
},

'Kecacingan (askariasis, cacing tambang, trikuriasis)': {
 apa: [
  'Cacingan terjadi karena telur cacing tertelan dari tanah, tangan, atau makanan yang kotor, atau larva cacing tambang masuk lewat kulit kaki yang tidak beralas.',
  'Cacing di usus mencuri gizi dan menghisap darah, sehingga anak bisa kurang darah, kurus, lemas, sulit konsentrasi, dan perut buncit.'
 ],
 obat: [
  'Obat cacing (albendazol atau mebendazol) diminum sesuai petunjuk: dosis tunggal atau selama 3 hari, tergantung jenis cacing.',
  'Tablet albendazol bisa dikunyah atau dihaluskan untuk anak.',
  'Bila diberi tablet penambah darah, minum sesuai jadwal.',
  'Ibu hamil: beri tahu dokter, karena tidak semua obat cacing boleh.'
 ],
 rumah: [
  'Cuci tangan dengan sabun sebelum makan dan setelah BAB atau bermain tanah.',
  'Potong kuku pendek dan bersih.',
  'Pakai alas kaki saat keluar rumah.',
  'Cuci sayur dan buah dengan air bersih, masak makanan sampai matang.'
 ],
 cegah: [
  'BAB di jamban. Jangan BAB sembarangan.',
  'Minum obat cacing berkala sesuai program Kemenkes (anak usia sekolah, biasanya 1–2 kali setahun).'
 ],
 bahaya: [
  'Perut kembung keras, muntah terus (apalagi muntah berwarna hijau atau keluar cacing), dan tidak bisa BAB atau buang angin.',
  'Nyeri perut hebat.',
  'Sangat pucat, lemas, atau sesak.',
  'Kulit atau mata kuning dengan nyeri perut kanan atas.'
 ],
 kontrol: 'Kontrol bila keluhan tidak membaik dalam 2–3 minggu atau anak tetap pucat dan lemas.',
 tb: [
  'Bagaimana telur cacing bisa masuk ke tubuh?',
  'Sebutkan 3 kebiasaan untuk mencegah cacingan.'
 ],
 src: ['WHO Soil-transmitted helminth infections fact sheet', 'Permenkes 15/2017 Penanggulangan Cacingan', 'CDC Soil-transmitted helminths'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber untuk pasien; disusun dari kartu (dosis albendazol/mebendazol, pirantel saat hamil, obstruksi → Sp.B). Jadwal POPM cacingan Kemenkes perlu dicek ulang.'
},

'Malaria (tanpa komplikasi)': {
 apa: [
  'Malaria disebabkan parasit yang ditularkan gigitan nyamuk Anopheles, biasanya malam hari. Gejalanya demam tinggi, menggigil, berkeringat, sakit kepala, dan pegal.',
  'Malaria bisa sembuh total bila obat diminum lengkap. Bila tidak lengkap, bisa kambuh atau menjadi berat.'
 ],
 obat: [
  'Minum obat malaria (DHP) 1 kali sehari selama 3 hari sesuai jumlah tablet yang ditulis untuk berat badan, sampai habis.',
  'Minum juga primakuin sesuai resep: 1 hari saja untuk jenis falsiparum, atau 14 hari untuk jenis vivaks. Jangan berhenti walau sudah sehat.',
  'Bila muntah dalam 30 menit setelah minum obat, ulangi dosisnya dan kabari dokter.',
  'Bila kencing berubah menjadi gelap seperti teh atau kulit tampak kuning setelah minum primakuin, hentikan dan segera ke dokter.',
  'Parasetamol untuk demam.'
 ],
 rumah: [
  'Istirahat dan minum banyak.',
  'Tidur memakai kelambu supaya nyamuk tidak menularkan ke keluarga.'
 ],
 cegah: [
  'Tidur memakai kelambu berinsektisida, pakai losion anti nyamuk, dan pakaian tertutup di malam hari.',
  'Bersihkan genangan air dan semak di sekitar rumah.',
  'Bila keluarga ada yang demam, segera periksa darah.'
 ],
 bahaya: [
  'Kejang, sangat mengantuk, bingung, atau tidak sadar.',
  'Tidak bisa minum atau muntah terus sehingga obat tidak masuk.',
  'Mata atau kulit kuning, atau kencing seperti teh atau sangat sedikit.',
  'Sesak napas.',
  'Perdarahan (gusi, hidung, muntah atau BAB berdarah) atau sangat pucat.',
  'Sangat lemas sampai tidak bisa duduk atau berdiri.'
 ],
 kontrol: 'Kontrol untuk periksa darah ulang pada hari ke-3, 7, 14, 21, dan 28 sesuai jadwal dari petugas, walau sudah merasa sehat.',
 tb: [
  'Berapa hari obat malaria diminum, dan primakuin berapa hari?',
  'Apa yang dilakukan bila muntah setelah minum obat?',
  'Kapan jadwal periksa darah berikutnya?'
 ],
 rawat: [
  'Pasien dirawat karena ada tanda malaria berat atau tidak bisa minum obat.',
  'Obat malaria (artesunat) diberikan lewat suntikan atau infus, lalu dilanjutkan obat minum bila membaik.',
  'Gula darah, kencing, dan kesadaran dipantau ketat.'
 ],
 src: ['Kemenkes: Buku Saku Tatalaksana Kasus Malaria 2023', 'WHO Guidelines for Malaria 2025'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber untuk pasien; disusun dari kartu (DHP 3 hari, primakuin 1/14 hari, evaluasi H3–H28) dan kriteria malaria berat. Aturan muntah <30 menit & tanda hemolisis primakuin dari WHO (belum dicocokkan ulang).'
},

'Leptospirosis': {
 apa: [
  'Leptospirosis disebabkan bakteri dari kencing hewan, terutama tikus. Bakteri masuk lewat luka, mata, atau mulut saat terkena air banjir, genangan, atau lumpur yang tercemar.',
  'Gejalanya demam mendadak, sakit kepala, nyeri otot terutama betis, dan mata merah.',
  'Dengan antibiotik dini, sebagian besar sembuh. Sebagian kecil bisa menjadi berat dan mengenai ginjal, hati, dan paru.'
 ],
 obat: [
  'Minum antibiotik sesuai jadwal sampai HABIS, walau sudah merasa baik.',
  'Doksisiklin diminum dengan segelas penuh air dan dalam posisi tegak, jangan langsung berbaring.',
  'Parasetamol untuk demam dan nyeri.'
 ],
 rumah: [
  'Istirahat dan minum cukup.',
  'Perhatikan jumlah kencing setiap hari.'
 ],
 cegah: [
  'Hindari berjalan di air banjir atau genangan tanpa sepatu bot. Bila terpaksa, tutup luka dengan plester tahan air dan segera mandi setelahnya.',
  'Cuci tangan dengan sabun setelah memegang hewan atau bekerja di sawah atau selokan.',
  'Basmi tikus dan simpan makanan tertutup.',
  'Jangan minum air sungai atau air yang tidak dimasak.'
 ],
 bahaya: [
  'Mata atau kulit kuning.',
  'Kencing sangat sedikit atau tidak kencing.',
  'Sesak napas, nyeri dada, atau batuk darah.',
  'Bengkak di kaki atau tangan.',
  'Perdarahan (gusi, hidung, bintik merah, BAB hitam).',
  'Sangat mengantuk atau bingung.'
 ],
 kontrol: 'Kontrol 2–3 hari lagi untuk memastikan demam membaik dan kencing cukup, atau lebih cepat bila ada tanda bahaya.',
 tb: [
  'Bagaimana penyakit ini bisa tertular?',
  'Sebutkan 3 tanda bahaya yang membuat Bapak/Ibu harus segera kembali.'
 ],
 rawat: [
  'Pasien dirawat karena leptospirosis berat: kuning, gangguan ginjal, perdarahan, atau sesak.',
  'Antibiotik diberikan lewat infus dan jumlah kencing dihitung ketat. Sebagian pasien perlu cuci darah sementara bila ginjal terganggu.'
 ],
 src: ['NHS: Leptospirosis (diakses 28 Des 2026)', 'MSD Manual 2025', 'Kemenkes Petunjuk Teknis Pengendalian Leptospirosis'],
 vb: 'apa,obat,cegah,bahaya',
 cat: 'Cara penularan, pencegahan, tanda mendesak (kuning, tidak bisa kencing, sesak, nyeri dada, bengkak), & habiskan antibiotik dari NHS. Perdarahan & penurunan kesadaran dari kriteria konsul kartu. Waktu kontrol belum dicocokkan.'
}

});
