import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { evaluateExerciseAnswer } from "@/modules/core-learning/exercise-evaluator";

const submitSchema = z.object({
  exerciseId: z.string().min(1),
  selectedOptionId: z.string().optional(),
  textAnswer: z.string().optional(),
  orderedTokens: z.array(z.string()).optional(),
  spokenTranscript: z.string().optional(),
  tracingStrokeCount: z.number().int().min(0).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const body = await req.json();
    const parsed = submitSchema.parse(body);

    const exercise = await prisma.exercise.findUnique({
      where: { id: parsed.exerciseId },
    });

    if (!exercise) {
      return fail("NOT_FOUND", "Soal tidak ditemukan.", 404);
    }

    const evaluation = evaluateExerciseAnswer({
      type: exercise.type,
      answerJson: exercise.answerJson,
      optionsJson: exercise.optionsJson,
      payload: {
        selectedOptionId: parsed.selectedOptionId,
        textAnswer: parsed.textAnswer,
        orderedTokens: parsed.orderedTokens,
        spokenTranscript: parsed.spokenTranscript,
        tracingStrokeCount: parsed.tracingStrokeCount,
      },
    });

    // Jika user login dan salah -> otomatis catat ke Klinik Kesalahan
    if (user && !evaluation.isCorrect) {
      await prisma.userMistake.upsert({
        where: {
          userId_exerciseId: {
            userId: user.id,
            exerciseId: exercise.id,
          },
        },
        update: {
          wrongCount: { increment: 1 },
          consecutiveCorrect: 0,
          lastWrongAt: new Date(),
          resolvedAt: null,
        },
        create: {
          userId: user.id,
          exerciseId: exercise.id,
          wrongCount: 1,
          consecutiveCorrect: 0,
          lastWrongAt: new Date(),
        },
      });
    }

    return ok({
      exerciseId: exercise.id,
      isCorrect: evaluation.isCorrect,
      correctAnswer: evaluation.correctAnswerDisplay,
      explanation: exercise.explanation,
      recordedInMistakeClinic: Boolean(user && !evaluation.isCorrect),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
