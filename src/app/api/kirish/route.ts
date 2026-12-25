import { randomInt } from "node:crypto";
import { db, dbFail, dbOn, fail, sameHash, sameOrigin, tooMany } from "@/lib/db";
import { cleanPhone } from "@/lib/phone";
import { codeHash, endCookie, openToken, sessionCookie, sessionGoogle, sessionOn, sessionPhone } from "@/lib/session";
import { googleId } from "@/lib/google";
import { codeText, sendSms, smsOn } from "@/lib/sms";

/**
 * Phone login with an SMS code.
 * GET: which logins are on, and who is logged in. POST {phone}: sends a code. POST {phone, code}: checks it and logs in.
 * DELETE: logs out.
 */
const ready = () => dbOn && sessionOn && smsOn;
type Code = { id: string; code_hash: string; tries: number };
type Site = { slug: string; name: string; data: Record<string, unknown>; edit_token_enc: string | null; updated_at: string };

export async function GET(request: Request) {
  const sub = sessionGoogle(request);
  const [me] = sub && dbOn ? await db<{ email: string; name: string }>(`ss_accounts?sub=eq.${sub}&select=email,name`).catch(() => []) : [];
  return Response.json({ sms: ready(), phone: sessionPhone(request), google: dbOn && sessionOn ? googleId : "", me: me ?? null }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!ready()) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as { phone?: unknown; code?: unknown } | null;
  const phone = cleanPhone(body?.phone);
  if (!phone) return fail("input", 400);

  if (body?.code === undefined) {
    if (tooMany(request, "kod", 8)) return fail("limit", 429);
    try {
      const recent = await db<{ id: string }>(`ss_login_codes?phone=eq.${encodeURIComponent(phone)}&created_at=gt.${new Date(Date.now() - 3_600_000).toISOString()}&select=id`);
      if (recent.length >= 5) return fail("limit", 429);
      const code = String(randomInt(100000, 1000000));
      await db("ss_login_codes?select=id", { method: "POST", body: { phone, code_hash: codeHash(phone, code), expires_at: new Date(Date.now() + 5 * 60_000).toISOString() } });
      await sendSms(phone, codeText(code));
      return Response.json({ ok: true });
    } catch (error) {
      console.error("sms:", error);
      return fail("sms", 502);
    }
  }

  const code = typeof body.code === "string" ? body.code.replace(/\D/g, "") : "";
  if (code.length !== 6) return fail("input", 400);
  if (tooMany(request, "tekshir", 30)) return fail("limit", 429);
  try {
    const [row] = await db<Code>(`ss_login_codes?phone=eq.${encodeURIComponent(phone)}&used=is.false&expires_at=gt.${new Date().toISOString()}&order=created_at.desc&limit=1&select=id,code_hash,tries`);
    if (!row || row.tries >= 5) return fail("expired", 410);
    if (!sameHash(row.code_hash, codeHash(phone, code))) {
      await db(`ss_login_codes?id=eq.${row.id}&select=id`, { method: "PATCH", body: { tries: row.tries + 1 } });
      return fail("wrong", 401);
    }
    await db(`ss_login_codes?id=eq.${row.id}&select=id`, { method: "PATCH", body: { used: true } });
    await db("ss_owners?on_conflict=phone&select=phone", { method: "POST", body: { phone, last_login: new Date().toISOString() }, upsert: true });
    const sites = await db<Site>(`ss_sites?owner_phone=eq.${encodeURIComponent(phone)}&published=is.true&order=updated_at.desc&select=slug,name,data,edit_token_enc,updated_at`);
    const list = sites.map((site) => ({ slug: site.slug, name: site.name, data: site.data, token: openToken(site.edit_token_enc) }));
    return Response.json({ ok: true, phone, sites: list }, { headers: { "Set-Cookie": sessionCookie(phone) } });
  } catch (error) {
    return dbFail(error);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  return Response.json({ ok: true }, { headers: { "Set-Cookie": endCookie() } });
}
