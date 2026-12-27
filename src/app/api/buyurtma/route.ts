import { after } from "next/server";
import { addEvents } from "@/lib/events";
import { followBillz, hamyonShop, holdInBillz, openOrderPay, sendOrders, settleOpenPays } from "@/lib/links-db";
import { orderNote, tell } from "@/lib/push";
import { putBack, takeOut, type Want } from "@/lib/stock";
import { changeGoods } from "@/lib/stock-db";
import { db, dbFail, dbOn, fail, goodSlug, goodToken, hashOf, sameHash, sameOrigin, tooMany } from "@/lib/db";
import { bookingOf, doctorOf, hoursIn, lengthOf, tashkent, timeProblem, whenOf } from "@/lib/booking";
import { takenOn } from "@/lib/booking-db";
import { billOf, giftsOf, PAYS, rulesOf } from "@/lib/checkout";
import { withDeals } from "@/lib/deals";
import { priceOf } from "@/lib/goods";
import { checkPromo } from "@/lib/promo-db";
import { cleanPhone } from "@/lib/phone";
import { ownerOf, visitKey, type Owned } from "@/lib/session";
import type { PaymentMethod, Product, Promo, SiteStyle, Taken } from "@/lib/data/types";

/** Orders: a visitor sends one, the owner reads them and changes the status with the site's secret token. */

type Site = { id: string; name: string; edit_hash: string; data: { niche?: string; products: Product[]; promos?: Promo[]; style?: SiteStyle; sections?: { type: string; data: Record<string, unknown> }[] } };
type Row = { id: string; number: number };
export const maxDuration = 120;
const fixed = (product: Product | undefined) => Boolean(product && !product.from && !product.hidePrice);
const STATUSES = new Set(["yangi", "jarayonda", "tayyor", "yolda", "yakunlangan", "bekor"]);
const line = (value: unknown, limit: number) => (typeof value === "string" ? value.trim().slice(0, limit) : "");

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const slug = body?.slug;
  const customer = line(body?.customer, 120);
  const phone = cleanPhone(body?.phone);
  const wanted = Array.isArray(body?.items) ? (body.items as ({ id?: unknown; qty?: unknown; portion?: unknown; extras?: unknown; color?: unknown } | null)[]).slice(0, 48) : [];
  if (!goodSlug(slug) || !customer || !phone || (!wanted.length && body?.call !== true)) return fail("input", 400);
  if (tooMany(request, "buyurtma", 60)) return fail("limit", 429);
  try {
    const [site] = await db<Site>(`ss_sites?slug=eq.${slug}&published=is.true&select=id,name,data`);
    if (!site) return fail("none", 404);
    // Narx brauzerdan olinmaydi: faqat bazadagi mahsulot narxi hisoblanadi.
    const stock = withDeals(site.data.products, site.data.style?.deals);
    const items = wanted.flatMap((item) => {
      const product = stock.find((one) => one.id === item?.id && one.active && !one.offline);
      const qty = Math.min(99, Math.max(1, Math.floor(Number(item?.qty)) || 1));
      const choice = { portion: line(item?.portion, 80) || undefined, color: line(item?.color, 40) || undefined, extras: Array.isArray(item?.extras) ? item.extras.slice(0, 30).map((one) => line(one, 80)) : [] };
      const cost = product ? priceOf(product, choice) : null;
      return product && cost ? [{ id: product.id, name: product.name, qty, price: cost.price as number, meta: cost.meta, gift: product.gift }] : [];
    });
    if (items.length !== wanted.length) return fail("items", 409);
    const rules = rulesOf(site.data.style);
    const offer = giftsOf(items);
    const goods = items.reduce((sum, item) => sum + item.price * item.qty, 0) - offer.off;
    const pickup = !rules.delivery || (rules.pickup && body?.pickup === true);
    const zone = line(body?.zone, 80);
    // Do'kon HamyonAPI'ni ulagan bo'lsa, narxi aniq buyurtma karta orqali hozir to'lanadi.
    const card = body?.card === true && site.data.style?.currency !== "usd" && wanted.length > 0 && wanted.every((item) => fixed(stock.find((one) => one.id === item?.id))) && Boolean(await hamyonShop(site.id).catch(() => null));
    const payment: PaymentMethod = card ? "karta" : PAYS.find((one) => one === body?.payment && rules.pay.includes(one)) ?? rules.pay[0] ?? "naqd";
    let address = line(body?.address, 200);
    let total = 0;
    if (!items.length) items.push({ id: "call", name: "Qayta qo'ng'iroq so'rovi", qty: 1, price: 0, meta: "", gift: undefined });
    else {
      if (!pickup && rules.zones.length && !rules.zones.includes(zone)) return fail("zone", 409);
      if (!pickup && goods < rules.min) return fail("min", 409);
      const found = body?.promo ? await checkPromo(site, body.promo, goods, phone) : null;
      if (found?.problem) return Response.json({ error: "promo", text: found.problem }, { status: 409 });
      const bill = billOf(rules, goods, pickup, found?.promo, zone);
      items.push(...[...offer.items, ...offer.extra, ...bill.extra].map(({ name, qty, price, meta }) => ({ id: "", name, qty, price, meta, gift: undefined })));
      total = bill.total;
      address = pickup ? "" : [rules.zones.length ? zone : "", address].filter(Boolean).join(", ");
    }
    const note = line(body?.note, 500);
    let status = "yangi";
    if (wanted.length && site.data.style?.booking?.on) {
      const when = whenOf(note);
      const rules = bookingOf(site.data.style, hoursIn(site.data.sections ?? []));
      const minutes = lengthOf(wanted.map((item) => site.data.products.find((one) => one.id === item?.id)));
      const doctors = site.data.style.people?.doctors ?? [];
      const text = when ? timeProblem(rules, await takenOn(site, when.date), { ...when, minutes, ...tashkent(), who: doctorOf(note, doctors)?.id, team: doctors.length }) : "Kun va vaqt tanlanmagan";
      if (text) return Response.json({ error: "time", text }, { status: 409 });
      if (rules.auto) status = "jarayonda";
    }
    // Tovar buyurtma kelgan zahoti ombordan ayriladi. Kassadan kelgan bo'lsa, avval kassadagi soni so'raladi.
    const wants: Want[] = wanted.map((item) => ({ id: String(item?.id), qty: Math.min(99, Math.max(1, Math.floor(Number(item?.qty)) || 1)), portion: line(item?.portion, 80) || undefined, color: line(item?.color, 40) || undefined }));
    if (wants.some((want) => stock.find((one) => one.id === want.id)?.ext)) await Promise.race([followBillz(site.id, 15_000), new Promise((done) => setTimeout(done, 6000))]);
    let taken: Taken[] = [];
    let short = "";
    const counted = wants.length ? await changeGoods(site.id, (data) => {
      const result = takeOut({ niche: data.niche, sections: (data.sections ?? []) as Parameters<typeof takeOut>[0]["sections"] }, data.products, wants);
      short = "short" in result ? result.short : "";
      taken = "short" in result ? [] : result.taken;
      return "short" in result || !taken.length ? null : result.products;
    }) : true;
    if (!counted) return fail("db", 502);
    if (short) return Response.json({ error: "stock", text: short }, { status: 409 });
    const [row] = await db<Row>("ss_orders?select=id,number", {
      method: "POST",
      body: { site_id: site.id, customer, phone, address, payment, note, status, items, total, ...(taken.length ? { taken } : {}) },
    }).catch(async (error) => {
      if (taken.length) await changeGoods(site.id, (data) => putBack(data.products, taken, 1)).catch(() => null);
      throw error;
    });
    await addEvents([{ site_id: site.id, kind: "buyurtma", text: `№${row.number}` }]);
    const pay = card ? await openOrderPay(site.id, { ...row, total }) : null;
    const { origin } = new URL(request.url);
    const news = orderNote({ slug, name: site.name, niche: site.data.niche, booking: Boolean(site.data.style?.booking?.on), usd: site.data.style?.currency === "usd" }, { number: row.number, customer, note, total, items });
    after(() => Promise.all([tell(site.id, news), sendOrders(site.id, origin), holdInBillz(site.id)]));
    return Response.json({ ok: true, number: String(row.number), total, ...(wanted.length && whenOf(note) ? { key: visitKey(row.id) } : {}), ...(card ? { pay } : {}) });
  } catch (error) {
    return dbFail(error);
  }
}

/** The site's token proves the owner; so does a login with the phone or the Google account the site is tied to. */
async function ownSite(slug: unknown, token: unknown, owner: ReturnType<typeof ownerOf>) {
  if (!goodSlug(slug) || (!goodToken(token) && !owner.any)) return null;
  const [site] = await db<Site & Owned>(`ss_sites?slug=eq.${slug}&select=id,edit_hash,owner_phone,owner_google`);
  if (!site) return null;
  if (goodToken(token) && sameHash(site.edit_hash, hashOf(token))) return site;
  return owner.owns(site) ? site : null;
}

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  try {
    const site = await ownSite(new URL(request.url).searchParams.get("slug"), request.headers.get("x-sayt-token"), ownerOf(request));
    if (!site) return fail("owner", 403);
    after(() => settleOpenPays(site.id));
    const orders = await db(`ss_orders?site_id=eq.${site.id}&order=created_at.desc&limit=500&select=id,number,customer,phone,address,note,items,total,payment,status,created_at,paid_at,taken`);
    return Response.json({ orders });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (typeof body?.id !== "string" || !/^[0-9a-f-]{36}$/.test(body.id) || !STATUSES.has(String(body.status))) return fail("input", 400);
  try {
    const site = await ownSite(body.slug, request.headers.get("x-sayt-token"), ownerOf(request));
    if (!site) return fail("owner", 403);
    const [old] = await db<{ status: string; taken: Taken[] | null }>(`ss_orders?id=eq.${body.id}&site_id=eq.${site.id}&select=status,taken`);
    if (!old) return fail("none", 404);
    if (old.status === body.status) return Response.json({ ok: true });
    // Eski holati bilan solishtirib yoziladi: ikki qurilma birga bossa ham, tovar omborga bir marta qaytadi.
    const done = await db<Row>(`ss_orders?id=eq.${body.id}&site_id=eq.${site.id}&status=eq.${old.status}&select=id,number`, { method: "PATCH", body: { status: body.status } });
    const sign = body.status === "bekor" ? 1 : old.status === "bekor" ? -1 : 0;
    if (done.length && sign && old.taken?.length) await changeGoods(site.id, (data) => putBack(data.products, old.taken!, sign));
    if (done.length) after(() => holdInBillz(site.id));
    if (done.length) await addEvents([{ site_id: site.id, kind: "holat", text: `№${done[0].number}: ${body.status}` }]);
    return done.length ? Response.json({ ok: true }) : fail("none", 404);
  } catch (error) {
    return dbFail(error);
  }
}
