import { db, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { cancelPayment, hamyonOn, openPayment } from "@/lib/hamyon";
import { PAY, refresh, type Pay } from "@/lib/pay-db";
import { ITEMS, priceOf, type PayItem } from "@/lib/pay-items";
import type { PlanId } from "@/lib/data/types";

/**
 * An owner pays Sayt Studio. The site's secret token proves the owner.
 * GET: is it on, and what is paid; ?id=: one payment. POST {item}: opens a payment. DELETE {id}: closes it.
 */
type Site = { id: string; person_id: string | null; plan: PlanId | null; panel_until: string | null; created_at: string };
const siteOf = async (request: Request) => {
  const token = request.headers.get("x-sayt-token");
  return goodToken(token) ? (await db<Site>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=id,person_id,plan,panel_until,created_at&limit=1`))[0] : undefined;
};
const one = async (site: Site, id: unknown) => (typeof id === "string" && /^[0-9a-f-]{36}$/.test(id) ? (await db<Pay>(`ss_payments?id=eq.${id}&site_id=eq.${site.id}&select=${PAY}`))[0] : undefined);
const fresh = { headers: { "Cache-Control": "no-store" } };

export async function GET(request: Request) {
  const on = dbOn && hamyonOn;
  const id = new URL(request.url).searchParams.get("id");
  if (!on || !request.headers.get("x-sayt-token")) return Response.json({ on, plan: null, until: null, open: null, paid: [] }, fresh);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    if (id) {
      const pay = await one(site, id);
      if (!pay) return fail("none", 404);
      // Xabar kelmay qolsa ham, holat HamyonAPI'ning o'zidan so'raladi.
      const status = pay.status === "pending" ? await refresh(pay).catch(() => pay.status) : pay.status;
      return Response.json({ status }, fresh);
    }
    const paid = await db(`ss_payments?site_id=eq.${site.id}&status=eq.paid&order=paid_at.desc&limit=20&select=number,item,amount,paid_at`);
    const gift = new Date(site.created_at);
    gift.setMonth(gift.getMonth() + 1);
    return Response.json({ on, plan: site.plan, until: site.panel_until ?? gift.toISOString(), open: null, paid }, fresh);
  } catch (error) {
    return dbFail(error);
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn || !hamyonOn) return fail("off", 503);
  if (tooMany(request, "tolov", 20)) return fail("limit", 429);
  const item = ((await request.json().catch(() => null)) as { item?: PayItem } | null)?.item;
  if (!item || !ITEMS.includes(item)) return fail("input", 400);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    // Domen puli faqat so'ralgan yoki olingan domen uchun olinadi.
    if (item.startsWith("domen-") && !(await db(`ss_domains?site_id=eq.${site.id}&kind=eq.${item.slice(6)}&state=in.(tolov,ulandi)&select=id&limit=1`)).length) return fail("input", 400);
    const sum = priceOf(item, site.plan);
    if (!sum) return fail("paid", 409);
    // Bitta sayt uchun bitta ochiq to'lov: eskisi yopiladi. Pul shu orada tushgan bo'lsa, u hisobga olinadi.
    for (const old of await db<Pay>(`ss_payments?site_id=eq.${site.id}&status=eq.pending&select=${PAY}`)) {
      if (old.payment_id) await cancelPayment(old.payment_id).catch(() => null);
      const now = old.payment_id ? await refresh(old).catch(() => "pending" as const) : "pending";
      if (now === "paid") return fail("paid", 409);
      if (now === "pending") await db(`ss_payments?id=eq.${old.id}&status=eq.pending&select=id`, { method: "PATCH", body: { status: "cancel" } });
    }
    const [pay] = await db<Pay>(`ss_payments?select=${PAY}`, { method: "POST", body: { site_id: site.id, person_id: site.person_id, item, amount: sum } });
    try {
      const opened = await openPayment(`SS-${pay.number}`, sum);
      await db(`ss_payments?id=eq.${pay.id}&select=id`, { method: "PATCH", body: { payment_id: opened.payment_id, amount: opened.amount, expire_at: new Date(opened.expire_at * 1000).toISOString() } });
      return Response.json({ id: pay.id, number: pay.number, item, amount: opened.amount, card: opened.card, expire: opened.expire_at * 1000 }, fresh);
    } catch (error) {
      console.error("tolov:", error);
      await db(`ss_payments?id=eq.${pay.id}&select=id`, { method: "PATCH", body: { status: "cancel" } });
      return fail("hamyon", 502);
    }
  } catch (error) {
    return dbFail(error);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn || !hamyonOn) return fail("off", 503);
  const id = ((await request.json().catch(() => null)) as { id?: unknown } | null)?.id;
  try {
    const site = await siteOf(request);
    const pay = site ? await one(site, id) : undefined;
    if (!pay) return fail("none", 404);
    if (pay.status !== "pending") return Response.json({ status: pay.status }, fresh);
    if (pay.payment_id) await cancelPayment(pay.payment_id).catch(() => null);
    return Response.json({ status: await refresh(pay).catch(() => "pending") }, fresh);
  } catch (error) {
    return dbFail(error);
  }
}
