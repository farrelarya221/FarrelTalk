import type { GrammarSeedItem } from "./types";

export const EN_GRAMMAR_EXT: GrammarSeedItem[] = [
  // ===========================================================================
  // CEFR_A1 (tambahan 2 -> total 6)
  // ===========================================================================
  {
    levelCode: "CEFR_A1",
    slug: "en-a1-prepositions-time-place",
    order: 15,
    pattern: "at (jam / titik tepat) | on (hari / tanggal / permukaan) | in (bulan / tahun / ruang tertutup)",
    title: "Preposisi Waktu & Tempat (at, on, in)",
    summary:
      "Dalam bahasa Inggris, preposisi 'at', 'on', dan 'in' mengikuti prinsip dari yang paling spesifik hingga paling luas. Gunakan 'at' untuk jam dan titik lokasi pasti (at 7 p.m., at the bus stop), 'on' untuk hari, tanggal, serta permukaan (on Monday, on the table), dan 'in' untuk bulan, tahun, musim, kota, atau ruang tertutup (in July, in Jakarta). Penutur bahasa Indonesia sering menyamakan semuanya dengan 'di/pada', jadi selalu cek apakah acuannya jam, hari, atau periode luas.",
    examplesJson: [
      {
        native: "The webinar starts at 9:00 a.m. on Friday in October.",
        reading: "/ðə ˈwebɪnɑːr stɑːrts æt naɪn eɪ em ɑːn ˈfraɪdeɪ ɪn ɑːkˈtoʊbər/",
        translation: "Webinar tersebut dimulai pada pukul 9 pagi hari Jumat di bulan Oktober.",
      },
      {
        native: "Your passport is on the desk in the living room, right next to the keys.",
        reading: "/jʊr ˈpæspɔːrt ɪz ɑːn ðə desk ɪn ðə ˈlɪvɪŋ ruːm/",
        translation: "Paspor kamu ada di atas meja di ruang tamu, tepat di samping kunci.",
      },
      {
        native: "Let's meet at the station entrance before the train arrives.",
        reading: "/lets miːt æt ðə ˈsteɪʃn ˈentrəns bɪˈfɔːr ðə treɪn əˈraɪvz/",
        translation: "Mari bertemu di pintu masuk stasiun sebelum keretanya tiba.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 'Our English club meets ___ Saturday mornings ___ 10 a.m.'",
        options: ["on / at", "in / on", "at / in"],
        correctIndex: 0,
        explanation: "Hari dalam seminggu ('Saturday mornings') memakai 'on', sedangkan jam tepat ('10 a.m.') memakai 'at'.",
      },
      {
        question: "Pilih kalimat dengan preposisi tempat yang tepat:",
        options: [
          "She lives at Bandung on Indonesia.",
          "She lives in Bandung, and her office is on Sudirman Street.",
          "She lives on Bandung at the third floor.",
        ],
        correctIndex: 1,
        explanation: "Kota memakai 'in' ('in Bandung'), sedangkan nama jalan tanpa nomor gedung memakai 'on' ('on Sudirman Street').",
      },
    ],
  },
  {
    levelCode: "CEFR_A1",
    slug: "en-a1-there-is-are-quantifiers",
    order: 16,
    pattern: "There is + Singular/Uncountable | There are + Plural | some / any / much / many",
    title: "There is / There are & Quantifiers Dasar (some, any, much, many)",
    summary:
      "Gunakan 'There is' untuk menyatakan keberadaan satu benda atau benda uncountable, dan 'There are' untuk benda jamak (plural). Untuk jumlah tidak pasti, 'some' umumnya dipakai di kalimat positif dan tawaran sopan, sedangkan 'any' dipakai di kalimat negatif dan pertanyaan. Bedakan pula 'many' untuk kata benda yang bisa dihitung jamak (many emails) dengan 'much' untuk kata benda yang tidak bisa dihitung (much time).",
    examplesJson: [
      {
        native: "There is some coffee in the kitchen, and there are three mugs on the shelf.",
        reading: "/ðer ɪz sʌm ˈkɔːfi ɪn ðə ˈkɪtʃɪn ænd ðer ɑːr θriː mʌɡz ɑːn ðə ʃelf/",
        translation: "Ada sedikit kopi di dapur, dan ada tiga cangkir di rak.",
      },
      {
        native: "Are there any pharmacies open near the hotel tonight?",
        reading: "/ɑːr ðer ˈeni ˈfɑːrməsiz ˈoʊpən nɪr ðə hoʊˈtel təˈnaɪt/",
        translation: "Apakah ada apotek yang buka di dekat hotel malam ini?",
      },
      {
        native: "We don't have much time, so we cannot visit many museums today.",
        reading: "/wiː doʊnt hæv mʌtʃ taɪm soʊ wiː ˈkænɑːt ˈvɪzɪt ˈmeni mjuˈziːəmz təˈdeɪ/",
        translation: "Kita tidak punya banyak waktu, jadi kita tidak bisa mengunjungi banyak museum hari ini.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: '___ several free seats in the back row.'",
        options: ["There is", "There are", "It has"],
        correctIndex: 1,
        explanation: "'Several free seats' berbentuk jamak, sehingga wajib menggunakan 'There are' (bukan 'It has').",
      },
      {
        question: "Lengkapi kalimat negatif berikut: 'I don't have ___ cash left, only a debit card.'",
        options: ["many", "some", "any"],
        correctIndex: 2,
        explanation: "Dalam kalimat negatif dengan kata benda uncountable ('cash'), gunakan 'any' ('don't have any cash').",
      },
    ],
  },

  // ===========================================================================
  // CEFR_A2 (tambahan 2 -> total 7)
  // ===========================================================================
  {
    levelCode: "CEFR_A2",
    slug: "en-a2-past-continuous",
    order: 17,
    pattern: "Subject + was / were + Verb-ing | while + Past Continuous vs when + Simple Past",
    title: "Past Continuous Tense & Pola When vs While",
    summary:
      "Past Continuous menyatakan aktivitas yang sedang berlangsung pada titik waktu tertentu di masa lalu atau menjadi latar belakang ketika kejadian singkat lain menyela. Gunakan 'was' untuk I/He/She/It dan 'were' untuk You/We/They diikuti Verb-ing. Secara umum, 'while' diikuti aksi panjang (Past Continuous), sedangkan 'when' sering diikuti aksi singkat yang memotong (Simple Past).",
    examplesJson: [
      {
        native: "I was reviewing my presentation slides when the power went out.",
        reading: "/aɪ wəz rɪˈvjuːɪŋ maɪ ˌpreznˈteɪʃn slaɪdz wen ðə ˈpaʊər went aʊt/",
        translation: "Saya sedang meninjau salindia presentasi saya ketika listrik padam.",
      },
      {
        native: "While they were waiting for the boarding call, they practiced their pitch.",
        reading: "/waɪl ðeɪ wɜːr ˈweɪtɪŋ fɔːr ðə ˈbɔːrdɪŋ kɔːl ðeɪ ˈpræktɪst ðer pɪtʃ/",
        translation: "Selagi mereka menunggu panggilan naik pesawat, mereka melatih presentasi singkatnya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 'At 8 p.m. last night, my teammates ___ dinner together.'",
        options: ["were having", "was having", "had been"],
        correctIndex: 0,
        explanation: "'My teammates' adalah subjek jamak (= they), sehingga Past Continuous-nya adalah 'were having'.",
      },
      {
        question: "Pilih pasangan klausa yang paling alami:",
        options: [
          "While the phone rang, I cooked soup.",
          "I was walking to the subway when I ran into my former professor.",
          "When I was walk to class, it was start to rain.",
        ],
        correctIndex: 1,
        explanation: "Aksi latar belakang menggunakan Past Continuous ('was walking') dan aksi singkat penyela memakai Simple Past ('ran into').",
      },
    ],
  },
  {
    levelCode: "CEFR_A2",
    slug: "en-a2-used-to-past-habits",
    order: 18,
    pattern: "Subject + used to + V1 | Negatif/Tanya: did / didn't + use to + V1",
    title: "Used To + V1 (Kebiasaan & Keadaan Masa Lalu)",
    summary:
      "Struktur 'used to + Verb-1' dipakai untuk menceritakan kebiasaan rutin atau keadaan di masa lalu yang sekarang sudah tidak berlaku lagi. Dalam kalimat negatif dan tanya, akhiran '-d' menghilang karena sudah ada 'did/didn't', menjadi 'didn't use to' dan 'Did ... use to?'. Jangan tertukar dengan 'be used to + V-ing/Noun' yang berarti 'sudah terbiasa dengan sesuatu'.",
    examplesJson: [
      {
        native: "I used to commute two hours every day before switching to remote work.",
        reading: "/aɪ juːst tuː kəˈmjuːt tuː ˈaʊərz ˈevri deɪ/",
        translation: "Saya dulu biasa pulang-pergi selama dua jam setiap hari sebelum beralih ke kerja jarak jauh.",
      },
      {
        native: "She didn't use to drink black coffee, but now she loves espresso.",
        reading: "/ʃiː ˈdɪdnt juːs tuː drɪŋk blæk ˈkɔːfi/",
        translation: "Ia dulu tidak biasa minum kopi hitam, tetapi sekarang ia menyukai espresso.",
      },
      {
        native: "Did you use to live near the campus during your undergraduate years?",
        reading: "/dɪd juː juːs tuː lɪv nɪr ðə ˈkæmpəs/",
        translation: "Apakah kamu dulu tinggal di dekat kampus semasa kuliah sarjana?",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk negatif yang benar secara tata bahasa:",
        options: [
          "He didn't used to enjoy public speaking.",
          "He didn't use to enjoy public speaking.",
          "He wasn't used to enjoy public speaking.",
        ],
        correctIndex: 1,
        explanation: "Setelah 'didn't', kata kerja kembali ke bentuk dasar tanpa '-d' ('didn't use to + V1').",
      },
      {
        question: "Kalimat mana yang menyatakan 'sudah terbiasa bekerja di tim internasional'?",
        options: [
          "She used to work in an international team.",
          "She is used to working in an international team.",
          "She use to working in an international team.",
        ],
        correctIndex: 1,
        explanation: "'Be used to + Verb-ing' menyatakan keadaan sudah terbiasa saat ini, berbeda dari 'used to + V1' (kebiasaan masa lalu).",
      },
    ],
  },

  // ===========================================================================
  // CEFR_B1 (tambahan 4 -> total 6)
  // ===========================================================================
  {
    levelCode: "CEFR_B1",
    slug: "en-b1-reported-speech",
    order: 19,
    pattern: "Subject + said (that) / told + Object (that) + Backshift Tense | asked if / wh- + S + V",
    title: "Reported Speech (Kalimat Tidak Langsung & Pergeseran Tense)",
    summary:
      "Reported Speech digunakan untuk menyampaikan kembali ucapan seseorang tanpa tanda kutip langsung. Jika kata kerja pelapornya lampau (said, told, asked), tense di dalam klausa mundur satu langkah (backshift): Present Simple → Past Simple, Present Perfect/Past Simple → Past Perfect, dan will → would. Untuk kalimat tanya tidak langsung, urutan katanya kembali menjadi kalimat berita (Subjek + Predikat) tanpa 'do/does/did'.",
    examplesJson: [
      {
        native: "The manager told us that the budget had been approved the day before.",
        reading: "/ðə ˈmænɪdʒər toʊld ʌs ðæt ðə ˈbʌdʒɪt hæd bɪn əˈpruːvd ðə deɪ bɪˈfɔːr/",
        translation: "Manajer memberi tahu kami bahwa anggaran telah disetujui sehari sebelumnya.",
      },
      {
        native: "She asked me whether I could join the client call on Thursday.",
        reading: "/ʃiː æskt miː ˈweðər aɪ kʊd dʒɔɪn ðə ˈklaɪənt kɔːl ɑːn ˈθɜːrzdeɪ/",
        translation: "Ia bertanya kepada saya apakah saya bisa bergabung dalam panggilan klien pada hari Kamis.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah ke Reported Speech: Direct: 'I will send the report tomorrow,' he said.",
        options: [
          "He said that he will send the report tomorrow.",
          "He said that he would send the report the next day.",
          "He told that he would sent the report the next day.",
        ],
        correctIndex: 1,
        explanation: "'Will' bergeser menjadi 'would' dan 'tomorrow' berubah menjadi 'the next day'; 'told' juga wajib diikuti objek orang.",
      },
      {
        question: "Pilih kalimat tanya tidak langsung yang benar dari 'Where does the seminar take place?'",
        options: [
          "He asked where did the seminar take place.",
          "He asked where does the seminar take place.",
          "He asked where the seminar took place.",
        ],
        correctIndex: 2,
        explanation: "Dalam reported question, tidak memakai inversi/do-support: susunannya adalah wh-word + Subjek + Kata Kerja backshift ('where the seminar took place').",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "en-b1-gerund-vs-infinitive",
    order: 20,
    pattern: "Verb + V-ing (enjoy, avoid, suggest, finish) vs Verb + to-V1 (decide, plan, promise, afford)",
    title: "Gerund (V-ing) vs To-Infinitive",
    summary:
      "Ketika dua kata kerja bertemu, kata kerja kedua berbentuk gerund (V-ing) atau to-infinitive tergantung kata kerja utamanya. Kata kerja seperti enjoy, avoid, mind, suggest, dan semua preposisi (interested in, look forward to) selalu diikuti V-ing, sedangkan decide, hope, manage, dan agree diikuti to-V1. Hati-hati pada kata kerja seperti stop, remember, dan try karena pilihan V-ing atau to-V1 mengubah makna kalimat secara signifikan.",
    examplesJson: [
      {
        native: "The committee suggested postponing the launch until after the audit.",
        reading: "/ðə kəˈmɪti səˈdʒestɪd poʊstˈpoʊnɪŋ ðə lɔːntʃ/",
        translation: "Komite menyarankan menunda peluncuran hingga setelah audit selesai.",
      },
      {
        native: "I stopped drinking soda last year, and yesterday I stopped to buy herbal tea.",
        reading: "/aɪ stɑːpt ˈdrɪŋkɪŋ ˈsoʊdə læst jɪr ænd ˈjestərdeɪ aɪ stɑːpt tuː baɪ ˈɜːrbl tiː/",
        translation: "Saya berhenti minum soda tahun lalu, dan kemarin saya berhenti sejenak untuk membeli teh herbal.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat: 'She managed ___ all the technical requirements ahead of the deadline.'",
        options: ["completing", "to complete", "complete"],
        correctIndex: 1,
        explanation: "Kata kerja 'manage' selalu diikuti to-infinitive ('managed to complete').",
      },
      {
        question: "Apa perbedaan makna 'remember locking the door' dan 'remember to lock the door'?",
        options: [
          "'locking' = ingat masa lalu sudah mengunci; 'to lock' = ingat kewajiban untuk mengunci nanti.",
          "'locking' = lupa mengunci; 'to lock' = sudah mengunci kemarin.",
          "Keduanya bermakna sama persis tanpa perbedaan.",
        ],
        correctIndex: 0,
        explanation: "'Remember + V-ing' merujuk pada memori peristiwa lampau, sedangkan 'remember + to-V1' berarti tidak lupa melakukan suatu tugas.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "en-b1-past-perfect",
    order: 21,
    pattern: "Subject + had + Verb-3 (sebelum kejadian lampau kedua: Simple Past)",
    title: "Past Perfect Tense (Urutan Dua Kejadian Lampau)",
    summary:
      "Past Perfect ('had + Verb-3') menandai kejadian yang sudah selesai LEBIH DAHULU sebelum kejadian lampau lainnya terjadi. Pola ini sangat berguna dalam bercerita, laporan insiden, dan wawancara kerja bersama penanda waktu seperti 'before', 'after', 'by the time', dan 'already'. Jika urutan peristiwa sudah jelas kronologisnya, Simple Past cukup, tetapi Past Perfect memperjelas hubungan sebab-akibat di masa lalu.",
    examplesJson: [
      {
        native: "By the time we reached the boarding gate, the flight had already departed.",
        reading: "/baɪ ðə taɪm wiː riːtʃt ðə ˈbɔːrdɪŋ ɡeɪt ðə flaɪt hæd ɔːlˈredi dɪˈpɑːrtɪd/",
        translation: "Saat kami tiba di gerbang keberangkatan, pesawatnya sudah telanjur berangkat.",
      },
      {
        native: "She felt confident in the interview because she had researched the company thoroughly.",
        reading: "/ʃiː felt ˈkɑːnfɪdənt ɪn ði ˈɪntərvjuː bɪˈkɔːz ʃiː hæd rɪˈsɜːrtʃt ðə ˈkʌmpəni ˈθɜːroʊli/",
        translation: "Ia merasa percaya diri dalam wawancara karena sebelumnya ia telah meriset perusahaan itu secara mendalam.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 'When the auditor arrived, the finance team ___ all the receipts.'",
        options: ["has organized", "had organized", "was organize"],
        correctIndex: 1,
        explanation: "Aksi merapikan kuitansi selesai sebelum auditor tiba ('arrived'), sehingga memakai Past Perfect ('had organized').",
      },
      {
        question: "Dari kalimat 'After he had signed the lease, he moved to Seattle', kejadian mana yang terjadi lebih dulu?",
        options: [
          "Ia pindah ke Seattle lebih dulu.",
          "Keduanya terjadi bersamaan di masa sekarang.",
          "Ia menandatangani kontrak sewa lebih dulu.",
        ],
        correctIndex: 2,
        explanation: "Klausa dengan Past Perfect ('had signed') selalu menunjukkan peristiwa yang terjadi lebih awal di masa lalu.",
      },
    ],
  },
  {
    levelCode: "CEFR_B1",
    slug: "en-b1-modals-of-deduction",
    order: 22,
    pattern: "must / might / could / can't + V1 (kini) | + have + V3 (lampau)",
    title: "Modals of Deduction (Menyimpulkan Kemungkinan Kini & Lampau)",
    summary:
      "Selain menyatakan kewajiban atau izin, modal verbs dipakai untuk menarik kesimpulan logis berdasarkan bukti. Gunakan 'must' jika Anda hampir 100% yakin benar, 'might/may/could' untuk kemungkinan 30–70%, dan 'can't' jika yakin mustahil (bukan 'mustn't'). Untuk menyimpulkan kejadian di masa lalu, tambahkan 'have + Verb-3' setelah modal tersebut.",
    examplesJson: [
      {
        native: "The lights are still on in the lab, so Dr. Patel must be working late.",
        reading: "/ðə laɪts ɑːr stɪl ɑːn ɪn ðə læb soʊ ˈdɑːktər pəˈtel mʌst biː ˈwɜːrkɪŋ leɪt/",
        translation: "Lampu laboratorium masih menyala, jadi Dr. Patel pasti sedang bekerja lembur.",
      },
      {
        native: "He can't have forgotten the meeting—he confirmed it ten minutes ago.",
        reading: "/hiː kænt hæv fərˈɡɑːtn ðə ˈmiːtɪŋ/",
        translation: "Mustahil ia melupakan rapat itu—ia baru saja mengonfirmasinya sepuluh menit lalu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Rekan Anda baru saja menelepon dari Tokyo. Pilih kesimpulan yang tepat: 'That ___ be him at the Jakarta office door.'",
        options: ["mustn't", "can't", "shouldn't"],
        correctIndex: 1,
        explanation: "Untuk deduksi negatif ('mustahil/tidak mungkin'), bahasa Inggris memakai 'can't', bukan 'mustn't'.",
      },
      {
        question: "Jalanan basah kuyup pagi ini padahal sekarang cerah: 'It ___ heavily overnight.'",
        options: ["must have rained", "must rain", "can't have rained"],
        correctIndex: 0,
        explanation: "Kesimpulan kuat tentang kejadian lampau berdasarkan bukti masa kini menggunakan 'must have + Verb-3'.",
      },
    ],
  },

  // ===========================================================================
  // CEFR_B2 (tambahan 5 -> total 7)
  // ===========================================================================
  {
    levelCode: "CEFR_B2",
    slug: "en-b2-mixed-conditionals",
    order: 23,
    pattern: "If + Past Perfect (had V3), S + would + V1 (dampak kini) | If + Past Simple, S + would have + V3",
    title: "Mixed Conditionals (Pengandaian Lintas Waktu Masa Lalu & Masa Kini)",
    summary:
      "Mixed Conditionals menggabungkan dua kerangka waktu yang berbeda dalam satu kalimat pengandaian. Pola paling umum menghubungkan kondisi masa lalu yang tak terjadi (If + had V3) dengan dampaknya pada masa sekarang (would + V1 + now). Sebaliknya, Anda juga dapat menghubungkan kondisi permanen/sifat masa kini (If + Past Simple) dengan akibat yang mungkin terjadi di masa lalu (would have + V3).",
    examplesJson: [
      {
        native: "If I had accepted the scholarship in 2021, I would be living in Melbourne right now.",
        reading: "/ɪf aɪ hæd əkˈseptɪd ðə ˈskɑːlərʃɪp ɪn 2021 aɪ wʊd biː ˈlɪvɪŋ ɪn ˈmelbərn raɪt naʊ/",
        translation: "Seandainya saya menerima beasiswa itu pada 2021, sekarang saya pasti sedang tinggal di Melbourne.",
      },
      {
        native: "If she weren't so fluent in Japanese, she wouldn't have won the Tokyo account last year.",
        reading: "/ɪf ʃiː wɜːrnt soʊ ˈfluːənt ɪn ˌdʒæpəˈniːz ʃiː ˈwʊdnt hæv wʌn ðə ˈtoʊkioʊ əˈkaʊnt/",
        translation: "Andai ia tidak sefasih itu berbahasa Jepang (sifat umum), ia tidak akan memenangkan klien Tokyo tahun lalu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 'If we had backed up the server yesterday, we ___ all this trouble today.'",
        options: ["wouldn't face", "wouldn't have faced", "won't face"],
        correctIndex: 0,
        explanation: "Kondisi lampau ('had backed up yesterday') berdampak pada masa kini ('today'), sehingga klausa hasil memakai 'wouldn't + V1'.",
      },
      {
        question: "Klausa mana yang melengkapi: 'If he were more organized, he ___ his passport before the flight last night.'",
        options: ["wouldn't lose", "wouldn't have lost", "didn't lose"],
        correctIndex: 1,
        explanation: "Sifat umum ('If he were more organized') memengaruhi kejadian lampau ('last night'), sehingga memakai 'wouldn't have + V3'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "en-b2-wish-if-only",
    order: 24,
    pattern: "Wish / If only + Past Simple (kini) | + Past Perfect (penyesalan lalu) | + would + V1 (keluhan)",
    title: "Wish & If Only (Harapan, Pengandaian & Penyesalan)",
    summary:
      "Gunakan 'wish' atau 'if only' (lebih emosional) untuk menyatakan keinginan yang bertolak belakang dengan kenyataan. Pakai Past Simple (atau 'were' formal) untuk harapan masa kini, Past Perfect ('had + V3') untuk penyesalan masa lalu, dan 'would + V1' untuk mengeluhkan perilaku orang lain/situasi yang ingin berubah. Catatan penting: jangan pakai 'I wish I would...' untuk diri sendiri—gunakan 'could' sebagai gantinya.",
    examplesJson: [
      {
        native: "I wish I had more time to practice speaking with native tutors.",
        reading: "/aɪ wɪʃ aɪ hæd mɔːr taɪm tuː ˈpræktɪs ˈspiːkɪŋ/",
        translation: "Andai saja saya punya lebih banyak waktu untuk berlatih berbicara dengan tutor penutur asli.",
      },
      {
        native: "If only we had checked the visa requirements a month earlier!",
        reading: "/ɪf ˈoʊnli wiː hæd tʃekt ðə ˈviːzə rɪˈkwaɪərmənts ə mʌnθ ˈɜːrliər/",
        translation: "Coba saja kita memeriksa syarat visa sebulan lebih awal!",
      },
      {
        native: "I wish my neighbor would stop playing loud music after midnight.",
        reading: "/aɪ wɪʃ maɪ ˈneɪbər wʊd stɑːp ˈpleɪɪŋ laʊd ˈmjuːzɪk/",
        translation: "Saya harap tetangga saya mau berhenti memutar musik keras lewat tengah malam.",
      },
    ],
    quickChecksJson: [
      {
        question: "Menyatakan penyesalan karena tidak belajar sebelum ujian kemarin: 'I wish I ___ harder for yesterday's exam.'",
        options: ["studied", "had studied", "would study"],
        correctIndex: 1,
        explanation: "Penyesalan atas kejadian masa lalu menggunakan 'wish + Past Perfect' ('had studied').",
      },
      {
        question: "Pilih kalimat yang benar untuk harapan kemampuan diri sendiri saat ini:",
        options: [
          "I wish I would speak three languages.",
          "I wish I can speak three languages.",
          "I wish I could speak three languages.",
        ],
        correctIndex: 2,
        explanation: "Untuk harapan tentang diri sendiri pada masa kini, gunakan 'could' (bentuk lampau dari 'can'), bukan 'would' atau 'can'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "en-b2-causative-have-get",
    order: 25,
    pattern: "have/get + Object + V3 (pasif) | have + Person + V1 | get + Person + to-V1 | make/let + Person + V1",
    title: "Causative Verbs (Have / Get Something Done, Make & Let)",
    summary:
      "Pola kausatif menunjukkan bahwa kita meminta, membayar, atau menyebabkan orang lain melakukan suatu pekerjaan. Struktur pasif 'have/get + benda + Verb-3' berarti menyuruh pihak lain mengerjakan sesuatu (misalnya memperbaiki laptop atau menerjemahkan dokumen). Untuk kausatif aktif, perhatikan perbedaannya: 'have/make/let + orang + V1 (tanpa to)', sedangkan 'get + orang + to-V1'.",
    examplesJson: [
      {
        native: "We had our academic transcripts translated by a sworn translator.",
        reading: "/wiː hæd ˈaʊər ˌækəˈdemɪk ˈtrænskrɪpts trænsˈleɪtɪd/",
        translation: "Kami menerjemahkan transkrip akademik kami melalui penerjemah tersumpah.",
      },
      {
        native: "She finally got the vendor to lower the shipping fee by fifteen percent.",
        reading: "/ʃiː ˈfaɪnəli ɡɑːt ðə ˈvendər tuː ˈloʊər ðə ˈʃɪpɪŋ fiː/",
        translation: "Ia akhirnya berhasil membujuk vendor untuk menurunkan biaya pengiriman sebesar lima belas persen.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kausatif pasif: 'I need to get my laptop screen ___ before the conference.'",
        options: ["repair", "repairing", "repaired"],
        correctIndex: 2,
        explanation: "Struktur 'get + benda (my laptop screen) + Verb-3' menandakan benda itu diperbaiki oleh teknisi ('repaired').",
      },
      {
        question: "Lengkapi: 'The strict supervisor made the interns ___ the entire spreadsheet.'",
        options: ["recheck", "to recheck", "rechecked"],
        correctIndex: 0,
        explanation: "'Make + orang' diikuti bare infinitive (Verb-1 tanpa 'to'): 'made the interns recheck'.",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "en-b2-future-continuous-perfect",
    order: 26,
    pattern: "Future Continuous: will be + V-ing | Future Perfect: will have + V3 (by + waktu)",
    title: "Future Continuous & Future Perfect (Jadwal & Target Masa Depan)",
    summary:
      "Future Continuous ('will be + V-ing') menggambarkan aktivitas yang akan sedang berlangsung pada titik waktu tertentu di masa depan, atau menanyakan rencana orang lain secara sopan. Future Perfect ('will have + V3') menyatakan pencapaian atau pekerjaan yang akan sudah rampung SEBELUM batas waktu masa depan tertentu, biasanya ditandai frasa 'by next week', 'by 2030', atau 'by the time'.",
    examplesJson: [
      {
        native: "This time tomorrow, we will be presenting our quarterly results to the board.",
        reading: "/ðɪs taɪm təˈmɑːroʊ wiː wɪl biː prɪˈzentɪŋ ˈaʊər ˈkwɔːrtərli rɪˈzʌlts/",
        translation: "Jam segini besok, kami akan sedang mempresentasikan hasil kuartalan kepada direksi.",
      },
      {
        native: "By the end of December, the team will have migrated all legacy databases.",
        reading: "/baɪ ði end əv dɪˈsembər ðə tiːm wɪl hæv ˈmaɪɡreɪtɪd ɔːl ˈleɡəsi ˈdeɪtəbeɪsɪz/",
        translation: "Pada akhir Desember nanti, tim akan sudah memigrasikan seluruh basis data lama.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi: 'Don't call me at 3 p.m.—I ___ a mock TOEFL speaking test.'",
        options: ["will be taking", "will have taken", "take"],
        correctIndex: 0,
        explanation: "Aktivitas yang akan sedang berlangsung tepat pada pukul 3 sore memakai Future Continuous ('will be taking').",
      },
      {
        question: "Lengkapi: 'By the time you land in London, I ___ the hotel check-in.'",
        options: ["will be finish", "will have completed", "am completing"],
        correctIndex: 1,
        explanation: "'By the time + Present Simple' untuk masa depan berpasangan dengan Future Perfect ('will have completed').",
      },
    ],
  },
  {
    levelCode: "CEFR_B2",
    slug: "en-b2-impersonal-passive",
    order: 27,
    pattern: "It is said / believed / estimated that + Clause | Subject + is/are said / expected + to V1 / to have V3",
    title: "Impersonal Passive Reporting (Kalimat Pasif Berita & Akademik)",
    summary:
      "Dalam berita internasional, laporan riset, dan esai akademik, kita sering melaporkan opini umum atau temuan secara objektif tanpa menyebut narasumber spesifik. Ada dua pola setara: pola 'It is + V3 + that...' dan pola personal 'Subjek + is/are + V3 + to-infinitive'. Jika peristiwa yang dilaporkan terjadi di masa lalu, gunakan perfect infinitive 'to have + Verb-3'.",
    examplesJson: [
      {
        native: "It is widely believed that early bilingualism enhances cognitive flexibility.",
        reading: "/ɪt ɪz ˈwaɪdli bɪˈliːvd ðæt ˈɜːrli baɪˈlɪŋɡwəlɪzəm ɪnˈhænsɪz ˈkɑːɡnətɪv ˌfleksəˈbɪləti/",
        translation: "Dipercaya secara luas bahwa kedwibahasaan dini meningkatkan fleksibilitas kognitif.",
      },
      {
        native: "The ancient harbor is thought to have served as a major spice trading hub.",
        reading: "/ði ˈeɪnʃənt ˈhɑːrbər ɪz θɔːt tuː hæv sɜːrvd æz ə ˈmeɪdʒər spaɪs ˈtreɪdɪŋ hʌb/",
        translation: "Pelabuhan kuno itu diperkirakan pernah berfungsi sebagai pusat perdagangan rempah utama.",
      },
    ],
    quickChecksJson: [
      {
        question: "Ubah ke pola personal passive: 'It is expected that inflation will stabilize next quarter.'",
        options: [
          "Inflation is expected to stabilize next quarter.",
          "Inflation is expected that stabilizes next quarter.",
          "Inflation expected to be stabilize next quarter.",
        ],
        correctIndex: 0,
        explanation: "Pola personal passive memakai 'Subject + is expected + to-V1' ('Inflation is expected to stabilize').",
      },
      {
        question: "Lengkapi untuk kejadian lampau: 'The manuscript is believed ___ in the fourteenth century.'",
        options: ["to write", "to have been written", "having written"],
        correctIndex: 1,
        explanation: "Karena naskah itu 'ditulis' (pasif) di masa lalu (abad ke-14), gunakan passive perfect infinitive 'to have been written'.",
      },
    ],
  },

  // ===========================================================================
  // CEFR_C1 (tambahan 5 -> total 5)
  // ===========================================================================
  {
    levelCode: "CEFR_C1",
    slug: "en-c1-negative-inversion",
    order: 28,
    pattern: "Negative/Restrictive Adverbial (Never, Seldom, Rarely, Not only, Little, Only after...) + Auxiliary + Subject + Main Verb",
    title: "Negative & Restrictive Inversion (Inversi Formal untuk Penekanan)",
    summary:
      "Ketika kata atau frasa keterangan bermakna negatif atau membatasi (Never, Rarely, Seldom, Not only, Little, Under no circumstances, No sooner...than) diletakkan di awal kalimat untuk penekanan dramatis atau akademik, urutan kata kerja dan subjek wajib dibalik seperti kalimat tanya. Gunakan kata bantu yang sesuai (do/does/did, have/has/had, modal, atau be) sebelum subjek. Untuk pola 'Only after / Only when / Not until + klausa', inversi terjadi pada klausa UTAMA, bukan pada klausa anak.",
    examplesJson: [
      {
        native: "Rarely have researchers observed such rapid coral recovery after a bleaching event.",
        reading: "/ˈrerli hæv rɪˈsɜːrtʃərz əbˈzɜːrvd sʌtʃ ˈræpɪd ˈkɔːrəl rɪˈkʌvəri/",
        translation: "Jarang sekali para peneliti mengamati pemulihan karang secepat itu setelah peristiwa pemutihan.",
      },
      {
        native: "Not only did the reform reduce administrative delays, but it also improved transparency.",
        reading: "/nɑːt ˈoʊnli dɪd ðə rɪˈfɔːrm rɪˈduːs ədˈmɪnɪstreɪtɪv dɪˈleɪz/",
        translation: "Reformasi tersebut tidak hanya mengurangi keterlambatan administratif, tetapi juga meningkatkan transparansi.",
      },
      {
        native: "Only after the audit was published did the board acknowledge the accounting error.",
        reading: "/ˈoʊnli ˈæftər ði ˈɔːdɪt wəz ˈpʌblɪʃt dɪd ðə bɔːrd əkˈnɑːlɪdʒ ði əˈkaʊntɪŋ ˈerər/",
        translation: "Baru setelah audit diterbitkan, dewan direksi mengakui kesalahan akuntansi tersebut.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat inversi formal: 'Under no circumstances ___ confidential patient data on public servers.'",
        options: [
          "staff should store",
          "should staff store",
          "do staff should store",
        ],
        correctIndex: 1,
        explanation: "Setelah frasa negatif di awal kalimat ('Under no circumstances'), modal 'should' diletakkan sebelum subjek ('should staff store').",
      },
      {
        question: "Pilih struktur inversi yang benar dengan 'No sooner... than':",
        options: [
          "No sooner had the keynote ended than the audience began asking sharp questions.",
          "No sooner the keynote had ended than the audience began asking sharp questions.",
          "No sooner had the keynote ended when the audience began asking sharp questions.",
        ],
        correctIndex: 0,
        explanation: "'No sooner' wajib diikuti inversi ('had the keynote ended') dan berpasangan dengan 'than' (bukan 'when').",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "en-c1-cleft-sentences",
    order: 29,
    pattern: "It is/was + [Fokus] + that/who + ... | What + S + V + is/was + [Fokus] | All (that) + S + V + is/was...",
    title: "Cleft Sentences (It-Cleft & Wh-Cleft untuk Fokus Argumen)",
    summary:
      "Cleft sentences memecah satu kalimat menjadi dua klausa untuk menyorot bagian informasi yang paling penting atau mengoreksi kesalahpahaman. Pola It-cleft ('It was X that...') menonjolkan subjek, objek, waktu, atau alasan, sedangkan Wh-cleft ('What + S + V + is...') sangat efektif dalam presentasi, debat, dan esai kritis untuk mengarahkan perhatian pembaca pada poin utama. Pada Wh-cleft yang menyorot tindakan, 'to' sebelum kata kerja dasar boleh dipertahankan atau dihilangkan ('What we need to do is (to) revise...').",
    examplesJson: [
      {
        native: "It was the lack of cold-chain logistics, rather than vaccine supply, that slowed rural distribution.",
        reading: "/ɪt wəz ðə læk əv koʊld tʃeɪn ləˈdʒɪstɪks ðæt sloʊd ˈrʊrəl ˌdɪstrɪˈbjuːʃn/",
        translation: "Kurangnya logistik rantai dinginlah—bukan pasokan vaksin—yang memperlambat distribusi di pedesaan.",
      },
      {
        native: "What makes this longitudinal study compelling is its twenty-year sample across twelve countries.",
        reading: "/wʌt meɪks ðɪs ˌlɑːndʒəˈtuːdənl ˈstʌdi kəmˈpelɪŋ ɪz ɪts ˈtwenti jɪr ˈsæmpl/",
        translation: "Hal yang membuat studi longitudinal ini meyakinkan adalah sampel dua puluh tahunnya di dua belas negara.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat It-cleft yang tepat untuk menekankan WAKTU terjadinya perubahan kebijakan:",
        options: [
          "It was in 2019 when the ministry overhauled the curriculum.",
          "It was in 2019 that the ministry overhauled the curriculum.",
          "What was in 2019 that the ministry overhauled the curriculum.",
        ],
        correctIndex: 1,
        explanation: "Dalam bahasa Inggris formal/akademik, It-cleft menggunakan 'that' (bukan 'when') untuk menghubungkan keterangan waktu yang disorot.",
      },
      {
        question: "Lengkapi Wh-cleft berikut: 'What the startup desperately needs right now ___ steady institutional backing.'",
        options: ["are", "is", "were"],
        correctIndex: 1,
        explanation: "Klausa 'What the startup desperately needs right now' diperlakukan sebagai subjek tunggal diikuti frasa tunggal ('steady institutional backing'), sehingga memakai 'is'.",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "en-c1-participle-clauses",
    order: 30,
    pattern: "V-ing (aktif bersamaan) | V3 (pasif) | Having + V3 (aktif lebih dulu) | Having been + V3 (pasif lebih dulu)",
    title: "Participle Clauses (Klausa Partisipel untuk Kalimat Ringkas)",
    summary:
      "Participle clauses memadatkan klausa keterangan waktu, sebab-akibat, atau syarat menjadi frasa ringkas yang sangat lazim dalam tulisan C1/akademik. Gunakan Present Participle (V-ing) untuk makna aktif, Past Participle (V3) untuk makna pasif, dan Perfect Participle ('Having + V3' / 'Having been + V3') jika aksi tersebut rampung sebelum aksi utama. Aturan emas: subjek yang melakukan aksi di participle clause WAJIB sama dengan subjek klausa utama agar tidak terjadi dangling participle.",
    examplesJson: [
      {
        native: "Having analyzed three decades of satellite imagery, the glaciologists revised their melt projections.",
        reading: "/ˈhævɪŋ ˈænəlaɪzd θriː ˈdekeɪdz əv ˈsætəlaɪt ˈɪmɪdʒri/",
        translation: "Setelah menganalisis citra satelit selama tiga dekade, para ahli glasiologi merevisi proyeksi pencairan mereka.",
      },
      {
        native: "Designed to withstand coastal typhoons, the suspension bridge opened ahead of schedule.",
        reading: "/dɪˈzaɪnd tuː wɪðˈstænd ˈkoʊstl taɪˈfuːnz ðə səˈspenʃn brɪdʒ ˈoʊpənd/",
        translation: "Dirancang untuk menahan topan pesisir, jembatan gantung tersebut dibuka lebih cepat dari jadwal.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat yang BEBAS dari kesalahan dangling participle (subjek cocok):",
        options: [
          "Walking through the museum gallery, the Renaissance paintings amazed us.",
          "Walking through the museum gallery, we were amazed by the Renaissance paintings.",
          "Having finished the report, the printer suddenly jammed.",
        ],
        correctIndex: 1,
        explanation: "Yang berjalan melewati galeri adalah 'we', bukan lukisan ('the Renaissance paintings') maupun mesin cetak ('the printer').",
      },
      {
        question: "Lengkapi dengan perfect participle pasif: '___ twice by peer reviewers, the paper was finally accepted for publication.'",
        options: ["Having revised", "Revising", "Having been revised"],
        correctIndex: 2,
        explanation: "Makalah itu 'telah direvisi' (pasif dan selesai lebih dahulu sebelum diterima), sehingga memakai 'Having been revised'.",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "en-c1-conditional-inversion",
    order: 31,
    pattern: "Should + S + V1 (Tipe 1) | Were + S + (to V1) (Tipe 2) | Had + S + V3 (Tipe 3) — tanpa 'If'",
    title: "Inverted Conditionals Formal (Should, Were, Had tanpa 'If')",
    summary:
      "Dalam korespondensi bisnis formal, kontrak hukum, dan tulisan akademik C1, kata 'if' pada kalimat pengandaian sering dihilangkan dan diganti dengan inversi kata bantu di awal kalimat. Gunakan 'Should + S + V1' untuk kemungkinan formal (Tipe 1), 'Were + S + to V1' untuk hipotesis masa kini/depan (Tipe 2), dan 'Had + S + V3' untuk pengandaian lampau (Tipe 3). Dalam bentuk negatif, letakkan 'not' tepat setelah subjek—jangan menyingkatnya menjadi 'Shouldn't/Weren't/Hadn't' di awal klausa.",
    examplesJson: [
      {
        native: "Should you require any further clarification regarding the grant terms, please contact our office.",
        reading: "/ʃʊd juː rɪˈkwaɪər ˈeni ˈfɜːrðər ˌklærəfəˈkeɪʃn/",
        translation: "Apabila Anda memerlukan klarifikasi lebih lanjut mengenai ketentuan hibah, silakan hubungi kantor kami.",
      },
      {
        native: "Had the central bank intervened earlier, the currency volatility would have been far less severe.",
        reading: "/hæd ðə ˈsentrəl bæŋk ˌɪntərˈviːnd ˈɜːrliər/",
        translation: "Seandainya bank sentral melakukan intervensi lebih awal, gejolak mata uang tidak akan separah itu.",
      },
      {
        native: "Were the municipality to invest in bus rapid transit, peak-hour congestion would decline noticeably.",
        reading: "/wɜːr ðə mjuːˌnɪsəˈpæləti tuː ɪnˈvest ɪn bʌs ˈræpɪd ˈtrænzɪt/",
        translation: "Andai pemerintah kota berinvestasi pada bus cepat terpadu, kemacetan jam sibuk akan menurun nyata.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih bentuk negatif yang benar untuk inverted conditional Tipe 3:",
        options: [
          "Hadn't they secured emergency funding, the clinic would have closed.",
          "Had they not secured emergency funding, the clinic would have closed.",
          "If had they not secured emergency funding, the clinic would have closed.",
        ],
        correctIndex: 1,
        explanation: "Dalam conditional inversion, jangan pernah memakai kontraksi di awal klausa; susunan yang benar adalah 'Had + Subject + not + V3'.",
      },
      {
        question: "Lengkapi inverted conditional Tipe 2: '___ to relocate its regional hub, hundreds of local suppliers would be affected.'",
        options: ["Should the automaker", "Were the automaker", "Had the automaker"],
        correctIndex: 1,
        explanation: "Pola 'Were + Subject + to-V1' ('Were the automaker to relocate') berpasangan dengan 'would be affected' untuk hipotesis Tipe 2.",
      },
    ],
  },
  {
    levelCode: "CEFR_C1",
    slug: "en-c1-hedging-academic-modality",
    order: 32,
    pattern: "tend to / appear to / seem to + V1 | may well / might arguably + V1 | It is plausible / conceivable that...",
    title: "Academic Hedging & Modality (Kehati-hatian Klaim Ilmiah)",
    summary:
      "Penulisan akademik C1 menghindari klaim absolut yang terlalu berani (seperti 'proves' atau 'always causes') jika bukti empirisnya masih terbuka untuk interpretasi lain. Teknik ini disebut hedging: menggunakan kata kerja berhati-hati (suggest, indicate, tend to, appear to), modal lunak (may, might well, could), serta adverbia pembatas (arguably, predominantly, to some extent). Hedging tidak membuat argumen terdengar ragu-ragu—justru menunjukkan presisi ilmiah dan objektivitas penulis.",
    examplesJson: [
      {
        native: "The preliminary findings suggest that prolonged sleep deprivation tends to impair working memory.",
        reading: "/ðə prɪˈlɪmɪneri ˈfaɪndɪŋz səˈdʒest ðæt proʊˈlɔːŋd sliːp ˌdeprɪˈveɪʃn tendz tuː ɪmˈper/",
        translation: "Temuan awal mengindikasikan bahwa kurang tidur berkepanjangan cenderung mengganggu memori kerja.",
      },
      {
        native: "While automation may well displace routine clerical roles, it appears to generate demand for oversight skills.",
        reading: "/waɪl ˌɔːtəˈmeɪʃn meɪ wel dɪsˈpleɪs ruːˈtiːn ˈklerɪkl roʊlz/",
        translation: "Meskipun otomatisasi sangat mungkin menggeser peran administratif rutin, hal ini tampaknya memunculkan permintaan keterampilan pengawasan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Manakah revisi kalimat akademik yang menerapkan hedging secara tepat untuk data korelasi (bukan bukti kausal mutlak)?",
        options: [
          "Screen time definitely destroys every teenager's concentration.",
          "Excessive screen exposure appears to correlate with reduced attention span among adolescents.",
          "Screen time always proves teenagers cannot concentrate.",
        ],
        correctIndex: 1,
        explanation: "'Appears to correlate with' menjaga akurasi metodologis tanpa mengklaim hubungan sebab-akibat mutlak secara berlebihan.",
      },
      {
        question: "Apa nuansa makna frasa 'may well + V1' dalam kalimat 'Energy prices may well remain volatile through winter'?",
        options: [
          "Kemungkinan sangat rendah dan hampir mustahil terjadi.",
          "Kewajiban mutlak yang diperintahkan pemerintah.",
          "Kemungkinan cukup kuat / sangat beralasan untuk terjadi.",
        ],
        correctIndex: 2,
        explanation: "Penambahan 'well' setelah 'may/might/could' memperkuat probabilitas menjadi 'sangat mungkin / beralasan kuat'.",
      },
    ],
  },

  // ===========================================================================
  // CEFR_C2 (tambahan 5 -> total 5)
  // ===========================================================================
  {
    levelCode: "CEFR_C2",
    slug: "en-c2-mandative-subjunctive",
    order: 33,
    pattern: "suggest / insist / recommend / demand / essential / vital + that + Subject + (not) Base Verb (V1 / be)",
    title: "Mandative Subjunctive & Formulaic Subjunctive",
    summary:
      "Mandative subjunctive digunakan setelah kata kerja atau kata sifat yang menyatakan tuntutan, rekomendasi, atau urgensi (demand, insist, propose, recommend, stipulate, vital, imperative). Kata kerja di dalam klausa 'that' SELALU memakai bentuk dasar (bare infinitive) tanpa '-s' untuk He/She/It, memakai 'be' alih-alih am/is/are, dan memakai 'not + V1' (tanpa do/does) untuk negatif. Selain itu, bahasa Inggris C2 juga mempertahankan formulaic subjunctive dalam ungkapan baku seperti 'Be that as it may', 'Suffice it to say', dan 'Come what may'.",
    examplesJson: [
      {
        native: "The ethics board insisted that every participant be informed of the risks and sign a revised consent form.",
        reading: "/ði ˈeθɪks bɔːrd ɪnˈsɪstɪd ðæt ˈevri pɑːrˈtɪsɪpənt biː ɪnˈfɔːrmd/",
        translation: "Dewan etik bersikeras agar setiap peserta diberi tahu mengenai risikonya dan menandatangani formulir persetujuan yang direvisi.",
      },
      {
        native: "It is imperative that the regulator not overlook systemic liquidity risks during the merger.",
        reading: "/ɪt ɪz ɪmˈperətɪv ðæt ðə ˈreɡjəleɪtər nɑːt ˌoʊvərˈlʊk sɪˈstemɪk lɪˈkwɪdəti rɪsks/",
        translation: "Sangat penting agar regulator tidak mengabaikan risiko likuiditas sistemik selama penggabungan usaha tersebut.",
      },
      {
        native: "Be that as it may, the treaty remains legally binding on all signatory states.",
        reading: "/biː ðæt æz ɪt meɪ ðə ˈtriːti rɪˈmeɪnz ˈliːɡəli ˈbaɪndɪŋ/",
        translation: "Betapapun demikian halnya, perjanjian tersebut tetap mengikat secara hukum bagi seluruh negara penanda tangan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi mandative subjunctive formal: 'The arbitration panel recommended that the contractor ___ a full refund within thirty days.'",
        options: ["issues", "issue", "issued"],
        correctIndex: 1,
        explanation: "Setelah 'recommended that', kata kerja memakai bare infinitive tanpa '-s' meskipun subjeknya tunggal ('the contractor issue').",
      },
      {
        question: "Pilih bentuk negatif subjunctive yang paling baku untuk dokumen kebijakan:",
        options: [
          "The charter stipulates that the chair does not hold voting power.",
          "The charter stipulates that the chair not hold voting power.",
          "The charter stipulates that the chair isn't holding voting power.",
        ],
        correctIndex: 1,
        explanation: "Negasi mandative subjunctive dibentuk dengan 'not + Base Verb' tanpa auxiliary 'does' ('not hold').",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "en-c2-fronting-locative-inversion",
    order: 34,
    pattern: "Prepositional/Adverbial Phrase + Main Verb + Full Subject | Adj/Participle + be + Subject",
    title: "Fronting & Locative/Stylistic Inversion (Retorika & Kohesi Wacana)",
    summary:
      "Berbeda dari negative inversion yang memakai auxiliary (did/have), stylistic atau locative inversion memindahkan frasa tempat, arah, atau predikat partisipel ke awal kalimat lalu membalik langsung KATA KERJA UTAMA sebelum subjek penuhnya. Teknik ini sangat kuat dalam jurnalisme berkualitas, esai sastra, dan pidato eksekutif untuk menjaga alur informasi (dari informasi lama ke informasi baru) sekaligus menciptakan efek dramatis. Perhatikan: jika subjeknya berupa pronoun singkat (he, she, it, they), inversi TIDAK dilakukan ('Down the corridor he walked', bukan 'Down the corridor walked he').",
    examplesJson: [
      {
        native: "At the heart of the diplomatic impasse lies a fundamental disagreement over maritime boundaries.",
        reading: "/æt ðə hɑːrt əv ðə ˌdɪpləˈmætɪk ˈɪmpæs laɪz ə ˌfʌndəˈmentl ˌdɪsəˈɡriːmənt/",
        translation: "Di inti kebuntuan diplomatik tersebut terletak ketidaksepakatan mendasar mengenai batas maritim.",
      },
      {
        native: "Attached to the quarterly briefing are the audited projections for Southeast Asian markets.",
        reading: "/əˈtætʃt tuː ðə ˈkwɔːrtərli ˈbriːfɪŋ ɑːr ði ˈɔːdɪtɪd prəˈdʒekʃnz/",
        translation: "Terlampir pada pengarahan kuartalan tersebut adalah proyeksi teraudit untuk pasar Asia Tenggara.",
      },
    ],
    quickChecksJson: [
      {
        question: "Perhatikan kesesuaian subjek-kata kerja pada stylistic inversion: 'Among the chief beneficiaries of the new tariff regime ___ small-scale textile exporters.'",
        options: ["is", "are", "was"],
        correctIndex: 1,
        explanation: "Subjek sebenarnya berada di belakang kata kerja ('small-scale textile exporters' = jamak), sehingga kata kerjanya harus jamak ('are').",
      },
      {
        question: "Pilih kalimat fronting yang benar ketika subjeknya berupa pronoun ('they'):",
        options: [
          "Out of the auditorium marched they.",
          "Out of the auditorium they marched.",
          "Did they march out of the auditorium in protest.",
        ],
        correctIndex: 1,
        explanation: "Pada locative/directional fronting, jika subjek berupa kata ganti orang ('they'), urutan subjek-kata kerja tidak dibalik ('they marched').",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "en-c2-ellipsis-substitution",
    order: 35,
    pattern: "do so / so do I / neither do I | if so / if not | one / ones | verb-phrase ellipsis (to / auxiliary)",
    title: "Ellipsis & Substitution (Menghindari Pengulangan ala Penutur Asli)",
    summary:
      "Salah satu ciri utama penguasaan C2 adalah kohesi alami tanpa mengulang frasa yang sama secara kaku. Substitution menggantikan kata benda dengan 'one/ones', frasa kerja aksi dengan 'do so', serta klausa penuh dengan 'so' atau 'not' (I believe so, If not). Sementara itu, ellipsis menghapus bagian kalimat yang sudah jelas dari konteks—cukup menyisakan kata bantu atau partikel 'to' ('She wanted to attend, though she wasn't able to').",
    examplesJson: [
      {
        native: "Few central banks opted to raise rates aggressively, and those that did so faced sharp criticism.",
        reading: "/fjuː ˈsentrəl bæŋks ˈɑːptɪd tuː reɪz reɪts əˈɡresɪvli ænd ðoʊz ðæt dɪd soʊ feɪst ʃɑːrp ˈkrɪtɪsɪzəm/",
        translation: "Sedikit bank sentral memilih menaikkan suku bunga secara agresif, dan pihak yang melakukannya menghadapi kritik tajam.",
      },
      {
        native: "The delegates were asked whether the accord would hold; most hoped so, though privately several feared not.",
        reading: "/moʊst hoʊpt soʊ ðoʊ ˈpraɪvətli ˈsevrəl fɪrd nɑːt/",
        translation: "Para delegasi ditanya apakah kesepakatan itu akan bertahan; sebagian besar berharap demikian, meski secara pribadi beberapa khawatir tidak.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat formal dengan substitution paling tepat: 'Applicants wishing to defer admission may ___ only once.'",
        options: ["do so", "make it", "so do"],
        correctIndex: 0,
        explanation: "'Do so' adalah substitusi formal untuk frasa kerja aksi yang sudah disebut sebelumnya ('defer admission').",
      },
      {
        question: "Pilih penggunaan ellipsis yang paling alami: 'He promised to revise the appendix before noon, yet he still hasn't ___.'",
        options: ["done", "been", "(kosong — cukup 'hasn't' atau 'hasn't done so')"],
        correctIndex: 2,
        explanation: "Dalam bahasa Inggris standar, auxiliary 'hasn't' sudah cukup mengakhiri verb-phrase ellipsis (atau dilengkapi 'done so'); 'hasn't done' terdengar kurang lazim di bahasa Inggris Amerika formal.",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "en-c2-concessive-clauses",
    order: 36,
    pattern: "Adj/Adv + as/though + S + V | Much as + S + V | Albeit + Adj/Phrase | No matter how / However + Adj + S + V",
    title: "Advanced Concessive Clauses (Nuansa Konsesi Tingkat Lanjut)",
    summary:
      "Pada level C2, gagasan kontras atau pengakuan keberatan (konsesi) tidak hanya disampaikan lewat 'although', melainkan dengan struktur bernuansa tinggi yang memadatkan gaya retorika. Pola 'Adjective/Adverb + as/though + S + V' (misalnya 'Compelling though the theory may be...') menekankan kualitas yang diakui sebelum membantahnya, 'Much as + S + V' menyandingkan apresiasi dengan keterbatasan, dan 'albeit' menyisipkan catatan konsesif ringkas tanpa perlu subjek-predikat baru.",
    examplesJson: [
      {
        native: "Ambitious though the decarbonization roadmap may seem, independent analysts deem it technically feasible.",
        reading: "/æmˈbɪʃəs ðoʊ ðə diːˌkɑːrbənaɪˈzeɪʃn ˈroʊdmæp meɪ siːm/",
        translation: "Betapapun ambisiusnya peta jalan dekarbonisasi itu tampak, para analis independen menilainya layak secara teknis.",
      },
      {
        native: "The startup achieved profitability in its third year, albeit on narrower margins than originally forecast.",
        reading: "/ðə ˈstɑːrtʌp əˈtʃiːvd ˌprɑːfɪtəˈbɪləti ɪn ɪts θɜːrd jɪr ɔːlˈbiːɪt ɑːn ˈnæroʊər ˈmɑːrdʒɪnz/",
        translation: "Perusahaan rintisan tersebut mencapai profitabilitas pada tahun ketiganya, kendati dengan margin yang lebih tipis daripada proyeksi semula.",
      },
      {
        native: "Much as I admire the director's bold aesthetic choices, the narrative ultimately loses momentum.",
        reading: "/mʌtʃ æz aɪ ədˈmaɪər ðə dəˈrektərz boʊld esˈθetɪk ˈtʃɔɪsɪz/",
        translation: "Betapapun saya mengagumi pilihan estetika berani sang sutradara, alur ceritanya pada akhirnya kehilangan momentum.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih penggunaan 'albeit' yang benar secara tata bahasa:",
        options: [
          "The negotiations progressed steadily, albeit they faced occasional setbacks.",
          "The negotiations progressed steadily, albeit at a cautious pace.",
          "Albeit the negotiations progressed steadily, no treaty was signed.",
        ],
        correctIndex: 1,
        explanation: "'Albeit' diikuti frasa (adjektiva, adverbia, atau frasa preposisi seperti 'at a cautious pace'), BUKAN klausa lengkap dengan subjek + kata kerja finit.",
      },
      {
        question: "Lengkapi struktur konsesif terbalik: '___ the evidence appeared at first glance, closer scrutiny revealed major flaws.'",
        options: [
          "Persuasive as",
          "As persuasive",
          "Though persuasive",
        ],
        correctIndex: 0,
        explanation: "Struktur konsesif C2 menempatkan kata sifat di paling depan diikuti 'as' atau 'though' ('Persuasive as the evidence appeared').",
      },
    ],
  },
  {
    levelCode: "CEFR_C2",
    slug: "en-c2-nominalization-register",
    order: 37,
    pattern: "Clause (S + Verb + Adv) → Noun Phrase (Adj + Nominalized Verb + of + Object) + Precise Academic Verb",
    title: "Nominalization & Executive/Academic Register Shift",
    summary:
      "Nominalisasi mengubah kata kerja atau kata sifat menjadi frasa kata benda (misalnya 'rapidly expand' → 'the rapid expansion of...') sehingga satu gagasan utuh dapat berperan sebagai subjek atau objek kalimat baru. Dalam jurnal ilmiah, laporan kebijakan, dan memo eksekutif C2, nominalisasi meningkatkan kepadatan informasi dan objektivitas nada (menghilangkan fokus pada pelaku 'we/people'). Namun, penutur mahir juga tahu batasnya: hindari nominalisasi berlebihan yang menumpuk kata benda abstrak hingga kalimat terasa kaku dan sulit dicerna.",
    examplesJson: [
      {
        native: "The gradual erosion of public trust in legacy media has accelerated the rise of independent newsletters.",
        reading: "/ðə ˈɡrædʒuəl ɪˈroʊʒn əv ˈpʌblɪk trʌst ɪn ˈleɡəsi ˈmiːdiə hæz ækˈseləreɪtɪd/",
        translation: "Pengikisan bertahap kepercayaan publik terhadap media arus utama telah mempercepat kebangkitan buletin independen.",
      },
      {
        native: "Failure to enforce compliance standards resulted in the immediate suspension of trading privileges.",
        reading: "/ˈfeɪljər tuː ɪnˈfɔːrs kəmˈplaɪəns ˈstændərdz rɪˈzʌltɪd ɪn ði ɪˈmiːdiət səˈspenʃn/",
        translation: "Kegagalan menegakkan standar kepatuhan berakibat pada penangguhan segera hak istimewa perdagangan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Manakah transformasi nominalisasi akademik yang paling padat dan tepat dari 'Because urban populations grew quickly, housing became unaffordable'?",
        options: [
          "The rapid growth of urban populations led to declining housing affordability.",
          "Rapidly growing urban populations was making houses very unaffordable.",
          "Because of the growth was rapid, housing was not able to be afforded.",
        ],
        correctIndex: 0,
        explanation: "'Grew quickly' dinominalisasi menjadi subjek frasa benda 'The rapid growth of urban populations' diikuti kata kerja kausal ringkas 'led to'.",
      },
      {
        question: "Kapan nominalisasi sebaiknya DIHINDARI atau dikurangi?",
        options: [
          "Saat menulis abstrak jurnal dan ringkasan eksekutif.",
          "Saat menumpuk terlalu banyak kata benda abstrak + kata kerja lemah (seperti 'make a decision regarding the implementation of...') yang membuat kalimat bertele-tele.",
          "Saat ingin menjadikan suatu proses sebagai subjek kalimat.",
        ],
        correctIndex: 1,
        explanation: "Nominalisasi berlebihan dengan kata kerja lemah ('make a decision regarding the implementation of') melemahkan kejelasan; gunakan kata kerja langsung ('decide how to implement') bila lebih jernih.",
      },
    ],
  },

  // ===========================================================================
  // TOEFL_IBT (tambahan 5 -> total 6)
  // ===========================================================================
  {
    levelCode: "TOEFL_IBT",
    slug: "en-toefl-reduced-relative-clauses",
    order: 38,
    pattern: "Noun + [who/which + active V] → Noun + V-ing | Noun + [who/which + be + V3] → Noun + V3 | Appositive",
    title: "Reduced Relative Clauses (Pemadatan Klausa Penjelas di TOEFL iBT)",
    summary:
      "Bacaan TOEFL iBT sangat padat memakai reduced relative clauses—menghilangkan 'who/which/that' beserta 'be' agar kalimat ilmiah lebih ringkas. Jika kata kerjanya bermakna AKTIF, ubah menjadi Present Participle (V-ing), sedangkan jika bermakna PASIF, sisakan Past Participle (V3). Menguasai pola ini membantu Anda membedakan kata kerja utama kalimat dari sekadar penjelas subjek (jebakan tersering saat memindai ide pokok paragraf Reading maupun menyusun kalimat Writing).",
    examplesJson: [
      {
        native: "Microorganisms thriving near hydrothermal vents obtain energy through chemosynthesis rather than sunlight.",
        reading: "/ˌmaɪkroʊˈɔːrɡənɪzəmz ˈθraɪvɪŋ nɪr ˌhaɪdroʊˈθɜːrml vents əbˈteɪn ˈenərdʒi/",
        translation: "Mikroorganisme yang tumbuh subur di dekat ventilasi hidrotermal memperoleh energi melalui kemosintesis, bukan sinar matahari.",
      },
      {
        native: "Artifacts excavated from the sunken vessel shed new light on Bronze Age trade routes.",
        reading: "/ˈɑːrtɪfækts ˈekskəveɪtɪd frʌm ðə ˈsʌŋkən ˈvesl ʃed nuː laɪt/",
        translation: "Artefak yang digali dari kapal karam tersebut memberikan wawasan baru mengenai jalur perdagangan Zaman Perunggu.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat bergaya TOEFL Reading: 'The carbon isotopes ___ in Antarctic ice cores provide a record of ancient atmospheric temperatures.'",
        options: ["trapping", "trapped", "which trapping"],
        correctIndex: 1,
        explanation: "Isotop karbon 'terperangkap' (pasif: 'which are trapped'), sehingga bentuk ringkasnya menggunakan Past Participle 'trapped'.",
      },
      {
        question: "Pada kalimat 'Policies targeting single-use plastics often face resistance from packaging firms', manakah KATA KERJA UTAMA kalimat tersebut?",
        options: ["targeting", "face", "packaging"],
        correctIndex: 1,
        explanation: "'Targeting single-use plastics' adalah reduced relative clause (= 'that target...'); kata kerja utama (main verb) kalimat adalah 'face'.",
      },
    ],
  },
  {
    levelCode: "TOEFL_IBT",
    slug: "en-toefl-cause-effect-connectors",
    order: 39,
    pattern: "Because / Since + Clause | Because of / Due to / Owing to + Noun | Therefore / Consequently, + Sentence | , resulting in + Noun/V-ing",
    title: "Konektor Sebab-Akibat Akademik (TOEFL Reading & Writing)",
    summary:
      "Dalam TOEFL iBT, memahami arah sebab-akibat menentukan ketepatan menjawab soal Factual Information, Inference, serta membangun koherensi esai Academic Discussion. Bedakan kelas kata setiap konektor: 'because / since / as' diikuti klausa lengkap (S + V), 'due to / because of / owing to' diikuti frasa benda, dan 'therefore / consequently / thus' adalah kata keterangan penghubung yang membutuhkan titik koma (;) atau kalimat baru. Anda juga dapat memakai frasa partisipel ', thereby + V-ing' atau ', resulting in + Noun' untuk menjelaskan konsekuensi secara elegan.",
    examplesJson: [
      {
        native: "Due to prolonged drought in the upper basin, reservoir levels fell sharply; consequently, hydroelectric output declined by 30 percent.",
        reading: "/duː tuː proʊˈlɔːŋd draʊt ɪn ði ˈʌpər ˈbeɪsn ˈrezərvwɑːr ˈlevlz fel ˈʃɑːrpli/",
        translation: "Akibat kekeringan berkepanjangan di daerah aliran sungai hulu, tinggi waduk turun tajam; akibatnya, produksi listrik tenaga air merosot 30 persen.",
      },
      {
        native: "Urban tree canopies absorb solar radiation, thereby mitigating the heat-island effect in dense neighborhoods.",
        reading: "/ˈɜːrbən triː ˈkænəpiz əbˈzɔːrb ˈsoʊlər ˌreɪdiˈeɪʃn ˈðerbaɪ ˈmɪtɪɡeɪtɪŋ/",
        translation: "Kanopi pohon perkotaan menyerap radiasi matahari, sehingga meredam efek pulau panas di kawasan permukiman padat.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat dengan tanda baca dan struktur konektor sebab-akibat yang benar untuk TOEFL Writing:",
        options: [
          "The soil lacked nitrogen, therefore the crops failed to mature.",
          "The soil lacked nitrogen; therefore, the crops failed to mature.",
          "Due to the soil lacked nitrogen, the crops failed to mature.",
        ],
        correctIndex: 1,
        explanation: "'Therefore' tidak boleh menyambung dua klausa hanya dengan koma (comma splice)—harus didahului titik koma (;) atau titik (.). 'Due to' juga harus diikuti frasa benda, bukan klausa.",
      },
      {
        question: "Lengkapi kalimat akademik berikut: 'The new subsidy lowered battery costs, ___ wider adoption of electric buses.'",
        options: ["resulted in", "resulting in", "because of"],
        correctIndex: 1,
        explanation: "Setelah koma untuk menyatakan akibat dari seluruh klausa sebelumnya, gunakan participial result phrase 'resulting in + Noun'.",
      },
    ],
  },
  {
    levelCode: "TOEFL_IBT",
    slug: "en-toefl-parallel-structure",
    order: 40,
    pattern: "A, B, and C (kelas kata/bentuk setara) | both A and B | not only A but also B | neither A nor B | more A than B",
    title: "Parallel Structure & Correlative Conjunctions (Kesejajaran TOEFL)",
    summary:
      "Parallel structure menuntut setiap unsur dalam daftar, perbandingan, atau konjungsi berpasangan (both...and, either...or, neither...nor, not only...but also) memiliki bentuk gramatikal yang sejajar—misalnya semua kata benda, semua gerund (V-ing), atau semua to-infinitive. Kesejajaran yang rapi meningkatkan skor Language Use pada TOEFL Writing sekaligus memudahkan pemahaman kalimat panjang dalam bacaan ilmiah. Perhatikan penempatan kata setelah 'not only': unsur setelah 'but also' harus meniru bentuk unsur tepat setelah 'not only'.",
    examplesJson: [
      {
        native: "Wetlands play a critical role in filtering pollutants, storing floodwater, and supporting migratory birds.",
        reading: "/ˈwetləndz pleɪ ə ˈkrɪtɪkl roʊl ɪn ˈfɪltərɪŋ pəˈluːtənts ˈstɔːrɪŋ ˈflʌdwɔːtər ænd səˈpɔːrtɪŋ/",
        translation: "Lahan basah berperan penting dalam menyaring polutan, menampung air banjir, dan menopang burung migrasi.",
      },
      {
        native: "The professor's lecture not only questioned the methodology of the study but also challenged its historical assumptions.",
        reading: "/ðə prəˈfesərz ˈlektʃər nɑːt ˈoʊnli ˈkwestʃənd ðə ˌmeθəˈdɑːlədʒi bʌt ˈɔːlsoʊ ˈtʃælɪndʒd/",
        translation: "Kuliah sang profesor tidak hanya mempertanyakan metodologi studi tersebut, tetapi juga menantang asumsi historisnya.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat dengan parallel structure yang benar:",
        options: [
          "Effective time management requires setting clear priorities, minimizing distractions, and to review progress weekly.",
          "Effective time management requires setting clear priorities, minimizing distractions, and reviewing progress weekly.",
          "Effective time management requires to set clear priorities, minimizing distractions, and weekly review.",
        ],
        correctIndex: 1,
        explanation: "Ketiga unsur daftar harus sejajar dalam bentuk gerund (V-ing): 'setting..., minimizing..., and reviewing...'.",
      },
      {
        question: "Lengkapi kalimat perbandingan paralel: 'Reading peer-reviewed articles is generally more reliable than ___.'",
        options: [
          "rely on unverified social media posts",
          "relying on unverified social media posts",
          "to be relied on unverified social media posts",
        ],
        correctIndex: 1,
        explanation: "Subjek awal adalah gerund ('Reading...'), sehingga pembanding setelah 'than' juga harus gerund ('relying...').",
      },
    ],
  },
  {
    levelCode: "TOEFL_IBT",
    slug: "en-toefl-subject-verb-agreement",
    order: 41,
    pattern: "Head Noun + [Prep Phrase] + Verb | The number of + Plural N → Singular V vs A number of + Plural N → Plural V | Neither A nor B → ikuti B",
    title: "Subject-Verb Agreement Kompleks di Teks Akademik TOEFL",
    summary:
      "Kalimat akademik TOEFL sering memisahkan subjek utama (head noun) dari kata kerjanya dengan frasa preposisi panjang ('of...', 'along with...', 'as well as...'), sehingga pembaca mudah terkecoh oleh kata benda jamak yang lebih dekat dengan kata kerja. Selalu tentukan inti subjeknya terlebih dahulu; frasa seperti 'along with' atau 'in addition to' tidak mengubah subjek tunggal menjadi jamak. Hafalkan juga pola klasik TOEFL: 'The number of + jamak' memakai kata kerja TUNGGAL, sedangkan 'A number of + jamak' (= beberapa/banyak) memakai kata kerja JAMAK.",
    examplesJson: [
      {
        native: "The diversity of endemic amphibians across Indonesia's rainforests remains understudied.",
        reading: "/ðə dɪˈvɜːrsəti əv enˈdemɪk æmˈfɪbiənz əˈkrɔːs ˌɪndəˈniːʒəz ˈreɪnfɔːrɪsts rɪˈmeɪnz/",
        translation: "Keanekaragaman amfibi endemik di seluruh hutan hujan Indonesia masih kurang diteliti.",
      },
      {
        native: "The number of international applicants has risen sharply, whereas a number of scholarship programs have expanded.",
        reading: "/ðə ˈnʌmbər əv ˌɪntərˈnæʃnəl ˈæplɪkənts hæz ˈrɪzn ˈʃɑːrpli/",
        translation: "Jumlah pelamar internasional telah meningkat tajam, sementara sejumlah program beasiswa telah diperluas.",
      },
    ],
    quickChecksJson: [
      {
        question: "Lengkapi kalimat akademik berikut: 'The director, along with three senior economists, ___ scheduled to testify before the committee.'",
        options: ["are", "is", "were"],
        correctIndex: 1,
        explanation: "Inti subjeknya adalah 'The director' (tunggal); frasa sisipan 'along with three senior economists' tidak membuat subjek menjadi jamak.",
      },
      {
        question: "Lengkapi: 'Neither the initial survey nor the follow-up interviews ___ a clear link between the two variables.'",
        options: ["demonstrates", "demonstrate", "is demonstrating"],
        correctIndex: 1,
        explanation: "Pada pasangan 'Neither A nor B', kata kerja menyesuaikan subjek yang paling dekat dengannya ('the follow-up interviews' = jamak → 'demonstrate').",
      },
    ],
  },
  {
    levelCode: "TOEFL_IBT",
    slug: "en-toefl-noun-clauses-academic",
    order: 42,
    pattern: "The lecturer contends / argues / refutes the claim that + S + V | Whether + S + V (or not) + Singular V",
    title: "Noun Clauses & Reporting Verbs untuk TOEFL Integrated Writing",
    summary:
      "Pada TOEFL Integrated Writing, Anda wajib merangkum dan mengontraskan argumen bacaan (reading) dengan kuliah dosen (listening) secara akurat tanpa menyalin mentah. Noun clauses yang diawali 'that', 'whether', atau kata tanya 'how/why/what' (dengan urutan Subjek + Predikat, BUKAN inversi tanya) memungkinkan Anda menyematkan argumen narasumber dengan rapi. Padukan dengan reporting verbs presisi sesuai sikap pembicara—misalnya 'contends', 'casts doubt on', 'refutes', atau 'challenges the claim that'—untuk menunjukkan hubungan antara kedua sumber.",
    examplesJson: [
      {
        native: "The lecturer challenges the reading's claim that the prehistoric site functioned exclusively as a fortress.",
        reading: "/ðə ˈlektʃərər ˈtʃælɪndʒɪz ðə ˈriːdɪŋz kleɪm ðæt ðə ˌpriːhɪˈstɔːrɪk saɪt ˈfʌŋkʃnd/",
        translation: "Dosen menantang klaim bacaan bahwa situs prasejarah tersebut berfungsi semata-mata sebagai benteng.",
      },
      {
        native: "Whether the proposed carbon tax will curb industrial emissions depends on how strictly governments enforce compliance.",
        reading: "/ˈweðər ðə prəˈpoʊzd ˈkɑːrbən tæks wɪl kɜːrb ɪnˈdʌstriəl ɪˈmɪʃnz dɪˈpendz ɑːn/",
        translation: "Apakah pajak karbon yang diusulkan akan menekan emisi industri bergantung pada seberapa ketat pemerintah menegakkan kepatuhan.",
      },
    ],
    quickChecksJson: [
      {
        question: "Pilih kalimat dengan noun clause yang benar secara tata bahasa:",
        options: [
          "The professor explains why did the early settlement collapse in the third century.",
          "The professor explains why the early settlement collapsed in the third century.",
          "The professor explains that why the early settlement collapsed in the third century.",
        ],
        correctIndex: 1,
        explanation: "Noun clause dengan wh-word memakai urutan kalimat berita (why + Subjek + Kata Kerja) tanpa 'did' dan tanpa menambahkan 'that' sebelum 'why'.",
      },
      {
        question: "Dalam TOEFL Integrated Writing, dosen membantah poin bacaan dengan bukti arkeologis baru. Reporting verb mana yang paling akurat?",
        options: [
          "The lecturer refutes the reading's assertion that...",
          "The lecturer agrees with the reading's claim that...",
          "The lecturer ignores whether the reading says that...",
        ],
        correctIndex: 0,
        explanation: "'Refutes the assertion that...' secara akurat menyampaikan bahwa pembicara membantah klaim bacaan menggunakan bukti tandingan.",
      },
    ],
  },
];
