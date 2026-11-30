import { z } from "zod";
import {
  BUYER_TYPES,
  INQUIRY_CATEGORIES,
  INQUIRY_STATUSES,
  LISTING_CATEGORIES,
  LISTING_STATUSES,
} from "./constants";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters`)
    .optional()
    .transform((v) => (v ? v : undefined));

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .transform((s) => s.replace(/[^\d+]/g, ""))
    .refine((s) => {
      const digits = s.replace(/\D/g, "").length;
      return digits >= 9 && digits <= 15;
    }, "Enter a valid phone number, for example 0788 123 456"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  buyerType: z.enum(BUYER_TYPES, { errorMap: () => ({ message: "Choose a buyer type" }) }),
  category: z.enum(INQUIRY_CATEGORIES, { errorMap: () => ({ message: "Choose a livestock category" }) }),
  quantity: z.string().trim().min(1, "Tell us roughly how many you need").max(100),
  targetDate: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || !Number.isNaN(Date.parse(v)), "Enter a valid date"),
  notes: optionalText(1000),
  website: z.literal("").optional(), // honeypot: bots fill this, people never see it
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const listingSchema = z.object({
  title: z.string().trim().min(3, "Title is too short").max(120),
  category: z.enum(LISTING_CATEGORIES),
  description: z.string().trim().min(10, "Add a short description").max(600),
  unitType: z.string().trim().min(2).max(40),
  priceEstimate: z.preprocess(
    (v) => (v === "" || v == null ? undefined : Number(v)),
    z.number().int().nonnegative().optional(),
  ),
  availableQty: z.coerce.number().int().min(0),
  status: z.enum(LISTING_STATUSES),
  imageUrl: z
    .string()
    .trim()
    .url()
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
});

export const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);

export const listingFilterSchema = z.object({
  category: z.enum(LISTING_CATEGORIES).optional().catch(undefined),
  status: z.enum(LISTING_STATUSES).optional().catch(undefined),
});

export const inquiryCategoryParam = z.enum(INQUIRY_CATEGORIES).optional().catch(undefined);
