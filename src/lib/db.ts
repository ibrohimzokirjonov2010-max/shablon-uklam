import { createHash, timingSafeEqual } from "node:crypto";

/** Supabase REST, server only. The secret key must never reach the browser. */
const BASE = process.env.SUPABASE_URL?.replace(/\/$/, "");
const KEY = process.env.SUPABASE_SECRET_KEY;
export const dbOn = Boolean(BASE && KEY);

export class DbError extends Error {
  constructor(public code: string, message: string) {
    super(message);
  }
}

export async function db<T>(path: string, init: { method?: string; body?: unknown; upsert?: boolean } = {}): Promise<T[]> {
  const response = await fetch(`${BASE}/rest/v1/${path}`, {
    method: init.method ?? "GET",
    headers: { apikey: KEY!, "Content-Type": "application/json", Prefer: init.upsert ? "resolution=merge-duplicates,return=representation" : "return=representation" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  const answer = await response.json().catch(() => null);
  if (!response.ok) throw new DbError(answer?.code ?? String(response.status), answer?.message ?? "baza xatosi");
  return answer as T[];
}

export const hashOf = (token: string) => createHash("sha256").update(token).digest("hex");
export function sameHash(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export const goodSlug = (value: unknown): value is string => typeof value === "string" && value.length >= 3 && value.length <= 60 && /^[a-z0-9](-?[a-z0-9])*$/.test(value);
export const goodToken = (value: unknown): value is string => typeof value === "string" && /^[a-f0-9]{48}$/.test(value);

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Some browsers leave Origin out of same-site requests; Sec-Fetch-Site is set by the browser itself and can't be faked by a page.
  if (!origin) return request.headers.get("sec-fetch-site") === "same-origin";
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}

const visits = new Map<string, { count: number; until: number }>();
/** Simple hourly limit per address and server instance. */
export function tooMany(request: Request, kind: string, limit: number) {
  const now = Date.now();
  if (visits.size > 5000) visits.clear();
  const key = `${kind}:${request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local"}`;
  const seen = visits.get(key);
  if (!seen || seen.until < now) { visits.set(key, { count: 1, until: now + 3_600_000 }); return false; }
  seen.count += 1;
  return seen.count > limit;
}

export const fail = (error: string, status: number) => Response.json({ error }, { status });

export function dbFail(error: unknown) {
  console.error("baza:", error instanceof DbError ? `${error.code} ${error.message}` : error);
  return fail("db", 502);
}
