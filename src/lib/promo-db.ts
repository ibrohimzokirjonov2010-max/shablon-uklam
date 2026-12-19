import { db } from "@/lib/db";
import { cleanCode, codeLine, promoProblem, todayNumber } from "@/lib/checkout";
import type { Promo } from "@/lib/data/types";

/** Checks one code against the site's own list and its past orders. Server only. */
export async function checkPromo(site: { id: string; data: { promos?: Promo[] } }, raw: unknown, goods: number, phone: string) {
  const code = cleanCode(raw);
  const promo = site.data.promos?.find((one) => one.code === code);
  const rows = (filter: string) => db<{ id: string }>(`ss_orders?site_id=eq.${site.id}&status=neq.bekor&${filter}&select=id`);
  const used = promo?.limit ? (await rows(`items=cs.${encodeURIComponent(JSON.stringify([{ name: codeLine(code) }]))}`)).length : 0;
  const orders = promo?.newOnly && phone ? (await rows(`phone=eq.${encodeURIComponent(phone)}`)).length : 0;
  const problem = promoProblem(promo, { goods, used, orders, today: todayNumber() });
  return problem ? { problem } : { promo: promo! };
}
