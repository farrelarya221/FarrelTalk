import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { parseExamConfig } from "@/modules/core-learning/exam-engine";

const startExamSchema = z.object({
  levelId: z.string().min(1).optional(),
  langCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  levelCode: z.string().min(1).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail(
        "UNAUTHORIZED",
        "Masuk atau daftar akun gratis untuk menyimpan riwayat skor simulasi ujian CBT.",
        401
      );
    }

    const body = await req.json();
    const parsed = startExamSchema.parse(body);

    const level = parsed.levelId
      ? await prisma.level.findUnique({ where: { id: parsed.levelId } })
      : parsed.langCode && parsed.levelCode
      ? await prisma.level.findUnique({
          where: {
            languageCode_code: {
              languageCode: parsed.langCode,
              code: parsed.levelCode,
            },
          },
        })
      : null;

    if (!level) {
      return fail("NOT_FOUND", "Level ujian tidak ditemukan.", 404);
    }

    // Semua level & ujian 100% terbuka gratis tanpa paywall
    const questions = await prisma.examQuestion.findMany({
      where: { levelId: level.id },
      orderBy: [{ section: "asc" }, { order: "asc" }],
      select: {
        id: true,
        section: true,
        order: true,
        promptJson: true,
        optionsJson: true,
        audioUrl: true,
        imageUrl: true,
      },
    });

    if (questions.length === 0) {
      return fail(
        "NO_QUESTIONS",
        "Paket soal simulasi untuk level ini sedang disiapkan.",
        404
      );
    }

    const examConfig = parseExamConfig(level.examConfigJson);

    const attempt = await prisma.examAttempt.create({
      data: {
        userId: user.id,
        levelId: level.id,
        status: "IN_PROGRESS",
        startedAt: new Date(),
      },
    });

    return ok(
      {
        attemptId: attempt.id,
        startedAt: attempt.startedAt,
        level: {
          id: level.id,
          code: level.code,
          title: level.title,
          languageCode: level.languageCode,
        },
        examConfig,
        questions,
      },
      201
    );
  } catch (err) {
    return handleApiError(err);
  }
}
