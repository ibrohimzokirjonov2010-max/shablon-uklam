"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CalendarDays, Coins, Download, Eye, LineChart, Link2, Percent, ShoppingCart, Target, TrendingUp, Trophy, Send } from "lucide-react";
import { downloadTable } from "@/lib/device";
import { useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { goodsOf } from "@/lib/atir";
import type { Order } from "@/lib/data/types";
import { Bottle, Card, type AtirApp, dateText, Growth, growth, IconTile, mainBtn, PageHead, SampleOffer, somText, spaced, Title, useAtirData, useNow } from "./atir-kit";

const SPANS = [[7, "7 kun"], [30, "30 kun"], [90, "90 kun"], [365, "1 yil"]] as const;
const DAY = 86_400_000;

/** Numbers of the shop for the chosen days, against the days before them. */
export function AtirStats() {
  const app = useAtirData();
  const site = useSite();
  const [days, setDays] = useState<number>(30);
  const [bars, setBars] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const clockNow = useNow();
  const end = new Date(clockNow); end.setHours(23, 59, 59, 999);
  const start = end.getTime() - days * DAY + 1;
  const at = (order: Order) => (order.at ? new Date(order.at).getTime() : clockNow);
  const now = app.orders.filter((order) => at(order) >= start);
  const before = app.orders.filter((order) => at(order) >= start - days * DAY && at(order) < start);
  const money = (list: Order[]) => list.filter((order) => order.status !== "bekor").reduce((sum, order) => sum + order.total, 0);
  // Umumiy daromadga do'kon kassasidagi savdo ham qo'shiladi.
  const counter = (from: number, to: number) => app.data.sales.filter((sale) => !sale.back && new Date(sale.at).getTime() >= from && new Date(sale.at).getTime() < to).reduce((sum, sale) => sum + sale.total, 0);
  const shopNow = counter(start, end.getTime() + 1);
  const shopBefore = counter(start - days * DAY, start);
  // Saytga kirishlar hali hisoblanmaydi: namunada o'ylab topilgan raqam, haqiqiyda bo'sh.
  const visits = app.sample ? Math.round(now.length * 37.4) : 0;
  const visitsBefore = app.sample ? Math.round(before.length * 39.5) : 0;
  const rate = visits ? (now.length / visits) * 100 : 0;
  const rateBefore = visitsBefore ? (before.length / visitsBefore) * 100 : 0;
  // Grafik: kunlar (1 yilda haftalar).
  const step = days > 90 ? 7 : 1;
  const points = Array.from({ length: Math.ceil(days / step) }, (_, index) => {
    const from = start + index * step * DAY;
    const list = now.filter((order) => at(order) >= from && at(order) < from + step * DAY);
    return { from, money: money(list), count: list.length };
  });
  const top = (() => {
    const map = new Map<string, { qty: number; sum: number; image: string }>();
    for (const order of now.filter((one) => one.status !== "bekor")) for (const item of goodsOf(order)) { const old = map.get(item.name) ?? { qty: 0, sum: 0, image: item.image }; map.set(item.name, { qty: old.qty + item.qty, sum: old.sum + item.price * item.qty, image: old.image || item.image }); }
    const all = [...map.values()].reduce((sum, one) => sum + one.sum, 0);
    return [...map].sort((a, b) => b[1].qty - a[1].qty).slice(0, 5).map(([name, one]) => ({ name, ...one, share: all ? (one.sum / all) * 100 : 0 }));
  })();
  const export_ = () => downloadTable(`analitika-${days}-kun.csv`, [["Sana", "Buyurtmalar", "Daromad (so'm)"], ...points.map((point) => [dateText(new Date(point.from).toISOString()), point.count, point.money]), [], ["Mahsulot", "Sotuv soni", "Daromad", "Ulush %"], ...top.map((one) => [one.name, one.qty, one.sum, one.share.toFixed(1)])]);
  const range = `${dateText(new Date(start).toISOString(), false)} – ${dateText(end.toISOString())}`;
  const cards = [
    { icon: Eye, label: "Tashriflar", value: visits ? spaced(visits) : "—", grow: growth(visits, visitsBefore), was: visits ? `Oldingi davr: ${spaced(visitsBefore)}` : "Saytga kirishlar hali hisoblanmaydi" },
    { icon: ShoppingCart, label: "Buyurtmalar", value: spaced(now.length), grow: growth(now.length, before.length), was: `Oldingi davr: ${spaced(before.length)}` },
    { icon: Percent, label: "Konversiya", value: visits ? `${rate.toFixed(2).replace(".", ",")} %` : "—", grow: 0, pp: rate - rateBefore, was: visits ? `Oldingi davr: ${rateBefore.toFixed(2).replace(".", ",")} %` : "Tashriflar bilan birga chiqadi" },
    { icon: Coins, label: shopNow ? "Umumiy daromad (do'kon + onlayn)" : "Umumiy daromad", value: somText(money(now) + shopNow), grow: growth(money(now) + shopNow, money(before) + shopBefore), was: `Oldingi davr: ${somText(money(before) + shopBefore)}` },
  ];
  const maxMoney = Math.max(1, ...points.map((point) => point.money));
  const maxCount = Math.max(1, ...points.map((point) => point.count));
  const scaleMoney = nice(maxMoney);
  const scaleCount = nice(maxCount);
  const W = 1240, H = 190, L = 0;
  const x = (index: number) => L + (index + 0.5) * (W / points.length);
  const yMoney = (value: number) => H - (value / scaleMoney) * H;
  const yCount = (value: number) => H - (value / scaleCount) * H;
  const labelsEvery = Math.max(1, Math.round(points.length / 15));
  const traffic = [["Instagram", 42.3, "#c13fb8"], ["Telegram", 28.7, "#2f86f6"], ["Google (qidiruv)", 18.5, "#2fbf5b"], ["To'g'ridan-to'g'ri", 10.5, "#f6b73c"]] as const;
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PageHead icon={BarChart3} title="Analitika" sub={`${site.name} do'konining natijalari va o'sish dinamikasi.`} top={false}>
        <div className="flex flex-wrap items-center gap-[12px] max-md:order-last max-md:w-full">
          <div role="tablist" aria-label="Davr" className="flex rounded-[13px] border border-[#ebe2f3] bg-white p-[3px]">{SPANS.map(([value, text]) => <button key={value} type="button" role="tab" aria-selected={days === value} onClick={() => setDays(value)} className={cn("h-[42px] rounded-[10px] px-[18px] text-[16px] font-medium max-md:px-[12px] max-md:text-[14px]", days === value ? "bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white" : "hover:bg-[#f8f2fc]")}>{text}</button>)}</div>
          <span className="flex h-[50px] items-center gap-[10px] rounded-[13px] border border-[#ebe2f3] bg-white px-[16px] text-[16px] max-md:hidden"><CalendarDays className="size-[21px]" strokeWidth={1.7} />{range}</span>
          <button type="button" onClick={export_} className={cn(mainBtn, "h-[50px] px-[20px] text-[17px] max-md:hidden")}><Download className="size-[20px]" />Eksport (Excel)</button>
        </div>
      </PageHead>
      {!app.orders.length ? <SampleOffer text="Hali buyurtma yo'q, shuning uchun grafiklar bo'sh. Analitika qanday ko'rinishini namunada ko'ring." /> : null}
      <div className="grid grid-cols-4 gap-[14px] max-xl:grid-cols-2 max-md:gap-[10px]">
        {cards.map((card, index) => (
          <Card key={card.label} className="@container relative overflow-hidden px-[16px] py-[14px] max-md:px-[12px]">
            <div className="flex items-start gap-[14px] max-md:gap-[8px]">
              <IconTile icon={card.icon} size={58} className="max-md:!size-[40px]" />
              <div className="relative z-10 min-w-0"><div className="text-[16px] font-medium max-md:text-[13px]">{card.label}</div><div className="flex flex-wrap items-center gap-x-[10px]"><b className={cn("whitespace-nowrap font-bold tracking-[-0.03em]", card.value.length > 12 ? "text-[27px] @max-[300px]:text-[20px] max-md:text-[15px]" : "text-[29px] max-md:text-[19px]")}>{card.value}</b>{card.pp ? <span className={cn("inline-flex h-[26px] items-center rounded-full px-[9px] text-[13.5px] font-semibold", card.pp > 0 ? "bg-[#e3f7e6] text-[#1d9a3e]" : "bg-[#ffe7ea] text-[#d3284a]")}>{card.pp > 0 ? "↑ +" : "↓ "}{card.pp.toFixed(2).replace(".", ",")} p.p.</span> : <Growth value={card.grow} />}</div><div className="mt-[2px] text-[15px] text-[#3d3650] max-md:text-[12px]">{card.was}</div></div>
            </div>
            <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[56px] w-[110px] max-md:hidden"><path d={`M0 40 C40 38 60 ${30 - index * 3} 100 ${6 + index}`} fill="none" stroke="#d7b6ee" strokeWidth="1" /><path d={`M0 40 C40 38 60 ${30 - index * 3} 100 ${6 + index} V40Z`} fill={index === 2 ? "#ffd6ea" : "#ead6f8"} opacity=".8" /></svg>
          </Card>
        ))}
      </div>
      <Channels app={app} start={start} days={days} />
      <Card className="p-[16px] max-md:p-[12px]">
        <Title icon={TrendingUp} title="Daromad va buyurtmalar dinamikasi" sub={`So'nggi ${days === 365 ? "1 yil ichidagi haftalik" : `${days} kun ichidagi kunlik`} natijalar.`}>
          <div className="flex items-center gap-[18px] text-[15px] max-md:hidden"><span className="flex items-center gap-[8px]"><span className="size-[11px] rounded-full bg-[#9b5cd6]" />Daromad (so&apos;m)</span><span className="flex items-center gap-[8px]"><span className="size-[11px] rounded-full bg-[#e8338a]" />Buyurtmalar (ta)</span></div>
          <div className="flex rounded-[12px] border border-[#ebe2f3]">{([[true, BarChart3, "Ustunli grafik"], [false, LineChart, "Chiziqli grafik"]] as const).map(([on, Icon, name]) => <button key={name} type="button" aria-label={name} aria-pressed={bars === on} onClick={() => setBars(on)} className={cn("grid size-[44px] place-items-center rounded-[11px]", bars === on && "bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white")}><Icon className="size-[21px]" /></button>)}</div>
        </Title>
        <div className="mt-[14px] flex gap-[10px]">
          <div className="flex h-[200px] w-[78px] shrink-0 flex-col justify-between pb-[2px] text-right text-[13.5px] text-[#3d3650] max-md:w-[48px] max-md:text-[11px]">{[5, 4, 3, 2, 1, 0].map((part) => <span key={part}><span className="max-md:hidden">{spaced((scaleMoney / 5) * part)}</span><span className="md:hidden">{short((scaleMoney / 5) * part)}</span></span>)}</div>
          <div className="relative min-w-0 flex-1" onMouseLeave={() => setHover(null)}>
            <svg viewBox={`0 -6 ${W} ${H + 12}`} preserveAspectRatio="none" className="h-[200px] w-full">
              {[0, 1, 2, 3, 4, 5].map((part) => <line key={part} x1="0" x2={W} y1={(H / 5) * part} y2={(H / 5) * part} stroke="#f1ebf6" />)}
              {bars ? points.map((point, index) => <rect key={index} x={x(index) - (W / points.length) * 0.34} width={(W / points.length) * 0.68} y={yMoney(point.money)} height={H - yMoney(point.money)} rx="4" fill={hover === index ? "#a46ce0" : "#d6b8f1"} />) : <path d={`M${points.map((point, index) => `${x(index)} ${yMoney(point.money)}`).join(" L")} V${H} H${x(0)}Z`} fill="#ead6f8" opacity=".7" />}
              <polyline fill="none" stroke="#e8338a" strokeWidth="3" vectorEffect="non-scaling-stroke" points={points.map((point, index) => `${x(index)},${yCount(point.count)}`).join(" ")} />
              {hover !== null ? <line x1={x(hover)} x2={x(hover)} y1="0" y2={H} stroke="#8a3db0" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" /> : null}
              {points.map((point, index) => <rect key={`h${index}`} x={x(index) - W / points.length / 2} width={W / points.length} y="-6" height={H + 12} fill="transparent" onMouseEnter={() => setHover(index)} />)}
            </svg>
            {points.length <= 45 ? points.map((point, index) => <span key={`d${index}`} aria-hidden className="pointer-events-none absolute size-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-[#e8338a] bg-white" style={{ left: `${(x(index) / W) * 100}%`, top: `${((yCount(point.count) + 6) / (H + 12)) * 200}px` }} />) : null}
            {hover !== null ? <div className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-[10px] bg-[#2a1f33] px-[14px] py-[9px] text-[14px] leading-[1.5] text-white shadow-lg" style={{ left: `${(x(hover) / W) * 100}%` }}><b className="block">{dateText(new Date(points[hover].from).toISOString())}</b><span className="flex items-center gap-[6px]"><span className="size-[9px] rounded-full bg-[#b07be6]" />Daromad: <b>{somText(points[hover].money)}</b></span><span className="flex items-center gap-[6px]"><span className="size-[9px] rounded-full bg-[#e8338a]" />Buyurtmalar: <b>{points[hover].count} ta</b></span></div> : null}
            <div className="relative mt-[6px] h-[20px] text-[14px] text-[#3d3650] max-md:text-[11px]">{points.map((point, index) => (index % labelsEvery === 0 ? <span key={index} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(x(index) / W) * 100}%` }}>{dateText(new Date(point.from).toISOString(), false)}</span> : null))}</div>
          </div>
          <div className="flex h-[200px] w-[40px] shrink-0 flex-col justify-between pb-[2px] text-[13.5px] text-[#3d3650] max-md:hidden">{[5, 4, 3, 2, 1, 0].map((part) => <span key={part}>{Math.round((scaleCount / 5) * part)}</span>)}</div>
        </div>
      </Card>
      <div className="grid grid-cols-[1fr_1.02fr] gap-[14px] max-xl:grid-cols-1">
        <Card className="p-[16px]">
          <Title icon={Trophy} title="Eng ko'p sotilgan mahsulotlar" sub={`Sotuv hajmi bo'yicha TOP mahsulotlar (${days} kun).`}><Link href="/kabinet/mahsulotlar" className="flex items-center gap-1 text-[15.5px] font-semibold text-[#6b2190] max-md:hidden">Barcha mahsulotlar <ArrowRight className="size-[17px]" /></Link></Title>
          <div className="mt-[12px] grid grid-cols-[36px_minmax(0,1fr)_86px_130px_120px] gap-x-[10px] px-[4px] py-[8px] text-[14.5px] font-semibold max-md:hidden"><span>#</span><span className="pl-[56px]">Mahsulot nomi</span><span>Sotuv soni</span><span>Jami daromad</span><span>Ulush</span></div>
          {top.map((one, index) => (
            <div key={one.name} className="grid grid-cols-[36px_minmax(0,1fr)_86px_130px_120px] items-center gap-x-[10px] px-[4px] py-[6px] text-[15.5px] max-md:grid-cols-[30px_minmax(0,1fr)_auto]">
              <span className={cn("grid size-[26px] place-items-center rounded-full text-[13.5px] font-bold", index === 0 ? "bg-[#f8b500] text-white" : index === 1 ? "bg-[#c9c9d6] text-white" : index === 2 ? "bg-[#e59a54] text-white" : "bg-[#f1eef6]")}>{index + 1}</span>
              <span className="flex min-w-0 items-center gap-[12px]"><Bottle src={one.image} size={44} /><b className="truncate font-semibold">{one.name}</b></span>
              <span className="max-md:text-right">{one.qty} ta</span>
              <span className="max-md:hidden">{somText(one.sum)}</span>
              <span className="max-md:hidden"><span className="text-[14px]">{one.share.toFixed(1).replace(".", ",")} %</span><span className="mt-[3px] block h-[7px] rounded-full bg-[#eee7f4]"><span className="block h-full rounded-full bg-[linear-gradient(90deg,#8a3db0,#6b2190)]" style={{ width: `${Math.min(100, one.share * 4)}%` }} /></span></span>
            </div>
          ))}
          {!top.length ? <p className="py-10 text-center text-[15.5px] text-[#7d7590]">Bu davrda sotuv bo&apos;lmagan.</p> : null}
        </Card>
        <Card className="p-[16px]">
          <Title icon={Target} title="Trafik manbalari" sub="Mijozlar saytingizga qayerdan kirayotganini ko'ring." />
          {visits ? (
            <div className="mt-[16px] flex items-center gap-[24px] max-md:flex-col">
              <div className="relative size-[250px] shrink-0 max-md:size-[200px]">
                <svg viewBox="0 0 42 42" className="size-full -rotate-90">{traffic.reduce<[number, React.ReactNode[]]>(([offset, list], [name, share, color]) => [offset + share, [...list, <circle key={name} cx="21" cy="21" r="15.9" fill="none" stroke={color} strokeWidth="7" strokeDasharray={`${share} ${100 - share}`} strokeDashoffset={-offset} pathLength={100} />]], [0, []])[1]}</svg>
                <span className="absolute inset-0 grid place-items-center text-center"><span><b className="block text-[30px] font-bold tracking-[-0.03em]">{spaced(visits)}</b><span className="text-[17px]">tashrif</span></span></span>
              </div>
              <div className="w-full flex-1 rounded-[16px] border border-[#f0e8f6] p-[8px]">{traffic.map(([name, share, color]) => <div key={name} className="flex items-center gap-[12px] px-[10px] py-[12px] text-[16px]"><span className="grid size-[28px] place-items-center rounded-[8px] text-white" style={{ background: color }}>{name === "Telegram" ? <Send className="size-[16px]" /> : name.startsWith("To'g") ? <Link2 className="size-[16px]" /> : <b className="text-[13px]">{name[0]}</b>}</span><b className="flex-1 font-semibold">{name}</b><b className="w-[70px] text-right font-semibold">{spaced((visits * share) / 100)}</b><span className="w-[64px] text-right">{share.toFixed(1).replace(".", ",")} %</span></div>)}</div>
            </div>
          ) : <p className="mt-[16px] rounded-[14px] bg-[#faf6fd] px-[16px] py-[22px] text-[15.5px] leading-[1.5] text-[#4f4860]">Saytga kirishlar va ular qayerdan kelgani hali yig&apos;ilmayapti. Bu hisob ulangach, Instagram, Telegram va Google&apos;dan kelganlar shu yerda chiqadi.</p>}
        </Card>
      </div>
    </div>
  );
}
/** A round top for the axis: 4 280 000 -> 5 000 000. */
function nice(value: number) {
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((one) => one * power >= value / 1) ?? 10;
  return Math.max(5, step * power);
}
/** 25 000 000 -> "25 mln" for the narrow phone axis. */
function short(value: number) {
  return value >= 1_000_000 ? `${(value / 1_000_000).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} mln` : value >= 1000 ? `${Math.round(value / 1000)} ming` : String(value);
}

/** The shop counter against the site for the same days: where the money comes from now. */
function Channels({ app, start, days }: { app: AtirApp; start: number; days: number }) {
  const store = app.data.sales.filter((sale) => !sale.back && new Date(sale.at).getTime() >= start);
  const online = app.orders.filter((order) => order.status !== "bekor" && order.at && new Date(order.at).getTime() >= start);
  const storeSum = store.reduce((sum, sale) => sum + sale.total, 0);
  const onlineSum = online.reduce((sum, order) => sum + order.total, 0);
  const all = storeSum + onlineSum;
  const share = all ? Math.round((onlineSum / all) * 100) : 0;
  if (!all) return null;
  const side = (name: string, sum: number, count: number, tone: string, href: string) => (
    <Link href={href} className="flex min-w-0 flex-1 items-center gap-[12px] rounded-[14px] border border-[#f0e8f6] px-[14px] py-[12px] hover:bg-[#fcf9fe]">
      <span className={cn("size-[12px] shrink-0 rounded-full", tone)} />
      <span className="min-w-0 flex-1"><span className="block text-[14.5px] text-[#4f4860]">{name}</span><b className="block whitespace-nowrap text-[21px] font-bold tracking-[-0.03em] max-md:text-[17px]">{somText(sum)}</b><span className="text-[13.5px] text-[#5f5870]">{count} ta · o&apos;rtacha {somText(count ? sum / count : 0)}</span></span>
      <ArrowRight className="size-[18px] text-[#9b93a8]" />
    </Link>
  );
  return (
    <Card className="p-[16px] max-md:p-[12px]">
      <Title icon={Target} title="Do'kon va onlayn savdo" sub={`So'nggi ${days} kunda tushum qayerdan kelyapti.`} />
      <div className="mt-[12px] flex h-[12px] overflow-hidden rounded-full bg-[#f1e6fb]"><span className="bg-[linear-gradient(90deg,#7a2a9b,#561874)]" style={{ width: `${100 - share}%` }} /><span className="bg-[#3d8bf7]" style={{ width: `${share}%` }} /></div>
      <div className="mt-[12px] flex gap-[12px] max-md:flex-col">
        {side(`Do'kon kassasi · ${100 - share}%`, storeSum, store.length, "bg-[#6b2190]", "/kabinet/kassa")}
        {side(`Onlayn buyurtmalar · ${share}%`, onlineSum, online.length, "bg-[#3d8bf7]", "/kabinet/buyurtmalar")}
      </div>
    </Card>
  );
}
