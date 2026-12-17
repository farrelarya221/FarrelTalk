import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";

    const [language, levels, userProgress, dueSrsCount, unresolvedMistakesCount] =
      await Promise.all([
        prisma.language.findUnique({ where: { code: langCode } }),
        prisma.level.findMany({
          where: { languageCode: langCode },
          orderBy: { order: "asc" },
          include: {
            units: {
              orderBy: { order: "asc" },
              include: {
                lessons: {
                  orderBy: { order: "asc" },
                  include: {
                    _count: { select: { exercises: true } },
                  },
                },
              },
            },
            _count: { select: { examQuestions: true } },
          },
        }),
        user
          ? prisma.userLessonProgress.findMany({
              where: { userId: user.id },
            })
          : Promise.resolve([]),
        user
          ? prisma.userSrsCard.count({
              where: {
                userId: user.id,
                dueAt: { lte: new Date() },
                flashcard: { languageCode: langCode },
              },
            })
          : Promise.resolve(0),
        user
          ? prisma.userMistake.count({
              where: { userId: user.id, resolvedAt: null },
            })
          : Promise.resolve(0),
      ]);

    const completedMap = new Map(userProgress.map((p) => [p.lessonId, p]));

    const formattedLevels = levels.map((lvl) => {
      let foundFirstUncompleted = false;

      const units = lvl.units.map((u) => {
        const lessons = u.lessons.map((l) => {
          const progress = completedMap.get(l.id);
          const isCompleted = Boolean(progress);
          let status: "COMPLETED" | "ACTIVE" | "AVAILABLE" = "AVAILABLE";

          if (isCompleted) {
            status = "COMPLETED";
          } else if (!foundFirstUncompleted) {
            status = "ACTIVE";
            foundFirstUncompleted = true;
          }

          return {
            id: l.id,
            slug: l.slug,
            title: l.title,
            description: l.description,
            order: l.order,
            xpReward: l.xpReward,
            estimatedMinutes: l.estimatedMinutes,
            exerciseCount: l._count.exercises,
            bestScore: progress?.bestScore ?? null,
            completedAt: progress?.completedAt ?? null,
            status,
          };
        });

        return {
          id: u.id,
          title: u.title,
          description: u.description,
          order: u.order,
          lessons,
        };
      });

      const allLessons = units.flatMap((u) => u.lessons);
      const completedCount = allLessons.filter(
        (l) => l.status === "COMPLETED"
      ).length;

      return {
        id: lvl.id,
        code: lvl.code,
        title: lvl.title,
        description: lvl.description,
        order: lvl.order,
        examConfigJson: lvl.examConfigJson,
        examQuestionCount: lvl._count.examQuestions,
        totalLessons: allLessons.length,
        completedLessons: completedCount,
        units,
      };
    });

    return ok({
      isGuest: !user,
      language,
      levels: formattedLevels,
      widgets: {
        dueSrsCount,
        unresolvedMistakesCount,
        dailyGoalMins: user?.dailyGoalMins ?? 15,
        xpTotal: user?.xpTotal ?? 0,
        gems: user?.gems ?? 20,
        streakCount: user?.streakCount ?? 1,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
