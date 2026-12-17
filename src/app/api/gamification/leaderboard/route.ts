import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  period: z.enum(["weekly", "alltime"]).optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      period: searchParams.get("period") ?? undefined,
    });
    const period = parsed.period ?? "weekly";

    if (period === "alltime") {
      const topUsers = await prisma.user.findMany({
        orderBy: [{ xpTotal: "desc" }, { streakCount: "desc" }],
        take: 30,
        select: {
          id: true,
          name: true,
          activeLangCode: true,
          xpTotal: true,
          streakCount: true,
        },
      });

      const entries = topUsers.map((u, idx) => ({
        rank: idx + 1,
        userId: u.id,
        name: u.name ?? "Pembelajar",
        activeLangCode: u.activeLangCode,
        xp: u.xpTotal,
        streakCount: u.streakCount,
        isCurrentUser: user ? u.id === user.id : false,
      }));

      return ok({ period, entries });
    }

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const grouped = await prisma.xpLog.groupBy({
      by: ["userId"],
      where: { createdAt: { gte: sevenDaysAgo } },
      _sum: { amount: true },
      orderBy: { _sum: { amount: "desc" } },
      take: 30,
    });

    const userIds = grouped.map((g) => g.userId);
    if (user && !userIds.includes(user.id)) userIds.push(user.id);

    const users = await prisma.user.findMany({
      where: { id: { in: userIds } },
      select: {
        id: true,
        name: true,
        activeLangCode: true,
        streakCount: true,
      },
    });
    const userMap = new Map(users.map((u) => [u.id, u]));

    const xpMap = new Map(
      grouped.map((g) => [g.userId, g._sum.amount ?? 0])
    );

    const entries = Array.from(userMap.values())
      .map((u) => ({
        userId: u.id,
        name: u.name ?? "Pembelajar",
        activeLangCode: u.activeLangCode,
        xp: xpMap.get(u.id) ?? 0,
        streakCount: u.streakCount,
        isCurrentUser: user ? u.id === user.id : false,
      }))
      .sort((a, b) => b.xp - a.xp || b.streakCount - a.streakCount)
      .map((entry, idx) => ({ rank: idx + 1, ...entry }));

    return ok({ period, entries });
  } catch (err) {
    return handleApiError(err);
  }
}
