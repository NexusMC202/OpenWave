import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { profiles } from "../db/schema";

export function makeHandle(displayName: string, email: string) {
  const source = displayName || email.split("@")[0];
  const clean = source.toLowerCase().normalize("NFKD").replace(/[^a-z0-9а-яё]+/gi, "-").replace(/^-|-$/g, "");
  return (clean || `listener-${Math.abs(hash(email))}`).slice(0, 28);
}

function hash(value: string) { return [...value].reduce((sum, char) => ((sum << 5) - sum + char.charCodeAt(0)) | 0, 0); }

export async function ensureProfile(user: { email: string; displayName: string }) {
  const db = getDb();
  const existing = await db.select().from(profiles).where(eq(profiles.ownerEmail, user.email)).limit(1);
  if (existing[0]) return existing[0];
  const base = makeHandle(user.displayName, user.email);
  const [created] = await db.insert(profiles).values({ ownerEmail: user.email, handle: `${base}-${Math.abs(hash(user.email)) % 10000}`, displayName: user.displayName }).returning();
  return created;
}
