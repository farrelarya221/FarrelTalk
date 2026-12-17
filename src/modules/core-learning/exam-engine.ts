import type { ExamQuestion, ExamSection } from "@prisma/client";

export interface ExamConfig {
  durationMinutes: number;
  sections: ExamSection[];
  totalQuestions?: number;
  maxScore: number;
  passThreshold: number;
}

export interface ScoredExamResult {
  totalScore: number;
  maxScore: number;
  passThreshold: number;
  isPassed: boolean;
  correctCount: number;
  totalQuestions: number;
  scoresBySection: Record<string, { score: number; maxScore: number; correct: number; total: number }>;
  isExpired: boolean;
}

export function parseExamConfig(raw: unknown): ExamConfig {
  const cfg = (raw ?? {}) as Partial<ExamConfig>;
  return {
    durationMinutes: cfg.durationMinutes ?? 60,
    sections: Array.isArray(cfg.sections) && cfg.sections.length > 0
      ? cfg.sections
      : (["READING", "LISTENING"] as ExamSection[]),
    totalQuestions: cfg.totalQuestions,
    maxScore: cfg.maxScore ?? 200,
    passThreshold: cfg.passThreshold ?? 100,
  };
}

/**
 * Language-agnostic CBT Exam scorer.
 * Computes per-section scores proportionally to examConfig.maxScore and verifies time limit server-side.
 */
export function gradeExamAttempt(params: {
  questions: Pick<ExamQuestion, "id" | "section" | "answerJson">[];
  answers: Record<string, string>;
  config: ExamConfig;
  startedAt: Date;
  submittedAt?: Date;
}): ScoredExamResult {
  const { questions, answers, config, startedAt } = params;
  const submittedAt = params.submittedAt ?? new Date();

  // Allow 60 seconds grace period for network latency on auto-submit
  const elapsedMs = submittedAt.getTime() - startedAt.getTime();
  const limitMs = (config.durationMinutes * 60 + 60) * 1000;
  const isExpired = elapsedMs > limitMs;

  const sectionTotals: Record<string, { correct: number; total: number }> = {};
  for (const sec of config.sections) {
    sectionTotals[sec] = { correct: 0, total: 0 };
  }

  let correctCount = 0;

  for (const q of questions) {
    if (!sectionTotals[q.section]) {
      sectionTotals[q.section] = { correct: 0, total: 0 };
    }
    sectionTotals[q.section].total += 1;

    const answerObj = (q.answerJson ?? {}) as { correctOptionId?: string };
    const submitted = answers[q.id];
    if (submitted && answerObj.correctOptionId && submitted === answerObj.correctOptionId) {
      correctCount += 1;
      sectionTotals[q.section].correct += 1;
    }
  }

  const activeSections = Object.entries(sectionTotals).filter(
    ([, stats]) => stats.total > 0
  );
  const perSectionMax =
    activeSections.length > 0
      ? Math.round(config.maxScore / activeSections.length)
      : config.maxScore;

  const scoresBySection: Record<
    string,
    { score: number; maxScore: number; correct: number; total: number }
  > = {};

  let totalScore = 0;
  for (const [sec, stats] of Object.entries(sectionTotals)) {
    const secMax = stats.total > 0 ? perSectionMax : 0;
    const secScore =
      stats.total > 0 ? Math.round((stats.correct / stats.total) * secMax) : 0;
    scoresBySection[sec] = {
      score: secScore,
      maxScore: secMax,
      correct: stats.correct,
      total: stats.total,
    };
    totalScore += secScore;
  }

  // Ensure exact scaling if rounding caused minor drift
  if (questions.length > 0 && correctCount === questions.length) {
    totalScore = config.maxScore;
  }

  const isPassed = totalScore >= config.passThreshold;

  return {
    totalScore,
    maxScore: config.maxScore,
    passThreshold: config.passThreshold,
    isPassed,
    correctCount,
    totalQuestions: questions.length,
    scoresBySection,
    isExpired,
  };
}
