import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import {
  gradeExamAttempt,
  parseExamConfig,
} from "@/modules/core-learning/exam-engine";
import {
  recordStudyActivityAndXp,
  unlockAchievement,
} from "@/modules/gamification/service";

const submitExamSchema = z.object({
  attemptId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const body = await req.json();
    const parsed = submitExamSchema.parse(body);

    const attempt = await prisma.examAttempt.findFirst({
      where: {
        id: parsed.attemptId,
        userId: user.id,
      },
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
      return fail("NOT_FOUND", "Sesi ujian tidak ditemukan.", 404);
    }

    if (attempt.status !== "IN_PROGRESS") {
      return fail(
        "ALREADY_SUBMITTED",
        "Ujian ini sudah dikumpulkan sebelumnya.",
        409
      );
    }

    const config = parseExamConfig(attempt.level.examConfigJson);
    const submittedAt = new Date();

    const graded = gradeExamAttempt({
      questions: attempt.level.examQuestions,
      answers: parsed.answers,
      config,
      startedAt: attempt.startedAt,
      submittedAt,
    });

    const updated = await prisma.examAttempt.update({
      where: { id: attempt.id },
      data: {
        status: graded.isExpired ? "EXPIRED" : "SUBMITTED",
        submittedAt,
        answersJson: parsed.answers,
        scoresJson: graded.scoresBySection,
        totalScore: graded.totalScore,
        isPassed: graded.isPassed,
      },
    });

    const xpEarned = graded.isPassed ? 60 : 25;
    await recordStudyActivityAndXp({
      userId: user.id,
      amount: xpEarned,
      source: "EXAM",
    });

    if (graded.isPassed && attempt.level.code === "TOPIK_1") {
      await unlockAchievement(user.id, "PASS_TOPIK_1");
    }

    return ok({
      attemptId: updated.id,
      status: updated.status,
      totalScore: graded.totalScore,
      maxScore: graded.maxScore,
      passThreshold: graded.passThreshold,
      isPassed: graded.isPassed,
      correctCount: graded.correctCount,
      totalQuestions: graded.totalQuestions,
      scoresBySection: graded.scoresBySection,
      xpEarned,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
