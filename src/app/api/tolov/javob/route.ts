import { db, dbOn } from "@/lib/db";
import { goodSign, hamyonOn } from "@/lib/hamyon";
import { PAY, refresh, type Pay } from "@/lib/pay-db";

/** HamyonAPI calls this address (prepare_url and complete_url) when a payment starts, is paid or runs out. */
export async function POST(request: Request) {
  if (!dbOn || !hamyonOn) return Response.json({ error: "off" }, { status: 503 });
  const form = new URLSearchParams((await request.text()).slice(0, 4000));
  const read = (name: string) => form.get(name) ?? "";
  if (!goodSign(read("payment_id"), read("amount"), read("sign"))) return Response.json({ error: "imzo" }, { status: 403 });
  if (read("status") === "prepare") return Response.json({ result: "ok" });
  try {
    const [pay] = await db<Pay>(`ss_payments?payment_id=eq.${encodeURIComponent(read("payment_id"))}&select=${PAY}`);
    // Imzo holatni qamramaydi, shuning uchun "to'landi" degan so'z HamyonAPI'ning o'zidan qayta so'raladi.
    if (pay) await refresh(pay);
    return Response.json({ result: "ok" });
  } catch (error) {
    // 2xx bo'lmasa, HamyonAPI bir ozdan keyin qayta yuboradi.
    console.error("tolov javobi:", error);
    return Response.json({ error: "keyinroq" }, { status: 502 });
  }
}
