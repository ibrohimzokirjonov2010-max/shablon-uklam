"use client";

import { useState } from "react";
import { BarChart3, CalendarDays, ChevronDown, ClipboardList, Clock, Coins, Crown, Download, Hamburger, Layers, MapPin, Motorbike, Receipt, RefreshCw, ShoppingCart, TrendingUp, User, Users, Zap } from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { Change, Card, FoodHead, Tile, Title, shortDay, foodStatus, looks, paid, useAccent } from "./food-admin";
import { Page, plainButton } from "./food-kit";
import { useImageOf } from "./food-orders";
import { dishesOf } from "@/lib/checkout";
import { useApp } from "@/lib/data/store";
import { useShopId } from "@/lib/sample-mode";
import { downloadTable, guestStore } from "@/lib/device";
import { allCategories, iconOf } from "@/lib/goods";
import { rideStore, teamStore } from "@/lib/team";
import { dayOf, timeOf } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, OrderStatus } from "@/lib/data/types";

const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const TABS = [["Umumiy tahlil", BarChart3], ["Sotuvlar", TrendingUp], ["Buyurtmalar", ShoppingCart], ["Mijozlar", Users], ["Taomlar", Hamburger], ["Kuryerlar", Motorbike], ["Hududlar", MapPin]] as const;
type Tab = (typeof TABS)[number][0];

export const short = (value: number): string => (value < 0 ? `−${short(-value)}` : value >= 1_000_000 ? `${+(value / 1_000_000).toFixed(1)} mln` : value >= 1000 ? `${+(value / 1000).toFixed(1)} ming` : String(value));
/** Five even, round steps that cover the highest value. */
export function ticksOf(top: number) {
  const rough = (Math.max(1, top) * 1.08) / 5;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = Math.max(1, [1, 2, 2.5, 5, 10].map((one) => one * power).find((one) => one >= rough) ?? rough);
  return Array.from({ length: 6 }, (_, index) => Math.round(index * step));
}
const sum = (list: Order[]) => list.reduce((total, order) => total + paid(order), 0);

function Empty({ text }: { text: string }) {
  return <p className="grid min-h-[150px] place-items-center px-4 text-center text-[14.5px] text-muted">{text}</p>;
}

/** Orders by the hour, with an axis and a label over the busiest one. */
function Hours({ bars, from, busy }: { bars: number[]; from: number; busy: number }) {
  const ticks = ticksOf(Math.max(...bars, 4)).filter((_, index) => index < 6);
  const high = ticks[ticks.length - 1];
  const [left, base, tall, wide] = [34, 190, 176, 430];
  const step = (wide - left) / bars.length;
  const y = (value: number) => base - (value / high) * tall;
  const at = busy - from;
  const tip = Math.min(Math.max(left + step * (at + 0.5) - 58, left), wide - 116);
  return (
    <svg viewBox={`0 0 ${wide} 214`} className="mt-1 block h-auto w-full" role="img" aria-label={busy >= 0 ? `Eng ko'p buyurtma ${busy}:00 – ${busy + 1}:00 oralig'ida` : "Buyurtma yo'q"}>
      <defs><linearGradient id="food-hours" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff3b35" /><stop offset="1" stopColor="#ff8a86" /></linearGradient><linearGradient id="food-busy" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f2100c" /><stop offset="1" stopColor="#ff5a52" /></linearGradient></defs>
      {ticks.map((tick) => <g key={tick}><line x1={left} x2={wide} y1={y(tick)} y2={y(tick)} stroke="#ece9f4" /><text x={left - 8} y={y(tick) + 4} fontSize="12" textAnchor="end" fill="#3f4363">{tick}</text></g>)}
      {bars.map((value, index) => <rect key={index} x={left + step * index + step * 0.16} y={y(value)} width={step * 0.68} height={base - y(value)} rx="2.5" fill={index === at ? "url(#food-busy)" : "url(#food-hours)"} opacity={index === at ? 1 : 0.35 + (value / high) * 0.6}><title>{`${index + from}:00, ${value} ta`}</title></rect>)}
      {bars.map((_, index) => (index % 2 === 0 ? <text key={index} x={left + step * (index + 0.5)} y="209" fontSize="12" textAnchor="middle" fill="#3f4363">{String(index + from).padStart(2, "0")}:00</text> : null))}
      {busy >= 0 ? <g style={{ filter: "drop-shadow(0 3px 8px rgba(60,20,60,.18))" }}><rect x={tip} y={Math.max(0, y(bars[at]) - 42)} width="116" height="38" rx="7" fill="#fff" /><text x={tip + 10} y={Math.max(0, y(bars[at]) - 42) + 15} fontSize="11.5" fill="#1b1c38">Eng faol vaqt</text><text x={tip + 10} y={Math.max(0, y(bars[at]) - 42) + 30} fontSize="13" fontWeight="600" fill="#1b1c38">{`${busy}:00 – ${busy + 1}:00`}</text></g> : null}
    </svg>
  );
}

/** Figures of the restaurant, all counted from its own orders. */
export function FoodStats() {
  const { orders, products, sections: blocks } = useApp();
  const activeSiteId = useShopId();
  const icons = new Map(allCategories(blocks, products).map((item) => [item.title, iconOf(item)]));
  const team = teamStore.use()[activeSiteId] ?? [];
  const rides = rideStore.use()[activeSiteId] ?? {};
  const guests = guestStore.use()[activeSiteId] ?? [];
  const accent = useAccent();
  const imageOf = useImageOf();
  const [days, setDays] = useState(30);
  const [tab, setTab] = useState<Tab>("Umumiy tahlil");
  const [money, setMoney] = useState(true);

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - days + 1);
  const before = new Date(start);
  before.setDate(before.getDate() - days);
  const time = (order: Order) => (order.at ? new Date(order.at).getTime() : 0);
  const now = orders.filter((order) => time(order) >= start.getTime());
  const old = orders.filter((order) => time(order) >= before.getTime() && time(order) < start.getTime());
  const real = now.filter((order) => order.status !== "bekor");
  const sales = real.filter((order) => order.total > 0);
  const oldSales = old.filter((order) => paid(order) > 0);
  const average = sales.length ? Math.round(sum(sales) / sales.length) : 0;
  const people = (list: Order[]) => new Set(list.map((order) => order.phone)).size;

  const points = Array.from({ length: days }, (_, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + index);
    const key = dayOf(date);
    const list = real.filter((order) => order.at && dayOf(new Date(order.at)) === key);
    return { label: `${date.getDate()}-${MONTHS[date.getMonth()]}`, value: money ? sum(list) : list.length };
  });
  const top = Math.max(...points.map((point) => point.value));
  const peak = points.findIndex((point) => point.value === top);
  const show = (value: number) => (money ? som(value) : `${value} ta`);

  const groups: [string, OrderStatus[], string][] = [[foodStatus.yakunlangan, ["yakunlangan"], looks.yakunlangan[0]], [foodStatus.yolda, ["yolda"], looks.yolda[0]], ["Oshxonada", ["jarayonda", "tayyor"], looks.jarayonda[0]], [foodStatus.yangi, ["yangi"], looks.yangi[0]], [foodStatus.bekor, ["bekor"], looks.bekor[0]]];
  const states = groups.map(([label, keys, color]) => ({ label, color, value: now.filter((order) => keys.includes(order.status)).length }));

  const dishes = new Map<string, { qty: number; total: number; image: string }>();
  const kinds = new Map<string, number>();
  for (const order of sales) for (const item of dishesOf(order)) {
    const dish = dishes.get(item.name) ?? { qty: 0, total: 0, image: imageOf(item.name, item.image) };
    dish.qty += item.qty;
    dish.total += item.price * item.qty;
    dishes.set(item.name, dish);
    const kind = products.find((product) => product.name === item.name)?.category || "Boshqa";
    kinds.set(kind, (kinds.get(kind) ?? 0) + item.price * item.qty);
  }
  const best = [...dishes].sort((a, b) => b[1].qty - a[1].qty);
  const sections = [...kinds].sort((a, b) => b[1] - a[1]);
  const goods = sections.reduce((total, [, value]) => total + value, 0);

  const hours = Array.from({ length: 24 }, (_, hour) => real.filter((order) => order.at && new Date(order.at).getHours() === hour).length);
  const busy = hours.some(Boolean) ? hours.indexOf(Math.max(...hours)) : -1;
  const from = Math.min(8, Math.max(0, hours.findIndex(Boolean)));
  const bars = hours.slice(from);

  const places = new Map<string, Order[]>();
  for (const order of real) if (order.address.trim()) { const name = order.address.split(",")[0].trim(); places.set(name, [...(places.get(name) ?? []), order]); }
  const areas = [...places].sort((a, b) => b[1].length - a[1].length);
  const buyers = new Map<string, number>();
  for (const order of real) buyers.set(order.phone, (buyers.get(order.phone) ?? 0) + 1);
  const again = buyers.size ? Math.round(([...buyers.values()].filter((value) => value > 1).length / buyers.size) * 100) : null;
  const span = `${busy}:00 – ${busy + 1}:00`;
  const growth = sum(oldSales) ? Math.round(((sum(sales) - sum(oldSales)) / sum(oldSales)) * 100) : null;
  const summary = real.length ? [growth === null ? "Oldingi davrda sotuv yo'q, shuning uchun solishtirib bo'lmaydi." : growth >= 0 ? `Sotuvlar ${growth}% ga oshgan.` : `Sotuvlar ${-growth}% ga kamaygan.`, busy >= 0 ? `Eng faol vaqt ${span}.` : "", best[0] ? `Eng ko'p sotilgan taom — ${best[0][0]}.` : ""].filter(Boolean).join(" ") : "Bu davrda buyurtma yo'q. Birinchi buyurtmadan keyin xulosa shu yerda chiqadi.";
  const see = (...names: Tab[]) => tab === "Umumiy tahlil" || names.includes(tab);

  const save = () => downloadTable(`analitika-${days}-kun.csv`, [["№", "Vaqt", "Mijoz", "Telefon", "Tarkib", "Summa", "Holat"], ...now.map((order) => [order.number, timeOf(order), order.customer, order.phone, order.items.map((item) => `${item.name} x${item.qty}`).join(", "), order.total, foodStatus[order.status]])]);
  const tiles = [
    ["Jami tushum", som(sum(sales)), sum(sales), sum(oldSales), Coins, "green"],
    ["Jami buyurtmalar", `${now.length} ta`, now.length, old.length, ShoppingCart, "red"],
    ["Faol mijozlar", `${people(now)} ta`, people(now), people(old), Users, "violet"],
    ["O'rtacha chek", average ? som(average) : "—", average, oldSales.length ? Math.round(sum(oldSales) / oldSales.length) : 0, Receipt, "orange"],
  ] as const;

  const period = <label className="relative flex h-[50px] items-center gap-3 rounded-[12px] border border-line bg-white pl-[14px] pr-9 text-ink max-md:shrink-0 max-md:gap-[9px] max-md:pl-[11px] max-md:pr-[30px]"><CalendarDays className="size-[22px]" /><span className="leading-[1.25]"><select aria-label="Davr" value={days} onChange={(event) => setDays(Number(event.target.value))} className="-ml-0.5 appearance-none bg-transparent text-[15px] font-medium outline-none after:absolute"><option value={7}>So&apos;nggi 7 kun</option><option value={30}>So&apos;nggi 30 kun</option><option value={90}>So&apos;nggi 90 kun</option></select><span className="block text-[13.5px] text-body">{shortDay(start)} – {shortDay(new Date())}<span className="max-md:hidden">, {new Date().getFullYear()}</span></span></span><ChevronDown className="pointer-events-none absolute right-3 size-4 max-md:right-[9px]" /></label>;
  const wide = tab !== "Umumiy tahlil";

  return (
    <Page red>
      <FoodHead icon={BarChart3} title="Analitika" sub="Biznesingiz ko'rsatkichlari, sotuvlar, buyurtmalar va mijozlar tahlili." brief="Sotuvlar, buyurtma va mijozlar tahlili"><span className="md:hidden">{period}</span></FoodHead>
      <div className="side-scroll mt-[12px] flex flex-wrap items-center gap-1 max-md:-mx-[14px] max-md:flex-nowrap max-md:gap-[8px] max-md:overflow-x-auto max-md:px-[14px] max-md:pb-[4px]">
        {TABS.map(([item, Icon]) => <button key={item} type="button" aria-pressed={tab === item} onClick={() => setTab(item)} className={cn("flex h-[45px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[13px] px-[15px] text-[16px] font-medium max-md:px-[14px]", tab === item ? "bg-[linear-gradient(90deg,#c40909,#5c0202)] text-white" : "text-ink hover:bg-white max-md:bg-white max-md:shadow-[0_2px_10px_rgba(70,40,90,.06)]")}><Icon className="size-[21px]" strokeWidth={1.8} />{item === "Umumiy tahlil" ? <>Umumiy<span className="max-md:hidden">tahlil</span></> : item}</button>)}
        <span className="flex-1 max-md:hidden" />
        <span className="max-md:hidden">{period}</span>
        <button type="button" onClick={save} className={cn(plainButton, "ml-2 h-[48px] px-4 text-[16px] font-medium max-md:hidden")}><Download className="size-5" /> Eksport (Excel)</button>
      </div>
      <div className="mt-[16px] grid grid-cols-2 gap-[10px] max-md:mt-[12px] md:gap-[14px] xl:grid-cols-4">
        {tiles.map(([label, value, current, past, icon, tone]) => <Tile key={label} phone="under" icon={icon} tone={tone} label={label} value={value} more={<Change now={current} before={past} title="Oldingi shuncha kunga nisbatan" />} />)}
      </div>

      <div className="mt-[16px] grid items-stretch gap-[14px] max-md:mt-[10px] max-md:grid-cols-2 max-md:gap-[10px] lg:grid-cols-2 xl:grid-cols-[repeat(24,minmax(0,1fr))]">
        {see("Sotuvlar") ? (
          <Card className="min-w-0 max-md:col-span-2 lg:col-span-2 xl:col-span-11">
            <Title icon={TrendingUp} text="Sotuvlar dinamikasi" right={<span className="flex rounded-[11px] bg-[#f4f4fa] p-1">{([[true, "Tushum"], [false, "Buyurtmalar"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={money === value} onClick={() => setMoney(value)} className={cn("h-[32px] rounded-[9px] px-3 text-[13.5px] font-semibold", money === value ? "bg-[linear-gradient(90deg,#d60b0b,#6b0303)] text-white" : "text-ink")}>{label}</button>)}</span>} />
            <b className="mt-[6px] block max-md:hidden text-[26px] font-bold leading-[1.25] tracking-[-0.03em] text-ink">{money ? som(sum(sales)) : `${real.length} ta`}</b>
            {oldSales.length ? <p className="flex items-center gap-1.5 text-[15.5px] text-body max-md:hidden"><Change now={money ? sum(sales) : real.length} before={money ? sum(oldSales) : oldSales.length} /> (oldingi {days} kunga nisbatan)</p> : null}
            <div className="mt-2"><AreaChart data={points} ticks={ticksOf(top)} format={money ? short : String} color={accent} width={610} height={206} font={13} labelEvery={days === 7 ? 1 : days === 30 ? 4 : 12} dots={days === 7} active={top ? peak : undefined} tip={top ? { title: points[peak].label, text: show(top) } : undefined} /></div>
          </Card>
        ) : null}
        {see("Buyurtmalar") ? (
          <Card className={cn("min-w-0 max-md:order-2 xl:col-span-6", wide ? "max-md:col-span-2" : "max-md:p-[13px] max-md:[&_h2]:text-[17px]")}>
            <Title icon={ClipboardList} text="Buyurtmalar holati" />
            <div className="mt-1.5 text-center"><Donut size={160} thickness={24} slices={now.length ? states : [{ label: "Bo'sh", value: 1, color: "#f1e7e2" }]}><span><b className="block text-[26px] leading-none text-ink">{now.length}</b><span className="text-[13.5px] text-muted">ta buyurtma</span></span></Donut></div>
            <ul className="mt-2 space-y-[3px] text-[15px] leading-[1.4] max-md:text-[14.5px] max-md:tracking-[-0.02em]">{states.map((item) => <li key={item.label} className="flex items-center gap-2.5"><span className="size-3 rounded-full" style={{ background: item.color }} /><span className="flex-1">{item.label}</span><b className="font-medium">{item.value} ta{now.length ? ` (${Math.round((item.value / now.length) * 100)}%)` : ""}</b></li>)}</ul>
          </Card>
        ) : null}
        {see("Taomlar") ? (
          <Card className={cn("min-w-0 max-md:order-1 xl:col-span-7", wide ? "max-md:col-span-2" : "max-md:p-[13px] max-md:[&_h2]:text-[17px] max-md:[&_li:nth-child(n+4)]:hidden max-md:[&_li>b]:hidden")}>
            <Title icon={Crown} text="Eng ko'p sotilgan taomlar" />
            {best.length ? <ul className="mt-2 divide-y divide-line/60">{best.slice(0, tab === "Taomlar" ? 20 : 5).map(([name, dish]) => <li key={name} className="flex items-center gap-3 py-[6px]"><img src={dish.image || "/design/st/blank.svg"} alt="" className="h-[42px] w-[62px] rounded-[10px] bg-[#f6efe9] object-cover" /><span className="min-w-0 flex-1"><b className="block truncate text-[14.5px] text-ink">{name}</b><span className="text-[13px] text-muted">{dish.qty} ta</span>{wide ? null : <span className="block truncate text-[14px] text-ink md:hidden">{som(dish.total)}</span>}</span><b className="whitespace-nowrap text-[14px]">{som(dish.total)}</b></li>)}</ul> : <Empty text="Hali sotuv yo'q." />}
          </Card>
        ) : null}
        {see("Buyurtmalar") ? (
          <Card className="min-w-0 max-md:order-4 max-md:col-span-2 xl:col-span-8">
            <Title icon={Clock} text="Buyurtmalar vaqt bo'yicha" />
            <Hours bars={bars} from={from} busy={busy} />
          </Card>
        ) : null}
        {see("Sotuvlar", "Taomlar") ? (
          <Card className="min-w-0 max-md:order-5 max-md:col-span-2 xl:col-span-8">
            <Title icon={Layers} text="Kategoriyalar bo'yicha sotuv" />
            {sections.length ? <ul className="mt-2 divide-y divide-line/60">{sections.slice(0, 6).map(([name, value]) => { const share = goods ? Math.round((value / goods) * 100) : 0; return <li key={name} className="flex items-center gap-3 py-[3px] text-[15.5px]"><span aria-hidden className="w-[28px] text-center text-[22px] leading-none">{icons.get(name) ?? "🍽️"}</span><span className="min-w-0 flex-1 truncate text-ink">{name}</span><span className="w-[60px]"><b>{share}%</b><span className="mt-1 block h-[4px] overflow-hidden rounded-full bg-[#ffe1dc]"><span className="block h-full rounded-full" style={{ width: `${share}%`, background: accent }} /></span></span><b className="w-[112px] whitespace-nowrap text-right font-semibold">{som(value)}</b></li>; })}</ul> : <Empty text="Hali sotuv yo'q." />}
          </Card>
        ) : null}
        {see("Mijozlar") ? (
          <Card className="min-w-0 max-md:order-3 max-md:col-span-2 xl:col-span-8">
            <Title icon={Users} text="Mijozlar tahlili" />
            <div className="mt-3 grid grid-cols-3 gap-2.5">{([[User, `${buyers.size}`, "Xarid qilgan"], [Crown, `${guests.filter((guest) => guest.level === "vip").length}`, "VIP mijozlar"], [RefreshCw, again === null ? "—" : `${again}%`, "Qayta buyurtma"]] as const).map(([Icon, value, label]) => <div key={label} className="flex gap-1.5 rounded-[14px] border border-line/70 px-2 py-3.5"><Icon className={cn("size-[22px] shrink-0", Icon === Crown ? "text-[#ff9a0c]" : Icon === RefreshCw ? "text-[#16a523]" : "text-[color:var(--food)]")} /><span className="min-w-0 leading-[1.3]"><b className="block text-[21px] font-bold leading-[1.15] text-ink">{value}</b><span className="whitespace-nowrap text-[12.5px] tracking-[-0.02em] text-body">{label}</span></span></div>)}</div>
            <div className="mt-3 rounded-[14px] bg-[#ffe5e5] p-4"><b className="flex items-center gap-2 text-[16px] text-ink"><Zap className="size-5 text-[color:var(--food)]" /> Asosiy xulosa</b><p className="mt-1.5 text-[14.5px] leading-relaxed text-[#5c241a]">{summary}</p></div>
          </Card>
        ) : null}
        {tab === "Kuryerlar" ? (
          <Card className="min-w-0 max-md:col-span-2 lg:col-span-2 xl:col-span-full">
            <Title icon={Motorbike} text="Kuryerlar" sub="Kim nechta buyurtma yetkazgani" />
            {team.some((one) => one.role === "Kuryer") ? <ul className="mt-2 divide-y divide-line/60">{team.filter((one) => one.role === "Kuryer").map((one) => { const mine = now.filter((order) => rides[order.id] === one.id && order.status === "yakunlangan"); return <li key={one.id} className="flex items-center gap-4 py-3 text-[15.5px]"><Motorbike className="size-6 text-[color:var(--food)]" /><b className="flex-1 font-medium text-ink">{one.name}</b><span>{mine.length} ta yetkazdi</span><b className="w-[150px] text-right font-semibold">{som(sum(mine))}</b></li>; })}</ul> : <Empty text="Kuryerlarni «Xodimlar» bo'limida qo'shing va «Yetkazib berish» da buyurtmaga biriktiring." />}
          </Card>
        ) : null}
        {tab === "Hududlar" ? (
          <Card className="min-w-0 max-md:col-span-2 lg:col-span-2 xl:col-span-full">
            <Title icon={MapPin} text="Hududlar" sub="Manzilning boshidagi tuman yoki mahalla bo'yicha" />
            {areas.length ? <ul className="mt-2 divide-y divide-line/60">{areas.slice(0, 15).map(([name, list]) => <li key={name} className="flex items-center gap-4 py-3 text-[15.5px]"><span className="w-[200px] truncate font-medium text-ink max-md:w-[130px]">{name}</span><span className="h-[8px] flex-1 overflow-hidden rounded-full bg-[#ffe4e4]"><span className="block h-full rounded-full bg-[#f2170b]" style={{ width: `${(list.length / areas[0][1].length) * 100}%` }} /></span><span className="w-[60px] text-right">{list.length} ta</span><b className="w-[130px] text-right font-semibold">{som(sum(list))}</b></li>)}</ul> : <Empty text="Bu davrda yetkazib berish buyurtmasi yo'q." />}
          </Card>
        ) : null}
      </div>
    </Page>
  );
}
