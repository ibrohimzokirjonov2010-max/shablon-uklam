import { db, dbFail, dbOn, fail } from "@/lib/db";

/** Real figures for the team. It lives under /admin, so src/proxy.ts lets in only those who know ADMIN_PASSWORD. The content of the owners' notebooks is never sent here. */
const PERSON = "id,number,name,phone,google_sub,niche,business,step,created_at,last_seen,account:ss_accounts(email,name)";

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  const person = new URL(request.url).searchParams.get("odam");
  const uuid = (value: string) => /^[0-9a-f-]{36}$/.test(value);
  try {
    if (person) {
      const ids = person.split(",").filter(uuid).slice(0, 10);
      if (!ids.length) return fail("input", 400);
      const sites = await db<{ id: string }>(`ss_sites?person_id=in.(${ids})&select=id`);
      const where = sites.length ? `or=(person_id.in.(${ids}),site_id.in.(${sites.map((one) => one.id)}))` : `person_id=in.(${ids})`;
      return Response.json({ events: await db(`ss_events?${where}&order=id.desc&limit=200&select=*`) }, { headers: { "Cache-Control": "no-store" } });
    }
    const [[overview], people, sites, events, orders] = await Promise.all([
      db("ss_overview?select=*"),
      db(`ss_people?order=created_at.desc&limit=1000&select=${PERSON}`),
      db("ss_site_list?order=created_at.desc&limit=1000&select=*"),
      db("ss_events?order=id.desc&limit=300&select=*"),
      // Xaridorning ismi va telefoni bu yerga berilmaydi: u do'kon egasiniki.
      db("ss_orders?order=created_at.desc&limit=300&select=id,number,site_id,total,status,payment,created_at"),
    ]);
    return Response.json({ overview, people, sites, events, orders }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return dbFail(error);
  }
}
