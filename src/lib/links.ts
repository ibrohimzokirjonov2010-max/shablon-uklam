import type { Product } from "@/lib/data/types";

/** Programs a shop can be connected to. Shared by the panel and the server; holds no keys. */
export type LinkKind = "hamyon" | "billz" | "amocrm" | "bitrix";
export type LinkShop = { id: string; name: string };
export type LinkInfo = {
  /** BILLZ: the branches of the company, the chosen one ("" = all) and how many goods the till has. */
  shops?: LinkShop[]; shop?: string; count?: number; goods?: number; /** All changes up to this time are on the site. */ since?: string;
  /** CRM: orders made after this time are sent. */
  from?: string; sent?: number;
  /** HamyonAPI: last digits of the card the money comes to. */
  card?: string;
};
export type Link = { kind: LinkKind; state: "kutilmoqda" | "ulangan" | "xato"; title: string; problem: string; info: LinkInfo; synced_at: string | null };
export type LinksAnswer = { links: Link[]; site: string };
/** What came from the till: goods ready for the site and why the rest stayed. */
export type GoodsAnswer = { goods: Product[]; skipped: { empty: number; price: number; more: number } };

export const MAX_GOODS = 1500;
const key = (sku: string | undefined) => (sku ?? "").trim().toLowerCase();

/** Takes price and count from the till, keeps the owner's own name, picture and text. */
export function followTill(old: Product, fresh: Product): Product {
  const active = fresh.stock <= 0 ? false : old.stock <= 0 ? true : old.active;
  return { ...old, ext: fresh.ext, price: fresh.price, salePrice: fresh.salePrice, stock: fresh.stock, sizes: fresh.variants || old.variants ? fresh.sizes : old.sizes, colors: fresh.variants || old.variants ? fresh.colors : old.colors, variants: fresh.variants, active, autoOut: true };
}

/** Puts the till's goods into the site: known ones are renewed, a card with the same article number is joined, the rest are added at the end. What the till no longer has goes off sale. */
export function joinGoods(mine: Product[], fresh: Product[]) {
  const byExt = new Map(fresh.map((one) => [one.ext, one]));
  const bySku = new Map(fresh.filter((one) => key(one.sku)).map((one) => [key(one.sku), one]));
  const used = new Set<string>();
  let renewed = 0;
  const kept = mine.map((one) => {
    const match = (one.ext && byExt.get(one.ext)) || (!one.ext && !one.portions?.length && bySku.get(key(one.sku))) || null;
    if (!match && one.ext) return { ...one, stock: 0, active: false, variants: one.variants?.map((part) => ({ ...part, stock: 0 })) };
    if (!match || used.has(match.ext!)) return one;
    used.add(match.ext!);
    renewed += 1;
    return { ...followTill(one, match), image: one.image || match.image };
  });
  const added = fresh.filter((one) => !used.has(one.ext!));
  return { products: [...kept, ...added], added: added.length, renewed };
}
