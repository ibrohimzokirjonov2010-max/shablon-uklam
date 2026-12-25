import { randomBytes } from "node:crypto";
import { db, dbFail, dbOn, fail, goodToken, hashOf, sameOrigin, tooMany } from "@/lib/db";
import { googleId, googleUser } from "@/lib/google";
import { openToken, sealToken, sessionCookie, sessionOn } from "@/lib/session";

/**
 * Login with Google. POST {credential, nonce, tokens}: checks Google's token, ties the sites this browser already holds the
 * key of to the account, and gives back all sites of the account.
 */
type Site = { id: string; slug: string; name: string; data: Record<string, unknown>; edit_token_enc: string | null };

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn || !sessionOn || !googleId) return fail("off", 503);
  if (tooMany(request, "google", 40)) return fail("limit", 429);
  const body = (await request.json().catch(() => null)) as { credential?: unknown; nonce?: unknown; tokens?: unknown } | null;
  try {
    const user = await googleUser(body?.credential, body?.nonce).catch(() => undefined);
    if (user === undefined) return fail("google", 502);
    if (!user) return fail("wrong", 401);
    await db("ss_accounts?on_conflict=sub&select=sub", { method: "POST", body: { ...user, last_login: new Date().toISOString() }, upsert: true });
    // Shu brauzerda hisobsiz ochilgan saytlar endi egasining hisobiga o'tadi; birovniki bo'lgani tegilmaydi.
    const tokens = (Array.isArray(body?.tokens) ? body.tokens : []).filter(goodToken).slice(0, 20);
    for (const token of tokens) await db(`ss_sites?edit_hash=eq.${hashOf(token)}&owner_google=is.null&owner_phone=is.null&select=id`, { method: "PATCH", body: { owner_google: user.sub, edit_token_enc: sealToken(token) } });
    const sites = await db<Site>(`ss_sites?owner_google=eq.${user.sub}&published=is.true&order=updated_at.desc&select=id,slug,name,data,edit_token_enc`);
    const list = [];
    for (const site of sites) {
      let token = openToken(site.edit_token_enc);
      if (!goodToken(token)) {
        // The kept key can't be read any more: the owner gets a new one.
        token = randomBytes(24).toString("hex");
        await db(`ss_sites?id=eq.${site.id}&select=id`, { method: "PATCH", body: { edit_hash: hashOf(token), edit_token_enc: sealToken(token) } });
      }
      list.push({ slug: site.slug, name: site.name, data: site.data, token });
    }
    // Hali internetga chiqarilmagan sayt ham hisob bilan birga keladi.
    const [kept] = list.length ? [] : await db<{ draft: unknown }>(`ss_people?google_sub=eq.${user.sub}&draft=not.is.null&order=last_seen.desc&limit=1&select=draft`).catch(() => []);
    return Response.json({ ok: true, name: user.name, email: user.email, sites: list, draft: kept?.draft ?? null }, { headers: { "Set-Cookie": sessionCookie(`g:${user.sub}`), "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}
