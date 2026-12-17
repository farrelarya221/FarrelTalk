import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { evaluateExerciseAnswer } from "@/modules/core-learning/exercise-evaluator";
import {
  recordStudyActivityAndXp,
  unlockAchievement,
} from "@/modules/gamification/service";

const mistakeSubmitSchema = z.object({
  mistakeId: z.string().min(1),
  selectedOptionId: z.string().optional(),
  textAnswer: z.string().optional(),
  orderedTokens: z.array(z.string()).optional(),
  spokenTranscript: z.string().optional(),
  tracingStrokeCount: z.number().int().min(0).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const body = await req.json();
    const parsed = mistakeSubmitSchema.parse(body);

    const mistake = await prisma.userMistake.findFirst({
      where: {
        id: parsed.mistakeId,
        userId: user.id,
      },
      include: { exercise: true },
    });

    if (!mistake) {
      return fail("NOT_FOUND", "Data kesalahan tidak ditemukan.", 404);
    }

    const evaluation = evaluateExerciseAnswer({
      type: mistake.exercise.type,
      answerJson: mistake.exercise.answerJson,
      optionsJson: mistake.exercise.optionsJson,
      payload: {
        selectedOptionId: parsed.selectedOptionId,
        textAnswer: parsed.textAnswer,
        orderedTokens: parsed.orderedTokens,
        spokenTranscript: parsed.spokenTranscript,
        tracingStrokeCount: parsed.tracingStrokeCount,
      },
    });

    let consecutiveCorrect = 0;
    let resolved = false;
    let earnedXp = 0;

    if (evaluation.isCorrect) {
      consecutiveCorrect = mistake.consecutiveCorrect + 1;
      resolved = consecutiveCorrect >= 2;
      await prisma.userMistake.update({
        where: { id: mistake.id },
        data: {
          consecutiveCorrect,
          ...(resolved ? { resolvedAt: new Date() } : {}),
        },
      });
      earnedXp = resolved ? 15 : 5;
      await recordStudyActivityAndXp({
        userId: user.id,
        amount: earnedXp,
        source: "MISTAKE_CLINIC",
      });
      if (resolved) {
        await unlockAchievement(user.id, "MISTAKE_HEALER");
      }
    } else {
      await prisma.userMistake.update({
        where: { id: mistake.id },
        data: {
          wrongCount: { increment: 1 },
          consecutiveCorrect: 0,
          lastWrongAt: new Date(),
          resolvedAt: null,
        },
      });
    }

    return ok({
      mistakeId: mistake.id,
      isCorrect: evaluation.isCorrect,
      correctAnswer: evaluation.correctAnswerDisplay,
      explanation: mistake.exercise.explanation,
      consecutiveCorrect,
      requiredConsecutive: 2,
      resolved,
      earnedXp,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
