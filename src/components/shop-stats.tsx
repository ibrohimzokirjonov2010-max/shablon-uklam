"use client";

import { useMemo, useState } from "react";
import { BarChart3, Coins, RefreshCw, ShoppingBag, ShoppingCart, Trophy, UserPlus, Users } from "lucide-react";
import { Card, Empty, Grow, HUES, Head, Info, Period, Photo, Pill, Ring, Stat, Stats, Title, Trend, muted } from "./shop-kit";
import { cn } from "@/lib/cn";
import type { Order } from "@/lib/data/types";
import { money } from "@/lib/format";
import { useWords } from "@/lib/own";
import { cleanPhone } from "@/lib/phone";
import { growOf, periodOf, pointsOf, salesOf, sumOf, useShopData, type Point } from "@/lib/shop-panel";

const phones = (orders: Order[]) => [...new Set(orders.map((order) => cleanPhone(order.phone) || order.phone))];

export function ShopStats() {
  const app = useShopData();
  const { orders, products, style, clients } = app;
  const words = useWords();
  const [days, setDays] = useState(30);
  const [kind, setKind] = useState<"sum" | "count" | "people">("sum");
  const cash = (value: number) => money(value, style.currency);
  const view = useMemo(() => {
    const span = periodOf(orders, days);
    return { ...span, points: pointsOf(span.now, days), sales: salesOf(span.now, products) };
  }, [orders, products, days]);
  const { now, before, points, sales } = view;
  const mean = (list: Order[]) => { const paid = list.filter((order) => order.total); return paid.length ? sumOf(paid) / paid.length : 0; };
  const [people, past] = [phones(now), phones(before)];
  // "Qaytgan": shu davrda olgan va umuman ikki martadan ko'p olgan.
  const came = clients.filter((one) => people.includes(one.id));
  const back = came.filter((one) => one.count > 1).length;
  const share = came.length ? Math.round((back / came.length) * 100) : 0;
  const total = sales.cats.reduce((sum, [, value]) => sum + value, 0);
  const cats: [string, number][] = sales.cats.length > 6 ? [...sales.cats.slice(0, 5), ["Boshqa", sales.cats.slice(5).reduce((sum, [, value]) => sum + value, 0)]] : sales.cats;
  const top = points.reduce<Point | null>((best, point) => (point.sum > (best?.sum ?? 0) ? point : best), null);
  const grow = growOf(sumOf(now), sumOf(before));
  const word = words.one.toLowerCase();
  const lines = [
    top ? `Eng yaxshi kun ${top.label}: ${cash(top.sum)}, ${top.count} ta ${word}.` : "",
    sales.best[0] ? `Eng ko'p olingani "${sales.best[0].name}": ${sales.best[0].qty} ta.` : "",
    grow !== null && Math.round(grow) ? `Savdo oldingi ${days} kunga nisbatan ${Math.abs(Math.round(grow))}% ${grow > 0 ? "oshdi" : "kamaydi"}.` : "",
    came.length > 4 ? (share >= 40 ? `Mijozlarning ${share}% i qaytib kelgan, bu yaxshi.` : `Mijozlarning faqat ${share}% i qaytgan. Ularga promokod yuborib ko'ring.`) : "",
  ].filter(Boolean);
  return (
    <>
      <Head title="Statistika"><Period value={days} set={setDays} /></Head>
      <Stats>
        <Stat icon={ShoppingBag} label="Jami savdo" value={cash(sumOf(now))}><Grow value={grow} note="oldingidan" /></Stat>
        <Stat icon={ShoppingCart} tone="green" label={words.list} value={`${now.length} ta`}><Grow value={growOf(now.length, before.length)} note="oldingidan" /></Stat>
        <Stat icon={Users} tone="blue" label="Xarid qilgan mijozlar" value={`${people.length} ta`}><Grow value={growOf(people.length, past.length)} note="oldingidan" /></Stat>
        <Stat icon={Coins} tone="amber" label="O'rtacha chek" value={cash(Math.round(mean(now)))}><Grow value={growOf(mean(now), mean(before))} note="oldingidan" /></Stat>
      </Stats>
      {now.length ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <Card className="p-4 md:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-[20px] font-extrabold tracking-[-0.03em]">Savdo dinamikasi</h2><div role="group" aria-label="Ko'rsatkich" className="flex rounded-[12px] bg-[#F3F0FB] p-1 max-md:w-full">{([["sum", "Savdo"], ["count", words.list], ["people", "Mijozlar"]] as const).map(([id, label]) => <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)} className={cn("min-h-10 flex-1 rounded-[9px] px-4 text-[15px] font-bold", kind === id ? "bg-[#6A11E8] text-white" : "hover:bg-white")}>{label}</button>)}</div></div>
            <Trend height={290} points={points} pick={(point) => point[kind]} text={(point) => (kind === "people" ? [`${point.people} ta mijoz`, `${point.count} ta ${word}`] : kind === "count" ? [`${point.count} ta ${word}`, cash(point.sum)] : [cash(point.sum), `${point.count} ta ${word}`])} />
          </Card>
          <Card className="p-4 md:p-5">
            <Title>Kategoriyalar ulushi</Title>
            {total ? <div className="mt-5 flex flex-wrap items-center gap-6"><Ring size={176} parts={cats.map(([, value], index) => ({ value, color: HUES[index] }))}><span className="text-[19px] font-black leading-tight tracking-[-0.04em]">{total >= 1_000_000 ? String(Math.round(total / 100_000) / 10).replace(".", ",") : total >= 1000 ? Math.round(total / 1000) : cash(total)}{total >= 1000 ? <span className="block text-[14px] font-semibold">{total >= 1_000_000 ? "mln" : "ming"} so&apos;m</span> : null}</span></Ring><ul className="min-w-[170px] flex-1 divide-y divide-[#EDE8F7]">{cats.map(([name, value], index) => <li key={name} className="flex items-center gap-2.5 py-2 text-[15.5px]"><i className="size-3.5 shrink-0 rounded-full" style={{ background: HUES[index] }} /><span className="min-w-0 flex-1 truncate">{name}</span><b className="tabular-nums">{String(Math.round((value / total) * 1000) / 10).replace(".", ",")}%</b></li>)}</ul></div> : <p className={cn("py-6 text-[15.5px]", muted)}>Bu davrda narxi yozilgan sotuv yo&apos;q.</p>}
          </Card>
          <Card className="p-4 md:p-5">
            <Title><span className="flex items-center gap-2.5"><Trophy className="size-6 text-[#C46A00]" />Eng ko&apos;p sotilganlar</span></Title>
            {sales.best.length ? <ol className="mt-2 divide-y divide-[#EDE8F7]">{sales.best.slice(0, 7).map((one, index) => <li key={one.name} className="flex items-center gap-3 py-2.5 md:gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#EDE2FF] text-[16px] font-extrabold text-[#5A0BCB]">{index + 1}</span><Photo src={one.image} size={52} /><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[16.5px]">{one.name}</b><span className={cn("block truncate text-[14.5px] max-md:hidden", muted)}>{one.category}</span><span className="block text-[15px] tabular-nums md:hidden"><span className={muted}>{one.qty} ta, </span><b>{cash(one.sum)}</b></span></span><span className="flex items-center gap-6 max-md:hidden"><Pill>{one.qty} ta</Pill><b className="whitespace-nowrap text-[15.5px] tabular-nums md:min-w-[130px] md:text-right">{cash(one.sum)}</b></span></li>)}</ol> : null}
          </Card>
          <Card className="flex flex-col p-4 md:p-5">
            <Title>Mijozlar qaytishi</Title>
            <div className="mt-4 flex flex-wrap items-center gap-5"><Ring size={132} parts={[{ value: share, color: "#6A11E8" }, { value: 100 - share, color: "#EEE9F8" }]}><b className="text-[25px] font-black tracking-[-0.04em]">{share}%</b></Ring><ul className="min-w-[190px] flex-1 divide-y divide-[#EDE8F7] text-[15.5px]">{([[Users, "Xarid qilgan", came.length], [RefreshCw, "Qayta olgan", back], [UserPlus, "Bir marta olgan", came.length - back]] as const).map(([Icon, label, value]) => <li key={label} className="flex items-center gap-3 py-2.5"><Icon className="size-5 text-[#5A0BCB]" /><span className="flex-1">{label}</span><b className="tabular-nums">{value} ta</b></li>)}</ul></div>
            {lines.length ? <div className="mt-auto pt-4"><Info icon={BarChart3} title="Xulosa">{lines.join(" ")}</Info></div> : null}
          </Card>
        </div>
      ) : <Card><Empty icon={BarChart3} title={orders.length ? "Bu davrda sotuv yo'q" : "Hali ma'lumot yo'q"} text={orders.length ? "Tepadan uzoqroq davrni tanlang." : `Birinchi ${word}dan keyin savdo, eng ko'p sotilganlar va mijozlar shu yerda chiqadi.`} /></Card>}
    </>
  );
}
