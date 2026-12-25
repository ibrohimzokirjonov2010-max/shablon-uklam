import { shopFace } from "@/lib/shop-face";

/** The shop's logo as a picture for the browser tab. Without a logo: the first letter of its name on its own colour. */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const face = await shopFace((await params).slug);
  if (!face) return new Response(null, { status: 404 });
  const head = { "Cache-Control": "public, max-age=600", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox" };
  const inline = /^data:(image\/(?:png|jpe?g|webp|svg\+xml))(?:;[^,]*?)?(;base64)?,(.*)$/i.exec(face.logo);
  if (inline) return new Response(inline[2] ? Buffer.from(inline[3], "base64") : decodeURIComponent(inline[3]), { headers: { ...head, "Content-Type": inline[1] } });
  if (/^\/design\/[\w./-]+$/.test(face.logo)) return Response.redirect(new URL(face.logo, request.url), 302);
  const letter = (face.name.match(/[\p{L}\p{N}]/u)?.[0] ?? "S").toUpperCase();
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="${face.color}"/><text x="32" y="46" text-anchor="middle" font-family="system-ui,sans-serif" font-size="40" font-weight="800" fill="#fff">${letter}</text></svg>`, { headers: { ...head, "Content-Type": "image/svg+xml" } });
}
