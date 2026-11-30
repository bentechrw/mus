// Edge-safe (used by middleware): only Web Crypto, no Node APIs.
export const ADMIN_COOKIE = "mb_admin";

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function sessionToken(): Promise<string> {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? sha256(`mus-beseder-admin:${pw}`) : "";
}

export async function passwordMatches(input: string): Promise<boolean> {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const [a, b] = await Promise.all([sha256(input), sha256(pw)]);
  return a === b;
}

export async function isValidSession(value?: string): Promise<boolean> {
  const token = await sessionToken();
  return token !== "" && value === token;
}
