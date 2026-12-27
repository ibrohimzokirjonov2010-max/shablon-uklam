import { after } from "next/server";
import { followBillz, hamyonShop } from "@/lib/links-db";
import { hamyonOn } from "@/lib/hamyon";
import { ownerOf, sealToken, type Owned } from "@/lib/session";
import { addEvents } from "@/lib/events";
import { db, DbError, dbFail, dbOn, fail, goodSlug, goodToken, hashOf, sameHash, sameOrigin, tooMany } from "@/lib/db";

/** Publishes a site and gives it to visitors. The owner is whoever holds the secret token made at the first publish. */

type Row = Owned & { id: string; slug: string; name: string; edit_hash: string; data: unknown; updated_at: string; published: boolean; plan: string | null };
const NICHES = new Set(["kiyim", "atir", "kafe", "klinika", "salon", "klub", "boshqa"]);
type Body = { slug?: unknown; oldSlug?: unknown; token?: unknown; name?: unknown; seen?: unknown; data?: { sections?: unknown; style?: unknown; products?: unknown; promos?: unknown; niche?: unknown; template?: unknown } };
const LIMIT = 4_000_000;
const RESERVED = new Set(["admin", "www", "api", "saytstudio", "moda-uz", "aromalux", "coffeebox", "medlife", "beautylab"]);

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!goodSlug(slug)) return fail("input", 400);
  if (!dbOn) return fail("off", 503);
  try {
    const [row] = await db<Row>(`ss_sites?slug=eq.${slug}&published=is.true&select=id,name,data`);
    if (!row) return fail("none", 404);
    if (new URL(request.url).searchParams.get("faqat") === "karta") return Response.json({ card: (row.data as { style?: { currency?: string } }).style?.currency !== "usd" && Boolean(await hamyonShop(row.id)) });
    // Promokodlar mehmonga yuborilmaydi: faqat bitta kod /api/promo orqali tekshiriladi.
    const { promos, template: _template, ...data } = row.data as Record<string, unknown>;
    void _template;
    after(() => followBillz(row.id));
    const card = (data.style as { currency?: string } | undefined)?.currency !== "usd" && Boolean(await hamyonShop(row.id).catch(() => null));
    return Response.json({ name: row.name, data: { ...data, card, promo: Array.isArray(promos) && promos.some((one) => one?.active) } });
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
  // Kirgan egasi: sayt uning raqami yoki Google hisobiga bog'lanadi, boshqa qurilmada ham ochiladi.
  const owner = ownerOf(request);
  const niche = typeof data.niche === "string" && NICHES.has(data.niche) ? data.niche : undefined;
  const template = typeof data.template === "string" ? data.template.slice(0, 80) : undefined;
  const row = {
    slug, name, updated_at: new Date().toISOString(),
    data: { sections: data.sections, style: data.style, products: data.products, promos: Array.isArray(data.promos) ? data.promos.slice(0, 200) : [], niche, template },
    ...(owner.phone ? { owner_phone: owner.phone } : {}),
    ...(owner.google ? { owner_google: owner.google } : {}),
    ...(owner.any ? { edit_token_enc: sealToken(token) } : {}),
  };
  try {
    const old = goodSlug(body?.oldSlug) && body.oldSlug !== slug ? body.oldSlug : null;
    const event = async (id: string, first: boolean) => {
      const [site] = await db<{ person_id: string | null }>(`ss_sites?id=eq.${id}&select=person_id`).catch(() => []);
      await addEvents([{ person_id: site?.person_id, site_id: id, kind: first ? "chiqdi" : "yangiladi", text: name }]);
    };
    const found = await db<Row>(`ss_sites?slug=in.(${[slug, old].filter(Boolean).join(",")})&select=id,slug,edit_hash,owner_phone,owner_google,updated_at,published,plan`);
    // Saytni tokeni bor brauzer yoki saytga bog'langan egasi o'zgartira oladi; boshqa egasining saytiga yozib bo'lmaydi.
    const allowed = (item: Row) => sameHash(item.edit_hash, edit_hash) || owner.owns(item);
    const taken = found.find((item) => item.slug === slug);
    if (taken && (!allowed(taken) || owner.foreign(taken))) return fail("band", 409);
    const mine = taken ?? found.find(allowed);
    // To'lov yoqilgan bo'lsa, yangi sayt to'langandan keyin ochiladi: ungacha u serverda yopiq turadi. Avval chiqqan saytlarga tegilmaydi.
    const pay = hamyonOn && !mine?.published && !mine?.plan;
    const published = !pay;
    if (mine) {
      // Boshqa qurilmadan yangiroq nusxa chiqarilgan bo'lsa, u indamay o'chib ketmaydi.
      if (typeof body?.seen === "number" && Date.parse(mine.updated_at) !== body.seen) return fail("newer", 412);
      // Hisobi orqali kirgan, lekin eski tokeni yo'q qurilma: eski token o'z kuchida qoladi.
      const sameToken = sameHash(mine.edit_hash, edit_hash);
      const { edit_token_enc, ...rest } = row as typeof row & { edit_token_enc?: string };
      // Shu lahzada buyurtma kelib, ombor soni o'zgargan bo'lsa, u ustidan yozilmaydi.
      const same = typeof body?.seen === "number" ? `&updated_at=eq.${encodeURIComponent(mine.updated_at)}` : "";
      const done = await db(`ss_sites?id=eq.${mine.id}${same}&select=id`, { method: "PATCH", body: sameToken ? { ...rest, published, ...(edit_token_enc ? { edit_token_enc } : {}) } : { ...rest, published } });
      if (!done.length) return fail("newer", 412);
      if (published) await event(mine.id, !mine.published);
    }
    else {
      const [made] = await db<{ id: string }>("ss_sites?select=id", { method: "POST", body: { ...row, published, edit_hash } });
      if (published) await event(made.id, true);
    }
    return Response.json({ ok: true, slug, at: row.updated_at, pay });
  } catch (error) {
    if (error instanceof DbError && error.code === "23505") return fail("band", 409);
    return dbFail(error);
  }
}
