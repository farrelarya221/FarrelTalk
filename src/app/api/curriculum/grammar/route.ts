import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { ok, handleApiError } from "@/lib/api-response";

const querySchema = z.object({
  lang: z.enum(["ko", "ja", "en", "de", "fr", "zh"]).optional(),
  level: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser();
    const { searchParams } = new URL(req.url);
    const parsed = querySchema.parse({
      lang: searchParams.get("lang") ?? undefined,
      level: searchParams.get("level") ?? undefined,
    });

    const langCode = parsed.lang ?? user?.activeLangCode ?? "ko";

    const items = await prisma.grammarPoint.findMany({
      where: {
        languageCode: langCode,
        ...(parsed.level && parsed.level !== "ALL"
          ? { levelCode: parsed.level }
          : {}),
      },
      orderBy: [{ levelCode: "asc" }, { order: "asc" }],
    });

    return ok({ items, languageCode: langCode });
  } catch (err) {
    return handleApiError(err);
  }
}
