import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const createSchema = z.object({
  languageCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]),
  front: z.string().trim().min(1, "Kata wajib diisi").max(120),
  reading: z.string().trim().max(120).optional().nullable(),
  meaning: z.string().trim().min(1, "Arti Indonesia wajib diisi").max(200),
  topic: z.string().trim().max(60).optional().nullable(),
  pos: z.string().trim().max(30).optional().nullable(),
  pronunciationNote: z.string().trim().max(240).optional().nullable(),
  exampleSentence: z.string().trim().max(240).optional().nullable(),
  exampleMeaning: z.string().trim().max(240).optional().nullable(),
});

const deleteSchema = z.object({
  id: z.string().min(1),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const lang = searchParams.get("lang");

    if (!user) {
      return ok({ isGuest: true, items: [] });
    }

    const items = await prisma.flashcard.findMany({
      where: {
        ownerId: user.id,
        ...(lang && ["ko", "ja", "en", "de", "fr", "zh"].includes(lang)
          ? { languageCode: lang }
          : {}),
      },
      orderBy: [{ languageCode: "asc" }, { front: "asc" }],
    });

    return ok({ isGuest: false, items });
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
        "Daftar atau masuk akun gratis terlebih dahulu untuk membuat kosakata pribadi.",
        401
      );
    }

    const body = await req.json();
    const parsed = createSchema.parse(body);

    const existing = await prisma.flashcard.findUnique({
      where: {
        languageCode_front: {
          languageCode: parsed.languageCode,
          front: parsed.front,
        },
      },
    });

    let flashcardId: string;
    let alreadyExisted = false;

    if (existing) {
      if (existing.ownerId && existing.ownerId !== user.id) {
        return fail(
          "CONFLICT",
          "Kata dengan penulisan persis sama sudah ada. Coba tambahkan konteks singkat di belakang kata.",
          409
        );
      }

      if (existing.ownerId === user.id) {
        const updated = await prisma.flashcard.update({
          where: { id: existing.id },
          data: {
            reading: parsed.reading || existing.reading,
            meaning: parsed.meaning,
            topic: parsed.topic || existing.topic || "Kosakata Pribadi",
            pos: parsed.pos || existing.pos,
            pronunciationNote:
              parsed.pronunciationNote ?? existing.pronunciationNote,
            exampleSentence: parsed.exampleSentence ?? existing.exampleSentence,
            exampleMeaning: parsed.exampleMeaning ?? existing.exampleMeaning,
          },
        });
        flashcardId = updated.id;
      } else {
        // Kata sudah ada di dek resmi FarrelTalk -> langsung daftarkan ke SRS user
        flashcardId = existing.id;
        alreadyExisted = true;
      }
    } else {
      const created = await prisma.flashcard.create({
        data: {
          languageCode: parsed.languageCode,
          levelCode: "CUSTOM",
          front: parsed.front,
          reading: parsed.reading || null,
          meaning: parsed.meaning,
          topic: parsed.topic || "Kosakata Pribadi",
          pos: parsed.pos || null,
          pronunciationNote: parsed.pronunciationNote || null,
          exampleSentence: parsed.exampleSentence || null,
          exampleMeaning: parsed.exampleMeaning || null,
          ownerId: user.id,
        },
      });
      flashcardId = created.id;
    }

    // Langsung hubungkan ke antrean SRS SM-2 (due sekarang)
    const srsCard = await prisma.userSrsCard.upsert({
      where: {
        userId_flashcardId: {
          userId: user.id,
          flashcardId,
        },
      },
      update: {},
      create: {
        userId: user.id,
        flashcardId,
        dueAt: new Date(),
      },
    });

    const card = await prisma.flashcard.findUnique({
      where: { id: flashcardId },
    });

    return ok(
      {
        card,
        srsCard,
        alreadyExisted,
        message: alreadyExisted
          ? "Kata ini sudah tersedia di dek resmi FarrelTalk dan langsung dimasukkan ke antrean SRS kamu!"
          : "Kosakata pribadi berhasil disimpan dan langsung masuk antrean Ulasan SRS!",
      },
      201
    );
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Masuk terlebih dahulu.", 401);
    }

    const { searchParams } = new URL(req.url);
    const idFromQuery = searchParams.get("id");
    const parsed = deleteSchema.parse(
      idFromQuery ? { id: idFromQuery } : await req.json()
    );

    const card = await prisma.flashcard.findFirst({
      where: { id: parsed.id, ownerId: user.id },
      select: { id: true },
    });

    if (!card) {
      return fail(
        "NOT_FOUND",
        "Kosakata pribadi tidak ditemukan atau bukan milik akun ini.",
        404
      );
    }

    await prisma.flashcard.delete({ where: { id: card.id } });
    return ok({ deletedId: card.id });
  } catch (err) {
    return handleApiError(err);
  }
}
