import { db, dbFail, dbOn, fail, sameOrigin } from "@/lib/db";

/** The team's inbox. It lives under /admin, so src/proxy.ts lets in only those who know ADMIN_PASSWORD. */

const STATES = new Set(["yangi", "korilmoqda", "javob", "yopilgan"]);

export async function GET() {
  if (!dbOn) return fail("off", 503);
  try {
    return Response.json({ tickets: await db("ss_tickets?order=created_at.desc&limit=300&select=*") });
  } catch (error) {
    return dbFail(error);
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (typeof body?.id !== "string" || !/^[0-9a-f-]{36}$/.test(body.id) || !STATES.has(String(body.state))) return fail("input", 400);
  const answer = typeof body.answer === "string" ? { answer: body.answer.trim().slice(0, 1000) } : {};
  try {
    const done = await db(`ss_tickets?id=eq.${body.id}&select=id`, { method: "PATCH", body: { state: body.state, ...answer, updated_at: new Date().toISOString() } });
    return done.length ? Response.json({ ok: true }) : fail("none", 404);
  } catch (error) {
    return dbFail(error);
  }
}
