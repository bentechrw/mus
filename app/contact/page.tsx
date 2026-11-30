import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { inquiryCategoryParam } from "@/lib/validation";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trade & bulk inquiry",
  description: "Request a quote for pigs, rabbits or chickens from MUS BESEDER ECO TRF LTD.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function ContactPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const category = inquiryCategoryParam.parse(sp.category);
  const item = typeof sp.item === "string" ? sp.item.slice(0, 120) : undefined;
  const wa = buildWhatsAppUrl("Hello MUS BESEDER ECO TRF LTD, I'd like to ask about your livestock.");

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <h1 className="text-4xl font-bold sm:text-5xl">Trade and bulk inquiry</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_0.8fr]">
        <InquiryForm
          idPrefix="contact"
          defaults={{ category, notes: item ? `Interested in: ${item}` : undefined }}
        />
        <aside className="space-y-6 text-sm leading-relaxed">
          <div>
            <h2 className="font-display text-lg font-bold">What happens next</h2>
            <p className="mt-2 text-forest-950/75">
              We save your inquiry and show you a reference number. Send it to us on WhatsApp and our team confirms
              stock, quotes a price and agrees delivery or pickup with you.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold">Prefer to chat now?</h2>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa mt-3">Message us on WhatsApp</a>
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <h2 className="font-display text-lg font-bold text-center text-4xl font-bold sm:text-5xl">Find the farm</h2>
        <p className="mt-2 text-forest-950/75 font-display text-lg font-bold">{SITE.address}</p>
        <iframe
          title={`Map showing ${SITE.name}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
          className="mt-3 h-56 w-full rounded-xl border border-sand-300"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
