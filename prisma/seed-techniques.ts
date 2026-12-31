import prismaPackage from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

import { seedReferenceArticle } from "./article-seed.ts";
import { seedTechniques } from "./technique-seed.ts";

const { PrismaClient } = prismaPackage;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

seedTechniques(prisma)
  .then(async (count) => [count, await seedReferenceArticle(prisma)] as const)
  .then(([count, article]) => {
    console.log(`Reference seed completed: ${count} techniques, article ${article.slug}.`);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
