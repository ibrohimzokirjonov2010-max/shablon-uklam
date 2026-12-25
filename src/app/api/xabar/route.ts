import { db, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { goodSub, pushKey, tell } from "@/lib/push";
import { sessionOn } from "@/lib/session";

/** Which of the owner's devices are told about new orders. The site's secret token proves the owner. GET: our public key. POST {sub, hello}: adds a device. DELETE {endpoint}: takes it off. */
const siteOf = async (request: Request) => {
  const token = request.headers.get("x-sayt-token");
  return goodToken(token) ? (await db<{ id: string; slug: string; name: string }>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=id,slug,name&limit=1`))[0] : undefined;
};
const MANY = 10;

export async function GET() {
  return sessionOn ? Response.json({ key: pushKey() }) : fail("off", 503);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn || !sessionOn) return fail("off", 503);
  if (tooMany(request, "xabar", 60)) return fail("limit", 429);
  const body = (await request.json().catch(() => null)) as { sub?: unknown; hello?: unknown } | null;
  const sub = goodSub(body?.sub);
  if (!sub) return fail("input", 400);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    await db("ss_devices?on_conflict=site_id,endpoint&select=id", { method: "POST", upsert: true, body: { site_id: site.id, ...sub } });
    const old = await db<{ id: string }>(`ss_devices?site_id=eq.${site.id}&order=created_at.desc&offset=${MANY}&select=id`);
    if (old.length) await db(`ss_devices?id=in.(${old.map((one) => one.id).join(",")})&select=id`, { method: "DELETE" });
    const sent = body?.hello === true ? await tell(site.id, { title: "Xabar yoqildi", body: `Buyurtma yoki yozilish kelsa, shu yerda chiqadi.\n${site.name}`, url: `/kabinet?sayt=${site.slug}`, tag: "salom" }, sub.endpoint) : 0;
    return Response.json({ ok: true, sent });
  } catch (error) {
    return dbFail(error);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const endpoint = ((await request.json().catch(() => null)) as { endpoint?: unknown } | null)?.endpoint;
  if (typeof endpoint !== "string" || endpoint.length > 1000) return fail("input", 400);
  try {
    const site = await siteOf(request);
    if (!site) return fail("owner", 403);
    await db(`ss_devices?site_id=eq.${site.id}&endpoint=eq.${encodeURIComponent(endpoint)}&select=id`, { method: "DELETE" });
    return Response.json({ ok: true });
  } catch (error) {
    return dbFail(error);
  }
}
