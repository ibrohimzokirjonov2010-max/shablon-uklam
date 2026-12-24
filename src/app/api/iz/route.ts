import { db, dbFail, dbOn, fail, goodSlug, goodToken, hashOf, sameHash, sameOrigin, tooMany } from "@/lib/db";
import { addEvents } from "@/lib/events";
import { cleanPhone } from "@/lib/phone";
import { sessionGoogle } from "@/lib/session";

/**
 * Keeps each owner's own record: who they are, how far they came, the site not yet published, and what they did.
 * The browser proves itself with a random key it made. The phone is not checked by SMS, so it opens nothing.
 */
type Person = { id: string; phone: string | null; google_sub: string | null };
const KINDS = new Set(["kirdi", "yonalish", "nom", "sayt", "mahsulot", "narx", "ochirdi", "aksiya", "dizayn"]);
const LIMIT = 3_500_000;
const line = (value: unknown, limit: number) => (typeof value === "string" ? value.trim().slice(0, limit) : "");

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "iz", 900)) return fail("limit", 429);
  const raw = await request.text();
  if (raw.length > LIMIT) return fail("big", 413);
  let body: Record<string, unknown> | null = null;
  try { body = JSON.parse(raw) as Record<string, unknown>; } catch { /* JSON emas */ }
  if (!goodToken(body?.key)) return fail("input", 400);
  const key_hash = hashOf(body.key);
  const google = sessionGoogle(request);
  const phone = cleanPhone(body.phone);
  try {
    const [old] = await db<Person>(`ss_people?key_hash=eq.${key_hash}&select=id,phone,google_sub`);
    let site_id: string | null = null;
    let owner: string | null = null;
    const site = body.site as { slug?: unknown; token?: unknown } | undefined;
    if (goodSlug(site?.slug) && goodToken(site.token)) {
      const [mine] = await db<{ id: string; edit_hash: string; person_id: string | null }>(`ss_sites?slug=eq.${site.slug}&select=id,edit_hash,person_id`);
      if (mine && sameHash(mine.edit_hash, hashOf(site.token))) { site_id = mine.id; owner = mine.person_id; }
    }
    if (!old && tooMany(request, "yangi-odam", 30)) return fail("limit", 429);
    const text = { name: line(body.name, 120), niche: line(body.niche, 40), business: line(body.business, 120), step: line(body.step, 40) };
    const draft = body.draft === null ? { draft: null } : body.draft && typeof body.draft === "object" ? { draft: body.draft } : {};
    const row = {
      last_seen: new Date().toISOString(), ...draft,
      ...Object.fromEntries(Object.entries(text).filter(([, value]) => value)),
      ...(phone ? { phone } : {}), ...(google ? { google_sub: google } : {}),
    };
    // Kod bilan ulangan ikkinchi qurilma yangi odam emas: amallari sayt egasiniki.
    const [person] = !old && owner && !phone && !google
      ? await db<Person>(`ss_people?id=eq.${owner}&select=id,phone,google_sub`, { method: "PATCH", body: { last_seen: row.last_seen } })
      : old
      ? await db<Person>(`ss_people?id=eq.${old.id}&select=id,phone,google_sub`, { method: "PATCH", body: row })
      : await db<Person>("ss_people?select=id,phone,google_sub", { method: "POST", body: { ...row, key_hash } });

    if (site_id && !owner) await db(`ss_sites?id=eq.${site_id}&select=id`, { method: "PATCH", body: { person_id: person.id } });
    const events = (Array.isArray(body.events) ? body.events.slice(0, 40) : []).flatMap((one: { kind?: unknown; text?: unknown } | null) => (typeof one?.kind === "string" && KINDS.has(one.kind) ? [{ person_id: person.id, site_id, kind: one.kind, text: line(one.text, 200) }] : []));
    const joined = phone && !old?.phone ? [{ person_id: person.id, kind: "royxat", text: "Telefon raqami bilan" }] : [];
    const linked = google && !old?.google_sub ? [{ person_id: person.id, kind: old?.phone ? "google" : "royxat", text: old?.phone ? "" : "Google bilan" }] : [];
    await addEvents([...joined, ...linked, ...events]);
    return Response.json({ ok: true });
  } catch (error) {
    return dbFail(error);
  }
}
