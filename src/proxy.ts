import { NextResponse, type NextRequest } from "next/server";

/**
 * The platform admin, the screen gallery and the UI kit are for the Sayt Studio team only.
 * They open with the ADMIN_PASSWORD (browser asks for it). Without that password set they stay closed on the live site.
 */
export function proxy(request: NextRequest) {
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

export const config = { matcher: ["/admin", "/admin/:path*", "/screens", "/screens/:path*", "/ui-kit", "/ui-kit/:path*"] };
