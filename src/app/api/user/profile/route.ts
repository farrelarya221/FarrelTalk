import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const updateProfileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  activeLangCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  dailyGoalMins: z.number().int().min(5).max(120).optional(),
  learningGoal: z.string().max(40).optional(),
  initialLevel: z.string().max(40).optional(),
});

export async function PATCH(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    const body = await req.json();
    const parsed = updateProfileSchema.parse(body);

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(parsed.name !== undefined ? { name: parsed.name.trim() } : {}),
        ...(parsed.activeLangCode !== undefined
          ? { activeLangCode: parsed.activeLangCode }
          : {}),
        ...(parsed.dailyGoalMins !== undefined
          ? { dailyGoalMins: parsed.dailyGoalMins }
          : {}),
        ...(parsed.learningGoal !== undefined
          ? { learningGoal: parsed.learningGoal }
          : {}),
        ...(parsed.initialLevel !== undefined
          ? { initialLevel: parsed.initialLevel }
          : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        activeLangCode: true,
        learningGoal: true,
        initialLevel: true,
        dailyGoalMins: true,
        xpTotal: true,
        gems: true,
        streakCount: true,
      },
    });

    return ok({ user: updated });
  } catch (err) {
    return handleApiError(err);
  }
}
