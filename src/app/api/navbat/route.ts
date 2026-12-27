import { after } from "next/server";
import { clock, lengthOf, mins, tashkent, whenOf } from "@/lib/booking";
import { db, dbFail, dbOn, fail, sameOrigin, tooMany } from "@/lib/db";
import { addEvents } from "@/lib/events";
import { tell } from "@/lib/push";
import { visitOf } from "@/lib/session";
import type { Product, SiteStyle } from "@/lib/data/types";

/**
 * A visitor's own visit, opened with the key given when it was booked.
 * GET ?key=: how it stands now. GET ?key=&ics=1: the same for the phone's calendar. DELETE {key}: the visitor calls it off.
 */
type Row = { id: string; number: number; customer: string; note: string; status: string; paid_at: string | null; items: { id: string; name: string }[]; site_id: string; created_at: string };
type Site = { id: string; name: string; slug: string; data: { products: Product[]; style?: SiteStyle; niche?: string; sections?: { type: string; data: Record<string, unknown> }[] } };
type Slot = { date?: string; time?: string; minutes?: number };
const fresh = { headers: { "Cache-Control": "no-store" } };

async function read(key: unknown) {
  const id = visitOf(key);
  if (!id) return null;
  const [row] = await db<Row>(`ss_orders?id=eq.${id}&select=id,number,customer,note,status,paid_at,items,site_id,created_at`);
  const when = row ? whenOf(row.note) : null;
  if (!row || !when) return null;
  const [[site], notes] = await Promise.all([
    db<Site>(`ss_sites?id=eq.${row.site_id}&select=id,name,slug,data`),
    db<{ data: { slots?: Record<string, Slot> } }>(`ss_notes?site_id=eq.${row.site_id}&key=eq.salon&select=data`).catch(() => []),
  ]);
  if (!site) return null;
  // Egasi vaqtni panelda ko'chirgan bo'lsa, mijoz ham yangi vaqtni ko'radi.
  const slot = notes[0]?.data.slots?.[row.id] ?? {};
  const services = row.items.filter((item) => item.id);
  const date = slot.date || when.date, time = slot.time || when.time;
  const minutes = slot.minutes || lengthOf(services.map((item) => site.data.products.find((one) => one.id === item.id)));
  const now = tashkent(), end = mins(time) + minutes;
  return {
    row, site, date, time, minutes, end, started: date < now.today || (date === now.today && mins(time) <= now.at),
    view: {
      number: String(row.number), serviceName: services.map((item) => item.name).join(", "), date, time, endTime: clock(end),
      status: row.status === "bekor" ? "cancelled" : row.status === "yolda" || row.status === "yakunlangan" ? "done" : "active", past: date < now.today || (date === now.today && end <= now.at),
    },
  };
}
type Found = NonNullable<Awaited<ReturnType<typeof read>>>;

function calendar({ row, site, date, time, minutes, view }: Found) {
  const start = Date.parse(`${date}T${time}:00+05:00`), stamp = (at: number) => new Date(at).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const text = (value: string) => value.replace(/([\\;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
  const address = String(site.data.sections?.find((section) => section.type === "contact")?.data.address ?? "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sayt Studio//Navbat//UZ", "BEGIN:VEVENT", `UID:${row.id}@sayt-studio`, `DTSTAMP:${stamp(Date.parse(row.created_at))}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(start + minutes * 60_000)}`,
    `SUMMARY:${text(`${site.name}: ${view.serviceName}`)}`, ...(address ? [`LOCATION:${text(address)}`] : []), "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT1H", `DESCRIPTION:${text(`1 soatdan keyin: ${site.name}`)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
}

export async function GET(request: Request) {
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "navbat", 300)) return fail("limit", 429);
  const query = new URL(request.url).searchParams;
  try {
    const found = await read(query.get("key"));
    if (!found) return fail("missing", 404);
    if (query.get("ics")) return new Response(calendar(found), { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'inline; filename="navbat.ics"', "Cache-Control": "no-store" } });
    return Response.json(found.view, fresh);
  } catch (error) {
    return dbFail(error);
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return fail("origin", 403);
  if (!dbOn) return fail("off", 503);
  if (tooMany(request, "navbat", 300)) return fail("limit", 429);
  const key = ((await request.json().catch(() => null)) as { key?: unknown } | null)?.key;
  try {
    const found = await read(key);
    if (!found) return fail("missing", 404);
    const { row, site, view, started } = found;
    if (view.status === "cancelled") return Response.json(view, fresh);
    if (started || view.status === "done") return Response.json({ error: "past", text: "Boshlangan yoki oʻtgan navbatni bekor qilib boʻlmaydi." }, { status: 409 });
    if (row.paid_at) return Response.json({ error: "paid", text: "Bu navbat uchun toʻlov qilingan. Bekor qilish uchun qoʻngʻiroq qiling." }, { status: 409 });
    const done = await db<{ id: string }>(`ss_orders?id=eq.${row.id}&status=eq.${row.status}&paid_at=is.null&select=id`, { method: "PATCH", body: { status: "bekor" } });
    if (!done.length) return Response.json({ error: "busy", text: "Navbat hozirgina oʻzgardi. Sahifani yangilang." }, { status: 409 });
    await addEvents([{ site_id: site.id, kind: "holat", text: `№${row.number}: mijoz bekor qildi` }]);
    after(() => tell(site.id, { title: `Mijoz bekor qildi: ${found.date.slice(8)}.${found.date.slice(5, 7)}, ${found.time}`, body: `${row.customer}: ${view.serviceName}\n${site.name}`, url: `/kabinet/buyurtmalar?sayt=${site.slug}`, tag: `buyurtma-${row.number}` }));
    return Response.json({ ...view, status: "cancelled" }, fresh);
  } catch (error) {
    return dbFail(error);
  }
}
