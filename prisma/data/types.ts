import type { ExamSection, ExerciseType, ScriptCategory } from "@prisma/client";

export interface ScriptSeedItem {
  category: ScriptCategory;
  glyph: string;
  name: string;
  romanization: string;
  ipa?: string;
  pronunciationTip: string;
  strokeCount: number;
  order: number;
}

export interface FlashcardSeedItem {
  levelCode: string;
  lessonSlug?: string;
  front: string;
  reading: string;
  pronunciationNote?: string;
  meaning: string;
  exampleSentence: string;
  exampleMeaning: string;
  topic?: string;
  pos?: string;
  metaJson?: Record<string, unknown>;
}

export interface GrammarSeedItem {
  levelCode: string;
  slug: string;
  pattern: string;
  title: string;
  summary: string;
  honorificsJson?: {
    banmal: string;
    haeyoche: string;
    hasipsioche: string;
  };
  examplesJson: Array<{
    native: string;
    reading?: string;
    pronunciationNote?: string;
    translation: string;
  }>;
  quickChecksJson: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
  order: number;
}

export interface ExerciseSeedItem {
  order: number;
  type: ExerciseType;
  promptJson: {
    question: string;
    subtitle?: string;
    targetText?: string;
    romanization?: string;
    hint?: string;
  };
  optionsJson?:
    | Array<{ id: string; label: string }>
    | string[];
  answerJson: {
    correctOptionId?: string;
    acceptedAnswers?: string[];
    orderedTokens?: string[];
    expectedText?: string;
    minStrokes?: number;
  };
  explanation: string;
}

export interface LessonSeedItem {
  slug: string;
  title: string;
  description: string;
  order: number;
  xpReward: number;
  estimatedMinutes: number;
  exercises: ExerciseSeedItem[];
}

export interface UnitSeedItem {
  levelCode: string;
  order: number;
  title: string;
  description: string;
  lessons: LessonSeedItem[];
}

export interface ExamQuestionSeedItem {
  levelCode: string;
  section: ExamSection;
  order: number;
  promptJson: {
    instruction: string;
    passage?: string;
    question: string;
    audioPlayLimit?: number;
  };
  optionsJson: Array<{ id: string; label: string }>;
  answerJson: { correctOptionId: string };
  explanation: string;
}

export interface LanguagePackSeed {
  languageCode: "ko" | "ja" | "en" | "de" | "fr" | "zh";
  levels: Array<{
    code: string;
    title: string;
    description: string;
    order: number;
    examConfigJson: {
      durationMinutes: number;
      sections: ExamSection[];
      totalQuestions?: number;
      maxScore: number;
      passThreshold: number;
    };
  }>;
  units: UnitSeedItem[];
  grammarPoints: GrammarSeedItem[];
  flashcards: FlashcardSeedItem[];
  examQuestions: ExamQuestionSeedItem[];
}
