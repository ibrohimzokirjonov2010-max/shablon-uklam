"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft, ClipboardList, ArrowRight, Bike, CalendarDays, Check, CircleCheck, Coins, Copy, MapPin, MessageSquareText, Motorbike, Phone, Printer, Search, Send, ShoppingBag,
  ShoppingCart, Store, Truck, User, X, ChevronDown, ChevronRight, SlidersHorizontal,
} from "lucide-react";
import { Card, Change, FoodHead, StatusChip, Tile, dayKey, foodStatus, looks, paid, useAccent } from "./food-admin";
import { Choice, Face, Page } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { useOrderStatus } from "@/lib/online";
import { EMPTY, markKitchen, readKitchen, subscribe } from "@/lib/kitchen";
import { PAY, dishesOf, isDish } from "@/lib/checkout";
import { dayOf, timeOf, useSite } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, OrderStatus } from "@/lib/data/types";

const RANGES = [["hammasi", "Barcha kunlar"], ["bugun", "Bugun"], ["hafta", "So'nggi 7 kun"], ["oy", "So'nggi 30 kun"]] as const;
type Range = (typeof RANGES)[number][0];

/** A delivery order has an address; without one the guest takes it away. */
export const delivery = (order: Order) => Boolean(order.address.trim());

/** The steps an order passes, by how it reaches the guest. */
export function stepsOf(order: Order): [OrderStatus, string][] {
  return delivery(order)
    ? [["yangi", "Yaratildi"], ["jarayonda", "Tayyorlanmoqda"], ["tayyor", "Tayyor"], ["yolda", "Kuryerga topshirildi"], ["yakunlangan", "Yetkazildi"]]
    : [["yangi", "Yaratildi"], ["jarayonda", "Tayyorlanmoqda"], ["tayyor", "Tayyor"], ["yakunlangan", "Mijozga berildi"]];
}

export function useImageOf() {
  const { products } = useApp();
  return (name: string, image: string) => image || products.find((product) => product.name === name)?.image || "";
}

const initial = (name: string) => name.trim().slice(0, 1).toUpperCase() || "?";
const clock = (order: Order) => timeOf(order).replace(/^Bugun, /, "");

function days(order: Order, range: Range) {
  if (range === "hammasi" || !order.at) return true;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (range === "bugun" ? 0 : range === "hafta" ? 6 : 29));
  return new Date(order.at) >= start;
}

/** Restaurant orders: tiles, tabs by status, the table, and the open order on the right. */
export function FoodOrders() {
  const { orders } = useApp();
  const accent = useAccent();
  const [tab, setTab] = useState<OrderStatus | "all">("all");
  const guest = useSearchParams().get("mijoz") ?? "";
  const [query, setQuery] = useState(guest);
  const [range, setRange] = useState<Range | "">("");
  const [limit, setLimit] = useState(30);
  const [kind, setKind] = useState("hammasi");
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  const [filter, setFilter] = useState(false);
  const imageOf = useImageOf();

  const today = dayOf(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = dayOf(yesterdayDate);
  const ofDay = (key: string) => orders.filter((order) => dayKey(order) === key);
  const income = (list: Order[]) => list.reduce((sum, order) => sum + paid(order), 0);

  // Bugun buyurtma bo'lsa, jadval bugungisidan ochiladi.
  const span: Range = range || (!guest && orders.some((order) => days(order, "bugun")) ? "bugun" : "hammasi");
  const text = query.trim().toLowerCase();
  const digits = text.replace(/\D/g, "");
  const shown = orders.filter((order) => days(order, span) && (kind === "hammasi" || delivery(order) === (kind === "yetkazish")) && (!text || order.customer.toLowerCase().includes(text) || order.number.includes(text.replace(/^#/, "")) || (digits.length > 2 && order.phone.replace(/\D/g, "").includes(digits))));
  const rows = shown.filter((order) => tab === "all" || order.status === tab);
  const current = orders.find((order) => order.id === pick) ?? rows[0];
  const tabs: (OrderStatus | "all")[] = ["all", "yangi", "jarayonda", "tayyor", "yolda", "yakunlangan", "bekor"];
  const dots: Record<string, string> = { all: accent, ...Object.fromEntries(Object.entries(looks).map(([key, [color]]) => [key, color])) };

  return (
    <Page>
      <FoodHead icon={ShoppingBag} title="Buyurtmalar" sub="Barcha buyurtmalarni boshqaring, holatini yangilang va yetkazib berishni kuzating." brief="Barcha buyurtmalarni boshqaring, holatini yangilang." />

      <div className="mt-[14px] grid grid-cols-2 gap-[10px] md:gap-[14px] xl:flex">
        <Tile className="xl:min-w-[247px]" icon={ShoppingCart} label="Bugungi buyurtmalar" value={`${ofDay(today).length} ta`} more={<Change now={ofDay(today).length} before={ofDay(yesterday).length} />} />
        <Tile className="xl:min-w-[315px]" icon={Coins} label="Bugungi tushum" value={som(income(ofDay(today)))} more={<Change now={income(ofDay(today))} before={income(ofDay(yesterday))} />} />
        <Tile className="xl:min-w-[190px]" icon={Truck} label="Kuryerda" brief="Yetkazilmoqda" value={`${orders.filter((order) => order.status === "yolda").length} ta`} />
        <Tile className="xl:min-w-[190px]" icon={CircleCheck} tone="orange" label="Bugun yetkazildi" brief="Yakunlangan" value={`${ofDay(today).filter((order) => order.status === "yakunlangan").length} ta`} />
      </div>

      <div className="mt-[14px] grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_430px] min-[93.75rem]:grid-cols-[minmax(0,794fr)_minmax(0,562fr)]">
        <div className="min-w-0">
          <div className="side-scroll flex gap-[6px] overflow-x-auto pb-[10px] max-md:-mx-[14px] max-md:gap-[9px] max-md:px-[14px] max-md:pb-[14px]">
            {tabs.map((status) => {
              const count = status === "all" ? shown.length : shown.filter((order) => order.status === status).length;
              const on = tab === status;
              if (status === "tayyor" && !count && !on) return null;
              return (
                <button key={status} type="button" data-tab={status} aria-pressed={on} onClick={() => setTab(status)} className={cn("flex h-[36px] shrink-0 items-center gap-[6px] rounded-[12px] px-[11px] text-[14.5px] font-medium max-md:h-[42px] max-md:border max-md:border-line max-md:px-[13px] max-md:text-[15px]", on ? "bg-[linear-gradient(90deg,#a30606,#5c0202)] text-white" : "bg-[#f5f3fb] text-ink hover:bg-[#ece8f8] max-md:bg-white")}>
                  <span className="size-[10px] rounded-full" style={{ background: on ? "#fff" : dots[status] }} />
                  {status === "all" ? "Barchasi" : foodStatus[status]} <span className={on ? "" : "text-muted"}>({count})</span>
                </button>
              );
            })}
          </div>
          <Card className="flex flex-wrap gap-[14px] p-[14px] max-md:gap-[12px] max-md:bg-transparent max-md:p-0 max-md:shadow-none">
            <label className="flex h-[41px] min-w-[220px] flex-1 items-center gap-2.5 rounded-[11px] border border-line px-3.5 max-md:h-[46px] max-md:bg-white">
              <Search className="size-[18px] shrink-0 text-body" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buyurtma qidirish" placeholder="Buyurtma raqami, mijoz yoki telefon..." className="min-w-0 flex-1 bg-transparent text-[15.5px] outline-none placeholder:text-muted" />
              {query ? <button type="button" aria-label="Tozalash" onClick={() => setQuery("")}><X className="size-4 text-muted" /></button> : null}
            </label>
            <button type="button" aria-label="Saralash" aria-expanded={filter} onClick={() => setFilter(!filter)} className={cn("grid size-[46px] place-items-center rounded-[12px] border border-line md:hidden", filter ? "bg-[#ffe6e4] text-[#b30c0c]" : "bg-white text-ink")}><SlidersHorizontal className="size-[21px]" /></button>
            <Choice label="Davr" icon={CalendarDays} value={span} set={(value) => setRange(value as Range)} options={RANGES} className={cn("h-[41px] w-[176px] max-md:h-[46px] max-md:flex-1", !filter && "max-md:hidden")} />
            <Choice label="Turi" value={kind} set={setKind} options={[["hammasi", "Barcha turlar"], ["yetkazish", "Yetkazib berish"], ["olib", "Olib ketish"]]} className={cn("h-[41px] w-[166px] max-md:h-[46px] max-md:flex-1", !filter && "max-md:hidden")} />
          </Card>
          <Card className="mt-[10px] min-w-0 overflow-hidden p-0 max-md:mt-[14px] max-md:bg-transparent max-md:shadow-none">
            <div className="hidden grid-cols-[66px_minmax(140px,1.5fr)_116px_104px_142px_42px_26px_17px] gap-[10px] whitespace-nowrap px-[14px] pb-[10px] pt-[14px] text-[14.5px] font-medium text-ink md:grid">
              <span>№</span><span>Mijoz</span><span>Buyurtma tarkibi</span><span className="pl-3">Summa</span><span className="pl-4">Holat</span><span>Vaqt</span><span>Turi</span><span />
            </div>
            <div className="divide-y divide-line/50 max-md:space-y-[9px] max-md:divide-y-0">
              {rows.slice(0, limit).map((order) => (
                <button key={order.id} type="button" data-order={order.number} onClick={() => { setPick(order.id); setSheet(true); }} className={cn("grid min-h-[64px] w-full items-center gap-x-[10px] px-[14px] py-2 text-left text-[15px] max-md:min-h-[72px] max-md:rounded-[14px] max-md:px-[9px] max-md:shadow-[0_2px_12px_rgba(70,40,90,.06)] md:grid-cols-[66px_minmax(140px,1.5fr)_116px_104px_142px_42px_26px_17px]", current?.id === order.id ? "rounded-[12px] bg-[linear-gradient(90deg,#ffe5e3,#ffeeed)] max-md:ring-1 max-md:ring-[#f7b4b0]" : "hover:bg-[#fdf8fa] max-md:bg-white")}>
                  <span className="col-span-full flex min-w-0 items-center gap-[9px] md:hidden">
                    <span className="w-[62px] shrink-0 rounded-[10px] bg-[#ffe6e4] py-[4px] text-center text-[14px] font-semibold text-[#b30c0c]">#{order.number}</span>
                    <Face name={order.customer} size={36} />
                    <span className="min-w-0 flex-1 leading-[1.25]">
                      <span className="flex items-center justify-between gap-2"><b className="truncate text-[15.5px] font-semibold text-ink">{order.customer}</b><span className="shrink-0 text-[14px] text-body">{clock(order).replace(/^.*, /, "")}</span></span>
                      <span className="mt-[5px] flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-[6px]"><span className="flex shrink-0 [&>img+img]:-ml-[6px]">{dishesOf(order).slice(0, 2).map((item, index) => { const image = imageOf(item.name, item.image); return image ? <img key={index} src={image} alt="" className="size-[26px] rounded-[7px] border border-white object-cover" /> : null; })}</span><b className="truncate text-[15px] font-semibold text-ink">{som(order.total)}</b></span>
                        <span className="shrink-0 [&>span]:h-[25px] [&>span]:rounded-[9px] [&>span]:px-[8px] [&>span]:text-[13px]"><StatusChip status={order.status} /></span>
                      </span>
                    </span>
                    <ChevronRight className="size-[18px] shrink-0 text-ink" strokeWidth={2.3} />
                  </span>
                  <span className="w-fit rounded-[10px] bg-[#ffe6e4] px-[10px] py-[3px] text-[15.5px] font-semibold text-[#b30c0c] max-md:hidden">#{order.number}</span>
                  <span className="flex min-w-0 items-center gap-[10px] max-md:hidden">
                    <span><Face name={order.customer} /></span>
                    <span className="min-w-0 leading-[1.3]"><b className="block truncate font-medium text-ink max-md:font-semibold max-md:tracking-[-0.02em]">{order.customer}</b><span className="block truncate text-[14px] text-body max-md:text-[13.5px] max-md:tracking-[-0.03em]">{order.phone}</span></span>
                  </span>
                  <span className="flex items-center gap-1 max-md:hidden">
                    {dishesOf(order).slice(0, 2).map((item, index) => { const image = imageOf(item.name, item.image); return image ? <img key={index} src={image} alt="" className="size-[40px] rounded-[10px] object-cover" /> : <span key={index} className="grid size-[42px] place-items-center rounded-[10px] bg-[#fff1ea] text-[12px] font-bold text-[color:var(--food)]">{initial(item.name)}</span>; })}
                    {dishesOf(order).length > 2 ? <span className="rounded-full bg-[#f5f3fb] px-1 text-[13.5px] text-body max-md:bg-transparent max-md:px-0 max-md:text-[12.5px]">+{dishesOf(order).length - 2}</span> : null}
                  </span>
                  <b className="whitespace-nowrap font-semibold text-ink max-md:hidden">{som(order.total)}</b>
                  <span className="max-md:hidden"><StatusChip status={order.status} /></span>
                  <span className="text-[14.5px] text-body max-md:hidden">{clock(order).replace(/^.*, /, "")}</span>
                  <span className="text-ink max-md:hidden" title={delivery(order) ? "Yetkazib berish" : "Olib ketish"}>{delivery(order) ? <Motorbike className="size-[23px]" strokeWidth={1.8} /> : <Store className="size-[22px]" strokeWidth={1.8} />}</span>
                  <ArrowRight className={cn("size-[17px] max-md:hidden", current?.id === order.id ? "text-[#b30c0c]" : "text-ink")} />
                </button>
              ))}
              {rows.length > limit ? <button type="button" onClick={() => setLimit(limit + 30)} className="h-[48px] w-full text-[15px] font-medium text-[#b30c0c]">Yana ko&apos;rsatish ({rows.length - limit} ta)</button> : null}
              {!rows.length ? (
                <div className="grid place-items-center gap-2 px-6 py-16 text-center">
                  <ShoppingBag className="size-10 text-[color:var(--food)]" strokeWidth={1.5} />
                  <b className="text-[17px] text-ink">{orders.length ? "Bu bo'limda buyurtma yo'q" : "Hali buyurtma yo'q"}</b>
                  <p className="max-w-[360px] text-[14px] text-muted">{orders.length ? "Boshqa holat yoki davrni tanlang." : "Mijoz saytingizdagi menyudan taom tanlab buyurtma bersa, shu yerda chiqadi."}</p>
                </div>
              ) : null}
            </div>
          </Card>
        </div>

        {current ? (
          <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-40 max-xl:overflow-y-auto max-xl:bg-black/40 max-xl:p-3 max-md:z-[60] max-md:bg-[linear-gradient(#2a0b10_0_40px,#fff_40px)] max-md:!p-0 max-md:!pt-[10px]", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}>
            <OrderCard order={current} onClose={() => setSheet(false)} />
          </div>
        ) : null}
      </div>
    </Page>
  );
}

const escape = (value: string) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

/** One order in full: who, where, what, the steps it went through, and what to do next. */
function OrderCard({ order, onClose }: { order: Order; onClose: () => void }) {
  const { toast } = useApp();
  const setStatus = useOrderStatus();
  const site = useSite();
  const accent = useAccent();
  const imageOf = useImageOf();
  const [menu, setMenu] = useState(false);
  const mark = useSyncExternalStore(subscribe, readKitchen, () => EMPTY).marks[order.id];
  const hour = (time?: number) => (time ? new Date(time).toTimeString().slice(0, 5) : "");
  const [cancel, setCancel] = useState("");
  const steps = stepsOf(order);
  const reached = steps.findIndex(([status]) => status === order.status);
  const count = dishesOf(order).reduce((sum, item) => sum + item.qty, 0);
  const goods = dishesOf(order).reduce((sum, item) => sum + item.price * item.qty, 0);
  const closed = order.status === "bekor" || order.status === "yakunlangan";
  const choices = steps.filter(([status]) => status !== order.status);
  const date = order.at ? new Date(order.at) : null;
  const when = date ? `${dayOf(date)} • ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}` : order.time;

  const summary = [
    `${site.name} — buyurtma #${order.number}`,
    `${order.customer}, ${order.phone}`,
    order.address ? `Manzil: ${order.address}` : "Olib ketish",
    ...order.items.map((item) => `• ${item.name} × ${item.qty}${item.price ? ` — ${som(item.price * item.qty)}` : ""}`),
    `Jami: ${som(order.total)} (${PAY[order.payment]})`,
    order.note ? `Izoh: ${order.note}` : "",
  ].filter(Boolean).join("\n");

  const move = (status: OrderStatus) => {
    setMenu(false);
    if (status === "jarayonda") markKitchen(order.id, "start");
    if (status === "tayyor") markKitchen(order.id, "ready");
    void setStatus(order.id, status); toast("success", `#${order.number}: ${foodStatus[status]}`); };
  const print = () => {
    const page = window.open("", "_blank", "width=380,height=640");
    if (!page) { toast("error", "Brauzer yangi oynani to'sdi. Ruxsat bering va qayta bosing."); return; }
    page.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Chek #${escape(order.number)}</title><style>body{font:14px/1.45 monospace;margin:16px;color:#000}h1{font-size:18px;text-align:center;margin:0 0 4px}p{margin:0}.c{text-align:center}hr{border:0;border-top:1px dashed #000;margin:10px 0}.r{display:flex;justify-content:space-between;gap:8px}b{font-size:16px}</style></head><body>
<h1>${escape(site.name)}</h1>${site.phone ? `<p class="c">${escape(site.phone)}</p>` : ""}<hr>
<p>Buyurtma #${escape(order.number)}</p><p>${escape(when)}</p><p>${escape(order.customer)}, ${escape(order.phone)}</p>${order.address ? `<p>${escape(order.address)}</p>` : "<p>Olib ketish</p>"}<hr>
${order.items.map((item) => `<div class="r"><span>${escape(item.name)} × ${item.qty}</span><span>${item.price ? escape(som(item.price * item.qty)) : ""}</span></div>`).join("")}<hr>
<div class="r"><b>Jami</b><b>${escape(som(order.total))}</b></div><p>To'lov: ${PAY[order.payment]}</p>${order.note ? `<hr><p>Izoh: ${escape(order.note)}</p>` : ""}<hr><p class="c">Rahmat!</p>
<script>window.onload=function(){window.print()}</script></body></html>`);
    page.document.close();
  };

  return (
    <Card className="relative space-y-[14px] max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:space-y-[11px] max-md:rounded-b-none max-md:rounded-t-[24px] max-md:px-[14px] max-md:pb-[22px] max-md:pt-[16px] xl:sticky xl:top-[11px]">
      <button type="button" aria-label="Yopish" onClick={onClose} className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-slate-100 max-md:hidden xl:hidden"><X className="size-4" /></button>
      <div className="flex flex-wrap items-start gap-3 pr-8 max-md:flex-nowrap max-md:pr-0 xl:pr-0">
        <button type="button" aria-label="Orqaga" onClick={onClose} className="-ml-1 grid size-[38px] shrink-0 place-items-center md:hidden"><ArrowLeft className="size-[26px] text-ink" /></button>
        <div className="mr-auto min-w-0">
          <div className="flex items-center gap-2"><h2 className="text-[24px] font-bold tracking-[-0.03em] text-ink max-md:text-[26px]">Buyurtma #{order.number}</h2>
            <button type="button" aria-label="Nusxa olish" onClick={() => { void navigator.clipboard?.writeText(summary); toast("success", "Buyurtma matni nusxalandi"); }} className="grid size-8 place-items-center rounded-[8px] hover:bg-slate-100"><Copy className="size-[18px] text-muted" /></button>
          </div>
          <p className="flex items-center gap-1.5 text-[14px] text-muted max-md:text-[15px]"><CalendarDays className="size-4 max-md:size-[19px]" style={{ color: accent }} /> {when}</p>
        </div>
        <div className="flex flex-col items-end gap-2 max-md:pt-[34px]">
          <span className="md:hidden [&>span]:h-[34px] [&>span]:rounded-full [&>span]:bg-[#ff8a1e] [&>span]:px-[12px] [&>span]:text-[15px] [&>span]:text-white [&_svg]:size-[18px]"><StatusChip status={order.status} /></span>
          <span className={cn("max-md:hidden inline-flex items-center gap-1.5 h-[34px] rounded-[12px] px-4 text-[17.5px] font-medium", order.status === "bekor" ? "bg-slate-100 text-slate-500" : "text-white")} style={order.status === "bekor" ? undefined : { background: looks[order.status][0] }}>{foodStatus[order.status]}</span>
          <span className="inline-flex items-center gap-1.5 max-md:hidden rounded-full bg-[#ffe9e3] px-3 py-1 text-[13px] font-semibold text-[#c42b12]">{delivery(order) ? <><Bike className="size-4" /> Yetkazib berish</> : <><Store className="size-4" /> Olib ketish</>}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-line/60 pt-4 max-md:rounded-[15px] max-md:border max-md:border-line/70 max-md:p-[12px]">
        <span className="grid size-[48px] shrink-0 place-items-center rounded-full bg-[#ffe6e4] text-[color:var(--food)]"><User className="size-[26px]" /></span>
        <div className="min-w-0 flex-1"><b className="block truncate text-[17px] text-ink">{order.customer}</b><span className="flex items-center gap-1.5 text-[14px] text-body"><Phone className="size-3.5" style={{ color: accent }} /> {order.phone}</span></div>
        <a href={`tel:${order.phone.replace(/[^\d+]/g, "")}`} aria-label="Qo'ng'iroq qilish" className="grid h-[46px] w-[48px] place-items-center rounded-[12px] border border-line text-[color:var(--food)]"><Phone className="size-[22px]" fill="currentColor" /></a>
        <a href={`https://t.me/+${order.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="Telegramda yozish" className="grid h-[46px] w-[48px] place-items-center rounded-[12px] bg-[#efebfe] text-[#1b8df0]"><Send className="size-[22px]" fill="currentColor" /></a>
      </div>

      {order.address ? (
        <div className="flex flex-wrap items-start gap-3 border-t border-line/60 pt-4 max-md:items-center max-md:rounded-[15px] max-md:border max-md:border-line/70 max-md:p-[14px]">
          <MapPin className="mt-0.5 size-6 shrink-0" style={{ color: accent }} />
          <div className="min-w-[180px] flex-1"><b className="block text-[15px] text-ink">Yetkazib berish manzili</b><p className="text-[14px] text-body">{order.address}</p></div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.address)}`} target="_blank" rel="noreferrer" className="inline-flex h-[38px] items-center gap-1.5 rounded-full border px-3.5 text-[14px] font-semibold max-md:rounded-[12px]" style={{ borderColor: accent, color: accent }}><MapPin className="size-4" /> Xaritada ko&apos;rish</a>
        </div>
      ) : null}

      <div className="grid gap-4 border-t border-line/60 pt-[14px] max-md:gap-[11px] max-md:border-0 max-md:pt-0 md:grid-cols-[1.72fr_1fr]">
        <div className="max-md:contents">
        <div className="max-md:rounded-[15px] max-md:border max-md:border-line/70 max-md:p-[14px]">
          <div className="flex items-center justify-between"><b className="flex items-center gap-2 text-[16px] text-ink"><ShoppingBag className="size-5" style={{ color: accent }} /> Buyurtma tarkibi</b><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[12px] text-muted">{count} ta</span></div>
          <ul className="mt-2 space-y-2.5 max-md:space-y-0 max-md:divide-y max-md:divide-line/60 max-md:[&>li]:gap-[14px] max-md:[&>li]:py-[7px] max-md:[&>li]:text-[15.5px] max-md:[&_img]:size-[48px]">
            {dishesOf(order).map((item, index) => {
              const image = imageOf(item.name, item.image);
              return (
                <li key={index} className="flex items-center gap-2.5 text-[14px]">
                  {image ? <img src={image} alt="" className="size-[40px] shrink-0 rounded-[10px] object-cover" /> : <span className="grid size-[40px] shrink-0 place-items-center rounded-[10px] bg-[#fff1ea] font-bold text-[color:var(--food)]">{initial(item.name)}</span>}
                  <span className="min-w-0 flex-1"><b className="block truncate text-ink">{item.name}</b>{item.meta ? <span className="block truncate text-[12.5px] text-muted">{item.meta}</span> : null}</span>
                  <span className="whitespace-nowrap text-[13px] text-muted">{item.qty} dona</span>
                  <b className="whitespace-nowrap text-ink">{item.price ? som(item.price * item.qty) : "—"}</b>
                </li>
              );
            })}
          </ul>
          </div>
          <div className="mt-3 space-y-1 border-t border-line/60 pt-3 text-[14px] max-md:mt-0 max-md:space-y-[5px] max-md:rounded-[15px] max-md:border max-md:border-line/70 max-md:p-[14px] max-md:text-[15.5px]">
            <div className="flex justify-between"><span className="text-body">Taomlar jami:</span><b>{som(goods)}</b></div>
            {order.items.filter((item) => !isDish(item)).map((item) => <div key={item.name} className="flex justify-between gap-3"><span className="text-body">{item.name}:</span><b className="whitespace-nowrap">{item.price ? som(item.price) : item.meta || "—"}</b></div>)}
            <div className="flex justify-between"><span className="text-body">To&apos;lov turi:</span><b>{PAY[order.payment]}</b></div>
            <div className="flex items-end justify-between pt-1 max-md:!mt-[8px] max-md:items-center max-md:rounded-[12px] max-md:bg-[#ffe6e6] max-md:px-[12px] max-md:py-[5px] max-md:[&>b:first-child]:text-[18px] max-md:[&>b:first-child]:text-[#a30c0c]"><b className="text-[16px] text-ink">Jami summa:</b><b className="text-[24px] tracking-[-0.03em]" style={{ color: accent }}>{som(order.total)}</b></div>
          </div>
        </div>
        <div className={cn("space-y-4", !order.note && order.status !== "bekor" && "max-md:hidden")}>
          <div className={cn(order.status !== "bekor" && "max-md:hidden")}>
            <b className="text-[16px] text-ink">Buyurtma holati</b>
            {order.status === "bekor" ? <p className="mt-2 rounded-[12px] bg-slate-100 px-3 py-2 text-[14px] font-semibold text-slate-600">Buyurtma bekor qilingan</p> : (
              <ol className="mt-2">
                {steps.map(([status, label], index) => {
                  const done = index <= reached;
                  return (
                    <li key={status} className="relative flex gap-2.5 pb-4 last:pb-0">
                      {index < steps.length - 1 ? <span className="absolute left-[11px] top-[24px] h-[calc(100%-20px)] w-[2px]" style={{ background: index < reached ? accent : "#e5e7eb" }} /> : null}
                      <span className={cn("relative grid size-[24px] shrink-0 place-items-center rounded-full border-2", done ? "border-transparent text-white" : "border-slate-300 bg-white")} style={done ? { background: accent } : undefined}>{done ? <Check className="size-3.5" strokeWidth={3} /> : null}</span>
                      <span className="text-[14px]"><b className={done ? "text-ink" : "text-muted"}>{label}</b><span className="block text-[14px] text-muted">{index === 0 && date ? hour(date.getTime()) : done ? (status === "jarayonda" ? hour(mark?.start) : status === "tayyor" ? hour(mark?.ready) : "") : "—"}</span></span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
          {order.note ? <div className="rounded-[12px] bg-[#f6f3fd] p-3 text-[14.5px]"><b className="flex items-center gap-1.5 text-ink"><MessageSquareText className="size-4" style={{ color: accent }} /> Izoh</b><p className="mt-1 whitespace-pre-line text-body">{order.note}</p></div> : null}
        </div>
      </div>

      {order.status === "bekor" ? null : (
        <div className="rounded-[15px] border border-line/70 p-[14px] md:hidden"><b className="mb-[12px] flex items-center gap-[10px] text-[17px] text-ink"><ClipboardList className="size-[22px] text-[#ff7a0a]" /> Buyurtma holati</b><ol className="grid auto-cols-fr grid-flow-col">
          {steps.filter(([status]) => status !== "tayyor" || order.status === "tayyor").map(([status], index, list) => {
            const at = list.findIndex(([one]) => one === order.status);
            const time = index === 0 && date ? hour(date.getTime()) : index <= at ? (status === "jarayonda" ? hour(mark?.start) : status === "tayyor" ? hour(mark?.ready) : "") : "";
            return (
              <li key={status} className="relative text-center text-[14px] leading-[1.35]">
                {index ? <span className="absolute right-1/2 top-[11px] h-[3px] w-full" style={{ background: index <= at ? "linear-gradient(90deg,#f2170b,#ff8a1e)" : "#d9d9e6" }} /> : null}
                <span className={cn("relative z-[1] mx-auto grid size-[24px] place-items-center rounded-full border-[2.5px]", index < at ? "border-[#f2170b] bg-[#f2170b] text-white" : index === at ? "border-[#ff8a1e] bg-white" : "border-[#c9c9da] bg-white")}>{index < at ? <Check className="size-3.5" strokeWidth={3.4} /> : index === at ? <span className="size-[12px] rounded-full bg-[#ff8a1e]" /> : null}</span>
                <b className={cn("mt-[5px] block font-medium tracking-[-0.02em]", index <= at ? "text-ink" : "text-body")}>{status === "yangi" ? "Yaratildi" : status === "yakunlangan" && !delivery(order) ? "Berildi" : foodStatus[status]}</b><span className="text-muted">{time || "—"}</span>
              </li>
            );
          })}
        </ol></div>
      )}

      <div className="grid grid-cols-2 gap-2.5 border-t border-line/60 pt-4 max-md:border-0 max-md:pt-[6px] max-md:[&>a]:h-[47px] max-md:[&>a]:text-[16px] max-md:[&>button]:h-[47px] max-md:[&>button]:text-[16px] max-md:[&>div>button]:h-[47px] max-md:[&>div>button]:text-[16px]">
        {cancel === order.id ? (
          <div className="col-span-2 flex gap-2">
            <button type="button" onClick={() => setCancel("")} className="h-[48px] flex-1 rounded-[12px] border border-line text-[15px] font-semibold text-ink">Yo&apos;q, qoldirish</button>
            <button type="button" onClick={() => { setCancel(""); move("bekor"); }} className="h-[48px] flex-1 rounded-[12px] bg-[#d92d20] text-[15px] font-semibold text-white">Ha, bekor qilish</button>
          </div>
        ) : (
          <>
            <button type="button" disabled={closed} onClick={() => setCancel(order.id)} className="flex h-[41px] items-center max-md:order-3 max-md:col-span-2 max-md:!h-[40px] max-md:border-0 max-md:!text-[15px] justify-center gap-2 rounded-[12px] border border-[#e02020] text-[15px] font-semibold text-[#d63a1b] disabled:border-line disabled:text-muted"><X className="size-5" /> Bekor qilish</button>
            <div className="relative max-md:order-1 max-md:col-span-2">
              <button type="button" onClick={() => setMenu(!menu)} className="flex h-[41px] w-full items-center justify-center gap-2 rounded-[12px] text-[15px] font-semibold text-white max-md:!h-[52px] max-md:rounded-[14px] max-md:!text-[19px] max-md:![background:linear-gradient(180deg,#ff1f12,#d70a05)]" style={{ background: "linear-gradient(90deg,#e30b08,#8d0303)" }}>Holatni o&apos;zgartirish <ChevronDown className="size-5" /></button>
              {menu ? (
                <div className="absolute bottom-[47px] right-0 z-10 w-full min-w-[220px] overflow-hidden rounded-[12px] border border-line bg-white py-1 shadow-xl">
                  {choices.map(([status, label]) => <button key={status} type="button" data-move={status} onClick={() => move(status)} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-[14.5px] font-medium text-ink hover:bg-[#fff3ee]"><span className="size-2.5 rounded-full" style={{ background: looks[status][0] }} />{label}</button>)}
                </div>
              ) : null}
            </div>
          </>
        )}
        <button type="button" onClick={print} className="max-md:order-2 flex h-[41px] items-center justify-center gap-2 rounded-[12px] border border-line text-[15px] font-semibold text-ink"><Printer className="size-5" /> Chek chop etish</button>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(summary)}`} target="_blank" rel="noreferrer" className="max-md:order-2 flex h-[41px] items-center justify-center gap-2 rounded-[12px] border border-line text-[15px] font-semibold text-ink"><Send className="size-5" /> Telegramga yuborish</a>
      </div>
    </Card>
  );
}
