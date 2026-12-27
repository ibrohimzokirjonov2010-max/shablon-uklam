import { after } from "next/server";
import { db, dbFail, dbOn, fail, goodSlug, goodToken, hashOf, sameHash, sameOrigin, tooMany } from "@/lib/db";
import type { Product } from "@/lib/data/types";
import { klubOf } from "@/lib/klub/catalog";
import { Fail, handle } from "@/lib/klub/core";
import { clubRepo } from "@/lib/klub/server";
import { tell } from "@/lib/push";
import { ownerOf, type Owned } from "@/lib/session";

/** Bookings of a computer club: the visitor's part is open, everything under `admin/` needs the site's secret token. */
type Site = Owned & { id: string; name: string; slug: string; edit_hash: string; klub: unknown; products: Product[] };

async function answer(request: Request, slug: string, path: string[], body?: Record<string, unknown>) {
  if (!dbOn) return fail("off", 503);
  if (!goodSlug(slug)) return fail("input", 400);
  const wants = path[0] === "admin", query = new URL(request.url).searchParams.toString();
  // A club's guests often share one address, so the limits are wide; a phone may hold four open bookings anyway.
  if (!wants && tooMany(request, body ? "klub-yoz" : "klub", body ? 60 : 20_000)) return fail("slow", 429);
  try {
    const [site] = await db<Site>(`ss_sites?slug=eq.${slug}${wants ? "" : "&published=is.true"}&select=id,name,slug,edit_hash,owner_phone,owner_google,klub:data->style->klub,products:data->products`);
    if (!site) return fail("notfound", 404);
    const token = request.headers.get("x-sayt-token"), owner = ownerOf(request);
    const admin = wants && ((goodToken(token) && sameHash(site.edit_hash, hashOf(token)) && !owner.foreign(site)) || owner.owns(site));
    if (wants && !admin) return fail("login", 403);
    const cat = klubOf({ klub: site.klub }, site.products ?? []);
    if (!cat) return fail("notfound", 404);
    const done = await handle({
      cat, repo: clubRepo(site.id), admin, prefix: site.slug.replace(/[^a-z]/g, "").slice(0, 2).toUpperCase().padEnd(2, "K"),
      news: (title, text, made) => after(() => tell(site.id, { title, body: `${text}\n${site.name}`, url: `/kabinet/buyurtmalar?sayt=${site.slug}`, tag: `klub-${made.code}`, count: 1 })),
    }, path.map(encodeURIComponent).join("/") + (query ? `?${query}` : ""), body);
    return Response.json(done, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    if (error instanceof Fail) return Response.json({ error: error.code, ...error.extra }, { status: error.status });
    return dbFail(error);
  }
}

type Ctx = { params: Promise<{ slug: string; path: string[] }> };
export async function GET(request: Request, { params }: Ctx) {
  const { slug, path } = await params;
  return answer(request, slug, path);
}
export async function POST(request: Request, { params }: Ctx) {
  if (!sameOrigin(request)) return fail("origin", 403);
  const { slug, path } = await params, text = await request.text();
  if (text.length > 20_000) return fail("big", 413);
  let body: Record<string, unknown> | null = null;
  try { body = JSON.parse(text) as Record<string, unknown>; } catch { /* JSON emas */ }
  return body && typeof body === "object" ? answer(request, slug, path, body) : fail("input", 400);
}
