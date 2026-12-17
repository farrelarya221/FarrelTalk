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
            },
          },
        },
      },
    });

    if (!attempt) {
      return fail("NOT_FOUND", "Hasil ujian tidak ditemukan.", 404);
    }

    // Cari percobaan sebelumnya untuk menghitung delta skor
    const previousAttempt = await prisma.examAttempt.findFirst({
      where: {
        userId: user.id,
        levelId: attempt.levelId,
        id: { not: attempt.id },
        status: { in: ["SUBMITTED", "EXPIRED"] },
        startedAt: { lt: attempt.startedAt },
      },
      orderBy: { startedAt: "desc" },
      select: { totalScore: true },
    });

    const currentTotal = attempt.totalScore ?? 0;
    const scoreDelta =
      previousAttempt?.totalScore !== null &&
      previousAttempt?.totalScore !== undefined
        ? currentTotal - previousAttempt.totalScore
        : null;

    const answers = (attempt.answersJson ?? {}) as Record<string, string>;
    const config = parseExamConfig(attempt.level.examConfigJson);
    const scoresMap = (attempt.scoresJson ?? {}) as Record<
      string,
      { score: number; maxScore: number; correct: number; total: number }
    >;

    const review = attempt.level.examQuestions.map((q) => {
      const answerObj = (q.answerJson ?? {}) as { correctOptionId?: string };
      const selectedOptionId = answers[q.id] ?? null;
      const correctOptionId = answerObj.correctOptionId ?? "";
      return {
        id: q.id,
        section: q.section,
        order: q.order,
        promptJson: q.promptJson,
        optionsJson: q.optionsJson,
        selectedOptionId,
        correctOptionId,
        isCorrect: selectedOptionId === correctOptionId,
        explanation: q.explanation,
      };
    });

    return ok({
      attempt: {
        id: attempt.id,
        status: attempt.status,
        startedAt: attempt.startedAt,
        submittedAt: attempt.submittedAt,
        totalScore: currentTotal,
        scoreDelta,
        previousScore: previousAttempt?.totalScore ?? null,
        isPassed: Boolean(attempt.isPassed),
        reading_score: scoresMap.READING?.score ?? 0,
        listening_score: scoresMap.LISTENING?.score ?? 0,
        writing_score: scoresMap.WRITING?.score ?? 0,
        speaking_score: scoresMap.SPEAKING?.score ?? 0,
        scoresBySection: scoresMap,
      },
      level: {
        id: attempt.level.id,
        code: attempt.level.code,
        title: attempt.level.title,
        languageCode: attempt.level.languageCode,
      },
      examConfig: config,
      review,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
