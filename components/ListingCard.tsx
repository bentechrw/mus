import Link from "next/link";
import type { LivestockListing } from "@/generated/prisma/client";
import { CATEGORY_EMOJI, CATEGORY_LABELS, STATUS_LABELS, formatPrice } from "@/lib/labels";
import { buildWhatsAppUrl, listingMessage } from "@/lib/whatsapp";

export function ListingCard({ listing: l }: { listing: LivestockListing }) {
  const wa = buildWhatsAppUrl(listingMessage(l));
  const quote = `/contact?category=${l.category}&item=${encodeURIComponent(l.title)}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sand-300 bg-white">
      {l.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={l.imageUrl} alt={l.title} className="h-44 w-full object-cover" loading="lazy" />
      ) : (
        <div className="flex h-44 items-center justify-center bg-forest-50 text-6xl" aria-hidden="true">
          {CATEGORY_EMOJI[l.category]}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-forest-700">{CATEGORY_LABELS[l.category]}</span>
          <span className={`pill pill-${l.status}`}>{STATUS_LABELS[l.status]}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug">{l.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-950/75">{l.description}</p>
        <dl className="mt-4 flex items-end justify-between gap-3 border-t border-sand-200 pt-4 text-sm">
          <div>
            <dt className="sr-only">Estimated price</dt>
            <dd className="font-semibold">{formatPrice(l.priceEstimate, l.unitType)}</dd>
          </div>
          <div className="text-right">
            <dt className="sr-only">In stock</dt>
            <dd className="text-forest-950/70">{l.availableQty.toLocaleString("en-US")} in stock</dd>
          </div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa">Inquire via WhatsApp</a>
          <Link href={quote} className="inline-flex items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-50">
            Request a quote
          </Link>
        </div>
      </div>
    </article>
  );
}
