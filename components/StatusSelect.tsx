"use client";

import { useTransition } from "react";
import type { InquiryStatus } from "@/generated/prisma/client";
import { updateInquiryStatus } from "@/app/actions/admin";
import { INQUIRY_STATUSES } from "@/lib/constants";
import { INQUIRY_STATUS_LABELS } from "@/lib/labels";

export function StatusSelect({ id, status }: { id: string; status: InquiryStatus }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Inquiry status"
      defaultValue={status}
      disabled={pending}
      onChange={(e) => start(() => updateInquiryStatus(id, e.target.value))}
      className="field w-auto py-2"
    >
      {INQUIRY_STATUSES.map((s) => (
        <option key={s} value={s}>{INQUIRY_STATUS_LABELS[s]}</option>
      ))}
    </select>
  );
}
