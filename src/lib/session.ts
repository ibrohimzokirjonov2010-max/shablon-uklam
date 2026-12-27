import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/** The owner's login: a signed cookie that holds the verified phone number or Google account. Server only. */
// Without a secret of its own it is made from the database key, which never leaves the server either.
const SECRET = process.env.SESSION_SECRET || (process.env.SUPABASE_SECRET_KEY ? createHash("sha256").update(`ss-session:${process.env.SUPABASE_SECRET_KEY}`).digest("hex") : "");
export const sessionOn = SECRET.length >= 32;
export const COOKIE = "ss_owner";
const DAYS = 30;

/** 32 bytes for the key our messages are signed with. */
export const pushSeed = () => createHmac("sha256", SECRET).update("ss-xabar-kaliti").digest();

const sign = (text: string) => createHmac("sha256", SECRET).update(text).digest("base64url");

/** `who` is "+998901234567" or "g:<Google account number>". */
export function sessionCookie(who: string) {
  const until = Date.now() + DAYS * 86_400_000;
  const body = `${who}.${until}`;
  return `${COOKIE}=${body}.${sign(body)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DAYS * 86_400}`;
}
export const endCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

function sessionWho(request: Request): string | null {
  if (!sessionOn) return null;
  const raw = request.headers.get("cookie")?.split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [who, until, mac] = raw?.split(".") ?? [];
  if (!who || !until || !mac || Number(until) < Date.now()) return null;
  const want = Buffer.from(sign(`${who}.${until}`));
  const got = Buffer.from(mac);
  return want.length === got.length && timingSafeEqual(want, got) ? who : null;
}
/** The verified phone of the login, or null. */
export function sessionPhone(request: Request): string | null {
  const who = sessionWho(request);
  return who && /^\+998\d{9}$/.test(who) ? who : null;
}
/** The Google account number of the login, or null. */
export function sessionGoogle(request: Request): string | null {
  const who = sessionWho(request);
  return who && /^g:\d{5,40}$/.test(who) ? who.slice(2) : null;
}

export type Owned = { owner_phone: string | null; owner_google: string | null };
/** Who is logged in, and whether a site is tied to them. */
export function ownerOf(request: Request) {
  const phone = sessionPhone(request);
  const google = sessionGoogle(request);
  return {
    phone, google, any: Boolean(phone || google),
    owns: (site: Owned) => Boolean((phone && site.owner_phone === phone) || (google && site.owner_google === google)),
    /** Tied to somebody else of the same kind of login. */
    foreign: (site: Owned) => Boolean((phone && site.owner_phone && site.owner_phone !== phone) || (google && site.owner_google && site.owner_google !== google)),
  };
}

/** What lets a visitor look at the visit they booked and call it off, without a login: the order's id with our signature. */
export const visitKey = (id: string) => (sessionOn ? `${id}.${sign(`tashrif:${id}`).slice(0, 32)}` : "");
export function visitOf(key: unknown): string | null {
  const [id, mac] = typeof key === "string" && /^[0-9a-f-]{36}\.[\w-]{32}$/.test(key) ? key.split(".") : [];
  if (!id || !mac || !sessionOn) return null;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(sign(`tashrif:${id}`).slice(0, 32))) ? id : null;
}

/** A keyed hash for login codes, so a leaked table gives no codes. */
export const codeHash = (phone: string, code: string) => createHmac("sha256", SECRET).update(`kod:${phone}:${code}`).digest("hex");

/** The site's edit token is kept encrypted so its owner can open the site on a new device after logging in. */
function keyOf() {
  return createHmac("sha256", SECRET).update("sayt-token").digest();
}
export function sealToken(token: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", keyOf(), iv);
  const data = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), data].map((part) => part.toString("base64url")).join(".");
}
export function openToken(sealed: string | null | undefined) {
  if (!sealed) return "";
  try {
    const [iv, tag, data] = sealed.split(".").map((part) => Buffer.from(part, "base64url"));
    const decipher = createDecipheriv("aes-256-gcm", keyOf(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return "";
  }
}
