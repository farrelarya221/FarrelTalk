import { prisma } from "@/lib/prisma";

/**
 * Mengembalikan tanggal hari ini dalam format YYYY-MM-DD (zona waktu WIB / Asia/Jakarta)
 */
export function getWibDateKey(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(date);
}

function daysBetweenWib(a: Date, b: Date): number {
  const keyA = getWibDateKey(a);
  const keyB = getWibDateKey(b);
  const utcA = Date.parse(`${keyA}T00:00:00Z`);
  const utcB = Date.parse(`${keyB}T00:00:00Z`);
  return Math.round((utcB - utcA) / (24 * 60 * 60 * 1000));
}

export async function recordStudyActivityAndXp(params: {
  userId: string;
  amount: number;
  gemsBonus?: number;
  source: "LESSON" | "SRS_REVIEW" | "MISTAKE_CLINIC" | "EXAM" | "QUEST" | "SCRIPT";
}) {
  const { userId, amount, gemsBonus = 0, source } = params;
  const now = new Date();

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return null;

  let nextStreak = user.streakCount;
  let nextFreeze = user.streakFreeze;

  if (!user.lastStudyDate) {
    nextStreak = 1;
  } else {
    const diffDays = daysBetweenWib(user.lastStudyDate, now);
    if (diffDays === 0) {
      // Sudah belajar hari ini, streak tetap minimal 1
      nextStreak = Math.max(1, user.streakCount);
    } else if (diffDays === 1) {
      nextStreak = user.streakCount + 1;
    } else if (diffDays === 2 && user.streakFreeze > 0) {
      // Gunakan 1 Streak Freeze
      nextFreeze = user.streakFreeze - 1;
      nextStreak = user.streakCount + 1;
    } else if (diffDays > 1) {
      nextStreak = 1;
    }
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      xpTotal: { increment: amount },
      ...(gemsBonus > 0 ? { gems: { increment: gemsBonus } } : {}),
      streakCount: nextStreak,
      streakFreeze: nextFreeze,
      lastStudyDate: now,
    },
  });

  if (amount > 0) {
    await prisma.xpLog.create({
      data: {
        userId,
        source,
        amount,
      },
    });
  }

  // Update Daily Quests progress
  await incrementDailyQuestProgress(userId, "EARN_50_XP", amount);
  if (source === "LESSON") {
    await incrementDailyQuestProgress(userId, "COMPLETE_2_LESSONS", 1);
  } else if (source === "SRS_REVIEW") {
    await incrementDailyQuestProgress(userId, "REVIEW_15_SRS", 1);
  }

  // Check streak achievement
  if (updatedUser.streakCount >= 7) {
    await unlockAchievement(userId, "STREAK_7_DAYS");
  }

  return updatedUser;
}

export async function incrementDailyQuestProgress(
  userId: string,
  questCode: string,
  delta: number
) {
  if (delta <= 0) return;
  const quest = await prisma.dailyQuest.findUnique({
    where: { code: questCode },
  });
  if (!quest) return;

  const dateKey = getWibDateKey();
  const existing = await prisma.userQuestProgress.findUnique({
    where: {
      userId_questId_dateKey: {
        userId,
        questId: quest.id,
        dateKey,
      },
    },
  });

  if (!existing) {
    await prisma.userQuestProgress.create({
      data: {
        userId,
        questId: quest.id,
        dateKey,
        currentValue: Math.min(quest.targetValue, delta),
      },
    });
  } else {
    const nextVal = Math.min(quest.targetValue, existing.currentValue + delta);
    await prisma.userQuestProgress.update({
      where: { id: existing.id },
      data: { currentValue: nextVal },
    });
  }
}

export async function unlockAchievement(userId: string, achievementCode: string) {
  const achievement = await prisma.achievement.findUnique({
    where: { code: achievementCode },
  });
  if (!achievement) return null;

  return prisma.userAchievement.upsert({
    where: {
      userId_achievementId: {
        userId,
        achievementId: achievement.id,
      },
    },
    update: {},
    create: {
      userId,
      achievementId: achievement.id,
    },
  });
}
