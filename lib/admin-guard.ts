import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, isValidSession } from "./auth";

/** Call at the top of every admin Server Action (middleware alone isn't enough). */
export async function requireAdmin(): Promise<void> {
  const jar = await cookies();
  if (!(await isValidSession(jar.get(ADMIN_COOKIE)?.value))) redirect("/admin/login");
}
