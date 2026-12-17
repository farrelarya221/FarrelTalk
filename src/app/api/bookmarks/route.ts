import { NextRequest } from "next/server";
import { BookmarkTargetType } from "@prisma/client";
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

    if (!user) {
      return ok({ isGuest: true, languageCode: langCode, items: [] });
    }

    const [bookmarks, srsCards] = await Promise.all([
      prisma.userBookmark.findMany({
        where: { userId: user.id, languageCode: langCode },
        orderBy: { createdAt: "desc" },
      }),
      prisma.userSrsCard.findMany({
        where: { userId: user.id },
        select: { flashcardId: true },
      }),
    ]);

    const flashcardIds = bookmarks
      .filter((b) => b.targetType === BookmarkTargetType.FLASHCARD)
      .map((b) => b.targetId);
    const grammarIds = bookmarks
      .filter((b) => b.targetType === BookmarkTargetType.GRAMMAR)
      .map((b) => b.targetId);

    const [flashcards, grammarPoints] = await Promise.all([
      flashcardIds.length > 0
        ? prisma.flashcard.findMany({ where: { id: { in: flashcardIds } } })
        : Promise.resolve([]),
      grammarIds.length > 0
        ? prisma.grammarPoint.findMany({ where: { id: { in: grammarIds } } })
        : Promise.resolve([]),
    ]);

    const fcMap = new Map(flashcards.map((f) => [f.id, f]));
    const gpMap = new Map(grammarPoints.map((g) => [g.id, g]));
    const srsSet = new Set(srsCards.map((c) => c.flashcardId));

    const items = bookmarks
      .map((b) => {
        if (b.targetType === BookmarkTargetType.FLASHCARD) {
          const detail = fcMap.get(b.targetId);
          if (!detail) return null;
          return {
            id: b.id,
            targetType: b.targetType,
            targetId: b.targetId,
            createdAt: b.createdAt,
            detail: { ...detail, inSrs: srsSet.has(detail.id), isBookmarked: true },
          };
        }
        const detail = gpMap.get(b.targetId);
        if (!detail) return null;
        return {
          id: b.id,
          targetType: b.targetType,
          targetId: b.targetId,
          createdAt: b.createdAt,
          detail: { ...detail, isBookmarked: true },
        };
      })
      .filter(Boolean);

    return ok({ isGuest: false, languageCode: langCode, items });
  } catch (err) {
    return handleApiError(err);
  }
}
