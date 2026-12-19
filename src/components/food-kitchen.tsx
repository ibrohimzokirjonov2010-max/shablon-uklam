"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, CalendarDays, Package, StickyNote, BarChart3, Bike, Check, ChefHat, CircleCheck, Clock, Flame, Footprints, Inbox, Maximize, Minus, Play, Plus, Settings, ShoppingBag, SquareCheck, Target, User, Users, Volume2, VolumeX, X } from "lucide-react";
import { delivery, useImageOf } from "./food-orders";
import Link from "next/link";
import { BellLink, dayKey, useAccent } from "./food-admin";
import { useTeam } from "./food-team";
import { dishesOf } from "@/lib/checkout";
import { useApp } from "@/lib/data/store";
import { useOrderStatus } from "@/lib/online";
import { EMPTY, markKitchen, readKitchen, subscribe, writeKitchen, type Mark } from "@/lib/kitchen";
import { dayOf } from "@/lib/own";
import { cn } from "@/lib/cn";
import type { Order, OrderStatus } from "@/lib/data/types";

function beep() {
  try {
    const context = new AudioContext();
    [0, 0.22].forEach((delay) => {
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, context.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + delay + 0.18);
      tone.connect(gain).connect(context.destination);
      tone.start(context.currentTime + delay);
      tone.stop(context.currentTime + delay + 0.2);
    });
  } catch {
    // Ovoz chiqmasa ham ekran ishlayveradi.
  }
}

const mmss = (ms: number) => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(seconds / 3600);
  const rest = `${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return hours ? `${hours}:${rest}` : rest;
};
const hhmm = (order: Order) => (order.at ? new Date(order.at).toTimeString().slice(0, 5) : order.time);

/** The kitchen screen: new orders, cooking, ready, with the courier. Big buttons for a tablet on the wall. */
export function FoodKitchen() {
  const { orders, toast } = useApp();
  const setStatus = useOrderStatus();
  const accent = useAccent();
  const imageOf = useImageOf();
  const kitchen = useSyncExternalStore(subscribe, readKitchen, () => EMPTY);
  const [now, setNow] = useState(() => Date.now());
  const [cancel, setCancel] = useState("");
  const [tune, setTune] = useState(false);
  const [only, setOnly] = useState("all");
  const [open, setOpen] = useState("");
  const cooks = useTeam().list.filter((worker) => worker.role === "Oshpaz" && worker.on);
  const box = useRef<HTMLDivElement>(null);
  const fresh = orders.filter((order) => order.status === "yangi").length;
  const seen = useRef(fresh);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (fresh > seen.current && kitchen.sound) beep();
    seen.current = fresh;
  }, [fresh, kitchen.sound]);

  const mark = (id: string, change: Mark) => writeKitchen({ ...kitchen, marks: { ...kitchen.marks, [id]: { ...kitchen.marks[id], ...change } } });
  const move = (order: Order, status: OrderStatus, step?: "start" | "ready") => {
    if (step) markKitchen(order.id, step);
    void setStatus(order.id, status);
  };
  const born = (order: Order) => (order.at ? new Date(order.at).getTime() : now);

  const today = dayOf(new Date());
  const timed = Object.entries(kitchen.marks).filter(([id, item]) => item.start && item.ready && orders.some((order) => order.id === id && dayKey(order) === today));
  const average = timed.length ? Math.round(timed.reduce((sum, [, item]) => sum + (item.ready! - item.start!), 0) / timed.length / 60_000) : null;
  const intime = timed.filter(([, item]) => item.ready! - item.start! <= kitchen.target * 60_000).length;
  const active = orders.filter((order) => ["yangi", "jarayonda", "tayyor"].includes(order.status));
  const cooking = orders.filter((order) => order.status === "jarayonda");

  const tiles: [string, string, LucideIcon, string][] = [
    ["Faol buyurtmalar", `${active.length} ta`, ShoppingBag, "bg-[#3a2410] text-[#ffa51f]"],
    ["Tayyorlanmoqda", `${cooking.length} ta`, Flame, "bg-[#3d1a12] text-[#ff5b2e]"],
    ["O'rtacha tayyorlash vaqti", average === null ? "—" : `${average} daqiqa`, Clock, "bg-[#1f2436] text-[#8fb6ff]"],
    ["Bugungi oshxona unumdorligi", timed.length ? `${Math.round((intime / timed.length) * 100)}%` : "—", BarChart3, "bg-[#3a2410] text-[#ffa51f]"],
  ];

  /** Green while there is time, orange near the target, red past it. */
  const timer = (ms: number) => {
    const share = ms / (kitchen.target * 60_000);
    return share >= 1 ? "bg-[#ffd9d9] text-[#e01212]" : share >= 0.6 ? "bg-[#ffe9cf] text-[#e85d00]" : "bg-[#e3f7e9] text-[#0d7a33]";
  };
  const kind = (order: Order) => (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-[9px] py-[2px] text-[14px] font-medium", delivery(order) ? "bg-[#e3efff] text-[#1d5fd0]" : "bg-[#efe7ff] text-[#6d3fd6]")}>{delivery(order) ? <><Bike className="size-4" /> Yetkazib berish</> : <><Footprints className="size-4" /> Olib ketish</>}</span>
  );
  const dishes = (order: Order, tick: boolean) => {
    const done = kitchen.marks[order.id]?.done ?? [];
    return (
      <ul className="space-y-[2px]">
        {dishesOf(order).map((item, index) => {
          const image = imageOf(item.name, item.image);
          const ok = tick && done.includes(index);
          const body = (
            <>
              {image ? <img src={image} alt="" className="h-[36px] w-[44px] shrink-0 rounded-[9px] object-cover max-md:h-[40px] max-md:w-[46px]" /> : <span className="grid size-[38px] shrink-0 place-items-center rounded-[9px] bg-[#fff1ea] font-bold text-[color:var(--food)]">{item.name.slice(0, 1)}</span>}
              <span className={cn("min-w-0 flex-1 text-[15px] font-semibold max-md:text-[17px]", ok ? "text-muted line-through" : "text-ink")}>{item.name}{item.meta ? <span className="block text-[12.5px] font-normal text-muted">{item.meta}</span> : null}</span>
              <b className="text-[15px] text-ink max-md:text-[18px]">× {item.qty}</b>
              {tick ? <span className={cn("grid size-[22px] place-items-center rounded-full border-2", ok ? "border-[#19a64a] bg-[#19a64a] text-white" : "border-slate-300")}>{ok ? <Check className="size-3" strokeWidth={3} /> : null}</span> : null}
            </>
          );
          return (
            <li key={index}>
              {tick ? <button type="button" onClick={() => mark(order.id, { done: ok ? done.filter((one) => one !== index) : [...done, index] })} className="flex w-full items-center gap-2.5 rounded-[10px] px-1 py-0.5 text-left hover:bg-[#fff6f2]">{body}</button> : <div className="flex items-center gap-2.5 px-1 py-0.5">{body}</div>}
            </li>
          );
        })}
      </ul>
    );
  };
  const ticket = (order: Order, children: React.ReactNode, since?: number) => (
    <article key={order.id} data-kds={order.number} className="space-y-[9px] rounded-[15px] bg-[linear-gradient(180deg,#fff,#f7f5fc)] px-[14px] py-[11px] shadow-[0_6px_20px_rgba(0,0,0,.25)]">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" data-kds-open={order.number} aria-label={`#${order.number} tafsiloti`} onClick={() => setOpen(order.id)} className="text-[23px] font-bold tracking-[-0.03em] text-ink max-md:text-[26px]">#{order.number}</button>
        {kind(order)}
        <span className="text-[14px] text-muted">{hhmm(order)}</span>
        {since !== undefined ? <span className={cn("ml-auto rounded-full px-[11px] py-[3px] text-[17.5px] font-semibold tabular-nums", timer(now - since))}>{mmss(now - since)}</span> : null}
      </div>
      {order.note ? <p className="rounded-[9px] bg-[#fff6e5] px-2.5 py-[3px] text-[13.5px] font-medium text-[#8a5200]">Izoh: {order.note}</p> : null}
      {children}
    </article>
  );

  const green = "flex h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#0f9a2d,#0a7a22)] text-[16.5px] font-medium text-white";

  const columns: { key: string; title: string; icon: LucideIcon; tone: string; count: string; list: Order[]; render: (order: Order) => React.ReactNode }[] = [
    {
      key: "yangi", title: "Yangi buyurtmalar", icon: Inbox, tone: "bg-[linear-gradient(180deg,#f1f1fa,#cfd0e4)] text-ink", count: "#5f6286", list: orders.filter((order) => order.status === "yangi"),
      render: (order) => ticket(order, (
        <>
          {dishes(order, false)}
          {cancel === order.id ? (
            <div className="flex gap-2"><button type="button" onClick={() => setCancel("")} className="h-[40px] flex-1 rounded-[11px] border border-line text-[14.5px] font-semibold">Yo&apos;q</button><button type="button" onClick={() => { setCancel(""); move(order, "bekor"); toast("info", `#${order.number} rad etildi`); }} className="h-[40px] flex-1 rounded-[11px] bg-[#d92d20] text-[14.5px] font-semibold text-white">Ha, rad etish</button></div>
          ) : (
            <div className="flex gap-2">
              <button type="button" onClick={() => setCancel(order.id)} className="flex h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ffd4d4] bg-white px-[18px] text-[15.5px] font-medium text-[#c11010] max-md:h-[46px] max-md:text-[17px]"><X className="size-4" /> Rad etish</button>
              <button type="button" onClick={() => move(order, "jarayonda", "start")} className="flex h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(90deg,#a50808,#e31a12)] px-3 text-[15.5px] font-medium text-white max-md:h-[46px] max-md:bg-[linear-gradient(90deg,#e31a12,#ff3b1f)] max-md:text-[17px]"><Play className="size-4" /> Tayyorlashni boshlash</button>
            </div>
          )}
        </>
      ), born(order)),
    },
    {
      key: "jarayonda", title: "Tayyorlanmoqda", icon: ChefHat, tone: "bg-[linear-gradient(180deg,#ffd898,#f6b14f)] text-[#2a1600]", count: "#d96a00", list: cooking,
      render: (order) => {
        const done = (kitchen.marks[order.id]?.done ?? []).filter((index) => index < dishesOf(order).length).length;
        return ticket(order, (
          <>
            {dishes(order, true)}
            <div className="flex items-center gap-3 text-[13.5px] font-semibold text-body">Tayyorgarlik: {done}/{dishesOf(order).length}<span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200"><span className="block h-full rounded-full bg-gradient-to-r from-[#ff7a1a] to-[#ffb648]" style={{ width: `${(done / dishesOf(order).length) * 100}%` }} /></span></div>
            <button type="button" onClick={() => move(order, "tayyor", "ready")} className="flex h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#f4b070] bg-[linear-gradient(180deg,#fff7ec,#ffe7cd)] text-[16.5px] font-medium text-[#c45a00]"><Check className="size-5" /> Tayyor</button>
          </>
        ), kitchen.marks[order.id]?.start ?? born(order));
      },
    },
    {
      key: "tayyor", title: "Tayyor", icon: SquareCheck, tone: "bg-[linear-gradient(180deg,#d7f8d9,#93dc9b)] text-[#0b2a12]", count: "#0c7f26", list: orders.filter((order) => order.status === "tayyor" && !kitchen.marks[order.id]?.packed),
      render: (order) => ticket(order, (
        <>
          {dishes(order, false)}
          <button type="button" data-pack onClick={() => mark(order.id, { packed: true })} className={green}><Check className="size-5" /> Olib ketishga tayyor</button>
        </>
      )),
    },
    {
      key: "olib", title: "Olib ketishga tayyor", icon: ShoppingBag, tone: "bg-[linear-gradient(180deg,#e6dcff,#b9a2f3)] text-[#1f0f4d]", count: "#6a35d9", list: orders.filter((order) => order.status === "tayyor" && kitchen.marks[order.id]?.packed),
      render: (order) => ticket(order, (
        <>
          <p className="flex items-center gap-2 text-[14.5px] text-body"><CircleCheck className="size-[19px] shrink-0 text-[#12952b]" /> <span className="truncate">{delivery(order) ? order.address : order.customer}</span></p>
          <button type="button" onClick={() => move(order, delivery(order) ? "yolda" : "yakunlangan")} className={green}>{delivery(order) ? <><Bike className="size-5" /> Kuryerga topshirish</> : <><User className="size-5" /> Mijozga topshirildi</>}</button>
        </>
      )),
    },
  ];

  return (
    <div ref={box} className="relative flex min-h-[calc(100vh/var(--base-ui))] flex-col p-4 text-white max-md:px-[12px] max-md:pt-[8px] md:px-[10px] md:py-[11px] md:pb-[18px]" style={{ ["--food" as string]: accent, background: "radial-gradient(130px 34px at 63% 42px, rgba(255,160,50,.6), transparent), radial-gradient(260px 90px at 63% 50px, rgba(200,90,20,.35), transparent), radial-gradient(420px 200px at 100% 78%, rgba(150,70,25,.55), transparent), radial-gradient(300px 160px at 72% 82%, rgba(90,40,20,.6), transparent), radial-gradient(260px 60vh at 0 60%, rgba(150,16,10,.5), transparent), linear-gradient(120deg, #1c0f0c, #120a0a 60%, #24130c)" }}>
      <header className="flex flex-wrap items-center gap-[18px] max-md:gap-[14px] md:px-2">
        <ChefHat className="size-[54px] shrink-0 text-[#ffa01f] max-md:size-[40px] max-md:self-start" strokeWidth={1.5} />
        <div className="mr-auto max-md:min-w-0 max-md:flex-1"><h1 className="text-[33px] font-bold leading-[1.15] tracking-[-0.035em] max-md:text-[26px]">Oshxona (KDS)</h1><p className="text-[17px] text-white/90 max-md:text-[14px]">Buyurtmalarni oshxonada tayyorlash va nazorat qilish tizimi.</p></div>
        <span className="flex h-[40px] items-center gap-2.5 rounded-full bg-white/10 px-4 text-[16px] font-medium max-md:absolute max-md:right-[14px] max-md:top-[10px] max-md:h-[32px] max-md:px-3 max-md:text-[14px]"><span className="size-[15px] rounded-full bg-[#14a82f] max-md:size-[11px]" /> Oshxona faol</span>
        <button type="button" aria-label="To'liq ekran" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void box.current?.requestFullscreen?.().catch(() => undefined); }} className="grid size-[48px] place-items-center rounded-full bg-white/10 max-md:hidden"><Maximize className="size-6" /></button>
        <button type="button" aria-label={kitchen.sound ? "Ovozni o'chirish" : "Ovozni yoqish"} onClick={() => { writeKitchen({ ...kitchen, sound: !kitchen.sound }); if (!kitchen.sound) beep(); }} className="grid size-[48px] place-items-center rounded-full bg-white/10 max-md:hidden">{kitchen.sound ? <Volume2 className="size-6" /> : <VolumeX className="size-6 text-white/60" />}</button>
        <span className="contents max-md:hidden"><BellLink dark /></span>
      </header>

      <div className="mt-[14px] grid grid-cols-2 gap-3 md:px-2 xl:grid-cols-4 xl:gap-4">
        {tiles.map(([label, value, Icon, tone]) => (
          <div key={label} className="flex min-h-[80px] items-center gap-[16px] rounded-[15px] bg-[linear-gradient(100deg,rgba(92,66,58,.55),rgba(60,48,46,.55))] px-[15px] py-2 max-md:min-h-[66px] max-md:gap-[10px] max-md:px-[10px]">
            <span className={cn("grid size-[58px] shrink-0 place-items-center rounded-[14px] max-md:size-[42px] max-md:rounded-[11px]", tone)}><Icon className="size-[36px] max-md:size-[26px]" strokeWidth={1.8} /></span>
            <div className="min-w-0"><div className="text-[15.5px] text-white/90 max-md:truncate max-md:text-[13px]">{label.replace("Bugungi oshxona unumdorligi", "Bugungi unumdorlik")}</div><b className="text-[28px] font-bold leading-[1.2] tracking-[-0.03em] max-md:text-[22px]">{value}</b></div>
          </div>
        ))}
      </div>

      <div className="side-scroll -mx-[12px] mt-[14px] flex gap-[8px] overflow-x-auto px-[12px] md:hidden">
        {[["all", "Barchasi", columns.reduce((sum, column) => sum + column.list.length, 0)] as const, ...columns.map((column) => [column.key, column.title.replace(" buyurtmalar", ""), column.list.length] as const)].map(([key, title, count]) => (
          <button key={key} type="button" aria-pressed={only === key} onClick={() => setOnly(key)} className={cn("flex h-[40px] shrink-0 items-center gap-[6px] rounded-full px-[14px] text-[16px] font-medium", only === key ? "bg-[linear-gradient(90deg,#a50808,#e31a12)] text-white ring-1 ring-white/40" : "bg-white text-ink")}>
            {key === "all" ? null : <span className="size-[9px] rounded-full" style={{ background: columns.find((column) => column.key === key)?.count }} />}{title} ({count})
          </button>
        ))}
      </div>

      <div className="mt-[24px] grid flex-1 items-start gap-[14px] max-md:mt-[12px] max-md:gap-[10px] md:grid-cols-2 min-[87.5rem]:grid-cols-[380fr_354fr_314fr_300fr]">
        {columns.map((column) => {
          const Icon = column.icon;
          return (
            <section key={column.key} data-column={column.key} className={cn("min-w-0 space-y-[9px]", only !== "all" && only !== column.key && "max-md:hidden", !column.list.length && "max-md:hidden")}>
              <div className={cn("flex h-[57px] items-center gap-[8px] rounded-[15px] px-[13px] max-md:hidden", column.tone)}>
                <Icon className="size-[30px] shrink-0" strokeWidth={1.8} style={{ color: column.count }} />
                <b className={cn("min-w-0 flex-1 truncate font-semibold tracking-[-0.03em]", column.title.length > 18 ? "text-[17px]" : "text-[19.5px]")}>{column.title}</b>
                <span className="whitespace-nowrap rounded-full px-[11px] py-[3px] text-[16.5px] font-semibold text-white" style={{ background: column.count }}>{column.list.length} ta</span>
              </div>
              {column.list.map(column.render)}
              {!column.list.length ? <p className="rounded-[15px] bg-white/[.05] px-3 py-8 text-center text-[15px] text-white/70">Bo&apos;sh</p> : null}
            </section>
          );
        })}
      </div>

      {(() => {
        const order = orders.find((one) => one.id === open);
        if (!order) return null;
        const list = dishesOf(order);
        const done = (kitchen.marks[order.id]?.done ?? []).filter((index) => index < list.length);
        const since = order.status === "yangi" ? born(order) : kitchen.marks[order.id]?.start ?? born(order);
        const date = order.at ? new Date(order.at) : null;
        const close = () => setOpen("");
        const act = (status: OrderStatus, step?: "start" | "ready") => { move(order, status, step); if (status === "bekor" || status === "yolda" || status === "yakunlangan") close(); };
        return (
          <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/55 p-3 max-md:p-0" style={{ background: "radial-gradient(260px 120px at 70% 0, rgba(200,60,20,.45), transparent), linear-gradient(160deg,#1f0c0a,#130909 60%,#241109)" }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
            <section data-kds-detail={order.number} className="mx-auto max-w-[520px] space-y-[12px] px-[14px] pb-[24px] pt-[14px] text-white">
              <header className="flex items-center gap-2"><button type="button" aria-label="Orqaga" onClick={close} className="-ml-1 grid size-[42px] place-items-center"><ArrowLeft className="size-[28px]" /></button><h2 className="text-[29px] font-bold tracking-[-0.03em]">Buyurtma #{order.number}</h2></header>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-[#ffe3e1] px-3 text-[15px] font-semibold text-[#d0140c]">{delivery(order) ? <><Bike className="size-[18px]" /> Yetkazib berish</> : <><Footprints className="size-[18px]" /> Olib ketish</>}</span>
                <span className="flex items-center gap-1.5 text-[16.5px] text-white/90"><CalendarDays className="size-[19px]" /> {date ? `${date.getDate()}-${["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"][date.getMonth()]}, ${hhmm(order)}` : order.time}</span>
                {order.status === "yangi" || order.status === "jarayonda" ? <span className={cn("ml-auto rounded-full px-[13px] py-[4px] text-[20px] font-bold tabular-nums", timer(now - since))}>{mmss(now - since)}</span> : null}
              </div>
              <div className="rounded-[18px] bg-white p-[14px] text-ink">
                <div className="flex items-center gap-2.5"><ShoppingBag className="size-[24px] text-[#ff7a0a]" /><b className="flex-1 text-[19px]">Buyurtma tarkibi</b><span className="rounded-full bg-[#eef0fb] px-3 py-1 text-[14px] font-medium text-[#3f4590]">{list.length} ta mahsulot</span></div>
                <ul className="mt-2 divide-y divide-line/60">
                  {list.map((item, index) => {
                    const image = imageOf(item.name, item.image);
                    const ok = done.includes(index);
                    return <li key={index}><button type="button" disabled={order.status !== "jarayonda"} onClick={() => mark(order.id, { done: ok ? done.filter((one) => one !== index) : [...done, index] })} className="flex w-full items-center gap-3 py-[9px] text-left">{image ? <img src={image} alt="" className="h-[50px] w-[60px] shrink-0 rounded-[11px] object-cover" /> : <span className="grid h-[50px] w-[60px] place-items-center rounded-[11px] bg-[#fff1ea] font-bold text-[#f2170b]">{item.name.slice(0, 1)}</span>}<span className={cn("min-w-0 flex-1 text-[18px] font-semibold", ok && "text-muted line-through")}>{item.name}{item.meta ? <span className="block text-[14px] font-normal text-muted">{item.meta}</span> : null}</span><b className="text-[20px]">× {item.qty}</b>{order.status === "jarayonda" ? <span className={cn("grid size-[24px] place-items-center rounded-full border-2", ok ? "border-[#19a64a] bg-[#19a64a] text-white" : "border-slate-300")}>{ok ? <Check className="size-3.5" strokeWidth={3} /> : null}</span> : null}</button></li>;
                  })}
                </ul>
              </div>
              <div className="rounded-[18px] bg-white p-[14px] text-ink">
                <div className="flex items-center gap-2.5"><ChefHat className="size-[26px] text-[#ff8a1e]" /><b className="flex-1 text-[20px]">Tayyorlash holati</b><b className="text-[19px] text-body">{order.status === "yangi" ? 0 : order.status === "jarayonda" ? done.length : list.length}/{list.length}</b></div>
                <span className="mt-3 block h-[14px] overflow-hidden rounded-full bg-[#ecebf3]"><span className="block h-full rounded-full bg-[linear-gradient(90deg,#ff8a1e,#ff6a0a)]" style={{ width: `${((order.status === "yangi" ? 0 : order.status === "jarayonda" ? done.length : list.length) / Math.max(1, list.length)) * 100}%` }} /></span>
                {order.status === "jarayonda" ? <p className="mt-2 text-[14px] text-body">Tayyor bo&apos;lgan taomni bosib belgilang.</p> : null}
              </div>
              <div className="divide-y divide-line/60 rounded-[18px] bg-white px-[14px] text-ink">
                <div className="flex items-center gap-3 py-[12px]"><Clock className="size-[26px] shrink-0" /><span><b className="block text-[17px] font-semibold">Tayyorlash vaqti</b><span className="text-[16px] text-body">Maqsad: ≤ {kitchen.target} daqiqa</span></span></div>
                <div className="flex items-center gap-3 py-[12px]"><StickyNote className="size-[26px] shrink-0" /><span><b className="block text-[17px] font-semibold">Izoh</b><span className="text-[16px] text-body">{order.note || "Izoh yo'q"}</span></span></div>
              </div>
              <div className="space-y-[10px] pt-1">
                {order.status === "yangi" ? <button type="button" onClick={() => act("jarayonda", "start")} className="flex h-[58px] w-full items-center justify-center gap-2.5 rounded-[16px] bg-[linear-gradient(90deg,#e31a12,#ff3b1f)] text-[20px] font-semibold"><Play className="size-[22px]" /> Tayyorlashni boshlash</button> : null}
                {order.status === "jarayonda" ? <button type="button" onClick={() => act("tayyor", "ready")} className="flex h-[58px] w-full items-center justify-center gap-2.5 rounded-[16px] bg-[linear-gradient(180deg,#22b33f,#0f8a27)] text-[21px] font-semibold"><Check className="size-[24px]" strokeWidth={2.6} /> Tayyor</button> : null}
                {order.status === "tayyor" && !kitchen.marks[order.id]?.packed ? <button type="button" onClick={() => mark(order.id, { packed: true })} className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-[16px] border-2 border-[#9be0a8] bg-[#e8f9eb] text-[19px] font-semibold text-[#0d7a24]"><Package className="size-[22px]" /> Olib ketishga tayyor</button> : null}
                {order.status === "tayyor" && kitchen.marks[order.id]?.packed ? <button type="button" onClick={() => act(delivery(order) ? "yolda" : "yakunlangan")} className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-[16px] bg-[linear-gradient(180deg,#22b33f,#0f8a27)] text-[19px] font-semibold">{delivery(order) ? <><Bike className="size-[22px]" /> Kuryerga topshirish</> : <><User className="size-[22px]" /> Mijozga topshirildi</>}</button> : null}
                {["yangi", "jarayonda", "tayyor"].includes(order.status) ? (cancel === order.id
                  ? <div className="flex gap-2"><button type="button" onClick={() => setCancel("")} className="h-[52px] flex-1 rounded-[15px] bg-white/10 text-[17px] font-semibold">Yo&apos;q</button><button type="button" onClick={() => { setCancel(""); act("bekor"); toast("info", `#${order.number} bekor qilindi`); }} className="h-[52px] flex-1 rounded-[15px] bg-[#d92d20] text-[17px] font-semibold">Ha, bekor qilish</button></div>
                  : <button type="button" onClick={() => setCancel(order.id)} className="flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[16px] bg-[#f4f3f8] text-[19px] font-semibold text-ink"><X className="size-[22px]" /> Buyurtmani bekor qilish</button>) : <p className="text-center text-[16px] text-white/80">Buyurtma holati: {order.status === "yolda" ? "kuryerda" : order.status === "yakunlangan" ? "yakunlangan" : "bekor qilingan"}</p>}
              </div>
            </section>
          </div>
        );
      })()}

      <footer className="mt-4 flex flex-wrap max-md:hidden items-center gap-x-[22px] gap-y-3 rounded-[16px] bg-[linear-gradient(90deg,rgba(130,38,30,.75),rgba(58,40,38,.8)_35%,rgba(58,40,38,.8))] px-[20px] py-[13px]">
        <span className="flex items-center gap-3 text-[18px] font-medium"><Users className="size-[34px]" strokeWidth={1.7} /> Oshxona jamoasi ({cooks.length}) {cooks.length ? <span className="size-[11px] rounded-full bg-[#14a82f]" /> : null}</span>
        {cooks.slice(0, 4).map((cook) => <span key={cook.id} className="flex items-center gap-3 rounded-[14px] bg-white/10 px-[18px] py-[7px]"><ChefHat className="size-[33px] text-[#ffc36b]" strokeWidth={1.6} /><span className="leading-[1.25]"><b className="block text-[16px] font-medium">{cook.name}</b><span className="flex items-center gap-1.5 text-[14px] text-white/80"><span className="size-[9px] rounded-full bg-[#14a82f]" />Faol</span></span></span>)}
        {cooks.length ? null : <Link href="/kabinet/xodimlar" className="flex h-[40px] items-center gap-2 rounded-full bg-white/10 px-4 text-[15px] font-medium"><Plus className="size-4" /> Oshpaz qo&apos;shish</Link>}
        <span className="ml-auto flex items-center gap-[14px]"><Clock className="size-[36px] text-[#c9b3ff]" strokeWidth={1.7} /><span className="leading-[1.25]"><span className="block text-[15px] text-white/90">O&apos;rtacha tayyorlash vaqti</span><b className="text-[21px] font-bold">{average === null ? "Hali o'lchanmagan" : `${average} daqiqa`}</b></span></span>
        <span className="flex items-center gap-[14px]"><Target className="size-[36px] text-[#ffa51f]" strokeWidth={1.8} /><span className="leading-[1.25]"><span className="block text-[15px] text-white/90">Maqsad vaqti</span><b className="text-[21px] font-bold">≤ {kitchen.target} daqiqa</b></span>
          {tune ? <span className="ml-1 flex gap-1.5">
            <button type="button" aria-label="Kamaytirish" onClick={() => writeKitchen({ ...kitchen, target: Math.max(3, kitchen.target - 1) })} className="grid size-9 place-items-center rounded-full bg-white/15"><Minus className="size-4" /></button>
            <button type="button" aria-label="Ko'paytirish" onClick={() => writeKitchen({ ...kitchen, target: Math.min(90, kitchen.target + 1) })} className="grid size-9 place-items-center rounded-full bg-white/15"><Plus className="size-4" /></button>
          </span> : null}
        </span>
        <button type="button" aria-label="Maqsad vaqtini o'zgartirish" aria-expanded={tune} onClick={() => setTune(!tune)} className="grid size-[44px] place-items-center rounded-full hover:bg-white/10"><Settings className="size-[30px]" strokeWidth={1.7} /></button>
      </footer>
    </div>
  );
}
