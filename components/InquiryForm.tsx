"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitInquiry } from "@/app/actions/inquiries";
import { BUYER_TYPES, INQUIRY_CATEGORIES } from "@/lib/constants";
import { BUYER_TYPE_LABELS, CATEGORY_LABELS } from "@/lib/labels";
import type { InquiryState } from "@/lib/types";
import type { InquiryCategory } from "@/generated/prisma/client";

type Props = {
  defaults?: { category?: InquiryCategory; notes?: string };
  idPrefix?: string;
};

export function InquiryForm({ defaults, idPrefix = "inq" }: Props) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(submitInquiry, { status: "idle" });
  const [autoOpen, setAutoOpen] = useState(true);
  const opened = useRef<string | null>(null);

  useEffect(() => {
    if (state.status === "success" && autoOpen && opened.current !== state.reference) {
      opened.current = state.reference;
      window.open(state.whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }, [state, autoOpen]);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-forest-600/30 bg-white p-6 sm:p-8">
        <h3 className="text-2xl font-bold">Thank you, {state.name.split(" ")[0]}. Your inquiry is saved.</h3>
        <p className="mt-2 text-forest-950/75">
          Your reference is <strong className="font-mono text-forest-800">{state.reference}</strong>. Send it to us on
          WhatsApp so our trading team can confirm stock and prepare your quote.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href={state.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-wa px-6 py-3">
            Continue &amp; Send on WhatsApp
          </a>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={autoOpen} onChange={(e) => setAutoOpen(e.target.checked)} />
            Open WhatsApp automatically
          </label>
        </div>
        <p className="mt-4 text-sm text-forest-950/60">
          If WhatsApp didn&apos;t open, use the green button. Your details are already saved either way.
        </p>
      </div>
    );
  }

  const values = state.status === "error" ? (state.values ?? {}) : {};
  const fieldErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const id = (n: string) => `${idPrefix}-${n}`;
  const Err = ({ name }: { name: string }) => {
    const m = fieldErrors[name]?.[0];
    return m ? (
      <p id={`${id(name)}-err`} className="mt-1 text-sm text-red-700">{m}</p>
    ) : null;
  };
  const aria = (name: string) => ({
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `${id(name)}-err` : undefined,
  });

  return (
    <form action={action} className="grid gap-5 rounded-2xl border border-sand-300 bg-white p-5 sm:grid-cols-2 sm:p-8" noValidate>
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800 sm:col-span-2">{state.message}</p>
      )}

      <div>
        <label htmlFor={id("fullName")} className="label">Full name</label>
        <input id={id("fullName")} name="fullName" autoComplete="name" required className="field" defaultValue={values.fullName ?? ""} {...aria("fullName")} />
        <Err name="fullName" />
      </div>
      <div>
        <label htmlFor={id("phone")} className="label">Phone number (WhatsApp preferred)</label>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0788 123 456" required className="field" defaultValue={values.phone ?? ""} {...aria("phone")} />
        <Err name="phone" />
      </div>
      <div>
        <label htmlFor={id("email")} className="label">Email (optional)</label>
        <input id={id("email")} name="email" type="email" autoComplete="email" className="field" defaultValue={values.email ?? ""} {...aria("email")} />
        <Err name="email" />
      </div>
      <div>
        <label htmlFor={id("buyerType")} className="label">I am buying as</label>
        <select id={id("buyerType")} name="buyerType" required className="field" defaultValue={values.buyerType ?? ""} {...aria("buyerType")}>
          <option value="" disabled>Select buyer type</option>
          {BUYER_TYPES.map((b) => (
            <option key={b} value={b}>{BUYER_TYPE_LABELS[b]}</option>
          ))}
        </select>
        <Err name="buyerType" />
      </div>
      <div>
        <label htmlFor={id("category")} className="label">Livestock category</label>
        <select id={id("category")} name="category" required className="field" defaultValue={values.category ?? defaults?.category ?? ""} {...aria("category")}>
          <option value="" disabled>Select category</option>
          {INQUIRY_CATEGORIES.map((c) => (
            <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
          ))}
        </select>
        <Err name="category" />
      </div>
      <div>
        <label htmlFor={id("quantity")} className="label">Estimated quantity</label>
        <input id={id("quantity")} name="quantity" placeholder="e.g. 30 weaners, 200 broilers" required className="field" defaultValue={values.quantity ?? ""} {...aria("quantity")} />
        <Err name="quantity" />
      </div>
      <div className="sm:col-span-2 sm:max-w-xs">
        <label htmlFor={id("targetDate")} className="label">Preferred delivery or pickup date</label>
        <input id={id("targetDate")} name="targetDate" type="date" className="field" defaultValue={values.targetDate ?? ""} {...aria("targetDate")} />
        <Err name="targetDate" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("notes")} className="label">Notes</label>
        <textarea id={id("notes")} name="notes" rows={4} className="field" placeholder="Breed, weight, delivery location, or anything else we should know" defaultValue={values.notes ?? defaults?.notes ?? ""} {...aria("notes")} />
        <Err name="notes" />
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
          {pending ? "Saving your inquiry..." : "Send trade inquiry"}
        </button>
        <p className="mt-3 text-sm text-forest-950/60">
          We save your inquiry first, then give you a WhatsApp message to send to our trading team.
        </p>
      </div>
    </form>
  );
}
