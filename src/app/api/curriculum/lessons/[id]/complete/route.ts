import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";
import {
  recordStudyActivityAndXp,
  unlockAchievement,
} from "@/modules/gamification/service";

const completeSchema = z.object({
  correctCount: z.number().int().min(0),
  totalCount: z.number().int().min(1),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = completeSchema.parse(body);

    const lesson = await prisma.lesson.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: {
        unit: { include: { level: true } },
        flashcards: true,
        _count: { select: { exercises: true } },
      },
    });

    if (!lesson) {
      return fail("NOT_FOUND", "Pelajaran tidak ditemukan.", 404);
    }

    const actualTotal = Math.max(1, lesson._count.exercises);
    const boundedCorrect = Math.min(parsed.correctCount, actualTotal);
    const accuracy = Math.round((boundedCorrect / actualTotal) * 100);

    // Cari pelajaran berikutnya di unit yang sama untuk tombol "Pelajaran Berikutnya"
    const nextLesson = await prisma.lesson.findFirst({
      where: {
        unitId: lesson.unitId,
        order: { gt: lesson.order },
      },
      orderBy: { order: "asc" },
      select: { id: true, slug: true, title: true },
    });

    // Mode Coba Tanpa Login (Guest Mode)
    if (!user) {
      const earnedXp = lesson.xpReward + (accuracy === 100 ? 5 : 0);
      const earnedGems = accuracy >= 80 ? 10 : 5;
      return ok({
        isGuest: true,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        earnedXp,
        earnedGems,
        accuracy,
        streakCount: 1,
        xpTotal: earnedXp,
        enrolledFlashcards: lesson.flashcards.length,
        isFirstCompletion: true,
        nextLesson,
      });
    }

    const existingProgress = await prisma.userLessonProgress.findUnique({
      where: {
        userId_lessonId: { userId: user.id, lessonId: lesson.id },
      },
    });

    const isFirstCompletion = !existingProgress;
    const earnedXp = isFirstCompletion
      ? lesson.xpReward + (accuracy === 100 ? 5 : 0)
      : Math.max(10, Math.round(lesson.xpReward * 0.5));
    const earnedGems = isFirstCompletion ? (accuracy === 100 ? 10 : 5) : 2;

    await prisma.userLessonProgress.upsert({
      where: {
        userId_lessonId: { userId: user.id, lessonId: lesson.id },
      },
      update: {
        completedAt: new Date(),
        attempts: { increment: 1 },
        bestScore: existingProgress
          ? Math.max(existingProgress.bestScore, accuracy)
          : accuracy,
      },
      create: {
        userId: user.id,
        lessonId: lesson.id,
        bestScore: accuracy,
        attempts: 1,
      },
    });

    let enrolledFlashcards = 0;
    for (const fc of lesson.flashcards) {
      const existingCard = await prisma.userSrsCard.findUnique({
        where: {
          userId_flashcardId: { userId: user.id, flashcardId: fc.id },
        },
      });
      if (!existingCard) {
        await prisma.userSrsCard.create({
          data: {
            userId: user.id,
            flashcardId: fc.id,
            dueAt: new Date(),
          },
        });
        enrolledFlashcards += 1;
      }
    }

    const updatedUser = await recordStudyActivityAndXp({
      userId: user.id,
      amount: earnedXp,
      gemsBonus: earnedGems,
      source: "LESSON",
    });

    await unlockAchievement(user.id, "FIRST_LESSON");

    return ok({
      isGuest: false,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      earnedXp,
      earnedGems,
      accuracy,
      streakCount: updatedUser?.streakCount ?? user.streakCount,
      xpTotal: updatedUser?.xpTotal ?? user.xpTotal + earnedXp,
      gems: updatedUser?.gems ?? user.gems + earnedGems,
      enrolledFlashcards,
      isFirstCompletion,
      nextLesson,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
