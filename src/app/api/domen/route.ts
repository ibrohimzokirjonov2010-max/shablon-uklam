import { db, DbError, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { cleanDomain, cleanLabel, goodLabel, isRoot, type DomainsAnswer } from "@/lib/domain";
import { follow, freeName, patchDomain, shown, type Domain } from "@/lib/domain-db";
import { addEvents } from "@/lib/events";
import { hamyonOn } from "@/lib/hamyon";
import { detach } from "@/lib/vercel";
import type { PlanId } from "@/lib/data/types";

/**
 * The site's own address. The site's secret token proves the owner.
 * GET: the site's domains; ?nom=: is a name free. POST {own}: ties the owner's domain. POST {buy, zone}: asks for a new one.
 * PATCH {id}: looks again. DELETE {id}: unties.
 */
type Site = { id: string; name: string; person_id: string | null; plan: PlanId | null; published: boolean };
const siteOf = async (request: Request) => {
  const token = request.headers.get("x-sayt-token");
  return goodToken(token) ? (await db<Site>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=id,name,person_id,plan,published&limit=1`))[0] : undefined;
};
const OURS = /(^|\.)(vercel\.app|vercel\.com|saytstudio\.uz|localhost)$/;
const ours = (name: string) => OURS.test(name) || [process.env.NEXT_PUBLIC_SITES_ROOT, process.env.NEXT_PUBLIC_SITE_HOST].some((root) => root && (name === root || name.endsWith(`.${root}`)));
const all = (site: string) => db<Domain>(`ss_domains?site_id=eq.${site}&select=*&order=created_at.asc`);
const giftFor = (site: Site, list: Domain[]) => (site.plan === "biznes" || site.plan === "pro") && !list.some((one) => one.gift);
const uuid = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f-]{36}$/.test(value);
const reply = (site: Site, list: Domain[]) => Response.json({ list: list.map(shown), pay: hamyonOn, gift: giftFor(site, list) } satisfies DomainsAnswer, { headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    const asked = new URL(request.url).searchParams;
    if (asked.has("nom")) {
      if (tooMany(request, "domen-nom", 60)) return fail("limit", 429);
      const label = cleanLabel(asked.get("nom") ?? "");
      if (!goodLabel(label)) return fail("input", 400);
      const names = [`${label}.uz`, `${label}.com`];
      const taken = new Set((await db<{ name: string }>(`ss_domains?name=in.(${names})&select=name`)).map((one) => one.name));
      const found = await Promise.all(names.map(async (name) => ({ name, state: taken.has(name) ? ("band" as const) : await freeName(name) })));
      return Response.json({ names: found }, { headers: { "Cache-Control": "no-store" } });
    }
    return reply(site, await all(site.id));
  } catch (error) {
    return dbFail(error);
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "domen", 30)) return fail("limit", 429);
  const body = (await request.json().catch(() => null)) as { own?: unknown; buy?: unknown; zone?: unknown } | null;
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    if (!site.published) return fail("yopiq", 409);
    const list = await all(site.id);
    const buying = body?.buy !== undefined;
    const zone = body?.zone === "com" ? "com" : "uz";
    const label = typeof body?.buy === "string" ? cleanLabel(body.buy) : "";
    const name = buying ? (goodLabel(label) ? `${label}.${zone}` : "") : cleanDomain(body?.own);
    if (!name || ours(name)) return fail("input", 400);
    if (list.some((one) => one.name === name)) return reply(site, list);
    if (list.length >= 5) return fail("kop", 409);

    // Boshqa sayt yozib, lekin ulamay qo'ygan nom bir haftadan keyin bo'shaydi; to'lanmagan buyurtma bir kundan keyin.
    const [other] = await db<Domain>(`ss_domains?name=eq.${name}&select=*`);
    if (other) {
      const age = Date.now() - Date.parse(other.created_at);
      const loose = (other.state === "tolov" && age > 86_400_000) || (other.kind === "oz" && other.state === "kutilmoqda" && age > 7 * 86_400_000);
      if (!loose) return fail("band", 409);
      await db(`ss_domains?id=eq.${other.id}&select=id`, { method: "DELETE" });
      if (other.attached) await detach(other.name, isRoot(other.name));
    }

    if (buying) {
      if ((await freeName(name)) === "band") return fail("band", 409);
      // Olib bo'lmagan nom o'rniga boshqasi so'ralsa, qayta to'lanmaydi.
      const failed = list.find((one) => one.state === "band" && one.kind === zone);
      const waiting = list.find((one) => one.state === "tolov");
      if (failed) await patchDomain(failed.id, { name, state: "olinmoqda" });
      else {
        const gift = zone === "uz" && giftFor(site, list);
        if (!gift && !hamyonOn) return fail("off", 503);
        const fresh = { name, kind: zone, state: gift ? "olinmoqda" : "tolov", gift } as const;
        if (waiting) await patchDomain(waiting.id, fresh);
        else await db("ss_domains?select=id", { method: "POST", body: { site_id: site.id, ...fresh } });
        if (gift) await addEvents([{ person_id: site.person_id, site_id: site.id, kind: "domen", text: `${name} so'raldi (sovg'a)` }]);
      }
    } else {
      const [made] = await db<Domain>("ss_domains?select=*", { method: "POST", body: { site_id: site.id, name, kind: "oz", state: "kutilmoqda" } });
      await addEvents([{ person_id: site.person_id, site_id: site.id, kind: "domen", text: `${name} ulanmoqda` }]);
      await follow(made).catch((error) => console.error("domen:", error));
    }
    return reply(site, await all(site.id));
  } catch (error) {
    if (error instanceof DbError && error.code === "23505") return fail("band", 409);
    return dbFail(error);
  }
}

const mine = async (request: Request) => {
  const id = ((await request.json().catch(() => null)) as { id?: unknown } | null)?.id;
  const site = await siteOf(request);
  if (!site || !uuid(id)) return null;
  const [one] = await db<Domain>(`ss_domains?id=eq.${id}&site_id=eq.${site.id}&select=*`);
  return one ? { site, one } : null;
};

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "domen-qara", 120)) return fail("limit", 429);
  try {
    const found = await mine(request);
    if (!found) return fail("none", 404);
    const now = await follow(found.one).catch((error) => { console.error("domen:", error); return found.one; });
    if (now.state === "ulandi" && found.one.state !== "ulandi") await addEvents([{ person_id: found.site.person_id, site_id: found.site.id, kind: "domen", text: `${now.name} ulandi` }]);
    return reply(found.site, await all(found.site.id));
  } catch (error) {
    return dbFail(error);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  try {
    const found = await mine(request);
    if (!found) return fail("none", 404);
    // Puli to'langan yoki sovg'a qilingan domen bu yerdan o'chmaydi: u egasiniki.
    if (found.one.kind !== "oz" && found.one.state !== "tolov") return fail("olingan", 409);
    await db(`ss_domains?id=eq.${found.one.id}&select=id`, { method: "DELETE" });
    if (found.one.attached) await detach(found.one.name, isRoot(found.one.name));
    return reply(found.site, await all(found.site.id));
  } catch (error) {
    return dbFail(error);
  }
}
