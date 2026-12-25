import { db, dbFail, dbOn, fail, sameOrigin } from "@/lib/db";
import { follow, patchDomain, pointed, type Domain } from "@/lib/domain-db";
import { autoOn } from "@/lib/vercel";

/** Domains for the team; src/proxy.ts lets in only those who know ADMIN_PASSWORD. PATCH {id, act}: "olindi" bought at the registrar, "band" could not be bought, "ulandi" tied by hand, "qara" look again. */
export async function GET() {
  if (!dbOn) return fail("off", 503);
  try {
    const list = await db<Domain>("ss_domains?order=created_at.desc&limit=300&select=*,site:ss_sites(name,slug,owner_phone,person:ss_people(name,phone))");
    return Response.json({ auto: autoOn, list }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as { id?: unknown; act?: unknown } | null;
  if (typeof body?.id !== "string" || !/^[0-9a-f-]{36}$/.test(body.id)) return fail("input", 400);
  try {
    const [one] = await db<Domain>(`ss_domains?id=eq.${body.id}&select=*`);
    if (!one) return fail("none", 404);
    if (body.act === "olindi" && one.state === "olinmoqda") {
      const until = new Date();
      until.setFullYear(until.getFullYear() + 1);
      await follow(await patchDomain(one.id, { state: "kutilmoqda", until: until.toISOString() })).catch((error) => console.error("domen:", error));
    } else if (body.act === "band" && one.state === "olinmoqda") await patchDomain(one.id, { state: "band" });
    else if (body.act === "ulandi" && one.state === "kutilmoqda") {
      if (!(await pointed(one.name))) return fail("dns", 409);
      await patchDomain(one.id, { state: "ulandi", attached: true });
    } else if (body.act === "qara") await follow(one);
    else return fail("input", 400);
    return Response.json({ ok: true });
  } catch (error) {
    return dbFail(error);
  }
}
