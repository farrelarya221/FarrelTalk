import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const mistakes = await prisma.userMistake.findMany({
      where: {
        userId: user.id,
        resolvedAt: null,
      },
      orderBy: [{ lastWrongAt: "desc" }],
      include: {
        exercise: {
          select: {
            id: true,
            type: true,
            promptJson: true,
            optionsJson: true,
            audioUrl: true,
            lesson: {
              select: {
                id: true,
                title: true,
                unit: {
                  select: {
                    level: {
                      select: { languageCode: true, title: true },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    const resolvedCount = await prisma.userMistake.count({
      where: {
        userId: user.id,
        resolvedAt: { not: null },
      },
    });

    return ok({
      mistakes: mistakes.map((m) => ({
        id: m.id,
        exerciseId: m.exerciseId,
        wrongCount: m.wrongCount,
        consecutiveCorrect: m.consecutiveCorrect,
        requiredConsecutive: 2,
        lastWrongAt: m.lastWrongAt,
        lessonTitle: m.exercise.lesson.title,
        languageCode: m.exercise.lesson.unit.level.languageCode,
        levelTitle: m.exercise.lesson.unit.level.title,
        exercise: {
          id: m.exercise.id,
          type: m.exercise.type,
          promptJson: m.exercise.promptJson,
          optionsJson: m.exercise.optionsJson,
          audioUrl: m.exercise.audioUrl,
        },
      })),
      resolvedCount,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
