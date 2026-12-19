"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Banknote,
  BarChart3,
  Box,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Copy,
  CreditCard,
  Eye,
  FileText,
  Filter,
  Gem,
  Link2,
  MapPin,
  MoreHorizontal,
  PenLine,
  Percent,
  Phone,
  Search,
  Send,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
  User,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { InstagramIcon } from "./brand-icons";
import { GoogleIcon, TelegramIcon } from "./icons";
import { ClassicFrame, Panel } from "./studio-canvas";
import { Tick } from "./studio-pages";
import { useOrderStatus } from "@/lib/online";
import { buyersOf, dayOf, timeOf, useSite, useWords, type Buyer } from "@/lib/own";
import { SiteMark } from "./site-logo";
import { useApp } from "@/lib/data/store";
import { som } from "@/lib/format";
import { useInCabinet } from "./cabinet";
import { cn } from "@/lib/cn";
import type { OrderStatus } from "@/lib/data/types";

/* ---------------------------------------------------------------- shared */

const tones = {
  blue: "bg-[#dbe9ff] text-[#0a3fd0]",
  orange: "bg-[#fff0cf] text-[#c96a00]",
  purple: "bg-[#eae0ff] text-[#4d1fd0]",
  green: "bg-[#d9f7e2] text-[#0a7a38]",
  red: "bg-[#ffdcde] text-[#b3142a]",
};

export function Chip({ tone, icon: Icon, children, className }: { tone: keyof typeof tones; icon?: LucideIcon; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-[23px] items-center gap-[5px] whitespace-nowrap rounded-[8px] px-[9px] text-[11.5px] font-medium tracking-[-0.035em]", tones[tone], className)}>
      {Icon ? <Icon className="size-[14px]" strokeWidth={2} /> : null}
      {children}
    </span>
  );
}

const marks: Record<string, [string, string, string]> = {
  click: ["Click", "C", "#0a6cff"],
  payme: ["Payme", "P", "#12bccb"],
  uzum: ["Uzum", "U", "#7a22f0"],
};

export function PayTile({ id, size = 17 }: { id: string; size?: number }) {
  const mark = marks[id];
  if (!mark) return <Banknote className="text-[#0f9d4a]" style={{ width: size, height: size }} />;
  return (
    <span className="grid shrink-0 place-items-center font-extrabold leading-none text-white" style={{ width: size, height: size, background: mark[2], borderRadius: size * 0.28, fontSize: size * 0.72 }}>{mark[1]}</span>
  );
}

/** Writes a real .csv that Excel opens. */
function downloadTable(name: string, rows: (string | number)[][]) {
  const body = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["﻿", body], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

const control = "flex h-[38px] items-center rounded-[9px] border border-[#d3deef] bg-white text-[13px] tracking-[-0.035em] text-ink";

function ExcelMenu({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={cn(control, "gap-[9px] whitespace-nowrap px-[13px] font-medium", className)}>
      <span className="grid size-[17px] place-items-center rounded-[3px] bg-[#107c41] text-[10px] font-bold text-white">X</span> Excel <ChevronDown className="ml-1 size-4 text-[#107c41]" />
    </button>
  );
}

const PERIODS = [["01.12.2026 – 10.12.2026", 10], ["Bugun", 1], ["Oxirgi 7 kun", 7]] as const;

const OWN_PERIODS = [["Hammasi", 0], ["Bugun", 1], ["Oxirgi 7 kun", 7], ["Oxirgi 30 kun", 30]] as const;

function PeriodSelect({ value, onChange, className }: { value: string; onChange: (value: string) => void; className?: string }) {
  const { own } = useApp();
  return (
    <label className={cn(control, "relative gap-[10px] px-[12px]", className)}>
      <Calendar className="size-[18px] shrink-0" strokeWidth={1.7} />
      <select aria-label="Davr" value={value} onChange={(event) => onChange(event.target.value)} className="w-full min-w-0 appearance-none bg-transparent pr-5 outline-none">
        {(own ? OWN_PERIODS : PERIODS).map(([label]) => <option key={label}>{label}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-[11px] size-[16px]" />
    </label>
  );
}

function PageBar({ pages, page, onPage }: { pages: number; page: number; onPage: (page: number) => void }) {
  if (pages < 2) return null;
  const cell = "grid size-[30px] place-items-center rounded-[7px] text-[13px] font-medium";
  return (
    <div className="mt-auto flex items-center gap-[14px] px-[13px] pb-[13px] pt-[14px] tracking-[-0.03em] text-ink">
      <span className={cn(control, "h-[35px] gap-[14px] px-[13px] text-[13.5px]")}>10 <ChevronDown className="size-4" /></span>
      <span className="text-[12px] text-body">Har sahifada</span>
      <span className="ml-auto flex items-center gap-[2px]">
        <button type="button" aria-label="Oldingi" disabled={page === 1} onClick={() => onPage(page - 1)} className={cn(cell, "disabled:opacity-40")}><ChevronLeft className="size-[18px]" /></button>
        {[1, 2, 3, 4].filter((item) => item < pages).map((item) => <button key={item} type="button" onClick={() => onPage(item)} className={cn(cell, item === page ? "bg-primary text-white" : "hover:bg-slate-50")}>{item}</button>)}
        {pages > 5 ? <span className={cn(cell, "text-body")}>...</span> : null}
        <button type="button" onClick={() => onPage(pages)} className={cn(cell, page === pages ? "bg-primary text-white" : "hover:bg-slate-50")}>{pages}</button>
        <button type="button" aria-label="Keyingi" disabled={page === pages} onClick={() => onPage(page + 1)} className={cn(cell, "disabled:opacity-40")}><ChevronRight className="size-[18px]" /></button>
      </span>
    </div>
  );
}

function useCopy() {
  const { toast } = useApp();
  return (value: string) => {
    navigator.clipboard.writeText(value);
    toast("success", "Nusxa olindi");
  };
}

/** Page body: list on the left, details flush with the right edge. */
function Split({ children, side, sideWidth }: { children: React.ReactNode; side: React.ReactNode; sideWidth: number }) {
  return (
    <div className="panel-scroll flex h-full flex-col gap-[9px] overflow-auto p-3 lg:flex-row lg:overflow-hidden lg:p-[7px_0_0_7px]">
      <Panel className="panel-scroll flex min-w-0 shrink-0 flex-col overflow-auto lg:mb-[24px] lg:shrink lg:flex-1">{children}</Panel>
      {side ? <aside className="panel-scroll w-full shrink-0 rounded-[14px] bg-white p-[13px_14px_16px_17px] shadow-[0_3px_16px_rgba(20,50,120,.07)] lg:mb-[14px] lg:w-[var(--side)] lg:overflow-auto lg:rounded-r-none" style={{ ["--side" as string]: `${sideWidth}px` }}>{side}</aside> : null}
    </div>
  );
}

const iconButton = "grid size-[28px] shrink-0 place-items-center rounded-[8px] text-ink hover:bg-slate-100";

/* ------------------------------------------------------------------ 26 */

export const orderStatus: Record<OrderStatus, { label: string; tone: keyof typeof tones }> = {
  yangi: { label: "Yangi", tone: "blue" },
  jarayonda: { label: "Jarayonda", tone: "orange" },
  tayyor: { label: "Tayyor", tone: "green" },
  yolda: { label: "Yetkazilmoqda", tone: "purple" },
  yakunlangan: { label: "Yakunlangan", tone: "green" },
  bekor: { label: "Bekor qilingan", tone: "red" },
};

/** Orders on the pages that this demo does not load; added to the live counters. */
const earlier: Record<OrderStatus, number> = { yangi: 2, jarayonda: 5, tayyor: 0, yolda: 2, yakunlangan: 125, bekor: 6 };
const telegramOf: Record<string, string> = { "Ahmadov Sarvar": "@sarvar_ahmadov", "Ergasheva Madina": "@madina", "Karimov Ulug'bek": "@ulugbek" };

const inPeriod = (at: string | undefined, period: string) => {
  if (period === "Hammasi" || !at) return true;
  if (period === "Bugun") return dayOf(new Date(at)) === dayOf(new Date());
  return Date.now() - Date.parse(at) < (period === "Oxirgi 7 kun" ? 7 : 30) * 86_400_000;
};

export function OrdersScreen() {
  const { orders: raw, own, sections, toast } = useApp();
  const setOrderStatus = useOrderStatus();
  const words = useWords();
  const site = useSite();
  const logo = sections.find((section) => section.type === "header")?.data.logoImage;
  const step = words.next;
  const orders = useMemo(() => raw.map((order) => ({ ...order, time: timeOf(order) })), [raw]);
  const copy = useCopy();
  const [tab, setTab] = useState<OrderStatus>("yangi");
  const [filtering, setFiltering] = useState(false);
  const [openId, setOpenId] = useState<string | null>(orders[0]?.id ?? null);
  const [picked, setPicked] = useState<string[]>(orders[0] ? [orders[0].id] : []);
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState<string>(own ? "Hammasi" : PERIODS[0][0]);
  const [page, setPage] = useState(1);
  const [newest, setNewest] = useState(true);
  const [byName, setByName] = useState(false);
  const list = useMemo(() => {
    const found = orders.filter(
      (order) =>
        (!filtering || order.status === tab) &&
        (own ? inPeriod(order.at, period) : period !== "Bugun" || order.time.startsWith("Bugun")) &&
        `${order.number} ${order.customer} ${order.phone}`.toLowerCase().includes(query.trim().toLowerCase()),
    );
    if (byName) return [...found].sort((a, b) => a.customer.localeCompare(b.customer, "uz"));
    return newest ? found : [...found].reverse();
  }, [orders, own, filtering, tab, period, query, newest, byName]);
  const current = orders.find((order) => order.id === openId);
  const count = (status: OrderStatus) => (own ? 0 : earlier[status]) + orders.filter((order) => order.status === status).length;
  const all = list.length > 0 && list.every((order) => picked.includes(order.id));
  const shown = own ? list.slice((page - 1) * 10, page * 10) : page === 1 ? list : [];

  return (
    <ClassicFrame help onSave={() => toast("success", "O'zgarishlar saqlandi")}>
      <Split
        sideWidth={352}
        side={
          current ? (
            <div className="tracking-[-0.035em] text-ink">
              <div className="flex items-center gap-[12px]">
                <h2 className="text-[18.5px] font-bold tracking-[-0.045em]">{words.one} {own ? "№" : "#"}{current.number}</h2>
                <Chip tone={orderStatus[current.status].tone}>{words.status[current.status]}</Chip>
                <button type="button" aria-label="Yopish" onClick={() => setOpenId(null)} className={cn(iconButton, "ml-auto")}><X className="size-[19px]" strokeWidth={1.7} /></button>
              </div>
              <div className="mt-[1px] text-[12.5px] text-body">{current.time} • Sayt orqali</div>

              <div className="mt-[9px] rounded-[11px] border border-line/70 p-[8px_12px_9px_7px] text-[12.5px] shadow-[0_2px_8px_rgba(20,50,120,.04)]">
                <div className="flex items-center gap-[11px] text-[13.5px] font-semibold"><User className="size-[17px]" strokeWidth={1.7} /> {words.person} ma&apos;lumotlari</div>
                <div className="mt-[8px] flex items-center gap-[13px] pl-[14px]"><User className="size-[17px]" strokeWidth={1.7} /> {current.customer}</div>
                <div className="mt-[7px] flex items-center gap-[13px] pl-[14px]"><Phone className="size-[17px]" strokeWidth={1.7} /> {current.phone}<button type="button" aria-label="Telefonni nusxalash" onClick={() => copy(current.phone)} className="ml-auto text-primary"><Copy className="size-[15px]" /></button></div>
                {current.note ? <div className="mt-[7px] flex items-start gap-[13px] pl-[14px]"><FileText className="size-[17px] shrink-0" strokeWidth={1.7} /> <span><b className="font-semibold">{words.note}:</b> {current.note}</span></div> : null}
                <div hidden={own} className="mt-[7px] flex items-center gap-[13px] pl-[14px]"><Send className="size-[17px]" strokeWidth={1.7} /> {telegramOf[current.customer] ?? "Telegram ko'rsatilmagan"}</div>
              </div>

              <div className="mt-[14px] flex items-center gap-[10px] px-[7px] text-[13.5px] font-semibold">
                <ShoppingBag className="size-[18px] text-primary" strokeWidth={1.8} /> {own ? words.goods : "Buyurtma tarkibi"} ({current.items.reduce((sum, item) => sum + item.qty, 0)} ta) <span className="ml-auto font-medium">{som(current.total)}</span>
              </div>
              <div className="mt-[6px] divide-y divide-line/60 rounded-[11px] border border-line/70 px-[9px] shadow-[0_2px_8px_rgba(20,50,120,.04)]">
                {current.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-[13px] py-[6px] text-[12.5px]">
                    {item.image ? null : <span className="grid h-[51px] w-[61px] shrink-0 place-items-center rounded-[8px] bg-[#f1f2f4]"><ShoppingBag className="size-5 text-muted" /></span>}
                    <img hidden={!item.image} src={item.image || undefined} alt="" className="h-[51px] w-[61px] rounded-[8px] bg-[#f1f2f4] object-cover" />
                    <div className="min-w-0 flex-1 leading-[1.42]"><div className="truncate font-medium">{item.name}</div><div className="text-[12px] text-body">{item.meta}</div><div className="text-[12px] text-body">{words.service ? "" : `${item.qty} dona`}</div></div>
                    <div className="whitespace-nowrap font-medium">{som(item.price * item.qty)}</div>
                  </div>
                ))}
              </div>

              <div hidden={words.service || (own && !current.address)} className="mt-[18px] flex items-start gap-[12px] px-[7px] [&[hidden]]:hidden">
                <MapPin className="mt-[2px] size-[20px] shrink-0" strokeWidth={1.6} />
                <div className="flex-1 text-[12.5px] leading-[1.45] text-body"><div className="text-[14px] font-semibold text-ink">Yetkazib berish manzili</div>{current.address || "Ko'rsatilmagan"}</div>
                <a href={`https://yandex.uz/maps/?text=${encodeURIComponent(current.address)}`} target="_blank" rel="noreferrer" aria-label="Xaritada ochish" className="mt-[14px] grid size-[32px] place-items-center rounded-[9px] bg-[#eef4ff] text-primary"><MapPin className="size-[18px]" /></a>
              </div>
              <div className="mt-[15px] flex items-center gap-[12px] border-t border-line/70 px-[7px] pt-[13px] text-[13px] font-medium"><CreditCard className="size-[20px]" strokeWidth={1.6} /> To&apos;lov usuli <span className="ml-auto flex items-center gap-[7px]"><PayTile id={current.payment} /> {marks[current.payment]?.[0] ?? "Naqd"}</span></div>
              <div className="mt-[12px] flex items-center justify-between border-t border-line/70 px-[5px] pt-[12px] text-[13.5px] font-medium">Jami summa <b className="text-[15px]">{som(current.total)}</b></div>

{own ? (step[current.status] ? <button type="button" onClick={() => { const [next] = step[current.status]!; void setOrderStatus(current.id, next); toast("success", `${words.one}: ${words.status[next]}`); }} className="mt-[22px] flex h-[43px] w-full items-center justify-center gap-[10px] rounded-[9px] bg-primary text-[15px] font-medium text-white"><CheckCircle2 className="size-[21px]" strokeWidth={1.7} /> {step[current.status]![1]}</button> : null) : (
              <button type="button" disabled={current.status !== "yangi"} onClick={() => { setOrderStatus(current.id, "jarayonda"); toast("success", "Buyurtma qabul qilindi"); }} className="mt-[22px] flex h-[43px] w-full items-center justify-center gap-[10px] rounded-[9px] bg-primary text-[15px] font-medium text-white disabled:opacity-55"><CheckCircle2 className="size-[21px]" strokeWidth={1.7} /> {current.status === "yangi" ? "Qabul qilish" : words.status[current.status]}</button>
              )}
              <div className="mt-[11px] grid grid-cols-2 gap-[10px] text-[13.5px] font-medium">
                <a href={`tel:${current.phone.replace(/\s/g, "")}`} className="flex h-[43px] items-center justify-center gap-[10px] rounded-[9px] border border-[#bcd0f7]"><Phone className="size-[18px] text-primary" /> Telefon qilish</a>
                <button type="button" disabled={current.status === "bekor" || (own && current.status === "yakunlangan")} onClick={() => { setOrderStatus(current.id, "bekor"); toast("error", "Buyurtma bekor qilindi"); }} className="flex h-[43px] items-center justify-center gap-[10px] rounded-[9px] border border-[#ffd2d5] bg-[#ffecee] text-[#d3132b] disabled:opacity-55"><Trash2 className="size-[18px]" strokeWidth={1.8} /> Bekor qilish</button>
              </div>
            </div>
          ) : null
        }
      >
        <div className="flex items-center gap-[15px] px-[20px] pt-[17px]">
          <ShoppingCart className="size-[28px]" strokeWidth={1.6} />
          <h1 className="text-[24px] font-bold leading-none tracking-[-0.05em] text-ink">{words.list}</h1>
          {own ? <span className="ml-auto flex min-w-0 items-center gap-[8px] rounded-[9px] border border-line/70 px-[11px] py-[5px] text-[13px] font-semibold text-ink"><SiteMark image={logo} size={19} /> <span className="truncate">{site.name}</span></span> : null}
        </div>
        <div className="panel-scroll mt-[19px] flex shrink-0 gap-[4px] overflow-x-auto border-b border-line/60 px-[11px] pb-[5px]">
          {(Object.keys(orderStatus) as OrderStatus[]).filter((status) => status !== "tayyor" || words.next.tayyor || count(status)).map((status) => (
            <button key={status} type="button" onClick={() => { setFiltering(!(filtering && tab === status)); setTab(status); setPage(1); }} className={cn("h-[38px] shrink-0 rounded-[8px] px-[16px] text-[13px] font-medium tracking-[-0.04em]", tab === status ? "bg-primary text-white shadow-[0_6px_14px_rgba(0,80,255,.25)]" : "text-ink hover:bg-slate-50")}>
              {words.status[status]} ({count(status)})
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[12px] px-[12px] py-[14px] xl:flex-nowrap">
          <PeriodSelect value={period} onChange={setPeriod} className="w-[227px]" />
          <label className={cn(control, "min-w-0 flex-1 gap-[10px] px-[12px] xl:mr-[18px]")}>
            <Search className="size-[18px] shrink-0" strokeWidth={1.7} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`${words.one} №, ism, telefon...`} className="w-full min-w-0 bg-transparent outline-none placeholder:text-muted" />
          </label>
          <ExcelMenu onClick={() => { downloadTable(words.list.toLowerCase(), [["№", "Mijoz", "Telefon", "Summa", "To'lov", "Holat", "Vaqt"], ...list.map((order) => [order.number, order.customer, order.phone, order.total, order.payment, words.status[order.status], order.time])]); toast("success", "Jadval yuklab olindi (Excel ochadi)"); }} />
        </div>
        <div className="panel-scroll shrink-0 overflow-x-auto">
          <table className="w-full min-w-[725px] border-collapse text-[11.5px] tracking-[-0.045em] text-ink">
            <thead>
              <tr className="bg-[#f7faff] text-left text-[12px] [&>th]:h-[39px] [&>th]:whitespace-nowrap [&>th]:text-[11.5px] [&>th]:font-semibold">
                <th className="min-w-[42px] pl-[12px]"><Tick label="Hammasini tanlash" on={all} onChange={() => setPicked(all ? [] : list.map((order) => order.id))} /></th>
                <th className="min-w-[55px]">№</th>
                <th><button type="button" onClick={() => setByName(!byName)} className="inline-flex items-center gap-[7px]">{words.person} <ArrowUpDown className={cn("size-[12px]", byName ? "text-primary" : "text-[#8da4cf]")} /></button></th>
                <th>Telefon</th>
                <th className="pr-[8px]">{words.goods}</th>
                <th className="pr-[18px] text-right">Jami summa</th>
                <th>To&apos;lov</th>
                <th>Holat</th>
                <th><button type="button" onClick={() => { setByName(false); setNewest(!newest); }} className="inline-flex items-center gap-[7px]">Vaqt <ArrowUpDown className="size-[12px] text-primary" /></button></th>
                <th className="w-[30px]" />
              </tr>
            </thead>
            <tbody>
              {shown.map((order) => {
                const on = picked.includes(order.id);
                return (
                  <tr key={order.id} onClick={() => setOpenId(order.id)} className={cn("cursor-pointer border-t border-line/50 [&>td]:h-[42.2px] [&>td]:whitespace-nowrap", openId === order.id ? "bg-[#e4eeff]" : "hover:bg-[#f7faff]")}>
                    <td className="pl-[12px]" onClick={(event) => event.stopPropagation()}><Tick label={order.number} on={on} onChange={() => setPicked(on ? picked.filter((id) => id !== order.id) : [...picked, order.id])} /></td>
                    <td className="font-medium text-[#0a3fd0]">#{order.number}</td>
                    <td className="pr-[8px] font-medium">{order.customer}</td>
                    <td className="pr-[4px]"><Phone className="mr-[4px] inline size-[13px] text-primary" />{order.phone}</td>
                    <td className="pl-[6px]">{order.items.reduce((sum, item) => sum + item.qty, 0)} ta</td>
                    <td className="pr-[18px] text-right font-semibold">{som(order.total)}</td>
                    <td><span className="inline-flex items-center gap-[5px] font-medium"><PayTile id={order.payment} size={16} /> {marks[order.payment]?.[0] ?? "Naqd"}</span></td>
                    <td className="px-[6px]"><Chip tone={orderStatus[order.status].tone} className="px-[7px] text-[11px]">{words.status[order.status]}</Chip></td>
                    <td className="pr-[5px] text-[10.5px] text-[#26335c]">{order.time}</td>
                    <td><MoreHorizontal className="size-[16px] text-[#0a2a8a]" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {shown.length === 0 ? <div className="py-12 text-center text-[13px] text-muted">{page > 1 ? "Bu sahifadagi buyurtmalar namunada yuklanmagan." : orders.length ? "Bunday buyurtma topilmadi." : words.empty}</div> : null}
        </div>
        <PageBar pages={own ? Math.ceil(list.length / 10) : 13} page={page} onPage={setPage} />
      </Split>
    </ClassicFrame>
  );
}

/* ------------------------------------------------------------------ 27 */

type Crm = { id: string; initials: string; name: string; phone: string; orders: number; spent: number; last: string; tags: string[]; tg: string; address: string; note: string };

const sampleRows: Crm[] = [
  { id: "c1", initials: "AS", name: "Ahmadov Sarvar", phone: "+998 90 123 45 67", orders: 12, spent: 7840000, last: "10.12.2026", tags: ["VIP", "Doimiy"], tg: "@sarvar_ahmadov", address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 15-uy", note: "Doimiy mijoz. Ko'pincha sport kiyimlar va krossovka buyurtma qiladi. Aksiya va yangiliklar haqida xabar berish." },
  { id: "c2", initials: "EM", name: "Ergasheva Madina", phone: "+998 93 555 12 34", orders: 3, spent: 1120000, last: "09.12.2026", tags: ["Yangi"], tg: "@madina", address: "Yunusobod, 4-mavze", note: "" },
  { id: "c3", initials: "KU", name: "Karimov Ulug'bek", phone: "+998 90 987 65 43", orders: 8, spent: 5390000, last: "08.12.2026", tags: ["Doimiy"], tg: "@ulugbek", address: "Mirzo Ulug'bek", note: "" },
  { id: "c4", initials: "IS", name: "Ismoilova Sevara", phone: "+998 91 234 56 78", orders: 5, spent: 2460000, last: "07.12.2026", tags: ["Doimiy", "VIP"], tg: "@sevara", address: "Chilonzor", note: "" },
  { id: "c5", initials: "TA", name: "To'xtayev Aziz", phone: "+998 90 765 43 21", orders: 2, spent: 780000, last: "06.12.2026", tags: ["Yangi"], tg: "@aziz", address: "Sergeli", note: "" },
  { id: "c6", initials: "YB", name: "Yusupov Botir", phone: "+998 97 111 22 33", orders: 6, spent: 3980000, last: "05.12.2026", tags: ["Doimiy"], tg: "@botir", address: "Yakkasaroy", note: "" },
  { id: "c7", initials: "SN", name: "Sodiqova Nilufar", phone: "+998 93 444 55 66", orders: 4, spent: 1690000, last: "04.12.2026", tags: ["Yangi"], tg: "@nilufar", address: "Shayxontohur", note: "" },
  { id: "c8", initials: "AJ", name: "Abdullayev Jamshid", phone: "+998 90 321 65 43", orders: 11, spent: 6240000, last: "03.12.2026", tags: ["VIP", "Doimiy"], tg: "@jamshid", address: "Olmazor", note: "" },
  { id: "c9", initials: "RB", name: "Rahimova Barno", phone: "+998 93 777 88 99", orders: 1, spent: 390000, last: "02.12.2026", tags: ["Yangi"], tg: "@barno", address: "Uchtepa", note: "" },
  { id: "c10", initials: "MM", name: "Mirzaev Murod", phone: "+998 90 654 32 10", orders: 7, spent: 2980000, last: "01.12.2026", tags: ["Doimiy"], tg: "@murod", address: "Bektemir", note: "" },
];

const tagLook: Record<string, { tone: keyof typeof tones; icon: LucideIcon }> = {
  VIP: { tone: "purple", icon: Gem },
  Doimiy: { tone: "green", icon: Star },
  Yangi: { tone: "blue", icon: User },
};

const segments: [string, string, LucideIcon | null, number][] = [
  ["Barchasi", "Barcha mijozlar", Users, 859],
  ["Doimiy", "Doimiy", Star, 142],
  ["Yangi", "Yangi", UserPlus, 318],
  ["VIP", "VIP", Gem, 27],
  ["Faol emas", "Faol emas", null, 64],
];

const history: { id: string; status: OrderStatus; date: string; total: number; images: string[]; more?: number }[] = [
  { id: "#10456", status: "yakunlangan", date: "10.12.2026, 14:25", total: 780000, images: ["/design/st/i1.jpg", "/design/st/i2.jpg"], more: 1 },
  { id: "#10398", status: "yolda", date: "02.12.2026, 11:30", total: 1290000, images: ["/design/p/hoodie.jpg", "/design/p/kurtka.jpg"], more: 2 },
  { id: "#10287", status: "yakunlangan", date: "20.11.2026, 16:10", total: 890000, images: ["/design/st/i1.jpg"] },
];

const faces = ["bg-[#dbe9ff] text-[#0a3fd0]", "bg-[#d5e8ff] text-[#0a3fd0]", "bg-[#eadfff] text-[#4d1fd0]"];

export function CustomersScreen() {
  const cabinet = useInCabinet();
  const { own, orders, customers, sections, upsertNote, toast } = useApp();
  const site = useSite();
  const logo = sections.find((section) => section.type === "header")?.data.logoImage;
  const crmRows: Buyer[] = useMemo(() => (own ? buyersOf(orders) : sampleRows), [own, orders]);
  const setCustomerNote = upsertNote;
  const words = useWords();
  const copy = useCopy();
  const [segment, setSegment] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [minimum, setMinimum] = useState("0");
  const [period, setPeriod] = useState<string>(own ? "Hammasi" : PERIODS[0][0]);
  const [selected, setSelected] = useState(own ? "" : "c1");
  const [notes, setNotes] = useState<Record<string, string>>(Object.fromEntries(own ? customers.map((row) => [row.id, row.note]) : crmRows.map((row) => [row.id, row.note])));
  const [picked, setPicked] = useState<string[]>(own ? [] : ["c1"]);
  const [byName, setByName] = useState(false);
  const [page, setPage] = useState(1);
  const list = useMemo(() => {
    const found = crmRows.filter(
      (row) => `${row.name} ${row.phone}`.toLowerCase().includes(query.trim().toLowerCase()) && (segment === "Barchasi" || row.tags.includes(segment)) && row.spent >= Number(minimum) && (own ? period !== "Bugun" || row.last === dayOf(new Date()) : period !== "Bugun" || row.last === "10.12.2026"),
    );
    return byName ? [...found].sort((a, b) => a.name.localeCompare(b.name, "uz")) : found;
  }, [crmRows, own, query, segment, minimum, period, byName]);
  const shown = own ? list.slice((page - 1) * 10, page * 10) : page === 1 ? list : [];
  const all = shown.length > 0 && shown.every((row) => picked.includes(row.id));
  const current = crmRows.find((row) => row.id === selected);
  const best: Buyer | undefined = own ? current : undefined;
  const note = (current && notes[current.id]) || "";
  const past = own ? orders.filter((order) => order.phone === current?.phone).map((order) => ({ id: `№${order.number}`, status: order.status, date: timeOf(order), total: order.total, images: order.items.map((item) => item.image).filter(Boolean).slice(0, 2), more: 0 })) : history;

  return (
    <ClassicFrame help onSave={() => toast("success", "O'zgarishlar saqlandi")}>
      <Split
        sideWidth={396}
        side={
          current ? (
            <div className="tracking-[-0.035em] text-ink">
              <div className="flex items-start gap-[11px] pl-[4px] pt-[4px]">
                <span className="grid size-[58px] place-items-center rounded-full bg-[#cfe0fd] text-[20px] font-bold text-[#0a2a8a]">{current.initials}</span>
                <div className="flex-1">
                  <div className="text-[17px] font-bold leading-tight tracking-[-0.045em]">{current.name}</div>
                  <div className="mt-[4px] flex gap-[6px]">{current.tags.map((item) => <Chip key={item} tone={tagLook[item].tone} icon={tagLook[item].icon}>{item}</Chip>)}</div>
                  <div className="mt-[5px] text-[12px] text-body">{words.person} profili</div>
                </div>
                <button type="button" aria-label="Yana" onClick={() => copy(`${current.name}, ${current.phone}`)} className={iconButton}><MoreHorizontal className="size-[18px]" /></button>
                <button type="button" aria-label="Yopish" onClick={() => setSelected("")} className={iconButton}><X className="size-[19px]" strokeWidth={1.7} /></button>
              </div>
              <div className="mt-[8px] divide-y divide-line/60 rounded-[11px] border border-line/70 px-[13px] text-[12.5px] shadow-[0_2px_8px_rgba(20,50,120,.04)]">
                <div className="flex items-center gap-[17px] py-[7px]"><Phone className="size-[17px]" strokeWidth={1.7} /> {current.phone}<button type="button" aria-label="Nusxa" onClick={() => copy(current.phone)} className="ml-auto text-primary"><Copy className="size-[15px]" /></button></div>
                <div hidden={own} className="flex items-center gap-[17px] py-[6px] [&[hidden]]:hidden"><TelegramIcon className="size-[17px] text-[#1f9be6]" /> {current.tg}<button type="button" aria-label="Nusxa" onClick={() => copy(current.tg)} className="ml-auto text-primary"><Copy className="size-[15px]" /></button></div>
                <div hidden={!current.address} className="flex items-center gap-[17px] py-[6px] [&[hidden]]:hidden"><MapPin className="size-[17px] shrink-0" strokeWidth={1.7} /> <span className="max-w-[210px] leading-[1.4]">{current.address}</span><a href={`https://yandex.uz/maps/?text=${encodeURIComponent(current.address)}`} target="_blank" rel="noreferrer" aria-label="Xarita" className="ml-auto grid size-[24px] place-items-center rounded-[7px] bg-[#eef4ff] text-primary"><MapPin className="size-[15px]" /></a></div>
              </div>

              {own ? (
                <div className="mt-[10px] grid grid-cols-2 gap-[8px] text-[12px]">
                  <div className="rounded-[10px] bg-[#f5f8ff] px-[12px] py-[8px]"><span className="text-body">{words.crm.count}</span><b className="block text-[16px] leading-tight">{current.orders} ta</b></div>
                  <div className="rounded-[10px] bg-[#f5f8ff] px-[12px] py-[8px]"><span className="text-body">{words.crm.spent}</span><b className="block text-[16px] leading-tight">{som(current.spent)}</b></div>
                  {best?.best ? <div className="col-span-2 flex items-center gap-[10px] rounded-[10px] bg-[#f5f8ff] px-[12px] py-[7px]">{best.image ? <img src={best.image} alt="" className="size-[34px] rounded-[8px] object-cover" /> : null}<span className="min-w-0"><span className="text-body">{words.crm.best}</span><b className="block truncate text-[13.5px]">{best.best}</b></span></div> : null}
                </div>
              ) : null}
              <div className="mt-[13px] flex items-center gap-[10px] pl-[5px] text-[14px] font-semibold"><ShoppingCart className="size-[19px]" strokeWidth={1.7} /> {words.list} tarixi ({current.orders} ta)</div>
              <div className="relative mt-[7px] pl-[3px]">
                <span className="absolute bottom-[26px] left-[11.500px] top-[12px] w-[1.5px] bg-[#cfe0fd]" />
                {past.slice(0, own ? 5 : current.orders).map((row) => (
                  <div key={row.id} className="relative flex gap-[11px] border-b border-line/50 py-[4px] text-[12px] last:border-0">
                    <span className={cn("z-10 mt-[2px] grid size-[18px] shrink-0 place-items-center rounded-full text-white", row.status === "yakunlangan" ? "bg-[#0ea348]" : "bg-primary")}>{row.status === "yakunlangan" ? <Check className="size-[11px]" strokeWidth={3} /> : <Box className="size-[11px]" />}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-[8px] whitespace-nowrap"><b className="font-semibold text-[#0a3fd0]">{row.id}</b><Chip tone={orderStatus[row.status].tone} className="h-[19px] px-[7px] text-[10.5px]">{words.status[row.status]}</Chip><span className="ml-auto text-[11px] text-body">{row.date}</span><span className="w-[78px] text-right font-semibold">{som(row.total)}</span></div>
                      <div className="mt-[2px] flex items-center gap-[6px]">{row.images.map((src) => <img key={src} src={src} alt="" className="h-[27px] w-[32px] rounded-[6px] bg-[#f1f2f4] object-cover" />)}{row.more ? <span className="rounded-[6px] border border-line/70 px-[7px] py-[4px] text-[11.5px]">+{row.more}</span> : null}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link href={cabinet ? "/kabinet/buyurtmalar" : "/studio/buyurtmalar"} className="mt-[4px] flex h-[29px] items-center justify-center gap-[9px] rounded-[9px] border border-[#cfdcf3] text-[12.5px] font-medium text-[#0a3fd0]">{own ? `${words.list}ga o'tish` : "Barcha buyurtmalarni ko'rish"} <ArrowRight className="size-[15px]" /></Link>

              <label htmlFor="crm-note" className="mt-[11px] flex items-center gap-[12px] border-t border-line/70 pl-[8px] pt-[10px] text-[14px] font-semibold"><FileText className="size-[18px]" strokeWidth={1.7} /> Eslatma ({words.person.toLowerCase()} haqida)</label>
              <div className="relative mt-[6px]">
                <textarea id="crm-note" value={note} maxLength={300} placeholder={own ? words.crm.hint : "Mijoz haqida eslatma yozing..."} onChange={(event) => setNotes({ ...notes, [current.id]: event.target.value })} className="block h-[69px] w-full resize-none rounded-[10px] border border-line bg-[#fbfcff] px-[13px] pb-[18px] pt-[7px] text-[12px] leading-[1.45] outline-none focus:border-primary" />
                <span className="absolute bottom-[5px] right-[10px] text-[11px] text-body">{note.length} / 300</span>
              </div>
              <div className="mt-[14px] grid grid-cols-[1.15fr_1fr] gap-[14px] text-[13.5px] font-medium">
                {own ? <a href={`tel:${current.phone.replace(/\s/g, "")}`} className="flex h-[41px] items-center justify-center gap-[12px] rounded-[9px] bg-primary text-white"><Phone className="size-[18px]" /> Qo&apos;ng&apos;iroq qilish</a> : <button type="button" onClick={() => window.open(`https://t.me/${current.tg.slice(1)}`, "_blank", "noopener")} className="flex h-[41px] items-center justify-center gap-[12px] rounded-[9px] bg-primary text-white"><TelegramIcon className="size-[19px]" /> Telegram&apos;da yozish</button>}
                <button type="button" onClick={() => { setCustomerNote(current.id, note); toast("success", "Eslatma saqlandi"); }} className="flex h-[41px] items-center justify-center gap-[10px] rounded-[9px] border border-[#cfdcf3]"><PenLine className="size-[17px]" strokeWidth={1.7} /> Eslatmani saqlash</button>
              </div>
            </div>
          ) : null
        }
      >
        <div className="flex items-center gap-[14px] px-[16px] pt-[10px]">
          <Users className="size-[39px]" strokeWidth={1.4} />
          <div className="tracking-[-0.045em]"><h1 className="text-[20.5px] font-bold leading-tight text-ink">{own ? words.people : "Mijozlar (CRM)"}</h1><p className="text-[13px] leading-tight text-body">{own ? words.crm.about : "Mijozlar bazasi, sotuvlar tarixi va sodiqlikni boshqarish."}</p></div>
          {own ? <span className="ml-auto flex min-w-0 items-center gap-[8px] rounded-[9px] border border-line/70 px-[11px] py-[5px] text-[13px] font-semibold text-ink"><SiteMark image={logo} size={19} /> <span className="truncate">{site.name}</span></span> : null}
        </div>
        <div className="panel-scroll mt-[17px] flex shrink-0 gap-[10px] overflow-x-auto px-[11px] pb-[4px]">
          {segments.filter(([id]) => !own || ["Barchasi", "Doimiy", "Yangi"].includes(id)).map(([id, label, Icon, sampleTotal]) => [id, own && id === "Barchasi" ? `Barcha ${words.people.toLowerCase()}` : label, Icon, own ? crmRows.filter((row) => id === "Barchasi" || row.tags.includes(id)).length : sampleTotal] as const).map(([id, label, Icon, total]) => (
            <button key={id} type="button" onClick={() => { setSegment(id); setPage(1); }} className={cn("flex h-[35px] shrink-0 items-center gap-[7px] rounded-[9px] border px-[10px] text-[12.5px] font-medium tracking-[-0.04em]", segment === id ? "border-transparent bg-primary text-white" : "border-line bg-white text-ink")}>
              {Icon ? <Icon className={cn("size-[16px]", id === "VIP" && segment !== id && "text-[#7a22f0]")} strokeWidth={1.7} /> : <span className="text-[11px] font-semibold">zZ</span>} {label} <span className={cn("rounded-[7px] px-[7px] py-[1px]", segment === id ? "bg-white/90 text-[#0a3fd0]" : "bg-[#f1f5fc]")}>{total}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[11px] px-[9px] py-[17px] xl:flex-nowrap">
          <label className={cn(control, "h-[35px] w-full min-w-[180px] flex-1 gap-[9px] px-[11px] text-[12px]")}><Search className="size-[17px] shrink-0" strokeWidth={1.7} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`${words.person} ismi yoki telefon...`} className="w-full min-w-0 bg-transparent outline-none placeholder:text-muted" /></label>
          <label className={cn(control, "relative h-[35px] w-[117px] gap-[8px] px-[11px] text-[12.5px] font-medium")}><Filter className="size-[16px] shrink-0" strokeWidth={1.7} /><select aria-label="Segment" value={minimum} onChange={(event) => setMinimum(event.target.value)} className="w-full appearance-none bg-transparent outline-none"><option value="0">Segment</option><option value="1000000">1 mln+</option><option value="3000000">3 mln+</option><option value="5000000">5 mln+</option></select><ChevronDown className="pointer-events-none absolute right-[9px] size-[15px]" /></label>
          <PeriodSelect value={period} onChange={setPeriod} className="h-[35px] w-[206px] gap-[7px] px-[9px] !text-[11.5px]" />
          <ExcelMenu className="h-[35px] px-[10px] text-[12.5px]" onClick={() => { downloadTable(words.people.toLowerCase(), [[words.person, "Telefon", words.crm.count, words.crm.spent, words.crm.last, "Teglar"], ...list.map((row) => [row.name, row.phone, row.orders, row.spent, row.last, row.tags.join(", ")])]); toast("success", "Jadval yuklab olindi (Excel ochadi)"); }} />
        </div>
        <div className="panel-scroll shrink-0 overflow-x-auto">
          <table className="w-full min-w-[670px] border-collapse text-[11px] tracking-[-0.045em] text-ink">
            <thead>
              <tr className="bg-[#f7faff] text-left text-[11px] [&>th]:h-[38px] [&>th]:pr-[6px] [&>th]:whitespace-nowrap [&>th]:font-semibold">
                <th className="min-w-[37px] pl-[12px]"><Tick label="Hammasini tanlash" size={16} on={all} onChange={() => setPicked(all ? [] : shown.map((row) => row.id))} /></th>
                <th><button type="button" onClick={() => setByName(!byName)} className="inline-flex items-center gap-[7px]">{words.person} <ArrowUpDown className="size-[12px] text-primary" /></button></th>
                <th className="pl-[8px]">Telefon</th>
                <th>{words.list}</th>
                <th className="pr-[14px] text-right">{words.crm.spent}</th>
                <th>{words.crm.last}</th>
                <th>Teglar</th>
                <th className="w-[32px]" />
              </tr>
            </thead>
            <tbody>
              {shown.map((row, index) => {
                const on = picked.includes(row.id);
                return (
                  <tr key={row.id} onClick={() => setSelected(row.id)} className={cn("cursor-pointer border-t border-line/50 [&>td]:h-[33.8px] [&>td]:whitespace-nowrap", selected === row.id ? "bg-[#e4eeff] [&>td]:h-[37px]" : "hover:bg-[#f7faff]")}>
                    <td className="pl-[12px]" onClick={(event) => event.stopPropagation()}><Tick label={row.name} size={16} on={on} onChange={() => setPicked(on ? picked.filter((id) => id !== row.id) : [...picked, row.id])} /></td>
                    <td className="font-medium"><span className={cn("mr-[7px] inline-grid size-[25px] place-items-center rounded-full text-[10.5px] font-semibold", faces[index % 3])}>{row.initials}</span>{row.name}</td>
                    <td className="px-[8px]"><Phone className="mr-[6px] inline size-[13px] text-primary" />{row.phone}</td>
                    <td className="pl-[22px]">{row.orders}</td>
                    <td className="pr-[14px] text-right font-semibold">{som(row.spent)}</td>
                    <td className="pl-[4px]">{row.last}</td>
                    <td><span className="flex gap-[4px]">{row.tags.map((item) => <Chip key={item} tone={tagLook[item].tone} icon={tagLook[item].icon} className="h-[21px] px-[6px] text-[11px]">{item}</Chip>)}</span></td>
                    <td><MoreHorizontal className="size-[16px] text-[#0a2a8a]" /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {shown.length === 0 ? <div className="py-12 text-center text-[13px] text-muted">{page > 1 ? "Bu sahifadagi mijozlar namunada yuklanmagan." : crmRows.length ? `Bunday ${words.person.toLowerCase()} topilmadi.` : words.crm.empty}</div> : null}
        </div>
        <PageBar pages={own ? Math.ceil(list.length / 10) : 86} page={page} onPage={setPage} />
      </Split>
    </ClassicFrame>
  );
}

/* ------------------------------------------------------------------ 28 */

const days = ["10-noy", "11-noy", "12-noy", "13-noy", "14-noy", "15-noy", "16-noy", "17-noy", "18-noy", "19-noy", "20-noy", "21-noy", "22-noy", "23-noy", "24-noy", "25-noy", "26-noy", "27-noy", "28-noy", "29-noy", "30-noy", "1-dek", "2-dek", "3-dek", "4-dek", "5-dek", "6-dek", "7-dek", "8-dek", "9-dek", "10-dek"];
const income = [4, 5.7, 5.2, 7.5, 7.7, 7.2, 9.2, 8.6, 10.5, 9, 11.7, 10.2, 12, 14.7, 13, 13.4, 14.8, 13, 12.8, 14.2, 15, 15.6, 14.6, 13.2, 12.6, 14.2, 15.8, 16, 19, 17.2, 20];

const ranges = {
  "7": { label: "04.12.2026 – 10.12.2026", from: 24, visits: "6 120", orders: "112", rate: "1,83%", average: 795000, was: ["5 240", "91", "1,74%", "752 000 so'm"], trend: ["+17%", "+23%", "+0,09 p.p.", "+6%"], income: 114800000, grow: "+18%" },
  "30": { label: "10.11.2026 – 10.12.2026", from: 0, visits: "24 580", orders: "428", rate: "1,74%", average: 780000, was: ["18 640", "293", "1,38%", "695 000 so'm"], trend: ["+32%", "+46%", "+0,36 p.p.", "+12%"], income: 333840000, grow: "+41%" },
  "90": { label: "10.09.2026 – 10.12.2026", from: 0, visits: "61 300", orders: "968", rate: "1,58%", average: 742000, was: ["48 100", "690", "1,43%", "701 000 so'm"], trend: ["+27%", "+40%", "+0,15 p.p.", "+6%"], income: 718256000, grow: "+48%" },
} as const;

const best = [
  ["Hoodie Classic", 128, "/design/st/i1.jpg"],
  ["Krossovka Premium", 97, "/design/st/i2.jpg"],
  ["Futbolka Basic", 76, "/design/st/t3.jpg"],
  ["Shim Cargo", 54, "/design/st/t4.jpg"],
  ["Sviter Knit", 41, "/design/p/hoodie.jpg"],
] as const;

const sources = [
  { name: "Instagram", share: "42,6%", count: 10482, color: "#0a5cff", icon: <span className="grid size-[22px] place-items-center rounded-full bg-[linear-gradient(45deg,#ffb02e,#ee2a7b_50%,#6228d7)] text-white"><InstagramIcon className="size-[14px]" /></span> },
  { name: "Telegram", share: "24,8%", count: 6094, color: "#12a8fb", icon: <span className="grid size-[22px] place-items-center rounded-full bg-[#1f9be6] text-white"><TelegramIcon className="size-[13px]" /></span> },
  { name: "Google", share: "18,3%", count: 4498, color: "#12c457", icon: <span className="grid size-[22px] place-items-center rounded-full bg-white shadow-[0_1px_5px_rgba(20,50,120,.15)]"><GoogleIcon className="size-[14px]" /></span> },
  { name: "To'g'ridan-to'g'ri", share: "14,3%", count: 3506, color: "#9a63f5", icon: <span className="grid size-[22px] place-items-center rounded-full bg-[#dbe9ff] text-primary"><Link2 className="size-[13px]" /></span> },
];

function Grow({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-[23px] items-center gap-[4px] whitespace-nowrap rounded-[7px] bg-[#dcf7e5] px-[8px] text-[12px] font-medium tracking-[-0.035em] text-[#0a7a38]"><ArrowUp className="size-[13px]" /> {children}</span>;
}

export function AnalyticsScreen() {
  const { toast } = useApp();
  const [period, setPeriod] = useState<keyof typeof ranges>("30");
  const now = ranges[period];
  const chart = days.slice(now.from).map((label, index) => ({ label, value: income[index + now.from] }));
  const active = chart.findIndex((point) => point.label === "1-dek");
  const cards: [string, string, LucideIcon, string][] = [
    ["Tashriflar", now.visits, Eye, "bg-[#e3eeff] text-primary"],
    ["Buyurtmalar", now.orders, ShoppingCart, "bg-[#e3eeff] text-primary"],
    ["Konversiya", now.rate, Percent, "bg-[#ece6ff] text-[#1a2f9e]"],
    ["O'rtacha chek", som(now.average), Database, "bg-[#e3eeff] text-primary"],
  ];
  return (
    <ClassicFrame help onSave={() => toast("success", "O'zgarishlar saqlandi")}>
      <div className="panel-scroll h-full overflow-auto p-3 tracking-[-0.04em] text-ink lg:p-[14px_12px_18px_7px]">
        <div className="flex flex-wrap items-center gap-[14px] pl-[14px]">
          <BarChart3 className="size-[36px]" strokeWidth={1.4} />
          <div className="mr-auto"><h1 className="text-[23px] font-bold leading-tight tracking-[-0.05em]">Statistika va tahlil</h1><p className="text-[13.5px] leading-tight text-body">Saytingiz faoliyati, sotuvlar va mijozlar haqidagi asosiy ko&apos;rsatkichlar.</p></div>
          <div className="flex h-[41px] items-center rounded-[10px] border border-[#d3deef] bg-white p-[2px] text-[13.5px] font-medium">
            {([["7", "7 kun"], ["30", "30 kun"], ["90", "3 oy"]] as const).map(([id, label]) => <button key={id} type="button" onClick={() => setPeriod(id)} className={cn("h-full w-[80px] rounded-[8px]", period === id && "bg-primary text-white")}>{label}</button>)}
          </div>
          <span className={cn(control, "ml-[8px] h-[41px] gap-[10px] px-[14px] text-[13.5px]")}><Calendar className="size-[19px]" strokeWidth={1.7} /> {now.label} <ChevronDown className="ml-[22px] size-[17px]" /></span>
        </div>

        <div className="mt-[14px] grid gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(([label, value, Icon, tone], index) => (
            <Panel key={label} className="flex gap-[12px] p-[14px_10px_12px_14px]">
              <span className={cn("grid size-[43px] shrink-0 place-items-center rounded-[10px]", tone)}><Icon className="size-[25px]" strokeWidth={1.7} /></span>
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium leading-tight">{label}</div>
                <div className="mt-[5px] flex items-center gap-[7px] whitespace-nowrap"><span className={cn("font-bold leading-none tracking-[-0.055em]", index === 3 ? "text-[18.5px]" : "text-[25px]")}>{value}</span><Grow>{now.trend[index]}</Grow></div>
                <div className="mt-[9px] text-[12.5px] leading-tight text-body">Oldingi davr: {now.was[index]}</div>
              </div>
            </Panel>
          ))}
        </div>

        <Panel className="mt-[12px] p-[14px_10px_8px_20px]">
          <div className="flex items-center gap-[14px]">
            <Database className="size-[26px] self-start text-primary" strokeWidth={1.6} />
            <div><div className="text-[14.5px] font-medium leading-tight">Daromad</div><div className="mt-[4px] flex items-center gap-[11px]"><span className="text-[20.5px] font-bold leading-none tracking-[-0.05em]">{som(now.income)}</span><Grow>{now.grow}</Grow></div></div>
          </div>
          <div className="mt-[3px]">
            <AreaChart data={chart} ticks={[0, 4, 8, 12, 16, 20]} format={(value) => (value ? `${value} mln` : "0")} width={1060} height={146} labelEvery={period === "7" ? 1 : 3} active={active >= 0 ? active : undefined} tip={active >= 0 ? { title: "1-dek, Dush", text: "15 600 000 so'm" } : undefined} />
          </div>
        </Panel>

        <div className="mt-[12px] grid gap-[14px] lg:grid-cols-2">
          <Panel className="p-[14px_18px_8px_20px]">
            <div className="flex items-center gap-[12px] text-[15.5px] font-bold"><ShoppingBag className="size-[23px] text-primary" strokeWidth={1.7} /> Eng ko&apos;p sotilgan mahsulotlar <Link href="/studio/mahsulotlar" className="ml-auto flex items-center gap-[7px] text-[13px] font-medium text-[#0a3fd0]">Barchasini ko&apos;rish <ArrowRight className="size-[16px]" /></Link></div>
            <div className="mt-[10px] space-y-[4px]">
              {best.map(([name, total, image], index) => (
                <div key={name} className="flex h-[33px] items-center text-[13px] font-medium">
                  <span className="grid size-[25px] place-items-center rounded-full bg-[#e3eeff] text-[#0a3fd0]">{index + 1}</span>
                  <img src={image} alt="" className="ml-[11px] h-[32px] w-[50px] rounded-[7px] bg-[#f4f5f7] object-cover" />
                  <span className="ml-[14px] w-[130px] truncate">{name}</span>
                  <span className="mx-[8px] h-[8px] flex-1 rounded-full bg-[#eef3fc]"><span className={cn("block h-full rounded-full", index ? "bg-[linear-gradient(90deg,#4d95ff,#3b82f6)]" : "bg-primary")} style={{ width: `${(total / 128) * 92}%` }} /></span>
                  <span className="w-[52px] text-right font-semibold">{total} ta</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel className="p-[14px_18px_8px_22px]">
            <div className="flex items-center gap-[15px] text-[15.5px] font-bold"><Share2 className="size-[23px]" strokeWidth={1.7} /> Trafik manbalari</div>
            <div className="mt-[4px] flex flex-wrap items-center gap-[24px] sm:flex-nowrap sm:gap-[36px]">
              <span className="mx-auto sm:mx-0 sm:pl-[10px]"><Donut size={162} thickness={33} slices={sources.map((item) => ({ label: item.name, value: item.count, color: item.color }))}><span><b className="block text-[19px] leading-tight tracking-[-0.05em]">24 580</b><span className="text-[13.5px] text-body">tashrif</span></span></Donut></span>
              <ul className="w-full flex-1 text-[13px] font-medium">
                {sources.map((item) => <li key={item.name} className="flex h-[40px] items-center gap-[13px] border-b border-line/60">{item.icon} <span className="flex-1">{item.name}</span><span className="text-body">{item.share}</span><span className="w-[62px] text-right">{item.count.toLocaleString("ru-RU").replace(/ /g, " ")}</span></li>)}
              </ul>
            </div>
          </Panel>
        </div>
      </div>
    </ClassicFrame>
  );
}
