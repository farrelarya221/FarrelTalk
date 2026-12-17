import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { getWibDateKey } from "@/modules/gamification/service";

const claimSchema = z.object({
  questId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const body = await req.json();
    const parsed = claimSchema.parse(body);
    const dateKey = getWibDateKey();

    const quest = await prisma.dailyQuest.findUnique({
      where: { id: parsed.questId },
    });
    if (!quest) {
      return fail("NOT_FOUND", "Misi harian tidak ditemukan.", 404);
    }

    const progress = await prisma.userQuestProgress.findUnique({
      where: {
        userId_questId_dateKey: {
          userId: user.id,
          questId: quest.id,
          dateKey,
        },
      },
    });

    if (!progress || progress.currentValue < quest.targetValue) {
      return fail(
        "QUEST_NOT_COMPLETE",
        "Target misi belum terpenuhi.",
        400
      );
    }

    if (progress.claimedAt) {
      return fail(
        "ALREADY_CLAIMED",
        "Hadiah peti misi ini sudah diklaim hari ini.",
        409
      );
    }

    await prisma.$transaction([
      prisma.userQuestProgress.update({
        where: { id: progress.id },
        data: { claimedAt: new Date() },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: {
          xpTotal: { increment: quest.xpReward },
          gems: { increment: quest.gemsReward },
        },
      }),
      prisma.xpLog.create({
        data: {
          userId: user.id,
          source: "QUEST",
          amount: quest.xpReward,
        },
      }),
    ]);

    return ok({
      questId: quest.id,
      xpAwarded: quest.xpReward,
      gemsAwarded: quest.gemsReward,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
