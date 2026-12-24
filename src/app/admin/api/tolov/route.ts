import { db, dbFail, dbOn, fail, sameOrigin } from "@/lib/db";
import { hamyonOn } from "@/lib/hamyon";
import { PAY, refresh, settle, type Pay } from "@/lib/pay-db";

/** Payments for the team; src/proxy.ts lets in only those who know ADMIN_PASSWORD. PATCH {id, hand}: checks again, or marks as paid by hand. */
export async function GET() {
  if (!dbOn) return fail("off", 503);
  try {
    return Response.json({ on: hamyonOn, payments: await db("ss_payments?order=created_at.desc&limit=500&select=id,number,item,amount,status,by_hand,created_at,paid_at,site:ss_sites(name,slug)") }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as { id?: unknown; hand?: unknown } | null;
  if (typeof body?.id !== "string" || !/^[0-9a-f-]{36}$/.test(body.id)) return fail("input", 400);
  try {
    const [pay] = await db<Pay>(`ss_payments?id=eq.${body.id}&select=${PAY}`);
    if (!pay) return fail("none", 404);
    if (body.hand === true) { await settle(pay, true); return Response.json({ status: "paid" }); }
    if (!hamyonOn) return fail("off", 503);
    return Response.json({ status: await refresh(pay) });
  } catch (error) {
    return dbFail(error);
  }
}
