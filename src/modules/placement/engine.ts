import { ExerciseType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface PlacementQuestionItem {
  id: string; // "ex:<id>" atau "eq:<id>"
  sourceType: "EXERCISE" | "EXAM_QUESTION";
  stage: 1 | 2 | 3;
  levelCode: string;
  levelTitle: string;
  question: string;
  passage?: string;
  targetText?: string;
  romanization?: string;
  audioText?: string;
  options: Array<{ id: string; label: string }>;
}

interface InternalPlacementQuestion extends PlacementQuestionItem {
  correctOptionId: string;
  explanation: string;
}

function normalizeOptions(raw: unknown): Array<{ id: string; label: string }> {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item, idx) => {
      if (typeof item === "string") {
        return { id: String(idx + 1), label: item };
      }
      if (item && typeof item === "object" && "id" in item && "label" in item) {
        return {
          id: String((item as { id: unknown }).id),
          label: String((item as { label: unknown }).label),
        };
      }
      return null;
    })
    .filter((x): x is { id: string; label: string } => x !== null);
}

/**
 * Mengambil maksimal 10 soal adaptif terurut (Tahap 1: 3 soal, Tahap 2: 4 soal, Tahap 3: 3 soal)
 * dari data Exercise dan ExamQuestion eksisting bahasa terkait.
 */
export async function buildPlacementQuestionBank(languageCode: string): Promise<{
  levels: Array<{ id: string; code: string; title: string; order: number }>;
  questions: InternalPlacementQuestion[];
}> {
  const levels = await prisma.level.findMany({
    where: { languageCode },
    orderBy: { order: "asc" },
    select: {
      id: true,
      code: true,
      title: true,
      order: true,
      examQuestions: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          section: true,
          promptJson: true,
          optionsJson: true,
          answerJson: true,
          explanation: true,
        },
      },
      units: {
        orderBy: { order: "asc" },
        select: {
          lessons: {
            orderBy: { order: "asc" },
            select: {
              exercises: {
                where: {
                  type: {
                    in: [ExerciseType.MULTIPLE_CHOICE, ExerciseType.LISTENING_CHOICE],
                  },
                },
                orderBy: { order: "asc" },
                select: {
                  id: true,
                  type: true,
                  promptJson: true,
                  optionsJson: true,
                  answerJson: true,
                  explanation: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (levels.length === 0) {
    return { levels: [], questions: [] };
  }

  // Kelompokkan level ke dalam 3 tahap (Tahap 1 = pemula, Tahap 2 = dasar-menengah, Tahap 3 = menengah+)
  const poolByStage: Record<1 | 2 | 3, InternalPlacementQuestion[]> = {
    1: [],
    2: [],
    3: [],
  };

  for (const lvl of levels) {
    const stage: 1 | 2 | 3 =
      lvl.order <= 1 ? 1 : lvl.order === 2 ? 2 : 3;

    // 1. Ambil dari Exercise (MULTIPLE_CHOICE / LISTENING_CHOICE)
    for (const unit of lvl.units) {
      for (const lesson of unit.lessons) {
        for (const ex of lesson.exercises) {
          const prompt = (ex.promptJson ?? {}) as Record<string, unknown>;
          const answer = (ex.answerJson ?? {}) as Record<string, unknown>;
          const options = normalizeOptions(ex.optionsJson);
          const correctOptionId = answer.correctOptionId
            ? String(answer.correctOptionId)
            : "";
          if (!correctOptionId || options.length < 2) continue;

          poolByStage[stage].push({
            id: `ex:${ex.id}`,
            sourceType: "EXERCISE",
            stage,
            levelCode: lvl.code,
            levelTitle: lvl.title,
            question: String(prompt.question ?? "Pilih jawaban yang paling tepat."),
            targetText: prompt.targetText ? String(prompt.targetText) : undefined,
            romanization: prompt.romanization ? String(prompt.romanization) : undefined,
            audioText:
              ex.type === ExerciseType.LISTENING_CHOICE && prompt.targetText
                ? String(prompt.targetText)
                : undefined,
            options,
            correctOptionId,
            explanation: ex.explanation,
          });
        }
      }
    }

    // 2. Ambil dari ExamQuestion
    for (const eq of lvl.examQuestions) {
      const prompt = (eq.promptJson ?? {}) as Record<string, unknown>;
      const answer = (eq.answerJson ?? {}) as Record<string, unknown>;
      const options = normalizeOptions(eq.optionsJson);
      const correctOptionId = answer.correctOptionId
        ? String(answer.correctOptionId)
        : "";
      if (!correctOptionId || options.length < 2) continue;

      const isListening = eq.section === "LISTENING";
      poolByStage[stage].push({
        id: `eq:${eq.id}`,
        sourceType: "EXAM_QUESTION",
        stage,
        levelCode: lvl.code,
        levelTitle: lvl.title,
        question: String(prompt.question ?? prompt.instruction ?? "Pilih jawaban yang paling tepat."),
        passage: !isListening && prompt.passage ? String(prompt.passage) : undefined,
        audioText: isListening && prompt.passage ? String(prompt.passage) : undefined,
        options,
        correctOptionId,
        explanation: eq.explanation,
      });
    }
  }

  // Ambil target kuota: Tahap 1 = 3, Tahap 2 = 4, Tahap 3 = 3
  const selected: InternalPlacementQuestion[] = [];
  const usedIds = new Set<string>();

  const takeFromPool = (
    pool: InternalPlacementQuestion[],
    count: number,
    assignedStage: 1 | 2 | 3
  ) => {
    let added = 0;
    for (const q of pool) {
      if (added >= count) break;
      if (usedIds.has(q.id)) continue;
      usedIds.add(q.id);
      selected.push({ ...q, stage: assignedStage });
      added++;
    }
    return added;
  };

  // Stage 1: 3 soal
  takeFromPool(poolByStage[1], 3, 1);

  // Stage 2: 4 soal (fallback dari stage 3 lalu stage 1 jika stage 2 minim soal)
  let s2 = takeFromPool(poolByStage[2], 4, 2);
  if (s2 < 4) s2 += takeFromPool(poolByStage[3], 4 - s2, 2);
  if (s2 < 4) takeFromPool(poolByStage[1], 4 - s2, 2);

  // Stage 3: 3 soal (fallback dari stage 2 lalu stage 1 jika stage 3 minim soal)
  let s3 = takeFromPool(poolByStage[3], 3, 3);
  if (s3 < 3) s3 += takeFromPool(poolByStage[2], 3 - s3, 3);
  if (s3 < 3) takeFromPool(poolByStage[1], 3 - s3, 3);

  return {
    levels: levels.map(({ id, code, title, order }) => ({ id, code, title, order })),
    questions: selected.slice(0, 10),
  };
}
