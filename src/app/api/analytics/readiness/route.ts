import { NextRequest } from "next/server";
import { ExamStatus } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";
import { getWibDateKey } from "@/modules/gamification/service";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  levelCode: z.string().max(40).optional(),
});

function build30DayKeys(now: Date): Array<{ dateKey: string; label: string }> {
  const days: Array<{ dateKey: string; label: string }> = [];
  const formatter = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  });
  for (let offset = 29; offset >= 0; offset--) {
    const d = new Date(now.getTime() - offset * 24 * 60 * 60 * 1000);
    days.push({
      dateKey: getWibDateKey(d),
      label: formatter.format(d),
    });
  }
  return days;
}

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
      levelCode: searchParams.get("levelCode") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Ambil daftar level untuk bahasa terkait terlebih dahulu / paralel dengan data global user
    const [levels, unresolvedMistakesCount, xpLogs30d] = await Promise.all([
      prisma.level.findMany({
        where: { languageCode: langCode },
        orderBy: { order: "asc" },
        select: {
          id: true,
          code: true,
          title: true,
          examConfigJson: true,
          _count: { select: { examQuestions: true } },
          units: {
            select: {
              lessons: { select: { id: true } },
            },
          },
        },
      }),
      user
        ? prisma.userMistake.count({
            where: { userId: user.id, resolvedAt: null },
          })
        : Promise.resolve(0),
      user
        ? prisma.xpLog.findMany({
            where: {
              userId: user.id,
              createdAt: { gte: thirtyDaysAgo },
            },
            select: { amount: true, createdAt: true },
          })
        : Promise.resolve([]),
    ]);

    const selectedLevel =
      levels.find((l) => l.code === parsed.levelCode) ?? levels[0] ?? null;

    const lessonIds = selectedLevel
      ? selectedLevel.units.flatMap((u) => u.lessons.map((l) => l.id))
      : [];
    const totalLessons = lessonIds.length;

    const [
      completedLessonsCount,
      totalActiveSrsCards,
      matureSrsCards,
      recentExamAttempts,
      totalGrammarPoints,
    ] = await Promise.all([
      user && lessonIds.length > 0
        ? prisma.userLessonProgress.count({
            where: { userId: user.id, lessonId: { in: lessonIds } },
          })
        : Promise.resolve(0),
      user && selectedLevel
        ? prisma.userSrsCard.count({
            where: {
              userId: user.id,
              flashcard: {
                languageCode: langCode,
                levelCode: selectedLevel.code,
              },
            },
          })
        : Promise.resolve(0),
      user && selectedLevel
        ? prisma.userSrsCard.count({
            where: {
              userId: user.id,
              intervalDays: { gte: 7 },
              flashcard: {
                languageCode: langCode,
                levelCode: selectedLevel.code,
              },
            },
          })
        : Promise.resolve(0),
      user && selectedLevel
        ? prisma.examAttempt.findMany({
            where: {
              userId: user.id,
              levelId: selectedLevel.id,
              status: ExamStatus.SUBMITTED,
              totalScore: { not: null },
            },
            orderBy: { submittedAt: "desc" },
            take: 2,
            select: {
              totalScore: true,
              scoresJson: true,
              submittedAt: true,
            },
          })
        : Promise.resolve([]),
      selectedLevel
        ? prisma.grammarPoint.count({
            where: { languageCode: langCode, levelCode: selectedLevel.code },
          })
        : Promise.resolve(0),
    ]);

    // 1. Progres Kurikulum (Bobot 35%)
    const curriculumScore =
      totalLessons > 0
        ? Math.round((completedLessonsCount / totalLessons) * 100)
        : 0;

    // 2. Retensi Kosakata SRS (Bobot 25%)
    const srsScore =
      totalActiveSrsCards > 0
        ? Math.round((matureSrsCards / totalActiveSrsCards) * 100)
        : 0;

    // 3. Nilai Simulasi Ujian (Bobot 25%, rata-rata 2 ujian terakhir)
    const examConfig = (selectedLevel?.examConfigJson ?? {}) as {
      maxScore?: number;
      sections?: string[];
    };
    const maxScore = examConfig.maxScore && examConfig.maxScore > 0 ? examConfig.maxScore : 100;

    const examScore =
      recentExamAttempts.length > 0
        ? Math.round(
            recentExamAttempts.reduce(
              (sum, a) => sum + Math.min(100, ((a.totalScore ?? 0) / maxScore) * 100),
              0
            ) / recentExamAttempts.length
          )
        : 0;

    // 4. Kebersihan Klinik Salah (Bobot 15%)
    const mistakeClinicScore = user
      ? Math.max(0, 100 - Math.min(100, unresolvedMistakesCount * 10))
      : 100;

    // Skor Kesiapan Total (0-100%)
    const readinessScore = Math.round(
      curriculumScore * 0.35 +
        srsScore * 0.25 +
        examScore * 0.25 +
        mistakeClinicScore * 0.15
    );

    const statusLabel =
      readinessScore >= 75
        ? "Siap Ujian"
        : readinessScore >= 40
        ? "Hampir Siap"
        : "Tahap Pondasi";

    // Breakdown 4 Skill (Kosakata SRS, Tata Bahasa, Reading, Listening)
    let readingPct = 0;
    let listeningPct = 0;
    if (recentExamAttempts.length > 0) {
      const sectionHalfMax = maxScore / 2;
      let readingSum = 0;
      let readingCount = 0;
      let listeningSum = 0;
      let listeningCount = 0;

      for (const att of recentExamAttempts) {
        const scores = (att.scoresJson ?? {}) as Record<string, number | undefined>;
        if (typeof scores.reading === "number") {
          readingSum += Math.min(100, (scores.reading / sectionHalfMax) * 100);
          readingCount++;
        }
        if (typeof scores.listening === "number") {
          listeningSum += Math.min(100, (scores.listening / sectionHalfMax) * 100);
          listeningCount++;
        }
      }

      readingPct = readingCount > 0 ? Math.round(readingSum / readingCount) : examScore;
      listeningPct = listeningCount > 0 ? Math.round(listeningSum / listeningCount) : examScore;
    }

    const grammarPct =
      totalGrammarPoints > 0
        ? Math.round(curriculumScore * 0.7 + mistakeClinicScore * 0.3)
        : curriculumScore;

    const skills = [
      { key: "vocab", label: "Kosakata (SRS)", score: srsScore },
      { key: "grammar", label: "Tata Bahasa", score: grammarPct },
      { key: "reading", label: "Reading", score: readingPct },
      { key: "listening", label: "Listening", score: listeningPct },
    ];

    // Heatmap 30 Hari dari XpLog
    const xpByDay = new Map<string, number>();
    for (const log of xpLogs30d) {
      const key = getWibDateKey(log.createdAt);
      xpByDay.set(key, (xpByDay.get(key) ?? 0) + log.amount);
    }

    const heatmap30d = build30DayKeys(now).map(({ dateKey, label }) => {
      const xp = xpByDay.get(dateKey) ?? 0;
      const intensity =
        xp === 0 ? 0 : xp < 25 ? 1 : xp < 60 ? 2 : xp < 120 ? 3 : 4;
      return { dateKey, label, xp, intensity };
    });

    // Rekomendasi Fokus Otomatis (komponen dengan skor terendah)
    const components = [
      {
        key: "curriculum",
        label: "Progres Kurikulum",
        weight: 35,
        score: curriculumScore,
        detail: `${completedLessonsCount}/${totalLessons} pelajaran selesai`,
        ctaTitle: "Tuntaskan Pelajaran Kurikulum Level Ini",
        ctaDesc:
          "Menyelesaikan unit pelajaran menyumbang bobot terbesar (35%) pada skor kesiapan ujianmu.",
        ctaLabel: "Lanjut Kurikulum",
        ctaHref: `/curriculum?lang=${langCode}&level=${encodeURIComponent(
          selectedLevel?.code ?? ""
        )}`,
      },
      {
        key: "srs",
        label: "Retensi Kosakata SRS",
        weight: 25,
        score: srsScore,
        detail: `${matureSrsCards}/${totalActiveSrsCards} kartu matang (≥7 hari)`,
        ctaTitle: "Perkuat Hafalan Kosakata dengan SRS SM-2",
        ctaDesc:
          totalActiveSrsCards === 0
            ? "Belum ada kartu level ini di dek SRS-mu. Tambahkan kosakata lewat Flashcard 3D atau Kamus Mini!"
            : "Ulas kartu SRS secara rutin hingga interval mencapai ≥7 hari agar hafalan masuk memori jangka panjang.",
        ctaLabel: totalActiveSrsCards === 0 ? "Buka Kamus & Flashcard" : "Mulai Ulasan SRS",
        ctaHref: totalActiveSrsCards === 0 ? "/flashcards" : "/review",
      },
      {
        key: "exam",
        label: "Nilai Simulasi Ujian",
        weight: 25,
        score: examScore,
        detail:
          recentExamAttempts.length > 0
            ? `Rata-rata ${recentExamAttempts.length} simulasi terakhir`
            : "Belum ada riwayat simulasi CBT",
        ctaTitle: "Uji Kesiapan di Simulasi Ujian CBT",
        ctaDesc:
          "Latih manajemen waktu Reading & Listening dengan timer resmi untuk mendongkrak 25% skor kesiapan.",
        ctaLabel: "Mulai Simulasi CBT",
        ctaHref:
          selectedLevel && selectedLevel._count.examQuestions > 0
            ? `/exam/${langCode}/${selectedLevel.code}`
            : "/exam",
      },
      {
        key: "mistakes",
        label: "Kebersihan Klinik Salah",
        weight: 15,
        score: mistakeClinicScore,
        detail: `${unresolvedMistakesCount} soal belum sembuh`,
        ctaTitle: "Sembuhkan Soal di Klinik Kesalahan",
        ctaDesc:
          "Jawab benar 2x beruntun pada soal yang pernah salah agar tidak mengulang kesalahan yang sama saat ujian.",
        ctaLabel: "Masuk Klinik Kesalahan",
        ctaHref: "/mistakes",
      },
    ];

    const weakest = [...components].sort((a, b) => a.score - b.score)[0];

    return ok({
      isGuest: !user,
      languageCode: langCode,
      level: selectedLevel
        ? {
            id: selectedLevel.id,
            code: selectedLevel.code,
            title: selectedLevel.title,
            examQuestionCount: selectedLevel._count.examQuestions,
          }
        : null,
      availableLevels: levels.map((l) => ({
        id: l.id,
        code: l.code,
        title: l.title,
      })),
      readinessScore,
      statusLabel,
      components: components.map(({ key, label, weight, score, detail }) => ({
        key,
        label,
        weight,
        score,
        detail,
      })),
      skills,
      heatmap30d,
      recommendation: {
        component: weakest.key,
        title: weakest.ctaTitle,
        description: weakest.ctaDesc,
        ctaLabel: weakest.ctaLabel,
        ctaHref: weakest.ctaHref,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
