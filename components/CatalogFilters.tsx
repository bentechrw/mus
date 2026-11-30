import Link from "next/link";
import type { ListingStatus, LivestockCategory } from "@/generated/prisma/client";
import { LISTING_CATEGORIES, LISTING_STATUSES } from "@/lib/constants";
import { CATEGORY_LABELS, STATUS_LABELS } from "@/lib/labels";

type Active = { category?: LivestockCategory; status?: ListingStatus };

function href(next: Active) {
  const q = new URLSearchParams();
  if (next.category) q.set("category", next.category);
  if (next.status) q.set("status", next.status);
  const s = q.toString();
  return s ? `/catalog?${s}` : "/catalog";
}

function Chip({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={to}
      aria-current={active ? "true" : undefined}
      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
        active ? "border-forest-700 bg-forest-700 text-sand-50" : "border-sand-300 bg-white hover:border-forest-600"
      }`}
    >
      {children}
    </Link>
  );
}

export function CatalogFilters({ active }: { active: Active }) {
  return (
    <div className="space-y-4">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        <Chip to={href({ status: active.status })} active={!active.category}>All animals</Chip>
        {LISTING_CATEGORIES.map((c) => (
          <Chip key={c} to={href({ ...active, category: c })} active={active.category === c}>
            {CATEGORY_LABELS[c]}
          </Chip>
        ))}
      </div>
      <div role="group" aria-label="Filter by availability" className="flex flex-wrap gap-2">
        <Chip to={href({ category: active.category })} active={!active.status}>Any availability</Chip>
        {LISTING_STATUSES.map((s) => (
          <Chip key={s} to={href({ ...active, status: s })} active={active.status === s}>
            {STATUS_LABELS[s]}
          </Chip>
        ))}
      </div>
    </div>
  );
}
