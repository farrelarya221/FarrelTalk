import type { GrammarSeedItem } from "./types";

export const JA_GRAMMAR_EXT: GrammarSeedItem[] = [
  // ==================== JLPT N5 (4 baru -> total 7) ====================
  {
    levelCode: "JLPT_N5",
    slug: "ja-n5-adjectives-i-na",
    order: 10,
    pattern: "Kata Sifat い / Kata Sifat な + Kata Benda / です",
    title: "Kata Sifat -い dan -な (Positif, Negatif & Lampau)",
    summary:
      "Bahasa Jepang membagi kata sifat menjadi dua kelompok: kata sifat -い (berakhiran い seperti 高い, おいしい) dan kata sifat -な (seperti 静か, きれい, ゆうめい). Saat menerangkan kata benda, kata sifat -い langsung ditempelkan (高い本), sedangkan kata sifat -な memerlukan な (静かな部屋). Untuk negatif dan lampau, kata sifat -い berubah di akhirannya (高くない / 高かった; pengecualian いい → よくない / よかった), sedangkan kata sifat -な menggunakan perubahan です (静かじゃありません / 静かでした).",
    examplesJson: [
      {
        native: "この ラーメンは とても おいしいです。",
        reading: "kono raamen wa totemo oishii desu.",
        translation: "Ramen ini sangat enak.",
      },
      {
        native: "きょうとは しずかで きれいな まちです。",
        reading: "Kyouto wa shizuka de kirei na machi desu.",
        translation: "Kyoto adalah kota yang tenang dan indah.",
      },
      {
        native: "きのうの テストは あまり むずかしくなかったです。",
        reading: "kinou no tesuto wa amari muzukashikunakatta desu.",
        translation: "Ujian kemarin tidak terlalu sulit.",
      },
    ],
    quickChecksJson: [
      {
        question: "Cara menggabungkan kata sifat きれい (indah/bersih) dengan kata benda へや (kamar) yang benar adalah...",
        options: ["きれいへや", "きれいなへや", "きれいじゃへや"],
        correctIndex: 1,
        explanation: "Meski berakhiran huruf い, きれい adalah kata sifat -な sehingga membutuhkan な sebelum kata benda: きれいなへや.",
      },
      {
        question: "Bentuk negatif sopan dari いいです (bagus) adalah...",
        options: ["いくないです", "いいじゃありません", "よくないです"],
        correctIndex: 2,
        explanation: "Kata sifat いい merupakan pengecualian yang dikonjugasikan dari bentuk asalnya よい menjadi よくないです.",
      },
    ],
  },
  {
    levelCode: "JLPT_N5",
    slug: "ja-n5-arimasu-imasu",
    order: 11,
    pattern: "Tempat に Benda/Makhluk が あります / います",
    title: "Menyatakan Keberadaan (あります dan います)",
    summary:
      "あります dipakai untuk menyatakan keberadaan benda mati, tumbuhan, atau acara, sedangkan います khusus untuk makhluk hidup yang bergerak sendiri seperti manusia dan hewan. Lokasi keberadaan ditandai partikel に dan subjek yang ada ditandai partikel が. Jika ingin menekankan lokasi suatu benda tertentu, polanya dibalik menjadi 'Benda/Makhluk は Tempat に あります/います'.",
    examplesJson: [
      {
        native: "つくえの うえに にほんごの ほんが あります。",
        reading: "tsukue no ue ni nihongo no hon ga arimasu.",
        translation: "Di atas meja ada buku bahasa Jepang.",
      },
      {
        native: "こうえんに こどもと いぬが います。",
        reading: "kouen ni kodomo to inu ga imasu.",
        translation: "Di taman ada anak-anak dan anjing.",
      },
      {
        native: "トイレは かいだんの となりに あります。",
        reading: "toire wa kaidan no tonari ni arimasu.",
        translation: "Toilet berada di sebelah tangga.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: きょうしつに せんせいが ___ (Di kelas ada guru).",
        options: ["います", "あります", "します"],
        correctIndex: 0,
        explanation: "せんせい (guru) adalah manusia/makhluk hidup, sehingga wajib menggunakan います.",
      },
      {
        question: "Partikel yang dipakai untuk menandai lokasi keberadaan sebelum あります/います adalah...",
        options: ["で", "に", "を"],
        correctIndex: 1,
        explanation: "Partikel に digunakan untuk menyatakan titik lokasi keberadaan benda atau makhluk hidup.",
      },
    ],
  },
  {
    levelCode: "JLPT_N5",
    slug: "ja-n5-te-imasu",
    order: 12,
    pattern: "Kata Kerja (Bentuk て) + います",
    title: "Sedang Berlangsung & Keadaan Hasil (〜ています)",
    summary:
      "Pola bentuk て + います memiliki dua fungsi utama di tingkat dasar: menyatakan aksi yang sedang berlangsung sekarang (misalnya 食べています = sedang makan) dan menyatakan keadaan hasil yang masih berlanjut (misalnya 住んでいます = tinggal di, 結婚しています = sudah menikah). Selain itu, pola ini juga digunakan untuk pekerjaan atau kebiasaan rutin. Perhatikan bahwa untuk bentuk negatif 'tidak tahu', bahasa Jepang memakai 知りません, bukan 知っていません.",
    examplesJson: [
      {
        native: "いま、そとで あめが ふっています。",
        reading: "ima, soto de ame ga futte imasu.",
        translation: "Sekarang di luar sedang turun hujan.",
      },
      {
        native: "あには おおさかに すんでいます。",
        reading: "ani wa Oosaka ni sunde imasu.",
        translation: "Kakak laki-laki saya tinggal di Osaka.",
      },
      {
        native: "わたしは じどうしゃの こうじょうで はたらいています。",
        reading: "watashi wa jidousha no koujou de hataraite imasu.",
        translation: "Saya bekerja di pabrik mobil.",
      },
    ],
    quickChecksJson: [
      {
        question: "Arti yang tepat dari 'たなかさんは けっこんして います' adalah...",
        options: [
          "Tanaka-san sedang dalam prosesi upacara pernikahan",
          "Tanaka-san sudah berstatus menikah",
          "Tanaka-san akan menikah tahun depan",
        ],
        correctIndex: 1,
        explanation: "けっこんします adalah kata kerja perubahan status, sehingga けっこんしています menyatakan status/hasil ('sudah menikah').",
      },
      {
        question: "Bagaimana mengatakan 'Saya sedang membaca buku'?",
        options: ["ほんを よみます", "ほんを よみました", "ほんを よんでいます"],
        correctIndex: 2,
        explanation: "Bentuk て dari よむ adalah よんで, lalu tambahkan います menjadi よんでいます.",
      },
    ],
  },
  {
    levelCode: "JLPT_N5",
    slug: "ja-n5-kara-node-reason",
    order: 13,
    pattern: "Kalimat Alasan + から / ので",
    title: "Menyatakan Alasan dan Sebab ('Karena ...')",
    summary:
      "から dan ので sama-sama berarti 'karena' dan diletakkan tepat setelah klausa alasan (kebalikan dari urutan bahasa Indonesia). から bernuansa lebih langsung atau subjektif dan dapat dipakai setelah bentuk sopan maupun bentuk biasa, serta cocok sebelum ajakan atau perintah. ので bernuansa lebih halus, objektif, dan sopan; jika didahului kata benda atau kata sifat -な bentuk biasa, tambahkan な sehingga menjadi なので.",
    examplesJson: [
      {
        native: "じかんが ありませんから、タクシーで いきましょう。",
        reading: "jikan ga arimasen kara, takushii de ikimashou.",
        translation: "Karena tidak ada waktu, mari pergi naik taksi.",
      },
      {
        native: "あたまが いたいので、きょうは はやく かえります。",
        reading: "atama ga itai node, kyou wa hayaku kaerimasu.",
        translation: "Karena kepala saya sakit, hari ini saya pulang lebih awal.",
      },
      {
        native: "きょうは にちようびなので、ぎんこうは やすみです。",
        reading: "kyou wa nichiyoubi na node, ginkou wa yasumi desu.",
        translation: "Karena hari ini hari Minggu, bank tutup.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih sambungan yang benar untuk 'Karena tenang (しずか)...' menggunakan ので:",
        options: ["しずかので", "しずかなので", "しずかだので"],
        correctIndex: 1,
        explanation: "Kata benda dan kata sifat -な sebelum ので harus diikuti な (しずかなので).",
      },
      {
        question: "Kalimat mana yang paling natural untuk memberi alasan disertai ajakan sopan?",
        options: [
          "あぶないですから、きをつけて ください。",
          "あぶないだから、きをつけて ください。",
          "から あぶないです、きをつけて ください。",
        ],
        correctIndex: 0,
        explanation: "から diletakkan di akhir klausa alasan dan sangat cocok diikuti permintaan/ajakan seperti 〜てください.",
      },
    ],
  },

  // ==================== JLPT N4 (4 baru -> total 7) ====================
  {
    levelCode: "JLPT_N4",
    slug: "ja-n4-temo-ii-tewa-ikenai",
    order: 14,
    pattern: "Kata Kerja (Bentuk て) + もいいです / はいけません",
    title: "Meminta Izin & Menyatakan Larangan ('Boleh' / 'Dilarang')",
    summary:
      "Pola bentuk て + もいいですか dipakai untuk meminta izin secara sopan ('Bolehkah saya ...?'), dan dijawab dengan はい、いいですよ (ya, boleh) atau penolakan halus. Sebaliknya, bentuk て + はいけません menyatakan larangan tegas atau aturan keselamatan ('Tidak boleh / Dilarang ...'). Kedua pola ini sangat penting dalam kehidupan sehari-hari dan instruksi kerja di Jepang.",
    examplesJson: [
      {
        native: "ここで しゃしんを とっても いいですか。",
        reading: "koko de shashin o totte mo ii desu ka.",
        translation: "Bolehkah saya mengambil foto di sini?",
      },
      {
        native: "この へやでは たばこを すっては いけません。",
        reading: "kono heya de wa tabako o sutte wa ikemasen.",
        translation: "Di ruangan ini dilarang merokok.",
      },
      {
        native: "あぶないですから、うごいている きかいに さわっては いけません。",
        reading: "abunai desu kara, ugoite iru kikai ni sawatte wa ikemasen.",
        translation: "Karena berbahaya, tidak boleh menyentuh mesin yang sedang beroperasi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Cara bertanya 'Bolehkah saya duduk di sini?' adalah...",
        options: [
          "ここに すわっては いけませんか。",
          "ここに すわっても いいですか。",
          "ここに すわらなくても いいですか。",
        ],
        correctIndex: 1,
        explanation: "すわる (duduk) → bentuk て すわって + もいいですか berarti 'Bolehkah saya duduk?'.",
      },
      {
        question: "Apa arti dari 'ここに はいっては いけません'?",
        options: ["Silakan masuk ke sini", "Tidak perlu masuk ke sini", "Dilarang masuk ke sini"],
        correctIndex: 2,
        explanation: "〜てはいけません menyatakan larangan ('dilarang / tidak boleh').",
      },
    ],
  },
  {
    levelCode: "JLPT_N4",
    slug: "ja-n4-ta-koto-ga-aru",
    order: 15,
    pattern: "Kata Kerja (Bentuk た) + ことがあります",
    title: "Menyatakan Pengalaman ('Pernah ...')",
    summary:
      "Gunakan kata kerja bentuk lampau biasa (bentuk た) diikuti ことがあります untuk menyatakan bahwa seseorang pernah memiliki suatu pengalaman hidup. Untuk menyatakan 'belum pernah sama sekali', tambahkan 一度も (ichido mo) dengan bentuk negatif ことがありません. Hati-hati: jangan tertukar dengan kata kerja bentuk kamus + ことがある yang artinya 'kadang-kadang terjadi', bukan pengalaman.",
    examplesJson: [
      {
        native: "わたしは ふじさんに のぼった ことが あります。",
        reading: "watashi wa Fujisan ni nobotta koto ga arimasu.",
        translation: "Saya pernah mendaki Gunung Fuji.",
      },
      {
        native: "まだ ゆきを みた ことが ありません。",
        reading: "mada yuki o mita koto ga arimasen.",
        translation: "Saya belum pernah melihat salju.",
      },
      {
        native: "なっとうを たべた ことが ありますか。",
        reading: "nattou o tabeta koto ga arimasu ka.",
        translation: "Apakah Anda pernah makan natto?",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: にほんへ ___ ことが ありますか (Apakah pernah pergi ke Jepang?).",
        options: ["いく", "いった", "いって"],
        correctIndex: 1,
        explanation: "Untuk menyatakan pengalaman ('pernah'), wajib memakai bentuk lampau た: いく → いった.",
      },
      {
        question: "Perbedaan antara '行くことがある' dan '行ったことがある' adalah...",
        options: [
          "行くことがある = kadang-kadang pergi; 行ったことがある = pernah pergi",
          "Keduanya berarti 'pernah pergi' tanpa perbedaan",
          "行くことがある = akan pergi; 行ったことがある = sedang pergi",
        ],
        correctIndex: 0,
        explanation: "Bentuk kamus + ことがある menyatakan kejadian yang sesekali terjadi, sedangkan bentuk た + ことがある menyatakan pengalaman.",
      },
    ],
  },
  {
    levelCode: "JLPT_N4",
    slug: "ja-n4-potential-form",
    order: 16,
    pattern: "Kata Kerja Potensial (〜える / 〜られる / できる)",
    title: "Bentuk Potensial ('Bisa / Dapat ...')",
    summary:
      "Bentuk potensial menyatakan kemampuan atau kemungkinan melakukan suatu tindakan. Pada kata kerja Golongan 1 (Godan), vokal akhir -u berubah menjadi -eru (書く → 書ける, 話す → 話せる); Golongan 2 (Ichidan) mengganti る dengan られる (食べる → 食べられる); Golongan 3 tidak beraturan (する → できる, 来る → こられる). Objek kalimat yang semula memakai partikel を biasanya berubah menjadi が saat menggunakan kata kerja potensial.",
    examplesJson: [
      {
        native: "かんじが すこし よめます。",
        reading: "kanji ga sukoshi yomemasu.",
        translation: "Saya bisa membaca sedikit Kanji.",
      },
      {
        native: "この カードで おかねが おろせますか。",
        reading: "kono kaado de okane ga orosemasu ka.",
        translation: "Apakah dengan kartu ini bisa menarik uang?",
      },
      {
        native: "かぜが なおったので、あしたから しごとが できます。",
        reading: "kaze ga naotta node, ashita kara shigoto ga dekimasu.",
        translation: "Karena flu saya sudah sembuh, mulai besok saya bisa bekerja.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk potensial sopan dari kata kerja はなす (berbicara) adalah...",
        options: ["はなせます", "はなします", "はなされます"],
        correctIndex: 0,
        explanation: "はなす adalah kata kerja Golongan 1 (berakhiran す → せる), sehingga bentuk potensial sopannya adalah はなせます.",
      },
      {
        question: "Partikel yang paling umum dipakai untuk menandai objek kemampuan pada kalimat '日本語 ___ 話せます' adalah...",
        options: ["に", "へ", "が"],
        correctIndex: 2,
        explanation: "Kata kerja potensial umumnya mengubah partikel objek を menjadi が (日本語が話せます).",
      },
    ],
  },
  {
    levelCode: "JLPT_N4",
    slug: "ja-n4-conditional-tara",
    order: 17,
    pattern: "Bentuk Lampau Biasa (た) + ら",
    title: "Kalimat Pengandaian 'Jika / Setelah' (〜たら)",
    summary:
      "Pola 〜たら adalah bentuk pengandaian paling serbaguna di bahasa Jepang, dibentuk dengan menambahkan ら pada bentuk lampau biasa (食べた → 食べたら, 安かった → 安かったら, 雨だった → 雨だったら). Selain bermakna syarat hipotesis ('jika ...'), 〜たら juga menyatakan urutan peristiwa yang pasti terjadi ('kalau sudah / begitu ... selesai, lalu ...'). Keunggulan 〜たら adalah klausa belakangnya bebas berisi ajakan, permintaan, atau rencana pembicara.",
    examplesJson: [
      {
        native: "あした あめが ふったら、しあいは ちゅうしです。",
        reading: "ashita ame ga futtara, shiai wa chuushi desu.",
        translation: "Jika besok turun hujan, pertandingannya dibatalkan.",
      },
      {
        native: "えきに ついたら、でんわして ください。",
        reading: "eki ni tsuitara, denwa shite kudasai.",
        translation: "Begitu sampai di stasiun, tolong telepon saya.",
      },
      {
        native: "じかんが あったら、いっしょに ごはんを たべませんか。",
        reading: "jikan ga attara, issho ni gohan o tabemasen ka.",
        translation: "Kalau ada waktu, maukah makan bersama?",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk 〜たら yang benar dari kata sifat やすい (murah) adalah...",
        options: ["やすいたら", "やすかったら", "やすだったら"],
        correctIndex: 1,
        explanation: "Bentuk lampau biasa dari やすい adalah やすかった, lalu tambahkan ら menjadi やすかったら.",
      },
      {
        question: "Arti dari 'しごとが おわったら、かえります' adalah...",
        options: [
          "Sebelum pekerjaan selesai, saya pulang",
          "Setelah pekerjaan selesai, saya akan pulang",
          "Meskipun pekerjaan selesai, saya tidak pulang",
        ],
        correctIndex: 1,
        explanation: "おわる → おわったら di sini bermakna 'setelah/kalau sudah selesai'.",
      },
    ],
  },

  // ==================== JLPT N3 (5 baru -> total 6) ====================
  {
    levelCode: "JLPT_N3",
    slug: "ja-n3-passive-form",
    order: 18,
    pattern: "Kata Kerja Pasif (〜れる / 〜られる)",
    title: "Kalimat Pasif Langsung & Pasif Dampak (〜れる / 〜られる)",
    summary:
      "Bentuk pasif dibentuk dengan mengubah Golongan 1 berakhiran -u menjadi -areru (叱る → 叱られる, 踏む → 踏まれる), Golongan 2 mengganti る menjadi られる (褒める → 褒められる), serta する → される dan 来る → こられる. Pelaku tindakan ditandai dengan partikel に (atau によって untuk karya/penemuan resmi). Selain pasif langsung, bahasa Jepang memiliki 'pasif dampak/kerugian' (meiwaku no ukemi) untuk menyatakan subjek merasa terganggu oleh kejadian, seperti 雨に降られた (kehujanan).",
    examplesJson: [
      {
        native: "わたしは 上司に 仕事を ほめられました。",
        reading: "watashi wa joushi ni shigoto o homeraremashita.",
        translation: "Saya dipuji oleh atasan atas pekerjaan saya.",
      },
      {
        native: "帰り道で 急に 雨に 降られて しまいました。",
        reading: "kaerimichi de kyuu ni ame ni furarete shimaimashita.",
        translation: "Di jalan pulang saya tiba-tiba kehujanan.",
      },
      {
        native: "この 工場では 毎日 たくさんの 部品が 作られています。",
        reading: "kono koujou de wa mainichi takusan no buhin ga tsukurarete imasu.",
        translation: "Di pabrik ini setiap hari dibuat banyak suku cadang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk pasif yang benar: 満員電車で 足を ___ (Di kereta penuh, kaki saya terinjak).",
        options: ["踏みました", "踏まれました", "踏めました"],
        correctIndex: 1,
        explanation: "踏む (menginjak, Golongan 1) berubah menjadi 踏まれる (diinjak) → 踏まれました.",
      },
      {
        question: "Partikel apa yang menandai pelaku pada kalimat '部長 ___ 呼ばれました' (Dipanggil oleh kepala divisi)?",
        options: ["を", "に", "で"],
        correctIndex: 1,
        explanation: "Pelaku dalam kalimat pasif standar ditandai dengan partikel に (部長に呼ばれました).",
      },
    ],
  },
  {
    levelCode: "JLPT_N3",
    slug: "ja-n3-causative-form",
    order: 19,
    pattern: "Kata Kerja Kausatif (〜せる / 〜させる)",
    title: "Bentuk Kausatif ('Menyuruh / Membiarkan ...')",
    summary:
      "Bentuk kausatif menyatakan bahwa subjek menyuruh/membuat atau mengizinkan orang lain melakukan sesuatu. Konjugasinya: Golongan 1 mengubah -u menjadi -aseru (行く → 行かせる, 待つ → 待たせる), Golongan 2 mengganti る menjadi させる (食べる → 食べさせる), dan する → させる / 来る → こさせる. Orang yang disuruh ditandai を (atau に jika mengizinkan) pada kata kerja intransitif, namun wajib ditandai に pada kata kerja transitif agar tidak ada dua partikel を. Bentuk 〜させてください berarti 'izinkan saya ...'.",
    examplesJson: [
      {
        native: "母は 毎日 子どもに 野菜を 食べさせます。",
        reading: "haha wa mainichi kodomo ni yasai o tabesasemasu.",
        translation: "Ibu menyuruh anak makan sayur setiap hari.",
      },
      {
        native: "少し 体調が 悪いので、きょうは 早退させて ください。",
        reading: "sukoshi taichou ga warui node, kyou wa soutai sasete kudasai.",
        translation: "Karena kondisi badan saya agak kurang enak, izinkan saya pulang lebih awal hari ini.",
      },
      {
        native: "お待たせして 申し訳ありません。",
        reading: "omatase shite moushiwake arimasen.",
        translation: "Mohon maaf sudah membuat Anda menunggu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk kausatif dari 確認する (memeriksa) untuk 'Izinkan saya memeriksa sebentar' adalah...",
        options: ["確認して ください", "確認させて ください", "確認されて ください"],
        correctIndex: 1,
        explanation: "する → させる; digabung dengan てください menjadi 確認させてください ('izinkan saya memeriksa').",
      },
      {
        question: "Mengapa kalimat '先生は 学生に 漢字を 書かせました' memakai に pada 学生?",
        options: [
          "Karena 書く adalah kata kerja transitif yang sudah memiliki objek 漢字を",
          "Karena 学生 adalah tempat kejadian",
          "Karena kalimatnya berbentuk pasif",
        ],
        correctIndex: 0,
        explanation: "Pada kata kerja transitif (memiliki objek を), orang yang disuruh ditandai partikel に agar partikel を tidak ganda.",
      },
    ],
  },
  {
    levelCode: "JLPT_N3",
    slug: "ja-n3-noni-contrast",
    order: 20,
    pattern: "Bentuk Biasa (Kata Benda / な-adj + な) + のに",
    title: "Kontras & Kekecewaan ('Padahal / Meskipun ...')",
    summary:
      "〜のに menghubungkan dua klausa yang hasilnya berlawanan dengan harapan dan sering membawa nuansa terkejut, kecewa, atau menyayangkan ('padahal ...'). Setelah kata benda atau kata sifat -な bentuk biasa, wajib disisipkan な sebelum のに (雨なのに, 静かなのに). Berbeda dengan けれども atau が, klausa setelah のに tidak boleh berupa perintah, larangan, atau ajakan pembicara.",
    examplesJson: [
      {
        native: "たくさん 勉強したのに、テストに 合格できませんでした。",
        reading: "takusan benkyou shita noni, tesuto ni goukaku dekimasen deshita.",
        translation: "Padahal sudah banyak belajar, saya tidak lulus ujian.",
      },
      {
        native: "きょうは 休日なのに、会社へ 行かなければ なりません。",
        reading: "kyou wa kyuujitsu na noni, kaisha e ikanakereba narimasen.",
        translation: "Padahal hari ini hari libur, saya harus pergi ke kantor.",
      },
      {
        native: "この カバンは 安いのに、とても じょうぶです。",
        reading: "kono kaban wa yasui noni, totemo joubu desu.",
        translation: "Meskipun tas ini murah, ternyata sangat kuat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk yang tepat: まだ 5月 ___、きょうは 真夏のように 暑い (Padahal masih bulan Mei, hari ini panas seperti puncak musim panas).",
        options: ["のに", "だのに", "なのに"],
        correctIndex: 2,
        explanation: "5月 adalah kata benda, sehingga sambungan yang benar sebelum のに adalah なのに.",
      },
      {
        question: "Manakah kalimat yang TIDAK alami dengan pola 〜のに?",
        options: [
          "約束したのに、かれは 来なかった。",
          "寒いのに、窓を 閉めて ください。",
          "薬を 飲んだのに、熱が 下がらない。",
        ],
        correctIndex: 1,
        explanation: "Klausa setelah のに menyatakan fakta kontras, bukan perintah atau permintaan (〜てください); untuk itu gunakan から/ので.",
      },
    ],
  },
  {
    levelCode: "JLPT_N3",
    slug: "ja-n3-wake-da",
    order: 21,
    pattern: "Bentuk Biasa + わけだ / わけではない",
    title: "Kesimpulan Logis & Penyangkalan Parsial (〜わけだ)",
    summary:
      "〜わけだ digunakan untuk menyatakan kesimpulan yang masuk akal atau sesuatu yang wajar berdasarkan alasan sebelumnya ('pantas saja / berarti / wajar jika ...'). Bentuk negatifnya, 〜わけではない, sangat sering dipakai untuk melunakkan penyangkalan ('bukan berarti tidak ..., hanya saja ...'). Sambungkan dengan bentuk biasa (kata sifat -な + な, kata benda + という / の).",
    examplesJson: [
      {
        native: "かれは 10年も 日本に 住んでいたから、日本語が 上手な わけだ。",
        reading: "kare wa juunen mo Nihon ni sunde ita kara, nihongo ga jouzu na wake da.",
        translation: "Karena dia tinggal di Jepang selama 10 tahun, pantas saja bahasa Jepangnya fasih.",
      },
      {
        native: "高いから といって、かならず 品質が いい わけでは ありません。",
        reading: "takai kara to itte, kanarazu hinshitsu ga ii wake de wa arimasen.",
        translation: "Meskipun mahal, bukan berarti kualitasnya pasti bagus.",
      },
      {
        native: "甘い ものが 嫌いな わけでは ないのですが、今は ダイエット中です。",
        reading: "amai mono ga kirai na wake de wa nai no desu ga, ima wa daietto-chuu desu.",
        translation: "Bukannya saya benci makanan manis, hanya saja sekarang saya sedang diet.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa makna pola 〜わけではない dalam percakapan?",
        options: [
          "Menyatakan larangan keras",
          "Menyatakan penyangkalan sebagian ('bukan berarti ...')",
          "Menyatakan keharusan mutlak",
        ],
        correctIndex: 1,
        explanation: "〜わけではない menolak kesimpulan mutlak dan melunakkan kalimat ('bukan berarti ...').",
      },
      {
        question: "Lengkapi: 5%引きなら、1000円の 商品は 950円に なる ___ だ (Kalau diskon 5%, artinya barang 1000 yen menjadi 950 yen).",
        options: ["わけ", "はず", "つもり"],
        correctIndex: 0,
        explanation: "〜わけだ menyatakan hasil perhitungan atau kesimpulan logis yang langsung ditarik dari premisnya.",
      },
    ],
  },
  {
    levelCode: "JLPT_N3",
    slug: "ja-n3-beki-da",
    order: 22,
    pattern: "Kata Kerja Kamus + べきだ / べきではない",
    title: "Saran Moral & Kewajiban Normatif ('Seharusnya ...')",
    summary:
      "〜べきだ menyatakan bahwa suatu tindakan seharusnya dilakukan menurut akal sehat, etika, tanggung jawab, atau saran kuat pembicara. Pola ini menempel pada kata kerja bentuk kamus, dengan catatan khusus する dapat menjadi すべきだ atau するべきだ. Bentuk negatifnya adalah 〜べきではない ('seharusnya tidak ...'), dan pola ini umumnya tidak dipakai langsung untuk menasihati atasan karena bernuansa tegas.",
    examplesJson: [
      {
        native: "約束した 時間は かならず 守る べきだ。",
        reading: "yakusoku shita jikan wa kanarazu mamoru beki da.",
        translation: "Waktu yang sudah dijanjikan seharusnya selalu ditepati.",
      },
      {
        native: "困った ときは 一人で 悩まず、先輩に 相談すべきです。",
        reading: "komatta toki wa hitori de nayamazu, senpai ni soudan subeki desu.",
        translation: "Saat kesulitan, seharusnya jangan memendam sendiri melainkan berkonsultasi dengan senior.",
      },
      {
        native: "人の 悪口は 言う べきでは ありません。",
        reading: "hito no waruguchi wa iu beki de wa arimasen.",
        translation: "Seharusnya tidak membicarakan keburukan orang lain.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk 〜べきだ yang benar dari 確認する (mengonfirmasi) adalah...",
        options: ["確認すべきだ", "確認したべきだ", "確認しないべきだ"],
        correctIndex: 0,
        explanation: "Kata kerja する sebelum べきだ berubah menjadi すべきだ (atau するべきだ).",
      },
      {
        question: "Kalimat 'もっと 早く 準備する べきだった' memiliki arti...",
        options: [
          "Saya tidak perlu mempersiapkan lebih awal",
          "Seharusnya tadi saya mempersiapkan lebih awal (penyesalan)",
          "Saya akan segera mempersiapkan sekarang",
        ],
        correctIndex: 1,
        explanation: "Bentuk lampau 〜べきだった menyatakan penyesalan atas hal yang seharusnya dilakukan sebelumnya.",
      },
    ],
  },

  // ==================== JLPT N2 (6 baru -> total 6) ====================
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-ni-taishite",
    order: 23,
    pattern: "Kata Benda + に対して / に対する (atau Klausa + のに対して)",
    title: "Sasaran Sikap & Perbandingan Kontras (〜に対して)",
    summary:
      "〜に対して memiliki dua fungsi penting di level JLPT N2: (1) menandai sasaran dari sikap, tindakan, atau respons ('terhadap ...'), dan saat menerangkan kata benda berubah menjadi 〜に対する; (2) membandingkan dua keadaan yang bertolak belakang ('sedangkan / berbanding terbalik dengan ...') dengan pola Klausa + のに対して. Pola ini sering muncul dalam konteks bisnis, layanan pelanggan, dan artikel analisis.",
    examplesJson: [
      {
        native: "お客様に対しては、いつも 丁寧な 言葉づかいを 心がけて います。",
        reading: "okyakusama ni taishite wa, itsumo teinei na kotobazukai o kokorogakete imasu.",
        translation: "Terhadap pelanggan, saya selalu berusaha menjaga tutur kata yang sopan.",
      },
      {
        native: "この 計画に対する 反対意見が 多く 出された。",
        reading: "kono keikaku ni taisuru hantai iken ga ooku dasareta.",
        translation: "Banyak pendapat penolakan terhadap rencana ini yang diajukan.",
      },
      {
        native: "兄が 社交的な のに対して、弟は とても 静かな 性格だ。",
        reading: "ani ga shakouteki na no ni taishite, otouto wa totemo shizuka na seikaku da.",
        translation: "Berbeda dengan kakak yang ramah bergaul, adiknya berkepribadian sangat tenang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk yang tepat untuk menerangkan kata benda pada '環境問題 ___ 関心 (perhatian terhadap masalah lingkungan)' adalah...",
        options: ["に対して", "に対する", "にとって"],
        correctIndex: 1,
        explanation: "Saat langsung diikuti kata benda (関心), に対して berubah menjadi bentuk modifikator に対する.",
      },
      {
        question: "Apa fungsi 〜のに対して pada kalimat '東京は 晴れなのに対して、札幌は 雪だ'?",
        options: [
          "Menyatakan sebab-akibat",
          "Menyatakan syarat hipotesis",
          "Membandingkan dua situasi yang kontras ('sedangkan')",
        ],
        correctIndex: 2,
        explanation: "〜のに対して mengontraskan dua kondisi yang berlawanan antara Tokyo (cerah) dan Sapporo (salju).",
      },
    ],
  },
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-ni-kanshite",
    order: 24,
    pattern: "Kata Benda + に関して / に関する",
    title: "Mengenai / Berkaitan dengan Topik Formal (〜に関して)",
    summary:
      "〜に関して berarti 'mengenai / berkaitan dengan' dan mencakup ruang lingkup yang lebih luas serta bernuansa lebih formal daripada 〜について. Pola ini lazim digunakan dalam dokumen kontrak, rapat perusahaan, pengumuman resmi, dan penelitian. Jika menerangkan kata benda di belakangnya, ubah menjadi 〜に関する (misalnya 契約に関する質問 = pertanyaan terkait kontrak).",
    examplesJson: [
      {
        native: "新しい 契約に関して、いくつか 確認したい 点が あります。",
        reading: "atarashii keiyaku ni kanshite, ikutsuka kakunin shitai ten ga arimasu.",
        translation: "Mengenai kontrak baru, ada beberapa poin yang ingin saya konfirmasi.",
      },
      {
        native: "安全管理に関する マニュアルを 社員 全員に 配布した。",
        reading: "anzen kanri ni kansuru manyuaru o shain zen'in ni haifu shita.",
        translation: "Manual terkait manajemen keselamatan telah dibagikan kepada seluruh karyawan.",
      },
      {
        native: "この 件に関しては、部長の 承認が 必要です。",
        reading: "kono ken ni kanshite wa, buchou no shounin ga hitsuyou desu.",
        translation: "Terkait masalah ini, diperlukan persetujuan dari kepala divisi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 日本の 労働法 ___ 詳しい 資料を 探しています (Saya sedang mencari dokumen lengkap mengenai hukum ketenagakerjaan Jepang).",
        options: ["に関して", "に関する", "にかかわらず"],
        correctIndex: 1,
        explanation: "Karena menerangkan frasa benda 詳しい資料, bentuk yang benar adalah に関する.",
      },
      {
        question: "Perbedaan utama 〜に関して dibandingkan 〜について adalah...",
        options: [
          "〜に関して lebih formal dan mencakup hal-hal yang berkaitan luas dengan topik",
          "〜に関して hanya boleh dipakai untuk orang",
          "〜に関して hanya dipakai dalam percakapan santai anak muda",
        ],
        correctIndex: 0,
        explanation: "〜に関して bernuansa lebih resmi dan sering digunakan untuk topik beserta hal-hal yang berkaitan dengannya.",
      },
    ],
  },
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-koto-ni-natte-iru",
    order: 25,
    pattern: "Kata Kerja Kamus / ない + ことになっている",
    title: "Aturan Resmi & Ketetapan Jadwal (〜ことになっている)",
    summary:
      "〜ことになっている menyatakan aturan, kebijakan, kesepakatan organisasi, atau jadwal tetap yang sudah ditentukan oleh pihak luar/sistem ('aturannya adalah ... / dijadwalkan ...'). Pola ini sering dibedakan dengan 〜ことにしている yang menyatakan kebiasaan dari keputusan pribadi pembicara sendiri. Bentuk lampaunya (〜ことになった) berarti 'telah diputuskan bahwa ...'.",
    examplesJson: [
      {
        native: "この 工場では、作業前に かならず ヘルメットを 着用する ことに なっています。",
        reading: "kono koujou de wa, sagyou mae ni kanarazu herumetto o chakuyou suru koto ni natte imasu.",
        translation: "Di pabrik ini, aturannya wajib mengenakan helm sebelum mulai bekerja.",
      },
      {
        native: "来週の 会議は オンラインで 行われる ことに なっています。",
        reading: "raishuu no kaigi wa onrain de okonawareru koto ni natte imasu.",
        translation: "Rapat minggu depan dijadwalkan berlangsung secara daring.",
      },
      {
        native: "社内では 個人情報を 外部に 持ち出さない ことに なっている。",
        reading: "shanai de wa kojin jouhou o gaibu ni mochidasanai koto ni natte iru.",
        translation: "Di dalam perusahaan ditetapkan aturan untuk tidak membawa informasi pribadi keluar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih pola yang tepat untuk menyatakan aturan perusahaan: 遅刻する ときは 事前に 連絡する ___。",
        options: ["ことに なっています", "ことに しています", "ように しています"],
        correctIndex: 0,
        explanation: "〜ことになっています menyatakan peraturan atau ketetapan yang berlaku secara umum/resmi di perusahaan.",
      },
      {
        question: "Apa perbedaan '毎日走ることにしている' dengan '来月転勤することになっている'?",
        options: [
          "〜ことにしている = keputusan/kebiasaan pribadi; 〜ことになっている = ketetapan/jadwal dari luar",
          "Keduanya bermakna paksaan dari atasan",
          "〜ことになっている hanya dipakai untuk masa lalu",
        ],
        correctIndex: 0,
        explanation: "〜ことにしている menekankan niat/kebiasaan pribadi, sedangkan 〜ことになっている menekankan jadwal atau aturan yang sudah ditetapkan.",
      },
    ],
  },
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-wake-niwa-ikanai",
    order: 26,
    pattern: "Kata Kerja Kamus + わけにはいかない / 〜ないわけにはいかない",
    title: "Tidak Mungkin Dilakukan Secara Moral/Sosial (〜わけにはいかない)",
    summary:
      "〜わけにはいかない menyatakan bahwa secara fisik sesuatu mungkin bisa dilakukan, tetapi secara moral, sosial, tanggung jawab, atau perasaan pembicara tidak mungkin melakukannya ('tidak bisa begitu saja ... / tidak mungkin tega ...'). Sebaliknya, bentuk negatif ganda 〜ないわけにはいかない berarti 'mau tidak mau harus dilakukan' karena tekanan situasi atau etika.",
    examplesJson: [
      {
        native: "あしたは 大事な 試験が あるので、きょうは 休む わけには いかない。",
        reading: "ashita wa daiji na shiken ga aru node, kyou wa yasumu wake ni wa ikanai.",
        translation: "Karena besok ada ujian penting, hari ini saya tidak mungkin bersantai/beristirahat.",
      },
      {
        native: "秘密だと 約束した 以上、だれにも 話す わけには いきません。",
        reading: "himitsu da to yakusoku shita ijou, dare ni mo hanasu wake ni wa ikimasen.",
        translation: "Karena sudah berjanji ini rahasia, saya tidak bisa menceritakannya kepada siapa pun.",
      },
      {
        native: "社長から 直接 頼まれたので、引き受けない わけには いかない。",
        reading: "shachou kara chokusetsu tanomareta node, hikiukenai wake ni wa ikanai.",
        translation: "Karena diminta langsung oleh direktur utama, mau tidak mau saya harus menerimanya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: お金を もらって 引き受けた 仕事なので、途中で ___ (Karena sudah dibayar, saya tidak mungkin berhenti di tengah jalan).",
        options: ["やめる わけには いかない", "やめる わけだ", "やめる わけではない"],
        correctIndex: 0,
        explanation: "〜わけにはいかない menyatakan ketidakmungkinan secara tanggung jawab atau moral.",
      },
      {
        question: "Makna dari kalimat '招待されたから、行かない わけには いかない' adalah...",
        options: [
          "Saya tidak boleh datang meskipun diundang",
          "Karena sudah diundang, mau tidak mau saya harus datang",
          "Saya bebas memilih datang atau tidak",
        ],
        correctIndex: 1,
        explanation: "Bentuk negatif ganda 〜ないわけにはいかない bermakna 'tidak bisa tidak melakukan' (= mau tidak mau harus dilakukan).",
      },
    ],
  },
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-zaru-o-enai",
    order: 27,
    pattern: "Bentuk ない (tanpa ない) + ざるを得ない",
    title: "Terpaksa Melakukan Sesuatu (〜ざるを得ない)",
    summary:
      "〜ざるを得ない (zaru o enai) adalah ungkapan formal yang berarti 'terpaksa / mau tidak mau harus melakukan sesuatu meskipun sebenarnya enggan'. Cara membentuknya adalah mengambil akar bentuk ない (menghapus ない) lalu menambahkan ざるを得ない (例: 認める → 認めざるを得ない, 行く → 行かざるを得ない). Perhatikan pengecualian wajib: kata kerja する berubah menjadi せざるを得ない (bukan しざるを得ない).",
    examplesJson: [
      {
        native: "台風が 接近して いるため、イベントを 中止せざるを 得なかった。",
        reading: "taifuu ga sekkin shite iru tame, ibento o chuushi sezaru o enakatta.",
        translation: "Karena topan mendekat, kami terpaksa membatalkan acara tersebut.",
      },
      {
        native: "予算が 大幅に 不足して おり、計画を 見直さざるを 得ない。",
        reading: "yosan ga oohaba ni fusoku shite ori, keikaku o minaosa zaru o enai.",
        translation: "Karena anggaran sangat kurang, kami terpaksa meninjau ulang rencana.",
      },
      {
        native: "証拠が これだけ そろって いる 以上、事実を 認めざるを 得ない。",
        reading: "shouko ga kore dake sorotte iru ijou, jijitsu o mitome zaru o enai.",
        translation: "Karena bukti sudah selengkap ini, mau tidak mau fakta itu harus diakui.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk 〜ざるを得ない yang benar untuk kata kerja 延期する (menunda) adalah...",
        options: ["延期しざるを得ない", "延期せざるを得ない", "延期するざるを得ない"],
        correctIndex: 1,
        explanation: "Kata kerja する memiliki bentuk khusus せざるを得ない (menggunakan bentuk klasik せ).",
      },
      {
        question: "Nuansa yang terkandung dalam ungkapan 〜ざるを得ない adalah...",
        options: [
          "Melakukan sesuatu dengan sangat antusias dan sukarela",
          "Terpaksa mengambil tindakan karena tidak ada pilihan lain",
          "Menyatakan kebiasaan sehari-hari yang ringan",
        ],
        correctIndex: 1,
        explanation: "〜ざるを得ない menekankan keterpaksaan dalam situasi resmi atau berat ketika tidak ada alternatif lain.",
      },
    ],
  },
  {
    levelCode: "JLPT_N2",
    slug: "ja-n2-keigo-sonkeigo-kenjougo",
    order: 28,
    pattern: "お + Akar V + になる (Sonkeigo) / お + Akar V + する (Kenjougo)",
    title: "Bahasa Hormat Bisnis: Sonkeigo & Kenjougo",
    summary:
      "Keigo bisnis di Jepang bertumpu pada dua poros utama: Sonkeigo (bahasa meninggikan tindakan lawan bicara/atasan/klien, pola お + akar ます + になる atau bentuk khusus seperti いらっしゃる, おっしゃる, ご覧になる) dan Kenjougo (bahasa merendahkan tindakan diri sendiri atau tim sendiri, pola お + akar ます + する atau bentuk khusus seperti まいる, 申す, 拝見する, いただく). Kesalahan paling fatal dalam dunia kerja Jepang adalah menggunakan Sonkeigo untuk diri sendiri atau Kenjougo untuk klien.",
    examplesJson: [
      {
        native: "社長は もう 資料を ご覧に なりましたか。",
        reading: "shachou wa mou shiryou o goran ni narimashita ka.",
        translation: "Apakah Bapak/Ibu Direktur sudah melihat dokumennya?",
      },
      {
        native: "後ほど、わたくしから メールで ご連絡いたします。",
        reading: "nochihodo, watakushi kara meeru de gorenraku itashimasu.",
        translation: "Nanti saya sendiri yang akan menghubungi Anda melalui email.",
      },
      {
        native: "どうぞ こちらの 席に お掛けに なって お待ちください。",
        reading: "douzo kochira no seki ni okake ni natte omachi kudasai.",
        translation: "Silakan duduk di kursi ini dan mohon tunggu sebentar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bagaimana cara sopan (Kenjougo) mengatakan 'Saya akan membawakan tas Anda' kepada klien?",
        options: [
          "お荷物を お持ちに なります。",
          "お荷物を お持ちします。",
          "お荷物を 召し上がります。",
        ],
        correctIndex: 1,
        explanation: "Karena pembicara yang melakukan tindakan membawa demi klien, gunakan Kenjougo: お + 持ち + します (atau いたします).",
      },
      {
        question: "Bentuk Sonkeigo (meninggikan lawan bicara) yang benar untuk 見る (melihat) adalah...",
        options: ["拝見する (はいけんする)", "ご覧になる (ごらんになる)", "伺う (うかがう)"],
        correctIndex: 1,
        explanation: "ご覧になる adalah bentuk Sonkeigo untuk 見る, sedangkan 拝見する adalah bentuk Kenjougo (untuk diri sendiri).",
      },
    ],
  },

  // ==================== JLPT N1 (6 baru -> total 6) ====================
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-ni-itaru",
    order: 29,
    pattern: "Kata Benda / Kata Kerja Kamus + に至る / に至って(は)",
    title: "Mencapai Titik Puncak atau Tahap Ekstrem (〜に至る)",
    summary:
      "〜に至る (ni itaru) adalah ungkapan ragam tulis formal yang menggambarkan suatu proses panjang hingga akhirnya berujung pada hasil atau tahap serius ('sampai pada tahap ... / hingga berujung pada ...'). Turunannya, 〜に至っては, menyoroti satu contoh paling ekstrem ('jika sudah menyangkut kasus X, keadaannya bahkan lebih parah lagi'), sementara 〜に至るまで berarti 'hingga mencakup hal terkecil sekalipun'.",
    examplesJson: [
      {
        native: "長年の 研究の 末、ついに 新薬の 開発に 至った。",
        reading: "naganen no kenkyuu no sue, tsuini shin'yaku no kaihatsu ni itatta.",
        translation: "Setelah penelitian bertahun-tahun, akhirnya tercapai pula pengembangan obat baru.",
      },
      {
        native: "両社の 交渉は 決裂し、契約を 解除するに 至った。",
        reading: "ryousha no koushou wa ketsuretsu shi, keiyaku o kaijo suru ni itatta.",
        translation: "Negosiasi kedua perusahaan menemui jalan buntu dan berujung pada pembatalan kontrak.",
      },
      {
        native: "この ホテルは 部屋の 細部に 至るまで 清掃が 行き届いて いる。",
        reading: "kono hoteru wa heya no saibu ni itaru made seisou ga ikitodoite iru.",
        translation: "Hotel ini kebersihannya terjaga dengan saksama hingga ke detail terkecil kamar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 何度も 話し合った 結果、ついに 合意 ___ (Setelah berkali-kali berdiskusi, akhirnya sampai pada kesepakatan).",
        options: ["に至った", "に際して", "に応じて"],
        correctIndex: 0,
        explanation: "〜に至った menyatakan titik akhir/hasil yang dicapai setelah melewati suatu proses.",
      },
      {
        question: "Apa arti frasa '現在に至るまで' yang sering muncul di berita dan sejarah?",
        options: [
          "Hanya pada masa lalu",
          "Sejak dulu hingga saat ini",
          "Mulai tahun depan ke depan",
        ],
        correctIndex: 1,
        explanation: "現在に至るまで berarti 'sampai mencapai waktu sekarang / hingga saat ini'.",
      },
    ],
  },
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-o-yoginaku-sareru",
    order: 30,
    pattern: "Kata Benda + を余儀なくされる",
    title: "Terpaksa Menjalani Keputusan Berat (〜を余儀なくされる)",
    summary:
      "〜を余儀なくされる (o yoginaku sareru) digunakan dalam berita, laporan ekonomi, dan tulisan akademis untuk menyatakan bahwa seseorang atau suatu lembaga terpaksa menempuh tindakan berat karena keadaan di luar kendali. Pola ini menempel pada kata benda beraksi (seperti 中止, 変更, 撤退, 閉鎖). Bentuk aktifnya, 〜を余儀なくさせる, berarti 'memaksa pihak lain untuk melakukan ...'.",
    examplesJson: [
      {
        native: "大雪の 影響で、多くの 航空便が 欠航を 余儀なくされた。",
        reading: "ooyuki no eikyou de, ooku no koukuubin ga kekkou o yoginaku sareta.",
        translation: "Akibat salju lebat, banyak penerbangan terpaksa dibatalkan.",
      },
      {
        native: "原材料費の 高騰により、メーカーは 製品価格の 改定を 余儀なくされて いる。",
        reading: "genzairyouhi no koutou ni yori, meekaa wa seihin kakaku no kaitei o yoginaku sarete iru.",
        translation: "Akibat lonjakan biaya bahan baku, produsen terpaksa merevisi harga produk.",
      },
      {
        native: "不況は 多くの 中小企業に 事業縮小を 余儀なくさせた。",
        reading: "fukyou wa ooku no chuushou kigyou ni jigyou shukushou o yoginaku saseta.",
        translation: "Resesi memaksa banyak perusahaan kecil dan menengah untuk memperkecil skala usaha.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kata jenis apa yang langsung mendahului を余儀なくされる?",
        options: ["Kata kerja bentuk て", "Kata benda (khususnya kata benda tindakan)", "Kata sifat -い"],
        correctIndex: 1,
        explanation: "Karena terdapat partikel を, pola 〜を余儀なくされる wajib didahului kata benda (misalnya 中止, 変更, 休業).",
      },
      {
        question: "Arti kalimat '工場は 一時休業を 余儀なくされた' adalah...",
        options: [
          "Pabrik itu dengan sukarela mengambil libur panjang",
          "Pabrik itu terpaksa tutup sementara",
          "Pabrik itu tidak perlu tutup sementara",
        ],
        correctIndex: 1,
        explanation: "一時休業を余儀なくされた berarti 'terpaksa menghentikan operasional sementara' karena situasi mendesak.",
      },
    ],
  },
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-to-areba",
    order: 31,
    pattern: "Bentuk Biasa / Kata Benda + とあれば",
    title: "Demi Kondisi Khusus / Jika Memang (〜とあれば)",
    summary:
      "〜とあれば adalah bentuk syarat tingkat lanjut yang bermakna 'jika memang demi kondisi khusus itu / kalau sudah menyangkut hal itu, maka saya rela melakukan upaya luar biasa'. Pola ini menempel pada bentuk biasa (tanpa だ untuk kata benda/kata sifat -な, atau langsung kata benda + とあれば). Klausa belakangnya biasanya berisi tekad kuat, kesiapan berkorban, atau tindakan khusus yang tidak biasa dilakukan.",
    examplesJson: [
      {
        native: "子どもの 将来の ためと あれば、どんな 苦労も いとわない。",
        reading: "kodomo no shourai no tame to areba, donna kurou mo itowanai.",
        translation: "Jika memang demi masa depan anak, kesulitan apa pun rela saya jalani.",
      },
      {
        native: "あの 有名な 監督の 新作と あれば、ぜひ 映画館で 観たい。",
        reading: "ano yuumei na kantoku no shinsaku to areba, zehi eigakan de mitai.",
        translation: "Kalau memang karya terbaru sutradara terkenal itu, saya pasti ingin menontonnya di bioskop.",
      },
      {
        native: "長年の 恩人の 頼みと あれば、断る わけには いかない。",
        reading: "naganen no onjin no tanomi to areba, kotowaru wake ni wa ikanai.",
        translation: "Jika permintaan itu datang dari orang yang berjasa besar bagi saya, saya tidak mungkin menolaknya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 会社の 危機を 救う ため ___、休日出勤も やむを得ない (Kalau demi menyelamatkan krisis perusahaan, masuk di hari libur pun tak terelakkan).",
        options: ["とあれば", "ものの", "なりに"],
        correctIndex: 0,
        explanation: "〜とあれば menyatakan syarat khusus yang mendorong tindakan atau pengorbanan luar biasa.",
      },
      {
        question: "Ciri khas klausa belakang pada kalimat berpola 〜とあれば adalah...",
        options: [
          "Berisi kejadian masa lampau yang tidak disengaja",
          "Berisi tekad kuat, antusiasme, atau usaha khusus pembicara",
          "Berisi fakta ilmiah yang netral",
        ],
        correctIndex: 1,
        explanation: "Klausa belakang 〜とあれば menonjolkan kesiapan atau usaha khusus jika syarat spesial tersebut terpenuhi.",
      },
    ],
  },
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-mono-no",
    order: 32,
    pattern: "Bentuk Biasa + ものの",
    title: "Konsesi Formal 'Memang Benar ... Namun' (〜ものの)",
    summary:
      "〜ものの adalah kata hubung konsesif bergaya tulis/formal yang mengakui kebenaran klausa pertama terlebih dahulu, lalu menyampaikan kenyataan yang belum memuaskan atau bertentangan dengan ekspektasi pada klausa kedua ('memang sudah ..., namun ...'). Sambungkan dengan bentuk biasa (kata benda menggunakan である atau の; kata sifat -な memakai な/である). Sering juga muncul dalam bentuk tetap 〜とはいうものの ('meskipun dikatakan demikian').",
    examplesJson: [
      {
        native: "新しい パソコンを 買った ものの、まだ 使いこなせて いない。",
        reading: "atarashii pasokon o katta mono no, mada tsukaikonasete inai.",
        translation: "Meskipun saya sudah membeli komputer baru, saya belum mahir menggunakannya.",
      },
      {
        native: "春に なったとは いうものの、朝晩は まだまだ 冷え込む。",
        reading: "haru ni natta to wa iu mono no, asaban wa madamada hiekomu.",
        translation: "Meskipun sudah memasuki musim semi, pagi dan malam hari masih terasa sangat dingin.",
      },
      {
        native: "応募は してみた ものの、合格できる 自信は あまり ない。",
        reading: "oubo wa shite mita mono no, goukaku dekiru jishin wa amari nai.",
        translation: "Saya memang sudah mencoba mendaftar, tetapi tidak terlalu percaya diri bisa lulus.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat '日本に 来た ものの、最初は 言葉が 通じず 苦労した' berarti...",
        options: [
          "Karena datang ke Jepang, bahasanya langsung lancar",
          "Memang sudah datang ke Jepang, tetapi awalnya kesulitan karena kendala bahasa",
          "Sebelum datang ke Jepang, ia kesulitan belajar bahasa",
        ],
        correctIndex: 1,
        explanation: "〜ものの mengakui aksi awal (sudah datang ke Jepang) lalu memaparkan kenyataan kontras yang dialami.",
      },
      {
        question: "Ungkapan tetap N1 yang berarti 'meskipun dikatakan demikian, namun kenyataannya...' adalah...",
        options: ["〜とはいうものの", "〜をよそに", "〜かぎりだ"],
        correctIndex: 0,
        explanation: "〜とはいうものの adalah kolokasi tetap yang sangat sering muncul dalam wacana formal dan ujian JLPT N1.",
      },
    ],
  },
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-nari-ni",
    order: 33,
    pattern: "Kata Benda / Bentuk Biasa + なりに / なりの",
    title: "Sesuai Kapasitas atau Cara Masing-masing (〜なりに)",
    summary:
      "〜なりに berarti 'sesuai dengan kapasitas, usia, posisi, atau cara sendiri meskipun belum sempurna'. Pola ini dapat menempel langsung pada kata benda (私なりに = dengan cara saya sendiri, 子どもなりに = sesuai cara berpikir anak) atau kata kerja/sifat bentuk biasa, dan berubah menjadi 〜なりの saat menerangkan kata benda di belakangnya. Nada kalimatnya umumnya positif karena menghargai usaha sesuai batas kemampuan.",
    examplesJson: [
      {
        native: "まだまだ 未熟ですが、私なりに 精一杯 努力して みます。",
        reading: "madamada mijuku desu ga, watashi nari ni seiippai doryoku shite mimasu.",
        translation: "Saya memang masih belum berpengalaman, tetapi saya akan berusaha semaksimal mungkin sesuai kemampuan saya.",
      },
      {
        native: "小さな 会社には 小さな 会社なりの 強みが ある。",
        reading: "chiisana kaisha ni wa chiisana kaisha nari no tsuyomi ga aru.",
        translation: "Perusahaan kecil memiliki keunggulan tersendiri sesuai skalanya.",
      },
      {
        native: "失敗した とはいえ、彼なりに よく 考えて 決断した のだろう。",
        reading: "shippai shita to wa ie, kare nari ni yoku kangaete ketsudan shita no darou.",
        translation: "Meskipun gagal, mungkin dia sudah memikirkannya matang-matang menurut caranya sendiri.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk yang benar untuk menerangkan kata benda 考え (pemikiran): 子ども ___ 考えが ある。",
        options: ["なりに", "なりの", "なれば"],
        correctIndex: 1,
        explanation: "Saat memodifikasi kata benda langsung (考え), gunakan bentuk 〜なりの.",
      },
      {
        question: "Nuansa yang tepat dari '初心者なりに 工夫した' adalah...",
        options: [
          "Berusaha kreatif sesuai kapasitasnya sebagai pemula",
          "Menolak belajar karena masih pemula",
          "Mengalahkan semua ahli tanpa usaha",
        ],
        correctIndex: 0,
        explanation: "〜なりに mengekspresikan upaya yang wajar dan patut diapresiasi sesuai tingkat/posisi subjek.",
      },
    ],
  },
  {
    levelCode: "JLPT_N1",
    slug: "ja-n1-te-yamanai",
    order: 34,
    pattern: "Kata Kerja (Bentuk て) + やまない",
    title: "Harapan atau Perasaan yang Tak Henti-hentinya (〜てやまない)",
    summary:
      "〜てやまない (te yamanai) berasal dari kata kerja 止む (berhenti) dalam bentuk negatif, yang bermakna 'tidak pernah berhenti merasakan / sangat mengharapkan dari lubuk hati'. Pola ini bersifat sangat resmi dan puitis, sehingga hanya dipasangkan dengan kata kerja perasaan atau harapan tertentu seperti 願う (berharap), 祈る (berdoa), 尊敬する (menghormati), 期待する (mengharapkan), dan 愛する (mencintai). Lazim dipakai dalam pidato resmi, surat ucapan selamat, dan penutup esai.",
    examplesJson: [
      {
        native: "貴社の ますますの ご発展を 心より お祈りして やみません。",
        reading: "kisha no masumasu no gohatten o kokoro yori oinori shite yamimasen.",
        translation: "Kami tiada hentinya mendoakan perkembangan perusahaan Anda yang semakin maju dari lubuk hati.",
      },
      {
        native: "世界の 平和が 一日も 早く 訪れる ことを 願って やまない。",
        reading: "sekai no heiwa ga ichinichi mo hayaku otozureru koto o negatte yamanai.",
        translation: "Saya senantiasa berharap perdamaian dunia dapat segera terwujud secepat mungkin.",
      },
      {
        native: "長年にわたり 教育に 尽くされた 恩師を、今も 尊敬して やまない。",
        reading: "naganen ni watari kyouiku ni tsukusareta onshi o, ima mo sonkei shite yamanai.",
        translation: "Hingga kini saya tak henti-hentinya menghormati guru yang telah mengabdi bertahun-tahun bagi pendidikan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kata kerja mana yang paling tepat dipasangkan dengan pola 〜てやまない?",
        options: ["食べる (makan)", "期待する (mengharapkan)", "歩く (berjalan)"],
        correctIndex: 1,
        explanation: "〜てやまない khusus dipakai bersama kata kerja emosi/harapan mendalam seperti 願う, 祈る, 期待する, 尊敬する.",
      },
      {
        question: "Konteks penggunaan yang paling sesuai untuk pola 〜てやまない adalah...",
        options: [
          "Obrolan santai saat memesan makanan di kafe",
          "Pidato perpisahan, sambutan resmi, atau surat ucapan formal",
          "Instruksi pengoperasian mesin harian",
        ],
        correctIndex: 1,
        explanation: "〜てやまない adalah ungkapan bergaya sangat resmi/sastra yang umum digunakan pada pidato dan surat formal.",
      },
    ],
  },
];
