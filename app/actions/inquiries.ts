"use server";

import { prisma } from "@/lib/prisma";
import type { InquiryState } from "@/lib/types";
import { inquirySchema } from "@/lib/validation";
import { buildWhatsAppUrl, inquiryMessage, inquiryRef } from "@/lib/whatsapp";

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const { website: _honeypot, ...values } = raw;

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: parsed.error.flatten().fieldErrors.website ? "Something went wrong. Please try again." : undefined,
      values,
    };
  }

  const d = parsed.data;
  try {
    const row = await prisma.tradeInquiry.create({
      data: {
        fullName: d.fullName,
        phone: d.phone,
        email: d.email ?? null,
        buyerType: d.buyerType,
        category: d.category,
        quantity: d.quantity,
        targetDate: d.targetDate ? new Date(d.targetDate) : null,
        notes: d.notes ?? null,
      },
    });
    const reference = inquiryRef(row.id);
    const whatsappUrl = buildWhatsAppUrl(
      inquiryMessage({
        reference,
        fullName: d.fullName,
        buyerType: d.buyerType,
        category: d.category,
        quantity: d.quantity,
        targetDate: d.targetDate,
        notes: d.notes,
      }),
    );
    return { status: "success", reference, whatsappUrl, name: d.fullName };
  } catch (error) {
    console.error("submitInquiry failed:", error);
    return {
      status: "error",
      message: "We couldn't save your inquiry. Please try again, or message us directly on WhatsApp.",
      values,
    };
  }
}
