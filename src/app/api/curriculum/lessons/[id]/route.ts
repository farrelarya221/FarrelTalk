import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser();
    const { id } = await context.params;

    const lesson = await prisma.lesson.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        unit: {
          include: {
            level: true,
          },
        },
        exercises: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            type: true,
            order: true,
            promptJson: true,
            optionsJson: true,
            audioUrl: true,
          },
        },
      },
    });

    if (!lesson) {
      return fail("NOT_FOUND", "Pelajaran tidak ditemukan.", 404);
    }

    return ok({
      isGuest: !user,
      lesson: {
        id: lesson.id,
        slug: lesson.slug,
        title: lesson.title,
        description: lesson.description,
        xpReward: lesson.xpReward,
        estimatedMinutes: lesson.estimatedMinutes,
        unitTitle: lesson.unit.title,
        levelCode: lesson.unit.level.code,
        levelTitle: lesson.unit.level.title,
        languageCode: lesson.unit.level.languageCode,
      },
      exercises: lesson.exercises,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
