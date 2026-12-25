import { db } from "@/lib/db";
import { addEvents } from "@/lib/events";
import { som } from "@/lib/format";
import { paymentStatus } from "@/lib/hamyon";
import { itemName, type PayItem } from "@/lib/pay-items";

/** Server only: a payment's life in the database. */
export type Pay = { id: string; number: number; site_id: string; person_id: string | null; item: PayItem; amount: number; payment_id: string | null; status: "pending" | "paid" | "cancel"; expire_at: string | null };
export const PAY = "id,number,site_id,person_id,item,amount,payment_id,status,expire_at";

/** Counts the payment once, however many times it is called. */
export async function settle(pay: Pay, byHand = false) {
  const [done] = await db<Pay>("rpc/ss_pay", { method: "POST", body: { p_id: pay.id, p_hand: byHand } });
  // Sayt puli tushdi: egasi oynani yopib qo'ygan bo'lsa ham, sayti shu zahoti ochiladi.
  if (done && pay.item.startsWith("sayt-")) await db(`ss_sites?id=eq.${pay.site_id}&published=is.false&select=id`, { method: "PATCH", body: { published: true } });
  if (done) await addEvents([{ person_id: pay.person_id, site_id: pay.site_id, kind: "tolov", text: `№${pay.number}: ${itemName(pay.item)}, ${som(pay.amount)}` }]);
  return Boolean(done);
}

/** Looks at HamyonAPI and writes down what it says. */
export async function refresh(pay: Pay): Promise<Pay["status"]> {
  if (pay.status === "paid" || !pay.payment_id) return pay.status;
  const now = await paymentStatus(pay.payment_id, Number(pay.amount));
  if (now === "paid") await settle(pay);
  else if (now === "cancel" && pay.status === "pending") await db(`ss_payments?id=eq.${pay.id}&status=eq.pending&select=id`, { method: "PATCH", body: { status: "cancel" } });
  return now;
}
