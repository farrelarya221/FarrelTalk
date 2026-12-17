import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { buildPlacementQuestionBank } from "@/modules/placement/engine";

const submitSchema = z.object({
  languageCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]),
  answers: z.record(z.string(), z.string()),
  checkEarlyStop: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const body = await req.json();
    const { languageCode, answers, checkEarlyStop } = submitSchema.parse(body);

    const { levels, questions } = await buildPlacementQuestionBank(languageCode);
    if (questions.length === 0) {
      return fail("NO_QUESTIONS", "Bank soal tes penempatan tidak ditemukan.", 404);
    }

    const level1 = levels[0];
    const level2 = levels[1] ?? levels[0];
    const level3 = levels[2] ?? level2;

    const stageStats: Record<1 | 2 | 3, { total: number; correct: number }> = {
      1: { total: 0, correct: 0 },
      2: { total: 0, correct: 0 },
      3: { total: 0, correct: 0 },
    };

    const gradedDetails: Array<{
      questionId: string;
      stage: 1 | 2 | 3;
      selectedOptionId: string | null;
      isCorrect: boolean;
    }> = [];

    for (const q of questions) {
      const selectedOptionId = answers[q.id] ?? null;
      const isAnswered = selectedOptionId !== null;
      const isCorrect = isAnswered && selectedOptionId === q.correctOptionId;

      if (checkEarlyStop && q.stage > 1) continue;

      stageStats[q.stage].total += 1;
      if (isCorrect) stageStats[q.stage].correct += 1;

      gradedDetails.push({
        questionId: q.id,
        stage: q.stage,
        selectedOptionId,
        isCorrect,
      });
    }

    const stage1Wrong = stageStats[1].total - stageStats[1].correct;

    // Evaluasi early-stop setelah Tahap 1 (Soal 1-3): jika salah >= 2, berhenti lebih awal
    if (checkEarlyStop) {
      if (stage1Wrong < 2) {
        return ok({
          shouldContinue: true,
          earlyStopped: false,
          stage1Correct: stageStats[1].correct,
          stage1Total: stageStats[1].total,
        });
      }

      const totalQuestions = stageStats[1].total;
      const correctCount = stageStats[1].correct;
      const scorePercent =
        totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
      const recommendedLevel = level1?.code ?? "LEVEL_1";
      const breakdown = [
        {
          stage: 1,
          label: `Tahap 1 · Pemula (${level1?.title ?? "Level 1"})`,
          correct: stageStats[1].correct,
          total: stageStats[1].total,
        },
      ];

      if (user) {
        await prisma.placementAttempt.create({
          data: {
            userId: user.id,
            languageCode,
            totalQuestions,
            correctCount,
            recommendedLevel,
            answersJson: { earlyStopped: true, answers, gradedDetails },
          },
        });
      }

      return ok({
        shouldContinue: false,
        earlyStopped: true,
        suggestScriptStudio: true,
        recommendedLevel,
        recommendedLevelTitle: level1?.title ?? recommendedLevel,
        firstLevelCode: level1?.code ?? recommendedLevel,
        correctCount,
        totalQuestions,
        scorePercent,
        breakdown,
      });
    }

    // Evaluasi penuh (Tahap 1 + 2 + 3)
    const totalQuestions = questions.length;
    const correctCount =
      stageStats[1].correct + stageStats[2].correct + stageStats[3].correct;
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    let recommended = level1;
    let suggestScriptStudio = false;

    if (stage1Wrong >= 2) {
      recommended = level1;
      suggestScriptStudio = true;
    } else if (
      stageStats[2].correct >= Math.ceil(stageStats[2].total * 0.75) &&
      stageStats[3].correct >= Math.ceil(stageStats[3].total * 0.67)
    ) {
      recommended = level3;
    } else if (stageStats[2].correct >= Math.ceil(stageStats[2].total * 0.5)) {
      recommended = level2;
    } else {
      recommended = level1;
    }

    const recommendedLevel = recommended?.code ?? "LEVEL_1";
    const breakdown = [
      {
        stage: 1,
        label: `Tahap 1 · Pemula (${level1?.title ?? "Level 1"})`,
        correct: stageStats[1].correct,
        total: stageStats[1].total,
      },
      {
        stage: 2,
        label: `Tahap 2 · Dasar-Menengah (${level2?.title ?? "Level 2"})`,
        correct: stageStats[2].correct,
        total: stageStats[2].total,
      },
      {
        stage: 3,
        label: `Tahap 3 · Menengah (${level3?.title ?? "Level 3"})`,
        correct: stageStats[3].correct,
        total: stageStats[3].total,
      },
    ];

    if (user) {
      await prisma.placementAttempt.create({
        data: {
          userId: user.id,
          languageCode,
          totalQuestions,
          correctCount,
          recommendedLevel,
          answersJson: { earlyStopped: false, answers, gradedDetails },
        },
      });
    }

    return ok({
      shouldContinue: false,
      earlyStopped: false,
      suggestScriptStudio,
      recommendedLevel,
      recommendedLevelTitle: recommended?.title ?? recommendedLevel,
      firstLevelCode: level1?.code ?? recommendedLevel,
      correctCount,
      totalQuestions,
      scorePercent,
      breakdown,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
