import { billzChanges, billzFree, billzHold, billzLogin, LinkError, type BillzSecret, type Held } from "@/lib/billz";
import { amoSend, amoToken, bitrixSend, type AmoSecret, type BitrixSecret, type CrmOrder } from "@/lib/crm";
import { db, DbError } from "@/lib/db";
import { cancelPayment, openPayment, paymentStatus, type HamyonShop } from "@/lib/hamyon";
import type { LinkInfo, LinkKind } from "@/lib/links";
import { openToken, sealToken } from "@/lib/session";
import { changeGoods, type SiteData } from "@/lib/stock-db";
import type { Taken } from "@/lib/data/types";

/** Server only: the life of a connection in the database. Keys lie sealed and are opened only here. */
export type Row = { id: string; site_id: string; kind: LinkKind; secret: string; state: "kutilmoqda" | "ulangan" | "xato"; title: string; problem: string; info: LinkInfo; agreed_at: string | null; synced_at: string | null; created_at: string };
export const linksOf = (site: string, more = "") => db<Row>(`ss_links?site_id=eq.${site}${more}&select=*&order=created_at.asc`);
export const linkOf = async (site: string, kind: LinkKind) => (await linksOf(site, `&kind=eq.${kind}`))[0] as Row | undefined;
export const patchLink = (id: string, body: Record<string, unknown>) => db(`ss_links?id=eq.${id}&select=id`, { method: "PATCH", body });
export const seal = (secret: unknown) => sealToken(JSON.stringify(secret));
export function secretOf<T>(row: Pick<Row, "secret">): T {
  try { return JSON.parse(openToken(row.secret)) as T; } catch { throw new LinkError("key", "kalit ochilmadi"); }
}
export async function putLink(site: string, kind: LinkKind, body: Record<string, unknown>) {
  const old = await linkOf(site, kind);
  const fields = { problem: "", ...body };
  if (old) { await patchLink(old.id, fields); return { ...old, ...fields } as Row; }
  return (await db<Row>("ss_links?select=*", { method: "POST", body: { site_id: site, kind, ...fields } }))[0];
}

/** The key reads goods but may not sell. */
export const RIGHTS = "Saytdagi sotuv BILLZ'da kamaymayapti: kalitga sotuv huquqi berilmagan. BILLZ'da kalit sozlamasidan savdo va otlojkaga ruxsat bering.";
export const WHY: Record<LinkError["why"], string> = { rights: RIGHTS, short: "Kassada tovar yetmadi.", key: "Kalit ishlamayapti. Uni o'sha dasturda tekshirib, qayta ulang.", busy: "Dastur hozir band. Birozdan keyin o'zi qayta urinadi.", down: "Dastur javob bermadi. Birozdan keyin o'zi qayta urinadi." };
/** A dead key stops the connection and is told to the owner; a passing trouble is only written down. */
export async function troubled(row: Row, error: unknown) {
  const why = error instanceof LinkError ? error.why : "down";
  console.error("ulanish:", row.kind, error instanceof Error ? error.message : error);
  await patchLink(row.id, { problem: WHY[why], ...(why === "key" ? { state: "xato" } : {}) }).catch(() => null);
  return why;
}

export async function billzAccess(row: Row) {
  const old = secretOf<BillzSecret>(row);
  const next = await billzLogin(old);
  if (next.access !== old.access) await patchLink(row.id, { secret: seal(next) });
  return next.access!;
}

const EVERY = 2 * 60_000;
type Sold = { id: string; number: number; customer: string; phone: string; status: string; taken: Taken[] | null };
const live = (one: Sold) => one.status !== "bekor" && one.status !== "yakunlangan";
/** Orders with goods of the till, and which of them already lie there as a receipt on hold. */
async function tillOrders(row: Row) {
  const from = encodeURIComponent(row.agreed_at ?? row.created_at);
  const [orders, sent] = await Promise.all([
    db<Sold>(`ss_orders?site_id=eq.${row.site_id}&created_at=gte.${from}&taken=not.is.null&order=created_at.desc&limit=300&select=id,number,customer,phone,status,taken`),
    db<{ order_id: string; ext_id: string | null; at: string }>(`ss_sent?site_id=eq.${row.site_id}&kind=eq.billz&order=at.desc&limit=1000&select=order_id,ext_id,at`),
  ]);
  return { orders: orders.filter((one) => one.taken?.some((part) => part.ext)), sent: new Map(sent.map((one) => [one.order_id, one])) };
}
/** Pieces sold on the site that the till has not put aside yet; its own count is shown without them. */
export async function heldOf(row: Row): Promise<Held> {
  const held: Held = new Map();
  const { orders, sent } = await tillOrders(row);
  for (const order of orders) if (live(order) && !sent.get(order.id)?.ext_id) for (const one of order.taken!) if (one.ext) held.set(one.ext, (held.get(one.ext) ?? 0) + one.qty);
  return held;
}

/** Brings new prices and counts from the till, at most once in `every`. Called when the site or the panel is opened and before an order. */
export async function followBillz(site: string, every = EVERY) {
  const row = await linkOf(site, "billz").catch(() => undefined);
  if (!row || row.state !== "ulangan" || Date.now() - Date.parse(row.synced_at ?? row.created_at) < every) return;
  const start = new Date();
  // Bir vaqtda ochilgan ikki sahifa bitta ishni ikki marta qilmaydi.
  const mine = await db<Row>(`ss_links?id=eq.${row.id}&synced_at=${row.synced_at ? `eq.${encodeURIComponent(row.synced_at)}` : "is.null"}&select=id`, { method: "PATCH", body: { synced_at: start.toISOString() } });
  if (!mine.length) return;
  try {
    const [head] = await db<{ data: SiteData }>(`ss_sites?id=eq.${site}&select=data`);
    if (!head) return;
    const before = await heldOf(row);
    const since = new Date(Date.parse(row.info.since ?? row.created_at) - 60_000);
    const change = await billzChanges(await billzAccess(row), row.info.shop ?? "", head.data.style?.currency === "usd" ? "usd" : "uzs", since, head.data.products);
    if (change) {
      // O'qish paytida kelgan yoki kassaga yozilib ulgurgan buyurtma ham hisobda qoladi: ortiqcha sotgandan ko'ra kam ko'rsatgan yaxshi.
      const held = await heldOf(row);
      for (const [ext, qty] of before) held.set(ext, Math.max(qty, held.get(ext) ?? 0));
      const done = await changeGoods(site, (data) => { const next = change(data.products, held); return JSON.stringify(next) === JSON.stringify(data.products) ? null : next; });
      if (!done) throw new LinkError("busy");
    }
    // Sotuv huquqi haqidagi ogohlantirish shu yerda o'chib ketmaydi.
    await patchLink(row.id, { ...(row.problem === RIGHTS ? {} : { problem: "" }), info: { ...row.info, since: start.toISOString() } });
  } catch (error) {
    await troubled(row, error);
  }
}

/** Keeps the till in step with the site: new orders are put aside there, cancelled ones are let go. What failed is tried again next time. */
export async function holdInBillz(site: string) {
  const row = await linkOf(site, "billz").catch(() => undefined);
  if (!row || row.state !== "ulangan") return;
  let problem = "";
  const wrong = (error: unknown, order: Sold) => {
    console.error("billz cheki:", order.number, error instanceof Error ? error.message : error);
    const why = error instanceof LinkError ? error.why : "down";
    problem ||= why === "rights" ? RIGHTS : why === "short" ? `№${order.number} uchun BILLZ'da tovar yetmadi. Kassadagi sonni tekshiring.` : `№${order.number} BILLZ'ga hali yozilmadi. O'zi qayta urinadi.`;
    return why;
  };
  try {
    const { orders, sent } = await tillOrders(row);
    const old = Date.now() - 10 * 60_000;
    const gone = orders.filter((one) => one.status === "bekor" && sent.get(one.id)?.ext_id);
    const fresh = orders.filter((one) => live(one) && (!sent.has(one.id) || (!sent.get(one.id)!.ext_id && Date.parse(sent.get(one.id)!.at) < old))).reverse().slice(0, 15);
    if (!gone.length && !fresh.length) { if (row.problem.startsWith("№")) await patchLink(row.id, { problem: "" }); return; }
    const access = await billzAccess(row);
    const shops = row.info.shop ? [row.info.shop] : (row.info.shops ?? []).map((one) => one.id).slice(0, 8);
    for (const order of gone) {
      // Kim birinchi o'chirsa, o'sha bo'shatadi.
      const mine = await db<{ ext_id: string }>(`ss_sent?order_id=eq.${order.id}&kind=eq.billz&ext_id=not.is.null&select=ext_id`, { method: "DELETE" });
      if (!mine[0]) continue;
      try { await billzFree(access, mine[0].ext_id); } catch (error) {
        wrong(error, order);
        await db("ss_sent?select=order_id", { method: "POST", body: { order_id: order.id, kind: "billz", site_id: site, ext_id: mine[0].ext_id } }).catch(() => null);
      }
    }
    for (const order of fresh) {
      if (sent.has(order.id)) await db(`ss_sent?order_id=eq.${order.id}&kind=eq.billz&ext_id=is.null&select=order_id`, { method: "DELETE" });
      try { await db("ss_sent?select=order_id", { method: "POST", body: { order_id: order.id, kind: "billz", site_id: site } }); }
      catch (error) { if (error instanceof DbError && error.code === "23505") continue; throw error; }
      const goods = new Map<string, number>();
      for (const one of order.taken!) if (one.ext) goods.set(one.ext, (goods.get(one.ext) ?? 0) + one.qty);
      try {
        const ext = await billzHold(access, shops, [...goods].map(([ext, qty]) => ({ ext, qty })), `Sayt buyurtmasi №${order.number}, ${order.customer}, ${order.phone}`);
        await db(`ss_sent?order_id=eq.${order.id}&kind=eq.billz&select=order_id`, { method: "PATCH", body: { ext_id: ext } });
      } catch (error) {
        await db(`ss_sent?order_id=eq.${order.id}&kind=eq.billz&select=order_id`, { method: "DELETE" });
        if (wrong(error, order) === "rights") break;
      }
    }
    if (problem !== row.problem) await patchLink(row.id, { problem });
  } catch (error) {
    await troubled(row, error);
  }
}

async function amoReady(row: Row, origin: string): Promise<AmoSecret> {
  const secret = secretOf<AmoSecret>(row);
  if ((secret.until ?? 0) > Date.now() + 300_000) return secret;
  try {
    const next = await amoToken(secret, origin);
    await patchLink(row.id, { secret: seal(next) });
    return next;
  } catch (error) {
    // Yangilash kaliti bir martalik: boshqa so'rov ulgurgan bo'lsa, yangisi bazada turibdi.
    const [again] = await db<Row>(`ss_links?id=eq.${row.id}&select=*`);
    const other = again ? secretOf<AmoSecret>(again) : null;
    if (other?.access && other.access !== secret.access) return other;
    throw error;
  }
}

const ORDER = "id,number,customer,phone,address,note,items,total,payment,created_at,paid_at";
/** Sends every order that has not reached the CRM yet, so a failed one goes with the next. */
export async function sendOrders(site: string, origin: string, limit = 40) {
  const rows = (await linksOf(site, "&kind=in.(amocrm,bitrix)&state=eq.ulangan").catch(() => [])).filter((row) => row.info.from);
  for (const row of rows) {
    try {
      const old = new Date(Date.now() - 10 * 60_000).toISOString();
      await db(`ss_sent?site_id=eq.${site}&kind=eq.${row.kind}&ext_id=is.null&at=lt.${encodeURIComponent(old)}&select=order_id`, { method: "DELETE" });
      const orders = await db<CrmOrder>(`ss_orders?site_id=eq.${site}&created_at=gte.${encodeURIComponent(row.info.from!)}&order=created_at.desc&limit=200&select=${ORDER}`);
      if (!orders.length) continue;
      const sent = new Set((await db<{ order_id: string }>(`ss_sent?site_id=eq.${site}&kind=eq.${row.kind}&order=at.desc&limit=1000&select=order_id`)).map((one) => one.order_id));
      const waiting = orders.filter((one) => !sent.has(one.id)).slice(-limit).reverse();
      if (!waiting.length) continue;
      const [head] = await db<{ currency: string | null }>(`ss_sites?id=eq.${site}&select=currency:data->style->>currency`);
      const amo = row.kind === "amocrm" ? await amoReady(row, origin) : null;
      for (const order of waiting) {
        try { await db("ss_sent?select=order_id", { method: "POST", body: { order_id: order.id, kind: row.kind, site_id: site } }); }
        catch (error) { if (error instanceof DbError && error.code === "23505") continue; throw error; }
        try {
          const ext = amo ? await amoSend(amo, order) : await bitrixSend(secretOf<BitrixSecret>(row), order, head?.currency || "uzs");
          await db(`ss_sent?order_id=eq.${order.id}&kind=eq.${row.kind}&select=order_id`, { method: "PATCH", body: { ext_id: ext } });
        } catch (error) {
          await db(`ss_sent?order_id=eq.${order.id}&kind=eq.${row.kind}&select=order_id`, { method: "DELETE" });
          throw error;
        }
      }
      await patchLink(row.id, { problem: "", synced_at: new Date().toISOString() });
    } catch (error) {
      await troubled(row, error);
    }
  }
}

// ---- Mijozning karta orqali to'lovi ----
export type OrderPay = { id: string; order_id: string; site_id: string; amount: number; payment_id: string; status: "pending" | "paid" | "cancel"; expire_at: string };
export const PAYCOLS = "id,order_id,site_id,amount,payment_id,status,expire_at";
export const hamyonShop = async (site: string) => {
  const row = await linkOf(site, "hamyon");
  return row?.state === "ulangan" ? { row, shop: secretOf<HamyonShop>(row) } : null;
};
export async function openOrderPay(site: string, order: { id: string; number: number; total: number }) {
  const link = await hamyonShop(site);
  if (!link || !(order.total > 0)) return null;
  try {
    const opened = await openPayment(`B-${order.number}`, Math.round(order.total), link.shop);
    const expire = opened.expire_at * 1000;
    const [pay] = await db<OrderPay>(`ss_order_pays?select=${PAYCOLS}`, { method: "POST", body: { order_id: order.id, site_id: site, amount: opened.amount, payment_id: opened.payment_id, expire_at: new Date(expire).toISOString() } });
    if (link.row.problem) await patchLink(link.row.id, { problem: "" });
    return { id: pay.id, amount: opened.amount, card: opened.card, expire };
  } catch (error) {
    console.error("mijoz to'lovi:", error instanceof Error ? error.message : error);
    await patchLink(link.row.id, { problem: "Oxirgi to'lov ochilmadi. HamyonAPI'da do'koningiz va kartangiz ulanganini tekshiring." }).catch(() => null);
    return null;
  }
}
/** Asks HamyonAPI itself and writes down what it says. */
export async function lookOrderPay(pay: OrderPay, shop?: HamyonShop): Promise<OrderPay["status"]> {
  if (pay.status === "paid") return "paid";
  const known = shop ?? (await hamyonShop(pay.site_id))?.shop;
  if (!known) return pay.status;
  const now = await paymentStatus(pay.payment_id, Number(pay.amount), known);
  if (now === "paid") {
    await db(`ss_orders?id=eq.${pay.order_id}&paid_at=is.null&select=id`, { method: "PATCH", body: { paid_at: new Date().toISOString(), payment: "karta" } });
    await db(`ss_order_pays?id=eq.${pay.id}&select=id`, { method: "PATCH", body: { status: "paid" } });
  } else if (now === "cancel" && pay.status === "pending") await db(`ss_order_pays?id=eq.${pay.id}&status=eq.pending&select=id`, { method: "PATCH", body: { status: "cancel" } });
  return now;
}
export async function closeOrderPay(pay: OrderPay) {
  const link = await hamyonShop(pay.site_id);
  if (!link || pay.status !== "pending") return pay.status;
  await cancelPayment(pay.payment_id, link.shop).catch(() => null);
  return lookOrderPay(pay, link.shop);
}
/** The customer closed the page but had paid: found when the owner opens the panel. */
export async function settleOpenPays(site: string) {
  const open = await db<OrderPay>(`ss_order_pays?site_id=eq.${site}&status=eq.pending&order=created_at.desc&limit=20&select=${PAYCOLS}`).catch(() => []);
  if (!open.length) return;
  const link = await hamyonShop(site).catch(() => null);
  if (link) for (const pay of open) await lookOrderPay(pay, link.shop).catch(() => null);
}
