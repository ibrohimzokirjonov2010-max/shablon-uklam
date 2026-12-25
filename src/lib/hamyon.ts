import { createHash, timingSafeEqual } from "node:crypto";

/** HamyonAPI: tells when money came to a HUMO or UZCARD card. Server only; the shop key never reaches the browser. Without a shop it works for Sayt Studio itself. */
const BASE = (process.env.HAMYON_URL || "https://hamyon-api.uz").replace(/\/$/, "");
const SHOP = process.env.HAMYON_SHOP_ID?.trim() ?? "";
const KEY = process.env.HAMYON_SHOP_KEY?.trim() ?? "";
export const hamyonOn = Boolean(SHOP && KEY);
export type HamyonShop = { id: string; key: string };
const OURS: HamyonShop = { id: SHOP, key: KEY };

async function ask(path: string, body?: Record<string, string>) {
  const response = await fetch(`${BASE}${path}`, {
    method: body ? "POST" : "GET", cache: "no-store", signal: AbortSignal.timeout(12_000),
    ...(body ? { headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(body).toString() } : {}),
  });
  const answer = (await response.json().catch(() => null)) as Record<string, unknown> | null;
  if (!answer) throw new Error(`hamyon ${response.status}`);
  return answer;
}

export type Opened = { payment_id: string; card: string; amount: number; expire_at: number };
/** Two open payments can't have the same sum, so a busy sum grows by one so'm. */
export async function openPayment(order: string, sum: number, shop = OURS): Promise<Opened> {
  for (let extra = 0; extra < 15; extra += 1) {
    const answer = await ask("/payment/create", { shop_id: shop.id, shop_key: shop.key, amount: String(sum + extra), order_id: order });
    if (typeof answer.payment_id === "string" && typeof answer.card === "string") {
      return { payment_id: answer.payment_id, card: answer.card, amount: sum + extra, expire_at: Number(answer.expire_at) || Math.floor(Date.now() / 1000) + 300 };
    }
    if (!/ochiq to.?lov/i.test(String(answer.error ?? ""))) throw new Error(`hamyon: ${String(answer.error ?? "javob").slice(0, 120)}`);
  }
  throw new Error("hamyon: band");
}

/** Asked straight from HamyonAPI, so a made-up callback can't mark anything as paid. */
export async function paymentStatus(payment_id: string, amount: number, shop = OURS): Promise<"pending" | "paid" | "cancel"> {
  const answer = await ask(`/payment/status?payment_id=${encodeURIComponent(payment_id)}`);
  if (String(answer.payment_id) !== payment_id || String(answer.shop_id) !== shop.id || Number(answer.amount) !== amount) throw new Error("hamyon: mos kelmadi");
  return answer.status === "paid" ? "paid" : answer.status === "cancel" ? "cancel" : "pending";
}

export async function cancelPayment(payment_id: string, shop = OURS) {
  return (await ask("/payment/cancel", { payment_id, shop_key: shop.key })).status;
}

export function goodSign(payment_id: string, amount: string, sign: string, shop = OURS) {
  const want = Buffer.from(createHash("md5").update(`${shop.id}${payment_id}${amount}${shop.key}`).digest("hex"));
  const got = Buffer.from(sign.toLowerCase());
  return want.length === got.length && timingSafeEqual(want, got);
}
