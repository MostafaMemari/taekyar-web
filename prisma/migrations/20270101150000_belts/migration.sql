CREATE TABLE "Belt" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "poomsae" TEXT NOT NULL,
    "goal" TEXT NOT NULL,
    "tags" JSONB NOT NULL DEFAULT '[]',
    "beltValues" JSONB NOT NULL DEFAULT '[]',
    "conditions" JSONB NOT NULL DEFAULT '[]',
    "learningPathTitle" TEXT NOT NULL,
    "learningPathDescription" TEXT NOT NULL,
    "faq" JSONB NOT NULL DEFAULT '[]',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Belt_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Belt_slug_key" ON "Belt"("slug");
CREATE INDEX "Belt_sortOrder_idx" ON "Belt"("sortOrder");
ALTER TABLE "SeoMetadata" ADD COLUMN "beltId" INTEGER;
CREATE UNIQUE INDEX "SeoMetadata_beltId_key" ON "SeoMetadata"("beltId");
ALTER TABLE "SeoMetadata" ADD CONSTRAINT "SeoMetadata_beltId_fkey" FOREIGN KEY ("beltId") REFERENCES "Belt"("id") ON DELETE CASCADE ON UPDATE CASCADE;
