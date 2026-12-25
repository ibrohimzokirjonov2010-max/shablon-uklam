"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Coffee, Phone, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { WEEK, clock, dateOf, longTime, mins, nameOf, shift, until, type Visit } from "@/lib/salon";

/** The day of a clinic or a salon: a week to step through, then the hours with the people booked and the time still free. */

export type Tone = { main: string; soft: string; line: string };
export const CLINIC: Tone = { main: "#0060FF", soft: "#E8F1FF", line: "#E3E8F2" };
export const SALON: Tone = { main: "#9C1C86", soft: "#FBE6F7", line: "#F1DFEE" };
const vars = (tone: Tone) => ({ "--ds": tone.main, "--ds-soft": tone.soft, "--ds-line": tone.line }) as React.CSSProperties;

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const LETTERS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
const mondayOf = (iso: string) => shift(iso, -((dateOf(iso).getDay() + 6) % 7));
/** "25-dekabr, juma" */
export const dayTitle = (iso: string) => `${Number(iso.slice(8))}-${MONTHS[Number(iso.slice(5, 7)) - 1]}, ${WEEK[dateOf(iso).getDay()].toLowerCase()}`;
const nextMonth = (iso: string, step: number) => { const day = dateOf(`${iso.slice(0, 7)}-01`); day.setMonth(day.getMonth() + step); return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-01`; };

/** Left and right by touch; a mostly vertical move stays a scroll. */
function useSwipe(turn: (step: 1 | -1) => void) {
  const from = useRef<[number, number] | null>(null);
  return {
    onTouchStart: (event: React.TouchEvent) => { from.current = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null; },
    onTouchEnd: (event: React.TouchEvent) => {
      if (!from.current) return;
      const [x, y] = [event.changedTouches[0].clientX - from.current[0], event.changedTouches[0].clientY - from.current[1]];
      from.current = null;
      if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(y) * 1.8) turn(x < 0 ? 1 : -1);
    },
  };
}

type Days = { date: string; today: string; set: (iso: string) => void; /** Visits on each day. */ count: (iso: string) => number };

/** Seven days with a step of a week on both sides. */
export function WeekStrip({ date, today, set, count, tone, className }: Days & { tone: Tone; className?: string }) {
  const monday = mondayOf(date);
  const [slide, setSlide] = useState<{ week: string; from: string }>({ week: monday, from: "" });
  if (slide.week !== monday) setSlide({ week: monday, from: monday > slide.week ? "ds-next" : "ds-prev" });
  const swipe = useSwipe((step) => set(shift(date, step * 7)));
  const arrow = "grid h-full w-[36px] shrink-0 place-items-center rounded-[13px] border border-[var(--ds-line)] bg-white text-[var(--ds)] transition-colors hover:bg-[var(--ds-soft)] active:scale-95 active:bg-[var(--ds-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds)] md:w-[48px]";
  return (
    <div role="group" aria-label="Hafta kunlari" style={vars(tone)} className={cn("flex h-[62px] gap-[5px] md:h-[66px] md:gap-[8px]", className)}>
      <button type="button" aria-label="Oldingi hafta" onClick={() => set(shift(date, -7))} className={arrow}><ChevronLeft className="size-[21px]" strokeWidth={2.3} /></button>
      <div key={monday} className={cn("grid min-w-0 flex-1 touch-pan-y grid-cols-7 gap-[5px] md:gap-[8px]", slide.from)} {...swipe}>
        {LETTERS.map((letter, index) => {
          const iso = shift(monday, index);
          const on = iso === date;
          const many = count(iso);
          return (
            <button key={iso} type="button" data-date={iso} aria-pressed={on} aria-label={`${dayTitle(iso)}${many ? `, ${many} ta yozilish` : ""}`} onClick={() => set(iso)} className={cn("relative flex flex-col items-center justify-center rounded-[13px] border leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds)]", on ? "border-transparent bg-[var(--ds)] text-white shadow-[0_6px_14px_color-mix(in_srgb,var(--ds)_28%,transparent)]" : iso === today ? "border-[var(--ds)] bg-white text-[var(--ds)]" : "border-[var(--ds-line)] bg-white text-ink hover:bg-[var(--ds-soft)]")}>
              <b className="text-[18px] font-bold tabular-nums">{Number(iso.slice(8))}</b>
              <span className={cn("mt-[5px] text-[12.5px] font-medium", on ? "text-white/90" : "text-[#5a6180]")}>{letter}</span>
              <span className={cn("absolute bottom-[5px] h-[4px] rounded-full", many > 4 ? "w-[14px]" : many > 1 ? "w-[9px]" : "w-[4px]", many ? (on ? "bg-white" : "bg-[var(--ds)]") : "bg-transparent")} />
            </button>
          );
        })}
      </div>
      <button type="button" aria-label="Keyingi hafta" onClick={() => set(shift(date, 7))} className={arrow}><ChevronRight className="size-[21px]" strokeWidth={2.3} /></button>
    </div>
  );
}

/** A whole month to jump to any day. */
export function MonthGrid({ date, today, set, count, tone, className }: Days & { tone: Tone; className?: string }) {
  const [month, setMonth] = useState(`${date.slice(0, 7)}-01`);
  const [seen, setSeen] = useState(date);
  if (seen !== date) { setSeen(date); setMonth(`${date.slice(0, 7)}-01`); }
  const start = mondayOf(month);
  const rows = shift(start, 35).slice(0, 7) === month.slice(0, 7) ? 42 : 35;
  const step = "grid size-[44px] place-items-center rounded-[12px] text-[var(--ds)] hover:bg-[var(--ds-soft)] active:bg-[var(--ds-soft)]";
  return (
    <div style={vars(tone)} className={cn("rounded-[18px] border border-[var(--ds-line)] bg-white p-[10px] text-ink", className)}>
      <div className="flex items-center"><button type="button" aria-label="Oldingi oy" onClick={() => setMonth(nextMonth(month, -1))} className={step}><ChevronLeft className="size-[21px]" strokeWidth={2.3} /></button><b className="flex-1 text-center text-[16.5px] font-bold capitalize">{MONTHS[Number(month.slice(5, 7)) - 1]} {month.slice(0, 4)}</b><button type="button" aria-label="Keyingi oy" onClick={() => setMonth(nextMonth(month, 1))} className={step}><ChevronRight className="size-[21px]" strokeWidth={2.3} /></button></div>
      <div className="mt-[4px] grid grid-cols-7 text-center text-[12.5px] font-semibold text-[#5a6180]">{LETTERS.map((one) => <span key={one} className="py-[5px]">{one}</span>)}</div>
      <div className="grid grid-cols-7 justify-items-center gap-y-[2px]">
        {Array.from({ length: rows }, (_, index) => shift(start, index)).map((iso) => {
          const many = count(iso);
          const on = iso === date;
          return <button key={iso} type="button" aria-pressed={on} aria-label={`${dayTitle(iso)}${many ? `, ${many} ta yozilish` : ""}`} onClick={() => set(iso)} className={cn("relative grid h-[42px] w-full max-w-[46px] place-items-center rounded-[12px] pb-[4px] text-[15.5px] font-semibold tabular-nums", on ? "bg-[var(--ds)] text-white" : iso === today ? "text-[var(--ds)] ring-1 ring-inset ring-[var(--ds)]" : "hover:bg-[var(--ds-soft)]", !on && iso.slice(0, 7) !== month.slice(0, 7) && "text-[#a6abbf]")}>{Number(iso.slice(8))}{many ? <span className={cn("absolute bottom-[5px] size-[5px] rounded-full", on ? "bg-white" : "bg-[var(--ds)]")} /> : null}</button>;
        })}
      </div>
    </div>
  );
}

type Look = "yangi" | "kutilmoqda" | "keldi" | "kelmadi" | "bekor";
const lookOf = (visit: Visit): Look => (visit.fresh ? "yangi" : visit.state);
const CHIP: Record<Look, string> = { yangi: "bg-[var(--ds)] text-white", kutilmoqda: "bg-[#FFF1D2] text-[#7A4300]", keldi: "bg-[#DDF5E4] text-[#0F5A2A]", kelmadi: "bg-[#FFE4D6] text-[#8A3208]", bekor: "bg-[#ECEEF4] text-[#4a5272]" };
const BAR: Record<Look, string> = { yangi: "bg-[var(--ds)]", kutilmoqda: "bg-[#F2A60D]", keldi: "bg-[#22A652]", kelmadi: "bg-[#E8692B]", bekor: "bg-[#B4B9CB]" };

export type Acts = { open: (visit: Visit) => void; confirm: (visit: Visit) => void; done: (visit: Visit) => void; doneWord: string; price: (visit: Visit) => string; who?: (visit: Visit) => string; more?: (visit: Visit) => React.ReactNode };

/** One booked person. The whole card opens the visit; calling and answering stand on it as buttons. */
function VisitCard({ visit, acts, day }: { visit: Visit; acts: Acts; /** Shown when cards of several days stand together. */ day?: string }) {
  const look = lookOf(visit);
  const gone = look === "bekor" || look === "kelmadi";
  const who = acts.who?.(visit);
  const price = acts.price(visit);
  const small = "relative inline-flex h-[44px] items-center justify-center gap-[7px] whitespace-nowrap rounded-[12px] px-[14px] text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds)]";
  return (
    <article data-visit={visit.id} className={cn("relative rounded-[16px] border bg-white py-[11px] pl-[17px] pr-[11px] text-ink transition-shadow hover:shadow-[0_6px_20px_rgba(20,30,80,.09)]", look === "yangi" ? "border-[var(--ds)]" : "border-[var(--ds-line)]", gone && "bg-[#fafbfd]")}>
      <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[15px]"><span className={cn("absolute inset-y-0 left-0 w-[5px]", BAR[look])} /></span>
      <button type="button" aria-label={`${visit.name}, ${visit.time || "vaqti yo'q"}: ochish`} onClick={() => acts.open(visit)} className="absolute inset-0 rounded-[16px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ds)]" />
      <div className="pointer-events-none md:flex md:items-center md:gap-[18px]">
        <div className="flex items-center gap-[8px] md:w-[118px] md:shrink-0 md:flex-col md:items-start md:gap-[1px]">
          <b className="whitespace-nowrap text-[15.5px] font-bold tabular-nums">{day ? `${day}${visit.time ? `, ${visit.time}` : ""}` : visit.time ? `${visit.time} – ${until(visit)}` : "Vaqt belgilanmagan"}</b>
          {visit.time && !day ? <span className="text-[13.5px] text-[#5a6180]">{longTime(visit.minutes)}</span> : null}
          <span className={cn("ml-auto rounded-full px-[10px] py-[3px] text-[13px] font-semibold md:hidden", CHIP[look])}>{look === "keldi" ? acts.doneWord : LOOKS[look]}</span>
        </div>
        <div className="mt-[7px] flex min-w-0 flex-1 items-center gap-[10px] md:mt-0">
          <div className="min-w-0 flex-1 leading-[1.3]">
            <b className={cn("block truncate text-[17.5px] font-bold tracking-[-0.02em]", look === "bekor" && "text-[#5a6180] line-through decoration-1")}>{visit.name}</b>
            <span className="block truncate text-[15px] text-[#3f4663]">{nameOf(visit)}</span>
            {who || price ? <span className="mt-[1px] flex gap-[10px] text-[14px] text-[#5a6180]">{price ? <span className="whitespace-nowrap font-semibold text-[#3f4663]">{price}</span> : null}{who ? <span className="truncate">{who}</span> : null}</span> : null}
          </div>
          <span className={cn("rounded-full px-[11px] py-[4px] text-[13.5px] font-semibold max-md:hidden", CHIP[look])}>{look === "keldi" ? acts.doneWord : LOOKS[look]}</span>
        </div>
        {gone || (look === "keldi" && !acts.more) ? null : (
          <div className={cn("pointer-events-auto mt-[10px] flex gap-[8px] md:mt-0", look === "keldi" && "max-md:hidden")}>
            {look === "yangi" ? <button type="button" onClick={() => acts.confirm(visit)} className={cn(small, "bg-[var(--ds)] text-white hover:brightness-110 max-md:flex-1")}><Check className="size-[18px]" strokeWidth={2.6} />Tasdiqlash</button> : null}
            {look === "kutilmoqda" ? <button type="button" onClick={() => acts.done(visit)} className={cn(small, "bg-[var(--ds-soft)] text-[var(--ds)] hover:brightness-95 max-md:flex-1")}><Check className="size-[18px]" strokeWidth={2.6} />{acts.doneWord}</button> : null}
            {visit.phone ? <a href={`tel:${visit.phone.replace(/\s/g, "")}`} aria-label={`${visit.name}: qo'ng'iroq qilish`} className={cn(small, "border border-[var(--ds-line)] bg-white hover:bg-[var(--ds-soft)] md:w-[44px] md:px-0")}><Phone className="size-[18px]" /><span className="md:hidden">Qo&apos;ng&apos;iroq</span></a> : null}
            {acts.more ? <span className="relative max-md:hidden">{acts.more(visit)}</span> : null}
          </div>
        )}
      </div>
    </article>
  );
}
const LOOKS: Record<Look, string> = { yangi: "Yangi", kutilmoqda: "Kutilmoqda", keldi: "Keldi", kelmadi: "Kelmadi", bekor: "Bekor qilingan" };

/** Hours of the day: who is booked, what is free. `places` is how many people can be served at the same time. */
function hoursOf(visits: Visit[], open: string, close: string, lunch: readonly [string, string] | null, places: number) {
  const timed = visits.filter((visit) => visit.time).sort((a, b) => a.time.localeCompare(b.time) || b.minutes - a.minutes);
  const holds = timed.filter((visit) => visit.state === "kutilmoqda" || visit.state === "keldi");
  const [from, to] = open ? [mins(open), mins(close)] : [0, 0];
  const starts = timed.map((visit) => mins(visit.time));
  const first = Math.floor(Math.min(...(open ? [from] : []), ...starts, 24 * 60) / 60);
  const last = Math.ceil(Math.max(to, ...starts.map((one) => one + 1), 0) / 60);
  const busy = (a: number, b: number) => holds.filter((visit) => mins(visit.time) < b && a < mins(visit.time) + visit.minutes).length;
  const rows: { hour: number; items: ({ visit: Visit } | { lunch: readonly [string, string] } | { free: [number, number]; left: number })[] }[] = [];
  for (let hour = first; hour < last; hour += 1) {
    const [a, b] = [hour * 60, hour * 60 + 60];
    const items: { at: number; one: (typeof rows)[number]["items"][number] }[] = timed.filter((visit) => mins(visit.time) >= a && mins(visit.time) < b).map((visit) => ({ at: mins(visit.time), one: { visit } }));
    const rest: [number, number] | null = lunch ? [mins(lunch[0]), mins(lunch[1])] : null;
    if (lunch && rest && rest[0] >= a && rest[0] < b) items.push({ at: rest[0], one: { lunch } });
    // Bo'sh bo'laklar chorak soatlab qidiriladi: 15 daqiqadan kichigi ko'rsatilmaydi.
    let begin = -1;
    let left = places;
    for (let at = Math.max(a, from); at <= Math.min(b, to); at += 15) {
      const full = at >= Math.min(b, to) || (rest ? at < rest[1] && rest[0] < at + 15 : false) || busy(at, at + 15) >= places;
      if (!full) { if (begin < 0) { begin = at; left = places; } left = Math.min(left, places - busy(at, at + 15)); }
      else if (begin >= 0) { items.push({ at: begin + 0.5, one: { free: [begin, at], left } }); begin = -1; }
    }
    if (items.length) rows.push({ hour, items: items.sort((x, y) => x.at - y.at).map((item) => item.one) });
  }
  return rows;
}

export type SheetProps = Days & {
  tone: Tone; title: string; visits: Visit[]; now: number;
  open: string; close: string; lunch: readonly [string, string] | null; places: number; placeWord: string;
  add: (start: { date: string; time?: string }) => void; addWord: string; acts: Acts;
  /** Masters of a salon; a clinic with one doctor has none. */
  people?: { id: string; name: string }[]; who?: string; setWho?: (id: string) => void;
  state: Look | ""; setState: (state: Look | "") => void;
  query: string; setQuery: (text: string) => void; placeholder: string; searchOnWide?: boolean;
  /** Every visit, for the search and for the new ones of other days. */
  all: Visit[]; closed: React.ReactNode; children?: React.ReactNode;
};
const STATES: Look[] = ["yangi", "kutilmoqda", "keldi", "kelmadi", "bekor"];

export function DaySheet(props: SheetProps) {
  const { tone, title, date, today, set, count, visits, now, open, close, lunch, places, placeWord, add, addWord, acts, people = [], who = "", setWho, state, setState, query, setQuery, placeholder, searchOnWide, all, closed, children } = props;
  const [month, setMonth] = useState(false);
  const [sieve, setSieve] = useState(false);
  const [side, setSide] = useState({ date, from: "" });
  if (side.date !== date) setSide({ date, from: date > side.date ? "ds-next" : "ds-prev" });
  const swipe = useSwipe((step) => set(shift(date, step)));
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.key !== "ArrowLeft" && event.key !== "ArrowRight") || event.altKey || event.ctrlKey || event.metaKey) return;
      if (document.querySelector("[role=dialog]") || (event.target as HTMLElement).closest("input,select,textarea,[role=tablist]")) return;
      set(shift(date, event.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [date, set]);
  const word = query.trim().toLowerCase();
  const digits = word.replace(/\D/g, "");
  const fits = (visit: Visit) => visit.name.toLowerCase().includes(word) || nameOf(visit).toLowerCase().includes(word) || (digits.length > 2 && visit.phone.replace(/\D/g, "").includes(digits));
  // Qidiruv va "Yangi" hamma kunlardan topadi, qolgan holatlar shu kunning o'zidan.
  const wideList = word ? all.filter((visit) => fits(visit) && (!state || lookOf(visit) === state)) : state === "yangi" ? all.filter((visit) => visit.fresh) : null;
  const ahead = wideList?.filter((visit) => !visit.date || visit.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)) ?? [];
  const past = wideList?.filter((visit) => visit.date && visit.date < today).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)) ?? [];
  const found = [...ahead, ...past];
  const shown = state ? visits.filter((visit) => lookOf(visit) === state) : visits.filter((visit) => visit.state !== "bekor");
  const loose = shown.filter((visit) => !visit.time);
  const rows = state ? hoursOf(shown, "", "", null, places) : hoursOf(shown, open, close, lunch, places);
  // O'tib ketgan bo'sh soatlar bitta qatorga yig'iladi: yozilgan odamlar darrov ko'rinadi.
  const clockNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const oldRow = (row: (typeof rows)[number]) => (date < today || (date === today && row.hour * 60 + 60 <= clockNow)) && row.items.every((item) => "free" in item);
  const lines: ((typeof rows)[number] & { until?: number })[] = [];
  for (const row of rows) {
    const last = lines.at(-1);
    if (last?.until && oldRow(row) && last.until === row.hour * 60) last.until = (row.items.at(-1) as { free: [number, number] }).free[1];
    else lines.push(oldRow(row) ? { ...row, until: (row.items.at(-1) as { free: [number, number] }).free[1] } : row);
  }
  const many = (one: Look) => (one === "yangi" ? all.filter((visit) => visit.fresh).length : visits.filter((visit) => lookOf(visit) === one).length);
  const chip = (on: boolean) => cn("flex h-[44px] shrink-0 items-center gap-[7px] whitespace-nowrap rounded-[13px] px-[15px] text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ds)]", on ? "bg-[#141B38] text-white" : "border border-[var(--ds-line)] bg-white text-ink hover:bg-[var(--ds-soft)]");
  const states = (
    <>
      <button type="button" aria-pressed={!state} onClick={() => setState("")} className={chip(!state)}>Barcha</button>
      {STATES.filter((one) => many(one) || state === one).map((one) => <button key={one} type="button" data-state={one} aria-pressed={state === one} onClick={() => setState(state === one ? "" : one)} className={chip(state === one)}>{one === "keldi" ? acts.doneWord : LOOKS[one]}<span className={cn("tabular-nums", state === one ? "text-white/80" : "text-[#5a6180]")}>{many(one)}</span></button>)}
    </>
  );
  const scroll = "flex min-w-0 flex-1 gap-[8px] overflow-x-auto [scrollbar-width:none]";
  return (
    <section style={vars(tone)} className="-mx-[14px] min-w-0 overflow-x-clip px-[14px] pb-[6px] text-ink">
      <header className="flex items-center gap-[10px] md:hidden">
        <button type="button" aria-expanded={month} aria-label="Oy taqvimi" onClick={() => setMonth(!month)} className="min-w-0 flex-1 text-left"><h1 className="flex items-center gap-[6px] text-[26px] font-extrabold leading-[1.15] tracking-[-0.035em]">{title}<ChevronDown className={cn("size-[22px] shrink-0 transition-transform", month && "rotate-180")} strokeWidth={2.3} /></h1><span className="mt-[2px] block text-[15px] font-medium text-[#4a5272]">{dayTitle(date)}</span></button>
        <button type="button" data-new onClick={() => add({ date: date < today ? today : date })} className="flex h-[46px] items-center gap-[7px] rounded-[13px] bg-[var(--ds)] px-[15px] text-[15.5px] font-bold text-white shadow-[0_6px_14px_color-mix(in_srgb,var(--ds)_26%,transparent)] active:brightness-95"><Plus className="size-[20px]" strokeWidth={2.5} />Yangi</button>
      </header>
      <div className="hidden items-center gap-[12px] pb-[14px] md:flex"><h2 className="flex-1 text-[21px] font-bold tracking-[-0.03em] first-letter:uppercase">{dayTitle(date)}</h2>{date !== today ? <button type="button" onClick={() => set(today)} className="h-[44px] rounded-[12px] border border-[var(--ds-line)] bg-white px-[16px] text-[15px] font-semibold hover:bg-[var(--ds-soft)]">Bugunga qaytish</button> : null}</div>
      {month ? <MonthGrid date={date} today={today} count={count} tone={tone} set={(iso) => { set(iso); setMonth(false); }} className="mt-[12px] md:hidden" /> : <WeekStrip date={date} today={today} set={set} count={count} tone={tone} className="max-md:mt-[14px]" />}
      <div className="mt-[12px] flex gap-[8px]">
        {date !== today ? <button type="button" onClick={() => set(today)} className="h-[44px] shrink-0 rounded-[13px] bg-[var(--ds-soft)] px-[14px] text-[15px] font-bold text-[var(--ds)] md:hidden">Bugun</button> : null}
        {people.length > 1 && setWho ? (
          <>
            <div className={scroll}>
              <button type="button" aria-pressed={!who} onClick={() => setWho("")} className={chip(!who)}>Barcha</button>
              {people.map((one) => <button key={one.id} type="button" aria-pressed={who === one.id} onClick={() => setWho(who === one.id ? "" : one.id)} className={chip(who === one.id)}>{one.name}</button>)}
            </div>
            <button type="button" aria-label="Holat bo'yicha saralash" aria-expanded={sieve || Boolean(state)} onClick={() => { if (sieve || state) { setSieve(false); setState(""); } else setSieve(true); }} className={cn("grid size-[44px] shrink-0 place-items-center rounded-[13px] border", sieve || state ? "border-[var(--ds)] bg-[var(--ds-soft)] text-[var(--ds)]" : "border-[var(--ds-line)] bg-white")}><SlidersHorizontal className="size-[20px]" /></button>
          </>
        ) : <div className={scroll}>{states}</div>}
      </div>
      {people.length > 1 && (sieve || state) ? <div className={cn(scroll, "mt-[8px]")}>{states}</div> : null}
      <label className={cn("relative mt-[10px] flex h-[48px] items-center", !searchOnWide && "md:hidden")}>
        <Search aria-hidden className="pointer-events-none absolute left-[14px] size-[20px] text-[#5a6180]" />
        <input type="search" aria-label="Qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} className="h-full w-full rounded-[14px] border border-[var(--ds-line)] bg-white pl-[44px] pr-[48px] text-[16px] outline-none placeholder:text-[#646b87] focus:border-[var(--ds)] [&::-webkit-search-cancel-button]:hidden" />
        {query ? <button type="button" aria-label="Qidiruvni tozalash" onClick={() => setQuery("")} className="absolute right-[2px] grid size-[44px] place-items-center text-[#4a5272]"><X className="size-[19px]" /></button> : null}
      </label>
      {children}

      {wideList ? (
        <div className="mt-[14px]" aria-live="polite">
          <p className="mb-[8px] text-[15px] font-semibold text-[#4a5272]">{found.length ? (word ? `${found.length} ta topildi` : `${found.length} ta yangi yozilish javob kutyapti`) : word ? "Bunday yozilish topilmadi" : "Yangi yozilish yo'q"}</p>
          <div className="space-y-[8px]">{found.slice(0, 60).map((visit) => <VisitCard key={visit.id} visit={visit} acts={acts} day={visit.date ? (visit.date === today ? "Bugun" : dayTitle(visit.date).split(",")[0]) : "Vaqt belgilanmagan"} />)}</div>
        </div>
      ) : (
        <div key={date} data-day-list={date} className={cn("mt-[14px] touch-pan-y", side.from)} {...swipe}>
          {loose.length ? <div className="mb-[10px] space-y-[8px]">{loose.map((visit) => <VisitCard key={visit.id} visit={visit} acts={acts} />)}</div> : null}
          {!open && !state ? <div className="mb-[10px] rounded-[16px] border border-dashed border-[#c5cbdc] bg-white px-[18px] py-[22px] text-center text-[16px]"><Coffee className="mx-auto mb-[8px] size-[26px] text-[#5a6180]" /><b className="block font-bold">Dam olish kuni</b><span className="mt-[3px] block text-[15px] text-[#4a5272]">{closed}</span></div> : null}
          {lines.map(({ hour, items, until: end }) => {
            const old = date < today || (date === today && hour * 60 + 60 <= clockNow);
            const live = date === today && Math.floor(clockNow / 60) === hour;
            const [head] = items;
            if (end && "free" in head) return <button key={hour} type="button" data-past onClick={() => add({ date, time: clock(head.free[0]) })} className="mb-[8px] flex h-[44px] w-full items-center gap-[8px] rounded-[13px] text-left text-[15px] font-medium text-[#5a6180] hover:bg-white"><span className="w-[62px] shrink-0 font-bold tabular-nums md:w-[74px] md:text-[16px]">{clock(head.free[0])}</span><span className="flex h-full min-w-0 flex-1 items-center rounded-[13px] border border-dashed border-[#d5dae7] px-[14px]">{clock(end)} gacha yozilish bo&apos;lmagan</span></button>;
            return (
              <div key={hour} data-hour={hour} className="flex gap-[8px] pb-[8px]">
                <div className={cn("flex w-[62px] shrink-0 items-center gap-[6px] self-start pt-[1px] text-[15px] font-bold tabular-nums md:w-[74px] md:text-[16px]", live ? "text-[var(--ds)]" : old ? "text-[#6b7290]" : "text-ink")}>{clock(hour * 60)}<span aria-hidden className={cn("size-[8px] rounded-full", live ? "bg-[var(--ds)] ring-[3px] ring-[var(--ds-soft)]" : "bg-[#cfd5e4]")} /></div>
                <div className="min-w-0 flex-1 space-y-[8px]">
                  {items.map((item) => {
                    if ("visit" in item) return <VisitCard key={item.visit.id} visit={item.visit} acts={acts} />;
                    if ("lunch" in item) return <div key="tushlik" className="flex min-h-[48px] items-center gap-[10px] rounded-[16px] bg-[#E9ECF3] px-[15px] text-[15px] font-semibold text-[#3f4663]"><Coffee className="size-[20px]" />Tushlik<span className="ml-auto tabular-nums">{item.lunch[0]} – {item.lunch[1]}</span></div>;
                    const [a, b] = item.free;
                    const whole = b - a === 60;
                    const text = whole ? "Bo'sh vaqt" : `Bo'sh: ${clock(a)} – ${clock(b)}`;
                    const at = date === today && clockNow > a && clockNow < b ? Math.min(b - 15, Math.ceil(clockNow / 15) * 15) : a;
                    if (old || (date === today && b <= clockNow)) return null;
                    return (
                      <button key={a} type="button" data-free={clock(a)} onClick={() => add({ date, time: clock(at) })} className="group flex min-h-[60px] w-full items-center gap-[12px] rounded-[16px] border border-dashed border-[#bcc4d8] bg-white/70 px-[12px] text-left transition-colors hover:border-[var(--ds)] hover:bg-[var(--ds-soft)] active:bg-[var(--ds-soft)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ds)] md:min-h-[54px]">
                        <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-[var(--ds-soft)] text-[var(--ds)]"><Plus className="size-[19px]" strokeWidth={2.4} /></span>
                        <span className="min-w-0 flex-1 leading-[1.3]"><b className="block text-[15.5px] font-bold tabular-nums">{text}</b><span className="block truncate text-[14px] text-[#4a5272]">{places > 1 ? `${item.left} ${placeWord} bo'sh` : addWord}</span></span>
                        <ChevronRight className="size-[19px] shrink-0 text-[#7a819b]" />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {state && !rows.length && !loose.length ? <p className="rounded-[16px] bg-white py-[34px] text-center text-[16px] text-[#4a5272]">Bu kunda bunday yozilish yo&apos;q.</p> : null}
        </div>
      )}
    </section>
  );
}

/** Beside the day on a computer: the month, the day in numbers and the bookings waiting for an answer. */
export function DaySide({ tone, date, today, set, count, visits, all, acts }: Days & { tone: Tone; visits: Visit[]; all: Visit[]; acts: Acts }) {
  const fresh = all.filter((visit) => visit.fresh).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const of = (state: string) => visits.filter((visit) => visit.state === state && !visit.fresh).length;
  return (
    <aside style={vars(tone)} className="space-y-[14px] text-ink max-xl:hidden">
      <MonthGrid date={date} today={today} set={set} count={count} tone={tone} />
      <dl className="grid grid-cols-3 rounded-[18px] border border-[var(--ds-line)] bg-white py-[14px] text-center">{([["Kutilmoqda", of("kutilmoqda")], [acts.doneWord, of("keldi")], ["Kelmadi", of("kelmadi")]] as const).map(([label, value]) => <div key={label} className="border-l border-[var(--ds-line)] first:border-0"><dd className="text-[24px] font-extrabold leading-none tabular-nums">{value}</dd><dt className="mt-[6px] text-[13.5px] text-[#4a5272]">{label}</dt></div>)}</dl>
      {fresh.length ? (
        <div className="rounded-[18px] border border-[var(--ds)] bg-white p-[14px]">
          <h2 className="text-[17px] font-bold tracking-[-0.02em]">Javob kutyapti: {fresh.length} ta</h2>
          <ul className="mt-[4px] divide-y divide-[var(--ds-line)]">{fresh.slice(0, 6).map((visit) => <li key={visit.id} className="flex items-center gap-[10px] py-[9px]"><button type="button" onClick={() => (visit.date ? set(visit.date) : acts.open(visit))} className="min-w-0 flex-1 text-left leading-[1.35]"><b className="block truncate text-[15.5px] font-bold">{visit.name}</b><span className="block truncate text-[14px] text-[#4a5272]">{visit.date ? `${dayTitle(visit.date).split(",")[0]}, ${visit.time || "vaqtsiz"}` : "Vaqt belgilanmagan"}</span></button><button type="button" aria-label={`${visit.name}: tasdiqlash`} onClick={() => acts.confirm(visit)} className="grid size-[44px] shrink-0 place-items-center rounded-[12px] bg-[var(--ds)] text-white hover:brightness-110"><Check className="size-[20px]" strokeWidth={2.6} /></button></li>)}</ul>
        </div>
      ) : null}
    </aside>
  );
}
