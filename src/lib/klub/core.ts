import type { Klub, Zone } from "./catalog";
import { D, dayStart, H, hourOf, isOpen, money, quote, seatIds, seatName, touchesNight, local } from "./pricing";

/**
 * Bookings of a computer club. One place cannot be sold twice: `repo.put` checks and writes in one step (in the database under a lock).
 * The server runs this over the database; a site that is not on the internet yet, and the template's page, run it in the browser.
 */
export type Status = "new" | "ok" | "in" | "done" | "no" | "miss" | "exp";
export type Call = { id: string; kind: string; created: number; done?: boolean };
export type Booking = {
  id: number; code: string; token: string; branch: string; zone: string; seats: number[]; start: number; end: number; name: string; phone: string; note: string; headset: boolean; adult: boolean; total: number;
  status: Status; source: "web" | "desk"; cash: number; card: number; came: number | null; created: number; calls: Call[]; /** A place closed for repair, not a visit. */ off?: true; /** Grows with every change, so two people never overwrite each other. */ rev?: number;
};
export type Repo = {
  /** Bookings that end after `from` and start before `to`, or the ones asked by code, number or text. */
  list(ask: { from?: number; to?: number; code?: string; id?: number; phone?: string; phones?: string[]; text?: string; limit?: number }): Promise<Booking[]>;
  /** Writes a booking; `lost` are the places somebody holds at that time. */
  put(one: Booking): Promise<{ lost: number[] } | { old: true } | { row: Booking }>;
};
export type Ctx = { cat: Klub; repo: Repo; admin?: boolean; prefix?: string; limit?: (key: string, max: number) => void; news?: (title: string, body: string, made: Booking) => void };
export class Fail extends Error { constructor(public status: number, public code: string, public extra: Record<string, unknown> = {}) { super(code); } }
const need = (ok: unknown, code: string, status = 400) => { if (!ok) throw new Fail(status, code); };
const LIVE: Status[] = ["new", "ok", "in"];
export const holds = (one: Booking) => Boolean(one.off) || LIVE.includes(one.status);
/** What the clock has done to it since the last button. */
export const now = (one: Booking, at = Date.now()): Booking => (one.off || one.end > at ? one : one.status === "in" ? { ...one, status: "done" } : one.status === "new" || one.status === "ok" ? { ...one, status: "exp" } : one);
export const overlap = (one: Booking, other: Booking) => one.id !== other.id && holds(other) && one.branch === other.branch && other.start < one.end && other.end > one.start ? other.seats.filter((seat) => one.seats.includes(seat)) : [];

const text = (value: unknown, max: number) => String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const ABC = "ACDEFHJKMNPRTUVWXY34679";
const random = (size: number, abc: string) => Array.from(crypto.getRandomValues(new Uint32Array(size)), (value) => abc[value % abc.length]).join("");
const hm = (ms: number) => local(ms).toISOString().slice(11, 16), dm = (ms: number) => local(ms).toISOString().slice(5, 10).split("-").reverse().join(".");
export const zoneTitle = (zone: Zone) => zone.title?.uz || zone.name;
/** What the visitor may see of his own booking. */
const mine = (one: Booking) => { const { cash, card, source, came, calls, id, rev, ...rest } = now(one); void [cash, card, source, came, calls, id, rev]; return rest; };
const FAR = 400 * D;

/* new → ok → in → done; a wrong press can be taken back. */
const NEXT: Record<Status, Status[]> = { new: ["ok", "in", "no"], ok: ["in", "miss", "no", "new"], in: ["done", "ok"], miss: ["in", "ok", "done"], no: ["ok", "new"], exp: ["done", "miss"], done: ["in", "miss"] };

export async function handle(ctx: Ctx, url: string, body?: Record<string, unknown>): Promise<unknown> {
  const { cat, repo } = ctx, at = Date.now();
  const [path, search = ""] = url.split("?"), query = new URLSearchParams(search), parts = path.split("/");
  const zoneBy = (id: unknown) => cat.zones.find((one) => one.id === id);
  const seatsIn = (value: unknown, zone: Zone, max: number) => { const all = new Set(seatIds(zone)), seats = [...new Set(Array.isArray(value) ? (value as number[]) : [])].sort((x, y) => x - y); need(seats.length >= 1 && seats.length <= max && seats.every((one) => all.has(one)), "seats"); return seats; };
  const put = async (one: Booking) => { const answer = await repo.put(one); if ("old" in answer) throw new Fail(409, "state"); if ("lost" in answer) throw new Fail(409, "taken", { seats: answer.lost }); return answer.row; };
  const make = (zone: Zone, rest: Partial<Booking> & Pick<Booking, "seats" | "start" | "end">): Booking => ({ id: 0, code: `${ctx.prefix || "PC"}-${random(5, ABC)}`, token: random(24, "abcdefghijkmnpqrstuvwxyz23456789"), branch: zone.branch, zone: zone.id, name: "", phone: "", note: "", headset: false, adult: false, total: 0, status: "new", source: "web", cash: 0, card: 0, came: null, created: at, calls: [], ...rest });
  const setStatus = async (one: Booking, status: Status) => {
    const back = LIVE.includes(status);
    if (back && !LIVE.includes(one.status)) need(one.end > at, "state", 409);
    return put({ ...one, status, came: status === "in" ? at : one.came });
  };

  /* ---------- the visitor ---------- */
  if (path === "busy") {
    const start = Number(query.get("start")), end = Number(query.get("end")), branch = query.get("branch");
    need(Number.isFinite(start) && Number.isFinite(end) && end > start && end - start < 3 * D, "time");
    return { seats: [...new Set((await repo.list({ from: start, to: end })).filter((one) => holds(one) && one.branch === branch).flatMap((one) => one.seats))] };
  }
  if (path === "bookings" && body) {
    const zone = zoneBy(body.zone), hours = Number(body.hours), start = Number(body.start);
    need(zone && zone.hour > 0, "zone");
    need(Number.isInteger(hours) && hours >= 1 && hours <= 12, "hours");
    need(Number.isInteger(start) && start % (H / 2) === 0 && start > at - H / 2 && start < at + 15 * D && isOpen(cat.open, start, hours), "time");
    const seats = seatsIn(body.seats, zone!, 10), name = text(body.name, 40), phone = `+${String(body.phone ?? "").replace(/\D/g, "")}`, end = start + hours * H;
    need(name.length >= 2, "name");
    need(/^\+998\d{9}$/.test(phone), "phone");
    need(!(cat.rules.adult && touchesNight(start, end)) || body.adult === true, "adult");
    ctx.limit?.("bron", 12);
    need((await repo.list({ from: at, phone })).filter((one) => one.status === "new" || one.status === "ok").length < 4, "many", 429);
    const made = await put(make(zone!, { seats, start, end, name, phone, note: text(body.note, 200), headset: Boolean(body.headset), adult: Boolean(body.adult), total: quote(zone!, start, hours).each * seats.length }));
    ctx.news?.(`Yangi bron: ${zoneTitle(zone!)}, ${seats.map((one) => seatName(zone!, one)).join(", ")}`, `${dm(start)} ${hm(start)}–${hm(end)}, ${name}. ${money(made.total)} so'm`, made);
    return mine(made);
  }
  if (parts[0] === "bookings" && parts[1]) {
    const [one] = await repo.list({ code: text(parts[1], 20) });
    const token = String(body?.token ?? query.get("t") ?? "");
    need(one && !one.off && token.length === one.token.length && token === one.token, "notfound", 404);
    if (!body) return mine(one);
    if (parts[2] === "cancel") {
      need(["new", "ok"].includes(now(one).status), "state", 409);
      const done = await setStatus(one, "no");
      ctx.news?.("Bron bekor qilindi", `${one.name}, ${dm(one.start)} ${hm(one.start)}`, done);
      return mine(done);
    }
    if (parts[2] === "call") {
      need(["headset", "pc", "bar", "time", "admin"].includes(String(body.kind)), "kind");
      need(LIVE.includes(one.status) && at > one.start - H / 2 && at < one.end + H / 2, "state", 409);
      need(one.calls.filter((call) => at - call.created < H / 6).length < 6, "slow", 429);
      await put({ ...one, calls: [...one.calls, { id: `${one.id}-${one.calls.length + 1}`, kind: String(body.kind), created: at }].slice(-30) });
      const zone = zoneBy(one.zone);
      ctx.news?.("Mijoz sizni chaqiryapti", `${zone ? zoneTitle(zone) : ""}, joy ${one.seats.join(", ")}: ${{ headset: "naushnik kerak", pc: "kompyuter qotib qoldi", bar: "bardan buyurtma", time: "vaqtni uzaytirmoqchi", admin: "savoli bor" }[String(body.kind)]}`, one);
      return { ok: true };
    }
  }

  /* ---------- the owner ---------- */
  need(parts[0] === "admin", "notfound", 404);
  need(ctx.admin, "login", 401);
  const past = async (list: Booking[]) => {
    const phones = [...new Set(list.map((one) => one.phone).filter(Boolean))], old = phones.length ? await repo.list({ phones }) : [];
    return list.map((one) => { const same = old.filter((other) => other.phone === one.phone && other.id !== one.id).map((other) => now(other, at)); const { token, calls, ...rest } = now(one, at); void [token, calls]; return { ...rest, visits: one.phone ? same.filter((other) => other.status === "in" || other.status === "done").length : 0, misses: one.phone ? same.filter((other) => other.status === "miss").length : 0 }; });
  };
  const row = async (one: Booking) => (await past([one]))[0];
  const byId = async (id: string) => { const [one] = await repo.list({ id: Number(id) || 0 }); need(one && !one.off, "notfound", 404); return one; };
  const [, what, x = ""] = parts;

  if (what === "state") {
    const d0 = dayStart(at), all = await repo.list({ from: d0, limit: 1500 }), visits = all.filter((one) => !one.off && one.start < d0 + 15 * D).sort((a, b) => a.start - b.start || a.id - b.id);
    return {
      list: await past(visits), now: at, last: visits.reduce((max, one) => (one.source === "web" ? Math.max(max, one.id) : max), 0),
      calls: visits.filter((one) => LIVE.includes(one.status)).flatMap((one) => one.calls.filter((call) => !call.done).map((call) => ({ id: call.id, kind: call.kind, created: call.created, booking: one.id }))),
      busy: all.filter((one) => holds(one) && one.start < at + 36 * H && one.end > at).flatMap((one) => one.seats.map((seat) => ({ id: `${one.id}-${seat}`, branch: one.branch, seat, booking: one.off ? null : one.id, start: one.start, end: one.end }))),
    };
  }
  if (what === "bookings" && body) {
    const one = await byId(x), seen = now(one, at), status = String(body.status) as Status;
    need(NEXT[seen.status]?.includes(status), "state", 409);
    need(status !== "in" || one.start - at < 2 * H, "early", 409);
    return row(await setStatus({ ...one, status: seen.status }, status));
  }
  if (what === "desk" && body) {
    const minute = Math.floor(at / 60_000) * 60_000, zone = zoneBy(body.zone), hours = Number(body.hours);
    need(zone, "zone"); need(Number.isInteger(hours) && hours >= 1 && hours <= 12, "hours");
    const start = body.start ? Number(body.start) : minute, seats = seatsIn(body.seats, zone!, 20);
    need(Number.isInteger(start) && start >= minute - 5 * 60_000 && start < minute + 15 * D, "time");
    const digits = String(body.phone ?? "").replace(/\D/g, ""), phone = digits && digits !== "998" ? `+${digits}` : "";
    need(!phone || /^\+998\d{9}$/.test(phone), "phone");
    return row(await put(make(zone!, { seats, start, end: start + hours * H, name: text(body.name, 40) || "Mehmon", phone, note: text(body.note, 200), total: quote(zone!, start, hours).each * seats.length, status: start <= minute ? "in" : "ok", came: start <= minute ? at : null, source: "desk", adult: true })));
  }
  if (what === "extend" && body) {
    const one = await byId(x), add = Number(body.hours), zone = zoneBy(one.zone);
    need(["ok", "in"].includes(now(one, at).status) && zone, "state", 409); need([1, 2, 3].includes(add), "hours");
    const end = one.end + add * H;
    return row(await put({ ...one, end, total: Math.max(one.total, quote(zone!, one.start, Math.round((end - one.start) / H)).each * one.seats.length) }));
  }
  if (what === "move" && body) {
    const one = await byId(x), seats = [...new Set(Array.isArray(body.seats) ? (body.seats as number[]) : [])].sort((p, r) => p - r);
    need(LIVE.includes(now(one, at).status), "state", 409);
    const zone = cat.zones.find((other) => other.branch === one.branch && seats.length && seats.every((seat) => seatIds(other).includes(seat)));
    need(zone && seats.length === one.seats.length, "seats");
    return row(await put({ ...one, seats, zone: zone!.id }));
  }
  if (what === "pay" && body) {
    const one = await byId(x), how = String(body.how);
    need(["ok", "in", "done"].includes(now(one, at).status), "state", 409); need(["cash", "card", "undo"].includes(how), "kind");
    if (how === "undo") return row(await put({ ...one, cash: 0, card: 0 }));
    const due = one.total - one.cash - one.card;
    need(due > 0, "state", 409);
    return row(await put({ ...one, [how]: one[how as "cash" | "card"] + due }));
  }
  if (what === "calls" && body) {
    const one = await byId(x.split("-")[0]);
    await put({ ...one, calls: one.calls.map((call) => (call.id === x ? { ...call, done: true } : call)) });
    return { ok: true };
  }
  if (what === "seat" && body) {
    const zone = cat.zones.find((one) => one.branch === body.branch && seatIds(one).includes(Number(body.seat))), seat = Number(body.seat);
    need(zone, "seats");
    if (body.free) for (const one of (await repo.list({ from: at })).filter((other) => other.off && other.branch === body.branch && other.seats.includes(seat))) await put({ ...one, end: at });
    else await put(make(zone!, { seats: [seat], start: Math.floor(at / 60_000) * 60_000, end: at + FAR, name: "Yopilgan joy", off: true, source: "desk", status: "done" }));
    return { ok: true };
  }
  if (what === "report") {
    const days = Math.max(1, Math.min(92, Math.floor(Number(query.get("days"))) || 7)), branch = query.get("branch") || "", to = dayStart(at) + D, from = to - days * D;
    const all = (await repo.list({ from, to, limit: 5000 })).filter((one) => !one.off && one.start >= from && (!branch || one.branch === branch)).map((one) => now(one, at)), came = all.filter((one) => one.status === "in" || one.status === "done");
    const day = Array.from({ length: days }, (_, i) => ({ t: from + i * D, sum: 0, n: 0 })), zones: Record<string, { sum: number; hours: number; n: number }> = {}, hours = Array<number>(24).fill(0);
    for (const one of came) {
      const n = one.seats.length, d = day[Math.floor((one.start - from) / D)]; d.sum += one.total; d.n++;
      const z = (zones[one.zone] ??= { sum: 0, hours: 0, n: 0 }); z.sum += one.total; z.n++; z.hours += (n * (one.end - one.start)) / H;
      for (let t = one.start; t < one.end; t += H) hours[Math.floor(hourOf(t))] += n;
    }
    const sum = (of: (one: Booking) => number) => came.reduce((total, one) => total + of(one), 0), count = (status: Status) => all.filter((one) => one.status === status).length;
    return { days, day, zones, hours: hours.map((h) => h / days), total: sum((one) => one.total), cash: sum((one) => one.cash), card: sum((one) => one.card), due: sum((one) => Math.max(0, one.total - one.cash - one.card)), visits: came.length, web: came.filter((one) => one.source === "web").length, miss: count("miss"), no: count("no"), exp: count("exp") };
  }
  if (what === "clients") {
    const key = text(query.get("q"), 40).toLowerCase(), people = new Map<string, { phone: string; name: string; visits: number; miss: number; spent: number; last: number; at: number }>();
    for (const raw of await repo.list({ limit: 5000 })) {
      const one = now(raw, at);
      if (one.off || !one.phone) continue;
      const old = people.get(one.phone) ?? { phone: one.phone, name: one.name, visits: 0, miss: 0, spent: 0, last: 0, at: 0 }, came = one.status === "in" || one.status === "done";
      people.set(one.phone, { ...old, name: one.created >= old.at ? one.name : old.name, at: Math.max(old.at, one.created), visits: old.visits + (came ? 1 : 0), miss: old.miss + (one.status === "miss" ? 1 : 0), spent: old.spent + (came ? one.total : 0), last: Math.max(old.last, one.start) });
    }
    const digits = key.replace(/\D/g, "");
    return [...people.values()].filter((one) => !key || one.name.toLowerCase().includes(key) || (digits.length > 1 && one.phone.includes(digits))).sort((a, b) => b.spent - a.spent || b.last - a.last).slice(0, 100);
  }
  if (what === "find") {
    const key = text(query.get("q"), 40);
    return key.length < 2 ? [] : past((await repo.list({ text: key, limit: 40 })).filter((one) => !one.off));
  }
  throw new Fail(404, "notfound");
}
