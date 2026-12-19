"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, Cake, CalendarCheck, CalendarDays, CalendarPlus, Check, ChevronRight, CircleCheck, Clock, Coins, Crown, Download, Heart, LayoutGrid, MessageCircle, MoreHorizontal, NotebookPen, Pencil, Phone, Plus, RefreshCw, Scissors, Search, Star, Trash2, UserPlus, Users, UserX, X, type LucideIcon } from "lucide-react";
import { Change } from "./food-admin";
import { Choice, Face } from "./food-kit";
import { Box, Head, Name, Offer, Stat, field, mainButton, softButton } from "./salon-admin";
import { Pages } from "./salon-calendar";
import { Label, Sheet, SheetHead, VisitDialog } from "./salon-visit";
import { useApp } from "@/lib/data/store";
import { downloadTable, type Guest } from "@/lib/device";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { DAY, dateOf, dayName, messageLink, nameOf, shift, shortDate, useClients, useSalonData, type Client, type Level, type Visit } from "@/lib/salon";

const NEW: Guest = { name: "", phone: "", birthday: "", sex: "ayol", address: "", note: "", level: "oddiy", bonus: 0, discount: 0, news: false, added: "" };
const LOOK: Record<Level, [LucideIcon, string]> = {
  VIP: [Crown, "bg-[#fff0d4] text-[#b96200]"], Doimiy: [RefreshCw, "bg-[#f6eefa] text-[#2c3054]"], Yangi: [Star, "bg-[#fbe6f7] text-[#2c3054]"], Faolsiz: [UserX, "bg-[#eeebf3] text-[#2c3054]"], Oddiy: [Users, "bg-[#f3f3f8] text-[#2c3054]"],
};
function Segment({ level }: { level: Level }) {
  const [Icon, color] = LOOK[level];
  return <span className={cn("inline-flex h-[29px] items-center gap-[7px] whitespace-nowrap rounded-full px-[11px] text-[14px] font-medium", color)}><Icon className="size-[15px]" strokeWidth={2} />{level}</span>;
}
const pure = (client: Client): Guest => ({ name: client.name, phone: client.phone, birthday: client.birthday, sex: client.sex, address: client.address, note: client.note, level: client.level, bonus: client.bonus, discount: client.discount, news: client.news, added: client.added });

function GuestDialog({ guest, taken, save, close }: { guest: Guest; taken: (phone: string) => boolean; save: (guest: Guest, old?: string) => boolean; close: () => void }) {
  const { toast } = useApp();
  const [form, setForm] = useState(guest);
  const [error, setError] = useState("");
  const set = (patch: Partial<Guest>) => { setForm((old) => ({ ...old, ...patch })); setError(""); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const phone = showPhone(cleanPhone(form.phone));
    if (!form.name.trim()) { setError("Ismni yozing"); return; }
    if (!phone) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (phone !== guest.phone && taken(phone)) { setError("Bu telefon bilan mijoz allaqachon bor"); return; }
    if (!save({ ...form, name: form.name.trim(), phone, added: form.added || new Date().toISOString() }, guest.phone || undefined)) { setError("Brauzerda joy qolmadi"); return; }
    toast("success", guest.phone ? "Mijoz yangilandi" : "Mijoz qo'shildi");
    close();
  };
  return (
    <Sheet label={guest.phone ? "Mijozni tahrirlash" : "Yangi mijoz"} close={close} className="p-[24px] max-md:p-[16px] md:max-w-[680px]">
      <form noValidate onSubmit={submit}>
        <SheetHead icon={UserPlus} title={guest.phone ? "Mijozni tahrirlash" : "Yangi mijoz"} sub="Ma'lumotlar faqat sizda saqlanadi, saytda chiqmaydi." close={close} />
        <div className="mt-[18px] grid gap-[16px] sm:grid-cols-2">
          <Label text="Ism va familiya"><input name="ism" aria-label="Ism" maxLength={80} value={form.name} onChange={(event) => set({ name: event.target.value })} className={cn(field, "h-[48px]")} /></Label>
          <Label text="Telefon"><input name="telefon" aria-label="Telefon" {...phoneField(form.phone, (phone) => set({ phone }))} className={cn(field, "h-[48px]")} /></Label>
          <Label text="Tug'ilgan kun" hint="(tabrik uchun)"><input name="tugilgan" aria-label="Tug'ilgan kun" type="date" value={form.birthday} onChange={(event) => set({ birthday: event.target.value })} className={cn(field, "h-[48px]")} /></Label>
          <Label text="Daraja"><Choice label="Daraja" value={form.level === "vip" ? "vip" : "oddiy"} set={(level) => set({ level: level as Guest["level"] })} options={[["oddiy", "Oddiy mijoz"], ["vip", "VIP mijoz"]]} className="h-[48px]" /></Label>
          <div className="sm:col-span-2"><Label text="Eslatma" hint="(ixtiyoriy)"><textarea name="eslatma" aria-label="Eslatma" maxLength={400} placeholder="Masalan: sochi och rangda, allergiyasi yo'q" value={form.note} onChange={(event) => set({ note: event.target.value })} className={cn(field, "block h-[92px] resize-none py-2.5")} /></Label></div>
        </div>
        {error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#ffe3e8] px-4 py-3 text-[15px] font-semibold text-[#a8122a]">{error}</p> : null}
        <footer className="mt-[20px] flex justify-end gap-[14px]"><button type="button" onClick={close} className={cn(softButton, "h-[50px] px-[28px] text-[16px]")}>Bekor qilish</button><button type="submit" data-save className={cn(mainButton, "h-[50px] px-[28px] text-[16px]")}><Check className="size-5" /> Saqlash</button></footer>
      </form>
    </Sheet>
  );
}

const SEGMENTS = [["", "Barchasi", LayoutGrid], ["Doimiy", "Doimiy", RefreshCw], ["VIP", "VIP", Crown], ["Yangi", "Yangi", Star], ["Faolsiz", "Faolsiz", UserX]] as const;
const PER = 8;

/** The people of the salon: from the visits, and those typed in by hand. */
export function SalonGuests() {
  const data = useSalonData();
  const { visits, today, now, sample } = data;
  const { rows, save, remove } = useClients(visits, today);
  const path = usePathname();
  const router = useRouter();
  const asked = useSearchParams().get("yangi") === "1";
  const [segment, setSegment] = useState("");
  const [period, setPeriod] = useState("");
  const [text, setText] = useState("");
  const [byMoney, setByMoney] = useState(false);
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<string | null>("");
  const [marks, setMarks] = useState<string[]>([]);
  const [form, setForm] = useState<Guest | null>(null);
  const [visit, setVisit] = useState<Visit | Partial<Visit> | null>(null);
  const editing = form ?? (asked ? NEW : null);
  const closeForm = () => { setForm(null); if (asked) router.replace(path); };
  const word = text.trim().toLowerCase();
  const list = rows
    .filter((one) => (!segment || one.segment === segment) && (!period || one.list.some((item) => item.date > shift(today, -Number(period)))) && (!word || one.name.toLowerCase().includes(word) || (/\d/.test(word) && one.phone.replace(/\D/g, "").includes(word.replace(/\D/g, "")))))
    .sort((a, b) => (byMoney ? b.spent - a.spent : (b.list[0]?.date ?? "").localeCompare(a.list[0]?.date ?? "")));
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const at = Math.min(page, pages);
  const shown = list.slice((at - 1) * PER, at * PER);
  const open = picked === null ? undefined : (rows.find((one) => one.phone === picked) ?? list[0]);
  const count = (level: string) => rows.filter((one) => one.segment === level).length;
  const month = shift(today, -30);
  const before = rows.filter((one) => (one.list.filter((item) => item.date).at(-1)?.date ?? one.added.slice(0, 10)) < month).length;
  const exportRows = marks.length ? rows.filter((one) => marks.includes(one.phone)) : list;
  const when = (item: Visit | undefined) => (item ? `${dayName(item.date, today)}, ${item.time}` : "—");
  return (
    <>
      <div className="grid items-start gap-[16px] xl:grid-cols-[minmax(0,1fr)_452px]">
        <div className="min-w-0">
          <Head icon={Users} title="Mijozlar (CRM)" sub="Saloningiz mijozlar bazasi va ularning yozilish tarixi."><button type="button" data-new onClick={() => setForm(NEW)} className={cn(mainButton, "h-[46px] px-[24px] text-[16px] max-md:w-full")}><Plus className="size-[20px]" /> Yangi mijoz</button></Head>
          {!rows.length && !sample ? <Offer /> : null}
          <div className="mt-[20px] grid grid-cols-2 gap-[14px] max-md:gap-[10px] md:grid-cols-4 [&_.size-\[60px\]]:size-[46px] [&_section]:gap-[10px]">
            <Stat icon={Users} label="Jami mijozlar" value={rows.length} more={<Change now={rows.length} before={before} title="30 kun oldingiga nisbatan" />} />
            <Stat icon={RefreshCw} label="Doimiy mijozlar" value={count("Doimiy")} />
            <Stat icon={Crown} gold label="VIP mijozlar" value={count("VIP")} />
            <Stat icon={Heart} label="Yangi mijozlar" value={count("Yangi")} />
          </div>
          <div className="side-scroll mt-[20px] flex gap-[16px] overflow-x-auto pb-1 max-md:gap-[10px]">{SEGMENTS.map(([key, label, Icon]) => <button key={label} type="button" data-tab={label} aria-pressed={segment === key} onClick={() => { setSegment(key); setPage(1); }} className={cn("flex h-[40px] shrink-0 items-center gap-[11px] rounded-[11px] px-[20px] text-[15.5px] font-medium", segment === key ? "bg-[linear-gradient(90deg,#8c1478,#c83ab2)] text-white" : "bg-white text-ink shadow-[0_2px_10px_rgba(150,60,140,.06)]")}><Icon className="size-[18px]" strokeWidth={1.9} />{label} ({key ? count(key) : rows.length})</button>)}</div>
          <div className="mt-[22px] flex flex-wrap gap-[14px] max-md:mt-[12px] max-md:gap-[10px]">
            <label className="relative min-w-[240px] flex-1"><Search className="absolute left-[15px] top-[11px] size-[20px] text-ink" /><input aria-label="Mijoz qidirish" placeholder="Mijoz ismi, telefon raqami..." value={text} onChange={(event) => { setText(event.target.value); setPage(1); }} className={cn(field, "h-[43px] pl-[44px]")} /></label>
            <Choice label="Segment" icon={LayoutGrid} value={segment} set={(next) => { setSegment(next); setPage(1); }} options={[["", "Barcha segmentlar"], ...SEGMENTS.slice(1).map(([key]) => [key, key] as const), ["Oddiy", "Oddiy"]]} className="h-[43px] w-[222px] max-md:hidden" />
            <Choice label="Davr" icon={CalendarDays} value={period} set={(next) => { setPeriod(next); setPage(1); }} options={[["", "Barcha davr"], ["7", "7 kun ichida"], ["30", "30 kun ichida"], ["90", "90 kun ichida"]]} className="h-[43px] w-[170px] max-md:flex-1" />
            <button type="button" disabled={!list.length} onClick={() => downloadTable(`mijozlar-${today}.csv`, [["Ism", "Telefon", "Segment", "Yozilishlar", "Kelgan", "Jami summa", "Tug'ilgan kun", "Eslatma"], ...exportRows.map((one) => [one.name, one.phone, one.segment, one.list.length, one.came.length, one.spent, one.birthday, one.note])])} className={cn(softButton, "h-[43px] px-[16px] text-[15px] disabled:opacity-50")}><Download className="size-[18px] text-[#17733a]" /> Excel{marks.length ? ` (${marks.length})` : ""}</button>
          </div>
          <Box className="mt-[18px] p-0">
            <div className="overflow-x-auto"><table className="w-full text-left text-[14px] text-ink">
              <thead className="max-md:hidden"><tr className="h-[58px] bg-[#fdf1fb] text-[13.5px] [&>th]:px-[5px] [&>th]:font-semibold"><th className="w-[46px] rounded-tl-[16px] !pl-[15px]"><input type="checkbox" aria-label="Hammasini tanlash" checked={shown.length > 0 && shown.every((one) => marks.includes(one.phone))} onChange={(event) => setMarks(event.target.checked ? [...new Set([...marks, ...shown.map((one) => one.phone)])] : marks.filter((phone) => !shown.some((one) => one.phone === phone)))} className="size-[17px] accent-[#9c1c86]" /></th><th>Mijoz</th><th>Telefon</th><th>Segment</th><th>Yozilish</th><th>Jami</th><th><button type="button" aria-pressed={byMoney} onClick={() => setByMoney(!byMoney)} className="flex items-center gap-1.5 whitespace-nowrap font-semibold">Jami summa <ArrowUpDown className="size-[15px]" /></button></th><th>Holat</th><th className="rounded-tr-[16px]" /></tr></thead>
              <tbody className="divide-y divide-[#f9eff8]">{shown.map((one) => <tr key={one.phone} data-guest={one.phone} onClick={(event) => { if (!(event.target as HTMLElement).closest("input,a")) setPicked(one.phone); }} className={cn("h-[54px] cursor-pointer [&>td]:px-[5px]", open?.phone === one.phone ? "bg-[#fde2f5]" : "hover:bg-[#fef5fd]")}><td className="!pl-[15px]"><input type="checkbox" aria-label={`${one.name}: tanlash`} checked={marks.includes(one.phone)} onChange={(event) => setMarks(event.target.checked ? [...marks, one.phone] : marks.filter((phone) => phone !== one.phone))} className="size-[17px] accent-[#9c1c86]" /></td><td><button type="button" className="flex items-center gap-[12px] text-left"><Face name={one.name} size={34} /><span className="leading-[1.3]"><b className="block whitespace-nowrap font-semibold tracking-[-0.02em]">{one.name}</b><span className="text-[13.5px] text-muted md:hidden">{one.phone}</span></span></button></td><td className="whitespace-nowrap tracking-[-0.02em] max-md:hidden"><Phone className="mr-[7px] inline size-[15px]" />{one.phone}</td><td className="max-md:hidden"><Segment level={one.segment} /></td><td className="whitespace-nowrap max-md:hidden"><CalendarDays className="mr-[7px] inline size-[16px]" />{when(one.next ?? one.list[0])}</td><td className="whitespace-nowrap max-md:hidden">{one.list.length} ta</td><td className="whitespace-nowrap">{som(one.spent)}</td><td className="max-md:hidden"><span className={cn("rounded-[8px] px-[9px] py-[4px] text-[14px] font-medium", one.segment === "Faolsiz" ? "bg-[#eeebf3] text-ink" : "bg-[#e0f7e3] text-[#0f7a28]")}>{one.segment === "Faolsiz" ? "Faolsiz" : "Faol"}</span></td><td><MoreHorizontal className="size-[18px]" /></td></tr>)}</tbody>
            </table></div>
            {!shown.length ? <p className="py-16 text-center text-[16px] text-muted">{rows.length ? "Mos mijoz topilmadi." : "Hali mijoz yo'q. Birinchi yozilishdan keyin shu yerda chiqadi yoki o'zingiz qo'shing."}</p> : null}
          </Box>
          <Pages at={at} pages={pages} set={setPage} total={`Jami: ${list.length} mijoz`} />
        </div>
        {open ? <Card key={open.phone} client={open} today={today} now={now} close={() => setPicked(null)} edit={() => setForm(pure(open))} write={() => setVisit({ name: open.name, phone: open.phone })} show={setVisit} remove={open.list.length ? undefined : () => { remove(open.phone); setPicked(""); }} note={(note) => save({ ...pure(open), note })} /> : null}
      </div>
      {editing ? <GuestDialog key={editing.phone || "new"} guest={editing} taken={(phone) => rows.some((one) => one.phone === phone)} save={(guest, old) => { setPicked(guest.phone); return save(guest, old); }} close={closeForm} /> : null}
      {visit ? <VisitDialog visit={"id" in visit && visit.id ? (visit as Visit) : undefined} start={visit} data={data} clients={rows} close={() => setVisit(null)} /> : null}
    </>
  );
}

const TABS = ["Umumiy", "Yozilishlar", "Sarflar", "Eslatmalar"] as const;

function Card({ client, today, now, close, edit, write, show, remove, note }: { client: Client; today: string; now: number; close: () => void; edit: () => void; write: () => void; show: (visit: Visit) => void; remove?: () => void; note: (text: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Umumiy");
  const [typing, setTyping] = useState<string | null>(null);
  const loved = new Map<string, number>();
  for (const visit of client.came) for (const part of visit.parts) loved.set(part.name, (loved.get(part.name) ?? 0) + 1);
  const best = [...loved].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const first = client.list.filter((visit) => visit.date).at(-1)?.date ?? client.added.slice(0, 10);
  const days = first ? Math.max(1, Math.round((now - dateOf(first).getTime()) / DAY)) : 0;
  const since = days >= 60 ? `${Math.round(days / 30)} oy` : `${days} kun`;
  const age = client.birthday ? Math.floor((now - dateOf(client.birthday).getTime()) / (365.25 * DAY)) : 0;
  const figure = (Icon: LucideIcon, value: string, text: string) => <div className="flex min-h-[76px] items-center gap-[9px] rounded-[13px] border border-[#f3e2f1] px-[11px]"><Icon className="size-[25px] shrink-0 text-[#a3208d]" strokeWidth={1.8} /><span className="min-w-0 leading-[1.4]"><b className="block whitespace-nowrap text-[17px] font-bold tracking-[-0.03em]">{value}</b><span className="text-[13px] text-[#4a4f73]">{text}</span></span></div>;
  const past = (list: Visit[]) => <ul className="mt-[8px]">{list.map((visit) => <li key={visit.id}><button type="button" onClick={() => show(visit)} className="flex min-h-[46px] w-full items-center gap-[12px] rounded-[10px] text-left text-[15px] tracking-[-0.02em] hover:bg-[#fef5fd]"><span className={cn("grid size-[31px] shrink-0 place-items-center rounded-full", visit.state === "keldi" ? "bg-[#e0f7e3] text-[#0f8a2c]" : visit.state === "kutilmoqda" ? "bg-[#fbe6f7] text-[#a3208d]" : "bg-[#ffe3e8] text-[#d3152f]")}>{visit.state === "keldi" ? <CircleCheck className="size-[18px]" /> : visit.state === "kutilmoqda" ? <CalendarDays className="size-[17px]" /> : <X className="size-[17px]" />}</span><span className="w-[104px] shrink-0 whitespace-nowrap">{visit.date ? `${shortDate(visit.date)}, ${visit.time}` : "Vaqtsiz"}</span><span className="min-w-0 flex-1 truncate">{nameOf(visit)}</span><b className="whitespace-nowrap font-semibold">{visit.price ? som(visit.price) : "—"}</b></button></li>)}</ul>;
  const notes = (
    <section className="mt-[22px]"><Name icon={NotebookPen} text="Mijoz haqidagi eslatmalar" />
      {typing === null ? <button type="button" data-note onClick={() => setTyping(client.note)} className="mt-[10px] flex w-full items-center gap-3 rounded-[10px] border-l-[3px] border-[#d676c6] bg-[#fdeafa] px-[14px] py-[12px] text-left text-[14.5px] leading-[1.4]"><span className={cn("flex-1", !client.note && "text-muted")}>{client.note || "Masalan: sochi och rangda, allergiyasi yo'q"}</span><Pencil className="size-[17px] shrink-0" /></button> : <div className="mt-[10px]"><textarea autoFocus aria-label="Mijoz haqida eslatma" maxLength={400} value={typing} onChange={(event) => setTyping(event.target.value)} className={cn(field, "block h-[84px] resize-none py-2.5")} /><div className="mt-2 flex gap-2"><button type="button" onClick={() => { note(typing.trim()); setTyping(null); }} className={cn(mainButton, "h-[38px] px-5 text-[15px]")}>Saqlash</button><button type="button" onClick={() => setTyping(null)} className={cn(softButton, "h-[38px] px-5 text-[15px]")}>Bekor qilish</button></div></div>}
    </section>
  );
  return (
    <aside aria-label="Mijoz ma'lumotlari" className="rounded-[16px] border border-[#faeef9] bg-white p-[20px] text-ink shadow-[0_4px_24px_rgba(150,60,140,.08)] xl:sticky xl:top-[12px] max-md:p-[16px]">
      <div className="flex items-center justify-between"><h2 className="text-[18px] font-bold tracking-[-0.03em]">Mijoz ma&apos;lumotlari</h2><button type="button" aria-label="Yopish" onClick={close} className="grid size-[36px] place-items-center rounded-full hover:bg-[#fbe9f8]"><X className="size-[20px]" /></button></div>
      <div className="mt-[14px] flex items-center gap-[18px]"><Face name={client.name} size={92} /><div className="min-w-0 flex-1 space-y-[7px] text-[15px]"><div className="flex flex-wrap items-center gap-x-[12px] gap-y-1"><b className="text-[19px] font-bold tracking-[-0.035em]">{client.name}</b><Segment level={client.segment} /></div><a href={`tel:${client.phone.replace(/\s/g, "")}`} className="flex items-center gap-[9px]"><Phone className="size-[16px]" />{client.phone}</a>{client.birthday ? <span className="flex items-center gap-[9px]"><Cake className="size-[16px]" />{shortDate(client.birthday)}, {client.birthday.slice(0, 4)} ({age} yosh)</span> : null}</div><button type="button" data-edit aria-label="Mijozni tahrirlash" onClick={edit} className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-[#fdf1fb]"><Pencil className="size-[18px]" /></button></div>
      <div className="mt-[20px] grid grid-cols-[1.02fr_1fr_auto] gap-[12px]"><button type="button" data-book onClick={write} className={cn(mainButton, "h-[44px] px-2 text-[15.5px]")}><CalendarPlus className="size-[19px]" /> Yangi yozilish</button><a href={messageLink("telegram", client.phone, `Assalomu alaykum, ${client.name.split(" ")[0]}!`)} target="_blank" rel="noopener" className={cn(softButton, "h-[44px] px-2 text-[15px]")}><MessageCircle className="size-[19px]" /> Xabar yuborish</a>{remove ? <button type="button" aria-label="Mijozni o'chirish" onClick={() => { if (window.confirm(`${client.name} o'chirilsinmi?`)) remove(); }} className={cn(softButton, "h-[44px] w-[44px] text-[#b3142a]")}><Trash2 className="size-[18px]" /></button> : <a aria-label="Qo'ng'iroq" href={`tel:${client.phone.replace(/\s/g, "")}`} className={cn(softButton, "h-[44px] w-[44px]")}><Phone className="size-[18px]" /></a>}</div>
      <div role="group" aria-label="Bo'lim" className="mt-[24px] flex justify-between gap-1">{TABS.map((one) => <button key={one} type="button" aria-pressed={tab === one} onClick={() => setTab(one)} className={cn("h-[38px] whitespace-nowrap rounded-[11px] px-[15px] text-[15px] font-medium tracking-[-0.02em] max-md:px-[10px]", tab === one ? "border-b-2 border-[#a3208d] bg-[#fbe1f6] text-[#9c1c86]" : "hover:bg-[#fdf1fb]")}>{one}{one === "Yozilishlar" ? ` (${client.list.length})` : ""}</button>)}</div>
      <div className="mt-[18px]">
        {tab === "Umumiy" ? (
          <>
            <div className="grid grid-cols-[1fr_1.35fr_.95fr] gap-[9px]">{figure(CalendarCheck, `${client.list.length} ta`, "Jami yozilish")}{figure(Coins, som(client.spent), "Jami summa")}{figure(Heart, since, "Mijozimiz")}</div>
            <section className="mt-[22px]"><Name icon={Heart} text="Sevimli xizmatlar" /><div className="mt-[10px] flex flex-wrap gap-[10px]">{best.length ? best.map(([name]) => <span key={name} className="inline-flex h-[32px] items-center gap-[8px] rounded-full bg-[#fdeafa] px-[13px] text-[14.5px]"><Scissors className="size-[15px] text-[#a3208d]" />{name}</span>) : <span className="text-[14.5px] text-muted">Birinchi tashrifdan keyin chiqadi</span>}</div></section>
            <section className="mt-[22px]"><Name icon={CalendarDays} text="Keyingi yozilish" />{client.next ? <button type="button" onClick={() => show(client.next!)} className="mt-[8px] flex h-[46px] w-full items-center gap-[12px] rounded-[10px] border border-[#faeef9] px-[10px] text-left text-[15px]"><CalendarDays className="size-[18px]" />{dayName(client.next.date, today)}, {client.next.time}<b className="min-w-0 flex-1 truncate pl-4 font-medium">{nameOf(client.next)}</b><ChevronRight className="size-[18px]" /></button> : <p className="mt-[8px] text-[14.5px] text-muted">Hozircha yozilmagan</p>}</section>
            {notes}
            <section className="mt-[22px]"><Name icon={Clock} text="So'nggi faoliyat" right={client.came.length > 3 ? <button type="button" onClick={() => setTab("Yozilishlar")} className="flex items-center gap-1 pt-1 text-[14px] font-medium text-[#a3208d]">Barchasini ko&apos;rish <ChevronRight className="size-4" /></button> : null} />{client.came.length ? past(client.came.slice(0, 3)) : <p className="mt-2 text-[14.5px] text-muted">Hali tashrif yo&apos;q</p>}</section>
          </>
        ) : tab === "Yozilishlar" ? (client.list.length ? <div className="max-h-[560px] overflow-y-auto">{past(client.list)}</div> : <p className="py-10 text-center text-[15px] text-muted">Yozilish yo&apos;q</p>) : tab === "Sarflar" ? (
          loved.size ? <ul className="divide-y divide-[#f9eff8] text-[15px]">{[...loved].sort((a, b) => b[1] - a[1]).map(([name, count]) => <li key={name} className="flex min-h-[46px] items-center gap-3"><span className="flex-1">{name}</span><span className="text-muted">{count} marta</span><b className="w-[120px] text-right font-semibold">{som(client.came.reduce((sum, visit) => sum + visit.parts.reduce((all, part) => all + (part.name === name ? part.price : 0), 0), 0))}</b></li>)}<li className="flex min-h-[50px] items-center justify-between font-bold"><span>Jami</span><span className="text-[#9c1c86]">{som(client.spent)}</span></li></ul> : <p className="py-10 text-center text-[15px] text-muted">Hali sarf yo&apos;q</p>
        ) : <div className="-mt-[22px]">{notes}</div>}
      </div>
    </aside>
  );
}
