import { timingSafeEqual } from "node:crypto";
import { db, dbOn, fail, tooMany } from "@/lib/db";
import { patchLink, seal, secretOf, type Row } from "@/lib/links-db";
import type { AmoSecret } from "@/lib/crm";

/** amoCRM sends the keys of the new connection here a moment before the owner comes back. It waits three seconds at most. */
export async function POST(request: Request) {
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "amo-kalit", 300)) return fail("limit", 429);
  const raw = (await request.text()).slice(0, 8000);
  let body: Record<string, unknown> = {};
  try { body = JSON.parse(raw); } catch { body = Object.fromEntries(new URLSearchParams(raw)); }
  const [id, nonce] = String(body?.state ?? "").split(".");
  const [client, key] = [String(body?.client_id ?? ""), String(body?.client_secret ?? "")];
  if (!/^[0-9a-f-]{36}$/.test(id) || !nonce || !/^[\w-]{8,80}$/.test(client) || key.length < 8 || key.length > 400) return fail("input", 400);
  try {
    const [row] = await db<Row>(`ss_links?id=eq.${id}&kind=eq.amocrm&select=*`);
    const old = row ? secretOf<AmoSecret>(row).nonce ?? "" : "";
    const [a, b] = [Buffer.from(old), Buffer.from(nonce)];
    if (!old || a.length !== b.length || !timingSafeEqual(a, b)) return fail("none", 404);
    await patchLink(id, { secret: seal({ nonce, id: client, key } satisfies AmoSecret) });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("amo kaliti:", error instanceof Error ? error.message : error);
    return fail("db", 502);
  }
}
