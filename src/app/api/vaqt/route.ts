import { addDays } from "@/lib/booking";
import { takenIn, takenOn } from "@/lib/booking-db";
import { db, dbFail, dbOn, fail, goodSlug, tooMany } from "@/lib/db";
import type { Product, SiteStyle } from "@/lib/data/types";

/** Busy times of one day, or of several from it on (`kunlar`), so the visitor sees them before choosing. */
export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const query = new URL(request.url).searchParams;
  const [slug, day] = [query.get("slug"), query.get("kun") ?? ""];
  if (!goodSlug(slug) || !/^\d{4}-\d\d-\d\d$/.test(day)) return fail("input", 400);
  const count = Math.floor(Number(query.get("kunlar")) || 0);
  if (count < 0 || count > 62) return fail("input", 400);
  if (tooMany(request, "vaqt", 120)) return fail("limit", 429);
  try {
    const [site] = await db<{ id: string; data: { products: Product[]; style?: SiteStyle; niche?: string } }>(`ss_sites?slug=eq.${slug}&published=is.true&select=id,data`);
    if (!site) return fail("none", 404);
    return Response.json(count ? { days: await takenIn(site, Array.from({ length: count }, (_, index) => addDays(day, index))) } : { taken: await takenOn(site, day) });
  } catch (error) {
    return dbFail(error);
  }
}
