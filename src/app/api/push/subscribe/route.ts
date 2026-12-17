import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, fail, handleApiError } from "@/lib/api-response";

const subscribeSchema = z.object({
  endpoint: z.string().url(),
  keys: z.object({
    p256dh: z.string().min(1),
    auth: z.string().min(1),
  }),
  reminderHourWib: z.number().int().min(0).max(23).optional(),
});

const deleteSchema = z.object({
  endpoint: z.string().url().optional(),
});

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return ok({ isGuest: true, isEnabled: false, count: 0 });
    }
    const count = await prisma.pushSubscription.count({
      where: { userId: user.id, isEnabled: true },
    });
    return ok({ isGuest: false, isEnabled: count > 0, count });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail(
        "UNAUTHORIZED",
        "Masuk akun gratis terlebih dahulu untuk mengaktifkan pengingat belajar.",
        401
      );
    }

    const body = await req.json();
    const parsed = subscribeSchema.parse(body);

    const sub = await prisma.pushSubscription.upsert({
      where: { endpoint: parsed.endpoint },
      update: {
        userId: user.id,
        p256dh: parsed.keys.p256dh,
        auth: parsed.keys.auth,
        reminderHourWib: parsed.reminderHourWib ?? 19,
        isEnabled: true,
      },
      create: {
        userId: user.id,
        endpoint: parsed.endpoint,
        p256dh: parsed.keys.p256dh,
        auth: parsed.keys.auth,
        reminderHourWib: parsed.reminderHourWib ?? 19,
        isEnabled: true,
      },
    });

    return ok({ subscriptionId: sub.id, isEnabled: sub.isEnabled }, 201);
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return fail("UNAUTHORIZED", "Silakan masuk terlebih dahulu.", 401);
    }

    let endpoint: string | undefined;
    try {
      const body = await req.json();
      const parsed = deleteSchema.parse(body);
      endpoint = parsed.endpoint;
    } catch {
      endpoint = undefined;
    }

    if (endpoint) {
      await prisma.pushSubscription.deleteMany({
        where: { userId: user.id, endpoint },
      });
    } else {
      await prisma.pushSubscription.updateMany({
        where: { userId: user.id },
        data: { isEnabled: false },
      });
    }

    return ok({ isEnabled: false });
  } catch (err) {
    return handleApiError(err);
  }
}
