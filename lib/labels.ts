import type {
  BuyerType,
  InquiryCategory,
  InquiryStatus,
  ListingStatus,
  LivestockCategory,
} from "@/generated/prisma/client";

export const CATEGORY_LABELS: Record<InquiryCategory, string> = {
  PIG: "Pigs",
  RABBIT: "Rabbits",
  CHICKEN: "Chickens",
  MULTIPLE: "Multiple categories",
};

export const CATEGORY_EMOJI: Record<LivestockCategory, string> = {
  PIG: "🐖",
  RABBIT: "🐇",
  CHICKEN: "🐓",
};

export const STATUS_LABELS: Record<ListingStatus, string> = {
  AVAILABLE: "Available",
  LIMITED: "Limited stock",
  PRE_ORDER: "Pre-order",
};

export const BUYER_TYPE_LABELS: Record<BuyerType, string> = {
  INDIVIDUAL: "Individual",
  RETAILER: "Retailer",
  WHOLESALER: "Wholesaler",
  RESTAURANT_PROCESSOR: "Restaurant / Processor",
};

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUOTED: "Quoted",
  CLOSED: "Closed",
};

export function formatPrice(price: number | null, unitType: string): string {
  if (price == null) return "Price on request";
  return `RWF ${price.toLocaleString("en-US")} ${unitType}`;
}

export function formatDate(value: Date | string): string {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
