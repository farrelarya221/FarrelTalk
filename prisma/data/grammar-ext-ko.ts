import type { GrammarSeedItem } from "./types";

export const KO_GRAMMAR_EXT: GrammarSeedItem[] = [
  // =========================================================================
  // TOPIK 1 (Tambahan 3 poin -> total 8 bersama 5 poin eksisting)
  // =========================================================================
  {
    levelCode: "TOPIK_1",
    slug: "ko-topik1-i-ga-eul-reul",
    order: 10,
    pattern: "Kata Benda + 이/가 (Subjek) & 을/를 (Objek)",
    title: "Partikel Subjek (이/가) dan Objek (을/를)",
    summary:
      "이/가 menandai subjek pelaku atau informasi baru dalam kalimat (이 setelah konsonan/batchim, 가 setelah vokal). 을/를 menandai objek yang dikenai kata kerja aktif (을 setelah konsonan/batchim, 를 setelah vokal). Perhatikan bahwa kata benda 저 dan 나 berubah menjadi 제가 dan 내가 saat bertemu 가.",
    honorificsJson: {
      banmal: "친구가 커피를 마셔 (Teman minum kopi)",
      haeyoche: "친구가 커피를 마셔요 (Teman minum kopi)",
      hasipsioche: "친구가 커피를 마십니다 (Teman minum kopi)",
    },
    examplesJson: [
      {
        native: "동생이 한국어를 공부해요.",
        reading: "dong-saeng-i han-guk-eo-reul gong-bu-hae-yo.",
        pronunciationNote: "한국어를 → [한구거를]",
        translation: "Adik sedang belajar bahasa Korea.",
      },
      {
        native: "제가 아침마다 사과를 먹어요.",
        reading: "je-ga a-chim-ma-da sa-gwa-reul meo-geo-yo.",
        pronunciationNote: "먹어요 → [머거요]",
        translation: "Saya makan apel setiap pagi.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 날씨가 좋아서 친구___ 공원에서 책___ 읽어요.",
        options: ["가 / 을", "이 / 를", "가 / 를"],
        correctIndex: 0,
        explanation:
          "친구 berakhir vokal ㅜ (tanpa batchim) sehingga memakai 가, sedangkan 책 berakhir batchim ㄱ sehingga memakai 을.",
      },
      {
        question: "Bentuk yang benar saat kata ganti sopan 저 (saya) bertemu partikel subjek 가 adalah...",
        options: ["저가", "제가", "저이"],
        correctIndex: 1,
        explanation:
          "Kata 저 (saya) wajib berubah menjadi 제가 ketika digabung dengan partikel subjek 가.",
      },
    ],
  },
  {
    levelCode: "TOPIK_1",
    slug: "ko-topik1-go-sipda",
    order: 11,
    pattern: "Kata Kerja + -고 싶다",
    title: "Menyatakan Keinginan ('Ingin ...')",
    summary:
      "Ditempelkan langsung pada akar kata kerja (tanpa membedakan batchim) untuk menyatakan keinginan subjek orang pertama atau menanyakan keinginan lawan bicara. Untuk menyatakan keinginan orang ketiga (dia/mereka), gunakan bentuk kata kerja -고 싶어하다.",
    honorificsJson: {
      banmal: "한국에 가고 싶어 (Aku ingin pergi ke Korea)",
      haeyoche: "한국에 가고 싶어요 (Saya ingin pergi ke Korea)",
      hasipsioche: "한국에 가고 싶습니다 (Saya ingin pergi ke Korea)",
    },
    examplesJson: [
      {
        native: "주말에 제주도에 가고 싶어요.",
        reading: "ju-ma-re je-ju-do-e ga-go si-peo-yo.",
        pronunciationNote: "싶어요 → [시퍼요]",
        translation: "Akhir pekan saya ingin pergi ke Pulau Jeju.",
      },
      {
        native: "지금 시원한 물을 마시고 싶습니다.",
        reading: "ji-geum si-won-han mu-reul ma-si-go sip-seum-ni-da.",
        pronunciationNote: "싶습니다 → [십씀니다]",
        translation: "Sekarang saya ingin minum air dingin.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat 'Saya ingin makan bibimbap' dalam bahasa Korea sopan adalah...",
        options: [
          "비빔밥을 먹고 싶어요.",
          "비빔밥을 먹으고 싶어요.",
          "비빔밥을 먹어요 싶어요.",
        ],
        correctIndex: 0,
        explanation:
          "-고 싶다 langsung menempel pada akar kata kerja 먹- tanpa tambahan 으 → 먹고 싶어요.",
      },
      {
        question: "Untuk menyatakan 'Adik ingin membeli tas baru' (orang ketiga), bentuk yang paling tepat adalah...",
        options: [
          "동생이 새 가방을 사고 싶어요.",
          "동생이 새 가방을 사고 싶어해요.",
          "동생이 새 가방을 사기 싶어요.",
        ],
        correctIndex: 1,
        explanation:
          "Untuk subjek orang ketiga, bahasa Korea menggunakan -고 싶어하다 → 사고 싶어해요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_1",
    slug: "ko-topik1-eul-geoyeyo",
    order: 12,
    pattern: "Kata Kerja + -(으)ㄹ 거예요",
    title: "Bentuk Masa Depan & Rencana ('Akan ...')",
    summary:
      "Menyatakan rencana atau niat di masa depan, serta dugaan wajar tentang hal yang akan terjadi. Gunakan -ㄹ 거예요 setelah vokal atau batchim ㄹ (ㄹ melebur), dan -을 거예요 setelah konsonan selain ㄹ. Perhatikan ejaan resminya adalah 거예요 (bukan 거에요).",
    honorificsJson: {
      banmal: "내일 친구를 만날 거야 (Besok aku akan bertemu teman)",
      haeyoche: "내일 친구를 만날 거예요 (Besok saya akan bertemu teman)",
      hasipsioche: "내일 친구를 만날 것입니다 (Besok saya akan bertemu teman)",
    },
    examplesJson: [
      {
        native: "내일 오후에 도서관에서 공부할 거예요.",
        reading: "nae-il o-hu-e do-seo-gwa-ne-seo gong-bu-hal geo-ye-yo.",
        pronunciationNote: "공부할 거예요 → [공부할 꺼예요]",
        translation: "Besok siang saya akan belajar di perpustakaan.",
      },
      {
        native: "저녁에 가족하고 불고기를 먹을 거예요.",
        reading: "jeo-nyeo-ge ga-jok-ha-go bul-go-gi-reul meo-geul geo-ye-yo.",
        pronunciationNote: "먹을 거예요 → [머글 꺼예요]",
        translation: "Malam ini saya akan makan bulgogi bersama keluarga.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk masa depan yang tepat untuk kata kerja 살다 (tinggal) adalah...",
        options: ["살을 거예요", "살 거예요", "사을 거예요"],
        correctIndex: 1,
        explanation:
          "Akar kata berakhiran batchim ㄹ seperti 살다 langsung diikuti 거예요 tanpa tambahan 을 → 살 거예요.",
      },
      {
        question: "Lengkapi kalimat: 다음 달에 한국어 시험을 ___ (akan mengikuti ujian).",
        options: ["볼 거예요", "보을 거예요", "봐 거예요"],
        correctIndex: 0,
        explanation:
          "Akar kata 보다 (보-) berakhir vokal ㅗ, sehingga menerima -ㄹ 거예요 → 볼 거예요.",
      },
    ],
  },

  // =========================================================================
  // TOPIK 2 (Tambahan 5 poin -> total 6 bersama 1 poin eksisting)
  // =========================================================================
  {
    levelCode: "TOPIK_2",
    slug: "ko-topik2-a-eo-seo",
    order: 20,
    pattern: "Kata Kerja / Sifat + -아/어서",
    title: "Alasan Alami & Urutan Kejadian ('Karena ... / Lalu ...')",
    summary:
      "Memiliki dua fungsi utama: (1) menyatakan sebab-akibat alami ('karena ...') dan (2) menyatakan dua aksi berurutan yang saling berkaitan erat ('pergi lalu ...'). Jangan pernah memasang bentuk lampau -았/었- di depan -아/어서, dan untuk fungsi alasan hindari akhiran perintah -(으)세요 atau ajakan -(으)ㅂ시다 di klausa belakang.",
    honorificsJson: {
      banmal: "배가 아파서 집에 갔어 (Karena sakit perut aku pulang)",
      haeyoche: "배가 아파서 집에 갔어요 (Karena sakit perut saya pulang)",
      hasipsioche: "배가 아파서 집에 갔습니다 (Karena sakit perut saya pulang)",
    },
    examplesJson: [
      {
        native: "날씨가 추워서 따뜻한 코트를 입었어요.",
        reading: "nal-ssi-ga chu-wo-seo tta-tteut-han ko-teu-reul i-beot-seo-yo.",
        pronunciationNote: "입었어요 → [이버써요]",
        translation: "Karena cuacanya dingin, saya memakai mantel hangat.",
      },
      {
        native: "시장에 가서 신선한 과일을 샀어요.",
        reading: "si-jang-e ga-seo sin-seon-han gwa-i-reul sat-seo-yo.",
        translation: "Saya pergi ke pasar lalu membeli buah-buahan segar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat manakah yang BENAR secara tata bahasa Korea?",
        options: [
          "어제 비가 왔어서 못 갔어요.",
          "어제 비가 와서 못 갔어요.",
          "어제 비가 오니까서 못 갔어요.",
        ],
        correctIndex: 1,
        explanation:
          "Kala lampau tidak boleh ditulis di depan -아/어서; kala lampau cukup ditandai di akhir kalimat (못 갔어요).",
      },
      {
        question: "Bentuk -아/어서 dari kata sifat 바쁘다 (sibuk) adalah...",
        options: ["바쁘아서", "바뻐서", "바빠서"],
        correctIndex: 2,
        explanation:
          "Vokal ㅡ pada 바쁘다 gugur, lalu vokal sebelumnya ㅏ (바) menentukan akhiran -아서 → 바빠서.",
      },
    ],
  },
  {
    levelCode: "TOPIK_2",
    slug: "ko-topik2-eul-su-itda-eopda",
    order: 21,
    pattern: "Kata Kerja + -(으)ㄹ 수 있다 / 없다",
    title: "Kemampuan & Kemungkinan ('Bisa / Tidak Bisa ...')",
    summary:
      "Menyatakan kemampuan seseorang melakukan sesuatu atau kemungkinan terjadinya suatu keadaan. Gunakan -ㄹ 수 있다/없다 setelah vokal atau batchim ㄹ, dan -을 수 있다/없다 setelah konsonan selain ㄹ. Beri spasi sebelum 수 dan sebelum 있다/없다.",
    honorificsJson: {
      banmal: "운전할 수 있어 / 없어 (Aku bisa / tidak bisa menyetir)",
      haeyoche: "운전할 수 있어요 / 없어요 (Saya bisa / tidak bisa menyetir)",
      hasipsioche: "운전할 수 있습니다 / 없습니다 (Saya bisa / tidak bisa menyetir)",
    },
    examplesJson: [
      {
        native: "저는 매운 한국 음식을 잘 먹을 수 있어요.",
        reading: "jeo-neun mae-un han-guk eum-si-geul jal meo-geul su it-seo-yo.",
        pronunciationNote: "먹을 수 있어요 → [머글 쑤 이써요]",
        translation: "Saya bisa makan makanan Korea yang pedas dengan baik.",
      },
      {
        native: "오늘은 야근이 있어서 모임에 갈 수 없어요.",
        reading: "o-neu-reun ya-geu-ni it-seo-seo mo-i-me gal su eop-seo-yo.",
        pronunciationNote: "없어요 → [업써요]",
        translation: "Hari ini ada lembur sehingga saya tidak bisa datang ke pertemuan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk 'bisa membuat' dari kata kerja 만들다 (membuat) adalah...",
        options: ["만들을 수 있어요", "만들 수 있어요", "만드 수 있어요"],
        correctIndex: 1,
        explanation:
          "Akar kata berakhiran batchim ㄹ seperti 만들다 langsung disambung 수 있어요 → 만들 수 있어요.",
      },
      {
        question: "Lengkapi: 다리를 다쳐서 축구를 ___ (tidak bisa bermain sepak bola).",
        options: ["할 수 없어요", "할 수 있어요", "하는 수 없어요"],
        correctIndex: 0,
        explanation:
          "Karena kaki cedera (다리를 다쳐서), makna yang tepat adalah ketidakmampuan: 할 수 없어요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_2",
    slug: "ko-topik2-a-eo-boda",
    order: 22,
    pattern: "Kata Kerja + -아/어 보다",
    title: "Mencoba & Pengalaman ('Mencoba ... / Pernah ...')",
    summary:
      "Menggabungkan kata kerja aksi dengan 보다 untuk menyatakan percobaan ('coba lakukan ...'). Jika dikonjugasikan ke bentuk lampau (-아/어 봤어요), pola ini menyatakan pengalaman ('pernah ...'). Untuk kata kerja 보다 sendiri tidak dipakai 보아 보다, cukup pakai 보다 atau 한번 보다.",
    honorificsJson: {
      banmal: "이 옷 한번 입어 봐 (Coba pakai baju ini)",
      haeyoche: "이 옷 한번 입어 보세요 (Silakan coba pakai baju ini)",
      hasipsioche: "이 옷을 한번 입어 보십시오 (Silakan coba kenakan pakaian ini)",
    },
    examplesJson: [
      {
        native: "이 구두가 편한지 한번 신어 봐도 돼요?",
        reading: "i gu-du-ga pyeon-han-ji han-beon si-neo bwa-do dwae-yo?",
        pronunciationNote: "신어 → [시너]",
        translation: "Bolehkah saya coba memakai sepatu ini untuk mengecek apakah nyaman?",
      },
      {
        native: "작년에 한국 김치를 직접 만들어 봤어요.",
        reading: "jang-nyeo-ne han-guk gim-chi-reul jik-jeop man-deu-reo bwat-seo-yo.",
        pronunciationNote: "작년에 → [장녀네]",
        translation: "Tahun lalu saya pernah mencoba membuat kimchi Korea sendiri.",
      },
    ],
    quickChecksJson: [
      {
        question: "Terjemahan alami dari 'Saya pernah mencoba makan tteokbokki' adalah...",
        options: [
          "떡볶이를 먹어 봤어요.",
          "떡볶이를 먹고 봤어요.",
          "떡볶이를 먹은 봤어요.",
        ],
        correctIndex: 0,
        explanation:
          "먹다 + -어 보다 (lampau) menjadi 먹어 봤어요 yang berarti pernah mencoba makan.",
      },
      {
        question: "Di toko baju, ungkapan 'Silakan coba pakai jaket ini' adalah...",
        options: [
          "이 재킷을 입어 보세요.",
          "이 재킷을 입아 보세요.",
          "이 재킷을 입고 보세요.",
        ],
        correctIndex: 0,
        explanation:
          "Akar kata 입다 bervokal ㅣ (bukan ㅏ/ㅗ) sehingga memakai -어 보세요 → 입어 보세요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_2",
    slug: "ko-topik2-go-itda",
    order: 23,
    pattern: "Kata Kerja + -고 있다",
    title: "Aksi Sedang Berlangsung ('Sedang ...')",
    summary:
      "Menyatakan aktivitas yang sedang berlangsung pada saat dibicarakan (present continuous) atau kebiasaan/status yang terus berjalan. Untuk bentuk sopan hormat kepada orang yang lebih tua atau atasan, ganti 있다 dengan 계시다 (-고 계시다).",
    honorificsJson: {
      banmal: "지금 숙제하고 있어 (Sekarang aku sedang mengerjakan PR)",
      haeyoche: "지금 숙제하고 있어요 (Sekarang saya sedang mengerjakan PR)",
      hasipsioche: "지금 보고서를 작성하고 있습니다 (Sekarang saya sedang menyusun laporan)",
    },
    examplesJson: [
      {
        native: "지금 밖에서 비가 많이 오고 있어요.",
        reading: "ji-geum ba-kke-seo bi-ga ma-ni o-go it-seo-yo.",
        pronunciationNote: "많이 → [마니]",
        translation: "Sekarang di luar sedang turun hujan deras.",
      },
      {
        native: "부장님께서는 회의실에서 통화하고 계세요.",
        reading: "bu-jang-nim-kke-seo-neun hoe-ui-si-re-seo tong-hwa-ha-go gye-se-yo.",
        translation: "Pak Kepala Bagian sedang menelepon di ruang rapat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat 'Saya sedang menunggu bus' dalam bahasa Korea adalah...",
        options: [
          "버스를 기다리고 있어요.",
          "버스를 기다려서 있어요.",
          "버스를 기다릴 있어요.",
        ],
        correctIndex: 0,
        explanation:
          "기다리다 (menunggu) + -고 있어요 → 기다리고 있어요 (sedang menunggu).",
      },
      {
        question: "Bentuk hormat untuk 'Ibu sedang memasak di dapur' adalah...",
        options: [
          "어머니께서 부엌에서 요리하고 있어요.",
          "어머니께서 부엌에서 요리하고 계세요.",
          "어머니께서 부엌에서 요리하고 되세요.",
        ],
        correctIndex: 1,
        explanation:
          "Untuk menghormati subjek (어머니께서), 있다 pada -고 있다 diubah menjadi 계시다 → 요리하고 계세요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_2",
    slug: "ko-topik2-eul-ttae",
    order: 24,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ 때",
    title: "Menyatakan Waktu Kejadian ('Saat / Ketika ...')",
    summary:
      "Menunjukkan saat atau momen terjadinya suatu tindakan atau keadaan. Pasang -ㄹ 때 setelah vokal atau batchim ㄹ, dan -을 때 setelah konsonan selain ㄹ. Jika merujuk pada kejadian yang telah selesai di masa lampau, gunakan -(으)ㄹ 때 (umum) atau -았/었을 때 (menekankan sudah selesai).",
    honorificsJson: {
      banmal: "시간 있을 때 연락해 (Hubungi aku saat ada waktu)",
      haeyoche: "시간 있을 때 연락해요 (Hubungi saya saat ada waktu)",
      hasipsioche: "시간이 있으실 때 연락해 주십시오 (Silakan hubungi saat Anda ada waktu)",
    },
    examplesJson: [
      {
        native: "한국에 처음 왔을 때 음식이 좀 매웠어요.",
        reading: "han-gu-ge cheo-eum wat-seul ttae eum-si-gi jom mae-wot-seo-yo.",
        pronunciationNote: "왔을 때 → [와쓸 때]",
        translation: "Saat pertama kali datang ke Korea, makanannya terasa agak pedas.",
      },
      {
        native: "길을 건널 때는 좌우를 꼭 확인하세요.",
        reading: "gi-reul geon-neol ttae-neun jwa-u-reul kkok hwa-gi-na-se-yo.",
        pronunciationNote: "확인하세요 → [화기나세요]",
        translation: "Saat menyeberang jalan, pastikan selalu melihat kiri dan kanan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Gabungan kata kerja 듣다 (mendengar, tak beraturan ㄷ) + -(으)ㄹ 때 adalah...",
        options: ["듣을 때", "들을 때", "듣ㄹ 때"],
        correctIndex: 1,
        explanation:
          "듣다 adalah kata kerja tak beraturan ㄷ: saat bertemu vokal 으, ㄷ berubah menjadi ㄹ → 들을 때.",
      },
      {
        question: "Bentuk yang tepat untuk 'saat libur sekolah' (방학 = kata benda) adalah...",
        options: ["방학 때", "방학을 때", "방학일 때"],
        correctIndex: 0,
        explanation:
          "Kata benda waktu seperti 방학 atau 점심 langsung disambung 때 tanpa -(으)ㄹ → 방학 때.",
      },
    ],
  },

  // =========================================================================
  // TOPIK 3 (Tambahan 5 poin -> total 6 bersama 1 poin eksisting)
  // =========================================================================
  {
    levelCode: "TOPIK_3",
    slug: "ko-topik3-neun-geot-gatda",
    order: 30,
    pattern: "Kata Kerja / Sifat + -(으)ㄴ/는/(으)ㄹ 것 같다",
    title: "Dugaan & Pendapat Halus ('Sepertinya ...')",
    summary:
      "Digunakan untuk menyampaikan perkiraan berdasarkan pengamatan atau mengungkapkan pendapat secara sopan dan tidak terlalu frontal. Kata kerja memakai -는 것 같다 (sekarang), -(으)ㄴ 것 같다 (lampau), dan -(으)ㄹ 것 같다 (masa depan/dugaan); kata sifat memakai -(으)ㄴ 것 같다 (sekarang) dan -(으)ㄹ 것 같다 (dugaan).",
    honorificsJson: {
      banmal: "오늘 비가 올 것 같아 (Sepertinya hari ini akan hujan)",
      haeyoche: "오늘 비가 올 것 같아요 (Sepertinya hari ini akan hujan)",
      hasipsioche: "오늘 비가 올 것 같습니다 (Sepertinya hari ini akan turun hujan)",
    },
    examplesJson: [
      {
        native: "구름이 많은 걸 보니 곧 눈이 올 것 같아요.",
        reading: "gu-reu-mi ma-neun geol bo-ni got nu-ni ol geot ga-ta-yo.",
        pronunciationNote: "것 같아요 → [걷 까타요]",
        translation: "Melihat awannya tebal, sepertinya sebentar lagi akan turun salju.",
      },
      {
        native: "이 방법이 훨씬 효율적인 것 같습니다.",
        reading: "i bang-beo-bi hwol-ssin hyo-yul-jeo-gin geot gat-seum-ni-da.",
        pronunciationNote: "효율적인 → [효율쩌긴]",
        translation: "Menurut saya, metode ini sepertinya jauh lebih efisien.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi dugaan masa kini untuk kata sifat 비싸다 (mahal): 이 식당은 좀 ___.",
        options: ["비싸는 것 같아요", "비싼 것 같아요", "비싸을 것 같아요"],
        correctIndex: 1,
        explanation:
          "Kata sifat pada bentuk sekarang memakai -(으)ㄴ 것 같다 → 비싼 것 같아요.",
      },
      {
        question: "Lengkapi dugaan masa lampau untuk kata kerja 떠나다 (berangkat): 기차가 이미 ___.",
        options: ["떠난 것 같아요", "떠나는 것 같아요", "떠날 것 같아요"],
        correctIndex: 0,
        explanation:
          "이미 (sudah) menandakan kala lampau; kata kerja lampau memakai -(으)ㄴ 것 같다 → 떠난 것 같아요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_3",
    slug: "ko-topik3-ge-doeda",
    order: 31,
    pattern: "Kata Kerja + -게 되다",
    title: "Perubahan Keadaan / Hasil Tak Terencana ('Jadi / Menjadi ...')",
    summary:
      "Menyatakan bahwa subjek akhirnya sampai pada suatu keadaan atau melakukan suatu tindakan akibat situasi eksternal, proses waktu, atau keputusan pihak lain, bukan semata kehendak pribadi. Sangat sering dipakai saat menceritakan perpindahan kerja, kebiasaan baru, atau pengumuman hasil.",
    honorificsJson: {
      banmal: "다음 달에 서울로 이사하게 됐어 (Bulan depan aku jadi pindah ke Seoul)",
      haeyoche: "다음 달에 서울로 이사하게 됐어요 (Bulan depan saya jadi pindah ke Seoul)",
      hasipsioche: "이번에 한국 지사에서 근무하게 되었습니다 (Kali ini saya ditugaskan bekerja di cabang Korea)",
    },
    examplesJson: [
      {
        native: "한국 친구를 사귀면서 한국 문화에 관심을 갖게 되었어요.",
        reading: "han-guk chin-gu-reul sa-gwi-myeon-seo han-guk mun-hwa-e gwan-si-meul gat-ge doe-eot-seo-yo.",
        pronunciationNote: "갖게 → [갇께]",
        translation: "Sambil berteman dengan orang Korea, saya jadi tertarik pada budaya Korea.",
      },
      {
        native: "이번 프로젝트 팀장을 맡게 되었습니다.",
        reading: "i-beon peu-ro-jek-teu tim-jang-eul mat-ge doe-eot-seum-ni-da.",
        pronunciationNote: "맡게 → [맏께]",
        translation: "Saya mendapat tugas untuk memimpin proyek kali ini.",
      },
    ],
    quickChecksJson: [
      {
        question: "Manakah kalimat yang paling tepat untuk 'Saya jadi bisa makan makanan pedas setelah tinggal di Korea'?",
        options: [
          "한국에 살면서 매운 음식을 잘 먹게 되었어요.",
          "한국에 살면서 매운 음식을 잘 먹어 되었어요.",
          "한국에 살면서 매운 음식을 잘 먹고 되었어요.",
        ],
        correctIndex: 0,
        explanation:
          "Perubahan kemampuan/keadaan dari sebelumnya tidak bisa menjadi bisa memakai -게 되다 → 먹게 되었어요.",
      },
      {
        question: "Nuansa utama pola -게 되다 adalah...",
        options: [
          "Larangan keras dari pembicara",
          "Perubahan keadaan akibat proses atau faktor luar",
          "Perbandingan dua benda yang sama",
        ],
        correctIndex: 1,
        explanation:
          "-게 되다 menekankan perubahan situasi atau hasil yang terjadi karena proses, waktu, atau keadaan di luar kontrol langsung pembicara.",
      },
    ],
  },
  {
    levelCode: "TOPIK_3",
    slug: "ko-topik3-eun-jeogi-itda",
    order: 32,
    pattern: "Kata Kerja + -(으)ㄴ 적이 있다 / 없다",
    title: "Menyatakan Pengalaman Hidup ('Pernah / Belum Pernah ...')",
    summary:
      "Menanyakan atau menyatakan apakah seseorang pernah mengalami suatu peristiwa di masa lalu. Gunakan -ㄴ 적이 있다/없다 setelah vokal atau batchim ㄹ (ㄹ gugur), dan -은 적이 있다/없다 setelah konsonan. Sering pula dipadukan dengan -아/어 보다 menjadi -아/어 본 적이 있다.",
    honorificsJson: {
      banmal: "눈을 본 적이 있어? (Kamu pernah melihat salju?)",
      haeyoche: "눈을 본 적이 있어요? (Apakah Anda pernah melihat salju?)",
      hasipsioche: "해외에서 근무한 적이 있습니다 (Saya pernah bekerja di luar negeri)",
    },
    examplesJson: [
      {
        native: "저는 한복을 입어 본 적이 없어요.",
        reading: "jeo-neun han-bo-geul i-beo bon jeo-gi eop-seo-yo.",
        pronunciationNote: "적이 → [저기]",
        translation: "Saya belum pernah mencoba mengenakan hanbok.",
      },
      {
        native: "부산에 출장을 간 적이 두 번 있습니다.",
        reading: "bu-sa-ne chul-jang-eul gan jeo-gi du beon it-seum-ni-da.",
        translation: "Saya pernah dinas kerja ke Busan dua kali.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk yang tepat dari 살다 (tinggal) + -(으)ㄴ 적이 있다 adalah...",
        options: ["살은 적이 있어요", "산 적이 있어요", "살ㄴ 적이 있어요"],
        correctIndex: 1,
        explanation:
          "Batchim ㄹ pada 살다 gugur ketika bertemu -ㄴ, sehingga menjadi 산 적이 있어요.",
      },
      {
        question: "Lengkapi: 아직 한국 노래방에 ___ (belum pernah pergi).",
        options: ["간 적이 없어요", "가는 적이 없어요", "갈 적이 없어요"],
        correctIndex: 0,
        explanation:
          "Pola pengalaman selalu memakai penanda lampau -(으)ㄴ 적이 있다/없다 → 간 적이 없어요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_3",
    slug: "ko-topik3-dorok",
    order: 33,
    pattern: "Kata Kerja + -도록",
    title: "Tujuan & Batas Tindakan ('Agar / Sampai ...')",
    summary:
      "Ditempelkan langsung pada akar kata kerja untuk menyatakan: (1) tujuan agar hasil tertentu tercapai ('supaya / agar ...'), atau (2) batas waktu/tingkatan suatu tindakan ('sampai / hingga ...'). Diikuti akhiran -도록 하다, pola ini juga berfungsi sebagai janji lembut atau instruksi sopan.",
    honorificsJson: {
      banmal: "늦지 않도록 일찍 출발해 (Berangkatlah lebih awal agar tidak terlambat)",
      haeyoche: "늦지 않도록 일찍 출발해요 (Mari berangkat lebih awal agar tidak terlambat)",
      hasipsioche: "실수가 없도록 꼼꼼히 확인하겠습니다 (Saya akan memeriksa dengan teliti agar tidak ada kesalahan)",
    },
    examplesJson: [
      {
        native: "뒤에 앉은 사람도 잘 들리도록 크게 말씀해 주세요.",
        reading: "dwi-e an-jeun sa-ram-do jal deul-li-do-rok keu-ge mal-sseum-hae ju-se-yo.",
        pronunciationNote: "앉은 → [안즌]",
        translation: "Tolong berbicaralah dengan keras agar orang yang duduk di belakang juga mendengar jelas.",
      },
      {
        native: "어젯밤에 보고서를 끝내느라 밤이 새도록 일했어요.",
        reading: "eo-jet-ba-me bo-go-seo-reul kkeut-nae-neu-ra ba-mi sae-do-rok i-raet-seo-yo.",
        pronunciationNote: "일했어요 → [이래써요]",
        translation: "Semalam saya bekerja sampai fajar menyingsing demi menyelesaikan laporan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 감기에 걸리지 ___ 옷을 따뜻하게 입으세요.",
        options: ["도록", "않도록", "도록에"],
        correctIndex: 1,
        explanation:
          "Struktur 'agar tidak terkena flu' adalah 감기에 걸리지 않도록 (지 않다 + 도록).",
      },
      {
        question: "Dalam kalimat '손이 아프도록 박수를 쳤어요', -도록 bermakna...",
        options: [
          "Sampai / hingga (tingkat intensitas)",
          "Karena alasan masa lalu",
          "Meskipun berlawanan",
        ],
        correctIndex: 0,
        explanation:
          "손이 아프도록 berarti 'sampai tangan terasa sakit', menyatakan batas/tingkat intensitas bertepuk tangan.",
      },
    ],
  },
  {
    levelCode: "TOPIK_3",
    slug: "ko-topik3-eul-ppunman-anira",
    order: 34,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ 뿐만 아니라",
    title: "Penambahan Informasi ('Tidak Hanya ..., Tetapi Juga ...')",
    summary:
      "Menghubungkan dua fakta yang searah (keduanya positif atau keduanya negatif) untuk menekankan bahwa selain fakta pertama, ada fakta tambahan yang tak kalah penting. Untuk kata benda langsung gunakan N뿐만 아니라 (tanpa spasi sebelum 뿐만), sedangkan klausa belakang biasanya memakai partikel 도 ('juga').",
    honorificsJson: {
      banmal: "한국어뿐만 아니라 영어도 잘해 (Tidak hanya bahasa Korea, ia juga jago bahasa Inggris)",
      haeyoche: "이 식당은 맛있을 뿐만 아니라 가격도 싸요 (Restoran ini tidak hanya enak, harganya juga murah)",
      hasipsioche: "이 제품은 성능이 좋을 뿐만 아니라 디자인도 뛰어납니다 (Produk ini tidak hanya performanya bagus, desainnya juga unggul)",
    },
    examplesJson: [
      {
        native: "민수 씨는 성실할 뿐만 아니라 동료들과도 잘 어울려요.",
        reading: "min-su ssi-neun seong-sil-hal ppun-man a-ni-ra dong-nyo-deul-gwa-do jal eo-ul-lyeo-yo.",
        pronunciationNote: "동료 → [동뇨]",
        translation: "Minsu tidak hanya tekun, tetapi juga mudah bergaul dengan rekan-rekan kerjanya.",
      },
      {
        native: "운동은 건강에 좋을 뿐만 아니라 스트레스 해소에도 도움이 됩니다.",
        reading: "un-dong-eun geon-gang-e jo-eul ppun-man a-ni-ra seu-teu-re-seu hae-so-e-do do-u-mi doem-ni-da.",
        pronunciationNote: "좋을 → [조을]",
        translation: "Olahraga tidak hanya baik untuk kesehatan, tetapi juga membantu meredakan stres.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat manakah yang menggunakan -(으)ㄹ 뿐만 아니라 secara tepat?",
        options: [
          "그 영화는 재미있을 뿐만 아니라 감동도 있어요.",
          "그 영화는 재미있을 뿐만 아니라 지루해요.",
          "그 영화는 재미있 뿐만 아니라 감동도 있어요.",
        ],
        correctIndex: 0,
        explanation:
          "Kedua klausa harus searah (sama-sama positif: 재미있다 & 감동도 있다) dan memakai bentuk -(으)ㄹ 뿐만 아니라.",
      },
      {
        question: "Bentuk yang tepat saat menempel pada kata benda 평일 (hari kerja) adalah...",
        options: [
          "평일뿐만 아니라 주말에도 일해요.",
          "평일을 뿐만 아니라 주말에도 일해요.",
          "평일 뿐만 아니라 주말에도 일해요.",
        ],
        correctIndex: 0,
        explanation:
          "Saat menempel pada kata benda, 뿐만 ditulis menyambung langsung tanpa spasi → 평일뿐만 아니라.",
      },
    ],
  },

  // =========================================================================
  // TOPIK 4 (5 poin baru -> total 5)
  // =========================================================================
  {
    levelCode: "TOPIK_4",
    slug: "ko-topik4-neun-banmyeone",
    order: 40,
    pattern: "Kata Kerja / Sifat + -(으)ㄴ/는 반면에",
    title: "Perbandingan Kontras ('Sedangkan / Sebaliknya ...')",
    summary:
      "Digunakan untuk membandingkan dua hal yang berlawanan atau menunjukkan sisi positif dan negatif dari satu objek yang sama. Kata kerja aktif memakai -는 반면에 (sekarang) atau -(으)ㄴ 반면에 (lampau), kata sifat memakai -(으)ㄴ 반면에, dan kata benda memakai -인 반면에. Sangat sering muncul pada soal membaca dan menulis esai TOPIK II.",
    honorificsJson: {
      banmal: "형은 조용한 반면에 동생은 활발해 (Kakak pendiam, sedangkan adik ceria)",
      haeyoche: "이 집은 교통이 편리한 반면에 월세가 비싸요 (Rumah ini transportasinya praktis, sebaliknya sewanya mahal)",
      hasipsioche: "온라인 수업은 시간이 자유로운 반면에 집중하기 어렵습니다 (Kelas daring waktunya fleksibel, sedangkan sulit berkonsentrasi)",
    },
    examplesJson: [
      {
        native: "도시 생활은 편리한 반면에 생활비가 많이 듭니다.",
        reading: "do-si saeng-hwa-reun pyeol-li-han ban-myeo-ne saeng-hwal-bi-ga ma-ni deum-ni-da.",
        pronunciationNote: "편리한 → [펼리한]",
        translation: "Kehidupan kota itu praktis, sedangkan biaya hidupnya besar.",
      },
      {
        native: "올해 수출은 증가한 반면에 내수 소비는 줄어들었습니다.",
        reading: "ol-hae su-chu-reun jeung-ga-han ban-myeo-ne nae-su so-bi-neun ju-reo-deu-reot-seum-ni-da.",
        translation: "Tahun ini ekspor meningkat, sebaliknya konsumsi domestik menurun.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 지하철은 빠른 ___ 출퇴근 시간에는 사람이 너무 많아요.",
        options: ["반면에", "덕분에", "바람에"],
        correctIndex: 0,
        explanation:
          "Kalimat mempertentangkan kelebihan (cepat) dan kekurangan (sangat penuh) subway, sehingga memakai 반면에.",
      },
      {
        question: "Bentuk yang tepat untuk kata kerja 좋아하다 (menyukai) + 반면에 adalah...",
        options: ["좋아한 반면에", "좋아하는 반면에", "좋아할 반면에"],
        correctIndex: 1,
        explanation:
          "Kata kerja aktif pada kala sekarang memakai -는 반면에 → 좋아하는 반면에.",
      },
    ],
  },
  {
    levelCode: "TOPIK_4",
    slug: "ko-topik4-eul-surok",
    order: 41,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ수록",
    title: "Hubungan Proporsional ('Semakin ..., Semakin ...')",
    summary:
      "Menyatakan bahwa semakin meningkat kondisi atau tindakan pada klausa pertama, semakin meningkat pula hasil atau keadaan pada klausa kedua. Gunakan -ㄹ수록 setelah vokal/batchim ㄹ, dan -을수록 setelah konsonan. Sering diperkuat dengan pola 'A-(으)면 A-(으)ㄹ수록' (misal: 가면 갈수록 = makin lama makin ...).",
    honorificsJson: {
      banmal: "이 노래는 들을수록 좋아 (Lagu ini makin didengar makin bagus)",
      haeyoche: "한국어는 공부할수록 재미있어요 (Bahasa Korea semakin dipelajari semakin seru)",
      hasipsioche: "경험이 쌓일수록 업무 효율이 높아집니다 (Semakin banyak pengalaman, efisiensi kerja semakin meningkat)",
    },
    examplesJson: [
      {
        native: "바쁠수록 안전 수칙을 더 철저히 지켜야 합니다.",
        reading: "ba-ppeul-su-rok an-jeon su-chi-geul deo cheol-jeo-hi ji-kyeo-ya ham-ni-da.",
        pronunciationNote: "바쁠수록 → [바쁠쑤록]",
        translation: "Semakin sibuk, aturan keselamatan justru harus semakin dipatuhi dengan ketat.",
      },
      {
        native: "날씨가 추워질수록 따뜻한 국물 요리가 생각나요.",
        reading: "nal-ssi-ga chu-wo-jil-su-rok tta-tteut-han gung-mul yo-ri-ga saeng-gang-na-yo.",
        pronunciationNote: "국물 → [궁물]",
        translation: "Semakin dingin cuacanya, saya semakin teringat masakan berkuah hangat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk -(으)ㄹ수록 dari kata sifat 많다 (banyak) adalah...",
        options: ["많수록", "많을수록", "만수록"],
        correctIndex: 1,
        explanation:
          "Akar kata 많- berakhir konsonan (batchim ㄶ), sehingga menerima -을수록 → 많을수록.",
      },
      {
        question: "Ungkapan idiomatis 'Semakin banyak semakin baik' dalam bahasa Korea adalah...",
        options: ["많으면 많을수록 좋아요", "많아서 많을수록 좋아요", "많고 많을수록 좋아요"],
        correctIndex: 0,
        explanation:
          "Pola penguatan yang baku adalah V/A-(으)면 V/A-(으)ㄹ수록 → 많으면 많을수록 좋아요.",
      },
    ],
  },
  {
    levelCode: "TOPIK_4",
    slug: "ko-topik4-neun-barame",
    order: 42,
    pattern: "Kata Kerja + -는 바람에",
    title: "Penyebab Mendadak Berdampak Negatif ('Gara-gara ...')",
    summary:
      "Menyatakan sebab tak terduga yang langsung memicu akibat negatif atau tidak diinginkan di klausa belakang. Pola ini HANYA menempel pada kata kerja (tidak boleh kata sifat), tidak memakai kala lampau di depan -는 바람에, dan klausa belakangnya harus berupa kejadian lampau/fakta negatif (bukan perintah atau ajakan).",
    honorificsJson: {
      banmal: "늦잠을 자는 바람에 지각했어 (Gara-gara bangun kesiangan aku telat)",
      haeyoche: "늦잠을 자는 바람에 지각했어요 (Gara-gara bangun kesiangan saya terlambat)",
      hasipsioche: "갑자기 정전이 되는 바람에 작업이 중단되었습니다 (Gara-gara listrik padam mendadak pekerjaan terhenti)",
    },
    examplesJson: [
      {
        native: "갑자기 소나기가 내리는 바람에 옷이 다 젖었어요.",
        reading: "gap-ja-gi so-na-gi-ga nae-ri-neun ba-ra-me o-si da jeo-jeot-seo-yo.",
        pronunciationNote: "옷이 → [오시]",
        translation: "Gara-gara tiba-tiba turun hujan deras, baju saya basah kuyup.",
      },
      {
        native: "버스를 놓치는 바람에 중요한 회의에 늦었습니다.",
        reading: "beo-seu-reul no-chi-neun ba-ra-me jung-yo-han hoe-ui-e neu-jeot-seum-ni-da.",
        pronunciationNote: "놓치는 → [노치는]",
        translation: "Gara-gara ketinggalan bus, saya terlambat menghadiri rapat penting.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat manakah yang SALAH dalam penggunaan -는 바람에?",
        options: [
          "길이 막히는 바람에 약속에 늦었어요.",
          "열심히 공부하는 바람에 시험에 합격했어요.",
          "차가 고장 나는 바람에 출장을 취소했어요.",
        ],
        correctIndex: 1,
        explanation:
          "-는 바람에 hanya dipakai untuk akibat negatif/tidak diharapkan. Untuk hasil positif seperti lulus ujian, gunakan 덕분에.",
      },
      {
        question: "Bentuk yang tepat untuk 'Gara-gara lupa membawa dompet' (지갑을 안 가져오다) adalah...",
        options: [
          "지갑을 안 가져오는 바람에",
          "지갑을 안 가져왔는 바람에",
          "지갑을 안 가져온 바람에",
        ],
        correctIndex: 0,
        explanation:
          "-는 바람에 selalu memakai bentuk -는 pada akar kata kerja tanpa penanda lampau di depannya.",
      },
    ],
  },
  {
    levelCode: "TOPIK_4",
    slug: "ko-topik4-gi-maryeonida",
    order: 43,
    pattern: "Kata Kerja / Sifat + -기 마련이다",
    title: "Keniscayaan / Hukum Alam ('Sudah Pasti / Wajar Bila ...')",
    summary:
      "Menyatakan bahwa suatu hasil atau keadaan sudah semestinya dan pasti terjadi secara alami berdasarkan hukum sebab-akibat atau pengalaman umum manusia. Ditempelkan langsung pada akar kata kerja atau kata sifat. Sering digunakan dalam nasihat, pepatah modern, dan paragraf argumentasi TOPIK II.",
    honorificsJson: {
      banmal: "처음에는 누구나 실수하기 마련이야 (Awalnya siapa pun wajar membuat kesalahan)",
      haeyoche: "처음에는 누구나 실수하기 마련이에요 (Awalnya siapa pun pasti wajar melakukan kesalahan)",
      hasipsioche: "꾸준히 노력하면 좋은 결과를 얻기 마련입니다 (Jika berusaha konsisten, pasti akan meraih hasil baik)",
    },
    examplesJson: [
      {
        native: "누구나 처음 해 보는 일은 어렵기 마련이에요.",
        reading: "nu-gu-na cheo-eum hae bo-neun i-reun eo-ryeop-gi ma-ryeo-ni-e-yo.",
        pronunciationNote: "어렵기 → [어렵끼]",
        translation: "Siapa pun wajar merasa kesulitan pada pekerjaan yang baru pertama kali dicoba.",
      },
      {
        native: "무리하게 일하다 보면 건강을 해치기 마련입니다.",
        reading: "mu-ri-ha-ge i-ra-da bo-myeon geon-gang-eul hae-chi-gi ma-ryeo-nim-ni-da.",
        translation: "Jika bekerja terlalu memaksakan diri, kesehatan pasti akan terganggu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 사람은 나이가 들면 생각이 ___ (pasti berubah).",
        options: ["바뀌기 마련이에요", "바뀐 마련이에요", "바꿀 마련이에요"],
        correctIndex: 0,
        explanation:
          "Pola keniscayaan selalu menempelkan -기 마련이다 langsung pada akar kata → 바뀌기 마련이에요.",
      },
      {
        question: "Sinonim paling dekat dari -기 마련이다 dalam bahasa Korea adalah...",
        options: ["-기 일쑤이다 (sering kali negatif)", "-기 십상이다 (mudah celaka)", "-게 되어 있다 (memang sudah semestinya)"],
        correctIndex: 2,
        explanation:
          "-기 마련이다 bermakna netral/alami ('memang sudah semestinya'), paling dekat dengan -게 되어 있다.",
      },
    ],
  },
  {
    levelCode: "TOPIK_4",
    slug: "ko-topik4-eun-deokbune",
    order: 44,
    pattern: "Kata Kerja + -(으)ㄴ 덕분에 / Kata Benda + 덕분에",
    title: "Sebab Positif ('Berkat ...')",
    summary:
      "Menyatakan bahwa hasil positif atau keberhasilan di klausa belakang tercapai berkat bantuan orang lain atau kondisi baik di klausa depan. Setelah kata benda langsung diikuti spasi + 덕분에 (선생님 덕분에), sedangkan setelah kata kerja memakai -(으)ㄴ 덕분에. Jangan gunakan untuk hasil buruk (untuk hasil buruk gunakan 탓에).",
    honorificsJson: {
      banmal: "네가 도와준 덕분에 빨리 끝냈어 (Berkat bantuanmu aku selesai cepat)",
      haeyoche: "선배님이 도와주신 덕분에 빨리 끝냈어요 (Berkat bantuan senior saya selesai cepat)",
      hasipsioche: "여러분께서 협력해 주신 덕분에 무사히 마쳤습니다 (Berkat kerja sama Anda semua, kami menyelesaikannya dengan lancar)",
    },
    examplesJson: [
      {
        native: "매일 꾸준히 연습한 덕분에 TOPIK 4급에 합격했어요.",
        reading: "mae-il kku-ju-ni yeon-seu-pan deok-bu-ne to-pik sa-geu-be hap-gyeo-kaet-seo-yo.",
        pronunciationNote: "합격했어요 → [합껴캐써요]",
        translation: "Berkat berlatih tekun setiap hari, saya lulus TOPIK level 4.",
      },
      {
        native: "반장님 덕분에 새로운 기계 사용법을 쉽게 익혔습니다.",
        reading: "ban-jang-nim deok-bu-ne sae-ro-un gi-gye sa-yong-beo-beul swip-ge i-kyeot-seum-ni-da.",
        pronunciationNote: "익혔습니다 → [이켣씀니다]",
        translation: "Berkat Pak Mandor, saya mudah menguasai cara menggunakan mesin baru.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat yang PALING tepat untuk mengungkapkan rasa syukur atas hasil baik:",
        options: [
          "미리 준비한 덕분에 발표를 잘 마쳤습니다.",
          "미리 준비하는 바람에 발표를 잘 마쳤습니다.",
          "미리 준비한 탓에 발표를 잘 마쳤습니다.",
        ],
        correctIndex: 0,
        explanation:
          "덕분에 digunakan khusus untuk penyebab yang menghasilkan dampak positif (발표를 잘 마쳤습니다).",
      },
      {
        question: "Bentuk yang benar saat digabung dengan kata kerja 돕다 (membantu, tak beraturan ㅂ) adalah...",
        options: ["돕은 덕분에", "도운 덕분에", "돕는 덕분에"],
        correctIndex: 1,
        explanation:
          "돕다 adalah kata kerja tak beraturan ㅂ: ㅂ berubah menjadi ㅜ saat bertemu -은 → 도운 덕분에.",
      },
    ],
  },

  // =========================================================================
  // TOPIK 5 (5 poin baru -> total 5)
  // =========================================================================
  {
    levelCode: "TOPIK_5",
    slug: "ko-topik5-neun-semida",
    order: 50,
    pattern: "Kata Kerja / Sifat + -(으)ㄴ/는 셈이다",
    title: "Kesimpulan Perkiraan ('Bisa Dibilang / Sama Saja Dengan ...')",
    summary:
      "Digunakan ketika pembicara menimbang berbagai fakta lalu menyimpulkan bahwa hasil akhirnya kurang lebih setara dengan suatu keadaan tertentu ('hitung-hitung / bisa dibilang ...'). Kata kerja memakai -는 셈이다 (sekarang) atau -(으)ㄴ 셈이다 (lampau/selesai), sedangkan kata sifat memakai -(으)ㄴ 셈이다.",
    honorificsJson: {
      banmal: "이 정도면 거의 다 끝난 셈이야 (Kalau begini bisa dibilang hampir selesai)",
      haeyoche: "이 정도면 거의 다 끝난 셈이에요 (Kalau segini bisa dibilang hampir selesai)",
      hasipsioche: "결국 두 배의 비용을 지불한 셈입니다 (Pada akhirnya sama saja dengan membayar dua kali lipat)",
    },
    examplesJson: [
      {
        native: "할인 쿠폰을 써서 반값에 산 셈이에요.",
        reading: "ha-rin ku-po-neul sseo-seo ban-gap-se san se-mi-e-yo.",
        pronunciationNote: "반값에 → [반깝쎄]",
        translation: "Karena memakai kupon diskon, bisa dibilang saya membelinya setengah harga.",
      },
      {
        native: "10년 넘게 한국에 살았으니 서울이 제2의 고향인 셈입니다.",
        reading: "sim-nyeon neom-ge han-gu-ge sa-rat-seu-ni seo-u-ri je-i-ui go-hyang-in se-mim-ni-da.",
        pronunciationNote: "10년 → [심년]",
        translation: "Karena sudah tinggal di Korea lebih dari 10 tahun, bisa dibilang Seoul adalah kampung halaman kedua saya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 준비를 거의 다 마쳤으니 프로젝트가 사실상 ___ (bisa dibilang sudah selesai).",
        options: ["끝난 셈이에요", "끝날 셈이에요", "끝나기 셈이에요"],
        correctIndex: 0,
        explanation:
          "Keadaan yang secara praktis sudah tuntas menggunakan penanda lampau -(으)ㄴ 셈이다 → 끝난 셈이에요.",
      },
      {
        question: "Pola -(으)ㄴ/는 셈이다 paling tepat digunakan untuk menyatakan...",
        options: [
          "Perintah langsung kepada bawahan",
          "Kesimpulan perkiraan yang secara praktis setara dengan suatu hasil",
          "Rencana perjalanan yang belum pasti",
        ],
        correctIndex: 1,
        explanation:
          "셈 secara harfiah berarti 'hitungan/kalkulasi', sehingga -(으)ㄴ/는 셈이다 bermakna 'kalau dihitung-hitung / bisa dibilang ...'.",
      },
    ],
  },
  {
    levelCode: "TOPIK_5",
    slug: "ko-topik5-eul-ppunida",
    order: 51,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ 뿐이다",
    title: "Pembatasan Mutlak ('Hanya ... Saja')",
    summary:
      "Menekankan bahwa suatu tindakan atau keadaan terbatas pada hal tersebut saja dan tidak ada maksud atau hal lain di luarnya. Gunakan -(으)ㄹ 뿐이다 untuk bentuk sekarang/umum dan -았/었을 뿐이다 untuk lampau; pada kata benda langsung tempel tanpa spasi (N뿐이다). Sering dipakai untuk merendah atau membela diri secara sopan.",
    honorificsJson: {
      banmal: "나는 내 할 일을 했을 뿐이야 (Aku hanya melakukan tugasku saja)",
      haeyoche: "저는 제가 해야 할 일을 했을 뿐이에요 (Saya hanya melakukan tugas yang memang harus saya lakukan)",
      hasipsioche: "저희는 원칙대로 처리했을 뿐입니다 (Kami hanya memprosesnya sesuai prinsip saja)",
    },
    examplesJson: [
      {
        native: "별일 아니에요, 그저 조금 도와드렸을 뿐이에요.",
        reading: "byeo-ril a-ni-e-yo, geu-jeo jo-geum do-wa-deu-ryeot-seul ppu-ni-e-yo.",
        pronunciationNote: "별일 → [별릴]",
        translation: "Bukan hal besar, saya hanya membantu sedikit saja.",
      },
      {
        native: "지금은 좋은 소식이 오기를 기다릴 뿐입니다.",
        reading: "ji-geu-meun jo-eun so-si-gi o-gi-reul gi-da-ril ppu-nim-ni-da.",
        translation: "Saat ini saya hanya menunggu kabar baik datang saja.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk yang tepat untuk 'Saya hanya berkata jujur' (사실을 말하다, lampau) adalah...",
        options: [
          "사실을 말했을 뿐이에요.",
          "사실을 말하는 뿐이에요.",
          "사실을 말한 뿐이에요.",
        ],
        correctIndex: 0,
        explanation:
          "Untuk tindakan yang sudah dilakukan di masa lalu, pasang -았/었을 뿐이다 → 말했을 뿐이에요.",
      },
      {
        question: "Manakah penulisan spasi (띄어쓰기) yang BENAR untuk 뿐?",
        options: [
          "말할 뿐이다 & 시간뿐이다",
          "말할뿐이다 & 시간 뿐이다",
          "말할뿐이다 & 시간뿐이다",
        ],
        correctIndex: 0,
        explanation:
          "Setelah bentuk pengubah kata kerja -(으)ㄹ, 뿐 adalah kata benda terikat sehingga dipisah spasi (말할 뿐이다); setelah kata benda, 뿐 adalah partikel sehingga disambung (시간뿐이다).",
      },
    ],
  },
  {
    levelCode: "TOPIK_5",
    slug: "ko-topik5-gineun-keonyeong",
    order: 52,
    pattern: "Kata Kerja / Sifat + -기는커녕 / Kata Benda + 은/는커녕",
    title: "Penyangkal Bertingkat ('Jangankan ..., Bahkan ... Tidak')",
    summary:
      "Menyatakan bahwa jangankan hal yang lebih tinggi atau diharapkan pada klausa depan, bahkan hal yang paling dasar di klausa belakang pun tidak tercapai. Tidak ada spasi antara -기는 dan 커녕, serta klausa belakang hampir selalu berbentuk negatif atau keadaan yang jauh lebih buruk.",
    honorificsJson: {
      banmal: "밥은커녕 물도 못 마셨어 (Jangankan nasi, air pun tidak sempat kuminum)",
      haeyoche: "주말에 쉬기는커녕 출근해야 했어요 (Jangankan istirahat di akhir pekan, saya malah harus masuk kerja)",
      hasipsioche: "매출이 늘기는커녕 오히려 감소했습니다 (Jangankan omzet naik, justru malah menurun)",
    },
    examplesJson: [
      {
        native: "어제 너무 바빠서 점심을 먹기는커녕 물 한 잔도 못 마셨어요.",
        reading: "eo-je neo-mu ba-ppa-seo jeom-si-meul meok-gi-neun-keo-nyeong mul han jan-do mot ma-syeot-seo-yo.",
        pronunciationNote: "먹기는커녕 → [먹끼는커녕]",
        translation: "Kemarin sangat sibuk sampai jangankan makan siang, segelas air pun tak sempat saya minum.",
      },
      {
        native: "그 사람은 사과하기는커녕 오히려 화를 냈습니다.",
        reading: "geu sa-ra-meun sa-gwa-ha-gi-neun-keo-nyeong o-hi-ryeo hwa-reul naet-seum-ni-da.",
        translation: "Orang itu jangankan meminta maaf, justru malah marah.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 월급이 오르___ 보너스도 줄어들었어요.",
        options: ["기는커녕", "기 때문에", "기 마련이라서"],
        correctIndex: 0,
        explanation:
          "Klausa belakang menunjukkan kondisi lebih buruk (bonus pun berkurang), sehingga pola 'jangankan naik' memakai -기는커녕.",
      },
      {
        question: "Bentuk yang tepat untuk kata benda 휴가 (liburan) + 커녕 adalah...",
        options: ["휴가은커녕", "휴가는커녕", "휴가기커녕"],
        correctIndex: 1,
        explanation:
          "휴가 adalah kata benda berakhiran vokal ㅏ, sehingga menerima -는커녕 → 휴가는커녕.",
      },
    ],
  },
  {
    levelCode: "TOPIK_5",
    slug: "ko-topik5-goja",
    order: 53,
    pattern: "Kata Kerja + -고자 (하다)",
    title: "Maksud & Tujuan Formal ('Bermaksud / Demi Untuk ...')",
    summary:
      "Bentuk formal dan tertulis dari -(으)려고 yang digunakan dalam pidato resmi, laporan, artikel, dan esai akademik TOPIK II untuk menyatakan niat atau tujuan yang jelas. Subjek pada klausa depan dan belakang harus sama, serta tidak dapat diikuti kalimat perintah atau ajakan secara langsung.",
    honorificsJson: {
      banmal: "문제를 해결하고자 노력했어 (Jarang di banmal; bentuk akrab biasa memakai -려고)",
      haeyoche: "원인을 파악하고자 조사를 시작했어요 (Untuk mengetahui penyebabnya, saya memulai penyelidikan)",
      hasipsioche: "생산성을 높이고자 새로운 설비를 도입했습니다 (Demi meningkatkan produktivitas, kami mendatangkan mesin baru)",
    },
    examplesJson: [
      {
        native: "외국인 근로자의 권익을 보호하고자 상담 센터를 확대했습니다.",
        reading: "oe-gu-gin geul-lo-ja-ui gwo-ni-geul bo-ho-ha-go-ja sang-dam sen-teo-reul hwak-dae-haet-seum-ni-da.",
        pronunciationNote: "권익을 → [궈니글]",
        translation: "Demi melindungi hak pekerja asing, pusat konsultasi telah diperluas.",
      },
      {
        native: "한국 대학원에 진학하고자 매일 논문을 읽고 있습니다.",
        reading: "han-guk dae-ha-gwo-ne ji-na-ka-go-ja mae-il non-mu-neul il-kko it-seum-ni-da.",
        pronunciationNote: "진학하고자 → [지나카고자]",
        translation: "Dengan maksud melanjutkan ke pascasarjana di Korea, saya membaca jurnal setiap hari.",
      },
    ],
    quickChecksJson: [
      {
        question: "Kalimat manakah yang PALING tepat dalam ragam formal tertulis?",
        options: [
          "환경을 보호하고자 일회용품 사용을 줄이겠습니다.",
          "환경을 보호하고자 일회용품 사용을 줄이세요.",
          "환경이 깨끗하고자 청소했습니다.",
        ],
        correctIndex: 0,
        explanation:
          "-고자 hanya menempel pada kata kerja (bukan kata sifat 깨끗하다) dan tidak cocok diikuti kalimat perintah (-세요).",
      },
      {
        question: "Padanan percakapan sehari-hari yang paling dekat maknanya dengan -고자 adalah...",
        options: ["-(으)려고", "-(으)니까", "-더라도"],
        correctIndex: 0,
        explanation:
          "-고자 memiliki fungsi tujuan yang sama dengan -(으)려고, hanya lebih formal dan lazim dalam tulisan resmi.",
      },
    ],
  },
  {
    levelCode: "TOPIK_5",
    slug: "ko-topik5-gi-nareumida",
    order: 54,
    pattern: "Kata Kerja + -기 나름이다 / Kata Benda + 나름이다",
    title: "Ketergantungan Hasil ('Tergantung Bagaimana ...')",
    summary:
      "Menyatakan bahwa hasil atau penilaian terhadap sesuatu tidak mutlak, melainkan sepenuhnya bergantung pada cara, sikap, atau usaha pelaku. Menempel langsung pada akar kata kerja (-기 나름이다) atau dipisah spasi setelah kata benda (마음먹기 나름이다, 사람 나름이다).",
    honorificsJson: {
      banmal: "모든 일은 생각하기 나름이야 (Segala hal tergantung cara berpikirnya)",
      haeyoche: "행복은 마음먹기 나름이에요 (Kebahagiaan tergantung bagaimana kita menata hati)",
      hasipsioche: "성공 여부는 본인이 노력하기 나름입니다 (Berhasil tidaknya tergantung usaha diri sendiri)",
    },
    examplesJson: [
      {
        native: "같은 도구라도 어떻게 활용하기 나름이에요.",
        reading: "ga-teun do-gu-ra-do eo-tteo-ke hwa-ryong-ha-gi na-reu-mi-e-yo.",
        pronunciationNote: "같은 → [가튼]",
        translation: "Meskipun alatnya sama, hasilnya tergantung bagaimana cara memanfaatkannya.",
      },
      {
        native: "위기를 기회로 바꿀 수 있을지는 대처하기 나름입니다.",
        reading: "wi-gi-reul gi-hoe-ro ba-kkul su it-seul-ji-neun dae-cheo-ha-gi na-reu-mim-ni-da.",
        translation: "Apakah krisis bisa diubah menjadi peluang tergantung pada cara menanganinya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 힘든 상황도 결국 본인이 ___ (tergantung bagaimana menerimanya).",
        options: ["받아들이기 나름입니다", "받아들인 나름입니다", "받아들일 나름입니다"],
        correctIndex: 0,
        explanation:
          "Kata kerja selalu digabungkan dengan bentuk nominal -기 sebelum 나름이다 → 받아들이기 나름입니다.",
      },
      {
        question: "Arti ungkapan terkenal '모든 것은 마음먹기 나름이다' adalah...",
        options: [
          "Segalanya sudah ditakdirkan sejak awal",
          "Segalanya bergantung pada niat dan pola pikir kita",
          "Segalanya tidak mungkin diubah lagi",
        ],
        correctIndex: 1,
        explanation:
          "마음먹다 berarti memantapkan hati/pikiran, dan -기 나름이다 berarti tergantung pada hal tersebut.",
      },
    ],
  },

  // =========================================================================
  // TOPIK 6 (5 poin baru -> total 5)
  // =========================================================================
  {
    levelCode: "TOPIK_6",
    slug: "ko-topik6-eul-jienjeong",
    order: 60,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ지언정",
    title: "Konsesi Kuat & Prinsip Tegas ('Sekalipun ..., Tidak Akan ...')",
    summary:
      "Menyatakan pengakuan ekstrem terhadap kemungkinan buruk di klausa pertama, namun menegaskan tekad atau prinsip yang tak tergoyahkan di klausa kedua. Digunakan pada ragam formal, pidato, dan esai argumentatif tingkat lanjut. Bentuk lampau dapat memakai -았/었을지언정.",
    honorificsJson: {
      banmal: "실패할지언정 포기하지 않겠어 (Sekalipun gagal aku takkan menyerah)",
      haeyoche: "시간이 오래 걸릴지언정 대충 하지는 않아요 (Sekalipun makan waktu lama, saya tidak mengerjakannya asal-asalan)",
      hasipsioche: "손해를 볼지언정 고객과의 신뢰는 저버리지 않겠습니다 (Sekalipun merugi, kami tidak akan mengkhianati kepercayaan pelanggan)",
    },
    examplesJson: [
      {
        native: "비록 실패할지언정 끝까지 도전해 보겠습니다.",
        reading: "bi-rok sil-pae-hal-ji-eon-jeong kkeut-kka-ji do-jeon-hae bo-get-seum-ni-da.",
        pronunciationNote: "실패할지언정 → [실패할찌언정]",
        translation: "Sekalipun mungkin gagal, saya akan tetap mencoba sampai akhir.",
      },
      {
        native: "몸은 고달플지언정 마음만은 늘 당당했습니다.",
        reading: "mo-meun go-dal-peul-ji-eon-jeong ma-eum-ma-neun neul dang-dang-haet-seum-ni-da.",
        translation: "Sekalipun raga terasa berat dan lelah, hati selalu tegak bermartabat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 당장 이익이 ___ 정직한 원칙을 지켜야 합니다.",
        options: ["적을지언정", "적기 때문에", "적는 바람에"],
        correctIndex: 0,
        explanation:
          "Kalimat menegaskan prinsip jujur sekalipun keuntungan jangka pendek sedikit → 적을지언정.",
      },
      {
        question: "Bentuk -(으)ㄹ지언정 dari kata kerja 죽다 (mati) adalah...",
        options: ["죽지언정", "죽을지언정", "죽는언정"],
        correctIndex: 1,
        explanation:
          "Akar kata 죽- berakhir konsonan ㄱ, sehingga menerima -을지언정 → 죽을지언정.",
      },
    ],
  },
  {
    levelCode: "TOPIK_6",
    slug: "ko-topik6-euna-mana",
    order: 61,
    pattern: "Kata Kerja + -(으)나 마나",
    title: "Kesia-siaan Tindakan ('Dilakukan atau Tidak Sama Saja / Percuma')",
    summary:
      "Menyatakan bahwa melakukan suatu tindakan atau tidak melakukannya sama sekali tidak mengubah hasil, karena hasilnya sudah jelas atau pasti sia-sia. Pasang -나 마나 setelah vokal/batchim ㄹ (ㄹ gugur) dan -으나 마나 setelah konsonan. Sering pula menjadi akhiran predikat -(으)나 마나이다.",
    honorificsJson: {
      banmal: "지금 가나 마나 이미 늦었어 (Percuma pergi sekarang, sudah telat)",
      haeyoche: "그 사람한테 물어보나 마나 거절할 거예요 (Ditanya atau tidak sama saja, dia pasti menolak)",
      hasipsioche: "예산이 없는 상태에서는 논의하나 마나입니다 (Tanpa anggaran, berdiskusi pun sia-sia saja)",
    },
    examplesJson: [
      {
        native: "보나 마나 이번에도 민지 씨가 1등을 했을 거예요.",
        reading: "bo-na ma-na i-beo-ne-do min-ji ssi-ga il-deung-eul haet-seul geo-ye-yo.",
        translation: "Tak perlu dilihat pun sudah pasti kali ini Minji lagi yang meraih juara pertama.",
      },
      {
        native: "근본적인 대책 없이는 회의를 열어 보나 마나 같은 문제가 반복됩니다.",
        reading: "geun-bon-jeo-gin dae-chaek eop-si-neun hoe-ui-reul yeo-reo bo-na ma-na ga-teun mun-je-ga ban-bok-doem-ni-da.",
        pronunciationNote: "반복됩니다 → [반복뙘니다]",
        translation: "Tanpa solusi mendasar, percuma mengadakan rapat karena masalah yang sama akan terus berulang.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk -(으)나 마나 dari kata kerja 듣다 (mendengar, tak beraturan ㄷ) adalah...",
        options: ["듣나 마나", "들으나 마나", "듣으나 마나"],
        correctIndex: 1,
        explanation:
          "Pada kata kerja tak beraturan ㄷ, bertemu vokal 으 mengubah ㄷ menjadi ㄹ → 들으나 마나.",
      },
      {
        question: "Ungkapan tetap '보나 마나' dalam percakapan maupun bacaan TOPIK berarti...",
        options: [
          "Harus diperiksa berulang kali",
          "Sudah jelas sekali tanpa perlu dilihat lagi",
          "Belum tentu benar hasilnya",
        ],
        correctIndex: 1,
        explanation:
          "보나 마나 secara harfiah 'dilihat atau tidak sama saja', bermakna idiomatis 'sudah pasti / jelas sekali'.",
      },
    ],
  },
  {
    levelCode: "TOPIK_6",
    slug: "ko-topik6-neun-ba",
    order: 62,
    pattern: "Kata Kerja / Sifat + -(으)ㄴ/는 바",
    title: "Penghubung Formal Laporan & Berita ('Sebagaimana / Oleh Karena Itu ...')",
    summary:
      "Bentuk sangat formal yang lazim ditemukan dalam siaran pers, laporan resmi, kontrak, dan soal bacaan TOPIK 6. Memiliki dua pemakaian utama: (1) memperkenalkan latar belakang/alasan di klausa depan yang menjadi dasar pengumuman atau kesimpulan di klausa belakang ('sehubungan dengan ...'), dan (2) berfungsi seperti kata benda terikat 'hal/apa yang ...' (misal: 알고 있는 바).",
    honorificsJson: {
      banmal: "(Ragam sangat formal — tidak lazim dipakai dalam banmal)",
      haeyoche: "제가 파악한 바로는 일정 변동이 없어요 (Sepengetahuan saya, tidak ada perubahan jadwal)",
      hasipsioche: "귀사의 제안서를 면밀히 검토한 바, 계약을 체결하기로 결정하였습니다 (Setelah meninjau proposal Anda secara saksama, kami memutuskan menandatangani kontrak)",
    },
    examplesJson: [
      {
        native: "관련 부서와 협의한 바, 다음 주부터 새 규정을 시행하기로 하였습니다.",
        reading: "gwal-lyeon bu-seo-wa hyeo-bui-han ba, da-eum ju-bu-teo sae gyu-jeong-eul si-haeng-ha-gi-ro ha-yeot-seum-ni-da.",
        pronunciationNote: "관련 → [괄련]",
        translation: "Setelah berdiskusi dengan departemen terkait, diputuskan bahwa peraturan baru mulai berlaku minggu depan.",
      },
      {
        native: "본 연구가 시사하는 바는 매우 크다고 할 수 있습니다.",
        reading: "bon yeon-gu-ga si-sa-ha-neun ba-neun mae-u keu-da-go hal su it-seum-ni-da.",
        translation: "Hal yang diisyaratkan oleh penelitian ini dapat dikatakan sangat besar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Di mana pola -(으)ㄴ/는 바 paling lazim dijumpai?",
        options: [
          "Obrolan santai sesama teman sebaya",
          "Pengumuman resmi, laporan bisnis, berita, dan esai akademik",
          "Buku cerita anak usia prasekolah",
        ],
        correctIndex: 1,
        explanation:
          "-(으)ㄴ/는 바 merupakan penanda gaya bahasa formal tertulis tingkat lanjut (TOPIK 6).",
      },
      {
        question: "Makna frasa '앞서 말씀드린 바와 같이' dalam presentasi resmi adalah...",
        options: [
          "Berlawanan dengan yang telah saya sampaikan tadi",
          "Sebagaimana hal yang telah saya sampaikan sebelumnya",
          "Meskipun belum pernah saya sampaikan sebelumnya",
        ],
        correctIndex: 1,
        explanation:
          "말씀드린 바 (hal yang disampaikan) + 와 같이 (seperti) = 'sebagaimana yang telah saya sampaikan sebelumnya'.",
      },
    ],
  },
  {
    levelCode: "TOPIK_6",
    slug: "ko-topik6-eul-mangjeong",
    order: 63,
    pattern: "Kata Kerja / Sifat + -(으)ㄹ망정",
    title: "Pilihan Prinsip ('Biarlah / Lebih Baik ... Daripada ...')",
    summary:
      "Menyatakan bahwa pembicara rela menerima kondisi kurang menguntungkan di klausa depan asalkan tidak terjadi hal yang lebih tidak dapat diterima di klausa belakang. Sangat dekat dengan -(으)ㄹ지언정, tetapi -(으)ㄹ망정 sering menekankan perbandingan nilai/harga diri antara dua pilihan yang kontras.",
    honorificsJson: {
      banmal: "굶을망정 남의 돈은 안 훔쳐 (Biarlah kelaparan daripada mencuri uang orang)",
      haeyoche: "조금 늦을망정 안전하게 가는 게 나아요 (Biarlah agak terlambat, lebih baik berangkat dengan aman)",
      hasipsioche: "비판을 받을망정 사실을 숨길 수는 없습니다 (Biarlah menerima kritik, kami tidak dapat menyembunyikan fakta)",
    },
    examplesJson: [
      {
        native: "가난할망정 남에게 폐를 끼치며 살지는 않겠습니다.",
        reading: "ga-nan-hal-mang-jeong na-me-ge pye-reul kki-chi-myeo sal-ji-neun an-ket-seum-ni-da.",
        pronunciationNote: "않겠습니다 → [안켇씀니다]",
        translation: "Biarlah hidup miskin, saya tidak akan hidup dengan merepotkan orang lain.",
      },
      {
        native: "과정이 다소 느릴망정 기초부터 탄탄히 다져야 합니다.",
        reading: "gwa-jeong-i da-so neu-ril-mang-jeong gi-cho-bu-teo tan-ta-ni da-jyeo-ya ham-ni-da.",
        pronunciationNote: "탄탄히 → [탄타니]",
        translation: "Biarlah prosesnya agak lambat, fondasinya tetap harus dibangun dengan kokoh sejak dasar.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 품질을 떨어뜨려 많이 팔기보다 수익이 ___ 정직한 제품을 만들겠습니다.",
        options: ["줄어들망정", "줄어든 덕분에", "줄어들기 마련이지만"],
        correctIndex: 0,
        explanation:
          "Klausa menerima kemungkinan negatif (laba berkurang) demi menjaga prinsip kualitas → 줄어들망정.",
      },
      {
        question: "Bentuk -(으)ㄹ망정 dari kata sifat 작다 (kecil) adalah...",
        options: ["작망정", "작을망정", "작는망정"],
        correctIndex: 1,
        explanation:
          "Akar kata 작- berakhir konsonan ㄱ, sehingga menerima -을망정 → 작을망정.",
      },
    ],
  },
  {
    levelCode: "TOPIK_6",
    slug: "ko-topik6-gie-ireureuda",
    order: 64,
    pattern: "Kata Kerja + -기에 이르다",
    title: "Puncak Eskalasi Situasi ('Hingga Mencapai Tahap / Sampai-sampai ...')",
    summary:
      "Menyatakan bahwa suatu proses atau masalah yang berlangsung terus-menerus akhirnya memuncak hingga mencapai titik ekstrem yang disebutkan di klausa akhir. Umumnya muncul dalam bentuk lampau -기에 이르렀다 pada artikel berita, sejarah, dan analisis sosial-ekonomi.",
    honorificsJson: {
      banmal: "갈등이 심해져서 결국 헤어지기에 이르렀어 (Konflik memburuk hingga akhirnya berpisah)",
      haeyoche: "오해가 쌓여서 서로 연락을 끊기에 이르렀어요 (Salah paham menumpuk hingga akhirnya memutus kontak)",
      hasipsioche: "가뭄이 장기화되면서 식수마저 부족하기에 이르렀습니다 (Akibat kekeringan berkepanjangan, sampai-sampai air minum pun kekurangan)",
    },
    examplesJson: [
      {
        native: "적자가 누적되어 결국 공장을 폐쇄하기에 이르렀습니다.",
        reading: "jeok-ja-ga nu-jeok-doe-eo gyeol-guk gong-jang-eul pye-swae-ha-gi-e i-reu-reot-seum-ni-da.",
        pronunciationNote: "적자가 → [적짜가]",
        translation: "Karena defisit terus menumpuk, akhirnya sampai pada tahap penutupan pabrik.",
      },
      {
        native: "기후 변화가 심각해지면서 생태계 균형이 무너지기에 이르렀다.",
        reading: "gi-hu byeon-hwa-ga sim-ga-kae-ji-myeon-seo saeng-tae-gye gyun-hyeong-i mu-neo-ji-gi-e i-reu-reot-da.",
        pronunciationNote: "심각해지면서 → [심가캐지면서]",
        translation: "Seiring kian parahnya perubahan iklim, keseimbangan ekosistem pun sampai pada titik keruntuhan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk lampau yang benar dari kata kerja tak beraturan 르 pada 이르다 (mencapai) adalah...",
        options: ["이르렀다", "일렀다", "이르었다"],
        correctIndex: 0,
        explanation:
          "이르다 ('mencapai') termasuk tak beraturan 러 sehingga berubah menjadi 이르렀다 (berbeda dari 이르다 'cepat/pagi' yang menjadi 일렀다).",
      },
      {
        question: "Nuansa utama pola -기에 이르다 dalam teks berita TOPIK 6 adalah...",
        options: [
          "Keadaan yang memuncak hingga mencapai hasil ekstrem setelah proses panjang",
          "Permintaan tolong yang sangat sopan",
          "Harapan ringan untuk masa depan",
        ],
        correctIndex: 0,
        explanation:
          "-기에 이르다 menggambarkan titik klimaks atau eskalasi akhir dari rangkaian kejadian sebelumnya.",
      },
    ],
  },

  // =========================================================================
  // EPS-TOPIK CBT (Tambahan 5 poin -> total 6 bersama 1 poin eksisting)
  // =========================================================================
  {
    levelCode: "EPS_TOPIK_CBT",
    slug: "ko-eps-a-eo-ya-doeda",
    order: 70,
    pattern: "Kata Kerja + -아/어야 되다 / 하다",
    title: "Kewajiban & Prosedur Wajib K3 ('Harus / Wajib ...')",
    summary:
      "Menyatakan keharusan, aturan perusahaan, atau prosedur keselamatan kerja yang wajib dipatuhi pekerja. Ikuti aturan harmonisasi vokal yang sama dengan -아/어요 (ㅏ/ㅗ → -아야, lainnya → -어야, 하다 → 해야). Dalam pengumuman formal pabrik dan soal ujian EPS-TOPIK, bentuk -아/어야 합니다 sangat dominan.",
    honorificsJson: {
      banmal: "안전모를 꼭 써야 돼 / 해 (Harus selalu pakai helm pengaman)",
      haeyoche: "안전모를 꼭 써야 돼요 / 해요 (Harus selalu memakai helm pengaman)",
      hasipsioche: "안전모를 반드시 써야 됩니다 / 합니다 (Wajib selalu mengenakan helm pengaman)",
    },
    examplesJson: [
      {
        native: "작업장에 들어갈 때는 반드시 안전화를 신어야 합니다.",
        reading: "ja-geop-jang-e deu-reo-gal ttae-neun ban-deu-si an-jeon-hwa-reul si-neo-ya ham-ni-da.",
        pronunciationNote: "신어야 → [시너야]",
        translation: "Saat memasuki area kerja, wajib memakai sepatu pengaman.",
      },
      {
        native: "외국인 근로자는 입국 후 90일 이내에 외국인 등록을 해야 해요.",
        reading: "oe-gu-gin geul-lo-ja-neun ip-guk hu gu-si-bil i-nae-e oe-gu-gin deung-no-geul hae-ya hae-yo.",
        pronunciationNote: "등록을 → [등노글]",
        translation: "Pekerja asing harus melakukan registrasi orang asing dalam 90 hari setelah masuk Korea.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi prosedur K3: 기계를 수리하기 전에 전원을 ___ 합니다 (harus mematikan).",
        options: ["꺼야", "끄아야", "끄어야"],
        correctIndex: 0,
        explanation:
          "Vokal ㅡ pada 끄다 gugur saat bertemu -어야 sehingga menjadi 꺼야 → 전원을 꺼야 합니다.",
      },
      {
        question: "Bentuk kewajiban yang benar dari kata kerja 지키다 (mematuhi) adalah...",
        options: ["지켜야 합니다", "지키아야 합니다", "지키야 합니다"],
        correctIndex: 0,
        explanation:
          "지키- + -어야 menyatu menjadi 지켜야 → 안전 수칙을 지켜야 합니다 (harus mematuhi aturan K3).",
      },
    ],
  },
  {
    levelCode: "EPS_TOPIK_CBT",
    slug: "ko-eps-euseyo",
    order: 71,
    pattern: "Kata Kerja + -(으)세요",
    title: "Perintah Sopan & Instruksi Mandor ('Silakan / Tolong ...')",
    summary:
      "Digunakan untuk memberikan instruksi, saran, atau perintah kerja secara sopan—sangat sering muncul dalam soal listening instruksi mandor (반장님) pada EPS-TOPIK CBT. Pasang -세요 setelah vokal atau batchim ㄹ (ㄹ gugur, misal: 열다 → 여세요), dan -으세요 setelah konsonan selain ㄹ.",
    honorificsJson: {
      banmal: "공구 좀 정리해 (Rapikan perkakasnya ya)",
      haeyoche: "공구를 제자리에 정리하세요 (Silakan rapikan perkakas ke tempat semula)",
      hasipsioche: "공구를 제자리에 정리하십시오 (Harap rapikan perkakas ke tempatnya semula)",
    },
    examplesJson: [
      {
        native: "소음이 심하니까 귀마개를 꼭 착용하세요.",
        reading: "so-eu-mi sim-ha-ni-kka gwi-ma-gae-reul kkok cha-gyong-ha-se-yo.",
        pronunciationNote: "착용하세요 → [차굥하세요]",
        translation: "Karena kebisingannya parah, pastikan selalu memakai penyumbat telinga.",
      },
      {
        native: "작업이 끝나면 창문을 닫고 전원을 끄세요.",
        reading: "ja-geo-bi kkeut-na-myeon chang-mu-neul dat-ko jeon-wo-neul kkeu-se-yo.",
        pronunciationNote: "끝나면 → [끈나면]",
        translation: "Setelah pekerjaan selesai, tutuplah jendela dan matikan aliran listrik.",
      },
    ],
    quickChecksJson: [
      {
        question: "Bentuk instruksi sopan -(으)세요 dari kata kerja 만들다 (membuat) adalah...",
        options: ["만들으세요", "만드세요", "만들세요"],
        correctIndex: 1,
        explanation:
          "Pada akar kata berakhiran batchim ㄹ, huruf ㄹ gugur sebelum -세요 → 만들다 menjadi 만드세요.",
      },
      {
        question: "Bentuk sopan dari kata kerja 앉다 (duduk) adalah...",
        options: ["앉세요", "앉으세요", "안세요"],
        correctIndex: 1,
        explanation:
          "앉- berakhir batchim ganda ㄵ (konsonan selain ㄹ), sehingga menerima -으세요 → 앉으세요 [안즈세요].",
      },
    ],
  },
  {
    levelCode: "EPS_TOPIK_CBT",
    slug: "ko-eps-a-eo-do-doeda",
    order: 72,
    pattern: "Kata Kerja + -아/어도 되다",
    title: "Meminta & Memberi Izin Kerja ('Boleh ... / Bolehkah ...?')",
    summary:
      "Kebalikan langsung dari larangan -(으)면 안 되다, pola ini dipakai untuk menanyakan izin kepada mandor atau memberikan izin melakukan sesuatu di tempat kerja dan asrama. Jika jawabannya 'boleh', gunakan 네, -아/어도 돼요/됩니다; jika menolak izin, gunakan 아니요, -(으)면 안 돼요/됩니다.",
    honorificsJson: {
      banmal: "여기 앉아도 돼? (Boleh duduk di sini?)",
      haeyoche: "잠시 쉬어도 돼요? (Bolehkah saya istirahat sebentar?)",
      hasipsioche: "작업을 마쳤으면 먼저 퇴근하셔도 됩니다 (Jika pekerjaan sudah selesai, Anda boleh pulang duluan)",
    },
    examplesJson: [
      {
        native: "반장님, 이 상자를 저쪽 창고로 옮겨도 돼요?",
        reading: "ban-jang-nim, i sang-ja-reul jeo-jjok chang-go-ro om-gyeo-do dwae-yo?",
        pronunciationNote: "옮겨도 → [옴겨도]",
        translation: "Pak Mandor, bolehkah saya memindahkan kotak ini ke gudang sebelah sana?",
      },
      {
        native: "점심시간에는 휴게실에서 편하게 쉬어도 됩니다.",
        reading: "jeom-sim-si-ga-ne-neun hyu-ge-si-re-seo pyeon-ha-ge swi-eo-do doem-ni-da.",
        translation: "Pada jam makan siang, Anda boleh beristirahat dengan nyaman di ruang istirahat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Cara sopan bertanya kepada mandor 'Bolehkah saya memakai alat ini?' adalah...",
        options: [
          "이 공구를 사용해도 돼요?",
          "이 공구를 사용하면 안 돼요?",
          "이 공구를 사용해야 돼요?",
        ],
        correctIndex: 0,
        explanation:
          "Meminta izin menggunakan pola -아/어도 돼요? → 사용해도 돼요? ('Bolehkah saya memakainya?').",
      },
      {
        question: "Jika seseorang bertanya '여기서 사진을 찍어도 돼요?' dan dilarang, jawaban yang tepat adalah...",
        options: [
          "아니요, 찍어도 됩니다.",
          "아니요, 찍으면 안 됩니다.",
          "네, 찍으면 안 됩니다.",
        ],
        correctIndex: 1,
        explanation:
          "Menolak izin dari pertanyaan -아/어도 돼요? memakai 아니요, -(으)면 안 됩니다.",
      },
    ],
  },
  {
    levelCode: "EPS_TOPIK_CBT",
    slug: "ko-eps-euryeomyeon",
    order: 73,
    pattern: "Kata Kerja + -(으)려면",
    title: "Syarat Mencapai Tujuan ('Jika Ingin / Kalau Mau ...')",
    summary:
      "Bentuk ringkas dari -(으)려고 하면 yang menyatakan syarat atau langkah yang harus dilakukan agar tujuan di klausa depan tercapai. Pasang -려면 setelah vokal atau batchim ㄹ (huruf ㄹ tetap dipertahankan, misal: 만들다 → 만들려면), dan pasang -으려면 setelah konsonan selain ㄹ (misal: 먹다 → 먹으려면). Sangat sering muncul bersama -아/어야 합니다 pada teks prosedur dan ujian EPS-TOPIK.",
    honorificsJson: {
      banmal: "일찍 도착하려면 지금 출발해 (Kalau mau tiba cepat, berangkat sekarang)",
      haeyoche: "월급을 받으려면 통장을 만들어야 해요 (Jika ingin menerima gaji, harus membuat rekening)",
      hasipsioche: "기계를 안전하게 사용하려면 먼저 설명서를 읽어야 합니다 (Jika ingin memakai mesin dengan aman, harus membaca buku panduan dulu)",
    },
    examplesJson: [
      {
        native: "인도네시아로 송금하려면 여권과 외국인등록증이 필요합니다.",
        reading: "in-do-ne-si-a-ro song-geum-ha-ryeo-myeon yeo-gwon-gwa oe-gu-gin-deung-nok-jeung-i pi-ryo-ham-ni-da.",
        pronunciationNote: "필요합니다 → [피료함니다]",
        translation: "Jika ingin mengirim uang ke Indonesia, diperlukan paspor dan kartu ARC.",
      },
      {
        native: "지게차를 운전하려면 반드시 자격증을 따야 합니다.",
        reading: "ji-ge-cha-reul un-jeon-ha-ryeo-myeon ban-deu-si ja-gyeok-jeung-eul tta-ya ham-ni-da.",
        pronunciationNote: "자격증을 → [자격쯩을]",
        translation: "Jika ingin mengoperasikan forklift, wajib memiliki lisensi/sertifikat terlebih dahulu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat prosedur: 외국인등록증을 ___ 출입국관리사무소에 가야 합니다 (jika ingin membuat).",
        options: ["만들려면", "만드려면", "만들으려면"],
        correctIndex: 0,
        explanation:
          "Akar kata berakhiran batchim ㄹ seperti 만들다 mempertahankan ㄹ dan disambung -려면 → 만들려면.",
      },
      {
        question: "Bentuk -(으)려면 dari kata kerja 받다 (menerima) adalah...",
        options: ["받려면", "받으려면", "바으려면"],
        correctIndex: 1,
        explanation:
          "받- berakhir konsonan ㄷ (bukan ㄹ), sehingga menerima -으려면 → 받으려면.",
      },
    ],
  },
  {
    levelCode: "EPS_TOPIK_CBT",
    slug: "ko-eps-ji-malda",
    order: 74,
    pattern: "Kata Kerja + -지 말다 (-지 마세요)",
    title: "Larangan Langsung & Peringatan Bahaya ('Jangan ...')",
    summary:
      "Digunakan untuk melarang lawan bicara secara langsung ('Jangan ...!') atau mengajak untuk tidak melakukan sesuatu (-지 맙시다). Dalam situasi darurat pabrik dan rambu keselamatan EPS-TOPIK, bentuk sopan -지 마세요 (atau sangat formal -지 마십시오) adalah pola yang paling sering terdengar. Pola ini hanya menempel pada kata kerja, bukan kata sifat.",
    honorificsJson: {
      banmal: "뜨거우니까 만지지 마 (Panas, jangan disentuh!)",
      haeyoche: "위험하니까 기계에 손을 대지 마세요 (Berbahaya, jangan menyentuh mesin)",
      hasipsioche: "작업 중에는 장난치지 마십시오 (Selama bekerja, jangan bercanda)",
    },
    examplesJson: [
      {
        native: "불이 났을 때는 당황하지 말고 119에 신고하세요.",
        reading: "bu-ri nat-seul ttae-neun dang-hwang-ha-ji mal-go il-il-gu-e sin-go-ha-se-yo.",
        pronunciationNote: "났을 → [나쓸]",
        translation: "Saat terjadi kebakaran, jangan panik dan segera lapor ke 119.",
      },
      {
        native: "바닥이 미끄러우니까 작업장에서 뛰지 마세요.",
        reading: "ba-da-gi mi-kkeu-reo-u-ni-kka ja-geop-jang-e-seo ttwi-ji ma-se-yo.",
        translation: "Karena lantai licin, jangan berlari di area kerja.",
      },
    ],
    quickChecksJson: [
      {
        question: "Terjemahan yang tepat untuk peringatan 'Jangan merokok di gudang!' adalah...",
        options: [
          "창고에서 담배를 피우지 마세요.",
          "창고에서 담배를 안 피우세요.",
          "창고에서 담배를 못 피우세요.",
        ],
        correctIndex: 0,
        explanation:
          "Kalimat larangan perintah dalam bahasa Korea wajib menggunakan -지 마세요 (tidak boleh memakai 안/못 + -세요).",
      },
      {
        question: "Bentuk sambungan 'Jangan A, melainkan B' (seperti 'Jangan panik, laporlah') menggunakan...",
        options: ["-지 말고", "-지 마고", "-지 말아서"],
        correctIndex: 0,
        explanation:
          "Ketika disambungkan dengan klausa berikutnya ('jangan ..., melainkan ...'), -지 말다 berubah menjadi -지 말고.",
      },
    ],
  },
];
