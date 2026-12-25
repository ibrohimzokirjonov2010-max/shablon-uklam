import { ownerOf, sealToken } from "@/lib/session";
import { after } from "next/server";
import { followBillz } from "@/lib/links-db";
import { db, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";

/**
 * The owner's own copy of a site, for the panel on a second device. Whoever holds the site's secret token is the owner.
 * GET: the whole site (?faqat=vaqt: only its address and time). PATCH {token}: gives the site a new token, so other devices lose access.
 */
type Row = { id: string; slug: string; name: string; data: unknown; updated_at: string };
const byToken = (token: string, select: string) => db<Row>(`ss_sites?edit_hash=eq.${hashOf(token)}&select=${select}&limit=1`);

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const token = request.headers.get("x-sayt-token");
  if (!goodToken(token)) return fail("input", 400);
  const brief = new URL(request.url).searchParams.get("faqat") === "vaqt";
  try {
    const [row] = await byToken(token, brief ? "id,slug,updated_at" : "slug,name,data,updated_at");
    if (!row) return tooMany(request, "ega", 60) ? fail("limit", 429) : fail("owner", 403);
    if (brief) after(() => followBillz(row.id));
    return Response.json(row, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const token = request.headers.get("x-sayt-token");
  const next = ((await request.json().catch(() => null)) as { token?: unknown } | null)?.token;
  if (!goodToken(token) || !goodToken(next) || next === token) return fail("input", 400);
  if (tooMany(request, "uzish", 20)) return fail("limit", 429);
  try {
    const [row] = await byToken(token, "id");
    if (!row) return fail("owner", 403);
    await db(`ss_sites?id=eq.${row.id}&select=id`, { method: "PATCH", body: { edit_hash: hashOf(next), ...(ownerOf(request).any ? { edit_token_enc: sealToken(next) } : {}) } });
    // Uzilgan qurilmaga buyurtma xabari ham bormaydi. Shu qurilma panelni ochganda o'zi qayta yoziladi.
    await db(`ss_devices?site_id=eq.${row.id}&select=id`, { method: "DELETE" }).catch(() => null);
    return Response.json({ ok: true });
  } catch (error) {
    return dbFail(error);
  }
}
