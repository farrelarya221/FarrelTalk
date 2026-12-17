import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";
import { getWibDateKey } from "@/modules/gamification/service";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      // Kembalikan mode Guest agar shell aplikasi tetap berjalan tanpa login
      return ok({
        isGuest: true,
        user: null,
        stats: {
          dueSrsCount: 0,
          unresolvedMistakesCount: 0,
          completedLessonsCount: 0,
          todayXp: 0,
          dailyXpTarget: 45,
        },
      });
    }

    const now = new Date();
    const todayKey = getWibDateKey(now);

    const [dueSrsCount, unresolvedMistakesCount, completedLessonsCount, todayXpLogs] =
      await Promise.all([
        prisma.userSrsCard.count({
          where: {
            userId: user.id,
            dueAt: { lte: now },
            flashcard: { languageCode: user.activeLangCode },
          },
        }),
        prisma.userMistake.count({
          where: {
            userId: user.id,
            resolvedAt: null,
          },
        }),
        prisma.userLessonProgress.count({
          where: { userId: user.id },
        }),
        prisma.xpLog.findMany({
          where: {
            userId: user.id,
            createdAt: { gte: new Date(now.getTime() - 24 * 60 * 60 * 1000) },
          },
          select: { amount: true, createdAt: true },
        }),
      ]);

    const todayXp = todayXpLogs
      .filter((log) => getWibDateKey(log.createdAt) === todayKey)
      .reduce((acc, item) => acc + item.amount, 0);

    return ok({
      isGuest: false,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        activeLangCode: user.activeLangCode,
        learningGoal: user.learningGoal,
        initialLevel: user.initialLevel,
        dailyGoalMins: user.dailyGoalMins,
        xpTotal: user.xpTotal,
        gems: user.gems,
        streakCount: user.streakCount,
        streakFreeze: user.streakFreeze,
      },
      stats: {
        dueSrsCount,
        unresolvedMistakesCount,
        completedLessonsCount,
        todayXp,
        dailyXpTarget: user.dailyGoalMins * 3,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
