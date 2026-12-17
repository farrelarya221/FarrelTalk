import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const addSchema = z.object({
  flashcardId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail(
        "UNAUTHORIZED",
        "Buat akun gratis terlebih dahulu untuk menyimpan kosakata ke antrean SRS.",
        401
      );
    }

    const body = await req.json();
    const { flashcardId } = addSchema.parse(body);

    const flashcard = await prisma.flashcard.findUnique({
      where: { id: flashcardId },
      select: { id: true },
    });
    if (!flashcard) {
      return fail("NOT_FOUND", "Kosakata tidak ditemukan.", 404);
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

    return ok({ inSrs: true, card }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
