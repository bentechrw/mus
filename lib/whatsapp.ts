import type { InquiryCategory, BuyerType, LivestockListing } from "@/generated/prisma/client";
import { BUYER_TYPE_LABELS, CATEGORY_LABELS, STATUS_LABELS, formatDate } from "./labels";

const DEFAULT_COUNTRY_CODE = "250"; // Rwanda; change if your buyers are elsewhere

export function normalizePhone(raw: string, countryCode = DEFAULT_COUNTRY_CODE): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("00")) digits = digits.slice(2);
  else if (trimmed.startsWith("+")) return digits;
  else if (digits.startsWith("0")) digits = countryCode + digits.slice(1);
  else if (digits.length <= 9) digits = countryCode + digits;
  return digits;
}

export function businessWhatsAppNumber(): string {
  return normalizePhone(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "");
}

export function buildWhatsAppUrl(message: string, phone?: string): string {
  const number = phone ? normalizePhone(phone) : businessWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function inquiryRef(id: string): string {
  return `MB-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

export function listingMessage(l: Pick<LivestockListing, "title" | "category" | "unitType">): string {
  return [
    "Hello MUS BESEDER ECO TRF LTD,",
    `I'm interested in: ${l.title} (${CATEGORY_LABELS[l.category]}, ${l.unitType}).`,
    "Is it available, and what are the price and earliest delivery or pickup date?",
  ].join("\n");
}

export function inquiryMessage(i: {
  reference: string;
  fullName: string;
  buyerType: BuyerType;
  category: InquiryCategory;
  quantity: string;
  targetDate?: string;
  notes?: string;
}): string {
  const lines = [
    "Hello MUS BESEDER ECO TRF LTD, I just submitted a trade inquiry on your website.",
    "",
    `Reference: ${i.reference}`,
    `Name: ${i.fullName}`,
    `Buyer type: ${BUYER_TYPE_LABELS[i.buyerType]}`,
    `Category: ${CATEGORY_LABELS[i.category]}`,
    `Quantity: ${i.quantity}`,
  ];
  if (i.targetDate) lines.push(`Target date: ${formatDate(i.targetDate)}`);
  if (i.notes) lines.push(`Notes: ${i.notes}`);
  return lines.join("\n");
}

export function replyToBuyerMessage(name: string, reference: string): string {
  return `Hello ${name}, this is MUS BESEDER ECO TRF LTD following up on your trade inquiry ${reference}.`;
}

export { STATUS_LABELS };
