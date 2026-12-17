import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { previewAllSrsRatings } from "@/modules/core-learning/srs-engine";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
    });
    const langCode = parsed.lang ?? user.activeLangCode ?? "ko";

    const now = new Date();
    const dueCards = await prisma.userSrsCard.findMany({
      where: {
        userId: user.id,
        dueAt: { lte: now },
        flashcard: { languageCode: langCode },
      },
      orderBy: { dueAt: "asc" },
      take: 20,
      include: {
        flashcard: true,
      },
    });

    const totalDeckCount = await prisma.userSrsCard.count({
      where: {
        userId: user.id,
        flashcard: { languageCode: langCode },
      },
    });

    return ok({
      languageCode: langCode,
      totalDeckCount,
      dueCount: dueCards.length,
      cards: dueCards.map((c) => ({
        id: c.id,
        flashcardId: c.flashcardId,
        easeFactor: c.easeFactor,
        intervalDays: c.intervalDays,
        repetitions: c.repetitions,
        lapses: c.lapses,
        dueAt: c.dueAt,
        previews: previewAllSrsRatings({
          easeFactor: c.easeFactor,
          intervalDays: c.intervalDays,
          repetitions: c.repetitions,
          lapses: c.lapses,
        }),
        flashcard: c.flashcard,
      })),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
