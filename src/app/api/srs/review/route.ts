import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { calculateNextSrs } from "@/modules/core-learning/srs-engine";
import { recordStudyActivityAndXp } from "@/modules/gamification/service";

const reviewSchema = z.object({
  cardId: z.string().min(1),
  rating: z.enum(["again", "hard", "good", "easy"]),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const body = await req.json();
    const parsed = reviewSchema.parse(body);

    const card = await prisma.userSrsCard.findFirst({
      where: {
        id: parsed.cardId,
        userId: user.id,
      },
    });

    if (!card) {
      return fail("NOT_FOUND", "Kartu SRS tidak ditemukan.", 404);
    }

    const next = calculateNextSrs(
      {
        easeFactor: card.easeFactor,
        intervalDays: card.intervalDays,
        repetitions: card.repetitions,
        lapses: card.lapses,
      },
      parsed.rating
    );

    const updated = await prisma.userSrsCard.update({
      where: { id: card.id },
      data: {
        easeFactor: next.easeFactor,
        intervalDays: next.intervalDays,
        repetitions: next.repetitions,
        lapses: next.lapses,
        dueAt: next.dueAt,
        lastReviewedAt: new Date(),
      },
    });

    const xpEarned = parsed.rating === "again" ? 2 : 5;
    await recordStudyActivityAndXp({
      userId: user.id,
      amount: xpEarned,
      source: "SRS_REVIEW",
    });

    return ok({
      card: updated,
      requeueInSession: parsed.rating === "again",
      nextIntervalLabel: next.nextIntervalLabel,
      xpEarned,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
