import type { ExerciseType } from "@prisma/client";

export interface ExerciseAnswerSchema {
  correctOptionId?: string;
  acceptedAnswers?: string[];
  orderedTokens?: string[];
  expectedText?: string;
  minStrokes?: number;
}

export interface SubmittedExercisePayload {
  selectedOptionId?: string;
  textAnswer?: string;
  orderedTokens?: string[];
  spokenTranscript?: string;
  tracingStrokeCount?: number;
}

export interface EvaluationResult {
  isCorrect: boolean;
  correctAnswerDisplay: string;
}

function normalizeText(value: string): string {
  return value
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()[\]{}]/g, "")
    .replace(/\s+/g, " ");
}

/**
 * Language-agnostic server-side exercise evaluator.
 * Supports all 7 ExerciseTypes without hardcoding any specific language logic.
 */
export function evaluateExerciseAnswer(params: {
  type: ExerciseType;
  answerJson: unknown;
  optionsJson?: unknown;
  payload: SubmittedExercisePayload;
}): EvaluationResult {
  const answer = (params.answerJson ?? {}) as ExerciseAnswerSchema;
  const { payload, type } = params;

  const findOptionLabel = (optionId?: string): string => {
    if (!optionId) return "";
    if (Array.isArray(params.optionsJson)) {
      for (const opt of params.optionsJson) {
        if (
          typeof opt === "object" &&
          opt !== null &&
          "id" in opt &&
          (opt as { id: string }).id === optionId
        ) {
          return String((opt as { label?: string }).label ?? optionId);
        }
      }
    }
    return optionId;
  };

  switch (type) {
    case "MULTIPLE_CHOICE":
    case "LISTENING_CHOICE": {
      const correctId = answer.correctOptionId ?? "";
      const isCorrect = Boolean(
        payload.selectedOptionId && payload.selectedOptionId === correctId
      );
      return {
        isCorrect,
        correctAnswerDisplay: findOptionLabel(correctId),
      };
    }

    case "WORD_ORDER": {
      const expected = answer.orderedTokens ?? [];
      const submitted = payload.orderedTokens ?? [];
      const isCorrect =
        expected.length > 0 &&
        expected.length === submitted.length &&
        expected.every(
          (tok, idx) => normalizeText(tok) === normalizeText(submitted[idx] ?? "")
        );
      return {
        isCorrect,
        correctAnswerDisplay: expected.join(" "),
      };
    }

    case "FILL_BLANK": {
      if (payload.selectedOptionId && answer.correctOptionId) {
        const isCorrect = payload.selectedOptionId === answer.correctOptionId;
        return {
          isCorrect,
          correctAnswerDisplay:
            findOptionLabel(answer.correctOptionId) ||
            (answer.acceptedAnswers?.[0] ?? ""),
        };
      }
      const accepted = (answer.acceptedAnswers ?? []).map(normalizeText);
      const submitted = normalizeText(payload.textAnswer ?? "");
      const isCorrect = Boolean(submitted && accepted.includes(submitted));
      return {
        isCorrect,
        correctAnswerDisplay:
          answer.acceptedAnswers?.[0] ??
          findOptionLabel(answer.correctOptionId),
      };
    }

    case "TYPING": {
      const accepted = (
        answer.acceptedAnswers ??
        (answer.expectedText ? [answer.expectedText] : [])
      ).map(normalizeText);
      const submitted = normalizeText(payload.textAnswer ?? "");
      const isCorrect = Boolean(submitted && accepted.includes(submitted));
      return {
        isCorrect,
        correctAnswerDisplay:
          answer.acceptedAnswers?.[0] ?? answer.expectedText ?? "",
      };
    }

    case "SPEAKING": {
      const accepted = (
        answer.acceptedAnswers ??
        (answer.expectedText ? [answer.expectedText] : [])
      ).map(normalizeText);
      const spoken = normalizeText(
        payload.spokenTranscript ?? payload.textAnswer ?? ""
      );
      // Accept exact match or substring containment for natural speech recognition variance
      const isCorrect = Boolean(
        spoken &&
          accepted.some(
            (target) =>
              spoken === target ||
              spoken.includes(target) ||
              target.includes(spoken)
          )
      );
      return {
        isCorrect,
        correctAnswerDisplay:
          answer.acceptedAnswers?.[0] ?? answer.expectedText ?? "",
      };
    }

    case "SCRIPT_TRACING": {
      const minStrokes = answer.minStrokes ?? 1;
      const strokes = payload.tracingStrokeCount ?? 0;
      const isCorrect = strokes >= minStrokes;
      return {
        isCorrect,
        correctAnswerDisplay:
          answer.expectedText ?? `Minimal ${minStrokes} goresan`,
      };
    }
  }
}
