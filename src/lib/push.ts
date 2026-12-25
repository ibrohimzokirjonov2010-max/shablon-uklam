import { createECDH } from "node:crypto";
import { generateRequestDetails } from "web-push";
import { whenOf } from "@/lib/booking";
import { db } from "@/lib/db";
import { pushSeed } from "@/lib/session";

/** Tells the owner's phone and computer about a new order, also when the panel is closed. Server only. */

type Device = { id: string; endpoint: string; p256dh: string; auth: string };
export type Note = { title: string; body: string; url: string; tag: string; count?: number };
export type Sub = { endpoint: string; p256dh: string; auth: string };

/** The key pair the browsers know us by. It is made from the server's own secret, so it stays the same and nobody has to enter it. */
const pair = () => {
  const ecdh = createECDH("prime256v1");
  ecdh.setPrivateKey(pushSeed());
  return { publicKey: ecdh.getPublicKey().toString("base64url"), privateKey: ecdh.getPrivateKey().toString("base64url").padStart(43, "A") };
};
export const pushKey = () => pair().publicKey;

// Manzilni brauzer beradi, shuning uchun faqat brauzerlarning o'z xabar serverlariga yuboriladi.
const HOSTS = /^https:\/\/(fcm\.googleapis\.com|(?:[\w-]+\.)*push\.services\.mozilla\.com|(?:[\w-]+\.)*push\.apple\.com|(?:[\w-]+\.)*notify\.windows\.com)\//;
const TEST = process.env.NODE_ENV !== "production" || process.env.PUSH_TEST_URL ? process.env.PUSH_TEST_URL : undefined;
export function goodSub(value: unknown): Sub | null {
  const one = value as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } } | null;
  const endpoint = one?.endpoint;
  const { p256dh, auth } = one?.keys ?? {};
  if (typeof endpoint !== "string" || endpoint.length > 1000 || !(HOSTS.test(endpoint) || (TEST && endpoint.startsWith(TEST)))) return null;
  if (typeof p256dh !== "string" || Buffer.from(p256dh, "base64url").length !== 65 || typeof auth !== "string" || Buffer.from(auth, "base64url").length !== 16) return null;
  return { endpoint, p256dh, auth };
}

async function sendTo(device: Device, note: Note) {
  const { publicKey, privateKey } = pair();
  const { endpoint, method, headers, body } = generateRequestDetails({ endpoint: device.endpoint, keys: { p256dh: device.p256dh, auth: device.auth } }, JSON.stringify(note), {
    vapidDetails: { subject: `https://${process.env.NEXT_PUBLIC_SITE_HOST || "sayt-studio.vercel.app"}`, publicKey, privateKey }, TTL: 12 * 3600, urgency: "high",
  });
  const response = await fetch(endpoint, { method, headers: headers as Record<string, string>, body: body ? new Uint8Array(body) : undefined, redirect: "error", signal: AbortSignal.timeout(8000) });
  // Ilova o'chirilgan yoki ruxsat olib qo'yilgan: bu qurilma ro'yxatdan chiqadi.
  if ([403, 404, 410].includes(response.status)) await db(`ss_devices?id=eq.${device.id}&select=id`, { method: "DELETE" });
  else if (!response.ok) console.error("xabar:", response.status, new URL(endpoint).host);
  return response.ok;
}

/** How many devices took it. Never throws: an order must not depend on it. */
export async function tell(site: string, note: Note, only?: string) {
  try {
    const devices = await db<Device>(`ss_devices?site_id=eq.${site}${only ? `&endpoint=eq.${encodeURIComponent(only)}` : ""}&select=id,endpoint,p256dh,auth&order=created_at.desc&limit=20`);
    if (!devices.length) return 0;
    if (note.count === undefined) note.count = (await db(`ss_orders?site_id=eq.${site}&status=eq.yangi&select=id&limit=99`)).length;
    const done = await Promise.all(devices.map((device) => sendTo(device, note).catch((error) => { console.error("xabar:", error instanceof Error ? error.message : error); return false; })));
    return done.filter(Boolean).length;
  } catch (error) {
    console.error("xabar:", error instanceof Error ? error.message : error);
    return 0;
  }
}

const sum = (value: number, usd: boolean) => (usd ? `$${value}` : `${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`);
type Fresh = { number: number; customer: string; note: string; total: number; items: { id: string; name: string; qty: number }[] };
/** What stands on the locked screen. A clinic's patient is named without the treatment. */
export function orderNote(site: { slug: string; name: string; niche?: string; booking: boolean; usd: boolean }, order: Fresh): Note {
  const call = order.items[0]?.id === "call";
  const visit = site.booking || site.niche === "klinika" || site.niche === "salon";
  const when = visit ? whenOf(order.note) : null;
  const goods = order.items.filter((one) => one.id && one.id !== "call").map((one) => (one.qty > 1 ? `${one.name}, ${one.qty} ta` : one.name)).slice(0, 3).join("; ");
  const what = visit ? "Yangi yozilish" : "Yangi buyurtma";
  const tail = when ? `${when.date.slice(8)}.${when.date.slice(5, 7)}, ${when.time}` : !visit && order.total ? sum(order.total, site.usd) : "";
  return {
    title: call ? "Mijoz qo'ng'iroq kutyapti" : tail ? `${what}: ${tail}` : what,
    body: [call || site.niche === "klinika" || !goods ? order.customer : `${order.customer}: ${goods}`, site.name].join("\n"),
    url: `/kabinet/buyurtmalar?sayt=${site.slug}`, tag: `buyurtma-${order.number}`,
  };
}
