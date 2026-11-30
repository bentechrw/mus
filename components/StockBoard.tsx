import Link from "next/link";
import type { LivestockListing } from "@/generated/prisma/client";
import { CATEGORY_EMOJI, STATUS_LABELS } from "@/lib/labels";

export function StockBoard({ listings, isDemo }: { listings: LivestockListing[]; isDemo: boolean }) {
  return (
    <aside aria-labelledby="stock-board" className="rounded-2xl bg-sand-100 p-5 text-forest-950 shadow-xl sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="stock-board" className="text-xl font-bold">Stock board</h2>
        <Link href="/catalog" className="text-sm font-semibold text-forest-700 hover:underline">Full catalog</Link>
      </div>
      <ul className="mt-4 divide-y divide-sand-300">
        {listings.map((l) => (
          <li key={l.id} className="flex items-center gap-3 py-3">
            <span className="text-2xl" aria-hidden="true">{CATEGORY_EMOJI[l.category]}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{l.title}</p>
              <p className="text-xs text-forest-950/65">
                {l.availableQty.toLocaleString("en-US")} {l.unitType.replace("per ", "")}
              </p>
            </div>
            <span className={`pill pill-${l.status} shrink-0`}>{STATUS_LABELS[l.status]}</span>
          </li>
        ))}
      </ul>
      {isDemo && (
        <p className="mt-3 text-xs text-forest-950/60">
          Sample stock is shown until live listings are added.
        </p>
      )}
    </aside>
  );
}
