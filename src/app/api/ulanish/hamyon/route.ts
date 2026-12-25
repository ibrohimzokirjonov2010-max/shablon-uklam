import { db, dbOn } from "@/lib/db";
import { goodSign } from "@/lib/hamyon";
import { hamyonShop, lookOrderPay, PAYCOLS, type OrderPay } from "@/lib/links-db";

/** HamyonAPI tells here that a shop's customer has paid. The word itself proves nothing: the status is asked again from HamyonAPI. */
export async function POST(request: Request) {
  if (!dbOn) return Response.json({ error: "off" }, { status: 503 });
  const site = new URL(request.url).searchParams.get("sayt") ?? "";
  const form = new URLSearchParams((await request.text()).slice(0, 4000));
  const read = (name: string) => form.get(name) ?? "";
  if (!/^[0-9a-f-]{36}$/.test(site)) return Response.json({ error: "sayt" }, { status: 400 });
  try {
    const link = await hamyonShop(site);
    // Ulash paytidagi sinov to'lovi ham shu manzilga xabar yuboradi, u hali yozilmagan bo'ladi.
    if (!link) return Response.json({ result: "ok" });
    if (!goodSign(read("payment_id"), read("amount"), read("sign"), link.shop)) return Response.json({ error: "imzo" }, { status: 403 });
    if (read("status") !== "prepare") {
      const [pay] = await db<OrderPay>(`ss_order_pays?payment_id=eq.${encodeURIComponent(read("payment_id"))}&site_id=eq.${site}&select=${PAYCOLS}`);
      if (pay) await lookOrderPay(pay, link.shop);
    }
    return Response.json({ result: "ok" });
  } catch (error) {
    console.error("do'kon to'lovi:", error);
    return Response.json({ error: "keyinroq" }, { status: 502 });
  }
}
