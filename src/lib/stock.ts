import type { Product, Section, Taken } from "@/lib/data/types";
import type { Choice } from "@/lib/goods";

/** The count of goods: one set of rules for the site, the server and the panel. */
type Shop = { niche?: string; sections: Pick<Section, "type" | "data">[] };
const NICHES = new Set(["kiyim", "atir", "boshqa"]);

/** Shops count pieces; a cafe, a clinic and services do not. Goods that came from a till are always counted. A poured perfume does not take a bottle. */
export function counts(shop: Shop, product: Product, portion?: string) {
  if (product.portions?.length && !(portion ?? "").endsWith(" flakon")) return false;
  if (product.ext) return true;
  return NICHES.has(shop.niche ?? "") && !shop.sections.some((section) => section.type === "products" && section.data.cardStyle === "service");
}

/** The sizes and colours an order line may take from, the fullest first. */
function fits(product: Product, { portion, color }: Choice) {
  const size = product.portions?.length ? "" : portion || "";
  return (product.variants ?? []).map((one, index) => ({ one, index })).filter(({ one }) => (!size || one.size === size) && (!color || one.color === color)).sort((a, b) => b.one.stock - a.one.stock);
}
/** How many pieces of this choice can be sold now; Infinity when the shop does not count. */
export function leftOf(shop: Shop, product: Product, choice: Choice = {}) {
  if (!counts(shop, product, choice.portion)) return Infinity;
  if (!product.variants?.length) return Math.max(0, product.stock);
  return fits(product, choice)[0]?.one.stock ?? 0;
}
/** Nothing of it is left, in any size. */
export const soldOut = (shop: Shop, product: Product) => counts(shop, product, product.portions?.find((one) => one.name.endsWith(" flakon"))?.name ?? "") && !(product.portions ?? []).some((one) => !one.name.endsWith(" flakon")) && product.stock <= 0;

function moved(product: Product, size: string, color: string, qty: number): Product {
  const at = product.variants?.findIndex((one) => one.size === size && one.color === color) ?? -1;
  const variants = at < 0 ? product.variants : product.variants!.map((one, index) => (index === at ? { ...one, stock: Math.max(0, one.stock + qty) } : one));
  const stock = at < 0 ? Math.max(0, product.stock + qty) : variants!.reduce((sum, one) => sum + one.stock, 0);
  // Tugasa o'zi yashirinadigan tovar qaytsa, yana ko'rinadi.
  const active = !product.autoOut ? product.active : stock <= 0 ? false : product.stock <= 0 ? true : product.active;
  return { ...product, ...(variants ? { variants } : {}), stock, active };
}

export type Want = Choice & { id: string; qty: number };
/** Takes an order out of the stock. "short": there is not enough of something, and nothing is taken. */
export function takeOut(shop: Shop, products: Product[], wants: Want[]): { products: Product[]; taken: Taken[] } | { short: string } {
  const now = new Map(products.map((one) => [one.id, one]));
  const taken: Taken[] = [];
  for (const want of wants) {
    const product = now.get(want.id);
    if (!product || !counts(shop, product, want.portion)) continue;
    const left = leftOf(shop, product, want);
    if (left < want.qty) return { short: left ? `${product.name}: omborda ${left} ta qoldi. Sonini kamaytiring.` : `${product.name} tugagan. Uni savatdan olib tashlang.` };
    const variant = product.variants?.length ? fits(product, want)[0].one : null;
    now.set(product.id, moved(product, variant?.size ?? "", variant?.color ?? "", -want.qty));
    const ext = product.ext ? (variant ? variant.ext : product.ext.replace(/^billz:/, "")) : undefined;
    taken.push({ id: product.id, size: variant?.size ?? "", color: variant?.color ?? "", qty: want.qty, ...(ext ? { ext } : {}) });
  }
  return { products: products.map((one) => now.get(one.id)!), taken };
}
/** Gives a cancelled order back to the stock (1) or takes a restored one out again (-1). */
export const putBack = (products: Product[], taken: Taken[], sign: 1 | -1) => products.map((product) => taken.filter((one) => one.id === product.id).reduce((now, one) => moved(now, one.size, one.color, sign * one.qty), product));
