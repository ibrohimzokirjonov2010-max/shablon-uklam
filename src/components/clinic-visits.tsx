"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CalendarCheck, CalendarDays, CalendarPlus, Check, CheckCircle2, ChevronLeft, ChevronRight, CircleCheck, CircleX, Clock, Coins, FileText, Hourglass, MoreHorizontal, Pencil, Phone, Stethoscope, Trash2, User, X } from "lucide-react";
import { Avatar, Card, DotsMenu, Field, Modal, ModalHead, PhoneScreen, Pill, SampleOffer, Tooth, dangerBtn, doctorName, input, mainBtn, softBtn, useClinicData, useOpenVisit, useSearchBox, wide, type ClinicData, type Glyph, type VisitStart, useMoney } from "./clinic-kit";
import { CLINIC, DaySheet, DaySide, type Acts, type SheetProps } from "./day-sheet";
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

/** Visits that stand at the same time on the same day; two different doctors do not disturb each other. */
function clash(visits: Visit[], visit: Pick<Visit, "id" | "date" | "time" | "minutes"> & { master?: string }) {
  if (!visit.date || !visit.time) return undefined;
  const from = mins(visit.time);
  return visits.find((one) => one.id !== visit.id && one.date === visit.date && one.time && !(one.master && visit.master && one.master !== visit.master) && (one.state === "kutilmoqda" || one.state === "keldi") && mins(one.time) < from + visit.minutes && from < mins(one.time) + one.minutes);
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
    service: first?.id ?? (old?.parts[0]?.name ? "_" : ""), minutes: old?.minutes ?? data.settings.minutes, price: String(old?.price ?? ""), note: old?.note ?? "", doctor: old?.master ?? (style.people?.doctors.length === 1 ? style.people.doctors[0].id : ""),
  });
  const doctors = style.people?.doctors ?? [];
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
      name: form.name.trim(), phone: showPhone(cleanPhone(form.phone)), date: form.date, time: form.time, minutes: Number(form.minutes) || 30, master: form.doctor,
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
              {TIMES.map((time) => { const taken = clash(data.visits, { id: old?.id ?? "", date: form.date, time, minutes: Number(form.minutes) || 30, master: form.doctor }); return <option key={time} value={time}>{time}{taken ? " · band" : ""}</option>; })}
            </select>
          </Field>
          <Field label="Xizmat">
            <select value={form.service} onChange={(event) => pick(event.target.value)} className={input}>
              <option value="">Tanlanmagan</option>
              {form.service === "_" && old ? <option value="_">{nameOf(old)}</option> : null}
              {data.services.filter((one) => one.active || one.id === form.service).map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}
            </select>
          </Field>
          {doctors.length ? (
            <Field label="Shifokor" hint="· uning shu vaqti saytda band bo'ladi">
              <select name="shifokor" value={form.doctor} onChange={(event) => set({ doctor: event.target.value })} className={input}><option value="">Tanlanmagan</option>{doctors.map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}</select>
            </Field>
          ) : null}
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

/** Uchrashuvlar: a week to step through and the hours of the day with everyone booked. */
export function ClinicVisits() {
  const cash = useMoney();
  const data = useClinicData();
  const params = useSearchParams();
  const openVisit = useOpenVisit();
  const { style } = useApp();
  const site = useSite();
  const search = useSearchBox();
  const [iso, setIso] = useState(params.get("kun") || data.today);
  const [view, setView] = useState<View>("kun");
  const [state, setState] = useState<SheetProps["state"]>(params.get("tab") === "yangi" ? "yangi" : "");
  const [opened, setOpened] = useState<string | null>(null);
  const [done, setDone] = useState<Visit | null>(null);
  const day = useDay(data, iso);
  const doctors = useMemo(() => style.people?.doctors ?? [], [style.people]);
  const [who, setWho] = useState("");
  const seats = who ? 1 : Math.max(bookingOf(style, site.hours).seats, doctors.length);
  const counts = useMemo(() => { const map = new Map<string, number>(); for (const visit of data.visits) if (visit.date && visit.state !== "bekor") map.set(visit.date, (map.get(visit.date) ?? 0) + 1); return map; }, [data.visits]);
  const count = (one: string) => counts.get(one) ?? 0;
  const pick = useCallback((next: string) => { setIso(next); setView("kun"); }, []);
  const acts: Acts = {
    open: (visit) => (wide() ? openVisit({ edit: visit }) : setOpened(visit.id)), confirm: (visit) => data.move(visit, "kutilmoqda"), done: setDone, doneWord: "Bajarildi",
    price: (visit) => (visit.price ? cash(visit.price) : ""), more: (visit) => <VisitActions visit={visit} data={data} />, who: (visit) => doctors.find((one) => one.id === visit.master)?.name ?? "",
  };
  const days = { date: iso, today: data.today, set: pick, count };
  const move = (step: number) => setIso(view === "oy" ? isoOf(new Date(dateOf(iso).getFullYear(), dateOf(iso).getMonth() + step, 1)) : shift(iso, step * 7));
  const month = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"][dateOf(iso).getMonth()];
  const visit = data.visits.find((one) => one.id === opened);
  return (
    <>
      <div className="mb-[16px] flex items-center gap-[14px] max-md:hidden">
        <h1 className="flex-1 text-[28px] font-extrabold tracking-[-0.035em]">Uchrashuvlar</h1>
        <div role="tablist" aria-label="Ko'rinish" className="flex rounded-[13px] border border-[#e3e8f2] bg-white p-[3px]">
          {([["kun", "Kun"], ["hafta", "Hafta"], ["oy", "Oy"]] as [View, string][]).map(([key, text]) => <button key={key} type="button" role="tab" aria-selected={view === key} onClick={() => setView(key)} className={cn("h-[40px] rounded-[10px] px-[18px] text-[15px] font-semibold", view === key ? "bg-[#141B38] text-white" : "text-ink hover:bg-[#f4f7fc]")}>{text}</button>)}
        </div>
      </div>
      {!data.visits.length && !data.sample ? <div className="mb-[18px] [&>*]:!mt-0"><SampleOffer text="Hali uchrashuv yo'q. Saytdan yozilganlar va siz kiritganlar shu yerda chiqadi. Panel to'lganda qanday ko'rinishini namuna bilan ko'ring." /></div> : null}
      {view === "kun" ? (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[20px] max-md:mt-[4px] xl:grid-cols-[minmax(0,1fr)_330px]">
          <DaySheet {...days} tone={CLINIC} title="Uchrashuvlar" visits={who ? day.list.filter((visit) => visit.master === who) : day.list} all={who ? data.visits.filter((visit) => visit.master === who) : data.visits} now={data.now} people={doctors.length > 1 ? doctors : []} who={who} setWho={setWho} open={day.open} close={day.close} lunch={day.lunch} places={seats} placeWord="joy" add={openVisit} addWord="Uchrashuv qo'shish" acts={acts}
            state={state} setState={setState} query={search.text || params.get("q") || ""} setQuery={search.go} placeholder="Bemor yoki xizmat bo'yicha qidirish" closed="Ish kunlarini Sozlamalarda o'zgartirasiz." />
          <DaySide {...days} tone={CLINIC} visits={day.list} all={data.visits} acts={acts} />
        </div>
      ) : (
        <Card className="p-[16px]">
          <div className="flex items-center"><button type="button" aria-label="Oldingi" onClick={() => move(-1)} className="grid size-[44px] place-items-center rounded-[12px] border border-[#e3e8f2] hover:bg-[#f4f7fc]"><ChevronLeft className="size-[20px]" /></button><h2 className="flex-1 text-center text-[18px] font-bold">{month} {iso.slice(0, 4)}</h2><button type="button" aria-label="Keyingi" onClick={() => move(1)} className="grid size-[44px] place-items-center rounded-[12px] border border-[#e3e8f2] hover:bg-[#f4f7fc]"><ChevronRight className="size-[20px]" /></button></div>
          {view === "hafta" ? <WeekView data={data} iso={iso} pick={pick} /> : <MonthView data={data} iso={iso} pick={pick} />}
        </Card>
      )}
      {done ? <DoneAsk visit={done} data={data} close={() => setDone(null)} /> : null}
      {visit ? <VisitScreen key={visit.id} visit={visit} data={data} close={() => setOpened(null)} /> : null}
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
  const { style } = useApp();
  const doctor = style.people?.doctors.find((one) => one.id === visit.master)?.name || doctorName(data, true) || "Shifokor";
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
