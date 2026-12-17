import {
  PrismaClient,
  ScriptCategory,
  ExerciseType,
  ExamSection,
} from "@prisma/client";

const prisma = new PrismaClient();

// 40 Jamo Hangul lengkap: 14 konsonan dasar, 5 konsonan ganda, 10 vokal dasar, 11 vokal gabungan
const HANGUL_40_JAMO: Array<{
  category: ScriptCategory;
  glyph: string;
  name: string;
  romanization: string;
  ipa: string;
  pronunciationTip: string;
  strokeCount: number;
  order: number;
}> = [
  // 14 Konsonan Dasar
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㄱ", name: "기역 (Giyeok)", romanization: "g / k", ipa: "k / ɡ", pronunciationTip: "Seperti 'k' ringan di awal kata, melembut jadi 'g' di tengah kata.", strokeCount: 1, order: 1 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㄴ", name: "니은 (Nieun)", romanization: "n", ipa: "n", pronunciationTip: "Sama seperti huruf 'n' dalam bahasa Indonesia.", strokeCount: 1, order: 2 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㄷ", name: "디귿 (Digeut)", romanization: "d / t", ipa: "t / d", pronunciationTip: "Seperti 't' ringan di awal kata, melembut jadi 'd' di antara vokal.", strokeCount: 2, order: 3 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㄹ", name: "리을 (Rieul)", romanization: "r / l", ipa: "ɾ / l", pronunciationTip: "Bunyi 'r' ketukan ringan di awal suku kata, dan 'l' jika jadi batchim (akhir).", strokeCount: 3, order: 4 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅁ", name: "미음 (Mieum)", romanization: "m", ipa: "m", pronunciationTip: "Sama seperti huruf 'm' dalam bahasa Indonesia.", strokeCount: 3, order: 5 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅂ", name: "비읍 (Bieup)", romanization: "b / p", ipa: "p / b", pronunciationTip: "Seperti 'p' lembut di awal kata, menjadi 'b' di antara vokal.", strokeCount: 4, order: 6 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅅ", name: "시옷 (Siot)", romanization: "s / sh", ipa: "s / ɕ", pronunciationTip: "Dibaca 's', namun berubah jadi 'sy' saat bertemu vokal ㅣ, ㅑ, ㅕ, ㅛ, ㅠ.", strokeCount: 2, order: 7 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅇ", name: "이응 (Ieung)", romanization: "- / ng", ipa: "∅ / ŋ", pronunciationTip: "Tidak berbunyi di awal suku kata, berbunyi 'ng' jika berada di posisi akhir (batchim).", strokeCount: 1, order: 8 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅈ", name: "지읒 (Jieut)", romanization: "j / ch", ipa: "tɕ / dʑ", pronunciationTip: "Antara 'c' lembut dan 'j' di awal, menjadi 'j' jelas di tengah kata.", strokeCount: 3, order: 9 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅊ", name: "치읓 (Chieut)", romanization: "ch", ipa: "tɕʰ", pronunciationTip: "Bunyi 'c' disertai hembusan angin kuat (aspirasi).", strokeCount: 4, order: 10 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅋ", name: "키읔 (Kieuk)", romanization: "k", ipa: "kʰ", pronunciationTip: "Bunyi 'k' disertai hembusan napas kuat.", strokeCount: 2, order: 11 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅌ", name: "티읕 (Tieut)", romanization: "t", ipa: "tʰ", pronunciationTip: "Bunyi 't' disertai hembusan napas kuat.", strokeCount: 3, order: 12 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅍ", name: "피읖 (Pieup)", romanization: "p", ipa: "pʰ", pronunciationTip: "Bunyi 'p' disertai hembusan napas kuat.", strokeCount: 4, order: 13 },
  { category: ScriptCategory.CONSONANT_BASIC, glyph: "ㅎ", name: "히읗 (Hieut)", romanization: "h", ipa: "h", pronunciationTip: "Sama seperti 'h', sering melebur tipis saat berada di antara vokal.", strokeCount: 3, order: 14 },

  // 5 Konsonan Ganda (Ssang-jaeum)
  { category: ScriptCategory.CONSONANT_DOUBLE, glyph: "ㄲ", name: "쌍기역 (Ssang-giyeok)", romanization: "kk", ipa: "k͈", pronunciationTip: "Bunyi 'k' tegas dan ditekan tanpa hembusan udara, mirip 'k' pada kata 'kaki'.", strokeCount: 2, order: 15 },
  { category: ScriptCategory.CONSONANT_DOUBLE, glyph: "ㄸ", name: "쌍디귿 (Ssang-digeut)", romanization: "tt", ipa: "t͈", pronunciationTip: "Bunyi 't' tegas tanpa hembusan angin, mirip 't' pada kata 'tali'.", strokeCount: 4, order: 16 },
  { category: ScriptCategory.CONSONANT_DOUBLE, glyph: "ㅃ", name: "쌍비읍 (Ssang-bieup)", romanization: "pp", ipa: "p͈", pronunciationTip: "Bunyi 'p' tegas tanpa hembusan angin, mirip 'p' pada kata 'pagi'.", strokeCount: 8, order: 17 },
  { category: ScriptCategory.CONSONANT_DOUBLE, glyph: "ㅆ", name: "쌍시옷 (Ssang-siot)", romanization: "ss", ipa: "s͈", pronunciationTip: "Bunyi 's' yang tajam dan ditekan kuat.", strokeCount: 4, order: 18 },
  { category: ScriptCategory.CONSONANT_DOUBLE, glyph: "ㅉ", name: "쌍지읒 (Ssang-jieut)", romanization: "jj", ipa: "tɕ͈", pronunciationTip: "Bunyi 'c' tegas tanpa hembusan udara.", strokeCount: 6, order: 19 },

  // 10 Vokal Dasar
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅏ", name: "아 (A)", romanization: "a", ipa: "a", pronunciationTip: "Seperti 'a' pada kata 'apa'.", strokeCount: 2, order: 20 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅑ", name: "야 (Ya)", romanization: "ya", ipa: "ja", pronunciationTip: "Seperti 'ya' pada kata 'yakin'.", strokeCount: 3, order: 21 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅓ", name: "어 (Eo)", romanization: "eo", ipa: "ʌ", pronunciationTip: "Buka mulut agak lebar seperti mengucapkan 'o' tetapi lidah rileks ke belakang.", strokeCount: 2, order: 22 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅕ", name: "여 (Yeo)", romanization: "yeo", ipa: "jʌ", pronunciationTip: "Gabungan bunyi 'y' diikuti vokal 'eo'.", strokeCount: 3, order: 23 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅗ", name: "오 (O)", romanization: "o", ipa: "o", pronunciationTip: "Bibir dibulatkan penuh seperti 'o' pada kata 'toko'.", strokeCount: 2, order: 24 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅛ", name: "요 (Yo)", romanization: "yo", ipa: "jo", pronunciationTip: "Seperti 'yo' pada kata 'yoga'.", strokeCount: 3, order: 25 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅜ", name: "우 (U)", romanization: "u", ipa: "u", pronunciationTip: "Seperti 'u' pada kata 'buku'.", strokeCount: 2, order: 26 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅠ", name: "유 (Yu)", romanization: "yu", ipa: "ju", pronunciationTip: "Seperti 'yu' pada kata 'yuran'.", strokeCount: 3, order: 27 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅡ", name: "으 (Eu)", romanization: "eu", ipa: "ɯ", pronunciationTip: "Tarik sudut bibir melebar seperti tersenyum sambil mengucapkan 'e' pada kata 'elang'.", strokeCount: 1, order: 28 },
  { category: ScriptCategory.VOWEL_BASIC, glyph: "ㅣ", name: "이 (I)", romanization: "i", ipa: "i", pronunciationTip: "Seperti 'i' pada kata 'ini'.", strokeCount: 1, order: 29 },

  // 11 Vokal Gabungan (Bokhap-moeum)
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅐ", name: "애 (Ae)", romanization: "ae", ipa: "ɛ", pronunciationTip: "Seperti 'e' pada kata 'bebek'.", strokeCount: 3, order: 30 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅒ", name: "얘 (Yae)", romanization: "yae", ipa: "jɛ", pronunciationTip: "Bunyi 'y' diikuti 'ae'.", strokeCount: 4, order: 31 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅔ", name: "에 (E)", romanization: "e", ipa: "e", pronunciationTip: "Dalam percakapan modern sangat mirip dengan ㅐ ('e' pada 'enak').", strokeCount: 3, order: 32 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅖ", name: "예 (Ye)", romanization: "ye", ipa: "je", pronunciationTip: "Seperti 'ye' pada kata 'yes'.", strokeCount: 4, order: 33 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅘ", name: "와 (Wa)", romanization: "wa", ipa: "wa", pronunciationTip: "Gabungan ㅗ + ㅏ, dibaca 'wa'.", strokeCount: 4, order: 34 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅙ", name: "왜 (Wae)", romanization: "wae", ipa: "wɛ", pronunciationTip: "Gabungan ㅗ + ㅐ, dibaca 'we'.", strokeCount: 5, order: 35 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅚ", name: "외 (Oe)", romanization: "oe / we", ipa: "we", pronunciationTip: "Secara umum dilafalkan mirip 'we' dalam percakapan sehari-hari.", strokeCount: 3, order: 36 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅝ", name: "워 (Wo)", romanization: "wo", ipa: "wʌ", pronunciationTip: "Gabungan ㅜ + ㅓ, dibaca 'wo'.", strokeCount: 4, order: 37 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅞ", name: "웨 (We)", romanization: "we", ipa: "we", pronunciationTip: "Gabungan ㅜ + ㅔ, dibaca 'we'.", strokeCount: 5, order: 38 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅟ", name: "위 (Wi)", romanization: "wi", ipa: "wi", pronunciationTip: "Gabungan ㅜ + ㅣ, dibaca 'wi'.", strokeCount: 3, order: 39 },
  { category: ScriptCategory.VOWEL_COMPOUND, glyph: "ㅢ", name: "의 (Ui)", romanization: "ui / eui", ipa: "ɰi", pronunciationTip: "Gabungan cepat ㅡ + ㅣ; jika sebagai partikel kepemilikan sering dibaca 'e'.", strokeCount: 2, order: 40 },
];

async function seedKorea() {
  console.log("Memulai seed modul Bahasa Korea...");

  // 1. Registrasi Bahasa Korea
  const korean = await prisma.language.upsert({
    where: { code: "ko" },
    update: {},
    create: {
      code: "ko",
      name: "Bahasa Korea",
      nativeName: "한국어",
      certName: "TOPIK I-II & EPS-TOPIK",
      scriptRoute: "/hangul",
      accentColor: "#0284C7",
      isActive: true,
    },
  });

  // 2. Seed 40 Jamo Hangul
  for (const jamo of HANGUL_40_JAMO) {
    await prisma.scriptCharacter.upsert({
      where: {
        languageCode_glyph: { languageCode: korean.code, glyph: jamo.glyph },
      },
      update: {
        pronunciationTip: jamo.pronunciationTip,
        order: jamo.order,
      },
      create: {
        languageCode: korean.code,
        category: jamo.category,
        glyph: jamo.glyph,
        name: jamo.name,
        romanization: jamo.romanization,
        ipa: jamo.ipa,
        pronunciationTip: jamo.pronunciationTip,
        strokeOrderJson: { count: jamo.strokeCount },
        audioUrl: `/audio/ko/jamo/${jamo.order}.mp3`,
        order: jamo.order,
      },
    });
  }

  // 3. Seed Level TOPIK I-II & EPS-TOPIK (100% Gratis Semua Level)
  const levelsData = [
    {
      code: "TOPIK_1",
      title: "TOPIK I (Level 1)",
      description: "Dasar percakapan sehari-hari, perkenalan, angka, dan 800 kosakata pemula.",
      order: 1,
      examConfigJson: {
        durationMinutes: 100,
        sections: ["LISTENING", "READING"],
        maxScore: 200,
        passThreshold: 80,
      },
    },
    {
      code: "TOPIK_2",
      title: "TOPIK I (Level 2)",
      description: "Komunikasi rutin di fasilitas umum, belanja, dan 1.500-2.000 kosakata.",
      order: 2,
      examConfigJson: {
        durationMinutes: 100,
        sections: ["LISTENING", "READING"],
        maxScore: 200,
        passThreshold: 140,
      },
    },
    {
      code: "TOPIK_3",
      title: "TOPIK II (Level 3)",
      description: "Pemahaman teks menengah, opini sederhana, dan pengantar menulis.",
      order: 3,
      examConfigJson: {
        durationMinutes: 180,
        sections: ["LISTENING", "WRITING", "READING"],
        maxScore: 300,
        passThreshold: 120,
      },
    },
    {
      code: "TOPIK_4",
      title: "TOPIK II (Level 4)",
      description: "Bahasa kerja profesional, artikel berita, dan esai terstruktur.",
      order: 4,
      examConfigJson: {
        durationMinutes: 180,
        sections: ["LISTENING", "WRITING", "READING"],
        maxScore: 300,
        passThreshold: 150,
      },
    },
    {
      code: "EPS_TOPIK_CBT",
      title: "EPS-TOPIK CBT (Kerja G to G)",
      description: "Persiapan ujian kerja resmi ke Korea Selatan (manufaktur, perikanan, keselamatan kerja).",
      order: 5,
      examConfigJson: {
        durationMinutes: 50,
        sections: ["READING", "LISTENING"],
        totalQuestions: 40,
        maxScore: 200,
        passThreshold: 110,
      },
    },
  ];

  const createdLevels: Record<string, string> = {};
  for (const lvl of levelsData) {
    const rec = await prisma.level.upsert({
      where: { languageCode_code: { languageCode: korean.code, code: lvl.code } },
      update: { examConfigJson: lvl.examConfigJson },
      create: { languageCode: korean.code, ...lvl },
    });
    createdLevels[lvl.code] = rec.id;
  }

  // 4. Contoh Unit TOPIK 1 + 2 Pelajaran + Latihan Multi-Tipe
  const unit1 = await prisma.unit.upsert({
    where: { levelId_order: { levelId: createdLevels["TOPIK_1"], order: 1 } },
    update: {},
    create: {
      levelId: createdLevels["TOPIK_1"],
      title: "Unit 1: Perkenalan Diri dan Salam",
      description: "Belajar menyapa sopan, menyebut nama, negara asal, dan pekerjaan.",
      order: 1,
    },
  });

  const lesson1 = await prisma.lesson.upsert({
    where: { slug: "ko-topik1-u1-salam-perkenalan" },
    update: {},
    create: {
      unitId: unit1.id,
      slug: "ko-topik1-u1-salam-perkenalan",
      title: "Salam Sopan & Memperkenalkan Nama",
      description: "Menggunakan 안녕하세요 dan pola N + 이에요/예요.",
      order: 1,
      xpReward: 25,
      estimatedMinutes: 5,
    },
  });

  const exercisesLesson1 = [
    {
      order: 1,
      type: ExerciseType.MULTIPLE_CHOICE,
      promptJson: {
        question: "Apa arti ungkapan sapaan sopan di bawah ini?",
        targetText: "안녕하세요",
        romanization: "an-nyeong-ha-se-yo",
      },
      optionsJson: [
        { id: "a", label: "Halo / Apa kabar?" },
        { id: "b", label: "Terima kasih banyak" },
        { id: "c", label: "Maafkan saya" },
        { id: "d", label: "Sampai jumpa besok" },
      ],
      answerJson: { correctOptionId: "a" },
      audioUrl: "/audio/ko/topik1/annyeonghaseyo.mp3",
      explanation: "안녕하세요 adalah salam sopan serbaguna yang dipakai pagi, siang, maupun malam.",
    },
    {
      order: 2,
      type: ExerciseType.LISTENING_CHOICE,
      promptJson: {
        question: "Dengarkan audio, lalu pilih arti yang tepat.",
        hint: "Perhatikan pelafalan batchim ㅂ yang berubah menjadi 'm' sebelum ㄴ.",
      },
      optionsJson: [
        { id: "a", label: "Permisi" },
        { id: "b", label: "Terima kasih" },
        { id: "c", label: "Tidak apa-apa" },
        { id: "d", label: "Selamat makan" },
      ],
      answerJson: { correctOptionId: "b" },
      audioUrl: "/audio/ko/topik1/gamsahamnida.mp3",
      explanation: "감사합니다 ditulis 'gam-sa-hap-ni-da' tetapi dilafalkan [감사함니다] (gam-sa-ham-ni-da) karena aturan nasalisasi.",
    },
    {
      order: 3,
      type: ExerciseType.WORD_ORDER,
      promptJson: {
        question: "Susun kata berikut menjadi: 'Saya adalah orang Indonesia.'",
      },
      optionsJson: ["저는", "인도네시아", "사람", "이에요"],
      answerJson: { orderedTokens: ["저는", "인도네시아", "사람", "이에요"] },
      explanation: "Struktur kalimat Korea adalah Subjek + Objek/Predikat. Karena '사람' berakhir konsonan (batchim ㅁ), gunakan 이에요.",
    },
    {
      order: 4,
      type: ExerciseType.FILL_BLANK,
      promptJson: {
        question: "Lengkapi kalimat perkenalan berikut: 저는 학생___ (Saya adalah pelajar).",
        hint: "Kata 학생 berakhir dengan konsonan akhir ㅇ (batchim).",
      },
      optionsJson: [
        { id: "a", label: "이에요" },
        { id: "b", label: "예요" },
      ],
      answerJson: { correctOptionId: "a", acceptedAnswers: ["이에요"] },
      explanation: "Kata benda berakhiran konsonan (batchim) memakai 이에요, sedangkan berakhiran vokal memakai 예요.",
    },
  ];

  for (const ex of exercisesLesson1) {
    await prisma.exercise.upsert({
      where: { lessonId_order: { lessonId: lesson1.id, order: ex.order } },
      update: {},
      create: { lessonId: lesson1.id, ...ex },
    });
  }

  // 5. Seed Grammar Point dengan perbandingan Honorifics
  await prisma.grammarPoint.upsert({
    where: { slug: "ko-topik1-ieyo-yeyo" },
    update: {},
    create: {
      languageCode: korean.code,
      levelCode: "TOPIK_1",
      slug: "ko-topik1-ieyo-yeyo",
      pattern: "Kata Benda + 이에요 / 예요",
      title: "Menyatakan Identitas ('Adalah ...')",
      summary: "Digunakan di akhir kata benda untuk menyatakan identitas secara sopan kasual. Pilih 이에요 jika kata benda berakhir konsonan (batchim), dan 예요 jika berakhir vokal.",
      honorificsJson: {
        banmal: "야 / 이야 (Sangat akrab / sebaya)",
        haeyoche: "예요 / 이에요 (Sopan sehari-hari)",
        hasipsioche: "입니다 (Formal / presentasi / wawancara)",
      },
      examplesJson: [
        {
          native: "저는 한국어 학생이에요.",
          reading: "jeo-neun han-guk-eo hak-saeng-i-e-yo.",
          pronunciationNote: "한국어 dilafalkan [한구거]",
          translation: "Saya adalah pelajar bahasa Korea.",
        },
        {
          native: "여기는 공장 사무실이에요.",
          reading: "yeo-gi-neun gong-jang sa-mu-sil-i-e-yo.",
          pronunciationNote: "사무실이에요 dilafalkan [사무시리에요]",
          translation: "Di sini adalah kantor pabrik.",
        },
      ],
      quickChecksJson: [
        {
          question: "Bentuk sopan yang tepat untuk kata 의자 (kursi) adalah...",
          options: ["의자이에요", "의자예요"],
          correctIndex: 1,
          explanation: "의자 berakhir dengan vokal ㅏ tanpa batchim, sehingga memakai 예요.",
        },
      ],
      order: 1,
    },
  });

  // 6. Seed Flashcards TOPIK 1 (termasuk catatan pelafalan Batchim)
  const flashcards = [
    {
      front: "한국어",
      reading: "han-guk-eo",
      pronunciationNote: "[한구거] konsonan ㄱ berpindah ke suku kata vokal berikutnya (liaison).",
      meaning: "Bahasa Korea",
      exampleSentence: "저는 한국어를 공부해요.",
      exampleMeaning: "Saya belajar bahasa Korea.",
    },
    {
      front: "감사합니다",
      reading: "gam-sa-hap-ni-da",
      pronunciationNote: "[감사함니다] batchim ㅂ bertemu ㄴ berubah bunyi menjadi ㅁ.",
      meaning: "Terima kasih (formal)",
      exampleSentence: "도와주셔서 감사합니다.",
      exampleMeaning: "Terima kasih sudah membantu.",
    },
    {
      front: "안전모",
      reading: "an-jeon-mo",
      pronunciationNote: "Kosakata wajib EPS-TOPIK (keselamatan kerja).",
      meaning: "Helm pengaman (safety helmet)",
      exampleSentence: "작업장에서는 안전모를 꼭 쓰세요.",
      exampleMeaning: "Di area kerja, pastikan selalu memakai helm pengaman.",
    },
    {
      front: "출입 금지",
      reading: "chul-ip geum-ji",
      pronunciationNote: "[추립 금지] batchim ㄹ pindah ke vokal ㅣ.",
      meaning: "Dilarang masuk",
      exampleSentence: "관계자 외 출입 금지입니다.",
      exampleMeaning: "Selain petugas yang berkepentingan dilarang masuk.",
    },
  ];

  for (const fc of flashcards) {
    await prisma.flashcard.upsert({
      where: { languageCode_front: { languageCode: korean.code, front: fc.front } },
      update: {},
      create: {
        languageCode: korean.code,
        levelCode: "TOPIK_1",
        lessonId: lesson1.id,
        ...fc,
      },
    });
  }

  // 7. Seed Contoh Paket Soal Ujian EPS-TOPIK CBT (Reading & Listening)
  const epsLevelId = createdLevels["EPS_TOPIK_CBT"];
  const existingEpsCount = await prisma.examQuestion.count({
    where: { levelId: epsLevelId },
  });

  if (existingEpsCount === 0) {
    await prisma.examQuestion.createMany({
      data: [
        {
          levelId: epsLevelId,
          section: ExamSection.READING,
          order: 1,
          promptJson: {
            instruction: "Pilih arti yang paling tepat untuk rambu keselamatan berikut.",
            question: "Tanda '화기 엄금' di dinding gudang pabrik berarti...",
          },
          optionsJson: [
            { id: "1", label: "Wajib memakai masker debu" },
            { id: "2", label: "Dilarang menyalakan api / mudah terbakar" },
            { id: "3", label: "Hati-hati lantai licin" },
            { id: "4", label: "Area parkir forklift" },
          ],
          answerJson: { correctOptionId: "2" },
          imageUrl: "/images/exams/eps-no-fire.png",
          explanation: "화기 (api/bahan pemantik api) + 엄금 (larangan keras) berarti dilarang keras menyalakan api.",
        },
        {
          levelId: epsLevelId,
          section: ExamSection.READING,
          order: 2,
          promptJson: {
            instruction: "Pilih kata yang paling tepat untuk mengisi bagian kosong.",
            passage: "기계를 고칠 때는 먼저 전원을 (        ) 작업해야 합니다.",
            question: "Lengkapi kalimat prosedur keselamatan mesin di atas.",
          },
          optionsJson: [
            { id: "1", label: "켜고 (menyalakan lalu)" },
            { id: "2", label: "끄고 (mematikan lalu)" },
            { id: "3", label: "열고 (membuka lalu)" },
            { id: "4", label: "닫고 (menutup lalu)" },
          ],
          answerJson: { correctOptionId: "2" },
          explanation: "Saat memperbaiki mesin (기계를 고칠 때), sumber listrik (전원) wajib dimatikan terlebih dahulu (끄고).",
        },
        {
          levelId: epsLevelId,
          section: ExamSection.LISTENING,
          order: 3,
          promptJson: {
            instruction: "Dengarkan percakapan dua pekerja berikut, lalu jawab pertanyaannya.",
            question: "Apa yang akan dilakukan pekerja pria setelah percakapan ini?",
            audioPlayLimit: 2,
          },
          optionsJson: [
            { id: "1", label: "Mengambil sarung tangan pengaman di gudang" },
            { id: "2", label: "Pulang lebih awal karena sakit" },
            { id: "3", label: "Makan siang di kantin perusahaan" },
            { id: "4", label: "Melapor ke mandor tentang mesin rusak" },
          ],
          answerJson: { correctOptionId: "1" },
          audioUrl: "/audio/ko/eps/listening-01.mp3",
          explanation: "Dalam dialog, mandor mengingatkan untuk memakai 안전장갑 (sarung tangan pengaman) yang disimpan di 창고 (gudang).",
        },
      ],
    });
  }

  console.log("Seed modul Bahasa Korea selesai: 40 Jamo, 5 Level, Unit TOPIK 1, Grammar, Flashcard, dan soal EPS-TOPIK.");
}

seedKorea()
  .catch((err) => {
    console.error("Gagal menjalankan seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
