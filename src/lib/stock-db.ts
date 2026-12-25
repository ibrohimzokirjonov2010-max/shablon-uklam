import { db } from "@/lib/db";
import type { Product, Promo, SiteStyle } from "@/lib/data/types";

/** Server only: the site's goods change one after another, so two orders never take the same last piece. */
export type SiteData = { niche?: string; products: Product[]; promos?: Promo[]; style?: SiteStyle; sections?: { type: string; data: Record<string, unknown> }[] };
type Row = { id: string; updated_at: string; data: SiteData };

/** `change` sees the newest copy and returns the new goods, or null to leave them. False: the site is gone or too busy. */
export async function changeGoods(site: string, change: (data: SiteData) => Product[] | null) {
  for (let at = 0; at < 12; at += 1) {
    const [row] = await db<Row>(`ss_sites?id=eq.${site}&select=id,updated_at,data`);
    if (!row) return false;
    const products = change(row.data);
    if (!products) return true;
    const time = new Date(Math.max(Date.now(), Date.parse(row.updated_at) + 1)).toISOString();
    const done = await db(`ss_sites?id=eq.${site}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=id`, { method: "PATCH", body: { data: { ...row.data, products }, updated_at: time } });
    if (done.length) return true;
    await new Promise((next) => setTimeout(next, 30 + Math.random() * 90));
  }
  return false;
}
