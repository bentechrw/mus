import type { LivestockListing, ListingStatus, LivestockCategory } from "@/generated/prisma/client";
import { prisma } from "./prisma";
import { SEED_LISTINGS } from "./seed-data";

export type ListingFilters = { category?: LivestockCategory; status?: ListingStatus };

function demoListings(f: ListingFilters): LivestockListing[] {
  return SEED_LISTINGS.map((l, i) => ({
    ...l,
    id: `demo-${i + 1}`,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  })).filter((l) => (!f.category || l.category === f.category) && (!f.status || l.status === f.status));
}

/** Reads listings from Supabase; falls back to seed data if the database is empty or unreachable. */
export async function getListings(
  f: ListingFilters = {},
): Promise<{ listings: LivestockListing[]; isDemo: boolean }> {
  try {
    const rows = await prisma.livestockListing.findMany({
      where: { ...(f.category && { category: f.category }), ...(f.status && { status: f.status }) },
      orderBy: [{ category: "asc" }, { createdAt: "desc" }],
    });
    if (rows.length === 0) {
      const total = await prisma.livestockListing.count();
      if (total === 0) return { listings: demoListings(f), isDemo: true };
    }
    return { listings: rows, isDemo: false };
  } catch (error) {
    console.error("getListings failed, using demo data:", error);
    return { listings: demoListings(f), isDemo: true };
  }
}
