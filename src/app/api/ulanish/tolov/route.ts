import { db, dbFail, dbOn, fail, sameOrigin, tooMany } from "@/lib/db";
import { closeOrderPay, lookOrderPay, openOrderPay, PAYCOLS, type OrderPay } from "@/lib/links-db";

/** A customer pays an order by card. The payment's long number is known only to the one who made the order. */
const fresh = { headers: { "Cache-Control": "no-store" } };
const one = async (id: unknown) => (typeof id === "string" && /^[0-9a-f-]{36}$/.test(id) ? (await db<OrderPay>(`ss_order_pays?id=eq.${id}&select=${PAYCOLS}`))[0] : undefined);
const idIn = async (request: Request) => ((await request.json().catch(() => null)) as { id?: unknown } | null)?.id;

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "mijoz-tolov", 1500)) return fail("limit", 429);
  try {
    const pay = await one(new URL(request.url).searchParams.get("id"));
    if (!pay) return fail("none", 404);
    return Response.json({ status: await lookOrderPay(pay).catch(() => pay.status) }, fresh);
  } catch (error) { return dbFail(error); }
}

/** The time ran out: the same order gets a new payment. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "mijoz-tolov-yangi", 20)) return fail("limit", 429);
  try {
    const old = await one(await idIn(request));
    if (!old) return fail("none", 404);
    if ((await closeOrderPay(old).catch(() => "pending")) === "paid") return Response.json({ status: "paid" }, fresh);
    const [order] = await db<{ id: string; number: number; total: number; status: string; paid_at: string | null }>(`ss_orders?id=eq.${old.order_id}&select=id,number,total,status,paid_at`);
    if (order?.paid_at) return Response.json({ status: "paid" }, fresh);
    if (!order || order.status === "bekor") return fail("none", 409);
    const pay = await openOrderPay(old.site_id, order);
    return pay ? Response.json({ pay }, fresh) : fail("hamyon", 502);
  } catch (error) { return dbFail(error); }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  try {
    const pay = await one(await idIn(request));
    return pay ? Response.json({ status: await closeOrderPay(pay).catch(() => pay.status) }, fresh) : fail("none", 404);
  } catch (error) { return dbFail(error); }
}
