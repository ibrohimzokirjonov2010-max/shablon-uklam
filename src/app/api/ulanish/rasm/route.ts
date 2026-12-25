import { goodPicture } from "@/lib/billz";

/** Pictures of the till's goods. Only addresses signed by us are opened, and the browser and the network keep them for a month. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("u") ?? "";
  if (!goodPicture(url, searchParams.get("s") ?? "")) return new Response(null, { status: 404 });
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000) }).catch(() => null);
  const type = response?.headers.get("content-type")?.split(";")[0] ?? "";
  if (!response?.ok || !/^image\/(jpeg|png|webp|gif|avif)$/.test(type) || Number(response.headers.get("content-length") ?? 0) > 4_000_000) return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=300" } });
  return new Response(response.body, { headers: { "Content-Type": type, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=2592000, s-maxage=31536000, immutable" } });
}
