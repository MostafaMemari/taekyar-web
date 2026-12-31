-- CreateEnum
CREATE TYPE "TechniqueStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateTable
CREATE TABLE "TechniqueFamily" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "korean" TEXT NOT NULL,
    "group" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TechniqueFamily_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Technique" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "familyId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "korean" TEXT NOT NULL,
    "latin" TEXT NOT NULL,
    "belt" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "uses" JSONB NOT NULL DEFAULT '[]',
    "hint" TEXT NOT NULL,
    "summary" TEXT,
    "image" TEXT,
    "imageAlt" TEXT,
    "videoUrl" TEXT,
    "phases" JSONB NOT NULL DEFAULT '[]',
    "steps" JSONB NOT NULL DEFAULT '[]',
    "coachPoints" JSONB NOT NULL DEFAULT '[]',
    "mistakes" JSONB NOT NULL DEFAULT '[]',
    "dose" JSONB NOT NULL DEFAULT '[]',
    "combinations" JSONB NOT NULL DEFAULT '[]',
    "mastery" JSONB NOT NULL DEFAULT '[]',
    "extras" JSONB NOT NULL DEFAULT '{}',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "status" "TechniqueStatus" NOT NULL DEFAULT 'PUBLISHED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Technique_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TechniqueFamily_slug_key" ON "TechniqueFamily"("slug");

-- CreateIndex
CREATE INDEX "TechniqueFamily_sortOrder_idx" ON "TechniqueFamily"("sortOrder");

-- CreateIndex
CREATE INDEX "Technique_familyId_sortOrder_idx" ON "Technique"("familyId", "sortOrder");

-- CreateIndex
CREATE INDEX "Technique_status_sortOrder_idx" ON "Technique"("status", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Technique_familyId_slug_key" ON "Technique"("familyId", "slug");

-- AddForeignKey
ALTER TABLE "Technique" ADD CONSTRAINT "Technique_familyId_fkey" FOREIGN KEY ("familyId") REFERENCES "TechniqueFamily"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
