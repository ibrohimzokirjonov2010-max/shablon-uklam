import { db, dbFail, dbOn, fail, goodSlug, sameOrigin, tooMany } from "@/lib/db";
import { cleanPhone } from "@/lib/phone";
import { checkPromo } from "@/lib/promo-db";
import type { Promo } from "@/lib/data/types";

/** Tells the visitor what one promo code gives. The whole list never leaves the server. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!goodSlug(body?.slug) || typeof body.code !== "string") return fail("input", 400);
  if (tooMany(request, "promo", 40)) return fail("limit", 429);
  try {
    const [site] = await db<{ id: string; data: { promos?: Promo[] } }>(`ss_sites?slug=eq.${body.slug}&published=is.true&select=id,data`);
    if (!site) return fail("none", 404);
    const found = await checkPromo(site, body.code, Math.max(0, Number(body.goods) || 0), cleanPhone(body.phone));
    return Response.json(found.promo ? { promo: { ...found.promo, id: "", used: 0, limit: 0 } } : { problem: found.problem });
  } catch (error) {
    return dbFail(error);
  }
}
