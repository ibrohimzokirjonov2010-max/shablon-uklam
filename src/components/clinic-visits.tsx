"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BarChart3, CalendarCheck, CalendarDays, CalendarPlus, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock, Coffee, Hourglass, MoreHorizontal, Pencil, Phone, Trash2, X } from "lucide-react";
import { Avatar, Card, Field, Modal, ModalHead, PageHead, Pill, SampleOffer, Stat, Tabs, input, mainBtn, softBtn, useClinicData, useOpenVisit, type ClinicData, type VisitStart } from "./clinic-kit";
import { useApp } from "@/lib/data/store";
import { bookingOf } from "@/lib/booking";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { VISIT_LOOK, dayText, lookKey } from "@/lib/clinic";
import { WEEK, clock, dateOf, isoOf, longTime, mins, minutesOf, nameOf, priceNow, shift, until, type Visit, type VisitState } from "@/lib/salon";

const LENGTHS = [10, 15, 20, 30, 40, 45, 60, 75, 90, 120, 150, 180];
const TIMES = Array.from({ length: 60 }, (_, index) => clock(7 * 60 + index * 15));
const ROW = 36;

/** Working hours of one day, the lunch break and every visit that has a time. */
function useDay(data: ClinicData, iso: string) {
  const { style } = useApp();
  const site = useSite();
  const week = bookingOf(style, site.hours).week;
  const [open, close] = week[(dateOf(iso).getDay() + 6) % 7];
  const list = data.visits.filter((visit) => visit.date === iso);
  const timed = list.filter((visit) => visit.time).sort((a, b) => a.time.localeCompare(b.time));
  const lunch = data.settings.lunch && open && data.settings.lunchFrom < close && data.settings.lunchTo > open ? [data.settings.lunchFrom, data.settings.lunchTo] as const : null;
  return { open, close, list, timed, lunch };
}

/** Visits that stand at the same time on the same day. */
function clash(visits: Visit[], visit: Pick<Visit, "id" | "date" | "time" | "minutes">) {
  if (!visit.date || !visit.time) return undefined;
  const from = mins(visit.time);
  return visits.find((one) => one.id !== visit.id && one.date === visit.date && one.time && (one.state === "kutilmoqda" || one.state === "keldi") && mins(one.time) < from + visit.minutes && from < mins(one.time) + one.minutes);
}

/** Writes a new visit or changes one. Opens from the top bar, a patient card or an empty slot. */
export function VisitForm({ start, close }: { start: VisitStart; close: () => void }) {
  const data = useClinicData();
  const { toast } = useApp();
  const old = start.edit;
  const first = old ? data.services.find((one) => one.name === old.parts[0]?.name) : undefined;
  const [form, setForm] = useState({
    name: old?.name ?? start.name ?? "", phone: old?.phone ? showPhone(cleanPhone(old.phone) || old.phone) : start.phone ? showPhone(cleanPhone(start.phone) || start.phone) : "",
    date: old?.date || start.date || data.today, time: old?.time || start.time || "",
    service: first?.id ?? (old?.parts[0]?.name ? "_" : ""), minutes: old?.minutes ?? data.settings.minutes, price: String(old?.price ?? ""), note: old?.note ?? "",
  });
  const [error, setError] = useState("");
  const [warned, setWarned] = useState("");
  const day = useDay(data, form.date || data.today);
  const set = (patch: Partial<typeof form>) => { setForm((now) => ({ ...now, ...patch })); setError(""); setWarned(""); };
  const pick = (id: string) => {
    const service = data.services.find((one) => one.id === id);
    set(service ? { service: id, minutes: minutesOf(service), price: String(priceNow(service)) } : { service: id });
  };
  const known = data.patients.find((one) => one.phone === cleanPhone(form.phone) || (form.name.trim() && one.name.toLowerCase() === form.name.trim().toLowerCase()));
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim()) { setError("Bemorning ismini yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!form.date) { setError("Kunni tanlang"); return; }
    if (!form.time) { setError("Vaqtni tanlang"); return; }
    const service = data.services.find((one) => one.id === form.service);
    const parts = service ? [{ name: service.name, price: Number(form.price) || 0 }] : form.service === "_" && old ? old.parts : [];
    const visit: Visit = {
      ...(old ?? { id: data.newId("qabul"), master: "", state: "kutilmoqda" as VisitState, source: "Telefon" as const, remind: [], made: new Date().toISOString() }),
      name: form.name.trim(), phone: showPhone(cleanPhone(form.phone)), date: form.date, time: form.time, minutes: Number(form.minutes) || 30,
      parts, price: Number(form.price.replace(/\D/g, "")) || 0, note: form.note.trim(),
    };
    const other = clash(data.visits, visit);
    const inLunch = day.lunch && mins(visit.time) < mins(day.lunch[1]) && mins(day.lunch[0]) < mins(visit.time) + visit.minutes;
    const outside = !day.open ? "Bu kun dam olish kuni." : mins(visit.time) < mins(day.open) || mins(visit.time) + visit.minutes > mins(day.close) ? `Ish vaqti ${day.open} – ${day.close}.` : "";
    const warning = other ? `Bu vaqtda ${other.name} yozilgan (${other.time} – ${until(other)}).` : inLunch ? "Bu vaqt tushlik tanaffusiga to'g'ri keladi." : outside;
    if (warning && warned !== warning) { setWarned(warning); return; }
    if (!data.save(visit)) { setError("Saqlanmadi: brauzer xotirasi to'lgan"); return; }
    toast("success", old ? "Uchrashuv saqlandi" : `${visit.name} ${dayText(visit.date)} ${visit.time} ga yozildi`);
    close();
  };
  return (
    <Modal label={old ? "Uchrashuvni tahrirlash" : "Yangi uchrashuv"} close={close} className="md:max-w-[720px]">
      <ModalHead icon={CalendarPlus} title={old ? "Uchrashuvni tahrirlash" : "Yangi uchrashuv"} sub="Bemorni qabulga yozing" close={close} />
      <form noValidate onSubmit={save}>
        <div className="grid gap-[16px] p-[22px] max-md:p-[16px] md:grid-cols-2">
          <Field label="Bemor (F.I.Sh.)" must>
            <input list="clinic-patients" value={form.name} onChange={(event) => { const name = event.target.value; const found = data.patients.find((one) => one.name === name); set(found ? { name, phone: showPhone(cleanPhone(found.phone) || found.phone) } : { name }); }} placeholder="Masalan: Aliyev Bekzod" className={input} autoComplete="off" />
            <datalist id="clinic-patients">{data.patients.slice(0, 200).map((one) => <option key={one.phone} value={one.name}>{one.phone}</option>)}</datalist>
          </Field>
          <Field label="Telefon" must hint={known && !old ? "· bazada bor" : undefined}><input {...phoneField(form.phone, (phone) => set({ phone }))} className={input} /></Field>
          <Field label="Sana" must><input type="date" value={form.date} onChange={(event) => set({ date: event.target.value })} className={input} /></Field>
          <Field label="Vaqt" must hint={day.open ? `· ish vaqti ${day.open} – ${day.close}` : "· dam olish kuni"}>
            <select value={form.time} onChange={(event) => set({ time: event.target.value })} className={input}>
              <option value="">Tanlang</option>
              {TIMES.map((time) => { const taken = clash(data.visits, { id: old?.id ?? "", date: form.date, time, minutes: Number(form.minutes) || 30 }); return <option key={time} value={time}>{time}{taken ? " · band" : ""}</option>; })}
            </select>
          </Field>
          <Field label="Xizmat">
            <select value={form.service} onChange={(event) => pick(event.target.value)} className={input}>
              <option value="">Tanlanmagan</option>
              {form.service === "_" && old ? <option value="_">{nameOf(old)}</option> : null}
              {data.services.filter((one) => one.active || one.id === form.service).map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-[12px]">
            <Field label="Davomiylik"><select value={form.minutes} onChange={(event) => set({ minutes: Number(event.target.value) })} className={input}>{[...new Set([...LENGTHS, Number(form.minutes)])].sort((a, b) => a - b).map((one) => <option key={one} value={one}>{longTime(one)}</option>)}</select></Field>
            <Field label="Narx"><input inputMode="numeric" value={form.price ? Number(form.price.replace(/\D/g, "")).toLocaleString("ru-RU").replace(/\u00a0/g, " ") : ""} onChange={(event) => set({ price: event.target.value.replace(/\D/g, "") })} placeholder="so'm" className={input} /></Field>
          </div>
          <Field label="Izoh" className="md:col-span-2"><textarea value={form.note} onChange={(event) => set({ note: event.target.value.slice(0, 300) })} rows={3} placeholder="Masalan: 11-tish, nazorat ko'rigi" className={cn(input, "h-auto resize-y py-3")} /></Field>
          {warned ? <p role="alert" className="rounded-[12px] border border-[#ffd8a8] bg-[#fff6ea] px-4 py-3 text-[14.5px] text-[#8a4b00] md:col-span-2">{warned} Shunday saqlash uchun yana bir marta bosing.</p> : null}
          {error ? <p role="alert" className="text-[14.5px] font-medium text-[#d61f3a] md:col-span-2">{error}</p> : null}
        </div>
        <footer className="flex justify-end gap-[12px] border-t border-[#eef1f7] p-[18px] max-md:sticky max-md:bottom-0 max-md:bg-white">
          <button type="button" onClick={close} className={cn(softBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}>Bekor qilish</button>
          <button type="submit" className={cn(mainBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}><Check className="size-[20px]" />{warned ? "Baribir saqlash" : "Saqlash"}</button>
        </footer>
      </form>
    </Modal>
  );
}

/** The three dots of one visit. */
export function VisitActions({ visit, data }: { visit: Visit; data: ClinicData }) {
  const [open, setOpen] = useState(false);
  const openVisit = useOpenVisit();
  const move = (state: VisitState) => { data.move(visit, state); setOpen(false); };
  const row = "flex h-[40px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[14.5px] text-ink hover:bg-[#f2f5fb]";
  return (
    <span className="relative" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <button type="button" aria-label={`${visit.name}: amallar`} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-[36px] place-items-center rounded-full text-ink hover:bg-[#f2f5fb]"><MoreHorizontal className="size-[20px]" /></button>
      {open ? (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <span className="absolute right-0 top-[38px] z-40 block w-[210px] rounded-[13px] border border-[#e9edf5] bg-white p-1.5 shadow-[0_14px_36px_rgba(10,30,80,.16)]">
            {visit.fresh ? <button type="button" onClick={() => move("kutilmoqda")} className={row}><CircleCheck className="size-[18px] text-[#0060FF]" /> Tasdiqlash</button> : null}
            {visit.state !== "keldi" ? <button type="button" onClick={() => move("keldi")} className={row}><Check className="size-[18px] text-[#16a34a]" /> Bajarildi</button> : null}
            {visit.state !== "kutilmoqda" ? <button type="button" onClick={() => move("kutilmoqda")} className={row}><Hourglass className="size-[18px] text-[#0060FF]" /> Kutilmoqda</button> : null}
            {visit.state !== "kelmadi" ? <button type="button" onClick={() => move("kelmadi")} className={row}><X className="size-[18px] text-[#ea7a0c]" /> Kelmadi</button> : null}
            <button type="button" onClick={() => { setOpen(false); openVisit({ edit: visit }); }} className={row}><Pencil className="size-[18px]" /> Tahrirlash</button>
            {visit.phone ? <a href={`tel:${visit.phone.replace(/\s/g, "")}`} className={row}><Phone className="size-[18px]" /> Qo&apos;ng&apos;iroq qilish</a> : null}
            {visit.state !== "bekor" ? <button type="button" onClick={() => move("bekor")} className={cn(row, "text-[#d61f3a]")}><CircleX className="size-[18px]" /> Bekor qilish</button>
              : visit.number ? null : <button type="button" onClick={() => { data.remove(visit.id); setOpen(false); }} className={cn(row, "text-[#d61f3a]")}><Trash2 className="size-[18px]" /> O&apos;chirish</button>}
          </span>
        </>
      ) : null}
    </span>
  );
}

export const VisitPill = ({ visit }: { visit: Visit }) => { const [text, color] = VISIT_LOOK[lookKey(visit)]; return <Pill text={text} className={color} />; };

type View = "kun" | "hafta" | "oy";
type ListTab = "hammasi" | "kutilmoqda" | "keldi" | "bekor" | "yangi";

function DayView({ data, iso }: { data: ClinicData; iso: string }) {
  const openVisit = useOpenVisit();
  const { open, close, timed, lunch } = useDay(data, iso);
  const shown = timed.filter((visit) => visit.state !== "bekor");
  if (!open && !shown.length) return <div className="grid h-[280px] place-items-center text-center text-[15.5px] text-muted"><span><Coffee className="mx-auto mb-2 size-8" />Bu kun dam olish kuni.<br /><span className="text-[13.5px]">Ish vaqtini Sozlamalarda o&apos;zgartirasiz.</span></span></div>;
  const from = Math.min(mins(open || "09:00"), ...shown.map((visit) => mins(visit.time))) - (Math.min(mins(open || "09:00"), ...shown.map((visit) => mins(visit.time))) % 30);
  const to = Math.max(mins(close || "18:00"), ...shown.map((visit) => mins(visit.time) + visit.minutes));
  const rows = Math.ceil((to - from) / 30);
  const top = (time: string) => ((mins(time) - from) / 30) * ROW;
  const tall = (minutes: number) => Math.max(ROW - 4, (minutes / 30) * ROW - 6);
  return (
    <div className="relative mt-[10px] flex">
      <div className="w-[56px] shrink-0">{Array.from({ length: rows + 1 }, (_, index) => <div key={index} className="text-[13.5px] font-medium leading-[20px] text-[#3a4160]" style={{ height: index === rows ? 20 : ROW }}>{clock(from + index * 30)}</div>)}</div>
      <div className="relative flex-1" style={{ height: rows * ROW + 6 }}>
        {Array.from({ length: rows }, (_, index) => {
          const time = clock(from + index * 30);
          return <button key={index} type="button" aria-label={`${time} ga yozish`} onClick={() => openVisit({ date: iso, time })} className="absolute inset-x-0 border-t border-dashed border-[#edf0f6] hover:bg-[#f5f8ff]" style={{ top: index * ROW + 10, height: ROW }} />;
        })}
        {lunch ? <div className="absolute inset-x-0 flex items-center gap-3 rounded-[10px] bg-[#f1f3f7] px-[14px] text-[14.5px] font-semibold text-[#3a4160]" style={{ top: top(lunch[0]) + 1, height: tall(mins(lunch[1]) - mins(lunch[0])) }}><Coffee className="size-[20px]" /> Tushlik (qabul yo&apos;q)<span className="ml-auto font-medium">{lunch[0]} – {lunch[1]}</span></div> : null}
        {shown.map((visit) => {
          const key = lookKey(visit);
          const Icon = key === "keldi" ? CheckCircle2 : Clock;
          const small = visit.minutes < 40;
          return (
            <button key={visit.id} type="button" onClick={() => openVisit({ edit: visit })} className={cn("absolute inset-x-0 flex items-center gap-[12px] overflow-hidden rounded-[10px] border px-[12px] text-left hover:brightness-[.98]", VISIT_LOOK[key][2])} style={{ top: top(visit.time) + 1, height: tall(visit.minutes) }}>
              <Icon className={cn("size-[22px] shrink-0", key === "keldi" ? "text-[#16a34a]" : key === "kelmadi" ? "text-[#ea7a0c]" : "text-[#0060FF]")} strokeWidth={2} />
              <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[14.5px] font-semibold">{visit.name}</b>{small ? null : <span className="block truncate text-[13.5px] text-[#3a4160]">{nameOf(visit)}</span>}</span>
              <span className="shrink-0 text-[14px] font-medium text-[#2c3350] max-sm:hidden">{visit.time} – {until(visit)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeekView({ data, iso, pick }: { data: ClinicData; iso: string; pick: (iso: string) => void }) {
  const monday = shift(iso, -((dateOf(iso).getDay() + 6) % 7));
  return (
    <div className="mt-[12px] grid gap-[8px] md:grid-cols-7">
      {Array.from({ length: 7 }, (_, index) => {
        const day = shift(monday, index);
        const list = data.visits.filter((visit) => visit.date === day && visit.time && visit.state !== "bekor").sort((a, b) => a.time.localeCompare(b.time));
        return (
          <button key={day} type="button" onClick={() => pick(day)} className={cn("flex min-h-[120px] flex-col rounded-[12px] border p-[8px] text-left hover:border-[#0060FF]", day === data.today ? "border-[#0060FF] bg-[#f5f9ff]" : "border-[#edf0f6]")}>
            <span className="text-[12.5px] font-semibold uppercase text-[#4a5272]">{WEEK[dateOf(day).getDay()].slice(0, 3)}</span>
            <b className="text-[18px] font-bold">{Number(day.slice(8))}</b>
            <span className="mt-[6px] space-y-[4px]">
              {list.slice(0, 4).map((visit) => <span key={visit.id} className={cn("block truncate rounded-[7px] border px-[6px] py-[3px] text-[12.5px]", VISIT_LOOK[lookKey(visit)][2])}><b className="font-semibold">{visit.time}</b> {visit.name.split(" ")[0]}</span>)}
              {list.length > 4 ? <span className="block text-[12.5px] font-medium text-[#0060FF]">yana {list.length - 4} ta</span> : null}
              {!list.length ? <span className="block text-[12.5px] text-muted">Bo&apos;sh</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function MonthView({ data, iso, pick }: { data: ClinicData; iso: string; pick: (iso: string) => void }) {
  const first = `${iso.slice(0, 8)}01`;
  const start = shift(first, -((dateOf(first).getDay() + 6) % 7));
  const count = new Map<string, number>();
  for (const visit of data.visits) if (visit.state !== "bekor" && visit.date) count.set(visit.date, (count.get(visit.date) ?? 0) + 1);
  return (
    <div className="mt-[12px]">
      <div className="grid grid-cols-7 gap-[6px] pb-[6px] text-center text-[12.5px] font-semibold text-[#4a5272]">{["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"].map((one) => <span key={one}>{one}</span>)}</div>
      <div className="grid grid-cols-7 gap-[6px]">
        {Array.from({ length: 42 }, (_, index) => {
          const day = shift(start, index);
          const many = count.get(day) ?? 0;
          const other = day.slice(0, 7) !== iso.slice(0, 7);
          return (
            <button key={day} type="button" onClick={() => pick(day)} className={cn("flex h-[64px] flex-col items-center justify-center rounded-[10px] border text-[15px] max-md:h-[52px]", day === iso ? "border-[#0060FF] bg-[#0060FF] text-white" : day === data.today ? "border-[#0060FF] text-[#0060FF]" : "border-[#edf0f6] hover:border-[#0060FF]", other && day !== iso && "opacity-40")}>
              <b className="font-semibold">{Number(day.slice(8))}</b>
              {many ? <span className={cn("mt-[2px] rounded-full px-[7px] text-[11.5px] font-semibold", day === iso ? "bg-white/25" : "bg-[#e8f1ff] text-[#0060FF]")}>{many}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Uchrashuvlar: the day on a timeline and the same visits as a list with their state. */
export function ClinicVisits() {
  const data = useClinicData();
  const params = useSearchParams();
  const router = useRouter();
  const [iso, setIso] = useState(params.get("kun") || data.today);
  const [view, setView] = useState<View>("kun");
  const [tab, setTab] = useState<ListTab>(params.get("tab") === "yangi" ? "yangi" : "hammasi");
  const day = useDay(data, iso);
  const fresh = data.visits.filter((visit) => visit.fresh);
  const live = day.list.filter((visit) => visit.date === iso);
  const done = live.filter((visit) => visit.state === "keldi");
  const waiting = live.filter((visit) => visit.state === "kutilmoqda");
  const cancelled = live.filter((visit) => visit.state === "bekor" || visit.state === "kelmadi");
  const work = day.open ? mins(day.close) - mins(day.open) - (day.lunch ? mins(day.lunch[1]) - mins(day.lunch[0]) : 0) : 0;
  const busy = work > 0 ? Math.min(100, Math.round(([...done, ...waiting].reduce((sum, visit) => sum + visit.minutes, 0) / work) * 100)) : null;
  const today = iso === data.today;
  const lists: Record<ListTab, Visit[]> = { hammasi: live, kutilmoqda: waiting, keldi: done, bekor: cancelled, yangi: fresh };
  const shown = [...lists[tab]].sort((a, b) => (tab === "yangi" ? (a.date + a.time).localeCompare(b.date + b.time) : (a.time || "99").localeCompare(b.time || "99")));
  const move = (days: number) => setIso(view === "oy" ? isoOf(new Date(dateOf(iso).getFullYear(), dateOf(iso).getMonth() + days, 1)) : shift(iso, view === "hafta" ? days * 7 : days));
  const pick = (next: string) => { setIso(next); setView("kun"); };
  const title = view === "oy" ? `${["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"][dateOf(iso).getMonth()]}, ${iso.slice(0, 4)}` : view === "hafta" ? `${dayText(shift(iso, -((dateOf(iso).getDay() + 6) % 7)))} haftasi` : `${WEEK[dateOf(iso).getDay()]}, ${dayText(iso)}`;
  const label = (text: string) => (today ? `Bugungi ${text}` : `${dayText(iso).split(",")[0]} ${text}`);
  const tabs: [ListTab, string][] = [["hammasi", `${today ? "Bugungi" : "Shu kun"} (${live.length})`], ["kutilmoqda", `Kutilmoqda (${waiting.length})`], ["keldi", `Bajarildi (${done.length})`], ["bekor", `Bekor qilingan (${cancelled.length})`], ...(fresh.length ? [["yangi", `Yangi (${fresh.length})`] as [ListTab, string]] : [])];
  return (
    <>
      <PageHead icon={CalendarCheck} title="Uchrashuvlar" sub="Qabul jadvali va uchrashuvlar boshqaruvi">
        {!today ? <button type="button" onClick={() => setIso(data.today)} className={cn(softBtn, "h-[42px] px-4 text-[14.5px]")}><CalendarDays className="size-[18px]" /> Bugunga qaytish</button> : null}
      </PageHead>
      {!data.visits.length && !data.sample ? <SampleOffer text="Hali uchrashuv yo'q. Saytdan yozilganlar va siz kiritganlar shu yerda chiqadi. Panel to'lganda qanday ko'rinishini namuna bilan ko'ring." /> : null}
      <div className="mt-[16px] grid grid-cols-2 gap-[12px] md:grid-cols-3 xl:grid-cols-5">
        <Stat icon={CalendarCheck} label={label("uchrashuvlar")} value={live.length - cancelled.length} />
        <Stat icon={Check} label="Bajarildi" value={done.length} tone="green" />
        <Stat icon={Clock} label="Kutilmoqda" value={waiting.length} />
        <Stat icon={CircleX} label="Bekor qilindi" value={cancelled.length} tone="red" hint={cancelled.some((visit) => visit.state === "kelmadi") ? "kelmaganlar bilan" : undefined} />
        <Stat icon={BarChart3} label="Bandlik" value={busy === null ? "—" : `${busy}%`} tone="violet" hint={busy === null ? "dam olish kuni" : undefined} />
      </div>
      <div className="mt-[16px] grid gap-[16px] xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <div className="flex flex-wrap items-center gap-[10px]">
            <div className="flex min-w-0 flex-1 items-center gap-[6px] max-sm:basis-full">
              <button type="button" aria-label="Oldingi" onClick={() => move(-1)} className="grid size-[40px] shrink-0 place-items-center rounded-[11px] border border-[#e3e8f2] hover:bg-[#f4f7fc]"><ChevronLeft className="size-[20px]" /></button>
              <h2 className="min-w-0 flex-1 truncate text-center text-[17px] font-semibold tracking-[-0.02em]">{title}</h2>
              <button type="button" aria-label="Keyingi" onClick={() => move(1)} className="grid size-[40px] shrink-0 place-items-center rounded-[11px] border border-[#e3e8f2] hover:bg-[#f4f7fc]"><ChevronRight className="size-[20px]" /></button>
            </div>
            <div role="tablist" aria-label="Ko'rinish" className="flex rounded-[11px] border border-[#e3e8f2] p-[3px]">
              {([["kun", "Kun"], ["hafta", "Hafta"], ["oy", "Oy"]] as [View, string][]).map(([key, text]) => <button key={key} type="button" role="tab" aria-selected={view === key} onClick={() => setView(key)} className={cn("h-[34px] rounded-[9px] px-[14px] text-[14.5px] font-medium", view === key ? "bg-[#0060FF] text-white" : "text-ink hover:bg-[#f4f7fc]")}>{text}</button>)}
            </div>
          </div>
          {view === "kun" ? <DayView data={data} iso={iso} /> : view === "hafta" ? <WeekView data={data} iso={iso} pick={pick} /> : <MonthView data={data} iso={iso} pick={pick} />}
        </Card>
        <Card className="min-w-0">
          <Tabs label="Uchrashuvlar holati" value={tab} set={(next) => { setTab(next); if (params.get("tab")) router.replace("/kabinet/kalendar", { scroll: false }); }} items={tabs} />
          <ul className="mt-[8px] divide-y divide-[#f0f2f7]">
            {shown.map((visit) => (
              <li key={visit.id} className="flex items-center gap-[12px] py-[12px]">
                <span className="w-[54px] shrink-0 text-[16px] font-semibold leading-[1.2]">{visit.time || "—"}{tab === "yangi" && visit.date ? <span className="block text-[12px] font-medium text-muted">{dayText(visit.date).split(",")[0]}</span> : null}</span>
                <Avatar name={visit.name} size={44} />
                <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[15.5px] font-semibold">{visit.name}</b><span className="block truncate text-[14px] text-[#4a5272]">{nameOf(visit)}{visit.price ? ` · ${som(visit.price)}` : ""}</span></span>
                <VisitPill visit={visit} />
                <VisitActions visit={visit} data={data} />
              </li>
            ))}
          </ul>
          {!shown.length ? <p className="py-[40px] text-center text-[15px] text-muted">{tab === "hammasi" ? "Bu kunga uchrashuv yo'q." : "Bu ro'yxat bo'sh."}</p> : null}
        </Card>
      </div>
    </>
  );
}
