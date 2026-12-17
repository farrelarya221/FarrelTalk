import { NextRequest } from "next/server";
import { BookmarkTargetType } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  q: z.string().max(100).optional(),
  type: z.enum(["all", "vocab", "grammar", "bookmarks"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
      q: searchParams.get("q") ?? undefined,
      type: searchParams.get("type") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";
    const q = (parsed.q ?? "").trim();
    const filterType = parsed.type ?? "all";

    const wantVocab = filterType === "all" || filterType === "vocab";
    const wantGrammar = filterType === "all" || filterType === "grammar";

    const vocabWhere = {
      languageCode: langCode,
      ...(q
        ? {
            OR: [
              { front: { contains: q, mode: "insensitive" as const } },
              { reading: { contains: q, mode: "insensitive" as const } },
              { meaning: { contains: q, mode: "insensitive" as const } },
              { pronunciationNote: { contains: q, mode: "insensitive" as const } },
              { exampleSentence: { contains: q, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    const grammarWhere = {
      languageCode: langCode,
      ...(q
        ? {
            OR: [
              { pattern: { contains: q, mode: "insensitive" as const } },
              { title: { contains: q, mode: "insensitive" as const } },
              { summary: { contains: q, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    // Jika tab "bookmarks", ambil dari UserBookmark lalu resolve item terkait
    if (filterType === "bookmarks") {
      if (!user) {
        return ok({
          isGuest: true,
          languageCode: langCode,
          query: q,
          vocab: [],
          grammar: [],
        });
      }

      const [bookmarks, userSrsCards] = await Promise.all([
        prisma.userBookmark.findMany({
          where: { userId: user.id, languageCode: langCode },
          orderBy: { createdAt: "desc" },
          take: 50,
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
          ? prisma.flashcard.findMany({
              where: { id: { in: flashcardIds }, ...vocabWhere },
              take: 25,
            })
          : Promise.resolve([]),
        grammarIds.length > 0
          ? prisma.grammarPoint.findMany({
              where: { id: { in: grammarIds }, ...grammarWhere },
              take: 25,
            })
          : Promise.resolve([]),
      ]);

      const srsSet = new Set(userSrsCards.map((c) => c.flashcardId));

      return ok({
        isGuest: false,
        languageCode: langCode,
        query: q,
        vocab: flashcards.map((fc) => ({
          ...fc,
          inSrs: srsSet.has(fc.id),
          isBookmarked: true,
        })),
        grammar: grammarPoints.map((gp) => ({
          ...gp,
          isBookmarked: true,
        })),
      });
    }

    const vocabLimit = filterType === "all" ? 18 : 25;
    const grammarLimit = filterType === "all" ? 7 : 25;

    const [flashcards, grammarPoints, userSrsCards, userBookmarks] =
      await Promise.all([
        wantVocab
          ? prisma.flashcard.findMany({
              where: vocabWhere,
              orderBy: [{ levelCode: "asc" }, { front: "asc" }],
              take: vocabLimit,
            })
          : Promise.resolve([]),
        wantGrammar
          ? prisma.grammarPoint.findMany({
              where: grammarWhere,
              orderBy: [{ order: "asc" }],
              take: grammarLimit,
            })
          : Promise.resolve([]),
        user
          ? prisma.userSrsCard.findMany({
              where: { userId: user.id },
              select: { flashcardId: true },
            })
          : Promise.resolve([]),
        user
          ? prisma.userBookmark.findMany({
              where: { userId: user.id, languageCode: langCode },
              select: { targetType: true, targetId: true },
            })
          : Promise.resolve([]),
      ]);

    const srsSet = new Set(userSrsCards.map((c) => c.flashcardId));
    const bookmarkSet = new Set(
      userBookmarks.map((b) => `${b.targetType}:${b.targetId}`)
    );

    return ok({
      isGuest: !user,
      languageCode: langCode,
      query: q,
      vocab: flashcards.map((fc) => ({
        ...fc,
        inSrs: srsSet.has(fc.id),
        isBookmarked: bookmarkSet.has(`FLASHCARD:${fc.id}`),
      })),
      grammar: grammarPoints.map((gp) => ({
        ...gp,
        isBookmarked: bookmarkSet.has(`GRAMMAR:${gp.id}`),
      })),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
