import { db, dbFail, dbOn, fail, sameOrigin, tooMany } from "@/lib/db";
import { cleanPhone } from "@/lib/phone";

/** Questions to the Sayt Studio team. POST sends one, GET gives its state and answer to whoever holds its secret id. */

const line = (value: unknown, limit: number) => (typeof value === "string" ? value.trim().slice(0, limit) : "");
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const name = line(body?.name, 120);
  const phone = cleanPhone(body?.phone);
  const text = line(body?.text, 1000);
  if (!name || !phone || !text) return fail("input", 400);
  if (tooMany(request, "murojaat", 10)) return fail("limit", 429);
  try {
    const [row] = await db<{ id: string; number: number }>("ss_tickets?select=id,number", { method: "POST", body: { name, phone, text, subject: line(body?.subject, 120), slug: line(body?.slug, 60) } });
    return Response.json({ ok: true, id: row.id, number: Number(row.number) });
  } catch (error) {
    return dbFail(error);
  }
}

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const ids = (new URL(request.url).searchParams.get("id") ?? "").split(",").filter((one) => UUID.test(one)).slice(0, 30);
  if (!ids.length) return Response.json({ tickets: [] });
  try {
    return Response.json({ tickets: await db(`ss_tickets?id=in.(${ids.join(",")})&select=id,number,state,answer`) });
  } catch (error) {
    return dbFail(error);
  }
}
