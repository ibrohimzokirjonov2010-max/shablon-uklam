import type { SiteStyle } from "@/lib/data/types";

/** When a visitor may book a visit. The site, the cabinet and the server count with the same code. */

export type Booking = NonNullable<SiteStyle["booking"]>;
const two = (value: number) => String(value).padStart(2, "0");
export const mins = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
export const clock = (value: number) => `${two(Math.floor(value / 60) % 24)}:${two(value % 60)}`;
/** Monday is 0. */
export const weekday = (iso: string) => (new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7;
export const addDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

const SHORT = ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"];
/** "Dush", "dushanba" and the two-letter "Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya". */
const DAYS = ["dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba"];
const dayOf = (word: string) => { const said = word.toLowerCase(); return DAYS.findIndex((one, index) => said.startsWith(SHORT[index].toLowerCase()) || one.startsWith(said)); };

/** "Dush–Shan, 08:00 – 18:00" written by hand, as seven days; null when it cannot be understood. */
export function readWeek(text: string): [string, string][] | null {
  const time = /(\d{1,2}):(\d\d)\s*[–—-]\s*(\d{1,2}):(\d\d)/.exec(text);
  if (!time || text.split(/\d{1,2}:\d\d\s*[–—-]/).length > 2) return null;
  const open: [string, string] = [`${two(Number(time[1]))}:${time[2]}`, `${two(Number(time[3]))}:${time[4]}`];
  if (open[1] <= open[0]) return null;
  const span = /([A-Za-z]{2,})\s*[–—-]\s*([A-Za-z]{2,})/.exec(text);
  const [from, to] = span ? [dayOf(span[1]), dayOf(span[2])] : [0, 6];
  if (from < 0 || to < from) return null;
  return SHORT.map((_, index) => (index >= from && index <= to ? open : ["", ""]));
}

/** "Dush–Jum 09:00 – 20:00, Shan 10:00 – 18:00, Yak yopiq" for the contact section. */
export function weekText(week: [string, string][]) {
  const text = ([from, to]: [string, string]) => (from ? `${from} – ${to}` : "yopiq");
  const groups: [number, number][] = [];
  week.forEach((day, index) => { const last = groups.at(-1); if (last && text(week[last[0]]) === text(day)) last[1] = index; else groups.push([index, index]); });
  if (groups.length === 1) return week[0][0] ? `Har kuni, ${text(week[0])}` : "Hozircha yopiq";
  return groups.map(([from, to]) => `${SHORT[from]}${to > from ? `–${SHORT[to]}` : ""} ${text(week[from])}`).join(", ");
}

/** The owner's rules; until the week is set, the hours written in the contacts are used. */
export function bookingOf(style: { booking?: Booking } | undefined, hours = ""): Booking {
  const rules = { on: true, ahead: 30, step: 30, seats: 1, auto: false, set: false, week: [] as [string, string][], ...style?.booking };
  const week = rules.set && rules.week.length === 7 ? rules.week : readWeek(hours) ?? SHORT.map((): [string, string] => ["09:00", "20:00"]);
  return { ...rules, week };
}
export const hoursIn = (sections: { type: string; data: Record<string, unknown> }[]) => String(sections.find((section) => section.type === "contact")?.data.hours ?? "");

/** Today and the minute of the day in Tashkent, whatever clock the device has. */
export function tashkent(now = new Date()) {
  const there = new Date(now.getTime() + 5 * 3_600_000);
  return { today: there.toISOString().slice(0, 10), at: there.getUTCHours() * 60 + there.getUTCMinutes() };
}

/** "Vaqt: 19.12.2026 14:00. matn" is how the site writes the chosen time into the order. */
export const WHEN = /^Vaqt: (\d\d)\.(\d\d)\.(\d{4}) (\d\d:\d\d)\.?\s*/;
export const whenLine = (date: string, time: string) => `Vaqt: ${date.split("-").reverse().join(".")} ${time}.`;
export function whenOf(note: string) {
  const found = WHEN.exec(note);
  return found ? { date: `${found[3]}-${found[2]}-${found[1]}`, time: found[4] } : null;
}

/** "Shifokor: Dr. Aziz; matn" follows the time when the visitor chose a doctor. */
const DOCTOR = /^Shifokor: ([^;]{1,80});\s*/;
export const doctorLine = (name: string) => `Shifokor: ${name.replace(/;/g, ",").trim()};`;
export const doctorOf = <T extends { name: string }>(note: string, doctors: T[] | undefined): T | undefined => {
  const name = DOCTOR.exec(note.replace(WHEN, ""))?.[1];
  return name ? doctors?.find((one) => one.name.replace(/;/g, ",").trim() === name) : undefined;
};

type Length = { minutes?: number; gap?: number };
/** How long the chosen services take together. */
export const lengthOf = (list: (Length | undefined)[]) => list.reduce((sum, one) => sum + (one?.minutes || 60) + (one?.gap || 0), 0) || 60;
/** A break of the whole place, such as lunch. */
export const ALL = "*";
/** Visits already standing on a day: start, length and whose they are (the id of the doctor or master, when known). */
export type Taken = [time: string, minutes: number, who?: string][];

/** Why the time cannot be booked; "" when it can. With `who` only that doctor's own visits count, and `team` is how many doctors there are. */
export function timeProblem(rules: Booking, taken: Taken, { date, time, minutes, today, at, who, team = 1 }: { date: string; time: string; minutes: number; today: string; at: number; who?: string; team?: number }) {
  if (date < today || date > addDays(today, rules.ahead)) return "Bu kunga yozilib bo'lmaydi";
  const [from, to] = rules.week[weekday(date)];
  if (!from) return "Bu kuni ishlamaymiz";
  const start = mins(time);
  if (start < mins(from) || start + Math.min(minutes, mins(to) - mins(from)) > mins(to)) return "Bu vaqtda ishlamaymiz";
  if (date === today && start <= at) return "Bu vaqt o'tib ketdi";
  const same = taken.filter(([other, length]) => mins(other) < start + minutes && start < mins(other) + length);
  if (same.some((one) => one[2] === ALL)) return "Bu vaqt band";
  const together = same.length;
  // Shifokori yozilmagan qabul ham kimdir birini band qiladi.
  if (who) return same.some((one) => one[2] === who) || together >= Math.max(team, 1) ? "Bu vaqt band" : "";
  return together >= rules.seats ? "Bu vaqt band" : "";
}

export function timesOf(rules: Booking, date: string) {
  const [from, to] = rules.week[weekday(date)];
  if (!from) return [];
  return Array.from({ length: Math.ceil((mins(to) - mins(from)) / rules.step) }, (_, index) => clock(mins(from) + index * rules.step));
}
