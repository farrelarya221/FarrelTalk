import type { GrammarSeedItem } from "./types";

export const FR_GRAMMAR_EXT: GrammarSeedItem[] = [
  // =========================================================================
  // DELF A1 (4 baru + 3 lama = 7 total)
  // =========================================================================
  {
    levelCode: "DELF_A1",
    slug: "fr-a1-articles-partitifs-quantite",
    order: 7,
    pattern: "du / de la / de l' / des | Negatif & Kuantitas: de / d'",
    title: "Artikel Partitif & Ekspresi Kuantitas",
    summary:
      "Artikel partitif (du, de la, de l', des) digunakan untuk benda tak terhitung seperti makanan, minuman, atau konsep abstrak dalam jumlah tidak pasti (sebagian). Pada kalimat negatif dengan 'ne ... pas' (kecuali kata kerja 'être') serta setelah ungkapan kuantitas seperti 'beaucoup de', 'un peu de', atau 'un kilo de', semua bentuk partitif berubah menjadi 'de' atau 'd'' tanpa artikel.",
    examplesJson: [
      {
        native: "Le matin, je mange du pain avec de la confiture et je bois de l'eau.",
        reading: "le ma-tang, zye mangzy dy pang a-vek de la kong-fi-tyr e zye bwa de lo",
        translation: "Di pagi hari, saya makan roti dengan selai dan minum air.",
      },
      {
        native: "Je ne prends pas de sucre, mais je bois beaucoup de thé.",
        reading: "zye ne prang pa de sykr, me zye bwa bo-ku de te",
        translation: "Saya tidak memakai gula, tetapi saya minum banyak teh.",
      },
      {
        native: "Pour réussir, il faut de la patience et du courage.",
        reading: "pur re-y-sir, il fo de la pa-syangs e dy ku-razy",
        translation: "Untuk berhasil, diperlukan kesabaran dan keberanian.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat negatif berikut: 'Non merci, je ne bois pas ___ café le soir.'",
        options: ["du", "de", "de la"],
        correctIndex: 1,
        explanation:
          "Setelah negasi 'ne ... pas', artikel partitif 'du' berubah menjadi 'de' (tanpa artikel).",
      },
      {
        question: "Pilih bentuk yang tepat setelah ekspresi kuantitas: 'Il y a beaucoup ___ étudiants dans cette salle.'",
        options: ["des", "de", "d'"],
        correctIndex: 2,
        explanation:
          "Setelah 'beaucoup', selalu pakai 'de', dan di depan vokal ('étudiants') disingkat menjadi 'd''.",
      },
    ],
  },
  {
    levelCode: "DELF_A1",
    slug: "fr-a1-present-verbes-er-ir-re",
    order: 8,
    pattern: "-er (-e, -es, -e, -ons, -ez, -ent) | -ir (-is, -is, -it, -issons, -issez, -issent)",
    title: "Konjugasi Présent de l'Indicatif (Grup -er, -ir, -re)",
    summary:
      "Présent de l'indicatif dipakai untuk menyatakan kebiasaan, fakta umum, serta kejadian yang sedang berlangsung saat ini. Mayoritas kata kerja Prancis berakhiran -er (grup 1, misalnya 'parler') dan sangat teratur; akhiran -e, -es, dan -ent tidak dilafalkan. Grup 2 berakhiran -ir dengan sisipan -iss- pada bentuk jamak (misalnya 'finir' → nous finissons), sedangkan kata kerja tak beraturan penting seperti 'aller', 'faire', 'prendre', dan 'pouvoir' wajib dihafalkan sejak A1.",
    examplesJson: [
      {
        native: "Nous parlons français en classe et ils écoutent le professeur.",
        reading: "nu par-long frang-se ang klas e il ze-kut le pro-fe-seur",
        translation: "Kami berbicara bahasa Prancis di kelas dan mereka mendengarkan guru.",
      },
      {
        native: "Vous finissez votre travail à dix-huit heures chaque jour.",
        reading: "vu fi-ni-se votr tra-vay a di-zwi-teur syak zyur",
        translation: "Anda menyelesaikan pekerjaan Anda pada pukul enam sore setiap hari.",
      },
      {
        native: "Je prends le métro pendant que tu fais les courses.",
        reading: "zye prang le me-tro pang-dang ke ty fe le kurs",
        translation: "Saya naik metro sementara kamu berbelanja kebutuhan sehari-hari.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih konjugasi 'choisir' (grup 2, seperti 'finir') untuk subjek 'nous': 'Nous ___ ce restaurant.'",
        options: ["choisons", "choisissons", "choisissent"],
        correctIndex: 1,
        explanation:
          "Kata kerja grup 2 (-ir) menambahkan akhiran '-issons' untuk subjek 'nous' → 'nous choisissons'.",
      },
      {
        question: "Lengkapi dengan bentuk présent dari 'travailler': 'Mes amis ___ à Lyon.'",
        options: ["travaille", "travaillons", "travaillent"],
        correctIndex: 2,
        explanation:
          "Subjek jamak orang ketiga ('Mes amis' = ils) pada kata kerja -er memakai akhiran '-ent' yang tidak dibaca: 'travaillent'.",
      },
    ],
  },
  {
    levelCode: "DELF_A1",
    slug: "fr-a1-adjectifs-possessifs-accord",
    order: 9,
    pattern: "mon/ma/mes | ton/ta/tes | son/sa/ses | notre/votre/leur + Kesesuaian Adjektiva",
    title: "Adjektiva Kepemilikan & Kesesuaian Gender/Jumlah",
    summary:
      "Adjektiva kepemilikan (adjectifs possessifs) selalu menyesuaikan gender dan jumlah benda yang dimiliki, bukan gender pemiliknya (contoh: 'son frère' bisa berarti 'saudara laki-lakinya [pria/wanita]'). Khusus sebelum kata benda feminin tunggal yang diawali vokal atau 'h' bisu, gunakan bentuk maskulin 'mon, ton, son' demi kelancaran bunyi (contoh: 'mon amie', 'son université'). Sementara itu, kata sifat umumnya diletakkan setelah kata benda dan menambahkan -e (feminin) serta -s (jamak).",
    examplesJson: [
      {
        native: "C'est mon université et voici ma nouvelle chambre étudiante.",
        reading: "se mong ny-ni-ver-si-te e vwa-si ma nu-vel syangbr e-ty-dyangt",
        translation: "Ini universitas saya dan ini kamar mahasiswa baru saya.",
      },
      {
        native: "Paul cherche ses clés et son téléphone portable.",
        reading: "pol syersy se kle e song te-le-fon por-tabl",
        translation: "Paul mencari kunci-kuncinya dan ponselnya.",
      },
      {
        native: "Elle porte une robe bleue très élégante.",
        reading: "el port yn rob bleu tre ze-le-gangt",
        translation: "Ia mengenakan gaun biru yang sangat elegan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk kepemilikan yang tepat untuk 'adresse' (feminin, berawal vokal): 'Quelle est ___ adresse ?'",
        options: ["ta", "ton", "tes"],
        correctIndex: 1,
        explanation:
          "Meski 'adresse' feminin, karena diawali vokal 'a', 'ta' wajib diganti menjadi 'ton' ('ton adresse').",
      },
      {
        question: "Lengkapi kesesuaian adjektiva: 'Ce sont des villes ___ (grand).'",
        options: ["grands", "grande", "grandes"],
        correctIndex: 2,
        explanation:
          "'Villes' adalah kata benda feminin jamak, sehingga adjektiva 'grand' berubah menjadi 'grandes'.",
      },
    ],
  },
  {
    levelCode: "DELF_A1",
    slug: "fr-a1-questions-interrogation",
    order: 10,
    pattern: "Intonasi | Est-ce que + S + V ? | Inversi (V-S ?) | Où / Quand / Pourquoi / Quel(le)",
    title: "Tiga Register Kalimat Tanya & Kata Tanya Dasar",
    summary:
      "Bahasa Prancis memiliki tiga cara membentuk pertanyaan: intonasi naik untuk percakapan santai ('Tu viens ?'), struktur standar 'Est-ce que + Subjek + Verba' untuk situasi sehari-hari maupun ujian DELF, serta inversi 'Verba-Subjek' untuk register formal ('Parlez-vous français ?'). Kata tanya 'quel' harus menyesuaikan gender dan jumlah kata benda yang ditanyakan (quel, quelle, quels, quelles).",
    examplesJson: [
      {
        native: "Est-ce que vous habitez près de la gare ?",
        reading: "es ke vu za-bi-te pre de la gar",
        translation: "Apakah Anda tinggal dekat stasiun kereta?",
      },
      {
        native: "Quelle langue parlez-vous à la maison ?",
        reading: "kel langg par-le-vu a la me-zong",
        translation: "Bahasa apa yang Anda gunakan di rumah?",
      },
      {
        native: "Combien coûte ce billet de train pour Strasbourg ?",
        reading: "kong-byang kut se bi-ye de trang pur straz-bur",
        translation: "Berapa harga tiket kereta ini menuju Strasbourg?",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk 'quel' yang benar: '___ sont vos horaires d'ouverture ?' (horaire = maskulin)",
        options: ["Quel", "Quels", "Quelles"],
        correctIndex: 1,
        explanation:
          "'Horaires' berbentuk maskulin jamak, sehingga bentuk kata tanyanya adalah 'Quels'.",
      },
      {
        question: "Mana bentuk inversi formal yang benar untuk 'Il parle français'?",
        options: ["Parle-il français ?", "Parle-t-il français ?", "Est-ce qu'il parle-t-il français ?"],
        correctIndex: 1,
        explanation:
          "Saat kata kerja berakhiran vokal diinversi dengan 'il/elle/on', disisipkan '-t-' demi bunyi: 'Parle-t-il ?'.",
      },
    ],
  },

  // =========================================================================
  // DELF A2 (5 baru + 2 lama = 7 total)
  // =========================================================================
  {
    levelCode: "DELF_A2",
    slug: "fr-a2-imparfait-formation-emploi",
    order: 11,
    pattern: "Akar 'nous' (présent) + -ais, -ais, -ait, -ions, -iez, -aient",
    title: "Imparfait: Kebiasaan, Latar & Deskripsi Masa Lalu",
    summary:
      "Imparfait dibentuk secara sangat teratur dengan mengambil bentuk 'nous' pada kala présent, membuang akhiran '-ons', lalu menambahkan akhiran -ais, -ais, -ait, -ions, -iez, -aient (satu-satunya pengecualian akar adalah 'être' → 'ét-'). Kala ini digunakan untuk mendeskripsikan suasana, kondisi fisik/emosi, usia, serta kebiasaan berulang di masa lampau tanpa batas waktu yang tegas.",
    examplesJson: [
      {
        native: "Quand j'étais enfant, j'habitais dans une petite maison près de la mer.",
        reading: "kang zye-te zang-fang, zya-bi-te dang zyn pe-tit me-zong pre de la mer",
        translation: "Ketika masih kecil, saya tinggal di sebuah rumah kecil dekat laut.",
      },
      {
        native: "Chaque dimanche, nous faisions une longue promenade au parc.",
        reading: "syak di-mangsy, nu fe-zyong zyn longg pro-me-nad o park",
        translation: "Setiap hari Minggu, kami biasa berjalan-jalan santai di taman.",
      },
      {
        native: "Il faisait beau et les oiseaux chantaient dans le jardin.",
        reading: "il fe-ze bo e le zwa-zo syang-te dang le zyar-dang",
        translation: "Cuaca saat itu cerah dan burung-burung bernyanyi di kebun.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk imparfait dari 'finir' (nous finissons) untuk subjek 'ils' adalah...",
        options: ["finissaient", "finisaient", "finirent"],
        correctIndex: 0,
        explanation:
          "Dari 'nous finissons', akar yang diambil adalah 'finiss-', lalu ditambah '-aient' → 'ils finissaient'.",
      },
      {
        question: "Lengkapi kalimat kebiasaan masa lalu: 'Avant, tu ___ (être) toujours ponctuel.'",
        options: ["as été", "es", "étais"],
        correctIndex: 2,
        explanation:
          "Akar imparfait untuk 'être' adalah 'ét-', sehingga untuk subjek 'tu' menjadi 'tu étais'.",
      },
    ],
  },
  {
    levelCode: "DELF_A2",
    slug: "fr-a2-passe-compose-vs-imparfait",
    order: 12,
    pattern: "Imparfait (latar / sedang terjadi) + Passé Composé (aksi utama / menyela)",
    title: "Kontras Passé Composé vs Imparfait dalam Narasi",
    summary:
      "Dalam bercerita di masa lalu, Imparfait berfungsi sebagai latar belakang, deskripsi keadaan, atau aksi yang sedang berlangsung, sedangkan Passé Composé menandai peristiwa utama yang singkat, berurutan, selesai, atau tiba-tiba menyela. Penanda waktu seperti 'toujours, souvent, autrefois' cenderung memicu Imparfait, sementara 'soudain, tout à coup, hier, trois fois' memicu Passé Composé.",
    examplesJson: [
      {
        native: "Je dormais profondément quand le téléphone a sonné.",
        reading: "zye dor-me pro-fong-de-mang kang le te-le-fon a so-ne",
        translation: "Saya sedang tidur pulas ketika telepon berdering.",
      },
      {
        native: "Il pleuvait fort, alors nous avons décidé de prendre un taxi.",
        reading: "il pleu-ve for, a-lor nu za-vong de-si-de de prangdr ang tak-si",
        translation: "Saat itu hujan turun deras, jadi kami memutuskan naik taksi.",
      },
      {
        native: "Autrefois il fumait beaucoup, mais l'année dernière il a arrêté.",
        reading: "o-tre-fwa il fy-me bo-ku, me la-ne der-nyer il a a-re-te",
        translation: "Dahulu ia banyak merokok, tetapi tahun lalu ia berhenti.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih pasangan kala yang tepat: 'Pendant que je ___ (marcher) dans la rue, j'___ (rencontrer) Claire.'",
        options: [
          "ai marché / rencontrais",
          "marchais / ai rencontré",
          "marchais / rencontrais",
        ],
        correctIndex: 1,
        explanation:
          "Aksi latar yang sedang berlangsung memakai Imparfait ('je marchais'), sedangkan pertemuan mendadak memakai Passé Composé ('j'ai rencontré').",
      },
      {
        question: "Kalimat mana yang menyatakan kejadian selesai dengan durasi terbatas?",
        options: [
          "J'ai vécu à Bordeaux pendant deux ans.",
          "Je vivais à Bordeaux chaque été.",
          "Il faisait froid ce matin-là.",
        ],
        correctIndex: 0,
        explanation:
          "Durasi terbatas yang sudah rampung ('pendant deux ans') menggunakan Passé Composé ('j'ai vécu').",
      },
    ],
  },
  {
    levelCode: "DELF_A2",
    slug: "fr-a2-futur-simple",
    order: 13,
    pattern: "Infinitif (atau akar khusus) + -ai, -as, -a, -ons, -ez, -ont",
    title: "Futur Simple: Prediksi, Janji & Rencana Jangka Panjang",
    summary:
      "Berbeda dari Futur Proche yang lebih akrab untuk rencana dekat, Futur Simple digunakan untuk prediksi, janji, jadwal resmi, serta rencana jangka panjang. Bentuk regulernya memakai infinitif utuh (buang huruf -e akhir pada kata kerja -re, seperti 'prendre' → 'prendr-') ditambah akhiran -ai, -as, -a, -ons, -ez, -ont. Beberapa verba penting punya akar khusus seperti 'être' (ser-), 'avoir' (aur-), 'aller' (ir-), 'faire' (fer-), 'pouvoir' (pourr-), dan 'voir' (verr-).",
    examplesJson: [
      {
        native: "L'année prochaine, je partirai étudier le droit à Toulouse.",
        reading: "la-ne pro-syen, zye par-ti-re e-ty-dye le drwa a tu-luz",
        translation: "Tahun depan, saya akan berangkat kuliah hukum di Toulouse.",
      },
      {
        native: "Si tu travailles régulièrement, tu réussiras ton examen.",
        reading: "si ty tra-vay re-gy-lyer-mang, ty re-y-si-ra tong nek-za-mang",
        translation: "Jika kamu belajar secara teratur, kamu akan lulus ujianmu.",
      },
      {
        native: "Nous serons ravis de vous accueillir et nous ferons de notre mieux.",
        reading: "nu se-rong ra-vi de vu za-keu-yir e nu fe-rong de notr myeu",
        translation: "Kami akan sangat senang menyambut Anda dan akan melakukan yang terbaik.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk Futur Simple dari 'aller' untuk subjek 'nous' adalah...",
        options: ["allerons", "irons", "allons"],
        correctIndex: 1,
        explanation:
          "'Aller' memiliki akar tidak beraturan 'ir-' pada Futur Simple → 'nous irons'.",
      },
      {
        question: "Lengkapi klausa syarat tipe 1: 'S'il fait beau demain, nous ___ (faire) un pique-nique.'",
        options: ["faisons", "ferions", "ferons"],
        correctIndex: 2,
        explanation:
          "Pola syarat realistis adalah 'Si + Présent → Futur Simple'; akar futur 'faire' adalah 'fer-' → 'nous ferons'.",
      },
    ],
  },
  {
    levelCode: "DELF_A2",
    slug: "fr-a2-pronoms-cod-coi",
    order: 14,
    pattern: "COD: me, te, le/la/l', nous, vous, les | COI: me, te, lui, nous, vous, leur",
    title: "Kata Ganti Objek Langsung (COD) & Tidak Langsung (COI)",
    summary:
      "Pronom COD menggantikan objek langsung tanpa preposisi (menjawab 'qui/quoi ?'), sedangkan Pronom COI menggantikan objek orang yang didahului preposisi 'à' (misalnya 'parler à', 'téléphoner à', 'donner à'). Keduanya diletakkan tepat sebelum kata kerja terkonjugasi (atau sebelum infinitif jika ada dua kata kerja, misalnya 'je vais lui écrire'). Perhatikan bahwa pada Passé Composé dengan 'avoir', participe passé wajib disesuaikan dengan COD yang terletak di depannya.",
    examplesJson: [
      {
        native: "Tu connais cette chanson ? — Oui, je l'écoute souvent.",
        reading: "ty ko-ne set syang-song ? wi, zye le-kut su-vang",
        translation: "Kamu tahu lagu ini? — Ya, saya sering mendengarkannya.",
      },
      {
        native: "C'est l'anniversaire de Marie ; je vais lui offrir un livre.",
        reading: "se la-ni-ver-ser de ma-ri ; zye ve lwi o-frir ang livr",
        translation: "Hari ini ulang tahun Marie; saya akan memberinya sebuah buku.",
      },
      {
        native: "Ces lettres, je les ai écrites hier et je leur ai envoyé la réponse.",
        reading: "se letr, zye le ze e-krit yer e zye leur e ang-vwa-ye la re-pongs",
        translation: "Surat-surat ini sudah saya tulis kemarin dan saya telah mengirimkan balasan kepada mereka.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ganti objek 'à mes parents' (COI jamak): 'Je téléphone à mes parents' → 'Je ___ téléphone.'",
        options: ["les", "leur", "lui"],
        correctIndex: 1,
        explanation:
          "'Téléphoner à quelqu'un' memakai COI; untuk objek orang jamak ('mes parents'), pronom COI-nya adalah 'leur' (tanpa -s).",
      },
      {
        question: "Pilih kesesuaian participe passé yang tepat untuk 'La veste ? Je l'ai ___.' (acheter)",
        options: ["acheté", "achetée", "achetés"],
        correctIndex: 1,
        explanation:
          "COD 'l'' merujuk pada 'la veste' (feminin tunggal) dan diletakkan sebelum 'avoir', sehingga participe passé menjadi 'achetée'.",
      },
    ],
  },
  {
    levelCode: "DELF_A2",
    slug: "fr-a2-comparatif-superlatif",
    order: 15,
    pattern: "plus / moins / aussi + adj/adv + que | le/la/les plus + adj (+ de)",
    title: "Kalimat Perbandingan (Comparatif) & Superlatif",
    summary:
      "Untuk membandingkan sifat atau keterangan, gunakan 'plus ... que' (lebih), 'moins ... que' (kurang), dan 'aussi ... que' (sama ... dengan). Untuk membandingkan jumlah kata benda, gunakan 'plus de / moins de / autant de + nom + que'. Pada bentuk superlatif ('paling'), pakai artikel pasti 'le/la/les plus (atau moins)' dan preposisi 'de' untuk ruang lingkup; ingat bentuk tak beraturan 'bon → meilleur' dan 'bien → mieux'.",
    examplesJson: [
      {
        native: "Le TGV est plus rapide que la voiture, mais moins cher que l'avion.",
        reading: "le te-zye-ve e ply ra-pid ke la vwa-tyr, me mwang syer ke la-vyong",
        translation: "Kereta TGV lebih cepat daripada mobil, tetapi lebih murah daripada pesawat.",
      },
      {
        native: "C'est la meilleure boulangerie du quartier.",
        reading: "se la me-yeur bu-lang-zye-ri dy kar-tye",
        translation: "Ini adalah toko roti terbaik di lingkungan ini.",
      },
      {
        native: "Il a autant d'expérience que son collègue et il parle mieux français.",
        reading: "il a o-tang deks-pe-ryangs ke song ko-leg e il parl myeu frang-se",
        translation: "Ia memiliki pengalaman sebanyak rekannya dan berbicara bahasa Prancis dengan lebih baik.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih komparatif yang benar dari 'bon': 'Ce fromage est ___ que l'autre.'",
        options: ["plus bon", "mieux", "meilleur"],
        correctIndex: 2,
        explanation:
          "Bentuk komparatif dari adjektiva 'bon' selalu 'meilleur' (bukan 'plus bon'), sedangkan 'mieux' adalah komparatif dari adverbia 'bien'.",
      },
      {
        question: "Lengkapi perbandingan kata benda: 'Elle lit ___ livres que moi.' (sama banyak)",
        options: ["aussi de", "autant de", "aussi"],
        correctIndex: 1,
        explanation:
          "Di depan kata benda ('livres'), perbandingan setara selalu memakai 'autant de', bukan 'aussi'.",
      },
    ],
  },

  // =========================================================================
  // DELF B1 (5 baru + 1 lama = 6 total)
  // =========================================================================
  {
    levelCode: "DELF_B1",
    slug: "fr-b1-pronoms-y-en",
    order: 16,
    pattern: "y (tempat / à + benda) | en (du/de la/des / kuantitas / de + benda)",
    title: "Kata Ganti Adverbial 'y' dan 'en' serta Urutan Pronomina",
    summary:
      "Pronom 'y' menggantikan keterangan tempat (dengan à, en, dans, chez, sur) atau objek tak bernyawa yang diawali 'à' (misalnya 'penser à un projet' → 'j'y pense'). Pronom 'en' menggantikan benda dengan artikel partitif/indefinit, kuantitas (angka/ekspresi jumlah tetap diulang di akhir kalimat), atau frasa berpreposisi 'de' ('parler de ce film' → 'j'en parle'). Jika muncul bersama pronomina lain, 'y' dan 'en' selalu menempati posisi terakhir sebelum kata kerja (urutan: me/te/nous/vous → le/la/les → lui/leur → y → en).",
    examplesJson: [
      {
        native: "Tu vas souvent à la bibliothèque ? — Oui, j'y vais trois fois par semaine.",
        reading: "ty va su-vang a la bi-bli-yo-tek ? wi, zyi ve trwa fwa par se-men",
        translation: "Apakah kamu sering pergi ke perpustakaan? — Ya, saya pergi ke sana tiga kali seminggu.",
      },
      {
        native: "Tu veux des pommes ? — Oui, j'en prends trois kilos.",
        reading: "ty veu de pom ? wi, zyang prang trwa ki-lo",
        translation: "Kamu mau apel? — Ya, saya ambil tiga kilo.",
      },
      {
        native: "Ce stage m'intéresse vraiment ; je vais lui en parler demain.",
        reading: "se stazy mang-te-res vre-mang ; zye ve lwi ang par-le de-mang",
        translation: "Magang ini benar-benar menarik minat saya; saya akan membicarakannya kepadanya besok.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ganti 'à son avenir' dalam kalimat: 'Elle réfléchit à son avenir' → 'Elle ___ réfléchit.'",
        options: ["en", "y", "lui"],
        correctIndex: 1,
        explanation:
          "'Réfléchir à + benda/konsep' digantikan oleh 'y' ('Elle y réfléchit'). 'Lui' hanya untuk orang.",
      },
      {
        question: "Pilih jawaban yang benar untuk 'Vous avez des enfants ?'",
        options: [
          "Oui, j'en ai deux.",
          "Oui, je les ai deux.",
          "Oui, j'y ai deux.",
        ],
        correctIndex: 0,
        explanation:
          "Kata benda dengan artikel 'des' dan kuantitas angka ('deux') digantikan oleh 'en', sementara angkanya tetap dipertahankan di akhir.",
      },
    ],
  },
  {
    levelCode: "DELF_B1",
    slug: "fr-b1-conditionnel-present",
    order: 17,
    pattern: "Akar Futur Simple + Akhiran Imparfait (-ais, -ais, -ait, -ions, -iez, -aient)",
    title: "Conditionnel Présent: Sopan Santun, Saran & Pengandaian",
    summary:
      "Conditionnel Présent dibentuk dari akar Futur Simple ditambah akhiran Imparfait (contoh: 'pouvoir' → je pourrais, 'devoir' → tu devrais). Modus ini sangat sering dipakai untuk memperhalus permintaan ('je voudrais', 'pourriez-vous'), memberi saran ('à ta place, je ferais...'), menyampaikan berita yang belum terkonfirmasi, serta membentuk kalimat pengandaian masa kini/depan dengan pola 'Si + Imparfait → Conditionnel Présent'.",
    examplesJson: [
      {
        native: "Pourriez-vous m'envoyer le programme de la conférence par courriel ?",
        reading: "pu-rye-vu mang-vwa-ye le pro-gram de la kong-fe-rangs par ku-ryel",
        translation: "Bisakah Anda mengirimkan jadwal konferensi kepada saya melalui surel?",
      },
      {
        native: "Si j'avais plus de temps libre, j'apprendrais à jouer du piano.",
        reading: "si zya-ve ply de tang libr, zya-prang-dre a zyu-e dy pya-no",
        translation: "Seandainya saya punya lebih banyak waktu luang, saya akan belajar bermain piano.",
      },
      {
        native: "Tu devrais relire ta lettre de motivation avant de l'envoyer.",
        reading: "ty de-vre re-lir ta letr de mo-ti-va-syong a-vang de lang-vwa-ye",
        translation: "Sebaiknya kamu membaca ulang surat motivasimu sebelum mengirimkannya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat pengandaian tipe 2: 'Si nous habitions à Paris, nous ___ (aller) au musée chaque week-end.'",
        options: ["irons", "allions", "irions"],
        correctIndex: 2,
        explanation:
          "Setelah 'Si + Imparfait', klausa utama memakai Conditionnel Présent: akar 'ir-' + '-ions' → 'nous irions'.",
      },
      {
        question: "Bentuk Conditionnel Présent dari 'être' untuk 'il' adalah...",
        options: ["sera", "serait", "était"],
        correctIndex: 1,
        explanation:
          "Akar futur 'être' adalah 'ser-' ditambah akhiran imparfait '-ait' → 'il serait'.",
      },
    ],
  },
  {
    levelCode: "DELF_B1",
    slug: "fr-b1-pronoms-relatifs-simples",
    order: 18,
    pattern: "qui (subjek) | que/qu' (COD) | où (tempat/waktu) | dont (de + nom/verbe)",
    title: "Pronomina Relatif Sederhana (qui, que, où, dont)",
    summary:
      "Pronomina relatif menghubungkan dua klausa tanpa mengulang kata benda yang sama. Gunakan 'qui' sebagai subjek klausa anak (selalu diikuti langsung oleh kata kerja), 'que/qu'' sebagai objek langsung (diikuti subjek baru), 'où' untuk tempat atau keterangan waktu ('le jour où'), dan 'dont' untuk menggantikan unsur yang diawali preposisi 'de' (seperti 'parler de', 'avoir besoin de', atau relasi kepemilikan).",
    examplesJson: [
      {
        native: "C'est un professeur qui explique la grammaire avec beaucoup de clarté.",
        reading: "se tang pro-fe-seur ki eks-plik la gra-mer a-vek bo-ku de klar-te",
        translation: "Ia adalah seorang dosen yang menjelaskan tata bahasa dengan sangat jelas.",
      },
      {
        native: "Voici l'article que j'ai lu ce matin et dont je voulais te parler.",
        reading: "vwa-si lar-tikl ke zye ly se ma-tang e dong zye vu-le te par-le",
        translation: "Inilah artikel yang saya baca pagi ini dan yang ingin saya bicarakan denganmu.",
      },
      {
        native: "Je me souviens très bien de l'année où je suis arrivé en France.",
        reading: "zye me su-vyang tre byang de la-ne u zye swi za-ri-ve ang frangs",
        translation: "Saya ingat betul tahun ketika saya tiba di Prancis.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih pronom relatif yang tepat: 'C'est le dictionnaire ___ j'ai besoin pour mon examen.' (avoir besoin de)",
        options: ["que", "qui", "dont"],
        correctIndex: 2,
        explanation:
          "Ungkapan 'avoir besoin de' memakai preposisi 'de', sehingga wajib digantikan oleh pronom relatif 'dont'.",
      },
      {
        question: "Lengkapi: 'Le film ___ nous avons vu hier soir était passionnant.'",
        options: ["qui", "que", "dont"],
        correctIndex: 1,
        explanation:
          "'Le film' berfungsi sebagai objek langsung (COD) dari 'voir' dan diikuti subjek 'nous', sehingga memakai 'que'.",
      },
    ],
  },
  {
    levelCode: "DELF_B1",
    slug: "fr-b1-gerondif",
    order: 19,
    pattern: "en + akar 'nous' (présent) + -ant (pengecualian: en étant, en ayant, en sachant)",
    title: "Le Gérondif (en + Participe Présent): Cara, Keserentakan & Syarat",
    summary:
      "Gérondif dibentuk dari 'en' diikuti participe présent (akar 'nous' présent + '-ant', dengan tiga bentuk tak beraturan: 'en étant', 'en ayant', 'en sachant'). Konstruksi ini selalu tak berubah (invariabel) dan hanya boleh dipakai jika kedua aksi dilakukan oleh subjek yang sama. Fungsinya menyatakan dua aksi bersamaan ('sambil'), cara/sarana ('dengan'), syarat ('jika'), atau konsesi bila diawali 'tout en' ('meskipun sambil').",
    examplesJson: [
      {
        native: "Elle révise ses cours en écoutant de la musique classique.",
        reading: "el re-viz se kur ang ne-ku-tang de la my-zik kla-sik",
        translation: "Ia mengulang pelajarannya sambil mendengarkan musik klasik.",
      },
      {
        native: "C'est en pratiquant tous les jours que vous progresserez rapidement.",
        reading: "se tang pra-ti-kang tu le zyur ke vu pro-gre-se-re ra-pid-mang",
        translation: "Dengan berlatih setiap hari Anda akan berkembang dengan cepat.",
      },
      {
        native: "En partant dix minutes plus tôt, nous éviterons les embouteillages.",
        reading: "ang par-tang di mi-nyt ply to, nu ze-vi-te-rong le zang-bu-te-yazy",
        translation: "Jika berangkat sepuluh menit lebih awal, kita akan menghindari kemacetan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk gérondif yang tepat dari kata kerja 'savoir' adalah...",
        options: ["en savant", "en sachant", "en su"],
        correctIndex: 1,
        explanation:
          "'Savoir' adalah salah satu dari tiga pengecualian participe présent/gérondif → 'en sachant'.",
      },
      {
        question: "Syarat mutlak penggunaan gérondif dalam kalimat bahasa Prancis adalah...",
        options: [
          "Subjek gérondif dan subjek kata kerja utama harus sama",
          "Kata kerja utama harus berbentuk Passé Composé",
          "Participe présent harus disesuaikan dengan gender subjek",
        ],
        correctIndex: 0,
        explanation:
          "Gérondif selalu invariabel dan mewajibkan kesamaan subjek antara aksi pada 'en + -ant' dan klausa utama.",
      },
    ],
  },
  {
    levelCode: "DELF_B1",
    slug: "fr-b1-plus-que-parfait",
    order: 20,
    pattern: "Subjek + avoir/être (imparfait) + Participe Passé",
    title: "Plus-que-parfait: Kejadian Lebih Lampau Sebelum Masa Lalu",
    summary:
      "Plus-que-parfait dibentuk dengan kata kerja bantu 'avoir' atau 'être' dalam kala Imparfait diikuti Participe Passé (aturan pemilihan bantu dan kesesuaian sama persis dengan Passé Composé). Kala ini menandai peristiwa yang telah terjadi lebih dahulu sebelum kejadian lampau lain (Passé Composé atau Imparfait). Selain narasi, Plus-que-parfait juga penting untuk kalimat tak langsung di masa lalu dan pengandaian masa lampau.",
    examplesJson: [
      {
        native: "Quand je suis arrivé à la gare, le train était déjà parti.",
        reading: "kang zye swi za-ri-ve a la gar, le trang e-te de-zya par-ti",
        translation: "Ketika saya tiba di stasiun, kereta sudah berangkat sebelumnya.",
      },
      {
        native: "Elle a obtenu la bourse parce qu'elle avait préparé un excellent dossier.",
        reading: "el a op-te-ny la burs pars kel a-ve pre-pa-re ang nek-se-lang do-sye",
        translation: "Ia mendapatkan beasiswa itu karena sebelumnya telah menyiapkan berkas yang sangat baik.",
      },
      {
        native: "Nous n'avions jamais visité Lyon avant ce voyage.",
        reading: "nu na-vyong zya-me vi-zi-te lyong a-vang se vwa-yazy",
        translation: "Kami belum pernah mengunjungi Lyon sebelum perjalanan ini.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi Plus-que-parfait (kata kerja 'oublier'): 'Il n'a pas pu entrer car il ___ ses clés.'",
        options: ["a oublié", "avait oublié", "était oublié"],
        correctIndex: 1,
        explanation:
          "Lupa kunci terjadi lebih dulu daripada gagal masuk; 'oublier' memakai 'avoir' dalam imparfait → 'avait oublié'.",
      },
      {
        question: "Pilih bentuk Plus-que-parfait yang benar untuk 'elle' + 'se réveiller' (refleksif):",
        options: [
          "elle s'avait réveillée",
          "elle s'était réveillée",
          "elle s'est réveillée",
        ],
        correctIndex: 1,
        explanation:
          "Kata kerja refleksif selalu memakai bantu 'être', sehingga bentuk Plus-que-parfait-nya adalah 'elle s'était réveillée'.",
      },
    ],
  },

  // =========================================================================
  // DELF B2 (5 baru + 0 lama = 5 total)
  // =========================================================================
  {
    levelCode: "DELF_B2",
    slug: "fr-b2-subjonctif-conjonctions-doute",
    order: 21,
    pattern: "bien que / pour que / avant que / sans que + Subjonctif | je pense que (+ Ind.) vs je ne pense pas que (+ Subj.)",
    title: "Subjonctif setelah Konjungsi & Kontras Indicatif vs Subjonctif",
    summary:
      "Pada tingkat DELF B2, penguasaan batas antara Indicatif dan Subjonctif sangat menentukan nilai argumentasi. Konjungsi tujuan ('pour que, afin que'), konsesi ('bien que, quoique'), batas waktu ('avant que, jusqu'à ce que'), dan syarat/restriksi ('à condition que, sans que, à moins que') wajib diikuti Subjonctif. Sementara itu, kata kerja opini seperti 'penser, croire, trouver' memakai Indicatif dalam kalimat afirmatif (kepastian), tetapi beralih ke Subjonctif dalam bentuk negatif atau inversi tanya (ketidakpastian).",
    examplesJson: [
      {
        native: "Bien qu'il soit très jeune, il dirige déjà une équipe internationale.",
        reading: "byang kil swa tre zyeun, il di-rizy de-zya yn e-kip ang-ter-na-syo-nal",
        translation: "Meskipun ia masih sangat muda, ia sudah memimpin sebuah tim internasional.",
      },
      {
        native: "Je pense que cette réforme est utile, mais je ne pense pas qu'elle soit suffisante.",
        reading: "zye pangs ke set re-form e ty-til, me zye ne pangs pa kel swa sy-fi-zangt",
        translation: "Saya pikir reformasi ini berguna, tetapi saya tidak yakin reformasi ini cukup.",
      },
      {
        native: "Préparez tous les justificatifs avant que le délai ne soit dépassé.",
        reading: "pre-pa-re tu le zyys-ti-fi-ka-tif a-vang ke le de-le ne swa de-pa-se",
        translation: "Siapkan semua dokumen bukti sebelum tenggat waktunya terlewati.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih modus yang benar: 'Je ne crois pas qu'il ___ (pouvoir) venir ce soir.'",
        options: ["peut", "puisse", "pourra"],
        correctIndex: 1,
        explanation:
          "'Croire' dalam bentuk negatif ('je ne crois pas que') menyatakan keraguan sehingga wajib memakai Subjonctif: 'puisse'.",
      },
      {
        question: "Manakah konjungsi berikut yang diikuti Indicatif (BUKAN Subjonctif)?",
        options: ["bien que", "pour que", "parce que"],
        correctIndex: 2,
        explanation:
          "'Parce que' menyatakan sebab faktual dan selalu diikuti Indicatif, sedangkan 'bien que' dan 'pour que' menuntut Subjonctif.",
      },
    ],
  },
  {
    levelCode: "DELF_B2",
    slug: "fr-b2-subjonctif-passe",
    order: 22,
    pattern: "que + Subjek + avoir/être (subjonctif présent) + Participe Passé",
    title: "Subjonctif Passé: Aksi Selesai dalam Klausa Subjonctif",
    summary:
      "Subjonctif Passé dibentuk dari konjugasi Subjonctif Présent kata kerja bantu 'avoir' (aie, aies, ait, ayons, ayez, aient) atau 'être' (sois, sois, soit, soyons, soyez, soient) ditambah Participe Passé. Kala ini digunakan ketika peristiwa dalam klausa anak telah selesai terjadi SEBELUM waktu kata kerja utama (anterioritas), misalnya untuk mengungkapkan penyesalan, kelegaan, keraguan, atau syarat batas waktu yang sudah rampung.",
    examplesJson: [
      {
        native: "Je suis ravi que vous ayez obtenu votre diplôme avec mention.",
        reading: "zye swi ra-vi ke vu ze-ye op-te-ny votr di-plom a-vek mang-syong",
        translation: "Saya sangat senang bahwa Anda telah meraih ijazah Anda dengan predikat pujian.",
      },
      {
        native: "Bien qu'elle soit partie très tôt, elle a raté son avion.",
        reading: "byang kel swa par-ti tre to, el a ra-te song na-vyong",
        translation: "Meskipun ia telah berangkat sangat pagi, ia tetap ketinggalan pesawatnya.",
      },
      {
        native: "Il faut que tu aies terminé ce rapport avant vendredi midi.",
        reading: "il fo ke ty e ter-mi-ne se ra-por a-vang vang-dre-di mi-di",
        translation: "Kamu harus sudah menyelesaikan laporan ini sebelum Jumat siang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi dengan Subjonctif Passé ('arriver' memakai 'être'): 'Je regrette qu'ils ___ en retard.'",
        options: ["sont arrivés", "soient arrivés", "aient arrivés"],
        correctIndex: 1,
        explanation:
          "Setelah ekspresi emosi 'je regrette que' untuk aksi yang sudah terjadi, gunakan Subjonctif Passé dengan 'être' → 'soient arrivés'.",
      },
      {
        question: "Pilih bentuk Subjonctif Passé untuk 'nous' + 'comprendre': 'Il est dommage que nous n'___ pas la consigne.'",
        options: ["ayons compris", "avons compris", "soyons compris"],
        correctIndex: 0,
        explanation:
          "'Comprendre' memakai bantu 'avoir'; Subjonctif Présent 'avoir' untuk 'nous' adalah 'ayons' → 'ayons compris'.",
      },
    ],
  },
  {
    levelCode: "DELF_B2",
    slug: "fr-b2-conditionnel-passe-hypothese",
    order: 23,
    pattern: "Si + Plus-que-parfait → Conditionnel Passé (avoir/être cond. + Participe Passé)",
    title: "Conditionnel Passé & Pengandaian Kontrafaktual Masa Lalu",
    summary:
      "Conditionnel Passé dibentuk dari 'avoir' atau 'être' dalam Conditionnel Présent (aurais, serais, dll.) diikuti Participe Passé. Kala ini dipakai untuk pengandaian masa lalu yang tidak terwujud (Tipe 3: 'Si + Plus-que-parfait → Conditionnel Passé'), menyatakan penyesalan ('j'aurais dû'), teguran halus ('tu aurais pu me prévenir'), serta melaporkan informasi media yang belum dipastikan kebenarannya di masa lampau.",
    examplesJson: [
      {
        native: "Si j'avais connu cette bourse plus tôt, j'aurais déposé ma candidature.",
        reading: "si zya-ve ko-ny set burs ply to, zyo-re de-po-ze ma kang-di-da-tyr",
        translation: "Seandainya dulu saya mengetahui beasiswa ini lebih awal, saya pasti sudah mengajukan lamaran.",
      },
      {
        native: "Tu aurais dû vérifier les horaires avant de partir à la gare.",
        reading: "ty o-re dy ve-ri-fye le zo-rer a-vang de par-tir a la gar",
        translation: "Seharusnya kamu memeriksa jadwal terlebih dahulu sebelum berangkat ke stasiun.",
      },
      {
        native: "Selon la presse, l'accord aurait été signé hier soir à Bruxelles.",
        reading: "se-long la pres, la-kor o-re e-te si-nye yer swar a bry-sel",
        translation: "Menurut pers, kesepakatan tersebut kabarnya telah ditandatangani kemarin malam di Brussel.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi pengandaian masa lalu: 'Si elle avait pris le train précédent, elle ___ (arriver) à l'heure.'",
        options: ["serait arrivée", "arriverait", "avait arrivé"],
        correctIndex: 0,
        explanation:
          "'Si + Plus-que-parfait' berpasangan dengan Conditionnel Passé; 'arriver' memakai 'être' dan disesuaikan feminin → 'serait arrivée'.",
      },
      {
        question: "Fungsi Conditionnel Passé dalam kalimat berita 'Le ministre aurait démissionné' adalah...",
        options: [
          "Menyatakan fakta sejarah yang pasti",
          "Menyatakan informasi yang belum terkonfirmasi secara resmi",
          "Memberi perintah sopan kepada pembaca",
        ],
        correctIndex: 1,
        explanation:
          "Dalam gaya jurnalistik Prancis, Conditionnel (Présent/Passé) digunakan untuk menjaga jarak atas kabar yang belum terverifikasi.",
      },
    ],
  },
  {
    levelCode: "DELF_B2",
    slug: "fr-b2-voix-passive",
    order: 24,
    pattern: "Subjek Pasif + être (sesuai kala) + Participe Passé (disesuaikan) + par/de + Agen",
    title: "Kalimat Pasif (Voix Passive) & Alternatif Natural (on / pronominal)",
    summary:
      "Kalimat pasif hanya dapat dibentuk dari kata kerja transitif langsung (memiliki COD) dengan mengonjugasikan 'être' sesuai kala kalimat aktif, diikuti Participe Passé yang wajib menyesuaikan gender dan jumlah subjek pasif. Pelaku (agen) umumnya diperkenalkan oleh 'par', tetapi memakai 'de' untuk kata kerja emosi, pengetahuan, atau keadaan ('aimé de tous', 'entouré d'arbres'). Catatan penting gaya bahasa: bahasa Prancis sering menghindari pasif yang kaku dengan memakai subjek aktif 'on' atau verba pronominal pasif ('Ce livre se vend bien').",
    examplesJson: [
      {
        native: "Cette loi a été votée par le Parlement le mois dernier.",
        reading: "set lwa a e-te vo-te par le par-le-mang le mwa der-nye",
        translation: "Undang-undang ini telah disahkan oleh Parlemen bulan lalu.",
      },
      {
        native: "La ville est entourée de montagnes et appréciée de tous les voyageurs.",
        reading: "la vil e tang-tu-re de mong-tany e a-pre-sye de tu le vwa-ya-zyeur",
        translation: "Kota itu dikelilingi pegunungan dan disukai oleh semua pelancong.",
      },
      {
        native: "En France, le fromage se mange généralement avant le dessert.",
        reading: "ang frangs, le fro-mazy se mangzy zye-ne-ral-mang a-vang le de-ser",
        translation: "Di Prancis, keju umumnya disantap sebelum hidangan penutup.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah ke pasif (kala Passé Composé): 'Les chercheurs ont publié les résultats.' → 'Les résultats ___ par les chercheurs.'",
        options: ["sont publiés", "ont été publiés", "ont été publié"],
        correctIndex: 1,
        explanation:
          "Kala Passé Composé pasif memakai 'ont été' + participe passé disesuaikan dengan 'les résultats' (maskulin jamak) → 'ont été publiés'.",
      },
      {
        question: "Pilih preposisi agen yang tepat untuk kata kerja emosi/penghargaan: 'Ce professeur est respecté ___ tous ses étudiants.'",
        options: ["de", "par", "à"],
        correctIndex: 0,
        explanation:
          "Kata kerja perasaan atau penghargaan ('aimer, respecter, apprécier, connaître') umumnya memakai preposisi 'de' dalam kalimat pasif.",
      },
    ],
  },
  {
    levelCode: "DELF_B2",
    slug: "fr-b2-pronoms-relatifs-composes",
    order: 25,
    pattern: "Preposisi + lequel/laquelle/lesquels/lesquelles | auquel(s)/auxquelles | duquel/desquels/desquelles",
    title: "Pronomina Relatif Majemuk (lequel, auquel, duquel)",
    summary:
      "Pronomina relatif majemuk digunakan setelah preposisi ('dans, sur, avec, pour, sans, grâce à, à côté de') untuk merujuk pada benda atau konsep abstrak, dan wajib menyesuaikan gender serta jumlah antesedennya. Jika preposisinya adalah 'à', terjadi kontraksi 'auquel, à laquelle, auxquels, auxquelles'; jika berbentuk frasa preposisi berakhiran 'de' ('à cause de, près de, au sujet de'), gunakan 'duquel, de laquelle, desquels, desquelles'. Untuk merujuk pada orang, setelah preposisi sederhana lebih lazim memakai 'qui' ('l'ami avec qui je travaille').",
    examplesJson: [
      {
        native: "Voici la salle dans laquelle se déroulera la soutenance de mémoire.",
        reading: "vwa-si la sal dang la-kel se de-ru-le-ra la su-te-nangs de me-mwar",
        translation: "Inilah ruangan tempat sidang tesis akan berlangsung.",
      },
      {
        native: "Le projet auquel nous participons vise à réduire les déchets plastiques.",
        reading: "le pro-zye o-kel nu par-ti-si-pong viz a re-dwir le de-sye plas-tik",
        translation: "Proyek yang kami ikuti bertujuan mengurangi sampah plastik.",
      },
      {
        native: "C'est une crise à cause de laquelle de nombreuses entreprises ont fermé.",
        reading: "se tyn kriz a koz de la-kel de nong-breuz zang-tre-priz ong fer-me",
        translation: "Itu adalah krisis yang karenanya banyak perusahaan tutup.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi (verba 's'intéresser à', anteseden 'les questions' = feminin jamak): 'Les questions ___ je m'intéresse sont complexes.'",
        options: ["auxquels", "auxquelles", "desquelles"],
        correctIndex: 1,
        explanation:
          "'S'intéresser à' + 'les questions' (feminin jamak) berkontraksi menjadi 'auxquelles'.",
      },
      {
        question: "Lengkapi: 'L'immeuble en face ___ j'habite date du XIXe siècle.' (en face de + maskulin tunggal)",
        options: ["duquel", "auquel", "de lequel"],
        correctIndex: 0,
        explanation:
          "Preposisi 'de' + 'lequel' (maskulin tunggal merujuk 'l'immeuble') wajib berkontraksi menjadi 'duquel'.",
      },
    ],
  },

  // =========================================================================
  // DALF C1 (5 baru + 0 lama = 5 total)
  // =========================================================================
  {
    levelCode: "DALF_C1",
    slug: "fr-c1-concordance-des-temps",
    order: 26,
    pattern: "Verba Pengantar Lampau + que → Présent→Imparfait | P.C.→P.Q.P. | Futur→Cond. Prés. | Futur Ant.→Cond. Passé",
    title: "Concordance des Temps dalam Kalimat Tak Langsung (Discours Indirect)",
    summary:
      "Ketika kata kerja pengantar ('dire, affirmer, répondre, expliquer') berada dalam kala lampau (Passé Composé, Imparfait, Passé Simple), kata kerja dalam klausa anak wajib mengalami pergeseran kala (concordance des temps): Présent menjadi Imparfait, Passé Composé menjadi Plus-que-parfait, Futur Simple menjadi Conditionnel Présent, dan Futur Antérieur menjadi Conditionnel Passé. Selain itu, penanda waktu juga ikut bergeser ('aujourd'hui → ce jour-là', 'hier → la veille', 'demain → le lendemain'). Jika verba pengantar berada dalam Présent atau Futur, tidak ada perubahan kala.",
    examplesJson: [
      {
        native: "Il a expliqué qu'il avait envoyé le dossier la veille et qu'il attendrait la réponse.",
        reading: "il a eks-pli-ke ki la-ve tang-vwa-ye le do-sye la vey e ki la-tang-dre la re-pongs",
        translation: "Ia menjelaskan bahwa ia telah mengirimkan berkas sehari sebelumnya dan akan menunggu jawabannya.",
      },
      {
        native: "La directrice a annoncé que la conférence aurait lieu le lendemain matin.",
        reading: "la di-rek-tris a a-nong-se ke la kong-fe-rangs o-re lyeu le lang-de-mang ma-tang",
        translation: "Ibu direktur mengumumkan bahwa konferensi akan berlangsung keesokan paginya.",
      },
      {
        native: "Ils m'ont assuré qu'ils auraient terminé l'audit avant la fin du mois.",
        reading: "il mong ta-sy-re kil zo-re ter-mi-ne lo-dit a-vang la fang dy mwa",
        translation: "Mereka meyakinkan saya bahwa mereka akan sudah menyelesaikan audit sebelum akhir bulan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah ke discours indirect: Paul a dit : « Je partirai demain. » → Paul a dit qu'il ___.",
        options: [
          "partira le lendemain",
          "partirait le lendemain",
          "était parti la veille",
        ],
        correctIndex: 1,
        explanation:
          "Karena pengantarnya lampau ('a dit'), Futur Simple ('partirai') bergeser menjadi Conditionnel Présent ('partirait') dan 'demain' menjadi 'le lendemain'.",
      },
      {
        question: "Ubah ke discours indirect: Elle a affirmé : « J'ai déjà lu ce rapport. » → Elle a affirmé qu'elle ___.",
        options: [
          "lisait déjà ce rapport",
          "avait déjà lu ce rapport",
          "a déjà lu ce rapport",
        ],
        correctIndex: 1,
        explanation:
          "Passé Composé ('j'ai lu') dalam ujaran langsung bergeser menjadi Plus-que-parfait ('avait lu') di belakang verba pengantar lampau.",
      },
    ],
  },
  {
    levelCode: "DALF_C1",
    slug: "fr-c1-participe-present-adjectif-verbal",
    order: 27,
    pattern: "Participe présent (invariabel, + objek/keterangan) vs Adjectif verbal (variabel) | ayant/étant + P.P.",
    title: "Participe Présent, Participe Composé & Adjectif Verbal",
    summary:
      "Pada tulisan akademik dan sintetis DALF C1, Participe Présent (bentuk -ant tanpa 'en') serta Participe Composé ('ayant/étant + P.P.') dipakai untuk memadatkan klausa relatif ('qui...') atau klausa sebab ('comme / parce que...'). Participe Présent selalu invariabel dan sering membawa objek atau negasi, sedangkan Adjectif Verbal berfungsi sebagai kata sifat murni yang berubah sesuai gender/jumlah. Waspadai perbedaan ejaan pada pasangan tertentu: 'convainquant / convaincant', 'négligeant / négligent', 'précédant / précédent', 'fatiguant / fatigant'.",
    examplesJson: [
      {
        native: "Les candidats ayant obtenu une moyenne supérieure à quatorze seront convoqués à l'oral.",
        reading: "le kang-di-da e-yang op-te-ny yn mwa-yen sy-pe-ryeur a ka-torz se-rong kong-vo-ke a lo-ral",
        translation: "Para kandidat yang telah memperoleh nilai rata-rata di atas 14 akan dipanggil untuk ujian lisan.",
      },
      {
        native: "Elle a présenté des arguments convaincants, convainquant ainsi l'ensemble du jury.",
        reading: "el a pre-zang-te de zar-gy-mang kong-vang-kang, kong-vang-kang ang-si lang-sangbl dy zy-ri",
        translation: "Ia menyampaikan argumen-argumen yang meyakinkan, sehingga berhasil meyakinkan seluruh dewan juri.",
      },
      {
        native: "Ne disposant pas de données fiables, le comité a reporté sa décision.",
        reading: "ne dis-po-zang pa de do-ne fyabl, le ko-mi-te a re-por-te sa de-si-zyong",
        translation: "Karena tidak memiliki data yang andal, komite menunda keputusannya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk yang tepat (sebagai kata sifat untuk 'une journée'): 'Nous avons vécu une journée très ___.'",
        options: ["fatiguante", "fatigante", "fatiguant"],
        correctIndex: 1,
        explanation:
          "Adjectif verbal dari 'fatiguer' kehilangan huruf 'u' dan menyesuaikan gender feminin → 'fatigante'.",
      },
      {
        question: "Pilih bentuk Participe Présent (invariabel, diikuti objek 'leurs devoirs'): 'Des élèves ___ leurs devoirs risquent d'échouer.'",
        options: ["négligents", "négligeants", "négligeant"],
        correctIndex: 2,
        explanation:
          "Karena membawa objek langsung ('leurs devoirs'), ini adalah Participe Présent yang invariabel dan tetap mempertahankan 'e' → 'négligeant'.",
      },
    ],
  },
  {
    levelCode: "DALF_C1",
    slug: "fr-c1-articulateurs-concession-opposition",
    order: 28,
    pattern: "bien que / quoique (+ Subj.) | malgré / en dépit de (+ Nom) | avoir beau (+ Inf.) | tandis que / or (+ Ind.)",
    title: "Artikulator Logika Akademik: Konsesi & Oposisi Tingkat Lanjut",
    summary:
      "Kemahiran berargumen pada DALF C1 menuntut ketepatan memilih konektor serta konstruksi gramatikal yang mengikutinya. Untuk konsesi (fakta bertolak belakang dari ekspektasi), bedakan 'bien que / quoique + Subjonctif', 'malgré / en dépit de + Nom' (jangan pernah memakai *malgré que* dalam ujian), serta 'avoir beau + Infinitif' ('meskipun sudah bersusah payah...'). Untuk oposisi atau kontras langsung dua fakta, gunakan 'alors que / tandis que + Indicatif', 'en revanche', 'contrairement à + Nom', atau konjungsi 'or' untuk memunculkan premis pembanding dalam silogisme.",
    examplesJson: [
      {
        native: "En dépit des avancées technologiques, la fracture numérique demeure préoccupante.",
        reading: "ang de-pi de za-vang-se tek-no-lo-zyik, la frak-tyr ny-me-rik de-meur pre-o-ky-pangt",
        translation: "Meskipun ada kemajuan teknologi, kesenjangan digital tetap mengkhawatirkan.",
      },
      {
        native: "Il a beau multiplier les réformes, le chômage structurel recule très lentement.",
        reading: "il a bo myl-ti-pli-ye le re-form, le syo-mazy stryk-ty-rel re-kyl tre langt-mang",
        translation: "Meskipun ia berkali-kali menggulirkan reformasi, pengangguran struktural menurun sangat lambat.",
      },
      {
        native: "Le secteur industriel décroît, tandis que les services numériques connaissent un essor remarquable.",
        reading: "le sek-teur ang-dys-tri-yel de-krwa, tang-di ke le ser-vis ny-me-rik ko-nes tang ne-sor re-mar-kabl",
        translation: "Sektor industri menyusut, sedangkan layanan digital mengalami pertumbuhan pesat yang mencolok.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat yang benar secara tata bahasa akademik untuk menyatakan konsesi:",
        options: [
          "Malgré qu'il pleuve, la manifestation continue.",
          "Malgré la pluie, la manifestation continue.",
          "Bien que la pluie, la manifestation continue.",
        ],
        correctIndex: 1,
        explanation:
          "'Malgré' selalu diikuti kata benda ('la pluie'), sedangkan 'bien que' wajib diikuti klausa berverba Subjonctif.",
      },
      {
        question: "Lengkapi ekspresi 'avoir beau': 'Nous ___ expliquer la règle, certains font encore la même erreur.'",
        options: ["avons beau", "sommes beaux", "avons beau de"],
        correctIndex: 0,
        explanation:
          "Struktur idiomatik 'avoir beau + infinitif' (tanpa preposisi 'de') selalu mengonjugasikan 'avoir' sementara 'beau' tetap invariabel.",
      },
    ],
  },
  {
    levelCode: "DALF_C1",
    slug: "fr-c1-nominalisation-style-academique",
    order: 29,
    pattern: "Klausa Verbal → Frasa Nomina (-tion, -ment, -age, -ance, -ité, -ure) + Komplemen Nomina",
    title: "Nominalisasi & Pemadatan Kalimat Gaya Akademik/Jurnalistik",
    summary:
      "Nominalisasi mengubah kata kerja atau kata sifat menjadi kata benda inti (menggunakan sufiks seperti -tion, -ment, -age, -ance, -ité) sehingga satu klausa panjang dapat dipadatkan menjadi frasa nomina yang ringkas dan objektif. Teknik ini merupakan kunci utama menulis judul berita, laporan profesional, serta 'synthèse de documents' DALF C1 agar gagasan disajikan secara padat tanpa mengulang struktur 'que' berlebihan.",
    examplesJson: [
      {
        native: "L'augmentation rapide des loyers entraîne le départ des ménages modestes vers la périphérie.",
        reading: "log-mang-ta-syong ra-pid de lwa-ye ang-tren le de-par de me-nazy mo-dest ver la pe-ri-fe-ri",
        translation: "Kenaikan cepat harga sewa mengakibatkan perpindahan rumah tangga berpenghasilan menengah-bawah ke pinggiran kota.",
      },
      {
        native: "La mise en œuvre de cette politique exige une concertation préalable des acteurs locaux.",
        reading: "la miz ang neuvr de set po-li-tik eg-zizy yn kong-ser-ta-syong pre-a-labl de zak-teur lo-ko",
        translation: "Penerapan kebijakan ini menuntut musyawarah awal para pemangku kepentingan lokal.",
      },
      {
        native: "Face au vieillissement de la population, la réforme des retraites s'impose comme une priorité.",
        reading: "fas o vye-yis-mang de la po-py-la-syong, la re-form de re-tret sang-poz kom yn pri-yo-ri-te",
        translation: "Menghadapi penuaan populasi, reformasi dana pensiun muncul sebagai prioritas.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk nominalisasi paling akurat dari kalimat 'Les autorités ont fermé l'usine brutalement' adalah...",
        options: [
          "La fermeture brutale de l'usine par les autorités",
          "Le fermement brutal de l'usine",
          "La fermation brutale de l'usine",
        ],
        correctIndex: 0,
        explanation:
          "Nomina yang diturunkan dari 'fermer' adalah 'la fermeture', dan adverbia 'brutalement' berubah menjadi adjektiva 'brutale'.",
      },
      {
        question: "Padatkan frasa 'le fait que l'eau soit rare' menjadi frasa nomina akademik:",
        options: [
          "la rarité de l'eau",
          "la rareté de l'eau",
          "le rarement de l'eau",
        ],
        correctIndex: 1,
        explanation:
          "Bentuk kata benda baku dari adjektiva 'rare' adalah 'la rareté' (bukan *rarité).",
      },
    ],
  },
  {
    levelCode: "DALF_C1",
    slug: "fr-c1-futur-anterieur",
    order: 30,
    pattern: "Subjek + avoir/être (futur simple) + Participe Passé | dès que / quand + Futur Ant. → Futur Simple",
    title: "Futur Antérieur: Anterioritas Masa Depan & Dugaan Lampau",
    summary:
      "Futur Antérieur dibentuk dari 'avoir' atau 'être' dalam Futur Simple (aurai, serai, dll.) diikuti Participe Passé. Fungsi utamanya menyatakan suatu aksi yang akan sudah selesai sebelum aksi masa depan lain—wajib dipakai setelah konjungsi waktu 'quand, lorsque, dès que, aussitôt que, une fois que' (berbeda dengan bahasa Inggris yang memakai present perfect). Selain itu, Futur Antérieur juga memiliki nilai modal untuk menyatakan dugaan kuat atas peristiwa yang baru saja terjadi di masa lalu ('Il aura manqué son train').",
    examplesJson: [
      {
        native: "Dès que vous aurez validé votre inscription, vous recevrez une attestation officielle.",
        reading: "de ke vu zo-re va-li-de votr angs-krip-syong, vu re-se-vre yn a-tes-ta-syong o-fi-syel",
        translation: "Segera setelah Anda memvalidasi pendaftaran Anda, Anda akan menerima surat keterangan resmi.",
      },
      {
        native: "D'ici la fin de la décennie, la ville aura entièrement renouvelé son réseau de tramway.",
        reading: "di-si la fang de la de-se-ni, la vil o-ra ang-tyer-mang re-nu-ve-le song re-zo de tram-we",
        translation: "Menjelang akhir dekade ini, kota tersebut akan telah sepenuhnya memperbarui jaringan tremnya.",
      },
      {
        native: "Marc ne répond pas ; il aura sans doute oublié son téléphone au bureau.",
        reading: "mark ne re-pong pa ; il o-ra sang dut u-bli-ye song te-le-fon o by-ro",
        translation: "Marc tidak menjawab; kemungkinan besar ia lupa membawa ponselnya di kantor.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat anterioritas masa depan: 'Quand tu ___ (finir) de lire cet ouvrage, prête-le-moi.'",
        options: ["as fini", "auras fini", "finiras"],
        correctIndex: 1,
        explanation:
          "Setelah 'quand' untuk aksi yang selesai lebih dahulu di masa depan, bahasa Prancis menuntut Futur Antérieur ('auras fini').",
      },
      {
        question: "Apa nuansa makna Futur Antérieur dalam 'Elle n'est pas là ; elle sera restée bloquée dans les transports'?",
        options: [
          "Rencana pasti untuk besok",
          "Dugaan logis atas kejadian yang kemungkinan sudah terjadi",
          "Kewajiban yang harus dipatuhi",
        ],
        correctIndex: 1,
        explanation:
          "Penggunaan modal Futur Antérieur ('sera restée') mengekspresikan hipotesis atau dugaan masuk akal terhadap situasi lampau.",
      },
    ],
  },

  // =========================================================================
  // DALF C2 (5 baru + 0 lama = 5 total)
  // =========================================================================
  {
    levelCode: "DALF_C2",
    slug: "fr-c2-passe-simple-anterieur",
    order: 31,
    pattern: "Passé Simple: -a/-èrent | -it/-irent | -ut/-urent | Passé Antérieur: eut/fut + P.P.",
    title: "Passé Simple & Passé Antérieur dalam Sastra dan Tulisan Formal",
    summary:
      "Passé Simple adalah kala lampau naratif tulis yang menggantikan Passé Composé dalam karya sastra, biografi, teks sejarah, dan liputan pers bergaya tinggi (sering muncul pada dokumen bacaan DALF C2). Bentuknya terbagi menurut pola vokal khas (-a/-èrent untuk grup -er, -is/-it/-irent untuk -ir/-re tertentu, -us/-ut/-urent untuk verba seperti 'être → fut', 'avoir → eut', 'pouvoir → put', serta 'venir → vint'). Pasangannya adalah Passé Antérieur ('eut/fut + P.P.') yang dipakai setelah 'dès que, aussitôt que, à peine' untuk aksi tepat sebelum kejadian Passé Simple.",
    examplesJson: [
      {
        native: "Dès qu'elle eut achevé son discours, l'assemblée entière se leva pour l'applaudir.",
        reading: "de kel y ta-sye-ve song dis-kur, la-sang-ble ang-tyer se le-va pur la-plo-dir",
        translation: "Begitu ia selesai menyampaikan pidatonya, seluruh hadirin berdiri untuk bertepuk tangan.",
      },
      {
        native: "En 1789, la Révolution française bouleversa durablement l'ordre politique européen.",
        reading: "ang mil set sang ka-tre-vang-neuf, la re-vo-ly-syong frang-sez bul-ver-sa dy-ra-ble-mang lordr po-li-tik eu-ro-pe-ang",
        translation: "Pada tahun 1789, Revolusi Prancis mengguncang tatanan politik Eropa secara jangka panjang.",
      },
      {
        native: "Il sut immédiatement qu'une décision irréversible venait d'être prise.",
        reading: "il sy i-me-dyat-mang kyn de-si-zyong i-re-ver-sibl ve-ne detr priz",
        translation: "Ia langsung menyadari bahwa sebuah keputusan yang tak dapat ditarik kembali baru saja diambil.",
      },
    ],
    quickChecksJson: [
      {
        question: "Identifikasi kata kerja infinitif dari bentuk Passé Simple 'ils furent' dan 'elle vint':",
        options: [
          "faire & voir",
          "être & venir",
          "fuir & vaincre",
        ],
        correctIndex: 1,
        explanation:
          "'Furent' adalah Passé Simple dari 'être' (il fut / ils furent), sedangkan 'vint' adalah Passé Simple dari 'venir' (elle vint).",
      },
      {
        question: "Lengkapi pasangan Passé Antérieur + Passé Simple (aktif): 'Aussitôt que le ministre ___ (signer) le décret, la réforme entra en vigueur.'",
        options: ["eut signé", "avait signé", "a signé"],
        correctIndex: 0,
        explanation:
          "Setelah 'aussitôt que' yang diikuti Passé Simple ('entra'), kala anterioritas sastranya adalah Passé Antérieur ('eut signé').",
      },
    ],
  },
  {
    levelCode: "DALF_C2",
    slug: "fr-c2-ne-expletif-negation-soutenue",
    order: 32,
    pattern: "craindre que / avant que / à moins que / plus... que + ne (tanpa pas) | ne + savoir/pouvoir/oser/cesser",
    title: "'Ne' Ekspletif & Variasi Negasi Registre Soutenu",
    summary:
      "Dalam bahasa Prancis tulis tingkat tinggi, partikel 'ne' sering muncul TANPA 'pas' dengan dua fungsi berbeda. Pertama, 'ne explétif' sama sekali tidak bermakna negatif; ia hadir secara stilistik setelah verba kekhawatiran ('craindre que, avoir peur que'), pencegahan ('éviter que, empêcher que'), konjungsi tertentu ('avant que, à moins que, de peur que'), serta perbandingan ketidaksamaan ('plus grand que je ne le pensais'). Kedua, negasi sejati dapat menanggalkan 'pas' dalam register formal khususnya pada empat verba 'pouvoir, savoir, oser, cesser' ('Je ne saurais vous dire', 'Il ne cesse d'alerter').",
    examplesJson: [
      {
        native: "Je crains que cette mesure ne provoque un mécontentement généralisé.",
        reading: "zye krang ke set me-zyr ne pro-vok ang me-kong-tangt-mang zye-ne-ra-li-ze",
        translation: "Saya khawatir kebijakan ini akan memicu ketidakpuasan yang meluas.",
      },
      {
        native: "La situation est nettement plus complexe que nous ne l'avions imaginé.",
        reading: "la si-ty-a-syong e net-mang ply kong-pleks ke nu ne la-vyong zi-ma-zyi-ne",
        translation: "Situasinya jauh lebih rumit daripada yang semula kami bayangkan.",
      },
      {
        native: "On ne saurait trop insister sur l'importance d'une régulation indépendante.",
        reading: "ong ne so-re tro ang-sis-te syr lang-por-tangs dyn re-gy-la-syong ang-de-pang-dangt",
        translation: "Kita tidak bisa terlalu sering menekankan (sangat penting untuk menekankan) arti penting regulasi yang independen.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa makna sebenarnya dari 'ne' dalam kalimat 'Agissons avant qu'il ne soit trop tard'?",
        options: [
          "Menyatakan larangan mutlak ('jangan sampai tidak terlambat')",
          "'Ne' ekspletif (stilistik, tidak mengubah makna menjadi negatif)",
          "Kesalahan ketik karena seharusnya memakai 'ne ... pas'",
        ],
        correctIndex: 1,
        explanation:
          "Setelah 'avant que', 'ne' bersifat ekspletif dan tidak menegasikan klausa; maknanya tetap 'sebelum terlambat'.",
      },
      {
        question: "Manakah kalimat negasi formal (tanpa 'pas') yang lazim dan elegan dalam esai DALF C2?",
        options: [
          "Je ne mange de viande.",
          "Je ne saurais approuver une telle démarche.",
          "Il ne comprend cette théorie.",
        ],
        correctIndex: 1,
        explanation:
          "Penghilangan 'pas' dalam negasi formal terbatas pada verba tertentu seperti 'savoir' (sering di conditionnel: 'je ne saurais'), 'pouvoir', 'oser', dan 'cesser'.",
      },
    ],
  },
  {
    levelCode: "DALF_C2",
    slug: "fr-c2-subjonctif-imparfait-plus-que-parfait",
    order: 33,
    pattern: "Subj. Imp.: akar Passé Simple + -sse, -sses, -^t, -ssions | Subj. P.Q.P.: eût/fût + P.P.",
    title: "Subjonctif Imparfait, Plus-que-parfait & Concordance Soutenue",
    summary:
      "Meskipun jarang dipakai dalam percakapan modern, Subjonctif Imparfait (terutama orang ke-3 tunggal beraksen sirkumfleks: 'qu'il fût, qu'il eût, qu'il vînt, qu'il parlât') dan Subjonctif Plus-que-parfait ('qu'il eût fait, qu'il fût venu') tetap vital untuk memahami teks sastra, esai filsafat, dan pidato akademis DALF C2. Selain memenuhi keselarasan kala ketat di belakang verba utama lampau, Subjonctif Plus-que-parfait juga berperan sebagai 'conditionnel passé deuxième forme' yang sangat elegan untuk pengandaian masa lalu tanpa kata 'si' ('Eût-il connu les risques, il eût renoncé').",
    examplesJson: [
      {
        native: "Il fallait qu'elle obtînt l'unanimité du conseil avant d'engager la réforme.",
        reading: "il fa-le kel op-tang ly-na-ni-mi-te dy kong-sey a-vang dang-ga-zye la re-form",
        translation: "Ia harus memperoleh suara bulat dewan sebelum memulai reformasi tersebut.",
      },
      {
        native: "Quoiqu'il eût longtemps douté de l'issue, il finit par accepter le compromis.",
        reading: "kwa-kil y long-tang du-te de li-sy, il fi-ni par ak-sep-te le kong-pro-mi",
        translation: "Meskipun ia telah lama meragukan hasilnya, akhirnya ia menerima kompromi itu.",
      },
      {
        native: "Eussions-nous disposé de ces archives, notre analyse en eût été profondément modifiée.",
        reading: "eu-syong-nu dis-po-ze de se zar-syiv, notr a-na-liz ang ny te-te pro-fong-de-mang mo-di-fye",
        translation: "Seandainya kami dulu memiliki arsip-arsip ini, analisis kami niscaya akan berubah secara mendalam.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa perbedaan ortografi yang membedakan Passé Simple ('il fut') dari Subjonctif Imparfait ('qu'il fût')?",
        options: [
          "Akhiran '-s' pada Subjonctif Imparfait",
          "Tanda aksen sirkumfleks (^) di atas vokal sebelum '-t' pada Subjonctif Imparfait",
          "Penambahan kata kerja bantu 'avoir'",
        ],
        correctIndex: 1,
        explanation:
          "Orang ketiga tunggal Subjonctif Imparfait selalu ditandai aksen sirkumfleks di atas vokal penentu ('fût, eût, parlât, finît, vînt').",
      },
      {
        question: "Kalimat modern mana yang setara maknanya dengan 'Eût-il su la vérité, il se fût tu'?",
        options: [
          "S'il avait su la vérité, il se serait tu.",
          "S'il sait la vérité, il se taira.",
          "Parce qu'il savait la vérité, il s'est tu.",
        ],
        correctIndex: 0,
        explanation:
          "Inversi Subjonctif Plus-que-parfait ('Eût-il su..., il se fût tu') merupakan padanan sastra untuk pengandaian masa lalu 'Si + Plus-que-parfait → Conditionnel Passé'.",
      },
    ],
  },
  {
    levelCode: "DALF_C2",
    slug: "fr-c2-inversion-emphase-mise-en-relief",
    order: 34,
    pattern: "Aussi / Peut-être / Sans doute / Encore / À peine + V-S | Ce qui / Ce que / Ce dont ... c'est",
    title: "Inversi Stilistika (Adverba Awal) & Konstruksi Mise en Relief",
    summary:
      "Dalam retorika dan esai DALF C2, menempatkan adverbia tertentu di awal kalimat—seperti 'aussi' (bermakna 'oleh karena itu'), 'ainsi', 'peut-être', 'sans doute', 'encore' (bermakna 'itu pun masih'), 'du moins', dan 'à peine'—memicu inversi subjek-verba yang mempertegas kohesi dan elevasi gaya ('Aussi convient-il de souligner...'). Untuk menyoroti fokus argumen secara presisi, gunakan konstruksi pembelah (mise en relief) 'C'est... qui/que/dont' atau 'Ce qui / Ce que / Ce dont ... c'est (que)...'.",
    examplesJson: [
      {
        native: "Aussi convient-il d'examiner les effets collatéraux de cette déréglementation.",
        reading: "o-si kong-vyang-til deg-za-mi-ne le ze-fe ko-la-te-ro de set de-re-gle-mang-ta-syong",
        translation: "Oleh karena itu, patutlah kita menelaah dampak sampingan dari deregulasi ini.",
      },
      {
        native: "À peine le rapport fut-il publié que de vives polémiques éclatèrent dans la presse.",
        reading: "a pen le ra-por fy-til py-bli-ye ke de viv po-le-mik e-kla-ter dang la pres",
        translation: "Baru saja laporan itu diterbitkan, polemik sengit pun langsung meledak di media.",
      },
      {
        native: "Ce dont souffre avant tout ce système, c'est d'un manque chronique de financement.",
        reading: "se dong sufr a-vang tu se sis-tem, se dang mangk kro-nik de fi-nangs-mang",
        translation: "Hal yang paling diderita sistem ini adalah kekurangan pendanaan yang kronis.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa arti kata 'Aussi' ketika berada di awal kalimat diikuti inversi ('Aussi devons-nous agir')?",
        options: [
          "Juga / selain itu",
          "Oleh karena itu / maka dari itu",
          "Meskipun demikian",
        ],
        correctIndex: 1,
        explanation:
          "Di awal kalimat dengan inversi subjek-verba, 'aussi' berfungsi sebagai konektor konsekuensi yang berarti 'oleh karena itu' (setara 'c'est pourquoi').",
      },
      {
        question: "Lengkapi konstruksi mise en relief (verba 'avoir besoin de'): '___ les chercheurs ont besoin, c'est de stabilité.'",
        options: ["Ce que", "Ce qui", "Ce dont"],
        correctIndex: 2,
        explanation:
          "Karena 'avoir besoin de' menggunakan preposisi 'de', pronomina pembuka yang tepat adalah 'Ce dont'.",
      },
    ],
  },
  {
    levelCode: "DALF_C2",
    slug: "fr-c2-pronom-neutre-nuances-modalite",
    order: 35,
    pattern: "Pronom neutre 'le' (invariabel) | ne pas manquer de / être censé / faillir / venir à + Infinitif",
    title: "Pronomina Netral 'le' & Perifrasa Modalitas Bernuansa Tinggi",
    summary:
      "Pronomina netral 'le' bersifat selalu invariabel (tidak pernah menjadi 'la' atau 'les') ketika menggantikan kata sifat, status tanpa artikel, atau seluruh gagasan klausa sebelumnya (contoh: 'Êtes-vous satisfaites ? — Oui, nous le sommes'). Pada tingkat DALF C2, ketepatan argumen juga bertumpu pada perifrasa modalitas dan aspek bernuansa halus: 'être censé + inf.' (seharusnya/diasumsikan), 'faillir + inf.' (nyaris terjadi), 'venir à + inf.' (jika kebetulan terjadi), serta litotes elegan 'ne pas manquer de + inf.' (pasti tidak akan luput / tentu akan).",
    examplesJson: [
      {
        native: "Ces mesures étaient-elles vraiment indispensables ? Les experts estiment qu'elles ne l'étaient pas.",
        reading: "se me-zyr e-te-tel vre-mang ang-dis-pang-sabl ? le zeks-per es-tim kel ne le-te pa",
        translation: "Apakah langkah-langkah tersebut benar-benar mutlak diperlukan? Para pakar menilai bahwa itu tidak demikian.",
      },
      {
        native: "Si cette hypothèse venait à se confirmer, le modèle économique entier serait remis en cause.",
        reading: "si set i-po-tez ve-ne a se kong-fir-me, le mo-del e-ko-no-mik ang-tye se-re re-mi ang koz",
        translation: "Apabila hipotesis ini sampai terbukti kebenarannya, seluruh model ekonomi akan dipertanyakan kembali.",
      },
      {
        native: "Une telle décision ne manquera pas de susciter des débats passionnés au sein de l'institution.",
        reading: "yn tel de-si-zyong ne mang-ke-ra pa de sy-si-te de de-ba pa-syo-ne o sang de langs-ti-ty-syong",
        translation: "Keputusan semacam itu pasti akan memicu perdebatan sengit di dalam lembaga.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih jawaban yang benar dengan pronomina netral: 'Sont-elles prêtes à défendre leur projet ? — Oui, elles ___ sont.'",
        options: ["les", "la", "le"],
        correctIndex: 2,
        explanation:
          "Untuk menggantikan adjektiva predikatif ('prêtes'), bahasa Prancis wajib memakai pronomina netral 'le' yang selalu invariabel.",
      },
      {
        question: "Apa makna perifrasa 'faillir + infinitif' dalam 'La négociation a failli échouer à la dernière minute'?",
        options: [
          "Negosiasi gagal total di menit terakhir",
          "Negosiasi nyaris gagal di menit terakhir (tetapi akhirnya tidak gagal)",
          "Negosiasi seharusnya gagal di menit terakhir",
        ],
        correctIndex: 1,
        explanation:
          "'Faillir + infinitif' menyatakan suatu kejadian hampir saja terjadi tetapi akhirnya terhindarkan ('nyaris gagal').",
      },
    ],
  },
];
