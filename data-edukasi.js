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
},

'Abortus (iminens, insipiens, inkomplit, komplit)': {
 apa: [
  'Keguguran adalah berakhirnya kehamilan sebelum janin bisa hidup di luar kandungan (sebelum 20 minggu). Paling sering karena kelainan pada calon janin sendiri, BUKAN karena salah ibu, bekerja, atau berhubungan suami istri.',
  'Bila kehamilan masih bisa dipertahankan (abortus iminens), dokter akan memantau dengan USG. Tirah baring total tidak terbukti mencegah keguguran.',
  'Setelah keguguran, perdarahan atau flek bisa berlangsung sampai 2 minggu dan nyeri perut beberapa hari.'
 ],
 obat: [
  'Bila diberi obat untuk mengeluarkan sisa jaringan (misoprostol), pakai sesuai petunjuk. Perdarahan dan mulas setelahnya wajar.',
  'Untuk nyeri pakai parasetamol.',
  'Bila diberi antibiotik, minum sampai habis.'
 ],
 rumah: [
  'Istirahat bila perlu, tetapi tidak perlu berbaring terus.',
  'Pakai pembalut, bukan tampon, dan catat seberapa sering harus ganti.',
  'Jangan berhubungan suami istri sampai perdarahan dan nyeri berhenti, untuk mencegah infeksi.',
  'Wajar bila merasa sedih, cemas, atau bersalah. Bicarakan dengan pasangan, keluarga, atau minta bantuan konseling.'
 ],
 cegah: [
  'Haid biasanya kembali dalam 4–8 minggu. Boleh merencanakan hamil lagi bila sudah siap secara fisik dan perasaan; bicarakan dengan dokter atau bidan.',
  'Sebagian besar perempuan yang pernah keguguran bisa hamil dan melahirkan dengan baik berikutnya.',
  'Minum asam folat sebelum dan awal kehamilan berikutnya. Keguguran 3 kali atau lebih perlu diperiksa dokter kandungan.'
 ],
 bahaya: [
  'Perdarahan banyak: pembalut penuh dalam waktu singkat (kurang dari 1 jam), atau keluar gumpalan besar.',
  'Nyeri perut hebat, atau nyeri di ujung bahu.',
  'Pusing, lemas, mau pingsan, atau pingsan.',
  'Demam, menggigil, atau keluar cairan berbau busuk dari jalan lahir.'
 ],
 kontrol: 'Kontrol ke dokter kandungan atau bidan sesuai jadwal (biasanya 1–2 minggu) untuk memastikan rahim sudah bersih. Pada abortus iminens, kontrol USG sesuai jadwal.',
 tb: [
  'Sebutkan tanda perdarahan yang terlalu banyak.',
  'Kapan Ibu harus segera kembali ke IGD?'
 ],
 rawat: [
  'Ibu dirawat karena perdarahan cukup banyak, ada sisa jaringan yang perlu dibersihkan, atau ada tanda infeksi.',
  'Dokter mungkin melakukan tindakan pembersihan rahim (aspirasi vakum atau kuret) dengan pembiusan.',
  'Bila golongan darah rhesus negatif, ibu mungkin mendapat suntikan anti-D.'
 ],
 src: ['NHS: Miscarriage (diakses 28 Des 2026)', 'WHO Abortion care guideline 2022', 'MSD Manual 2026'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Perdarahan ≤2 minggu, larangan hubungan, haid kembali ≤8 minggu, dan tanda 999 (pembalut cepat penuh, nyeri hebat/bahu, pingsan) dari NHS. Demam/cairan berbau (abortus septik) dari kriteria konsul kartu. "Bukan salah ibu" & tirah baring tidak bermanfaat dari kartu (MSD). Waktu kontrol belum dicocokkan.'
},

'Hiperemesis gravidarum': {
 apa: [
  'Mual dan muntah berat saat hamil (hiperemesis) membuat ibu kekurangan cairan dan zat gizi. Ini berbeda dengan mual biasa di pagi hari.',
  'Penyebab pastinya belum diketahui, berhubungan dengan hormon kehamilan. Biasanya membaik setelah usia kehamilan 16–20 minggu.',
  'Obat antimual yang diberikan dokter aman untuk kehamilan.'
 ],
 obat: [
  'Minum obat antimual sesuai jadwal, sebaiknya sebelum makan, jangan menunggu muntah dulu.',
  'Bila diberi vitamin B1 (tiamin) atau vitamin B6, minum sesuai resep.',
  'Jangan minum obat atau jamu lain tanpa bertanya ke dokter.'
 ],
 rumah: [
  'Makan sedikit-sedikit tapi sering, pilih makanan kering dan hambar (biskuit, roti), hindari makanan berlemak dan berbau tajam.',
  'Minum sedikit-sedikit tapi sering di antara waktu makan.',
  'Istirahat cukup. Hindari bau yang memicu mual.'
 ],
 cegah: [
  'Bila hamil lagi, beri tahu dokter atau bidan sejak awal karena hiperemesis bisa berulang.'
 ],
 bahaya: [
  'Tidak bisa menahan makanan atau minuman apa pun selama 24 jam.',
  'Kencing sangat sedikit, berwarna gelap, atau tidak kencing lebih dari 8 jam.',
  'Muntah darah.',
  'Sangat lemas, pusing, atau mau pingsan.',
  'Nyeri perut hebat atau demam.',
  'Bingung, penglihatan ganda, atau jalan sempoyongan.'
 ],
 kontrol: 'Kontrol ke dokter kandungan atau bidan dalam beberapa hari untuk menimbang berat badan dan menilai mual, lalu lanjutkan pemeriksaan kehamilan rutin.',
 tb: [
  'Obat antimual diminum kapan?',
  'Sebutkan 2 tanda kekurangan cairan yang membuat Ibu harus segera kembali.'
 ],
 rawat: [
  'Ibu dirawat untuk mendapat cairan infus, vitamin B1, dan obat antimual lewat suntikan karena tidak bisa makan dan minum.',
  'Darah diperiksa untuk melihat kadar garam tubuh (elektrolit). Bila sudah bisa makan dan minum, ibu boleh pulang.',
  'Dokter juga memastikan kehamilan baik-baik saja dengan USG.'
 ],
 src: ['RCOG Green-top Guideline 69 (2024)', 'MSD Manual 2026'],
 vb: '',
 cat: 'Halaman NHS gagal diambil; belum dicocokkan ke sumber pasien. Tanda bahaya (tidak bisa minum 24 jam, tidak kencing 8 jam, muntah darah) mengikuti lembar pasien RCOG/NHS yang umum dipakai, perlu dicek ulang. Kebingungan/diplopia/ataksia = curiga Wernicke (kartu).'
},

'Hordeolum & kalazion': {
 apa: [
  'Bintitan (hordeolum) adalah infeksi kelenjar di kelopak mata, berupa benjolan merah dan nyeri. Kalazion adalah benjolan tidak nyeri karena kelenjar kelopak tersumbat.',
  'Bintitan biasanya hilang sendiri dalam sekitar 1 minggu. Kalazion bisa bertahan beberapa minggu.'
 ],
 obat: [
  'Obat nyeri (parasetamol atau ibuprofen) bila perlu. Anak di bawah 16 tahun jangan diberi aspirin.',
  'Salep antibiotik biasanya tidak diperlukan. Bila dokter memberi antibiotik minum, minum sampai habis.'
 ],
 rumah: [
  'Kompres hangat: rendam kain bersih di air hangat, tempelkan pada mata yang tertutup 5–10 menit, 2–4 kali sehari.',
  'JANGAN memencet atau memecahkan benjolan, dan jangan mencabut bulu mata sendiri. Infeksi bisa menyebar.',
  'Jangan memakai lensa kontak dan riasan mata sampai sembuh.'
 ],
 cegah: [
  'Cuci tangan sebelum menyentuh mata. Bersihkan sisa riasan mata sebelum tidur.'
 ],
 bahaya: [
  'Kelopak mata bengkak dan merah menyebar luas, atau seluruh kelopak sulit dibuka.',
  'Bola mata menonjol, sulit digerakkan, atau nyeri saat digerakkan.',
  'Penglihatan terganggu.',
  'Demam.'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu atau sering kambuh. Kalazion yang menetap bisa dikeluarkan oleh dokter mata dengan tindakan kecil.',
 tb: [
  'Bagaimana cara kompres yang benar, berapa lama dan berapa kali sehari?',
  'Mengapa benjolan tidak boleh dipencet?'
 ],
 src: ['NHS: Stye (diakses 28 Des 2026)', 'AAO: Chalazion and stye'],
 vb: 'apa,obat,rumah',
 cat: 'Kompres hangat 5–10 menit 2–4x/hari, larangan memencet, lama ±1 minggu dari NHS. Tanda selulitis preseptal/orbita mengikuti kriteria konsul kartu. NHS: ke dokter bila tidak membaik dalam beberapa minggu.'
},

'Abrasi kornea & benda asing kornea': {
 apa: [
  'Permukaan bening mata (kornea) tergores atau terkena benda asing. Rasanya perih, mengganjal, berair, dan silau.',
  'Lapisan permukaan kornea cepat pulih, biasanya dalam 1–3 hari untuk goresan kecil.',
  'Yang perlu dijaga adalah jangan sampai terjadi infeksi.'
 ],
 obat: [
  'Oleskan salep atau tetes antibiotik mata sesuai jadwal sampai hari yang ditulis dokter.',
  'Obat nyeri minum sesuai takaran.',
  'JANGAN memakai obat tetes mata yang mengandung steroid atau obat tetes bius untuk di rumah.'
 ],
 rumah: [
  'Jangan mengucek mata.',
  'Jangan memakai lensa kontak sampai dokter menyatakan sembuh.',
  'Pakai kacamata pelindung saat bekerja dengan gerinda, memotong rumput, atau mengelas.'
 ],
 cegah: [
  'Pakai kacamata pelindung saat bekerja yang berisiko serpihan.',
  'Rawat dan bersihkan lensa kontak dengan benar; jangan tidur memakai lensa kontak.'
 ],
 bahaya: [
  'Penglihatan makin kabur.',
  'Nyeri makin hebat atau tidak membaik setelah 1–2 hari.',
  'Muncul bercak putih di bagian hitam mata, atau keluar nanah.',
  'Mata makin merah dan sangat silau.'
 ],
 kontrol: 'Kontrol ke dokter mata dalam 1–2 hari, terutama bila tadi ada benda asing yang diangkat, benda asing dari tumbuhan atau tanah, atau pemakai lensa kontak.',
 tb: [
  'Kapan jadwal kontrol ke dokter mata?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera kembali.'
 ],
 src: ['AAO Corneal abrasion (EyeWiki/patient)', 'MSD Manual 2026'],
 vb: '',
 cat: 'Disusun dari kartu (salep antibiotik, tanpa patch, tanpa steroid, kontrol Sp.M 1–2 hari). Belum dicocokkan ke sumber pasien.'
},

'Serumen prop (impaksi serumen)': {
 apa: [
  'Kotoran telinga sebenarnya berguna untuk melindungi telinga dan biasanya keluar sendiri.',
  'Bila menumpuk dan mengeras (sering karena didorong cotton bud), telinga terasa penuh, pendengaran berkurang, atau berdenging.'
 ],
 obat: [
  'Bila diberi obat tetes pelunak kotoran telinga, teteskan sesuai petunjuk beberapa hari: berbaring miring, telinga yang sakit di atas, lalu tetap berbaring beberapa menit.'
 ],
 rumah: [
  'Hentikan pemakaian cotton bud, jepit rambut, atau benda lain untuk mengorek telinga.',
  'Cukup bersihkan bagian luar telinga dengan handuk.'
 ],
 cegah: [
  'Jangan mengorek telinga. Bila sering tersumbat, periksakan secara berkala ke dokter.'
 ],
 bahaya: [
  'Nyeri telinga hebat, keluar cairan atau darah dari telinga.',
  'Pendengaran turun mendadak.',
  'Pusing berputar, demam.'
 ],
 kontrol: 'Kontrol sesuai jadwal (biasanya 3–5 hari setelah tetes pelunak) untuk dibersihkan bila belum keluar.',
 tb: [
  'Mengapa cotton bud sebaiknya tidak dipakai?'
 ],
 src: ['AAO-HNS Earwax (Cerumen Impaction) Guideline 2017'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien. Lama tetes seruminolitik (AAO-HNS: beberapa hari) & jadwal kontrol perlu dicek.'
},

'Rinitis alergi': {
 apa: [
  'Rinitis alergi adalah hidung yang sensitif terhadap debu rumah, tungau, bulu hewan, serbuk sari, atau jamur. Akibatnya bersin-bersin, hidung gatal, meler bening, dan tersumbat.',
  'Penyakit ini tidak menular dan sering berjalan bersama asma atau eksim. Tidak bisa hilang total, tetapi bisa dikendalikan dengan baik.'
 ],
 obat: [
  'Semprot hidung steroid dipakai SETIAP HARI. Efeknya baru terasa setelah beberapa hari, jadi jangan berhenti cepat. Arahkan semprotan ke sisi luar lubang hidung, bukan ke sekat tengah.',
  'Obat antialergi tablet bisa diminum saat gejala. Beberapa jenis membuat mengantuk; hati-hati menyetir.',
  'Semprot hidung pelega (dekongestan) paling lama 3–5 hari.'
 ],
 rumah: [
  'Cuci hidung dengan air garam (NaCl) bila hidung tersumbat atau setelah terpapar debu.',
  'Cuci seprai dan sarung bantal setiap minggu dengan air panas, jemur di bawah matahari.',
  'Kurangi karpet dan boneka berbulu di kamar tidur. Bersihkan debu dengan kain lembap.'
 ],
 cegah: [
  'Kenali dan hindari pemicu. Jangan merokok dan hindari asap rokok.'
 ],
 bahaya: [
  'Sesak napas atau napas berbunyi (mungkin asma).',
  'Hidung tersumbat satu sisi terus-menerus, mimisan berulang, atau nyeri wajah hebat.'
 ],
 kontrol: 'Kontrol bila keluhan tidak terkendali setelah 2–4 minggu memakai obat dengan benar.',
 tb: [
  'Coba tunjukkan cara memakai semprot hidung steroid.',
  'Mengapa semprot steroid harus dipakai setiap hari?'
 ],
 src: ['ARIA 2019–2024', 'AAAAI Allergic rhinitis'],
 vb: '',
 cat: 'Disusun dari kartu (steroid nasal lini pertama, dekongestan maks 3–5 hari); belum dicocokkan ke sumber pasien.'
},

'Tinea (korporis, kruris, pedis)': {
 apa: [
  'Kurap, kadas, atau kutu air disebabkan jamur kulit. Muncul bercak merah bersisik yang gatal, tepinya lebih jelas dan tengahnya lebih pucat. Di sela jari kaki kulit bisa mengelupas dan lembap.',
  'Jamur suka tempat lembap dan bisa menular lewat handuk, pakaian, alas kaki, hewan, atau tanah.'
 ],
 obat: [
  'Oleskan krim antijamur 2 kali sehari sampai melewati tepi bercak sekitar 2 cm.',
  'Teruskan 1–2 minggu SETELAH bercak hilang (total biasanya 2–4 minggu). Bila berhenti terlalu cepat, jamur kambuh.',
  'JANGAN memakai krim campuran steroid kuat. Krim seperti itu membuat jamur menyebar.',
  'Bila diberi obat minum antijamur, minum sesuai lama yang ditulis.'
 ],
 rumah: [
  'Jaga kulit kering, terutama lipatan dan sela jari kaki. Keringkan setelah mandi.',
  'Pakai pakaian dan kaus kaki katun yang tidak ketat, ganti setiap hari.',
  'Jangan menggaruk.'
 ],
 cegah: [
  'Jangan berbagi handuk, sisir, pakaian, atau alas kaki. Cuci handuk dan seprai secara teratur.',
  'Pakai sandal di kamar mandi umum.',
  'Obati anggota keluarga atau hewan peliharaan yang juga berjamur.'
 ],
 bahaya: [
  'Kulit bernanah, bengkak, merah menyebar, dan nyeri (infeksi bakteri).',
  'Demam.'
 ],
 kontrol: 'Kontrol bila tidak membaik setelah 2–4 minggu obat, bercak meluas, ada di kulit kepala, atau punya diabetes atau daya tahan tubuh lemah.',
 tb: [
  'Sampai kapan krim antijamur dioleskan?',
  'Krim jenis apa yang tidak boleh dipakai?'
 ],
 src: ['NHS: Ringworm (diakses 28 Des 2026)', 'PPK FKTP KMK 1936/2022'],
 vb: 'apa,obat,cegah,kontrol',
 cat: 'Pemakaian sampai waktunya walau ruam hilang (NHS: hingga 4 minggu), kebersihan, alasan ke dokter dari NHS. Lanjut 7–10 hari setelah lesi hilang & larangan steroid kuat dari kartu.'
},

'Furunkel & karbunkel (bisul)': {
 apa: [
  'Bisul adalah infeksi bakteri pada akar rambut yang membentuk benjolan merah, nyeri, dan berisi nanah. Karbunkel adalah beberapa bisul yang menyatu.',
  'Bisul kecil biasanya pecah sendiri dan sembuh dalam 1–2 minggu. Bisul besar perlu dibuka dan dikeluarkan nanahnya oleh dokter.'
 ],
 obat: [
  'Antibiotik minum hanya bila dokter meresepkan; bila ada, minum sampai habis.',
  'Obat nyeri sesuai takaran.'
 ],
 rumah: [
  'Kompres hangat: kain bersih direndam air hangat, tempelkan 10 menit, 4 kali sehari.',
  'JANGAN memencet, mengorek, atau menusuk bisul sendiri.',
  'Bila nanah keluar, bersihkan dengan sabun dan tutup dengan kasa. Bila luka bekas insisi diberi kasa, ganti sesuai petunjuk.',
  'Cuci tangan setelah menyentuh bisul.'
 ],
 cegah: [
  'Mandi setiap hari dan sering cuci tangan.',
  'Jangan berbagi handuk. Cuci handuk dan seprai seminggu sekali dengan air panas.',
  'Bila bisul sering kambuh, periksakan gula darah.'
 ],
 bahaya: [
  'Kulit di sekitar bisul merah, panas, bengkak, dan nyeri yang menyebar.',
  'Demam atau menggigil.',
  'Bisul di wajah, terutama di sekitar hidung dan bibir atas.',
  'Penderita diabetes atau daya tahan tubuh lemah dengan bisul besar.'
 ],
 kontrol: 'Kontrol 1–2 hari setelah bisul dibuka untuk ganti kasa dan memeriksa luka, atau sesuai jadwal dokter.',
 tb: [
  'Bagaimana cara kompres yang benar?',
  'Mengapa bisul tidak boleh dipencet?'
 ],
 src: ['NHS: Boils (diakses 28 Des 2026)', 'IDSA SSTI Guideline 2014'],
 vb: 'rumah,cegah,bahaya',
 cat: 'Kompres hangat 10 menit 4x/hari, larangan memencet, kebersihan, tanda mendesak (wajah, selulitis sekitar, menggigil, imunokompromais) dari NHS. Kontrol pasca-insisi belum dicocokkan.'
},

'Herpes simpleks (labialis & gingivostomatitis)': {
 apa: [
  'Herpes di bibir (cold sore) disebabkan virus herpes simpleks. Diawali kesemutan atau panas, lalu muncul lenting kecil berkelompok yang pecah dan berkeropeng. Sembuh sendiri dalam sekitar 7–10 hari.',
  'Virus menetap di tubuh dan bisa kambuh saat demam, lelah, stres, atau terkena sinar matahari.',
  'Pada anak kecil, infeksi pertama bisa berupa sariawan banyak di mulut dan gusi bengkak (gingivostomatitis) sehingga anak sulit makan dan minum.'
 ],
 obat: [
  'Krim antivirus ditotolkan (bukan digosok) 5 kali sehari, mulai sedini mungkin saat terasa kesemutan.',
  'Parasetamol atau ibuprofen untuk nyeri. Anak di bawah 16 tahun jangan diberi aspirin.',
  'Bila diberi obat antivirus minum, minum sesuai jadwal.'
 ],
 rumah: [
  'Jangan menyentuh luka kecuali saat mengoles krim, lalu cuci tangan.',
  'Minum banyak. Untuk anak dengan sariawan: minuman dan makanan dingin dan lunak, hindari yang asam dan asin.',
  'Pakai pelembap bibir dengan tabir surya saat di luar rumah.'
 ],
 cegah: [
  'Herpes menular sejak terasa kesemutan sampai luka benar-benar sembuh.',
  'JANGAN mencium bayi selama ada luka. Herpes sangat berbahaya untuk bayi baru lahir.',
  'Jangan berciuman dan jangan berhubungan seks oral sampai sembuh.'
 ],
 bahaya: [
  'Anak tidak mau minum sama sekali atau jarang kencing.',
  'Lenting di dekat mata, mata merah atau nyeri.',
  'Bayi di bawah 1 bulan dengan lenting, demam, atau lemas.',
  'Lenting menyebar luas di kulit yang eksim.',
  'Demam tinggi dengan sakit kepala hebat, bingung, atau kejang.'
 ],
 kontrol: 'Kontrol bila luka belum mulai sembuh dalam 10 hari, sangat besar atau nyeri, atau punya daya tahan tubuh lemah.',
 tb: [
  'Siapa yang tidak boleh dicium selama ada luka?',
  'Kapan krim sebaiknya mulai dioleskan?'
 ],
 rawat: [
  'Anak dirawat karena sariawan membuat ia tidak bisa minum sehingga kekurangan cairan. Anak akan mendapat infus dan obat nyeri.'
 ],
 src: ['NHS: Cold sores (diakses 28 Des 2026)', 'MSD Manual 2026'],
 vb: 'apa,obat,rumah,cegah,kontrol',
 cat: 'Masa menular, larangan mencium bayi, cara oles, dan alasan ke dokter (tidak sembuh 10 hari, gingivostomatitis, imunokompromais) dari NHS. Tanda mata/eczema herpeticum/ensefalitis dari kriteria konsul kartu.'
},

'Dermatitis atopik (eksim)': {
 apa: [
  'Eksim (dermatitis atopik) adalah kulit yang sangat kering dan sensitif sehingga mudah gatal, merah, dan kambuh. Sering pada anak dan sering ada riwayat alergi atau asma di keluarga.',
  'Eksim tidak menular. Tidak bisa hilang total, tetapi bisa dikendalikan dan sering membaik seiring bertambah usia.',
  'Kunci utamanya adalah pelembap setiap hari dan obat oles yang tepat saat kambuh.'
 ],
 obat: [
  'Pelembap dioleskan banyak ke seluruh tubuh paling tidak 2 kali sehari, terutama setelah mandi, TERMASUK saat kulit sedang baik.',
  'Ambil pelembap dengan sendok atau pompa, bukan jari langsung ke wadah, supaya tidak tercemar kuman.',
  'Krim steroid dioleskan tipis hanya di kulit yang meradang, sesuai jadwal dan lama dari dokter. Bila dipakai dengan benar, krim ini aman.',
  'Obat antigatal malam hari bila sulit tidur.'
 ],
 rumah: [
  'Mandi air suam-suam kuku, paling banyak 1 kali sehari, singkat. Pakai pengganti sabun yang lembut. Keringkan dengan menepuk.',
  'Potong kuku pendek. Pakai baju katun yang lembut.',
  'Hindari pemicu: sabun keras, pewangi, keringat berlebih, baju wol.'
 ],
 cegah: [
  'Teruskan pelembap setiap hari walau kulit sudah baik.'
 ],
 bahaya: [
  'Muncul lenting atau luka-luka kecil yang berkelompok dan cepat menyebar, nyeri, disertai demam (bisa infeksi virus herpes, perlu obat segera).',
  'Kulit bernanah, keropeng kuning, bengkak, dan nyeri.',
  'Kulit merah hampir di seluruh tubuh, menggigil.'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu pengobatan, sering kambuh, atau mengganggu tidur.',
 tb: [
  'Berapa kali sehari pelembap dioleskan, dan apakah tetap dipakai saat kulit sudah baik?',
  'Tanda apa yang menunjukkan eksim terinfeksi?'
 ],
 src: ['NHS: Atopic eczema treatment (diakses 28 Des 2026)', 'NICE CG57', 'AAD Atopic dermatitis 2023'],
 vb: 'obat,bahaya',
 cat: 'Pelembap ≥2x/hari walau membaik, pakai sendok/pompa, dan tanda infeksi/eczema herpeticum dari NHS. Mandi & steroid mengikuti kartu.'
},

'Mastitis laktasi & abses payudara': {
 apa: [
  'Mastitis adalah radang payudara saat menyusui. Payudara terasa nyeri, panas, bengkak, kemerahan, dan ibu bisa demam seperti flu.',
  'ASI dari payudara yang sakit tetap AMAN untuk bayi. Terus menyusui justru membantu penyembuhan.'
 ],
 obat: [
  'Parasetamol atau ibuprofen sesuai takaran untuk nyeri dan demam. Keduanya aman untuk ibu menyusui. Jangan minum aspirin.',
  'Bila diberi antibiotik, minum sampai habis. Antibiotik ini aman untuk menyusui.'
 ],
 rumah: [
  'Teruskan menyusui atau memerah ASI dari kedua payudara seperti biasa. Bila terlalu nyeri, perah dengan tangan.',
  'Kompres dingin pada payudara sekitar 10 menit, bisa diulang tiap jam, untuk mengurangi nyeri dan bengkak.',
  'Istirahat dan minum cukup.',
  'Pakai bra yang nyaman dan menopang, jangan yang ketat. Jangan memijat payudara terlalu keras.'
 ],
 cegah: [
  'Pastikan perlekatan menyusui benar. Minta bantuan bidan atau konselor laktasi.',
  'Hindari pakaian atau bra yang menekan payudara.'
 ],
 bahaya: [
  'Benjolan yang makin besar, lunak seperti berisi cairan, atau keluar nanah.',
  'Demam tinggi, menggigil hebat, atau merasa sangat sakit.',
  'Kemerahan cepat meluas.'
 ],
 kontrol: 'Kontrol bila tidak membaik 12–24 jam dengan perawatan di rumah, atau 48 jam setelah mulai antibiotik.',
 tb: [
  'Apakah Ibu boleh tetap menyusui dari payudara yang sakit?',
  'Kapan Ibu harus kembali bila belum membaik?'
 ],
 src: ['NHS: Mastitis (diakses 28 Des 2026)', 'ABM Clinical Protocol #36 (2022)'],
 vb: 'apa,obat,rumah,kontrol',
 cat: 'Tetap menyusui, kompres DINGIN 10 menit tiap jam, analgesik, bra nyaman, dan batas 12–24 jam/48 jam dari NHS (sejalan ABM 2022 yang tidak lagi menganjurkan kompres hangat/pijat keras). Kartu sudah diselaraskan (28 Des 2026).'
},

'Duh vagina (vaginosis bakterialis, kandidiasis, trikomoniasis)': {
 apa: [
  'Keputihan yang tidak normal (berbau, gatal, berwarna, atau berbusa) bisa karena ketidakseimbangan bakteri baik, jamur, atau kuman trikomonas.',
  'Jenis trikomonas menular lewat hubungan seksual, jadi pasangan juga harus diobati.'
 ],
 obat: [
  'Minum atau pakai obat sesuai jadwal sampai habis, walau keluhan sudah hilang.',
  'Selama minum metronidazol dan 1–3 hari setelahnya, JANGAN minum alkohol (bisa mual dan muntah hebat).',
  'Obat dalam bentuk tablet atau krim vagina dimasukkan malam hari sebelum tidur.',
  'Ibu hamil: beri tahu dokter; obat yang diberikan sudah disesuaikan.'
 ],
 rumah: [
  'Basuh kelamin dengan air bersih saja. Jangan memakai sabun wangi, cairan pembersih kewanitaan, atau membilas bagian dalam vagina.',
  'Pakai celana dalam katun, ganti bila lembap. Hindari celana ketat.',
  'Tunda berhubungan seksual sampai pengobatan selesai (untuk trikomonas: sampai Anda dan pasangan selesai diobati).'
 ],
 cegah: [
  'Setia pada satu pasangan dan pakai kondom.',
  'Jaga area kelamin tetap kering.'
 ],
 bahaya: [
  'Nyeri perut bawah, demam, atau nyeri saat berhubungan (bisa infeksi panggul).',
  'Perdarahan dari jalan lahir di luar haid, atau saat hamil.',
  'Hamil dengan keluar cairan banyak seperti air (curiga ketuban pecah).'
 ],
 kontrol: 'Kontrol bila keluhan tidak hilang setelah obat habis atau sering kambuh (4 kali atau lebih setahun).',
 tb: [
  'Apa yang tidak boleh diminum selama minum metronidazol?',
  'Apakah pasangan perlu diobati?'
 ],
 src: ['CDC STI Treatment Guidelines 2021', 'WHO STI guidelines 2021'],
 vb: '',
 cat: 'Disusun dari kartu (CDC 2021); belum dicocokkan ke sumber pasien. CDC 2021 tidak lagi mewajibkan pantang alkohol untuk metronidazol, tetapi label obat masih menyarankan; dipertahankan sebagai kehati-hatian.'
},

'Pedikulosis (kapitis & pubis)': {
 apa: [
  'Kutu rambut adalah serangga kecil yang hidup di kulit kepala dan bertelur (lisa) yang menempel kuat di batang rambut. Gejalanya gatal kepala.',
  'Kutu menular lewat kontak kepala ke kepala, sisir, atau topi. Ini tidak berarti orangnya jorok.',
  'Kutu di rambut kemaluan menular lewat hubungan seksual.'
 ],
 obat: [
  'Losion atau sampo antikutu dipakai sesuai petunjuk: oles di rambut, diamkan sesuai waktu yang ditulis, lalu bilas.',
  'Ulangi setelah 7 hari (kutu kemaluan: 10 hari) bila masih ada kutu hidup.'
 ],
 rumah: [
  'Sisir rambut basah dengan sisir serit logam bergigi rapat, helai demi helai, setiap 2–3 hari selama 2 minggu.',
  'Cuci sarung bantal, seprai, topi, dan handuk dengan air panas. Rendam sisir di air panas.',
  'Periksa semua anggota keluarga, obati hanya yang ditemukan kutu hidup.'
 ],
 cegah: [
  'Jangan berbagi sisir, topi, atau kerudung.',
  'Kutu kemaluan: pasangan juga diobati dan sebaiknya periksa infeksi menular seksual lain.'
 ],
 bahaya: [
  'Kulit kepala bernanah, bengkak, dan kelenjar leher membengkak nyeri.',
  'Kutu di bulu mata dengan mata merah dan bengkak.'
 ],
 kontrol: 'Kontrol bila masih ada kutu hidup setelah pengobatan kedua.',
 tb: [
  'Kapan pengobatan diulang?',
  'Bagaimana cara menyisir yang benar?'
 ],
 src: ['CDC Head lice treatment', 'AAP Head Lice Clinical Report 2022'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Erupsi obat (eksantematosa & fixed drug eruption)': {
 apa: [
  'Ruam ini adalah reaksi alergi kulit terhadap obat. Bisa muncul beberapa hari sampai 2 minggu setelah mulai minum obat.',
  'Setelah obat penyebabnya dihentikan, ruam biasanya membaik dalam 1–2 minggu. Kulit bisa mengelupas halus saat sembuh.',
  'Reaksi bisa muncul lagi, kadang lebih berat, bila obat yang sama atau sejenis diminum lagi.'
 ],
 obat: [
  'Hentikan obat yang dicurigai. Minum obat pengganti yang diberikan dokter.',
  'Obat antialergi dan krim steroid untuk gatal, sesuai petunjuk.'
 ],
 rumah: [
  'Catat nama obat penyebab alergi di HP atau dompet, dan minta kartu alergi obat.',
  'Mandi air biasa, pakai pelembap, dan baju longgar.'
 ],
 cegah: [
  'Setiap berobat, ke dokter gigi, atau beli obat di apotek, selalu sebutkan alergi obat ini.',
  'Jangan minum obat yang sama atau obat dengan nama dagang lain yang isinya sama.'
 ],
 bahaya: [
  'Sariawan atau luka di mulut, bibir, mata merah perih, atau luka di kelamin.',
  'Kulit melepuh, mengelupas lebar, atau terasa nyeri seperti terbakar.',
  'Demam tinggi, wajah bengkak, atau kelenjar di leher, ketiak, atau lipat paha membengkak.',
  'Sesak napas, bibir atau lidah bengkak, pusing mau pingsan.',
  'Kulit atau mata kuning.'
 ],
 kontrol: 'Kontrol 2–3 hari lagi atau segera bila ruam bertambah atau muncul tanda bahaya.',
 tb: [
  'Apa nama obat yang menyebabkan alergi ini?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['AAD Drug rash', 'BAD/BSACI guidance drug allergy'],
 vb: '',
 cat: 'Disusun dari kartu (hentikan obat, kartu alergi, tanda SJS/TEN/DRESS/anafilaksis); belum dicocokkan ke sumber pasien. Kontrol 2–3 hari belum dicocokkan.'
},

'Rabies': {
 apa: [
  'Rabies adalah infeksi virus dari air liur hewan (paling sering anjing, juga kucing, kera) yang masuk lewat gigitan, cakaran, atau jilatan pada luka.',
  'Bila gejala rabies sudah muncul, penyakit ini hampir selalu mematikan. Tetapi rabies BISA DICEGAH hampir 100% bila luka dicuci segera dan vaksin diberikan lengkap sesuai jadwal.'
 ],
 obat: [
  'Vaksin anti rabies (VAR) harus disuntikkan LENGKAP sesuai jadwal yang ditulis petugas. Jangan melewatkan satu jadwal pun, walau hewan tampak sehat.',
  'Bila mendapat serum anti rabies, itu disuntikkan di sekitar luka untuk perlindungan cepat.',
  'Bila diberi antibiotik, minum sampai habis. Simpan catatan suntikan tetanus.'
 ],
 rumah: [
  'Bila luka masih basah, tetap jaga bersih. Jangan dibalut terlalu rapat atau diolesi ramuan.',
  'Bila memungkinkan, amati hewan yang menggigit selama 10–14 hari. Laporkan bila hewan sakit, mati, atau hilang. Vaksin tetap dilanjutkan.',
  'Laporkan gigitan ke Puskesmas atau Dinas Peternakan setempat.'
 ],
 cegah: [
  'Pertolongan pertama bila digigit lagi: SEGERA cuci luka dengan sabun di bawah air mengalir selama 15 menit, beri antiseptik, lalu ke fasilitas kesehatan.',
  'Vaksinasi rabies anjing dan kucing peliharaan setiap tahun.',
  'Ajarkan anak untuk tidak mengganggu atau mendekati anjing yang tidak dikenal.'
 ],
 bahaya: [
  'Luka bengkak, merah, bernanah, atau demam (infeksi luka).',
  'Kesemutan atau nyeri di sekitar bekas gigitan, takut air atau angin, gelisah, atau sulit menelan.',
  'Kaku rahang atau kejang otot (tetanus).'
 ],
 kontrol: 'Datang tepat waktu untuk setiap jadwal suntikan VAR. Kontrol luka 1–2 hari lagi bila luka dalam atau kotor.',
 tb: [
  'Kapan saja jadwal suntikan vaksin berikutnya?',
  'Bila digigit hewan lagi, apa yang pertama dilakukan dan berapa lama?'
 ],
 src: ['WHO Rabies fact sheet & WHO position paper 2018', 'Kemenkes Pedoman Tatalaksana Kasus Gigitan Hewan Penular Rabies'],
 vb: '',
 cat: 'Disusun dari kartu (cuci luka 15 menit, VAR ± SAR, observasi hewan). Belum dicocokkan langsung ke sumber pasien. Jadwal VAR (Zagreb/Essen/ID) isikan sesuai yang diberikan.'
},

'Tetanus': {
 apa: [
  'Tetanus disebabkan racun kuman dari tanah atau kotoran yang masuk lewat luka. Racun ini membuat otot kaku dan kejang, mulai dari rahang (sulit membuka mulut), leher, perut, sampai seluruh tubuh.',
  'Tetanus adalah penyakit berat yang perlu dirawat lama, kadang berminggu-minggu, sering di ruang intensif.'
 ],
 rawat: [
  'Pasien dirawat di ruang yang tenang dan redup, karena suara, cahaya, dan sentuhan bisa memicu kejang otot.',
  'Pasien mendapat serum antitetanus, antibiotik, obat penenang dan pelemas otot. Luka dibersihkan.',
  'Bila otot napas ikut kaku, pasien mungkin perlu alat bantu napas di ICU.',
  'Tolong jaga suasana tenang, batasi pengunjung, dan segera panggil perawat bila pasien kejang, tersedak, atau sesak.'
 ],
 cegah: [
  'Sembuh dari tetanus TIDAK membuat kebal. Pasien harus mendapat vaksin tetanus lengkap setelah sembuh.',
  'Lengkapi imunisasi anak (DPT) dan ulangan tetanus dewasa setiap 10 tahun. Ibu hamil mendapat imunisasi Td.',
  'Bersihkan setiap luka dan periksakan luka kotor atau tusuk ke fasilitas kesehatan.'
 ],
 bahaya: [
  'Kejang otot makin sering atau lama.',
  'Sesak, tersedak, atau sulit menelan.',
  'Demam tinggi, berdebar, atau berkeringat banyak.'
 ],
 kontrol: 'Setelah pulang, lengkapi jadwal vaksin tetanus sesuai petunjuk dokter.',
 tb: [
  'Apakah orang yang sudah sembuh dari tetanus menjadi kebal?',
  'Bagaimana cara mencegah tetanus pada luka berikutnya?'
 ],
 src: ['CDC Tetanus 2024–2026', 'WHO Tetanus fact sheet'],
 vb: '',
 cat: 'Disusun dari kartu (penyakit tidak menimbulkan kekebalan → vaksin Td). Belum dicocokkan ke sumber pasien.'
},

'Aspirasi benda asing (tersedak)': {
 apa: [
  'Tersedak terjadi bila makanan atau benda kecil masuk ke saluran napas. Ini sangat berbahaya karena bisa menutup jalan napas.',
  'Walau anak sudah tampak baik, benda kecil kadang masih tertinggal di paru dan menimbulkan batuk atau radang paru beberapa hari kemudian.'
 ],
 rumah: [
  'Bila anak tersedak tetapi masih bisa batuk keras, menangis, atau bicara: biarkan ia batuk, jangan dipukul punggungnya, dan awasi.',
  'Bila tidak bisa batuk, menangis, atau bersuara: bayi di bawah 1 tahun telungkupkan di lengan dengan kepala lebih rendah, tepuk punggung 5 kali, lalu balikkan dan tekan dada 5 kali dengan 2 jari. Anak besar dan dewasa: tepuk punggung 5 kali, lalu hentakan perut (Heimlich) 5 kali. Ulangi sambil memanggil bantuan atau 119.',
  'Jangan mengorek mulut dengan jari bila bendanya tidak terlihat.'
 ],
 cegah: [
  'Jangan beri kacang, permen keras, anggur utuh, atau popcorn pada anak di bawah 4–5 tahun. Potong makanan kecil-kecil.',
  'Anak makan sambil duduk, tidak sambil berlari, tertawa, atau bermain.',
  'Simpan benda kecil, koin, baterai, dan balon jauh dari jangkauan anak.',
  'Ikuti pelatihan pertolongan pertama bila memungkinkan.'
 ],
 bahaya: [
  'Batuk terus, napas berbunyi (mengi), atau sesak dalam beberapa hari ke depan.',
  'Demam dengan batuk yang tidak membaik.',
  'Suara serak atau napas berbunyi "ngik".'
 ],
 kontrol: 'Kontrol bila batuk atau napas berbunyi tidak hilang dalam beberapa hari. Bila dokter masih curiga ada benda tertinggal, akan dilakukan pemeriksaan teropong saluran napas.',
 tb: [
  'Coba peragakan pertolongan untuk bayi yang tersedak.',
  'Makanan apa yang sebaiknya tidak diberikan pada anak kecil?'
 ],
 rawat: [
  'Anak dirawat untuk diamati atau dilakukan bronkoskopi (teropong saluran napas) oleh dokter spesialis untuk mengambil benda yang tertinggal.'
 ],
 src: ['AHA/ERC Basic Life Support 2020–2025 (choking)', 'AAP Choking prevention'],
 vb: '',
 cat: 'Langkah tersedak sesuai kartu (5 back blow + 5 chest/abdominal thrust). Belum dicocokkan ke sumber pasien; nomor darurat 119.'
},

'Stroke akut (infark serebral, perdarahan intraserebral, perdarahan subarakhnoid) & TIA': {
 apa: [
  'Stroke terjadi karena aliran darah ke sebagian otak tersumbat (stroke sumbatan) atau pembuluh darah otak pecah (stroke perdarahan). Sel otak yang kekurangan darah mulai rusak dalam hitungan menit.',
  'Karena itu "waktu adalah otak": semakin cepat ditangani, semakin banyak otak yang bisa diselamatkan.',
  'Pemulihan bisa butuh waktu lama dan perlu latihan (fisioterapi, terapi bicara).'
 ],
 rawat: [
  'Pasien dirawat untuk mencari jenis stroke (CT scan kepala), menjaga tekanan darah, gula darah, dan suhu tetap stabil.',
  'Pasien dipuasakan dulu sampai dipastikan bisa menelan dengan aman, untuk mencegah tersedak dan radang paru.',
  'Bila stroke sumbatan dan datang cepat, dokter mungkin memberi obat penghancur bekuan darah; keputusan ini dibicarakan dengan keluarga.',
  'Tolong jangan memberi makan atau minum sebelum diizinkan, dan segera panggil perawat bila pasien makin mengantuk, muntah, atau kelemahannya bertambah.'
 ],
 obat: [
  'Setelah pulang, obat pencegah stroke (pengencer darah, penurun kolesterol, penurun tekanan darah) diminum seumur hidup sesuai resep. Jangan berhenti sendiri.'
 ],
 cegah: [
  'Kendalikan tekanan darah, gula darah, dan kolesterol. Kontrol rutin.',
  'Berhenti merokok, kurangi garam, olahraga teratur sesuai kemampuan.'
 ],
 bahaya: [
  'Kenali tanda stroke dengan SeGeRa Ke RS: Senyum tidak simetris (wajah mencong), Gerak lemah sebelah, bicaRa pelo atau tidak mengerti, Kebas sebelah, Rabun mendadak, Sakit kepala hebat atau pusing berputar. Bila muncul, segera ke IGD, catat jam mulainya.',
  'Pasien tersedak atau batuk setiap kali makan atau minum.'
 ],
 kontrol: 'Kontrol ke dokter saraf sesuai jadwal setelah pulang dan ikuti program rehabilitasi.',
 tb: [
  'Sebutkan tanda-tanda stroke yang membuat keluarga harus segera membawa ke IGD.',
  'Mengapa pasien belum boleh makan atau minum?'
 ],
 src: ['Kemenkes P2PTM: SeGeRa Ke RS', 'AHA/ASA Acute Ischemic Stroke Guideline 2019', 'PNPK Stroke Kemenkes 2019'],
 vb: '',
 cat: 'Disusun dari kartu (puasa sampai uji menelan, trombolisis ≤4,5 jam). Akronim SeGeRa Ke RS dari kampanye Kemenkes (belum dicocokkan ulang).'
},

'Sindrom koroner akut (angina tidak stabil, NSTEMI, STEMI)': {
 apa: [
  'Serangan jantung terjadi karena pembuluh darah yang memberi makan otot jantung tersumbat bekuan darah. Akibatnya otot jantung kekurangan oksigen dan bisa rusak.',
  'Penanganan secepat mungkin, termasuk membuka sumbatan dengan obat atau kateter, menentukan seberapa banyak otot jantung yang bisa diselamatkan.'
 ],
 rawat: [
  'Pasien dirawat di ruang dengan monitor jantung karena irama jantung bisa terganggu sewaktu-waktu.',
  'Pasien mendapat obat pengencer darah, obat untuk jantung, dan mungkin tindakan kateterisasi (pasang ring) atau obat penghancur bekuan darah.',
  'Pasien harus banyak istirahat di tempat tidur pada awalnya. Tolong segera panggil perawat bila nyeri dada muncul lagi, sesak, atau pasien pingsan.'
 ],
 obat: [
  'Setelah pulang, obat jantung (pengencer darah, penurun kolesterol, dan lainnya) diminum setiap hari sesuai resep, biasanya jangka panjang. JANGAN menghentikan obat pengencer darah sendiri, terutama bila dipasang ring.',
  'Bila diberi obat nyeri dada di bawah lidah, pakai saat nyeri dada muncul sesuai petunjuk dokter.'
 ],
 cegah: [
  'Berhenti merokok total.',
  'Kendalikan tekanan darah, gula, dan kolesterol. Makan sehat, kurangi garam dan lemak, olahraga bertahap sesuai anjuran (rehabilitasi jantung).',
  'Kurangi alkohol dan turunkan berat badan bila berlebih.'
 ],
 bahaya: [
  'Nyeri dada seperti ditekan atau diremas, menjalar ke lengan, leher, rahang, atau punggung, terutama dengan keringat dingin, mual, atau sesak: segera ke IGD, jangan menyetir sendiri.',
  'Sesak napas, terutama saat berbaring, atau kaki bengkak.',
  'Berdebar sangat kencang, pingsan.',
  'BAB hitam atau muntah darah saat minum obat pengencer darah.'
 ],
 kontrol: 'Kontrol ke dokter jantung sesuai jadwal setelah pulang, biasanya 1–2 minggu.',
 tb: [
  'Obat mana yang tidak boleh dihentikan sendiri?',
  'Sebutkan tanda serangan jantung yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['NHS: Heart attack (diakses 28 Des 2026)', 'PNPK Tata Laksana SKA Kemenkes 2026', 'ESC ACS Guidelines 2023'],
 vb: 'apa,cegah,bahaya',
 cat: 'Gejala, jangan menyetir sendiri, pencegahan, dan obat jangka panjang dari NHS. Larangan menghentikan antiplatelet (DAPT) & kontrol 1–2 minggu belum dicocokkan ke sumber pasien.'
},

'Ketoasidosis diabetik (KAD)': {
 apa: [
  'Ketoasidosis diabetik terjadi bila tubuh sangat kekurangan insulin. Gula darah tinggi tidak bisa dipakai, sehingga tubuh membakar lemak dan menghasilkan zat asam (keton) yang membuat darah menjadi asam.',
  'Pemicunya sering lupa atau menghentikan insulin, infeksi, atau diabetes yang baru ketahuan. Ini keadaan gawat yang perlu dirawat.'
 ],
 rawat: [
  'Pasien mendapat cairan infus dalam jumlah besar, insulin lewat infus, dan kalium.',
  'Gula darah dicek setiap jam, darah diperiksa berkala. Pasien mungkin dirawat di ruang intensif.',
  'Tolong segera panggil perawat bila pasien makin mengantuk, sakit kepala hebat, gelisah, atau muntah.'
 ],
 obat: [
  'Setelah pulang: JANGAN pernah menghentikan insulin sendiri, bahkan saat sakit dan tidak nafsu makan. Hubungi dokter untuk penyesuaian dosis.',
  'Pelajari cara menyuntik insulin, menyimpan insulin, dan memeriksa gula darah sebelum pulang.'
 ],
 cegah: [
  'Saat sakit (demam, muntah, diare): periksa gula darah lebih sering, minum cukup, dan tetap pakai insulin.',
  'Kontrol diabetes secara rutin.'
 ],
 bahaya: [
  'Gula darah tinggi terus (misalnya di atas 250 mg/dL) disertai muntah, nyeri perut, atau tidak bisa makan dan minum.',
  'Napas cepat dan dalam, napas berbau buah.',
  'Sangat haus, sering kencing, lemas, atau mengantuk.'
 ],
 kontrol: 'Kontrol ke dokter penyakit dalam atau dokter anak sesuai jadwal, biasanya dalam 1 minggu setelah pulang.',
 tb: [
  'Apa yang Bapak/Ibu lakukan dengan insulin bila sedang sakit dan tidak nafsu makan?',
  'Sebutkan 2 tanda awal ketoasidosis.'
 ],
 src: ['ADA Hyperglycemic Crises Consensus 2024', 'ISPAD 2022'],
 vb: '',
 cat: 'Disusun dari kartu; "sick day rules" dari ADA/ISPAD (belum dicocokkan ke sumber pasien). Ambang 250 mg/dL sebagai contoh, sesuaikan.'
},

'Apendisitis akut & abses apendiks': {
 apa: [
  'Usus buntu (apendisitis) adalah radang pada usus kecil berbentuk jari di perut kanan bawah. Bila dibiarkan, bisa pecah dan menyebarkan infeksi ke seluruh perut.',
  'Pengobatan utamanya adalah operasi pengangkatan usus buntu.'
 ],
 rawat: [
  'Pasien dipuasakan, dipasang infus, diberi obat nyeri dan antibiotik sambil menunggu operasi oleh dokter bedah.',
  'Obat nyeri tidak mengganggu penilaian dokter, jadi pasien boleh mendapat obat nyeri.',
  'Tolong jangan memberi makan atau minum sebelum diizinkan.'
 ],
 rumah: [
  'Setelah operasi: jaga luka bersih dan kering, ikuti petunjuk ganti perban.',
  'Mulai berjalan secepatnya. Hindari angkat berat sekitar 2–4 minggu (operasi lubang kunci lebih singkat).',
  'Minum obat sesuai resep sampai habis.'
 ],
 bahaya: [
  'Demam, luka operasi merah, bengkak, atau keluar nanah.',
  'Nyeri perut makin hebat, perut kembung keras, muntah terus.',
  'Tidak bisa BAB atau buang angin.'
 ],
 kontrol: 'Kontrol ke dokter bedah sesuai jadwal, biasanya 1–2 minggu setelah operasi.',
 tb: [
  'Mengapa pasien harus puasa sekarang?',
  'Sebutkan 2 tanda infeksi luka setelah operasi.'
 ],
 src: ['WSES Jerusalem Guidelines 2020', 'ACS: Appendectomy patient education'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien. Lama pantang angkat berat bervariasi (ikuti Sp.B).'
},

'Henti jantung (cardiorespiratory arrest)': {
 apa: [
  'Henti jantung adalah saat jantung berhenti memompa darah secara efektif. Tanpa pertolongan segera, otak rusak dalam beberapa menit.',
  'Tim sudah melakukan resusitasi (pijat jantung, alat kejut jantung, obat). Bila jantung kembali berdenyut, pasien perlu perawatan intensif.'
 ],
 rawat: [
  'Pasien dirawat di ICU dengan alat bantu napas, obat penopang tekanan darah, dan pemantauan ketat.',
  'Dokter mencari penyebab henti jantung (misalnya serangan jantung, gangguan irama, gangguan garam darah).',
  'Kondisi otak sering baru bisa dinilai setelah beberapa hari. Dokter akan menjelaskan perkembangan secara berkala; keluarga boleh bertanya kapan saja.',
  'Bila keluarga perlu dukungan rohani atau ingin didampingi, sampaikan ke perawat.'
 ],
 cegah: [
  'Anggota keluarga dianjurkan belajar Bantuan Hidup Dasar (pijat jantung). Hubungi 119 bila menemukan orang tidak sadar dan tidak bernapas normal, lalu mulai tekan dada di tengah, keras dan cepat (100–120 kali per menit).',
  'Bila penyebabnya penyakit jantung keturunan, keluarga dekat mungkin perlu diperiksa.'
 ],
 bahaya: [
  'Setelah pulang: nyeri dada, berdebar, pingsan, atau sesak, segera ke IGD.'
 ],
 kontrol: 'Kontrol ke dokter jantung sesuai jadwal setelah pulang.',
 tb: [
  'Apa yang dilakukan bila menemukan orang tidak sadar dan tidak bernapas?'
 ],
 src: ['AHA Guidelines for CPR & ECC 2020/2025', 'ERC Guidelines 2021'],
 vb: '',
 cat: 'Penjelasan keluarga pasca-ROSC; belum dicocokkan ke sumber pasien. Sesuaikan bila resusitasi tidak berhasil (dukungan duka, prosedur jenazah).'
},

'Sepsis & syok sepsis': {
 apa: [
  'Sepsis adalah keadaan ketika infeksi (misalnya di paru, saluran kencing, perut, atau kulit) memicu reaksi tubuh yang berlebihan sehingga merusak organ sendiri seperti ginjal, paru, dan otak.',
  'Sepsis adalah keadaan gawat. Pengobatan secepatnya dengan antibiotik dan cairan sangat menentukan.'
 ],
 rawat: [
  'Pasien mendapat antibiotik lewat infus, cairan, dan mungkin obat penopang tekanan darah. Sumber infeksi dicari dan diatasi.',
  'Pasien mungkin dirawat di ruang intensif. Jumlah kencing, tekanan darah, dan kesadaran dipantau ketat.',
  'Tolong segera panggil perawat bila pasien makin bingung, sesak, kulit dingin atau berbercak, atau tidak kencing.'
 ],
 rumah: [
  'Pemulihan setelah sepsis bisa berminggu-minggu sampai berbulan-bulan. Wajar bila masih sangat lelah, sulit tidur, sulit konsentrasi, atau cemas.',
  'Istirahat cukup, makan porsi kecil tapi sering, dan mulai aktivitas pelan-pelan.',
  'Habiskan antibiotik yang dibawa pulang.'
 ],
 cegah: [
  'Lengkapi vaksin yang dianjurkan (influenza, pneumokokus) dan kendalikan penyakit kronis seperti diabetes.',
  'Obati infeksi sedini mungkin.'
 ],
 bahaya: [
  'Napas sangat cepat atau sesak.',
  'Bingung, bicara tidak jelas, atau sangat mengantuk.',
  'Kulit, bibir, atau lidah pucat, kebiruan, atau berbercak.',
  'Demam sangat tinggi, atau suhu justru sangat rendah, menggigil.',
  'Ruam yang tidak hilang saat ditekan.',
  'Tidak kencing seharian (anak kecil: 12 jam).'
 ],
 kontrol: 'Kontrol sesuai jadwal setelah pulang. Dalam 12 bulan setelah sepsis, periksa segera bila muncul tanda infeksi seperti demam tinggi atau menggigil.',
 tb: [
  'Sebutkan 3 tanda sepsis yang membuat keluarga harus segera ke IGD.'
 ],
 src: ['NHS: Sepsis (diakses 28 Des 2026)', 'Surviving Sepsis Campaign 2021'],
 vb: 'rumah,bahaya,kontrol',
 cat: 'Tanda 999, pemulihan (minggu–bulan, post-sepsis syndrome 6–18 bulan), dan waspada infeksi 12 bulan dari NHS.'
},

'Status epileptikus': {
 apa: [
  'Status epileptikus adalah kejang yang berlangsung lama (lebih dari 5 menit) atau kejang berulang tanpa sadar penuh di antaranya. Ini keadaan gawat karena bisa merusak otak.',
  'Dokter sudah memberi obat penghenti kejang dan akan mencari penyebabnya.'
 ],
 rawat: [
  'Pasien dirawat untuk pemantauan, mendapat obat antikejang lewat infus, dan diperiksa penyebabnya (gula, garam darah, infeksi otak, obat yang terlewat).',
  'Setelah kejang, pasien bisa mengantuk lama karena obat dan kelelahan otak.',
  'Tolong catat dan segera laporkan bila kejang muncul lagi.'
 ],
 obat: [
  'Bila diberi obat antikejang untuk di rumah, minum setiap hari tepat waktu. JANGAN melewatkan dosis atau berhenti sendiri.',
  'Hindari alkohol berlebihan dan kurang tidur.'
 ],
 rumah: [
  'Pertolongan bila kejang lagi: catat jamnya, baringkan di tempat aman, lindungi kepala, longgarkan pakaian, JANGAN memasukkan apa pun ke mulut, miringkan setelah kejang berhenti.',
  'Mandi pakai pancuran atau gayung, jangan berendam di bak, dan jangan berenang sendirian.',
  'Jangan menyetir sampai diizinkan dokter.'
 ],
 bahaya: [
  'Kejang lebih dari 5 menit.',
  'Kejang lagi sebelum sadar penuh dari kejang sebelumnya, atau 3 kali atau lebih dalam 24 jam.',
  'Tidak pulih seperti biasanya setelah kejang, atau cedera.'
 ],
 kontrol: 'Kontrol ke dokter saraf sesuai jadwal setelah pulang untuk mengatur obat.',
 tb: [
  'Apa yang dilakukan bila pasien kejang lagi di rumah?',
  'Apa yang terjadi bila obat antikejang dihentikan sendiri?'
 ],
 src: ['NHS: Epilepsy (diakses 28 Des 2026)', 'AES Status Epilepticus Guideline 2016'],
 vb: 'obat,rumah,bahaya',
 cat: 'Kriteria 999 (>5 menit, tidak pulih/berulang, ≥3 dalam 24 jam), kepatuhan obat, keselamatan (pancuran, menyetir) dari NHS.'
},

'Gagal jantung akut & edema paru': {
 apa: [
  'Gagal jantung berarti jantung tidak mampu memompa darah dengan cukup kuat. Akibatnya cairan menumpuk di paru (sesak, terutama saat berbaring) dan di kaki (bengkak).',
  'Pencetusnya bisa serangan jantung, darah tinggi, gangguan irama, infeksi, terlalu banyak garam atau air, atau lupa minum obat.'
 ],
 rawat: [
  'Pasien diberi posisi duduk, oksigen, obat pengeluar cairan lewat kencing, dan obat untuk meringankan kerja jantung.',
  'Jumlah kencing dicatat dan berat badan ditimbang setiap hari.',
  'Tolong segera panggil perawat bila sesak bertambah, pasien gelisah, berkeringat dingin, atau nyeri dada.'
 ],
 obat: [
  'Setelah pulang, minum obat jantung setiap hari sesuai resep. Jangan berhenti sendiri walau sudah merasa baik.',
  'Obat pengeluar cairan (diuretik) sebaiknya diminum pagi hari supaya tidak sering terbangun malam untuk kencing.'
 ],
 rumah: [
  'Timbang berat badan setiap pagi setelah kencing, sebelum makan, dengan pakaian yang sama. Catat.',
  'Batasi garam. Ikuti batas minum yang diberikan dokter.',
  'Tidur dengan kepala lebih tinggi bila sesak saat berbaring.',
  'Aktivitas ringan sesuai kemampuan; istirahat bila lelah.'
 ],
 cegah: [
  'Berhenti merokok dan hindari alkohol.',
  'Kendalikan tekanan darah dan gula darah. Vaksin influenza dianjurkan.'
 ],
 bahaya: [
  'Sesak bertambah, terbangun malam karena sesak, atau harus tidur dengan banyak bantal.',
  'Berat badan naik lebih dari 2 kg dalam 3 hari.',
  'Kaki atau perut makin bengkak.',
  'Nyeri dada, berdebar, pingsan, atau batuk berbusa merah muda.'
 ],
 kontrol: 'Kontrol ke dokter jantung atau penyakit dalam dalam 1–2 minggu setelah pulang.',
 tb: [
  'Kapan dan bagaimana Bapak/Ibu menimbang berat badan?',
  'Berapa kenaikan berat badan yang membuat Bapak/Ibu harus menghubungi dokter?'
 ],
 src: ['ESC Heart Failure Guidelines 2021/2023', 'AHA/ACC/HFSA HF Guideline 2022'],
 vb: '',
 cat: 'Disusun dari pedoman; belum dicocokkan ke sumber pasien. Ambang BB >2 kg/3 hari lazim (ESC); sesuaikan batas cairan per pasien.'
},

'Takiaritmia (SVT, VT, fibrilasi atrium/flutter)': {
 apa: [
  'Jantung berdebar sangat cepat karena gangguan aliran listrik di jantung. Ada jenis yang ringan dan sering kambuh (misalnya SVT), ada jenis yang lebih berbahaya.',
  'Dokter sudah menormalkan irama atau memperlambat denyut jantung dengan manuver, obat, atau kejut listrik.'
 ],
 obat: [
  'Minum obat irama jantung sesuai resep. Bila diberi obat pengencer darah (misalnya untuk fibrilasi atrium), minum setiap hari tepat waktu dan jangan berhenti sendiri.'
 ],
 rumah: [
  'Bila berdebar kencang lagi (SVT), coba manuver yang diajarkan dokter: tiup spuit atau tiup kuat dengan mulut tertutup selama 15 detik, lalu segera berbaring dengan kaki diangkat.',
  'Kurangi kopi, minuman energi, rokok, dan alkohol. Tidur cukup.'
 ],
 cegah: [
  'Kendalikan tekanan darah, berat badan, dan penyakit tiroid bila ada.'
 ],
 bahaya: [
  'Berdebar disertai nyeri dada, sesak, pusing hebat, atau pingsan.',
  'Berdebar yang tidak berhenti dengan manuver dalam 15–20 menit.',
  'Wajah mencong, bicara pelo, atau lemah sebelah (pada fibrilasi atrium).',
  'Perdarahan yang sulit berhenti atau BAB hitam saat minum pengencer darah.'
 ],
 kontrol: 'Kontrol ke dokter jantung sesuai jadwal untuk pemeriksaan lanjutan (rekam jantung, USG jantung) dan rencana pengobatan jangka panjang.',
 tb: [
  'Coba peragakan manuver bila berdebar lagi.',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera ke IGD.'
 ],
 src: ['ESC SVT Guidelines 2019', 'ESC AF Guidelines 2024', 'REVERT trial (Lancet 2015)'],
 vb: '',
 cat: 'Manuver Valsalva termodifikasi sesuai kartu (REVERT). Belum dicocokkan ke sumber pasien.'
},

'Bradiaritmia & blok AV': {
 apa: [
  'Denyut jantung terlalu lambat karena gangguan aliran listrik di jantung atau efek obat. Akibatnya darah ke otak dan tubuh berkurang sehingga lemas, pusing, atau pingsan.',
  'Sebagian kasus membaik bila obat penyebab dihentikan; sebagian lagi perlu alat pacu jantung.'
 ],
 rawat: [
  'Pasien dirawat dengan monitor jantung. Bila denyut sangat lambat, dokter memberi obat atau memasang pacu jantung sementara.',
  'Dokter jantung akan menilai apakah perlu alat pacu jantung permanen.'
 ],
 obat: [
  'Jangan minum obat jantung atau obat darah tinggi yang sudah dihentikan dokter. Bawa semua obat Bapak/Ibu saat kontrol.'
 ],
 bahaya: [
  'Pingsan atau hampir pingsan.',
  'Sesak, nyeri dada, atau sangat lemas.',
  'Bingung.'
 ],
 kontrol: 'Kontrol ke dokter jantung sesuai jadwal.',
 tb: [
  'Obat apa yang sekarang dihentikan atau diubah dosisnya?'
 ],
 src: ['ACC/AHA/HRS Bradycardia Guideline 2018'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'PPOK eksaserbasi akut': {
 apa: [
  'PPOK adalah penyakit paru menahun yang membuat saluran napas menyempit dan kantong udara rusak, paling sering karena merokok atau asap. Saat kambuh, sesak dan batuk berdahak bertambah.',
  'Kekambuhan sering dipicu infeksi saluran napas atau polusi.'
 ],
 obat: [
  'Minum tablet steroid sesuai jumlah hari yang ditulis (biasanya 5 hari).',
  'Bila diberi antibiotik, minum sampai habis.',
  'Pakai inhaler rutin setiap hari sesuai resep, dan inhaler pelega saat sesak. Minta petugas mengecek cara pakai inhaler.'
 ],
 rumah: [
  'Bila memakai oksigen di rumah, pakai sesuai aliran yang ditentukan dokter. Oksigen terlalu tinggi bisa berbahaya pada PPOK. Jangan merokok atau dekat api.',
  'Latihan napas dengan bibir dimonyongkan (pursed-lip) saat sesak.',
  'Tetap bergerak sesuai kemampuan.'
 ],
 cegah: [
  'BERHENTI MEROKOK adalah langkah terpenting. Hindari asap dapur kayu dan obat nyamuk bakar.',
  'Vaksin influenza setiap tahun dan vaksin pneumokokus.'
 ],
 bahaya: [
  'Sesak makin berat, tidak bisa bicara satu kalimat, atau inhaler pelega tidak menolong.',
  'Bibir kebiruan.',
  'Mengantuk, bingung, atau sakit kepala pagi hari yang baru muncul.',
  'Demam tinggi dengan dahak makin banyak dan berwarna.',
  'Kaki bengkak bertambah.'
 ],
 kontrol: 'Kontrol ke dokter dalam 1–2 minggu (atau sesuai jadwal) untuk menilai ulang dan mengatur obat jangka panjang.',
 tb: [
  'Inhaler mana yang dipakai setiap hari, dan mana yang saat sesak?',
  'Apa langkah terpenting untuk mencegah PPOK memburuk?'
 ],
 src: ['GOLD 2025', 'MSD Manual 2026'],
 vb: '',
 cat: 'Disusun dari kartu (prednison 5 hari, target SpO2 88–92%); belum dicocokkan ke sumber pasien.'
},

'Pneumotoraks & pneumotoraks ventil (tension)': {
 apa: [
  'Paru kolaps sebagian karena udara bocor ke rongga di antara paru dan dinding dada. Gejalanya nyeri dada tiba-tiba dan sesak.',
  'Bisa terjadi tanpa sebab pada orang muda yang tinggi kurus, pada perokok, penderita penyakit paru, atau setelah cedera dada.'
 ],
 rawat: [
  'Dokter mungkin memasang selang di dada (WSD) untuk mengeluarkan udara sehingga paru mengembang lagi. Jaga agar selang dan botolnya tidak tertarik, tertekuk, atau diangkat lebih tinggi dari dada.',
  'Foto rontgen akan diulang untuk melihat apakah paru sudah mengembang.'
 ],
 rumah: [
  'Setelah pulang: hindari naik pesawat sampai dokter menyatakan aman (biasanya beberapa minggu setelah paru mengembang penuh).',
  'Jangan menyelam dengan tabung (scuba) kecuali sudah dinyatakan aman oleh dokter paru.',
  'Hindari angkat berat dan olahraga berat beberapa minggu.'
 ],
 cegah: [
  'Berhenti merokok, termasuk ganja dan rokok elektrik, untuk mengurangi risiko kambuh.'
 ],
 bahaya: [
  'Nyeri dada tiba-tiba atau sesak muncul lagi.',
  'Sesak makin berat, bibir kebiruan, atau jantung berdebar kencang.'
 ],
 kontrol: 'Kontrol ke dokter paru atau bedah toraks dengan foto rontgen ulang sesuai jadwal (biasanya 2–4 minggu).',
 tb: [
  'Kapan Bapak/Ibu boleh naik pesawat?',
  'Tanda apa yang membuat Bapak/Ibu harus segera kembali?'
 ],
 src: ['BTS Pleural Disease Guideline 2023'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Larangan terbang/menyelam & jadwal kontrol mengikuti BTS (perlu dicek ulang).'
},

'Meningitis & ensefalitis': {
 apa: [
  'Meningitis adalah radang selaput otak, sedangkan ensefalitis adalah radang jaringan otak, biasanya karena kuman atau virus. Keduanya keadaan gawat.',
  'Gejalanya demam, sakit kepala hebat, leher kaku, muntah, silau, mengantuk, bingung, atau kejang. Pada bayi bisa hanya rewel, malas menyusu, dan ubun-ubun menonjol.'
 ],
 rawat: [
  'Pasien segera mendapat antibiotik dan/atau antivirus lewat infus, tanpa menunggu semua hasil pemeriksaan.',
  'Dokter mungkin mengambil cairan otak lewat punggung (pungsi lumbal) untuk memastikan kuman penyebab.',
  'Pengobatan biasanya berlangsung 1–3 minggu di rumah sakit.',
  'Keluarga yang kontak erat mungkin perlu minum antibiotik pencegahan; dokter akan menjelaskan bila perlu.',
  'Tolong segera panggil perawat bila pasien kejang, makin sulit dibangunkan, atau muntah terus.'
 ],
 cegah: [
  'Lengkapi imunisasi anak (Hib, PCV, campak) dan dewasa sesuai anjuran.',
  'Setelah sembuh, anak perlu tes pendengaran dan pemantauan tumbuh kembang.'
 ],
 bahaya: [
  'Setelah pulang: demam lagi, sakit kepala hebat, kejang, atau perubahan perilaku.',
  'Gangguan pendengaran atau keterlambatan perkembangan pada anak.'
 ],
 kontrol: 'Kontrol ke dokter saraf atau dokter anak sesuai jadwal setelah pulang, termasuk tes pendengaran.',
 tb: [
  'Mengapa antibiotik diberikan segera tanpa menunggu hasil?'
 ],
 src: ['NICE NG240 Meningitis 2024', 'IDSA Bacterial Meningitis 2004'],
 vb: '',
 cat: 'Penjelasan keluarga; belum dicocokkan ke sumber pasien. Kemoprofilaksis kontak tergantung kuman (meningokokus/Hib).'
},

'Emboli paru': {
 apa: [
  'Emboli paru adalah sumbatan bekuan darah di pembuluh darah paru, biasanya berasal dari bekuan di pembuluh vena kaki. Gejalanya sesak tiba-tiba, nyeri dada saat menarik napas, berdebar, atau batuk darah.',
  'Pengobatannya adalah obat pengencer darah supaya bekuan tidak bertambah dan tubuh bisa meluruhkannya.'
 ],
 obat: [
  'Minum atau suntik obat pengencer darah tepat waktu setiap hari, biasanya paling sedikit 3 bulan. JANGAN berhenti atau melewatkan dosis.',
  'Selalu beri tahu dokter, dokter gigi, atau apoteker bahwa Bapak/Ibu memakai pengencer darah. Jangan minum obat nyeri seperti ibuprofen atau jamu tanpa bertanya.',
  'Bila memakai warfarin, periksa darah (INR) sesuai jadwal.'
 ],
 rumah: [
  'Tetap bergerak dan berjalan sesuai kemampuan.',
  'Pada perjalanan jauh, sering gerakkan kaki dan berjalan, minum cukup.'
 ],
 cegah: [
  'Berhenti merokok. Bicarakan dengan dokter tentang pil KB atau terapi hormon.',
  'Bila akan operasi atau dirawat lama, sampaikan riwayat emboli ini.'
 ],
 bahaya: [
  'Sesak atau nyeri dada bertambah, pingsan.',
  'Kaki bengkak, nyeri, dan merah.',
  'Perdarahan yang sulit berhenti, muntah darah, BAB hitam, kencing merah, atau sakit kepala hebat mendadak (efek pengencer darah).'
 ],
 kontrol: 'Kontrol ke dokter paru, jantung, atau penyakit dalam dalam 1–2 minggu, lalu sesuai jadwal untuk menentukan lama pengobatan.',
 tb: [
  'Berapa lama obat pengencer darah diminum dan apa akibatnya bila berhenti?',
  'Sebutkan 2 tanda perdarahan yang harus segera dilaporkan.'
 ],
 rawat: [
  'Pasien dirawat untuk mendapat suntikan pengencer darah dan pemantauan jantung dan oksigen. Bila sumbatannya besar, mungkin diperlukan obat penghancur bekuan.'
 ],
 src: ['ESC Acute PE Guidelines 2019', 'NICE NG158'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Lama antikoagulan minimal 3 bulan (ESC 2019).'
},

'Ileus obstruksi & hernia inkarserata/strangulata': {
 apa: [
  'Usus tersumbat sehingga isi usus tidak bisa lewat. Gejalanya perut kembung, mulas hebat, muntah, dan tidak bisa BAB atau buang angin.',
  'Penyebabnya bisa perlengketan usus bekas operasi, hernia (turun berok) yang terjepit, tumor, atau lainnya. Bila usus terjepit lama, aliran darahnya terganggu dan usus bisa membusuk.'
 ],
 rawat: [
  'Pasien dipuasakan, dipasang selang dari hidung ke lambung untuk mengeluarkan cairan, infus, dan selang kencing.',
  'Dokter bedah akan menentukan apakah perlu operasi segera atau bisa ditunggu dulu.',
  'Tolong jangan memberi makan atau minum, dan jangan melepas selang.'
 ],
 cegah: [
  'Bila punya hernia (benjolan di lipat paha atau pusar), periksakan ke dokter bedah untuk operasi terencana sebelum terjepit.'
 ],
 bahaya: [
  'Benjolan hernia tidak bisa masuk kembali, keras, nyeri, dan merah.',
  'Muntah terus, perut kembung keras, dan tidak bisa buang angin.',
  'Demam atau nyeri perut makin hebat.'
 ],
 kontrol: 'Setelah pulang, kontrol ke dokter bedah sesuai jadwal.',
 tb: [
  'Sebutkan tanda hernia yang terjepit.'
 ],
 src: ['WSES Bologna Guidelines ASBO 2017', 'WSES Incarcerated Hernia 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Intususepsi (invaginasi)': {
 apa: [
  'Intususepsi adalah usus yang masuk ke dalam bagian usus berikutnya seperti teropong yang dipendekkan, sering pada bayi dan anak di bawah 2 tahun. Gejalanya menangis kesakitan hilang timbul sambil menekuk kaki, muntah, dan BAB berlendir darah.',
  'Ini keadaan gawat karena usus yang terjepit bisa rusak.'
 ],
 rawat: [
  'Anak dipuasakan dan diinfus. Dokter dapat mendorong usus kembali dengan tekanan udara atau cairan lewat dubur di bawah panduan rontgen atau USG. Ini berhasil pada sebagian besar anak.',
  'Bila tidak berhasil atau sudah ada kebocoran usus, anak perlu operasi.',
  'Setelah berhasil, anak diamati semalam karena bisa kambuh.'
 ],
 bahaya: [
  'Setelah pulang: anak kembali menangis kesakitan hilang timbul, muntah, atau BAB berdarah. Segera kembali, karena bisa kambuh terutama dalam 1–2 hari pertama.',
  'Anak sangat lemas, perut kembung, atau demam.'
 ],
 kontrol: 'Kontrol ke dokter bedah anak sesuai jadwal.',
 tb: [
  'Sebutkan tanda kambuh yang membuat anak harus segera dibawa kembali.'
 ],
 src: ['MSD Manual 2025 (intususepsi)', 'ACR Appropriateness Criteria'],
 vb: '',
 cat: 'Disusun dari kartu (reduksi enema, observasi semalam); belum dicocokkan ke sumber pasien. Kekambuhan pascareduksi ±10%.'
},

'Perdarahan saluran cerna (SCBA & SCBB)': {
 apa: [
  'Perdarahan saluran cerna bisa terlihat sebagai muntah darah atau seperti kopi, BAB hitam seperti aspal, atau BAB berdarah merah.',
  'Penyebab tersering antara lain luka lambung (sering karena obat nyeri jenis tertentu atau kuman H. pylori), pecahnya pembuluh darah di kerongkongan pada penyakit hati, wasir, atau radang usus.'
 ],
 rawat: [
  'Pasien dipuasakan, diinfus, dan mungkin perlu transfusi darah.',
  'Dokter mungkin melakukan teropong (endoskopi) untuk mencari dan menghentikan sumber perdarahan.',
  'Tolong catat dan laporkan bila pasien muntah darah lagi, BAB hitam atau berdarah, pusing saat duduk, atau pingsan.'
 ],
 obat: [
  'Setelah pulang, minum obat lambung sesuai resep sampai habis.',
  'Hindari obat nyeri seperti ibuprofen, asam mefenamat, piroksikam, natrium diklofenak, dan aspirin kecuali disetujui dokter. Pakai parasetamol untuk nyeri.',
  'Bila minum pengencer darah, jangan dihentikan atau dilanjutkan tanpa petunjuk dokter.'
 ],
 cegah: [
  'Hindari alkohol dan rokok. Obati infeksi H. pylori bila ditemukan.'
 ],
 bahaya: [
  'Muntah darah atau seperti kopi, BAB hitam atau berdarah lagi.',
  'Pusing, lemas, pucat, berdebar, atau pingsan.',
  'Nyeri perut hebat.'
 ],
 kontrol: 'Kontrol ke dokter penyakit dalam sesuai jadwal setelah pulang, biasanya 1–2 minggu, untuk cek darah dan hasil endoskopi.',
 tb: [
  'Obat nyeri apa yang harus dihindari?',
  'Sebutkan tanda perdarahan ulang.'
 ],
 src: ['ACG Upper GI Bleeding Guideline 2021', 'ESGE 2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kolesistitis akut & pankreatitis akut': {
 apa: [
  'Kolesistitis adalah radang kantung empedu, biasanya karena batu empedu. Pankreatitis adalah radang pankreas, sering karena batu empedu atau alkohol.',
  'Gejalanya nyeri perut atas yang hebat, bisa menjalar ke punggung atau bahu kanan, mual, muntah, dan demam.'
 ],
 rawat: [
  'Pasien dipuasakan sementara, diinfus, dan diberi obat nyeri dan antimual. Bila ada infeksi, diberi antibiotik.',
  'Makan dimulai lagi bertahap setelah nyeri berkurang.',
  'Bila penyebabnya batu empedu, dokter bedah biasanya menyarankan operasi pengangkatan kantung empedu, sering pada perawatan yang sama atau beberapa minggu kemudian.'
 ],
 rumah: [
  'Setelah pulang, makan porsi kecil dan rendah lemak dulu.',
  'Pada pankreatitis karena alkohol: berhenti minum alkohol sepenuhnya.'
 ],
 cegah: [
  'Jaga berat badan dan hindari alkohol.',
  'Ikuti rencana operasi kantung empedu bila disarankan, untuk mencegah kambuh.'
 ],
 bahaya: [
  'Nyeri perut hebat kembali.',
  'Demam, menggigil, atau mata dan kulit kuning.',
  'Muntah terus atau sesak.'
 ],
 kontrol: 'Kontrol ke dokter bedah atau penyakit dalam sesuai jadwal.',
 tb: [
  'Makanan apa yang sebaiknya dikurangi dulu setelah pulang?',
  'Sebutkan 2 tanda yang membuat Bapak/Ibu harus segera kembali.'
 ],
 src: ['Tokyo Guidelines 2018', 'ACG Acute Pancreatitis Guideline 2024'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Torsio testis': {
 apa: [
  'Torsio testis adalah buah zakar yang terpelintir sehingga aliran darahnya terhenti. Gejalanya nyeri hebat mendadak di buah zakar, sering disertai mual atau muntah.',
  'Ini keadaan gawat: buah zakar perlu diselamatkan dengan operasi dalam beberapa jam.'
 ],
 rawat: [
  'Pasien dipuasakan untuk operasi segera oleh dokter urologi. Saat operasi, buah zakar dilepaskan pelintirannya dan dijahit supaya tidak terpelintir lagi; buah zakar sisi lain biasanya juga dijahit.',
  'Bila buah zakar sudah tidak bisa diselamatkan, dokter akan mengangkatnya. Satu buah zakar yang sehat umumnya cukup untuk kesuburan dan hormon.'
 ],
 rumah: [
  'Setelah operasi: pakai celana dalam yang menopang, kompres dingin bila bengkak, minum obat nyeri sesuai resep.',
  'Hindari olahraga berat dan bersepeda beberapa minggu sesuai anjuran dokter.'
 ],
 bahaya: [
  'Nyeri hebat mendadak di buah zakar, kapan pun di masa depan: segera ke IGD, jangan menunggu.',
  'Setelah operasi: demam, luka bernanah, atau bengkak makin besar.'
 ],
 kontrol: 'Kontrol ke dokter urologi sesuai jadwal setelah operasi.',
 tb: [
  'Mengapa nyeri buah zakar mendadak harus segera ke IGD?'
 ],
 src: ['EAU Paediatric Urology Guidelines 2024', 'MSD Manual'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Sampaikan dengan peka, terutama pada remaja.'
},

'Parafimosis': {
 apa: [
  'Parafimosis terjadi bila kulup penis tertarik ke belakang dan tidak bisa dikembalikan, sehingga kepala penis bengkak.',
  'Kulup sudah dikembalikan ke posisinya. Bengkak akan berkurang dalam beberapa hari.'
 ],
 obat: [
  'Obat nyeri sesuai takaran bila perlu.'
 ],
 rumah: [
  'Setiap kali kulup ditarik ke belakang untuk membersihkan atau kencing, SELALU kembalikan ke depan menutup kepala penis.',
  'Pada pemasangan kateter kencing, pastikan petugas mengembalikan kulup.',
  'Bersihkan dengan air biasa, jangan menarik kulup dengan paksa.'
 ],
 cegah: [
  'Sunat (sirkumsisi) terencana mencegah kejadian ini berulang. Bicarakan dengan dokter.'
 ],
 bahaya: [
  'Kulup tertarik dan bengkak lagi.',
  'Kepala penis berubah gelap atau kebiruan, nyeri hebat.',
  'Tidak bisa kencing.'
 ],
 kontrol: 'Kontrol 1–2 hari lagi untuk memastikan bengkak berkurang, dan konsultasi rencana sunat.',
 tb: [
  'Apa yang harus selalu dilakukan setelah kulup ditarik ke belakang?'
 ],
 src: ['EAU Paediatric Urology Guidelines 2024'],
 vb: '',
 cat: 'Disusun dari kartu (edukasi sirkumsisi elektif); belum dicocokkan ke sumber pasien.'
},

'Kehamilan ektopik terganggu (KET)': {
 apa: [
  'Kehamilan ektopik adalah kehamilan yang tumbuh di luar rahim, paling sering di saluran telur. Kehamilan ini tidak bisa berkembang normal.',
  'Bila saluran telur pecah, terjadi perdarahan di dalam perut yang bisa mengancam nyawa ibu. Karena itu perlu tindakan segera.'
 ],
 rawat: [
  'Ibu dipasang infus, disiapkan darah, dan dipuasakan untuk operasi segera oleh dokter kandungan.',
  'Operasi menghentikan perdarahan dan mengangkat kehamilan, kadang bersama saluran telur yang rusak.',
  'Satu saluran telur yang sehat masih memungkinkan hamil lagi.'
 ],
 rumah: [
  'Setelah operasi: jaga luka bersih, hindari angkat berat beberapa minggu, minum obat sesuai resep.',
  'Wajar bila merasa sedih. Bicarakan dengan pasangan, keluarga, atau minta konseling.'
 ],
 cegah: [
  'Pada kehamilan berikutnya, periksa ke dokter kandungan SEDINI mungkin (begitu terlambat haid) untuk memastikan kehamilan di dalam rahim, karena risiko berulang lebih tinggi.',
  'Obati infeksi menular seksual dan berhenti merokok.'
 ],
 bahaya: [
  'Nyeri perut hebat, nyeri bahu, pusing, atau pingsan.',
  'Perdarahan banyak dari jalan lahir.',
  'Demam atau luka operasi bernanah.'
 ],
 kontrol: 'Kontrol ke dokter kandungan sesuai jadwal setelah operasi.',
 tb: [
  'Apa yang Ibu lakukan pada kehamilan berikutnya?'
 ],
 src: ['NICE NG126 Ectopic pregnancy 2023', 'RCOG Green-top 21'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Preeklampsia berat, eklampsia & sindrom HELLP': {
 apa: [
  'Preeklampsia adalah tekanan darah tinggi saat hamil yang disertai gangguan organ seperti ginjal, hati, atau otak. Eklampsia adalah bila sudah sampai kejang.',
  'Satu-satunya penyembuhan adalah melahirkan bayi dan plasenta. Dokter akan menimbang waktu terbaik untuk ibu dan bayi.'
 ],
 rawat: [
  'Ibu mendapat obat pencegah kejang (magnesium sulfat) lewat infus dan obat penurun tekanan darah. Saat diberi magnesium, ibu bisa merasa panas atau lemas; itu wajar.',
  'Tekanan darah, refleks, napas, dan jumlah kencing dipantau ketat.',
  'Keputusan cara dan waktu persalinan akan dibicarakan dengan keluarga.',
  'Tolong segera panggil perawat bila ibu sakit kepala hebat, pandangan kabur, nyeri ulu hati, sesak, atau kejang.'
 ],
 rumah: [
  'Setelah melahirkan, tekanan darah bisa tetap tinggi beberapa minggu. Minum obat sesuai resep dan ukur tekanan darah sesuai jadwal.'
 ],
 cegah: [
  'Pada kehamilan berikutnya, periksa ke dokter kandungan sejak awal. Dokter mungkin memberi aspirin dosis rendah dan kalsium untuk mencegah preeklampsia berulang.',
  'Riwayat preeklampsia meningkatkan risiko darah tinggi dan penyakit jantung di kemudian hari: periksa tekanan darah rutin.'
 ],
 bahaya: [
  'Sakit kepala hebat, pandangan kabur atau berkunang-kunang.',
  'Nyeri ulu hati atau perut kanan atas.',
  'Sesak, bengkak mendadak di wajah atau tangan.',
  'Kejang.',
  'Hamil: gerakan janin berkurang atau keluar darah dari jalan lahir.'
 ],
 kontrol: 'Kontrol tekanan darah dalam 1 minggu setelah pulang, lalu sesuai jadwal dokter kandungan.',
 tb: [
  'Sebutkan 3 tanda bahaya preeklampsia.'
 ],
 src: ['ACOG Practice Bulletin 222 (2020)', 'PNPK Preeklampsia Kemenkes 2017', 'NICE NG133'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Fraktur terbuka & tertutup': {
 apa: [
  'Tulang patah (fraktur). Tulang perlu diluruskan dan ditahan diam (gips, bidai, atau operasi) supaya menyambung dengan posisi yang benar.',
  'Tulang biasanya menyambung dalam 6–12 minggu, lebih cepat pada anak dan lebih lama pada lansia dan perokok.'
 ],
 obat: [
  'Minum obat nyeri sesuai takaran. Bila diberi antibiotik (patah tulang terbuka), minum sampai habis.'
 ],
 rumah: [
  'Angkat bagian yang patah lebih tinggi dari jantung, terutama 2–3 hari pertama, untuk mengurangi bengkak.',
  'Gerakkan jari-jari tangan atau kaki yang tidak digips sesering mungkin.',
  'Jaga gips tetap kering. Jangan memasukkan benda ke dalam gips untuk menggaruk.',
  'Pakai kruk atau penyangga lengan sesuai petunjuk. Jangan menumpu berat badan pada kaki yang patah kecuali diizinkan.'
 ],
 cegah: [
  'Lansia: cegah jatuh dan periksa kepadatan tulang bila patah tulang karena jatuh ringan.'
 ],
 bahaya: [
  'Nyeri makin hebat dan tidak hilang dengan obat, terutama saat jari digerakkan.',
  'Jari baal, kesemutan terus, pucat, kebiruan, atau dingin.',
  'Gips terasa sangat sempit, retak, atau basah.',
  'Demam, bau busuk, atau cairan keluar dari dalam gips atau luka.',
  'Betis bengkak dan nyeri, atau sesak napas mendadak.'
 ],
 kontrol: 'Kontrol ke dokter ortopedi sesuai jadwal, biasanya dalam 1 minggu, untuk rontgen ulang dan memeriksa gips.',
 tb: [
  'Sebutkan tanda gips terlalu sempit.',
  'Bagaimana posisi tangan atau kaki saat istirahat?'
 ],
 rawat: [
  'Pasien dirawat karena patah tulang terbuka atau perlu operasi. Antibiotik diberikan lewat infus dan luka dibersihkan di kamar operasi.'
 ],
 src: ['AAOS OrthoInfo: Care of casts and splints', 'BOAST Open Fractures 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Nyeri saat jari digerakkan/baal = curiga sindrom kompartemen.'
},

'Glaukoma akut sudut tertutup': {
 apa: [
  'Glaukoma akut adalah tekanan bola mata yang naik mendadak karena saluran pembuangan cairan mata tertutup. Gejalanya mata merah, nyeri hebat, penglihatan kabur, melihat lingkaran pelangi di sekitar lampu, sakit kepala, mual, dan muntah.',
  'Bila tidak segera diturunkan, saraf mata bisa rusak permanen sampai buta.'
 ],
 rawat: [
  'Pasien mendapat obat tetes dan obat minum atau infus untuk menurunkan tekanan bola mata, lalu dokter mata akan melakukan tindakan laser atau operasi kecil untuk membuka saluran cairan.',
  'Mata sisi lain biasanya juga dilaser untuk pencegahan.'
 ],
 obat: [
  'Pakai obat tetes mata sesuai jadwal. Tutup ujung dalam kelopak mata dengan jari 1–2 menit setelah meneteskan.'
 ],
 cegah: [
  'Beri tahu dokter atau apoteker bahwa Bapak/Ibu pernah glaukoma akut sebelum menerima obat tetes pelebar pupil atau obat flu, alergi, dan antimual tertentu.',
  'Keluarga dekat sebaiknya periksa mata, karena risiko bisa menurun.'
 ],
 bahaya: [
  'Mata merah dan nyeri hebat lagi, pandangan kabur, atau melihat pelangi di sekitar lampu.',
  'Gejala yang sama di mata sebelah.'
 ],
 kontrol: 'Kontrol ke dokter mata sesuai jadwal, biasanya 1–2 hari.',
 tb: [
  'Sebutkan tanda serangan glaukoma yang harus segera ke IGD.'
 ],
 src: ['AAO Primary Angle Closure PPP 2020'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Syok (hipovolemik, distributif, kardiogenik, obstruktif)': {
 apa: [
  'Syok adalah keadaan ketika aliran darah ke seluruh tubuh tidak cukup, sehingga organ seperti otak, ginjal, dan jantung kekurangan oksigen. Ini mengancam nyawa.',
  'Penyebabnya bisa kehilangan darah atau cairan, infeksi berat, reaksi alergi berat, atau gangguan jantung. Dokter sedang mengatasi penyebab dan menopang tekanan darah.'
 ],
 rawat: [
  'Pasien mendapat cairan atau darah lewat infus, oksigen, dan mungkin obat penopang tekanan darah. Selang kencing dipasang untuk menghitung kencing.',
  'Pasien kemungkinan dirawat di ruang intensif. Dokter akan menjelaskan perkembangan secara berkala.',
  'Tolong beri tahu perawat bila pasien makin gelisah, bingung, sesak, atau tidak kencing.'
 ],
 bahaya: [
  'Pasien makin gelisah atau makin mengantuk.',
  'Tangan dan kaki makin dingin dan pucat, atau sesak bertambah.'
 ],
 kontrol: 'Setelah pulang, kontrol sesuai penyebab syok dan jadwal dari dokter.',
 tb: [
  'Apa yang perlu segera dilaporkan ke perawat?'
 ],
 src: ['Surviving Sepsis Campaign 2021', 'ATLS 10th ed.'],
 vb: '',
 cat: 'Penjelasan keluarga umum; belum dicocokkan ke sumber pasien. Lengkapi sesuai jenis syok.'
},

'Krisis hipertensi emergensi & ensefalopati hipertensi': {
 apa: [
  'Tekanan darah sangat tinggi dan sudah mengganggu organ penting seperti otak, jantung, ginjal, atau mata. Ini keadaan gawat.',
  'Tekanan darah akan diturunkan dengan obat lewat infus secara terkontrol, tidak boleh terlalu cepat karena justru bisa merusak otak atau jantung.'
 ],
 rawat: [
  'Pasien dirawat di ruang dengan pemantauan ketat, mendapat obat penurun tekanan darah lewat infus, lalu diganti obat minum.',
  'Dokter memeriksa jantung, ginjal, mata, dan otak.',
  'Tolong segera panggil perawat bila pasien sakit kepala makin hebat, bingung, kejang, sesak, atau nyeri dada.'
 ],
 obat: [
  'Setelah pulang, minum obat darah tinggi setiap hari tepat waktu, seumur hidup bila diperlukan. Jangan berhenti sendiri. Ukur tekanan darah di rumah bila punya alat.'
 ],
 cegah: [
  'Kurangi garam, berhenti merokok, olahraga teratur, turunkan berat badan, dan kontrol rutin.'
 ],
 bahaya: [
  'Sakit kepala hebat, pandangan kabur, bingung, atau kejang.',
  'Nyeri dada, sesak, wajah mencong, atau lemah sebelah.'
 ],
 kontrol: 'Kontrol ke dokter dalam 1 minggu setelah pulang untuk menilai tekanan darah dan obat.',
 tb: [
  'Mengapa obat darah tinggi tidak boleh dihentikan sendiri?'
 ],
 src: ['ESC Hypertension Guidelines 2024', 'MSD Manual 2026'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Status asmatikus (asma akut berat)': {
 apa: [
  'Serangan asma berat adalah keadaan ketika saluran napas sangat menyempit dan tidak membaik dengan obat pelega biasa. Ini bisa mengancam nyawa.'
 ],
 rawat: [
  'Pasien mendapat oksigen, obat uap berulang, obat anti radang lewat infus atau minum, dan mungkin obat tambahan seperti magnesium.',
  'Bila sangat lelah bernapas, pasien mungkin perlu bantuan napas di ruang intensif.',
  'Tolong segera panggil perawat bila pasien tidak bisa bicara, bibir kebiruan, atau tampak sangat mengantuk.'
 ],
 obat: [
  'Setelah pulang: obat pengendali asma dipakai SETIAP HARI. Tablet steroid diminum sampai habis.',
  'Minta rencana aksi asma tertulis dari dokter: kapan menambah obat, kapan ke IGD.'
 ],
 cegah: [
  'Jauhi asap rokok dan pemicu asma. Vaksin influenza tiap tahun.'
 ],
 bahaya: [
  'Sesak sampai sulit bicara, bibir kebiruan, mengantuk atau bingung.',
  'Obat pelega tidak menolong, atau dibutuhkan lebih sering dari tiap 4 jam.'
 ],
 kontrol: 'Kontrol ke dokter dalam 2–7 hari setelah pulang, walau sudah merasa baik.',
 tb: [
  'Apa isi rencana aksi asma Bapak/Ibu: kapan harus ke IGD?'
 ],
 src: ['GINA 2024', 'NHS: Asthma attack'],
 vb: '',
 cat: 'Penjelasan keluarga; belum dicocokkan ke sumber pasien. Kontrol 2–7 hari sesuai kartu asma (GINA).'
},

'Efusi pleura masif & hematotoraks': {
 apa: [
  'Cairan atau darah menumpuk di rongga antara paru dan dinding dada sehingga paru tertekan dan sulit mengembang. Akibatnya sesak.',
  'Penyebabnya bisa infeksi (termasuk TBC), gagal jantung, kanker, atau cedera dada.'
 ],
 rawat: [
  'Dokter akan mengeluarkan cairan dengan jarum atau selang di dada (WSD). Jaga selang dan botolnya tidak tertarik dan tetap lebih rendah dari dada.',
  'Cairan diperiksa untuk mencari penyebab. Pengobatan selanjutnya tergantung penyebabnya.'
 ],
 bahaya: [
  'Sesak bertambah, nyeri dada, atau selang terlepas.',
  'Demam tinggi.'
 ],
 kontrol: 'Kontrol ke dokter paru sesuai jadwal setelah pulang untuk rontgen ulang dan hasil pemeriksaan cairan.',
 tb: [
  'Bagaimana menjaga selang dada saat pasien bergerak?'
 ],
 src: ['BTS Pleural Disease Guideline 2023'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Difteri': {
 apa: [
  'Difteri adalah infeksi kuman yang membentuk selaput putih keabuan di tenggorokan. Selaput ini bisa menyumbat jalan napas, dan racun kumannya bisa merusak jantung dan saraf.',
  'Difteri sangat menular lewat percikan batuk dan bersin. Difteri wajib dilaporkan.'
 ],
 rawat: [
  'Pasien dirawat di ruang isolasi, mendapat serum antidifteri dan antibiotik.',
  'Jantung dipantau karena racun difteri bisa mengganggu irama jantung, bahkan beberapa minggu kemudian.',
  'Keluarga dan kontak erat akan diperiksa, diberi antibiotik pencegahan, dan dilengkapi imunisasinya oleh petugas kesehatan.',
  'Tolong segera panggil perawat bila pasien sesak, napas berbunyi, ngiler, atau sulit menelan.'
 ],
 cegah: [
  'Sembuh dari difteri TIDAK membuat kebal. Pasien tetap harus diimunisasi lengkap setelah sembuh.',
  'Imunisasi DPT anak lengkap sesuai jadwal, dan ulangan Td.'
 ],
 bahaya: [
  'Sesak, napas berbunyi "ngik", atau leher bengkak.',
  'Berdebar, pingsan, atau sangat lemas.',
  'Suara sengau, tersedak saat minum, atau kelemahan anggota gerak (bisa muncul beberapa minggu kemudian).'
 ],
 kontrol: 'Kontrol sesuai jadwal setelah pulang untuk memeriksa jantung dan melengkapi imunisasi.',
 tb: [
  'Siapa saja yang perlu diperiksa dan diberi obat pencegahan?'
 ],
 src: ['Kemenkes Pedoman Pencegahan dan Pengendalian Difteri 2017', 'CDC Diphtheria'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Koma & penurunan kesadaran': {
 apa: [
  'Pasien mengalami penurunan kesadaran. Penyebabnya bisa banyak: gula darah terlalu rendah atau tinggi, infeksi, stroke, cedera kepala, keracunan, gangguan hati atau ginjal, dan lainnya.',
  'Dokter sedang menjaga napas dan sirkulasi pasien sambil mencari penyebabnya.'
 ],
 rawat: [
  'Pasien mungkin perlu bantuan napas, infus, selang makan, dan selang kencing. Posisinya diubah berkala untuk mencegah luka tekan.',
  'Berbagai pemeriksaan (darah, CT scan) dilakukan untuk mencari penyebab.',
  'Bantu dokter dengan menceritakan riwayat penyakit, obat yang diminum, kemungkinan zat atau racun, dan kapan pasien terakhir terlihat normal.',
  'Jangan memberi makan atau minum lewat mulut.'
 ],
 bahaya: [
  'Napas berubah, mendengkur keras, atau kejang: segera panggil perawat.'
 ],
 kontrol: 'Rencana kontrol tergantung penyebabnya.',
 tb: [
  'Informasi apa yang bisa keluarga berikan untuk membantu dokter?'
 ],
 src: ['Prinsip tatalaksana penurunan kesadaran (MSD Manual)'],
 vb: '',
 cat: 'Penjelasan keluarga umum; belum dicocokkan ke sumber pasien.'
},

'Guillain-Barré syndrome & krisis miastenia': {
 apa: [
  'Guillain-Barré adalah gangguan ketika sistem kekebalan tubuh menyerang saraf tepi, sering setelah infeksi. Akibatnya kelemahan yang naik dari kaki ke atas. Krisis miastenia adalah kelemahan otot berat pada penderita miastenia gravis.',
  'Keduanya bisa melemahkan otot napas dan menelan, sehingga pasien perlu diawasi ketat.'
 ],
 rawat: [
  'Kekuatan napas diukur berkala. Bila melemah, pasien mungkin perlu alat bantu napas di ICU.',
  'Dokter saraf memberi pengobatan khusus (misalnya imunoglobulin atau penggantian plasma).',
  'Pemulihan bisa butuh berminggu-minggu sampai berbulan-bulan, dengan fisioterapi.',
  'Tolong segera panggil perawat bila pasien sesak, suaranya melemah, tersedak, atau sulit menelan.'
 ],
 cegah: [
  'Penderita miastenia: jangan minum obat baru (termasuk antibiotik tertentu) tanpa bertanya ke dokter, dan jangan menghentikan obat miastenia sendiri.'
 ],
 bahaya: [
  'Sesak, tidak bisa batuk kuat, atau tersedak saat makan dan minum.',
  'Kelemahan bertambah cepat.'
 ],
 kontrol: 'Kontrol ke dokter saraf sesuai jadwal dan ikuti fisioterapi.',
 tb: [
  'Tanda apa yang harus segera dilaporkan ke perawat?'
 ],
 src: ['EAN/PNS GBS Guideline 2023', 'MGFA International Consensus 2020'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kompresi medula spinalis akut': {
 apa: [
  'Sumsum tulang belakang tertekan, misalnya karena cedera, tumor, infeksi, atau saraf terjepit berat. Akibatnya kaki lemah atau mati rasa, dan BAK atau BAB terganggu.',
  'Penanganan cepat penting untuk menyelamatkan fungsi saraf.'
 ],
 rawat: [
  'Pasien mungkin diberi obat steroid, dan dokter bedah saraf atau ortopedi akan menilai perlu operasi atau terapi lain.',
  'Pasien mungkin harus berbaring lurus dan dibalik dengan hati-hati (log roll).',
  'Selang kencing dipasang bila tidak bisa kencing.'
 ],
 bahaya: [
  'Kelemahan atau baal bertambah.',
  'Tidak bisa menahan atau tidak bisa mengeluarkan kencing atau BAB.'
 ],
 kontrol: 'Kontrol sesuai jadwal dokter bedah saraf atau ortopedi dan ikuti rehabilitasi.',
 tb: [
  'Tanda apa yang menunjukkan saraf makin tertekan?'
 ],
 src: ['NICE NG234 Spinal metastases & MSCC 2023'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Peritonitis & perforasi usus': {
 apa: [
  'Peritonitis adalah radang selaput rongga perut, biasanya karena kebocoran usus, lambung, atau usus buntu yang pecah. Isi usus mencemari rongga perut sehingga nyeri hebat dan perut keras.',
  'Ini keadaan gawat yang biasanya membutuhkan operasi segera.'
 ],
 rawat: [
  'Pasien dipuasakan, diinfus, dipasang selang dari hidung ke lambung dan selang kencing, serta mendapat antibiotik lewat infus.',
  'Dokter bedah akan melakukan operasi untuk menutup kebocoran dan membersihkan rongga perut. Kadang perlu dibuat lubang usus sementara di dinding perut (stoma).',
  'Setelah operasi, pasien mungkin dirawat di ruang intensif.'
 ],
 bahaya: [
  'Setelah operasi: demam, luka bernanah, perut makin kembung atau nyeri, muntah, atau sesak.'
 ],
 kontrol: 'Kontrol ke dokter bedah sesuai jadwal.',
 tb: [
  'Mengapa pasien harus dipuasakan?'
 ],
 src: ['WSES Guidelines Intra-abdominal Infection 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Lesi korosif esofagus (tertelan asam/basa)': {
 apa: [
  'Cairan pembersih yang keras (asam atau basa, misalnya pembersih lantai, pemutih, soda api) yang tertelan bisa melukai mulut, kerongkongan, dan lambung.',
  'Luka bisa lebih dalam dari yang terlihat di mulut. Kadang beberapa minggu kemudian kerongkongan menyempit.'
 ],
 rawat: [
  'Pasien dipuasakan. JANGAN memancing muntah dan jangan memberi susu atau air banyak tanpa izin dokter.',
  'Dokter mungkin melakukan teropong kerongkongan (endoskopi) untuk menilai luka.'
 ],
 cegah: [
  'Simpan bahan kimia rumah tangga di wadah aslinya, tertutup rapat, di tempat tinggi dan terkunci. Jangan memindahkan ke botol minuman.'
 ],
 bahaya: [
  'Setelah pulang: sulit atau sakit menelan, sering tersedak, atau berat badan turun dalam beberapa minggu (tanda penyempitan).',
  'Muntah darah, nyeri dada atau perut hebat, sesak.'
 ],
 kontrol: 'Kontrol ke dokter sesuai jadwal; penyempitan kerongkongan bisa muncul beberapa minggu sampai bulan kemudian.',
 tb: [
  'Bagaimana menyimpan bahan pembersih agar aman dari anak?'
 ],
 src: ['WSES-ESGE Caustic ingestion position paper 2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Bila ingesti disengaja, kaitkan dengan kartu percobaan bunuh diri.'
},

'Keracunan insektisida (organofosfat/karbamat)': {
 apa: [
  'Racun serangga atau pestisida tertentu mengganggu kerja saraf. Gejalanya keringat dan air liur banyak, pupil mengecil, muntah, diare, otot berkedut, sesak, sampai kejang dan penurunan kesadaran.',
  'Keracunan ini bisa berat dan butuh obat penawar (atropin) dalam jumlah banyak.'
 ],
 rawat: [
  'Baju pasien dilepas dan kulit dicuci untuk membuang sisa racun. Petugas memakai sarung tangan.',
  'Pasien mendapat atropin berulang sampai sekret mengering, oksigen, dan mungkin alat bantu napas di ICU.',
  'Kelemahan otot bisa muncul lagi 1–4 hari kemudian, sehingga pasien diawasi beberapa hari.'
 ],
 cegah: [
  'Simpan pestisida di wadah asli, terkunci, jauh dari makanan dan anak.',
  'Pakai sarung tangan, masker, dan baju lengan panjang saat menyemprot. Mandi dan ganti baju setelahnya.'
 ],
 bahaya: [
  'Sesak, otot lemah (terutama leher dan napas), atau sulit menelan beberapa hari setelah tampak membaik.'
 ],
 kontrol: 'Setelah pulang kontrol sesuai jadwal. Bila keracunan disengaja, pasien perlu pemeriksaan dan pendampingan kesehatan jiwa.',
 tb: [
  'Bagaimana cara menyimpan dan memakai pestisida dengan aman?'
 ],
 src: ['WHO Clinical management of acute pesticide intoxication 2008', 'Eddleston, Lancet 2008'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Sindrom intermediet 24–96 jam.'
},

'Keracunan racun alam (jengkol, jamur, singkong/sianida, bisa ular)': {
 apa: [
  'Beberapa bahan alam bisa beracun: jengkol (mengganggu saluran kencing), jamur liar (merusak hati), singkong pahit mentah (sianida), dan gigitan ular berbisa.',
  'Penanganan tergantung jenis racunnya.'
 ],
 rawat: [
  'Gigitan ular: bagian yang digigit dibuat diam (dibidai) dan tidak diikat kencang, tidak disayat, dan tidak diisap. Pasien diamati paling tidak 24 jam dan diberi serum antibisa bila ada tanda keracunan.',
  'Keracunan jamur atau jengkol: pasien diberi cairan dan diperiksa fungsi hati dan ginjal.'
 ],
 cegah: [
  'Jangan makan jamur liar yang tidak dikenal.',
  'Makan jengkol jangan berlebihan dan minum banyak air.',
  'Kupas, rendam, dan masak singkong pahit sampai matang.',
  'Pakai sepatu bot dan senter saat berjalan di kebun atau semak malam hari.'
 ],
 bahaya: [
  'Gigitan ular: bengkak menjalar, perdarahan gusi, kelopak mata turun, sulit menelan, atau sesak.',
  'Kencing sedikit, berdarah, atau nyeri saat kencing (jengkol).',
  'Kulit atau mata kuning, muntah terus (jamur).'
 ],
 kontrol: 'Kontrol sesuai jadwal dokter.',
 tb: [
  'Apa yang TIDAK boleh dilakukan pada gigitan ular?'
 ],
 src: ['WHO Guidelines for management of snakebites SEARO 2016'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hiperglikemia hiperosmolar (HHS)': {
 apa: [
  'Gula darah sangat tinggi dalam beberapa hari membuat tubuh kehilangan banyak cairan lewat kencing. Darah menjadi kental dan pasien bisa bingung sampai tidak sadar.',
  'Sering terjadi pada lansia dengan diabetes, terutama saat infeksi atau kurang minum.'
 ],
 rawat: [
  'Pasien mendapat cairan infus banyak secara bertahap, insulin, dan koreksi garam darah. Gula dan darah diperiksa berkala.',
  'Dokter mencari pencetusnya, misalnya infeksi.'
 ],
 obat: [
  'Setelah pulang, minum obat atau suntik insulin sesuai resep baru dan cek gula darah sesuai anjuran.'
 ],
 cegah: [
  'Saat sakit, tetap minum cukup air dan periksa gula darah lebih sering. Lansia perlu diingatkan minum.'
 ],
 bahaya: [
  'Sangat haus, sering kencing, lemas, bingung, atau mengantuk.',
  'Gula darah tinggi terus pada alat cek.'
 ],
 kontrol: 'Kontrol ke dokter penyakit dalam dalam 1 minggu setelah pulang.',
 tb: [
  'Apa yang dilakukan saat sakit supaya gula tidak melonjak?'
 ],
 src: ['ADA Hyperglycemic Crises Consensus 2024'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hipoglikemia berat': {
 apa: [
  'Gula darah sangat rendah sampai pasien tidak sadar, kejang, atau tidak bisa menolong diri sendiri. Gula sudah dinaikkan dengan infus gula.',
  'Bila penyebabnya obat diabetes jenis tertentu (sulfonilurea) atau insulin kerja panjang, gula bisa turun lagi dalam 1–2 hari, sehingga pasien perlu diawasi.'
 ],
 rawat: [
  'Pasien dirawat atau diobservasi dengan cek gula berkala, infus gula, dan makan teratur.',
  'Dokter akan meninjau ulang dan menyesuaikan obat diabetes.'
 ],
 rumah: [
  'Bila gejala muncul lagi dan pasien masih bisa menelan: segera beri minuman manis atau gula, cek ulang 10–15 menit, lalu makan.',
  'JANGAN memberi makan atau minum pada orang yang tidak sadar. Baringkan miring dan segera ke IGD.'
 ],
 cegah: [
  'Jangan melewatkan makan setelah minum obat diabetes atau insulin. Selalu bawa permen atau gula.',
  'Keluarga harus tahu tanda dan cara menolong gula rendah.'
 ],
 bahaya: [
  'Tidak sadar, kejang, atau bingung walau sudah diberi gula.',
  'Gula rendah berulang.'
 ],
 kontrol: 'Kontrol ke dokter yang mengobati diabetes dalam beberapa hari untuk penyesuaian obat.',
 tb: [
  'Apa yang dilakukan keluarga bila pasien tidak sadar karena gula rendah?'
 ],
 src: ['NHS: Low blood sugar (hypoglycaemia)', 'ADA Standards of Care 2026'],
 vb: 'rumah',
 cat: 'Langkah di rumah dari NHS (sama dengan kartu hipoglikemia ringan). Lainnya dari kartu.'
},

'Krisis tiroid (tirotoksikosis berat)': {
 apa: [
  'Krisis tiroid adalah keadaan ketika hormon tiroid sangat berlebihan sehingga jantung berdebar sangat cepat, demam tinggi, gelisah, bingung, mual, atau diare. Ini keadaan gawat.',
  'Pencetusnya sering infeksi, berhenti minum obat tiroid, operasi, atau melahirkan.'
 ],
 rawat: [
  'Pasien mendapat obat penekan hormon tiroid, obat pelambat jantung, steroid, cairan, dan penurun panas. Pasien mungkin dirawat di ruang intensif.'
 ],
 obat: [
  'Setelah pulang, minum obat tiroid setiap hari sesuai resep. Jangan berhenti sendiri.',
  'Bila minum obat tiroid lalu muncul demam dengan sakit tenggorokan atau sariawan, segera periksa darah (efek samping langka pada sel darah putih).'
 ],
 bahaya: [
  'Berdebar sangat cepat, demam tinggi, gelisah, bingung, sesak.',
  'Demam dengan sakit tenggorokan saat minum obat tiroid.'
 ],
 kontrol: 'Kontrol ke dokter penyakit dalam sesuai jadwal untuk cek hormon tiroid.',
 tb: [
  'Apa yang dilakukan bila demam dan sakit tenggorokan saat minum obat tiroid?'
 ],
 src: ['ATA Hyperthyroidism Guidelines 2016', 'JTA/JES Thyroid storm 2016'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Agranulositosis tionamid.'
},

'Krisis adrenal': {
 apa: [
  'Krisis adrenal terjadi bila tubuh sangat kekurangan hormon steroid alami (kortisol), misalnya pada penyakit kelenjar adrenal atau setelah berhenti mendadak dari obat steroid jangka panjang. Akibatnya lemas berat, muntah, nyeri perut, tekanan darah turun, sampai syok.'
 ],
 rawat: [
  'Pasien segera mendapat suntikan hidrokortison, cairan infus, dan gula bila perlu. Dokter mencari pencetusnya.'
 ],
 obat: [
  'Setelah pulang, minum steroid setiap hari sesuai resep. JANGAN berhenti mendadak.',
  'Saat sakit (demam, muntah, diare), dosis steroid biasanya perlu dinaikkan sesuai petunjuk dokter ("aturan hari sakit"). Bila muntah dan tidak bisa minum obat, segera ke IGD.',
  'Bawa kartu atau tanda bahwa Bapak/Ibu bergantung pada steroid.'
 ],
 bahaya: [
  'Muntah atau diare sehingga obat steroid tidak bisa masuk.',
  'Lemas berat, pusing saat berdiri, nyeri perut, bingung.'
 ],
 kontrol: 'Kontrol ke dokter penyakit dalam atau endokrin sesuai jadwal.',
 tb: [
  'Apa yang Bapak/Ibu lakukan dengan dosis steroid saat sakit demam?'
 ],
 src: ['Society for Endocrinology Adrenal crisis guidance 2020', 'Endocrine Society 2016'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Sick-day rules: gandakan dosis saat demam (sesuaikan).'
},

'Gangguan elektrolit (hiperkalemia, hipokalemia, hiponatremia)': {
 apa: [
  'Kadar garam-garam darah (kalium, natrium) terlalu tinggi atau terlalu rendah. Kalium yang tidak normal bisa mengganggu irama jantung; natrium yang tidak normal bisa mengganggu otak (bingung, kejang).',
  'Penyebabnya antara lain obat (misalnya obat pengeluar cairan), muntah atau diare, penyakit ginjal, atau minum air terlalu banyak.'
 ],
 rawat: [
  'Kadar garam darah dikoreksi pelan-pelan lewat infus atau obat minum, sambil memantau jantung dan memeriksa darah berulang.',
  'Natrium tidak boleh dikoreksi terlalu cepat karena bisa merusak otak.'
 ],
 obat: [
  'Setelah pulang, ikuti perubahan obat dari dokter. Jangan memakai suplemen kalium atau garam pengganti tanpa izin.'
 ],
 bahaya: [
  'Lemas berat, otot kram atau lumpuh, berdebar tidak teratur.',
  'Bingung, sakit kepala hebat, muntah, atau kejang.'
 ],
 kontrol: 'Periksa ulang darah sesuai jadwal, biasanya dalam beberapa hari sampai 1 minggu.',
 tb: [
  'Obat apa yang diubah atau dihentikan?'
 ],
 src: ['KDIGO / UK Kidney Association Hyperkalaemia 2023', 'European Hyponatraemia Guideline 2014'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Acute kidney injury (AKI)': {
 apa: [
  'Gagal ginjal akut berarti fungsi ginjal turun mendadak dalam beberapa jam sampai hari. Akibatnya sisa racun dan cairan menumpuk, dan kencing bisa berkurang.',
  'Penyebabnya bisa kekurangan cairan, infeksi berat, obat tertentu, atau sumbatan saluran kencing. Banyak kasus pulih bila penyebabnya diatasi.'
 ],
 rawat: [
  'Dokter mengatur cairan, menghentikan obat yang membebani ginjal, dan mengatasi penyebabnya. Jumlah kencing dihitung dan darah diperiksa berkala.',
  'Bila ginjal sangat terganggu, mungkin perlu cuci darah sementara.'
 ],
 obat: [
  'Setelah pulang, hindari obat nyeri seperti ibuprofen, asam mefenamat, natrium diklofenak, dan jamu tanpa izin dokter.',
  'Bawa daftar semua obat saat kontrol.'
 ],
 bahaya: [
  'Kencing sangat sedikit, bengkak, atau sesak.',
  'Lemas berat, mual muntah, bingung, atau berdebar.'
 ],
 kontrol: 'Periksa fungsi ginjal ulang sesuai jadwal, biasanya 1–2 minggu setelah pulang, lalu dalam 3 bulan.',
 tb: [
  'Obat nyeri apa yang sebaiknya dihindari?'
 ],
 src: ['KDIGO AKI 2012', 'NICE NG148'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Trauma saluran kemih (ruptur ginjal, kandung kemih, uretra) & priapismus': {
 apa: [
  'Cedera pada ginjal, kandung kemih, atau saluran kencing bisa menyebabkan kencing berdarah, nyeri, atau tidak bisa kencing. Priapismus adalah ereksi yang nyeri dan tidak hilang lebih dari 4 jam.',
  'Keduanya perlu penanganan dokter urologi.'
 ],
 rawat: [
  'Pasien mungkin perlu CT scan, selang kencing (atau selang lewat perut bila saluran kencing robek), atau operasi.',
  'Priapismus perlu ditangani dalam beberapa jam untuk mencegah kerusakan permanen.'
 ],
 bahaya: [
  'Kencing berdarah makin banyak, ada gumpalan, atau tidak bisa kencing.',
  'Demam, nyeri pinggang atau perut hebat.',
  'Ereksi nyeri lebih dari 4 jam: segera ke IGD.'
 ],
 kontrol: 'Kontrol ke dokter urologi sesuai jadwal.',
 tb: ['Berapa lama ereksi yang menetap sudah harus ke IGD?'],
 src: ['EAU Urological Trauma Guidelines 2024', 'AUA Priapism 2022'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Perdarahan pascapersalinan (atonia/hipotonia uteri, retensio plasenta)': {
 apa: [
  'Perdarahan setelah melahirkan paling sering terjadi karena rahim tidak berkontraksi dengan baik, atau ada sisa plasenta. Ini penyebab utama kematian ibu sehingga ditangani segera.'
 ],
 rawat: [
  'Ibu mendapat obat untuk mengencangkan rahim, pijatan rahim, infus, dan mungkin transfusi darah.',
  'Bila perdarahan belum berhenti, dokter kandungan mungkin melakukan tindakan di kamar operasi.',
  'Tolong segera panggil petugas bila ibu pusing, pucat, berdebar, atau darah terasa mengalir banyak.'
 ],
 rumah: [
  'Setelah pulang: istirahat cukup, makan bergizi, dan minum tablet tambah darah sesuai resep.',
  'Menyusui membantu rahim berkontraksi.'
 ],
 bahaya: [
  'Pembalut penuh dalam 1 jam atau kurang, atau keluar gumpalan besar.',
  'Pusing, berdebar, sangat lemas, atau pingsan.',
  'Demam, nyeri perut bawah, atau cairan berbau busuk dari jalan lahir.'
 ],
 kontrol: 'Kontrol nifas sesuai jadwal (biasanya dalam 1 minggu).',
 tb: ['Sebutkan tanda perdarahan berlebihan setelah pulang.'],
 src: ['WHO Recommendations PPH 2023', 'Kemenkes Buku KIA'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Perdarahan antepartum (plasenta previa, solusio plasenta)': {
 apa: [
  'Perdarahan dari jalan lahir pada kehamilan lanjut bisa karena plasenta menutupi jalan lahir (plasenta previa) atau plasenta lepas sebelum waktunya (solusio). Keduanya berbahaya bagi ibu dan bayi.'
 ],
 rawat: [
  'Ibu dipasang infus, disiapkan darah, dan kondisi bayi dipantau.',
  'JANGAN dilakukan periksa dalam sebelum dipastikan letak plasenta.',
  'Dokter kandungan akan menentukan apakah kehamilan bisa dipertahankan atau bayi perlu segera dilahirkan, biasanya dengan operasi.'
 ],
 bahaya: [
  'Perdarahan bertambah, nyeri perut terus-menerus atau perut keras.',
  'Gerakan janin berkurang.',
  'Pusing atau pingsan.'
 ],
 kontrol: 'Bila diizinkan pulang, kontrol ke dokter kandungan sesuai jadwal dan hindari hubungan suami istri.',
 tb: ['Tanda apa yang membuat Ibu harus segera kembali?'],
 src: ['RCOG Green-top 27a & 63', 'Kemenkes Buku KIA'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Prolaps tali pusat & gawat janin': {
 apa: [
  'Tali pusat keluar mendahului bayi atau denyut jantung bayi terganggu. Ini keadaan gawat karena aliran oksigen ke bayi bisa terhenti.'
 ],
 rawat: [
  'Petugas akan mengatur posisi ibu (misalnya menungging atau panggul ditinggikan) dan menahan bagian bayi supaya tidak menekan tali pusat.',
  'Bayi biasanya perlu dilahirkan secepatnya, sering dengan operasi caesar darurat.',
  'Tim dokter anak akan siap menolong bayi.'
 ],
 bahaya: [
  'Saat hamil: ketuban pecah lalu teraba atau terlihat tali pusat, atau gerakan janin berkurang: segera ke rumah sakit.'
 ],
 kontrol: 'Kontrol nifas dan bayi sesuai jadwal.',
 tb: ['Apa yang dilakukan bila ketuban pecah di rumah?'],
 src: ['RCOG Green-top 50 Umbilical cord prolapse'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Trauma multipel (primary survey ATLS)': {
 apa: [
  'Pasien mengalami cedera di beberapa bagian tubuh. Tim memeriksa dan menangani hal yang paling mengancam nyawa lebih dulu: jalan napas, pernapasan, perdarahan, dan otak.'
 ],
 rawat: [
  'Pasien mungkin perlu foto rontgen, CT scan, transfusi darah, selang dada, atau operasi.',
  'Beberapa dokter spesialis (bedah, ortopedi, bedah saraf, anestesi) bisa terlibat.',
  'Keluarga akan diberi penjelasan berkala. Mohon sebutkan riwayat penyakit, obat (terutama pengencer darah), dan alergi pasien.'
 ],
 bahaya: [
  'Setelah pulang: sakit kepala makin berat, muntah, sesak, nyeri perut makin hebat, atau pingsan.'
 ],
 kontrol: 'Kontrol sesuai jadwal dari masing-masing dokter spesialis.',
 tb: ['Informasi apa tentang pasien yang perlu disampaikan ke tim?'],
 src: ['ATLS 10th ed.'],
 vb: '',
 cat: 'Penjelasan keluarga umum; belum dicocokkan ke sumber pasien.'
},

'Luka bakar berat, luka listrik & luka kimia': {
 apa: [
  'Luka bakar yang luas atau dalam, akibat listrik, atau bahan kimia membutuhkan perawatan di rumah sakit karena tubuh kehilangan banyak cairan dan mudah terinfeksi.',
  'Luka listrik bisa merusak bagian dalam tubuh dan mengganggu irama jantung walau luka di kulit tampak kecil.'
 ],
 rawat: [
  'Pasien mendapat cairan infus dalam jumlah besar, obat nyeri, dan perawatan luka. Jumlah kencing dihitung.',
  'Pasien mungkin dirujuk ke unit luka bakar dan butuh beberapa kali operasi atau cangkok kulit.',
  'Luka bakar di wajah atau menghirup asap bisa membuat jalan napas bengkak; pasien diawasi ketat.'
 ],
 cegah: [
  'Pertolongan pertama luka bakar: air mengalir biasa 20 menit. Luka kimia: bilas dengan banyak air minimal 20 menit. Luka listrik: matikan sumber listrik dulu sebelum menyentuh korban.',
  'Pasang pelindung stopkontak, jauhkan anak dari dapur dan air panas.'
 ],
 bahaya: [
  'Setelah pulang: luka bernanah, berbau, demam, atau nyeri makin hebat.'
 ],
 kontrol: 'Kontrol ke dokter bedah plastik atau unit luka bakar sesuai jadwal, termasuk perawatan bekas luka.',
 tb: ['Apa pertolongan pertama luka bakar yang benar?'],
 src: ['ISBI Practice Guidelines 2016', 'NHS: Burns and scalds'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien kecuali pertolongan pertama air 20 menit (NHS).'
},

'Tenggelam': {
 apa: [
  'Setelah tenggelam, paru bisa terisi air dan meradang. Gejala sesak kadang baru muncul beberapa jam kemudian.'
 ],
 rawat: [
  'Pasien diobservasi paling tidak beberapa jam (biasanya 4–8 jam) walau tampak baik, dengan pemantauan oksigen dan napas.',
  'Bila sesak atau kadar oksigen turun, pasien dirawat dan mungkin perlu bantuan napas.'
 ],
 cegah: [
  'Awasi anak SETIAP saat di dekat air: kolam, bak mandi, ember, sungai, laut. Tutup bak dan ember berisi air.',
  'Pakai pelampung atau rompi pelampung saat naik perahu. Ajari anak berenang.',
  'Belajar pertolongan pertama dan resusitasi jantung paru.'
 ],
 bahaya: [
  'Setelah pulang: batuk terus, sesak, napas cepat, bibir kebiruan, demam, atau sangat mengantuk.'
 ],
 kontrol: 'Kontrol bila muncul batuk, demam, atau sesak dalam beberapa hari.',
 tb: ['Sebutkan tanda yang membuat anak harus segera kembali setelah pulang.'],
 src: ['WHO Drowning fact sheet', 'ILCOR/AHA drowning'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Trauma kimia mata & benda asing kornea': {
 apa: [
  'Bahan kimia (terutama basa seperti kapur, semen, pembersih) yang masuk ke mata bisa merusak permukaan mata dengan cepat. Mata sudah dibilas banyak.',
  'Kerusakan bisa terus berlanjut beberapa hari, sehingga perlu kontrol ke dokter mata.'
 ],
 obat: [
  'Pakai obat tetes atau salep mata sesuai jadwal. Jangan memakai obat tetes lain tanpa resep.'
 ],
 cegah: [
  'Pertolongan pertama bila terkena lagi: SEGERA bilas mata dengan air bersih yang banyak, minimal 15–30 menit, sambil kelopak dibuka lebar, lalu ke IGD.',
  'Pakai kacamata pelindung saat bekerja dengan semen, kapur, atau bahan kimia.'
 ],
 bahaya: [
  'Nyeri bertambah, penglihatan makin kabur, atau mata makin merah.',
  'Bagian hitam mata tampak keruh atau putih.'
 ],
 kontrol: 'Kontrol ke dokter mata keesokan harinya atau sesuai jadwal.',
 tb: ['Apa pertolongan pertama bila mata terkena bahan kimia?'],
 src: ['AAO Chemical eye injury', 'Royal College of Ophthalmologists'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Intoksikasi zat psikoaktif & alcohol withdrawal': {
 apa: [
  'Pasien mengalami keracunan alkohol, obat, atau zat lain, atau gejala putus alkohol (gemetar, gelisah, berkeringat, berhalusinasi, sampai kejang) setelah berhenti minum.',
  'Kondisi ini bisa berbahaya, tetapi bisa ditangani dan dipulihkan.'
 ],
 rawat: [
  'Pasien diawasi ketat, diberi cairan, vitamin B1, dan obat penenang bila perlu.',
  'Mohon sampaikan dengan jujur zat apa, berapa banyak, dan kapan terakhir dipakai. Informasi ini rahasia dan hanya untuk pengobatan.'
 ],
 rumah: [
  'Setelah pulang, jangan menyetir dan jangan sendirian sampai efek zat hilang.',
  'Bila ingin berhenti, bantuan tersedia: tanyakan ke dokter tentang layanan rehabilitasi (IPWL) atau konseling.'
 ],
 bahaya: [
  'Sangat mengantuk, napas lambat atau mendengkur keras, tidak bisa dibangunkan.',
  'Kejang, halusinasi, sangat gelisah, atau demam tinggi.',
  'Bicara tentang menyakiti diri sendiri atau orang lain.'
 ],
 kontrol: 'Kontrol ke dokter atau layanan kesehatan jiwa dan adiksi sesuai jadwal.',
 tb: ['Tanda bahaya apa yang membuat keluarga harus segera membawa kembali ke IGD?'],
 src: ['NICE CG100 Alcohol-use disorders', 'WHO mhGAP 2.0'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. IPWL = Institusi Penerima Wajib Lapor (Kemenkes).'
},

'Ide/percobaan bunuh diri & self-harm': {
 apa: [
  'Pikiran atau tindakan menyakiti diri sendiri adalah tanda penderitaan yang sangat berat, bukan kelemahan atau mencari perhatian. Kondisi ini bisa ditolong.',
  'Setelah kondisi fisik aman, pasien akan dinilai dan didampingi dokter kesehatan jiwa.'
 ],
 rawat: [
  'Pasien akan diawasi terus. Barang yang bisa membahayakan akan dijauhkan.',
  'Dokter atau psikiater akan berbicara dengan pasien dan keluarga untuk menyusun rencana keselamatan.'
 ],
 rumah: [
  'Jauhkan dan kunci obat-obatan, racun serangga, tali, senjata tajam, dan benda berbahaya lain di rumah.',
  'Jangan meninggalkan pasien sendirian pada masa awal. Ajak bicara dan dengarkan tanpa menghakimi.',
  'Simpan nomor darurat: 119 (layanan darurat) dan layanan konseling kesehatan jiwa yang tersedia di daerah Anda.'
 ],
 cegah: [
  'Ikuti jadwal kontrol dan pengobatan kesehatan jiwa. Minum obat sesuai resep.'
 ],
 bahaya: [
  'Pasien bicara ingin mati, berpamitan, membagikan barang miliknya, atau mencari cara menyakiti diri.',
  'Pasien menyakiti diri lagi: segera ke IGD atau hubungi 119.'
 ],
 kontrol: 'Kontrol ke psikiater atau poli jiwa dalam beberapa hari setelah pulang (sebaiknya ≤7 hari).',
 tb: [
  'Barang apa saja di rumah yang perlu dijauhkan?',
  'Siapa yang bisa dihubungi saat pikiran itu datang lagi?'
 ],
 src: ['NICE NG225 Self-harm 2022', 'WHO LIVE LIFE 2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Lengkapi nomor layanan konseling setempat (cek ketersediaan 119 ext 8 SEJIWA di daerah Anda). Bicara dengan bahasa yang tidak menghakimi.'
},

'Delirium': {
 apa: [
  'Delirium adalah kebingungan mendadak, naik turun dalam sehari, sering lebih berat sore atau malam. Pasien bisa gelisah, berhalusinasi, atau justru sangat mengantuk.',
  'Delirium bukan gila dan bukan pikun permanen. Penyebabnya penyakit fisik seperti infeksi, kurang cairan, obat, nyeri, atau sulit BAK atau BAB. Biasanya membaik bila penyebabnya diatasi, tetapi bisa butuh berhari-hari sampai berminggu-minggu.'
 ],
 rawat: [
  'Dokter mencari dan mengobati penyebabnya.',
  'Keluarga sangat membantu: temani pasien, ajak bicara dengan tenang, sebutkan hari, tanggal, dan tempat, bawakan kacamata dan alat bantu dengar, foto keluarga, dan barang yang dikenalnya.',
  'Jaga siang terang dan malam gelap tenang supaya pola tidur kembali normal.'
 ],
 bahaya: [
  'Bingung bertambah, sangat mengantuk, tidak mau makan atau minum, atau jatuh.'
 ],
 kontrol: 'Kontrol sesuai penyebabnya; laporkan ke dokter bila kebingungan tidak pulih setelah pulang.',
 tb: ['Apa yang bisa keluarga lakukan untuk membantu pasien lebih tenang?'],
 src: ['NICE CG103 Delirium', 'HELP (Hospital Elder Life Program)'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Angioedema': {
 apa: [
  'Angioedema adalah bengkak di lapisan kulit yang lebih dalam, sering di bibir, kelopak mata, lidah, atau tenggorokan. Bisa karena alergi, obat darah tinggi golongan ACE inhibitor (misalnya kaptopril, lisinopril), atau keturunan.',
  'Bengkak di lidah atau tenggorokan berbahaya karena bisa menutup jalan napas.'
 ],
 obat: [
  'Bila penyebabnya obat darah tinggi golongan ACE inhibitor, obat itu dihentikan dan TIDAK boleh diminum lagi. Dokter akan memberi obat pengganti.',
  'Minum obat antialergi sesuai resep bila penyebabnya alergi.'
 ],
 cegah: [
  'Catat nama obat atau makanan penyebabnya dan selalu sampaikan ke dokter atau apoteker.'
 ],
 bahaya: [
  'Lidah, bibir, atau tenggorokan bengkak bertambah, suara serak, sulit menelan, atau sesak: segera ke IGD.'
 ],
 kontrol: 'Kontrol ke dokter untuk mengganti obat dan mencari penyebab bila berulang.',
 tb: ['Obat apa yang tidak boleh diminum lagi?'],
 src: ['WAO/EAACI Hereditary angioedema 2021', 'MSD Manual 2026'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Sindrom Stevens-Johnson & TEN': {
 apa: [
  'SJS dan TEN adalah reaksi obat yang sangat berat: kulit melepuh dan mengelupas, disertai luka di mulut, mata, dan kelamin. Ini keadaan gawat.',
  'Penyebab tersering adalah obat (misalnya antibiotik tertentu, obat kejang, alopurinol, obat nyeri).'
 ],
 rawat: [
  'Semua obat yang dicurigai dihentikan. Pasien dirawat seperti pasien luka bakar: perawatan kulit, cairan, nutrisi, obat nyeri, dan perawatan mata dan mulut.',
  'Dokter kulit dan dokter mata ikut merawat. Perawatan bisa berlangsung beberapa minggu.'
 ],
 cegah: [
  'Pasien TIDAK boleh lagi minum obat penyebab maupun obat yang mirip. Simpan kartu alergi obat dan sampaikan setiap berobat.',
  'Keluarga sedarah sebaiknya juga berhati-hati dengan obat yang sama.'
 ],
 bahaya: [
  'Setelah pulang: mata nyeri, merah, atau penglihatan kabur; luka kulit bernanah atau demam.'
 ],
 kontrol: 'Kontrol ke dokter kulit dan dokter mata sesuai jadwal.',
 tb: ['Apa nama obat penyebabnya, dan apa yang dilakukan setiap kali berobat?'],
 src: ['BAD SJS/TEN Guidelines 2016', 'MSD Manual'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kejang pada neonatus': {
 apa: [
  'Kejang pada bayi baru lahir bisa tampak samar: mata melirik, mulut mengecap, gerakan seperti mengayuh, atau henti napas sebentar.',
  'Penyebabnya bisa kekurangan oksigen saat lahir, gula atau kalsium rendah, infeksi, atau perdarahan otak. Dokter anak akan mencari penyebabnya.'
 ],
 rawat: [
  'Bayi dirawat di ruang perawatan bayi (perinatologi/NICU), mendapat obat antikejang, dan diperiksa darah, USG kepala, atau pemeriksaan lain.',
  'Ibu tetap dianjurkan memerah ASI untuk bayi.'
 ],
 bahaya: [
  'Setelah pulang: gerakan kejang lagi, bayi biru, henti napas, malas menyusu, atau demam.'
 ],
 kontrol: 'Kontrol ke dokter anak sesuai jadwal dan ikuti pemantauan tumbuh kembang.',
 tb: ['Seperti apa tanda kejang pada bayi?'],
 src: ['ILAE Neonatal Seizures 2023', 'WHO Guidelines on neonatal seizures 2011'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Gagal napas akut & ARDS': {
 apa: [
  'Paru tidak mampu memasukkan oksigen atau mengeluarkan karbon dioksida dengan cukup. Penyebabnya bisa radang paru berat, infeksi berat di tubuh, cedera, atau lainnya.'
 ],
 rawat: [
  'Pasien mendapat oksigen dan mungkin alat bantu napas (lewat masker atau selang di tenggorokan) di ICU.',
  'Pasien mungkin dibius supaya nyaman dengan alat bantu napas. Kadang posisinya ditelungkupkan untuk membantu paru.',
  'Pemulihan bisa lama dan pasien mungkin lemah beberapa minggu setelahnya.'
 ],
 bahaya: [
  'Setelah pulang: sesak bertambah, bibir kebiruan, demam, atau batuk makin berat.'
 ],
 kontrol: 'Setelah pulang, kontrol ke dokter paru dan ikuti rehabilitasi.',
 tb: ['Apa yang perlu ditanyakan ke tim ICU setiap hari?'],
 src: ['ATS/ESICM ARDS Guideline 2023–2024'],
 vb: '',
 cat: 'Penjelasan keluarga umum; belum dicocokkan ke sumber pasien.'
},

'Abses perianal/anorektal': {
 apa: [
  'Abses dubur adalah kumpulan nanah di dekat dubur, karena infeksi kelenjar di saluran dubur. Nyeri, bengkak, dan kadang demam.',
  'Pengobatan utamanya adalah membuka dan mengeluarkan nanah.'
 ],
 obat: [
  'Minum obat nyeri sesuai takaran. Bila diberi antibiotik, minum sampai habis.',
  'Pelunak BAB bila diresepkan, supaya BAB tidak keras.'
 ],
 rumah: [
  'Berendam duduk di air hangat 10–15 menit beberapa kali sehari dan setelah BAB.',
  'Ganti kasa sesuai petunjuk dan jaga kebersihan.',
  'Makan serat dan minum cukup.'
 ],
 bahaya: [
  'Demam, nyeri dan bengkak makin hebat, atau nanah muncul lagi.',
  'Tidak bisa kencing.'
 ],
 kontrol: 'Kontrol ke dokter bedah sesuai jadwal (biasanya 2–3 hari). Bila luka tidak sembuh atau terus keluar cairan setelah beberapa minggu, mungkin ada saluran (fistel) yang perlu ditangani.',
 tb: ['Bagaimana cara merawat luka di rumah?'],
 src: ['ASCRS Anorectal abscess & fistula Guideline 2022'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Ketuban pecah dini (KPD/PPROM)': {
 apa: [
  'Ketuban pecah sebelum ada tanda persalinan. Setelah ketuban pecah, risiko infeksi untuk ibu dan bayi meningkat.',
  'Bila kehamilan belum cukup bulan, dokter akan menimbang antara mempertahankan kehamilan dan melahirkan bayi.'
 ],
 rawat: [
  'Ibu dirawat, mendapat antibiotik, dan bila kehamilan belum cukup bulan, mungkin mendapat suntikan pematang paru bayi.',
  'Suhu ibu, denyut jantung bayi, dan cairan yang keluar dipantau.',
  'JANGAN memasukkan apa pun ke jalan lahir.'
 ],
 bahaya: [
  'Demam, cairan berbau, berwarna hijau atau keruh, atau perut nyeri.',
  'Gerakan janin berkurang, atau perdarahan.'
 ],
 kontrol: 'Sesuai rencana dokter kandungan.',
 tb: ['Tanda infeksi apa yang perlu segera dilaporkan?'],
 src: ['ACOG Practice Bulletin 217 (2020)', 'RCOG Green-top 73'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Persalinan preterm (partus prematurus iminens)': {
 apa: [
  'Tanda persalinan muncul sebelum usia kehamilan 37 minggu. Bayi yang lahir terlalu awal paru-parunya belum matang.'
 ],
 rawat: [
  'Ibu mungkin mendapat obat penahan kontraksi, suntikan pematang paru bayi, dan magnesium untuk melindungi otak bayi bila kehamilan sangat muda.',
  'Bila perlu, ibu dirujuk ke rumah sakit dengan ruang perawatan bayi (NICU) sebelum bayi lahir.'
 ],
 bahaya: [
  'Bila pulang: kontraksi teratur, keluar cairan atau darah, nyeri punggung bawah terus, atau gerakan janin berkurang.'
 ],
 kontrol: 'Kontrol ke dokter kandungan sesuai jadwal.',
 tb: ['Sebutkan tanda persalinan yang membuat Ibu harus segera kembali.'],
 src: ['WHO Recommendations preterm birth 2022', 'NICE NG25'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Distosia bahu': {
 apa: [
  'Saat persalinan, bahu bayi tersangkut setelah kepala lahir. Tim melakukan gerakan khusus untuk melahirkan bahu.',
  'Setelahnya, bayi diperiksa untuk kemungkinan cedera saraf lengan atau patah tulang selangka, dan ibu diperiksa robekan jalan lahir dan perdarahan.'
 ],
 rawat: [
  'Bayi diperiksa dokter anak. Kelemahan lengan karena saraf tertarik sering pulih dalam beberapa minggu sampai bulan, dengan fisioterapi.'
 ],
 bahaya: [
  'Bayi tidak menggerakkan satu lengan, atau rewel saat lengan digerakkan.',
  'Ibu: perdarahan banyak, demam, atau nyeri hebat.'
 ],
 kontrol: 'Kontrol bayi ke dokter anak sesuai jadwal; pada kehamilan berikutnya sampaikan riwayat ini ke dokter kandungan.',
 tb: ['Apa yang perlu disampaikan ke dokter pada kehamilan berikutnya?'],
 src: ['RCOG Green-top 42 Shoulder dystocia'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Heat stroke (sengatan panas)': {
 apa: [
  'Heat stroke terjadi bila suhu tubuh naik sangat tinggi karena panas lingkungan atau kerja fisik berat, sehingga otak dan organ lain terganggu. Ini keadaan gawat.'
 ],
 rawat: [
  'Tubuh didinginkan secepatnya, diberi cairan, dan fungsi organ (ginjal, hati, otot) diperiksa.'
 ],
 cegah: [
  'Minum cukup air saat cuaca panas atau bekerja berat. Istirahat di tempat teduh.',
  'Pakai pakaian tipis, terang, dan longgar. Hindari aktivitas berat di siang hari terik.',
  'Jangan meninggalkan anak di mobil tertutup.',
  'Pertolongan pertama: pindahkan ke tempat teduh, lepas pakaian berlebih, siram atau basahi dengan air dan kipasi, lalu bawa ke IGD.'
 ],
 bahaya: [
  'Setelah pulang: kencing sangat sedikit atau berwarna gelap seperti teh, nyeri otot hebat, bingung, atau demam.'
 ],
 kontrol: 'Kontrol sesuai jadwal untuk memeriksa fungsi ginjal dan otot. Kembali bekerja atau berolahraga di panas secara bertahap.',
 tb: ['Apa pertolongan pertama bila ada orang kepanasan dan bingung?'],
 src: ['WHO Heat and health', 'Wilderness Medical Society 2019'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hipotermia': {
 apa: [
  'Hipotermia adalah suhu tubuh terlalu rendah, misalnya setelah terendam air, kehujanan lama, atau pada lansia dan bayi di tempat dingin. Pasien menggigil, bingung, lalu bisa tidak sadar.'
 ],
 rawat: [
  'Tubuh dihangatkan bertahap dengan selimut, udara hangat, atau cairan infus hangat. Jantung dipantau karena irama bisa terganggu.'
 ],
 cegah: [
  'Lepas pakaian basah, keringkan, dan selimuti. Pakai pakaian berlapis di tempat dingin.',
  'Bayi: jaga tetap hangat dengan kontak kulit ke kulit dan topi.'
 ],
 bahaya: ['Menggigil hebat, bingung, sangat mengantuk.'],
 kontrol: 'Sesuai penyebabnya.',
 tb: ['Apa yang dilakukan pertama kali pada orang yang kedinginan dan basah?'],
 src: ['Wilderness Medical Society Hypothermia 2019'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Artritis septik': {
 apa: [
  'Artritis septik adalah infeksi kuman di dalam sendi. Sendi bengkak, merah, panas, sangat nyeri, dan sulit digerakkan, sering disertai demam.',
  'Infeksi ini bisa merusak sendi dengan cepat, jadi perlu dikeluarkan nanahnya dan diberi antibiotik.'
 ],
 rawat: [
  'Dokter mengambil cairan sendi dengan jarum untuk diperiksa. Pasien mendapat antibiotik lewat infus, lalu sendi dibersihkan (dengan jarum, teropong, atau operasi) oleh dokter ortopedi.',
  'Antibiotik biasanya diteruskan beberapa minggu, sebagian dengan obat minum di rumah.'
 ],
 obat: ['Setelah pulang, minum antibiotik sampai habis sesuai jadwal.'],
 bahaya: ['Demam muncul lagi, sendi kembali bengkak, merah, atau nyeri.'],
 kontrol: 'Kontrol ke dokter ortopedi sesuai jadwal dan ikuti fisioterapi.',
 tb: ['Berapa lama antibiotik diminum?'],
 src: ['BSR/BOA Hot swollen joint guideline', 'MSD Manual'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Torsi/ruptur kista ovarium (torsi adneksa)': {
 apa: [
  'Indung telur (ovarium) yang membesar, misalnya karena kista, bisa terpelintir sehingga aliran darahnya terhenti, atau kistanya pecah dan berdarah. Gejalanya nyeri perut bawah mendadak dan hebat, sering dengan mual dan muntah.',
  'Indung telur yang terpelintir perlu segera dibuka pelintirannya dengan operasi supaya bisa diselamatkan.'
 ],
 rawat: [
  'Ibu atau pasien dipuasakan, diinfus, dan diberi obat nyeri sambil menunggu operasi (biasanya laparoskopi atau operasi lubang kunci) oleh dokter kandungan.',
  'Bila kista pecah dengan perdarahan banyak, pasien mungkin perlu transfusi.'
 ],
 bahaya: [
  'Nyeri perut bawah mendadak dan hebat lagi, pusing, atau pingsan.',
  'Setelah operasi: demam, luka bernanah, atau nyeri makin hebat.'
 ],
 kontrol: 'Kontrol ke dokter kandungan sesuai jadwal setelah operasi.',
 tb: ['Tanda apa yang membuat Anda harus segera ke IGD di kemudian hari?'],
 src: ['ACOG Committee Opinion 783 (2019) Adnexal torsion'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Inversio uteri': {
 apa: [
  'Setelah melahirkan, rahim terbalik dan tertarik keluar. Ini keadaan sangat gawat karena bisa menyebabkan perdarahan dan syok.'
 ],
 rawat: [
  'Tim segera mengembalikan rahim ke posisinya, memberi infus, darah, dan obat. Kadang perlu pembiusan atau operasi.',
  'Setelah itu ibu diawasi ketat untuk perdarahan.'
 ],
 bahaya: ['Perdarahan banyak, pusing, atau pingsan setelah pulang.'],
 kontrol: 'Kontrol nifas sesuai jadwal; sampaikan riwayat ini pada persalinan berikutnya.',
 tb: ['Apa yang perlu disampaikan ke bidan atau dokter pada persalinan berikutnya?'],
 src: ['RCOG/WHO PPH recommendations'],
 vb: '',
 cat: 'Penjelasan keluarga; belum dicocokkan ke sumber pasien.'
},

'Ruptur tendon Achilles': {
 apa: [
  'Tendon Achilles adalah urat besar di belakang tumit. Urat ini robek, biasanya saat melompat atau berlari mendadak, terasa seperti ditendang dari belakang.',
  'Penyembuhan bisa dengan gips atau sepatu khusus dengan posisi kaki menjinjit, atau dengan operasi. Hasil jangka panjang keduanya mirip; dokter ortopedi akan menentukan.'
 ],
 rumah: [
  'Jangan menumpu berat badan pada kaki itu. Pakai kruk.',
  'Pertahankan bidai dengan posisi kaki menjinjit. Jangan dilepas sendiri.',
  'Angkat kaki lebih tinggi dan kompres dingin di atas bidai untuk mengurangi bengkak.'
 ],
 bahaya: [
  'Betis bengkak, nyeri, dan merah, atau sesak napas mendadak.',
  'Jari kaki baal, dingin, atau kebiruan.'
 ],
 kontrol: 'Kontrol ke dokter ortopedi dalam beberapa hari (sebaiknya ≤1 minggu) untuk menentukan pengobatan.',
 tb: ['Bagaimana posisi kaki di dalam bidai, dan boleh menapak atau tidak?'],
 src: ['AAOS Achilles tendon rupture CPG 2009/2024'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Ileus paralitik': {
 apa: [
  'Ileus paralitik adalah usus yang untuk sementara berhenti bergerak, sehingga perut kembung, mual, muntah, dan tidak bisa buang angin. Tidak ada sumbatan.',
  'Penyebabnya antara lain setelah operasi, infeksi, kadar kalium rendah, atau obat tertentu seperti obat nyeri golongan opioid.'
 ],
 rawat: [
  'Pasien dipuasakan, dipasang selang dari hidung ke lambung, dan diinfus. Kadar garam darah dikoreksi.',
  'Usus biasanya bergerak lagi dalam beberapa hari setelah penyebabnya diatasi.',
  'Berjalan-jalan bila diizinkan membantu usus bergerak.'
 ],
 bahaya: ['Perut makin kembung dan nyeri hebat, muntah hijau, atau demam.'],
 kontrol: 'Sesuai penyebabnya.',
 tb: ['Apa yang bisa pasien lakukan untuk membantu usus bergerak lagi?'],
 src: ['MSD Manual (Ileus)'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Retensi urin akut': {
 apa: [
  'Retensi urin adalah tidak bisa kencing walau kandung kemih penuh. Pada pria lanjut usia paling sering karena pembesaran prostat; bisa juga dipicu obat flu, sembelit, atau setelah operasi.',
  'Selang kencing (kateter) dipasang untuk mengosongkan kandung kemih.'
 ],
 obat: [
  'Bila diberi obat prostat (misalnya tamsulosin), minum setiap hari sesuai resep. Obat ini bisa membuat pusing saat berdiri; bangun pelan-pelan.',
  'Hindari obat flu atau antialergi yang membuat sulit kencing; tanyakan ke apoteker.'
 ],
 rumah: [
  'Rawat kateter: kantong urine selalu lebih rendah dari kandung kemih, jangan tertekuk, kosongkan bila sudah ⅔ penuh, cuci tangan sebelum dan sesudah memegang.',
  'Minum air cukup. Cegah sembelit.'
 ],
 bahaya: [
  'Kateter tidak mengalir dan perut bawah terasa penuh atau nyeri.',
  'Demam, menggigil, atau kencing keruh berbau.',
  'Kencing berdarah banyak atau gumpalan.'
 ],
 kontrol: 'Kontrol ke dokter urologi sesuai jadwal (biasanya beberapa hari) untuk mencoba melepas kateter.',
 tb: ['Bagaimana posisi kantong urine yang benar?'],
 src: ['EAU Non-neurogenic Male LUTS Guidelines 2024'],
 vb: '',
 cat: 'Disusun dari kartu (drainase ≥3 hari, alfa-bloker, trial lepas kateter); belum dicocokkan ke sumber pasien.'
},

'Dislokasi bahu': {
 apa: [
  'Sendi bahu keluar dari tempatnya dan sudah dikembalikan. Jaringan di sekitar sendi masih perlu waktu untuk pulih.',
  'Pada orang muda, bahu yang pernah lepas lebih mudah lepas lagi.'
 ],
 obat: ['Obat nyeri sesuai takaran.'],
 rumah: [
  'Pakai penyangga lengan (sling) sesuai lama yang ditulis dokter (lansia biasanya cukup 5–7 hari lalu mulai digerakkan).',
  'Kompres dingin 15–20 menit beberapa kali sehari pada hari-hari awal.',
  'Gerakkan siku, pergelangan, dan jari tangan secara teratur.',
  'Hindari mengangkat lengan ke atas dan ke samping sambil memutar ke luar sampai diizinkan.'
 ],
 bahaya: [
  'Lengan atau tangan baal, kesemutan terus, lemah, pucat, atau dingin.',
  'Bahu terasa lepas lagi atau bentuknya berubah.'
 ],
 kontrol: 'Kontrol ke dokter ortopedi atau fisioterapi dalam 1–2 minggu.',
 tb: ['Gerakan apa yang harus dihindari dulu?'],
 src: ['BESS/BOA Shoulder dislocation guidance'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Bronkitis akut': {
 apa: [
  'Bronkitis akut adalah radang saluran napas besar, hampir selalu karena virus setelah pilek. Gejalanya batuk, kadang berdahak kuning atau hijau.',
  'Batuk bisa bertahan sekitar 3 minggu. Warna dahak tidak berarti perlu antibiotik.',
  'Antibiotik tidak membantu pada bronkitis karena virus.'
 ],
 obat: [
  'Parasetamol atau ibuprofen untuk demam atau nyeri dada akibat batuk.',
  'Bila diberi inhaler pelega untuk napas berbunyi, pakai sesuai petunjuk.',
  'Untuk batuk anak di atas 1 tahun boleh madu.'
 ],
 rumah: [
  'Istirahat, minum banyak air hangat.',
  'Berhenti merokok dan jauhi asap.'
 ],
 cegah: ['Cuci tangan, vaksin influenza.'],
 bahaya: [
  'Sesak, napas cepat, atau nyeri dada.',
  'Batuk darah.',
  'Demam tinggi lebih dari 3 hari atau tampak makin sakit.'
 ],
 kontrol: 'Kontrol bila batuk lebih dari 3 minggu, demam tinggi lebih dari 3 hari, atau sesak.',
 tb: ['Mengapa tidak diberi antibiotik?'],
 src: ['NICE NG120 Cough (acute) 2019', 'NHS: Bronchitis'],
 vb: '',
 cat: 'Belum dicocokkan ulang ke sumber pasien (isi sejalan dengan halaman NHS common cold/flu).'
},

'Pertusis (batuk rejan)': {
 apa: [
  'Batuk rejan (pertusis) adalah infeksi bakteri yang menyebabkan batuk beruntun panjang, diikuti tarikan napas berbunyi "whoop", kadang sampai muntah. Batuk bisa bertahan berminggu-minggu sampai berbulan-bulan.',
  'Sangat berbahaya bagi bayi kecil: bayi bisa berhenti bernapas atau membiru setelah batuk.',
  'Sangat menular sampai 3 minggu setelah batuk dimulai.'
 ],
 obat: [
  'Minum antibiotik sampai habis. Antibiotik terutama untuk mencegah penularan; batuk tetap bisa bertahan lama.',
  'Obat batuk biasa tidak banyak membantu.'
 ],
 rumah: [
  'Istirahat dan minum banyak. Beri makan porsi kecil tapi sering bila anak sering muntah setelah batuk.',
  'Tidak sekolah atau bekerja sampai 48 jam setelah mulai antibiotik (atau 3 minggu sejak batuk bila tanpa antibiotik).',
  'Jauhkan dari bayi, terutama yang belum diimunisasi lengkap.'
 ],
 cegah: [
  'Imunisasi DPT anak lengkap sesuai jadwal.',
  'Ibu hamil dianjurkan vaksin pertusis (Tdap) di kehamilan untuk melindungi bayinya.',
  'Anggota keluarga yang kontak erat, terutama bila ada bayi atau ibu hamil, mungkin perlu antibiotik pencegahan; tanyakan ke dokter.'
 ],
 bahaya: [
  'Bibir, lidah, atau wajah membiru atau keabuan.',
  'Bayi berhenti bernapas sebentar atau sangat lemas setelah batuk.',
  'Sesak, napas pendek-pendek, atau nyeri dada.',
  'Kejang.',
  'Tidak mau minum atau muntah terus.'
 ],
 kontrol: 'Kontrol bila batuk makin berat atau anak tampak lemah. Bayi di bawah 6 bulan biasanya perlu dirawat.',
 tb: ['Berapa lama anak tidak boleh sekolah?', 'Sebutkan 2 tanda bahaya pada bayi.'],
 src: ['NHS: Whooping cough (diakses 28 Des 2026)', 'CDC Pertussis 2024'],
 vb: 'apa,rumah,cegah,bahaya',
 cat: 'Masa menular, libur 48 jam setelah antibiotik/3 minggu, tanda 999, dan vaksin saat hamil dari NHS. Profilaksis kontak dari CDC (belum dicocokkan ulang).'
},

'TB paru (tuberkulosis) tanpa komplikasi': {
 apa: [
  'TBC adalah infeksi kuman TB yang menular lewat udara saat penderita batuk, bersin, atau bicara.',
  'TBC BISA SEMBUH TOTAL bila obat diminum lengkap setiap hari, minimal 6 bulan. Obat dari program pemerintah gratis.',
  'Bila obat berhenti di tengah jalan, kuman bisa kebal obat dan pengobatannya jauh lebih lama dan berat.'
 ],
 obat: [
  'Minum obat TBC setiap hari pada jam yang sama, sebaiknya saat perut kosong, sesuai jumlah tablet untuk berat badan.',
  'Ada Pengawas Menelan Obat (PMO), biasanya anggota keluarga, yang memastikan obat diminum setiap hari.',
  'Kencing berwarna merah atau oranye karena obat itu wajar.',
  'Jangan berhenti walau sudah merasa sehat. Ambil obat ke Puskesmas atau poli DOTS sesuai jadwal.'
 ],
 rumah: [
  'Tutup mulut saat batuk atau bersin, pakai masker, terutama 2 minggu pertama pengobatan.',
  'Buka jendela supaya udara dan sinar matahari masuk. Bila bisa, tidur di kamar terpisah pada awal pengobatan.',
  'Buang dahak di wadah tertutup atau toilet, jangan sembarangan.',
  'Makan bergizi dan berhenti merokok.'
 ],
 cegah: [
  'Semua anggota keluarga serumah perlu diperiksa. Anak di bawah 5 tahun dan kontak tertentu mungkin mendapat obat pencegahan TB.',
  'Imunisasi BCG untuk bayi.'
 ],
 bahaya: [
  'Batuk darah banyak atau sesak.',
  'Mata atau kulit kuning, mual muntah terus, atau nyeri perut kanan atas (efek samping obat pada hati).',
  'Ruam kulit luas, gatal hebat, atau penglihatan kabur dan sulit membedakan warna.',
  'Kesemutan atau baal di tangan dan kaki.'
 ],
 kontrol: 'Pengobatan dimulai dan dipantau di Puskesmas atau poli DOTS. Datang sesuai jadwal ambil obat dan periksa dahak ulang.',
 tb: [
  'Berapa lama obat TBC harus diminum, dan apa akibatnya bila berhenti?',
  'Bagaimana mencegah keluarga tertular?'
 ],
 src: ['NHS: Tuberculosis (diakses 28 Des 2026)', 'Kemenkes PNPK Tata Laksana TB 2020 & Program TB Nasional'],
 vb: 'apa,obat',
 cat: 'Lama ≥6 bulan & pentingnya menghabiskan obat dari NHS. Etika batuk, ventilasi, PMO, skrining kontak & TPT dari program TB Kemenkes (belum dicocokkan ke lembar pasien). Kartu: IGD fokus stabilisasi & isolasi, OAT dimulai di poli/DOTS.'
},

'COVID-19': {
 apa: [
  'COVID-19 adalah infeksi virus corona. Kebanyakan orang mengalami gejala ringan seperti flu dan sembuh dalam 1–2 minggu.',
  'Lansia, orang dengan penyakit kronis, dan yang belum vaksin lebih berisiko sakit berat.'
 ],
 obat: [
  'Parasetamol untuk demam dan pegal.',
  'Bila diberi obat antivirus, minum sesuai jadwal sampai habis. Beri tahu dokter semua obat lain yang diminum karena ada interaksi.'
 ],
 rumah: [
  'Tetap di rumah sampai paling tidak 24 jam bebas demam tanpa obat penurun panas dan gejala membaik. Setelah itu, pakai masker dan jaga jarak 5 hari.',
  'Istirahat dan minum cukup. Buka jendela untuk sirkulasi udara.',
  'Bila punya alat oksimeter, ukur saturasi oksigen beberapa kali sehari.'
 ],
 cegah: ['Vaksinasi COVID-19 sesuai anjuran, terutama untuk kelompok berisiko.', 'Cuci tangan dan pakai masker saat sakit.'],
 bahaya: [
  'Sesak napas, napas cepat, atau saturasi oksigen di bawah 95%.',
  'Nyeri dada menetap.',
  'Bingung, sangat mengantuk, atau bibir kebiruan.',
  'Tidak bisa minum atau kencing sangat sedikit.'
 ],
 kontrol: 'Kontrol bila gejala memburuk atau tidak membaik setelah 1 minggu.',
 tb: ['Kapan boleh berhenti isolasi?'],
 src: ['CDC Respiratory Virus Guidance 2024', 'WHO COVID-19 clinical management 2025'],
 vb: '',
 cat: 'Aturan isolasi dari kartu (CDC 2024); belum dicocokkan ke sumber pasien. Ambang SpO2 <95% saran umum.'
},

'Anemia defisiensi besi': {
 apa: [
  'Anemia kekurangan zat besi berarti darah kekurangan sel darah merah karena tubuh kekurangan zat besi. Gejalanya lemas, cepat lelah, pucat, pusing, berdebar, atau sesak saat aktivitas.',
  'Penyebabnya bisa kurang makan sumber zat besi, haid banyak, kehamilan, cacingan, atau perdarahan dari saluran cerna. Dokter akan mencari penyebabnya.'
 ],
 obat: [
  'Minum tablet zat besi sesuai resep. Diminum saat perut kosong lebih terserap; bila mual, minum bersama atau sesudah makan.',
  'Minum dengan air jeruk atau vitamin C. Jangan bersamaan dengan teh, kopi, atau susu (beri jarak 1–2 jam).',
  'BAB menjadi hitam karena tablet besi itu wajar. Bisa juga sembelit atau mual; teruskan minum dan beri tahu dokter bila berat.',
  'Teruskan minum selama beberapa bulan (biasanya sekitar 6 bulan) walau sudah tidak lemas, sampai dokter menyatakan cukup.',
  'Simpan tablet besi jauh dari jangkauan anak. Tertelan banyak bisa mematikan bagi anak kecil.'
 ],
 rumah: ['Makan makanan kaya zat besi: daging merah, hati, ikan, telur, kacang-kacangan, sayur hijau tua.'],
 cegah: ['Minum obat cacing berkala bila dianjurkan. Remaja putri dan ibu hamil minum tablet tambah darah sesuai program.'],
 bahaya: [
  'Sesak berat, nyeri dada, berdebar kencang, atau pingsan.',
  'BAB hitam lengket seperti aspal disertai lemas (bisa perdarahan, berbeda dengan BAB gelap karena obat), atau muntah darah.'
 ],
 kontrol: 'Kontrol periksa darah ulang dalam 2–4 minggu untuk melihat respons pengobatan.',
 tb: ['Dengan apa tablet besi sebaiknya diminum, dan apa yang dihindari?', 'Sampai kapan tablet diminum?'],
 src: ['NHS: Iron deficiency anaemia (diakses 28 Des 2026)', 'MSD Manual 2026'],
 vb: 'apa,obat,rumah',
 cat: 'Cara minum (vitamin C, hindari teh/kopi/susu), efek samping BAB gelap, lama ±6 bulan, dan keamanan anak dari NHS; kartu: lanjut ≥6 bulan setelah Hb normal. Cek ulang 2–4 minggu dari kartu (Hb naik ±1 g/dL dalam 2 minggu).'
},

'Hipotensi ortostatik': {
 apa: [
  'Tekanan darah turun saat berdiri sehingga kepala terasa ringan, pandangan gelap, atau hampir pingsan. Sering pada lansia, kurang minum, atau karena obat (darah tinggi, prostat, penenang).'
 ],
 obat: ['Dokter mungkin mengubah dosis obat. Ikuti daftar obat yang baru dan jangan menambah obat sendiri.'],
 rumah: [
  'Bangun bertahap: duduk dulu di tepi tempat tidur 1–2 menit, gerakkan kaki, baru berdiri.',
  'Minum air cukup, kurangi alkohol.',
  'Tinggikan kepala tempat tidur sedikit.',
  'Bila terasa mau jatuh, segera duduk atau berbaring.'
 ],
 cegah: ['Pegangan di kamar mandi dan lantai tidak licin untuk mencegah jatuh.'],
 bahaya: ['Pingsan, jatuh dengan cedera, nyeri dada, atau berdebar.', 'BAB hitam atau muntah darah.'],
 kontrol: 'Kontrol ke dokter dalam 1–2 minggu untuk menilai ulang obat dan tekanan darah.',
 tb: ['Bagaimana cara bangun dari tidur yang aman?'],
 src: ['ESC Syncope Guidelines 2018'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Gonore & uretritis/servisitis (sindrom duh genital)': {
 apa: [
  'Keluar nanah atau cairan dari kelamin dan nyeri saat kencing ini disebabkan infeksi menular seksual (misalnya gonore atau klamidia).',
  'Bisa sembuh dengan antibiotik, tetapi pasangan juga harus diobati supaya tidak saling menularkan lagi.'
 ],
 obat: ['Suntikan antibiotik diberikan sekali. Bila diberi tablet tambahan (misalnya doksisiklin 7 hari), minum sampai habis dengan banyak air dan posisi tegak.'],
 rumah: [
  'Jangan berhubungan seksual (termasuk oral dan anal) sampai Anda dan pasangan selesai diobati dan dinyatakan sembuh, paling tidak 7 hari setelah pengobatan.',
  'Semua pasangan seksual dalam 60 hari terakhir perlu diperiksa dan diobati.'
 ],
 cegah: [
  'Pakai kondom setiap berhubungan dan setia pada satu pasangan.',
  'Periksa juga HIV, sifilis, dan hepatitis B; tanyakan ke petugas.'
 ],
 bahaya: [
  'Nyeri dan bengkak di buah zakar, atau nyeri perut bawah dan demam (wanita).',
  'Nyeri sendi, ruam, atau demam.'
 ],
 kontrol: 'Kontrol bila keluhan tidak hilang dalam beberapa hari; periksa ulang sesuai anjuran (sekitar 1 minggu, dan tes ulang 3 bulan).',
 tb: ['Kapan boleh berhubungan seksual lagi?', 'Siapa saja yang perlu ikut diperiksa?'],
 src: ['NHS: Gonorrhoea (diakses 28 Des 2026)', 'CDC STI Treatment Guidelines 2021 (update 2024)'],
 vb: 'apa,rumah,cegah',
 cat: 'Pantang sampai keduanya selesai diobati, tes ulang ±1 minggu, notifikasi pasangan dari NHS. Pasangan 60 hari dari kartu (CDC). Tes ulang 3 bulan (CDC) belum dicocokkan ulang.'
},

'Sifilis': {
 apa: [
  'Sifilis (raja singa) adalah infeksi menular seksual. Awalnya muncul luka tidak nyeri di kelamin atau mulut, lalu bisa ruam di telapak tangan dan kaki. Bila tidak diobati, bisa merusak jantung, otak, dan mata bertahun-tahun kemudian.',
  'Sifilis bisa disembuhkan dengan suntikan penisilin. Ibu hamil dengan sifilis bisa menularkan ke bayinya, jadi pengobatan sangat penting.'
 ],
 obat: [
  'Suntikan penisilin diberikan sekali, atau 1 kali seminggu selama 3 minggu bila sudah lama. Datang tepat waktu untuk setiap suntikan.',
  'Beberapa jam setelah suntikan bisa muncul demam, menggigil, dan pegal. Ini reaksi wajar dan biasanya hilang dalam 1 hari.'
 ],
 rumah: ['Jangan berhubungan seksual sampai pengobatan selesai dan luka sembuh. Pasangan seksual juga harus diperiksa dan diobati.'],
 cegah: ['Pakai kondom dan setia pada satu pasangan.', 'Periksa juga HIV, hepatitis B, dan IMS lain.', 'Ibu hamil: periksa sifilis di awal kehamilan.'],
 bahaya: ['Sakit kepala hebat, penglihatan atau pendengaran terganggu, atau kelemahan anggota gerak.', 'Ibu hamil: demam tinggi atau gerakan janin berkurang setelah suntikan.'],
 kontrol: 'Periksa darah ulang sesuai jadwal (biasanya 6 dan 12 bulan) untuk memastikan sembuh.',
 tb: ['Siapa yang juga harus diperiksa dan diobati?'],
 src: ['CDC STI Treatment Guidelines 2021', 'Kemenkes PNPK IMS'],
 vb: '',
 cat: 'Reaksi Jarisch-Herxheimer & jadwal serologi dari CDC; belum dicocokkan ke sumber pasien.'
},

'Herpes genital': {
 apa: [
  'Herpes kelamin disebabkan virus herpes simpleks. Muncul lenting kecil berkelompok yang pecah menjadi luka nyeri di kelamin atau dubur.',
  'Virus menetap di tubuh dan bisa kambuh, tetapi kekambuhan biasanya lebih ringan. Obat antivirus mempercepat penyembuhan dan mengurangi penularan.'
 ],
 obat: ['Minum obat antivirus sesuai jadwal sampai habis. Obat nyeri dan berendam air hangat membantu.'],
 rumah: [
  'Jaga luka bersih dan kering, pakai celana dalam katun longgar.',
  'Bila nyeri saat kencing, kencing sambil duduk di air hangat atau siram dengan air.',
  'Jangan berhubungan seksual selama ada luka atau gejala awal (kesemutan).'
 ],
 cegah: [
  'Pakai kondom, walau tidak ada luka, karena virus tetap bisa menular.',
  'Ibu hamil dengan riwayat herpes kelamin: beri tahu dokter kandungan.'
 ],
 bahaya: ['Tidak bisa kencing.', 'Sakit kepala hebat, leher kaku, atau demam tinggi.', 'Ibu hamil dengan luka herpes menjelang persalinan.'],
 kontrol: 'Kontrol bila luka tidak sembuh dalam 10 hari atau sering kambuh (dokter bisa memberi obat pencegah kekambuhan).',
 tb: ['Kapan herpes bisa menular ke pasangan?'],
 src: ['CDC STI Treatment Guidelines 2021', 'NHS: Genital herpes'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kista & abses kelenjar Bartolin': {
 apa: [
  'Kelenjar Bartolin di bibir kemaluan bisa tersumbat menjadi kista atau terinfeksi menjadi abses yang nyeri dan bengkak.',
  'Abses biasanya perlu dibuka untuk mengeluarkan nanah. Kadang dipasang selang kecil yang dibiarkan beberapa minggu supaya tidak kambuh.'
 ],
 obat: ['Obat nyeri sesuai takaran. Antibiotik hanya bila dokter meresepkan; bila ada, minum sampai habis.'],
 rumah: [
  'Berendam duduk di air hangat 2–3 kali sehari.',
  'Bila dipasang selang kecil, jangan ditarik. Selang dilepas dokter setelah 4–6 minggu.',
  'Tunda berhubungan seksual sampai sembuh atau selang dilepas, sesuai anjuran.'
 ],
 bahaya: ['Demam, bengkak dan nyeri makin hebat, atau kemerahan menyebar.'],
 kontrol: 'Kontrol ke dokter kandungan sesuai jadwal pelepasan selang atau bila kambuh.',
 tb: ['Berapa kali sehari berendam air hangat?'],
 src: ['RCOG/BASHH; MSD Manual Bartholin gland cysts'],
 vb: '',
 cat: 'Disusun dari kartu (kateter Word 4–6 minggu); belum dicocokkan ke sumber pasien.'
},

'Mola hidatidosa': {
 apa: [
  'Hamil anggur (mola hidatidosa) adalah kehamilan yang tidak normal: jaringan plasenta tumbuh berlebihan tanpa janin yang bisa berkembang.',
  'Jaringan dikeluarkan dengan tindakan kuret isap. Setelah itu, kadar hormon hamil (hCG) harus dipantau sampai normal karena sebagian kecil bisa tumbuh lagi.'
 ],
 obat: ['Pakai alat kontrasepsi yang efektif selama masa pemantauan.'],
 rumah: [
  'Datang setiap jadwal periksa darah hCG (biasanya setiap 1–2 minggu sampai normal, lalu bulanan).',
  'JANGAN hamil dulu selama masa pemantauan (biasanya sampai 12 bulan atau sesuai anjuran dokter), karena kehamilan baru membuat hasil hCG tidak bisa dinilai.',
  'Wajar bila merasa sedih. Minta dukungan keluarga atau konseling.'
 ],
 bahaya: ['Perdarahan banyak dari jalan lahir.', 'Batuk darah, sesak, sakit kepala hebat, atau nyeri perut.'],
 kontrol: 'Kontrol ke dokter kandungan untuk periksa hCG sesuai jadwal sampai dinyatakan selesai.',
 tb: ['Mengapa Ibu tidak boleh hamil dulu, dan sampai kapan?'],
 src: ['RCOG Green-top 38 Gestational trophoblastic disease 2020', 'FIGO 2021'],
 vb: '',
 cat: 'Disusun dari kartu (pantau hCG, kontrasepsi, tunda hamil 12 bulan); RCOG 2020 memperpendek masa tunggu pada sebagian kasus. Belum dicocokkan ke sumber pasien.'
},

'Pitiriasis versikolor (panu)': {
 apa: [
  'Panu disebabkan jamur yang normal ada di kulit tetapi tumbuh berlebihan saat panas dan berkeringat. Muncul bercak putih, cokelat, atau kemerahan bersisik halus di dada, punggung, atau leher.',
  'Panu tidak berbahaya dan tidak benar-benar menular. Setelah jamur hilang, warna kulit butuh beberapa bulan untuk kembali normal.'
 ],
 obat: [
  'Oleskan sampo selenium sulfida atau ketokonazol ke kulit yang berpanu, diamkan 10 menit lalu bilas, setiap hari sesuai lama yang ditulis (1–2 minggu).',
  'Bila diberi krim, oles sesuai jadwal.'
 ],
 rumah: ['Pakai baju yang menyerap keringat, segera mandi setelah berkeringat.'],
 cegah: ['Panu sering kambuh. Dokter bisa menyarankan memakai sampo antijamur ke kulit sebulan sekali, terutama di musim panas.'],
 bahaya: ['Bercak meluas cepat, gatal hebat, atau tidak membaik setelah pengobatan.'],
 kontrol: 'Kontrol bila tidak membaik setelah 4 minggu pengobatan atau sering kambuh.',
 tb: ['Mengapa kulit belum kembali normal walau obat sudah selesai?'],
 src: ['AAD Tinea versicolor', 'PPK FKTP KMK 1936/2022'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Paronikia akut': {
 apa: [
  'Cantengan (paronikia) adalah infeksi kulit di pinggir kuku, sering karena kulit sekitar kuku digigit, dicabut, atau luka saat memotong kuku. Bengkak, merah, nyeri, dan bisa bernanah.'
 ],
 obat: ['Bila diberi antibiotik, minum sampai habis. Obat nyeri sesuai takaran.'],
 rumah: [
  'Rendam jari di air hangat 10–15 menit, 3–4 kali sehari.',
  'Bila nanah sudah dikeluarkan dan dipasang kasa, ganti sesuai petunjuk.',
  'Jangan menggigit kuku atau mencabut kulit di pinggir kuku.'
 ],
 cegah: ['Potong kuku lurus, jangan terlalu pendek. Pakai sarung tangan saat sering bekerja dengan air.'],
 bahaya: ['Kemerahan menjalar ke jari atau tangan, garis merah ke lengan, demam.', 'Bengkak pada ujung jari (bantalan jari) yang tegang dan berdenyut.'],
 kontrol: 'Kontrol 2–3 hari lagi atau bila tidak membaik.',
 tb: ['Berapa kali sehari jari direndam air hangat?'],
 src: ['AAFP Paronychia 2017'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Dermatitis seboroik': {
 apa: [
  'Dermatitis seboroik adalah radang kulit di daerah yang berminyak: kulit kepala (ketombe), alis, samping hidung, belakang telinga, dan dada. Kulit merah dengan sisik berminyak.',
  'Pada bayi, muncul kerak kekuningan di kepala (cradle cap) yang biasanya hilang sendiri.',
  'Penyakit ini tidak menular dan bisa kambuh, tetapi bisa dikendalikan.'
 ],
 obat: [
  'Sampo ketokonazol: busakan, diamkan 3–5 menit, bilas, paling tidak 2 kali seminggu.',
  'Krim untuk wajah dipakai tipis sesuai petunjuk. Krim steroid hanya untuk waktu singkat.'
 ],
 rumah: [
  'Bayi: oles minyak zaitun atau minyak mineral pada kerak di malam hari, pagi hari sikat lembut dan keramas dengan sampo bayi. Jangan dikorek.',
  'Kelola stres dan tidur cukup karena bisa memicu kambuh.'
 ],
 cegah: ['Lanjutkan sampo antijamur seminggu sekali untuk mencegah kambuh.'],
 bahaya: ['Kulit merah luas, basah, bernanah, atau demam.', 'Bayi dengan ruam luas, rewel, atau tidak mau menyusu.'],
 kontrol: 'Kontrol bila tidak membaik dalam 4 minggu.',
 tb: ['Berapa lama sampo didiamkan sebelum dibilas?'],
 src: ['AAD Seborrheic dermatitis', 'NHS: Seborrhoeic dermatitis'],
 vb: '',
 cat: 'Disusun dari kartu; belum dicocokkan ke sumber pasien.'
},

'Cutaneous larva migrans (creeping eruption)': {
 apa: [
  'Penyakit ini disebabkan larva cacing tambang hewan (anjing, kucing) yang masuk ke kulit saat bertelanjang kaki di tanah atau pasir. Muncul garis merah berkelok yang sangat gatal dan berpindah sedikit demi sedikit.',
  'Larva tidak bisa hidup lama di kulit manusia. Dengan obat cacing, keluhan cepat hilang.'
 ],
 obat: ['Minum obat cacing sesuai resep (dosis tunggal atau beberapa hari). Obat antigatal boleh untuk malam hari.'],
 rumah: ['Jangan menggaruk sampai luka.'],
 cegah: ['Pakai alas kaki di tanah dan pasir. Alasi saat duduk di pasir pantai.', 'Beri obat cacing berkala untuk anjing dan kucing peliharaan.'],
 bahaya: ['Kulit bernanah, bengkak, dan nyeri.', 'Batuk atau sesak yang tidak biasa.'],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu.',
 tb: ['Bagaimana mencegah penyakit ini kambuh?'],
 src: ['CDC Zoonotic hookworm / CLM'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Perdarahan subkonjungtiva & episkleritis': {
 apa: [
  'Bercak merah terang di bagian putih mata (perdarahan subkonjungtiva) terjadi karena pembuluh darah kecil pecah, misalnya setelah batuk, bersin, mengejan, atau mengucek mata. Tampak menakutkan tetapi tidak berbahaya dan tidak mengganggu penglihatan.',
  'Bercak akan hilang sendiri dalam 1–3 minggu, berubah warna seperti memar.',
  'Episkleritis adalah radang ringan di bagian putih mata yang juga biasanya membaik sendiri.'
 ],
 obat: ['Tidak perlu obat khusus. Air mata buatan boleh bila mata terasa mengganjal.'],
 rumah: ['Jangan mengucek mata.', 'Bila memakai obat pengencer darah atau punya darah tinggi, jangan menghentikan obat sendiri; kontrol tekanan darah.'],
 bahaya: ['Penglihatan kabur, nyeri mata hebat, atau silau.', 'Perdarahan terjadi setelah benturan keras di mata.', 'Perdarahan sering berulang atau ada perdarahan di tempat lain (gusi, memar mudah).'],
 kontrol: 'Kontrol bila tidak hilang dalam 3 minggu atau sering berulang.',
 tb: ['Berapa lama bercak merah ini biasanya hilang?'],
 src: ['AAO Subconjunctival hemorrhage'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Keratitis & ulkus kornea': {
 apa: [
  'Keratitis adalah radang atau infeksi pada bagian bening mata (kornea). Bila terbentuk luka (ulkus), penglihatan bisa terancam.',
  'Risiko tertinggi pada pemakai lensa kontak dan setelah mata terkena tanaman atau tanah.'
 ],
 obat: [
  'Pakai obat tetes mata sesuai jadwal yang ketat, kadang setiap jam termasuk malam hari pada awalnya. Jangan terlewat.',
  'Jangan memakai obat tetes steroid atau obat lain tanpa resep dokter mata.'
 ],
 rumah: ['Jangan memakai lensa kontak sampai dokter mata mengizinkan. Bawa lensa dan wadahnya saat kontrol.', 'Jangan mengucek mata.'],
 bahaya: ['Penglihatan makin kabur, nyeri makin hebat, atau bercak putih di mata membesar.'],
 kontrol: 'Kontrol ke dokter mata keesokan harinya atau sesuai jadwal (sering setiap hari pada awalnya).',
 tb: ['Seberapa sering obat tetes harus dipakai?'],
 src: ['AAO Bacterial Keratitis PPP 2023'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Otitis media supuratif kronik (OMSK)': {
 apa: [
  'Congek (OMSK) adalah infeksi telinga tengah menahun dengan gendang telinga berlubang, sehingga cairan atau nanah keluar berulang dari telinga dan pendengaran menurun.'
 ],
 obat: ['Pakai tetes telinga sesuai petunjuk setelah liang telinga dibersihkan. Bersihkan cairan dengan kapas atau tisu yang digulung, bukan cotton bud yang didorong ke dalam.'],
 rumah: ['Jaga telinga tetap kering: sumbat dengan kapas berolesi vaselin saat mandi, jangan berenang.', 'Jangan memasukkan minyak, ramuan, atau benda ke telinga.'],
 bahaya: ['Bengkak, merah, dan nyeri di belakang telinga.', 'Wajah mencong, pusing berputar hebat, sakit kepala hebat, leher kaku, demam tinggi, atau kejang.'],
 kontrol: 'Kontrol ke dokter THT sesuai jadwal; banyak kasus memerlukan operasi untuk menutup gendang telinga.',
 tb: ['Bagaimana menjaga telinga tetap kering saat mandi?'],
 src: ['WHO Chronic suppurative otitis media 2004', 'NICE CKS'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Mastoiditis akut': {
 apa: [
  'Mastoiditis adalah infeksi tulang di belakang telinga, biasanya komplikasi infeksi telinga tengah. Bagian belakang telinga bengkak, merah, nyeri, dan daun telinga bisa terdorong ke depan.',
  'Perlu antibiotik lewat infus dan kadang operasi.'
 ],
 rawat: ['Pasien dirawat, mendapat antibiotik infus, dan mungkin CT scan. Dokter THT menilai perlu tindakan pengeluaran nanah.'],
 bahaya: ['Sakit kepala hebat, leher kaku, kejang, mengantuk, wajah mencong, atau pusing berputar.'],
 kontrol: 'Kontrol ke dokter THT sesuai jadwal, termasuk tes pendengaran.',
 tb: ['Tanda apa yang perlu segera dilaporkan?'],
 src: ['MSD Manual Mastoiditis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Perforasi membran timpani traumatik': {
 apa: [
  'Gendang telinga robek karena tamparan, ledakan, cotton bud, atau menyelam. Pendengaran bisa berkurang dan telinga berdenging.',
  'Sebagian besar robekan kecil menutup sendiri dalam beberapa minggu sampai 2–3 bulan.'
 ],
 obat: ['Obat nyeri bila perlu. Jangan memakai tetes telinga kecuali diresepkan dokter.'],
 rumah: ['Jaga telinga KERING: sumbat dengan kapas berolesi vaselin saat mandi, jangan berenang.', 'Jangan membuang ingus terlalu keras.', 'Jangan memasukkan apa pun ke telinga.'],
 bahaya: ['Pusing berputar hebat, mual muntah, atau pendengaran turun drastis.', 'Keluar nanah, demam, atau nyeri bertambah.', 'Wajah mencong.'],
 kontrol: 'Kontrol ke dokter THT dalam 4–8 minggu, atau lebih cepat bila ada keluhan, untuk memastikan gendang telinga menutup dan memeriksa pendengaran.',
 tb: ['Bagaimana menjaga telinga tetap kering?'],
 src: ['MSD Manual Traumatic perforation of the tympanic membrane'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Bila akibat kekerasan, pertimbangkan visum (kartu forensik).'
},

'Fraktur hidung & hematoma septum': {
 apa: [
  'Tulang hidung patah karena benturan. Hidung bengkak dan bisa bengkok.',
  'Bila bengkok, hidung biasanya diluruskan oleh dokter THT setelah bengkak berkurang, dalam 1–2 minggu.',
  'Kumpulan darah di sekat hidung (hematoma septum) harus segera dikeluarkan supaya tulang rawan tidak rusak.'
 ],
 obat: ['Obat nyeri sesuai takaran.'],
 rumah: ['Kompres dingin 15–20 menit beberapa kali sehari.', 'Tidur dengan kepala lebih tinggi.', 'Jangan membuang ingus keras dan hindari olahraga kontak beberapa minggu.'],
 bahaya: ['Mimisan yang tidak berhenti.', 'Hidung tersumbat makin berat, nyeri bertambah, atau demam (curiga hematoma atau abses sekat hidung).', 'Keluar cairan bening dari hidung.'],
 kontrol: 'Kontrol ke dokter THT dalam 5–7 hari setelah bengkak berkurang, untuk menilai perlu diluruskan.',
 tb: ['Kapan harus kontrol ke dokter THT?'],
 src: ['ENT UK Nasal fracture guidance'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hematoma epidural': {
 apa: [
  'Ada perdarahan di antara tulang tengkorak dan selaput otak, biasanya setelah benturan kepala. Darah yang menumpuk bisa menekan otak dengan cepat.',
  'Sering perlu operasi segera untuk mengeluarkan darah. Bila ditangani cepat, banyak pasien pulih baik.'
 ],
 rawat: [
  'Pasien disiapkan untuk operasi oleh dokter bedah saraf, atau diawasi sangat ketat bila perdarahannya kecil.',
  'Perawat memeriksa kesadaran, pupil, dan kekuatan anggota gerak berulang kali.',
  'Tolong segera panggil perawat bila pasien makin mengantuk, muntah, gelisah, atau bicaranya berubah.'
 ],
 bahaya: ['Setelah pulang: sakit kepala makin hebat, muntah, kejang, mengantuk, lemah sebelah, atau perubahan perilaku.'],
 kontrol: 'Kontrol ke dokter bedah saraf sesuai jadwal.',
 tb: ['Tanda apa yang perlu segera dilaporkan?'],
 src: ['Brain Trauma Foundation Surgical Management 2006'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hematoma subdural (akut & kronik)': {
 apa: [
  'Ada perdarahan di bawah selaput otak. Jenis akut terjadi setelah benturan keras. Jenis kronik sering pada lansia atau peminum obat pengencer darah, bisa muncul berminggu-minggu setelah benturan ringan yang terlupakan, dengan gejala sakit kepala, pikun mendadak, atau lemah sebelah.'
 ],
 rawat: [
  'Dokter bedah saraf menentukan perlu operasi atau diawasi.',
  'Obat pengencer darah biasanya dihentikan atau efeknya dibalik.',
  'Tolong segera laporkan bila pasien makin mengantuk, bingung, kejang, atau kelemahan bertambah.'
 ],
 obat: ['Jangan memulai lagi obat pengencer darah sebelum diizinkan dokter.'],
 cegah: ['Lansia: cegah jatuh dengan lantai tidak licin, penerangan cukup, dan alas kaki yang aman.'],
 bahaya: ['Sakit kepala bertambah, bingung, mengantuk, kejang, atau lemah sebelah setelah pulang.'],
 kontrol: 'Kontrol ke dokter bedah saraf sesuai jadwal, kadang dengan CT ulang.',
 tb: ['Kapan obat pengencer darah boleh diminum lagi?'],
 src: ['NICE NG232 Head injury', 'BNS/SBNS cSDH guidance'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Fraktur basis kranii': {
 apa: [
  'Ada retak di dasar tengkorak setelah benturan kepala. Tandanya bisa memar di sekitar mata atau di belakang telinga, atau keluar cairan bening dari hidung atau telinga.',
  'Sebagian besar tidak perlu operasi, tetapi perlu diawasi karena risiko infeksi selaput otak dan perdarahan.'
 ],
 rawat: ['Pasien diawasi, mungkin mendapat CT scan. Kepala ditinggikan.'],
 rumah: ['JANGAN membuang ingus keras, bersin dengan mulut tertutup, atau mengorek hidung dan telinga.', 'Jangan memasukkan apa pun ke hidung atau telinga.'],
 bahaya: ['Demam, sakit kepala hebat, leher kaku, atau mengantuk.', 'Cairan bening dari hidung atau telinga bertambah atau menetap.', 'Muntah, kejang, wajah mencong, atau pendengaran turun.'],
 kontrol: 'Kontrol ke dokter bedah saraf atau THT sesuai jadwal.',
 tb: ['Apa yang tidak boleh dilakukan dengan hidung?'],
 src: ['NICE NG232', 'MSD Manual Skull fractures'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'HNP lumbal & sindrom radikular': {
 apa: [
  'Saraf kejepit di pinggang (HNP) terjadi bila bantalan tulang belakang menonjol dan menekan saraf. Nyeri pinggang menjalar ke bokong dan tungkai, kadang kesemutan.',
  'Sebagian besar membaik dalam 6–12 minggu tanpa operasi.'
 ],
 obat: ['Minum obat nyeri sesuai takaran. Obat nyeri saraf bila diresepkan bisa membuat mengantuk.'],
 rumah: [
  'Tetap bergerak dan beraktivitas ringan sebisanya. Tirah baring lama justru memperlambat pemulihan.',
  'Kompres hangat atau dingin sesuai mana yang lebih nyaman.',
  'Hindari mengangkat berat dan membungkuk sambil memutar badan. Angkat barang dengan menekuk lutut.'
 ],
 cegah: ['Latihan penguatan otot perut dan punggung setelah nyeri berkurang. Jaga berat badan.'],
 bahaya: [
  'Baal di sekitar dubur atau kelamin (area yang menyentuh sadel), tidak bisa menahan atau mengeluarkan kencing atau BAB: segera ke IGD.',
  'Kelemahan tungkai yang bertambah.',
  'Nyeri disertai demam, berat badan turun, atau riwayat kanker.'
 ],
 kontrol: 'Kontrol bila tidak membaik dalam 4–6 minggu atau nyeri sangat berat.',
 tb: ['Sebutkan tanda bahaya saraf terjepit berat yang harus segera ke IGD.'],
 src: ['NICE NG59 Low back pain and sciatica 2016/2020'],
 vb: '',
 cat: 'Tanda sindrom kauda ekuina: saran umum dari NICE; belum dicocokkan ke sumber pasien.'
},

'Cluster headache': {
 apa: [
  'Sakit kepala klaster sangat hebat di sekitar satu mata, disertai mata merah berair dan hidung tersumbat di sisi yang sama. Serangan 15 menit sampai 3 jam, bisa beberapa kali sehari selama beberapa minggu.',
  'Bukan tanda tumor, tetapi perlu ditangani dokter saraf.'
 ],
 obat: ['Saat serangan, oksigen murni lewat masker 15 menit sering menolong. Obat pencegah mungkin diberikan untuk masa serangan.', 'Obat sakit kepala biasa umumnya kurang menolong.'],
 rumah: ['Hindari alkohol dan rokok selama masa serangan karena bisa memicu.', 'Catat waktu dan lama serangan.'],
 bahaya: ['Sakit kepala berbeda dari biasanya: disertai lemah sebelah, bicara pelo, demam dan leher kaku, atau penglihatan hilang.'],
 kontrol: 'Kontrol ke dokter saraf untuk pengobatan pencegahan.',
 tb: ['Apa yang sebaiknya dihindari selama masa serangan?'],
 src: ['EAN Cluster headache 2023', 'NICE CG150'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Neuritis vestibularis': {
 apa: [
  'Neuritis vestibularis adalah radang saraf keseimbangan di telinga dalam, sering setelah infeksi virus. Rasa berputar hebat berlangsung terus selama beberapa hari, dengan mual dan muntah, tanpa gangguan pendengaran.',
  'Keluhan berat biasanya membaik dalam beberapa hari; rasa goyang bisa bertahan beberapa minggu.'
 ],
 obat: ['Obat antimual atau antipusing hanya 1–3 hari pertama. Dipakai lama justru memperlambat pemulihan. Steroid diberikan bila dokter meresepkan.'],
 rumah: ['Mulai bergerak dan berjalan sedini mungkin dengan aman. Latihan gerakan kepala dan mata yang diajarkan mempercepat pemulihan.', 'Jangan menyetir sampai pusing hilang.'],
 bahaya: ['Bicara pelo, wajah mencong, lemah sebelah, pandangan ganda, sulit menelan.', 'Tidak bisa berdiri atau berjalan sama sekali.', 'Pendengaran tiba-tiba hilang atau sakit kepala hebat.'],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu.',
 tb: ['Mengapa obat antipusing tidak boleh diminum lama?'],
 src: ['MSD Manual Vestibular neuronitis', 'NICE CKS Vertigo'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Epilepsi & kejang pertama tanpa provokasi (dewasa)': {
 apa: [
  'Kejang terjadi karena aliran listrik di otak terganggu sementara. Kejang pertama tanpa pemicu jelas belum tentu epilepsi; dokter saraf akan memeriksa lebih lanjut (EEG, MRI).'
 ],
 obat: ['Bila diberi obat antikejang, minum setiap hari tepat waktu. Jangan melewatkan dosis atau berhenti sendiri.'],
 rumah: [
  'Pertolongan bila kejang: catat jam, baringkan di tempat aman, lindungi kepala, JANGAN memasukkan apa pun ke mulut, miringkan setelah kejang berhenti.',
  'Tidur cukup, hindari alkohol berlebih.',
  'Mandi pakai pancuran atau gayung, jangan berendam atau berenang sendirian. Hati-hati memasak dan bekerja di ketinggian.',
  'JANGAN menyetir kendaraan sampai diizinkan dokter.'
 ],
 bahaya: ['Kejang lebih dari 5 menit.', 'Kejang berulang sebelum sadar penuh, atau 3 kali atau lebih dalam 24 jam.', 'Tidak pulih seperti biasa atau cedera.'],
 kontrol: 'Kontrol ke dokter saraf sesuai jadwal (sebaiknya dalam 2 minggu setelah kejang pertama).',
 tb: ['Apa yang dilakukan keluarga bila pasien kejang?', 'Kegiatan apa yang perlu dihindari?'],
 src: ['NHS: Epilepsy (diakses 28 Des 2026)', 'NICE NG217 Epilepsies 2022'],
 vb: 'obat,rumah,bahaya',
 cat: 'Kriteria 999, keselamatan (pancuran, menyetir), kepatuhan obat dari NHS. Kontrol dalam 2 minggu dari NICE NG217 (belum dicocokkan ulang).'
},

'Carpal tunnel syndrome': {
 apa: [
  'Saraf di pergelangan tangan terjepit sehingga jari jempol, telunjuk, dan tengah kesemutan, baal, atau nyeri, terutama malam hari. Lama-lama genggaman bisa melemah.',
  'Sering pada pekerjaan yang banyak menekuk pergelangan, kehamilan, diabetes, atau gangguan tiroid.'
 ],
 obat: ['Obat nyeri bila perlu. Suntikan steroid atau operasi kecil dipertimbangkan bila tidak membaik.'],
 rumah: ['Pakai bidai pergelangan tangan dengan posisi lurus saat tidur malam, selama beberapa minggu.', 'Istirahatkan tangan dari gerakan berulang, sering regangkan pergelangan.'],
 bahaya: ['Otot di pangkal jempol mengecil atau tangan makin lemah.', 'Baal yang menetap sepanjang hari.'],
 kontrol: 'Kontrol bila tidak membaik setelah 6–8 minggu memakai bidai.',
 tb: ['Kapan bidai dipakai?'],
 src: ['AAOS CTS CPG 2024', 'NICE CKS'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Serangan panik & gangguan panik': {
 apa: [
  'Serangan panik adalah rasa takut mendadak yang sangat kuat, disertai jantung berdebar, sesak, gemetar, keringat, pusing, atau rasa akan mati. Serangan biasanya mereda dalam 10–30 menit.',
  'Pemeriksaan hari ini tidak menemukan penyakit jantung atau paru yang berbahaya. Gejalanya nyata, tetapi tidak membahayakan nyawa.',
  'Gangguan panik bisa diobati dengan konseling (terapi perilaku kognitif) dan, bila perlu, obat.'
 ],
 obat: ['Bila diberi obat penenang, pakai hanya sesuai petunjuk dan jangka pendek karena bisa menimbulkan ketergantungan. Obat pencegah jangka panjang dari psikiater diminum setiap hari.'],
 rumah: [
  'Saat serangan: duduk, ingatkan diri bahwa ini serangan panik dan akan berlalu.',
  'Napas perlahan: tarik napas lewat hidung 4 hitungan, tahan sebentar, hembuskan lewat mulut 6 hitungan. Ulangi beberapa menit.',
  'Kurangi kopi, minuman energi, rokok, dan alkohol. Olahraga teratur dan tidur cukup.'
 ],
 bahaya: ['Nyeri dada yang berbeda dari biasanya, terutama saat aktivitas, atau pingsan.', 'Pikiran untuk menyakiti diri sendiri.'],
 kontrol: 'Kontrol ke dokter atau psikiater/psikolog untuk pengobatan jangka panjang.',
 tb: ['Coba praktikkan cara bernapas perlahan saat panik.'],
 src: ['NICE CG113 Anxiety & panic disorder', 'WHO mhGAP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Episode manik (gangguan afektif bipolar)': {
 apa: [
  'Episode manik adalah masa ketika suasana hati sangat meningkat atau mudah marah, sangat bersemangat, sedikit tidur, banyak bicara, banyak rencana, dan bisa melakukan hal berisiko. Ini bagian dari gangguan bipolar.',
  'Bipolar adalah gangguan otak yang bisa dikendalikan dengan obat dan pendampingan.'
 ],
 obat: ['Minum obat penstabil suasana hati setiap hari sesuai resep, walau sudah merasa baik. Jangan berhenti sendiri karena bisa kambuh.', 'Bila minum litium, periksa darah sesuai jadwal dan minum air cukup.'],
 rumah: ['Jaga jadwal tidur teratur. Hindari alkohol dan narkoba.', 'Keluarga sebaiknya menyimpan uang, kartu kredit, dan kunci kendaraan sementara bila pasien sulit mengendalikan diri.'],
 bahaya: ['Tidak tidur beberapa hari, sangat gelisah, agresif, atau mendengar suara-suara.', 'Bicara ingin mati atau menyakiti diri.', 'Muntah, diare, gemetar hebat, atau bingung saat minum litium.'],
 kontrol: 'Kontrol ke psikiater sesuai jadwal.',
 tb: ['Apa yang terjadi bila obat dihentikan sendiri?'],
 src: ['NICE CG185 Bipolar disorder', 'WHO mhGAP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Gangguan psikotik akut & skizofrenia (eksaserbasi)': {
 apa: [
  'Psikosis adalah keadaan ketika seseorang sulit membedakan yang nyata dan tidak, misalnya mendengar suara yang tidak ada atau yakin pada hal yang tidak benar. Ini gangguan otak yang bisa diobati, bukan karena guna-guna atau kelemahan iman.'
 ],
 obat: ['Minum obat antipsikotik setiap hari sesuai resep. Kekambuhan paling sering terjadi karena obat dihentikan.', 'Efek samping seperti kaku atau gelisah bisa diatasi; sampaikan ke dokter, jangan hentikan sendiri.'],
 rumah: ['Ciptakan suasana tenang di rumah. Bicara dengan kalimat pendek dan jelas, tidak membantah keyakinan pasien dengan keras.', 'Jauhkan benda tajam dan obat-obatan bila pasien sangat gelisah.', 'Hindari alkohol dan narkoba.'],
 bahaya: ['Pasien mengancam atau mencoba menyakiti diri sendiri atau orang lain.', 'Tidak mau makan dan minum, atau kaku, demam tinggi, dan bingung setelah minum obat.'],
 kontrol: 'Kontrol ke psikiater sesuai jadwal dan ambil obat rutin.',
 tb: ['Apa penyebab tersering kekambuhan?'],
 src: ['NICE CG178 Psychosis and schizophrenia', 'WHO mhGAP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Demam + kaku + bingung = curiga NMS.'
},

'Gangguan depresi': {
 apa: [
  'Depresi adalah gangguan kesehatan yang membuat sedih atau hampa hampir setiap hari, kehilangan minat, mudah lelah, sulit tidur atau tidur berlebihan, sulit konsentrasi, merasa tidak berharga, kadang sampai ingin mati.',
  'Depresi bukan kelemahan atau kurang bersyukur. Depresi bisa diobati dengan konseling dan obat.'
 ],
 obat: ['Bila diberi obat antidepresan, minum setiap hari. Efeknya baru terasa setelah 2–4 minggu. Jangan berhenti mendadak; bicarakan dengan dokter.'],
 rumah: ['Jaga rutinitas: tidur, makan, dan bergerak atau berjalan setiap hari.', 'Bicarakan perasaan dengan orang yang dipercaya. Kurangi alkohol.'],
 bahaya: ['Pikiran ingin mati atau menyakiti diri, membuat rencana, atau berpamitan: segera ke IGD atau hubungi 119.'],
 kontrol: 'Kontrol ke dokter atau psikiater dalam 1–2 minggu setelah mulai obat.',
 tb: ['Berapa lama obat antidepresan mulai terasa efeknya?', 'Siapa yang dihubungi bila muncul pikiran menyakiti diri?'],
 src: ['NICE NG222 Depression in adults 2022', 'WHO mhGAP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Perikarditis akut': {
 apa: [
  'Perikarditis adalah radang selaput pembungkus jantung, sering setelah infeksi virus. Nyeri dada tajam, makin sakit saat menarik napas atau berbaring, dan berkurang saat duduk condong ke depan.',
  'Sebagian besar sembuh dalam beberapa minggu dengan obat anti radang.'
 ],
 obat: ['Minum obat anti radang dan kolkisin sesuai jadwal dan lama yang ditulis (kolkisin biasanya 3 bulan) untuk mencegah kambuh. Minum obat lambung bila diresepkan.'],
 rumah: ['Hindari olahraga berat sampai gejala hilang dan dokter mengizinkan (pada atlet biasanya paling sedikit 3 bulan).'],
 bahaya: ['Sesak bertambah, pusing, pingsan, atau berdebar.', 'Demam tinggi atau nyeri dada makin berat.'],
 kontrol: 'Kontrol ke dokter dalam 1–2 minggu untuk menilai respons pengobatan.',
 tb: ['Sampai kapan olahraga berat harus dihindari?'],
 src: ['ESC Pericardial Diseases Guidelines 2015/2025'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hipertensi derajat 1–2 (tanpa krisis)': {
 apa: [
  'Darah tinggi sering tanpa gejala, tetapi lama-lama merusak jantung, otak, ginjal, dan mata. Karena itu disebut "pembunuh diam-diam".',
  'Darah tinggi umumnya tidak sembuh, tetapi bisa dikendalikan dengan gaya hidup dan obat.'
 ],
 obat: ['Minum obat setiap hari pada jam yang sama, walau tidak pusing dan merasa sehat. Jangan berhenti sendiri.'],
 rumah: ['Kurangi garam dan makanan asin atau kemasan.', 'Ukur tekanan darah di rumah bila punya alat, dan catat.'],
 cegah: ['Olahraga paling tidak 150 menit seminggu, turunkan berat badan bila berlebih, berhenti merokok, batasi alkohol dan kopi.'],
 bahaya: ['Nyeri dada, sesak, sakit kepala hebat, pandangan kabur, wajah mencong, lemah sebelah, atau bicara pelo.'],
 kontrol: 'Kontrol ke Puskesmas atau dokter keluarga dalam 1–4 minggu, lalu rutin.',
 tb: ['Mengapa obat tetap diminum walau tidak pusing?'],
 src: ['NHS: High blood pressure (diakses 28 Des 2026)', 'ESC 2024 Hypertension'],
 vb: 'apa,cegah,bahaya',
 cat: 'Gaya hidup & gejala darurat dari NHS. Interval kontrol belum dicocokkan.'
},

'Tromboflebitis superfisial': {
 apa: [
  'Tromboflebitis adalah radang dan bekuan pada pembuluh vena di bawah kulit. Teraba seperti tali keras, merah, dan nyeri, sering di tungkai dengan varises atau di lengan bekas infus.',
  'Umumnya tidak berbahaya dan membaik dalam 1–2 minggu.'
 ],
 obat: ['Obat anti nyeri dan radang sesuai resep. Bila bekuannya panjang atau dekat pangkal paha, dokter mungkin memberi pengencer darah.'],
 rumah: ['Kompres hangat 15–20 menit beberapa kali sehari.', 'Angkat tungkai saat istirahat. Tetap berjalan seperti biasa.', 'Stoking kompresi bila dianjurkan.'],
 bahaya: ['Seluruh betis atau tungkai bengkak dan nyeri.', 'Sesak napas mendadak atau nyeri dada.', 'Merah meluas dengan demam.'],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu atau merah menjalar ke atas.',
 tb: ['Tanda apa yang menunjukkan bekuan masuk ke vena dalam atau paru?'],
 src: ['ACCP Antithrombotic Therapy 2016/2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Hipertiroid (tirotoksikosis tanpa krisis)': {
 apa: [
  'Hipertiroid adalah kelenjar gondok (tiroid) yang terlalu aktif sehingga tubuh bekerja terlalu cepat: berdebar, gemetar, berkeringat, berat badan turun walau makan banyak, sulit tidur, dan mudah emosi.'
 ],
 obat: [
  'Minum obat tiroid setiap hari sesuai resep. Obat pelambat jantung membantu gejala berdebar.',
  'Bila muncul demam dengan sakit tenggorokan atau sariawan saat minum obat tiroid, hentikan dan segera periksa darah.'
 ],
 rumah: ['Hindari kopi dan minuman berenergi. Berhenti merokok, terutama bila mata menonjol.'],
 bahaya: ['Berdebar sangat cepat, demam tinggi, gelisah, bingung, atau sesak.', 'Demam dengan sakit tenggorokan saat minum obat.', 'Mata nyeri, merah, atau penglihatan menurun.'],
 kontrol: 'Kontrol ke dokter penyakit dalam setiap 4–6 minggu awal untuk cek hormon tiroid.',
 tb: ['Apa yang dilakukan bila demam dan sakit tenggorokan saat minum obat tiroid?'],
 src: ['ATA Hyperthyroidism Guidelines 2016'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Diabetes melitus tipe 2 (hiperglikemia tanpa krisis)': {
 apa: [
  'Diabetes (kencing manis) adalah keadaan ketika gula darah tinggi karena tubuh kurang mampu memakai insulin. Bila tidak dikendalikan, lama-lama merusak mata, ginjal, saraf, jantung, dan kaki.',
  'Diabetes tidak sembuh total, tetapi bisa dikendalikan sehingga hidup sehat dan produktif.'
 ],
 obat: ['Minum obat atau suntik insulin sesuai resep, tepat waktu, bersama atau sesuai jadwal makan. Jangan berhenti sendiri.', 'Kenali tanda gula rendah (gemetar, keringat dingin, lapar, berdebar) dan atasi dengan minuman manis.'],
 rumah: ['Atur makan: porsi teratur, kurangi gula, nasi putih berlebih, dan minuman manis; perbanyak sayur.', 'Bergerak atau olahraga 30 menit, 5 hari seminggu.', 'Periksa kaki setiap hari: luka, lecet, atau kulit pecah. Pakai alas kaki.'],
 cegah: ['Berhenti merokok, jaga berat badan, kendalikan tekanan darah dan kolesterol. Periksa mata dan ginjal tiap tahun.'],
 bahaya: ['Sangat haus, sering kencing, lemas, muntah, napas cepat, atau mengantuk.', 'Gula rendah yang tidak membaik dengan minuman manis, atau tidak sadar.', 'Luka di kaki yang bernanah, menghitam, atau berbau.'],
 kontrol: 'Kontrol ke Puskesmas atau dokter keluarga dalam 1–2 minggu, lalu rutin setiap bulan (Prolanis).',
 tb: ['Apa tanda gula rendah dan apa yang dilakukan?', 'Mengapa kaki harus diperiksa setiap hari?'],
 src: ['ADA Standards of Care 2026', 'PERKENI 2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Dislipidemia': {
 apa: ['Kolesterol atau lemak darah tinggi tidak terasa, tetapi menumpuk di pembuluh darah dan meningkatkan risiko serangan jantung dan stroke.'],
 obat: ['Minum obat penurun kolesterol (statin) setiap hari sesuai resep, biasanya jangka panjang. Laporkan bila nyeri otot hebat atau kencing gelap.'],
 rumah: ['Kurangi gorengan, santan kental, jeroan, dan makanan berlemak. Perbanyak sayur, buah, ikan, dan kacang.', 'Olahraga teratur dan jaga berat badan.'],
 cegah: ['Berhenti merokok dan kendalikan tekanan darah serta gula darah.'],
 bahaya: ['Nyeri otot hebat dan lemas dengan kencing berwarna gelap saat minum statin.', 'Nyeri dada atau tanda stroke.'],
 kontrol: 'Periksa lemak darah ulang 6–12 minggu setelah mulai obat, lalu rutin.',
 tb: ['Makanan apa yang perlu dikurangi?'],
 src: ['ESC/EAS Dyslipidaemia 2019/2025', 'PERKI 2022'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Malnutrisi energi-protein / gizi buruk anak': {
 apa: ['Gizi buruk berarti anak sangat kekurangan zat gizi sehingga sangat kurus atau bengkak, mudah sakit, dan tumbuh kembangnya terhambat. Gizi buruk bisa diperbaiki dengan perawatan dan makanan khusus.'],
 rawat: ['Anak dengan komplikasi dirawat: dihangatkan, dicegah gula rendah, diberi susu khusus sedikit-sedikit tapi sering, antibiotik, dan vitamin.', 'Ibu dilibatkan dalam pemberian makan dan diajari menyiapkan makanan bergizi.'],
 rumah: ['Ikuti program makanan terapeutik dari Puskesmas. Beri makan sering (5–8 kali sehari) sesuai anjuran.', 'Teruskan ASI. Jaga anak tetap hangat dan bersih.', 'Timbang berat badan rutin.'],
 cegah: ['ASI eksklusif 6 bulan, MPASI bergizi, imunisasi lengkap, obat cacing, dan pantau di Posyandu setiap bulan.'],
 bahaya: ['Anak tidak mau makan atau minum, muntah terus, diare, sangat lemas, kejang, kedinginan, atau sesak.'],
 kontrol: 'Kontrol ke Puskesmas atau Pos Gizi setiap minggu sesuai jadwal program.',
 tb: ['Berapa kali sehari anak diberi makan?'],
 src: ['WHO Guideline Wasting 2023', 'Kemenkes Pedoman Pencegahan & Tatalaksana Gizi Buruk 2020'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Osteoartritis': {
 apa: ['Pengapuran sendi (osteoartritis) adalah ausnya tulang rawan sendi, sering di lutut, pinggul, dan tangan. Nyeri saat bergerak dan kaku sebentar setelah istirahat.', 'Tidak bisa sembuh total, tetapi nyeri dan fungsi bisa diperbaiki.'],
 obat: ['Obat nyeri sesuai resep; gel anti nyeri untuk lutut. Hindari minum obat nyeri jangka panjang tanpa kontrol.'],
 rumah: ['Tetap bergerak dan latihan penguatan otot paha sesuai kemampuan. Olahraga ringan seperti jalan, bersepeda statis, berenang.', 'Turunkan berat badan bila berlebih.', 'Kompres hangat untuk kaku, dingin untuk bengkak.', 'Pakai tongkat di sisi yang sehat bila perlu.'],
 bahaya: ['Sendi tiba-tiba sangat bengkak, merah, panas, dan demam.', 'Tidak bisa menapak sama sekali setelah jatuh.'],
 kontrol: 'Kontrol ke dokter atau fisioterapi sesuai jadwal.',
 tb: ['Mengapa tetap perlu bergerak walau sendi nyeri?'],
 src: ['NICE NG226 Osteoarthritis 2022', 'OARSI 2019'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Osteomielitis': {
 apa: ['Osteomielitis adalah infeksi tulang. Pengobatannya antibiotik dalam waktu lama (berminggu-minggu) dan kadang operasi untuk membersihkan tulang.'],
 rawat: ['Pasien dirawat untuk antibiotik infus, pemeriksaan, dan mungkin operasi.'],
 obat: ['Setelah pulang, minum antibiotik sampai habis sesuai jadwal, walau sudah tidak nyeri. Berhenti terlalu cepat bisa membuat infeksi kambuh.'],
 bahaya: ['Demam kembali, nyeri, bengkak, atau keluar nanah dari kulit.'],
 kontrol: 'Kontrol ke dokter ortopedi atau anak sesuai jadwal, termasuk cek darah.',
 tb: ['Mengapa antibiotik harus diminum lama sampai habis?'],
 src: ['IDSA Vertebral/Pediatric osteomyelitis guidelines'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Ruptur ligamen lutut (ACL/MCL) & cedera meniskus': {
 apa: ['Ada cedera pada urat penguat lutut (ligamen) atau bantalan lutut (meniskus), biasanya saat memutar badan atau mendarat dari lompatan. Lutut bengkak, nyeri, dan terasa goyang atau terkunci.'],
 obat: ['Obat nyeri sesuai takaran.'],
 rumah: ['Istirahatkan lutut, kompres es 15–20 menit tiap 2–3 jam, balut elastis, dan angkat tungkai pada 2–3 hari pertama.', 'Pakai kruk atau penyangga lutut sesuai petunjuk.', 'Latihan menggerakkan lutut dan mengencangkan otot paha setelah nyeri berkurang.'],
 bahaya: ['Kaki baal, dingin, atau kebiruan.', 'Betis bengkak dan nyeri.', 'Lutut terkunci tidak bisa diluruskan.'],
 kontrol: 'Kontrol ke dokter ortopedi dalam 1–2 minggu untuk pemeriksaan ulang setelah bengkak berkurang (kadang MRI).',
 tb: ['Apa yang dilakukan 2–3 hari pertama?'],
 src: ['AAOS ACL CPG 2022', 'NHS: Knee ligament damage'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Ulkus tungkai (vena/stasis)': {
 apa: ['Luka di tungkai bawah yang lama sembuh ini terjadi karena darah di pembuluh vena kaki tidak lancar kembali ke jantung, sehingga kaki bengkak dan kulit rusak.', 'Kunci penyembuhan adalah pembalutan tekan (kompresi) dan mengangkat kaki.'],
 obat: ['Bila diberi antibiotik untuk infeksi, minum sampai habis.'],
 rumah: ['Pakai pembalut atau stoking kompresi sesuai petunjuk petugas.', 'Angkat kaki lebih tinggi dari jantung saat duduk atau berbaring, beberapa kali sehari.', 'Berjalan teratur; hindari berdiri atau duduk lama.', 'Ganti balutan luka sesuai jadwal; jaga kulit sekitar tetap lembap dengan pelembap.'],
 bahaya: ['Kemerahan menyebar, demam, nyeri bertambah, atau luka berbau busuk.', 'Kaki dingin, pucat, atau nyeri saat berjalan (curiga gangguan arteri; kompresi mungkin tidak aman).'],
 kontrol: 'Kontrol perawatan luka sesuai jadwal (biasanya 1–2 kali seminggu).',
 tb: ['Bagaimana posisi kaki saat istirahat?'],
 src: ['NICE CKS Leg ulcer - venous', 'SIGN 120'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Kompresi perlu ABPI bila ada curiga PAD.'
},

'Otitis media serosa (efusi)': {
 apa: ['Ada cairan di belakang gendang telinga tanpa infeksi aktif, sering setelah pilek atau infeksi telinga. Pendengaran bisa berkurang, tetapi biasanya tidak nyeri.', 'Sebagian besar cairan hilang sendiri dalam 3 bulan.'],
 obat: ['Antibiotik, obat pilek, dan antihistamin tidak membantu.'],
 rumah: ['Bicara dengan anak berhadapan dan jelas. Beri tahu guru agar anak duduk di depan kelas.', 'Jauhkan anak dari asap rokok.'],
 bahaya: ['Telinga nyeri, demam, atau keluar cairan.', 'Anak terlambat bicara.'],
 kontrol: 'Kontrol ke dokter THT dalam 3 bulan untuk memeriksa telinga dan pendengaran.',
 tb: ['Mengapa tidak diberi antibiotik?'],
 src: ['AAO-HNS Otitis Media with Effusion 2016', 'NICE NG233'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Laringitis akut': {
 apa: ['Radang pita suara, biasanya karena virus atau terlalu banyak bicara atau berteriak. Suara serak atau hilang, kadang batuk kering.', 'Biasanya membaik dalam 1–2 minggu.'],
 obat: ['Parasetamol bila nyeri. Antibiotik tidak diperlukan.'],
 rumah: ['Istirahatkan suara, tetapi JANGAN berbisik (berbisik justru membebani pita suara).', 'Minum banyak air, hirup uap hangat.', 'Hindari rokok, alkohol, dan berteriak.'],
 bahaya: ['Sesak, napas berbunyi "ngik", sulit menelan sampai ngiler, atau demam tinggi.'],
 kontrol: 'Kontrol ke dokter THT bila serak lebih dari 3 minggu, terutama pada perokok.',
 tb: ['Mengapa sebaiknya tidak berbisik?'],
 src: ['NHS: Laryngitis', 'AAO-HNS Hoarseness 2018'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Prolaps rektum': {
 apa: ['Prolaps rektum adalah keluarnya bagian ujung usus besar melalui dubur, sering saat mengejan. Lebih sering pada lansia dan anak kecil dengan sembelit atau diare lama.'],
 rumah: ['Bila keluar, dorong masuk perlahan dengan jari yang dibungkus kain basah atau sarung tangan berpelumas, sambil berbaring.', 'Cegah sembelit: makan serat, minum cukup, dan jangan mengejan keras atau duduk lama di toilet.'],
 bahaya: ['Bagian yang keluar tidak bisa dimasukkan, berwarna gelap atau kehitaman, sangat nyeri, atau berdarah banyak.'],
 kontrol: 'Kontrol ke dokter bedah untuk menilai perlu operasi.',
 tb: ['Apa yang dilakukan bila keluar lagi dan tidak bisa masuk?'],
 src: ['ASCRS Rectal prolapse Guideline 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Divertikulitis': {
 apa: ['Divertikulitis adalah radang pada kantong-kantong kecil di dinding usus besar. Nyeri perut kiri bawah, demam, dan perubahan BAB.', 'Kasus ringan bisa dirawat di rumah.'],
 obat: ['Bila diberi antibiotik, minum sampai habis. Untuk nyeri pakai parasetamol; hindari obat seperti ibuprofen.'],
 rumah: ['Makan cair atau lunak beberapa hari pertama, lalu kembali ke makanan biasa bertahap.', 'Setelah sembuh, makan tinggi serat dan minum cukup.'],
 bahaya: ['Nyeri perut makin hebat, perut keras, demam tinggi, muntah, atau BAB berdarah banyak.', 'Tidak bisa minum.'],
 kontrol: 'Kontrol 2–3 hari lagi; setelah sembuh, pemeriksaan teropong usus mungkin dianjurkan.',
 tb: ['Tanda apa yang membuat Bapak/Ibu harus segera kembali?'],
 src: ['AGA Acute diverticulitis 2021', 'NICE NG147'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kolitis (kolitis ulseratif & kolitis berat)': {
 apa: ['Kolitis adalah radang usus besar. Gejalanya diare berdarah dan berlendir, mulas, ingin BAB terus, dan lemas.', 'Kolitis ulseratif adalah penyakit menahun yang bisa kambuh, tetapi bisa dikendalikan dengan obat.'],
 rawat: ['Pasien dengan kolitis berat dirawat untuk cairan, obat anti radang lewat infus, pencegah bekuan darah, dan pemantauan ketat.'],
 obat: ['Minum obat anti radang usus setiap hari sesuai resep, walau sudah membaik. Jangan berhenti sendiri.'],
 bahaya: ['BAB berdarah lebih dari 6 kali sehari, demam, berdebar, perut kembung keras, atau nyeri hebat.'],
 kontrol: 'Kontrol ke dokter penyakit dalam sesuai jadwal.',
 tb: ['Mengapa obat tetap diminum saat sudah membaik?'],
 src: ['ECCO UC Guidelines 2022', 'BSG IBD 2025'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Refluks gastroesofagus (GERD)': {
 apa: ['GERD adalah naiknya asam lambung ke kerongkongan. Rasa panas di dada atau ulu hati (heartburn), asam di mulut, sering setelah makan atau saat berbaring.'],
 obat: ['Obat lambung (misalnya omeprazol) diminum 30–60 menit sebelum makan pagi, setiap hari selama yang ditulis dokter.'],
 rumah: ['Makan porsi kecil, jangan langsung berbaring setelah makan; beri jarak 3 jam sebelum tidur.', 'Tinggikan kepala tempat tidur 15–20 cm.', 'Kurangi makanan berlemak, pedas, cokelat, kopi, soda, dan alkohol. Berhenti merokok. Turunkan berat badan.'],
 bahaya: ['Sulit atau sakit menelan, muntah darah, BAB hitam, atau berat badan turun.', 'Nyeri dada saat aktivitas atau dengan keringat dingin (bedakan dengan serangan jantung).'],
 kontrol: 'Kontrol setelah 4–8 minggu pengobatan.',
 tb: ['Kapan obat lambung diminum?'],
 src: ['ACG GERD Guideline 2022', 'NHS: Heartburn and acid reflux'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Fimosis & parafimosis': {
 apa: ['Fimosis adalah kulup yang sempit sehingga tidak bisa ditarik ke belakang. Pada bayi dan anak kecil ini normal dan biasanya longgar sendiri seiring usia.', 'Parafimosis adalah kulup yang tertarik ke belakang dan terjebak, ini gawat dan sudah ditangani.'],
 obat: ['Bila diberi salep steroid untuk fimosis, oleskan tipis di ujung kulup sesuai petunjuk selama beberapa minggu.'],
 rumah: ['JANGAN menarik kulup anak dengan paksa.', 'Bila kulup ditarik untuk dibersihkan, SELALU kembalikan ke depan.'],
 cegah: ['Sunat (sirkumsisi) dipertimbangkan bila sering infeksi atau sulit kencing.'],
 bahaya: ['Kulup tertarik ke belakang dan bengkak.', 'Kulup menggelembung saat kencing dengan pancaran sangat kecil, atau tidak bisa kencing.', 'Merah, bengkak, nanah, atau demam.'],
 kontrol: 'Kontrol untuk menilai hasil salep atau rencana sunat.',
 tb: ['Apa yang harus selalu dilakukan setelah kulup ditarik ke belakang?'],
 src: ['EAU Paediatric Urology Guidelines 2024'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'DRESS (reaksi obat dengan eosinofilia & gejala sistemik)': {
 apa: ['DRESS adalah reaksi obat yang berat: ruam luas, demam, wajah bengkak, kelenjar membesar, dan bisa mengenai hati, ginjal, atau organ lain. Biasanya muncul 2–8 minggu setelah mulai obat baru (misalnya obat kejang, alopurinol, antibiotik tertentu).'],
 rawat: ['Obat penyebab dihentikan. Pasien dirawat, mendapat obat anti radang (steroid) dan pemeriksaan fungsi organ.', 'Steroid biasanya diturunkan perlahan dalam beberapa minggu; jangan berhenti mendadak.'],
 cegah: ['Pasien TIDAK boleh minum obat penyebab lagi. Simpan kartu alergi obat dan sampaikan setiap berobat.'],
 bahaya: ['Demam atau ruam kambuh saat dosis steroid diturunkan.', 'Kuning, kencing sedikit, sesak.'],
 kontrol: 'Kontrol ke dokter kulit atau penyakit dalam sesuai jadwal, termasuk cek fungsi hati, ginjal, dan tiroid dalam beberapa bulan.',
 tb: ['Obat apa yang tidak boleh diminum lagi?'],
 src: ['RegiSCAR; BAD guidance', 'MSD Manual'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Eritroderma (dermatitis eksfoliatif)': {
 apa: ['Eritroderma adalah kulit merah dan bersisik hampir di seluruh tubuh. Bisa karena eksim, psoriasis, reaksi obat, atau penyakit lain. Tubuh mudah kehilangan cairan dan panas, dan mudah terinfeksi.'],
 rawat: ['Pasien dirawat untuk menjaga cairan dan suhu tubuh, pelembap seluruh tubuh, dan obat sesuai penyebab. Obat yang dicurigai dihentikan.'],
 rumah: ['Pakai pelembap berulang kali sehari.', 'Hindari obat baru tanpa resep.'],
 bahaya: ['Demam, menggigil, sesak, berdebar, atau kulit bernanah.'],
 kontrol: 'Kontrol ke dokter kulit sesuai jadwal.',
 tb: ['Mengapa pelembap penting?'],
 src: ['MSD Manual Exfoliative dermatitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Pemfigus vulgaris': {
 apa: ['Pemfigus adalah penyakit autoimun yang membuat lenting mudah pecah di kulit dan luka di mulut. Perlu pengobatan jangka panjang oleh dokter kulit.'],
 obat: ['Minum obat steroid dan obat penekan kekebalan sesuai resep. Jangan berhenti mendadak.', 'Obat ini menurunkan daya tahan tubuh; hindari kontak dengan orang sakit dan laporkan tanda infeksi.'],
 rumah: ['Rawat luka lembut, jangan memecahkan lenting. Makan makanan lunak bila mulut luka.'],
 bahaya: ['Demam, luka bernanah, atau lenting meluas cepat.', 'Tidak bisa makan atau minum.'],
 kontrol: 'Kontrol ke dokter kulit sesuai jadwal.',
 tb: ['Apa yang terjadi bila steroid dihentikan mendadak?'],
 src: ['EADV Pemphigus Guideline 2020'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Psoriasis vulgaris': {
 apa: ['Psoriasis adalah penyakit kulit menahun, tidak menular: bercak merah tebal dengan sisik putih keperakan, sering di siku, lutut, kulit kepala, dan punggung bawah.', 'Bisa kambuh dan membaik, tetapi bisa dikendalikan.'],
 obat: ['Oleskan obat sesuai petunjuk hanya di bercak. Pakai pelembap setiap hari.'],
 rumah: ['Hindari menggaruk atau melukai kulit.', 'Kurangi stres, berhenti merokok, batasi alkohol, dan jaga berat badan.'],
 bahaya: ['Kulit merah hampir seluruh tubuh, demam, atau lenting bernanah luas.', 'Sendi bengkak dan nyeri.'],
 kontrol: 'Kontrol ke dokter kulit sesuai jadwal.',
 tb: ['Apakah psoriasis menular?'],
 src: ['NICE CG153', 'AAD-NPF 2019–2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kusta (lepra) & reaksi kusta': {
 apa: ['Kusta adalah infeksi kuman yang menyerang kulit dan saraf tepi: bercak mati rasa dan bisa menyebabkan kecacatan bila tidak diobati.', 'Kusta BISA SEMBUH dengan obat MDT gratis dari Puskesmas. Setelah minum obat, pasien tidak lagi menularkan.'],
 obat: ['Minum obat MDT setiap hari sesuai paket, selama 6 atau 12 bulan sesuai tipe, sampai selesai.', 'Kulit bisa menggelap dan kencing kemerahan karena obat; itu wajar.'],
 rumah: ['Periksa tangan, kaki, dan mata setiap hari karena bagian yang mati rasa mudah terluka tanpa terasa.', 'Pakai alas kaki dan sarung tangan saat memegang benda panas.'],
 bahaya: ['Bercak tiba-tiba merah, bengkak, nyeri; saraf nyeri; tangan atau kaki lemah; demam; atau benjolan merah nyeri (reaksi kusta): segera periksa.', 'Mata merah dan nyeri.'],
 kontrol: 'Ambil obat dan kontrol ke Puskesmas setiap bulan.',
 tb: ['Berapa lama obat diminum?', 'Mengapa tangan dan kaki harus diperiksa setiap hari?'],
 src: ['WHO Guidelines leprosy 2018', 'Kemenkes Pedoman Nasional P2 Kusta'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Akne vulgaris': {
 apa: ['Jerawat terjadi karena pori tersumbat minyak dan sel kulit, lalu meradang oleh bakteri. Sering saat remaja karena hormon.', 'Pengobatan butuh waktu 6–12 minggu untuk terlihat hasilnya.'],
 obat: ['Oleskan obat jerawat tipis ke seluruh area berjerawat (bukan hanya di jerawatnya) sesuai jadwal. Awalnya kulit bisa sedikit kering atau merah.', 'Bila diberi antibiotik minum, minum sesuai lama yang ditulis; biasanya dikombinasi obat oles.'],
 rumah: ['Cuci muka 2 kali sehari dengan sabun lembut. Jangan menggosok keras.', 'JANGAN memencet jerawat karena bisa meninggalkan bekas.', 'Pilih kosmetik dan tabir surya yang tidak menyumbat pori (non-komedogenik).'],
 bahaya: ['Jerawat besar, nyeri, dan meninggalkan bekas luka; atau sangat memengaruhi perasaan dan percaya diri.'],
 kontrol: 'Kontrol setelah 6–8 minggu pengobatan.',
 tb: ['Berapa lama sampai obat jerawat terlihat hasilnya?'],
 src: ['AAD Acne Guidelines 2024', 'NICE NG198'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kondiloma akuminata & veruka vulgaris': {
 apa: ['Kutil disebabkan virus HPV. Kutil biasa sering di tangan atau kaki. Kutil kelamin (kondiloma) menular lewat hubungan seksual.', 'Kutil bisa hilang dengan pengobatan, tetapi bisa kambuh.'],
 obat: ['Bila diberi obat oles, pakai sesuai petunjuk dan hanya pada kutil, jangan pada kulit sehat. Jangan memakai obat kutil biasa di kelamin.'],
 rumah: ['Jangan mencungkil atau menggaruk kutil.', 'Kutil kelamin: pakai kondom; pasangan sebaiknya diperiksa.'],
 cegah: ['Vaksin HPV mencegah kutil kelamin dan kanker serviks.', 'Perempuan dengan kutil kelamin: ikuti skrining kanker serviks.'],
 bahaya: ['Kutil berdarah, cepat membesar, atau berubah bentuk.'],
 kontrol: 'Kontrol sesuai jadwal tindakan (krioterapi atau lainnya).',
 tb: ['Bagaimana mencegah penularan kutil kelamin?'],
 src: ['CDC STI Treatment Guidelines 2021', 'BAD Viral warts'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Moluskum kontagiosum': {
 apa: ['Moluskum adalah bintil kecil mengkilap berlekuk di tengah karena virus, sering pada anak. Tidak berbahaya dan biasanya hilang sendiri dalam beberapa bulan sampai 1–2 tahun.'],
 rumah: ['Jangan dipencet atau digaruk supaya tidak menyebar.', 'Jangan berbagi handuk. Tutup bintil dengan pakaian atau plester saat berenang.', 'Anak tetap boleh sekolah.'],
 bahaya: ['Bintil merah, bengkak, bernanah, dan nyeri.', 'Bintil di kelopak mata dengan mata merah.'],
 kontrol: 'Kontrol bila sangat banyak, terinfeksi, atau mengganggu.',
 tb: ['Apakah anak boleh tetap sekolah?'],
 src: ['AAD Molluscum contagiosum', 'NHS: Molluscum contagiosum'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kandidosis kutis & dermatitis popok (napkin eczema)': {
 apa: ['Ruam popok terjadi karena kulit lama terkena kencing dan BAB. Bila terinfeksi jamur, ruam merah terang dengan bintik-bintik di tepinya dan di lipatan.'],
 obat: ['Oleskan krim antijamur tipis 2 kali sehari sampai sembuh dan beberapa hari setelahnya. Bila diberi krim pelindung (zinc), oles tebal setiap ganti popok.'],
 rumah: ['Ganti popok sesering mungkin, segera setelah basah atau kotor.', 'Bersihkan dengan air hangat dan kapas, keringkan dengan menepuk. Hindari tisu basah beralkohol atau berpewangi.', 'Biarkan tanpa popok beberapa waktu setiap hari.'],
 bahaya: ['Lenting bernanah, luka terbuka, demam, atau bayi rewel dan tidak mau menyusu.'],
 kontrol: 'Kontrol bila tidak membaik dalam 3–7 hari.',
 tb: ['Seberapa sering popok diganti?'],
 src: ['NICE CKS Nappy rash', 'AAD'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Miliaria (biang keringat)': {
 apa: ['Biang keringat adalah bintik kecil merah atau bening karena saluran keringat tersumbat saat panas dan berkeringat. Tidak berbahaya.'],
 rumah: ['Jaga suhu sejuk, kipas atau ruangan ber-AC. Pakai baju tipis dari katun.', 'Mandi air sejuk dan keringkan dengan baik. Hindari bedak tebal dan krim yang berminyak.'],
 bahaya: ['Bintik bernanah, demam, atau bayi lemas.'],
 kontrol: 'Kontrol bila tidak membaik dalam beberapa hari setelah kulit dijaga sejuk.',
 tb: ['Bagaimana mencegah biang keringat?'],
 src: ['AAD Miliaria'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Filariasis limfatik': {
 apa: ['Kaki gajah disebabkan cacing kecil yang ditularkan gigitan nyamuk. Cacing merusak saluran getah bening sehingga tungkai, lengan, atau kantong buah zakar membengkak.', 'Obat bisa membunuh cacing; pembengkakan yang sudah lama dirawat dengan perawatan kulit dan latihan.'],
 obat: ['Minum obat cacing filaria sesuai resep. Ikuti Pemberian Obat Pencegahan Massal (POPM) dari Puskesmas.'],
 rumah: ['Cuci bagian yang bengkak dengan sabun dan air setiap hari, keringkan terutama sela jari.', 'Angkat kaki saat istirahat dan gerakkan kaki.', 'Pakai alas kaki dan obati luka kecil supaya tidak infeksi.'],
 cegah: ['Tidur memakai kelambu dan cegah gigitan nyamuk.'],
 bahaya: ['Kaki tiba-tiba merah, panas, nyeri, dan demam (serangan akut).'],
 kontrol: 'Kontrol ke Puskesmas sesuai jadwal.',
 tb: ['Bagaimana merawat kaki yang bengkak setiap hari?'],
 src: ['WHO Lymphatic filariasis', 'Kemenkes Eliminasi Filariasis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Blue child / tet spell (serangan hipersianotik)': {
 apa: ['Anak dengan kelainan jantung bawaan tertentu (misalnya Tetralogi Fallot) bisa tiba-tiba sangat biru dan sesak, sering saat menangis, BAB, atau bangun tidur. Ini serangan yang berbahaya.'],
 rawat: ['Anak ditenangkan dan dilipat lututnya ke dada, diberi oksigen dan obat. Dokter jantung anak akan merencanakan operasi.'],
 rumah: ['Bila serangan di rumah: tenangkan anak, gendong dengan lutut ditekuk ke dada (posisi jongkok), lalu segera ke IGD.', 'Cegah anak kekurangan cairan, terutama saat demam atau diare.'],
 bahaya: ['Anak makin biru, lemas, tidak sadar, atau kejang.'],
 kontrol: 'Kontrol ke dokter jantung anak sesuai jadwal.',
 tb: ['Coba peragakan posisi lutut ke dada saat anak biru.'],
 src: ['AHA Congenital heart disease', 'MSD Manual Tetralogy of Fallot'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Miokarditis': {
 apa: ['Miokarditis adalah radang otot jantung, sering setelah infeksi virus. Bisa menyebabkan nyeri dada, sesak, berdebar, atau lemah jantung.'],
 rawat: ['Pasien dirawat dengan monitor jantung, istirahat, dan obat sesuai kondisi jantung.'],
 rumah: ['JANGAN olahraga berat atau kompetitif selama 3–6 bulan atau sampai dokter jantung mengizinkan.'],
 bahaya: ['Nyeri dada, sesak, berdebar, pingsan, atau kaki bengkak.'],
 kontrol: 'Kontrol ke dokter jantung sesuai jadwal, termasuk USG jantung ulang.',
 tb: ['Berapa lama olahraga berat harus dihindari?'],
 src: ['ESC Myocarditis & Pericarditis 2025', 'AHA/ACC 2024 expert consensus'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Pneumonia nosokomial (HAP)': {
 apa: ['Radang paru ini terjadi saat pasien sedang dirawat di rumah sakit. Kumannya sering lebih kebal, sehingga butuh antibiotik yang lebih kuat.'],
 rawat: ['Pasien mendapat antibiotik lewat infus, oksigen, dan fisioterapi napas. Dahak mungkin diperiksa untuk menentukan kuman.', 'Membantu pasien duduk, bergerak, dan batuk efektif mempercepat pemulihan.'],
 cegah: ['Cuci tangan sebelum dan sesudah menyentuh pasien. Bantu pasien menjaga kebersihan mulut.'],
 bahaya: ['Sesak bertambah, bibir kebiruan, demam tinggi, atau bingung.'],
 kontrol: 'Sesuai rencana dokter.',
 tb: ['Apa yang bisa keluarga lakukan untuk mencegah infeksi?'],
 src: ['IDSA/ATS HAP/VAP 2016'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Trakeitis bakterial': {
 apa: ['Trakeitis bakterial adalah infeksi kuman pada batang tenggorokan anak, sering setelah croup atau flu. Anak demam tinggi, batuk, dan napas berbunyi, dan bisa memburuk cepat.'],
 rawat: ['Anak dirawat, mendapat antibiotik infus, dan diawasi ketat. Sebagian anak perlu selang napas di ICU untuk membersihkan nanah di saluran napas.'],
 bahaya: ['Sesak bertambah, anak biru, gelisah, atau sangat mengantuk.'],
 kontrol: 'Kontrol ke dokter anak sesuai jadwal.',
 tb: ['Tanda apa yang perlu segera dilaporkan?'],
 src: ['MSD Manual Bacterial tracheitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Flu burung (avian influenza H5N1/H7N9)': {
 apa: ['Flu burung disebabkan virus influenza dari unggas yang kadang menular ke manusia, biasanya setelah kontak dengan unggas sakit atau mati. Bisa menyebabkan radang paru berat.', 'Flu burung wajib dilaporkan.'],
 rawat: ['Pasien dirawat di ruang isolasi, mendapat obat antivirus secepatnya, dan oksigen. Petugas memakai alat pelindung.', 'Keluarga yang kontak akan dipantau dan mungkin diberi obat pencegahan.'],
 cegah: ['Jangan menyentuh unggas yang sakit atau mati tanpa pelindung. Cuci tangan setelah memegang unggas. Masak daging dan telur unggas sampai matang.', 'Laporkan unggas mati mendadak ke petugas.'],
 bahaya: ['Anggota keluarga yang kontak mengalami demam, batuk, atau sesak dalam 10 hari: segera periksa dan sebutkan riwayat kontak.'],
 kontrol: 'Sesuai arahan petugas surveilans.',
 tb: ['Apa yang dilakukan bila ada unggas mati mendadak di sekitar rumah?'],
 src: ['WHO Avian influenza', 'Kemenkes Pedoman Kesiapsiagaan Flu Burung'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Tuli mendadak (sensorineural)': {
 apa: ['Pendengaran satu telinga turun mendadak dalam waktu kurang dari 3 hari, sering disertai telinga berdenging atau penuh. Penyebab pasti sering tidak diketahui.', 'Pengobatan sedini mungkin (sebaiknya dalam 2 minggu) memberi peluang pulih lebih besar.'],
 obat: ['Minum obat steroid sesuai jadwal dan dosis yang menurun bila diresepkan. Jangan berhenti mendadak.'],
 rumah: ['Hindari suara keras. Kontrol gula darah bila diabetes saat minum steroid.'],
 bahaya: ['Pusing berputar hebat, wajah mencong, bicara pelo, atau lemah sebelah.'],
 kontrol: 'Kontrol ke dokter THT secepatnya (dalam beberapa hari) untuk tes pendengaran.',
 tb: ['Mengapa harus segera ke dokter THT?'],
 src: ['AAO-HNS Sudden Hearing Loss 2019'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Infeksi TB laten (TPT)': {
 apa: ['TB laten berarti kuman TB ada di tubuh tetapi "tidur", tidak menimbulkan gejala, dan tidak menular.', 'Obat pencegahan (TPT) diberikan supaya kuman tidak aktif menjadi sakit TBC di kemudian hari, terutama pada anak, kontak serumah, dan orang dengan HIV.'],
 obat: ['Minum obat pencegahan sesuai paket (misalnya 3–6 bulan) setiap hari atau setiap minggu sesuai jadwal, sampai selesai.'],
 bahaya: ['Mata atau kulit kuning, mual muntah terus, nyeri perut kanan atas, ruam, atau kesemutan.', 'Muncul batuk lebih dari 2 minggu, demam, keringat malam, atau berat badan turun.'],
 kontrol: 'Kontrol ke Puskesmas sesuai jadwal ambil obat.',
 tb: ['Mengapa obat diminum walau tidak sakit?'],
 src: ['WHO TB Preventive Treatment 2024', 'Kemenkes Juknis TPT'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Obstructive sleep apnea (OSA)': {
 apa: ['OSA adalah saluran napas yang menutup berulang saat tidur, sehingga mendengkur keras, napas terhenti sebentar, dan mengantuk di siang hari. Bisa meningkatkan risiko darah tinggi, stroke, dan kecelakaan.'],
 rumah: ['Turunkan berat badan, hindari alkohol dan obat tidur, tidur miring.', 'Jangan menyetir saat mengantuk.'],
 bahaya: ['Sangat mengantuk sampai tertidur saat menyetir atau bekerja.', 'Sesak atau kaki bengkak.'],
 kontrol: 'Kontrol ke dokter paru atau THT untuk pemeriksaan tidur dan alat bantu napas (CPAP) bila perlu.',
 tb: ['Apa saja yang bisa memperberat dengkuran dan henti napas?'],
 src: ['AASM OSA guidelines 2019'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Pasien OSA berisiko saat sedasi.'
},

'Labirintitis': {
 apa: ['Labirintitis adalah radang telinga dalam, biasanya karena virus. Pusing berputar disertai gangguan pendengaran atau telinga berdenging.'],
 obat: ['Obat antipusing hanya beberapa hari pertama.'],
 rumah: ['Bergerak bertahap sedini mungkin dengan aman. Jangan menyetir saat masih pusing.'],
 bahaya: ['Pendengaran hilang total, wajah mencong, sakit kepala hebat, demam tinggi, atau leher kaku.', 'Bicara pelo, lemah sebelah, atau pandangan ganda.'],
 kontrol: 'Kontrol ke dokter THT dalam 1–2 minggu untuk tes pendengaran.',
 tb: ['Tanda apa yang perlu segera ke IGD?'],
 src: ['NHS: Labyrinthitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Tortikolis akut': {
 apa: ['Leher kaku dan nyeri sehingga kepala miring atau sulit menoleh, sering setelah tidur dengan posisi salah. Biasanya membaik dalam beberapa hari sampai 1–2 minggu.'],
 obat: ['Obat nyeri sesuai takaran.'],
 rumah: ['Kompres hangat, gerakkan leher pelan-pelan sesuai kemampuan.', 'Pakai bantal yang tidak terlalu tinggi.', 'Jangan diurut atau dipijat keras.'],
 bahaya: ['Demam, sulit menelan, ngiler, atau sesak (curiga infeksi leher dalam).', 'Lemah atau baal di lengan.', 'Setelah jatuh atau benturan.', 'Mata atau kepala bergerak tidak normal setelah minum obat antimual atau penenang.'],
 kontrol: 'Kontrol bila tidak membaik dalam 1 minggu.',
 tb: ['Tanda apa yang menunjukkan bukan leher kaku biasa?'],
 src: ['NHS: Stiff neck'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'TIA (transient ischemic attack)': {
 apa: ['TIA (stroke ringan sementara) adalah gejala stroke yang hilang sendiri dalam beberapa menit sampai jam. Ini PERINGATAN: risiko stroke sungguhan tinggi dalam beberapa hari ke depan.'],
 obat: ['Minum obat pengencer darah dan penurun kolesterol sesuai resep setiap hari mulai sekarang.'],
 rumah: ['Jangan menyetir sampai diizinkan dokter.', 'Kendalikan tekanan darah, gula, dan kolesterol. Berhenti merokok.'],
 bahaya: ['Gejala muncul lagi: wajah mencong, lemah atau baal sebelah, bicara pelo, pandangan gelap atau ganda, pusing berat: SEGERA ke IGD, catat jam.'],
 kontrol: 'Kontrol ke dokter saraf secepatnya (dalam 24 jam sampai beberapa hari) untuk pemeriksaan lengkap.',
 tb: ['Mengapa TIA disebut peringatan?'],
 src: ['AHA/ASA 2021 Secondary prevention', 'NICE NG128'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Mielitis transversa akut': {
 apa: ['Mielitis transversa adalah radang sumsum tulang belakang. Kedua kaki melemah, baal, dan BAK atau BAB terganggu, berkembang dalam beberapa jam sampai hari.'],
 rawat: ['Pasien dirawat, diperiksa MRI, dan mendapat obat anti radang dosis tinggi. Pemulihan bisa butuh berminggu-minggu sampai berbulan-bulan dengan fisioterapi.'],
 bahaya: ['Kelemahan naik ke lengan atau sesak napas.'],
 kontrol: 'Kontrol ke dokter saraf dan rehabilitasi sesuai jadwal.',
 tb: ['Tanda apa yang perlu segera dilaporkan?'],
 src: ['AAN Transverse myelitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Koma / penurunan kesadaran (pendekatan awal)': {
 apa: ['Pasien mengalami penurunan kesadaran. Tim menjaga napas dan sirkulasi sambil mencari penyebabnya, misalnya gula darah, infeksi, stroke, keracunan, atau gangguan organ.'],
 rawat: ['Pasien mungkin perlu bantuan napas, infus, selang makan dan kencing, serta pemeriksaan darah dan CT scan.', 'Mohon sampaikan riwayat penyakit, obat, zat yang mungkin tertelan, dan kapan pasien terakhir terlihat normal.'],
 bahaya: ['Napas berubah, mendengkur keras, atau kejang: segera panggil perawat.'],
 kontrol: 'Sesuai penyebab.',
 tb: ['Informasi apa yang bisa keluarga berikan?'],
 src: ['MSD Manual Coma'],
 vb: '',
 cat: 'Penjelasan keluarga umum; belum dicocokkan ke sumber pasien. Sama dengan kartu "Koma & penurunan kesadaran".'
},

'Percobaan bunuh diri & self-harm': {
 apa: ['Pikiran atau tindakan menyakiti diri adalah tanda penderitaan berat yang bisa ditolong, bukan kelemahan atau mencari perhatian.'],
 rawat: ['Setelah kondisi fisik aman, pasien didampingi dokter kesehatan jiwa. Pasien diawasi dan benda berbahaya dijauhkan.'],
 rumah: ['Jauhkan dan kunci obat, racun, tali, dan benda tajam di rumah.', 'Jangan tinggalkan pasien sendirian di masa awal; dengarkan tanpa menghakimi.', 'Simpan nomor darurat 119 dan layanan konseling kesehatan jiwa setempat.'],
 bahaya: ['Pasien bicara ingin mati, berpamitan, atau mencari cara menyakiti diri: segera ke IGD atau hubungi 119.'],
 kontrol: 'Kontrol ke psikiater atau poli jiwa dalam beberapa hari setelah pulang (sebaiknya ≤7 hari).',
 tb: ['Barang apa yang perlu dijauhkan di rumah?'],
 src: ['NICE NG225 Self-harm 2022', 'WHO LIVE LIFE 2021'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Sama dengan kartu "Ide/percobaan bunuh diri & self-harm".'
},

'Kekerasan pada anak & KDRT': {
 apa: ['Kekerasan dalam rumah tangga dan kekerasan pada anak bukan salah korban. Korban berhak atas perlindungan dan pertolongan.', 'Petugas kesehatan akan merawat luka, mencatat dengan rahasia, dan membantu menghubungkan dengan layanan perlindungan.'],
 rawat: ['Pemeriksaan dan visum dilakukan dengan persetujuan dan dijaga kerahasiaannya.', 'Bila keselamatan terancam, petugas dapat membantu menghubungi layanan perlindungan (UPTD PPA, polisi, atau rumah aman).'],
 rumah: ['Siapkan rencana keselamatan: nomor telepon penting, tempat aman untuk pergi, dan dokumen penting.', 'Hubungi layanan SAPA 129 (KemenPPPA) atau UPTD PPA setempat untuk pendampingan.'],
 bahaya: ['Ancaman pembunuhan, kekerasan makin sering atau berat, atau ada senjata di rumah.', 'Anak terluka, takut pulang, atau menunjukkan perubahan perilaku.'],
 kontrol: 'Kontrol luka sesuai jadwal; tindak lanjut dengan pendamping atau layanan perlindungan.',
 tb: ['Ke mana Anda bisa meminta pertolongan bila terjadi lagi?'],
 src: ['WHO Responding to IPV & sexual violence 2013', 'UU 23/2004 PKDRT; UU 35/2014 Perlindungan Anak'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Cek ulang nomor SAPA 129 (KemenPPPA). Sampaikan secara pribadi, jangan di depan terduga pelaku.'
},

'PTSD & reaksi stres akut': {
 apa: ['Setelah kejadian yang sangat menakutkan (kecelakaan, kekerasan, bencana), wajar muncul mimpi buruk, teringat terus, mudah kaget, sulit tidur, atau menghindari hal yang mengingatkan.', 'Pada banyak orang, keluhan ini berkurang dalam beberapa minggu. Bila menetap lebih dari 1 bulan, perlu pertolongan tenaga kesehatan jiwa.'],
 rumah: ['Jaga rutinitas, tidur, dan makan. Bicarakan perasaan dengan orang yang dipercaya.', 'Hindari alkohol atau obat untuk menenangkan diri.'],
 bahaya: ['Pikiran menyakiti diri sendiri, atau tidak bisa menjalani aktivitas sehari-hari.'],
 kontrol: 'Kontrol ke psikolog atau psikiater bila keluhan lebih dari 1 bulan atau sangat mengganggu.',
 tb: ['Kapan perlu mencari pertolongan lebih lanjut?'],
 src: ['NICE NG116 PTSD 2018', 'WHO mhGAP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Insomnia': {
 apa: ['Insomnia adalah sulit memulai tidur, sering terbangun, atau bangun terlalu pagi sehingga siang hari lelah. Sering dipicu stres, kebiasaan tidur, kopi, atau penyakit lain.'],
 obat: ['Obat tidur hanya untuk jangka pendek bila diresepkan, karena bisa menimbulkan ketergantungan dan jatuh pada lansia.'],
 rumah: ['Tidur dan bangun di jam yang sama setiap hari, termasuk hari libur.', 'Pakai tempat tidur hanya untuk tidur. Bila 20 menit belum tidur, bangun dan lakukan hal santai, kembali saat mengantuk.', 'Hindari kopi, teh, rokok setelah sore, dan layar HP 1 jam sebelum tidur. Hindari tidur siang lama.', 'Olahraga teratur, tetapi tidak menjelang tidur.'],
 bahaya: ['Sedih berkepanjangan atau pikiran menyakiti diri.', 'Mendengkur keras dengan henti napas saat tidur.'],
 kontrol: 'Kontrol bila tidak membaik setelah 2–4 minggu menerapkan kebiasaan tidur sehat.',
 tb: ['Sebutkan 3 kebiasaan untuk tidur lebih baik.'],
 src: ['AASM Insomnia 2017/2021', 'NICE CKS Insomnia'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Neuropati perifer & nyeri neuropatik': {
 apa: ['Saraf tepi terganggu sehingga tangan atau kaki kesemutan, baal, panas terbakar, atau nyeri seperti tersetrum. Sering karena diabetes, kekurangan vitamin B12, alkohol, atau obat tertentu.'],
 obat: ['Obat nyeri saraf diminum teratur sesuai resep; efeknya bertahap dan bisa membuat mengantuk atau pusing. Jangan menyetir bila mengantuk.'],
 rumah: ['Periksa kaki setiap hari untuk luka yang tidak terasa. Pakai alas kaki yang nyaman.', 'Cek suhu air mandi dengan siku atau termometer, bukan dengan kaki.', 'Kendalikan gula darah bila diabetes.'],
 bahaya: ['Kelemahan bertambah cepat, sulit berjalan, atau sesak.', 'Luka kaki bernanah atau menghitam.'],
 kontrol: 'Kontrol ke dokter saraf atau penyakit dalam sesuai jadwal.',
 tb: ['Mengapa kaki harus diperiksa setiap hari?'],
 src: ['NICE CG173 Neuropathic pain', 'ADA Diabetic neuropathy 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Partus lama / kala I memanjang & kala II macet': {
 apa: ['Persalinan berjalan lebih lama dari normal. Penyebabnya bisa kontraksi rahim lemah, posisi bayi, atau ukuran bayi dan panggul yang tidak sesuai.', 'Persalinan terlalu lama berisiko bagi ibu (infeksi, perdarahan, robekan rahim) dan bayi (kekurangan oksigen).'],
 rawat: ['Ibu dipasang infus, dipantau kontraksi dan detak jantung bayi. Dokter kandungan menilai apakah bisa diberi obat penguat kontraksi, dibantu alat, atau perlu operasi sesar.', 'Keluarga diminta mendampingi dan siap memberi persetujuan tindakan bila perlu.'],
 bahaya: ['Ibu demam, perdarahan banyak, nyeri perut terus-menerus di antara kontraksi, atau gerak bayi berkurang: segera beri tahu bidan atau dokter.'],
 kontrol: 'Sesuai rencana dokter kandungan.',
 tb: ['Apa yang mungkin dilakukan bila persalinan tidak maju?'],
 src: ['WHO Intrapartum care 2018', 'PNPK/POGI'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Malpresentasi (sungsang, letak lintang, muka, dahi)': {
 apa: ['Posisi bayi dalam rahim tidak dengan kepala di bawah seperti biasanya, misalnya bokong di bawah (sungsang) atau melintang.', 'Posisi ini bisa membuat persalinan normal sulit atau berbahaya, sehingga cara persalinan direncanakan oleh dokter kandungan.'],
 rawat: ['Dokter kandungan menilai posisi bayi dengan USG lalu menjelaskan pilihan: persalinan normal dengan pertolongan khusus atau operasi sesar. Letak lintang saat persalinan memerlukan sesar.'],
 bahaya: ['Ketuban pecah, terutama bila tali pusat terlihat atau teraba di jalan lahir: segera ke IGD, ibu menungging (lutut-dada).', 'Perdarahan, kontraksi teratur, atau gerak bayi berkurang.'],
 kontrol: 'Kontrol ke dokter kandungan sesuai jadwal untuk rencana persalinan.',
 tb: ['Apa yang harus segera dilakukan bila ketuban pecah?'],
 src: ['RCOG Breech presentation (patient info)', 'WHO'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Oksiuriasis (cacing kremi)': {
 apa: ['Cacing kremi adalah cacing kecil putih yang bertelur di sekitar anus pada malam hari, sehingga anus gatal, terutama malam. Sangat mudah menular di dalam keluarga.'],
 obat: ['Minum obat cacing sesuai resep. Biasanya diulang 2 minggu kemudian. Seluruh anggota keluarga sebaiknya ikut minum obat.'],
 rumah: ['Potong kuku pendek, cuci tangan dengan sabun sebelum makan dan setelah dari WC.', 'Mandi pagi untuk membersihkan telur di sekitar anus. Ganti pakaian dalam setiap hari.', 'Cuci sprei, handuk, dan pakaian dengan air panas. Jangan menggaruk anus.'],
 bahaya: ['Nyeri perut hebat, BAB berdarah, atau pada anak perempuan keputihan atau nyeri saat BAK.'],
 kontrol: 'Kontrol bila masih gatal setelah dosis kedua.',
 tb: ['Siapa saja yang perlu minum obat cacing?'],
 src: ['NHS: Threadworms', 'CDC Enterobiasis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Taeniasis & neurosistiserkosis': {
 apa: ['Taeniasis adalah cacing pita di usus karena makan daging babi atau sapi yang kurang matang. Telur cacing pita babi bisa masuk ke otak (neurosistiserkosis) dan menyebabkan kejang.'],
 obat: ['Minum obat cacing sesuai resep. Bila ada kista di otak, pengobatan diatur dokter saraf (obat antikejang dan antiradang).'],
 rumah: ['Cuci tangan dengan sabun setelah BAB dan sebelum makan.'],
 cegah: ['Masak daging babi dan sapi sampai matang. Gunakan jamban sehat.', 'Anggota keluarga sebaiknya diperiksa.'],
 bahaya: ['Kejang, sakit kepala hebat, muntah, atau pandangan kabur.'],
 kontrol: 'Kontrol untuk periksa tinja ulang dan ke dokter saraf bila ada kista otak.',
 tb: ['Bagaimana mencegah cacing pita?'],
 src: ['CDC Taeniasis/Cysticercosis', 'IDSA/ASTMH Neurocysticercosis 2017'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Blefaritis': {
 apa: ['Blefaritis adalah radang tepi kelopak mata, sehingga kelopak merah, gatal, berkerak, dan mata terasa berpasir. Sering kambuh, tetapi bisa dikendalikan dengan membersihkan kelopak setiap hari.'],
 obat: ['Bila diberi salep atau tetes mata, pakai sesuai petunjuk.'],
 rumah: ['Setiap hari: kompres hangat kelopak 5–10 menit, pijat lembut tepi kelopak, lalu bersihkan kerak dengan kapas dan air matang hangat.', 'Hindari makeup mata selama meradang. Jangan menggosok mata.'],
 bahaya: ['Mata sangat nyeri, pandangan kabur, sangat silau, atau kelopak bengkak merah dan panas.'],
 kontrol: 'Kontrol bila tidak membaik setelah beberapa minggu membersihkan kelopak.',
 tb: ['Coba ceritakan cara membersihkan kelopak setiap hari.'],
 src: ['NHS: Blepharitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Mata kering (keratokonjungtivitis sika)': {
 apa: ['Mata kering terjadi bila air mata kurang atau cepat menguap, sehingga mata perih, berpasir, merah, atau justru berair.'],
 obat: ['Teteskan air mata buatan sesuai kebutuhan, beberapa kali sehari.'],
 rumah: ['Istirahatkan mata saat menatap layar: tiap 20 menit lihat jauh 20 detik dan berkedip.', 'Hindari angin kipas atau AC langsung ke mata. Minum cukup.'],
 bahaya: ['Mata sangat nyeri, pandangan kabur, sangat silau, atau ada bercak putih di mata hitam.'],
 kontrol: 'Kontrol ke dokter mata bila tidak membaik.',
 tb: ['Apa yang bisa dilakukan saat lama di depan layar?'],
 src: ['NHS: Dry eyes'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Xeroftalmia (defisiensi vitamin A)': {
 apa: ['Xeroftalmia adalah kerusakan mata karena kekurangan vitamin A. Awalnya anak sulit melihat di senja hari (rabun senja), lalu mata kering dan bisa menjadi buta bila tidak diobati.'],
 obat: ['Kapsul vitamin A diberikan sesuai jadwal dari dokter (biasanya hari ini, besok, dan 2 minggu lagi).'],
 rumah: ['Beri makanan kaya vitamin A: hati, telur, ikan, sayur hijau, wortel, pepaya, dan mangga. Teruskan ASI.'],
 cegah: ['Ikuti pemberian kapsul vitamin A di Posyandu setiap Februari dan Agustus.'],
 bahaya: ['Mata hitam keruh, luka di mata, atau anak tidak mau membuka mata.', 'Anak sangat kurus, lemas, atau sakit campak atau diare.'],
 kontrol: 'Kontrol sesuai jadwal kapsul vitamin A berikutnya.',
 tb: ['Makanan apa yang mengandung vitamin A?'],
 src: ['WHO Vitamin A supplementation', 'Kemenkes Juknis Vitamin A'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Neuralgia pascaherpetik': {
 apa: ['Setelah cacar ular (herpes zoster) sembuh, saraf yang rusak bisa tetap nyeri terbakar atau tersetrum di area bekas ruam selama berbulan-bulan.'],
 obat: ['Obat nyeri saraf diminum teratur sesuai resep, efeknya bertahap dalam beberapa minggu. Bisa mengantuk atau pusing; hati-hati menyetir dan jatuh.'],
 rumah: ['Pakai baju longgar dari katun. Kompres dingin dapat membantu.'],
 cegah: ['Vaksin zoster tersedia untuk orang dewasa yang lebih tua; tanyakan ke dokter.'],
 bahaya: ['Pikiran menyakiti diri karena nyeri tak tertahankan.', 'Ruam baru di dekat mata atau mata merah.'],
 kontrol: 'Kontrol ke dokter saraf atau klinik nyeri bila nyeri tidak terkendali.',
 tb: ['Berapa lama obat nyeri saraf mulai bekerja?'],
 src: ['NHS: Postherpetic neuralgia', 'NICE CG173'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Folikulitis': {
 apa: ['Folikulitis adalah radang atau infeksi pangkal rambut, tampak sebagai bintil kecil merah atau bernanah di sekitar rambut, sering setelah mencukur atau berkeringat.'],
 obat: ['Oleskan obat sesuai petunjuk sampai bersih.'],
 rumah: ['Cuci dengan sabun dan air hangat. Jangan dipencet.', 'Hindari mencukur area itu dulu; bila mencukur, pakai pisau bersih searah tumbuh rambut. Jangan berbagi handuk atau pisau cukur.', 'Pakai baju longgar.'],
 bahaya: ['Benjolan membesar dan nyeri, merah meluas, atau demam.'],
 kontrol: 'Kontrol bila tidak membaik dalam 1–2 minggu atau sering kambuh.',
 tb: ['Apa yang perlu dihindari supaya tidak kambuh?'],
 src: ['NHS: Folliculitis', 'AAD'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Frambusia (yaws)': {
 apa: ['Frambusia adalah infeksi kulit oleh kuman yang menular lewat kontak kulit dengan luka penderita. Bila tidak diobati, bisa merusak tulang dan kulit.', 'Frambusia bisa sembuh dengan satu kali minum antibiotik.'],
 obat: ['Minum antibiotik sesuai resep. Orang serumah dan kontak dekat juga diberi obat.'],
 rumah: ['Tutup luka dengan kain bersih. Jangan berbagi pakaian atau handuk.', 'Mandi dengan sabun setiap hari.'],
 bahaya: ['Luka tidak membaik dalam 4 minggu setelah minum obat.'],
 kontrol: 'Kontrol ke Puskesmas sesuai jadwal pemantauan.',
 tb: ['Siapa saja yang perlu ikut minum obat?'],
 src: ['WHO Yaws'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Wajib lapor program eradikasi.'
},

'Tinea kapitis & kerion celsi': {
 apa: ['Tinea kapitis adalah infeksi jamur kulit kepala, sering pada anak. Rambut rontok berbercak dan bersisik. Kerion adalah benjolan bengkak bernanah karena reaksi radang yang kuat.', 'Butuh obat minum beberapa minggu, karena obat oles tidak bisa mencapai akar rambut.'],
 obat: ['Minum obat antijamur sesuai resep selama waktu yang ditentukan (biasanya beberapa minggu), sebaiknya bersama makanan berlemak bila disarankan. Jangan berhenti walau terlihat membaik.', 'Sampo antijamur bila diresepkan, untuk mengurangi penularan.'],
 rumah: ['Jangan berbagi sisir, topi, handuk, atau sarung bantal. Cuci benda-benda itu.', 'Periksa juga anggota keluarga dan hewan peliharaan.', 'Benjolan kerion jangan ditusuk atau dipencet.'],
 bahaya: ['Benjolan makin besar, demam, atau nyeri hebat.'],
 kontrol: 'Kontrol setelah beberapa minggu pengobatan untuk menilai kesembuhan.',
 tb: ['Mengapa obatnya harus diminum, bukan dioles saja?'],
 src: ['BAD Tinea capitis 2014', 'NHS: Ringworm'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kuku tumbuh ke dalam (unguis inkarnatus)': {
 apa: ['Pinggir kuku (biasanya jempol kaki) tumbuh menusuk kulit sehingga nyeri, merah, dan bisa bernanah.'],
 obat: ['Bila diberi antibiotik atau obat nyeri, minum sesuai resep.'],
 rumah: ['Rendam kaki dalam air hangat bersabun 10–15 menit beberapa kali sehari, lalu keringkan.', 'Potong kuku lurus, jangan terlalu pendek dan jangan membulat di sudut.', 'Pakai sepatu yang longgar di ujung atau sandal terbuka.', 'Setelah tindakan: jaga luka bersih dan kering, ganti perban sesuai petunjuk.'],
 bahaya: ['Merah meluas ke kaki, bengkak, demam, atau nanah banyak. Pasien diabetes: periksa lebih cepat.'],
 kontrol: 'Kontrol 2–3 hari setelah tindakan atau sesuai jadwal.',
 tb: ['Bagaimana cara memotong kuku yang benar?'],
 src: ['NHS: Ingrown toenail'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Dermatitis dishidrotik (pomfoliks)': {
 apa: ['Dishidrotik adalah eksim yang menimbulkan lenting kecil sangat gatal di telapak tangan, jari, atau telapak kaki. Sering kambuh, terutama saat stres atau berkeringat.'],
 obat: ['Oleskan krim steroid sesuai petunjuk, hanya selama yang dianjurkan.'],
 rumah: ['Pakai pelembap sesering mungkin, terutama setelah cuci tangan.', 'Hindari sabun keras dan deterjen; pakai sarung tangan saat mencuci.', 'Jangan memecah lenting.'],
 bahaya: ['Lenting bernanah, merah meluas, nyeri, atau demam.'],
 kontrol: 'Kontrol bila tidak membaik dalam 2 minggu.',
 tb: ['Bagaimana melindungi tangan saat mencuci?'],
 src: ['NHS: Pompholyx'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Xerosis kutis (kulit kering)': {
 apa: ['Kulit kering terjadi karena lapisan minyak pelindung kulit berkurang, sering pada lansia, cuaca dingin atau AC, dan sering mandi air panas. Kulit bersisik dan gatal.'],
 obat: ['Pakai pelembap (emolien) setidaknya 2 kali sehari dan segera setelah mandi.'],
 rumah: ['Mandi dengan air hangat suam-suam, tidak lama, dan sabun lembut. Keringkan dengan menepuk.', 'Jangan menggaruk; potong kuku pendek.'],
 bahaya: ['Kulit pecah berdarah, bernanah, atau gatal hebat yang tidak membaik.'],
 kontrol: 'Kontrol bila tidak membaik dalam 2 minggu.',
 tb: ['Kapan waktu terbaik memakai pelembap?'],
 src: ['AAD Dry skin'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Klavus & kalus': {
 apa: ['Kapalan (kalus) dan mata ikan (klavus) adalah penebalan kulit karena tekanan atau gesekan berulang, misalnya sepatu sempit.'],
 rumah: ['Pakai sepatu yang pas dan lebar di ujung, bantalan pelindung bila perlu.', 'Rendam kaki air hangat lalu gosok lembut dengan batu apung, kemudian pakai pelembap.', 'Jangan memotong sendiri dengan silet, terutama bila diabetes.'],
 bahaya: ['Kapalan berdarah, bernanah, atau terdapat luka di bawahnya. Pasien diabetes atau gangguan aliran darah: periksa segera.'],
 kontrol: 'Kontrol bila tetap nyeri atau sering kambuh.',
 tb: ['Mengapa tidak boleh memotong sendiri dengan silet?'],
 src: ['NHS: Corns and calluses'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Rosasea': {
 apa: ['Rosasea adalah penyakit kulit wajah jangka panjang: kemerahan di pipi dan hidung, pembuluh darah halus terlihat, kadang bintil seperti jerawat. Bukan karena kotor dan tidak menular.'],
 obat: ['Pakai obat oles atau minum sesuai resep; hasil terlihat dalam beberapa minggu.'],
 rumah: ['Kenali dan hindari pemicu: sinar matahari, panas, makanan pedas, alkohol, minuman panas.', 'Pakai tabir surya setiap hari dan sabun wajah yang lembut.', 'Jangan memakai krim steroid di wajah.'],
 bahaya: ['Mata merah, nyeri, atau pandangan kabur.'],
 kontrol: 'Kontrol setelah 6–8 minggu pengobatan.',
 tb: ['Apa saja pemicu yang perlu dihindari?'],
 src: ['NHS: Rosacea'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Vitiligo & alopesia areata': {
 apa: ['Vitiligo adalah bercak putih karena sel pigmen kulit hilang. Alopesia areata adalah kebotakan berbentuk bulat. Keduanya karena sistem kekebalan menyerang tubuh sendiri, tidak menular.', 'Pengobatan bisa membantu tetapi butuh waktu lama dan hasilnya berbeda pada tiap orang.'],
 obat: ['Pakai obat oles sesuai petunjuk dan lama yang dianjurkan.'],
 rumah: ['Lindungi bercak putih dari matahari dengan tabir surya atau pakaian.', 'Bicarakan bila penyakit ini membuat sedih atau minder.'],
 bahaya: ['Sedih berkepanjangan atau pikiran menyakiti diri.'],
 kontrol: 'Kontrol ke dokter kulit sesuai jadwal.',
 tb: ['Apakah penyakit ini menular?'],
 src: ['NHS: Vitiligo', 'NHS: Alopecia'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Lipoma': {
 apa: ['Lipoma adalah benjolan lemak jinak di bawah kulit, lunak dan bisa digerakkan. Tidak berbahaya dan tidak perlu diangkat kecuali mengganggu.'],
 rumah: ['Setelah operasi kecil: jaga luka bersih dan kering, kontrol sesuai jadwal angkat jahitan.'],
 bahaya: ['Benjolan cepat membesar, keras, nyeri, menempel, atau lebih dari 5 cm.', 'Setelah operasi: luka merah, bengkak, bernanah, atau demam.'],
 kontrol: 'Kontrol bila benjolan berubah atau untuk angkat jahitan.',
 tb: ['Tanda apa pada benjolan yang perlu diperiksa lagi?'],
 src: ['NHS: Lipoma'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Limfadenitis': {
 apa: ['Kelenjar getah bening membengkak dan nyeri karena melawan infeksi di dekatnya, misalnya radang tenggorokan atau luka.'],
 obat: ['Bila diberi antibiotik, minum sampai habis sesuai jadwal. Obat demam dan nyeri bila perlu.'],
 rumah: ['Kompres hangat dapat mengurangi nyeri. Istirahat dan minum cukup.'],
 bahaya: ['Benjolan makin besar, sangat merah, lunak berisi nanah, sulit menelan atau bernapas, atau demam tinggi.', 'Benjolan tidak nyeri, keras, terus membesar lebih dari 2–4 minggu, disertai berat badan turun atau keringat malam.'],
 kontrol: 'Kontrol 2–3 hari bila diberi antibiotik, dan bila benjolan masih ada setelah 2–4 minggu.',
 tb: ['Kapan benjolan perlu diperiksa ulang?'],
 src: ['MSD Manual Lymphadenitis'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Botulisme': {
 apa: ['Botulisme adalah keracunan racun kuman yang melumpuhkan otot, sering dari makanan kaleng atau awetan yang rusak, atau madu pada bayi. Kelumpuhan mulai dari mata dan mulut lalu menurun.'],
 rawat: ['Pasien dirawat dengan pengawasan napas ketat; sebagian perlu alat bantu napas di ICU. Pemulihan bisa berminggu-minggu.', 'Kasus ini wajib dilaporkan. Sampaikan makanan apa yang dimakan; orang lain yang makan makanan sama perlu diperiksa.'],
 cegah: ['Buang makanan kaleng yang menggembung, bocor, atau berbau. Jangan beri madu pada bayi di bawah 1 tahun.'],
 bahaya: ['Orang lain yang makan makanan sama mengalami pandangan ganda, kelopak turun, sulit menelan, atau bicara pelo: segera ke IGD.'],
 kontrol: 'Sesuai rencana dokter.',
 tb: ['Mengapa bayi tidak boleh diberi madu?'],
 src: ['CDC Botulism', 'WHO Botulism'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Tremor (esensial vs Parkinson vs fisiologis)': {
 apa: ['Tremor adalah gerakan gemetar yang tidak disengaja. Bisa karena cemas, kopi, obat, tiroid, gula darah rendah, keturunan (tremor esensial), atau penyakit Parkinson.'],
 obat: ['Bila diberi obat, minum sesuai resep. Jangan berhenti mendadak.'],
 rumah: ['Kurangi kopi dan teh. Cukup tidur dan kelola stres.', 'Catat kapan tremor paling terasa (saat diam atau saat bergerak).'],
 bahaya: ['Tremor disertai lemah sebelah, bicara pelo, bingung, demam, atau berdebar hebat dan berkeringat.'],
 kontrol: 'Kontrol ke dokter saraf untuk mencari penyebabnya.',
 tb: ['Apa saja yang bisa memperberat gemetar?'],
 src: ['NHS: Tremor'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Penyakit Parkinson (masalah di IGD)': {
 apa: ['Parkinson adalah penyakit saraf yang membuat gerakan lambat, kaku, dan gemetar. Obat Parkinson sangat penting dan harus tepat waktu.'],
 obat: ['JANGAN telat atau berhenti minum obat Parkinson. Berhenti mendadak bisa menyebabkan kaku berat dan demam yang berbahaya.', 'Saat dirawat, bawa daftar obat dan jam minumnya, ingatkan perawat.'],
 rumah: ['Cegah jatuh: lantai tidak licin, pegangan di kamar mandi, alas kaki yang aman.', 'Makan berserat dan cukup minum untuk mencegah sembelit.'],
 bahaya: ['Kaku berat, demam tinggi, bingung, atau tidak bisa menelan obat.', 'Jatuh dengan benturan kepala, tersedak, atau sesak.'],
 kontrol: 'Kontrol ke dokter saraf sesuai jadwal.',
 tb: ['Apa yang terjadi bila obat Parkinson berhenti mendadak?'],
 src: ['Parkinson\'s UK: Get It On Time', 'NICE NG71'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Poliomielitis & lumpuh layuh akut (AFP)': {
 apa: ['Lumpuh layuh akut adalah kelumpuhan yang muncul mendadak dan lemas (tidak kaku), terutama pada anak. Salah satu penyebabnya polio, sehingga setiap kasus wajib diperiksa dan dilaporkan.'],
 rawat: ['Anak dirawat, dipantau napasnya, dan petugas akan mengambil 2 sampel tinja untuk pemeriksaan polio.', 'Fisioterapi membantu pemulihan otot.'],
 cegah: ['Lengkapi imunisasi polio (tetes dan suntik) sesuai jadwal.', 'Cuci tangan dengan sabun dan gunakan jamban sehat.'],
 bahaya: ['Kelemahan menjalar ke lengan, sulit menelan, atau sesak.'],
 kontrol: 'Petugas surveilans akan memeriksa ulang setelah 60 hari.',
 tb: ['Mengapa sampel tinja anak perlu diperiksa?'],
 src: ['WHO Poliomyelitis', 'Kemenkes Surveilans AFP'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Kandung kemih neurogenik': {
 apa: ['Saraf yang mengatur kandung kemih terganggu (misalnya karena cedera tulang belakang, stroke, atau diabetes), sehingga kencing tidak bisa keluar tuntas atau tidak bisa ditahan.'],
 obat: ['Bila memakai kateter berkala atau menetap, lakukan dengan tangan bersih sesuai jadwal yang diajarkan.'],
 rumah: ['Minum cukup sesuai anjuran. Cegah sembelit.', 'Jaga kebersihan selang kateter dan kantong urin selalu lebih rendah dari kandung kemih.'],
 bahaya: ['Demam, menggigil, urin keruh berbau atau berdarah, atau nyeri pinggang.', 'Kateter tidak mengalir atau perut bawah membesar.', 'Pada cedera tulang belakang tinggi: sakit kepala berdenyut, wajah merah, berkeringat (tekanan darah naik mendadak): cek kateter dan segera ke IGD.'],
 kontrol: 'Kontrol ke dokter urologi atau rehabilitasi sesuai jadwal.',
 tb: ['Tanda apa yang menunjukkan infeksi saluran kemih?'],
 src: ['NICE CG148 Urinary incontinence in neurological disease'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien.'
},

'Ketergantungan nikotin (berhenti merokok)': {
 apa: ['Kecanduan rokok disebabkan nikotin. Berhenti merokok adalah hal terpenting untuk melindungi jantung, paru, dan keluarga.', 'Banyak orang perlu beberapa kali mencoba; bantuan konseling dan obat menggandakan peluang berhasil.'],
 obat: ['Bila diberi obat bantu berhenti merokok atau pengganti nikotin, pakai sesuai jadwal.'],
 rumah: ['Tentukan tanggal berhenti, singkirkan rokok dan asbak, beri tahu keluarga.', 'Kenali pemicu (kopi, setelah makan, stres) dan siapkan penggantinya: minum air, jalan, permen tanpa gula.', 'Keinginan merokok biasanya hilang dalam beberapa menit; tunggu sampai lewat.', 'Termasuk rokok elektrik: jangan diganti dengan vape tanpa saran dokter.'],
 bahaya: ['Sedih berat atau pikiran menyakiti diri selama berhenti merokok atau memakai obat.'],
 kontrol: 'Kontrol ke layanan berhenti merokok; hubungi Quitline Kemenkes 0800-177-6565.',
 tb: ['Apa rencana Anda saat keinginan merokok datang?'],
 src: ['WHO Tobacco cessation guideline 2024', 'NHS Better Health Quit smoking'],
 vb: '',
 cat: 'Belum dicocokkan ke sumber pasien. Cek ulang nomor Quitline.'
}

});
