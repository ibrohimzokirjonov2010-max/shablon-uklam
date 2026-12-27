"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Package, Plus, ReceiptText, ShoppingCart, Sparkles, Trophy, TriangleAlert, UserPlus, Wallet } from "lucide-react";
import { Card, Empty, Grow, HUES, Head, LEVEL, More, Period, Photo, Pill, Ring, STATUS_TONE, Stat, Stats, Title, Trend, lineBtn, mainBtn, muted } from "./shop-kit";
import { cn } from "@/lib/cn";
import { money } from "@/lib/format";
import { isTrial } from "@/lib/data/types";
import { useSite, useWords } from "@/lib/own";
import { cleanPhone } from "@/lib/phone";
import { setSample } from "@/lib/sample-mode";
import { growOf, levelOf, lowOf, periodOf, pointsOf, salesOf, sumOf, useShopData, whenText } from "@/lib/shop-panel";

const EXTRA = "Kategoriyalar";

export function ShopHome() {
  const app = useShopData();
  const { orders, products, style, clients, sample, online, activeSiteId, slug } = app;
  const words = useWords();
  const site = useSite();
  const [days, setDays] = useState(7);
  const cash = (value: number) => money(value, style.currency);
  const view = useMemo(() => {
    const today = periodOf(orders, 1);
    const span = periodOf(orders, days);
    return { today, span, points: pointsOf(span.now, days), sales: salesOf(span.now, products) };
  }, [orders, products, days]);
  const { today, span, points, sales } = view;
  const mean = (list: typeof orders) => { const paid = list.filter((order) => order.total); return paid.length ? sumOf(paid) / paid.length : 0; };
  const fresh = (from: number, to = Infinity) => clients.filter((one) => one.count && one.first && Date.parse(one.first) >= from && Date.parse(one.first) < to).length;
  const low = words.stock ? products.filter((product) => !product.draft && product.active && levelOf(product.stock, lowOf(product)) !== "bor").sort((a, b) => a.stock - b.stock) : [];
  const total = sales.cats.reduce((sum, [, value]) => sum + value, 0);
  const cats: [string, number][] = sales.cats.length > 5 ? [...sales.cats.slice(0, 4), ["Boshqa", sales.cats.slice(4).reduce((sum, [, value]) => sum + value, 0)]] : sales.cats;
  const rules = style.checkout;
  const steps: [string, string, boolean, string][] = [
    ["Saytni internetga chiqaring", online ? site.link : "Bitta tugma, keyin havolani mijozlarga yuborasiz.", online, "/boshlash/tarif"],
    [`${words.goods}ni to'ldiring`, `Hozir ${products.length} ta. Kamida 5 ta bo'lsa, mijozga tanlash oson.`, products.length >= 5, "/kabinet/mahsulotlar?yangi=1"],
    ["Telefon va manzilni tekshiring", [site.phone, site.address].filter(Boolean).join(", ") || "Mijoz sizni topa olishi uchun.", Boolean(cleanPhone(site.phone) && site.address), "/kabinet/sozlamalar"],
    ...(words.service ? [] : [["Yetkazish narxini belgilang", "Mijoz buyurtmada jami summani ko'radi.", Boolean(rules && (!rules.delivery || rules.price || rules.free || rules.rates?.some((one) => one.on && (one.price || one.free)))), "/kabinet/sozlamalar?bolim=yetkazish"] as [string, string, boolean, string]]),
  ];
  const left = steps.filter((step) => !step[2]).length;
  return (
    <>
      <Head title="Bosh sahifa"><Period value={days} set={setDays} /></Head>

      {!orders.length || (left && !sample && orders.length < 5) ? (
        <Card className="mb-4 p-4 md:p-6">
          <div className="flex flex-wrap items-center gap-3"><div className="mr-auto"><h2 className="text-[21px] font-extrabold tracking-[-0.03em]">{left ? orders.length ? "Do'konni to'liq tayyorlash" : "Birinchi buyurtmagacha qolgan ishlar" : "Hammasi tayyor, mijoz kuting"}</h2><p className={cn("text-[15.5px]", muted)}>{left ? `${steps.length} tadan ${steps.length - left} tasi bajarildi` : "Havolani Instagram va Telegramda ulashing."}</p></div>
            {products.some((product) => product.active && product.price) ? <button type="button" onClick={() => setSample(activeSiteId, true, products)} className={cn(lineBtn, "h-[46px] px-5 text-[15.5px]")}><Sparkles className="size-5" /> Namuna bilan ko&apos;rish</button> : null}
          </div>
          <div className="mt-4 grid gap-2.5 md:grid-cols-2">{steps.map(([title, text, done, href]) => <Link key={title} href={href} className={cn("flex items-center gap-3.5 rounded-[14px] border p-3.5", done ? "border-[#D3EBD6] bg-[#F4FBF5]" : "border-[#DAD3EC] hover:border-[#B78FF0] hover:bg-[#FBF8FF]")}><span className={cn("grid size-9 shrink-0 place-items-center rounded-full", done ? "bg-[#13892B] text-white" : "border-2 border-[#B78FF0]")}>{done ? <Check className="size-5" strokeWidth={3} /> : null}</span><span className="min-w-0 flex-1"><b className="block text-[16.5px] font-bold leading-tight">{title}</b><span className={cn("line-clamp-2 text-[15px] leading-snug", muted)}>{text}</span></span>{done ? null : <ArrowRight className="size-5 shrink-0 text-[#5A0BCB]" />}</Link>)}</div>
        </Card>
      ) : null}

      <Stats>
        <Stat icon={Wallet} label="Bugungi savdo" value={cash(sumOf(today.now))}><Grow value={growOf(sumOf(today.now), sumOf(today.before))} note="kechagidan" /></Stat>
        <Stat icon={ShoppingCart} label={`Bugungi ${words.list.toLowerCase()}`} value={`${today.now.length} ta`}><Grow value={growOf(today.now.length, today.before.length)} note="kechagidan" /></Stat>
        <Stat icon={ReceiptText} label={`O'rtacha chek, ${days} kun`} value={cash(Math.round(mean(span.now)))}><Grow value={growOf(mean(span.now), mean(span.before))} note="oldingidan" /></Stat>
        <Stat icon={UserPlus} label={`Yangi mijozlar, ${days} kun`} value={`${fresh(span.start)} ta`}><Grow value={growOf(fresh(span.start), fresh(span.start - days * 86_400_000, span.start))} note="oldingidan" /></Stat>
      </Stats>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <Card className="p-4 md:p-5">
          <div className="mb-3 flex items-start justify-between gap-3"><div><h2 className="text-[17px] font-bold">{days === 7 ? "Haftalik savdo" : `${days} kunlik savdo`}</h2><b className="block text-[25px] font-black tabular-nums tracking-[-0.045em] md:text-[29px]">{cash(sumOf(span.now))}</b></div><Grow value={growOf(sumOf(span.now), sumOf(span.before))} /></div>
          <Trend points={points} pick={(point) => point.sum} height={300} text={(point) => [cash(point.sum), `${point.count} ta ${words.one.toLowerCase()}`]} />
        </Card>
        <Card className="p-4 md:p-5">
          <Title side={orders.length ? <More href="/kabinet/buyurtmalar" /> : null}>Oxirgi {words.list.toLowerCase()}</Title>
          {orders.length ? <ul className="mt-1 divide-y divide-[#EDE8F7]">{orders.slice(0, 5).map((order) => {
            const first = order.items[0];
            return <li key={order.id}><Link href={`/kabinet/buyurtmalar?id=${order.id}`} className="-mx-2 flex items-center gap-3 rounded-[12px] px-2 py-2.5 hover:bg-[#F8F5FF]"><Photo src={first?.image || products.find((product) => product.name === first?.name)?.image} /><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[16px]">{order.customer}</b><span className={cn("whitespace-nowrap text-[14px] max-md:text-[13.5px] max-md:tracking-[-0.02em]", muted)}>№{order.number}{isTrial(order) ? " (sinov)" : ""}, {whenText(order.at)}</span></span><span className="flex flex-col items-end gap-1 md:flex-row md:items-center md:gap-4"><b className="whitespace-nowrap text-[15.5px] tabular-nums">{order.total ? cash(order.total) : ""}</b><Pill tone={STATUS_TONE[order.status]}>{words.status[order.status]}</Pill></span></Link></li>;
          })}</ul> : <Empty icon={ShoppingCart} title={`Hali ${words.one.toLowerCase()} yo'q`} text="Mijoz saytda buyurtma bersa, shu yerda chiqadi." >{online ? <a href={`/s/${slug}`} target="_blank" rel="noopener" className={cn(lineBtn, "h-[46px] px-5 text-[15.5px]")}><ExternalLink className="size-5" /> Saytni ochish</a> : null}</Empty>}
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 xl:grid-cols-3">
        {words.stock ? (
          <Card className="p-4 md:p-5">
            <Title side={low.length ? <More href="/kabinet/ombor?holat=kam">{low.length} ta</More> : null}><span className="flex items-center gap-2.5"><TriangleAlert className="size-6 text-[#C46A00]" />Tugayotgan mahsulotlar</span></Title>
            {low.length ? <ul className="mt-2 divide-y divide-[#EDE8F7]">{low.slice(0, 5).map((product) => <li key={product.id} className="flex items-center gap-3 py-2"><Photo src={product.image} size={44} /><span className="min-w-0 flex-1 truncate text-[16px] font-semibold">{product.name}</span><Pill tone={LEVEL[levelOf(product.stock, lowOf(product))][1]}>{product.stock > 0 ? `${product.stock} ta qoldi` : "Tugagan"}</Pill></li>)}</ul> : <p className={cn("py-6 text-[15.5px]", muted)}>Hamma mahsulot yetarli.</p>}
          </Card>
        ) : null}
        <Card className="p-4 md:p-5">
          <Title><span className="flex items-center gap-2.5"><Trophy className="size-6 text-[#C46A00]" />Eng ko&apos;p sotilganlar</span></Title>
          {sales.best.length ? <ol className="mt-2 divide-y divide-[#EDE8F7]">{sales.best.slice(0, 5).map((one, index) => <li key={one.name} className="flex items-center gap-3 py-2"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#EDE2FF] text-[15px] font-extrabold text-[#5A0BCB]">{index + 1}</span><Photo src={one.image} size={44} /><span className="min-w-0 flex-1 truncate text-[16px] font-semibold">{one.name}</span><span className={cn("whitespace-nowrap text-[15px] tabular-nums", muted)}>{one.qty} ta</span></li>)}</ol> : <p className={cn("py-6 text-[15.5px]", muted)}>Bu davrda sotuv bo&apos;lmagan.</p>}
        </Card>
        <Card className="p-4 md:p-5">
          <Title sub={`${EXTRA} bo'yicha, ${days} kun`}>Savdo taqsimoti</Title>
          {total ? <div className="mt-4 flex flex-wrap items-center gap-5"><Ring size={150} parts={cats.map(([, value], index) => ({ value, color: HUES[index] }))}><span className="text-[17px] font-black leading-tight tracking-[-0.03em]">{total >= 1_000_000 ? <>{String(Math.round(total / 100_000) / 10).replace(".", ",")}<span className="block text-[13.5px] font-semibold">mln so&apos;m</span></> : total >= 1000 ? <>{Math.round(total / 1000)}<span className="block text-[13.5px] font-semibold">ming so&apos;m</span></> : cash(total)}</span></Ring><ul className="min-w-[150px] flex-1 space-y-2">{cats.map(([name, value], index) => <li key={name} className="flex items-center gap-2.5 text-[15px]"><i className="size-3 shrink-0 rounded-full" style={{ background: HUES[index] }} /><span className="min-w-0 flex-1 truncate">{name}</span><b className="tabular-nums">{Math.round((value / total) * 100)}%</b></li>)}</ul></div> : <div className="py-4"><p className={cn("mb-4 text-[15.5px]", muted)}>Sotuv bo&apos;lsa, qaysi bo&apos;lim ko&apos;proq pul keltirgani chiqadi.</p><Link href="/kabinet/mahsulotlar?yangi=1" className={cn(mainBtn, "h-[46px] px-5 text-[15.5px]")}><Plus className="size-5" />{words.item} qo&apos;shish</Link></div>}
        </Card>
        {words.stock ? null : <Card className="p-4 md:p-5"><Title><span className="flex items-center gap-2.5"><Package className="size-6 text-[#5A0BCB]" />{words.goods}</span></Title><p className={cn("py-4 text-[15.5px]", muted)}>Saytda {products.filter((product) => product.active).length} ta ko&apos;rinib turibdi.</p><More href="/kabinet/mahsulotlar" /></Card>}
      </div>
    </>
  );
}
