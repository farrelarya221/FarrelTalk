import { NextRequest } from "next/server";
import * as webpush from "web-push";
import { prisma } from "@/lib/prisma";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { getWibDateKey } from "@/modules/gamification/service";
import { getLanguageConfig } from "@/modules/languages/registry";

export async function GET(req: NextRequest) {
  try {
    const cronSecret = process.env.CRON_SECRET;
    const authHeader = req.headers.get("authorization");

    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return fail("UNAUTHORIZED", "Token cron tidak valid.", 401);
    }

    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT || "mailto:admin@farreltalk.local";

    if (!publicKey || !privateKey) {
      return ok({
        sent: 0,
        removed: 0,
        skipped: 0,
        note: "VAPID keys belum dikonfigurasi pada environment.",
      });
    }

    webpush.setVapidDetails(subject, publicKey, privateKey);

    const now = new Date();
    const todayWib = getWibDateKey(now);

    const subscriptions = await prisma.pushSubscription.findMany({
      where: { isEnabled: true },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            activeLangCode: true,
            streakCount: true,
            lastStudyDate: true,
          },
        },
      },
    });

    if (subscriptions.length === 0) {
      return ok({ sent: 0, removed: 0, skipped: 0 });
    }

    // Hitung kartu SRS jatuh tempo per user secara paralel
    const uniqueUserIds = Array.from(new Set(subscriptions.map((s) => s.userId)));
    const dueGroups = await prisma.userSrsCard.groupBy({
      by: ["userId"],
      where: {
        userId: { in: uniqueUserIds },
        dueAt: { lte: now },
      },
      _count: { _all: true },
    });
    const dueMap = new Map(dueGroups.map((g) => [g.userId, g._count._all]));

    let sent = 0;
    let removed = 0;
    let skipped = 0;

    await Promise.all(
      subscriptions.map(async (sub) => {
        const studiedToday =
          sub.user.lastStudyDate !== null &&
          getWibDateKey(sub.user.lastStudyDate) === todayWib;
        const dueCount = dueMap.get(sub.userId) ?? 0;

        if (studiedToday && dueCount === 0) {
          skipped++;
          return;
        }

        const langName = getLanguageConfig(sub.user.activeLangCode).name.replace(
          "Bahasa ",
          ""
        );
        const streakLabel =
          sub.user.streakCount > 0
            ? `Streak ${sub.user.streakCount} harimu menunggu! `
            : "Waktunya latihan ringan 5 menit! ";
        const body =
          dueCount > 0
            ? `${streakLabel}Ada ${dueCount} kartu ${langName} siap diulas hari ini.`
            : `${streakLabel}Yuk lanjutkan pelajaran ${langName} di FarrelTalk.`;

        try {
          await webpush.sendNotification(
            {
              endpoint: sub.endpoint,
              keys: { p256dh: sub.p256dh, auth: sub.auth },
            },
            JSON.stringify({
              title: "FarrelTalk · Pengingat Belajar",
              body,
              url: dueCount > 0 ? "/review" : `/curriculum/${sub.user.activeLangCode}`,
            })
          );
          sent++;
        } catch (err: unknown) {
          const statusCode =
            err && typeof err === "object" && "statusCode" in err
              ? Number((err as { statusCode?: number }).statusCode)
              : 0;
          // Hapus otomatis subscription yang mengembalikan 410 Gone (atau 404)
          if (statusCode === 410 || statusCode === 404) {
            await prisma.pushSubscription
              .delete({ where: { id: sub.id } })
              .catch(() => {});
            removed++;
          }
        }
      })
    );

    return ok({ sent, removed, skipped });
  } catch (err) {
    return handleApiError(err);
  }
}
