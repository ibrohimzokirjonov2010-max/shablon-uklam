"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, Cake, CalendarCheck, CalendarDays, CalendarPlus, Check, ChevronRight, CircleCheck, Coins, Crown, Download, Heart, LayoutGrid, MoreHorizontal, NotebookPen, Pencil, Phone, RefreshCw, Scissors, Search, Send, Star, Trash2, UserPlus, Users, UserX, X, type LucideIcon } from "lucide-react";
import { Change } from "./food-admin";
import { Choice, Face } from "./food-kit";
import { AddButton, Box, Head, Offer, Stat, field, mainButton, softButton } from "./salon-admin";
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
  const [sheet, setSheet] = useState(false);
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
      <div className={cn("grid items-start gap-[16px]", open ? "xl:grid-cols-[minmax(0,1fr)_420px]" : "grid-cols-1")}>
        <div className="@container min-w-0">
          <Head icon={Users} title="Mijozlar (CRM)" sub="Saloningiz mijozlar bazasi va ularning yozilish tarixi." action={<AddButton label="Yangi mijoz" onClick={() => setForm(NEW)} />} />
          {!rows.length && !sample ? <Offer /> : null}
          <div className="mt-[20px] grid grid-cols-2 gap-[14px] max-md:gap-[10px] md:grid-cols-4 md:@max-[880px]:grid-cols-2 [&_.size-\[60px\]]:size-[46px] [&_section]:gap-[10px]">
            <Stat icon={Users} label="Jami mijozlar" value={rows.length} more={<Change now={rows.length} before={before} title="30 kun oldingiga nisbatan" />} />
            <Stat icon={RefreshCw} label="Doimiy mijozlar" value={count("Doimiy")} />
            <Stat icon={Crown} gold label="VIP mijozlar" value={count("VIP")} />
            <Stat icon={Heart} label="Yangi mijozlar" value={count("Yangi")} />
          </div>
          <div className="side-scroll mt-[20px] flex gap-[12px] overflow-x-auto pb-1 max-md:gap-[10px] md:flex-wrap md:overflow-visible">{SEGMENTS.map(([key, label, Icon]) => <button key={label} type="button" data-tab={label} aria-pressed={segment === key} onClick={() => { setSegment(key); setPage(1); }} className={cn("flex h-[40px] shrink-0 items-center gap-[11px] rounded-[11px] px-[20px] text-[15.5px] font-medium", segment === key ? "bg-[linear-gradient(90deg,#8c1478,#c83ab2)] text-white" : "bg-white text-ink shadow-[0_2px_10px_rgba(150,60,140,.06)]")}><Icon className="size-[18px]" strokeWidth={1.9} />{label} ({key ? count(key) : rows.length})</button>)}</div>
          <div className="mt-[22px] flex flex-wrap gap-[14px] max-md:mt-[12px] max-md:gap-[10px]">
            <label className="relative min-w-[200px] flex-1 max-md:basis-full"><Search className="absolute left-[15px] top-[11px] size-[20px] text-ink" /><input aria-label="Mijoz qidirish" placeholder="Mijoz ismi, telefon raqami..." value={text} onChange={(event) => { setText(event.target.value); setPage(1); }} className={cn(field, "h-[43px] pl-[44px]")} /></label>
            <Choice label="Segment" icon={LayoutGrid} value={segment} set={(next) => { setSegment(next); setPage(1); }} options={[["", "Barcha segmentlar"], ...SEGMENTS.slice(1).map(([key]) => [key, key] as const), ["Oddiy", "Oddiy"]]} className="h-[43px] w-[210px] max-md:hidden" />
            <Choice label="Davr" icon={CalendarDays} value={period} set={(next) => { setPeriod(next); setPage(1); }} options={[["", "Barcha davr"], ["7", "7 kun ichida"], ["30", "30 kun ichida"], ["90", "90 kun ichida"]]} className="h-[43px] w-[170px] max-md:flex-1" />
            <button type="button" disabled={!list.length} onClick={() => downloadTable(`mijozlar-${today}.csv`, [["Ism", "Telefon", "Segment", "Yozilishlar", "Kelgan", "Jami summa", "Tug'ilgan kun", "Eslatma"], ...exportRows.map((one) => [one.name, one.phone, one.segment, one.list.length, one.came.length, one.spent, one.birthday, one.note])])} className={cn(softButton, "h-[43px] px-[16px] text-[15px] disabled:opacity-50")}><Download className="size-[18px] text-[#17733a]" /> Excel{marks.length ? ` (${marks.length})` : ""}</button>
          </div>
          <ul aria-label="Mijozlar" className="mt-[14px] space-y-[10px] md:hidden">{shown.map((one) => (
            <li key={one.phone}>
              <button type="button" data-card={one.phone} onClick={() => { setPicked(one.phone); setSheet(true); }} className="w-full rounded-[16px] border border-[#f6e6f3] bg-white p-[14px] text-left text-ink shadow-[0_3px_14px_rgba(150,60,140,.06)] active:bg-[#fef5fd]">
                <span className="flex items-center gap-[12px]">
                  <Face name={one.name} size={50} />
                  <span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[16.5px] font-semibold tracking-[-0.02em]">{one.name}</b><span className="flex items-center gap-[6px] text-[14px] text-[#4a4f73]"><Phone className="size-[14px]" />{one.phone}</span></span>
                  <ChevronRight className="size-[20px] shrink-0 text-muted" />
                </span>
                <span className="mt-[12px] flex items-center gap-[8px] border-t border-[#f6e8f4] pt-[10px]"><Segment level={one.segment} /><span className="text-[13.5px] text-[#4a4f73]">{one.list.length} ta yozilish</span><b className="ml-auto whitespace-nowrap text-[16px] font-bold">{som(one.spent)}</b></span>
                {one.next ? <span className="mt-[8px] flex items-center gap-[7px] rounded-[10px] bg-[#fdf1fb] px-[10px] py-[7px] text-[13.5px] text-[#9c1c86]"><CalendarDays className="size-[15px]" />Keyingi: {when(one.next)} · <span className="truncate">{nameOf(one.next)}</span></span> : null}
              </button>
            </li>
          ))}</ul>
          {!shown.length ? <p className="mt-[14px] rounded-[16px] bg-white py-12 text-center text-[15.5px] text-muted md:hidden">{rows.length ? "Mos mijoz topilmadi." : "Hali mijoz yo'q. Birinchi yozilishdan keyin shu yerda chiqadi yoki o'zingiz qo'shing."}</p> : null}
          <Box className="mt-[18px] p-0 max-md:hidden">
            <div className="overflow-x-auto"><table className="w-full text-left text-[14px] text-ink">
              <thead className="max-md:hidden"><tr className="h-[58px] bg-[#fdf1fb] text-[13.5px] [&>th]:px-[5px] [&>th]:font-semibold"><th className="w-[46px] rounded-tl-[16px] !pl-[15px]"><input type="checkbox" aria-label="Hammasini tanlash" checked={shown.length > 0 && shown.every((one) => marks.includes(one.phone))} onChange={(event) => setMarks(event.target.checked ? [...new Set([...marks, ...shown.map((one) => one.phone)])] : marks.filter((phone) => !shown.some((one) => one.phone === phone)))} className="size-[17px] accent-[#9c1c86]" /></th><th>Mijoz</th><th className="@max-[1000px]:hidden">Telefon</th><th>Segment</th><th className="@max-[780px]:hidden">Yozilish</th><th>Jami</th><th><button type="button" aria-pressed={byMoney} onClick={() => setByMoney(!byMoney)} className="flex items-center gap-1.5 whitespace-nowrap font-semibold">Jami summa <ArrowUpDown className="size-[15px]" /></button></th><th className="@max-[1000px]:hidden">Holat</th><th className="rounded-tr-[16px]" /></tr></thead>
              <tbody className="divide-y divide-[#f9eff8]">{shown.map((one) => <tr key={one.phone} data-guest={one.phone} onClick={(event) => { if ((event.target as HTMLElement).closest("input,a")) return; setPicked(one.phone); setSheet(true); }} className={cn("h-[54px] cursor-pointer [&>td]:px-[5px]", open?.phone === one.phone ? "bg-[#fde2f5]" : "hover:bg-[#fef5fd]")}><td className="!pl-[15px]"><input type="checkbox" aria-label={`${one.name}: tanlash`} checked={marks.includes(one.phone)} onChange={(event) => setMarks(event.target.checked ? [...marks, one.phone] : marks.filter((phone) => phone !== one.phone))} className="size-[17px] accent-[#9c1c86]" /></td><td><button type="button" className="flex items-center gap-[12px] text-left"><Face name={one.name} size={34} /><span className="leading-[1.3]"><b className="block whitespace-nowrap font-semibold tracking-[-0.02em]">{one.name}</b><span className="hidden text-[13.5px] text-muted max-md:block @max-[1000px]:block">{one.phone}</span></span></button></td><td className="whitespace-nowrap tracking-[-0.02em] max-md:hidden @max-[1000px]:hidden"><Phone className="mr-[7px] inline size-[15px]" />{one.phone}</td><td className="max-md:hidden"><Segment level={one.segment} /></td><td className="whitespace-nowrap max-md:hidden @max-[780px]:hidden"><CalendarDays className="mr-[7px] inline size-[16px]" />{when(one.next ?? one.list[0])}</td><td className="whitespace-nowrap max-md:hidden">{one.list.length} ta</td><td className="whitespace-nowrap">{som(one.spent)}</td><td className="max-md:hidden @max-[1000px]:hidden"><span className={cn("rounded-[8px] px-[9px] py-[4px] text-[14px] font-medium", one.segment === "Faolsiz" ? "bg-[#eeebf3] text-ink" : "bg-[#e0f7e3] text-[#0f7a28]")}>{one.segment === "Faolsiz" ? "Faolsiz" : "Faol"}</span></td><td className="w-[34px]"><MoreHorizontal className="size-[18px] max-md:hidden" /><ChevronRight className="size-[18px] text-muted md:hidden" /></td></tr>)}</tbody>
            </table></div>
            {!shown.length ? <p className="py-16 text-center text-[16px] text-muted">{rows.length ? "Mos mijoz topilmadi." : "Hali mijoz yo'q. Birinchi yozilishdan keyin shu yerda chiqadi yoki o'zingiz qo'shing."}</p> : null}
          </Box>
          <Pages at={at} pages={pages} set={setPage} total={`Jami: ${list.length} mijoz`} />
        </div>
        {open ? <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-[45] max-xl:overflow-y-auto max-xl:bg-[#3b1f3f]/45 max-xl:p-6 max-md:items-end max-md:overflow-hidden max-md:p-0 xl:sticky xl:top-[12px]", sheet ? "max-md:flex" : "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}><Card key={open.phone} client={open} today={today} now={now} back={() => setSheet(false)} close={() => { setPicked(null); setSheet(false); }} edit={() => setForm(pure(open))} write={() => setVisit({ name: open.name, phone: open.phone })} show={setVisit} remove={open.list.length ? undefined : () => { remove(open.phone); setPicked(""); setSheet(false); }} note={(note) => save({ ...pure(open), note })} /></div> : null}
      </div>
      {editing ? <GuestDialog key={editing.phone || "new"} guest={editing} taken={(phone) => rows.some((one) => one.phone === phone)} save={(guest, old) => { setPicked(guest.phone); return save(guest, old); }} close={closeForm} /> : null}
      {visit ? <VisitDialog visit={"id" in visit && visit.id ? (visit as Visit) : undefined} start={visit} data={data} clients={rows} close={() => setVisit(null)} /> : null}
    </>
  );
}

const TABS = ["Umumiy", "Yozilishlar", "Sarflar", "Eslatmalar"] as const;
const round = "grid size-[40px] shrink-0 place-items-center rounded-full";

/** One customer: beside the list on a wide screen, its own screen on a phone. */
function Card({ client, today, now, close, back, edit, write, show, remove, note }: { client: Client; today: string; now: number; close: () => void; back: () => void; edit: () => void; write: () => void; show: (visit: Visit) => void; remove?: () => void; note: (text: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Umumiy");
  const [typing, setTyping] = useState<string | null>(null);
  const loved = new Map<string, number>();
  for (const visit of client.came) for (const part of visit.parts) loved.set(part.name, (loved.get(part.name) ?? 0) + 1);
  const best = [...loved].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const first = client.list.filter((visit) => visit.date).at(-1)?.date ?? client.added.slice(0, 10);
  const days = first ? Math.max(1, Math.round((now - dateOf(first).getTime()) / DAY)) : 0;
  const since = days >= 60 ? `${Math.round(days / 30)} oy` : `${days} kun`;
  const age = client.birthday ? Math.floor((now - dateOf(client.birthday).getTime()) / (365.25 * DAY)) : 0;
  const tel = `tel:${client.phone.replace(/\s/g, "")}`;
  const title = (text: string, right?: React.ReactNode) => <div className="mb-[10px] flex items-center gap-2"><h3 className="flex-1 text-[16.5px] font-semibold tracking-[-0.02em]">{text}</h3>{right}</div>;
  const past = (list: Visit[]) => (
    <ul className="divide-y divide-[#f6e8f4] rounded-[14px] border border-[#f3e2f1]">
      {list.map((visit) => (
        <li key={visit.id}>
          <button type="button" onClick={() => show(visit)} className="flex min-h-[58px] w-full items-center gap-[12px] px-[12px] py-[8px] text-left hover:bg-[#fef5fd]">
            <span className={cn("grid size-[34px] shrink-0 place-items-center rounded-full", visit.state === "keldi" ? "bg-[#e0f7e3] text-[#0f8a2c]" : visit.state === "kutilmoqda" ? "bg-[#fbe6f7] text-[#a3208d]" : "bg-[#ffe3e8] text-[#d3152f]")}>{visit.state === "keldi" ? <CircleCheck className="size-[18px]" /> : visit.state === "kutilmoqda" ? <CalendarDays className="size-[17px]" /> : <X className="size-[17px]" />}</span>
            <span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15px] font-semibold">{nameOf(visit)}</b><span className="text-[13.5px] text-[#5b5f7e]">{visit.date ? `${shortDate(visit.date)}, ${visit.time}` : "Vaqtsiz"}</span></span>
            <b className="whitespace-nowrap text-[15px] font-semibold">{visit.price ? som(visit.price) : "—"}</b>
          </button>
        </li>
      ))}
    </ul>
  );
  const notes = (
    <section>
      {title("Mijoz haqida eslatma")}
      {typing === null ? (
        <button type="button" data-note onClick={() => setTyping(client.note)} className="flex w-full items-start gap-3 rounded-[12px] border border-[#f3e2f1] bg-[#fef8fd] px-[14px] py-[12px] text-left text-[15px] leading-[1.45]"><NotebookPen className="mt-[2px] size-[18px] shrink-0 text-[#a3208d]" /><span className={cn("flex-1 whitespace-pre-line", !client.note && "text-muted")}>{client.note || "Masalan: sochi och rangda, allergiyasi yo'q"}</span><Pencil className="mt-[2px] size-[17px] shrink-0" /></button>
      ) : (
        <div><textarea autoFocus aria-label="Mijoz haqida eslatma" maxLength={400} value={typing} onChange={(event) => setTyping(event.target.value)} className={cn(field, "block h-[96px] resize-none py-2.5")} /><div className="mt-2 flex justify-end gap-2"><button type="button" onClick={() => setTyping(null)} className={cn(softButton, "h-[40px] px-5 text-[15px]")}>Bekor qilish</button><button type="button" onClick={() => { note(typing.trim()); setTyping(null); }} className={cn(mainButton, "h-[40px] px-5 text-[15px]")}>Saqlash</button></div></div>
      )}
    </section>
  );
  return (
    <aside aria-label="Mijoz ma'lumotlari" className="mx-auto w-full max-w-[460px] space-y-[18px] rounded-[18px] border border-[#f6e6f3] bg-white p-[18px] text-ink shadow-[0_6px_28px_rgba(150,60,140,.09)] max-xl:mt-[24px] max-md:mt-0 max-md:max-h-[92dvh] max-md:max-w-none max-md:animate-[sheet-up_.22s_ease-out] max-md:overflow-y-auto max-md:overscroll-contain max-md:rounded-b-none max-md:rounded-t-[24px] max-md:border-0 max-md:px-[16px] max-md:pb-[calc(24px+env(safe-area-inset-bottom))] max-md:pt-[8px] xl:max-w-none">
      <div className="sticky -top-[8px] z-10 -mx-[16px] -mt-[8px] bg-white px-[16px] pb-[6px] pt-[8px] md:hidden"><span aria-hidden className="mx-auto mb-[8px] block h-[5px] w-[42px] rounded-full bg-[#e9d9e8]" /><div className="flex items-center gap-[10px]"><button type="button" aria-label="Mijozni tahrirlash" onClick={edit} className={cn(softButton, "size-[40px] shrink-0 px-0")}><Pencil className="size-[18px]" /></button><h2 className="flex-1 text-center text-[18px] font-bold tracking-[-0.03em]">Mijoz ma&apos;lumotlari</h2><button type="button" aria-label="Yopish" onClick={back} className="grid size-[40px] shrink-0 place-items-center rounded-full bg-[#f6eef5]"><X className="size-[20px]" /></button></div></div>
      <div className="flex items-start gap-[14px]">
        <Face name={client.name} size={64} />
        <div className="min-w-0 flex-1 pt-[2px]">
          <b className="block truncate text-[20px] font-bold leading-[1.3] tracking-[-0.035em]">{client.name}</b>
          <div className="mt-[6px] flex flex-wrap items-center gap-x-[10px] gap-y-1 text-[14px] text-[#5b5f7e]"><Segment level={client.segment} /><span>{since}dan beri mijoz</span></div>
        </div>
        <button type="button" aria-label="Yopish" onClick={close} className="grid size-[36px] shrink-0 place-items-center rounded-full hover:bg-[#fbe9f8] max-md:hidden"><X className="size-[20px]" /></button>
      </div>
      <div className="divide-y divide-[#f6e8f4] rounded-[14px] border border-[#f3e2f1] text-[15.5px]">
        <div className="flex items-center gap-[12px] px-[14px] py-[10px]"><Phone className="size-[18px] shrink-0 text-[#a3208d]" /><a href={tel} className="flex-1 whitespace-nowrap font-medium">{client.phone}</a><a href={tel} aria-label="Qo'ng'iroq qilish" className={cn(round, "bg-[#fbe6f7] text-[#a3208d]")}><Phone className="size-[18px]" /></a><a href={messageLink("telegram", client.phone, `Assalomu alaykum, ${client.name.split(" ")[0]}!`)} target="_blank" rel="noopener" aria-label="Telegramda yozish" className={cn(round, "bg-[#e3f1fe] text-[#1d8fe0]")}><Send className="size-[18px]" /></a></div>
        {client.birthday ? <div className="flex items-center gap-[12px] px-[14px] py-[12px]"><Cake className="size-[18px] shrink-0 text-[#a3208d]" /><span className="flex-1">{shortDate(client.birthday)}, {client.birthday.slice(0, 4)}</span><span className="text-[14px] text-[#5b5f7e]">{age} yosh</span></div> : null}
      </div>
      <div className="grid grid-cols-3 rounded-[14px] bg-[#fdf1fb] py-[12px] text-center">
        {([[CalendarCheck, `${client.list.length} ta`, "yozilish"], [Coins, som(client.spent), "jami summa"], [Heart, `${client.came.length} ta`, "tashrif"]] as const).map(([Icon, value, label], index) => <div key={label} className={cn("px-[6px]", index > 0 && "border-l border-[#f1d9ec]")}><Icon className="mx-auto size-[21px] text-[#a3208d]" strokeWidth={1.7} /><b className="mt-[4px] block text-[16px] font-bold leading-[1.3] tracking-[-0.03em]">{value}</b><span className="text-[13px] text-[#5b5f7e]">{label}</span></div>)}
      </div>
      <div className="flex gap-[10px]">
        <button type="button" data-book onClick={write} className={cn(mainButton, "h-[46px] flex-1 px-3 text-[15.5px]")}><CalendarPlus className="size-[19px]" /> Yangi yozilish</button>
        <button type="button" data-edit onClick={edit} className={cn(softButton, "h-[46px] flex-1 px-3 text-[15.5px] max-md:hidden")}><Pencil className="size-[18px]" /> Tahrirlash</button>
        {remove ? <button type="button" aria-label="Mijozni o'chirish" onClick={() => { if (window.confirm(`${client.name} o'chirilsinmi?`)) remove(); }} className={cn(softButton, "size-[46px] shrink-0 px-0 text-[#b3142a]")}><Trash2 className="size-[18px]" /></button> : null}
      </div>
      <div role="group" aria-label="Bo'lim" className="grid grid-cols-4 gap-[4px] rounded-[12px] bg-[#f9eef7] p-[4px]">{TABS.map((one) => <button key={one} type="button" aria-pressed={tab === one} onClick={() => setTab(one)} className={cn("h-[36px] truncate rounded-[9px] px-[4px] text-[14px] font-medium tracking-[-0.02em]", tab === one ? "bg-white font-semibold text-[#9c1c86] shadow-[0_2px_8px_rgba(150,60,140,.12)]" : "text-[#4a4f73] hover:text-ink")}>{one}</button>)}</div>
      {tab === "Umumiy" ? (
        <>
          <section>
            {title("Keyingi yozilish")}
            {client.next ? (
              <button type="button" onClick={() => show(client.next!)} className="flex w-full items-center gap-[12px] rounded-[14px] border border-[#f3e2f1] p-[10px] text-left hover:bg-[#fef5fd]">
                <span className="grid w-[62px] shrink-0 rounded-[10px] bg-[#fbe6f7] py-[6px] text-center leading-[1.2] text-[#9c1c86]"><b className="text-[16px] font-bold">{client.next.time}</b><span className="text-[12.5px]">{dayName(client.next.date, today)}</span></span>
                <span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15.5px] font-semibold">{nameOf(client.next)}</b><span className="text-[13.5px] text-[#5b5f7e]">{client.next.price ? som(client.next.price) : "Narx belgilanmagan"}</span></span>
                <ChevronRight className="size-[18px] shrink-0" />
              </button>
            ) : <p className="rounded-[14px] border border-dashed border-[#efd6ec] px-[14px] py-[12px] text-[14.5px] text-muted">Hozircha yozilmagan</p>}
          </section>
          <section>{title("Sevimli xizmatlar")}<div className="flex flex-wrap gap-[8px]">{best.length ? best.map(([name, count]) => <span key={name} className="inline-flex h-[32px] items-center gap-[7px] rounded-full bg-[#fdeafa] px-[12px] text-[14px]"><Scissors className="size-[14px] text-[#a3208d]" />{name}<span className="text-[#9c1c86]">{count}×</span></span>) : <span className="text-[14.5px] text-muted">Birinchi tashrifdan keyin chiqadi</span>}</div></section>
          {notes}
          <section>{title("So'nggi tashriflar", client.came.length > 3 ? <button type="button" onClick={() => setTab("Yozilishlar")} className="flex items-center gap-1 text-[14px] font-medium text-[#a3208d]">Barchasi <ChevronRight className="size-4" /></button> : null)}{client.came.length ? past(client.came.slice(0, 3)) : <p className="text-[14.5px] text-muted">Hali tashrif yo&apos;q</p>}</section>
        </>
      ) : tab === "Yozilishlar" ? (client.list.length ? <div className="max-h-[560px] overflow-y-auto max-md:max-h-none">{past(client.list)}</div> : <p className="py-10 text-center text-[15px] text-muted">Yozilish yo&apos;q</p>) : tab === "Sarflar" ? (
        loved.size ? <ul className="divide-y divide-[#f6e8f4] rounded-[14px] border border-[#f3e2f1] px-[14px] text-[15px]">{[...loved].sort((a, b) => b[1] - a[1]).map(([name, count]) => <li key={name} className="flex min-h-[50px] items-center gap-3"><span className="min-w-0 flex-1 truncate">{name}</span><span className="text-[14px] text-muted">{count} marta</span><b className="w-[118px] text-right font-semibold">{som(client.came.reduce((sum, visit) => sum + visit.parts.reduce((all, part) => all + (part.name === name ? part.price : 0), 0), 0))}</b></li>)}<li className="flex min-h-[52px] items-center justify-between font-bold"><span>Jami</span><span className="text-[#9c1c86]">{som(client.spent)}</span></li></ul> : <p className="py-10 text-center text-[15px] text-muted">Hali sarf yo&apos;q</p>
      ) : notes}
    </aside>
  );
}
