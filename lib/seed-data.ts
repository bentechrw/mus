import type { ListingStatus, LivestockCategory } from "@/generated/prisma/client";

export type SeedListing = {
  title: string;
  category: LivestockCategory;
  description: string;
  unitType: string;
  priceEstimate: number | null;
  availableQty: number;
  status: ListingStatus;
  imageUrl: string | null;
};

// Prices are estimates in RWF - edit them in /admin.
export const SEED_LISTINGS: SeedListing[] = [
  {
    title: "Weaner piglets (8-10 weeks)",
    category: "PIG",
    description: "Dewormed, vaccinated and weaned on balanced starter feed. Ideal for farmers starting or restocking a fattening unit.",
    unitType: "per head",
    priceEstimate: 55000,
    availableQty: 40,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Grower pigs (30-60 kg)",
    category: "PIG",
    description: "Healthy growers raised in clean, well-ventilated pens, ready to move to finishing.",
    unitType: "per head",
    priceEstimate: 140000,
    availableQty: 18,
    status: "LIMITED",
    imageUrl: null,
  },
  {
    title: "Finisher pigs (80-100 kg live)",
    category: "PIG",
    description: "Market-weight pigs for butchers and processors. Sold live with delivery or farm pickup.",
    unitType: "per kg live weight",
    priceEstimate: 2400,
    availableQty: 25,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Breeding gilts",
    category: "PIG",
    description: "Selected gilts for breeding programmes. Reserve ahead; health records provided on request.",
    unitType: "per head",
    priceEstimate: 320000,
    availableQty: 6,
    status: "PRE_ORDER",
    imageUrl: null,
  },
  {
    title: "Weaner rabbits (6-8 weeks)",
    category: "RABBIT",
    description: "Strong, active weaners from healthy breeding stock. Good for meat production starter herds.",
    unitType: "per head",
    priceEstimate: 8000,
    availableQty: 60,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Breeding does and bucks",
    category: "RABBIT",
    description: "Proven breeders, sold as pairs or singles. Ask us about breeds and lineage.",
    unitType: "per head",
    priceEstimate: 18000,
    availableQty: 14,
    status: "LIMITED",
    imageUrl: null,
  },
  {
    title: "Dressed rabbit meat",
    category: "RABBIT",
    description: "Cleanly dressed and chilled rabbit for restaurants, retailers and households.",
    unitType: "per kg",
    priceEstimate: 7500,
    availableQty: 30,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Broilers (live, market weight)",
    category: "CHICKEN",
    description: "Fast-growing broilers raised on clean feed and water. Bulk orders welcome.",
    unitType: "per bird",
    priceEstimate: 7500,
    availableQty: 200,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Point-of-lay layers",
    category: "CHICKEN",
    description: "Vaccinated pullets ready to start laying. Suitable for small and commercial egg units.",
    unitType: "per bird",
    priceEstimate: 6500,
    availableQty: 120,
    status: "LIMITED",
    imageUrl: null,
  },
  {
    title: "Dressed chicken",
    category: "CHICKEN",
    description: "Cleaned, dressed and chilled whole birds for retail, restaurants and processors.",
    unitType: "per kg",
    priceEstimate: 5500,
    availableQty: 150,
    status: "AVAILABLE",
    imageUrl: null,
  },
  {
    title: "Day-old chicks",
    category: "CHICKEN",
    description: "Pre-order day-old chicks for your next batch. We confirm hatch dates when you order.",
    unitType: "per chick",
    priceEstimate: 1200,
    availableQty: 500,
    status: "PRE_ORDER",
    imageUrl: null,
  },
];
