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
      quests: quests.map((q) => {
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
