import prismaPackage from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

import { seedReferenceArticles } from "./article-seed.ts";
import { seedTechniques } from "./technique-seed.ts";
import { normalizeDatabaseText } from "./text-normalize-seed.ts";

const { PrismaClient } = prismaPackage;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

seedTechniques(prisma)
  .then(async (count) => {
    const articles = await seedReferenceArticles(prisma);
    await normalizeDatabaseText(prisma);
    return [count, articles] as const;
  })
  .then(([count, article]) => {
    console.log(`Reference seed completed: ${count} techniques, articles ${article.length}.`);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
