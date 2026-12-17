import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { ok, fail, handleApiError } from "@/lib/api-response";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const item = await prisma.grammarPoint.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
    });

    if (!item) {
      return fail("NOT_FOUND", "Poin tata bahasa tidak ditemukan.", 404);
    }

    return ok({ item });
  } catch (err) {
    return handleApiError(err);
  }
}
