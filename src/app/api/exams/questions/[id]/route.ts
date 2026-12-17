import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { parseExamConfig } from "@/modules/core-learning/exam-engine";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const { id } = await context.params;
    const attempt = await prisma.examAttempt.findFirst({
      where: { id, userId: user.id },
      include: {
        level: {
          include: {
            examQuestions: {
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
            },
          },
        },
      },
    });

    if (!attempt) {
      return fail("NOT_FOUND", "Sesi ujian tidak ditemukan.", 404);
    }

    return ok({
      attemptId: attempt.id,
      status: attempt.status,
      startedAt: attempt.startedAt,
      examConfig: parseExamConfig(attempt.level.examConfigJson),
      questions: attempt.level.examQuestions,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
