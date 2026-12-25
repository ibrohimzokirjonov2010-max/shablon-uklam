import { createHmac } from "node:crypto";
import { followTill, MAX_GOODS, type GoodsAnswer, type LinkShop } from "@/lib/links";
import type { Product, Variant } from "@/lib/data/types";

/** BILLZ 2.0: the shop's till and stock. Only reads. Server only. */
const BASE = (process.env.BILLZ_URL || "https://api-admin.billz.ai").replace(/\/$/, "");
const PLATFORM = "7d4a4c38-dd84-4902-b744-0488b80a4c01";
const PAGE = 300;
export type BillzSecret = { token: string; access?: string; until?: number };
/** "key": BILLZ does not know this key any more; "rights": the key may not do this; "short": not enough goods. */
export class LinkError extends Error { constructor(public why: "key" | "busy" | "down" | "rights" | "short", message: string = why) { super(message); } }
const rest = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function ask<T>(path: string, init: { access?: string; body?: unknown } = {}, tries = 4): Promise<T> {
  for (let at = 0; ; at += 1) {
    const response = await fetch(`${BASE}${path}`, {
      method: init.body ? "POST" : "GET", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(20_000),
      headers: { Accept: "application/json", "platform-id": PLATFORM, ...(init.body ? { "Content-Type": "application/json" } : {}), ...(init.access ? { Authorization: `Bearer ${init.access}` } : {}) },
      body: init.body ? JSON.stringify(init.body) : undefined,
    }).catch(() => null);
    // Sekundiga ikkitadan ko'p so'rasa, BILLZ 429 qaytaradi.
    if ((!response || response.status === 429 || response.status >= 500) && at < tries - 1) { await rest(700 * 2 ** at); continue; }
    if (!response) throw new LinkError("down");
    if (response.status === 429) throw new LinkError("busy");
    if ([400, 401, 403, 404].includes(response.status)) throw new LinkError(init.body || response.status === 401 || response.status === 403 ? "key" : "down", `billz ${response.status}`);
    if (!response.ok) throw new LinkError("down", `billz ${response.status}`);
    const answer = (await response.json().catch(() => null)) as T | null;
    if (!answer) throw new LinkError("down", "billz javobi");
    return answer;
  }
}

/** The key given by the owner is changed for a pass that lives 15 days; it is taken anew a day before it ends. */
export async function billzLogin(secret: BillzSecret): Promise<BillzSecret> {
  if (secret.access && (secret.until ?? 0) > Date.now() + 86_400_000) return secret;
  const { data } = await ask<{ data?: { access_token?: string; expires_in?: number } | null }>("/v1/auth/login", { body: { secret_token: secret.token } });
  if (!data?.access_token) throw new LinkError("key");
  return { token: secret.token, access: data.access_token, until: Date.now() + (Number(data.expires_in) || 86_400) * 1000 };
}

type Raw = {
  id: string; parent_id?: string | null; is_variative?: boolean; name?: string; sku?: string; barcode?: string; description?: string; brand_name?: string;
  categories?: { name?: string }[] | null; main_image_url?: string; main_image_url_full?: string; photos?: { photo_url?: string; is_main?: boolean }[] | null;
  shop_measurement_values?: { shop_id: string; shop_name?: string; active_measurement_value?: number }[] | null;
  shop_prices?: { shop_id: string; retail_price?: number; retail_currency?: string; promo_price?: number }[] | null;
  product_attributes?: { attribute_name?: string; attribute_value?: string }[] | null;
};
type Page = { count?: number; products?: Raw[] | null };
const pageOf = (access: string, page: number, limit: number, since?: string) => ask<Page>(`/v2/products?limit=${limit}&page=${page}&include_empty_stocks=true${since ? `&last_updated_date=${encodeURIComponent(since)}` : ""}`, { access });

/** How many goods there are and which branches they lie in. */
export async function billzLook(access: string): Promise<{ count: number; shops: LinkShop[] }> {
  const { count, products } = await pageOf(access, 1, 100);
  const shops = new Map<string, string>();
  for (const one of products ?? []) for (const row of one.shop_measurement_values ?? []) if (row.shop_id) shops.set(row.shop_id, row.shop_name || "Do'kon");
  return { count: Number(count) || products?.length || 0, shops: [...shops].slice(0, 60).map(([id, name]) => ({ id, name: name.slice(0, 80) })) };
}

const text = (value: unknown, limit: number) => (typeof value === "string" ? value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, limit) : "");
const SIZE = /razmer|размер|size|o.?lcham|ўлчам/i;
const COLOR = /цвет|color|colour|rang|ранг/i;
const attribute = (raw: Raw, test: RegExp) => text(raw.product_attributes?.find((one) => test.test(one.attribute_name ?? ""))?.attribute_value, 40).replace(/,/g, " ");

const sign = (url: string) => createHmac("sha256", process.env.SESSION_SECRET || process.env.SUPABASE_SECRET_KEY || "").update(`rasm:${url}`).digest("base64url").slice(0, 24);
export const goodPicture = (url: string, mac: string) => mac.length === 24 && sign(url) === mac;
/** BILLZ asks not to show pictures straight from its own store, so they go through ours and stay in the cache. */
function picture(raw: Raw) {
  const url = raw.main_image_url_full || raw.main_image_url || raw.photos?.find((one) => one.is_main)?.photo_url || raw.photos?.[0]?.photo_url || "";
  if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/[^\s]+$/i.test(url) || url.length > 600) return "";
  return `/api/ulanish/rasm?u=${encodeURIComponent(url)}&s=${sign(url)}`;
}

type One = { raw: Raw; price: number; sale?: number; stock: number };
/** Price and count in the chosen branch; with no branch chosen the counts are added up and the highest price is taken. */
function costOf(raw: Raw, shop: string, currency: "uzs" | "usd"): One | null {
  const prices = (raw.shop_prices ?? []).filter((one) => (!shop || one.shop_id === shop) && Number(one.retail_price) > 0 && (one.retail_currency || "UZS").toLowerCase() === currency);
  if (!prices.length) return null;
  const best = prices.reduce((a, b) => (Number(b.retail_price) > Number(a.retail_price) ? b : a));
  const price = Math.round(Number(best.retail_price));
  const promo = Math.round(Number(best.promo_price) || 0);
  const stock = (raw.shop_measurement_values ?? []).filter((one) => !shop || one.shop_id === shop).reduce((sum, one) => sum + Math.max(0, Number(one.active_measurement_value) || 0), 0);
  return { raw, price, ...(promo > 0 && promo < price ? { sale: promo } : {}), stock: Math.floor(stock) };
}

const idOf = (ext: string) => `bz-${ext.replace(/[^a-z0-9]/gi, "").slice(0, 32)}`;
function single({ raw, price, sale, stock }: One, extra = ""): Product {
  const ext = `billz:${raw.id}`;
  const [size, color] = [attribute(raw, SIZE), attribute(raw, COLOR)];
  return {
    id: idOf(raw.id), ext, name: (text(raw.name, 120) || "Nomsiz tovar") + extra, sku: text(raw.sku, 60) || text(raw.barcode, 60), category: text(raw.categories?.[0]?.name, 60) || "Boshqa",
    price, ...(sale ? { salePrice: sale } : {}), stock, active: stock > 0, autoOut: true, image: picture(raw), description: text(raw.description, 400), sizes: size ? [size] : [], colors: color ? [color] : [], ...(text(raw.brand_name, 60) ? { brand: text(raw.brand_name, 60) } : {}),
  };
}

/** Sizes and colours of one model become one card. When their prices differ they stay separate, so nothing is sold at a wrong price. */
export function toGoods(raws: Raw[], shop: string, currency: "uzs" | "usd") {
  let price = 0;
  const groups = new Map<string, One[]>();
  for (const raw of raws) {
    const one = raw?.id ? costOf(raw, shop, currency) : null;
    if (!one) { price += 1; continue; }
    const group = raw.is_variative && raw.parent_id ? `m:${raw.parent_id}` : raw.id;
    groups.set(group, [...(groups.get(group) ?? []), one]);
  }
  const goods = [...groups].flatMap(([group, list]): Product[] => {
    if (!group.startsWith("m:")) return list.map((one) => single(one));
    const variants: Variant[] = list.map(({ raw, stock }) => ({ size: attribute(raw, SIZE), color: attribute(raw, COLOR), sku: text(raw.sku, 60), stock, ext: raw.id }));
    const names = new Set(variants.map((one) => `${one.size}|${one.color}`));
    const same = list.every((one) => one.price === list[0].price && one.sale === list[0].sale) && names.size === list.length && !names.has("|");
    if (!same) return list.map((one, index) => { const mark = [variants[index].size, variants[index].color].filter(Boolean).join(", "); return single(one, mark ? ` (${mark})` : ""); });
    const base = single(list.find((one) => picture(one.raw)) ?? list[0]);
    const parent = group.slice(2);
    const stock = variants.reduce((sum, one) => sum + one.stock, 0);
    const uniq = (values: string[]) => [...new Set(values.filter(Boolean))];
    return [{ ...base, id: idOf(parent), ext: `billz:${parent}`, stock, active: stock > 0, sizes: uniq(variants.map((one) => one.size)), colors: uniq(variants.map((one) => one.color)), variants }];
  });
  return { goods, price };
}

async function readAll(access: string, since?: string) {
  const raws: Raw[] = [];
  for (let page = 1; page <= 60; page += 1) {
    if (page > 1) await rest(550);
    const { count, products } = await pageOf(access, page, PAGE, since);
    raws.push(...(products ?? []));
    if (!products?.length || products.length < PAGE || raws.length >= (Number(count) || Infinity)) break;
  }
  return raws;
}

/** Goods that are in stock. The ones already on the site come first, so the limit never drops them. */
export async function billzGoods(access: string, shop: string, currency: "uzs" | "usd", known: Set<string>): Promise<GoodsAnswer> {
  const { goods, price } = toGoods(await readAll(access), shop, currency);
  const here = goods.filter((one) => one.stock > 0).sort((a, b) => Number(known.has(b.ext!)) - Number(known.has(a.ext!)));
  return { goods: here.slice(0, MAX_GOODS), skipped: { empty: goods.length - here.length, price, more: Math.max(0, here.length - MAX_GOODS) } };
}

/** How many pieces of each till product are already promised to orders the till does not know about. */
export type Held = Map<string, number>;
const off = (held: Held, raw: string | undefined, stock: number) => Math.max(0, stock - (raw ? held.get(raw) ?? 0 : 0));
export function lessHeld(product: Product, held: Held): Product {
  if (!held.size || !product.ext) return product;
  const variants = product.variants?.map((one) => ({ ...one, stock: off(held, one.ext, one.stock) }));
  const stock = variants ? variants.reduce((sum, one) => sum + one.stock, 0) : off(held, product.ext.slice(6), product.stock);
  return { ...product, ...(variants ? { variants } : {}), stock, active: product.active && stock > 0 };
}

/** What changed in the till since the given time, as a rule for the site's goods. */
export async function billzChanges(access: string, shop: string, currency: "uzs" | "usd", since: Date, mine: Product[]): Promise<((goods: Product[], held: Held) => Product[]) | null> {
  const raws = await readAll(access, since.toISOString().slice(0, 19).replace("T", " "));
  if (!raws.length) return null;
  const ones = new Map(raws.flatMap((raw) => { const one = costOf(raw, shop, currency); return one ? [[raw.id, one] as const] : []; }));
  const parents = new Map(mine.flatMap((product) => (product.variants && product.ext ? [[product.ext.slice(6), product] as const] : [])));
  // Modelning narxi o'zgarsa yoki yangi o'lchami qo'shilsa, hammasi qayta o'qiladi: bitta o'lchamga qarab narx qo'yilmaydi.
  const whole = raws.some((raw) => {
    const card = raw.is_variative && raw.parent_id ? parents.get(raw.parent_id) : undefined;
    const one = ones.get(raw.id);
    return Boolean(card && one && (one.price !== card.price || one.sale !== card.salePrice || !card.variants!.some((part) => part.ext === raw.id)));
  });
  if (whole) {
    const fresh = new Map(toGoods(await readAll(access), shop, currency).goods.map((one) => [one.ext, one]));
    return (goods, held) => goods.map((one) => { const match = one.ext ? fresh.get(one.ext) : undefined; return match ? followTill(one, lessHeld(match, held)) : one; });
  }
  return (goods, held) => goods.map((product) => {
    if (!product.ext) return product;
    if (product.variants) {
      if (!product.variants.some((part) => part.ext && ones.has(part.ext))) return product;
      const variants = product.variants.map((part) => { const one = part.ext ? ones.get(part.ext) : undefined; return one ? { ...part, stock: off(held, part.ext, one.stock) } : part; });
      return followTill(product, { ...product, variants, stock: variants.reduce((sum, part) => sum + part.stock, 0) });
    }
    const one = ones.get(product.ext.slice(6));
    return one ? followTill(product, { ...product, price: one.price, salePrice: one.sale, stock: off(held, product.ext.slice(6), one.stock) }) : product;
  });
}

// ---- Saytdagi sotuv kassada: ushlab turilgan chek ----
type Reply = { id?: string; data?: { id?: string; error_code?: number; error?: string } | null; error?: { message?: string } | string | null };
/** Selling calls are never repeated by themselves after an unclear answer, so one order never becomes two receipts. */
async function sell(access: string, method: string, path: string, body?: unknown): Promise<Reply> {
  for (let at = 0; ; at += 1) {
    await rest(520);
    const response = await fetch(`${BASE}${path}`, { method, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(25_000), headers: { Accept: "application/json", "Content-Type": "application/json", "Billz-Response-Channel": "HTTP", "platform-id": PLATFORM, Authorization: `Bearer ${access}` }, body: body ? JSON.stringify(body) : undefined }).catch(() => null);
    if (response?.status === 429 && at < 4) { await rest(900 * 2 ** at); continue; }
    if (!response) throw new LinkError("down");
    const answer = (await response.json().catch(() => null)) as Reply | null;
    if (response.status === 401 || response.status === 403) throw new LinkError("rights", `billz ${path} ${response.status}`);
    if (!response.ok) throw new LinkError(answer?.data?.error_code === 20016 ? "short" : answer?.data?.error_code === 20116 ? "rights" : "down", `billz ${path} ${response.status} ${answer?.data?.error_code ?? ""}`);
    return answer ?? {};
  }
}
const drop = (access: string, order: string) => sell(access, "DELETE", `/v2/order/${order}`);

/** Puts the order aside in the till: its goods leave the free stock there and the cashier sees the receipt. Tries the branches one by one. */
export async function billzHold(access: string, shops: string[], goods: { ext: string; qty: number }[], comment: string) {
  let last: unknown = new LinkError("short");
  for (const shop of shops) {
    let order = "";
    try {
      const { cash_boxes } = await ask<{ cash_boxes?: { id: string }[] | null }>(`/v1/cash-box?shop_id=${encodeURIComponent(shop)}&limit=10`, { access });
      const made = await sell(access, "POST", "/v2/order", { shop_id: shop, ...(cash_boxes?.[0] ? { cashbox_id: cash_boxes[0].id } : {}) });
      order = made.data?.id ?? made.id ?? "";
      if (!order) throw new LinkError("down", "billz chek raqami yo'q");
      for (const one of goods) await sell(access, "POST", `/v2/order-product/${order}`, { product_id: one.ext, sold_measurement_value: one.qty });
      await sell(access, "POST", "/v2/order/create_postpone", { order_id: order, time: new Date(Date.now() + 30 * 86_400_000).toISOString().slice(0, 19).replace("T", " "), comment: comment.slice(0, 200) });
      return order;
    } catch (error) {
      last = error;
      if (order) await drop(access, order).catch(() => null);
      if (!(error instanceof LinkError) || error.why !== "short") break;
    }
  }
  throw last;
}
/** The order was cancelled: the receipt is taken off hold and thrown away. */
export async function billzFree(access: string, order: string) {
  await sell(access, "POST", "/v2/order/return-postpone", { order_id: order });
  await drop(access, order);
}
