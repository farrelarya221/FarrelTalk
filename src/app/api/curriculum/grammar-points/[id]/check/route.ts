import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ok, fail, handleApiError } from "@/lib/api-response";

const checkSchema = z.object({
  questionIndex: z.number().int().min(0),
  selectedIndex: z.number().int().min(0),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = checkSchema.parse(body);

    const item = await prisma.grammarPoint.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });

    if (!item) {
      return fail("NOT_FOUND", "Poin tata bahasa tidak ditemukan.", 404);
    }

    const checks = (item.quickChecksJson ?? []) as Array<{
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }>;

    const target = checks[parsed.questionIndex];
    if (!target) {
      return fail("NOT_FOUND", "Nomor soal cek pemahaman tidak valid.", 404);
    }

    const isCorrect = parsed.selectedIndex === target.correctIndex;
    return ok({
      isCorrect,
      correctIndex: target.correctIndex,
      explanation: target.explanation,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
