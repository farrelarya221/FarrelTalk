import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { parseExamConfig } from "@/modules/core-learning/exam-engine";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ levelId: string }> }
) {
  try {
    const user = await getSessionUser();
    const { levelId } = await context.params;

    const level = await prisma.level.findFirst({
      where: {
        OR: [{ id: levelId }, { code: levelId }],
      },
      include: {
        _count: { select: { examQuestions: true } },
      },
    });

    if (!level) {
      return fail("NOT_FOUND", "Level ujian tidak ditemukan.", 404);
    }

    const attempts = user
      ? await prisma.examAttempt.findMany({
          where: {
            userId: user.id,
            levelId: level.id,
            status: { in: ["SUBMITTED", "EXPIRED"] },
          },
          orderBy: { startedAt: "desc" },
          take: 10,
          select: {
            id: true,
            status: true,
            startedAt: true,
            submittedAt: true,
            totalScore: true,
            isPassed: true,
            scoresJson: true,
          },
        })
      : [];

    return ok({
      isGuest: !user,
      level: {
        id: level.id,
        code: level.code,
        title: level.title,
        description: level.description,
        languageCode: level.languageCode,
        questionCount: level._count.examQuestions,
        examConfig: parseExamConfig(level.examConfigJson),
      },
      attempts,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
