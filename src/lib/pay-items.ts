import { DOMAIN_YEAR } from "@/lib/domain";
import { PANEL, PLANS } from "@/lib/format";
import type { PlanId } from "@/lib/data/types";

/** What an owner can pay Sayt Studio for. The server counts the sum itself; the browser only names the item. */
export type PayItem = `sayt-${PlanId}` | "panel-oy" | "panel-yil" | "domen-uz" | "domen-com";
export type PayState = { on: boolean; plan: PlanId | null; until: string | null; open: { id: string; number: number } | null; paid: { number: number; item: PayItem; amount: number; paid_at: string }[] };
export const ITEMS: PayItem[] = [...PLANS.map((one) => `sayt-${one.id}` as const), "panel-oy", "panel-yil", "domen-uz", "domen-com"];
export const itemName = (item: PayItem) => (item.startsWith("domen-") ? `.${item.slice(6)} domeni, 1 yil` : item === "panel-oy" ? "Boshqaruv paneli, 1 oy" : item === "panel-yil" ? "Boshqaruv paneli, 12 oy" : `"${PLANS.find((one) => `sayt-${one.id}` === item)?.name}" sayti`);

/** The sum in so'm; 0 when there is nothing to pay. A bigger site costs only the difference. */
export function priceOf(item: PayItem, plan: PlanId | null) {
  if (item === "domen-uz" || item === "domen-com") return DOMAIN_YEAR[item === "domen-uz" ? "uz" : "com"];
  if (item === "panel-oy") return PANEL.monthly;
  if (item === "panel-yil") return PANEL.yearly * 12;
  const once = (id: string | null) => PLANS.find((one) => one.id === id)?.once ?? 0;
  return Math.max(0, once(item.slice(5)) - once(plan));
}
