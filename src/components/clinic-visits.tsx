"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BarChart3, CalendarCheck, CalendarDays, CalendarPlus, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock, Coffee, Coins, FileText, Filter, Hourglass, MoreHorizontal, Pencil, Phone, Stethoscope, Trash2, User, X } from "lucide-react";
import { AddBtn, Avatar, Card, DotsMenu, Field, Modal, ModalHead, PageHead, PhoneScreen, PhoneSearch, Pill, SampleOffer, Stat, Tabs, Tooth, dangerBtn, doctorName, input, mainBtn, softBtn, useClinicData, useOpenVisit, type ClinicData, type Glyph, type VisitStart, useMoney } from "./clinic-kit";
import { TeethChart, TeethLegend } from "./clinic-teeth";
import { useApp } from "@/lib/data/store";
import { bookingOf } from "@/lib/booking";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { money } from "@/lib/format";
import { cn } from "@/lib/cn";
import { VISIT_LOOK, ageOf, dayText, lookKey } from "@/lib/clinic";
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
  const { style, toast } = useApp();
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
            <Field label="Narx"><input inputMode="numeric" value={form.price ? Number(form.price.replace(/\D/g, "")).toLocaleString("ru-RU").replace(/\u00a0/g, " ") : ""} onChange={(event) => set({ price: event.target.value.replace(/\D/g, "") })} placeholder={style.currency === "usd" ? "$" : "so'm"} className={input} /></Field>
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

/** "Bajarildi": the doctor writes what the patient actually paid; the takings count this sum, not the starting price. */
function DoneAsk({ visit, data, close }: { visit: Visit; data: ClinicData; close: () => void }) {
  const { style, toast } = useApp();
  const [paid, setPaid] = useState(visit.price ? String(visit.price) : "");
  const early = visit.date > data.today || (visit.date === data.today && Boolean(visit.time) && mins(visit.time) > new Date().getHours() * 60 + new Date().getMinutes());
  const unit = style.currency === "usd" ? "$" : "so'm";
  function save(event: React.FormEvent) {
    event.preventDefault();
    const sum = Number(paid.replace(/\D/g, "")) || 0;
    data.save({ ...visit, price: sum });
    data.move({ ...visit, price: sum }, "keldi");
    toast("success", "Bajarildi deb belgilandi");
    close();
  }
  return (
    <Modal label="Qabul bajarildi" close={close} className="md:max-w-[480px]">
      <ModalHead icon={CheckCircle2} title="Qabul bajarildi" sub={`${visit.name}${visit.time ? `, ${visit.time}` : ""}`} close={close} />
      <form noValidate onSubmit={save}>
        <div className="space-y-[14px] p-[22px] max-md:p-[16px]">
          <Field label="Bemor qancha to'ladi?" hint={visit.price ? `xizmat narxi: ${money(visit.price, style.currency)}` : undefined}>
            <span className="flex h-[46px] overflow-hidden rounded-[11px] border border-[#e1e6f0] focus-within:border-[#0060FF] focus-within:ring-2 focus-within:ring-[#0060FF]/15">
              <input autoFocus inputMode="numeric" value={paid ? Number(paid.replace(/\D/g, "") || 0).toLocaleString("ru-RU").replace(/\s/g, " ") : ""} onChange={(event) => setPaid(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="0" className="min-w-0 flex-1 bg-white px-3.5 text-[15.5px] outline-none" />
              <span className="grid shrink-0 place-items-center bg-[#f4f6fa] px-[14px] text-[15px] text-[#2c3350]">{unit}</span>
            </span>
          </Field>
          <p className="text-[14px] text-[#4a5272]">Shu summa tushumga yoziladi. Hech narsa to&apos;lanmagan bo&apos;lsa, 0 qoldiring.</p>
          {early ? <p role="alert" className="rounded-[12px] border border-[#ffd8a8] bg-[#fff6ea] px-4 py-3 text-[14.5px] text-[#8a4b00]">Bu qabul vaqti hali kelmagan.</p> : null}
        </div>
        <footer className="flex justify-end gap-[12px] border-t border-[#eef1f7] p-[18px]">
          <button type="button" onClick={close} className={cn(softBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}>Bekor qilish</button>
          <button type="submit" className={cn(mainBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}><Check className="size-[20px]" />Saqlash</button>
        </footer>
      </form>
    </Modal>
  );
}

/** The three dots of one visit. */
export function VisitActions({ visit, data }: { visit: Visit; data: ClinicData }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const openVisit = useOpenVisit();
  const move = (state: VisitState) => { setOpen(false); if (state === "keldi") setDone(true); else data.move(visit, state); };
  const row = "flex h-[40px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[14.5px] text-ink hover:bg-[#f2f5fb]";
  return (
    <span className="relative" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      {done ? <DoneAsk visit={visit} data={data} close={() => setDone(false)} /> : null}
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
  const cash = useMoney();
  const data = useClinicData();
  const params = useSearchParams();
  const router = useRouter();
  const openVisit = useOpenVisit();
  const [iso, setIso] = useState(params.get("kun") || data.today);
  const [view, setView] = useState<View>("kun");
  const [tab, setTab] = useState<ListTab>(params.get("tab") === "yangi" ? "yangi" : "hammasi");
  const [opened, setOpened] = useState<string | null>(null);
  const [filters, setFilters] = useState(false);
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const digits = query.replace(/\D/g, "");
  const fits = (visit: Visit) => !query || visit.name.toLowerCase().includes(query) || Boolean(digits && visit.phone.replace(/\D/g, "").includes(digits));
  const day = useDay(data, iso);
  const fresh = data.visits.filter((visit) => visit.fresh && fits(visit));
  const live = day.list.filter((visit) => visit.date === iso && fits(visit));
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
      <PageHead icon={CalendarCheck} title="Uchrashuvlar">
        {!today ? <button type="button" onClick={() => setIso(data.today)} className={cn(softBtn, "h-[42px] px-4 text-[14.5px]")}><CalendarDays className="size-[18px]" /> Bugun</button> : null}
        <AddBtn label="Yangi uchrashuv" short="Uchrashuv" className="md:hidden" onClick={() => openVisit({ date: iso < data.today ? data.today : iso })} />
      </PageHead>
      {fresh.length && tab !== "yangi" ? <button type="button" data-fresh onClick={() => { setTab("yangi"); setFilters(true); }} className="mt-[14px] flex w-full items-center gap-3 rounded-[14px] border border-[#bfd6ff] bg-[#eaf2ff] px-4 py-3 text-left text-[15.5px] hover:bg-[#dfebff]"><CalendarCheck className="size-[22px] shrink-0 text-[#0060FF]" /><span className="flex-1"><b className="font-semibold">Saytdan {fresh.length} ta yangi yozilish keldi.</b> Ko&apos;rib, tasdiqlang.</span><span className="font-semibold text-[#0050e6]">Ko&apos;rish</span></button> : null}
      <PhoneSearch />
      {!data.visits.length && !data.sample ? <SampleOffer text="Hali uchrashuv yo'q. Saytdan yozilganlar va siz kiritganlar shu yerda chiqadi. Panel to'lganda qanday ko'rinishini namuna bilan ko'ring." /> : null}
      <div className="mt-[16px] grid grid-cols-2 gap-[12px] md:grid-cols-3 xl:grid-cols-5">
        <Stat icon={CalendarCheck} label={label("uchrashuvlar")} value={live.length - cancelled.length} />
        <Stat icon={Check} label="Bajarildi" value={done.length} tone="green" />
        <Stat icon={Clock} label="Kutilmoqda" value={waiting.length} />
        <Stat icon={CircleX} label="Bekor qilindi" value={cancelled.length} tone="red" hint={cancelled.some((visit) => visit.state === "kelmadi") ? "kelmaganlar bilan" : undefined} />
        <span className="max-md:hidden [&>section]:h-full"><Stat icon={BarChart3} label="Bandlik" value={busy === null ? "—" : `${busy}%`} tone="violet" hint={busy === null ? "dam olish kuni" : undefined} /></span>
      </div>
      <div className="mt-[14px] md:hidden">
        <div className="flex items-center gap-[6px] rounded-[16px] border border-[#eef1f7] bg-white p-[6px] shadow-[0_2px_12px_rgba(20,40,90,.05)]">
          <button type="button" aria-label="Oldingi" onClick={() => move(-1)} className="grid size-[44px] shrink-0 place-items-center rounded-[11px] active:bg-[#f2f5fb]"><ChevronLeft className="size-[22px]" /></button>
          <label className="relative flex min-w-0 flex-1 items-center justify-center gap-[8px] text-[16px] font-semibold"><CalendarCheck className="size-[21px] shrink-0 text-[#0060FF]" /><span className="truncate">{title}</span><input type="date" aria-label="Kunni tanlash" value={iso} onChange={(event) => { if (event.target.value) setIso(event.target.value); }} className="absolute inset-0 opacity-0" /></label>
          <button type="button" aria-label="Keyingi" onClick={() => move(1)} className="grid size-[44px] shrink-0 place-items-center rounded-[11px] active:bg-[#f2f5fb]"><ChevronRight className="size-[22px]" /></button>
        </div>
        <div className="mt-[10px] flex gap-[10px]">
          <div role="tablist" aria-label="Ko'rinish" className="flex flex-1 rounded-[13px] bg-[#eef2f8] p-[4px]">
            {([["kun", "Kun"], ["hafta", "Hafta"], ["oy", "Oy"]] as [View, string][]).map(([key, text]) => <button key={key} type="button" role="tab" aria-selected={view === key} onClick={() => setView(key)} className={cn("h-[42px] flex-1 rounded-[10px] text-[15px] font-medium", view === key ? "bg-[#0060FF] text-white shadow-sm" : "text-ink")}>{text}</button>)}
          </div>
          <button type="button" aria-label="Holat bo'yicha saralash" aria-expanded={filters} onClick={() => setFilters(!filters)} className={cn("grid size-[50px] shrink-0 place-items-center rounded-[13px] border", filters || tab !== "hammasi" ? "border-[#0060FF] bg-[#e8f1ff] text-[#0060FF]" : "border-[#e3e8f2] bg-white")}><Filter className="size-[22px]" strokeWidth={1.8} /></button>
        </div>
        {filters ? <Tabs className="mt-[10px]" label="Uchrashuvlar holati" value={tab} set={(next) => { setTab(next); if (params.get("tab")) router.replace("/kabinet/kalendar", { scroll: false }); }} items={tabs} /> : null}
        <div className="mt-[12px]">
          {view === "kun" || tab === "yangi" ? <PhoneDay data={data} iso={iso} list={tab === "hammasi" ? live.filter((visit) => visit.state !== "bekor") : shown} pick={(visit) => setOpened(visit.id)} />
            : <Card className="p-[12px]">{view === "hafta" ? <WeekView data={data} iso={iso} pick={pick} /> : <MonthView data={data} iso={iso} pick={pick} />}</Card>}
        </div>
      </div>
      {(() => { const visit = data.visits.find((one) => one.id === opened); return visit ? <VisitScreen key={visit.id} visit={visit} data={data} close={() => setOpened(null)} /> : null; })()}
      <div className="mt-[16px] grid gap-[16px] max-md:hidden xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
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
                <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[15.5px] font-semibold">{visit.name}</b><span className="block truncate text-[14px] text-[#4a5272]">{nameOf(visit)}{visit.price ? ` · ${cash(visit.price)}` : ""}</span></span>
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

/** One visit on a phone: its own screen with the patient, the plan, the history and a note. */
function VisitScreen({ visit, data, close }: { visit: Visit; data: ClinicData; close: () => void }) {
  const cash = useMoney();
  const openVisit = useOpenVisit();
  const router = useRouter();
  const { toast } = useApp();
  const [tab, setTab] = useState<"umumiy" | "reja" | "tarix" | "izoh">("umumiy");
  const [note, setNote] = useState(visit.note);
  const [done, setDone] = useState(false);
  const patient = data.patients.find((one) => one.phone === visit.phone);
  const age = patient ? ageOf(patient.birthday, data.today) : null;
  const doctor = doctorName(data, true) || "Shifokor";
  const key = lookKey(visit);
  const row = (Icon: Glyph, label: string, value: React.ReactNode) => <div className="flex min-h-[48px] items-center gap-[12px] border-b border-[#f0f2f7] py-[6px] text-[15px] last:border-0"><Icon className="size-[21px] shrink-0 text-[#2c3350]" strokeWidth={1.8} /><span className="w-[34%] shrink-0 text-[#2c3350]">{label}</span><b className="min-w-0 flex-1 font-semibold">{value}</b></div>;
  const move = (state: VisitState) => { if (state === "keldi") { setDone(true); return; } data.move(visit, state); toast("success", state === "bekor" ? "Uchrashuv bekor qilindi" : state === "kelmadi" ? "Kelmadi deb belgilandi" : "Kutilmoqda deb belgilandi"); };
  return (
    <>
    {done ? <DoneAsk visit={visit} data={data} close={() => setDone(false)} /> : null}
    <PhoneScreen title="Uchrashuv tafsiloti" back={close}
      action={<DotsMenu label="Uchrashuv amallari" items={[
        ...(visit.fresh ? [{ text: "Tasdiqlash", icon: CircleCheck, run: () => move("kutilmoqda") }] : []),
        ...(visit.state !== "keldi" ? [{ text: "Bajarildi", icon: Check, run: () => move("keldi") }] : []),
        ...(visit.state !== "kutilmoqda" ? [{ text: "Kutilmoqda", icon: Hourglass, run: () => move("kutilmoqda") }] : []),
        ...(visit.state !== "kelmadi" ? [{ text: "Kelmadi", icon: X, run: () => move("kelmadi") }] : []),
        ...(visit.phone ? [{ text: "Qo'ng'iroq qilish", icon: Phone, run: () => { window.location.href = `tel:${visit.phone.replace(/\s/g, "")}`; } }] : []),
        ...(patient ? [{ text: "Bemor profili", icon: User, run: () => router.push(`/kabinet/mijozlar?bemor=${encodeURIComponent(patient.phone)}`) }] : []),
      ]} />}
      foot={<div className="grid grid-cols-[0.8fr_1.2fr] gap-[10px]">
        <button type="button" onClick={() => openVisit({ edit: visit })} className={cn(softBtn, "h-[52px] text-[15.5px]")}><Pencil className="size-[19px]" />Tahrirlash</button>
        {visit.state === "bekor" ? <button type="button" onClick={() => move("kutilmoqda")} className={cn(mainBtn, "h-[52px] text-[15px]")}><Hourglass className="size-[19px]" />Qayta tiklash</button>
          : <button type="button" onClick={() => move("bekor")} className={cn(dangerBtn, "h-[52px] text-[15px]")}><Trash2 className="size-[19px]" />Uchrashuvni bekor qilish</button>}
      </div>}>
      <div className="flex items-start gap-[14px]">
        <Avatar name={visit.name} size={92} />
        <div className="min-w-0 flex-1 pt-[2px]">
          <div className="flex items-start gap-[8px]"><h3 className="min-w-0 flex-1 text-[21px] font-bold leading-[1.2] tracking-[-0.03em]">{visit.name}</h3><VisitPill visit={visit} /></div>
          {visit.phone ? <a href={`tel:${visit.phone.replace(/\s/g, "")}`} className="mt-[6px] flex items-center gap-[8px] text-[15px]"><Phone className="size-[17px]" />{visit.phone}</a> : null}
          {patient?.birthday ? <p className="mt-[3px] flex items-center gap-[8px] text-[15px]"><CalendarDays className="size-[17px]" />{dayText(patient.birthday)}{age !== null ? ` (${age} yosh)` : ""}</p> : null}
        </div>
      </div>
      <div role="tablist" aria-label="Uchrashuv bo'limlari" className="mt-[16px] flex overflow-x-auto rounded-[13px] bg-[#eef2f8] p-[4px] [scrollbar-width:none]">
        {([["umumiy", "Umumiy"], ["reja", "Davolash rejasi"], ["tarix", "Tashriflar tarixi"], ["izoh", "Izoh"]] as const).map(([one, text]) => <button key={one} type="button" role="tab" aria-selected={tab === one} onClick={() => setTab(one)} className={cn("h-[42px] flex-none whitespace-nowrap rounded-[10px] px-[13px] text-[14px] font-medium", tab === one ? "bg-[#0060FF] text-white shadow-sm" : "text-ink")}>{text}</button>)}
      </div>
      <div className="mt-[12px] space-y-[12px]">
        {tab === "umumiy" ? (
          <>
            <Card className="p-[16px] pb-[8px]">
              <h4 className="mb-[6px] flex items-center gap-[10px] text-[17px] font-bold"><CalendarCheck className="size-[23px] text-[#0060FF]" />Uchrashuv ma&apos;lumotlari</h4>
              {row(Clock, "Sana va vaqt", <>{dayText(visit.date)}<span className="block">{visit.time ? `${visit.time} – ${until(visit)}` : "Vaqt belgilanmagan"}</span></>)}
              {row(Stethoscope, "Xizmat", nameOf(visit))}
              {row(User, "Shifokor", doctor)}
              {visit.price ? row(Coins, "Narx", cash(visit.price)) : null}
              {row(CircleCheck, "Holat", <Pill text={VISIT_LOOK[key][0]} className={VISIT_LOOK[key][1]} />)}
            </Card>
            <button type="button" onClick={() => setTab("reja")} className="flex w-full items-center gap-[12px] rounded-[16px] border border-[#eef1f7] bg-white p-[16px] text-left shadow-[0_4px_20px_rgba(20,40,90,.05)]">
              <Tooth className="size-[24px] shrink-0 text-[#0060FF]" /><span className="min-w-0 flex-1"><b className="block text-[17px] font-bold">Davolash rejasi</b><span className="block text-[15px] text-[#2c3350]">{patient?.card.plan || nameOf(visit)}</span></span><ChevronRight className="size-[21px] shrink-0" />
            </button>
            {visit.note ? <Card className="p-[16px]"><h4 className="mb-[8px] flex items-center gap-[10px] text-[17px] font-bold"><FileText className="size-[22px] text-[#0060FF]" />Izoh</h4><p className="rounded-[11px] bg-[#f3f6fb] px-[14px] py-[11px] text-[15px]">{visit.note}</p></Card> : null}
          </>
        ) : tab === "reja" ? (
          <Card className="p-[16px]">
            <p className="text-[15px]"><span className="text-[#4a5272]">Reja:</span> {patient?.card.plan || "Hali yozilmagan"}</p>
            {patient ? <div className="mt-[12px]"><TeethChart compact teeth={patient.card.teeth ?? {}} set={(number, mark) => { const teeth = { ...patient.card.teeth }; if (mark) teeth[number] = mark; else delete teeth[number]; data.notePatient(patient.phone, { teeth }); }} /><TeethLegend className="mt-[10px]" /></div> : null}
          </Card>
        ) : tab === "tarix" ? (
          <ul className="divide-y divide-[#f0f2f7] rounded-[16px] border border-[#eef1f7] bg-white">
            {(patient?.list ?? [visit]).map((one) => <li key={one.id} className="flex items-center gap-[12px] px-[14px] py-[11px]"><span className="w-[92px] shrink-0 text-[14px] font-semibold leading-[1.3]">{dayText(one.date)}<span className="block font-medium text-muted">{one.time}</span></span><span className="min-w-0 flex-1 truncate text-[14.5px]">{nameOf(one)}</span><VisitPill visit={one} /></li>)}
          </ul>
        ) : (
          <Card className="p-[16px]">
            <textarea aria-label="Izoh" rows={5} value={note} onChange={(event) => setNote(event.target.value.slice(0, 300))} placeholder="Masalan: Bemor rozi. Keyingi tashrifda davolashni boshlash." className={cn(input, "h-auto resize-y py-3")} />
            <button type="button" disabled={note === visit.note} onClick={() => { data.save({ ...visit, note: note.trim() }); toast("success", "Izoh saqlandi"); }} className={cn(mainBtn, "mt-[10px] h-[46px] w-full text-[15.5px]")}><Check className="size-[19px]" />Izohni saqlash</button>
          </Card>
        )}
      </div>
    </PhoneScreen>
    </>
  );
}

/** The day on a phone: one row per visit in time order, the lunch break among them. */
function PhoneDay({ data, iso, list, pick }: { data: ClinicData; iso: string; list: Visit[]; pick: (visit: Visit) => void }) {
  const { lunch } = useDay(data, iso);
  const timed = [...list].sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));
  const rows: (Visit | "lunch")[] = [];
  let placed = !lunch;
  for (const visit of timed) {
    if (!placed && lunch && visit.time && visit.time >= lunch[0]) { rows.push("lunch"); placed = true; }
    rows.push(visit);
  }
  if (!placed && lunch && timed.length) rows.push("lunch");
  if (!timed.length) return <p className="py-[36px] text-center text-[15px] text-muted">Bu kunga uchrashuv yo&apos;q.</p>;
  return (
    <ul className="space-y-[8px]">
      {rows.map((visit) => visit === "lunch" ? (
        <li key="lunch" className="flex min-h-[54px] items-center gap-[12px] rounded-[14px] bg-[#eef1f6] px-[14px] text-[15.5px] font-medium"><b className="w-[50px] font-semibold">{lunch?.[0]}</b><Coffee className="size-[22px] text-[#3a4160]" />Tushlik (qabul yo&apos;q)</li>
      ) : (
        <li key={visit.id}>
          <button type="button" onClick={() => pick(visit)} className={cn("flex min-h-[66px] w-full items-center gap-[10px] rounded-[14px] border px-[12px] py-[8px] text-left", lookKey(visit) === "keldi" ? "border-[#cdeed6] bg-[#e9f8ed]" : lookKey(visit) === "bekor" ? "border-[#ffd8de] bg-[#fff4f6]" : lookKey(visit) === "kelmadi" ? "border-[#ffe0bd] bg-[#fff6ea]" : "border-[#eef1f7] bg-white")}>
            <b className="w-[50px] shrink-0 text-[16px] font-semibold">{visit.time || "—"}</b>
            {lookKey(visit) === "keldi" ? <CheckCircle2 className="size-[23px] shrink-0 fill-[#22c55e] text-white" /> : lookKey(visit) === "bekor" ? <CircleX className="size-[23px] shrink-0 text-[#e11d48]" /> : <Clock className={cn("size-[23px] shrink-0", lookKey(visit) === "kelmadi" ? "text-[#ea7a0c]" : "text-[#0060FF]")} strokeWidth={2} />}
            <Avatar name={visit.name} size={42} />
            <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[15.5px] font-semibold">{visit.name}</b><span className="block truncate text-[14px] text-[#3a4160]">{nameOf(visit)}</span></span>
            <ChevronRight className="size-[20px] shrink-0" />
          </button>
        </li>
      ))}
    </ul>
  );
}
