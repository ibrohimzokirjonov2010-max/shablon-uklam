import { db } from "@/lib/db";
import { lengthOf, whenOf, type Taken } from "@/lib/booking";
import type { Product } from "@/lib/data/types";

/** Visits already booked through the site on this day, without anyone's name. */
export async function takenOn(site: { id: string; data: { products: Product[] } }, date: string): Promise<Taken> {
  const day = encodeURIComponent(`Vaqt: ${date.split("-").reverse().join(".")} `);
  const rows = await db<{ note: string; items: { id: string }[] }>(`ss_orders?site_id=eq.${site.id}&status=neq.bekor&note=like.${day}*&limit=500&select=note,items`);
  return rows.flatMap((row): Taken => {
    const when = whenOf(row.note);
    return when ? [[when.time, lengthOf(row.items.map((item) => site.data.products.find((one) => one.id === item.id)))]] : [];
  });
}
