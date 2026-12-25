import { changedStore, deviceStore } from "@/lib/device";
import type { AppState, Product } from "@/lib/data/types";
import type { ServerSite } from "@/lib/data/store";

/** Keeps one shop the same on all of the owner's devices: what the server had when this device last sent or took it. */

type Part = Pick<AppState, "sections" | "style" | "products" | "promos">;
type Mark = { at: number; all: string; core: string; /** Counts at that time: whole and by variant. */ counts?: Record<string, number[]> };
const countsOf = (products: Product[]) => Object.fromEntries(products.map((one) => [one.id, [one.stock, ...(one.variants ?? []).map((part) => part.stock)]]));
const store = deviceStore<Record<string, Mark>>("saytstudio-nusxa-v1", {});

function sum(text: string) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  return `${text.length}-${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`;
}
/** The database gives keys back in its own order, so they are sorted before comparing. */
const plain = (value: unknown) => JSON.stringify(value, (_, one) => (one && typeof one === "object" && !Array.isArray(one) ? Object.fromEntries(Object.entries(one).sort(([a], [b]) => (a < b ? -1 : 1))) : one));
export const digest = (value: unknown) => sum(plain(value) ?? "");
/** Counting goods moves only these; everything else is the owner's own edit. */
const bare = (product: Product) => ({ ...product, ...(product.ext ? { price: 0, salePrice: undefined } : null), stock: 0, active: product.autoOut ? true : product.active, variants: product.variants?.map((one) => ({ ...one, stock: 0 })) });
const sumsOf = ({ sections, style, products, promos }: Part) => ({ all: sum(plain([sections, style, products, promos])), core: sum(plain([sections, style, products.map(bare), promos])) });

export const newToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
export const seenAt = (token: string) => store.read()[token.slice(0, 12)]?.at;
export function markCopy(token: string, at: string, part: Part) {
  store.write({ ...store.read(), [token.slice(0, 12)]: { at: Date.parse(at), ...sumsOf(part), counts: countsOf(part.products) } });
}
export function moveMark(from: string, to: string) {
  const { [from.slice(0, 12)]: mark, ...rest } = store.read();
  if (mark) store.write({ ...rest, [to.slice(0, 12)]: mark });
}
/** "same": as on the server; "stock": only the counts differ; "edited": the owner changed something. */
export function driftOf(app: AppState): "new" | "same" | "stock" | "edited" {
  const mark = store.read()[app.token.slice(0, 12)];
  if (!mark) return "new";
  const now = sumsOf(app);
  if (now.core !== mark.core) return "edited";
  if (now.all !== mark.all) return "stock";
  return changedStore.read()[app.activeSiteId] ? "edited" : "same";
}

/** True when the other device only counted goods since this one last looked. */
export const onlyCounted = (token: string, part: Part) => store.read()[token.slice(0, 12)]?.core === sumsOf(part).core;
/** The owner's edits here with the counts from the server. What he added or took away by hand here since the last meeting is added on top, so an order that came meanwhile is not lost. */
export function withCounts(token: string, mine: Product[], server: Product[]) {
  const base = store.read()[token.slice(0, 12)]?.counts ?? {};
  return mine.map((product) => {
    const other = server.find((one) => one.id === product.id);
    if (!other) return product;
    const active = product.autoOut ? other.active : product.active;
    // Kassadan kelgan tovarning narxi ham kassadagidek qoladi.
    const cost = product.ext ? { price: other.price, salePrice: other.salePrice } : null;
    const old = base[product.id];
    const added = (index: number, now: number) => (product.ext || old?.length !== 1 + (product.variants?.length ?? 0) ? 0 : now - old[index]);
    if (!product.variants) return other.variants ? product : { ...product, ...cost, stock: Math.max(0, other.stock + added(0, product.stock)), active };
    const variants = product.variants.map((one, index) => { const part = other.variants?.find((item) => item.size === one.size && item.color === one.color); return part ? { ...one, stock: Math.max(0, part.stock + added(index + 1, one.stock)) } : one; });
    return { ...product, ...cost, variants, stock: variants.reduce((total, one) => total + one.stock, 0), active };
  });
}

/** Remembers the site as it is now; the answer tells later whether only counts have changed since. */
export function sameCore(app: AppState) {
  const token = app.token.slice(0, 12);
  const core = store.read()[token]?.core;
  return () => store.read()[token]?.core === core;
}

export type OwnerCopy = ServerSite & { updated_at: string };
export async function readCopy(token: string): Promise<OwnerCopy | "owner" | null> {
  const response = await fetch("/api/sayt/ega", { headers: { "x-sayt-token": token } }).catch(() => null);
  if (response?.status === 403) return "owner";
  if (!response?.ok) return null;
  const row = (await response.json()) as Omit<OwnerCopy, "token">;
  return row.data?.sections && row.data.style && row.data.products ? { ...row, token } : null;
}
