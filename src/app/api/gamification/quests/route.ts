import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";
import { getWibDateKey } from "@/modules/gamification/service";

export async function GET() {
  try {
    const user = await getSessionUser();
    const dateKey = getWibDateKey();

    const [quests, userProgress, allAchievements, userAchievements] =
      await Promise.all([
        prisma.dailyQuest.findMany({ orderBy: { xpReward: "asc" } }),
        user
          ? prisma.userQuestProgress.findMany({
              where: { userId: user.id, dateKey },
            })
          : Promise.resolve([]),
        prisma.achievement.findMany({ orderBy: { code: "asc" } }),
        user
          ? prisma.userAchievement.findMany({
              where: { userId: user.id },
            })
          : Promise.resolve([]),
      ]);

    const fallbackQuests = [
      {
        id: "preview-complete-2-lessons",
        code: "COMPLETE_2_LESSONS",
        title: "Selesaikan 2 Pelajaran Hari Ini",
        targetValue: 2,
        xpReward: 40,
        gemsReward: 15,
      },
      {
        id: "preview-review-15-srs",
        code: "REVIEW_15_SRS",
        title: "Ulas 15 Kartu Flashcard SRS",
        targetValue: 15,
        xpReward: 35,
        gemsReward: 10,
      },
      {
        id: "preview-earn-50-xp",
        code: "EARN_50_XP",
        title: "Kumpulkan 50 XP Hari Ini",
        targetValue: 50,
        xpReward: 50,
        gemsReward: 20,
      },
    ];

    const effectiveQuests = quests.length > 0 ? quests : fallbackQuests;

    const progMap = new Map(userProgress.map((p) => [p.questId, p]));
    const achMap = new Map(
      userAchievements.map((ua) => [ua.achievementId, ua.unlockedAt])
    );

    return ok({
      isGuest: !user,
      dateKey,
      streak: {
        count: user?.streakCount ?? 1,
        freezeCount: user?.streakFreeze ?? 1,
        xpTotal: user?.xpTotal ?? 0,
        gems: user?.gems ?? 20,
      },
      quests: effectiveQuests.map((q) => {
        const p = progMap.get(q.id);
        const currentValue = p?.currentValue ?? 0;
        const isCompleted = currentValue >= q.targetValue;
        const isClaimed = Boolean(p?.claimedAt);
        return {
          id: q.id,
          code: q.code,
          title: q.title,
          targetValue: q.targetValue,
          currentValue,
          xpReward: q.xpReward,
          gemsReward: q.gemsReward,
          isCompleted,
          isClaimed,
          canClaim: Boolean(user && isCompleted && !isClaimed),
        };
      }),
      achievements: allAchievements.map((a) => ({
        ...a,
        unlockedAt: achMap.get(a.id) ?? null,
        isUnlocked: achMap.has(a.id),
      })),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
