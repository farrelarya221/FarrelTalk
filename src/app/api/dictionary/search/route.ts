import { NextRequest } from "next/server";
import { BookmarkTargetType, type Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  q: z.string().max(100).optional(),
  type: z.enum(["all", "vocab", "grammar", "bookmarks", "custom"]).optional(),
  level: z.string().max(40).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).max(5000).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
      q: searchParams.get("q") ?? undefined,
      type: searchParams.get("type") ?? undefined,
      level: searchParams.get("level") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
      offset: searchParams.get("offset") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";
    const q = (parsed.q ?? "").trim();
    const filterType = parsed.type ?? "all";
    const levelFilter =
      parsed.level && parsed.level !== "ALL" ? parsed.level : undefined;
    const limit = parsed.limit ?? 30;
    const offset = parsed.offset ?? 0;

    const ownerScope: Prisma.FlashcardWhereInput =
      filterType === "custom"
        ? { ownerId: user ? user.id : "__none__" }
        : user
        ? { OR: [{ ownerId: null }, { ownerId: user.id }] }
        : { ownerId: null };

    const searchScope: Prisma.FlashcardWhereInput = q
      ? {
          OR: [
            { front: { contains: q, mode: "insensitive" } },
            { reading: { contains: q, mode: "insensitive" } },
            { meaning: { contains: q, mode: "insensitive" } },
            { topic: { contains: q, mode: "insensitive" } },
            { pos: { contains: q, mode: "insensitive" } },
            { pronunciationNote: { contains: q, mode: "insensitive" } },
            { exampleSentence: { contains: q, mode: "insensitive" } },
          ],
        }
      : {};

    const vocabWhere: Prisma.FlashcardWhereInput = {
      AND: [
        { languageCode: langCode },
        ...(levelFilter ? [{ levelCode: levelFilter }] : []),
        ownerScope,
        searchScope,
      ],
    };

    const grammarWhere: Prisma.GrammarPointWhereInput = {
      languageCode: langCode,
      ...(levelFilter ? { levelCode: levelFilter } : {}),
      ...(q
        ? {
            OR: [
              { pattern: { contains: q, mode: "insensitive" } },
              { title: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    // Tab "bookmarks"
    if (filterType === "bookmarks") {
      if (!user) {
        return ok({
          isGuest: true,
          languageCode: langCode,
          query: q,
          totalVocab: 0,
          totalGrammar: 0,
          hasMoreVocab: false,
          offset: 0,
          limit,
          vocab: [],
          grammar: [],
        });
      }

      const [bookmarks, userSrsCards] = await Promise.all([
        prisma.userBookmark.findMany({
          where: { userId: user.id, languageCode: langCode },
          orderBy: { createdAt: "desc" },
          take: 200,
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

      const [flashcards, totalVocab, grammarPoints] = await Promise.all([
        flashcardIds.length > 0
          ? prisma.flashcard.findMany({
              where: { AND: [{ id: { in: flashcardIds } }, vocabWhere] },
              orderBy: [{ levelCode: "asc" }, { front: "asc" }],
              skip: offset,
              take: limit,
            })
          : Promise.resolve([]),
        flashcardIds.length > 0
          ? prisma.flashcard.count({
              where: { AND: [{ id: { in: flashcardIds } }, vocabWhere] },
            })
          : Promise.resolve(0),
        grammarIds.length > 0 && offset === 0
          ? prisma.grammarPoint.findMany({
              where: { id: { in: grammarIds }, ...grammarWhere },
              orderBy: [{ order: "asc" }],
              take: 50,
            })
          : Promise.resolve([]),
      ]);

      const srsSet = new Set(userSrsCards.map((c) => c.flashcardId));

      return ok({
        isGuest: false,
        languageCode: langCode,
        query: q,
        totalVocab,
        totalGrammar: grammarPoints.length,
        hasMoreVocab: offset + flashcards.length < totalVocab,
        offset,
        limit,
        vocab: flashcards.map((fc) => ({
          ...fc,
          isCustom: Boolean(fc.ownerId && fc.ownerId === user.id),
          inSrs: srsSet.has(fc.id),
          isBookmarked: true,
        })),
        grammar: grammarPoints.map((gp) => ({
          ...gp,
          isBookmarked: true,
        })),
      });
    }

    const wantVocab =
      filterType === "all" || filterType === "vocab" || filterType === "custom";
    const wantGrammar =
      (filterType === "all" || filterType === "grammar") && offset === 0;
    const grammarLimit = filterType === "all" ? 12 : 100;

    const [
      flashcards,
      totalVocab,
      grammarPoints,
      totalGrammar,
      userSrsCards,
      userBookmarks,
    ] = await Promise.all([
      wantVocab
        ? prisma.flashcard.findMany({
            where: vocabWhere,
            orderBy: [{ levelCode: "asc" }, { topic: "asc" }, { front: "asc" }],
            skip: offset,
            take: limit,
          })
        : Promise.resolve([]),
      wantVocab ? prisma.flashcard.count({ where: vocabWhere }) : Promise.resolve(0),
      wantGrammar
        ? prisma.grammarPoint.findMany({
            where: grammarWhere,
            orderBy: [{ order: "asc" }],
            take: grammarLimit,
          })
        : Promise.resolve([]),
      filterType === "all" || filterType === "grammar"
        ? prisma.grammarPoint.count({ where: grammarWhere })
        : Promise.resolve(0),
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
      totalVocab,
      totalGrammar,
      hasMoreVocab: offset + flashcards.length < totalVocab,
      offset,
      limit,
      vocab: flashcards.map((fc) => ({
        ...fc,
        isCustom: Boolean(user && fc.ownerId === user.id),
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
