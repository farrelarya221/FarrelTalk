import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  level: z.string().optional(),
});

const enrollSchema = z.union([
  z.object({
    flashcardId: z.string().min(1),
  }),
  z.object({
    flashcardIds: z.array(z.string().min(1)).min(1).max(350),
  }),
]);

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
      level: searchParams.get("level") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";

    const ownerFilter = user
      ? { OR: [{ ownerId: null }, { ownerId: user.id }] }
      : { ownerId: null };

    const [flashcards, userCards] = await Promise.all([
      prisma.flashcard.findMany({
        where: {
          AND: [
            { languageCode: langCode },
            ownerFilter,
            ...(parsed.level && parsed.level !== "ALL"
              ? [{ levelCode: parsed.level }]
              : []),
          ],
        },
        orderBy: [{ levelCode: "asc" }, { topic: "asc" }, { front: "asc" }],
      }),
      user
        ? prisma.userSrsCard.findMany({
            where: { userId: user.id },
            select: {
              flashcardId: true,
              dueAt: true,
              intervalDays: true,
              repetitions: true,
            },
          })
        : Promise.resolve([]),
    ]);

    const cardMap = new Map(userCards.map((c) => [c.flashcardId, c]));

    return ok({
      isGuest: !user,
      languageCode: langCode,
      totalCount: flashcards.length,
      items: flashcards.map((fc) => {
        const srs = cardMap.get(fc.id);
        return {
          ...fc,
          isCustom: Boolean(user && fc.ownerId === user.id),
          inSrsDeck: Boolean(srs),
          srsStatus: srs ?? null,
        };
      }),
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail(
        "UNAUTHORIZED",
        "Buat akun gratis terlebih dahulu untuk menyimpan kartu ke dek SRS harian.",
        401
      );
    }

    const body = await req.json();
    const parsed = enrollSchema.parse(body);

    if ("flashcardIds" in parsed) {
      const existingCards = await prisma.flashcard.findMany({
        where: {
          id: { in: parsed.flashcardIds },
          OR: [{ ownerId: null }, { ownerId: user.id }],
        },
        select: { id: true },
      });

      if (existingCards.length === 0) {
        return fail("NOT_FOUND", "Flashcard tidak ditemukan.", 404);
      }

      const now = new Date();
      const result = await prisma.userSrsCard.createMany({
        data: existingCards.map((fc) => ({
          userId: user.id,
          flashcardId: fc.id,
          dueAt: now,
        })),
        skipDuplicates: true,
      });

      return ok({ enrolledCount: result.count }, 201);
    }

    const flashcard = await prisma.flashcard.findFirst({
      where: {
        id: parsed.flashcardId,
        OR: [{ ownerId: null }, { ownerId: user.id }],
      },
    });
    if (!flashcard) {
      return fail("NOT_FOUND", "Flashcard tidak ditemukan.", 404);
    }

    const card = await prisma.userSrsCard.upsert({
      where: {
        userId_flashcardId: {
          userId: user.id,
          flashcardId: flashcard.id,
        },
      },
      update: {},
      create: {
        userId: user.id,
        flashcardId: flashcard.id,
        dueAt: new Date(),
      },
    });

    return ok({ card }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
