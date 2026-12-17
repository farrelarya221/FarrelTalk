import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ lang: string }> }
) {
  try {
    const user = await getSessionUser();
    const { lang } = await context.params;

    const [characters, progressList] = await Promise.all([
      prisma.scriptCharacter.findMany({
        where: { languageCode: lang },
        orderBy: { order: "asc" },
      }),
      user
        ? prisma.userScriptProgress.findMany({
            where: {
              userId: user.id,
              character: { languageCode: lang },
            },
          })
        : Promise.resolve([]),
    ]);

    const progressMap = new Map(progressList.map((p) => [p.characterId, p]));

    return ok({
      isGuest: !user,
      items: characters.map((c) => {
        const p = progressMap.get(c.id);
        return {
          ...c,
          practiceCount: p?.practiceCount ?? 0,
          masteryScore: p?.masteryScore ?? 0,
        };
      }),
    });
  } catch (err) {
    return handleApiError(err);
  }
}
