import { takenOn } from "@/lib/booking-db";
import { db, dbFail, dbOn, fail, goodSlug, tooMany } from "@/lib/db";
import type { Product, SiteStyle } from "@/lib/data/types";

/** Busy times of one day, so the visitor sees them before choosing. */
export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const query = new URL(request.url).searchParams;
  const [slug, day] = [query.get("slug"), query.get("kun") ?? ""];
  if (!goodSlug(slug) || !/^\d{4}-\d\d-\d\d$/.test(day)) return fail("input", 400);
  if (tooMany(request, "vaqt", 120)) return fail("limit", 429);
  try {
    const [site] = await db<{ id: string; data: { products: Product[]; style?: SiteStyle; niche?: string } }>(`ss_sites?slug=eq.${slug}&published=is.true&select=id,data`);
    return site ? Response.json({ taken: await takenOn(site, day) }) : fail("none", 404);
  } catch (error) {
    return dbFail(error);
  }
}
