import { createCipheriv, createDecipheriv, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/** The owner's login: a signed cookie that holds the verified phone number. Server only. */
const SECRET = process.env.SESSION_SECRET ?? "";
export const sessionOn = SECRET.length >= 32;
export const COOKIE = "ss_owner";
const DAYS = 30;

const sign = (text: string) => createHmac("sha256", SECRET).update(text).digest("base64url");

export function sessionCookie(phone: string) {
  const until = Date.now() + DAYS * 86_400_000;
  const body = `${phone}.${until}`;
  return `${COOKIE}=${body}.${sign(body)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DAYS * 86_400}`;
}
export const endCookie = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

/** "+998901234567" when the request carries a valid login, otherwise null. */
export function sessionPhone(request: Request): string | null {
  if (!sessionOn) return null;
  const raw = request.headers.get("cookie")?.split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [phone, until, mac] = raw?.split(".") ?? [];
  if (!phone || !until || !mac || !/^\+998\d{9}$/.test(phone) || Number(until) < Date.now()) return null;
  const want = Buffer.from(sign(`${phone}.${until}`));
  const got = Buffer.from(mac);
  return want.length === got.length && timingSafeEqual(want, got) ? phone : null;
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
