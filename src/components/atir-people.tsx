"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Bolt, CalendarDays, ChevronDown, Coins, Crown, Download, Eye, FileText, Gem, Gift, Heart, MapPin, MoreHorizontal, Pencil, Percent, Phone, Plus, RefreshCw, Search, Send, ShoppingBag, ShoppingCart, Star, Tag, Trash2, UserPlus, Users, X,
} from "lucide-react";
import { downloadTable } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { goodsOf, type PersonCard } from "@/lib/atir";
import {
  Bottle, Card, Chips, dateText, Face, field, growth, Label, mainBtn, Modal, monthStart, fromCounter, orderHref, PageHead, Pager, Pill, SampleOffer, softBtn, somText, Stat, PhoneTop, stickyPhone, Title, TopRight, useAtirData, useGo, useNow, type AtirApp, type Person,
} from "./atir-kit";
import { StatusPill } from "./atir-orders";

const TAG_TONE: Record<string, Parameters<typeof Pill>[0]["tone"]> = { VIP: "gold", Doimiy: "purple", Faol: "green", Yangi: "blue", Erkak: "blue", Ayol: "pink", "Nish atirlar": "purple" };
export function Tags({ tags, max = 3 }: { tags: string[]; max?: number }) {
  return <div className="flex gap-[6px] overflow-hidden">{tags.slice(0, max).map((tag) => <Pill key={tag} tone={TAG_TONE[tag] ?? "gray"} className="h-[28px] px-[10px] text-[14px]">{tag === "VIP" ? <Crown className="size-[14px] text-[#f0a500]" fill="#f0b400" /> : null}{tag}</Pill>)}</div>;
}
const tg = (handle?: string) => (handle ? `https://t.me/${handle.replace(/^@/, "")}` : "");
const tgOf = (person: Person) => tg(person.card.tg) || `https://t.me/+${person.phone.replace(/\D/g, "")}`;

export function AtirPeople() {
  const params = useSearchParams();
  const app = useAtirData();
  const phone = params.get("mijoz");
  const person = phone ? app.people.find((one) => one.phone === phone) : undefined;
  if (phone) return person ? <Profile app={app} person={person} /> : <div className="grid min-h-[50vh] place-items-center text-[17px]"><span>Mijoz topilmadi.<Link href="/kabinet/mijozlar" className="mt-3 block font-semibold text-[#6b2190]">Mijozlarga qaytish</Link></span></div>;
  return <People app={app} />;
}

type Tab = "all" | "Doimiy" | "Yangi" | "VIP";
function People({ app }: { app: AtirApp }) {
  const site = useSite();
  const go = useGo();
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [since, setSince] = useState("");
  const [pick, setPick] = useState("");
  const [closed, setClosed] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [marked, setMarked] = useState<string[]>([]);
  const [adding, setAdding] = useState(false);
  const [page, setPage] = useState(1);
  const all = app.people;
  const now = useNow();
  const reset = <T,>(set: (value: T) => void) => (value: T) => { set(value); setPage(1); };
  const month = monthStart();
  const lastMonth = monthStart(1);
  const before = all.filter((one) => one.firstAt && one.firstAt < month).length;
  const active = all.filter((one) => one.lastAt >= monthStart(1));
  const activeBefore = all.filter((one) => one.lastAt >= monthStart(2) && one.lastAt < month).length;
  const again = all.filter((one) => one.orders > 1).length;
  const againBefore = all.filter((one) => one.list.filter((order) => (order.at ?? "") < month).length > 1).length;
  const paid = app.orders.filter((order) => order.status !== "bekor");
  const average = paid.length ? paid.reduce((sum, order) => sum + order.total, 0) / paid.length : 0;
  const tags = [...new Set(all.flatMap((one) => one.tags))].sort();
  const has = (one: Person, name: string) => one.tags.includes(name);
  const rows = all.filter((one) => (tab === "all" || has(one, tab)) && (!tag || has(one, tag)) && (!since || (one.lastAt || one.firstAt) >= since) && `${one.name} ${one.phone.replace(/\s/g, "")} ${one.phone}`.toLowerCase().includes(query.trim().toLowerCase()));
  const size = 8;
  const shown = rows.slice((page - 1) * size, page * size);
  const current = closed ? undefined : all.find((one) => one.phone === pick) ?? shown[0];
  const excel = () => downloadTable("mijozlar.csv", [["Ism", "Telefon", "Buyurtmalar", "Jami xarajat", "Oxirgi xarid", "Teglar", "Telegram"], ...rows.filter((one) => !marked.length || marked.includes(one.phone)).map((one) => [one.name, one.phone, one.orders, one.spent, dateText(one.lastAt), one.tags.join(", "), one.card.tg ? `@${one.card.tg}` : ""])]);
  return (
    <div className="space-y-[16px] max-md:space-y-[12px] max-md:pb-[64px]">
      <PageHead icon={Users} title="Mijozlar" sub={`${site.name} mijozlar bazasi. Mijozlar bilan aloqani saqlang va ularning sodiqligini oshiring.`} />
      {!all.length ? <SampleOffer text="Hali mijoz yo'q. Saytdan birinchi buyurtma kelgach, mijoz shu yerda o'zi paydo bo'ladi. Panelni namunada ko'ring." /> : null}
      <div className={cn("grid items-start gap-[18px]", current ? "grid-cols-[minmax(0,1fr)_400px] max-xl:grid-cols-1" : "grid-cols-1")}>
        <div className="@container min-w-0 space-y-[14px]">
          <div className="grid grid-cols-4 gap-[12px] @max-[860px]:grid-cols-2 max-md:grid-cols-2 max-md:gap-[10px]">
            <Stat icon={Users} label="Jami mijozlar" value={all.length.toLocaleString("ru-RU")} grow={growth(all.length, before)} />
            <Stat icon={Bolt} label="Faol mijozlar" value={active.length.toLocaleString("ru-RU")} grow={growth(active.length, activeBefore)} />
            <Stat icon={ShoppingBag} label="Qayta xarid qilganlar" value={again.toLocaleString("ru-RU")} grow={growth(again, againBefore)} />
            <Stat icon={Coins} label="O'rtacha chek" value={somText(average)} />
          </div>
          <div className="flex flex-wrap items-center gap-[10px]">
            <Chips label="Mijozlar guruhi" value={tab} set={reset(setTab)} className="mr-auto max-md:w-full" items={[["all", `Hammasi (${all.length})`], ["Doimiy", `Doimiy (${all.filter((one) => has(one, "Doimiy")).length})`, Star], ["Yangi", `Yangi (${all.filter((one) => has(one, "Yangi")).length})`, UserPlus], ["VIP", `VIP (${all.filter((one) => has(one, "VIP")).length})`, Crown]]} />
            <button type="button" onClick={() => setAdding(true)} className={cn(mainBtn, "h-[48px] px-[24px] text-[17px] max-md:hidden")}><Plus className="size-[21px]" />Yangi mijoz</button>
          </div>
          <div className="flex gap-[10px]">
            <label className="relative flex h-[48px] min-w-0 flex-1 items-center"><Search className="pointer-events-none absolute left-[16px] size-[21px]" /><input type="search" aria-label="Qidirish" value={query} onChange={(event) => reset(setQuery)(event.target.value)} placeholder="Mijoz ismi yoki telefon raqamini qidirish..." className="h-full w-full rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-3 text-[15.5px] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" /></label>
            <Pick icon={Tag} label="Teg bo'yicha" value={tag} set={reset(setTag)} items={[["", "Barcha teglar"], ...tags.map((one) => [one, one] as [string, string])]} />
            <Pick icon={CalendarDays} label="Davr" value={since} set={reset(setSince)} items={[["", "Barcha davr"], [monthStart(), "Shu oy xarid qilgan"], [lastMonth, "So'nggi 2 oy"], [new Date(now - 7 * 86_400_000).toISOString(), "So'nggi 7 kun"]]} />
          </div>
          {marked.length ? (
            <div className="flex flex-wrap items-center gap-[10px] rounded-[14px] bg-[#f4ecfb] px-[14px] py-[10px] text-[15px]">
              <b className="mr-auto">{marked.length} ta mijoz tanlandi</b>
              <button type="button" onClick={() => { for (const phone of marked) { const one = all.find((person) => person.phone === phone); if (one && !one.tags.includes("VIP")) app.notePerson(phone, { tags: [...one.tags, "VIP"] }); } app.toast("success", "VIP tegi qo'shildi"); setMarked([]); }} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Crown className="size-4" />VIP qilish</button>
              <button type="button" onClick={excel} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Download className="size-4" />Excel</button>
              <button type="button" aria-label="Tanlovni bekor qilish" onClick={() => setMarked([])} className="grid size-[34px] place-items-center rounded-full hover:bg-white"><X className="size-[18px]" /></button>
            </div>
          ) : null}
          <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
            <div className="grid grid-cols-[34px_minmax(170px,1.4fr)_150px_88px_140px_104px_minmax(120px,1fr)_38px] @max-[980px]:@min-[600px]:grid-cols-[34px_minmax(150px,1.4fr)_150px_96px_130px_38px] items-center gap-x-[8px] border-b border-[#f3edf8] px-[12px] py-[12px] text-[14.5px] font-semibold max-md:hidden">
              <input type="checkbox" aria-label="Hammasini tanlash" checked={Boolean(shown.length) && shown.every((one) => marked.includes(one.phone))} onChange={(event) => setMarked(event.target.checked ? [...new Set([...marked, ...shown.map((one) => one.phone)])] : [])} className="size-[20px] accent-[#6b2190]" />
              <span className="pl-[50px]">Mijoz</span><span>Telefon raqami</span><span>Buyurtmalar</span><span>Jami xarajat</span><span className="@max-[980px]:hidden">Oxirgi tashrif</span><span className="@max-[980px]:hidden">Teglar</span><span />
            </div>
            {shown.map((one) => (
              <div key={one.phone} onClick={() => { if (window.matchMedia("(max-width: 767px)").matches) { go({ mijoz: one.phone }); return; } setPick(one.phone); setClosed(false); setSheet(true); }} className={cn("grid cursor-pointer grid-cols-[34px_minmax(170px,1.4fr)_150px_88px_140px_104px_minmax(120px,1fr)_38px] @max-[980px]:@min-[600px]:grid-cols-[34px_minmax(150px,1.4fr)_150px_96px_130px_38px] items-center gap-x-[8px] border-b border-[#f6f1fa] px-[12px] py-[8px] last:border-0 max-md:mb-[10px] max-md:grid-cols-[minmax(0,1fr)_auto_20px] max-md:gap-y-[2px] max-md:rounded-[18px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:p-[12px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]", current?.phone === one.phone ? "bg-[#f6edfc]" : "hover:bg-[#fcf9fe]")}>
                <input type="checkbox" aria-label={`${one.name}ni tanlash`} checked={marked.includes(one.phone)} onClick={(event) => event.stopPropagation()} onChange={(event) => setMarked(event.target.checked ? [...marked, one.phone] : marked.filter((phone) => phone !== one.phone))} className="size-[20px] accent-[#6b2190] max-md:hidden" />
                <div className="flex min-w-0 items-center gap-[12px] max-md:row-span-2"><span className="max-md:hidden"><Face name={one.name} photo={one.card.photo} size={40} /></span><span className="md:hidden"><Face name={one.name} photo={one.card.photo} size={58} /></span><span className="min-w-0 leading-[1.25]"><b className="block truncate text-[15.5px] font-semibold max-md:text-[17px]">{one.name}</b><span className="text-[14px] text-[#4f4860] max-md:hidden">{one.kind}</span><span className="flex items-center gap-[6px] text-[14px] md:hidden"><Phone className="size-[14px]" />{one.phone}</span><span className="flex items-center gap-[6px] text-[14px] text-[#4f4860] md:hidden"><MapPin className="size-[14px]" />{(one.card.address || one.address || "Toshkent").split(",")[0].replace(/ shahri$/, "")}</span></span></div>
                <span className="flex items-center gap-[7px] whitespace-nowrap text-[14.5px] max-md:hidden"><Phone className="size-[15px]" />{one.phone}</span>
                <b className="text-[15.5px] font-semibold max-md:hidden">{one.orders} ta</b>
                <b className="whitespace-nowrap text-[15.5px] font-semibold max-md:hidden">{somText(one.spent)}</b>
                <span className="text-[14.5px] text-[#3d3650] max-md:hidden @max-[980px]:hidden">{dateText(one.lastAt || one.firstAt)}</span>
                <span className="max-md:hidden @max-[980px]:hidden"><Tags tags={one.tags} max={2} /></span><span className="col-start-2 row-start-1 self-start md:hidden"><Tags tags={one.tags} max={1} /></span>
                <ChevronDown className="size-[20px] -rotate-90 md:hidden max-md:col-start-3 max-md:row-span-2 max-md:row-start-1" />
                <Link href={`/kabinet/mijozlar?mijoz=${encodeURIComponent(one.phone)}`} onClick={(event) => event.stopPropagation()} aria-label={`${one.name} profili`} className={cn(softBtn, "size-[36px] rounded-[10px] px-0 max-md:hidden")}><MoreHorizontal className="size-[19px]" /></Link>
              </div>
            ))}
            {!shown.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">{all.length ? "Bu bo'yicha mijoz topilmadi." : "Hali mijoz yo'q."}</p> : null}
            <Pager page={page} pages={Math.max(1, Math.ceil(rows.length / size))} set={setPage} total={<>Jami: <b>{rows.length.toLocaleString("ru-RU")}</b> ta mijoz</>} />
          </Card>
        </div>
        {current ? (
          <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-[60] max-xl:overflow-y-auto max-xl:bg-[#2a1238]/45 max-xl:p-4 max-md:bg-[#fbf8fd] max-md:p-0", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}>
            <Side app={app} person={current} close={() => { setClosed(true); setSheet(false); }} back={() => setSheet(false)} open={() => go({ mijoz: current.phone })} />
          </div>
        ) : null}
      </div>
      <button type="button" onClick={() => setAdding(true)} className={cn(mainBtn, stickyPhone, "h-[54px] text-[18px] md:hidden")}><Plus className="size-[22px]" />Yangi mijoz qo&apos;shish</button>
      {adding ? <PersonForm app={app} close={() => setAdding(false)} /> : null}
    </div>
  );
}

function Pick({ icon: Icon, label, value, set, items }: { icon: typeof Tag; label: string; value: string; set: (value: string) => void; items: [string, string][] }) {
  return (
    <label className="relative flex h-[48px] w-[188px] shrink-0 items-center max-md:hidden">
      <Icon className="pointer-events-none absolute left-[15px] size-[20px]" strokeWidth={1.7} />
      <select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className="h-full w-full appearance-none rounded-[13px] border border-[#ebe2f3] bg-white pl-[46px] pr-[36px] text-[15.5px] outline-none">{items.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-[13px] size-[19px]" />
    </label>
  );
}

function Notes({ app, person, edit }: { app: AtirApp; person: Person; edit?: boolean }) {
  const [text, setText] = useState<string | null>(edit ? "" : null);
  const [change, setChange] = useState("");
  const notes = person.card.notes ?? [];
  const save = () => {
    const value = (text ?? "").trim();
    if (!value) return setText(null);
    app.notePerson(person.phone, { notes: change ? notes.map((note) => (note.id === change ? { ...note, text: value } : note)) : [{ id: `n${Date.now()}`, text: value, at: new Date().toISOString() }, ...notes] });
    setText(null); setChange("");
  };
  return (
    <div className="space-y-[10px]">
      {notes.map((note) => (
        <div key={note.id} className="rounded-[14px] border border-[#f0e8f6] p-[14px]">
          <div className="flex gap-[12px]"><FileText className="mt-[2px] size-[20px] shrink-0" /><p className="flex-1 whitespace-pre-line text-[15px] leading-[1.45]">{note.text}</p></div>
          <div className="mt-[8px] flex items-center gap-[10px] pl-[32px] text-[13.5px] text-[#5f5870]"><span className="flex-1">{dateText(note.at)}</span><button type="button" aria-label="Tahrirlash" onClick={() => { setChange(note.id); setText(note.text); }}><Pencil className="size-[18px]" /></button><button type="button" aria-label="O'chirish" onClick={() => app.notePerson(person.phone, { notes: notes.filter((one) => one.id !== note.id) })} className="text-[#d3203f]"><Trash2 className="size-[18px]" /></button></div>
        </div>
      ))}
      {text !== null ? (
        <div className="space-y-[8px]"><textarea autoFocus aria-label="Eslatma" value={text} onChange={(event) => setText(event.target.value.slice(0, 500))} rows={3} placeholder="Masalan: yoqtirgan hidi, tug'ilgan kuni..." className="w-full rounded-[12px] border border-[#e6ddef] p-[12px] text-[15px] outline-none focus:border-[#8a3db0]" /><div className="flex justify-end gap-2"><button type="button" onClick={() => { setText(null); setChange(""); }} className={cn(softBtn, "h-[40px] px-[14px]")}>Bekor</button><button type="button" onClick={save} className={cn(mainBtn, "h-[40px] px-[16px]")}>Saqlash</button></div></div>
      ) : !notes.length ? <p className="text-[14.5px] text-[#7d7590]">Hali eslatma yo&apos;q.</p> : null}
      {text === null ? <span className="hidden" /> : null}
      {text === null ? <button type="button" onClick={() => setText("")} className={cn(softBtn, "h-[48px] w-full text-[16px] font-medium")}><FileText className="size-[20px]" />Eslatma qo&apos;shish</button> : null}
    </div>
  );
}

/** The right side of the customer list. */
function Side({ app, person, close, back, open }: { app: AtirApp; person: Person; close: () => void; back: () => void; open: () => void }) {
  const [editing, setEditing] = useState(false);
  return (
    <Card className="mx-auto w-full max-w-[460px] space-y-[14px] p-[16px] max-xl:mt-[40px] max-md:mt-0 max-md:min-h-full max-md:max-w-none max-md:rounded-none max-md:border-0 max-md:px-[14px]">
      <div className="flex items-center gap-[10px] md:hidden"><button type="button" aria-label="Orqaga" onClick={back} className={cn(softBtn, "size-[48px] px-0")}><ArrowLeft className="size-[22px]" /></button><h2 className="flex-1 text-center text-[20px] font-bold">Mijoz ma&apos;lumotlari</h2><button type="button" aria-label="Tahrirlash" onClick={() => setEditing(true)} className={cn(softBtn, "size-[48px] px-0")}><Pencil className="size-[20px]" /></button></div>
      <div className="flex items-start gap-[14px]">
        <Face name={person.name} photo={person.card.photo} size={64} />
        <div className="min-w-0 flex-1 pt-[4px]"><button type="button" onClick={open} className="block max-w-full truncate text-left text-[22px] font-bold tracking-[-0.03em] hover:text-[#6b2190]">{person.name}</button><span className="text-[15px] text-[#4f4860]">{person.kind.replace(" mijoz", " mijoz")}{person.card.age ? ` • ${person.card.age} yosh` : ""}</span></div>
        {person.vip ? <Pill tone="gold" className="h-[32px] px-[12px] text-[15px]"><Crown className="size-[16px]" fill="#f0b400" />VIP</Pill> : null}
        <button type="button" aria-label="Yopish" onClick={close} className="grid size-[32px] shrink-0 place-items-center rounded-full hover:bg-[#f6f0fb] max-md:hidden"><X className="size-[20px]" /></button>
      </div>
      <div className="space-y-[10px] text-[16px]">
        <div className="flex items-center gap-[12px]"><Phone className="size-[19px] shrink-0" /><span className="flex-1">{person.phone}</span><a href={`tel:${person.phone.replace(/\s/g, "")}`} aria-label="Qo'ng'iroq qilish" className="grid size-[42px] place-items-center rounded-full bg-[#f4ecfb] text-[#6b2190]"><Phone className="size-[19px]" /></a><a href={tgOf(person)} target="_blank" rel="noreferrer" aria-label="Telegramda yozish" className="grid size-[42px] place-items-center rounded-full bg-[#e3f1fe] text-[#1d8fe0]"><Send className="size-[19px]" /></a></div>
        {person.card.tg ? <div className="flex items-center gap-[12px]"><Send className="size-[19px] shrink-0" />@{person.card.tg}</div> : null}
        <div className="flex items-start gap-[12px]"><MapPin className="mt-[2px] size-[19px] shrink-0" /><span className="flex-1 leading-[1.4]">{person.card.address || person.address || "Manzil yo'q"}</span><button type="button" aria-label="Ma'lumotlarni tahrirlash" onClick={() => setEditing(true)} className="max-md:hidden"><Pencil className="size-[20px]" /></button></div>
      </div>
      <div className="grid grid-cols-3 rounded-[14px] bg-[#f6eefc] py-[12px] text-center">
        {[[ShoppingBag, `${person.orders} ta`, "buyurtma"], [Coins, somText(person.spent), "jami xarajat"], [CalendarDays, dateText(person.lastAt), "oxirgi xarid"]].map(([Icon, value, label], index) => { const Glyph = Icon as typeof Coins; return <div key={index} className={cn("px-[4px]", index > 0 && "border-l border-[#e6d6f2]")}><Glyph className="mx-auto size-[22px] text-[#7a2a9b]" strokeWidth={1.6} /><b className="mt-[4px] block text-[15.5px] font-bold">{String(value)}</b><span className="text-[13.5px] text-[#5f5870]">{String(label)}</span></div>; })}
      </div>
      <div>
        <div className="flex items-center"><h3 className="flex-1 text-[19px] font-bold">Xaridlar tarixi</h3><button type="button" onClick={open} className="flex items-center gap-1 text-[14.5px] font-semibold text-[#6b2190]">Barchasini ko&apos;rish <ArrowRight className="size-[16px]" /></button></div>
        <div className="mt-[8px] space-y-[8px]">
          {person.list.slice(0, 3).map((order) => { const item = goodsOf(order)[0]; return item ? <Link key={order.id} href={orderHref(order)} className="flex items-center gap-[12px] text-[14.5px]"><Bottle src={item.image} size={44} /><span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate font-semibold">{item.name.replace(/ (EDP|EDT|Parfum|EDC).*$/, "")}</b><span className="text-[#4f4860]">{item.meta.replace(" • ", " ")}</span></span><span className="text-[#4f4860]">{dateText(order.at ?? "")}</span><b className="w-[108px] text-right font-semibold">{somText(order.total)}</b></Link> : null; })}
          {!person.list.length ? <p className="text-[14.5px] text-[#7d7590]">Hali xarid yo&apos;q.</p> : null}
        </div>
      </div>
      <div><h3 className="mb-[8px] text-[19px] font-bold">Eslatmalar</h3><Notes app={app} person={person} /></div>
      <a href={tgOf(person)} target="_blank" rel="noreferrer" className={cn(mainBtn, "h-[50px] w-full text-[17px]")}><Send className="size-[20px]" />Telegram orqali xabar yuborish</a>
      {editing ? <PersonForm app={app} person={person} close={() => setEditing(false)} /> : null}
    </Card>
  );
}

/** Adds a customer by hand, or changes what the owner knows about one. */
function PersonForm({ app, person, close }: { app: AtirApp; person?: Person; close: () => void }) {
  const [form, setForm] = useState({ name: person?.name ?? "", phone: person?.phone ?? "+998 ", tg: person?.card.tg ?? "", address: person?.card.address || person?.address || "", age: String(person?.card.age ?? ""), tags: person?.tags ?? ["Yangi"], photo: person?.card.photo ?? "" });
  const [error, setError] = useState("");
  const change = (patch: Partial<typeof form>) => setForm((old) => ({ ...old, ...patch }));
  const phone = form.phone.replace(/\D/g, "");
  const nice = phone.length === 12 ? `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 10)} ${phone.slice(10)}` : form.phone.trim();
  const save = () => {
    if (!form.name.trim()) return setError("Ismini yozing");
    if (!person && phone.length !== 12) return setError("Telefon raqamini to'liq yozing: +998 90 123 45 67");
    if (!person && app.people.some((one) => one.phone === nice)) return setError("Bu raqamli mijoz bor");
    const card: PersonCard = { name: form.name.trim(), tg: form.tg.replace(/^@/, "").trim(), address: form.address.trim(), age: Number(form.age) || undefined, tags: form.tags, photo: form.photo || undefined, ...(person ? {} : { added: new Date().toISOString() }) };
    app.notePerson(person?.phone ?? nice, card);
    app.toast("success", person ? "Mijoz ma'lumotlari saqlandi" : "Mijoz qo'shildi");
    close();
  };
  return (
    <Modal label={person ? "Mijozni tahrirlash" : "Yangi mijoz"} close={close}>
      <div className="space-y-[14px] p-[22px]">
        <div className="flex items-center gap-[14px]"><Face name={form.name || "?"} photo={form.photo} size={64} /><label className={cn(softBtn, "h-[42px] cursor-pointer px-[14px] text-[14.5px]")}>Rasm yuklash<input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (file) change({ photo: await shrinkImage(file, 240) }); event.target.value = ""; }} /></label>{form.photo ? <button type="button" onClick={() => change({ photo: "" })} className="text-[14px] text-[#d3203f]">O&apos;chirish</button> : null}</div>
        <Label text="Ism familiya" must><input className={field} value={form.name} onChange={(event) => change({ name: event.target.value })} placeholder="Masalan: Dilnoza Karimova" /></Label>
        <Label text="Telefon raqami" must><input className={cn(field, person && "bg-[#f8f5fb]")} inputMode="tel" value={form.phone} disabled={Boolean(person)} onChange={(event) => change({ phone: event.target.value })} /></Label>
        <div className="grid grid-cols-[1fr_110px] gap-[12px]"><Label text="Telegram"><input className={field} value={form.tg} onChange={(event) => change({ tg: event.target.value })} placeholder="@username" /></Label><Label text="Yoshi"><input className={field} inputMode="numeric" value={form.age} onChange={(event) => change({ age: event.target.value.replace(/\D/g, "").slice(0, 3) })} /></Label></div>
        <Label text="Manzil"><input className={field} value={form.address} onChange={(event) => change({ address: event.target.value })} placeholder="Shahar, tuman, ko'cha" /></Label>
        <div><span className="mb-[6px] block text-[14.5px] font-semibold">Teglar</span><div className="flex flex-wrap gap-[8px]">{["VIP", "Doimiy", "Yangi", "Faol", "Erkak", "Ayol", "Nish atirlar"].map((tag) => { const on = form.tags.includes(tag); return <button key={tag} type="button" aria-pressed={on} onClick={() => change({ tags: on ? form.tags.filter((one) => one !== tag) : [...form.tags, tag] })} className={cn("h-[36px] rounded-full border px-[14px] text-[14.5px]", on ? "border-[#8a3db0] bg-[#f4ecfb] font-semibold text-[#6b2190]" : "border-[#ebe2f3]")}>{tag}</button>; })}</div></div>
        {error ? <p role="alert" className="text-[14.5px] text-[#d3203f]">{error}</p> : null}
        <div className="flex justify-end gap-[10px] pt-[4px]"><button type="button" onClick={close} className={cn(softBtn, "h-[48px] px-[20px]")}>Bekor qilish</button><button type="button" onClick={save} className={cn(mainBtn, "h-[48px] px-[24px]")}>{person ? "Saqlash" : "Qo'shish"}</button></div>
      </div>
    </Modal>
  );
}

type Part = "tarix" | "sevimli" | "manzil";
/** One customer on their own page. */
function Profile({ app, person }: { app: AtirApp; person: Person }) {
  const site = useSite();
  const [part, setPart] = useState<Part>("tarix");
  const [editing, setEditing] = useState(false);
  const [tagText, setTagText] = useState<string | null>(null);
  const [off, setOff] = useState<string | null>(null);
  const [memo, setMemo] = useState<string | null>(null);
  const paid = person.list.filter((order) => order.status !== "bekor");
  const month = monthStart();
  const spentNow = paid.filter((order) => (order.at ?? "") >= month).reduce((sum, order) => sum + order.total, 0);
  const spentBefore = paid.filter((order) => (order.at ?? "") < month).reduce((sum, order) => sum + order.total, 0);
  const countBefore = person.list.filter((order) => (order.at ?? "") < month).length;
  const favourites = (() => {
    const map = new Map<string, { qty: number; image: string; meta: string; sum: number }>();
    for (const order of paid) for (const item of goodsOf(order)) { const old = map.get(item.name) ?? { qty: 0, image: item.image, meta: item.meta, sum: 0 }; map.set(item.name, { ...old, qty: old.qty + item.qty, sum: old.sum + item.price * item.qty }); }
    return [...map].sort((a, b) => b[1].qty - a[1].qty);
  })();
  const addresses = [...new Set([person.card.address, ...person.list.map((order) => order.address)].filter(Boolean))] as string[];
  const memoText = (person.card.notes ?? []).map((note) => note.text).join("\n");
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PhoneTop title={person.name} back="/kabinet/mijozlar"><button type="button" aria-label="Tahrirlash" onClick={() => setEditing(true)} className="grid size-[48px] place-items-center rounded-[14px] bg-white shadow-[0_4px_14px_rgba(90,40,130,.08)]"><MoreHorizontal className="size-[22px]" /></button></PhoneTop>
      <div className="flex items-center justify-between max-md:hidden"><Link href="/kabinet/mijozlar" className={cn(softBtn, "h-[46px] px-[16px] text-[16px] font-medium")}><ArrowLeft className="size-[20px]" />Mijozlarga qaytish</Link><TopRight /></div>
      <section className="relative flex min-h-[176px] flex-wrap items-center gap-x-[22px] gap-y-[14px] overflow-hidden rounded-[22px] max-md:min-h-0 max-md:flex-nowrap max-md:gap-x-[12px] max-md:px-[12px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_55%,#6a2378)] px-[16px] py-[16px] text-white shadow-[0_14px_34px_rgba(60,15,80,.22)]">
        <span className="shrink-0 rounded-full border-[4px] border-white/90 max-md:border-[3px]"><span className="max-md:hidden"><Face name={person.name} photo={person.card.photo} size={130} /></span><span className="md:hidden"><Face name={person.name} photo={person.card.photo} size={84} /></span></span>
        <div className="relative z-10 min-w-0 space-y-[10px] max-md:space-y-[4px]">
          <div className="flex flex-wrap items-center gap-[14px]"><h1 className="text-[36px] font-bold tracking-[-0.03em] max-md:text-[20px]">{person.name}</h1>{person.vip ? <span className="inline-flex h-[38px] items-center gap-[8px] rounded-[12px] bg-[#7b2f9e] px-[16px] text-[18px] font-medium max-md:h-[26px] max-md:px-[8px] max-md:text-[12.5px]"><Crown className="size-[21px] text-[#ffc642]" fill="#ffc642" />VIP mijoz</span> : <span className="rounded-[12px] bg-white/15 px-[14px] py-[6px] text-[16px]">{person.kind}</span>}</div>
          <div className="flex flex-wrap gap-x-[34px] gap-y-[4px] text-[20px] max-md:flex-col max-md:text-[14.5px]"><span className="flex items-center gap-[10px]"><Phone className="size-[22px]" />{person.phone}</span>{person.card.tg ? <span className="flex items-center gap-[10px]"><Send className="size-[22px]" />@{person.card.tg}</span> : null}</div>
          <div className="flex items-center gap-[10px] text-[20px] max-md:text-[14.5px]"><MapPin className="size-[22px] max-md:size-[17px]" />{(person.card.address || person.address || "Manzil yo'q").split(",")[0]}</div>
        </div>
        <div className="z-10 grid w-[222px] gap-[10px] border-white/25 pl-[30px] md:ml-auto md:border-l max-md:hidden">
          <a href={`tel:${person.phone.replace(/\s/g, "")}`} className={cn(btn2, "bg-white text-ink")}><Phone className="size-[19px]" />Qo&apos;ng&apos;iroq</a>
          <a href={tgOf(person)} target="_blank" rel="noreferrer" className={cn(btn2, "bg-[linear-gradient(90deg,#8a3db0,#6b2190)] text-white ring-1 ring-white/40")}><Send className="size-[19px]" />Telegramdan yozish</a>
          <button type="button" onClick={() => setEditing(true)} className={cn(btn2, "bg-white text-ink")}><Pencil className="size-[18px]" />Tahrirlash</button>
        </div>
        <img src="/design/atir/banner-marketing.jpg" alt="" className="h-[176px] w-[410px] object-cover object-[10%_50%] [mask-image:linear-gradient(to_right,transparent,#000_25%)] max-xl:hidden" />
        <img src="/design/atir/tarif-bleu.jpg" alt="" className="absolute bottom-0 right-0 h-full w-[38%] object-cover opacity-25 md:hidden" />
      </section>
      <div className="grid grid-cols-3 gap-[8px] md:hidden">
        <a href={`tel:${person.phone.replace(/\s/g, "")}`} className={cn(softBtn, "h-[44px] text-[14.5px] font-medium")}><Phone className="size-[18px]" />Qo&apos;ng&apos;iroq</a>
        <a href={tgOf(person)} target="_blank" rel="noreferrer" className={cn(softBtn, "h-[44px] text-[14.5px] font-medium")}><Send className="size-[18px]" />Telegram</a>
        <button type="button" onClick={() => setEditing(true)} className={cn(softBtn, "h-[44px] text-[14.5px] font-medium")}><Pencil className="size-[17px]" />Tahrirlash</button>
      </div>
      <div className="grid grid-cols-[1fr_1.18fr_1.08fr_1.05fr] gap-[14px] max-md:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={ShoppingBag} label="Jami buyurtmalar" value={`${person.orders} ta`} grow={growth(person.orders, countBefore)} />
        <Stat icon={Coins} label="Jami xarajat" value={somText(person.spent)} grow={growth(spentNow + spentBefore, spentBefore)} />
        <Stat icon={Tag} label="O'rtacha chek" value={somText(paid.length ? person.spent / paid.length : 0)} />
        <Stat icon={CalendarDays} label="Oxirgi xarid" value={dateText(person.lastAt)} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_540px] items-start gap-[18px] min-[1280px]:max-[1600px]:grid-cols-[minmax(0,1fr)_430px] max-xl:grid-cols-1">
        <div className="min-w-0 space-y-[14px]">
          <div className="grid grid-cols-3 gap-[10px]">
            {([["tarix", "Buyurtmalar tarixi", ShoppingCart, "Buyurtmalar"], ["sevimli", "Sevimli atirlar", Heart, "Sevimli"], ["manzil", "Manzillar", MapPin, "Manzil"]] as const).map(([key, text, Icon, brief]) => <button key={key} type="button" aria-pressed={part === key} onClick={() => setPart(key)} className={cn("flex h-[50px] items-center justify-center gap-[12px] rounded-[13px] border text-[18px] font-medium max-md:h-[44px] max-md:gap-[6px] max-md:text-[14px]", part === key ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "border-[#eee5f5] bg-white")}><Icon className="size-[23px] max-md:size-[18px]" strokeWidth={1.7} /><span className="max-md:hidden">{text}</span><span className="md:hidden">{brief}</span></button>)}
          </div>
          <Card className="p-[16px]">
            {part === "tarix" ? (
              <>
                <Title icon={ShoppingCart} title="Buyurtmalar tarixi" sub="Mijozning barcha avvalgi buyurtmalari." />
                <div className="mt-[12px] grid grid-cols-[86px_100px_minmax(0,1fr)_120px_128px_56px] items-center gap-x-[10px] rounded-[10px] bg-[#f8f3fc] px-[12px] py-[9px] text-[15px] font-semibold max-md:hidden"><span>№</span><span>Sana</span><span>Mahsulotlar</span><span>Jami summa</span><span>Holat</span><span>Amallar</span></div>
                {person.list.map((order) => (
                  <div key={order.id} className="grid grid-cols-[86px_100px_minmax(0,1fr)_120px_128px_56px] items-center gap-x-[10px] border-b border-[#f3edf8] px-[12px] py-[10px] last:border-0 max-md:grid-cols-[1fr_auto] max-md:gap-y-1 max-md:px-0">
                    <Pill tone="purple" className="w-fit">#{order.number}</Pill>
                    <span className="text-[14.5px] leading-[1.3] max-md:text-right">{dateText(order.at ?? "")}<br />{order.at ? new Date(order.at).toTimeString().slice(0, 5) : ""}</span>
                    <div className="flex min-w-0 items-center gap-[10px]"><div className="flex shrink-0 -space-x-[10px]">{goodsOf(order).slice(0, 2).map((item, index) => <Bottle key={index} src={item.image} size={44} className="ring-2 ring-white" />)}</div><span className="min-w-0 text-[14.5px] leading-[1.3]">{goodsOf(order).map((item) => <span key={item.name} className="block truncate">{item.name}</span>)}</span></div>
                    <b className="whitespace-nowrap text-[16px] font-semibold">{somText(order.total)}</b>
                    {fromCounter(order.id) ? <Pill tone={order.status === "bekor" ? "gray" : "green"} className="h-[30px] px-[10px] text-[13.5px]">{order.status === "bekor" ? "Qaytarilgan" : "Do'konda"}</Pill> : <StatusPill status={order.status} className="h-[30px] px-[10px] text-[13.5px]" />}
                    <Link href={orderHref(order)} aria-label={`#${order.number} ni ochish`} className={cn(softBtn, "size-[42px] px-0 max-md:hidden")}><Eye className="size-[20px]" /></Link>
                  </div>
                ))}
                {!person.list.length ? <p className="py-8 text-center text-[15.5px] text-[#7d7590]">Hali buyurtma yo&apos;q.</p> : null}
              </>
            ) : part === "sevimli" ? (
              <>
                <Title icon={Heart} title="Sevimli atirlar" sub="Mijoz ko'p olgan atirlar — yangi taklif uchun qo'l keladi." />
                <div className="mt-[12px] grid grid-cols-2 gap-[10px] max-md:grid-cols-1">{favourites.map(([name, one]) => <div key={name} className="flex items-center gap-[12px] rounded-[14px] border border-[#f0e8f6] p-[10px]"><Bottle src={one.image} size={56} /><span className="min-w-0 flex-1"><b className="block truncate text-[15.5px] font-semibold">{name}</b><span className="text-[14px] text-[#4f4860]">{one.qty} marta • {somText(one.sum)}</span></span></div>)}</div>
                {!favourites.length ? <p className="py-8 text-center text-[15.5px] text-[#7d7590]">Hali xarid yo&apos;q.</p> : null}
              </>
            ) : (
              <>
                <Title icon={MapPin} title="Manzillar" sub="Buyurtmalarda yozilgan yetkazib berish manzillari." />
                <div className="mt-[12px] space-y-[8px]">{addresses.map((place) => <div key={place} className="flex items-center gap-[12px] rounded-[14px] border border-[#f0e8f6] p-[12px] text-[15.5px]"><MapPin className="size-[20px] shrink-0 text-[#7a2a9b]" /><span className="flex-1">{place}</span><a href={`https://yandex.uz/maps/?text=${encodeURIComponent(place)}`} target="_blank" rel="noreferrer" className="text-[14px] font-semibold text-[#6b2190]">Xaritada</a></div>)}</div>
                {!addresses.length ? <p className="py-8 text-center text-[15.5px] text-[#7d7590]">Manzil yo&apos;q.</p> : null}
              </>
            )}
          </Card>
        </div>
        <div className="space-y-[14px]">
          <Card className="p-[16px]">
            <Title icon={Tag} title="Mijoz teglari" sub="Mijozni toifalash va segmentlash." />
            <div className="mt-[12px] flex flex-wrap items-center gap-[10px]">
              {person.tags.map((tag) => <span key={tag} className="group inline-flex h-[40px] items-center gap-[8px] rounded-full bg-[#f4ecfb] px-[16px] text-[16px] font-medium">{tag === "VIP" ? <Crown className="size-[19px] text-[#e89a00]" /> : tag === "Doimiy" ? <RefreshCw className="size-[18px] text-[#7a2a9b]" /> : <Gem className="size-[18px] text-[#7a2a9b]" />}{tag}<button type="button" aria-label={`${tag} tegini olib tashlash`} onClick={() => app.notePerson(person.phone, { tags: person.tags.filter((one) => one !== tag) })} className="opacity-50 hover:opacity-100"><X className="size-[15px]" /></button></span>)}
              {tagText === null ? <button type="button" onClick={() => setTagText("")} className={cn(softBtn, "h-[40px] rounded-full px-[14px] text-[15px] font-medium")}><Plus className="size-[18px]" />Teg qo&apos;shish</button> : <form onSubmit={(event) => { event.preventDefault(); const value = tagText.trim(); if (value && !person.tags.includes(value)) app.notePerson(person.phone, { tags: [...person.tags, value] }); setTagText(null); }} className="flex gap-2"><input autoFocus aria-label="Yangi teg" list="atir-tags" value={tagText} onChange={(event) => setTagText(event.target.value.slice(0, 24))} className={cn(field, "h-[40px] w-[150px]")} /><datalist id="atir-tags">{["VIP", "Doimiy", "Nish atirlar", "Erkak", "Ayol", "Sovg'a oladi"].map((one) => <option key={one} value={one} />)}</datalist><button type="submit" className={cn(mainBtn, "h-[40px] px-[14px]")}>Qo&apos;shish</button></form>}
            </div>
          </Card>
          <Card className="p-[16px]">
            <Title icon={Gift} title="Shaxsiy imtiyoz" sub="Ushbu mijoz uchun maxsus chegirma." />
            <div className="mt-[12px] flex flex-wrap items-center gap-[12px]">
              <div className="flex min-w-0 flex-1 items-center gap-[14px] rounded-[14px] bg-[#f6eefc] px-[14px] py-[10px]"><Percent className="size-[30px] text-[#7a2a9b]" /><span className="flex-1"><b className="block text-[18px] font-semibold">Doimiy chegirma</b><span className="text-[14px] text-[#4f4860]">Barcha mahsulotlarga tadbiq etiladi.</span></span><b className="text-[34px] font-bold text-[#6b2190]">{person.card.discount ?? 0}%</b></div>
              {off === null ? <button type="button" onClick={() => setOff(String(person.card.discount ?? 10))} className={cn(softBtn, "h-[46px] px-[14px] text-[15.5px] font-medium")}><Pencil className="size-[18px]" />O&apos;zgartirish</button> : <form onSubmit={(event) => { event.preventDefault(); app.notePerson(person.phone, { discount: Math.min(50, Number(off) || 0) }); setOff(null); app.toast("success", "Chegirma saqlandi"); }} className="flex gap-2"><input autoFocus aria-label="Chegirma foizi" inputMode="numeric" value={off} onChange={(event) => setOff(event.target.value.replace(/\D/g, "").slice(0, 2))} className={cn(field, "w-[80px]")} /><button type="submit" className={cn(mainBtn, "h-[44px] px-[14px]")}>Saqlash</button></form>}
            </div>
            <p className="mt-[8px] text-[13px] text-[#7d7590]">Buyurtmani qabul qilganda shu chegirmani hisobga oling. Sodiqlik dasturi Pro tarifiga kiradi.</p>
          </Card>
          <Card className="p-[16px]">
            <Title icon={FileText} title="Menejer eslatmalari" sub="Mijoz bo'yicha ichki izohlar (faqat jamoa uchun)." />
            {memo === null ? (
              <div className="mt-[12px] flex gap-[12px] rounded-[14px] border border-[#f0e8f6] p-[14px]"><FileText className="mt-[2px] size-[22px] shrink-0" /><ul className="flex-1 list-disc space-y-[4px] pl-[18px] text-[15.5px] leading-[1.4]">{memoText ? memoText.split("\n").filter(Boolean).map((line, index) => <li key={index}>{line}</li>) : <li className="list-none text-[#7d7590] -ml-[18px]">Hali eslatma yo&apos;q.</li>}</ul><button type="button" aria-label="Eslatmani tahrirlash" onClick={() => setMemo(memoText)} className={cn(softBtn, "size-[40px] shrink-0 px-0")}><Pencil className="size-[18px]" /></button></div>
            ) : (
              <div className="mt-[12px] space-y-[8px]"><textarea autoFocus aria-label="Menejer eslatmasi" rows={4} value={memo} onChange={(event) => setMemo(event.target.value.slice(0, 800))} placeholder="Har bir fikr yangi qatorda" className="w-full rounded-[12px] border border-[#e6ddef] p-[12px] text-[15px] outline-none focus:border-[#8a3db0]" /><div className="flex justify-end gap-2"><button type="button" onClick={() => setMemo(null)} className={cn(softBtn, "h-[42px] px-[14px]")}>Bekor</button><button type="button" onClick={() => { app.notePerson(person.phone, { notes: memo.trim() ? [{ id: `n${Date.now()}`, text: memo.trim(), at: new Date().toISOString() }] : [] }); setMemo(null); app.toast("success", "Eslatma saqlandi"); }} className={cn(mainBtn, "h-[42px] px-[16px]")}>Saqlash</button></div></div>
            )}
          </Card>
        </div>
      </div>
      {editing ? <PersonForm app={app} person={person} close={() => setEditing(false)} /> : null}
      <span className="sr-only">{site.name}</span>
    </div>
  );
}
const btn2 = "inline-flex h-[42px] items-center justify-center gap-[10px] rounded-[11px] text-[16.5px] font-medium max-md:h-[40px] max-md:gap-[6px] max-md:text-[13px]";
