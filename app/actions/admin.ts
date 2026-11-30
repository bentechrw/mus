"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { ADMIN_COOKIE, passwordMatches, sessionToken } from "@/lib/auth";
import { inquiryStatusSchema, listingSchema } from "@/lib/validation";
import { loginSchema } from "../validator";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  if (!(await passwordMatches(parsed.data.password))) {
    return { error: "That password isn't right. Try again." };
  }

  
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, await sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 12,
  });
  console.log("sessioon is gonna be created", jar);
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

export async function updateInquiryStatus(id: string, status: string) {
  await requireAdmin();
  const parsed = inquiryStatusSchema.safeParse(status);
  if (!parsed.success) return;
  await prisma.tradeInquiry.update({ where: { id }, data: { status: parsed.data } });
  revalidatePath("/admin");
}

export async function saveListing(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const parsed = listingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) redirect(`/admin?error=listing${id ? `&edit=${id}` : ""}#listings`);

  const d = parsed.data;
  const data = {
    title: d.title,
    category: d.category,
    description: d.description,
    unitType: d.unitType,
    priceEstimate: d.priceEstimate ?? null,
    availableQty: d.availableQty,
    status: d.status,
    imageUrl: d.imageUrl ?? null,
  };

  if (id) await prisma.livestockListing.update({ where: { id }, data });
  else await prisma.livestockListing.create({ data });

  revalidatePath("/admin");
  revalidatePath("/catalog");
  revalidatePath("/");
  redirect("/admin#listings");
}

export async function deleteListing(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.livestockListing.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/catalog");
  revalidatePath("/");
}
