import { ExamSection, ExerciseType } from "@prisma/client";
import { ENGLISH_THEMATIC_FLASHCARDS } from "./en-vocab";
import type { LanguagePackSeed } from "./types";

export const ENGLISH_PACK: LanguagePackSeed = {
  languageCode: "en",
  levels: [
    {
      code: "CEFR_A1",
      title: "CEFR A1 (Pemula / Beginner)",
      description:
        "To be (am/is/are), Simple Present, Present Continuous, perkenalan diri, keluarga, makanan & rutinitas pagi.",
      order: 1,
      examConfigJson: {
        durationMinutes: 45,
        sections: [ExamSection.READING, ExamSection.LISTENING],
        totalQuestions: 10,
        maxScore: 100,
        passThreshold: 60,
      },
    },
    {
      code: "CEFR_A2",
      title: "CEFR A2 (Dasar / Elementary)",
      description:
        "Simple Past, Will vs Be Going To, Comparison, Present Perfect, perjalanan internasional, perasaan & emosi.",
      order: 2,
      examConfigJson: {
        durationMinutes: 60,
        sections: [ExamSection.READING, ExamSection.LISTENING],
        totalQuestions: 6,
        maxScore: 100,
        passThreshold: 65,
      },
    },
    {
      code: "CEFR_B1",
      title: "CEFR B1 (Menengah / Intermediate)",
      description:
        "Conditionals, Passive Voice, wawancara kerja, komunikasi kantor, media sosial & literasi digital.",
      order: 3,
      examConfigJson: {
        durationMinutes: 75,
        sections: [ExamSection.READING, ExamSection.LISTENING, ExamSection.WRITING],
        totalQuestions: 6,
        maxScore: 100,
        passThreshold: 70,
      },
    },
    {
      code: "CEFR_B2",
      title: "CEFR B2 (Menengah Atas / Upper-Intermediate)",
      description:
        "Ringkasan 16 Tenses, Relative Clauses, negosiasi bisnis, presentasi profesional, dan argumen terstruktur.",
      order: 4,
      examConfigJson: {
        durationMinutes: 90,
        sections: [ExamSection.READING, ExamSection.LISTENING, ExamSection.WRITING],
        maxScore: 100,
        passThreshold: 70,
      },
    },
    {
      code: "CEFR_C1",
      title: "CEFR C1 (Mahir / Advanced)",
      description:
        "Penulisan esai kritis, koherensi akademik pascasarjana, dan diskusi profesional bernuansa.",
      order: 5,
      examConfigJson: {
        durationMinutes: 120,
        sections: [ExamSection.READING, ExamSection.LISTENING, ExamSection.WRITING],
        maxScore: 100,
        passThreshold: 75,
      },
    },
    {
      code: "CEFR_C2",
      title: "CEFR C2 (Sangat Mahir / Proficiency)",
      description:
        "Penguasaan penuh nuansa bahasa, retorika persuasif, dan komunikasi setara penutur asli.",
      order: 6,
      examConfigJson: {
        durationMinutes: 120,
        sections: [ExamSection.READING, ExamSection.LISTENING, ExamSection.WRITING],
        maxScore: 100,
        passThreshold: 80,
      },
    },
    {
      code: "TOEFL_IBT",
      title: "TOEFL iBT Preparation",
      description:
        "Kosakata akademik AWL, konektor argumen, bacaan kuliah universitas, dan simulasi Reading & Listening TOEFL iBT.",
      order: 7,
      examConfigJson: {
        durationMinutes: 116,
        sections: [ExamSection.READING, ExamSection.LISTENING, ExamSection.WRITING],
        totalQuestions: 10,
        maxScore: 120,
        passThreshold: 80,
      },
    },
  ],
  units: [
    // A1 Unit 1
    {
      levelCode: "CEFR_A1",
      order: 1,
      title: "Unit 1: Greetings, To Be & Daily Routines",
      description:
        "Salam sopan, kata kerja to be (am/is/are), rutinitas pagi, dan kalimat Simple Present.",
      lessons: [
        {
          slug: "en-a1-u1-greetings",
          title: "Greetings, To Be (am/is/are) & Self-Introduction",
          description:
            "Memperkenalkan diri, asal negara, keluarga, dan memakai am/is/are dengan tepat.",
          order: 1,
          xpReward: 25,
          estimatedMinutes: 5,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Pilih jawaban paling natural saat rekan kerja baru berkata: 'Nice to meet you!'",
                targetText: "Nice to meet you!",
                romanization: "/naɪs tuː miːt juː/",
              },
              optionsJson: [
                { id: "a", label: "Nice to meet you too!" },
                { id: "b", label: "See you yesterday!" },
                { id: "c", label: "I am fine, goodbye." },
                { id: "d", label: "Yes, I am meeting." },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Balasan standar dan sopan untuk 'Nice to meet you' adalah 'Nice to meet you too!' atau 'Pleasure meeting you.'",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Lengkapi kalimat dengan bentuk 'to be' yang tepat: 'My parents ___ very supportive of my studies.'",
                targetText: "My parents ( ___ ) very supportive.",
              },
              optionsJson: [
                { id: "a", label: "are" },
                { id: "b", label: "is" },
                { id: "c", label: "am" },
                { id: "d", label: "be" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'My parents' berbentuk jamak (= they), sehingga berpasangan dengan 'are'.",
            },
            {
              order: 3,
              type: ExerciseType.WORD_ORDER,
              promptJson: {
                question: "Susun kalimat: 'Saya bekerja sebagai teknisi di Jakarta.'",
              },
              optionsJson: ["I", "work", "as", "an", "engineer", "in", "Jakarta."],
              answerJson: {
                orderedTokens: ["I", "work", "as", "an", "engineer", "in", "Jakarta."],
              },
              explanation:
                "Gunakan artikel 'an' sebelum kata benda yang dimulai bunyi vokal seperti 'engineer' (/ˌendʒɪˈnɪr/).",
            },
            {
              order: 4,
              type: ExerciseType.LISTENING_CHOICE,
              promptJson: {
                question: "Dengarkan kalimat berikut lalu pilih maknanya.",
                targetText: "Could you speak a little more slowly, please?",
                hint: "Ungkapan sopan meminta lawan bicara memperlambat tempo bicara.",
              },
              optionsJson: [
                { id: "a", label: "Bisakah Anda berbicara sedikit lebih pelan?" },
                { id: "b", label: "Bisakah Anda menuliskan alamat email Anda?" },
                { id: "c", label: "Di mana ruang rapat lantai dua?" },
                { id: "d", label: "Jam berapa pesawat kita berangkat?" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Could you ... please?' adalah bentuk permintaan yang sopan; 'more slowly' berarti lebih pelan.",
            },
            {
              order: 5,
              type: ExerciseType.SPEAKING,
              promptJson: {
                question: "Ucapkan kalimat perkenalan diri berikut dengan jelas.",
                targetText: "Hello, I am from Indonesia.",
                romanization: "/həˈloʊ aɪ æm frʌm ˌɪndəˈniːʒə/",
                hint: "Tekan mikrofon lalu ucapkan: Hello, I am from Indonesia.",
              },
              answerJson: {
                acceptedAnswers: [
                  "Hello, I am from Indonesia.",
                  "Hello I am from Indonesia",
                  "Hello I'm from Indonesia",
                ],
                expectedText: "Hello, I am from Indonesia.",
              },
              explanation:
                "Dalam percakapan Amerika sehari-hari, 'I am' sering disingkat menjadi 'I'm' (/aɪm/).",
            },
          ],
        },
        {
          slug: "en-a1-u1-daily-routine",
          title: "Daily Schedule, Simple Present & Present Continuous",
          description:
            "Membedakan kebiasaan rutin (Simple Present) dengan aktivitas yang sedang berlangsung sekarang.",
          order: 2,
          xpReward: 30,
          estimatedMinutes: 6,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Lengkapi kalimat Simple Present: 'She ___ to the office at 8 a.m. every weekday.'",
                targetText: "She ( ___ ) to the office at 8 a.m.",
              },
              optionsJson: [
                { id: "a", label: "commutes" },
                { id: "b", label: "commute" },
                { id: "c", label: "commuting" },
                { id: "d", label: "commuted" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Subjek tunggal orang ketiga (He/She/It) memerlukan akhiran -s/-es pada Simple Present ('commutes').",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Lengkapi kalimat untuk kejadian YANG SEDANG BERLANGSUNG sekarang: 'Quiet, please! They ___ an online English test right now.'",
                targetText: "They ( ___ ) an online test right now.",
              },
              optionsJson: [
                { id: "a", label: "are taking" },
                { id: "b", label: "take" },
                { id: "c", label: "took" },
                { id: "d", label: "takes" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Penanda waktu 'right now' menuntut Present Continuous (am/is/are + Verb-ing → 'are taking').",
            },
            {
              order: 3,
              type: ExerciseType.TYPING,
              promptJson: {
                question:
                  "Ketik preposisi waktu yang tepat (at / on / in): 'The team meeting starts ___ Monday morning.'",
                hint: "Gunakan satu kata preposisi untuk hari dalam seminggu.",
              },
              answerJson: { acceptedAnswers: ["on"], expectedText: "on" },
              explanation:
                "Preposisi 'on' dipakai untuk hari dan tanggal spesifik (on Monday, on July 4th); 'at' untuk jam; 'in' untuk bulan/tahun.",
            },
            {
              order: 4,
              type: ExerciseType.WORD_ORDER,
              promptJson: {
                question: "Susun kalimat tanya: 'Jam berapa Anda biasanya bangun?'",
              },
              optionsJson: ["What", "time", "do", "you", "usually", "wake", "up?"],
              answerJson: {
                orderedTokens: ["What", "time", "do", "you", "usually", "wake", "up?"],
              },
              explanation:
                "Kalimat tanya Simple Present menggunakan kata bantu 'do/does' sebelum subjek, dan adverb 'usually' sebelum kata kerja utama.",
            },
          ],
        },
      ],
    },
    // A2 Unit 1
    {
      levelCode: "CEFR_A2",
      order: 1,
      title: "Unit 1: Travel, Past Experiences & Future Plans",
      description:
        "Komunikasi di bandara, menceritakan masa lalu (Simple Past), dan rencana masa depan (Will vs Be Going To).",
      lessons: [
        {
          slug: "en-a2-u1-travel-airport",
          title: "Airport Check-in, Simple Past & Will vs Going To",
          description:
            "Kosakata penting di bandara, irregular verbs, serta cara membedakan will dan be going to.",
          order: 1,
          xpReward: 35,
          estimatedMinutes: 7,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Petugas imigrasi bertanya: 'What is the purpose of your visit?' Jawaban yang tepat untuk perjalanan kerja adalah...",
                targetText: "What is the purpose of your visit?",
              },
              optionsJson: [
                { id: "a", label: "I am here for a business conference and training." },
                { id: "b", label: "My luggage is two black suitcases." },
                { id: "c", label: "Gate 14 is on the left." },
                { id: "d", label: "Yes, I booked a window seat." },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Purpose of your visit' menanyakan tujuan kunjungan (bisnis, wisata, studi, atau kerja).",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Untuk rencana yang SUDAH diputuskan sebelum berbicara: 'I bought my flight ticket—I ___ visit Kyoto next spring.'",
                targetText: "I ( ___ ) visit Kyoto next spring.",
              },
              optionsJson: [
                { id: "a", label: "am going to" },
                { id: "b", label: "going to" },
                { id: "c", label: "was" },
                { id: "d", label: "have" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Gunakan 'be going to' ('am going to') untuk rencana matang yang sudah disiapkan sebelumnya.",
            },
            {
              order: 3,
              type: ExerciseType.TYPING,
              promptJson: {
                question:
                  "Ketik bentuk lampau (Past Simple) dari kata kerja 'buy': 'Yesterday, I ___ a train ticket online.'",
                hint: "Bentuk irregular verb 2 dari buy.",
              },
              answerJson: { acceptedAnswers: ["bought"], expectedText: "bought" },
              explanation: "'Buy' adalah irregular verb: buy → bought → bought (/bɔːt/).",
            },
            {
              order: 4,
              type: ExerciseType.LISTENING_CHOICE,
              promptJson: {
                question: "Dengarkan pengumuman bandara berikut.",
                targetText: "Flight 204 to Seattle has been delayed by thirty minutes.",
              },
              optionsJson: [
                { id: "a", label: "Penerbangan 204 ke Seattle ditunda 30 menit" },
                { id: "b", label: "Penerbangan 204 ke Seattle dibatalkan hari ini" },
                { id: "c", label: "Penerbangan 204 sudah mendarat di gerbang 30" },
                { id: "d", label: "Penumpang diminta mengambil bagasi di lantai 2" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Has been delayed by thirty minutes' berarti mengalami keterlambatan selama 30 menit.",
            },
          ],
        },
      ],
    },
    // B1 Unit 1
    {
      levelCode: "CEFR_B1",
      order: 1,
      title: "Unit 1: Job Interviews & Workplace Communication",
      description:
        "Menjawab wawancara kerja global, membedakan Past Simple vs Present Perfect, dan menulis email profesional.",
      lessons: [
        {
          slug: "en-b1-u1-job-interview",
          title: "Answering Job Interview Questions",
          description:
            "Membedakan Past Simple vs Present Perfect saat menjelaskan pengalaman kerja.",
          order: 1,
          xpReward: 40,
          estimatedMinutes: 8,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Pilih kalimat yang paling tepat untuk pengalaman yang masih berlangsung hingga sekarang:",
                targetText: "I ___ in software quality assurance for four years.",
              },
              optionsJson: [
                { id: "a", label: "have worked" },
                { id: "b", label: "am working since" },
                { id: "c", label: "worked ago" },
                { id: "d", label: "was work" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Present Perfect ('have worked') + 'for four years' menyatakan pekerjaan yang dimulai di masa lalu dan masih berlanjut.",
            },
            {
              order: 2,
              type: ExerciseType.WORD_ORDER,
              promptJson: {
                question:
                  "Susun kalimat penutup email profesional: 'Saya menantikan kabar dari Anda.'",
              },
              optionsJson: ["I", "look", "forward", "to", "hearing", "from", "you."],
              answerJson: {
                orderedTokens: ["I", "look", "forward", "to", "hearing", "from", "you."],
              },
              explanation:
                "Setelah frasa 'look forward to', selalu gunakan gerund (Verb-ing), bukan infinitive ('to hearing', bukan 'to hear').",
            },
            {
              order: 3,
              type: ExerciseType.TYPING,
              promptJson: {
                question:
                  "Ketik kata benda bahasa Inggris untuk 'batas waktu / tenggat proyek' (satu kata).",
                hint: "Dimulai dengan huruf d... (dead___).",
              },
              answerJson: { acceptedAnswers: ["deadline"], expectedText: "deadline" },
              explanation:
                "'Deadline' (/ˈdedlaɪn/) berarti tenggat waktu pengumpulan tugas atau proyek.",
            },
          ],
        },
        {
          slug: "en-b1-u2-digital-media",
          title: "Digital Literacy, Social Media & Passive Voice",
          description:
            "Kosakata media sosial modern serta cara membentuk kalimat pasif (Passive Voice).",
          order: 2,
          xpReward: 40,
          estimatedMinutes: 7,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Ubah ke kalimat pasif (Passive Voice): 'Every statistic ___ by our editors before publication.'",
                targetText: "Every statistic ( ___ ) before publication.",
              },
              optionsJson: [
                { id: "a", label: "is fact-checked" },
                { id: "b", label: "fact-checking" },
                { id: "c", label: "are fact-check" },
                { id: "d", label: "has fact-checking" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Every statistic' bermakna tunggal sehingga memakai 'is + Verb-3' ('is fact-checked').",
            },
            {
              order: 2,
              type: ExerciseType.LISTENING_CHOICE,
              promptJson: {
                question: "Dengarkan saran keamanan digital berikut lalu pilih intinya.",
                targetText: "Turn on two-factor authentication and never share verification codes with anyone.",
              },
              optionsJson: [
                { id: "a", label: "Aktifkan 2FA dan jangan pernah bagikan kode verifikasi ke siapa pun" },
                { id: "b", label: "Matikan notifikasi setiap malam sebelum tidur" },
                { id: "c", label: "Hapus semua akun media sosial saat mencari kerja" },
                { id: "d", label: "Gunakan Wi-Fi publik untuk transaksi perbankan" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Audio menekankan dua langkah keamanan: mengaktifkan 'two-factor authentication' dan tidak membagikan 'verification codes'.",
            },
          ],
        },
      ],
    },
    // B2 Unit 1
    {
      levelCode: "CEFR_B2",
      order: 1,
      title: "Unit 1: Business Negotiation & Advanced Tenses",
      description:
        "Menyampaikan argumen bisnis, negosiasi penawaran, dan menguasai ketepatan lintas 12/16 tenses.",
      lessons: [
        {
          slug: "en-b2-u1-negotiation",
          title: "Negotiating Deadlines & Relative Clauses",
          description:
            "Menggabungkan gagasan kompleks dengan relative clauses dan kosakata manajemen proyek.",
          order: 1,
          xpReward: 45,
          estimatedMinutes: 8,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Pilih relative pronoun yang tepat: 'The vendor ___ proposal met all safety benchmarks won the contract.'",
                targetText: "The vendor ( ___ ) proposal met all benchmarks...",
              },
              optionsJson: [
                { id: "a", label: "whose" },
                { id: "b", label: "who" },
                { id: "c", label: "which" },
                { id: "d", label: "where" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Whose' menyatakan kepemilikan ('vendor yang proposalnya memenuhi seluruh tolok ukur').",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Pilih bentuk Past Perfect untuk kejadian yang selesai LEBIH DULU di masa lalu: 'By the time the client arrived, we ___ the final slides.'",
                targetText: "By the time the client arrived, we ( ___ ) the final slides.",
              },
              optionsJson: [
                { id: "a", label: "had finalized" },
                { id: "b", label: "have finalized" },
                { id: "c", label: "will finalize" },
                { id: "d", label: "finalizing" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Past Perfect ('had + Verb-3') menandai aksi yang rampung sebelum aksi lampau kedua ('arrived').",
            },
          ],
        },
      ],
    },
    // C1 Unit 1
    {
      levelCode: "CEFR_C1",
      order: 1,
      title: "Unit 1: Critical Essays & Inversion",
      description:
        "Menulis argumen akademik berkoherensi tinggi serta struktur penekanan formal (inversion).",
      lessons: [
        {
          slug: "en-c1-u1-critical-essay",
          title: "Academic Precision & Formal Inversion",
          description:
            "Meningkatkan gaya tulisan akademik untuk studi S2/S3 dan publikasi internasional.",
          order: 1,
          xpReward: 50,
          estimatedMinutes: 9,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Lengkapi struktur formal inversion (C1): 'Not only ___ carbon emissions, but the policy also created green jobs.'",
                targetText: "Not only ( ___ ) carbon emissions...",
              },
              optionsJson: [
                { id: "a", label: "did the policy reduce" },
                { id: "b", label: "the policy reduced" },
                { id: "c", label: "reduced the policy" },
                { id: "d", label: "the policy did reduce" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "Ketika adverb negatif ('Not only', 'Never', 'Rarely') berada di awal kalimat, gunakan inversi: Auxiliary + Subject + Base Verb ('did the policy reduce').",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Kata sifat paling tepat untuk menggambarkan argumen yang 'runtut, logis, dan saling terhubung' adalah...",
                targetText: "A ( ___ ) argument",
              },
              optionsJson: [
                { id: "a", label: "coherent" },
                { id: "b", label: "ambiguous" },
                { id: "c", label: "hesitant" },
                { id: "d", label: "scarce" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Coherent' (/koʊˈhɪrənt/) berarti logis, terstruktur, dan mudah diikuti alurnya.",
            },
          ],
        },
      ],
    },
    // C2 Unit 1
    {
      levelCode: "CEFR_C2",
      order: 1,
      title: "Unit 1: Nuance, Rhetoric & Executive Fluency",
      description:
        "Menguasai nuansa makna, diksi presisi tingkat C2, dan retorika pidato/diskusi eksekutif.",
      lessons: [
        {
          slug: "en-c2-u1-nuance-rhetoric",
          title: "Nuance, Register & Pragmatic Rhetoric",
          description:
            "Memilih kata bernuansa tepat untuk negosiasi tingkat tinggi dan pidato publik.",
          order: 1,
          xpReward: 55,
          estimatedMinutes: 9,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Dalam kalimat: 'Contactless payments have become ubiquitous across Southeast Asian cities.' Makna 'ubiquitous' adalah...",
                targetText: "ubiquitous",
              },
              optionsJson: [
                { id: "a", label: "Present or found everywhere (ada di mana-mana)" },
                { id: "b", label: "Extremely rare and outdated" },
                { id: "c", label: "Legally restricted to banks" },
                { id: "d", label: "Uncertain and disputed" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Ubiquitous' (/juːˈbɪkwɪtəs/) bermakna tampak hadir di mana-mana secara luas.",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Pilih ungkapan C2 paling tepat: 'Rather than pursuing idealistic theories, the minister favored a ___ reform plan.'",
                targetText: "a ( ___ ) reform plan",
              },
              optionsJson: [
                { id: "a", label: "pragmatic" },
                { id: "b", label: "homesick" },
                { id: "c", label: "savory" },
                { id: "d", label: "delayed" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Pragmatic' kontras dengan 'idealistic'—berfokus pada langkah praktis yang realistis diterapkan.",
            },
          ],
        },
      ],
    },
    // TOEFL iBT Unit 1
    {
      levelCode: "TOEFL_IBT",
      order: 1,
      title: "Unit 1: Academic Reading & Contrast Connectors",
      description:
        "Strategi membaca teks ilmiah TOEFL iBT, kosakata AWL, dan konektor kontras akademik.",
      lessons: [
        {
          slug: "en-toefl-u1-academic-reading",
          title: "Academic Vocabulary & Signal Words",
          description:
            "Memahami kata penghubung kontras (however, although, despite) dan sinonim akademik TOEFL.",
          order: 1,
          xpReward: 50,
          estimatedMinutes: 9,
          exercises: [
            {
              order: 1,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Dalam teks akademik: 'The researchers found substantial evidence of climate shifts.' Sinonim terdekat dari 'substantial' adalah...",
                targetText: "substantial evidence",
              },
              optionsJson: [
                { id: "a", label: "significant / considerable" },
                { id: "b", label: "negligible / tiny" },
                { id: "c", label: "temporary / brief" },
                { id: "d", label: "doubtful / unclear" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Substantial' berarti besar, signifikan, atau cukup kuat ('significant' / 'considerable').",
            },
            {
              order: 2,
              type: ExerciseType.MULTIPLE_CHOICE,
              promptJson: {
                question:
                  "Lengkapi kalimat akademik: '___ the limited funding, the laboratory completed the clinical trial on schedule.'",
                targetText: "(___) the limited funding, the laboratory completed the trial.",
              },
              optionsJson: [
                { id: "a", label: "Despite" },
                { id: "b", label: "Although" },
                { id: "c", label: "Even though" },
                { id: "d", label: "Whereas" },
              ],
              answerJson: { correctOptionId: "a" },
              explanation:
                "'Despite' diikuti frasa benda ('the limited funding'), sedangkan 'Although' diikuti klausa lengkap (Subjek + Predikat).",
            },
          ],
        },
      ],
    },
  ],
  grammarPoints: [
    {
      levelCode: "CEFR_A1",
      slug: "en-a1-to-be-pronouns",
      pattern: "I am | You/We/They are | He/She/It is (Lampau: was / were)",
      title: "To Be (am, is, are, was, were) & Pronouns",
      summary:
        "Kata kerja penghubung wajib saat kalimat tidak memiliki kata kerja aksi—digunakan untuk menyatakan identitas, profesi, perasaan, lokasi, dan usia.",
      examplesJson: [
        {
          native: "I am an Indonesian student, and my friends are engineers.",
          reading: "/aɪ æm ən ˌɪndəˈniːʒən ˈstuːdnt ænd maɪ frendz ɑːr ˌendʒɪˈnɪrz/",
          translation: "Saya adalah pelajar Indonesia, dan teman-teman saya adalah insinyur.",
        },
        {
          native: "She was in Bali last week, and now she is back in Jakarta.",
          reading: "/ʃiː wəz ɪn ˈbɑːli læst wiːk/",
          translation: "Ia berada di Bali minggu lalu, dan sekarang ia kembali di Jakarta.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: 'The new schedule ___ ready on the dashboard.'",
          options: ["is", "are", "am"],
          correctIndex: 0,
          explanation: "'The new schedule' adalah benda tunggal (= it), sehingga memakai 'is'.",
        },
        {
          question: "Bentuk lampau (Past) untuk 'They ___ tired after the flight' adalah...",
          options: ["was", "were", "are"],
          correctIndex: 1,
          explanation: "Subjek 'You/We/They' memakai 'were' pada bentuk lampau.",
        },
      ],
      order: 1,
    },
    {
      levelCode: "CEFR_A1",
      slug: "en-a1-simple-present",
      pattern: "Subject + Verb 1 (s/es) | Negatif/Tanya: do / does",
      title: "Simple Present Tense (Fakta & Kebiasaan)",
      summary:
        "Digunakan untuk rutinitas harian, fakta umum, dan jadwal tetap. Tambahkan -s/-es pada kata kerja jika subjeknya He, She, atau It.",
      examplesJson: [
        {
          native: "She manages a logistics team in Singapore.",
          reading: "/ʃiː ˈmænɪdʒɪz ə ləˈdʒɪstɪks tiːm ɪn ˈsɪŋɡəpɔːr/",
          translation: "Ia mengelola tim logistik di Singapura.",
        },
        {
          native: "Do you take the subway to work?",
          reading: "/duː juː teɪk ðə ˈsʌbweɪ tuː wɜːrk/",
          translation: "Apakah kamu naik kereta bawah tanah ke kantor?",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: 'My supervisor ___ every report carefully.'",
          options: ["review", "reviews", "reviewing"],
          correctIndex: 1,
          explanation: "'My supervisor' adalah subjek tunggal (He/She), jadi pakai 'reviews'.",
        },
      ],
      order: 2,
    },
    {
      levelCode: "CEFR_A1",
      slug: "en-a1-present-continuous",
      pattern: "Subject + am / is / are + Verb-ing",
      title: "Present Continuous Tense (Sedang Berlangsung)",
      summary:
        "Menyatakan aktivitas yang sedang terjadi tepat saat berbicara (now, at the moment) atau proyek sementara yang sedang berjalan minggu/bulan ini.",
      examplesJson: [
        {
          native: "I am preparing my portfolio for a remote design job.",
          reading: "/aɪ æm prɪˈperɪŋ maɪ pɔːrtˈfoʊlioʊ/",
          translation: "Saya sedang menyiapkan portofolio untuk pekerjaan desain jarak jauh.",
        },
        {
          native: "Are they still waiting at Gate 5?",
          reading: "/ɑːr ðeɪ stɪl ˈweɪtɪŋ æt ɡeɪt faɪv/",
          translation: "Apakah mereka masih menunggu di Gerbang 5?",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: 'Look outside! It ___ heavily right now.'",
          options: ["rains", "is raining", "rained"],
          correctIndex: 1,
          explanation: "'Look outside!' + 'right now' menandakan kejadian yang sedang berlangsung ('is raining').",
        },
      ],
      order: 3,
    },
    {
      levelCode: "CEFR_A1",
      slug: "en-a1-articles-nouns",
      pattern: "a (bunyi konsonan) / an (bunyi vokal) / the (spesifik)",
      title: "Articles (a, an, the) & Countable vs Uncountable",
      summary:
        "Pilih 'a' atau 'an' berdasarkan BUNYI awal kata (an hour, a university), bukan sekadar huruf. Kata benda uncountable (advice, information, feedback, water) tidak memakai 'a/an' maupun akhiran '-s'.",
      examplesJson: [
        {
          native: "She waited for an hour at a university library.",
          reading: "/ʃiː ˈweɪtɪd fɔːr ən ˈaʊər æt ə ˌjuːnɪˈvɜːrsəti ˈlaɪbreri/",
          translation: "Ia menunggu selama satu jam di sebuah perpustakaan universitas.",
        },
        {
          native: "Thank you for the helpful information.",
          reading: "/θæŋk juː fɔːr ðə ˈhelpfl ˌɪnfərˈmeɪʃn/",
          translation: "Terima kasih atas informasi yang sangat membantu tersebut.",
        },
      ],
      quickChecksJson: [
        {
          question: "Pilih frasa yang benar secara tata bahasa:",
          options: ["an honest answer", "a honest answer", "an advices"],
          correctIndex: 0,
          explanation: "'Honest' dimulai bunyi vokal /ɑː/ (h bisu), jadi memakai 'an honest answer'.",
        },
      ],
      order: 4,
    },
    {
      levelCode: "CEFR_A2",
      slug: "en-a2-simple-past",
      pattern: "Subject + Verb-2 | Negatif/Tanya: did + Verb-1",
      title: "Simple Past Tense (Kejadian Lampau Selesai)",
      summary:
        "Dipakai untuk peristiwa yang terjadi dan selesai pada waktu lampau tertentu (yesterday, last week, in 2022). Ingat: setelah 'did' atau 'didn't', kata kerja kembali ke Verb-1!",
      examplesJson: [
        {
          native: "We visited Kyoto last autumn and tried authentic matcha.",
          reading: "/wiː ˈvɪzɪtɪd kiˈoʊtoʊ læst ˈɔːtəm/",
          translation: "Kami mengunjungi Kyoto musim gugur lalu dan mencoba matcha asli.",
        },
        {
          native: "Did you receive my confirmation email yesterday?",
          reading: "/dɪd juː rɪˈsiːv maɪ ˌkɑːnfərˈmeɪʃn ˈiːmeɪl/",
          translation: "Apakah Anda menerima email konfirmasi saya kemarin?",
        },
      ],
      quickChecksJson: [
        {
          question: "Pilih kalimat negatif Simple Past yang benar:",
          options: [
            "I didn't went to the office yesterday.",
            "I didn't go to the office yesterday.",
          ],
          correctIndex: 1,
          explanation: "Setelah 'didn't', kata kerja wajib kembali ke bentuk dasar Verb-1 ('go').",
        },
      ],
      order: 5,
    },
    {
      levelCode: "CEFR_A2",
      slug: "en-a2-will-vs-going-to",
      pattern: "Will + V1 (spontan/janji) vs am/is/are going to + V1 (rencana matang)",
      title: "Future Tense: Will vs Be Going To",
      summary:
        "Gunakan 'will' untuk keputusan spontan saat berbicara, tawaran bantuan, atau janji. Gunakan 'be going to' untuk rencana yang sudah diputuskan sebelumnya atau prediksi berdasarkan tanda nyata.",
      examplesJson: [
        {
          native: "Your bag looks heavy—I will help you carry it!",
          reading: "/aɪ wɪl help juː ˈkæri ɪt/",
          translation: "Tasmu tampak berat—aku bantu membawakannya ya! (spontan)",
        },
        {
          native: "We are going to launch the new course next Monday.",
          reading: "/wiː ɑːr ˈɡoʊɪŋ tuː lɔːntʃ ðə nuː kɔːrs/",
          translation: "Kami akan meluncurkan kursus baru Senin depan. (rencana matang)",
        },
      ],
      quickChecksJson: [
        {
          question: "Melihat awan hitam pekat di langit: 'Look at those dark clouds! It ___ rain soon.'",
          options: ["is going to", "going to", "will be"],
          correctIndex: 0,
          explanation: "Prediksi dengan bukti visual nyata di depan mata menggunakan 'be going to'.",
        },
      ],
      order: 6,
    },
    {
      levelCode: "CEFR_A2",
      slug: "en-a2-comparison",
      pattern: "Comparative (-er / more ...) | Superlative (the -est / the most ...)",
      title: "Degrees of Comparison (Perbandingan Kata Sifat)",
      summary:
        "Kata sifat pendek (1 suku kata: fast, big) ditambah -er / -est. Kata sifat panjang (2+ suku kata: convenient, expensive) memakai more / the most. Pengecualian penting: good → better → best; bad → worse → worst.",
      examplesJson: [
        {
          native: "Taking the express train is faster than driving during rush hour.",
          reading: "/ˈteɪkɪŋ ði ɪkˈspres treɪn ɪz ˈfæstər ðæn ˈdraɪvɪŋ/",
          translation: "Naik kereta ekspres lebih cepat daripada menyetir saat jam sibuk.",
        },
        {
          native: "This is the most comprehensive vocabulary guide I have ever used.",
          reading: "/ðɪs ɪz ðə moʊst ˌkɑːmprɪˈhensɪv voʊˈkæbjəleri ɡaɪd/",
          translation: "Ini adalah panduan kosakata terlengkap yang pernah saya gunakan.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: 'Her pronunciation is much ___ now than six months ago.'",
          options: ["gooder", "better", "more good"],
          correctIndex: 1,
          explanation: "Bentuk comparative tak beraturan dari 'good' adalah 'better'.",
        },
      ],
      order: 7,
    },
    {
      levelCode: "CEFR_A2",
      slug: "en-a2-past-vs-present-perfect",
      pattern: "Verb-2 (Past Simple) vs Have/Has + Verb-3 (Present Perfect)",
      title: "Perbedaan Simple Past & Present Perfect",
      summary:
        "Simple Past dipakai jika waktu lampaunya spesifik dan sudah selesai (yesterday, in 2022). Present Perfect dipakai untuk pengalaman hidup atau kejadian yang berdampak sampai sekarang (since, for, already, yet).",
      examplesJson: [
        {
          native: "I graduated from university in 2023.",
          reading: "/aɪ ˈɡrædʒueɪtɪd frʌm ˌjuːnɪˈvɜːrsəti ɪn 2023/",
          translation: "Saya lulus dari universitas pada tahun 2023.",
        },
        {
          native: "I have lived in Austin since January.",
          reading: "/aɪ hæv lɪvd ɪn ˈɔːstɪn sɪns ˈdʒænjueri/",
          translation: "Saya telah tinggal di Austin sejak Januari (dan masih tinggal di sana).",
        },
      ],
      quickChecksJson: [
        {
          question: "Pilih kalimat yang benar secara tata bahasa:",
          options: ["I have visited Tokyo last year.", "I visited Tokyo last year."],
          correctIndex: 1,
          explanation: "Penanda waktu lampau spesifik ('last year') wajib memakai Simple Past.",
        },
      ],
      order: 8,
    },
    {
      levelCode: "CEFR_A2",
      slug: "en-a2-modal-verbs",
      pattern: "Modal (Can / Could / Should / Must / Have to) + Base Verb",
      title: "Modal Verbs untuk Sopan Santun & Kewajiban",
      summary:
        "Kata kerja bantu modal selalu diikuti kata kerja dasar (Verb-1 tanpa 'to'). 'Could' lebih sopan daripada 'Can' saat meminta bantuan di kantor.",
      examplesJson: [
        {
          native: "Could you send me the updated invoice?",
          reading: "/kʊd juː send miː ði ˌʌpˈdeɪtɪd ˈɪnvɔɪs/",
          translation: "Bisakah Anda mengirimkan faktur yang diperbarui kepada saya?",
        },
        {
          native: "All visitors must wear a security badge.",
          reading: "/ɔːl ˈvɪzɪtərz mʌst wer ə sɪˈkjʊrəti bædʒ/",
          translation: "Semua pengunjung wajib mengenakan kartu identitas keamanan.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: 'You should ___ the contract before signing.'",
          options: ["to read", "read", "reading"],
          correctIndex: 1,
          explanation: "Setelah modal 'should', langsung diikuti Verb-1 ('read').",
        },
      ],
      order: 9,
    },
    {
      levelCode: "CEFR_B1",
      slug: "en-b1-conditionals",
      pattern: "Type 1: If + Present → Will + V1 | Type 2: If + Past → Would + V1 | Type 3: If + Had V3 → Would have V3",
      title: "Kalimat Pengandaian (Conditionals Tipe 1, 2 & 3)",
      summary:
        "Tipe 1 menyatakan kemungkinan nyata di masa depan. Tipe 2 menyatakan pengandaian imajinatif masa kini. Tipe 3 menyatakan penyesalan/pengandaian masa lalu yang sudah terjadi.",
      examplesJson: [
        {
          native: "If we finish early, we will review the presentation together.",
          reading: "/ɪf wiː ˈfɪnɪʃ ˈɜːrli wiː wɪl rɪˈvjuː ðə ˌpreznˈteɪʃn təˈɡeðər/",
          translation: "Jika kita selesai lebih awal, kita akan meninjau presentasi bersama.",
        },
        {
          native: "If I had known about the scholarship earlier, I would have applied.",
          reading: "/ɪf aɪ hæd noʊn əˈbaʊt ðə ˈskɑːlərʃɪp ˈɜːrliər/",
          translation: "Seandainya saya tahu soal beasiswa itu lebih awal, saya pasti sudah mendaftar.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi Conditional Tipe 1: 'If it rains tomorrow, we ___ the outdoor event.'",
          options: ["will postpone", "would postpone", "postponed"],
          correctIndex: 0,
          explanation: "Klausa 'If + Present' (rains) berpasangan dengan 'will + V1'.",
        },
      ],
      order: 10,
    },
    {
      levelCode: "CEFR_B1",
      slug: "en-b1-passive-voice",
      pattern: "Subject + be (is/are/was/were/has been/will be) + Past Participle (V3)",
      title: "Kalimat Pasif (Passive Voice)",
      summary:
        "Sangat sering dipakai dalam laporan bisnis, berita, prosedur teknis, dan tulisan akademik ketika fokus utamanya adalah tindakan atau hasil, bukan pelakunya.",
      examplesJson: [
        {
          native: "The shipment was delivered ahead of schedule.",
          reading: "/ðə ˈʃɪpmənt wəz dɪˈlɪvərd əˈhed əv ˈskedʒuːl/",
          translation: "Pengiriman tersebut telah diantarkan lebih cepat dari jadwal.",
        },
        {
          native: "English is spoken in over 70 countries.",
          reading: "/ˈɪŋɡlɪʃ ɪz ˈspoʊkən ɪn ˈoʊvər ˈsevnti ˈkʌntriz/",
          translation: "Bahasa Inggris dituturkan di lebih dari 70 negara.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi bentuk pasif: 'The new safety policy ___ next month.'",
          options: ["will implement", "will be implemented", "is implementing"],
          correctIndex: 1,
          explanation: "Bentuk pasif masa depan menggunakan 'will be + Verb-3' ('will be implemented').",
        },
      ],
      order: 11,
    },
    {
      levelCode: "CEFR_B2",
      slug: "en-b2-relative-clauses",
      pattern: "who (orang) / which (benda) / that / whose (kepemilikan) / where",
      title: "Relative Clauses (Klausa Penjelas)",
      summary:
        "Menggabungkan dua kalimat agar tulisan bisnis dan akademik lebih ringkas dan mengalir natural.",
      examplesJson: [
        {
          native: "The candidate who passed the technical test received an offer.",
          reading: "/ðə ˈkændɪdeɪt huː pæst ðə ˈteknɪkl test rɪˈsiːvd ən ˈɔːfər/",
          translation: "Kandidat yang lulus tes teknis itu menerima tawaran kerja.",
        },
        {
          native: "This is the software which automated our payroll system.",
          reading: "/ðɪs ɪz ðə ˈsɔːftwer wɪtʃ ˈɔːtəmeɪtɪd ˈaʊər ˈpeɪroʊl ˈsɪstəm/",
          translation: "Ini adalah perangkat lunak yang mengotomatiskan sistem penggajian kami.",
        },
      ],
      quickChecksJson: [
        {
          question: "Pilih kata ganti relatif yang tepat: 'The company ___ headquarters are in Boston is hiring.'",
          options: ["who", "whose", "which"],
          correctIndex: 1,
          explanation: "'Whose' menyatakan kepemilikan ('yang kantor pusatnya berada di Boston').",
        },
      ],
      order: 12,
    },
    {
      levelCode: "CEFR_B2",
      slug: "en-b2-ringkasan-16-tenses",
      pattern: "4 Waktu (Present / Past / Future / Past Future) × 4 Aspek (Simple / Continuous / Perfect / Perfect Continuous)",
      title: "Ringkasan Lengkap 12 / 16 Tenses Bahasa Inggris",
      summary:
        "Kunci menghafal 16 tenses tanpa pusing: cukup kombinasikan WAKTU (Present, Past, Future, Past Future) dengan ASPEK — Simple (rutin/selesai), Continuous (be + V-ing = sedang berlangsung), Perfect (have/had + V3 = sudah selesai sebelum titik waktu), dan Perfect Continuous (have/had been + V-ing = durasi berlangsung).",
      examplesJson: [
        {
          native: "Present: I study / I am studying / I have studied / I have been studying for 2 hours.",
          reading: "Simple | Continuous | Perfect | Perfect Continuous",
          translation: "Saya belajar (rutin) / sedang belajar / sudah belajar / sudah sedang belajar selama 2 jam.",
        },
        {
          native: "Past & Future: I worked / I was working / I had worked / By June, I will have completed B2.",
          reading: "Past Simple | Past Continuous | Past Perfect | Future Perfect",
          translation: "Saya bekerja / sedang bekerja (dulu) / telah selesai bekerja (sebelum kejadian lain) / Pada Juni nanti saya akan sudah menuntaskan B2.",
        },
      ],
      quickChecksJson: [
        {
          question: "Tenses mana yang tepat untuk menyatakan durasi dari 2022 sampai sekarang: 'She ___ at this company since 2022.'?",
          options: ["has been working", "was working", "will work"],
          correctIndex: 0,
          explanation: "Present Perfect Continuous ('has been working') menekankan aktivitas yang dimulai di masa lalu dan masih terus berlangsung hingga kini.",
        },
        {
          question: "Lengkapi Future Perfect: 'By next Friday, we ___ all 160 flashcards.'",
          options: ["will have reviewed", "are reviewing", "reviewed"],
          correctIndex: 0,
          explanation: "'By + waktu masa depan' berpasangan dengan Future Perfect ('will have + Verb-3').",
        },
      ],
      order: 13,
    },
    {
      levelCode: "TOEFL_IBT",
      slug: "en-toefl-contrast-connectors",
      pattern: "Although + Clause | Despite + Noun/V-ing | However, + Sentence",
      title: "Konektor Kontras Akademik (TOEFL Writing & Reading)",
      summary:
        "Membedakan struktur tata bahasa setelah konektor kontras sangat krusial di TOEFL iBT: 'Although/Even though' butuh klausa, 'Despite/In spite of' butuh frasa benda, 'However/Nevertheless' mengawali kalimat baru.",
      examplesJson: [
        {
          native: "Although solar panels are costly initially, they reduce long-term expenses.",
          reading: "/ɔːlˈðoʊ ˈsoʊlər ˈpænlz ɑːr ˈkɔːstli ɪˈnɪʃəli/",
          translation: "Meskipun panel surya mahal di awal, panel ini mengurangi biaya jangka panjang.",
        },
        {
          native: "Despite high initial costs, solar adoption continues to grow.",
          reading: "/dɪˈspaɪt haɪ ɪˈnɪʃəl kɔːsts/",
          translation: "Meskipun biaya awalnya tinggi, adopsi tenaga surya terus meningkat.",
        },
      ],
      quickChecksJson: [
        {
          question: "Lengkapi: '___ facing strict regulations, the startup expanded rapidly.'",
          options: ["Despite", "Although", "However"],
          correctIndex: 0,
          explanation: "'Facing strict regulations' adalah frasa gerund (V-ing), sehingga wajib memakai 'Despite'.",
        },
      ],
      order: 14,
    },
  ],
  flashcards: ENGLISH_THEMATIC_FLASHCARDS,
  examQuestions: [
    // =========================================================================
    // CEFR A1 (10 soal: 5 Reading + 5 Listening)
    // =========================================================================
    {
      levelCode: "CEFR_A1",
      section: ExamSection.READING,
      order: 1,
      promptJson: {
        instruction: "Pilih kata kerja yang paling tepat untuk melengkapi kalimat.",
        passage: "My brother ___ in a hospital as a nurse.",
        question: "Bentuk kata kerja yang benar untuk kalimat di atas adalah...",
      },
      optionsJson: [
        { id: "1", label: "work" },
        { id: "2", label: "works" },
        { id: "3", label: "working" },
        { id: "4", label: "are work" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "Subjek tunggal orang ketiga ('My brother') memakai akhiran -s pada Simple Present ('works').",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.READING,
      order: 2,
      promptJson: {
        instruction: "Bacalah pengumuman kantor berikut.",
        passage: "Notice: The cafeteria will close early at 2:00 PM on Friday for kitchen maintenance. Free coffee is available in the lobby.",
        question: "Mengapa kafetaria tutup lebih awal pada hari Jumat?",
      },
      optionsJson: [
        { id: "1", label: "Karena libur nasional" },
        { id: "2", label: "Karena ada perawatan/perbaikan dapur" },
        { id: "3", label: "Karena kehabisan kopi" },
        { id: "4", label: "Karena dipakai rapat direksi" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "'For kitchen maintenance' berarti untuk perawatan/pemeliharaan dapur.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.READING,
      order: 3,
      promptJson: {
        instruction: "Pilih preposisi yang paling tepat.",
        passage: "The English orientation starts ___ 9:30 AM ___ Room 204.",
        question: "Pasangan preposisi yang tepat adalah...",
      },
      optionsJson: [
        { id: "1", label: "at / in" },
        { id: "2", label: "on / at" },
        { id: "3", label: "in / on" },
        { id: "4", label: "to / from" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'At' dipakai untuk jam tepat (at 9:30 AM) dan 'in' dipakai untuk ruangan (in Room 204).",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.READING,
      order: 4,
      promptJson: {
        instruction: "Bacalah pesan singkat berikut.",
        passage: "Hi Maya, I missed the 8 AM bus, so I am taking the train instead. I will arrive at the office around 9:15. Sorry for the delay! — Daniel",
        question: "Bagaimana cara Daniel pergi ke kantor hari ini?",
      },
      optionsJson: [
        { id: "1", label: "Naik bus pukul 8 pagi" },
        { id: "2", label: "Naik kereta api" },
        { id: "3", label: "Berjalan kaki" },
        { id: "4", label: "Bekerja dari rumah" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "Daniel menulis 'I am taking the train instead' karena tertinggal bus.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.READING,
      order: 5,
      promptJson: {
        instruction: "Pilih jawaban yang paling tepat untuk percakapan restoran.",
        passage: "Waiter: Would you like anything to drink? Customer: ___",
        question: "Jawaban paling sopan dan sesuai konteks adalah...",
      },
      optionsJson: [
        { id: "1", label: "Yes, I would like a glass of iced water, please." },
        { id: "2", label: "Yes, I am a student." },
        { id: "3", label: "No, it is ten dollars." },
        { id: "4", label: "You are welcome." },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'I would like ... please' adalah cara sopan memesan makanan atau minuman.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.LISTENING,
      order: 6,
      promptJson: {
        instruction: "Dengarkan percakapan singkat berikut.",
        passage: "Woman: Excuse me, how much is this notebook? Man: It is four dollars and fifty cents.",
        question: "Berapa harga buku catatan tersebut?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "$4.15" },
        { id: "2", label: "$4.50" },
        { id: "3", label: "$5.40" },
        { id: "4", label: "$14.50" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "'Four dollars and fifty cents' berarti $4.50.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.LISTENING,
      order: 7,
      promptJson: {
        instruction: "Dengarkan informasi perjalanan berikut.",
        passage: "Attention passengers: The next train to Downtown will depart from Platform 3 in five minutes.",
        question: "Dari peron manakah kereta ke pusat kota akan berangkat?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Platform 1" },
        { id: "2", label: "Platform 3" },
        { id: "3", label: "Platform 5" },
        { id: "4", label: "Platform 8" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "Pengumuman menyebutkan 'will depart from Platform 3'.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.LISTENING,
      order: 8,
      promptJson: {
        instruction: "Dengarkan perkenalan diri berikut.",
        passage: "Hi, my name is Sarah. I live in Chicago, and I teach English at a community college.",
        question: "Apa profesi Sarah?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Dokter" },
        { id: "2", label: "Guru / pengajar Bahasa Inggris" },
        { id: "3", label: "Arsitek" },
        { id: "4", label: "Koki restoran" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "'I teach English at a community college' berarti ia mengajar Bahasa Inggris.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.LISTENING,
      order: 9,
      promptJson: {
        instruction: "Dengarkan percakapan telepon klinik berikut.",
        passage: "Receptionist: Good afternoon, City Clinic. Caller: Hello, I would like to book an appointment with Dr. Lee on Thursday afternoon.",
        question: "Kapan penelepon ingin membuat janji temu dengan Dr. Lee?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Selasa pagi" },
        { id: "2", label: "Kamis sore" },
        { id: "3", label: "Jumat malam" },
        { id: "4", label: "Sabtu pagi" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "'On Thursday afternoon' berarti pada Kamis siang/sore.",
    },
    {
      levelCode: "CEFR_A1",
      section: ExamSection.LISTENING,
      order: 10,
      promptJson: {
        instruction: "Dengarkan prakiraan cuaca berikut.",
        passage: "Good morning! Expect sunny skies this morning, but bring an umbrella because light rain is expected after 4 PM.",
        question: "Barang apa yang disarankan penyiar untuk dibawa?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Payung (umbrella)" },
        { id: "2", label: "Kacamata renang" },
        { id: "3", label: "Jaket salju tebal" },
        { id: "4", label: "Sarung tangan kulit" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Penyiar menyarankan 'bring an umbrella' karena diprediksi hujan ringan setelah jam 4 sore.",
    },

    // =========================================================================
    // CEFR A2 (6 soal: 3 Reading + 3 Listening)
    // =========================================================================
    {
      levelCode: "CEFR_A2",
      section: ExamSection.READING,
      order: 1,
      promptJson: {
        instruction: "Pilih bentuk kata kerja lampau yang benar.",
        passage: "Last weekend, my cousin and I ___ a traditional cooking class in Ubud, and we didn't ___ any recipes online.",
        question: "Pasangan kata kerja yang tepat adalah...",
      },
      optionsJson: [
        { id: "1", label: "took / use" },
        { id: "2", label: "take / used" },
        { id: "3", label: "took / used" },
        { id: "4", label: "taken / using" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Kalimat positif memakai Verb-2 ('took'), sedangkan setelah 'didn't' wajib kembali ke Verb-1 ('use').",
    },
    {
      levelCode: "CEFR_A2",
      section: ExamSection.READING,
      order: 2,
      promptJson: {
        instruction: "Bacalah email konfirmasi hotel berikut.",
        passage: "Dear Guest, Your reservation from May 10 to May 13 is confirmed. Check-in starts at 3:00 PM. Free airport shuttle runs every hour, but please email your flight number 24 hours in advance.",
        question: "Apa yang harus dilakukan tamu agar bisa menggunakan antar-jemput bandara gratis?",
      },
      optionsJson: [
        { id: "1", label: "Mengirim nomor penerbangan lewat email 24 jam sebelumnya" },
        { id: "2", label: "Membayar biaya tambahan saat check-in" },
        { id: "3", label: "Datang sebelum pukul 12 siang" },
        { id: "4", label: "Memesan kamar selama satu minggu" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Email meminta 'please email your flight number 24 hours in advance'.",
    },
    {
      levelCode: "CEFR_A2",
      section: ExamSection.READING,
      order: 3,
      promptJson: {
        instruction: "Pilih bentuk perbandingan (Comparative) yang benar.",
        passage: "Living near a subway station is much ___ than commuting two hours every day.",
        question: "Kata sifat perbandingan yang tepat adalah...",
      },
      optionsJson: [
        { id: "1", label: "more convenient" },
        { id: "2", label: "convenienter" },
        { id: "3", label: "most convenient" },
        { id: "4", label: "more conveniently" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'Convenient' memiliki 3 suku kata sehingga bentuk komparatifnya memakai 'more convenient'.",
    },
    {
      levelCode: "CEFR_A2",
      section: ExamSection.LISTENING,
      order: 4,
      promptJson: {
        instruction: "Dengarkan percakapan tentang rencana liburan berikut.",
        passage: "Man: Are you going to travel during the long weekend? Woman: Yes, I already booked a train to Yogyakarta to visit my grandparents.",
        question: "Mengapa wanita tersebut pergi ke Yogyakarta?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Untuk mengunjungi kakek-neneknya" },
        { id: "2", label: "Untuk menghadiri wawancara kerja" },
        { id: "3", label: "Untuk mengikuti kursus memasak" },
        { id: "4", label: "Untuk membeli laptop baru" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Ia mengatakan 'to visit my grandparents' (mengunjungi kakek-neneknya).",
    },
    {
      levelCode: "CEFR_A2",
      section: ExamSection.LISTENING,
      order: 5,
      promptJson: {
        instruction: "Dengarkan dialog di restoran berikut.",
        passage: "Guest: Excuse me, does this curry contain any peanuts? I have a nut allergy. Waiter: No peanuts at all—it is cooked with coconut milk, turmeric, and lemongrass.",
        question: "Apakah kari tersebut aman bagi tamu yang alergi kacang?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Ya, tidak mengandung kacang sama sekali" },
        { id: "2", label: "Tidak, dimasak dengan saus kacang" },
        { id: "3", label: "Pelayan tidak mengetahui komposisinya" },
        { id: "4", label: "Kari tersebut sudah habis" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Pelayan menegaskan 'No peanuts at all' (sama sekali tidak ada kacang).",
    },
    {
      levelCode: "CEFR_A2",
      section: ExamSection.LISTENING,
      order: 6,
      promptJson: {
        instruction: "Dengarkan pengumuman di bandara berikut.",
        passage: "Passengers on Flight 812 to Melbourne, please proceed to Gate B9. Boarding will begin in fifteen minutes, starting with families and passengers needing assistance.",
        question: "Siapa yang dipersilakan naik pesawat terlebih dahulu?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Keluarga dan penumpang yang membutuhkan bantuan khusus" },
        { id: "2", label: "Penumpang di kursi barisan paling belakang" },
        { id: "3", label: "Penumpang yang tidak membawa bagasi kabin" },
        { id: "4", label: "Seluruh penumpang masuk bersamaan" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'Starting with families and passengers needing assistance'.",
    },

    // =========================================================================
    // CEFR B1 (6 soal: 3 Reading + 3 Listening)
    // =========================================================================
    {
      levelCode: "CEFR_B1",
      section: ExamSection.READING,
      order: 1,
      promptJson: {
        instruction: "Bacalah memo internal perusahaan berikut.",
        passage: "Memo: Starting next Monday, all remote employees must enable two-factor authentication before accessing the project portal. If you encounter login issues, contact IT support via Slack rather than email for faster troubleshooting.",
        question: "Melalui saluran apa karyawan diminta menghubungi tim IT jika mengalami kendala login?",
      },
      optionsJson: [
        { id: "1", label: "Melalui Slack" },
        { id: "2", label: "Melalui email" },
        { id: "3", label: "Melalui surat pos" },
        { id: "4", label: "Datang langsung ke lobi" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'Contact IT support via Slack rather than email for faster troubleshooting'.",
    },
    {
      levelCode: "CEFR_B1",
      section: ExamSection.READING,
      order: 2,
      promptJson: {
        instruction: "Pilih struktur Conditional Tipe 2 yang tepat.",
        passage: "If our startup ___ a larger marketing budget, we would expand into three neighboring countries.",
        question: "Kata kerja yang tepat mengisi bagian kosong adalah...",
      },
      optionsJson: [
        { id: "1", label: "had" },
        { id: "2", label: "has" },
        { id: "3", label: "will have" },
        { id: "4", label: "having" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Conditional Tipe 2 (hipotesis masa kini) memakai 'If + Simple Past (had) → would + Verb-1'.",
    },
    {
      levelCode: "CEFR_B1",
      section: ExamSection.READING,
      order: 3,
      promptJson: {
        instruction: "Lengkapi kalimat Passive Voice berikut.",
        passage: "More than five hundred applications ___ since the scholarship portal opened last week.",
        question: "Bentuk pasif Present Perfect yang benar adalah...",
      },
      optionsJson: [
        { id: "1", label: "have been submitted" },
        { id: "2", label: "has been submitted" },
        { id: "3", label: "submitted" },
        { id: "4", label: "are submitting" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Subjek jamak ('applications') + penanda 'since last week' → 'have been submitted'.",
    },
    {
      levelCode: "CEFR_B1",
      section: ExamSection.LISTENING,
      order: 4,
      promptJson: {
        instruction: "Dengarkan kutipan wawancara kerja berikut.",
        passage: "Interviewer: How do you handle tight deadlines? Candidate: I prioritize critical deliverables first, communicate early if any blocker appears, and break big tasks into daily milestones.",
        question: "Apa langkah pertama kandidat saat menghadapi tenggat waktu yang ketat?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Memprioritaskan hasil kerja yang paling krusial terlebih dahulu" },
        { id: "2", label: "Menunda proyek sampai minggu berikutnya" },
        { id: "3", label: "Mengerjakan semua tugas kecil secara acak" },
        { id: "4", label: "Tidak memberi tahu tim jika ada hambatan" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Kandidat menjelaskan: 'I prioritize critical deliverables first'.",
    },
    {
      levelCode: "CEFR_B1",
      section: ExamSection.LISTENING,
      order: 5,
      promptJson: {
        instruction: "Dengarkan cuplikan siniar (podcast) tentang literasi digital berikut.",
        passage: "Host: Before sharing shocking headlines on social media, pause for thirty seconds and check whether two reputable news outlets report the same facts. That simple habit stops most misinformation.",
        question: "Kebiasaan sederhana apa yang disarankan pembawa acara untuk mencegah penyebaran hoaks?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Berhenti sejenak 30 detik dan cek ulang ke dua sumber berita tepercaya" },
        { id: "2", label: "Langsung membagikan berita agar teman tahu lebih cepat" },
        { id: "3", label: "Hanya membaca judul tanpa membuka tautan" },
        { id: "4", label: "Menghapus aplikasi berita dari ponsel" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Host menyarankan jeda 30 detik lalu cek ulang pada dua sumber berita kredibel.",
    },
    {
      levelCode: "CEFR_B1",
      section: ExamSection.LISTENING,
      order: 6,
      promptJson: {
        instruction: "Dengarkan percakapan dua rekan kerja berikut.",
        passage: "Woman: Could we reschedule Thursday's design review? I will be on a flight to Singapore. Man: Sure—how about Friday at 10 AM Jakarta time? Woman: That works perfectly for me.",
        question: "Kapan rapat tinjauan desain dijadwalkan ulang?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Jumat pukul 10.00 WIB" },
        { id: "2", label: "Kamis pukul 10.00 WIB" },
        { id: "3", label: "Senin pukul 14.00 WIB" },
        { id: "4", label: "Rapat dibatalkan selamanya" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Keduanya menyepakati jadwal baru: 'Friday at 10 AM Jakarta time'.",
    },

    // =========================================================================
    // TOEFL iBT (10 soal: 5 Reading + 5 Listening)
    // =========================================================================
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.READING,
      order: 1,
      promptJson: {
        instruction: "Bacalah kutipan teks akademik berikut dengan saksama.",
        passage: "Urban green roofs—rooftops covered with vegetation—absorb rainwater and significantly lower building cooling costs during summer. Although installation requires a higher initial budget than conventional roofs, long-term energy savings often offset the upfront expense within a decade.",
        question: "Menurut bacaan, apa keunggulan ekonomi jangka panjang dari atap hijau (green roofs)?",
      },
      optionsJson: [
        { id: "1", label: "Biaya pemasangannya jauh lebih murah daripada atap biasa" },
        { id: "2", label: "Penghematan energi jangka panjang dapat menutupi biaya pemasangan awal" },
        { id: "3", label: "Atap hijau tidak membutuhkan air hujan sama sekali" },
        { id: "4", label: "Atap hijau hanya efektif di musim dingin" },
      ],
      answerJson: { correctOptionId: "2" },
      explanation: "Kalimat terakhir menyatakan 'long-term energy savings often offset the upfront expense within a decade'.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.READING,
      order: 2,
      promptJson: {
        instruction: "Tentukan makna kata yang disorot sesuai konteks akademik.",
        passage: "Because freshwater scarcity has become prevalent in arid agricultural valleys, farmers are adopting drip irrigation to mitigate water loss.",
        question: "Kata 'mitigate' dalam kalimat tersebut paling dekat maknanya dengan...",
      },
      optionsJson: [
        { id: "1", label: "Reduce / lessen" },
        { id: "2", label: "Accelerate / speed up" },
        { id: "3", label: "Ignore / overlook" },
        { id: "4", label: "Measure / calculate" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'Mitigate water loss' berarti mengurangi atau menekan tingkat kehilangan air.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.READING,
      order: 3,
      promptJson: {
        instruction: "Pilih konektor akademik yang tepat.",
        passage: "___ the volcanic soil was rich in minerals, early settlers struggled with unpredictable rainfall.",
        question: "Kata hubung yang paling tepat mengisi bagian kosong adalah...",
      },
      optionsJson: [
        { id: "1", label: "Although" },
        { id: "2", label: "Despite" },
        { id: "3", label: "Because of" },
        { id: "4", label: "In addition to" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Bagian setelah titik-titik berupa klausa lengkap (Subjek 'the volcanic soil' + verb 'was'), sehingga harus memakai 'Although'.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.READING,
      order: 4,
      promptJson: {
        instruction: "Bacalah kutipan biologi kelautan berikut.",
        passage: "Coral reefs occupy less than one percent of the ocean floor, yet they sustain nearly a quarter of all marine species. Rising ocean temperatures trigger coral bleaching, a stress response in which corals expel the symbiotic algae that provide both their color and primary nutrients.",
        question: "Apa yang terjadi selama proses 'coral bleaching' menurut teks?",
      },
      optionsJson: [
        { id: "1", label: "Terumbu karang melepaskan alga simbiosis yang memberi warna dan nutrisi utamanya" },
        { id: "2", label: "Terumbu karang menyebar menutupi setengah dasar laut" },
        { id: "3", label: "Suhu laut yang dingin membuat karang tumbuh dua kali lebih cepat" },
        { id: "4", label: "Ikan laut memakan seluruh permukaan karang" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Teks menjelaskan bahwa dalam coral bleaching, 'corals expel the symbiotic algae that provide both their color and primary nutrients'.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.READING,
      order: 5,
      promptJson: {
        instruction: "Tentukan makna kata 'prevalent' berdasarkan konteks.",
        passage: "While handwritten ledgers were once universal in banking, cloud-based accounting platforms have become prevalent even among small rural cooperatives.",
        question: "Kata 'prevalent' paling dekat artinya dengan...",
      },
      optionsJson: [
        { id: "1", label: "Widespread / commonly used" },
        { id: "2", label: "Prohibited / illegal" },
        { id: "3", label: "Expensive / luxurious" },
        { id: "4", label: "Obsolete / forgotten" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "'Prevalent' berarti lazim atau tersebar luas digunakan ('widespread').",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.LISTENING,
      order: 6,
      promptJson: {
        instruction: "Dengarkan cuplikan kuliah singkat profesor berikut.",
        passage: "Professor: Unlike honeybees, which live in large permanent colonies, most native bee species are solitary. Each female builds her own small nest and gathers pollen independently—yet together they pollinate a huge share of wild crops.",
        question: "Apa poin utama yang ditekankan profesor mengenai mayoritas spesies lebah liar (native bees)?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Mereka hidup menyendiri (solitary), namun tetap berperan besar dalam penyerbukan" },
        { id: "2", label: "Mereka selalu tinggal di koloni raksasa seperti lebah madu" },
        { id: "3", label: "Mereka tidak mengumpulkan serbuk sari" },
        { id: "4", label: "Mereka sudah punah di seluruh dunia" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Profesor menekankan bahwa sebagian besar lebah liar bersifat 'solitary' tetapi secara kolektif menyerbuki banyak tanaman.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.LISTENING,
      order: 7,
      promptJson: {
        instruction: "Dengarkan percakapan mahasiswa dan pustakawan kampus.",
        passage: "Student: Hi, I need an archived journal from 1998 for my thesis, but it is not on the main shelf. Librarian: Journals published before 2005 are stored in the basement annex. You can submit an online request and pick it up within two hours.",
        question: "Apa yang harus dilakukan mahasiswa tersebut untuk mendapatkan jurnal tahun 1998?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Mengajukan permintaan online lalu mengambilnya dalam dua jam" },
        { id: "2", label: "Membeli jurnal baru di toko buku kampus" },
        { id: "3", label: "Menunggu sampai minggu depan" },
        { id: "4", label: "Mencari ulang di rak utama lantai tiga" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Pustakawan menjelaskan jurnal sebelum 2005 disimpan di basement annex dan bisa diminta online lalu diambil dalam 2 jam.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.LISTENING,
      order: 8,
      promptJson: {
        instruction: "Dengarkan penjelasan riset psikologi berikut.",
        passage: "Lecturer: Spaced repetition works because retrieving a memory right before you forget it strengthens neural pathways. Cramming the night before an exam creates short-term familiarity, not durable recall.",
        question: "Mengapa metode spaced repetition lebih efektif dibandingkan sistem kebut semalam (cramming)?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Mengingat kembali tepat sebelum lupa memperkuat jalur memori jangka panjang" },
        { id: "2", label: "Spaced repetition tidak membutuhkan latihan sama sekali" },
        { id: "3", label: "Cramming membutuhkan waktu bertahun-tahun" },
        { id: "4", label: "Spaced repetition hanya berguna untuk pelajaran matematika" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Dosen menjelaskan bahwa 'retrieving a memory right before you forget it strengthens neural pathways'.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.LISTENING,
      order: 9,
      promptJson: {
        instruction: "Dengarkan cuplikan kuliah ekonomi lingkungan berikut.",
        passage: "Professor: Carbon pricing puts a direct fee on emissions so companies have a financial incentive to adopt cleaner equipment. However, economists warn that without rebates for low-income households, energy bills can rise disproportionately.",
        question: "Solusi apa yang diingatkan para ekonom agar kebijakan harga karbon tidak membebani rumah tangga berpenghasilan rendah?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Memberikan potongan/pengembalian dana (rebates) bagi rumah tangga berpenghasilan rendah" },
        { id: "2", label: "Menghapus seluruh teknologi energi bersih" },
        { id: "3", label: "Menaikkan tarif listrik dua kali lipat untuk semua warga" },
        { id: "4", label: "Melarang perusahaan melaporkan emisi karbon" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Profesor menyebutkan 'without rebates for low-income households, energy bills can rise disproportionately'.",
    },
    {
      levelCode: "TOEFL_IBT",
      section: ExamSection.LISTENING,
      order: 10,
      promptJson: {
        instruction: "Dengarkan konsultasi mahasiswa dengan pembimbing akademik berikut.",
        passage: "Advisor: Your research proposal is ambitious, which is great, but interviewing two hundred participants in four weeks is not feasible. Narrow your sample to forty respondents and analyze their answers in greater depth.",
        question: "Apa saran utama pembimbing akademik kepada mahasiswa tersebut?",
        audioPlayLimit: 2,
      },
      optionsJson: [
        { id: "1", label: "Memperkecil sampel menjadi 40 responden dan menganalisisnya lebih mendalam" },
        { id: "2", label: "Menambah responden menjadi 500 orang" },
        { id: "3", label: "Mengganti topik penelitian sepenuhnya" },
        { id: "4", label: "Menghapus bagian wawancara dari skripsi" },
      ],
      answerJson: { correctOptionId: "1" },
      explanation: "Pembimbing menyarankan: 'Narrow your sample to forty respondents and analyze their answers in greater depth.'",
    },
  ],
};
