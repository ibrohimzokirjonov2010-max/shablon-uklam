import { shopFace } from "@/lib/shop-face";

/** A customer can keep the shop on the phone like an app: with the shop's own name and logo. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const face = await shopFace(slug);
  if (!face) return new Response(null, { status: 404 });
  const home = `/s/${slug}`;
  return Response.json({
    id: home, name: face.name, short_name: face.name.slice(0, 14).trim(), description: face.text, lang: "uz", start_url: home, scope: home, display: "standalone", background_color: "#ffffff", theme_color: "#ffffff",
    icons: [192, 512].map((size) => ({ src: `${home}/belgi?o=${size}`, sizes: `${size}x${size}`, type: "image/png", purpose: "any" })),
  }, { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=600" } });
}
