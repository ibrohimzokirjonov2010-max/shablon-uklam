/** Prices and hours of a computer club. The page, the panel and the server count with this same code. */
export const H = 3_600_000, D = 24 * H, TZ = 5 * H; // Toshkent UTC+5, yozgi vaqt yo'q

export type Open = { from: number; to: number };
type Priced = { hour: number; day: { from: number; to: number; price: number } | null; packs: Record<string, number>; night: number };
type Placed = { kind: string; from: number; seats: number };
export type Line = { t: "day" | "hour" | "pack" | "night"; h: number; p: number; n: number };

export const local = (ms: number) => new Date(ms + TZ); // getUTC* bilan o'qiladi
export const dayStart = (ms: number) => Math.floor((ms + TZ) / D) * D - TZ;
export const hourOf = (ms: number) => ((ms + TZ) % D) / H; // 13.5 = 13:30
export const isNight = (zone: Priced, start: number, hours: number) => Boolean(zone.night) && hourOf(start) + hours <= 9;
/** Whether the club works all this time; `to` past 24 is the next morning. */
export function isOpen(open: Open | undefined, start: number, hours: number) {
  if (!open || open.to - open.from >= 24) return true;
  const at = hourOf(start);
  return [at, at + 24].some((one) => one >= open.from && one + hours <= open.to);
}

/** The cheapest way: by the hour, the daytime price, packs and the night pack. */
export function quote(zone: Priced, start: number, hours: number) {
  const packs = Object.entries(zone.packs || {}).map(([h, p]): [number, number] => [Number(h), Number(p)]).filter(([, p]) => p > 0);
  type Step = { sum: number; prev: number; part: Omit<Line, "n"> | null };
  const best: Step[] = [{ sum: 0, prev: 0, part: null }];
  for (let i = 1; i <= hours; i++) {
    const h = hourOf(start + (i - 1) * H), d = zone.day;
    const day = d && h >= d.from && h + 1 <= d.to;
    const price = day ? Math.min(d.price, zone.hour) : zone.hour;
    let b: Step = { sum: best[i - 1].sum + price, prev: i - 1, part: { t: day ? "day" : "hour", h: 1, p: price } };
    for (const [ph, pp] of packs) if (i >= ph && best[i - ph].sum + pp <= b.sum) b = { sum: best[i - ph].sum + pp, prev: i - ph, part: { t: "pack", h: ph, p: pp } };
    best.push(b);
  }
  let parts: Omit<Line, "n">[] = [];
  for (let i = hours; i > 0; i = best[i].prev) parts.unshift(best[i].part!);
  let each = best[hours].sum;
  if (isNight(zone, start, hours) && zone.night <= each) { each = zone.night; parts = [{ t: "night", h: hours, p: zone.night }]; }
  const lines: Line[] = [];
  for (const p of parts) {
    const same = lines.find((l) => l.t === p.t && l.h === p.h && l.p === p.p);
    if (same) same.n++; else lines.push({ ...p, n: 1 });
  }
  return { each, lines, save: Math.max(0, zone.hour * hours - each) };
}

/** Whether the visit touches 22:00–06:00 (the rule about minors). */
export const touchesNight = (start: number, end: number) => { for (let t = start; t < end; t += H / 4) { const h = hourOf(t); if (h >= 22 || h < 6) return true; } return false; };

export const seatIds = (z: Placed) => Array.from({ length: z.seats }, (_, i) => z.from + i);
export const seatName = (z: Placed, id: number) => (z.kind === "ps" ? `PS${id - z.from + 1}` : z.kind === "kino" ? "Kino" : String(id));
export const money = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, " ");
