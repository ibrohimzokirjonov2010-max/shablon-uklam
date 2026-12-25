import { ImageResponse } from "next/og";
import { shopFace } from "@/lib/shop-face";

/** The shop's logo as a picture for the browser tab. Without a logo: the first letter of its name on its own colour. */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const face = await shopFace((await params).slug);
  if (!face) return new Response(null, { status: 404 });
  const head = { "Cache-Control": "public, max-age=600", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox" };
  const size = Number(new URL(request.url).searchParams.get("o"));
  if (size === 180 || size === 192 || size === 512) return appIcon(face, size, request.url, head);
  const inline = /^data:(image\/(?:png|jpe?g|webp|svg\+xml))(?:;[^,]*?)?(;base64)?,(.*)$/i.exec(face.logo);
  if (inline) return new Response(inline[2] ? Buffer.from(inline[3], "base64") : decodeURIComponent(inline[3]), { headers: { ...head, "Content-Type": inline[1] } });
  if (/^\/design\/[\w./-]+$/.test(face.logo)) return Response.redirect(new URL(face.logo, request.url), 302);
  const letter = (face.name.match(/[\p{L}\p{N}]/u)?.[0] ?? "S").toUpperCase();
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="${face.color}"/><text x="32" y="46" text-anchor="middle" font-family="system-ui,sans-serif" font-size="40" font-weight="800" fill="#fff">${letter}</text></svg>`, { headers: { ...head, "Content-Type": "image/svg+xml" } });
}

/** Square PNG for a phone's home screen: the logo on white, or the first letter on the shop's colour. */
async function appIcon(face: NonNullable<Awaited<ReturnType<typeof shopFace>>>, size: number, base: string, head: Record<string, string>) {
  try {
    const data = /^data:image\/(?:png|jpe?g|webp|svg\+xml)[^,]*?(;base64)?,(.*)$/i.exec(face.logo);
    const own = /^\/design\/[\w./-]+$/.test(face.logo) ? await fetch(new URL(face.logo, base), { signal: AbortSignal.timeout(6000) }) : null;
    const source = data ? (data[1] ? Buffer.from(data[2], "base64") : Buffer.from(decodeURIComponent(data[2]))) : own?.ok ? Buffer.from(await own.arrayBuffer()) : null;
    if (source) {
      const { default: sharp } = await import("sharp");
      const inner = Math.round(size * 0.72);
      const logo = await sharp(source, { density: 300, limitInputPixels: 40_000_000 }).resize(inner, inner, { fit: "contain", background: "#ffffff00" }).png().toBuffer();
      const png = await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } }).composite([{ input: logo }]).png().toBuffer();
      return new Response(new Uint8Array(png), { headers: { ...head, "Content-Type": "image/png" } });
    }
  } catch { /* buzuq logo: harf chiqadi */ }
  const letter = (face.name.match(/[\p{L}\p{N}]/u)?.[0] ?? "S").toUpperCase();
  return new ImageResponse({ type: "div", key: null, props: { style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: face.color, color: "#fff", fontSize: size * 0.58 }, children: letter } } as React.ReactElement, { width: size, height: size, headers: { "Cache-Control": head["Cache-Control"] } });
}
