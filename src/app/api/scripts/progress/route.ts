import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import {
  recordStudyActivityAndXp,
  unlockAchievement,
} from "@/modules/gamification/service";

const progressSchema = z.object({
  characterId: z.string().min(1),
  strokeCount: z.number().int().min(1).max(50).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const body = await req.json();
    const parsed = progressSchema.parse(body);

    const character = await prisma.scriptCharacter.findUnique({
      where: { id: parsed.characterId },
    });

    if (!character) {
      return fail("NOT_FOUND", "Karakter aksara tidak ditemukan.", 404);
    }

    if (!user) {
      return ok({
        isGuest: true,
        progress: {
          characterId: character.id,
          practiceCount: 1,
          masteryScore: 25,
        },
        xpEarned: 5,
      });
    }

    const existing = await prisma.userScriptProgress.findUnique({
      where: {
        userId_characterId: {
          userId: user.id,
          characterId: character.id,
        },
      },
    });

    const nextCount = (existing?.practiceCount ?? 0) + 1;
    const nextMastery = Math.min(100, (existing?.masteryScore ?? 0) + 25);

    const updated = await prisma.userScriptProgress.upsert({
      where: {
        userId_characterId: {
          userId: user.id,
          characterId: character.id,
        },
      },
      update: {
        practiceCount: nextCount,
        masteryScore: nextMastery,
        lastPracticed: new Date(),
      },
      create: {
        userId: user.id,
        characterId: character.id,
        practiceCount: 1,
        masteryScore: 25,
        lastPracticed: new Date(),
      },
    });

    await recordStudyActivityAndXp({
      userId: user.id,
      amount: 5,
      source: "SCRIPT",
    });

    if (character.languageCode === "ko") {
      const practicedKoCount = await prisma.userScriptProgress.count({
        where: {
          userId: user.id,
          practiceCount: { gte: 1 },
          character: { languageCode: "ko" },
        },
      });
      if (practicedKoCount >= 40) {
        await unlockAchievement(user.id, "MASTER_40_JAMO");
      }
    }

    return ok({
      isGuest: false,
      progress: updated,
      xpEarned: 5,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
