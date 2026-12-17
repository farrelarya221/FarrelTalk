import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ok, fail, handleApiError } from "@/lib/api-response";

const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter.").max(80),
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter.").max(100),
  activeLangCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  guestXp: z.number().int().min(0).max(500).optional(),
  guestGems: z.number().int().min(0).max(300).optional(),
  dailyGoalMins: z.number().int().min(5).max(120).optional(),
  learningGoal: z.string().max(40).optional(),
  initialLevel: z.string().max(40).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.parse(body);

    const email = parsed.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return fail(
        "EMAIL_EXISTS",
        "Email ini sudah terdaftar. Silakan masuk menggunakan akun Anda.",
        409
      );
    }

    const passwordHash = await bcrypt.hash(parsed.password, 10);
    const carryXp = parsed.guestXp ?? 0;
    const carryGems = Math.max(25, parsed.guestGems ?? 25);

    const user = await prisma.user.create({
      data: {
        email,
        name: parsed.name.trim(),
        passwordHash,
        activeLangCode: parsed.activeLangCode ?? "ko",
        dailyGoalMins: parsed.dailyGoalMins ?? 15,
        learningGoal: parsed.learningGoal ?? "work",
        initialLevel: parsed.initialLevel ?? "zero",
        xpTotal: carryXp,
        gems: carryGems,
        streakCount: carryXp > 0 ? 1 : 0,
        lastStudyDate: carryXp > 0 ? new Date() : null,
        streakFreeze: 1,
      },
      select: {
        id: true,
        email: true,
        name: true,
        activeLangCode: true,
        xpTotal: true,
        gems: true,
      },
    });

    if (carryXp > 0) {
      await prisma.xpLog.create({
        data: {
          userId: user.id,
          source: "LESSON",
          amount: carryXp,
        },
      });
    }

    return ok({ user }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}
