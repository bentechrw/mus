import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Staff login", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  const configured = Boolean(process.env.ADMIN_PASSWORD);
  return (
    <div className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-3xl font-bold">Staff login</h1>
      {!configured && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          ADMIN_PASSWORD is not set. Add it to your environment variables to enable the dashboard.
        </p>
      )}
      <LoginForm />
    </div>
  );
}