"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft, Box, CalendarDays, Check, ChevronDown, ChevronUp, Coins, Copy, Eye, FileText, MapPin, MoreHorizontal, Package, Pencil, Phone, Printer, RefreshCw, Search, Send, ShoppingBag, ShoppingCart, SlidersHorizontal, Truck, User, UserRound, Users, X, Zap, CircleCheck, Clock, Download,
} from "lucide-react";
import { downloadTable } from "@/lib/device";
import { FirstTwo } from "./first-two";
import { useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { goodsOf, numberOf, PAY_NAME, payState, STATUS, STEPS, type OrderCard } from "@/lib/atir";
import type { Order, OrderStatus, Product } from "@/lib/data/types";
import {
  Bottle, Card, Chips, clock, dateText, Face, growth, Growth, IconTile, mainBtn, PageHead, Pager, PayLogo, PhoneTop, Pill, SampleOffer, softBtn, somText, spaced, Stat, stickyPhone, Title, TopRight, useAtirData, useGo, whenText, type AtirApp,
} from "./atir-kit";

type Tab = "all" | "yangi" | "jarayonda" | "yolda" | "yakunlangan" | "bekor";
const TABS: Record<Tab, OrderStatus[]> = { all: [], yangi: ["yangi"], jarayonda: ["jarayonda", "tayyor"], yolda: ["yolda"], yakunlangan: ["yakunlangan"], bekor: ["bekor"] };
export const LOOK: Record<OrderStatus, [string, string, typeof Check]> = {
  yangi: ["bg-[#f1e6fb] text-[#6b2190]", "Yangi", Zap], jarayonda: ["bg-[#e3f6e6] text-[#1d8a3a]", "Tasdiqlangan", Check], tayyor: ["bg-[#fff0dc] text-[#d76b06]", "Jarayonda", RefreshCw],
  yolda: ["bg-[#e3eefe] text-[#1e5fd8]", "Yetkazilmoqda", Truck], yakunlangan: ["bg-[#e3f6e6] text-[#1d8a3a]", "Yakunlangan", Check], bekor: ["bg-[#ffe5e9] text-[#d3203f]", "Bekor qilingan", X],
};
export function StatusPill({ status, className }: { status: OrderStatus; className?: string }) {
  const [tone, text, Icon] = LOOK[status];
  return <span className={cn("inline-flex h-[32px] items-center gap-[7px] whitespace-nowrap rounded-full px-[13px] text-[14.5px] font-medium", tone, className)}><Icon className="size-[17px]" strokeWidth={2} />{text}</span>;
}
const PAY_TONE = { paid: "bg-[#e3f6e6] text-[#1d8a3a]", cash: "bg-[#e3f6e6] text-[#1d8a3a]", wait: "bg-[#fff0dc] text-[#c4610a]", back: "bg-[#f0eef4] text-[#5f5870]" };
export function PayCell({ order, card }: { order: Order; card?: OrderCard }) {
  const [state, text] = payState(order, card);
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-[7px] text-[15px] font-medium"><PayLogo id={order.payment} size={20} />{PAY_NAME[order.payment]}</div>
      <span className={cn("mt-[3px] inline-flex h-[22px] items-center gap-[4px] rounded-full px-[7px] text-[12.5px] font-medium", PAY_TONE[state])}>{state === "wait" ? <Clock className="size-[13px]" /> : <CircleCheck className="size-[13px]" />}{text}</span>
    </div>
  );
}

const PERIODS = [["oy", "Ushbu oy"], ["otgan", "O'tgan oy"], ["7", "So'nggi 7 kun"], ["30", "So'nggi 30 kun"], ["hammasi", "Butun davr"]] as const;
type Period = (typeof PERIODS)[number][0];
/** Start and end of the chosen period, and of the one before it. */
function spanOf(period: Period): [number, number, number, number] {
  const now = Date.now();
  const first = new Date(); first.setDate(1); first.setHours(0, 0, 0, 0);
  if (period === "oy") { const before = new Date(first); before.setMonth(before.getMonth() - 1); return [first.getTime(), now, before.getTime(), before.getTime() + (now - first.getTime())]; }
  if (period === "otgan") { const start = new Date(first); start.setMonth(start.getMonth() - 1); const prev = new Date(start); prev.setMonth(prev.getMonth() - 1); return [start.getTime(), first.getTime(), prev.getTime(), start.getTime()]; }
  if (period === "hammasi") return [0, now, 0, 0];
  const days = Number(period) * 86_400_000;
  return [now - days, now, now - 2 * days, now - days];
}
const inSpan = (order: Order, from: number, to: number) => { const at = order.at ? new Date(order.at).getTime() : Date.now(); return at >= from && at < to + 1; };

/** Opens a clean receipt and the browser's print window. */
export function printOrder(order: Order, number: string, shop: string) {
  const win = window.open("", "_blank", "width=420,height=640");
  if (!win) return;
  const row = (left: string, right: string) => `<tr><td>${left}</td><td style="text-align:right;white-space:nowrap">${right}</td></tr>`;
  const safe = (text: string) => text.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char] ?? char);
  win.document.write(`<!doctype html><title>${safe(number)}</title><style>body{font:14px system-ui;margin:24px;color:#111}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin:14px 0}td{padding:6px 0;border-bottom:1px dashed #ccc}.t td{font-weight:700;border:0;font-size:16px}</style><h1>${safe(shop)}</h1><p>Buyurtma ${safe(number)}<br>${safe(whenText(order.at) || order.time)}</p><p>${safe(order.customer)}<br>${safe(order.phone)}<br>${safe(order.address)}</p><table>${order.items.map((item) => row(`${safe(item.name)} × ${item.qty}`, somText(item.price * item.qty))).join("")}</table><table class="t">${row("Jami", somText(order.total))}</table><p>To'lov: ${PAY_NAME[order.payment]}</p><script>print()</script>`);
  win.document.close();
}
/** Copies the text for the customer and opens their Telegram. */
export function telegramTo(app: AtirApp, order: Order, number: string, shop: string) {
  const text = `Assalomu alaykum, ${order.customer.split(" ")[0]}! ${shop}: ${number} buyurtmangiz holati — ${STATUS[order.status]}. Jami: ${somText(order.total)}.`;
  void navigator.clipboard?.writeText(text).catch(() => undefined);
  const tg = app.data.people[order.phone]?.tg;
  window.open(tg ? `https://t.me/${tg.replace(/^@/, "")}` : `https://t.me/+${order.phone.replace(/\D/g, "")}`, "_blank", "noopener");
  app.toast("success", "Xabar matni nusxalandi, Telegramda joylang");
}

export function AtirOrders() {
  const params = useSearchParams();
  const page = params.get("raqam");
  const app = useAtirData();
  if (page) return <OrderPage app={app} id={page} />;
  return <OrderList app={app} />;
}

function OrderList({ app }: { app: AtirApp }) {
  const params = useSearchParams();
  const go = useGo();
  const site = useSite();
  const [period, setPeriod] = useState<Period>("oy");
  const [tab, setTab] = useState<Tab>(() => (params.get("holat") === "yangi" ? "yangi" : "all"));
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<"all" | "bugun" | "kecha" | "7">("all");
  const [pay, setPay] = useState("");
  const [filter, setFilter] = useState(false);
  const [pick, setPick] = useState("");
  const [closed, setClosed] = useState(false);
  const [marked, setMarked] = useState<string[]>([]);
  const [sheet, setSheet] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const orders = app.orders;
  const [from, to, prevFrom, prevTo] = spanOf(period);
  const now = orders.filter((order) => inSpan(order, from, to));
  const before = orders.filter((order) => inSpan(order, prevFrom, prevTo));
  const money = (list: Order[]) => list.filter((order) => order.status !== "bekor").reduce((sum, order) => sum + order.total, 0);
  const count = (statuses: OrderStatus[]) => orders.filter((order) => statuses.includes(order.status)).length;
  const day = (back: number) => { const date = new Date(); date.setDate(date.getDate() - back); date.setHours(0, 0, 0, 0); return date.getTime(); };
  const reset = <T,>(set: (value: T) => void) => (value: T) => { set(value); setPageNo(1); };
  const rows = (() => {
    const text = query.trim().toLowerCase();
    return orders.filter((order) => (tab === "all" || TABS[tab].includes(order.status))
      && (!text || `${numberOf(order, site.initials)} ${order.number} ${order.customer} ${order.phone.replace(/\s/g, "")}`.toLowerCase().includes(text.replace(/\s/g, "") ) || order.customer.toLowerCase().includes(text))
      && (!pay || order.payment === pay)
      && (range === "all" || (order.at && new Date(order.at).getTime() >= day(range === "bugun" ? 0 : range === "kecha" ? 1 : 7) && (range !== "kecha" || new Date(order.at).getTime() < day(0)))));
  })();
  const size = 7;
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const shown = rows.slice((pageNo - 1) * size, pageNo * size);
  const current = closed ? undefined : orders.find((order) => order.id === pick) ?? shown[0];
  const bulk = async (status: OrderStatus) => { for (const id of marked) await app.setStatus(id, status); app.toast("success", `${marked.length} ta buyurtma: ${STATUS[status]}`); setMarked([]); };
  const excel = () => downloadTable("buyurtmalar.csv", [["Raqam", "Sana", "Mijoz", "Telefon", "Mahsulotlar", "Summa", "To'lov", "Holat", "Manzil"], ...rows.filter((order) => !marked.length || marked.includes(order.id)).map((order) => [numberOf(order, site.initials), whenText(order.at) || order.time, order.customer, order.phone, goodsOf(order).map((item) => `${item.name} ×${item.qty}`).join(", "), order.total, PAY_NAME[order.payment], STATUS[order.status], order.address])]);
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PageHead icon={ShoppingCart} title="Buyurtmalar" sub={`${site.name} do'koniga kelgan barcha buyurtmalarni boshqaring.`}>
        <label className="relative flex h-[50px] items-center max-md:hidden">
          <CalendarDays className="pointer-events-none absolute left-[16px] size-[21px]" strokeWidth={1.7} />
          <select aria-label="Davr" value={period} onChange={(event) => setPeriod(event.target.value as Period)} className="h-full appearance-none rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-[44px] text-[16px] font-medium outline-none">{PERIODS.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
          <ChevronDown className="pointer-events-none absolute right-[14px] size-[19px]" />
        </label>
      </PageHead>
      {!orders.length ? <SampleOffer text="Hali buyurtma yo'q. Mijoz saytdan atir buyurtma qilsa, shu yerda chiqadi. Panel qanday ishlashini namunada ko'ring." /> : null}
      <div className="grid grid-cols-[255fr_145fr_150fr_160fr_630fr] gap-[12px] min-[1280px]:max-[1700px]:grid-cols-[1.3fr_1fr_1.1fr_1.1fr_2fr] max-xl:grid-cols-3 max-md:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={Box} label="Jami buyurtmalar" value={`${now.length} ta`} grow={growth(now.length, before.length)} />
        <Stat icon={Zap} label="Yangi" value={`${count(["yangi"])} ta`} />
        <Stat icon={RefreshCw} label="Jarayonda" value={`${count(["jarayonda", "tayyor"])} ta`} className="max-md:hidden" />
        <Stat icon={Truck} label="Yetkazilgan" value={`${now.filter((order) => order.status === "yakunlangan").length} ta`} tone="!bg-[#e5f7e8] !text-[#1d9a3e]" />
        <Card className="relative flex min-h-[90px] items-center gap-[14px] overflow-hidden px-[16px] max-md:min-h-[74px] max-md:px-[11px]">
          <IconTile icon={Coins} size={52} className="max-md:!size-[40px]" />
          <div className="relative z-10 min-w-0"><div className="text-[14.5px] font-medium max-md:text-[13px]">{period === "oy" ? "Oylik tushum" : "Tushum"}</div><div className="flex flex-wrap items-center gap-x-[12px]"><b className="whitespace-nowrap text-[27px] md:max-lg:text-[20px] font-bold tracking-[-0.03em] max-md:text-[14px] max-md:tracking-[-0.04em]">{somText(money(now))}</b><Growth value={growth(money(now), money(before))} /></div></div>
          <img src="/design/atir/banner-buyurtma.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[44%] max-[1799px]:w-[27%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_45%)] max-xl:hidden" />
        </Card>
      </div>
      <div className={cn("grid items-start gap-[18px]", current ? "grid-cols-[minmax(0,1fr)_380px] max-xl:grid-cols-1" : "grid-cols-1")}>
        <div className="@container min-w-0 space-y-[14px]">
          <Chips small label="Buyurtma holati" value={tab} set={reset(setTab)} items={[["all", `Hammasi (${orders.length})`], ["yangi", `Yangi (${count(["yangi"])})`, <span key="d" className="size-[10px] rounded-full bg-[#a29bb0]" />], ["jarayonda", `Tasdiqlangan (${count(["jarayonda", "tayyor"])})`, Check], ["yolda", `Yetkazilmoqda (${count(["yolda"])})`, Truck], ["yakunlangan", `Yakunlangan (${count(["yakunlangan"])})`, Check], ["bekor", `Bekor qilingan (${count(["bekor"])})`, X]]} />
          <div className="relative flex gap-[12px] max-md:gap-[8px]">
            <label className="relative flex h-[50px] min-w-0 flex-1 items-center"><Search className="pointer-events-none absolute left-[16px] size-[21px]" /><input type="search" aria-label="Qidirish" value={query} onChange={(event) => reset(setQuery)(event.target.value)} placeholder="Buyurtma raqami, mijoz ismi yoki telefoni..." className="h-full w-full rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-3 text-[15.5px] outline-none placeholder:text-[#6f6880] focus:border-[#8a3db0]" /></label>
            <label className="relative flex h-[50px] w-[245px] items-center max-md:hidden"><CalendarDays className="pointer-events-none absolute left-[16px] size-[21px]" strokeWidth={1.7} /><select aria-label="Sana oralig'i" value={range} onChange={(event) => reset(setRange)(event.target.value as typeof range)} className="h-full w-full appearance-none rounded-[13px] border border-[#ebe2f3] bg-white pl-[48px] pr-[40px] text-[15.5px] outline-none"><option value="all">Sana oralig&apos;i</option><option value="bugun">Bugun</option><option value="kecha">Kecha</option><option value="7">So&apos;nggi 7 kun</option></select><ChevronDown className="pointer-events-none absolute right-[14px] size-[19px]" /></label>
            <button type="button" aria-label="Filtr" aria-expanded={filter} onClick={() => setFilter(!filter)} className={cn(softBtn, "size-[50px] shrink-0 px-0", pay && "border-[#8a3db0] text-[#6b2190]")}><SlidersHorizontal className="size-[21px]" /></button>
            {filter ? (
              <div className="absolute right-0 top-[58px] z-20 w-[250px] rounded-[16px] border border-[#f0e8f6] bg-white p-[10px] shadow-[0_16px_40px_rgba(60,20,90,.16)]">
                <b className="px-2 text-[14px] text-[#5f5870]">To&apos;lov usuli</b>
                {[["", "Hammasi"], ["click", "Click"], ["payme", "Payme"], ["naqd", "Naqd"], ["uzum", "Uzum"]].map(([key, text]) => <button key={key} type="button" onClick={() => { reset(setPay)(key); setFilter(false); }} className="mt-1 flex w-full items-center gap-[10px] rounded-[10px] px-[10px] py-[8px] text-left text-[15px] hover:bg-[#f8f2fc]">{key ? <PayLogo id={key} size={18} /> : null}<span className="flex-1">{text}</span>{pay === key ? <Check className="size-[17px] text-[#6b2190]" /> : null}</button>)}
              </div>
            ) : null}
          </div>
          {marked.length ? (
            <div className="flex flex-wrap items-center gap-[10px] rounded-[14px] bg-[#f4ecfb] px-[14px] py-[10px] text-[15px]">
              <b className="mr-auto">{marked.length} ta tanlandi</b>
              <button type="button" onClick={() => bulk("jarayonda")} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Check className="size-4" />Tasdiqlash</button>
              <button type="button" onClick={() => bulk("yolda")} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Truck className="size-4" />Yetkazishga</button>
              <button type="button" onClick={() => bulk("yakunlangan")} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><CircleCheck className="size-4" />Yakunlash</button>
              <button type="button" onClick={excel} className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Download className="size-4" />Excel</button>
              <button type="button" aria-label="Tanlovni bekor qilish" onClick={() => setMarked([])} className="grid size-[34px] place-items-center rounded-full hover:bg-white"><X className="size-[18px]" /></button>
            </div>
          ) : null}
          <Card className="overflow-hidden max-md:border-0 max-md:bg-transparent max-md:shadow-none">
            <div className="grid grid-cols-[34px_100px_minmax(150px,1fr)_minmax(190px,1.15fr)_86px_104px_148px_38px] @max-[1000px]:@min-[600px]:grid-cols-[34px_92px_minmax(140px,1fr)_50px_96px_100px_140px_38px] items-center gap-x-[8px] border-b border-[#f3edf8] px-[12px] py-[12px] text-[14.5px] font-semibold max-md:hidden">
              <input type="checkbox" aria-label="Hammasini tanlash" checked={Boolean(shown.length) && shown.every((order) => marked.includes(order.id))} onChange={(event) => setMarked(event.target.checked ? [...new Set([...marked, ...shown.map((order) => order.id)])] : marked.filter((id) => !shown.some((order) => order.id === id)))} className="size-[20px] accent-[#6b2190]" />
              <span>Buyurtma №</span><span>Mijoz</span><span className="@max-[1000px]:hidden">Mahsulotlar</span><span className="hidden @max-[1000px]:@min-[600px]:block" aria-hidden></span><span>Summa</span><span>To&apos;lov holati</span><span>Buyurtma holati</span><span className="justify-self-end whitespace-nowrap">Amallar</span>
            </div>
            {shown.map((order) => {
              const goods = goodsOf(order);
              const on = current?.id === order.id;
              return (
                <div key={order.id} className={cn("relative grid cursor-pointer grid-cols-[34px_100px_minmax(150px,1fr)_minmax(190px,1.15fr)_86px_104px_148px_38px] @max-[1000px]:@min-[600px]:grid-cols-[34px_92px_minmax(140px,1fr)_50px_96px_100px_140px_38px] items-center gap-x-[8px] border-b border-[#f6f1fa] px-[12px] py-[10px] last:border-0 max-md:mb-[10px] max-md:grid-cols-[22px_42px_minmax(0,1fr)_auto] max-md:gap-x-[10px] max-md:gap-y-[6px] max-md:px-[10px] max-md:rounded-[18px] max-md:border max-md:border-[#f0e8f6] max-md:bg-white max-md:py-[12px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]", on ? "bg-[#f6edfc] max-md:bg-[#faf4fe]" : "hover:bg-[#fcf9fe]")} onClick={() => { if (window.matchMedia("(max-width: 767px)").matches) { go({ raqam: order.id }); return; } setPick(order.id); setClosed(false); setSheet(true); }}>
                  <input type="checkbox" aria-label={`${numberOf(order, site.initials)} ni tanlash`} checked={marked.includes(order.id)} onClick={(event) => event.stopPropagation()} onChange={(event) => setMarked(event.target.checked ? [...marked, order.id] : marked.filter((id) => id !== order.id))} className="size-[20px] accent-[#6b2190] max-md:col-start-1 max-md:row-start-1" />
                  <div className="max-md:col-span-2 max-md:col-start-2 max-md:row-start-1 max-md:flex max-md:min-w-0 max-md:items-baseline max-md:gap-x-[8px]"><b className="block text-[15.5px] font-semibold max-md:shrink-0 max-md:text-[15px]">{numberOf(order, site.initials)}</b><span className="text-[14px] text-[#4f4860] max-md:truncate max-md:text-[13px]">{whenText(order.at) || order.time}</span></div>
                  <div className="min-w-0 max-md:col-span-2 max-md:col-start-3 max-md:row-start-2 max-md:self-end"><b className="block truncate text-[15.5px] font-semibold">{order.customer}</b><span className="flex items-center gap-[6px] truncate text-[14px] text-[#4f4860] max-md:overflow-visible max-md:whitespace-nowrap"><Phone className="size-[14px] shrink-0" />{order.phone}</span></div>
                  <div className="flex min-w-0 items-center gap-[10px] max-md:col-span-2 max-md:col-start-1 max-md:row-span-2 max-md:row-start-2 max-md:self-center max-md:justify-self-center"><span className="relative shrink-0"><Bottle src={goods[0]?.image} size={50} className="max-md:!size-[54px] max-md:!rounded-[12px]" />{goods.length > 1 ? <span className="absolute -bottom-[4px] -right-[6px] hidden h-[21px] min-w-[24px] place-items-center rounded-full bg-[#6b2190] px-[5px] text-[12px] font-semibold text-white ring-2 ring-white max-md:grid @max-[1000px]:grid">+{goods.length - 1}</span> : null}</span><span className="min-w-0 flex-1 text-[14.5px] leading-[1.3] max-md:hidden @max-[1000px]:hidden"><span className="block truncate">{goods[0]?.name.replace(/ (EDP|EDT|Parfum|EDC).*$/, "") ?? "—"}</span><span className="block truncate text-[#4f4860]">{goods[0]?.meta.replace(" • ", " ")}</span></span>{goods.length > 1 ? <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-[#f4ecfb] text-[13px] font-semibold max-md:hidden @max-[1000px]:hidden">+{goods.length - 1}</span> : null}</div>
                  <b className="text-[15.5px] font-semibold leading-[1.3] max-md:col-start-4 max-md:row-start-1 max-md:justify-self-end max-md:whitespace-nowrap max-md:text-right max-md:text-[15px] max-md:text-[#6b2190]">{spaced(order.total)}<br className="max-md:hidden" /><span className="md:hidden"> </span>so&apos;m</b>
                  <div className="max-md:hidden"><PayCell order={order} card={app.data.orders[order.id]} /></div>
                  <div className="max-md:col-start-3 max-md:row-start-3 max-md:self-center"><StatusPill status={order.status} className="max-md:h-[28px] max-md:px-[9px] max-md:text-[12.5px]" /></div>
                  <RowMenu app={app} order={order} number={numberOf(order, site.initials)} shop={site.name} />
                </div>
              );
            })}
            {!shown.length ? <p className="px-6 py-14 text-center text-[16px] text-[#5f5870]">{orders.length ? "Bu bo'yicha buyurtma topilmadi." : "Hali buyurtma yo'q."}</p> : null}
            <Pager page={pageNo} pages={pages} set={setPageNo} total={<>Jami: <b>{rows.length}</b> ta buyurtma</>} />
          </Card>
        </div>
        {current ? (
          <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-[60] max-xl:overflow-y-auto max-xl:bg-[#2a1238]/45 max-xl:p-4 max-md:bg-[#fbf8fd] max-md:p-0", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}>
            <Panel app={app} order={current} close={() => { setClosed(true); setSheet(false); }} back={() => setSheet(false)} open={() => go({ raqam: current.id })} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RowMenu({ app, order, number, shop }: { app: AtirApp; order: Order; number: string; shop: string }) {
  const [open, setOpen] = useState(false);
  const go = useGo();
  return (
    <div className="relative justify-self-end max-md:col-start-4 max-md:row-start-3" onClick={(event) => event.stopPropagation()}>
      <button type="button" aria-label={`${number} amallari`} aria-expanded={open} onClick={() => setOpen(!open)} className={cn(softBtn, "size-[38px] rounded-[11px] px-0")}><MoreHorizontal className="size-[20px]" /></button>
      {open ? (
        <div className="absolute right-0 top-[44px] z-30 w-[220px] rounded-[14px] border border-[#f0e8f6] bg-white p-[6px] text-[15px] shadow-[0_16px_40px_rgba(60,20,90,.16)]" onMouseLeave={() => setOpen(false)}>
          <button type="button" onClick={() => go({ raqam: order.id })} className="flex w-full items-center gap-[10px] rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]"><Eye className="size-[17px]" />To&apos;liq ochish</button>
          {(["jarayonda", "yolda", "yakunlangan", "bekor"] as const).filter((status) => status !== order.status).map((status) => <button key={status} type="button" onClick={() => { setOpen(false); void app.setStatus(order.id, status); }} className={cn("flex w-full items-center gap-[10px] rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]", status === "bekor" && "text-[#d3203f]")}>{(() => { const Icon = LOOK[status][2]; return <Icon className="size-[17px]" />; })()}{STATUS[status]}</button>)}
          <button type="button" onClick={() => { setOpen(false); printOrder(order, number, shop); }} className="flex w-full items-center gap-[10px] rounded-[9px] px-3 py-2 text-left hover:bg-[#f8f2fc]"><Printer className="size-[17px]" />Chop etish</button>
        </div>
      ) : null}
    </div>
  );
}

export function StatusSelect({ app, order, className }: { app: AtirApp; order: Order; className?: string }) {
  const [, , Icon] = LOOK[order.status];
  return (
    <label className={cn("relative flex h-[50px] items-center", className)}>
      <Icon className="pointer-events-none absolute left-[16px] size-[21px]" strokeWidth={1.8} />
      <select aria-label="Buyurtma holatini o'zgartirish" value={order.status} onChange={(event) => { void app.setStatus(order.id, event.target.value as OrderStatus); app.toast("success", `Holat: ${STATUS[event.target.value as OrderStatus]}`); }} className="h-full w-full appearance-none rounded-[13px] border border-[#ebe2f3] bg-white pl-[50px] pr-[44px] text-[17px] font-medium outline-none focus:border-[#8a3db0]">
        {(Object.keys(STATUS) as OrderStatus[]).map((status) => <option key={status} value={status}>{STATUS[status]}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-[16px] size-[20px]" />
    </label>
  );
}
const ROUND = "grid size-[44px] shrink-0 place-items-center rounded-full";
function Contact({ app, order }: { app: AtirApp; order: Order }) {
  const tg = app.data.people[order.phone]?.tg;
  return (
    <div className="flex gap-[10px]">
      <a href={`tel:${order.phone.replace(/\s/g, "")}`} aria-label="Qo'ng'iroq qilish" className={cn(ROUND, "bg-[#f4ecfb] text-[#6b2190]")}><Phone className="size-[21px]" /></a>
      <a href={tg ? `https://t.me/${tg}` : `https://t.me/+${order.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="Telegramda yozish" className={cn(ROUND, "bg-[#e3f1fe] text-[#1d8fe0]")}><Send className="size-[20px]" /></a>
    </div>
  );
}

/** The right side of the order list: one order at a glance. */
function Panel({ app, order, close, back, open }: { app: AtirApp; order: Order; close: () => void; back: () => void; open: () => void }) {
  const site = useSite();
  const number = numberOf(order, site.initials);
  const goods = goodsOf(order);
  const [list, setList] = useState(true);
  const [person, setPerson] = useState(true);
  const copy = () => { void navigator.clipboard?.writeText(order.address).catch(() => undefined); app.toast("success", "Manzil nusxalandi"); };
  return (
    <Card className="mx-auto w-full max-w-[460px] space-y-[12px] p-[18px] max-xl:mt-[40px] max-md:mt-0 max-md:min-h-full max-md:max-w-none max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:px-[14px] max-md:shadow-none">
      <div className="flex items-center gap-[10px] md:hidden"><button type="button" aria-label="Orqaga" onClick={back} className={cn(softBtn, "size-[50px] px-0")}><ArrowLeft className="size-[22px]" /></button><h2 className="flex-1 text-center text-[21px] font-bold">Buyurtma tafsilotlari</h2><button type="button" aria-label="To'liq ochish" onClick={open} className={cn(softBtn, "size-[50px] px-0")}><MoreHorizontal className="size-[22px]" /></button></div>
      <div className="flex items-start gap-2 max-md:rounded-[18px] max-md:bg-white max-md:p-[14px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]">
        <div className="min-w-0 flex-1"><h2 className="text-[22px] font-bold tracking-[-0.03em] max-md:hidden">Buyurtma tafsilotlari</h2><button type="button" onClick={open} className="text-[17px] font-medium hover:text-[#6b2190] max-md:text-[19px] max-md:font-bold">№ {number}</button><div className="text-[14px] text-[#5f5870] md:hidden">{whenText(order.at) || order.time}</div></div>
        <span className="md:hidden"><StatusPill status={order.status} /></span>
        <button type="button" aria-label="Yopish" onClick={close} className="grid size-[36px] place-items-center rounded-full hover:bg-[#f6f0fb] max-md:hidden"><X className="size-[22px]" /></button>
      </div>
      <div className={cn("flex h-[46px] items-center gap-[10px] rounded-[12px] px-[14px] text-[16px] max-md:hidden", LOOK[order.status][0])}><Truck className="size-[21px]" />Hozirgi holat: <b className="font-semibold">{LOOK[order.status][1]}</b></div>
      <div className="space-y-[7px] border-b border-[#f3edf8] pb-[12px] text-[15.5px] max-md:rounded-[18px] max-md:border-0 max-md:bg-white max-md:p-[14px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]">
        <button type="button" onClick={() => setPerson(!person)} className="flex w-full items-center gap-[10px] text-[16.5px] font-semibold"><User className="size-[20px] text-[#7a2a9b]" /><span className="flex-1 text-left">Mijoz ma&apos;lumotlari</span><ChevronUp className={cn("size-5 md:hidden", !person && "rotate-180")} /></button>
        {person ? <>
          <div className="flex items-center gap-[10px]"><div className="min-w-0 flex-1 space-y-[6px]">
            <Link href={`/kabinet/mijozlar?mijoz=${encodeURIComponent(order.phone)}`} className="flex items-center gap-[10px] hover:text-[#6b2190]"><Users className="size-[18px] shrink-0" />{order.customer}</Link>
            <div className="flex items-center gap-[10px]"><Phone className="size-[18px] shrink-0" />{order.phone}</div>
          </div><Contact app={app} order={order} /></div>
          <div className="pt-[6px]"><div className="flex items-center gap-[10px] font-semibold"><MapPin className="size-[19px] shrink-0 text-[#d3205e]" />Yetkazib berish manzili</div><div className="flex items-start gap-2 pl-[29px] text-[15px] leading-[1.4]"><span className="flex-1">{order.address || "Olib ketadi (manzil yo'q)"}</span>{order.address ? <button type="button" aria-label="Manzildan nusxa olish" onClick={copy} className="grid size-[32px] shrink-0 place-items-center rounded-[8px] hover:bg-[#f6f0fb]"><Copy className="size-[18px]" /></button> : null}</div></div>
          {order.note ? <div className="rounded-[10px] bg-[#fff8ea] px-[12px] py-[8px] text-[14.5px]">Izoh: {order.note}</div> : null}
        </> : null}
      </div>
      <div className="max-md:rounded-[18px] max-md:bg-white max-md:p-[14px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]">
        <button type="button" onClick={() => setList(!list)} className="flex w-full items-center gap-[10px] text-[16.5px] font-semibold"><Package className="size-[20px] text-[#7a2a9b]" /><span className="flex-1 text-left">Buyurtma tarkibi ({goods.length} ta)</span><ChevronDown className={cn("size-5 md:hidden", list && "rotate-180")} /></button>
        {list ? <div className="mt-[10px]"><FirstTwo word="atir" className="space-y-[8px]" button="bg-[#f4ecfb] text-[#6b2190] hover:bg-[#ebdcf7]">{goods.map((item, index) => <div key={index} className="flex items-center gap-[12px] text-[15px]"><Bottle src={item.image} size={60} /><span className="min-w-0 flex-1 leading-[1.3]"><span className="line-clamp-2">{item.name.replace(/ (EDP|EDT|Parfum|EDC).*$/, "")}</span><span className="text-[#4f4860]">{item.meta.replace(" • ", " ")}</span></span><span className="text-[#4f4860]">{item.qty} ×</span><b className="w-[110px] text-right font-semibold">{somText(item.price * item.qty)}</b></div>)}</FirstTwo></div> : null}
        <div className="mt-[12px] flex h-[48px] items-center rounded-[12px] bg-[#f4ecfb] px-[14px] text-[17px]"><span className="flex-1 font-medium">Jami summa:</span><b className="text-[19px] font-bold">{somText(order.total)}</b></div>
      </div>
      <div><b className="mb-[8px] block text-[16.5px] font-semibold">Buyurtma holatini o&apos;zgartirish</b><StatusSelect app={app} order={order} /></div>
      <button type="button" onClick={() => telegramTo(app, order, number, site.name)} className={cn(mainBtn, "h-[52px] w-full text-[17px]")}><Send className="size-[21px]" />Telegram orqali xabar yuborish</button>
      <div className="grid grid-cols-2 gap-[10px]">
        <a href={`tel:${order.phone.replace(/\s/g, "")}`} className={cn(softBtn, "h-[48px] text-[15px] font-medium")}><Phone className="size-[19px]" />Qo&apos;ng&apos;iroq qilish</a>
        <button type="button" onClick={() => printOrder(order, number, site.name)} className={cn(softBtn, "h-[48px] text-[15px] font-medium")}><Printer className="size-[19px]" />Buyurtmani chop etish</button>
      </div>
      <button type="button" onClick={open} className="w-full text-center text-[15px] font-semibold text-[#6b2190] hover:underline">To&apos;liq sahifada ochish →</button>
    </Card>
  );
}

/** A card that is always open on a computer and folds into one row on a phone. */
function Fold({ icon, title, side, children }: { icon: typeof Box; title: string; side?: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="p-[18px] max-md:p-[12px]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center text-left md:pointer-events-none"><Title icon={icon} title={title} className="flex-1 max-md:[&>span]:!size-[36px] max-md:[&>span]:!bg-transparent">{side}</Title><ChevronDown className={cn("size-[22px] md:hidden", open ? "rotate-180" : "-rotate-90")} /></button>
      <div className={cn(!open && "max-md:hidden")}>{children}</div>
    </Card>
  );
}

/** One order on its own page: goods with discounts, the steps it went through, payment and the owner's note. */
function OrderPage({ app, id }: { app: AtirApp; id: string }) {
  const site = useSite();
  const order = app.orders.find((one) => one.id === id || one.number === id);
  const card = order ? app.data.orders[order.id] : undefined;
  const [note, setNote] = useState<string | null>(null);
  if (!order) return <div className="grid min-h-[50vh] place-items-center text-center text-[17px]"><span>Buyurtma topilmadi.<Link href="/kabinet/buyurtmalar" className="mt-3 block font-semibold text-[#6b2190]">Buyurtmalarga qaytish</Link></span></div>;
  const number = numberOf(order, site.initials);
  const goods = goodsOf(order);
  const ride = order.items.find((item) => item.name === "Yetkazib berish");
  const promo = order.items.filter((item) => item.price < 0);
  const product = (name: string): Product | undefined => app.products.find((one) => name.startsWith(one.name) && (!one.volume || name.includes(one.volume)));
  const [payNow, payText] = payState(order, card);
  const step = (status: OrderStatus) => card?.history?.find((one) => one.status === status)?.at ?? (status === "yangi" ? order.at : undefined);
  const reached = STEPS.findIndex(([status]) => status === (order.status === "tayyor" ? "jarayonda" : order.status));
  return (
    <div className="space-y-[18px] max-md:space-y-[12px]">
      <PhoneTop title={`Buyurtma #${order.number}`} back="/kabinet/buyurtmalar"><RowMenu app={app} order={order} number={number} shop={site.name} /></PhoneTop>
      <div className="flex items-center justify-between max-md:hidden"><Link href="/kabinet/buyurtmalar" className={cn(softBtn, "h-[46px] px-[16px] text-[16px] font-medium")}><ArrowLeft className="size-[20px]" />Buyurtmalarga qaytish</Link><TopRight /></div>
      <div className="flex flex-wrap items-center gap-[16px] max-md:gap-[10px] max-md:rounded-[18px] max-md:bg-white max-md:p-[12px] max-md:shadow-[0_4px_16px_rgba(90,40,130,.06)]">
        <span className="grid size-[76px] shrink-0 place-items-center rounded-[18px] bg-[linear-gradient(135deg,#f7effd,#efe2fa)] text-[#7a2a9b] max-md:size-[52px]"><ShoppingBag className="size-[42px] max-md:size-[28px]" strokeWidth={1.4} /></span>
        <div className="max-md:min-w-0 max-md:flex-1"><h1 className="whitespace-nowrap text-[40px] font-bold tracking-[-0.04em] max-md:text-[19px]">Buyurtma #{order.number}</h1><div className="flex items-center gap-[10px] whitespace-nowrap text-[17px] text-[#3d3650] max-md:gap-[5px] max-md:text-[13px]"><CalendarDays className="size-[19px] max-md:size-[15px]" />{order.at ? `${dateText(order.at)}  •  ${clock(order.at)}` : order.time}</div></div>
        <span className={cn("inline-flex h-[46px] items-center gap-[10px] rounded-[14px] px-[20px] text-[18px] font-medium max-md:h-[34px] max-md:rounded-full max-md:px-[12px] max-md:text-[14px]", order.status === "yolda" ? "bg-[linear-gradient(90deg,#8a3db0,#6b2190)] text-white" : LOOK[order.status][0])}>{(() => { const Icon = LOOK[order.status][2]; return <Icon className="size-[22px]" />; })()}{LOOK[order.status][1]}</span>
        <div className="ml-auto flex gap-[12px] max-xl:flex-wrap max-md:ml-0 max-md:w-full">
          <StatusSelect app={app} order={order} className="w-[226px] max-md:h-[46px] max-md:min-w-0 max-md:flex-[1.15] max-md:[&_select]:!pl-[38px] max-md:[&_select]:!pr-[26px] max-md:[&_select]:!text-[14.5px]" />
          <button type="button" onClick={() => printOrder(order, number, site.name)} className={cn(softBtn, "h-[50px] px-[20px] text-[16.5px] font-medium max-md:h-[46px] max-md:flex-1 max-md:px-[10px] max-md:text-[15px]")}><Printer className="size-[21px]" />Chek chop etish</button>
          <button type="button" onClick={() => telegramTo(app, order, number, site.name)} className={cn(mainBtn, "h-[50px] px-[22px] text-[16.5px]", stickyPhone, "max-md:h-[54px] max-md:text-[18px]")}><Send className="size-[20px]" />Telegramga yuborish</button>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_500px] items-start gap-[22px] min-[1280px]:max-[1600px]:grid-cols-[minmax(0,1fr)_410px] max-xl:grid-cols-1 max-md:gap-[12px] max-md:pb-[70px]">
        <div className="space-y-[18px] max-md:space-y-[12px]">
          <Card className="p-[20px] max-md:p-[14px]">
            <Title icon={Box} title="Buyurtma tarkibi" />
            <div className="mt-[14px] grid grid-cols-[minmax(0,1.8fr)_90px_1fr_86px_1fr] items-center gap-x-[12px] rounded-[10px] bg-[#f8f3fc] px-[14px] py-[10px] text-[15px] font-semibold max-md:hidden"><span className="pl-[100px]">Mahsulot</span><span className="text-center">Miqdor</span><span className="text-center">Narx</span><span className="text-center">Chegirma</span><span className="text-right">Jami summa</span></div>
            <FirstTwo word="atir" button="bg-[#f4ecfb] text-[#6b2190] hover:bg-[#ebdcf7]">{goods.map((item, index) => {
              const full = product(item.name)?.price ?? item.price;
              const off = full > item.price ? Math.round((1 - item.price / full) * 100) : 0;
              return (
                <div key={index} className="grid grid-cols-[minmax(0,1.8fr)_90px_1fr_86px_1fr] items-center gap-x-[12px] border-b border-[#f3edf8] px-[14px] py-[12px] text-[17px] max-md:grid-cols-[1fr_auto] max-md:gap-y-1 max-md:px-0">
                  <div className="flex min-w-0 items-center gap-[16px]"><Bottle src={item.image} size={86} className="max-md:!size-[60px]" /><span className="min-w-0 leading-[1.3]"><b className="block font-semibold">{item.name.replace(/ \d+ ml$/, "")}</b>{item.meta ? <span className="mt-[6px] inline-block rounded-[8px] bg-[#f4ecfb] px-[8px] py-[2px] text-[14px]">{item.meta.split(" • ").pop()}</span> : null}</span></div>
                  <span className="text-center max-md:text-right">{item.qty} dona</span>
                  <span className="text-center max-md:hidden">{somText(full)}</span>
                  <span className="text-center max-md:hidden">{off ? <Pill tone="pink" className="h-[34px] px-[14px] text-[16px]">-{off}%</Pill> : "—"}</span>
                  <b className="text-right font-semibold max-md:col-span-2">{somText(item.price * item.qty)}</b>
                </div>
              );
            })}</FirstTwo>
            {promo.map((item, index) => <div key={index} className="flex justify-between border-b border-[#f3edf8] px-[14px] py-[10px] text-[16px] text-[#d3205e]"><span>{item.name}</span><b>{somText(item.price)}</b></div>)}
            {ride ? <div className="mt-[12px] flex h-[52px] items-center gap-[14px] rounded-[12px] border border-[#f0e8f6] px-[18px] text-[17px]"><Truck className="size-[23px]" /><span className="font-medium">Yetkazib berish</span><span className="flex-1 text-[#4f4860] max-md:hidden">{ride.meta || "Toshkent shahri ichida"}</span><b className="ml-auto font-medium">{somText(ride.price)}</b></div> : null}
            <div className="mt-[12px] flex h-[60px] items-center gap-[16px] rounded-[12px] bg-[#f4ecfb] px-[18px]"><Coins className="size-[28px] text-[#7a2a9b]" /><span className="flex-1 whitespace-nowrap text-[21px] font-semibold max-md:text-[17px]">Jami summa</span><b className="text-[28px] font-bold text-[#6b2190] max-md:text-[21px]">{somText(order.total)}</b></div>
          </Card>
          <Card className="p-[20px] max-md:p-[14px]">
            <Title icon={Clock} title="Buyurtma bosqichlari (tarixi)" />
            {order.status === "bekor" ? <p className="mt-[14px] rounded-[12px] bg-[#ffe5e9] px-[14px] py-[10px] text-[16px] text-[#d3203f]">Buyurtma bekor qilingan{step("bekor") ? ` — ${dateText(step("bekor")!, false)}, ${clock(step("bekor")!)}` : ""}.</p> : null}
            <ol className="mt-[22px] grid grid-cols-4 max-md:grid-cols-2 max-md:gap-y-4">
              {STEPS.map(([status, text], index) => {
                const done = order.status !== "bekor" && index <= reached;
                const at = step(status);
                const now = index === reached && order.status !== "yakunlangan";
                return (
                  <li key={status} className="relative flex flex-col items-center text-center">
                    {index ? <span className={cn("absolute right-1/2 top-[22px] h-[4px] w-full -translate-y-1/2 max-md:hidden", done ? (now ? "bg-[#8a3db0]" : "bg-[#22b14c]") : "bg-[#e9e3ef]")} /> : null}
                    <span className={cn("relative z-10 grid size-[44px] place-items-center rounded-full border-[3px]", done ? (now ? "border-[#e9d6f7] bg-[#8a3db0] text-white" : "border-[#d5f2dc] bg-[#22b14c] text-white") : "border-[#ddd5e6] bg-white")}>{done ? (now ? <Truck className="size-[20px]" /> : <Check className="size-[22px]" strokeWidth={3} />) : null}</span>
                    <b className="mt-[10px] text-[17px] font-semibold">{text}</b>
                    <span className="text-[15.5px] text-[#4f4860]">{done && at ? `${dateText(at, false)}, ${clock(at)}` : "—"}</span>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
        <div className="space-y-[16px] max-md:space-y-[12px]">
          <Fold icon={UserRound} title="Mijoz ma'lumotlari">
            <div className="mt-[12px] flex items-center gap-[16px]">
              <Face name={order.customer} photo={app.data.people[order.phone]?.photo} size={70} />
              <div className="min-w-0 flex-1 space-y-[5px] text-[16px]"><Link href={`/kabinet/mijozlar?mijoz=${encodeURIComponent(order.phone)}`} className="block truncate text-[21px] font-semibold hover:text-[#6b2190]">{order.customer}</Link><div className="flex items-center gap-[10px]"><Phone className="size-[18px]" />{order.phone}</div>{app.data.people[order.phone]?.tg ? <div className="flex items-center gap-[10px]"><Send className="size-[18px]" />@{app.data.people[order.phone]?.tg}</div> : null}</div>
              <Contact app={app} order={order} />
            </div>
          </Fold>
          <Fold icon={MapPin} title="Yetkazib berish manzili"><p className="mt-[10px] flex gap-[12px] pl-[4px] text-[16.5px] leading-[1.45]"><MapPin className="mt-[2px] size-[20px] shrink-0 text-[#7a2a9b]" />{order.address || "Mijoz o'zi olib ketadi."}</p></Fold>
          <Fold icon={FileText} title="To'lov ma'lumotlari">
            <div className="mt-[12px] flex items-center gap-[12px] text-[19px] font-semibold"><PayLogo id={order.payment} size={30} />{PAY_NAME[order.payment]}<span className="ml-auto"><Pill tone={payNow === "wait" ? "orange" : payNow === "back" ? "gray" : "green"}>{payNow === "wait" ? <Clock className="size-[15px]" /> : <Check className="size-[15px]" />}{payText}</Pill></span></div>
            <dl className="mt-[12px] space-y-[8px] text-[16px]">
              <div className="flex justify-between"><dt>To&apos;lov summasi:</dt><dd className="font-semibold">{somText(order.total)}</dd></div>
              {order.at ? <div className="flex justify-between"><dt>Buyurtma vaqti:</dt><dd>{dateText(order.at)}, {clock(order.at)}</dd></div> : null}
              {card?.tx ? <div className="flex items-center justify-between"><dt>Tranzaksiya ID:</dt><dd className="flex items-center gap-2">{card.tx}<button type="button" aria-label="Nusxa olish" onClick={() => { void navigator.clipboard?.writeText(card.tx!).catch(() => undefined); app.toast("success", "Nusxalandi"); }}><Copy className="size-[17px]" /></button></dd></div> : null}
            </dl>
            {payNow === "wait" ? <button type="button" onClick={() => { app.noteOrder(order.id, { paid: true }); app.toast("success", "To'lov qabul qilindi deb belgilandi"); }} className={cn(softBtn, "mt-[12px] h-[44px] w-full text-[15px]")}><Check className="size-[18px]" />To&apos;lov olindi deb belgilash</button> : null}
          </Fold>
          <Fold icon={FileText} title="Ichki izohlar" side={<span className="text-[13px] text-[#7d7590] max-md:hidden">Faqat siz ko&apos;rasiz</span>}>
            {note === null ? (
              <div className="mt-[12px] flex gap-[12px] rounded-[12px] border border-[#f0e8f6] p-[14px] text-[15.5px] leading-[1.45]"><FileText className="mt-[2px] size-[20px] shrink-0" /><p className="flex-1 whitespace-pre-line">{card?.note || "Izoh yo'q. Masalan: sovg'a qadoqda yuborish."}</p><button type="button" aria-label="Izohni tahrirlash" onClick={() => setNote(card?.note ?? "")} className={cn(softBtn, "size-[38px] px-0")}><Pencil className="size-[18px]" /></button></div>
            ) : (
              <div className="mt-[12px] space-y-[10px]"><textarea autoFocus aria-label="Ichki izoh" value={note} onChange={(event) => setNote(event.target.value.slice(0, 500))} rows={3} className="w-full rounded-[12px] border border-[#e6ddef] p-[12px] text-[15.5px] outline-none focus:border-[#8a3db0]" /><div className="flex justify-end gap-2"><button type="button" onClick={() => setNote(null)} className={cn(softBtn, "h-[42px] px-[16px]")}>Bekor</button><button type="button" onClick={() => { app.noteOrder(order.id, { note: note.trim() }); setNote(null); app.toast("success", "Izoh saqlandi"); }} className={cn(mainBtn, "h-[42px] px-[18px]")}>Saqlash</button></div></div>
            )}
          </Fold>
        </div>
      </div>
    </div>
  );
}
