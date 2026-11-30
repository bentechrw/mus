import type { Metadata } from "next";
import Link from "next/link";
import { deleteListing, logout, saveListing } from "@/app/actions/admin";
import { StatusSelect } from "@/components/StatusSelect";
import { LISTING_CATEGORIES, LISTING_STATUSES, INQUIRY_STATUSES } from "@/lib/constants";
import {
  BUYER_TYPE_LABELS,
  CATEGORY_LABELS,
  INQUIRY_STATUS_LABELS,
  STATUS_LABELS,
  formatDate,
  formatPrice,
} from "@/lib/labels";
import { prisma } from "@/lib/prisma";
import { inquiryStatusSchema } from "@/lib/validation";
import { buildWhatsAppUrl, inquiryRef, replyToBuyerMessage } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Admin dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const statusFilter = inquiryStatusSchema.safeParse(sp.status);
  const editId = typeof sp.edit === "string" ? sp.edit : undefined;

  const [inquiries, listings] = await Promise.all([
    prisma.tradeInquiry.findMany({
      where: statusFilter.success ? { status: statusFilter.data } : undefined,
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.livestockListing.findMany({ orderBy: [{ category: "asc" }, { createdAt: "desc" }] }),
  ]);
  const editing = editId ? listings.find((l) => l.id === editId) : undefined;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Admin dashboard</h1>
        <form action={logout}><button className="btn-outline btn-sm text-forest-800">Sign out</button></form>
      </div>

      <section aria-labelledby="inquiries" className="mt-10">
        <h2 id="inquiries" className="text-2xl font-bold">Trade inquiries</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link href="/admin" className={`rounded-full border px-3 py-1 ${!statusFilter.success ? "border-forest-700 bg-forest-700 text-sand-50" : "border-sand-300 bg-white"}`}>All</Link>
          {INQUIRY_STATUSES.map((s) => (
            <Link key={s} href={`/admin?status=${s}`} className={`rounded-full border px-3 py-1 ${statusFilter.success && statusFilter.data === s ? "border-forest-700 bg-forest-700 text-sand-50" : "border-sand-300 bg-white"}`}>
              {INQUIRY_STATUS_LABELS[s]}
            </Link>
          ))}
        </div>

        {inquiries.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-sand-300 p-8 text-center text-forest-950/70">
            No inquiries here yet. New ones from the website will appear at the top.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {inquiries.map((i) => {
              const ref = inquiryRef(i.id);
              const reply = buildWhatsAppUrl(replyToBuyerMessage(i.fullName, ref), i.phone);
              return (
                <li key={i.id} className="rounded-xl border border-sand-300 bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">
                        {i.fullName} <span className="ml-1 font-mono text-sm font-normal text-forest-950/60">{ref}</span>
                      </p>
                      <p className="text-sm text-forest-950/75">{i.phone}</p>
                      {i.email && <p className="text-sm text-forest-950/75">{i.email}</p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusSelect id={i.id} status={i.status} />
                      <a href={reply} target="_blank" rel="noopener noreferrer" className="btn-wa btn-sm">Reply on WhatsApp</a>
                    </div>
                  </div>
                  <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-5">
                    <div><dt className="text-forest-950/55">Buyer</dt><dd>{BUYER_TYPE_LABELS[i.buyerType]}</dd></div>
                    <div><dt className="text-forest-950/55">Category</dt><dd>{CATEGORY_LABELS[i.category]}</dd></div>
                    <div><dt className="text-forest-950/55">Quantity</dt><dd>{i.quantity}</dd></div>
                    <div><dt className="text-forest-950/55">Target date</dt><dd>{i.targetDate ? formatDate(i.targetDate) : "Not set"}</dd></div>
                    <div><dt className="text-forest-950/55">Received</dt><dd>{formatDate(i.createdAt)}</dd></div>
                  </dl>
                  {i.notes && <p className="mt-3 rounded-lg bg-sand-100 p-3 text-sm">{i.notes}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section id="listings" aria-labelledby="listings-h" className="mt-16">
        <h2 id="listings-h" className="text-2xl font-bold">Catalog listings</h2>

        {sp.error === "listing" && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            That listing couldn&apos;t be saved. Check the title, description, quantity and image link, then try again.
          </p>
        )}

        <form key={editing?.id ?? "new"} action={saveListing} className="mt-6 grid gap-4 rounded-xl border border-sand-300 bg-white p-5 sm:grid-cols-2">
          <h3 className="font-display text-lg font-bold sm:col-span-2">{editing ? `Edit: ${editing.title}` : "Add a listing"}</h3>
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <div className="sm:col-span-2">
            <label htmlFor="title" className="label">Title</label>
            <input id="title" name="title" required className="field" defaultValue={editing?.title ?? ""} />
          </div>
          <div>
            <label htmlFor="category" className="label">Category</label>
            <select id="category" name="category" className="field" defaultValue={editing?.category ?? "PIG"}>
              {LISTING_CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="status" className="label">Availability</label>
            <select id="status" name="status" className="field" defaultValue={editing?.status ?? "AVAILABLE"}>
              {LISTING_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="description" className="label">Description</label>
            <textarea id="description" name="description" rows={3} required className="field" defaultValue={editing?.description ?? ""} />
          </div>
          <div>
            <label htmlFor="unitType" className="label">Unit</label>
            <input id="unitType" name="unitType" required placeholder="per head, per kg, per batch" className="field" defaultValue={editing?.unitType ?? ""} />
          </div>
          <div>
            <label htmlFor="priceEstimate" className="label">Estimated price in RWF (optional)</label>
            <input id="priceEstimate" name="priceEstimate" type="number" min={0} className="field" defaultValue={editing?.priceEstimate ?? ""} />
          </div>
          <div>
            <label htmlFor="availableQty" className="label">Quantity available</label>
            <input id="availableQty" name="availableQty" type="number" min={0} required className="field" defaultValue={editing?.availableQty ?? 0} />
          </div>
          <div>
            <label htmlFor="imageUrl" className="label">Image link (optional)</label>
            <input id="imageUrl" name="imageUrl" type="url" placeholder="https://" className="field" defaultValue={editing?.imageUrl ?? ""} />
          </div>
          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" className="btn-primary">{editing ? "Save changes" : "Add listing"}</button>
            {editing && <Link href="/admin#listings" className="btn-outline text-forest-800">Cancel</Link>}
          </div>
        </form>

        <div className="mt-6 overflow-x-auto rounded-xl border border-sand-300 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-sand-100 text-forest-950/70">
              <tr>
                <th className="px-4 py-3 font-semibold">Listing</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">In stock</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {listings.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-forest-950/60">No listings yet. Add your first one above, or run the seed script.</td></tr>
              )}
              {listings.map((l) => (
                <tr key={l.id}>
                  <td className="px-4 py-3"><p className="font-medium">{l.title}</p><p className="text-xs text-forest-950/60">{CATEGORY_LABELS[l.category]}</p></td>
                  <td className="px-4 py-3">{formatPrice(l.priceEstimate, l.unitType)}</td>
                  <td className="px-4 py-3">{l.availableQty}</td>
                  <td className="px-4 py-3"><span className={`pill pill-${l.status}`}>{STATUS_LABELS[l.status]}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin?edit=${l.id}#listings`} className="btn-outline btn-sm text-forest-800">Edit</Link>
                      <form action={deleteListing}>
                        <input type="hidden" name="id" value={l.id} />
                        <button className="btn-outline btn-sm text-red-700">Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
