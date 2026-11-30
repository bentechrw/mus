import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { SEED_LISTINGS } from "../lib/seed-data";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL }),
});

async function main() {
  const existing = await prisma.livestockListing.count();
  if (existing > 0) return console.log(`Skipping seed: ${existing} listings exist.`);
  const result = await prisma.livestockListing.createMany({ data: SEED_LISTINGS });
  console.log(`Seeded ${result.count} listings.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());