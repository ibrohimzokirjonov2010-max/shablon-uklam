import { db, DbError, dbFail, dbOn, fail, goodSlug, goodToken, hashOf, sameHash, sameOrigin, tooMany } from "@/lib/db";

/** Publishes a site and gives it to visitors. The owner is whoever holds the secret token made at the first publish. */

type Row = { id: string; slug: string; name: string; edit_hash: string; data: unknown };
type Body = { slug?: unknown; oldSlug?: unknown; token?: unknown; name?: unknown; data?: { sections?: unknown; style?: unknown; products?: unknown; promos?: unknown } };
const LIMIT = 4_000_000;
const RESERVED = new Set(["admin", "www", "api", "saytstudio", "moda-uz", "aromalux", "coffeebox", "medlife", "beautylab"]);

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!goodSlug(slug)) return fail("input", 400);
  if (!dbOn) return fail("off", 503);
  try {
    const [row] = await db<Row>(`ss_sites?slug=eq.${slug}&published=is.true&select=name,data`);
    if (!row) return fail("none", 404);
    // Promokodlar mehmonga yuborilmaydi: faqat bitta kod /api/promo orqali tekshiriladi.
    const { promos, ...data } = row.data as Record<string, unknown>;
    return Response.json({ name: row.name, data: { ...data, promo: Array.isArray(promos) && promos.some((one) => one?.active) } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const text = await request.text();
  if (text.length > LIMIT) return fail("big", 413);
  let body: Body | null = null;
  try { body = JSON.parse(text) as Body; } catch { /* JSON emas */ }
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 120) : "";
  const data = body?.data;
  const slug = body?.slug;
  const token = body?.token;
  if (!goodSlug(slug) || !goodToken(token) || !name || !Array.isArray(data?.sections) || !Array.isArray(data.products) || !data.style || typeof data.style !== "object") return fail("input", 400);
  if (RESERVED.has(slug)) return fail("band", 409);
  if (tooMany(request, "sayt", 60)) return fail("limit", 429);

  const edit_hash = hashOf(token);
  const row = { slug, name, data: { sections: data.sections, style: data.style, products: data.products, promos: Array.isArray(data.promos) ? data.promos.slice(0, 200) : [] }, published: true, updated_at: new Date().toISOString() };
  try {
    const old = goodSlug(body?.oldSlug) && body.oldSlug !== slug ? body.oldSlug : null;
    const found = await db<Row>(`ss_sites?slug=in.(${[slug, old].filter(Boolean).join(",")})&select=id,slug,edit_hash`);
    const taken = found.find((item) => item.slug === slug);
    if (taken && !sameHash(taken.edit_hash, edit_hash)) return fail("band", 409);
    const mine = taken ?? found.find((item) => sameHash(item.edit_hash, edit_hash));
    if (mine) await db(`ss_sites?id=eq.${mine.id}&select=id`, { method: "PATCH", body: row });
    else await db("ss_sites?select=id", { method: "POST", body: { ...row, edit_hash } });
    return Response.json({ ok: true, slug });
  } catch (error) {
    if (error instanceof DbError && error.code === "23505") return fail("band", 409);
    return dbFail(error);
  }
}
