import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail, handleApiError } from "@/lib/api-response";
import { buildPlacementQuestionBank } from "@/modules/placement/engine";

const startSchema = z.object({
  languageCode: z.enum(["ko", "ja", "en", "de", "fr", "zh"]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { languageCode } = startSchema.parse(body);

    const { levels, questions } = await buildPlacementQuestionBank(languageCode);
    if (questions.length === 0) {
      return fail(
        "NO_QUESTIONS",
        "Bank soal tes penempatan belum tersedia untuk bahasa ini.",
        404
      );
    }

    // Kembalikan daftar soal TANPA kunci jawaban mentah (correctOptionId tidak dikirim)
    const sanitized = questions.map(
      ({
        id,
        sourceType,
        stage,
        levelCode,
        levelTitle,
        question,
        passage,
        targetText,
        romanization,
        audioText,
        options,
      }) => ({
        id,
        sourceType,
        stage,
        levelCode,
        levelTitle,
        question,
        passage,
        targetText,
        romanization,
        audioText,
        options,
      })
    );

    return ok({
      languageCode,
      firstLevelCode: levels[0]?.code ?? "",
      totalQuestions: sanitized.length,
      questions: sanitized,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
