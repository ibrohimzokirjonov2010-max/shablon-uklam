import { createPublicKey, verify, type JsonWebKey } from "node:crypto";

/** Checks the sign-in token Google sends back. Server only; no password or secret of Google's is needed for it. */
// The client id is public (every visitor's browser gets it), so the live site's own one stands here.
const ID = process.env.GOOGLE_CLIENT_ID?.trim() || "904051198335-45fs25gmtki76c2d208u7422rg0bq9fa.apps.googleusercontent.com";
export const googleId = /^[\w-]+\.apps\.googleusercontent\.com$/.test(ID) ? ID : "";

type Key = JsonWebKey & { kid: string };
let keys: { list: Key[]; until: number } = { list: [], until: 0 };
async function keyOf(kid: string) {
  const find = () => keys.list.find((one) => one.kid === kid);
  if (keys.until < Date.now() || !find()) {
    const answer = await fetch("https://www.googleapis.com/oauth2/v3/certs", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!answer.ok) throw new Error("google kalitlari olinmadi");
    const age = Number(/max-age=(\d+)/.exec(answer.headers.get("cache-control") ?? "")?.[1] ?? 3600);
    keys = { list: ((await answer.json()) as { keys: Key[] }).keys, until: Date.now() + age * 1000 };
  }
  return find();
}

export type GoogleUser = { sub: string; email: string; name: string };
/** The person behind the token, or null when the token is not from Google, not for this site, not asked for by this browser (nonce) or too old. */
export async function googleUser(credential: unknown, nonce: unknown): Promise<GoogleUser | null> {
  if (!googleId || typeof credential !== "string" || credential.length > 6000 || typeof nonce !== "string" || nonce.length < 20) return null;
  const [head, body, mark] = credential.split(".");
  if (!head || !body || !mark) return null;
  const read = (part: string) => { try { return JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>; } catch { return null; } };
  const header = read(head);
  if (header?.alg !== "RS256" || typeof header.kid !== "string") return null;
  const key = await keyOf(header.kid);
  if (!key || !verify("RSA-SHA256", Buffer.from(`${head}.${body}`), createPublicKey({ key, format: "jwk" }), Buffer.from(mark, "base64url"))) return null;
  const data = read(body);
  const now = Date.now() / 1000;
  if (!data || data.nonce !== nonce || data.aud !== googleId || !["accounts.google.com", "https://accounts.google.com"].includes(String(data.iss))) return null;
  if (typeof data.exp !== "number" || data.exp < now - 30 || typeof data.iat !== "number" || data.iat > now + 300) return null;
  if (typeof data.sub !== "string" || !/^\d{5,40}$/.test(data.sub) || typeof data.email !== "string" || data.email_verified !== true) return null;
  return { sub: data.sub, email: data.email.slice(0, 320), name: typeof data.name === "string" ? data.name.trim().slice(0, 120) : "" };
}
