import type { Metadata } from "next";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ListingCard } from "@/components/ListingCard";
import { getListings } from "@/lib/listings";
import { listingFilterSchema } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Livestock catalog",
  description: "Pigs, rabbits and chickens available for retail and bulk purchase from MUS BESEDER ECO TRF LTD.",
};
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CatalogPage({ searchParams }: { searchParams: SP }) {
  const filters = listingFilterSchema.parse(await searchParams);
  const { listings, isDemo } = await getListings(filters);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Livestock catalog</h1>
      <p className="mt-3 max-w-2xl text-forest-950/75">
        Prices are estimates and stock changes daily. Message us on WhatsApp to confirm availability and a final quote.
      </p>

      <div className="mt-8"><CatalogFilters active={filters} /></div>

      {isDemo && (
        <p className="mt-6 rounded-lg bg-straw-400/20 p-3 text-sm text-bark-700">
          Showing sample listings. Add live stock from the admin dashboard to replace them.
        </p>
      )}

      {listings.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-sand-300 p-10 text-center">
          <p className="font-display text-xl font-bold">Nothing matches those filters right now</p>
          <p className="mt-2 text-forest-950/70">Try a different category or availability, or ask us what is coming up.</p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <li key={l.id} className="flex"><div className="flex-1 [&>article]:h-full"><ListingCard listing={l} /></div></li>
          ))}
        </ul>
      )}
    </div>
  );
}
