"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowDownUp, ArrowRight, CalendarCheck, CalendarDays, CalendarPlus, Check, ChevronLeft, ChevronRight, ClipboardList, Clock, FileText, Filter, MoreHorizontal, Paperclip, Pencil, Phone, Plus, RefreshCw, Trash2, User, UserPlus, Users, X } from "lucide-react";
import { Avatar, Card, DotsMenu, Field, Modal, ModalHead, PageHead, PhoneScreen, PhoneSearch, Pill, SampleOffer, Stat, Tabs, Tooth, dangerBtn, input, mainBtn, softBtn, useClinicData, useOpenVisit, type ClinicData, type Patient, useMoney } from "./clinic-kit";
import { TeethChart, TeethLegend } from "./clinic-teeth";
import { VisitPill } from "./clinic-visits";
import { useApp } from "@/lib/data/store";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { cn } from "@/lib/cn";
import { PATIENT_STATES, ageOf, dayText, type PatientState } from "@/lib/clinic";
import { WEEK, dateOf, nameOf } from "@/lib/salon";
import type { Guest } from "@/lib/device";

const PAGE = 10;
type Tab = "hammasi" | PatientState;
type Sort = "yangi" | "tashrif" | "ism";
const stateLook = (state: PatientState) => PATIENT_STATES.find(([key]) => key === state)!;
const firstDate = (patient: Patient) => patient.list.filter((visit) => visit.date).at(-1)?.date || patient.added.slice(0, 10);

function StateSelect({ patient, data }: { patient: Patient; data: ClinicData }) {
  const [, text, color] = stateLook(patient.state);
  return (
    <label className={cn("relative inline-flex h-[28px] cursor-pointer items-center rounded-full pl-[11px] pr-[26px] text-[13.5px] font-semibold", color)}>
      <span>{text}</span><span aria-hidden className="absolute right-[10px] top-[9px] size-[6px] rotate-45 border-b-2 border-r-2 border-current" />
      <select aria-label="Bemor holati" value={patient.card.state ?? ""} onChange={(event) => data.notePatient(patient.phone, { state: (event.target.value || undefined) as PatientState | undefined })} className="absolute inset-0 cursor-pointer opacity-0">
        <option value="">Avtomatik ({text})</option>
        {PATIENT_STATES.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
  );
}

/** Adds a patient or changes what the doctor knows about one. */
function PatientForm({ patient, data, close }: { patient?: Patient; data: ClinicData; close: () => void }) {
  const { toast } = useApp();
  const [form, setForm] = useState({
    name: patient?.name ?? "", phone: patient ? showPhone(cleanPhone(patient.phone) || patient.phone) : "", birthday: patient?.birthday ?? "", sex: (patient?.sex ?? "") as string,
    address: patient?.address ?? "", note: patient?.card.plan ?? "", allergy: patient?.card.allergy ?? "", state: patient?.card.state ?? "", text: patient?.note ?? "",
  });
  const [error, setError] = useState("");
  const set = (patch: Partial<typeof form>) => { setForm((now) => ({ ...now, ...patch })); setError(""); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const phone = cleanPhone(form.phone);
    if (!form.name.trim()) { setError("Bemorning ismini yozing"); return; }
    if (!phone) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    const shown = showPhone(phone);
    if (data.patients.some((one) => cleanPhone(one.phone) === phone && one.phone !== patient?.phone)) { setError("Bu telefon bilan bemor bazada bor"); return; }
    const guest: Guest = { name: form.name.trim(), phone: patient && cleanPhone(patient.phone) === phone ? patient.phone : shown, birthday: form.birthday, sex: form.sex as Guest["sex"], address: form.address.trim(), note: form.text.trim(), level: patient?.level ?? "oddiy", bonus: patient?.bonus ?? 0, discount: patient?.discount ?? 0, news: patient?.news ?? false, added: patient?.added || new Date().toISOString() };
    data.savePatient(guest, patient?.phone);
    data.notePatient(guest.phone, { state: (form.state || undefined) as PatientState | undefined, allergy: form.allergy.trim(), plan: form.note.trim() }, patient?.phone);
    toast("success", patient ? "Bemor ma'lumotlari saqlandi" : `${guest.name} bazaga qo'shildi`);
    close();
  };
  return (
    <Modal label={patient ? "Bemorni tahrirlash" : "Yangi bemor"} close={close} className="md:max-w-[720px]">
      <ModalHead icon={patient ? Pencil : UserPlus} title={patient ? "Bemorni tahrirlash" : "Yangi bemor"} sub="Shaxsiy ma'lumotlar va davolash rejasi" close={close} />
      <form noValidate onSubmit={save}>
        <div className="grid gap-[16px] p-[22px] max-md:p-[16px] md:grid-cols-2">
          <Field label="F.I.Sh." must><input value={form.name} onChange={(event) => set({ name: event.target.value })} placeholder="Masalan: Aliyev Bekzod" className={input} /></Field>
          <Field label="Telefon" must><input {...phoneField(form.phone, (phone) => set({ phone }))} className={input} /></Field>
          <Field label="Tug'ilgan sana"><input type="date" value={form.birthday} onChange={(event) => set({ birthday: event.target.value })} className={input} /></Field>
          <Field label="Jinsi"><select value={form.sex} onChange={(event) => set({ sex: event.target.value })} className={input}><option value="">Ko&apos;rsatilmagan</option><option value="erkak">Erkak</option><option value="ayol">Ayol</option></select></Field>
          <Field label="Manzil"><input value={form.address} onChange={(event) => set({ address: event.target.value })} placeholder="Masalan: Toshkent, Yunusobod" className={input} /></Field>
          <Field label="Allergiya"><input value={form.allergy} onChange={(event) => set({ allergy: event.target.value })} placeholder="Yo'q bo'lsa bo'sh qoldiring" className={input} /></Field>
          <Field label="Holat"><select value={form.state} onChange={(event) => set({ state: event.target.value })} className={input}><option value="">Avtomatik (tashriflarga qarab)</option>{PATIENT_STATES.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></Field>
          <Field label="Davolash rejasi"><input value={form.note} onChange={(event) => set({ note: event.target.value })} placeholder="Masalan: Davolashni davom ettirish" className={input} /></Field>
          <Field label="Izoh" className="md:col-span-2"><textarea rows={3} value={form.text} onChange={(event) => set({ text: event.target.value.slice(0, 500) })} placeholder="Shifokor uchun eslatma" className={cn(input, "h-auto resize-y py-3")} /></Field>
          {error ? <p role="alert" className="text-[14.5px] font-medium text-[#d61f3a] md:col-span-2">{error}</p> : null}
        </div>
        <footer className="flex justify-end gap-[12px] border-t border-[#eef1f7] p-[18px] max-md:sticky max-md:bottom-0 max-md:bg-white">
          <button type="button" onClick={close} className={cn(softBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}>Bekor qilish</button>
          <button type="submit" className={cn(mainBtn, "h-[50px] px-[26px] text-[16px] max-md:flex-1")}><Check className="size-[20px]" />Saqlash</button>
        </footer>
      </form>
    </Modal>
  );
}

function Detail({ patient, id, data, close, edit, phone, start }: { patient: Patient; id: string; data: ClinicData; close: () => void; edit: () => void; phone?: boolean; start?: string | null }) {
  const cash = useMoney();
  const openVisit = useOpenVisit();
  const { toast } = useApp();
  const [tab, setTab] = useState<"profil" | "tarix" | "tish" | "izoh">(start === "tish" ? "tish" : "profil");
  const [text, setText] = useState(patient.card.plan ?? "");
  const [asking, setAsking] = useState(false);
  const age = ageOf(patient.birthday, data.today);
  const last = patient.last;
  const next = patient.next;
  const row = (label: string, value: string) => <div className="flex items-start justify-between gap-3 py-[7px] text-[14.5px]"><span className="text-[#4a5272]">{label}</span><b className="text-right font-medium">{value || "—"}</b></div>;
  const remove = () => {
    data.removePatient(patient.phone);
    data.forget(patient.phone);
    toast("success", `${patient.name} bazadan o'chirildi`);
    close();
  };
  const actions = (
    <div className={cn("grid grid-cols-2 gap-[12px]", !phone && "mt-[16px]")}>
      <button type="button" onClick={edit} className={cn(softBtn, "h-[50px] text-[15.5px]")}><Paperclip className="size-[19px]" /> Tahrirlash</button>
      <button type="button" disabled={patient.list.length > 0} title={patient.list.length ? "Uchrashuvlari bor bemor o'chirilmaydi" : undefined} onClick={() => setAsking(true)} className={cn(dangerBtn, "h-[50px] text-[15.5px]")}><Trash2 className="size-[19px]" /> Bemorni o&apos;chirish</button>
    </div>
  );
  const body = (
    <div className={cn("flex flex-col", !phone && "h-full")}>
      <div className="flex items-start gap-[16px]">
        <Avatar name={patient.name} size={phone ? 92 : 84} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2"><h2 className="min-w-0 flex-1 text-[23px] font-bold leading-[1.2] tracking-[-0.03em] max-md:text-[21px]">{patient.name}</h2>{phone ? null : <button type="button" aria-label="Yopish" onClick={close} className="-mr-2 -mt-1 grid size-[38px] shrink-0 place-items-center rounded-full hover:bg-[#f2f5fb]"><X className="size-[22px]" /></button>}</div>
          <div className="mt-[4px] flex flex-wrap items-center gap-[10px] text-[14.5px] text-[#4a5272]">ID: #{id} <StateSelect patient={patient} data={data} /></div>
          <a href={`tel:${patient.phone.replace(/\s/g, "")}`} className="mt-[6px] flex items-center gap-[8px] text-[15px]"><Phone className="size-[17px]" />{patient.phone}</a>
          {patient.birthday ? <p className="mt-[3px] flex items-center gap-[8px] text-[15px]"><CalendarDays className="size-[17px]" />{dayText(patient.birthday)}{age !== null ? ` (${age} yosh)` : ""}</p> : null}
        </div>
      </div>
      <button type="button" onClick={() => openVisit({ name: patient.name, phone: patient.phone })} className={cn(mainBtn, "mt-[14px] h-[48px] w-full text-[15.5px]")}><CalendarPlus className="size-[20px]" /> Uchrashuv belgilash</button>
      <Tabs className="mt-[14px]" label="Bemor bo'limlari" value={tab} set={setTab} items={[["profil", "Profil", User], ["tarix", `Tashriflar (${patient.list.length})`, CalendarDays], ["tish", "Tish xaritasi", Tooth], ["izoh", "Izoh", FileText]]} />
      <div className="mt-[10px] flex-1">
        {tab === "profil" ? (
          <div className="grid gap-[12px] sm:grid-cols-2">
            <Card className="p-[14px]">
              <h3 className="mb-[4px] flex items-center gap-[8px] text-[15.5px] font-semibold"><User className="size-[19px] text-[#0060FF]" /> Shaxsiy ma&apos;lumotlar</h3>
              {row("Jinsi", patient.sex === "erkak" ? "Erkak" : patient.sex === "ayol" ? "Ayol" : "")}
              {row("Telefon", patient.phone)}
              {row("Tug'ilgan sana", patient.birthday ? dayText(patient.birthday) : "")}
              {row("Manzil", patient.address)}
              {row("Allergiya", patient.card.allergy || "Kiritilmagan")}
            </Card>
            <Card className="p-[14px]">
              <h3 className="mb-[8px] flex items-center gap-[8px] text-[15.5px] font-semibold"><CalendarCheck className="size-[19px] text-[#0060FF]" /> Keyingi uchrashuv</h3>
              {next ? (
                <div className="rounded-[12px] bg-[#f5f8ff] p-[11px] text-[14.5px]">
                  <p className="flex items-center gap-[8px] font-semibold"><CalendarDays className="size-[17px] text-[#0060FF]" />{dayText(next.date)} ({WEEK[dateOf(next.date).getDay()]})</p>
                  <p className="mt-[5px] flex items-center gap-[8px] font-semibold"><Clock className="size-[17px] text-[#0060FF]" />{next.time || "Vaqt belgilanmagan"}</p>
                  <p className="mt-[5px] text-[#4a5272]">{nameOf(next)}</p>
                </div>
              ) : <p className="text-[14.5px] text-muted">Belgilanmagan</p>}
              {patient.card.plan ? <p className="mt-[8px] rounded-[10px] bg-[#f1f5fd] px-[11px] py-[8px] text-[14px]"><span className="text-[#4a5272]">Reja:</span> {patient.card.plan}</p> : null}
            </Card>
            <Card className="p-[14px] sm:col-span-2">
              <div className="flex flex-wrap items-center gap-3">
                <Clock className="size-[22px] text-[#0060FF]" />
                <div className="min-w-0 flex-1"><h3 className="text-[15.5px] font-semibold">Oxirgi tashrif</h3>{last ? <p className="text-[14.5px]"><b className="font-semibold">{dayText(last.date)}</b> · {nameOf(last)}</p> : <p className="text-[14.5px] text-muted">Hali kelmagan</p>}</div>
                {patient.list.length ? <button type="button" onClick={() => setTab("tarix")} className={cn(softBtn, "h-[38px] px-[14px] text-[14px] text-[#0060FF]")}>Batafsil <ArrowRight className="size-[16px]" /></button> : null}
              </div>
            </Card>
          </div>
        ) : tab === "tish" ? (
          <Card className="p-[14px]">
            <p className="mb-[10px] text-[14px] text-[#4a5272]">Tishni bosing va holatini belgilang. Belgilar shu bemor kartasida saqlanadi.</p>
            <TeethChart teeth={patient.card.teeth ?? {}} set={(number, mark) => { const teeth = { ...patient.card.teeth }; if (mark) teeth[number] = mark; else delete teeth[number]; data.notePatient(patient.phone, { teeth }); }} />
            <TeethLegend className="mt-[12px]" />
          </Card>
        ) : tab === "tarix" ? (
          <ul className="divide-y divide-[#f0f2f7] rounded-[14px] border border-[#eef1f7] bg-white">
            {patient.list.map((visit) => (
              <li key={visit.id} className="flex items-center gap-[12px] px-[14px] py-[11px]">
                <span className="w-[96px] shrink-0 text-[14px] font-semibold leading-[1.3]">{dayText(visit.date)}<span className="block font-medium text-muted">{visit.time}</span></span>
                <span className="min-w-0 flex-1 text-[14.5px] leading-[1.35]"><span className="block truncate">{nameOf(visit)}</span>{visit.price ? <span className="text-[13.5px] text-muted">{cash(visit.price)}</span> : null}</span>
                <VisitPill visit={visit} />
              </li>
            ))}
            {!patient.list.length ? <li className="px-4 py-8 text-center text-[14.5px] text-muted">Tashriflar yo&apos;q.</li> : null}
          </ul>
        ) : (
          <div>
            <Field label="Davolash rejasi va izoh"><textarea rows={5} value={text} onChange={(event) => setText(event.target.value.slice(0, 500))} placeholder="Masalan: 11-tish, kanal davolash ikkinchi bosqichi" className={cn(input, "h-auto resize-y py-3")} /></Field>
            <div className="mt-[8px] flex items-center justify-between text-[13px] text-muted"><span>{text.length} / 500</span><button type="button" onClick={() => { data.notePatient(patient.phone, { plan: text.trim() }); toast("success", "Izoh saqlandi"); }} className={cn(mainBtn, "h-[40px] px-[18px] text-[14.5px]")}><Check className="size-[18px]" /> Saqlash</button></div>
            {patient.note ? <p className="mt-[12px] rounded-[12px] bg-[#f5f8ff] p-[12px] text-[14.5px]"><span className="text-[#4a5272]">Eslatma:</span> {patient.note}</p> : null}
          </div>
        )}
      </div>
      {asking ? (
        <div role="alert" className="mt-[14px] rounded-[14px] border border-[#ffd3da] bg-[#fff5f7] p-[14px] text-[14.5px]">
          <p><b>{patient.name}</b> bazadan o&apos;chirilsinmi? Shaxsiy ma&apos;lumotlari va izohlari o&apos;chadi.</p>
          <div className="mt-[10px] flex gap-[10px]"><button type="button" onClick={() => setAsking(false)} className={cn(softBtn, "h-[44px] flex-1")}>Yo&apos;q</button><button type="button" onClick={remove} className={cn(btnRed, "h-[44px] flex-1")}>Ha, o&apos;chirish</button></div>
        </div>
      ) : null}
      {phone ? null : actions}
      {patient.list.length && !phone ? <p className="mt-[6px] text-center text-[12.5px] text-muted">Uchrashuvlari bor bemor tarix saqlanishi uchun o&apos;chirilmaydi.</p> : null}
    </div>
  );
  if (!phone) return body;
  return (
    <PhoneScreen title="Bemor profili" back={close} action={<DotsMenu label="Bemor amallari" items={[{ text: "Uchrashuv belgilash", icon: CalendarPlus, run: () => openVisit({ name: patient.name, phone: patient.phone }) }, { text: "Tahrirlash", icon: Pencil, run: edit }, { text: "Qo'ng'iroq qilish", icon: Phone, run: () => { window.location.href = `tel:${patient.phone.replace(/\s/g, "")}`; } }]} />} foot={actions}>
      {body}
    </PhoneScreen>
  );
}
const btnRed = "inline-flex items-center justify-center rounded-[11px] bg-[#d61f3a] font-semibold text-white hover:bg-[#bb1830]";

function RowMenu({ patient, open: show, edit }: { patient: Patient; open: () => void; edit: () => void }) {
  const [open, setOpen] = useState(false);
  const openVisit = useOpenVisit();
  const row = "flex h-[40px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[14.5px] text-ink hover:bg-[#f2f5fb]";
  return (
    <span className="relative" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <button type="button" aria-label={`${patient.name}: amallar`} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-[36px] place-items-center rounded-full hover:bg-[#eef2fa]"><MoreHorizontal className="size-[20px]" /></button>
      {open ? (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <span className="absolute right-0 top-[38px] z-40 block w-[220px] rounded-[13px] border border-[#e9edf5] bg-white p-1.5 shadow-[0_14px_36px_rgba(10,30,80,.16)]">
            <button type="button" onClick={() => { setOpen(false); show(); }} className={row}><User className="size-[18px]" /> Kartani ochish</button>
            <button type="button" onClick={() => { setOpen(false); openVisit({ name: patient.name, phone: patient.phone }); }} className={row}><CalendarPlus className="size-[18px]" /> Uchrashuv belgilash</button>
            <button type="button" onClick={() => { setOpen(false); edit(); }} className={row}><Pencil className="size-[18px]" /> Tahrirlash</button>
            <a href={`tel:${patient.phone.replace(/\s/g, "")}`} className={row}><Phone className="size-[18px]" /> Qo&apos;ng&apos;iroq qilish</a>
          </span>
        </>
      ) : null}
    </span>
  );
}

function Pager({ page, pages, set }: { page: number; pages: number; set: (page: number) => void }) {
  if (pages <= 1) return null;
  const list = [...new Set([1, 2, 3, page - 1, page, page + 1, pages].filter((one) => one >= 1 && one <= pages))].sort((a, b) => a - b);
  const cell = "grid h-[40px] min-w-[40px] place-items-center rounded-[11px] px-2 text-[15px] font-medium";
  return (
    <nav aria-label="Sahifalar" className="flex items-center gap-[6px]">
      <button type="button" aria-label="Oldingi sahifa" disabled={page === 1} onClick={() => set(page - 1)} className={cn(cell, "border border-[#e3e8f2] disabled:opacity-40")}><ChevronLeft className="size-[18px]" /></button>
      {list.map((one, index) => <span key={one} className="contents">{index && one - list[index - 1] > 1 ? <span className="px-1 text-muted">…</span> : null}<button type="button" aria-current={one === page ? "page" : undefined} onClick={() => set(one)} className={cn(cell, one === page ? "bg-[#0060FF] text-white" : "hover:bg-[#f2f5fb]", "max-sm:[&:not([aria-current])]:hidden")}>{one}</button></span>)}
      <button type="button" aria-label="Keyingi sahifa" disabled={page === pages} onClick={() => set(page + 1)} className={cn(cell, "border border-[#e3e8f2] disabled:opacity-40")}><ChevronRight className="size-[18px]" /></button>
    </nav>
  );
}

/** Bemorlar: everyone who booked or was written in, with their state and the open card on the right. */
export function ClinicPatients() {
  const data = useClinicData();
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const chosen = params.get("bemor");
  const [tab, setTab] = useState<Tab>("hammasi");
  const [sort, setSort] = useState<Sort>("yangi");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<Patient | "new" | null>(params.get("yangi") ? "new" : null);
  const [filters, setFilters] = useState(false);
  const { patients, today, visits } = data;
  const ids = useMemo(() => new Map([...patients].sort((a, b) => firstDate(a).localeCompare(firstDate(b)) || a.phone.localeCompare(b.phone)).map((one, index) => [one.phone, String(index + 1).padStart(6, "0")])), [patients]);
  const found = patients.filter((one) => !query || one.name.toLowerCase().includes(query) || one.phone.replace(/\D/g, "").includes(query.replace(/\D/g, "") || "–"));
  const count = (state: PatientState) => found.filter((one) => one.state === state).length;
  const list = found.filter((one) => tab === "hammasi" || one.state === tab).sort((a, b) => sort === "ism" ? a.name.localeCompare(b.name) : sort === "tashrif" ? (b.last?.date ?? "").localeCompare(a.last?.date ?? "") : firstDate(b).localeCompare(firstDate(a)));
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const at = Math.min(page, pages);
  const shown = list.slice((at - 1) * PAGE, at * PAGE);
  const open = patients.find((one) => one.phone === chosen);
  const choose = (phone: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (phone) next.set("bemor", phone); else next.delete("bemor");
    next.delete("bolim");
    router.replace(`${path}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };
  const came = patients.filter((one) => one.came.length);
  const back = came.length ? Math.round((came.filter((one) => one.came.length > 1).length / came.length) * 100) : null;
  const bookedToday = visits.filter((visit) => visit.made.slice(0, 10) === today || (visit.date === today && visit.state !== "bekor")).length;
  const tabs: [Tab, string][] = [["hammasi", `Barchasi (${found.length})`], ...PATIENT_STATES.map(([key, text]): [Tab, string] => [key, `${text} (${count(key)})`])];
  return (
    <>
      <PageHead icon={Users} title="Bemorlar" sub="Bemorlar bazasi, tashriflar va davolash rejasi">
        <button type="button" onClick={() => setForm("new")} className={cn(mainBtn, "h-[46px] px-[18px] text-[15px] max-md:hidden")}><UserPlus className="size-[20px]" /> Yangi bemor</button>
      </PageHead>
      <PhoneSearch placeholder="Bemor nomi yoki telefon bo'yicha qidirish..." />
      {!patients.length && !data.sample ? <SampleOffer text="Hali bemor yo'q. Saytdan qabulga yozilganlar shu yerga o'zi tushadi, yangi bemorni qo'lda ham kiritasiz." /> : null}
      <div className={cn("mt-[16px] grid gap-[16px]", open && "xl:grid-cols-[minmax(0,1fr)_minmax(400px,500px)]")}>
        <div className="@container min-w-0">
          <div className="grid grid-cols-2 gap-[12px] @min-[640px]:grid-cols-4">
            <Stat icon={Users} label="Jami bemorlar" value={patients.length.toLocaleString("ru-RU").replace(/\u00a0/g, " ")} />
            <Stat icon={CalendarCheck} label="Bugun yozilgan" value={bookedToday} />
            <Stat icon={RefreshCw} label="Faol bemorlar" value={patients.filter((one) => one.state === "faol" || one.state === "davolanmoqda").length} tone="green" />
            <Stat icon={CalendarDays} label="Qayta tashrif" value={back === null ? "—" : `${back}%`} tone="red" hint={back === null ? "hali tashrif yo'q" : undefined} />
          </div>
          <div className="mt-[18px] flex items-center gap-[12px] md:hidden">
            <ClipboardList className="size-[26px] text-[#0060FF]" strokeWidth={1.8} /><h2 className="flex-1 text-[18.5px] font-bold tracking-[-0.025em]">Bemorlar ro&apos;yxati</h2>
            <button type="button" aria-label="Saralash va holat" aria-expanded={filters} onClick={() => setFilters(!filters)} className={cn("grid size-[44px] place-items-center rounded-[12px]", filters || tab !== "hammasi" ? "bg-[#e8f1ff] text-[#0060FF]" : "text-ink")}><Filter className="size-[23px]" strokeWidth={1.8} /></button>
          </div>
          <div className={cn("mt-[16px] flex flex-wrap items-center gap-[10px] max-md:mt-[8px]", !filters && "max-md:hidden")}>
            <Tabs className="min-w-0 flex-1 max-md:basis-full" label="Bemor holati" value={tab} set={(next) => { setTab(next); setPage(1); }} items={tabs} />
            <label className={cn(softBtn, "relative h-[40px] px-[14px] text-[14.5px]")}><ArrowDownUp className="size-[17px]" /><span>{sort === "yangi" ? "Yozilgan sana" : sort === "tashrif" ? "Oxirgi tashrif" : "Ism bo'yicha"}</span><select aria-label="Saralash" value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="absolute inset-0 cursor-pointer opacity-0"><option value="yangi">Yozilgan sana</option><option value="tashrif">Oxirgi tashrif</option><option value="ism">Ism bo&apos;yicha</option></select></label>
          </div>
          <Card className="mt-[12px] p-[8px] max-md:bg-transparent max-md:p-0 max-md:shadow-none max-md:border-0">
            <table className="w-full text-left text-[14.5px] max-md:hidden">
              <thead><tr className="text-[14px] font-semibold text-ink [&>th]:px-[10px] [&>th]:py-[12px]"><th className="w-[40px]">#</th><th>Bemor (F.I.Sh.)</th><th>Telefon</th><th className="@max-[780px]:hidden">Yozilgan sana</th><th className="@max-[640px]:hidden">Oxirgi tashrif</th><th>Holat</th><th className="w-[44px]"><span className="sr-only">Amallar</span></th></tr></thead>
              <tbody>
                {shown.map((patient, index) => (
                  <tr key={patient.phone} onClick={() => choose(patient.phone)} className={cn("cursor-pointer [&>td]:px-[10px] [&>td]:py-[9px] [&>td:first-child]:rounded-l-[12px] [&>td:last-child]:rounded-r-[12px]", chosen === patient.phone ? "bg-[#edf3ff]" : "hover:bg-[#f7f9fd]")}>
                    <td className="text-[#4a5272]">{(at - 1) * PAGE + index + 1}</td>
                    <td><span className="flex items-center gap-[11px]"><Avatar name={patient.name} size={40} /><button type="button" onClick={(event) => { event.stopPropagation(); choose(patient.phone); }} className="truncate text-left font-semibold hover:text-[#0060FF]">{patient.name}</button></span></td>
                    <td className="whitespace-nowrap">{patient.phone}</td>
                    <td className="whitespace-nowrap @max-[780px]:hidden">{dayText(firstDate(patient))}</td>
                    <td className="whitespace-nowrap @max-[640px]:hidden">{patient.last ? dayText(patient.last.date) : "—"}</td>
                    <td><Pill text={stateLook(patient.state)[1]} className={stateLook(patient.state)[2]} /></td>
                    <td><RowMenu patient={patient} open={() => choose(patient.phone)} edit={() => setForm(patient)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="overflow-hidden rounded-[16px] border border-[#eef1f7] bg-white shadow-[0_2px_12px_rgba(20,40,90,.05)] md:hidden">
              {shown.map((patient) => (
                <li key={patient.phone} className="border-b border-[#f0f2f7] last:border-0"><button type="button" onClick={() => choose(patient.phone)} className={cn("flex min-h-[68px] w-full items-center gap-[11px] px-[12px] py-[9px] text-left active:bg-[#eef4ff]", chosen === patient.phone && "bg-[#eef4ff]")}>
                  <Avatar name={patient.name} size={46} />
                  <span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15.5px] font-semibold">{patient.name}</b><span className="block truncate text-[14px] text-[#2c3350]">{patient.phone}</span></span>
                  <span className="flex shrink-0 flex-col items-end gap-[4px]"><Pill text={patient.state === "davolanmoqda" ? "Davolashda" : stateLook(patient.state)[1]} className={cn("h-[25px] px-[9px] text-[12.5px]", stateLook(patient.state)[2])} /><span className="text-[12.5px] text-[#4a5272]">{patient.last ? dayText(patient.last.date) : dayText(firstDate(patient))}</span></span>
                  <ChevronRight className="size-[19px] shrink-0 text-[#2c3350]" />
                </button></li>
              ))}
            </ul>
            {!shown.length ? <p className="py-[48px] text-center text-[15px] text-muted">{query ? `«${params.get("q")}» bo'yicha bemor topilmadi.` : "Bu ro'yxatda bemor yo'q."}</p> : null}
            <div className="flex flex-wrap items-center justify-between gap-3 px-[10px] pb-[6px] pt-[12px] max-md:px-0">
              <span className="text-[14.5px] text-[#4a5272]">{list.length ? `${(at - 1) * PAGE + 1} – ${(at - 1) * PAGE + shown.length} / ${list.length}` : "0"}</span>
              <Pager page={at} pages={pages} set={setPage} />
            </div>
          </Card>
        </div>
        {open ? (
          <>
            <button type="button" aria-label="Kartani yopish" onClick={() => choose(null)} className="fixed inset-0 z-40 bg-[#0f1a33]/40 max-md:hidden xl:hidden" />
            <Detail key={`p${open.phone}`} phone patient={open} id={ids.get(open.phone) ?? "—"} data={data} close={() => choose(null)} edit={() => setForm(open)} start={params.get("bolim")} />
            <aside aria-label="Bemor kartasi" className="max-md:hidden fixed inset-y-0 right-0 z-50 w-full max-w-[520px] overflow-y-auto bg-white p-[20px] shadow-[-20px_0_60px_rgba(10,30,80,.18)] max-md:p-[16px] xl:sticky xl:top-[88px] xl:z-auto xl:max-h-[calc(100vh-110px)] xl:w-auto xl:max-w-none xl:rounded-[18px] xl:border xl:border-[#eef1f7] xl:shadow-[0_4px_20px_rgba(20,40,90,.06)]">
              <Detail key={open.phone} start={params.get("bolim")} patient={open} id={ids.get(open.phone) ?? "—"} data={data} close={() => choose(null)} edit={() => setForm(open)} />
            </aside>
          </>
        ) : null}
      </div>
      <button type="button" aria-label="Yangi bemor" onClick={() => setForm("new")} className="fixed bottom-[calc(92px+env(safe-area-inset-bottom))] right-[18px] z-30 grid size-[60px] place-items-center rounded-full bg-[#0060FF] text-white shadow-[0_10px_24px_rgba(0,96,255,.4)] md:hidden"><Plus className="size-[30px]" /></button>
      {form ? <PatientForm patient={form === "new" ? undefined : form} data={data} close={() => { setForm(null); if (params.get("yangi")) router.replace(path, { scroll: false }); }} /> : null}
    </>
  );
}
