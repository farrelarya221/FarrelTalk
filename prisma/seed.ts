import { PrismaClient, type Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { ENGLISH_PACK } from "./data/lang-en";
import { FRENCH_PACK } from "./data/lang-fr";
import { GERMAN_PACK } from "./data/lang-de";
import { JAPANESE_PACK } from "./data/lang-ja";
import { KOREAN_PACK } from "./data/lang-ko";
import { MANDARIN_PACK } from "./data/lang-zh";
import { JAPANESE_92_KANA, MANDARIN_47_PINYIN } from "./data/scripts-ja-zh";
import { KO_FASE1_FLASHCARDS } from "./data/vocab-fase1-ko";
import { JA_FASE1_FLASHCARDS } from "./data/vocab-fase1-ja";
import { EN_FASE1_FLASHCARDS } from "./data/vocab-fase1-en";
import { DE_FASE1_FLASHCARDS } from "./data/vocab-fase1-de";
import { FR_FASE1_FLASHCARDS } from "./data/vocab-fase1-fr";
import { ZH_FASE1_FLASHCARDS } from "./data/vocab-fase1-zh";
import { KO_FASE2_FLASHCARDS } from "./data/vocab-fase2-ko";
import { JA_FASE2_FLASHCARDS } from "./data/vocab-fase2-ja";
import { EN_FASE2_FLASHCARDS } from "./data/vocab-fase2-en";
import { DE_FASE2_FLASHCARDS } from "./data/vocab-fase2-de";
import { FR_FASE2_FLASHCARDS } from "./data/vocab-fase2-fr";
import { ZH_FASE2_FLASHCARDS } from "./data/vocab-fase2-zh";
import { KO_FASE3_FLASHCARDS } from "./data/vocab-fase3-ko";
import { JA_FASE3_FLASHCARDS } from "./data/vocab-fase3-ja";
import { EN_FASE3_FLASHCARDS } from "./data/vocab-fase3-en";
import { DE_FASE3_FLASHCARDS } from "./data/vocab-fase3-de";
import { FR_FASE3_FLASHCARDS } from "./data/vocab-fase3-fr";
import { ZH_FASE3_FLASHCARDS } from "./data/vocab-fase3-zh";
import { KO_GRAMMAR_EXT } from "./data/grammar-ext-ko";
import { JA_GRAMMAR_EXT } from "./data/grammar-ext-ja";
import { EN_GRAMMAR_EXT } from "./data/grammar-ext-en";
import { DE_GRAMMAR_EXT } from "./data/grammar-ext-de";
import { FR_GRAMMAR_EXT } from "./data/grammar-ext-fr";
import { ZH_GRAMMAR_EXT } from "./data/grammar-ext-zh";
import type { FlashcardSeedItem, GrammarSeedItem, LanguagePackSeed } from "./data/types";

type LangCode = LanguagePackSeed["languageCode"];

/**
 * Paket ekspansi kosakata (Fase 1 → Fase 2 → Fase 3) per bahasa.
 * Hanya dipakai di server saat seed — tidak pernah masuk bundle klien.
 * Urutan penting: entri yang lebih awal menang jika `front` sama (ID lama tidak pernah berubah).
 */
const EXPANSION_BY_LANG: Record<LangCode, FlashcardSeedItem[][]> = {
  ko: [KO_FASE1_FLASHCARDS, KO_FASE2_FLASHCARDS, KO_FASE3_FLASHCARDS],
  ja: [JA_FASE1_FLASHCARDS, JA_FASE2_FLASHCARDS, JA_FASE3_FLASHCARDS],
  en: [EN_FASE1_FLASHCARDS, EN_FASE2_FLASHCARDS, EN_FASE3_FLASHCARDS],
  de: [DE_FASE1_FLASHCARDS, DE_FASE2_FLASHCARDS, DE_FASE3_FLASHCARDS],
  fr: [FR_FASE1_FLASHCARDS, FR_FASE2_FLASHCARDS, FR_FASE3_FLASHCARDS],
  zh: [ZH_FASE1_FLASHCARDS, ZH_FASE2_FLASHCARDS, ZH_FASE3_FLASHCARDS],
};

/** Grammar tambahan per bahasa — slug baru saja, tidak pernah menimpa slug grammar lama. */
const GRAMMAR_EXT_BY_LANG: Record<LangCode, GrammarSeedItem[]> = {
  ko: KO_GRAMMAR_EXT,
  ja: JA_GRAMMAR_EXT,
  en: EN_GRAMMAR_EXT,
  de: DE_GRAMMAR_EXT,
  fr: FR_GRAMMAR_EXT,
  zh: ZH_GRAMMAR_EXT,
};

function extractLegacyTopic(note?: string): string | undefined {
  if (!note) return undefined;
  const match = note.match(/^\[Tema:\s*([^\]]+)\]/);
  return match ? match[1].trim() : undefined;
}

const prisma = new PrismaClient();

const ALL_PACKS: LanguagePackSeed[] = [
  KOREAN_PACK,
  JAPANESE_PACK,
  ENGLISH_PACK,
  GERMAN_PACK,
  FRENCH_PACK,
  MANDARIN_PACK,
];

async function seedPack(pack: LanguagePackSeed) {
  console.log(`→ Menyemai paket bahasa [${pack.languageCode.toUpperCase()}]...`);

  // 1. Levels
  const levelIdByCode = new Map<string, string>();
  for (const lvl of pack.levels) {
    const record = await prisma.level.upsert({
      where: {
        languageCode_code: {
          languageCode: pack.languageCode,
          code: lvl.code,
        },
      },
      update: {
        title: lvl.title,
        description: lvl.description,
        order: lvl.order,
        examConfigJson: lvl.examConfigJson,
      },
      create: {
        languageCode: pack.languageCode,
        code: lvl.code,
        title: lvl.title,
        description: lvl.description,
        order: lvl.order,
        examConfigJson: lvl.examConfigJson,
      },
    });
    levelIdByCode.set(lvl.code, record.id);
  }

  // 2. Units, Lessons, Exercises
  const lessonIdBySlug = new Map<string, string>();
  for (const unitSeed of pack.units) {
    const levelId = levelIdByCode.get(unitSeed.levelCode);
    if (!levelId) {
      throw new Error(
        `Level ${unitSeed.levelCode} tidak ditemukan untuk bahasa ${pack.languageCode}`
      );
    }

    const unit = await prisma.unit.upsert({
      where: { levelId_order: { levelId, order: unitSeed.order } },
      update: {
        title: unitSeed.title,
        description: unitSeed.description,
      },
      create: {
        levelId,
        order: unitSeed.order,
        title: unitSeed.title,
        description: unitSeed.description,
      },
    });

    for (const lessonSeed of unitSeed.lessons) {
      const existingBySlug = await prisma.lesson.findUnique({
        where: { slug: lessonSeed.slug },
      });

      const lesson = existingBySlug
        ? await prisma.lesson.update({
            where: { id: existingBySlug.id },
            data: {
              unitId: unit.id,
              title: lessonSeed.title,
              description: lessonSeed.description,
              order: lessonSeed.order,
              xpReward: lessonSeed.xpReward,
              estimatedMinutes: lessonSeed.estimatedMinutes,
            },
          })
        : await prisma.lesson.upsert({
            where: { unitId_order: { unitId: unit.id, order: lessonSeed.order } },
            update: {
              slug: lessonSeed.slug,
              title: lessonSeed.title,
              description: lessonSeed.description,
              xpReward: lessonSeed.xpReward,
              estimatedMinutes: lessonSeed.estimatedMinutes,
            },
            create: {
              unitId: unit.id,
              slug: lessonSeed.slug,
              title: lessonSeed.title,
              description: lessonSeed.description,
              order: lessonSeed.order,
              xpReward: lessonSeed.xpReward,
              estimatedMinutes: lessonSeed.estimatedMinutes,
            },
          });

      lessonIdBySlug.set(lesson.slug, lesson.id);

      for (const ex of lessonSeed.exercises) {
        await prisma.exercise.upsert({
          where: { lessonId_order: { lessonId: lesson.id, order: ex.order } },
          update: {
            type: ex.type,
            promptJson: ex.promptJson,
            optionsJson: ex.optionsJson ?? undefined,
            answerJson: ex.answerJson,
            explanation: ex.explanation,
          },
          create: {
            lessonId: lesson.id,
            order: ex.order,
            type: ex.type,
            promptJson: ex.promptJson,
            optionsJson: ex.optionsJson ?? undefined,
            answerJson: ex.answerJson,
            explanation: ex.explanation,
          },
        });
      }
    }
  }

  // 3. Grammar Points (paket inti + ekspansi; slug inti selalu diprioritaskan)
  const coreSlugs = new Set(pack.grammarPoints.map((g) => g.slug));
  const allGrammar: GrammarSeedItem[] = [
    ...pack.grammarPoints,
    ...(GRAMMAR_EXT_BY_LANG[pack.languageCode] ?? []).filter(
      (g) => !coreSlugs.has(g.slug)
    ),
  ];
  for (const gp of allGrammar) {
    await prisma.grammarPoint.upsert({
      where: { slug: gp.slug },
      update: {
        languageCode: pack.languageCode,
        levelCode: gp.levelCode,
        pattern: gp.pattern,
        title: gp.title,
        summary: gp.summary,
        honorificsJson: gp.honorificsJson ?? undefined,
        examplesJson: gp.examplesJson,
        quickChecksJson: gp.quickChecksJson,
        order: gp.order,
      },
      create: {
        languageCode: pack.languageCode,
        levelCode: gp.levelCode,
        slug: gp.slug,
        pattern: gp.pattern,
        title: gp.title,
        summary: gp.summary,
        honorificsJson: gp.honorificsJson ?? undefined,
        examplesJson: gp.examplesJson,
        quickChecksJson: gp.quickChecksJson,
        order: gp.order,
      },
    });
  }

  // 4. Flashcards (gabungan paket inti + ekspansi Fase 1–3, menjaga ID kosakata lama tetap utuh via upsert)
  const mergedMap = new Map<string, FlashcardSeedItem>();
  for (const fc of pack.flashcards) {
    const key = fc.front.trim();
    mergedMap.set(key, {
      ...fc,
      front: key,
      topic: fc.topic ?? extractLegacyTopic(fc.pronunciationNote),
    });
  }
  const expansion = (EXPANSION_BY_LANG[pack.languageCode] ?? []).flat();
  for (const extra of expansion) {
    const key = extra.front.trim();
    const existing = mergedMap.get(key);
    if (existing) {
      mergedMap.set(key, {
        ...existing,
        topic: existing.topic ?? extra.topic,
        pos: existing.pos ?? extra.pos,
        metaJson: existing.metaJson ?? extra.metaJson,
      });
    } else {
      mergedMap.set(key, { ...extra, front: key });
    }
  }

  const allFlashcards = Array.from(mergedMap.values());
  const BATCH_SIZE = 40;
  for (let i = 0; i < allFlashcards.length; i += BATCH_SIZE) {
    const batch = allFlashcards.slice(i, i + BATCH_SIZE);
    await prisma.$transaction(
      batch.map((fc) => {
        const lessonId = fc.lessonSlug
          ? lessonIdBySlug.get(fc.lessonSlug)
          : undefined;
        const metaValue = fc.metaJson
          ? (fc.metaJson as Prisma.InputJsonValue)
          : undefined;
        return prisma.flashcard.upsert({
          where: {
            languageCode_front: {
              languageCode: pack.languageCode,
              front: fc.front,
            },
          },
          update: {
            levelCode: fc.levelCode,
            lessonId: lessonId ?? undefined,
            reading: fc.reading,
            pronunciationNote: fc.pronunciationNote,
            meaning: fc.meaning,
            exampleSentence: fc.exampleSentence,
            exampleMeaning: fc.exampleMeaning,
            topic: fc.topic ?? undefined,
            pos: fc.pos ?? undefined,
            ...(metaValue ? { metaJson: metaValue } : {}),
          },
          create: {
            languageCode: pack.languageCode,
            levelCode: fc.levelCode,
            lessonId: lessonId ?? undefined,
            front: fc.front,
            reading: fc.reading,
            pronunciationNote: fc.pronunciationNote,
            meaning: fc.meaning,
            exampleSentence: fc.exampleSentence,
            exampleMeaning: fc.exampleMeaning,
            topic: fc.topic ?? null,
            pos: fc.pos ?? null,
            ...(metaValue ? { metaJson: metaValue } : {}),
          },
        });
      })
    );
  }
  console.log(
    `   ✓ ${allFlashcards.length} flashcard [${pack.languageCode.toUpperCase()}] tersinkronisasi.`
  );

  // 5. Exam Questions (kelompokkan per levelCode lalu refresh secara bersih)
  const questionsByLevel = new Map<string, typeof pack.examQuestions>();
  for (const q of pack.examQuestions) {
    const list = questionsByLevel.get(q.levelCode) ?? [];
    list.push(q);
    questionsByLevel.set(q.levelCode, list);
  }

  for (const [levelCode, questions] of questionsByLevel.entries()) {
    const levelId = levelIdByCode.get(levelCode);
    if (!levelId) continue;

    await prisma.examQuestion.deleteMany({ where: { levelId } });
    await prisma.examQuestion.createMany({
      data: questions.map((q) => ({
        levelId,
        section: q.section,
        order: q.order,
        promptJson: q.promptJson,
        optionsJson: q.optionsJson,
        answerJson: q.answerJson,
        explanation: q.explanation,
      })),
    });
  }
}

async function seedAll() {
  const tailOnly = process.argv.includes("--tail-only");
  if (tailOnly) {
    console.log(
      "Mode --tail-only: melanjutkan tahap akhir (Daily Quests, Achievements, Akun Demo)..."
    );
  } else {
    console.log("Memulai seed komprehensif Merantalk 6 Bahasa (100% Gratis)...");

    // 1. Seed 6 Bahasa Resmi
    const languages = [
      {
        code: "ko",
        name: "Bahasa Korea",
        nativeName: "한국어",
        certName: "TOPIK I-II & EPS-TOPIK",
        scriptRoute: "/hangul",
        accentColor: "#0284C7",
      },
      {
        code: "ja",
        name: "Bahasa Jepang",
        nativeName: "日本語",
        certName: "JLPT N5 - N1",
        scriptRoute: "/kana",
        accentColor: "#E11D48",
      },
      {
        code: "en",
        name: "Bahasa Inggris (US)",
        nativeName: "English",
        certName: "CEFR A1-C2 / TOEFL iBT",
        scriptRoute: "/alfabet/en",
        accentColor: "#2563EB",
      },
      {
        code: "de",
        name: "Bahasa Jerman",
        nativeName: "Deutsch",
        certName: "CEFR A1-C2 / Goethe-Zertifikat",
        scriptRoute: "/alfabet/de",
        accentColor: "#D97706",
      },
      {
        code: "fr",
        name: "Bahasa Prancis",
        nativeName: "Français",
        certName: "CEFR A1-C2 / DELF-DALF",
        scriptRoute: "/alfabet/fr",
        accentColor: "#4F46E5",
      },
      {
        code: "zh",
        name: "Bahasa Mandarin",
        nativeName: "中文",
        certName: "HSK 1 - HSK 6",
        scriptRoute: "/pinyin",
        accentColor: "#DC2626",
      },
    ];

    for (const lang of languages) {
      await prisma.language.upsert({
        where: { code: lang.code },
        update: lang,
        create: { ...lang, isActive: true },
      });
    }

    // 2. Bersihkan slug grammar placeholder lama agar tidak terjadi duplikasi topik
    await prisma.grammarPoint.deleteMany({
      where: {
        slug: {
          in: ["en-a1-present-simple", "de-a1-verb-position", "fr-a1-etre"],
        },
      },
    });

    // 3. Seed 92 Karakter Kana (46 Hiragana + 46 Katakana) untuk Bahasa Jepang
    console.log("→ Menyemai 92 karakter Kana Jepang (46 Hiragana + 46 Katakana)...");
    for (const k of JAPANESE_92_KANA) {
      await prisma.scriptCharacter.upsert({
        where: { languageCode_glyph: { languageCode: "ja", glyph: k.glyph } },
        update: {
          category: k.category,
          name: k.name,
          romanization: k.romanization,
          ipa: k.ipa,
          pronunciationTip: k.pronunciationTip,
          strokeOrderJson: { count: k.strokeCount },
          order: k.order,
        },
        create: {
          languageCode: "ja",
          category: k.category,
          glyph: k.glyph,
          name: k.name,
          romanization: k.romanization,
          ipa: k.ipa,
          pronunciationTip: k.pronunciationTip,
          strokeOrderJson: { count: k.strokeCount },
          order: k.order,
        },
      });
    }

    // 4. Seed 47 Konsonan Awal & Vokal Akhir Pinyin untuk Bahasa Mandarin
    console.log("→ Menyemai 47 Pinyin Mandarin (23 Initials + 24 Finals)...");
    for (const p of MANDARIN_47_PINYIN) {
      await prisma.scriptCharacter.upsert({
        where: { languageCode_glyph: { languageCode: "zh", glyph: p.glyph } },
        update: {
          category: p.category,
          name: p.name,
          romanization: p.romanization,
          ipa: p.ipa,
          pronunciationTip: p.pronunciationTip,
          strokeOrderJson: { count: p.strokeCount },
          order: p.order,
        },
        create: {
          languageCode: "zh",
          category: p.category,
          glyph: p.glyph,
          name: p.name,
          romanization: p.romanization,
          ipa: p.ipa,
          pronunciationTip: p.pronunciationTip,
          strokeOrderJson: { count: p.strokeCount },
          order: p.order,
        },
      });
    }

    // 5. Seed seluruh 6 paket bahasa (Level, Unit, Lesson, Exercise, Grammar, Flashcards, CBT Exam)
    for (const pack of ALL_PACKS) {
      await seedPack(pack);
    }
  }

  // 6. Seed 3 Daily Quests wajib (XP + Gems)
  const quests = [
    {
      code: "COMPLETE_2_LESSONS",
      title: "Selesaikan 2 Pelajaran Hari Ini",
      targetValue: 2,
      xpReward: 40,
      gemsReward: 15,
    },
    {
      code: "REVIEW_15_SRS",
      title: "Ulas 15 Kartu Flashcard SRS",
      targetValue: 15,
      xpReward: 35,
      gemsReward: 10,
    },
    {
      code: "EARN_50_XP",
      title: "Kumpulkan 50 XP Hari Ini",
      targetValue: 50,
      xpReward: 50,
      gemsReward: 20,
    },
  ];

  for (const q of quests) {
    await prisma.dailyQuest.upsert({
      where: { code: q.code },
      update: q,
      create: q,
    });
  }

  // 7. Seed Achievements / Lencana Pencapaian
  const achievements = [
    {
      code: "FIRST_LESSON",
      title: "Langkah Pertama",
      description: "Menyelesaikan pelajaran pertama di Merantalk.",
      iconKey: "rocket",
    },
    {
      code: "MASTER_40_JAMO",
      title: "Master 40 Jamo Hangul",
      description: "Berlatih seluruh 40 karakter Hangul di Hangul Studio.",
      iconKey: "pen",
    },
    {
      code: "STREAK_7_DAYS",
      title: "Api Konsisten 7 Hari",
      description: "Mempertahankan streak belajar selama 7 hari berturut-turut.",
      iconKey: "fire",
    },
    {
      code: "PASS_TOPIK_1",
      title: "Lulus Simulasi TOPIK I",
      description: "Berhasil lulus simulasi ujian kesiapan TOPIK I.",
      iconKey: "trophy",
    },
    {
      code: "MISTAKE_HEALER",
      title: "Penyembuh Kesalahan",
      description: "Menyelesaikan soal perbaikan di Klinik Kesalahan.",
      iconKey: "first-aid",
    },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({
      where: { code: a.code },
      update: a,
      create: a,
    });
  }

  // 8. Seed Demo Users (100% Gratis & Peringkat Leaderboard)
  const demoPasswordHash = await bcrypt.hash("password123", 10);
  const demoUsers = [
    {
      email: "demo@merantalk.id",
      name: "Farrel Pembelajar",
      activeLangCode: "ko",
      xpTotal: 145,
      gems: 55,
      streakCount: 3,
      streakFreeze: 1,
    },
    {
      email: "rina.topik@merantalk.id",
      name: "Rina TOPIK II",
      activeLangCode: "ko",
      xpTotal: 620,
      gems: 140,
      streakCount: 12,
      streakFreeze: 2,
    },
    {
      email: "budi.eps@merantalk.id",
      name: "Budi Calon PMI Korea",
      activeLangCode: "ko",
      xpTotal: 490,
      gems: 110,
      streakCount: 9,
      streakFreeze: 1,
    },
    {
      email: "siti.jlpt@merantalk.id",
      name: "Siti JLPT N4",
      activeLangCode: "ja",
      xpTotal: 380,
      gems: 80,
      streakCount: 6,
      streakFreeze: 1,
    },
    {
      email: "andi.hsk@merantalk.id",
      name: "Andi HSK 3",
      activeLangCode: "zh",
      xpTotal: 275,
      gems: 65,
      streakCount: 4,
      streakFreeze: 1,
    },
  ];

  for (const u of demoUsers) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        passwordHash: demoPasswordHash,
        lastStudyDate: new Date(),
      },
    });

    const existingLogs = await prisma.xpLog.count({ where: { userId: user.id } });
    if (existingLogs === 0 && u.xpTotal > 0) {
      await prisma.xpLog.create({
        data: {
          userId: user.id,
          source: "LESSON",
          amount: Math.min(u.xpTotal, 320),
        },
      });
    }

    if (u.email === "demo@merantalk.id" || u.email === "rina.topik@merantalk.id") {
      const koCards = await prisma.flashcard.findMany({
        where: { languageCode: "ko" },
        take: 8,
      });
      for (const fc of koCards) {
        await prisma.userSrsCard.upsert({
          where: { userId_flashcardId: { userId: user.id, flashcardId: fc.id } },
          update: {},
          create: {
            userId: user.id,
            flashcardId: fc.id,
            dueAt: new Date(Date.now() - 60 * 1000),
          },
        });
      }
    }
  }

  console.log(
    "Seed lengkap 6 bahasa selesai! Akun demo: demo@merantalk.id / password123."
  );
}

seedAll()
  .catch((err) => {
    console.error("Gagal menjalankan seed lengkap:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
