import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { StockBoard } from "@/components/StockBoard";
import { getListings } from "@/lib/listings";

export const revalidate = 60;

const practices = [
  {
    title: "Biosecurity at every gate",
    text: "Controlled farm entry, disinfection points, separate pens by age group and isolation for new animals keep disease out and herds healthy.",
  },
  {
    title: "Waste becomes a resource",
    text: "Manure and bedding are composted and returned to the soil as fertiliser, so nothing leaves the farm as pollution.",
  },
  {
    title: "Feed, water and space done right",
    text: "Balanced feed, clean water, shade and room to move. Healthy animals grow better and need fewer treatments.",
  },
  {
    title: "Quality you can check",
    text: "Animals are health-checked and graded before sale, and we tell you plainly what you are buying.",
  },
];

const divisions = [
  {
    key: "PIG",
    emoji: "🐖",
    name: "Pig farming and trading",
    band: "bg-forest-800 text-sand-50",
    standards: ["Clean, ventilated pens sized for each growth stage", "Vaccination and deworming schedule", "Feed matched to weaner, grower and finisher stages"],
    trading: ["Weaners, growers and finishers", "Breeding gilts by pre-order", "Live sale or farm pickup, with delivery on request"],
  },
  {
    key: "RABBIT",
    emoji: "🐇",
    name: "Rabbit farming and trading",
    band: "bg-forest-600 text-sand-50",
    standards: ["Raised-hutch housing that keeps animals dry and clean", "Selected breeding stock with record keeping", "Fresh greens and balanced pellets"],
    trading: ["Weaners and breeding does and bucks", "Dressed, chilled rabbit meat", "Regular supply for restaurants and retailers"],
  },
  {
    key: "CHICKEN",
    emoji: "🐓",
    name: "Chicken farming and trading",
    band: "bg-straw-400 text-forest-950",
    standards: ["Brooder and house hygiene between every batch", "Vaccination programme for broilers and layers", "Clean feed, clean water, good airflow"],
    trading: ["Broilers, layers and day-old chicks", "Dressed chicken for retail and processors", "Bulk batches scheduled to your date"],
  },
];

const steps = [
  { title: "Submit your inquiry", text: "Tell us what you need, how many and by when. It takes about two minutes." },
  { title: "Stock and quote confirmation", text: "Our trading team checks stock, confirms the quote and agrees terms with you on WhatsApp." },
  { title: "Fulfillment and delivery", text: "Your order is prepared and delivered, or ready for pickup on the date you chose." },
];

export default async function HomePage() {
  const { listings, isDemo } = await getListings();
  const board = listings.slice(0, 6);

  return (
    <>
      <section className="bg-forest-900 text-sand-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.15fr_1fr] md:py-24 lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Pigs, rabbits and chickens raised with care for the land.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-200">
              MUS BESEDER ECO TRF LTD farms sustainably and trades livestock in bulk and retail, with clear stock,
              clear quotes and reliable delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-straw">Explore Livestock &amp; Trading</Link>
              <a href="#quote" className="btn-outline text-sand-50">Request a Trade Quote</a>
            </div>
          </div>
          <StockBoard listings={board} isDemo={isDemo} />
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Farming that returns more to the land than it takes</h2>
            <p className="mt-5 max-w-prose leading-relaxed text-forest-950/80">
              MUS BESEDER ECO TRF LTD is a farming and trading company. We raise pigs, rabbits and chickens on
              sustainable principles and sell them to individuals, retailers, wholesalers, restaurants and
              processors who need dependable quality and supply.
            </p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2">
            {practices.map((p) => (
              <div key={p.title} className="border-l-4 border-straw-400 pl-4">
                <dt className="font-display text-lg font-bold">{p.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-forest-950/75">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="divisions" className="bg-sand-100 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Three divisions, one standard of care</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {divisions.map((d) => (
              <article key={d.key} className="flex flex-col overflow-hidden rounded-2xl border border-sand-300 bg-white">
                <div className={`flex items-center gap-3 px-6 py-5 ${d.band}`}>
                  <span className="text-3xl" aria-hidden="true">{d.emoji}</span>
                  <h3 className="text-xl font-bold">{d.name}</h3>
                </div>
                <div className="flex flex-1 flex-col gap-5 p-6 text-sm">
                  <div>
                    <h4 className="font-display font-bold">Production standards</h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-forest-950/80">
                      {d.standards.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-display font-bold">Trading options</h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-forest-950/80">
                      {d.trading.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                  <Link href={`/catalog?category=${d.key}`} className="mt-auto font-semibold text-forest-700 hover:underline">
                    See available stock
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-3xl font-bold sm:text-4xl">How trading works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-4 border-forest-700 pt-5">
              <span className="font-display text-4xl font-bold text-straw-500">{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-forest-950/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="quote" className="bg-forest-50 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Request a trade quote</h2>
            <p className="mt-4 leading-relaxed text-forest-950/80">
              Buying for your farm, shop or kitchen? Send us your needs. We save your inquiry and give you a
              ready-made WhatsApp message so you can talk to our trading team straight away.
            </p>
          </div>
          <InquiryForm idPrefix="home" />
        </div>
      </section>
    </>
  );
}
