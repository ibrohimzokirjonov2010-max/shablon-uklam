import { NextResponse, type NextRequest } from "next/server";
import { db, dbOn, goodSlug } from "@/lib/db";
import { isShopHost, MAIN_HOST, slugOfHost } from "@/lib/shop-host";

const TEAM = /^\/(admin|screens|ui-kit)(\/|$)/;
const known = new Map<string, { slug: string; until: number }>();
/** Which shop stands behind a domain. Kept for a minute, so a visitor does not wait for the base on every page. */
async function shopOf(host: string) {
  const name = host.toLowerCase().replace(/:\d+$/, "").replace(/^www\./, "");
  const own = slugOfHost(host);
  if (own) return goodSlug(own) ? own : "";
  if (!dbOn || !/^[a-z0-9.-]{4,100}$/.test(name)) return "";
  const kept = known.get(name);
  if (kept && kept.until > Date.now()) return kept.slug;
  try {
    const [row] = await db<{ site: { slug: string; published: boolean } | null }>(`ss_domains?name=eq.${name}&state=eq.ulandi&select=site:ss_sites(slug,published)`);
    const slug = row?.site?.published ? row.site.slug : "";
    if (known.size > 2000) known.clear();
    known.set(name, { slug, until: Date.now() + (slug ? 60_000 : 10_000) });
    return slug;
  } catch {
    // Baza bir zum javob bermasa, oxirgi ma'lum manzil ishlayveradi.
    return kept?.slug ?? "";
  }
}

/** A visitor on a shop's own domain sees that shop at "/"; the platform's other pages do not open there. */
async function shopDoor(request: NextRequest, host: string) {
  const { pathname, search } = request.nextUrl;
  if (pathname.startsWith("/s/")) return NextResponse.next();
  const slug = await shopOf(host);
  if (!slug) return NextResponse.redirect(`https://${MAIN_HOST}/`, 307);
  if (pathname !== "/") return NextResponse.redirect(new URL(`/${search}`, `${request.headers.get("x-forwarded-proto") ?? "https"}://${host}`), 307);
  const to = request.nextUrl.clone();
  to.pathname = `/s/${slug}`;
  return NextResponse.rewrite(to);
}

/**
 * The platform admin, the screen gallery and the UI kit are for the Sayt Studio team only.
 * They open with the ADMIN_PASSWORD (browser asks for it). Without that password set they stay closed on the live site.
 */
export async function proxy(request: NextRequest) {
  if (!TEAM.test(request.nextUrl.pathname)) {
    const host = request.headers.get("host") ?? "";
    return isShopHost(host) ? shopDoor(request, host) : NextResponse.next();
  }
  const password = process.env.ADMIN_PASSWORD;
  if (!password && process.env.NODE_ENV !== "production") return NextResponse.next();
  const header = request.headers.get("authorization") ?? "";
  if (password && header.startsWith("Basic ")) {
    try {
      const given = atob(header.slice(6)).split(":").slice(1).join(":");
      if (given.length === password.length && same(given, password)) return NextResponse.next();
    } catch {
      /* buzilgan sarlavha */
    }
  }
  return new NextResponse(password ? "Bu sahifa faqat Sayt Studio jamoasi uchun." : "Admin paroli hali qo'yilmagan. Vercel: Settings, Environment Variables, ADMIN_PASSWORD. Keyin qayta deploy qiling.", {
    status: password ? 401 : 503,
    headers: { ...(password ? { "WWW-Authenticate": 'Basic realm="Sayt Studio admin", charset="UTF-8"' } : {}), "Content-Type": "text/plain; charset=utf-8" },
  });
}

function same(a: string, b: string) {
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const config = { matcher: ["/admin", "/admin/:path*", "/screens", "/screens/:path*", "/ui-kit", "/ui-kit/:path*",
  // Boshqa manzillar: do'konlarning o'z domeni. Asosiy manzilda bu qadam umuman ishga tushmaydi.
  { source: "/((?!_next/|api/|.*\\.[a-z0-9]+$).*)", missing: [{ type: "header", key: "host", value: "sayt-studio.vercel.app" }] },
] };
