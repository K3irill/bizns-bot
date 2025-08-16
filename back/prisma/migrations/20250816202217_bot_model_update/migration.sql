-- AlterTable
ALTER TABLE "Bot" ALTER COLUMN "userId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Bot_userTelegramId_idx" ON "Bot"("userTelegramId");

-- CreateIndex
CREATE INDEX "Bot_templateId_idx" ON "Bot"("templateId");

-- CreateIndex
CREATE INDEX "Bot_isActive_idx" ON "Bot"("isActive");
