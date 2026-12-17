import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const user = await getSessionUser();

    const [jamoList, progressList] = await Promise.all([
      prisma.scriptCharacter.findMany({
        where: { languageCode: "ko" },
        orderBy: { order: "asc" },
      }),
      user
        ? prisma.userScriptProgress.findMany({
            where: {
              userId: user.id,
              character: { languageCode: "ko" },
            },
          })
        : Promise.resolve([]),
    ]);

    const progressMap = new Map(progressList.map((p) => [p.characterId, p]));

    const items = jamoList.map((j) => {
      const p = progressMap.get(j.id);
      return {
        id: j.id,
        glyph: j.glyph,
        name: j.name,
        romanization: j.romanization,
        ipa: j.ipa,
        pronunciationTip: j.pronunciationTip,
        category: j.category,
        strokeOrderJson: j.strokeOrderJson,
        audioUrl: j.audioUrl,
        order: j.order,
        practiceCount: p?.practiceCount ?? 0,
        masteryScore: p?.masteryScore ?? 0,
      };
    });

    const practicedCount = items.filter((i) => i.practiceCount > 0).length;

    return ok({
      isGuest: !user,
      items,
      summary: {
        total: items.length,
        practicedCount,
        masteredCount: items.filter((i) => i.masteryScore >= 80).length,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
