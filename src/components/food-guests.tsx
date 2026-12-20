"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MoreHorizontal, Check, ChevronLeft, ChevronRight, CircleDollarSign, Crown, Gift, LayoutGrid, ListOrdered, MapPin, Pencil, Phone, Plus, RefreshCw, Search, ShoppingBasket, ShoppingCart, Star, Tag, Trash2, Upload, UserPlus, Users, X, CalendarDays, ArrowLeft, Send, User,
} from "lucide-react";
import { Change, StatusChip, Tile, Card, FoodHead, Title } from "./food-admin";
import { Choice, Face, Field, Page, Toggle, box, digits, plainButton, redButton } from "./food-kit";
import { useImageOf } from "./food-orders";
import { useApp } from "@/lib/data/store";
import { useShopId } from "@/lib/sample-mode";
import { downloadTable, guestStore, type Guest } from "@/lib/device";
import { buyersOf, dayOf, timeOf } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order } from "@/lib/data/types";

const NEW: Guest = { name: "", phone: "", birthday: "", sex: "", address: "", note: "", level: "oddiy", bonus: 0, discount: 0, news: false, added: "" };
const PER = 8;
const DAY = 86_400_000;
const LEVELS = { oddiy: "Oddiy mijoz", vip: "VIP mijoz", xususiy: "Xususiy" } as const;

type Row = Guest & { list: Order[]; spent: number; active: boolean; fresh: boolean };

/** People from the orders, joined by phone with those the owner typed in. */
function useGuests(now: number) {
  const { orders, customers } = useApp();
  const activeSiteId = useShopId();
  const store = guestStore.use();
  const typed = store[activeSiteId] ?? [];
  const at = (order: Order) => (order.at ? new Date(order.at).getTime() : 0);
  const buyers = buyersOf(orders);
  const row = (guest: Guest): Row => {
    const list = orders.filter((order) => order.phone === guest.phone);
    const times = list.map(at).filter(Boolean);
    return { ...guest, list, spent: list.reduce((sum, order) => sum + (order.status === "bekor" ? 0 : order.total), 0), active: times.some((time) => now - time < 30 * DAY), fresh: times.length ? now - Math.min(...times) < 30 * DAY && list.length === 1 : false };
  };
  const rows = [
    ...buyers.map((buyer) => {
      const mine = typed.find((guest) => guest.phone === buyer.phone);
      return row({ ...NEW, phone: buyer.phone, ...mine, name: mine?.name || buyer.name, address: mine?.address || buyer.address, note: mine?.note ?? customers.find((item) => item.id === buyer.phone)?.note ?? "" });
    }),
    ...typed.filter((guest) => !buyers.some((buyer) => buyer.phone === guest.phone)).map(row),
  ];
  const save = (guest: Guest, old?: string) => guestStore.write({ ...guestStore.read(), [activeSiteId]: [guest, ...typed.filter((item) => item.phone !== guest.phone && item.phone !== old)] });
  const remove = (phone: string) => guestStore.write({ ...guestStore.read(), [activeSiteId]: typed.filter((item) => item.phone !== phone) });
  return { rows, save, remove };
}

/** "Bugun, 14:27", "Kecha, 18:03", "3 kun oldin". */
function ago(order: Order, now: number) {
  if (!order.at) return order.time;
  const day = (time: number) => Math.floor((time - new Date().getTimezoneOffset() * 60_000) / DAY);
  const gone = day(now) - day(new Date(order.at).getTime());
  const clock = new Date(order.at).toTimeString().slice(0, 5);
  return gone <= 0 ? `Bugun, ${clock}` : gone === 1 ? `Kecha, ${clock}` : gone < 31 ? `${gone} kun oldin` : dayOf(new Date(order.at));
}
/** Page numbers with gaps (0). */
const numbers = (at: number, pages: number) => Array.from({ length: pages }, (_, index) => index + 1).filter((one) => one === 1 || one === pages || Math.abs(one - at) < 3).flatMap((one, index, list) => (index && one - list[index - 1] > 1 ? [0, one] : [one]));

const plain = (row: Row): Guest => ({ name: row.name, phone: row.phone, birthday: row.birthday, sex: row.sex, address: row.address, note: row.note, level: row.level, bonus: row.bonus, discount: row.discount, news: row.news, added: row.added });

function Level({ row }: { row: Row }) {
  if (row.level !== "oddiy") return <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff1d0] px-2.5 py-1 text-[13px] font-semibold text-[#9a5b00]">{row.level === "vip" ? <><Crown className="size-3.5" fill="currentColor" /> VIP</> : <><Star className="size-3.5" fill="currentColor" /> Xususiy</>}</span>;
  const [text, tone, dot] = row.fresh ? ["Yangi", "bg-[#e3efff] text-[#1d5fd0]", "#2f7bf6"] : row.active ? ["Faol", "bg-[#dcf6e5] text-[#0b7431]", "#16a34a"] : [row.list.length ? "Uzoqlashgan" : "Buyurtmasiz", "bg-[#eeeff5] text-[#555a70]", "#8d92a8"];
  return <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-semibold", tone)}><span className="size-2 rounded-full" style={{ background: dot }} />{text}</span>;
}

export function FoodGuests() {
  const [now] = useState(() => Date.now());
  const { rows, save, remove } = useGuests(now);
  const { toast } = useApp();
  const [tab, setTab] = useState<"all" | "vip" | "active" | "fresh">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("last");
  const [span, setSpan] = useState("0");
  const [more, setMore] = useState("");
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  /** On a wide screen the owner can put the profile away, so the list takes the whole width. */
  const [closed, setClosed] = useState(false);
  const [form, setForm] = useState<{ guest: Guest; old?: string } | null>(null);
  const test = { all: () => true, vip: (row: Row) => row.level === "vip", active: (row: Row) => row.active, fresh: (row: Row) => row.fresh };
  const text = query.trim().toLowerCase();
  const number = text.replace(/\D/g, "");
  const shown = rows.filter((row) => test[tab](row) && (span === "0" || (row.list[0]?.at && now - new Date(row.list[0].at).getTime() < Number(span) * DAY)) && (!text || row.name.toLowerCase().includes(text) || (number.length > 2 && row.phone.replace(/\D/g, "").includes(number))));
  if (sort === "spent") shown.sort((a, b) => b.spent - a.spent);
  if (sort === "count") shown.sort((a, b) => b.list.length - a.list.length);
  const pages = Math.max(1, Math.ceil(shown.length / PER));
  const at = Math.min(page, pages);
  const visible = shown.slice((at - 1) * PER, at * PER);
  const current = rows.find((row) => row.phone === pick) ?? visible[0];
  const bought = rows.filter((row) => row.list.length);
  const again = bought.length ? Math.round((bought.filter((row) => row.list.length > 1).length / bought.length) * 100) : null;
  const older = rows.filter((row) => (row.list.length ? now - new Date(row.list.at(-1)!.at ?? now).getTime() : now - new Date(row.added || now).getTime()) > 7 * DAY);
  const tiles = [["Jami mijozlar", `${rows.length}`, Users, "red", rows.length, older.length], ["Faol mijozlar", `${rows.filter(test.active).length}`, ShoppingBasket, "orange", 0, 0], ["VIP mijozlar", `${rows.filter(test.vip).length}`, Star, "orange", 0, 0], ["Qayta buyurtma ulushi", again === null ? "—" : `${again}%`, RefreshCw, "green", 0, 0]] as const;
  const all = visible.length > 0 && visible.every((row) => picked.includes(row.phone));
  const exportRows = () => {
    const list = picked.length ? rows.filter((row) => picked.includes(row.phone)) : shown;
    downloadTable("mijozlar.csv", [["Ism", "Telefon", "Buyurtmalar", "Jami summa", "Status", "Manzil", "Bonus", "Izoh"], ...list.map((row) => [row.name, row.phone, row.list.length, row.spent, LEVELS[row.level], row.address, row.bonus, row.note])]);
  };
  const columns = "md:grid-cols-[20px_minmax(130px,1.4fr)_136px_98px_108px_84px_104px_46px] md:@max-[860px]:grid-cols-[20px_minmax(0,1.4fr)_136px_70px_112px_84px_46px] md:@max-[700px]:grid-cols-[20px_minmax(0,1.4fr)_70px_112px_84px_46px]";
  const open = Boolean(current) && !closed;
  const show = (phone: string) => { setPick(phone); setSheet(true); setClosed(false); };
  return (
    <Page>
      <FoodHead icon={Users} title="Mijozlar" sub="Mijozlar bazasini boshqaring, ularning xaridlari va sodiqlik darajasini kuzating." brief="Mijozlar bazasini boshqaring va sodiqlikni oshiring." />
      <div className="mt-[14px] grid grid-cols-2 gap-[10px] md:gap-[18px] xl:grid-cols-4">
        {tiles.map(([label, value, icon, tone, current, before]) => <Tile key={label} className="min-w-0" icon={icon} tone={tone} label={label} value={value} more={<Change now={current} before={before} title="Bir hafta oldingiga nisbatan" />} />)}
      </div>
      <div className={cn("mt-4 grid items-start gap-4", open && "xl:grid-cols-[minmax(0,1fr)_380px] min-[93.75rem]:grid-cols-[minmax(0,952fr)_minmax(0,404fr)]")}>
        <Card className="@container min-w-0 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
          <div className="side-scroll flex flex-wrap gap-x-1 gap-y-2 max-md:-mx-[14px] max-md:flex-nowrap max-md:gap-[9px] max-md:overflow-x-auto max-md:px-[14px] max-md:pb-[4px]">
            {([["all", "Barcha mijozlar", LayoutGrid], ["vip", "VIP mijozlar", Star], ["active", "Faol mijozlar", ShoppingBasket], ["fresh", "Yangi mijozlar", Users]] as const).map(([key, label, Icon]) => <button key={key} type="button" data-tab={key} aria-pressed={tab === key} onClick={() => { setTab(key); setPage(1); }} className={cn("flex h-[42px] items-center gap-[7px] whitespace-nowrap rounded-[12px] px-[11px] text-[15.5px] font-medium max-md:h-[40px] max-md:shrink-0 max-md:px-[13px]", key === "fresh" && "max-md:hidden", tab === key ? "bg-[linear-gradient(90deg,#c40909,#5c0202)] text-white" : "text-ink hover:bg-[#fff3ee] max-md:bg-white max-md:shadow-[0_2px_10px_rgba(70,40,90,.06)]")}><Icon className="size-[18px]" /><span className="max-md:hidden">{label}</span><span className="md:hidden">{label.replace(" mijozlar", "").replace("Barcha", "Barchasi")} ({rows.filter(key === "all" ? () => true : test[key]).length})</span></button>)}
            <span className="flex-1 max-md:hidden" />
            <button type="button" onClick={exportRows} className={cn(plainButton, "max-md:hidden h-[42px] gap-2 whitespace-nowrap px-[13px] text-[14.5px]")}><Upload className="size-[18px]" /> <span className="@max-[820px]:hidden">Eksport (Excel)</span></button>
            <button type="button" data-add onClick={() => setForm({ guest: NEW })} className={cn(redButton, "max-md:hidden ml-1 h-[42px] gap-2 whitespace-nowrap px-[13px] text-[14.5px]")}><Plus className="size-[18px]" /> Mijoz qo&apos;shish</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <label className={cn(box, "flex h-[44px] min-w-[210px] flex-1 items-center gap-2.5 max-md:h-[46px] max-md:basis-[calc(100%-58px)]")}><Search className="size-[18px] shrink-0 text-muted" /><input aria-label="Mijozni qidirish" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Mijozni qidirish (ism, telefon)..." className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
            <button type="button" aria-label="Excel uchun eksport" onClick={exportRows} className={cn(plainButton, "size-[46px] md:hidden")}><Upload className="size-[20px]" /></button>
            <Choice label="Saralash" value={sort} set={setSort} options={[["last", "Oxirgi buyurtma"], ["spent", "Ko'p xarid qilgan"], ["count", "Ko'p buyurtma"]]} className="w-[184px] max-md:hidden" />
            <Choice label="Davr" value={span} set={(value) => { setSpan(value); setPage(1); }} options={[["0", "Davr: barchasi"], ["7", "Davr: so'nggi 7 kun"], ["30", "Davr: so'nggi 30 kun"]]} className="w-[212px] max-md:hidden" />
          </div>
          <div className={cn("mt-4 hidden gap-3 border-y border-line/60 whitespace-nowrap px-2 py-3 text-[14px] font-medium text-ink md:grid", columns)}><input type="checkbox" aria-label="Hammasini tanlash" checked={all} onChange={() => setPicked(all ? picked.filter((phone) => !visible.some((row) => row.phone === phone)) : [...new Set([...picked, ...visible.map((row) => row.phone)])])} className="size-[18px] accent-[var(--food)]" /><span>Mijoz</span><span className="@max-[700px]:hidden">Telefon</span><span className="text-center @max-[860px]:truncate" title="Jami buyurtma"><span className="@max-[860px]:hidden">Jami buyurtma</span><span className="@min-[860px]:hidden">Buyurtma</span></span><span>Jami summa</span><span>Status</span><span className="@max-[860px]:hidden">Oxirgi buyurtma</span><span>Amallar</span></div>
          <div className="divide-y divide-line/50 max-md:mt-3 max-md:space-y-[9px] max-md:divide-y-0">
            {visible.map((row) => (
              <div key={row.phone} data-guest={row.name} className={cn("grid items-center gap-3 rounded-[11px] px-2 py-[6px] text-[15px] max-md:rounded-[14px] max-md:bg-white max-md:px-[12px] max-md:py-[10px] max-md:shadow-[0_2px_12px_rgba(70,40,90,.06)]", columns, current?.phone === row.phone && "bg-[linear-gradient(90deg,#ffe5e3,#ffeeed)] max-md:!bg-[linear-gradient(90deg,#ffe5e3,#ffeeed)]")}>
                <button type="button" onClick={() => show(row.phone)} className="flex min-w-0 items-center gap-[12px] text-left md:hidden"><Face name={row.name} size={46} /><span className="min-w-0 flex-1"><b className="block truncate text-[18px] font-semibold tracking-[-0.02em] text-ink">{row.name}</b><span className="block truncate text-[15.5px] text-body">{row.phone}</span></span><span className="shrink-0 text-right"><Level row={row} /><span className="mt-[3px] block text-[15px] text-body">{row.list.length} ta buyurtma</span></span><ChevronRight className="size-[18px] shrink-0 text-ink" /></button>
                <input type="checkbox" aria-label={`${row.name}ni tanlash`} checked={picked.includes(row.phone)} onChange={() => setPicked(picked.includes(row.phone) ? picked.filter((phone) => phone !== row.phone) : [...picked, row.phone])} className="size-[18px] accent-[var(--food)] max-md:hidden" />
                <button type="button" onClick={() => show(row.phone)} className="flex min-w-0 items-center gap-2.5 text-left max-md:hidden"><Face name={row.name} /><span className="min-w-0"><b className="block truncate font-semibold text-ink">{row.name}</b><span className="block truncate text-[14px] tracking-[-0.02em] text-body md:hidden">{row.phone}</span></span></button>
                <span className="whitespace-nowrap text-body max-md:hidden @max-[700px]:hidden">{row.phone}</span><b className="text-center font-semibold max-md:hidden">{row.list.length}</b><b className="truncate whitespace-nowrap font-semibold max-md:hidden">{som(row.spent)}</b><span className="max-md:hidden"><Level row={row} /></span><span className="truncate text-[13.5px] text-body max-md:hidden @max-[860px]:hidden">{row.list[0] ? ago(row.list[0], now) : "—"}</span>
                <span className="relative max-md:hidden">
                  <button type="button" aria-label={`${row.name}: amallar`} aria-expanded={more === row.phone} onClick={() => setMore(more === row.phone ? "" : row.phone)} className="grid h-[35px] w-[44px] place-items-center rounded-[10px] border border-line bg-white text-ink"><MoreHorizontal className="size-5" /></button>
                  {more === row.phone ? <span className="absolute right-0 top-[39px] z-20 block w-[200px] rounded-[12px] border border-line bg-white py-1 text-[14.5px] font-medium text-ink shadow-xl [&>*]:flex [&>*]:h-[40px] [&>*]:w-full [&>*]:items-center [&>*]:gap-2.5 [&>*]:px-3.5"><button type="button" onClick={() => { setMore(""); setForm({ guest: plain(row), old: row.phone }); }}><Pencil className="size-4" /> Tahrirlash</button><button type="button" onClick={() => { setMore(""); save({ ...plain(row), level: row.level === "vip" ? "oddiy" : "vip" }); }}><Crown className="size-4" /> {row.level === "vip" ? "VIP dan olish" : "VIP qilish"}</button><a href={`tel:${row.phone.replace(/[^\d+]/g, "")}`}><Phone className="size-4" /> Qo&apos;ng&apos;iroq qilish</a></span> : null}
                </span>
              </div>
            ))}
          </div>
          {!visible.length ? <div className="grid place-items-center gap-2 py-14 text-center"><Users className="size-10 text-[color:var(--food)]" strokeWidth={1.5} /><b className="text-[17px] text-ink">{rows.length ? "Bunday mijoz topilmadi" : "Hali mijoz yo'q"}</b><p className="max-w-[380px] text-[14.5px] text-muted">{rows.length ? "Boshqa ism yoki bo'limni tanlang." : "Saytdan buyurtma bergan mijozlar o'zi chiqadi. Doimiy mijozlarni qo'lda ham qo'shsangiz bo'ladi."}</p></div> : null}
          {rows.length ? <div className="mt-3 flex items-center gap-1 border-t border-line/60 pt-4 text-[14.5px]"><span className="mr-auto">Jami: <b>{shown.length} ta mijoz</b></span>{pages > 1 ? <><button type="button" aria-label="Oldingi" disabled={at === 1} onClick={() => setPage(at - 1)} className="grid size-9 place-items-center rounded-[10px] border border-line disabled:opacity-40"><ChevronLeft className="size-4" /></button>{numbers(at, pages).map((one, index) => (one ? <button key={index} type="button" aria-current={one === at ? "page" : undefined} onClick={() => setPage(one)} className={cn("grid size-9 place-items-center rounded-[10px] font-medium", one === at && "bg-[linear-gradient(180deg,#d20c0c,#8d0303)] text-white")}>{one}</button> : <span key={index} className="px-1">...</span>))}<button type="button" aria-label="Keyingi" disabled={at === pages} onClick={() => setPage(at + 1)} className="grid size-9 place-items-center rounded-[10px] border border-line disabled:opacity-40"><ChevronRight className="size-4" /></button></> : null}</div> : null}
          <button type="button" data-add-phone onClick={() => setForm({ guest: NEW })} className={cn(redButton, "sticky bottom-[100px] z-20 mt-[18px] h-[54px] w-full !rounded-[16px] text-[20px] md:hidden")}><Plus className="size-[24px]" /> Mijoz qo&apos;shish</button>
        </Card>
        {current && (!closed || sheet) ? <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-40 max-xl:overflow-y-auto max-xl:bg-black/45 max-xl:p-3 max-md:!p-0 max-md:bg-[#f7f6fc]", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}><Profile key={current.phone} now={now} row={current} save={save} onEdit={() => setForm({ guest: plain(current), old: current.phone })} onClose={() => { setSheet(false); setClosed(true); }} onRemove={() => { remove(current.phone); setPick(""); setSheet(false); toast("success", "Mijoz o'chirildi"); }} /></div> : null}
      </div>
      {form ? <GuestForm start={form.guest} old={form.old} taken={(phone) => rows.some((row) => row.phone === phone && row.phone !== form.old)} onClose={() => setForm(null)} onSave={(guest) => { if (!save(guest, form.old)) { toast("error", "Brauzer xotirasi to'lgan, mijoz saqlanmadi"); return; } toast("success", form.old ? "Mijoz saqlandi" : "Mijoz qo'shildi"); setPick(guest.phone); setForm(null); }} /> : null}
    </Page>
  );
}

function Profile({ row, now, save, onEdit, onClose, onRemove }: { row: Row; now: number; save: (guest: Guest) => boolean; onEdit: () => void; onClose: () => void; onRemove: () => void }) {
  const { toast } = useApp();
  const imageOf = useImageOf();
  const [tab, setTab] = useState<"tarix" | "bonus" | "info">("tarix");
  const [bonus, setBonus] = useState("");
  const [ask, setAsk] = useState(false);
  const first = row.list.at(-1);
  const give = () => {
    const value = digits(bonus);
    if (!value) { toast("error", "Nechta ball qo'shishni yozing"); return; }
    if (save({ ...plain(row), bonus: row.bonus + value })) { setBonus(""); toast("success", `${value} ball qo'shildi`); }
  };
  const facts = [["Telefon", row.phone], ["Tug'ilgan sana", row.birthday ? row.birthday.split("-").reverse().join(".") : "—"], ["Jinsi", row.sex === "erkak" ? "Erkak" : row.sex === "ayol" ? "Ayol" : "—"], ["Manzil", row.address || "—"], ["Izoh", row.note || "—"], ["Xabar olishga rozi", row.news ? "Ha" : "Yo'q"]];
  return (
    <Card className="mx-auto max-w-[480px] space-y-4 max-md:min-h-full max-md:max-w-none max-md:rounded-none max-md:bg-[#f7f6fc] max-md:shadow-none">
      <div className="flex h-[40px] items-center gap-[18px] md:hidden"><button type="button" aria-label="Orqaga" onClick={onClose} className="grid size-[42px] place-items-center"><ArrowLeft className="size-[27px]" /></button><h2 className="truncate text-[26px] font-bold tracking-[-0.03em] text-ink">{row.name}</h2></div>
      <div className="flex items-start gap-3.5 max-md:rounded-[16px] max-md:bg-white max-md:p-[16px]"><Face name={row.name} size={66} /><div className="min-w-0 flex-1"><b className="block truncate text-[19px] text-ink max-md:text-[24px] max-md:tracking-[-0.02em]">{row.name}</b><span className="block text-[15px] text-body max-md:text-[17px]">{row.phone}</span><span className="mt-1.5 flex flex-wrap gap-1.5"><Level row={row} />{row.level !== "oddiy" && row.active ? <Level row={{ ...row, level: "oddiy", fresh: false }} /> : null}</span></div><a href={`tel:${row.phone.replace(/[^\d+]/g, "")}`} aria-label="Qo'ng'iroq qilish" className="grid size-10 place-items-center rounded-[11px] bg-[#fff1ea] text-[color:var(--food)] max-md:size-[46px] max-md:bg-white max-md:shadow-[0_2px_10px_rgba(70,40,90,.1)]"><Phone className="size-[18px] max-md:size-[22px]" fill="currentColor" /></a><a href={`https://t.me/+${row.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="Telegramda yozish" className="grid size-[46px] place-items-center rounded-[11px] bg-white text-[#1b8df0] shadow-[0_2px_10px_rgba(70,40,90,.1)] md:hidden"><Send className="size-[22px]" fill="currentColor" /></a><button type="button" aria-label="Tahrirlash" onClick={onEdit} className="grid size-10 place-items-center rounded-[11px] bg-[#f6f5fb] text-ink max-md:hidden"><Pencil className="size-[18px]" /></button><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-10 place-items-center rounded-[11px] bg-[#f6f5fb] max-md:hidden"><X className="size-5" /></button></div>
      <div className="grid grid-cols-3 gap-2 max-md:[&>div]:bg-white">{([[ShoppingCart, `${row.list.length}`, "Buyurtma"], [CircleDollarSign, som(row.spent), "Jami summa"], [CalendarDays, first?.at ? dayOf(new Date(first.at)) : "—", "Birinchi buyurtma"], [RefreshCw, row.list[0] ? ago(row.list[0], now).replace(/,.*/, "").replace(" oldin", "") : "—", "Oxirgi buyurtma"]] as const).map(([Icon, value, label], index) => <div key={label} className={cn(index === 3 && "hidden", "rounded-[13px] border border-line/70 px-1.5 py-2.5 text-center")}><Icon className="mx-auto size-6 text-[color:var(--food)]" /><b className="mt-1.5 block whitespace-nowrap text-[14px] text-ink max-md:text-[17px]">{value}</b><span className="text-[12.5px] text-muted max-md:text-[14.5px]">{label}</span></div>)}</div>
      <div className="flex gap-1 rounded-[12px] bg-[#f6f5fb] p-1 max-md:gap-[10px] max-md:bg-transparent max-md:p-0 max-md:[&>button]:h-[44px] max-md:[&>button[aria-pressed=false]]:bg-white">{([["tarix", "Xaridlar tarixi"], ["bonus", "Bonus va chegirma"], ["info", "Ma'lumotlar"]] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={cn("h-[38px] flex-auto whitespace-nowrap rounded-[10px] px-2 text-[14.5px] font-medium", tab === key ? "bg-[linear-gradient(90deg,#d60b0b,#6b0303)] text-white" : "text-ink")}>{label}</button>)}</div>
      {tab === "tarix" ? (
        <>
          <ul className="divide-y divide-line/60 max-md:rounded-[16px] max-md:bg-white max-md:px-[16px] max-md:py-[6px]">{row.list.slice(0, 3).map((order) => <li key={order.id} className="flex items-center gap-3 py-2.5"><img src={imageOf(order.items[0]?.name ?? "", order.items[0]?.image ?? "") || "/design/st/blank.svg"} alt="" className="size-[46px] rounded-[11px] bg-[#f6efe9] object-cover max-md:size-[54px]" /><span className="min-w-0 flex-1"><b className="block text-[14.5px] text-ink max-md:text-[18px]">#{order.number}</b><span className="text-[13px] text-muted max-md:text-[15px]">{timeOf(order)}</span></span><span className="text-right"><b className="block text-[14.5px] max-md:text-[18px]">{som(order.total)}</b><StatusChip status={order.status} /></span></li>)}</ul>
          {row.list.length ? <Link href={`/kabinet/buyurtmalar?mijoz=${encodeURIComponent(row.phone)}`} className="flex h-[44px] items-center justify-center gap-2 rounded-[12px] border border-[color:var(--food)] text-[14.5px] font-semibold text-[color:var(--food)]"><ListOrdered className="size-[18px]" /> Barcha buyurtmalarni ko&apos;rish</Link> : <p className="py-4 text-center text-[14.5px] text-muted">Hali saytdan buyurtma bermagan.</p>}
          <div className="flex items-center gap-3 rounded-[13px] bg-[#ffecec] p-[13px]"><Gift className="size-[32px] shrink-0 text-[color:var(--food)]" /><span className="min-w-0 flex-1 text-[14.5px] leading-[1.35] text-body"><b className="block text-[15.5px] font-semibold text-ink">Sodiqlik dasturi</b>Jami bonus: <b className="whitespace-nowrap text-[#b30c0c]">{row.bonus.toLocaleString("ru-RU").replace(/\s/g, " ")} ball</b></span><button type="button" onClick={() => setTab("bonus")} className="h-[36px] whitespace-nowrap rounded-[11px] bg-[#ffd3d3] px-3 text-[15px] font-medium text-[#8c0f0f]">Bonus qo&apos;shish</button></div>
        </>
      ) : tab === "bonus" ? (
        <div className="space-y-3 rounded-[14px] bg-[#fff0ed] p-4">
          <div className="flex items-center gap-3"><Gift className="size-8 text-[color:var(--food)]" /><span className="text-[14.5px]"><b className="block text-[16px] text-ink">Jami bonus: {row.bonus} ball</b>Shaxsiy chegirma: {row.discount}%</span></div>
          <div className="flex gap-2"><input aria-label="Bonus balli" inputMode="numeric" placeholder="Ball" value={bonus} onChange={(event) => setBonus(event.target.value.replace(/\D/g, "").slice(0, 7))} className={cn(box, "h-[44px]")} /><button type="button" onClick={give} className={cn(redButton, "h-[44px] shrink-0 px-4 text-[14.5px]")}>Bonus qo&apos;shish</button></div>
          <p className="text-[13.5px] text-[#7c3a2c]">Bu sizning hisob daftaringiz. Sayt ball va chegirmani o&apos;zi ayirmaydi.</p>
        </div>
      ) : (
        <>
          <dl className="divide-y divide-line/60 text-[14.5px]">{facts.map(([label, value]) => <div key={label} className="flex gap-4 py-2.5"><dt className="shrink-0 text-muted">{label}</dt><dd className="ml-auto break-words text-right font-semibold text-ink">{value}</dd></div>)}</dl>
          {row.added && !row.list.length ? <button type="button" onClick={() => (ask ? onRemove() : setAsk(true))} className="flex h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#d63a1b] text-[14.5px] font-semibold text-[#c42b12]"><Trash2 className="size-[18px]" /> {ask ? "Ha, o'chirilsin" : "Mijozni o'chirish"}</button> : null}
        </>
      )}
      {tab === "info" ? <section className="hidden"><Title icon={User} text="Mijoz haqida" /><dl className="mt-[6px] divide-y divide-line/60 text-[16px]">{([["Mijoz turi", LEVELS[row.level]], ["Doimiy chegirma", `${row.discount}%`], ["Manzil", row.address || "—"], ["Izoh", row.note || "—"]] as const).map(([label, value]) => <div key={label} className="flex gap-4 py-[10px]"><dt className="shrink-0 text-body">{label}</dt><dd className="ml-auto text-right font-medium text-ink">{value}</dd></div>)}</dl></section> : null}
      <div className="hidden grid-cols-2 gap-[12px]"><a href={`https://t.me/+${row.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className={cn(plainButton, "h-[54px] !border-[#e02020] text-[17px] !text-[#c40909]")}><Send className="size-[21px]" /> Telegramda yozish</a><a href={`tel:${row.phone.replace(/[^\d+]/g, "")}`} className={cn(redButton, "h-[54px] text-[17px]")}><Phone className="size-[21px]" /> Qo&apos;ng&apos;iroq qilish</a></div>
    </Card>
  );
}

function GuestForm({ start, old, taken, onClose, onSave }: { start: Guest; old?: string; taken: (phone: string) => boolean; onClose: () => void; onSave: (guest: Guest) => void }) {
  const [draft, setDraft] = useState(start);
  const [error, setError] = useState("");
  const fixed = Boolean(old);
  const patch = (next: Partial<Guest>) => { setDraft((now) => ({ ...now, ...next })); setError(""); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const phone = cleanPhone(draft.phone);
    if (!draft.name.trim()) { setError("Ismini yozing"); return; }
    if (!phone) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (taken(showPhone(phone))) { setError("Bu telefon bilan mijoz bor"); return; }
    onSave({ ...draft, name: draft.name.trim(), phone: showPhone(phone), address: draft.address.trim(), note: draft.note.trim(), added: draft.added || new Date().toISOString() });
  };
  return (
    <div className="fixed inset-0 z-50 grid items-center overflow-y-auto bg-[#1a0d0a]/60 p-3" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <form role="dialog" aria-modal="true" aria-label={old ? "Mijozni tahrirlash" : "Yangi mijoz qo'shish"} onSubmit={submit} noValidate className="mx-auto w-full max-w-[830px] rounded-[24px] bg-[#f8f8fc] p-4 sm:p-5">
        <div className="flex items-center gap-4 px-1 pb-4"><span className="grid size-[62px] shrink-0 place-items-center rounded-[16px] bg-[#ffdfda] text-[color:var(--food)]"><UserPlus className="size-9" /></span><div className="flex-1"><h2 className="text-[25px] font-extrabold tracking-[-0.03em] text-ink">{old ? "Mijozni tahrirlash" : "Yangi mijoz qo'shish"}</h2><p className="text-[15px] text-muted">Mijoz ma&apos;lumotlarini kiriting. Ular shu qurilmada saqlanadi.</p></div><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-11 place-items-center rounded-full bg-white"><X className="size-5" /></button></div>
        <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
          <Card className="space-y-4">
            <Title icon={Users} text="Asosiy ma'lumotlar" />
            <Field label="To'liq ism" must><input autoFocus name="mijoz-ism" maxLength={120} value={draft.name} onChange={(event) => patch({ name: event.target.value })} className={cn(box, "h-[46px]")} /></Field>
            <Field label="Telefon raqami" must><input name="mijoz-telefon" disabled={fixed} {...phoneField(draft.phone, (phone) => patch({ phone }))} className={cn(box, "h-[46px] disabled:bg-[#f1f1f6]")} /></Field>
            <div className="grid grid-cols-2 gap-4"><Field label="Tug'ilgan sana"><input type="date" value={draft.birthday} onChange={(event) => patch({ birthday: event.target.value })} className={cn(box, "h-[46px]")} /></Field><Field label="Jinsi"><select value={draft.sex} onChange={(event) => patch({ sex: event.target.value as Guest["sex"] })} className={cn(box, "h-[46px]")}><option value="">Tanlanmagan</option><option value="erkak">Erkak</option><option value="ayol">Ayol</option></select></Field></div>
            <Field label="Manzil" hint="(ixtiyoriy)"><span className={cn(box, "flex h-[46px] items-center gap-2.5")}><MapPin className="size-5 shrink-0" /><input aria-label="Manzil" maxLength={300} value={draft.address} onChange={(event) => patch({ address: event.target.value })} className="w-full min-w-0 flex-1 bg-transparent outline-none" /></span></Field>
            <Field label="Izoh" hint="(ixtiyoriy)"><textarea maxLength={200} placeholder="Masalan: achchiqsiz, piyozsiz" value={draft.note} onChange={(event) => patch({ note: event.target.value })} className={cn(box, "block h-[80px] resize-none py-2.5")} /></Field>
          </Card>
          <div className="space-y-4">
            <Card className="space-y-4">
              <Title icon={Crown} text="Status va sodiqlik" />
              <div className="grid grid-cols-2 gap-2">{(Object.keys(LEVELS) as Guest["level"][]).map((key) => <button key={key} type="button" aria-pressed={draft.level === key} onClick={() => patch({ level: key })} className={cn("flex h-[46px] items-center justify-center gap-2 rounded-[12px] border text-[14.5px] font-semibold", draft.level === key ? "border-[color:var(--food)] bg-[#fff0ed] text-[#b4230c]" : "border-transparent bg-[#f4f4fa] text-ink")}>{key === "oddiy" ? <Check className="size-4" /> : key === "vip" ? <Crown className="size-4 text-[#e08a00]" /> : <Star className="size-4 text-[#e08a00]" />}{LEVELS[key]}</button>)}</div>
              <Field label="Bonus ballari"><span className={cn(box, "flex h-[46px] items-center gap-2.5")}><Gift className="size-5 text-[color:var(--food)]" /><input aria-label="Bonus ballari" inputMode="numeric" placeholder="0" value={draft.bonus || ""} onChange={(event) => patch({ bonus: Math.min(9_999_999, digits(event.target.value)) })} className="w-full min-w-0 flex-1 bg-transparent outline-none" />ball</span></Field>
              <Field label="Chegirma"><span className={cn(box, "flex h-[46px] items-center gap-2.5")}><Tag className="size-5 text-[color:var(--food)]" /><input aria-label="Mijoz chegirmasi" inputMode="numeric" placeholder="0" value={draft.discount || ""} onChange={(event) => patch({ discount: Math.min(90, digits(event.target.value)) })} className="w-full min-w-0 flex-1 bg-transparent outline-none" />%</span></Field>
            </Card>
            <Card><Toggle on={draft.news} set={(news) => patch({ news })} title="Xabar olishga rozi" text="Aksiya va yangiliklarni unga yozsangiz bo'ladi. Xabarni o'zingiz yuborasiz." /></Card>
          </div>
        </div>
        {error ? <p role="alert" className="mt-3 rounded-[12px] bg-[#ffe1dc] px-4 py-2.5 text-[14.5px] font-semibold text-[#a81d0b]">{error}</p> : null}
        <div className="mt-4 grid grid-cols-[1fr_1.5fr] gap-3"><button type="button" onClick={onClose} className={cn(plainButton, "h-[54px] text-[16px]")}><X className="size-5" /> Bekor qilish</button><button type="submit" className={cn(redButton, "h-[54px] text-[16px]")}>{old ? <><Check className="size-5" /> Saqlash</> : <><Plus className="size-5" /> Mijozni qo&apos;shish</>}</button></div>
      </form>
    </div>
  );
}
