"use client";

import { useState } from "react";
import { Bell, CalendarCheck, CalendarDays, Check, ChevronLeft, ChevronRight, Clock, Coffee, Download, Hourglass, Plus, Scissors, Search, Tag, User, Users, X, BarChart3, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Choice, Face } from "./food-kit";
import { AddButton, Box, Head, Name, Offer, Owner, StateChip, VisitMenu, field, lookOf, mainButton, softButton } from "./salon-admin";
import { VisitDialog } from "./salon-visit";
import { downloadTable } from "@/lib/device";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { WEEK, clock, dateOf, dayName, mins, nameOf, shift, shortDate, until, useClients, useSalonData, type Visit } from "@/lib/salon";

const TINT: Record<string, string> = {
  keldi: "border-l-[#17a338] bg-[#e7f8e9]",
  kutilmoqda: "border-l-[#f5a300] bg-[#fff5dd]",
  yaqin: "border-l-[#f5a300] bg-[#fff5dd]",
  yangi: "border-l-[#a3208d] bg-[#fbe6f7]",
  kelmadi: "border-l-[#e31b5f] bg-[#ffe1ec]",
};
const MARK: Record<string, [string, LucideIcon, string]> = { keldi: ["Keldi", Check, "text-[#0f8a2c]"], kelmadi: ["Kelmadi", X, "text-[#d3152f]"], yangi: ["Yangi", Bell, "text-[#9c1c86]"], kutilmoqda: ["Kutilmoqda", Hourglass, "text-[#b96200]"], yaqin: ["Kutilmoqda", Clock, "text-[#b96200]"] };
/** Half an hour on the day sheet. */
const ROW = 35;
const VIEWS = ["Kun", "Hafta", "Oy"] as const;

export function SalonCalendar() {
  const data = useSalonData();
  const { visits, masters, services, today, now, sample } = data;
  const { rows: clients } = useClients(visits, today);
  const [view, setView] = useState<(typeof VIEWS)[number]>("Kun");
  const [date, setDate] = useState(today);
  const [who, setWho] = useState("");
  const [what, setWhat] = useState("");
  const [find, setFind] = useState<string | null>(null);
  const [open, setOpen] = useState<Visit | Partial<Visit> | null>(null);
  const shown = visits.filter((visit) => visit.state !== "bekor" && (!who || visit.master === who) && (!what || visit.parts.some((part) => part.name === what)));
  const ofDay = (iso: string) => shown.filter((visit) => visit.date === iso).sort((a, b) => a.time.localeCompare(b.time));
  const list = ofDay(date);
  const loose = list.filter((visit) => !masters.some((master) => master.id === visit.master));
  const columns = [...masters.filter((master) => (!who || master.id === who) && (master.on || list.some((visit) => visit.master === master.id))), ...(loose.length || !masters.length ? [{ id: "", name: "Usta tanlanmagan", job: "Yozilishni ochib tanlang", phone: "", from: "09:00", to: "19:00", lunch: "", on: false }] : [])];
  const first = Math.floor(Math.min(540, ...columns.map((one) => mins(one.from)), ...list.filter((visit) => visit.time).map((visit) => mins(visit.time))) / 30) * 30;
  const last = Math.ceil(Math.max(1140, ...columns.map((one) => mins(one.to)), ...list.filter((visit) => visit.time).map((visit) => mins(visit.time) + visit.minutes)) / 30) * 30;
  const rows = (last - first) / 30;
  const px = (minute: number) => ((minute - first) / 30) * ROW;
  const clockNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const count = (state: string) => list.filter((visit) => visit.state === state).length;
  const word = (find ?? "").trim().toLowerCase();
  const side = list.filter((visit) => !word || visit.name.toLowerCase().includes(word) || visit.phone.replace(/\s/g, "").includes(word.replace(/\s/g, "")));
  const monday = shift(date, -((dateOf(date).getDay() + 6) % 7));
  const firstOf = `${date.slice(0, 7)}-01`;
  const grid = shift(firstOf, -((dateOf(firstOf).getDay() + 6) % 7));
  const jump = (step: number) => {
    if (view === "Oy") { const next = dateOf(firstOf); next.setMonth(next.getMonth() + step); setDate(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-01`); return; }
    setDate(shift(date, step * (view === "Hafta" ? 7 : 1)));
  };
  const left = visits.filter((visit) => visit.date === today && visit.state === "kutilmoqda").length;
  const missed = visits.filter((visit) => visit.date === today && visit.state === "kelmadi").length;
  const label = view === "Kun" ? `${date === today ? "Bugun, " : ""}${shortDate(date)}, ${date.slice(0, 4)} (${WEEK[dateOf(date).getDay()]})` : view === "Hafta" ? `${shortDate(monday)} – ${shortDate(shift(monday, 6))}` : `${shortDate(firstOf).split("-")[1]} ${date.slice(0, 4)}`;
  const figures: [string, number, LucideIcon, string, string][] = [["Jami yozilish", list.length, CalendarDays, "border-[#f5dff1] bg-[#fdeefb]", "text-[#a3208d]"], ["Keldi", count("keldi"), Check, "border-[#d8f1da] bg-[#edfaee]", "text-[#17a338]"], ["Kutilmoqda", count("kutilmoqda"), Clock, "border-[#fbeccb] bg-[#fff8e8]", "text-[#ef9a00]"], ["Kelmadi", count("kelmadi"), X, "border-[#fbdce6] bg-[#ffeff4]", "text-[#d3152f]"]];

  return (
    <>
      <Head icon={CalendarDays} title="Kalendar" sub="Ustalar bandligi, yozilishlar va mijozlar tashrifini boshqaring." action={<span className="md:hidden"><AddButton label="Yangi yozilish" onClick={() => setOpen({ date: date < today ? today : date, master: who })} /></span>}>
        <div role="group" aria-label="Ko'rinish" className="flex h-[46px] overflow-hidden rounded-[12px] border border-[#f3e2f1] bg-white max-md:hidden md:mr-[150px]">{VIEWS.map((one) => <button key={one} type="button" aria-pressed={view === one} onClick={() => setView(one)} className={cn("min-w-[78px] px-4 text-[15.5px] font-medium", view === one ? "rounded-[11px] bg-[linear-gradient(90deg,#b03a9d,#8c1478)] text-white" : "text-ink hover:bg-[#fdf3fc]")}>{one}</button>)}</div>
        <button type="button" data-new onClick={() => setOpen({ date: date < today ? today : date, master: who })} className={cn(mainButton, "h-[48px] px-[30px] text-[16px] max-md:hidden")}><Plus className="size-[21px]" /> Yangi yozilish</button>
      </Head>
      {!visits.length && !sample ? <Offer /> : null}
      <PhoneDay data={data} date={date} setDate={setDate} who={who} setWho={setWho} add={setOpen} show={setOpen} />
      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] items-start gap-[14px] max-md:hidden xl:grid-cols-[minmax(0,1fr)_468px]">
        <Box className="p-[8px]">
          <div className="flex flex-wrap gap-[14px] p-[4px] pb-[18px] max-md:gap-[10px] max-md:pb-[12px]">
            <div className="flex h-[46px] flex-1 items-center rounded-[12px] border border-[#f3e2f1] text-[15.5px] font-medium text-ink"><button type="button" aria-label="Oldingi" onClick={() => jump(-1)} className="grid h-full w-[44px] place-items-center"><ChevronLeft className="size-5" /></button><label className="relative flex flex-1 cursor-pointer items-center justify-center gap-[11px] whitespace-nowrap border-x border-[#f3e2f1] px-2"><CalendarDays className="size-[21px]" /><span data-day>{label}</span><input type="date" aria-label="Kunni tanlash" value={date} onChange={(event) => { if (event.target.value) setDate(event.target.value); }} onClick={(event) => event.currentTarget.showPicker?.()} className="absolute inset-0 cursor-pointer opacity-0" /></label><button type="button" aria-label="Keyingi" onClick={() => jump(1)} className="grid h-full w-[44px] place-items-center"><ChevronRight className="size-5" /></button></div>
            <Choice label="Usta" icon={Users} value={who} set={setWho} options={[["", "Barcha ustalar"], ...masters.map((one) => [one.id, one.name] as const)]} className="h-[46px] w-[226px] max-md:w-[calc(50%-5px)]" />
            <Choice label="Xizmat" icon={Tag} value={what} set={setWhat} options={[["", "Barcha xizmatlar"], ...services.map((one) => [one.name, one.name] as const)]} className="h-[46px] w-[230px] max-md:w-[calc(50%-5px)]" />
          </div>
          {masters.length ? (
            <div className="side-scroll flex gap-[11px] overflow-x-auto px-[4px] pb-[22px] max-md:gap-[10px] max-md:pb-[14px]">
              <button type="button" aria-pressed={!who} onClick={() => setWho("")} className={cn("flex h-[54px] shrink-0 items-center gap-[13px] rounded-[12px] px-[22px] text-[15.5px] font-medium", who ? "border border-[#f3e2f1] text-ink" : "bg-[linear-gradient(90deg,#b03a9d,#8c1478)] text-white")}><Users className="size-[21px]" /> Barchasi ({masters.length})</button>
              {masters.map((one) => <button key={one.id} type="button" aria-pressed={who === one.id} onClick={() => setWho(who === one.id ? "" : one.id)} className={cn("flex h-[56px] min-w-[150px] shrink-0 items-center gap-[10px] rounded-[12px] border px-[10px] text-left leading-[1.3]", who === one.id ? "border-[#a3208d] bg-[#fdeefb]" : "border-[#f3e2f1] bg-white")}><span className="relative"><Face name={one.name} size={39} />{one.on ? <span className="absolute -bottom-px right-0 size-[10px] rounded-full border-2 border-white bg-[#17a338]" /> : null}</span><span><b className="block text-[15px] font-semibold text-ink">{one.name}</b><span className="text-[13px] text-[#4a4f73]">{one.job}</span></span></button>)}
            </div>
          ) : <p className="mx-1 mb-4 rounded-[12px] bg-[#fdeefb] px-4 py-3 text-[15px] text-ink">Kalendar ustalar bo&apos;yicha ochiladi. <Link href="/kabinet/sozlamalar?bolim=xodimlar" className="font-semibold text-[#9c1c86] underline">Ustalarni qo&apos;shish</Link></p>}

          {view === "Kun" ? (
            <div className="overflow-x-auto rounded-[12px] border border-[#f7eaf6]">
              <div className="relative" style={{ minWidth: 68 + columns.length * 190 }}>
                <div className="flex h-[70px] border-b border-[#f3e2f1]"><span className="sticky left-0 z-10 w-[68px] shrink-0 bg-white" />{columns.map((one) => <div key={one.id} className="flex min-w-0 flex-1 items-center justify-center gap-[13px] border-l border-[#f7eaf6] px-2 leading-[1.3]"><Face name={one.name} size={39} /><span className="min-w-0"><b className="block truncate text-[15.5px] font-semibold text-ink">{one.name}</b><span className="block truncate text-[14px] text-[#4a4f73]">{one.job}</span></span></div>)}</div>
                <div className="flex pt-[4px]">
                  <div className="sticky left-0 z-10 w-[68px] shrink-0 bg-white">{Array.from({ length: rows }, (_, index) => <div key={index} className="pl-[13px] pt-[5px] text-[14.5px] font-medium leading-none text-[#2c3054]" style={{ height: ROW }}>{clock(first + index * 30)}</div>)}</div>
                  {columns.map((one) => (
                    <div key={one.id} data-column={one.name} className="relative min-w-0 flex-1 border-l border-[#f7eaf6]" style={{ height: rows * ROW }}>
                      {Array.from({ length: rows }, (_, index) => <button key={index} type="button" aria-label={`${one.name}, ${clock(first + index * 30)}: yozish`} onClick={() => setOpen({ date, time: clock(first + index * 30), master: one.id })} className="group block w-full border-b border-[#f9eff8] text-center hover:bg-[#fdf1fc]" style={{ height: ROW }}><Plus className="mx-auto hidden size-4 text-[#a3208d] group-hover:block" /></button>)}
                      {one.lunch ? <div className="pointer-events-none absolute inset-x-[7px] rounded-[10px] bg-[#e7e5f1] px-[15px] py-[8px] text-ink" style={{ top: px(mins(one.lunch)) + 2, height: ROW * 2 - 4 }}><b className="block text-[13px] font-semibold leading-tight">{one.lunch} – {clock(mins(one.lunch) + 60)}</b><span className="mt-[3px] flex items-center gap-[9px] text-[14.5px]"><Coffee className="size-[17px]" /> Tushlik</span></div> : null}
                      {list.filter((visit) => visit.time && (one.id ? visit.master === one.id : loose.includes(visit))).map((visit) => {
                        const look = lookOf(visit, today, now);
                        const [text, Icon, color] = MARK[look];
                        const tall = (visit.minutes / 30) * ROW;
                        return <button key={visit.id} type="button" data-visit={visit.id} onClick={() => setOpen(visit)} className={cn("absolute inset-x-[7px] overflow-hidden rounded-[10px] border border-l-[3px] border-transparent px-[12px] text-left shadow-[0_1px_5px_rgba(80,20,70,.07)]", TINT[look], tall < 40 ? "py-[3px]" : "py-[5px]")} style={{ top: px(mins(visit.time)) + 2, height: Math.max(26, tall - 4) }}><span className="flex items-center justify-between gap-1 text-[13px] leading-[1.25]"><b className="whitespace-nowrap font-semibold text-ink">{visit.time} – {until(visit)}</b><span className={cn("flex items-center gap-1 whitespace-nowrap font-medium", color)}><Icon className="size-[14px]" strokeWidth={2.4} /><span className="max-md:hidden">{text}</span></span></span><b className="mt-[2px] block truncate text-[14.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">{visit.name}</b>{tall > 54 ? <span className="mt-[2px] flex items-center gap-[8px] text-[13.5px] text-[#2c3054]"><Scissors className="size-[15px] shrink-0" strokeWidth={1.8} /><span className="truncate">{nameOf(visit)}</span></span> : null}</button>;
                      })}
                      {date === today && clockNow > first && clockNow < last ? <span aria-hidden className="pointer-events-none absolute inset-x-0 h-[2px] bg-[#d81b8c]" style={{ top: px(clockNow) }} /> : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : view === "Hafta" ? (
            <div className="overflow-x-auto rounded-[12px] border border-[#f7eaf6]"><div className="grid min-w-[900px] grid-cols-7">{Array.from({ length: 7 }, (_, index) => shift(monday, index)).map((iso) => <div key={iso} className="min-h-[560px] border-l border-[#f7eaf6] p-[6px] first:border-l-0"><button type="button" onClick={() => { setDate(iso); setView("Kun"); }} className={cn("mb-2 w-full rounded-[10px] py-2 text-center text-[14px] leading-[1.35] text-ink", iso === today ? "bg-[#fbe1f6] text-[#9c1c86]" : "hover:bg-[#fdf1fc]")}><b className="block font-semibold">{WEEK[dateOf(iso).getDay()]}</b>{shortDate(iso)}</button><div className="space-y-1.5">{ofDay(iso).map((visit) => <button key={visit.id} type="button" onClick={() => setOpen(visit)} className={cn("block w-full rounded-[9px] border-l-[3px] px-2 py-1.5 text-left text-[13.5px] leading-[1.3] text-ink", TINT[lookOf(visit, today, now)])}><b className="font-semibold">{visit.time || "Vaqtsiz"}</b><span className="block truncate">{visit.name}</span></button>)}</div></div>)}</div></div>
          ) : (
            <div className="grid grid-cols-7 overflow-hidden rounded-[12px] border border-[#f7eaf6] text-ink">{[1, 2, 3, 4, 5, 6, 0].map((index) => <b key={index} className="border-b border-[#f3e2f1] py-2.5 text-center text-[14px] font-semibold"><span className="max-md:hidden">{WEEK[index]}</span><span className="md:hidden">{WEEK[index].slice(0, 2)}</span></b>)}{Array.from({ length: 42 }, (_, index) => shift(grid, index)).map((iso) => { const of = ofDay(iso); return <button key={iso} type="button" onClick={() => { setDate(iso); setView("Kun"); }} className={cn("h-[96px] border-b border-r border-[#f7eaf6] p-2 text-left align-top hover:bg-[#fdf1fc] max-md:h-[70px]", iso.slice(0, 7) !== date.slice(0, 7) && "opacity-40")}><span className={cn("grid size-[28px] place-items-center rounded-full text-[15px] font-semibold", iso === today && "bg-[#a3208d] text-white")}>{Number(iso.slice(8))}</span>{of.length ? <span className="mt-2 inline-block rounded-full bg-[#fbe1f6] px-2 py-0.5 text-[13px] font-medium text-[#9c1c86]">{of.length}<span className="max-md:hidden"> ta yozilish</span></span> : null}</button>; })}</div>
          )}
        </Box>

        <div className="space-y-[14px]">
          <Box className="p-[16px]"><Name icon={BarChart3} text={date === today ? "Bugungi ko'rsatkichlar" : `${shortDate(date)} ko'rsatkichlari`} /><div className="mt-[12px] grid grid-cols-4 gap-[12px]">{figures.map(([text, value, Icon, color, tone]) => <div key={text} className={cn("flex h-[100px] flex-col items-center justify-center rounded-[13px] border", color)}><Icon className={cn("size-[23px]", tone)} strokeWidth={2} /><b className="mt-[5px] text-[21px] font-bold leading-[1.2] text-ink">{value}</b><span className="text-[13.5px] tracking-[-0.02em] text-[#2c3054]">{text}</span></div>)}</div></Box>
          <Box className="p-[12px]">
            <Name icon={CalendarDays} text={<>{date === today ? "Bugungi" : shortDate(date)} yozilishlar (<span className="text-[#a3208d]">{list.length}</span>)</>} right={<button type="button" aria-label="Qidirish" aria-expanded={find !== null} onClick={() => setFind(find === null ? "" : null)} className="grid size-[40px] place-items-center rounded-[10px] border border-[#f3e2f1] text-ink"><Search className="size-[20px]" /></button>} />
            {find !== null ? <input autoFocus aria-label="Yozilish qidirish" placeholder="Ism yoki telefon" value={find} onChange={(event) => setFind(event.target.value)} className={cn(field, "mt-2 h-[42px]")} /> : null}
            <div className="mt-[6px] divide-y divide-[#f9eff8]">{side.slice(0, word ? 30 : 8).map((visit) => <div key={visit.id} className="flex min-h-[51px] items-center gap-[12px]"><Face name={visit.name} size={37} /><span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[14.5px] font-semibold tracking-[-0.02em] text-ink">{visit.name}</b><span className="block truncate text-[14px] text-[#4a4f73]">{nameOf(visit)}</span></span><span className="w-[48px] text-[14.5px] text-ink">{visit.time || "—"}</span><span className="flex w-[122px] justify-center">{<StateChip look={lookOf(visit, today, now) === "yaqin" ? "kutilmoqda" : lookOf(visit, today, now)} />}</span><VisitMenu visit={visit} data={data} edit={setOpen} /></div>)}</div>
            {!side.length ? <p className="py-10 text-center text-[15px] text-muted">{word ? "Topilmadi" : "Bu kunga yozilish yo'q."}</p> : null}
            {side.length > 8 && !word ? <Link href="/kabinet/buyurtmalar" className="mt-1 block py-2 text-center text-[14.5px] font-medium text-[#a3208d]">Yana {side.length - 8} ta</Link> : null}
          </Box>
          <Link href="/kabinet/buyurtmalar" className="flex items-center gap-[18px] rounded-[14px] border border-[#f5dff1] bg-[#fdeaf9] px-[22px] py-[17px] text-ink"><Bell className="size-[29px] text-[#a3208d]" strokeWidth={1.7} /><span className="flex-1 leading-[1.4]"><b className="block text-[16.5px] font-semibold">Eslatma</b><span className="text-[14.5px]">{left || missed ? `Bugun ${left} ta mijoz kutilmoqda, ${missed} ta mijoz kelmadi.` : "Bugun uchun eslatma yo'q."}</span></span><ChevronRight className="size-5" /></Link>
        </div>
      </div>
      {open ? <VisitDialog visit={"id" in open && open.id ? (open as Visit) : undefined} start={open} data={data} clients={clients} close={() => setOpen(null)} /> : null}
    </>
  );
}

const MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
const LETTERS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
/** One hour on the phone day sheet. */
const HOUR = 64;

/** Side by side columns for visits that overlap in time. */
function lanes(list: Visit[]) {
  const placed: { visit: Visit; lane: number; of: number }[] = [];
  let group: { visit: Visit; lane: number; of: number }[] = [];
  let end = -1;
  const close = () => { const of = Math.max(1, ...group.map((one) => one.lane + 1)); for (const one of group) one.of = of; placed.push(...group); group = []; };
  for (const visit of list) {
    const from = mins(visit.time);
    if (group.length && from >= end) close();
    const busy = group.filter((one) => mins(one.visit.time) + one.visit.minutes > from).map((one) => one.lane);
    let lane = 0;
    while (busy.includes(lane)) lane += 1;
    group.push({ visit, lane, of: 1 });
    end = Math.max(end, from + visit.minutes);
  }
  close();
  return placed;
}

/** The calendar on a phone, drawn like the phone's own calendar: a week of days, the masters, then the hours of the chosen day. */
function PhoneDay({ data, date, setDate, who, setWho, add, show }: { data: ReturnType<typeof useSalonData>; date: string; setDate: (iso: string) => void; who: string; setWho: (id: string) => void; add: (visit: Partial<Visit>) => void; show: (visit: Visit) => void }) {
  const { visits, masters, today, now } = data;
  const [touch, setTouch] = useState<number | null>(null);
  const monday = shift(date, -((dateOf(date).getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, index) => shift(monday, index));
  const live = visits.filter((visit) => visit.state !== "bekor" && (!who || visit.master === who));
  const list = live.filter((visit) => visit.date === date && visit.time).sort((a, b) => a.time.localeCompare(b.time) || b.minutes - a.minutes);
  const loose = live.filter((visit) => visit.date === date && !visit.time);
  const mine = who ? masters.filter((one) => one.id === who) : masters;
  const first = Math.floor(Math.min(540, ...mine.map((one) => mins(one.from)), ...list.map((visit) => mins(visit.time))) / 60) * 60;
  const last = Math.ceil(Math.max(1140, ...mine.map((one) => mins(one.to)), ...list.map((visit) => mins(visit.time) + visit.minutes)) / 60) * 60;
  const hours = (last - first) / 60;
  const y = (minute: number) => ((minute - first) / 60) * HOUR;
  const clockNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const master = (id: string) => masters.find((one) => one.id === id)?.name;
  const day = dateOf(date);
  const swipe = (end: number) => { if (touch !== null && Math.abs(end - touch) > 45) setDate(shift(date, end < touch ? 7 : -7)); setTouch(null); };
  return (
    <section className="mt-[14px] overflow-hidden rounded-[18px] border border-[#f6e6f3] bg-white text-ink shadow-[0_4px_20px_rgba(150,60,140,.06)] md:hidden">
      <div className="flex items-center gap-2 px-[10px] pt-[10px]">
        <button type="button" aria-label="Oldingi hafta" onClick={() => setDate(shift(date, -7))} className="flex h-[38px] items-center gap-1 rounded-full pl-1 pr-3 text-[17px] font-semibold text-[#9c1c86]"><ChevronLeft className="size-[22px]" strokeWidth={2.4} />{MONTHS[day.getMonth()]}{day.getFullYear() !== dateOf(today).getFullYear() ? ` ${day.getFullYear()}` : ""}</button>
        <span className="flex-1" />
        <label className="relative grid size-[38px] place-items-center rounded-full bg-[#fdf1fb] text-[#9c1c86]"><CalendarDays className="size-[19px]" /><input type="date" aria-label="Kunni tanlash" value={date} onChange={(event) => { if (event.target.value) setDate(event.target.value); }} onClick={(event) => event.currentTarget.showPicker?.()} className="absolute inset-0 opacity-0" /></label>
        <button type="button" aria-label="Keyingi hafta" onClick={() => setDate(shift(date, 7))} className="grid size-[38px] place-items-center rounded-full bg-[#fdf1fb] text-[#9c1c86]"><ChevronRight className="size-[20px]" strokeWidth={2.2} /></button>
      </div>
      <div className="mt-[6px] grid grid-cols-7 px-[4px]" onTouchStart={(event) => setTouch(event.touches[0].clientX)} onTouchEnd={(event) => swipe(event.changedTouches[0].clientX)}>
        {week.map((iso, index) => {
          const on = iso === date;
          const has = live.some((visit) => visit.date === iso);
          return (
            <button key={iso} type="button" data-date={iso} aria-pressed={on} aria-label={`${WEEK[dateOf(iso).getDay()]}, ${shortDate(iso)}`} onClick={() => setDate(iso)} className="flex flex-col items-center pb-[8px] pt-[2px]">
              <span className={cn("text-[12px] font-semibold uppercase", index > 4 ? "text-[#9a8ea0]" : "text-[#4a4f73]")}>{LETTERS[index]}</span>
              <span className={cn("mt-[4px] grid size-[38px] place-items-center rounded-full text-[19px] font-semibold", on ? "bg-[linear-gradient(160deg,#c451b2,#a3208d)] text-white shadow-[0_4px_10px_rgba(163,32,141,.3)]" : iso === today ? "text-[#a3208d]" : "text-ink")}>{Number(iso.slice(8))}</span>
              <span className={cn("mt-[3px] size-[5px] rounded-full", has && !on ? "bg-[#d676c6]" : "bg-transparent")} />
            </button>
          );
        })}
      </div>
      <p className="border-y border-[#f6e8f4] py-[9px] text-center text-[15px] font-semibold">{WEEK[day.getDay()]} — {shortDate(date)}, {day.getFullYear()}</p>
      {masters.length ? (
        <div className="side-scroll flex gap-[8px] overflow-x-auto px-[10px] py-[10px]">
          <button type="button" aria-pressed={!who} onClick={() => setWho("")} className={cn("flex h-[40px] shrink-0 items-center gap-[7px] rounded-full px-[14px] text-[14.5px] font-medium", who ? "border border-[#f0dcec] bg-white" : "bg-[linear-gradient(90deg,#b03a9d,#8c1478)] text-white")}><Users className="size-[17px]" />Barcha ustalar</button>
          {masters.map((one) => <button key={one.id} type="button" aria-pressed={who === one.id} onClick={() => setWho(who === one.id ? "" : one.id)} className={cn("flex h-[40px] shrink-0 items-center gap-[7px] rounded-full pl-[4px] pr-[14px] text-[14.5px] font-medium", who === one.id ? "bg-[linear-gradient(90deg,#b03a9d,#8c1478)] text-white" : "border border-[#f0dcec] bg-white")}><Face name={one.name} size={30} />{one.name}</button>)}
        </div>
      ) : <p className="mx-[10px] my-[10px] rounded-[12px] bg-[#fdeefb] px-4 py-3 text-[14.5px]">Ustalarni kiriting, kalendar ular bo&apos;yicha ochiladi. <Link href="/kabinet/sozlamalar?bolim=xodimlar" className="font-semibold text-[#9c1c86] underline">Ustalarni qo&apos;shish</Link></p>}
      {loose.length ? <div className="mx-[10px] mb-[8px] space-y-[6px]">{loose.map((visit) => <button key={visit.id} type="button" onClick={() => show(visit)} className="flex w-full items-center gap-2 rounded-[10px] border border-dashed border-[#d98bcb] px-3 py-2 text-left text-[14px]"><Clock className="size-[16px] text-[#a3208d]" /><b className="font-semibold">{visit.name}</b><span className="truncate text-muted">vaqt belgilanmagan</span></button>)}</div> : null}
      <div className="relative ml-[58px] mr-[10px] mb-[14px]" style={{ height: hours * HOUR + 12 }}>
        {Array.from({ length: hours + 1 }, (_, index) => (
          <div key={index} className="absolute inset-x-0 flex items-start" style={{ top: index * HOUR }}>
            <span className="-ml-[52px] -mt-[8px] w-[44px] text-right text-[12.5px] font-medium text-[#8a8099]">{clock(first + index * 60)}</span>
            <span className="ml-[8px] mt-[1px] h-px flex-1 bg-[#f2e5ef]" />
          </div>
        ))}
        {Array.from({ length: hours * 2 }, (_, index) => <button key={index} type="button" aria-label={`${clock(first + index * 30)}: yozish`} onClick={() => add({ date, time: clock(first + index * 30), master: who })} className="absolute inset-x-0 active:bg-[#fdf1fc]" style={{ top: index * (HOUR / 2), height: HOUR / 2 }} />)}
        {lanes(list).map(({ visit, lane, of }) => {
          const look = lookOf(visit, today, now);
          const tall = (visit.minutes / 60) * HOUR;
          return (
            <button key={visit.id} type="button" data-visit={visit.id} onClick={() => show(visit)} className={cn("absolute overflow-hidden rounded-[9px] border-l-[3px] px-[8px] text-left shadow-[0_1px_4px_rgba(80,20,70,.08)]", TINT[look], tall < 44 ? "py-[2px]" : "py-[5px]")} style={{ top: y(mins(visit.time)) + 1, height: Math.max(26, tall - 2), left: `calc(${(lane / of) * 100}% + 2px)`, width: `calc(${100 / of}% - 4px)` }}>
              <b className="block truncate text-[13.5px] font-semibold leading-[1.25]">{visit.name}</b>
              {tall >= 44 ? <span className="block truncate text-[12.5px] leading-[1.3] text-[#3d3f5e]">{visit.time} – {until(visit)}{of < 3 ? ` · ${nameOf(visit)}` : ""}</span> : null}
              {tall >= 60 && !who && master(visit.master) ? <span className="block truncate text-[12px] font-medium leading-[1.3] text-[#9c1c86]">{master(visit.master)}</span> : null}
            </button>
          );
        })}
        {date === today && clockNow > first && clockNow < last ? <span aria-hidden className="pointer-events-none absolute -left-[6px] right-0 flex items-center" style={{ top: y(clockNow) - 4 }}><span className="size-[9px] rounded-full bg-[#d81b8c]" /><span className="h-[2px] flex-1 bg-[#d81b8c]" /></span> : null}
        {!list.length ? <p className="pointer-events-none absolute inset-x-0 top-[34%] text-center text-[14.5px] text-muted">Bu kunga yozilish yo&apos;q.<br />Vaqtni bosib yozishingiz mumkin.</p> : null}
      </div>
      {date !== today ? <div className="sticky bottom-[96px] flex justify-start px-[10px] pb-[12px]"><button type="button" onClick={() => setDate(today)} className="h-[40px] rounded-full bg-white px-[18px] text-[15px] font-semibold text-[#9c1c86] shadow-[0_4px_16px_rgba(120,40,110,.18)]">Bugun</button></div> : null}
    </section>
  );
}

const TABS = [["hammasi", "Barchasi"], ["yangi", "Yangi"], ["kutilmoqda", "Kutilmoqda"], ["keldi", "Keldi"], ["kelmadi", "Kelmadi"], ["bekor", "Bekor qilingan"]] as const;
const PERIODS = [["keyin", "Bugun va keyin"], ["bugun", "Bugun"], ["hafta", "So'nggi 7 kun"], ["oy", "So'nggi 30 kun"], ["", "Barcha davr"]] as const;
const PER = 12;

/** All visits as a list: bookings from the site wait here for an answer. */
export function SalonVisits() {
  const data = useSalonData();
  const { visits, masters, today, now, sample } = data;
  const { rows: clients } = useClients(visits, today);
  const [tab, setTab] = useState<string>("hammasi");
  const [period, setPeriod] = useState<string>("keyin");
  const [who, setWho] = useState("");
  const [text, setText] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<Visit | "new" | null>(null);
  const word = text.trim().toLowerCase();
  const inside = (visit: Visit) => !visit.date || (period === "keyin" ? visit.date >= today : period === "bugun" ? visit.date === today : period === "hafta" ? visit.date > shift(today, -7) && visit.date <= today : period === "oy" ? visit.date > shift(today, -30) && visit.date <= today : true);
  const base = visits.filter((visit) => inside(visit) && (!who || visit.master === who) && (!word || visit.name.toLowerCase().includes(word) || (/\d/.test(word) && visit.phone.replace(/\D/g, "").includes(word.replace(/\D/g, ""))) || nameOf(visit).toLowerCase().includes(word)));
  const of = (key: string) => base.filter((visit) => key === "hammasi" || (key === "yangi" ? visit.fresh : visit.state === key && !visit.fresh));
  const rows = period === "keyin" || period === "bugun" ? [...of(tab)].sort((a, b) => Number(b.fresh ?? false) - Number(a.fresh ?? false) || a.date.localeCompare(b.date) || a.time.localeCompare(b.time)) : of(tab);
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const at = Math.min(page, pages);
  const save = () => downloadTable(`yozilishlar-${today}.csv`, [["Sana", "Vaqt", "Mijoz", "Telefon", "Xizmat", "Usta", "Narx", "Holat", "Manba", "Izoh"], ...rows.map((visit) => [visit.date, visit.time, visit.name, visit.phone, nameOf(visit), masters.find((one) => one.id === visit.master)?.name ?? "", visit.price, visit.fresh ? "yangi" : visit.state, visit.source, visit.note])]);
  return (
    <>
      <Head icon={CalendarCheck} title="Yozilishlar" sub="Saytdan va telefondan kelgan barcha yozilishlar." action={<AddButton label="Yangi yozilish" onClick={() => setOpen("new")} />}><Owner /></Head>
      {!visits.length && !sample ? <Offer /> : null}
      <div className="side-scroll mt-[14px] flex gap-[12px] overflow-x-auto">{TABS.map(([key, label]) => <button key={key} type="button" data-tab={label} aria-pressed={tab === key} onClick={() => { setTab(key); setPage(1); }} className={cn("h-[44px] shrink-0 rounded-[12px] px-[20px] text-[15.5px] font-medium", tab === key ? "bg-[linear-gradient(90deg,#8c1478,#c83ab2)] text-white" : "border border-[#f3e2f1] bg-white text-ink")}>{label} ({of(key).length})</button>)}</div>
      <div className="mt-[14px] flex flex-wrap gap-[12px]">
        <label className="relative min-w-[230px] flex-1 max-md:basis-full"><Search className="absolute left-4 top-[13px] size-[20px] text-muted" /><input aria-label="Yozilish qidirish" placeholder="Mijoz ismi, telefon yoki xizmat..." value={text} onChange={(event) => { setText(event.target.value); setPage(1); }} className={cn(field, "h-[46px] pl-[46px]")} /></label>
        <Choice label="Davr" icon={CalendarDays} value={period} set={(next) => { setPeriod(next); setPage(1); }} options={PERIODS} className="h-[46px] w-[210px] max-md:min-w-0 max-md:flex-1" />
        <Choice label="Usta" icon={User} value={who} set={(next) => { setWho(next); setPage(1); }} options={[["", "Barcha ustalar"], ...masters.map((one) => [one.id, one.name] as const)]} className="h-[46px] w-[200px] max-md:min-w-0 max-md:flex-1" />
        <button type="button" onClick={save} disabled={!rows.length} aria-label="Excel" className={cn(softButton, "h-[46px] px-5 text-[15.5px] disabled:opacity-50 max-md:w-[46px] max-md:px-0")}><Download className="size-[19px]" /> <span className="max-md:hidden">Excel</span></button>
      </div>
      <ul aria-label="Yozilishlar" className="mt-[14px] space-y-[10px] md:hidden">{rows.slice((at - 1) * PER, at * PER).map((visit) => {
        const master = masters.find((one) => one.id === visit.master)?.name;
        return (
          <li key={visit.id} data-card={visit.id} className={cn("rounded-[16px] border bg-white p-[12px] shadow-[0_3px_14px_rgba(150,60,140,.06)]", visit.fresh ? "border-[#efc3e6] bg-[#fef6fc]" : "border-[#f6e6f3]")}>
            <div className="flex gap-[12px]">
              {visit.date ? <span className="grid w-[64px] shrink-0 content-center rounded-[12px] bg-[#fbe6f7] py-[8px] text-center leading-[1.2] text-[#9c1c86]"><b className="text-[17px] font-bold">{visit.time}</b><span className="text-[12.5px]">{dayName(visit.date, today)}</span></span> : <button type="button" onClick={() => setOpen(visit)} className="grid w-[64px] shrink-0 place-items-center rounded-[12px] border border-dashed border-[#d98bcb] px-1 text-[12.5px] font-semibold leading-[1.2] text-[#9c1c86]">Vaqt belgilash</button>}
              <div className="min-w-0 flex-1 leading-[1.35]">
                <div className="flex items-start gap-2"><b className="min-w-0 flex-1 truncate pt-[2px] text-[16px] font-semibold tracking-[-0.02em]">{visit.name}</b><span className="-mr-[6px] -mt-[4px]"><VisitMenu visit={visit} data={data} edit={setOpen} /></span></div>
                <span className="block truncate text-[14.5px]">{nameOf(visit)}</span>
                <span className="block truncate text-[13.5px] text-muted">{visit.phone}{master ? ` · ${master}` : ""}</span>
              </div>
            </div>
            <div className="mt-[10px] flex items-center gap-[8px] border-t border-[#f6e8f4] pt-[10px]"><StateChip look={lookOf(visit, today, now)} />{visit.fresh ? <button type="button" onClick={() => data.move(visit, "kutilmoqda")} className="h-[30px] rounded-full bg-[#a3208d] px-3 text-[14px] font-semibold text-white">Tasdiqlash</button> : null}<b className="ml-auto whitespace-nowrap text-[16px] font-bold">{visit.price ? som(visit.price) : "—"}</b></div>
          </li>
        );
      })}</ul>
      {!rows.length ? <p className="mt-[14px] rounded-[16px] bg-white py-12 text-center text-[15.5px] text-muted md:hidden">{visits.length ? "Bu filtrga mos yozilish yo'q." : "Hali yozilish yo'q. Mijoz saytda yozilsa yoki siz qo'shsangiz, shu yerda chiqadi."}</p> : null}
      <Box className="mt-[14px] p-[6px] max-md:hidden">
        <div className="overflow-x-auto"><table className="w-full text-left text-[15px] text-ink max-md:block">
          <thead className="max-md:hidden"><tr className="h-[50px] bg-[#fdf1fb] text-[14.5px] [&>th]:px-[12px] [&>th]:font-semibold"><th className="rounded-l-[10px]">Sana va vaqt</th><th>Mijoz</th><th>Xizmat</th><th>Usta</th><th>Narx</th><th>Manba</th><th>Holat</th><th className="rounded-r-[10px]" /></tr></thead>
          <tbody className="divide-y divide-[#f9eff8] max-md:block">{rows.slice((at - 1) * PER, at * PER).map((visit) => <tr key={visit.id} data-row={visit.id} className={cn("h-[58px] max-md:relative max-md:block max-md:h-auto max-md:py-3 max-md:pr-[44px] [&>td]:px-[12px] max-md:[&>td]:block", visit.fresh && "bg-[#fef2fc]")}><td className="whitespace-nowrap">{visit.date ? <><b className="font-semibold">{dayName(visit.date, today)}, {visit.time}</b><span className="block text-[13.5px] text-muted max-md:hidden">{until(visit)} gacha</span></> : <button type="button" onClick={() => setOpen(visit)} className="font-semibold text-[#9c1c86] underline">Vaqt belgilash</button>}</td><td><span className="flex items-center gap-3"><Face name={visit.name} size={38} /><span className="min-w-0 leading-[1.35]"><b className="block font-semibold">{visit.name}</b><span className="whitespace-nowrap text-[14px] text-muted">{visit.phone}</span></span></span></td><td className="max-w-[260px]"><span className="block truncate">{nameOf(visit)}</span>{visit.note ? <span className="block truncate text-[13.5px] text-muted" title={visit.note}>{visit.note}</span> : null}</td><td className="max-md:!hidden">{masters.find((one) => one.id === visit.master)?.name ?? <span className="text-muted">—</span>}</td><td className="whitespace-nowrap font-semibold">{visit.price ? som(visit.price) : "—"}</td><td className="max-md:!hidden">{visit.source}</td><td><span className="flex items-center gap-2"><StateChip look={lookOf(visit, today, now)} />{visit.fresh ? <button type="button" data-confirm onClick={() => data.move(visit, "kutilmoqda")} className="h-[32px] rounded-full bg-[#a3208d] px-3.5 text-[14px] font-semibold text-white">Tasdiqlash</button> : null}</span></td><td className="w-[52px] max-md:absolute max-md:right-0 max-md:top-2"><VisitMenu visit={visit} data={data} edit={setOpen} /></td></tr>)}</tbody>
        </table></div>
        {!rows.length ? <p className="py-16 text-center text-[16px] text-muted">{visits.length ? "Bu filtrga mos yozilish yo'q." : "Hali yozilish yo'q. Mijoz saytda yozilsa yoki siz qo'shsangiz, shu yerda chiqadi."}</p> : null}
      </Box>
      {pages > 1 ? <Pages at={at} pages={pages} set={setPage} total={`Jami: ${rows.length} ta yozilish`} /> : null}
      {open ? <VisitDialog key={open === "new" ? "new" : open.id} visit={open === "new" ? undefined : open} data={data} clients={clients} close={() => setOpen(null)} /> : null}
    </>
  );
}

/** Page numbers with gaps. */
export function Pages({ at, pages, set, total }: { at: number; pages: number; set: (page: number) => void; total: string }) {
  const shown = Array.from({ length: pages }, (_, index) => index + 1).filter((one) => one === 1 || one === pages || Math.abs(one - at) < 3);
  const cell = "grid size-[40px] place-items-center rounded-[10px] text-[15px] font-medium";
  return <div className="mt-[16px] flex flex-wrap items-center gap-[6px] text-ink"><b className="mr-auto text-[15px] font-semibold">{total}</b><button type="button" aria-label="Oldingi sahifa" disabled={at === 1} onClick={() => set(at - 1)} className={cn(cell, "border border-[#f3e2f1] bg-white disabled:opacity-40")}><ChevronLeft className="size-5" /></button>{shown.map((one, index) => <span key={one} className="flex items-center gap-[6px]">{index && one - shown[index - 1] > 1 ? <span className="px-1">…</span> : null}<button type="button" aria-current={one === at ? "page" : undefined} onClick={() => set(one)} className={cn(cell, one === at ? "bg-[linear-gradient(160deg,#b03a9d,#8c1478)] text-white" : "hover:bg-[#fdeefb]")}>{one}</button></span>)}<button type="button" aria-label="Keyingi sahifa" disabled={at === pages} onClick={() => set(at + 1)} className={cn(cell, "border border-[#f3e2f1] bg-white disabled:opacity-40")}><ChevronRight className="size-5" /></button></div>;
}
