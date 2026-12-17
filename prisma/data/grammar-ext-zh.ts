import type { GrammarSeedItem } from "./types";

export const ZH_GRAMMAR_EXT: GrammarSeedItem[] = [
  // =========================================================================
  // HSK 1 (3 baru -> total 6 bersama 是, 的, 吗/呢)
  // =========================================================================
  {
    levelCode: "HSK_1",
    slug: "zh-hsk1-you-meiyou",
    order: 10,
    pattern: "Subjek + 有 (yǒu) / 没有 (méiyǒu) + Objek",
    title: "Menyatakan Kepemilikan & Keberadaan dengan 有 / 没有",
    summary:
      "Kata kerja 有 (yǒu) berarti 'mempunyai' atau 'ada' (untuk menyatakan keberadaan sesuatu di suatu tempat). Bentuk negatifnya wajib memakai 没 (méi) menjadi 没有 (méiyǒu), tidak boleh menggunakan 不有. Untuk bertanya 'apakah punya/ada?', Anda bisa menambahkan 吗 di akhir atau memakai pola tanya 有没有.",
    examplesJson: [
      {
        native: "我有一个哥哥和一个妹妹。",
        reading: "Wǒ yǒu yī gè gēge hé yī gè mèimei.",
        translation: "Saya mempunyai satu kakak laki-laki dan satu adik perempuan.",
      },
      {
        native: "桌子上没有水，只有一杯茶。",
        reading: "Zhuōzi shàng méiyǒu shuǐ, zhǐ yǒu yī bēi chá.",
        translation: "Di atas meja tidak ada air, hanya ada secangkir teh.",
      },
      {
        native: "你明天有没有时间？",
        reading: "Nǐ míngtiān yǒu méiyǒu shíjiān?",
        translation: "Apakah kamu punya waktu besok?",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk negatif yang benar untuk 'Saya tidak punya uang' adalah...",
        options: ["我没有钱", "我不有钱", "我不是钱"],
        correctIndex: 0,
        explanation: "Kata kerja 有 (yǒu) selalu dinegasikan dengan 没 menjadi 没有, bukan 不有.",
      },
      {
        question: "Kalimat '教室里有很多学生' (Jiàoshì lǐ yǒu hěn duō xuésheng) berarti...",
        options: [
          "Di luar kelas tidak ada guru",
          "Di dalam kelas ada banyak pelajar",
          "Pelajar itu punya ruang kelas baru",
        ],
        correctIndex: 1,
        explanation: "Pola 'Tempat + 有 + Benda/Orang' menyatakan keberadaan ('Di ... ada ...').",
      },
    ],
  },
  {
    levelCode: "HSK_1",
    slug: "zh-hsk1-zai-location",
    order: 11,
    pattern: "Subjek + 在 (zài) + Tempat (+ Kata Kerja)",
    title: "Menyatakan Lokasi dengan 在 (zài)",
    summary:
      "Sebagai kata kerja utama, 在 (zài) berarti 'berada di' (Subjek + 在 + Tempat). Sebagai preposisi, frasa '在 + Tempat' wajib diletakkan SEBELUM kata kerja, berbeda dengan bahasa Indonesia yang meletakkan keterangan tempat di akhir kalimat. Misalnya, 'belajar di perpustakaan' disusun menjadi 在图书馆学习.",
    examplesJson: [
      {
        native: "王老师现在在办公室。",
        reading: "Wáng lǎoshī xiànzài zài bàngōngshì.",
        translation: "Guru Wang sekarang berada di kantor.",
      },
      {
        native: "我们每天在学校食堂吃午饭。",
        reading: "Wǒmen měitiān zài xuéxiào shítáng chī wǔfàn.",
        translation: "Kami setiap hari makan siang di kantin sekolah.",
      },
      {
        native: "他在北京工作了三年。",
        reading: "Tā zài Běijīng gōngzuò le sān nián.",
        translation: "Dia bekerja di Beijing selama tiga tahun.",
      },
    ],
    quickChecksJson: [
      {
        question: "Urutan kalimat Mandarin yang benar untuk 'Saya belajar di rumah' adalah...",
        options: ["我学习在家", "我在家学习", "在家我学习在"],
        correctIndex: 1,
        explanation: "Dalam bahasa Mandarin, frasa lokasi '在 + Tempat' diletakkan sebelum kata kerja: 我在家学习.",
      },
      {
        question: "Fungsi 在 pada kalimat '我的手机在桌子上' adalah...",
        options: [
          "Kata kerja utama berarti 'berada di'",
          "Partikel tanya di akhir kalimat",
          "Penanda kata sifat perbandingan",
        ],
        correctIndex: 0,
        explanation: "Karena tidak ada kata kerja lain, 在 berfungsi langsung sebagai predikat 'berada di'.",
      },
    ],
  },
  {
    levelCode: "HSK_1",
    slug: "zh-hsk1-hen-adj",
    order: 12,
    pattern: "Subjek + 很 (hěn) + Kata Sifat",
    title: "Predikat Kata Sifat dengan 很 (hěn)",
    summary:
      "Dalam bahasa Mandarin, kata sifat tidak dihubungkan dengan 是 (shì), melainkan membutuhkan kata keterangan derajat seperti 很 (hěn) sebagai penghubung netral. Tanpa 很, kalimat dengan kata sifat tunggal sering terdengar seperti perbandingan yang belum selesai. Untuk bentuk negatif, ganti 很 dengan 不 (bù).",
    examplesJson: [
      {
        native: "今天天气很热。",
        reading: "Jīntiān tiānqì hěn rè.",
        translation: "Cuaca hari ini panas (sangat panas).",
      },
      {
        native: "这个水果不贵，很好吃。",
        reading: "Zhège shuǐguǒ bù guì, hěn hǎochī.",
        translation: "Buah ini tidak mahal dan enak.",
      },
      {
        native: "你的汉语书很新。",
        reading: "Nǐ de Hànyǔ shū hěn xīn.",
        translation: "Buku bahasa Mandarin milikmu baru.",
      },
    ],
    quickChecksJson: [
      {
        question: "Terjemahan paling alami untuk 'Dia sibuk' dalam bahasa Mandarin adalah...",
        options: ["他是忙", "他很忙", "他有忙"],
        correctIndex: 1,
        explanation: "Predikat kata sifat menggunakan 很 sebagai penghubung netral, bukan 是 atau 有.",
      },
      {
        question: "Bagaimana bentuk negatif untuk 'Kopi ini tidak panas'?",
        options: ["这杯咖啡没热", "这杯咖啡不是热", "这杯咖啡不热"],
        correctIndex: 2,
        explanation: "Negasi kata sifat memakai 不 langsung di depan kata sifatnya: 不热 (bù rè).",
      },
    ],
  },

  // =========================================================================
  // HSK 2 (4 baru -> total 6 bersama 了, 比)
  // =========================================================================
  {
    levelCode: "HSK_2",
    slug: "zh-hsk2-shi-de",
    order: 20,
    pattern: "Subjek + 是 (shì) + [Waktu / Tempat / Cara] + Kata Kerja + 的 (de)",
    title: "Menekankan Detail Kejadian Lampau dengan 是...的",
    summary:
      "Pola 是...的 (shì...de) digunakan ketika suatu kejadian sudah diketahui terjadi di masa lampau, dan pembicara ingin menekankan detailnya: kapan, di mana, bagaimana, atau dengan siapa aksi itu dilakukan. Unsur yang ditekankan diletakkan tepat setelah 是. Dalam kalimat positif, 是 kadang boleh dihilangkan, tetapi dalam bentuk negatif wajib memakai 不是.",
    examplesJson: [
      {
        native: "我是昨天晚上到北京的。",
        reading: "Wǒ shì zuótiān wǎnshang dào Běijīng de.",
        translation: "Saya tiba di Beijing kemarin malam (menekankan waktu tibanya).",
      },
      {
        native: "你们是怎么来机场的？",
        reading: "Nǐmen shì zěnme lái jīchǎng de?",
        translation: "Bagaimana cara kalian datang ke bandara?",
      },
      {
        native: "这件衣服不是在网上买的，是在商场买的。",
        reading: "Zhè jiàn yīfu bú shì zài wǎngshàng mǎi de, shì zài shāngchǎng mǎi de.",
        translation: "Baju ini bukan dibeli secara daring, melainkan dibeli di mal.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pola 是...的 pada '她是坐飞机来的' menekankan unsur apa?",
        options: ["Waktu kedatangan", "Cara / alat transportasi", "Alasan perjalanan"],
        correctIndex: 1,
        explanation: "Frasa 坐飞机 (naik pesawat) diletakkan tepat sesudah 是 sehingga menekankan cara datangnya.",
      },
      {
        question: "Lengkapi kalimat penekanan tempat berikut: 我是在印尼认识他___。",
        options: ["了 (le)", "吗 (ma)", "的 (de)"],
        correctIndex: 2,
        explanation: "Pasangan baku untuk 是 dalam konstruksi penekanan detail lampau adalah 的 di akhir frasa kerja.",
      },
    ],
  },
  {
    levelCode: "HSK_2",
    slug: "zh-hsk2-zhengzai-ne",
    order: 21,
    pattern: "Subjek + 正在 (zhèngzài) / 在 + Kata Kerja (+ Objek) + 呢 (ne)",
    title: "Menyatakan Aksi Sedang Berlangsung dengan 正在...呢",
    summary:
      "Untuk menyatakan tindakan yang sedang berlangsung saat dibicarakan ('sedang ...'), letakkan 正在 (zhèngzài) atau 在 (zài) di depan kata kerja, dan boleh menambahkan partikel 呢 (ne) di akhir kalimat agar lebih alami. Bentuk negatifnya memakai 没(有)在, bukan 不在. Jangan memakai 了 bersamaan dengan 正在.",
    examplesJson: [
      {
        native: "妈妈正在厨房做晚饭呢。",
        reading: "Māma zhèngzài chúfáng zuò wǎnfàn ne.",
        translation: "Ibu sedang memasak makan malam di dapur.",
      },
      {
        native: "别打扰他，他在准备明天的会议呢。",
        reading: "Bié dǎrǎo tā, tā zài zhǔnbèi míngtiān de huìyì ne.",
        translation: "Jangan ganggu dia, dia sedang mempersiapkan rapat besok.",
      },
      {
        native: "刚才我没在看电视，我在写作业。",
        reading: "Gāngcái wǒ méi zài kàn diànshì, wǒ zài xiě zuòyè.",
        translation: "Tadi saya tidak sedang menonton TV, saya sedang mengerjakan PR.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat yang benar untuk 'Mereka sedang minum kopi' adalah...",
        options: ["他们正在喝咖啡呢", "他们正在喝了咖啡", "他们不正在喝咖啡"],
        correctIndex: 0,
        explanation: "正在 + Kata Kerja + Objek + 呢 adalah pola baku aksi yang sedang berlangsung, tanpa 了.",
      },
      {
        question: "Bagaimana bentuk negatif dari '我在睡觉' (Saya sedang tidur)?",
        options: ["我没在睡觉", "我不在睡觉了", "我不是睡觉"],
        correctIndex: 0,
        explanation: "Negasi aspek progresif (正在/在) menggunakan 没(有)在.",
      },
    ],
  },
  {
    levelCode: "HSK_2",
    slug: "zh-hsk2-guo",
    order: 22,
    pattern: "Subjek + Kata Kerja + 过 (guo) + Objek",
    title: "Menyatakan Pengalaman dengan Partikel 过 (guo)",
    summary:
      "Partikel aspek 过 (guo) diletakkan langsung setelah kata kerja untuk menyatakan pengalaman masa lalu ('pernah ...'), yang kini tidak lagi berlangsung. Bentuk negatifnya memakai 没(有) + Kata Kerja + 过 ('belum pernah ...'), dan 过 tetap dipertahankan dalam kalimat negatif. Ini berbeda dari 了 yang dihilangkan saat dinegasikan dengan 没.",
    examplesJson: [
      {
        native: "我去过上海，那里非常热闹。",
        reading: "Wǒ qù guo Shànghǎi, nàlǐ fēicháng rènao.",
        translation: "Saya pernah pergi ke Shanghai, di sana sangat ramai.",
      },
      {
        native: "你吃过北京烤鸭吗？",
        reading: "Nǐ chī guo Běijīng kǎoyā ma?",
        translation: "Apakah kamu pernah makan bebek panggang Beijing?",
      },
      {
        native: "我从来没有学过法语。",
        reading: "Wǒ cónglái méiyǒu xué guo Fǎyǔ.",
        translation: "Saya sama sekali belum pernah belajar bahasa Prancis.",
      },
    ],
    quickChecksJson: [
      {
        question: "Terjemahan yang benar untuk 'Saya belum pernah menonton film itu' adalah...",
        options: ["我没看过那部电影", "我没看了那部电影", "我不看过那部电影"],
        correctIndex: 0,
        explanation: "Untuk menyatakan 'belum pernah', gunakan 没(有) + Kata Kerja + 过, dengan 过 tetap dipertahankan.",
      },
      {
        question: "Apa perbedaan utama antara '他去了中国' dan '他去过中国'?",
        options: [
          "去过 berarti pernah pergi (pengalaman); 去了 berarti sudah pergi (bisa masih di sana)",
          "去过 untuk masa depan; 去了 untuk masa lalu",
          "Keduanya tidak boleh diikuti nama tempat",
        ],
        correctIndex: 0,
        explanation: "过 menekankan pengalaman yang telah selesai di masa lalu, sedangkan 了 menandai aksi selesai.",
      },
    ],
  },
  {
    levelCode: "HSK_2",
    slug: "zh-hsk2-de-complement",
    order: 23,
    pattern: "Kata Kerja + 得 (de) + (很 / 非常) + Kata Sifat",
    title: "Pelengkap Derajat dengan 得 (de)",
    summary:
      "Partikel struktural 得 (de) diletakkan setelah kata kerja untuk menilai seberapa baik, cepat, atau bagaimana suatu aksi dilakukan ('melakukan sesuatu dengan ...'). Jika kata kerja memiliki objek, kata kerja wajib diulang sebelum 得 (Pola: V + Objek + V + 得 + Adj), atau objek dipindahkan ke depan. Bentuk negatifnya meletakkan 不 tepat sebelum kata sifat setelah 得.",
    examplesJson: [
      {
        native: "他说汉语说得非常流利。",
        reading: "Tā shuō Hànyǔ shuō de fēicháng liúlì.",
        translation: "Dia berbicara bahasa Mandarin dengan sangat lancar.",
      },
      {
        native: "你今天来得太早了。",
        reading: "Nǐ jīntiān lái de tài zǎo le.",
        translation: "Kamu datang terlalu awal hari ini.",
      },
      {
        native: "我汉字写得不太好看。",
        reading: "Wǒ Hànzì xiě de bú tài hǎokàn.",
        translation: "Tulisan Hanzi saya tidak terlalu rapi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat yang benar secara tata bahasa untuk 'Dia memasak dengan sangat enak' adalah...",
        options: ["她做饭做得很好吃", "她做饭得很好吃", "她做得饭很好吃"],
        correctIndex: 0,
        explanation: "Karena 做饭 memiliki objek 饭, kata kerja 做 harus diulang tepat sebelum 得: 做饭做得很好吃.",
      },
      {
        question: "Di mana posisi kata sangkal 不 pada pola pelengkap derajat 得?",
        options: ["Sebelum kata kerja pertama", "Tepat setelah 得, sebelum kata sifat", "Di akhir kalimat"],
        correctIndex: 1,
        explanation: "Bentuk negatif diletakkan di bagian pelengkap setelah 得, misalnya 跑得不快 (berlari tidak cepat).",
      },
    ],
  },

  // =========================================================================
  // HSK 3 (5 baru -> total 6 bersama 因为...所以)
  // =========================================================================
  {
    levelCode: "HSK_3",
    slug: "zh-hsk3-ba-sentence",
    order: 30,
    pattern: "Subjek + 把 (bǎ) + Objek + Kata Kerja + Unsur Lain",
    title: "Kalimat 把 (bǎ) untuk Dampak & Perlakuan pada Objek",
    summary:
      "Konstruksi 把 (bǎ) memindahkan objek spesifik ke depan kata kerja untuk menekankan perlakuan, perubahan posisi, atau hasil akhir yang dialami objek tersebut. Kata kerja dalam kalimat 把 TIDAK boleh berdiri sendiri; wajib diikuti unsur lain seperti pelengkap hasil (完, 好), lokasi (在桌子上), atau partikel 了. Kata sangkal (没/别) dan kata bantu (想/要) selalu diletakkan sebelum 把.",
    examplesJson: [
      {
        native: "请把你的护照放在桌子上。",
        reading: "Qǐng bǎ nǐ de hùzhào fàng zài zhuōzi shàng.",
        translation: "Tolong letakkan paspormu di atas meja.",
      },
      {
        native: "我已经把今天的作业写完了。",
        reading: "Wǒ yǐjīng bǎ jīntiān de zuòyè xiě wán le.",
        translation: "Saya sudah menyelesaikan PR hari ini.",
      },
      {
        native: "你别把钥匙忘在家里。",
        reading: "Nǐ bié bǎ yàoshi wàng zài jiālǐ.",
        translation: "Jangan sampai kamu melupakan kunci di rumah.",
      },
    ],
    quickChecksJson: [
      {
        question: "Manakah kalimat 把 yang benar secara tata bahasa?",
        options: ["我把书看", "我把书看完了", "我把没书看完"],
        correctIndex: 1,
        explanation: "Kata kerja dalam kalimat 把 tidak boleh telanjang (看 saja salah); harus diikuti unsur hasil seperti 完了.",
      },
      {
        question: "Di mana posisi kata bantu 想 atau negasi 没 dalam kalimat 把?",
        options: ["Setelah kata kerja utama", "Antara 把 dan objek", "Sebelum 把"],
        correctIndex: 2,
        explanation: "Kata bantu dan negasi selalu ditempatkan sebelum 把, contoh: 我想把房间打扫干净.",
      },
    ],
  },
  {
    levelCode: "HSK_3",
    slug: "zh-hsk3-bei-passive",
    order: 31,
    pattern: "Penerima + 被 (bèi) + (Pelaku) + Kata Kerja + Unsur Lain",
    title: "Kalimat Pasif dengan 被 (bèi)",
    summary:
      "Kalimat pasif dengan 被 (bèi) menyoroti pihak atau benda yang dikenai tindakan ('di-... oleh ...'). Pelaku setelah 被 boleh dihilangkan jika tidak diketahui atau tidak penting. Seperti kalimat 把, kata kerja harus diikuti pelengkap hasil atau 了, dan negasi seperti 没 diletakkan sebelum 被. Dalam percakapan santai, 叫 (jiào) atau 让 (ràng) juga sering dipakai, tetapi pelakunya wajib disebutkan.",
    examplesJson: [
      {
        native: "我的自行车被人骑走了。",
        reading: "Wǒ de zìxíngchē bèi rén qí zǒu le.",
        translation: "Sepeda saya dibawa pergi orang.",
      },
      {
        native: "那块蛋糕已经被弟弟吃光了。",
        reading: "Nà kuài dàngāo yǐjīng bèi dìdi chī guāng le.",
        translation: "Potongan kue itu sudah dimakan habis oleh adik laki-laki.",
      },
      {
        native: "好消息很快被大家知道了。",
        reading: "Hǎo xiāoxi hěn kuài bèi dàjiā zhīdào le.",
        translation: "Kabar baik itu segera diketahui oleh semua orang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Susunan kalimat pasif yang benar untuk 'Gelas itu dipecahkan oleh kucing' adalah...",
        options: ["猫被杯子打碎了", "杯子被猫打碎了", "杯子打碎了被猫"],
        correctIndex: 1,
        explanation: "Penerima tindakan (杯子) menjadi subjek, diikuti 被 + pelaku (猫) + kata kerja berpelengkap (打碎了).",
      },
      {
        question: "Bentuk negatif 'Dompetnya tidak dicuri' yang benar adalah...",
        options: ["他的钱包被没偷走", "他的钱包没被偷走", "他的钱包被偷没走"],
        correctIndex: 1,
        explanation: "Kata sangkal 没 diletakkan sebelum 被: 没被偷走.",
      },
    ],
  },
  {
    levelCode: "HSK_3",
    slug: "zh-hsk3-yuelaiyue",
    order: 32,
    pattern: "Subjek + 越来越 (yuèláiyuè) + Kata Sifat / Kata Kerja Psikologis",
    title: "Menyatakan Perubahan Bertahap dengan 越来越",
    summary:
      "Pola 越来越 (yuèláiyuè) berarti 'semakin lama semakin ...', menunjukkan tingkat suatu sifat atau perasaan yang terus meningkat seiring waktu. Karena 越来越 sendiri sudah menyatakan derajat, JANGAN menambahkan 很 atau 非常 sebelum kata sifatnya. Selain kata sifat, pola ini juga bisa diikuti kata kerja psikologis atau modal seperti 喜欢 (suka) dan 会 (bisa).",
    examplesJson: [
      {
        native: "随着春天的到来，天气越来越暖和了。",
        reading: "Suízhe chūntiān de dàolái, tiānqì yuèláiyuè nuǎnhuo le.",
        translation: "Seiring datangnya musim semi, cuaca semakin lama semakin hangat.",
      },
      {
        native: "她越来越喜欢在雅加达生活了。",
        reading: "Tā yuèláiyuè xǐhuan zài Yǎjiādá shēnghuó le.",
        translation: "Dia semakin menyukai tinggal di Jakarta.",
      },
      {
        native: "来中国留学的印尼学生越来越多了。",
        reading: "Lái Zhōngguó liúxué de Yìnní xuésheng yuèláiyuè duō le.",
        translation: "Mahasiswa Indonesia yang kuliah ke Tiongkok semakin banyak.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat 越来越 yang paling tepat secara tata bahasa:",
        options: ["汉语越来越很难", "他的中文越来越好", "天气越来越非常冷"],
        correctIndex: 1,
        explanation: "越来越 tidak boleh digabungkan dengan kata keterangan derajat seperti 很 atau 非常.",
      },
      {
        question: "Kata kerja mana yang paling cocok dipakai langsung setelah 越来越?",
        options: ["喜欢 (suka)", "买 (membeli)", "坐 (duduk/naik)"],
        correctIndex: 0,
        explanation: "Selain kata sifat, 越来越 cocok diikuti kata kerja psikologis seperti 喜欢, 了解, atau 担心.",
      },
    ],
  },
  {
    levelCode: "HSK_3",
    slug: "zh-hsk3-suiran-danshi",
    order: 33,
    pattern: "虽然 (suīrán) ..., 但是 (dànshì) ...",
    title: "Hubungan Pertentangan ('Meskipun ..., tetapi ...')",
    summary:
      "Pasangan kata hubung 虽然...但是... menyatakan hubungan konsesif yang faktual ('meskipun ..., tetapi ...'). Berbeda dengan bahasa Indonesia baku yang melarang pemakaian 'meskipun' dan 'tetapi' secara bersamaan, dalam bahasa Mandarin 虽然 dan 但是 justru sangat lazim dipakai berpasangan. Anda juga dapat mengganti 但是 dengan 可是 (kěshì) atau 不过 (búguò).",
    examplesJson: [
      {
        native: "虽然今天下大雨，但是他还是按时来上班了。",
        reading: "Suīrán jīntiān xià dàyǔ, dànshì tā háishi ànshí lái shàngbān le.",
        translation: "Meskipun hari ini hujan deras, dia tetap datang bekerja tepat waktu.",
      },
      {
        native: "这道题虽然有点难，可是我已经做出来了。",
        reading: "Zhè dào tí suīrán yǒudiǎn nán, kěshì wǒ yǐjīng zuò chūlái le.",
        translation: "Meskipun soal ini agak sulit, saya sudah berhasil mengerjakannya.",
      },
      {
        native: "虽然我们认识的时间不长，但是聊得很开心。",
        reading: "Suīrán wǒmen rènshi de shíjiān bù cháng, dànshì liáo de hěn kāixīn.",
        translation: "Meskipun kami belum lama berkenalan, kami mengobrol dengan sangat akrab.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan kata hubung yang tepat untuk 虽然 pada kalimat '虽然很累，___ 他没有放弃' adalah...",
        options: ["所以 (suǒyǐ)", "但是 (dànshì)", "因为 (yīnwèi)"],
        correctIndex: 1,
        explanation: "虽然 (meskipun) selalu berpasangan dengan kata pertentangan seperti 但是 atau 可是.",
      },
      {
        question: "Catatan penting bagi penutur bahasa Indonesia saat memakai 虽然...但是... adalah...",
        options: [
          "虽然 dan 但是 lazim dan benar dipakai berpasangan dalam satu kalimat Mandarin",
          "但是 wajib diletakkan di awal kalimat pertama",
          "虽然 hanya boleh dipakai untuk kalimat tanya",
        ],
        correctIndex: 0,
        explanation: "Dalam tata bahasa Mandarin, memasangkan 虽然 dan 但是 adalah bentuk baku dan sangat alami.",
      },
    ],
  },
  {
    levelCode: "HSK_3",
    slug: "zh-hsk3-zhe-state",
    order: 34,
    pattern: "Kata Kerja + 着 (zhe)",
    title: "Menyatakan Keadaan Berlangsung dengan 着 (zhe)",
    summary:
      "Partikel aspek 着 (zhe) menandakan keadaan statis yang terus bertahan setelah suatu aksi dilakukan (misalnya pintu dalam keadaan terbuka: 门开着), atau cara yang menyertai aksi utama dalam pola 'V1 + 着 + V2' (misalnya berjalan sambil tersenyum). Berbeda dari 正在 yang menekankan proses dinamis aksi, 着 menekankan kondisi hasilnya. Bentuk negatifnya menggunakan 没(有) + V + 着.",
    examplesJson: [
      {
        native: "教室的窗户开着，屋里很凉快。",
        reading: "Jiàoshì de chuānghu kāi zhe, wūlǐ hěn liángkuai.",
        translation: "Jendela ruang kelas sedang terbuka, di dalam ruangan sangat sejuk.",
      },
      {
        native: "她笑着向大家打招呼。",
        reading: "Tā xiào zhe xiàng dàjiā dǎ zhāohu.",
        translation: "Dia menyapa semua orang sambil tersenyum.",
      },
      {
        native: "桌子上放着两本词典。",
        reading: "Zhuōzi shàng fàng zhe liǎng běn cídiǎn.",
        translation: "Di atas meja tergeletak dua buah kamus.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa arti kalimat '他穿着一件白衬衫' (Tā chuān zhe yī jiàn bái chènshān)?",
        options: [
          "Dia sedang mengenakan kemeja putih (dalam keadaan memakai)",
          "Dia akan membeli kemeja putih besok",
          "Dia pernah mencuci kemeja putih",
        ],
        correctIndex: 0,
        explanation: "穿着 menekankan keadaan statis pakaian yang sedang dikenakan di tubuh.",
      },
      {
        question: "Pola 'V1 + 着 + V2' pada '我喜欢听着音乐学习' berarti...",
        options: [
          "Saya belajar dulu baru mendengar musik",
          "Saya suka belajar sambil mendengarkan musik",
          "Saya tidak suka mendengar musik saat belajar",
        ],
        correctIndex: 1,
        explanation: "V1 + 着 menunjukkan aksi penyerta (mendengar musik) saat melakukan aksi utama V2 (belajar).",
      },
    ],
  },

  // =========================================================================
  // HSK 4 (6 baru -> total 6)
  // =========================================================================
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-bujin-erqie",
    order: 40,
    pattern: "不仅 (bùjǐn) ..., 而且 (érqiě) ...",
    title: "Menyatakan Penambahan Bertingkat dengan 不仅...而且",
    summary:
      "Pasangan 不仅...而且... berarti 'tidak hanya ..., melainkan juga ...' untuk menghubungkan dua klausa yang maknanya meningkat. Perhatikan posisi subjek: jika kedua klausa memiliki subjek yang sama, subjek diletakkan SEBELUM 不仅 (Subjek + 不仅...); jika subjek berbeda, 不仅 diletakkan sebelum subjek pertama (不仅 + Subjek 1..., 而且 + Subjek 2...). Bentuk lisan yang setara adalah 不但...而且....",
    examplesJson: [
      {
        native: "他不仅会说汉语，而且还会写毛笔字。",
        reading: "Tā bùjǐn huì shuō Hànyǔ, érqiě hái huì xiě máobǐzì.",
        translation: "Dia tidak hanya bisa berbahasa Mandarin, melainkan juga bisa menulis kaligrafi kuas.",
      },
      {
        native: "这家餐厅不仅菜味道好，而且服务也很周到。",
        reading: "Zhè jiā cāntīng bùjǐn cài wèidào hǎo, érqiě fúwù yě hěn zhōudào.",
        translation: "Restoran ini tidak hanya lezat masakannya, melainkan pelayanannya juga sangat baik.",
      },
      {
        native: "不仅年轻人喜欢这部电影，而且很多老年人也很喜欢。",
        reading: "Bùjǐn niánqīngrén xǐhuan zhè bù diànyǐng, érqiě hěn duō lǎoniánrén yě hěn xǐhuan.",
        translation: "Tidak hanya anak muda yang menyukai film ini, melainkan banyak orang lanjut usia juga sangat menyukainya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Jika kedua klausa memiliki subjek yang sama (她), susunan yang paling tepat adalah...",
        options: [
          "不仅她聪明，而且很努力",
          "她不仅聪明，而且很努力",
          "她聪明不仅，而且很努力",
        ],
        correctIndex: 1,
        explanation: "Saat subjek kedua klausa sama, subjek wajib berada sebelum 不仅: 她不仅..., 而且....",
      },
      {
        question: "Lengkapi kalimat berikut: 这个软件不仅免费，___ 操作非常简单。",
        options: ["但是 (dànshì)", "所以 (suǒyǐ)", "而且 (érqiě)"],
        correctIndex: 2,
        explanation: "不仅 (tidak hanya) berpasangan dengan 而且 (melainkan juga) untuk menambah poin penguat.",
      },
    ],
  },
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-jiran-jiu",
    order: 41,
    pattern: "既然 (jìrán) ..., 就 (jiù) ...",
    title: "Menarik Kesimpulan dari Fakta dengan 既然...就",
    summary:
      "Pola 既然...就... berarti 'karena sudah ... / memandangkan ..., maka ...'. Klausa pertama (既然) menyebutkan fakta atau kenyataan yang sudah pasti terjadi atau disepakati bersama, lalu klausa kedua (就) menyampaikan kesimpulan, saran, atau keputusan logis dari fakta tersebut. Berbeda dengan 因为...所以... yang netral, 既然...就... lebih bernuansa penalaran atau ajakan bertindak.",
    examplesJson: [
      {
        native: "既然你已经决定了，那就坚持做下去吧。",
        reading: "Jìrán nǐ yǐjīng juédìng le, nà jiù jiānchí zuò xiàqù ba.",
        translation: "Karena kamu sudah memutuskan, maka teruskanlah dengan konsisten.",
      },
      {
        native: "既然大家都到齐了，我们就开始开会吧。",
        reading: "Jìrán dàjiā dōu dàoqí le, wǒmen jiù kāishǐ kāihuì ba.",
        translation: "Karena semua orang sudah hadir lengkap, mari kita mulai rapatnya.",
      },
      {
        native: "既然知道错了，就应该及时改正。",
        reading: "Jìrán zhīdào cuò le, jiù yīnggāi jíshí gǎizhèng.",
        translation: "Karena sudah tahu salah, maka seharusnya segera diperbaiki.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan kata hubung yang tepat untuk 既然 dalam '既然外面下雨了，我们___在家看电影吧' adalah...",
        options: ["才 (cái)", "就 (jiù)", "却 (què)"],
        correctIndex: 1,
        explanation: "既然 selalu berpasangan dengan 就 (kadang didahului 那么/那) untuk menyatakan keputusan logis.",
      },
      {
        question: "Kapan 既然...就... paling tepat digunakan dibanding 如果...就...?",
        options: [
          "Ketika kondisi di klausa pertama adalah fakta yang sudah terjadi atau sudah diketahui",
          "Ketika kondisi di klausa pertama masih berupa pengandaian yang belum tentu terjadi",
          "Ketika ingin menyatakan dua hal yang bertentangan",
        ],
        correctIndex: 0,
        explanation: "既然 merujuk pada premis faktual yang sudah ada, sedangkan 如果 untuk syarat hipotetis.",
      },
    ],
  },
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-zhiyao-jiu",
    order: 42,
    pattern: "只要 (zhǐyào) ..., 就 (jiù) ...",
    title: "Syarat Cukup dengan 只要...就 ('Asalkan ..., maka ...')",
    summary:
      "Pasangan 只要...就... menyatakan syarat cukup ('asalkan ..., maka pasti ...'), artinya terpenuhinya satu syarat di klausa pertama sudah memadai untuk menghasilkan akibat di klausa kedua. Perhatikan bahwa 就 wajib diletakkan setelah subjek klausa kedua (Subjek + 就). Jangan tertukar dengan 只有...才... yang menyatakan syarat mutlak/satu-satunya.",
    examplesJson: [
      {
        native: "只要每天坚持练习，你的口语就会越来越流利。",
        reading: "Zhǐyào měitiān jiānchí liànxí, nǐ de kǒuyǔ jiù huì yuèláiyuè liúlì.",
        translation: "Asalkan tekun berlatih setiap hari, kemampuan bicaramu akan semakin lancar.",
      },
      {
        native: "只要提前预约，就可以免费参观博物馆。",
        reading: "Zhǐyào tíqián yùyuē, jiù kěyǐ miǎnfèi cānguān bówùguǎn.",
        translation: "Asalkan memesan jadwal terlebih dahulu, Anda bisa mengunjungi museum secara gratis.",
      },
      {
        native: "只要你需要帮助，随时给我打电话就行。",
        reading: "Zhǐyào nǐ xūyào bāngzhù, suíshí gěi wǒ dǎ diànhuà jiù xíng.",
        translation: "Asalkan kamu butuh bantuan, hubungi aku kapan saja sudah cukup.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan yang benar untuk melengkapi '只要认真准备，___能顺利通过面试' adalah...",
        options: ["才 (cái)", "就 (jiù)", "但是 (dànshì)"],
        correctIndex: 1,
        explanation: "只要 (asalkan) selalu berpasangan dengan 就 (maka) untuk menyatakan syarat cukup.",
      },
      {
        question: "Di mana posisi 就 yang benar jika klausa kedua memiliki subjek 他?",
        options: ["就他会同意", "他就会同意", "他会同意就"],
        correctIndex: 1,
        explanation: "Kata keterangan 就 selalu diletakkan setelah subjek dan sebelum kata kerja/kata bantu: 他就会同意.",
      },
    ],
  },
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-wulun-dou",
    order: 43,
    pattern: "无论 (wúlùn) / 不管 (bùguǎn) ..., 都 (dōu) / 也 (yě) ...",
    title: "Menyatakan Kondisi Tanpa Pengecualian dengan 无论...都",
    summary:
      "Pola 无论...都... (lebih formal) dan 不管...都... (lebih lisan) berarti 'tidak peduli / bagaimanapun ..., tetap ...', menegaskan bahwa hasil pada klausa kedua tidak berubah dalam kondisi apa pun. Klausa setelah 无论/不管 WAJIB mengandung kata tanya tak tentu (什么, 谁, 哪儿, 怎么, 多么) atau pilihan (A 还是 B), tidak boleh berupa pernyataan tunggal biasa.",
    examplesJson: [
      {
        native: "无论遇到什么困难，我们都要保持冷静。",
        reading: "Wúlùn yùdào shénme kùnnan, wǒmen dōu yào bǎochí lěngjìng.",
        translation: "Tidak peduli kesulitan apa pun yang dihadapi, kita harus tetap tenang.",
      },
      {
        native: "不管刮风还是下雨，他每天早上都去跑步。",
        reading: "Bùguǎn guāfēng háishi xiàyǔ, tā měitiān zǎoshang dōu qù pǎobù.",
        translation: "Tidak peduli berangin atau hujan, setiap pagi dia tetap pergi berlari.",
      },
      {
        native: "无论你去哪儿工作，父母都会支持你的决定。",
        reading: "Wúlùn nǐ qù nǎr gōngzuò, fùmǔ dōu huì zhīchí nǐ de juédìng.",
        translation: "Ke mana pun kamu pergi bekerja, orang tua akan tetap mendukung keputusanmu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat 无论...都... yang benar secara struktural:",
        options: [
          "无论今天下雨，我都去上班",
          "无论天气怎么样，我都去上班",
          "无论天气很好，我才去上班",
        ],
        correctIndex: 1,
        explanation: "Setelah 无论 wajib ada unsur pilihan atau kata tanya (怎么样, 什么, 还是), bukan satu kondisi tunggal.",
      },
      {
        question: "Pasangan kata keterangan di klausa kedua untuk 无论 atau 不管 adalah...",
        options: ["都 (dōu) atau 也 (yě)", "所以 (suǒyǐ)", "而且 (érqiě)"],
        correctIndex: 0,
        explanation: "无论/不管 selalu ditutup dengan 都 atau 也 untuk menegaskan hasil yang tidak berubah.",
      },
    ],
  },
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-lian-ye-dou",
    order: 44,
    pattern: "连 (lián) + [Unsur Ditekankan] + 也 (yě) / 都 (dōu) + Predikat",
    title: "Penekanan Ekstrem dengan 连...也/都 ('Bahkan ... pun')",
    summary:
      "Konstruksi 连...也/都... berarti 'bahkan ... pun ...', dipakai untuk menyoroti contoh paling ekstrem, mendasar, atau tak terduga agar makna kalimat makin kuat. Unsur setelah 连 bisa berupa subjek, objek yang dipindahkan ke depan, maupun frasa kata kerja. Dalam kalimat negatif, 也/都 diikuti 不 atau 没.",
    examplesJson: [
      {
        native: "他忙得连午饭都没时间吃。",
        reading: "Tā máng de lián wǔfàn dōu méi shíjiān chī.",
        translation: "Dia begitu sibuk sampai-sampai makan siang pun tidak sempat dimakan.",
      },
      {
        native: "这道题太简单了，连小学生也会做。",
        reading: "Zhè dào tí tài jiǎndān le, lián xiǎoxuéshēng yě huì zuò.",
        translation: "Soal ini terlalu mudah, bahkan murid SD pun bisa mengerjakannya.",
      },
      {
        native: "他刚来中国一个月，连一句中文都不太会说。",
        reading: "Tā gāng lái Zhōngguó yī gè yuè, lián yī jù Zhōngwén dōu bú tài huì shuō.",
        translation: "Dia baru sebulan datang ke Tiongkok, bahkan satu kalimat Mandarin pun belum terlalu bisa diucapkan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Terjemahan yang tepat untuk 'Bahkan namanya pun saya lupa' adalah...",
        options: ["我连他的名字都忘了", "我忘了连他的名字", "连我忘了他的名字"],
        correctIndex: 0,
        explanation: "Unsur yang ditekankan (他的名字) diapit di antara 连 dan 都/也 sebelum predikat: 我连他的名字都忘了.",
      },
      {
        question: "Lengkapi kalimat berikut: 他病得很严重，连床___起不来。",
        options: ["也 (yě) / 都 (dōu)", "就 (jiù)", "但是 (dànshì)"],
        correctIndex: 0,
        explanation: "Pola 连 selalu wajib berpasangan dengan 也 atau 都.",
      },
    ],
  },
  {
    levelCode: "HSK_4",
    slug: "zh-hsk4-jishi-ye",
    order: 45,
    pattern: "即使 (jíshǐ) ..., 也 (yě) ...",
    title: "Konsesi Hipotetis dengan 即使...也 ('Sekalipun ..., tetap ...')",
    summary:
      "Pasangan 即使...也... menyatakan pengandaian konsesif ('sekalipun / meskipun seandainya ..., tetap ...'). Berbeda dari 虽然...但是... yang merujuk pada fakta yang sudah terjadi, 即使...也... digunakan untuk situasi yang belum terjadi, bersifat hipotesis, atau sengaja dilebih-lebihkan. Padanan lisan yang sering dijumpai adalah 就算 (jiùsuàn)...也....",
    examplesJson: [
      {
        native: "即使明天刮台风，救援队也会按计划出发。",
        reading: "Jíshǐ míngtiān guā táifēng, jiùyuánduì yě huì àn jìhuà chūfā.",
        translation: "Sekalipun besok ada angin topan, tim penyelamat tetap akan berangkat sesuai rencana.",
      },
      {
        native: "即使失败了，你也不要灰心，积累经验才最重要。",
        reading: "Jíshǐ shībài le, nǐ yě búyào huīxīn, jīlěi jīngyàn cái zuì zhòngyào.",
        translation: "Sekalipun gagal, kamu jangan berkecil hati, mengumpulkan pengalamanlah yang terpenting.",
      },
      {
        native: "即使工资高一点，我也不想每天加班到半夜。",
        reading: "Jíshǐ gōngzī gāo yīdiǎn, wǒ yě bù xiǎng měitiān jiābān dào bànyè.",
        translation: "Sekalipun gajinya sedikit lebih tinggi, saya tetap tidak mau lembur sampai tengah malam setiap hari.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan kata keterangan yang tepat untuk 即使 adalah...",
        options: ["所以 (suǒyǐ)", "但是 (dànshì)", "也 (yě)"],
        correctIndex: 2,
        explanation: "即使 (sekalipun) berpasangan dengan 也 (tetap), bukan 但是 atau 所以.",
      },
      {
        question: "Apa perbedaan utama 即使...也... dibandingkan 虽然...但是...?",
        options: [
          "即使...也... digunakan untuk kondisi hipotetis atau belum terjadi; 虽然...但是... untuk fakta nyata",
          "即使...也... hanya dipakai untuk kalimat positif",
          "虽然...但是... tidak boleh memakai subjek manusia",
        ],
        correctIndex: 0,
        explanation: "即使 menandai konsesi pengandaian ('sekalipun seandainya'), sedangkan 虽然 menandai konsesi faktual.",
      },
    ],
  },

  // =========================================================================
  // HSK 5 (6 baru -> total 6)
  // =========================================================================
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-ningke-yebu",
    order: 50,
    pattern: "宁可 (nìngkě) ..., 也不 (yě bù) ...",
    title: "Menyatakan Pilihan Tegas dengan 宁可...也不 ('Lebih baik ... daripada ...')",
    summary:
      "Pola 宁可...也不... (juga sering ditulis 宁愿 nìngyuàn...也不...) digunakan saat pembicara menimbang dua pilihan yang sama-sama kurang ideal, lalu dengan tegas MEMILIH klausa pertama (setelah 宁可) dan menolak klausa kedua (setelah 也不). Perhatikan arah pilihannya: 宁可 A 也不 B berarti memilih A dan menolak B. Kadang bisa juga berbentuk 宁可...也要... jika klausa kedua justru menekankan tekad.",
    examplesJson: [
      {
        native: "我宁可自己辛苦一点，也不愿意麻烦别人。",
        reading: "Wǒ nìngkě zìjǐ xīnkǔ yīdiǎn, yě bú yuànyì máfan biérén.",
        translation: "Saya lebih baik sedikit bersusah payah sendiri daripada merepotkan orang lain.",
      },
      {
        native: "他宁可放弃高薪工作，也不肯违背自己的原则。",
        reading: "Tā nìngkě fàngqì gāoxīn gōngzuò, yě bù kěn wéibèi zìjǐ de yuánzé.",
        translation: "Dia lebih rela melepaskan pekerjaan bergaji tinggi daripada melanggar prinsipnya sendiri.",
      },
      {
        native: "质量第一，公司宁可少赚一些钱，也不能降低产品标准。",
        reading: "Zhìliàng dì-yī, gōngsī nìngkě shǎo zhuàn yīxiē qián, yě bù néng jiàngdī chǎnpǐn biāozhǔn.",
        translation: "Kualitas nomor satu, perusahaan lebih baik untung lebih sedikit daripada menurunkan standar produk.",
      },
    ],
    quickChecksJson: [
      {
        question: "Dalam kalimat '她宁可走路去，也不坐拥挤的地铁', pilihan mana yang diambil oleh 她?",
        options: [
          "Berjalan kaki (走路去)",
          "Naik kereta bawah tanah (坐地铁)",
          "Tidak pergi sama sekali",
        ],
        correctIndex: 0,
        explanation: "Pada pola 宁可 A 也不 B, pembicara memilih A (berjalan kaki) dan menolak B (naik subway).",
      },
      {
        question: "Lengkapi kalimat berikut: 面对不公平的合同，我们宁可取消合作，___ 签字。",
        options: ["不如 (bùrú)", "也不 (yě bù)", "而且 (érqiě)"],
        correctIndex: 1,
        explanation: "宁可 berpasangan dengan 也不 untuk menyatakan penolakan tegas terhadap opsi kedua.",
      },
    ],
  },
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-yuqi-buru",
    order: 51,
    pattern: "与其 (yǔqí) ..., 不如 (bùrú) ...",
    title: "Membandingkan Dua Pilihan dengan 与其...不如",
    summary:
      "Pasangan 与其...不如... berarti 'daripada A, lebih baik B'. Kebalikan dari 宁可...也不..., dalam pola 与其 A 不如 B pembicara MENOLAK pilihan pertama (A) dan MEREKOMENDASIKAN pilihan kedua (B) sebagai opsi yang lebih masuk akal atau menguntungkan. Pola ini sangat sering dipakai saat memberi nasihat, evaluasi bisnis, maupun esai argumentatif HSK 5.",
    examplesJson: [
      {
        native: "与其在这里干等，不如先去吃点东西吧。",
        reading: "Yǔqí zài zhèlǐ gān děng, bùrú xiān qù chī diǎn dōngxi ba.",
        translation: "Daripada menunggu percuma di sini, lebih baik kita pergi makan sesuatu dulu.",
      },
      {
        native: "与其死记硬背单词，不如在真实语境中多加运用。",
        reading: "Yǔqí sǐjì yìngbèi dāncí, bùrú zài zhēnshí yǔjìng zhōng duō jiā yùnyòng.",
        translation: "Daripada menghafal kosakata secara kaku, lebih baik banyak menggunakannya dalam konteks nyata.",
      },
      {
        native: "与其花大价钱修理这台旧电脑，不如买一台新的。",
        reading: "Yǔqí huā dà jiàqián xiūlǐ zhè tái jiù diànnǎo, bùrú mǎi yī tái xīn de.",
        translation: "Daripada mengeluarkan biaya besar memperbaiki komputer lama ini, lebih baik membeli yang baru.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pada kalimat '与其抱怨环境，不如改变自己', tindakan apa yang disarankan pembicara?",
        options: [
          "Mengeluhkan lingkungan (抱怨环境)",
          "Mengubah diri sendiri (改变自己)",
          "Melakukan keduanya bersamaan",
        ],
        correctIndex: 1,
        explanation: "Dalam pola 与其 A 不如 B, opsi yang dipilih dan dianjurkan selalu berada di klausa B setelah 不如.",
      },
      {
        question: "Apa perbedaan arah pilihan antara 宁可...也不... dan 与其...不如...?",
        options: [
          "宁可...也不... memilih klausa pertama; 与其...不如... memilih klausa kedua",
          "Keduanya selalu memilih klausa pertama",
          "与其...不如... hanya dipakai untuk kalimat negatif",
        ],
        correctIndex: 0,
        explanation: "宁可 A 也不 B memilih A, sedangkan 与其 A 不如 B menolak A dan memilih B.",
      },
    ],
  },
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-zhiyou-cai",
    order: 52,
    pattern: "只有 (zhǐyǒu) ..., 才 (cái) ...",
    title: "Syarat Mutlak dengan 只有...才 ('Hanya jika ..., barulah ...')",
    summary:
      "Pasangan 只有...才... menyatakan syarat mutlak atau satu-satunya kondisi yang wajib dipenuhi ('hanya dengan / hanya jika ..., barulah ...'). Bandingkan dengan 只要...就... (syarat cukup): 只有...才... menegaskan bahwa tanpa syarat tersebut, hasilnya tidak mungkin tercapai. Kata keterangan 才 selalu diletakkan setelah subjek klausa kedua.",
    examplesJson: [
      {
        native: "只有通过不断实践，才能真正掌握这门技术。",
        reading: "Zhǐyǒu tōngguò búduàn shíjiàn, cái néng zhēnzhèng zhǎngwò zhè mén jìshù.",
        translation: "Hanya melalui praktik yang terus-menerus, barulah kita bisa benar-benar menguasai keterampilan ini.",
      },
      {
        native: "只有全队齐心协力，我们才有可能赢得这场比赛。",
        reading: "Zhǐyǒu quánduì qíxīn xiélì, wǒmen cái yǒu kěnéng yíngdé zhè chǎng bǐsài.",
        translation: "Hanya jika seluruh tim bersatu padu, barulah kita berpeluang memenangkan pertandingan ini.",
      },
      {
        native: "只有经过部门经理批准，这份文件才能正式发布。",
        reading: "Zhǐyǒu jīngguò bùmén jīnglǐ pīzhǔn, zhè fèn wénjiàn cái néng zhèngshì fābù.",
        translation: "Hanya setelah disetujui manajer departemen, dokumen ini barulah dapat dirilis secara resmi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan kata hubung yang baku untuk 只有 adalah...",
        options: ["就 (jiù)", "才 (cái)", "也 (yě)"],
        correctIndex: 1,
        explanation: "只有 (hanya jika) wajib berpasangan dengan 才 (barulah), bukan 就.",
      },
      {
        question: "Kalimat mana yang tepat untuk menyatakan syarat mutlak 'Hanya pemegang kartu yang boleh masuk'?",
        options: [
          "只有持卡人才能进入",
          "只要持卡人才能进入",
          "只有持卡人就能进入",
        ],
        correctIndex: 0,
        explanation: "Syarat mutlak/eksklusif menggunakan pasangan baku 只有...才..., bukan mencampur 只要 dengan 才 atau 只有 dengan 就.",
      },
    ],
  },
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-chufei-fouze",
    order: 53,
    pattern: "除非 (chúfēi) ..., 才 (cái) / 否则 (fǒuzé) ...",
    title: "Syarat Pengecualian dengan 除非...才 / 否则",
    summary:
      "Kata hubung 除非 (chúfēi) berarti 'kecuali jika', menandai satu-satunya syarat pengecualian. Jika dipasangkan dengan 才 (cái), artinya 'hanya jika A, barulah B'; jika dipasangkan dengan 否则 (fǒuzé) atau 不然 (bùrán), artinya 'kecuali jika A, kalau tidak maka B (konsekuensi sebaliknya)'. Pola ini sering muncul dalam peraturan, negosiasi, dan bacaan HSK 5.",
    examplesJson: [
      {
        native: "除非你亲自向他道歉，否则他不会原谅你的。",
        reading: "Chúfēi nǐ qīnzì xiàng tā dàoqiàn, fǒuzé tā bú huì yuánliàng nǐ de.",
        translation: "Kecuali jika kamu meminta maaf langsung kepadanya, kalau tidak dia tidak akan memaafkanmu.",
      },
      {
        native: "除非遇到极端天气，不然航班不会取消。",
        reading: "Chúfēi yùdào jíduān tiānqì, bùrán hángbān bú huì qǔxiāo.",
        translation: "Kecuali jika menghadapi cuaca ekstrem, kalau tidak penerbangan tidak akan dibatalkan.",
      },
      {
        native: "除非得到主管同意，员工才可以提前下班。",
        reading: "Chúfēi dédào zhǔguǎn tóngyì, yuángōng cái kěyǐ tíqián xiàbān.",
        translation: "Kecuali jika mendapat persetujuan atasan, barulah karyawan boleh pulang lebih awal.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat berikut: 除非明天不下雨，___ 户外活动只能改期。",
        options: ["否则 (fǒuzé)", "而且 (érqiě)", "虽然 (suīrán)"],
        correctIndex: 0,
        explanation: "否则 berarti 'kalau tidak / jika tidak demikian', tepat melengkapi konsekuensi dari 除非.",
      },
      {
        question: "Arti kalimat '除非你努力复习，否则很难考上理想的大学' adalah...",
        options: [
          "Kecuali jika kamu giat mengulang pelajaran, kalau tidak akan sulit masuk universitas impian",
          "Karena kamu sudah giat belajar, pasti mudah masuk universitas impian",
          "Meskipun tidak belajar, kamu tetap bisa masuk universitas impian",
        ],
        correctIndex: 0,
        explanation: "除非...否则... menyatakan syarat pengecualian beserta akibat jika syarat itu tidak terpenuhi.",
      },
    ],
  },
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-conger",
    order: 54,
    pattern: "Klausa A (Langkah / Cara), 从而 (cóng'ér) + Klausa B (Hasil)",
    title: "Menyatakan Hasil Lanjutan Formal dengan 从而 (cóng'ér)",
    summary:
      "Kata hubung 从而 (cóng'ér) bersifat tulis dan formal, berarti 'sehingga / dengan demikian'. Ia diletakkan di awal klausa kedua untuk menghubungkan suatu metode, tindakan, atau sebab pada klausa pertama dengan hasil lanjutan atau tujuan yang dicapai pada klausa kedua. Berbeda dari 所以, 从而 tidak boleh diletakkan di awal kalimat pertama dan tidak berpasangan dengan 因为.",
    examplesJson: [
      {
        native: "新系统简化了报销流程，从而大大提高了工作效率。",
        reading: "Xīn xìtǒng jiǎnhuà le bàoxiāo liúchéng, cóng'ér dàdà tígāo le gōngzuò xiàolǜ.",
        translation: "Sistem baru menyederhanakan alur klaim biaya, sehingga sangat meningkatkan efisiensi kerja.",
      },
      {
        native: "通过多读中文原版文章，学生可以扩大词汇量，从而提升阅读能力。",
        reading: "Tōngguò duō dú Zhōngwén yuánbǎn wénzhāng, xuésheng kěyǐ kuòdà cíhuìliàng, cóng'ér tíshēng yuèdú nénglì.",
        translation: "Dengan banyak membaca artikel asli berbahasa Mandarin, pelajar dapat memperluas kosakata sehingga meningkatkan kemampuan membaca.",
      },
      {
        native: "企业减少了塑料包装的使用，从而降低了对环境的污染。",
        reading: "Qǐyè jiǎnshǎo le sùliào bāozhuāng de shǐyòng, cóng'ér jiàngdī le duì huánjìng de wūrǎn.",
        translation: "Perusahaan mengurangi penggunaan kemasan plastik, sehingga menurunkan pencemaran lingkungan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Fungsi utama kata hubung 从而 (cóng'ér) dalam kalimat formal adalah...",
        options: [
          "Menghubungkan cara/tindakan dengan hasil lanjutan yang dicapai",
          "Menyatakan pertentangan tajam antar dua klausa",
          "Memberikan pilihan alternatif 'atau'",
        ],
        correctIndex: 0,
        explanation: "从而 menyatakan kelanjutan logis berupa hasil atau dampak langsung dari tindakan sebelumnya.",
      },
      {
        question: "Manakah penggunaan 从而 yang TIDAK tepat?",
        options: [
          "优化了生产工艺，从而降低了成本",
          "因为下大雨，从而我们取消了比赛",
          "加强了双方沟通，从而避免了误会",
        ],
        correctIndex: 1,
        explanation: "从而 tidak berpasangan dengan 因为 (pasangan baku 因为 adalah 所以).",
      },
    ],
  },
  {
    levelCode: "HSK_5",
    slug: "zh-hsk5-yi-wei",
    order: 55,
    pattern: "以 (yǐ) + [A] + 为 (wéi) + [B]",
    title: "Pola Formal 以...为... ('Menjadikan A sebagai B')",
    summary:
      "Konstruksi semi-klasik 以...为... sangat produktif dalam bahasa Mandarin formal, berita, dan esai akademik, bermakna 'menggunakan/menjadikan A sebagai B'. Banyak ungkapan tetap yang terbentuk dari pola ini, seperti 以...为主 (berfokus utama pada...), 以...为例 (mengambil ... sebagai contoh), 以...为基础 (berlandaskan pada...), dan 以...为荣 (bangga akan...).",
    examplesJson: [
      {
        native: "本次会议以讨论明年的市场战略为主。",
        reading: "Běn cì huìyì yǐ tǎolùn míngnián de shìchǎng zhànlüè wéi zhǔ.",
        translation: "Rapat kali ini berfokus utama pada pembahasan strategi pasar tahun depan.",
      },
      {
        native: "我们以东南亚市场为例，来分析跨境电商的趋势。",
        reading: "Wǒmen yǐ Dōngnányà shìchǎng wéi lì, lái fēnxī kuàjìng diànshāng de qūshì.",
        translation: "Kita mengambil pasar Asia Tenggara sebagai contoh untuk menganalisis tren e-commerce lintas negara.",
      },
      {
        native: "这项研究以大量真实数据为基础，结论非常可靠。",
        reading: "Zhè xiàng yánjiū yǐ dàliàng zhēnshí shùjù wéi jīchǔ, jiélùn fēicháng kěkào.",
        translation: "Penelitian ini berlandaskan data nyata dalam jumlah besar sehingga kesimpulannya sangat tepercaya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ungkapan '以...为例' (yǐ ... wéi lì) dalam penulisan esai berarti...",
        options: [
          "Mengambil ... sebagai contoh",
          "Menolak ... sebagai syarat",
          "Mengganti ... dengan yang baru",
        ],
        correctIndex: 0,
        explanation: "以 A 为例 secara harfiah berarti 'menjadikan A sebagai contoh (例)'.",
      },
      {
        question: "Lengkapi kalimat formal berikut: 公司的培训课程___实用技能___主。",
        options: ["把 ... 拿", "以 ... 为", "连 ... 都"],
        correctIndex: 1,
        explanation: "Pola 以...为主 berarti 'berfokus utama pada ...'.",
      },
    ],
  },

  // =========================================================================
  // HSK 6 (6 baru -> total 6)
  // =========================================================================
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-shangqie-hekuang",
    order: 60,
    pattern: "尚且 (shàngqiě) ..., 何况 (hékuàng) ...",
    title: "Retorika Perbandingan Bertingkat dengan 尚且...何况",
    summary:
      "Pasangan 尚且...何况... adalah pola retoris tingkat mahir yang berarti 'A saja demikian, apalagi B!'. Klausa pertama (尚且) mengajukan kasus yang lebih ekstrem atau lebih ringan sebagai pijakan, lalu klausa kedua (何况, sering diikuti 呢) menarik perbandingan bahwa kasus B tentu lebih-lebih lagi. Pola ini memberi penekanan argumentatif yang kuat dalam pidato maupun esai HSK 6.",
    examplesJson: [
      {
        native: "这么难的课题，连专家尚且需要反复研究，何况我们这些初学者呢？",
        reading: "Zhème nán de kètí, lián zhuānjiā shàngqiě xūyào fǎnfù yánjiū, hékuàng wǒmen zhèxiē chūxuézhě ne?",
        translation: "Topik sesulit ini, bahkan pakar saja perlu menelitinya berulang kali, apalagi kita yang masih pemula?",
      },
      {
        native: "大人尚且受不了这样的酷暑，更何况年幼的孩子。",
        reading: "Dàrén shàngqiě shòu bù liǎo zhèyàng de kùshǔ, gèng hékuàng niányòu de háizi.",
        translation: "Orang dewasa saja tidak tahan terhadap panas terik seperti ini, terlebih lagi anak-anak kecil.",
      },
      {
        native: "在资源充足时尚且难以按期完工，何况现在人手紧缺。",
        reading: "Zài zīyuán chōngzú shí shàngqiě nányǐ ànqī wángōng, hékuàng xiànzài rénshǒu jǐnquē.",
        translation: "Saat sumber daya melimpah saja sulit selesai tepat waktu, apalagi sekarang ketika tenaga kerja terbatas.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan retoris yang tepat untuk 尚且 dalam '本地人尚且容易迷路，___ 第一次来的游客呢' adalah...",
        options: ["何况 (hékuàng)", "否则 (fǒuzé)", "因此 (yīncǐ)"],
        correctIndex: 0,
        explanation: "尚且 (... saja) berpasangan baku dengan (更)何况 (apalagi ...) dalam perbandingan retoris.",
      },
      {
        question: "Nuansa makna yang disampaikan oleh pola 尚且...何况... adalah...",
        options: [
          "Jika kasus A saja sudah demikian, maka kasus B tentu jauh lebih demikian lagi",
          "Kasus A dan kasus B tidak memiliki hubungan apa pun",
          "Kasus A adalah syarat untuk membatalkan kasus B",
        ],
        correctIndex: 0,
        explanation: "尚且...何况... memperkuat argumen dengan perbandingan bertingkat ('A saja ..., apalagi B').",
      },
    ],
  },
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-feidan-faner",
    order: 61,
    pattern: "非但 (fēidàn) ..., 反而 (fǎn'ér) ...",
    title: "Hasil Bertolak Belakang Formal dengan 非但...反而",
    summary:
      "Pasangan 非但...反而... merupakan ragam formal dari 不但...反而..., berarti 'bukan saja tidak ..., malahan sebaliknya ...'. Klausa pertama biasanya mengandung bentuk negasi (没有/不) yang menunjukkan hasil yang diharapkan gagal tercapai, sedangkan klausa kedua (反而) menyatakan hasil yang justru berlawanan arah dan di luar dugaan. Sangat umum digunakan dalam berita dan teks analitis HSK 6.",
    examplesJson: [
      {
        native: "这项仓促出台的政策非但没有缓解矛盾，反而引发了更多争议。",
        reading: "Zhè xiàng cāngcù chūtái de zhèngcè fēidàn méiyǒu huǎnjiě máodùn, fǎn'ér yǐnfā le gèng duō zhēngyì.",
        translation: "Kebijakan yang diterbitkan secara tergesa-gesa ini bukan saja tidak meredakan konflik, malahan memicu lebih banyak kontroversi.",
      },
      {
        native: "吃了那副药后，他的病情非但没好转，反而更加严重了。",
        reading: "Chī le nà fù yào hòu, tā de bìngqíng fēidàn méi hǎozhuǎn, fǎn'ér gèngjiā yánzhòng le.",
        translation: "Setelah meminum obat itu, kondisi sakitnya bukan saja tidak membaik, malahan semakin parah.",
      },
      {
        native: "面对质疑，她非但没有退缩，反而以详实的数据说服了所有人。",
        reading: "Miànduì zhìyí, tā fēidàn méiyǒu tuìsuō, fǎn'ér yǐ xiángshí de shùjù shuōfú le suǒyǒu rén.",
        translation: "Menghadapi keraguan, dia bukan saja tidak mundur, malahan meyakinkan semua orang dengan data yang rinci.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pasangan kata hubung yang paling tepat untuk '盲目降价非但没能提升销量，___ 损害了品牌形象' adalah...",
        options: ["反而 (fǎn'ér)", "从而 (cóng'ér)", "既然 (jìrán)"],
        correctIndex: 0,
        explanation: "非但没有... berpasangan dengan 反而 untuk menegaskan akibat yang berlawanan dari harapan.",
      },
      {
        question: "Apa arti klausa '非但没有..., 反而...'?",
        options: [
          "Bukan hanya tidak ..., malahan sebaliknya ...",
          "Karena tidak ..., maka tidak jadi ...",
          "Asalkan tidak ..., pasti akan ...",
        ],
        correctIndex: 0,
        explanation: "非但 berarti 'bukan hanya', dan 反而 berarti 'malahan / justru sebaliknya'.",
      },
    ],
  },
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-zhisuoyi-shiyinwei",
    order: 62,
    pattern: "之所以 (zhīsuǒyǐ) + [Akibat], 是因为 (shì yīnwèi) + [Sebab]",
    title: "Sebab-Akibat Terbalik dengan 之所以...是因为",
    summary:
      "Berbeda dari 因为...所以... yang menyebut sebab terlebih dahulu, pola 之所以...是因为... membalik urutan menjadi AKIBAT dulu baru SEBAB ('Alasan mengapa [Akibat] terjadi, adalah karena [Sebab]'). Pola ini sangat efektif dalam tulisan akademik dan pidato resmi ketika hasil atau fenomena sudah diketahui pembaca, sehingga fokus utamanya adalah menganalisis akar penyebabnya. 是因为 dapat diganti 是由于 (shì yóuyú) dalam gaya sangat formal.",
    examplesJson: [
      {
        native: "这个项目之所以能够如期完成，是因为团队成员通力合作。",
        reading: "Zhège xiàngmù zhīsuǒyǐ nénggòu rúqī wánchéng, shì yīnwèi tuánduì chéngyuán tōnglì hézuò.",
        translation: "Alasan mengapa proyek ini dapat selesai tepat waktu adalah karena para anggota tim bekerja sama secara penuh.",
      },
      {
        native: "他之所以辞去高管职务，是因为想回国创办自己的企业。",
        reading: "Tā zhīsuǒyǐ cíqù gāoguǎn zhíwù, shì yīnwèi xiǎng huíguó chuàngbàn zìjǐ de qǐyè.",
        translation: "Alasan mengapa dia mengundurkan diri dari jabatan eksekutif adalah karena ingin pulang membangun perusahaannya sendiri.",
      },
      {
        native: "这座古城之所以闻名于世，是由于其保存完好的建筑群。",
        reading: "Zhè zuò gǔchéng zhīsuǒyǐ wénmíng yú shì, shì yóuyú qí bǎocún wánhǎo de jiànzhùqún.",
        translation: "Alasan mengapa kota kuno ini terkenal di dunia adalah karena kompleks bangunannya yang terawat utuh.",
      },
    ],
    quickChecksJson: [
      {
        question: "Urutan informasi dalam pola 之所以...是因为... adalah...",
        options: [
          "Sebab disebutkan dulu, lalu diikuti akibat",
          "Akibat disebutkan dulu setelah 之所以, lalu sebab dijelaskan setelah 是因为",
          "Dua pilihan yang saling menggantikan",
        ],
        correctIndex: 1,
        explanation: "之所以 menempatkan hasil/akibat di depan, kemudian 是因为 menyoroti penyebab utamanya.",
      },
      {
        question: "Di mana posisi 之所以 jika subjek klausa pertama adalah 这家公司?",
        options: [
          "之所以这家公司成功，是因为...",
          "这家公司之所以成功，是因为...",
          "这家公司成功之所以，是因为...",
        ],
        correctIndex: 1,
        explanation: "之所以 biasanya diletakkan tepat setelah subjek: 这家公司之所以成功，是因为....",
      },
    ],
  },
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-wei-suo",
    order: 63,
    pattern: "为 (wéi) + Pelaku + 所 (suǒ) + Kata Kerja",
    title: "Pola Pasif Formal & Sastra dengan 为...所...",
    summary:
      "Konstruksi klasik 为...所... berfungsi sebagai kalimat pasif bergaya resmi, jurnalistik, atau sastra, sepadan dengan 被 ('di-... oleh ...'). Di sini 为 dibaca nada kedua (wéi) diikuti pelaku, lalu 所 (suǒ) diletakkan tepat sebelum kata kerja bersuku kata dua atau bentuk tertulis (misalnya 熟知, 接受, 取代, 感动). Pola ini sering digunakan tanpa perlu menambah pelengkap panjang seperti pada 被.",
    examplesJson: [
      {
        native: "这种传统手工艺如今已逐渐为现代机器所取代。",
        reading: "Zhè zhǒng chuántǒng shǒugōngyì rújīn yǐ zhújiàn wéi xiàndài jīqì suǒ qǔdài.",
        translation: "Kerajinan tangan tradisional ini kini perlahan telah digantikan oleh mesin modern.",
      },
      {
        native: "他的无私奉献精神为社会各界所称赞。",
        reading: "Tā de wúsī fèngxiàn jīngshén wéi shèhuì gèjiè suǒ chēngzàn.",
        translation: "Semangat pengabdiannya yang tanpa pamrih dipuji oleh berbagai kalangan masyarakat.",
      },
      {
        native: "这个偏远的小镇因一部电影而为世人所熟知。",
        reading: "Zhège piānyuǎn de xiǎozhèn yīn yī bù diànyǐng ér wéi shìrén suǒ shúzhī.",
        translation: "Kota kecil terpencil ini dikenal luas oleh dunia berkat sebuah film.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa makna kalimat formal '该方案最终为董事会所采纳'?",
        options: [
          "Rencana tersebut akhirnya diadopsi oleh dewan direksi",
          "Rencana tersebut menolak keputusan dewan direksi",
          "Dewan direksi sedang menulis rencana baru",
        ],
        correctIndex: 0,
        explanation: "为 + 董事会 (pelaku) + 所 + 采纳 (kata kerja) membentuk kalimat pasif formal 'diadopsi oleh dewan direksi'.",
      },
      {
        question: "Bagaimana pelafalan yang benar untuk karakter 为 dalam pola pasif 为...所...?",
        options: ["wèi (nada 4)", "wéi (nada 2)", "wěi (nada 3)"],
        correctIndex: 1,
        explanation: "Dalam konstruksi pasif klasik 为...所..., 为 dibaca wéi (nada kedua).",
      },
    ],
  },
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-yizhi-yizhiyu",
    order: 64,
    pattern: "Klausa A (Sebab), 以致 (yǐzhì) / 以至于 (yǐzhìyú) + Klausa B (Akibat)",
    title: "Menyatakan Akibat Negatif atau Ekstrem dengan 以致 / 以至于",
    summary:
      "Kata hubung formal 以致 (yǐzhì) dan 以至于 (yǐzhìyú) diletakkan di awal klausa kedua untuk menyatakan akibat yang timbul dari klausa pertama ('sehingga berakibat ... / sampai-sampai ...'). Perbedaan pentingnya: 以致 hampir selalu mengantarkan akibat yang NEGATIF atau tidak diinginkan (seperti kerugian, kegagalan, atau kesalahan), sedangkan 以至于 lebih netral dan menekankan tingkat atau skala akibat yang ekstrem.",
    examplesJson: [
      {
        native: "由于前期缺乏充分调研，以致新产品上市后反响平平。",
        reading: "Yóuyú qiánqī quēfá chōngfèn diàoyán, yǐzhì xīn chǎnpǐn shàngshì hòu fǎnxiǎng píngpíng.",
        translation: "Karena kurangnya riset mendalam di tahap awal, akibatnya respons pasar setelah peluncuran produk baru sangat datar.",
      },
      {
        native: "他当时过于激动，以至于一时竟说不出话来。",
        reading: "Tā dāngshí guòyú jīdòng, yǐzhìyú yīshí jìng shuō bù chū huà lái.",
        translation: "Saat itu dia terlalu terharu sampai-sampai sejenak tidak sanggup berkata-kata.",
      },
      {
        native: "司机在浓雾中超速行驶，以致酿成了严重的交通事故。",
        reading: "Sījī zài nóngwù zhōng chāosù xíngshǐ, yǐzhì niàngchéng le yánzhòng de jiāotōng shìgù.",
        translation: "Pengemudi melaju melebihi batas kecepatan di tengah kabut tebal, sehingga menimbulkan kecelakaan lalu lintas yang serius.",
      },
    ],
    quickChecksJson: [
      {
        question: "Apa ciri khas pemakaian 以致 (yǐzhì) dibandingkan 从而 (cóng'ér)?",
        options: [
          "以致 umumnya mengantarkan akibat buruk atau tidak diharapkan, sedangkan 从而 sering untuk hasil positif/logis",
          "以致 hanya dipakai dalam percakapan anak-anak",
          "以致 selalu diletakkan di awal kalimat sebelum subjek pertama",
        ],
        correctIndex: 0,
        explanation: "Dalam soal HSK 6, 以致 adalah penanda kuat untuk konsekuensi negatif/merugikan dari sebab sebelumnya.",
      },
      {
        question: "Pilih kata hubung paling tepat untuk '他连续工作了三十个小时，___ 累得晕倒了' (sampai-sampai pingsan):",
        options: ["以至于 (yǐzhìyú)", "何况 (hékuàng)", "宁可 (nìngkě)"],
        correctIndex: 0,
        explanation: "以至于 tepat mengekspresikan tingkat ekstrem ('sampai-sampai kelelahan hingga pingsan').",
      },
    ],
  },
  {
    levelCode: "HSK_6",
    slug: "zh-hsk6-wu-bu",
    order: 65,
    pattern: "无 (wú) + [Objek / Penggolong] + 不 (bù) + Kata Kerja / Kata Sifat",
    title: "Negasi Ganda Penegas Mutlak dengan 无...不...",
    summary:
      "Pola negasi ganda bergaya formal 无...不... secara harfiah berarti 'tiada ... yang tidak ...', yang berfungsi menegaskan makna positif mutlak ('semuanya tanpa terkecuali ...'). Pola ini menciptakan efek penekanan yang jauh lebih kuat dan elegan dibanding 都 biasa, serta banyak melahirkan idiom atau kolokasi baku seperti 无人不知 (tak seorang pun tak tahu), 无一例外 (tanpa terkecuali), dan 无微不至 (sangat teliti hingga detail terkecil).",
    examplesJson: [
      {
        native: "听完他的精彩演讲，在场观众无不为之动容。",
        reading: "Tīng wán tā de jīngcǎi yǎnjiǎng, zàichǎng guānzhòng wú bù wèi zhī dòngróng.",
        translation: "Setelah mendengar pidatonya yang memukau, tiada satu pun hadirin yang tidak tersentuh (semua hadirin sangat terharu).",
      },
      {
        native: "这位老教授治学严谨，学生们无不敬佩他。",
        reading: "Zhè wèi lǎo jiàoshòu zhìxué yánjǐn, xuéshengmen wú bù jìngpèi tā.",
        translation: "Profesor senior ini sangat teliti dalam keilmuan, seluruh mahasiswanya tanpa terkecuali mengaguminya.",
      },
      {
        native: "这部经典小说在当地几乎无人不知，无人不晓。",
        reading: "Zhè bù jīngdiǎn xiǎoshuō zài dāngdì jīhū wú rén bù zhī, wú rén bù xiǎo.",
        translation: "Novel klasik ini di daerah tersebut hampir tidak ada seorang pun yang tidak mengetahuinya (dikenal semua orang).",
      },
    ],
    quickChecksJson: [
      {
        question: "Makna kalimat '看过这部纪录片的人无不深受启发' adalah...",
        options: [
          "Tidak ada seorang pun yang terinspirasi oleh film dokumenter ini",
          "Semua orang yang menonton dokumenter ini tanpa terkecuali sangat terinspirasi",
          "Hanya sedikit orang yang menonton film dokumenter ini",
        ],
        correctIndex: 1,
        explanation: "Negasi ganda 无不 ('tiada yang tidak') bermakna afirmasi menyeluruh ('semuanya tanpa terkecuali').",
      },
      {
        question: "Mengapa penulis HSK 6 memilih 无不 daripada 都 biasa?",
        options: [
          "Untuk memberi penekanan mutlak yang lebih formal, tegas, dan berwibawa",
          "Karena 都 tidak boleh dipakai dengan kata kerja",
          "Untuk mengubah kalimat menjadi pertanyaan retoris",
        ],
        correctIndex: 0,
        explanation: "Negasi ganda 无...不... memperkuat retorika kalimat sehingga terdengar lebih formal dan meyakinkan.",
      },
    ],
  },
];
