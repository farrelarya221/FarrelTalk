import { NextRequest } from "next/server";
import { BookmarkTargetType } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const toggleSchema = z.object({
  languageCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]),
  targetType: z.enum(["FLASHCARD", "GRAMMAR"]),
  targetId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail(
        "UNAUTHORIZED",
        "Buat akun gratis terlebih dahulu untuk menyimpan bookmark.",
        401
      );
    }

    const body = await req.json();
    const parsed = toggleSchema.parse(body);
    const targetType =
      parsed.targetType === "FLASHCARD"
        ? BookmarkTargetType.FLASHCARD
        : BookmarkTargetType.GRAMMAR;

    const existing = await prisma.userBookmark.findUnique({
      where: {
        userId_targetType_targetId: {
          userId: user.id,
          targetType,
          targetId: parsed.targetId,
        },
      },
    });

    if (existing) {
      await prisma.userBookmark.delete({ where: { id: existing.id } });
      return ok({ isBookmarked: false });
    }

    await prisma.userBookmark.create({
      data: {
        userId: user.id,
        languageCode: parsed.languageCode,
        targetType,
        targetId: parsed.targetId,
      },
    });

    return ok({ isBookmarked: true }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
