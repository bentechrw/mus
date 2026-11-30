import type { Metadata } from "next";
import { login } from "@/app/actions/admin";

export const metadata: Metadata = { title: "Staff login", robots: { index: false, follow: false } };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminLoginPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const configured = Boolean(process.env.ADMIN_PASSWORD);
  return (
    <div className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-3xl font-bold">Staff login</h1>
      {!configured && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          ADMIN_PASSWORD is not set. Add it to your environment variables to enable the dashboard.
        </p>
      )}
      {sp.error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          That password isn&apos;t right. Try again.
        </p>
      )}
      <form action={login} className="mt-6 space-y-4">
        <div>
          <label htmlFor="password" className="label">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
        </div>
        <button type="submit" className="btn-primary w-full">Sign in</button>
      </form>
    </div>
  );
}
