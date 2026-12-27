import { db } from "@/lib/db";
import { ALL, doctorOf, lengthOf, mins, whenOf, type Taken } from "@/lib/booking";
import type { Product, SiteStyle } from "@/lib/data/types";

/** What the owner's own calendar adds: visits typed in by hand and site bookings moved to another time, length or person. */
type Slot = { date?: string; time?: string; minutes?: number; master?: string };
type Book = { slots?: Record<string, Slot>; visits?: (Slot & { state?: string })[] };
type Row = { id: string; note: string; items: { id: string }[] };
const TIME = /^\d\d:\d\d$/;

type Shop = { id: string; data: { products: Product[]; style?: SiteStyle; niche?: string } };
/** Visits standing on this day, from the site and from the owner's calendar, without anyone's name. */
export const takenOn = async (site: Shop, date: string): Promise<Taken> => (await takenIn(site, [date]))[date];
/** The same for several days at once. */
export async function takenIn(site: Shop, dates: string[]): Promise<Record<string, Taken>> {
  const said = dates.map((date) => `Vaqt: ${date.split("-").reverse().join(".")} `);
  const days = dates.length === 1 ? `note=like.${encodeURIComponent(said[0])}*` : `or=(${said.map((one) => encodeURIComponent(`note.like."${one}*"`)).join(",")})`;
  const base = `ss_orders?site_id=eq.${site.id}&status=neq.bekor&select=id,note,items`;
  const [rows, notes] = await Promise.all([
    db<Row>(`${base}&${days}&limit=${Math.min(1000, 400 + dates.length * 100)}`),
    db<{ key: string; data: Book & { settings?: { lunch?: boolean; lunchFrom?: string; lunchTo?: string } } }>(`ss_notes?site_id=eq.${site.id}&key=in.(salon,klinika)&select=key,data`).catch(() => []),
  ]);
  const book: Book = notes.find((one) => one.key === "salon")?.data ?? {};
  // Klinika paneli tushlikni egasi o'zgartirmagan bo'lsa ham 13:00 – 14:00 deb ko'rsatadi, sayt ham shunday qiladi.
  const rest = { lunch: site.data.niche === "klinika", lunchFrom: "13:00", lunchTo: "14:00", ...notes.find((one) => one.key === "klinika")?.data.settings };
  const long = TIME.test(rest.lunchFrom) && TIME.test(rest.lunchTo) ? mins(rest.lunchTo) - mins(rest.lunchFrom) : 0;
  const lunch: Taken = rest.lunch && long > 0 ? [[rest.lunchFrom, long, ALL]] : [];
  const slots = book.slots ?? {};
  // Boshqa kundan shu kunlarga ko'chirilgan yozuvlar.
  const moved = Object.keys(slots).filter((id) => dates.includes(slots[id]?.date ?? "") && /^[0-9a-f-]{36}$/.test(id) && !rows.some((row) => row.id === id)).slice(-100);
  if (moved.length) rows.push(...await db<Row>(`${base}&id=in.(${moved.join(",")})`));
  const doctors = site.data.style?.people?.doctors;
  return Object.fromEntries(dates.map((date) => {
    const online = rows.flatMap((row): Taken => {
      const slot = slots[row.id] ?? {}, when = whenOf(row.note);
      const time = slot.time ?? when?.time ?? "";
      if ((slot.date ?? when?.date) !== date || !TIME.test(time)) return [];
      const who = slot.master || doctorOf(row.note, doctors)?.id;
      return [[time, slot.minutes || lengthOf(row.items.map((item) => site.data.products.find((one) => one.id === item.id))), who]];
    });
    const typed = (Array.isArray(book.visits) ? book.visits : []).flatMap((visit): Taken => (visit.date === date && TIME.test(visit.time ?? "") && (visit.state === "kutilmoqda" || visit.state === "keldi") ? [[visit.time!, Number(visit.minutes) || 60, visit.master || undefined]] : []));
    return [date, [...online, ...typed, ...lunch]];
  }));
}
