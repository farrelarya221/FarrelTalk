-- AlterTable: Sinkronisasi kolom User & DailyQuest yang belum tercatat di migrasi init
ALTER TABLE "User"
  ADD COLUMN IF NOT EXISTS "learningGoal" TEXT NOT NULL DEFAULT 'work',
  ADD COLUMN IF NOT EXISTS "initialLevel" TEXT NOT NULL DEFAULT 'zero',
  ADD COLUMN IF NOT EXISTS "gems" INTEGER NOT NULL DEFAULT 25;

ALTER TABLE "User" ALTER COLUMN "streakFreeze" SET DEFAULT 1;

ALTER TABLE "DailyQuest"
  ADD COLUMN IF NOT EXISTS "gemsReward" INTEGER NOT NULL DEFAULT 10;
