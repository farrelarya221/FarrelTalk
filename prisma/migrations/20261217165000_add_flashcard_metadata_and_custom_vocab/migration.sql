-- AlterTable: Additive optional metadata & Custom Vocab ownership on Flashcard
ALTER TABLE "Flashcard"
  ADD COLUMN IF NOT EXISTS "topic" TEXT,
  ADD COLUMN IF NOT EXISTS "pos" TEXT,
  ADD COLUMN IF NOT EXISTS "metaJson" JSONB,
  ADD COLUMN IF NOT EXISTS "ownerId" TEXT;

-- CreateIndex
CREATE INDEX IF NOT EXISTS "Flashcard_languageCode_topic_idx" ON "Flashcard"("languageCode", "topic");
CREATE INDEX IF NOT EXISTS "Flashcard_ownerId_languageCode_idx" ON "Flashcard"("ownerId", "languageCode");

-- AddForeignKey
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Flashcard_ownerId_fkey'
  ) THEN
    ALTER TABLE "Flashcard"
      ADD CONSTRAINT "Flashcard_ownerId_fkey"
      FOREIGN KEY ("ownerId") REFERENCES "User"("id")
      ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
