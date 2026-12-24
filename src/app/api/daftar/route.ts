import { db, DbError, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { addEvents } from "@/lib/events";

/**
 * The panel's notebooks of one site (customers, money, staff, clinic and salon notes). Only the holder of the site's token reads or writes them.
 * GET: all of them (?faqat=vaqt: only their times). PUT {key, data, seen}: saves one, unless another device saved it after `seen`.
 */
const NAMES: Record<string, string> = { mijozlar: "Mijozlar daftari", eslatma: "Mijozlar daftari", moliya: "Moliya", kontent: "Kontent rejasi", xodimlar: "Xodimlar", stollar: "Stol band qilish", yetkazish: "Yetkazish", salon: "Salon yozuvlari", klinika: "Klinika yozuvlari", dokon: "Ombor va to'lov belgilari", atir: "Do'kon yozuvlari" };
type Site = { id: string; person_id: string | null };
const siteOf = async (token: string) => (await db<Site>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=id,person_id&limit=1`))[0];

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const token = request.headers.get("x-sayt-token");
  if (!goodToken(token)) return fail("input", 400);
  const brief = new URL(request.url).searchParams.get("faqat") === "vaqt";
  try {
    const site = await siteOf(token);
    if (!site) return tooMany(request, "daftar-xato", 60) ? fail("limit", 429) : fail("owner", 403);
    return Response.json({ notes: await db(`ss_notes?site_id=eq.${site.id}&select=key,updated_at${brief ? "" : ",data"}`) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PUT(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const token = request.headers.get("x-sayt-token");
  if (!goodToken(token)) return fail("input", 400);
  if (tooMany(request, "daftar", 1500)) return fail("limit", 429);
  const raw = await request.text();
  if (raw.length > 4_000_000) return fail("big", 413);
  let body: { key?: unknown; data?: unknown; seen?: unknown } | null = null;
  try { body = JSON.parse(raw); } catch { /* JSON emas */ }
  const key = typeof body?.key === "string" && Object.hasOwn(NAMES, body.key) ? body.key : "";
  if (!key || !body?.data || typeof body.data !== "object") return fail("input", 400);
  const seen = typeof body.seen === "string" && !Number.isNaN(Date.parse(body.seen)) ? body.seen : "";
  try {
    const site = await siteOf(token);
    if (!site) return fail("owner", 403);
    const row = { data: body.data, updated_at: new Date().toISOString() };
    const [done] = seen
      ? await db<{ updated_at: string }>(`ss_notes?site_id=eq.${site.id}&key=eq.${key}&updated_at=eq.${encodeURIComponent(seen)}&select=updated_at`, { method: "PATCH", body: row })
      : await db<{ updated_at: string }>("ss_notes?select=updated_at", { method: "POST", body: { ...row, site_id: site.id, key } });
    if (!done) return fail("newer", 412);
    // Ketma-ket yozuvlar tarixda bitta qator bo'lib turadi.
    const text = NAMES[key];
    const last = await db(`ss_events?site_id=eq.${site.id}&kind=eq.daftar&text=eq.${encodeURIComponent(text)}&created_at=gt.${new Date(Date.now() - 600_000).toISOString()}&select=id&limit=1`).catch(() => [1]);
    if (!last.length) await addEvents([{ person_id: site.person_id, site_id: site.id, kind: "daftar", text }]);
    return Response.json({ ok: true, at: done.updated_at });
  } catch (error) {
    if (error instanceof DbError && error.code === "23505") return fail("newer", 412);
    return dbFail(error);
  }
}
