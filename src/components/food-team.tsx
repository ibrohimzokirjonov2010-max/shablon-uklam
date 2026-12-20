"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Armchair, Bike, CalendarDays, Check, ChefHat, ChevronRight, Home, Navigation, Package, Settings, User, CircleCheck, Clock, Coins, Headset, LayoutGrid, MapPin, MessageSquareText, Minus, Motorbike, Pencil, Phone, Plus, Search, ShieldCheck, Trash2, UserRoundCog, Users, Wallet, X, type LucideIcon } from "lucide-react";
import { Card, FoodHead, StatusChip, Tile, Title, ToneIcon, dayKey, type Tone } from "./food-admin";
import { Choice, Face, Field, Page, Tabs, Tiles, Toggle, box, plainButton, redButton } from "./food-kit";
import { delivery, useImageOf } from "./food-orders";
import { dishesOf, isDish, rulesOf } from "@/lib/checkout";
import { EMPTY, readKitchen, subscribe } from "@/lib/kitchen";
import { useApp } from "@/lib/data/store";
import { useOrderStatus } from "@/lib/online";
import { useShopId } from "@/lib/sample-mode";
import { ROLES, hallStore, rideStore, teamStore, type Booking, type Hall, type Role, type Worker } from "@/lib/team";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { dayOf, timeOf } from "@/lib/own";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";

const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const small = "grid size-[40px] shrink-0 place-items-center rounded-[11px] bg-[#f5f3fb] text-ink hover:bg-[#ece8f8]";
const FULL = "Brauzer xotirasi to'lgan, saqlanmadi";

function Nothing({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children?: React.ReactNode }) {
  return <div className="grid place-items-center gap-2 px-6 py-14 text-center"><Icon className="size-11 text-[color:var(--food)]" strokeWidth={1.5} /><b className="text-[18px] text-ink">{title}</b><p className="max-w-[400px] text-[15px] text-muted">{text}</p>{children}</div>;
}

/** The staff of the open site. */
export function useTeam() {
  const shop = useShopId();
  const list = teamStore.use()[shop] ?? [];
  return { list, write: (next: Worker[]) => teamStore.write({ ...teamStore.read(), [shop]: next }) };
}

/* ------------------------------------------------------- Yetkazib berish */

type RideTab = "faol" | "kutilmoqda" | "yetkazilgan" | "bekor";
const RIDE_TABS: [RideTab, string][] = [["faol", "Aktiv yetkazib berishlar"], ["kutilmoqda", "Kutilmoqda"], ["yetkazilgan", "Yetkazilgan"], ["bekor", "Bekor qilingan"]];
const rideOf = (order: { status: string }): RideTab => (order.status === "tayyor" || order.status === "yolda" ? "faol" : order.status === "yakunlangan" ? "yetkazilgan" : order.status === "bekor" ? "bekor" : "kutilmoqda");

/** A drawn city map: the courier's place needs a courier app with GPS, which does not exist yet, so the map says so. */
function CityMap({ name }: { name?: string }) {
  return (
    <div className="relative h-[270px] overflow-hidden rounded-[14px] bg-[#eef0ea]">
      <svg viewBox="0 0 400 270" className="absolute inset-0 size-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="270" fill="#eceee6" />
        {[[30, 20, 90, 60], [140, 10, 80, 70], [250, 30, 120, 50], [20, 110, 70, 80], [120, 120, 100, 50], [260, 110, 110, 70], [40, 210, 120, 50], [190, 200, 90, 60], [300, 205, 90, 55]].map(([x, y, w, h], index) => <rect key={index} x={x} y={y} width={w} height={h} rx="6" fill={index % 3 ? "#e2e5dc" : "#dfe9d6"} />)}
        <path d="M-10 95 C80 80 160 105 230 90 S360 70 420 85" stroke="#fff" strokeWidth="9" fill="none" />
        <path d="M-10 190 C90 200 170 180 250 195 S350 210 420 190" stroke="#fff" strokeWidth="9" fill="none" />
        <path d="M110 -10 C120 80 100 170 125 280" stroke="#fff" strokeWidth="8" fill="none" />
        <path d="M245 -10 C230 70 260 150 240 280" stroke="#fff" strokeWidth="8" fill="none" />
        <path d="M330 -10 C350 90 320 170 345 280" stroke="#cfe3f5" strokeWidth="10" fill="none" />
        <path d="M80 168 C120 160 170 200 200 170 S250 140 275 110 S310 70 330 62" stroke="#e4161a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <text x="160" y="140" fontSize="18" fontWeight="600" fill="#6b6f7e">Toshkent</text>
      </svg>
      <span className="absolute left-[18%] top-[52%] grid size-[38px] place-items-center rounded-full bg-[#e4161a] text-white shadow-lg"><Home className="size-5" /></span>
      <span className="absolute left-[78%] top-[14%] grid size-[40px] place-items-center rounded-full bg-[#e4161a] text-white shadow-lg ring-4 ring-white"><Motorbike className="size-5" /></span>
      {name ? <span className="absolute left-[44%] top-[6%] rounded-[10px] bg-white px-3 py-1.5 text-[13.5px] shadow-md"><b className="block text-ink">{name}</b><span className="text-body">yo&apos;lda</span></span> : null}
      <span className="absolute inset-x-2 bottom-2 rounded-[10px] bg-white/92 px-3 py-1.5 text-[12.5px] leading-[1.35] text-body">Namuna xarita. Kuryerning jonli joylashuvi uchun kuryer ilovasi (GPS) kerak, u hali yo&apos;q.</span>
    </div>
  );
}

export function FoodDelivery() {
  const { orders, style, toast } = useApp();
  const shop = useShopId();
  const imageOf = useImageOf();
  const kitchen = useSyncExternalStore(subscribe, readKitchen, () => EMPTY);
  const { list: team, write: writeTeam } = useTeam();
  const { newId } = useApp();
  const rides = rideStore.use()[shop] ?? {};
  const setStatus = useOrderStatus();
  /** Couriers are added right here: the panel has no separate staff page. */
  const [rider, setRider] = useState<{ name: string; phone: string } | null>(null);
  const addRider = () => {
    if (!rider) return;
    const name = rider.name.trim();
    const phone = cleanPhone(rider.phone);
    if (!name) { toast("error", "Kuryer ismini yozing"); return; }
    if (rider.phone.trim() && !phone) { toast("error", "Telefon raqamini to'liq yozing"); return; }
    if (!writeTeam([...team, { id: newId("xodim"), name, role: "Kuryer", phone: phone || "", from: "09:00", to: "22:00", on: true }])) { toast("error", FULL); return; }
    setRider(null); toast("success", "Kuryer qo'shildi");
  };
  const changeRider = (id: string, change: Partial<Worker> | null) => { if (!writeTeam(change ? team.map((one) => (one.id === id ? { ...one, ...change } : one)) : team.filter((one) => one.id !== id))) toast("error", FULL); };
  const rules = rulesOf(style);
  const [tab, setTab] = useState<RideTab>("faol");
  const [query, setQuery] = useState("");
  const [who, setWho] = useState("");
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  const couriers = team.filter((worker) => worker.role === "Kuryer");
  const today = dayOf(new Date());
  const all = orders.filter(delivery);
  const ofToday = all.filter((order) => dayKey(order) === today);
  const road = all.filter((order) => order.status === "yolda");
  const done = ofToday.filter((order) => order.status === "yakunlangan");
  const fee = ofToday.filter((order) => order.status !== "bekor").reduce((sum, order) => sum + (order.items.find((item) => !isDish(item) && item.price > 0)?.price ?? 0), 0);
  const give = (order: string, courier: string) => { if (!rideStore.write({ ...rideStore.read(), [shop]: { ...rides, [order]: courier } })) toast("error", FULL); };
  const text = query.trim().toLowerCase();
  const rows = all.filter((order) => rideOf(order) === tab && (tab === "faol" || tab === "kutilmoqda" || dayKey(order) === today) && (!who || rides[order.id] === who) && (!text || order.number.includes(text.replace("#", "")) || order.customer.toLowerCase().includes(text) || order.address.toLowerCase().includes(text)));
  const current = all.find((order) => order.id === pick) ?? rows[0];
  const count = (key: RideTab) => all.filter((order) => rideOf(order) === key && (key === "faol" || key === "kutilmoqda" || dayKey(order) === today)).length;
  const zones = rules.zones.length ? rules.zones : [...new Set(ofToday.map((order) => order.address.split(",")[0].trim()).filter(Boolean))].slice(0, 5);
  const busy = (id: string) => road.filter((order) => rides[order.id] === id).length;
  const hour = (time?: number) => (time ? new Date(time).toTimeString().slice(0, 5) : "—");

  const detail = current ? (() => {
    const mark = kitchen.marks[current.id];
    const steps: [string, string, boolean][] = [["Qabul qilindi", current.at ? hour(new Date(current.at).getTime()) : current.time, true], ["Tayyorlandi", hour(mark?.ready), ["tayyor", "yolda", "yakunlangan"].includes(current.status)], ["Yo'lda", "", ["yolda", "yakunlangan"].includes(current.status)], ["Yetkazildi", "", current.status === "yakunlangan"]];
    const rider = couriers.find((one) => one.id === rides[current.id]);
    return (
      <Card className="min-w-0 space-y-3 max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:rounded-b-none max-md:rounded-t-[24px] xl:sticky xl:top-[11px]">
        <header className="flex items-center gap-2 md:hidden"><button type="button" aria-label="Orqaga" onClick={() => setSheet(false)} className="-ml-1 grid size-[40px] place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><h2 className="text-[24px] font-bold tracking-[-0.03em] text-ink">Buyurtma #{current.number}</h2></header>
        <Title icon={Navigation} text="Jonli kuzatuv" />
        <CityMap name={current.status === "yolda" ? rider?.name : undefined} />
        <div className="flex items-center gap-3">
          {imageOf(dishesOf(current)[0]?.name ?? "", dishesOf(current)[0]?.image ?? "") ? <img src={imageOf(dishesOf(current)[0]?.name ?? "", dishesOf(current)[0]?.image ?? "")} alt="" className="size-[54px] rounded-[12px] object-cover" /> : null}
          <span className="min-w-0 flex-1"><b className="block text-[16px] text-ink">#{current.number} — Yetkazib berish</b><span className="block text-[14.5px] text-body">{current.customer}</span><a href={`tel:${current.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-1.5 text-[14px] text-body"><Phone className="size-3.5" /> {current.phone}</a></span>
          <b className="whitespace-nowrap text-[17px] text-ink">{som(current.total)}</b>
        </div>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(current.address)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-[12px] bg-[#f7f6fc] px-3 py-2.5 text-[14.5px] text-ink"><MapPin className="size-[18px] shrink-0 text-[#e4161a]" /><span className="min-w-0 flex-1">{current.address}</span><span className="whitespace-nowrap text-[13.5px] font-semibold text-[#e4161a]">Xaritada</span></a>
        <ol className="grid grid-cols-4 pt-1">
          {steps.map(([label, time, on], index) => (
            <li key={label} className="relative text-center text-[13.5px]">
              {index ? <span className={cn("absolute right-1/2 top-[13px] h-[3px] w-full", on ? "bg-[#e4161a]" : "bg-[#e1e1ea]")} /> : null}
              <span className={cn("relative z-[1] mx-auto grid size-[28px] place-items-center rounded-full", on ? "bg-[#e4161a] text-white" : "border-2 border-[#d4d4de] bg-white")}>{on ? <Check className="size-4" strokeWidth={3} /> : null}</span>
              <b className={cn("mt-1 block font-medium", on ? "text-ink" : "text-body")}>{label}</b><span className="text-muted">{on && time ? time : "—"}</span>
            </li>
          ))}
        </ol>
        {current.status === "tayyor" || current.status === "yolda" ? (
          <div className="flex flex-wrap gap-2.5 border-t border-line/60 pt-3">
            {couriers.length ? <Choice label={`#${current.number} kuryeri`} icon={Bike} value={rides[current.id] ?? ""} set={(value) => give(current.id, value)} options={[["", "Kuryer tanlang"], ...couriers.map((one) => [one.id, one.name] as const)]} className="h-[44px] min-w-[180px] flex-1" /> : null}
            {current.status === "tayyor"
              ? <button type="button" onClick={() => { if (couriers.length && !rides[current.id]) { toast("error", "Avval kuryerni tanlang"); return; } void setStatus(current.id, "yolda"); toast("success", `#${current.number} kuryerga topshirildi`); }} className={cn(redButton, "h-[44px] flex-1 px-4 text-[15px]")}><Motorbike className="size-[18px]" /> Kuryerga topshirish</button>
              : <button type="button" onClick={() => { void setStatus(current.id, "yakunlangan"); toast("success", `#${current.number} yetkazildi`); }} className="flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(180deg,#129a31,#0a7a22)] px-4 text-[15px] font-semibold text-white"><Check className="size-[18px]" /> Yetkazildi</button>}
          </div>
        ) : null}
      </Card>
    );
  })() : null;

  return (
    <Page red>
      <FoodHead icon={Motorbike} title="Yetkazib berish" sub="Kuryerlar, yetkazib berish buyurtmalari va hududlarni boshqaring." brief="Kuryerlar va yetkazib berishni boshqaring." />
      <Tiles items={[["Yetkazish buyurtmalari", `${ofToday.length} ta`, Package], ["Yo'lda (aktiv)", `${road.length} ta`, Motorbike, undefined, "orange"], ["Yetkazilgan (bugun)", `${done.length} ta`, CircleCheck, undefined, "green"], ["Yetkazish puli (bugun)", som(fee), Coins]]} />
      <div className="side-scroll mt-[14px] flex items-center gap-2 overflow-x-auto max-md:-mx-[14px] max-md:px-[14px]">
        {RIDE_TABS.map(([key, label]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setPick(""); }} className={cn("flex h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[13px] px-[16px] text-[16px] font-medium max-md:h-[40px] max-md:text-[14.5px]", tab === key ? "bg-[linear-gradient(90deg,#d60b0b,#8d0303)] text-white" : "text-ink hover:bg-white max-md:bg-white")}>{key === "faol" ? <><span className="max-md:hidden">{label}</span><span className="md:hidden">Aktiv</span></> : label}<span className={cn("rounded-full px-2 text-[14px]", tab === key ? "bg-white/20" : "bg-[#f1eff8]")}>{count(key)}</span></button>)}
        <span className="flex-1" />
        <Link href="/kabinet/sozlamalar" className={cn(plainButton, "h-[44px] shrink-0 px-4 text-[15px] max-md:hidden")}><MapPin className="size-5" /> Hududlar</Link>
      </div>
      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,270px)_minmax(0,390px)] min-[93.75rem]:grid-cols-[minmax(0,640fr)_minmax(0,290fr)_minmax(0,420fr)]">
        <Card className="min-w-0 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
          <div className="flex gap-2.5">
            <label className={cn(box, "flex h-[44px] min-w-0 flex-1 items-center gap-2.5")}><Search className="size-[18px] shrink-0 text-muted" /><input aria-label="Qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buyurtma raqami, mijoz yoki manzil..." className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
            {couriers.length ? <Choice label="Kuryer" value={who} set={setWho} options={[["", "Barcha kuryerlar"], ...couriers.map((one) => [one.id, one.name] as const)]} className="h-[44px] w-[180px] max-md:w-[140px]" /> : null}
          </div>
          <ul className="mt-3 space-y-[8px]">
            {rows.map((order) => {
              const image = imageOf(dishesOf(order)[0]?.name ?? "", dishesOf(order)[0]?.image ?? "");
              return (
                <li key={order.id}>
                  <button type="button" data-ride={order.number} onClick={() => { setPick(order.id); setSheet(true); }} className={cn("flex w-full items-center gap-3 rounded-[14px] px-3 py-2.5 text-left max-md:bg-white max-md:shadow-[0_2px_12px_rgba(70,40,90,.06)]", current?.id === order.id ? "!bg-[linear-gradient(90deg,#ffe5e3,#ffeeed)]" : "hover:bg-[#fdf8fa]")}>
                    {image ? <img src={image} alt="" className="size-[58px] shrink-0 rounded-[12px] object-cover max-md:size-[50px]" /> : <span className="size-[58px] shrink-0 rounded-[12px] bg-[#f6efe9]" />}
                    <span className="min-w-0 flex-1 leading-[1.3]"><b className="block text-[16.5px] text-ink">#{order.number}</b><span className="block truncate text-[15px] text-ink">{order.customer}</span><span className="flex items-center gap-1.5 truncate text-[14px] text-body"><Phone className="size-3.5 shrink-0" /> {order.phone}</span></span>
                    <b className="whitespace-nowrap text-[16px] font-semibold text-ink max-md:hidden">{som(order.total)}</b>
                    <span className="flex flex-col items-end gap-1.5"><span className="[&>span]:h-[28px]">{order.status === "tayyor" ? <span className="inline-flex items-center gap-1.5 rounded-full bg-[#efe7ff] px-[10px] text-[14px] font-medium text-[#6d3fd6]"><User className="size-4" /> {rides[order.id] ? "Kuryer tayinlandi" : "Kuryer kutmoqda"}</span> : <StatusChip status={order.status} />}</span><span className="flex items-center gap-1.5 text-[14px] text-body"><Clock className="size-3.5" /> {timeOf(order).replace(/^.*, /, "")}</span><b className="whitespace-nowrap text-[14.5px] md:hidden">{som(order.total)}</b></span>
                    <ChevronRight className="size-5 shrink-0 text-ink" />
                  </button>
                </li>
              );
            })}
          </ul>
          {!rows.length ? <Nothing icon={Motorbike} title={tab === "faol" ? "Hozir yetkaziladigan buyurtma yo'q" : "Bu bo'limda buyurtma yo'q"} text="Oshxonada «Tayyor» bosilgan yetkazib berish buyurtmalari shu yerda chiqadi." /> : null}
          <p className="mt-3 border-t border-line/60 pt-3 text-[14.5px] text-ink max-md:border-0">Jami: <b>{rows.length} ta yetkazib berish</b></p>
        </Card>
        <div className="min-w-0 space-y-4">
          <Card>
            <Title icon={Users} text="Kuryerlar" right={rider ? null : <button type="button" data-rider-add onClick={() => setRider({ name: "", phone: "" })} className="flex items-center gap-1 pt-1 text-[14.5px] font-medium text-[#c40909]"><Plus className="size-4" /> Qo&apos;shish</button>} />
            {rider ? <form onSubmit={(event) => { event.preventDefault(); addRider(); }} className="mt-3 space-y-2.5 rounded-[13px] bg-[#f6f3fd] p-3"><input aria-label="Kuryer ismi" autoFocus maxLength={60} placeholder="Kuryer ismi" value={rider.name} onChange={(event) => setRider({ ...rider, name: event.target.value })} className={cn(box, "h-[44px] bg-white")} /><input aria-label="Kuryer telefoni" {...phoneField(rider.phone, (phone) => setRider((old) => (old ? { ...old, phone } : old)))} className={cn(box, "h-[44px] bg-white")} /><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => setRider(null)} className={cn(plainButton, "h-[42px] text-[15px]")}>Bekor qilish</button><button type="submit" className={cn(redButton, "h-[42px] text-[15px]")}><Check className="size-5" /> Saqlash</button></div></form> : null}
            {couriers.length ? <ul className="mt-2 divide-y divide-line/60">{couriers.map((one) => <li key={one.id} className="flex items-center gap-3 py-2.5"><span className="relative"><Face name={one.name} size={42} /><span className={cn("absolute bottom-0 right-0 size-[11px] rounded-full ring-2 ring-white", one.on ? "bg-[#16a523]" : "bg-slate-300")} /></span><span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[15.5px] font-semibold text-ink">{one.name}</b><button type="button" title="Ishda yoki dam olmoqda" onClick={() => changeRider(one.id, { on: !one.on })} className={cn("flex items-center gap-1 text-[13.5px]", one.on ? "text-[#11891b]" : "text-muted")}><span className={cn("size-2 rounded-full", one.on ? "bg-[#16a523]" : "bg-slate-300")} />{one.on ? "Ishda" : "Dam olmoqda"}</button></span><span className="flex items-center gap-1.5 text-[14.5px] font-semibold text-ink" title="Hozir yo'ldagi buyurtmalari"><Motorbike className="size-[18px] text-[#e4161a]" /> {busy(one.id)} ta</span>{busy(one.id) ? null : <button type="button" aria-label={`${one.name}ni o'chirish`} onClick={() => changeRider(one.id, null)} className="grid size-8 place-items-center rounded-[9px] text-muted hover:bg-slate-100 hover:text-[#c40909]"><Trash2 className="size-4" /></button>}</li>)}</ul>
              : (rider ? null : <div className="mt-3 rounded-[13px] bg-[#f6f3fd] p-4 text-[15px] text-body">Kuryer qo&apos;shsangiz, buyurtmani kimga berganingiz ko&apos;rinib turadi.<button type="button" onClick={() => setRider({ name: "", phone: "" })} className={cn(redButton, "mt-3 h-[42px] w-full text-[15px]")}><Plus className="size-5" /> Kuryer qo&apos;shish</button></div>)}
          </Card>
          <Card>
            <Title icon={MapPin} text="Yetkazib berish hududlari" />
            {zones.length ? <ul className="mt-2 divide-y divide-line/60 text-[15px]">{zones.map((zone) => <li key={zone} className="flex items-center py-2"><span className="min-w-0 flex-1 truncate text-ink">{zone}</span><span className={cn("rounded-[8px] px-2.5 py-0.5 text-[13.5px] font-semibold", rules.delivery ? "bg-[#e3f8e4] text-[#11891b]" : "bg-slate-100 text-slate-500")}>{rules.delivery ? "Faol" : "O'chiq"}</span></li>)}</ul> : <p className="mt-2 text-[14.5px] text-muted">Hudud yozilmagan: saytdan istalgan manzilga buyurtma beriladi.</p>}
            <p className="mt-2 text-[13.5px] text-body">Narx: {rules.price ? som(rules.price) : "bepul"}{rules.free ? `, ${som(rules.free)} dan bepul` : ""}</p>
            <Link href="/kabinet/sozlamalar" className={cn(plainButton, "mt-3 h-[44px] text-[15px]")}><Settings className="size-5" /> Hududlarni boshqarish</Link>
          </Card>
        </div>
        {detail ? <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-40 max-xl:overflow-y-auto max-xl:bg-black/45 max-xl:p-3 max-md:z-[60] max-md:bg-[linear-gradient(#2a0b10_0_40px,#fff_40px)] max-md:!p-0 max-md:!pt-[10px]", !sheet && "max-xl:hidden")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}><div className="mx-auto max-w-[520px] max-md:[&>section]:min-h-[calc(100dvh-10px)] min-[93.75rem]:max-w-none">{detail}</div></div> : null}
      </div>
    </Page>
  );
}

/* ------------------------------------------------------- Stol band qilish */

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const STATES: Record<Booking["state"], [string, string]> = { kutilmoqda: ["Kutilmoqda", "bg-[#ffeeda] text-[#c25400]"], keldi: ["Keldi", "bg-[#dbf8dc] text-[#0c7a16]"], bekor: ["Bekor", "bg-slate-100 text-slate-600"] };

export function FoodTables() {
  const { newId, toast } = useApp();
  const shop = useShopId();
  const hall: Hall = hallStore.use()[shop] ?? { tables: 0, list: [] };
  const [now] = useState(() => Date.now());
  const today = iso(new Date(now));
  const [day, setDay] = useState(today);
  const [form, setForm] = useState<Booking | null>(null);
  const [drop, setDrop] = useState("");
  const write = (next: Partial<Hall>) => { const ok = hallStore.write({ ...hallStore.read(), [shop]: { ...hall, ...next } }); if (!ok) toast("error", FULL); return ok; };
  const list = hall.list.filter((one) => one.date === day).sort((a, b) => a.time.localeCompare(b.time));
  const live = list.filter((one) => one.state !== "bekor");
  const fresh = (table = 1): Booking => ({ id: "", date: day, time: "19:00", people: 2, table, name: "", phone: "", note: "", state: "kutilmoqda" });
  const state = (one: Booking, next: Booking["state"]) => write({ list: hall.list.map((item) => (item.id === one.id ? { ...item, state: next } : item)) });
  const save = (one: Booking) => {
    const clash = hall.list.find((item) => item.id !== one.id && item.state !== "bekor" && item.date === one.date && item.table === one.table && Math.abs(minutes(item.time) - minutes(one.time)) < 120);
    if (clash) return `${one.table}-stol soat ${clash.time} da band (${clash.name}). Boshqa stol yoki vaqt tanlang`;
    const ready = { ...one, id: one.id || newId("stol") };
    if (!write({ list: [ready, ...hall.list.filter((item) => item.id !== ready.id)] })) return FULL;
    setDay(one.date); setForm(null); toast("success", `${one.table}-stol band qilindi`);
    return "";
  };
  return (
    <Page>
      <FoodHead icon={CalendarDays} title="Stol band qilish" sub="Qo'ng'iroq yoki xabar orqali kelgan bandlovlarni yozib boring." />
      <Tiles items={[["Stollar", `${hall.tables} ta`, Armchair], ["Shu kuni band", `${new Set(live.map((one) => one.table)).size} ta`, CalendarDays, undefined, "orange"], ["Mehmonlar", `${live.reduce((sum, one) => sum + one.people, 0)} kishi`, Users, undefined, "violet"], ["Keldi", `${live.filter((one) => one.state === "keldi").length} ta`, CircleCheck, undefined, "green"]]} />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className={cn(box, "flex h-[44px] !w-auto items-center gap-2.5")}><CalendarDays className="size-[18px] text-[#8c0f0f]" /><input type="date" aria-label="Kun" value={day} onChange={(event) => { if (event.target.value) setDay(event.target.value); }} className="bg-transparent outline-none" /></label>
        {day !== today ? <button type="button" onClick={() => setDay(today)} className={cn(plainButton, "h-[44px] px-4 text-[15px]")}>Bugun</button> : null}
        <span className="flex h-[44px] items-center gap-2 rounded-[12px] bg-white px-3 text-[15px] shadow-sm">Stollar soni<button type="button" aria-label="Stolni kamaytirish" disabled={!hall.tables} onClick={() => write({ tables: hall.tables - 1 })} className="grid size-[30px] place-items-center rounded-[9px] bg-[#f3f1fa] disabled:opacity-40"><Minus className="size-4" /></button><b data-tables className="min-w-[22px] text-center">{hall.tables}</b><button type="button" aria-label="Stol qo'shish" disabled={hall.tables >= 80} onClick={() => write({ tables: hall.tables + 1 })} className="grid size-[30px] place-items-center rounded-[9px] bg-[#f3f1fa] disabled:opacity-40"><Plus className="size-4" /></button></span>
        <button type="button" data-book onClick={() => { if (!hall.tables) { toast("error", "Avval stollar sonini yozing"); return; } setForm(fresh()); }} className={cn(redButton, "ml-auto h-[44px] px-6 text-[16px]")}><Plus className="size-5" /> Stol band qilish</button>
      </div>
      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_520px]">
        <Card>
          <Title icon={Armchair} text="Zal" sub="Stolni bosib band qiling" />
          {hall.tables ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: hall.tables }, (_, index) => index + 1).map((table) => {
                const mine = live.filter((one) => one.table === table);
                return (
                  <button key={table} type="button" data-table={table} onClick={() => setForm(mine[0] ?? fresh(table))} className={cn("min-h-[104px] rounded-[14px] border-2 p-3 text-left", mine.length ? "border-[#ffb6b0] bg-[#fff1f0]" : "border-transparent bg-[#f6f4fc] hover:border-[#dcd5f5]")}>
                    <span className="flex items-center gap-2"><Armchair className={cn("size-[24px]", mine.length ? "text-[#e0150c]" : "text-[#0c8a1b]")} /><b className="text-[16.5px] font-semibold text-ink">{table}-stol</b></span>
                    {mine.length ? mine.slice(0, 2).map((one) => <span key={one.id} className="mt-1.5 block truncate text-[14px] text-body"><b>{one.time}</b> {one.name} ({one.people})</span>) : <span className="mt-1.5 block text-[14.5px] font-medium text-[#0c7a16]">Bo&apos;sh</span>}
                  </button>
                );
              })}
            </div>
          ) : <Nothing icon={Armchair} title="Zalda nechta stol bor?" text="Yuqoridagi «Stollar soni» yonidagi + ni bosing yoki shu yerda tanlang."><div className="mt-2 flex flex-wrap justify-center gap-2">{[6, 10, 15, 20].map((count) => <button key={count} type="button" onClick={() => write({ tables: count })} className={cn(plainButton, "h-[42px] px-4 text-[15px]")}>{count} ta</button>)}</div></Nothing>}
        </Card>
        <Card>
          <Title icon={Clock} text="Bandlovlar" sub={day === today ? "Bugun" : day.split("-").reverse().join(".")} />
          {list.length ? (
            <ul className="mt-3 divide-y divide-line/60">
              {list.map((one) => (
                <li key={one.id} data-booking={one.name} className="flex flex-wrap items-center gap-3 py-3">
                  <b className="w-[52px] text-[18px] font-bold text-ink">{one.time}</b>
                  <span className="min-w-[150px] flex-1 leading-[1.35]"><b className="block truncate text-[15.5px] font-medium text-ink">{one.name}</b><span className="text-[14px] text-muted">{one.table}-stol, {one.people} kishi{one.note ? `. ${one.note}` : ""}</span><a href={`tel:${one.phone.replace(/[^\d+]/g, "")}`} className="block text-[14px] text-body">{one.phone}</a></span>
                  <span className={cn("rounded-full px-2.5 py-1 text-[13.5px] font-medium", STATES[one.state][1])}>{STATES[one.state][0]}</span>
                  {one.state === "kutilmoqda" ? <button type="button" aria-label={`${one.name} keldi`} title="Keldi" onClick={() => state(one, "keldi")} className={cn(small, "!bg-[#dbf8dc] text-[#0c7a16]")}><Check className="size-5" /></button> : null}
                  <button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setForm(one)} className={small}><Pencil className="size-[17px]" /></button>
                  {drop === one.id ? <button type="button" onClick={() => { write({ list: hall.list.filter((item) => item.id !== one.id) }); setDrop(""); }} className="h-[40px] rounded-[11px] bg-[#d92d20] px-3 text-[14px] font-semibold text-white">Ha, o&apos;chirish</button> : <button type="button" aria-label={`${one.name}: o'chirish`} onClick={() => setDrop(one.id)} className={cn(small, "text-[#c42b12]")}><Trash2 className="size-[17px]" /></button>}
                </li>
              ))}
            </ul>
          ) : <Nothing icon={CalendarDays} title="Bu kunga bandlov yo'q" text="Mehmon qo'ng'iroq qilsa, «Stol band qilish» ni bosib yozib qo'ying." />}
          <p className="mt-2 rounded-[12px] bg-[#f6f3fd] px-3 py-2 text-[13.5px] text-body">Bandlovlar shu qurilmada saqlanadi. Saytda mijozning o&apos;zi stol band qilishi hali yo&apos;q.</p>
        </Card>
      </div>
      {form ? <BookingForm start={form} tables={hall.tables} today={today} onClose={() => setForm(null)} onSave={save} /> : null}
    </Page>
  );
}

function Sheet({ title, icon, onClose, onSubmit, error, children }: { title: string; icon: LucideIcon; onClose: () => void; onSubmit: () => void; error: string; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 grid items-center overflow-y-auto bg-[#1a0d0a]/60 p-3" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <form role="dialog" aria-modal="true" aria-label={title} noValidate onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className="mx-auto w-full max-w-[560px] rounded-[22px] bg-white p-5">
        <div className="flex items-center gap-4 pb-4"><ToneIcon icon={icon} size={54} /><h2 className="flex-1 text-[24px] font-bold tracking-[-0.03em] text-ink">{title}</h2><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-11 place-items-center rounded-full bg-[#f5f3fb]"><X className="size-5" /></button></div>
        <div className="grid grid-cols-2 gap-4">{children}</div>
        {error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#ffe1dc] px-4 py-2.5 text-[14.5px] font-semibold text-[#a81d0b]">{error}</p> : null}
        <div className="mt-5 grid grid-cols-[1fr_1.5fr] gap-3"><button type="button" onClick={onClose} className={cn(plainButton, "h-[50px] text-[16px]")}><X className="size-5" /> Bekor qilish</button><button type="submit" className={cn(redButton, "h-[50px] text-[16px]")}><Check className="size-5" /> Saqlash</button></div>
      </form>
    </div>
  );
}
const input = cn(box, "h-[46px]");

function BookingForm({ start, tables, today, onClose, onSave }: { start: Booking; tables: number; today: string; onClose: () => void; onSave: (one: Booking) => string }) {
  const [draft, setDraft] = useState(start);
  const [error, setError] = useState("");
  const patch = (next: Partial<Booking>) => { setDraft((old) => ({ ...old, ...next })); setError(""); };
  const submit = () => {
    const phone = cleanPhone(draft.phone);
    if (!draft.name.trim()) return setError("Mehmon ismini yozing");
    if (!phone) return setError("Telefonni to'liq yozing: +998 90 123 45 67");
    if (!draft.date || !draft.time) return setError("Kun va soatni tanlang");
    if (!draft.people) return setError("Necha kishi kelishini yozing");
    setError(onSave({ ...draft, name: draft.name.trim(), phone: showPhone(phone), note: draft.note.trim() }));
  };
  return (
    <Sheet title={start.id ? "Bandlovni tahrirlash" : "Stol band qilish"} icon={CalendarDays} onClose={onClose} onSubmit={submit} error={error}>
      <Field label="Mehmon ismi" must className="col-span-2"><input autoFocus name="mehmon" maxLength={80} value={draft.name} onChange={(event) => patch({ name: event.target.value })} className={input} /></Field>
      <Field label="Telefon" must className="col-span-2"><input name="mehmon-telefon" {...phoneField(draft.phone, (phone) => patch({ phone }))} className={input} /></Field>
      <Field label="Kun" must><input type="date" min={today} value={draft.date} onChange={(event) => patch({ date: event.target.value })} className={input} /></Field>
      <Field label="Soat" must><input type="time" step={900} value={draft.time} onChange={(event) => patch({ time: event.target.value })} className={input} /></Field>
      <Field label="Stol" must><select name="stol" value={draft.table} onChange={(event) => patch({ table: Number(event.target.value) })} className={input}>{Array.from({ length: Math.max(tables, draft.table) }, (_, index) => <option key={index} value={index + 1}>{index + 1}-stol</option>)}</select></Field>
      <Field label="Necha kishi" must><input name="kishi" inputMode="numeric" value={draft.people || ""} onChange={(event) => patch({ people: Math.min(200, Number(event.target.value.replace(/\D/g, "")) || 0) })} className={input} /></Field>
      <Field label="Izoh" hint="(ixtiyoriy)" className="col-span-2"><input maxLength={200} value={draft.note} placeholder="Masalan: deraza yonida" onChange={(event) => patch({ note: event.target.value })} className={input} /></Field>
    </Sheet>
  );
}

/* -------------------------------------------------------------- Xodimlar */

const LOOK: Record<Role, [LucideIcon, Tone]> = { Oshpaz: [ChefHat, "orange"], Kuryer: [Motorbike, "blue"], Kassir: [Wallet, "green"], Operator: [Headset, "violet"], Menejer: [UserRoundCog, "red"] };

const STAFF_TABS = [["Umumiy ko'rinish", LayoutGrid], ["Xodimlar ro'yxati", Users], ["Ish grafigi", CalendarDays], ["Davomat", Clock], ["Ish haqi", Wallet], ["Rollar va ruxsatlar", ShieldCheck]] as const;
type StaffTab = (typeof STAFF_TABS)[number][0];
/** What each kind of worker does in this cabinet. Separate logins for staff do not exist yet, so this only describes the job. */
const DUTIES: Record<Role, string[]> = {
  Oshpaz: ["Menyu va retseptlarni ko'rish", "Oshxona (KDS) bilan ishlash", "Taom tayyorligini belgilash"],
  Kuryer: ["O'ziga berilgan buyurtmalar", "Mijoz manzili va telefoni", "Yetkazildi deb belgilash"],
  Kassir: ["Buyurtmalarni qabul qilish", "To'lovni belgilash", "Chek chop etish"],
  Operator: ["Qo'ng'iroqlarni qabul qilish", "Buyurtma yaratish", "Mijozlar bazasi"],
  Menejer: ["Barcha bo'limlar", "Hisobotlar va moliya", "Xodimlarni boshqarish"],
};
const ROLE_TONE: Record<Role, string> = { Oshpaz: "bg-[#fff0e6] text-[#e2560a]", Kuryer: "bg-[#e8f1ff] text-[#1f6fe0]", Kassir: "bg-[#f1ebff] text-[#6d3fd6]", Operator: "bg-[#e6f6ff] text-[#0b7fb8]", Menejer: "bg-[#ffe9ea] text-[#d1141a]" };
const hoursOf = (one: Worker) => { const span = minutes(one.to) - minutes(one.from); return Math.max(0, Math.round((span < 0 ? span + 1440 : span) / 6) / 10); };

function RoleChip({ role }: { role: Role }) {
  const [Icon] = LOOK[role];
  return <span className={cn("inline-flex h-[28px] items-center gap-[5px] whitespace-nowrap rounded-[9px] px-[9px] text-[14px] font-medium", ROLE_TONE[role])}><Icon className="size-[16px]" />{role}</span>;
}
function Shift({ on }: { on: boolean }) {
  return <span className={cn("inline-flex h-[26px] items-center gap-[6px] whitespace-nowrap rounded-full px-[9px] text-[13.5px] font-medium", on ? "bg-[#e3f8e4] text-[#11891b]" : "bg-[#fff1dc] text-[#b86100]")}><span className={cn("size-[8px] rounded-full", on ? "bg-[#16a523]" : "bg-[#f29a13]")} />{on ? "Ishda" : "Dam olishda"}</span>;
}

export function FoodStaff() {
  const { newId, toast, orders } = useApp();
  const shop = useShopId();
  const { list, write } = useTeam();
  const rides = rideStore.use()[shop] ?? {};
  const [tab, setTab] = useState<StaffTab>("Umumiy ko'rinish");
  const [role, setRole] = useState<Role | "">("");
  const [query, setQuery] = useState("");
  const [pick, setPick] = useState("");
  const [sheet, setSheet] = useState(false);
  const [form, setForm] = useState<Worker | null>(null);
  const [drop, setDrop] = useState("");
  const text = query.trim().toLowerCase();
  const shown = list.filter((one) => (!role || one.role === role) && (!text || one.name.toLowerCase().includes(text) || one.phone.replace(/\D/g, "").includes(text.replace(/\D/g, "") || "#")));
  const current = list.find((one) => one.id === pick) ?? shown[0];
  const count = (name: Role) => list.filter((one) => one.role === name).length;
  const payroll = list.reduce((sum, one) => sum + (one.salary ?? 0), 0);
  const working = list.filter((one) => one.on).length;
  const delivered = (one: Worker) => orders.filter((order) => rides[order.id] === one.id && order.status === "yakunlangan");
  const update = (one: Worker, change: Partial<Worker>) => { if (!write(list.map((item) => (item.id === one.id ? { ...item, ...change } : item)))) toast("error", FULL); };
  const save = (one: Worker) => {
    const ready = { ...one, id: one.id || newId("xodim") };
    if (!write(one.id ? list.map((item) => (item.id === one.id ? ready : item)) : [...list, ready])) return FULL;
    setForm(null); setPick(ready.id); toast("success", "Xodim saqlandi");
    return "";
  };
  const add = () => setForm({ id: "", name: "", role: role || "Oshpaz", phone: "", from: "09:00", to: "18:00", on: true });
  const open = (id: string) => { setPick(id); setSheet(true); };
  const later = (title: string) => <Card className="mt-4"><Nothing icon={Clock} title={`${title} hali ishlamaydi`} text="Bu bo'lim uchun kelish-ketish va to'lovlarni yozadigan tizim kerak. Hozircha ish vaqti va oylik maoshni xodim kartasida yozib borasiz." /></Card>;

  const table = (
    <Card className="min-w-0 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
      <div className="max-md:hidden [&>div]:items-center"><Title icon={Users} text={`Xodimlar ro'yxati (${list.length})`} right={<button type="button" data-worker-add onClick={add} className={cn(redButton, "h-[42px] px-5 text-[15.5px]")}><Plus className="size-5" /> Xodim qo&apos;shish</button>} /></div>
      <div className="mt-3 flex gap-2.5 max-md:mt-0">
        <label className={cn(box, "flex h-[42px] min-w-0 flex-1 items-center gap-2.5 max-md:h-[46px]")}><Search className="size-[18px] shrink-0 text-muted" /><input aria-label="Xodim qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Xodim nomi yoki telefoni..." className="w-full min-w-0 flex-1 bg-transparent outline-none" /></label>
        <Choice label="Lavozim" value={role} set={(value) => setRole(value as Role | "")} options={[["", "Barcha lavozimlar"], ...ROLES.map((one) => [one, `${one} (${count(one)})`] as const)]} className="w-[200px] max-md:w-[130px]" />
      </div>
      <div className="mt-[14px] flex items-center gap-3 md:hidden"><Users className="size-[26px] text-[#f2170b]" /><h2 className="flex-1 text-[19px] font-bold tracking-[-0.025em] text-ink">Xodimlar ro&apos;yxati <span className="font-medium text-body">({list.length})</span></h2><button type="button" data-worker-add-phone onClick={add} className={cn(redButton, "h-[40px] px-4 text-[15px]")}><Plus className="size-[18px]" /> Xodim qo&apos;shish</button></div>
      <div className="mt-3 hidden grid-cols-[minmax(170px,1.5fr)_120px_118px_110px_130px_40px] gap-3 border-b border-line/60 px-2 pb-2.5 text-[14px] font-medium text-ink md:grid"><span>Xodim</span><span>Lavozim</span><span>Holat</span><span>Grafik</span><span>Oylik maosh</span><span /></div>
      <ul className="divide-y divide-line/50 max-md:mt-3 max-md:space-y-[9px] max-md:divide-y-0">
        {shown.map((one) => (
          <li key={one.id} data-worker={one.name} className={cn("rounded-[12px]", current?.id === one.id ? "bg-[linear-gradient(90deg,#ffe5e3,#ffeeed)]" : "max-md:bg-white max-md:shadow-[0_2px_12px_rgba(70,40,90,.06)]")}>
            <button type="button" onClick={() => open(one.id)} className="grid w-full items-center gap-3 px-2 py-[9px] text-left text-[15px] max-md:grid-cols-[42px_minmax(0,1fr)_auto_14px] max-md:gap-x-[10px] max-md:px-[10px] max-md:py-[10px] md:grid-cols-[minmax(170px,1.5fr)_120px_118px_110px_130px_40px]">
              <span className="flex min-w-0 items-center gap-3 max-md:contents"><Face name={one.name} size={46} /><span className="min-w-0"><b className="block truncate text-[15.5px] font-semibold text-ink max-md:text-[17.5px] max-md:tracking-[-0.02em]">{one.name}</b><span className="block truncate text-[13.5px] text-body max-md:hidden">{one.phone || "—"}</span><span className="mt-[3px] block md:hidden [&>span]:h-[26px] [&>span]:bg-transparent [&>span]:px-0 [&>span]:text-[15px]"><RoleChip role={one.role} /></span></span></span>
              <span className="max-md:hidden"><RoleChip role={one.role} /></span>
              <span className="max-md:hidden"><Shift on={one.on} /></span>
              <span className="whitespace-nowrap text-body max-md:hidden">{one.on ? `${one.from} – ${one.to}` : "—"}</span>
              <span className="text-right md:contents"><span className="mb-[4px] block md:hidden"><Shift on={one.on} /></span><b className="whitespace-nowrap font-semibold text-ink max-md:text-[16px]">{one.salary ? som(one.salary) : "—"}</b><span className="block whitespace-nowrap text-[13px] text-body md:hidden max-md:text-[14.5px]">{one.from} – {one.to}</span></span>
              <ChevronRight className="size-[18px] text-ink" />
            </button>
          </li>
        ))}
      </ul>
      {!shown.length ? <Nothing icon={Users} title={list.length ? "Bunday xodim topilmadi" : "Hali xodim qo'shilmagan"} text="Oshpazlar oshxona ekranida, kuryerlar yetkazib berish bo'limida chiqadi." /> : null}
      <p className="mt-3 border-t border-line/60 pt-3 text-[14.5px] text-ink max-md:border-0">Jami: <b>{shown.length} nafar xodim</b></p>
    </Card>
  );

  const profile = current ? (
    <Card className="min-w-0 space-y-[14px] max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:rounded-b-none max-md:rounded-t-[24px] max-md:bg-[#f7f6fc] max-md:p-[14px] xl:sticky xl:top-[11px]">
      <header className="flex items-center gap-2 md:hidden"><button type="button" aria-label="Orqaga" onClick={() => setSheet(false)} className="-ml-1 grid size-[40px] place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><span><h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-ink">Xodim profili</h2><p className="text-[14.5px] text-body">Xodim ma&apos;lumotlari va ish vaqti.</p></span></header>
      <div className="max-md:hidden"><Title icon={Users} text="Xodim profili" right={<button type="button" onClick={() => setForm(current)} className={cn(plainButton, "h-[38px] px-3.5 text-[14.5px]")}><Pencil className="size-4" /> Tahrirlash</button>} /></div>
      <div className="flex items-start gap-4 rounded-[14px] max-md:bg-white max-md:p-[14px]">
        <span className="relative"><Face name={current.name} size={92} /><span className={cn("absolute bottom-[4px] right-[4px] size-[18px] rounded-full ring-[3px] ring-white", current.on ? "bg-[#16a523]" : "bg-[#f29a13]")} /></span>
        <div className="min-w-0 flex-1 space-y-[5px]">
          <div className="flex flex-wrap items-center gap-2"><b className="text-[21px] font-bold tracking-[-0.02em] text-ink max-md:text-[23px]">{current.name}</b><Shift on={current.on} /></div>
          <p className="text-[15.5px] font-medium text-[#e0201a] max-md:text-[17.5px]">{current.role}</p>
          {current.phone ? <a href={`tel:${current.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 text-[14.5px] text-ink max-md:text-[16.5px]"><Phone className="size-[17px]" /> {current.phone}</a> : null}
          {current.address ? <p className="flex items-center gap-2 text-[14.5px] text-ink max-md:text-[16.5px]"><MapPin className="size-[17px]" /> {current.address}</p> : null}
        </div>
        <button type="button" aria-label="Tahrirlash" onClick={() => setForm(current)} className={cn(small, "md:hidden")}><Pencil className="size-[18px]" /></button>
      </div>
      <div className="grid grid-cols-4 gap-2 max-md:[&>div]:bg-white">
        {([[CalendarDays, `${hoursOf(current)} soat`, "Kunlik ish"], [Clock, current.on ? `${current.from}` : "—", "Ish boshlanishi"], [Coins, current.salary ? som(current.salary) : "—", "Oylik maosh"], current.role === "Kuryer" ? [Motorbike, `${delivered(current).length} ta`, "Yetkazgan"] : [CircleCheck, current.on ? "Ishda" : "Dam", "Bugun"]] as [LucideIcon, string, string][]).map(([Icon, value, label]) => <div key={label} className="rounded-[13px] border border-line/70 px-1.5 py-2.5 text-center"><Icon className="mx-auto size-[22px] text-[#f2170b]" /><span className="mt-1 block text-[12.5px] text-body max-md:text-[14px]">{label}</span><b className="block text-[15px] leading-[1.2] text-ink max-md:text-[16px]">{value}</b></div>)}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[14px] border border-line/70 p-3.5 max-md:bg-white">
          <b className="flex items-center gap-2 text-[16px] text-ink max-md:text-[19px]"><CalendarDays className="size-5 text-[#f2170b]" /> Ish grafigi</b>
          <dl className="mt-2 divide-y divide-line/60 text-[14.5px] max-md:text-[16.5px]"><div className="flex justify-between py-2"><dt className="text-body">Har kuni</dt><dd className="font-medium">{current.from} – {current.to}</dd></div><div className="flex justify-between py-2"><dt className="text-body">Bugun</dt><dd className={cn("font-medium", !current.on && "text-[#e0201a]")}>{current.on ? "Ishda" : "Dam olish"}</dd></div></dl>
        </div>
        <div className="rounded-[14px] border border-line/70 p-3.5 max-md:bg-white">
          <b className="flex items-center gap-2 text-[16px] text-ink max-md:text-[19px]"><ShieldCheck className="size-5 text-[#f2170b]" /> Rol va vazifalar</b>
          <span className="mt-2 inline-block"><RoleChip role={current.role} /></span>
          <ul className="mt-2 space-y-1.5 text-[14px] text-ink max-md:text-[16px]">{DUTIES[current.role].map((duty) => <li key={duty} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-[#16a523]" strokeWidth={3} />{duty}</li>)}</ul>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <a href={current.phone ? `https://t.me/+${current.phone.replace(/\D/g, "")}` : undefined} target="_blank" rel="noreferrer" aria-disabled={!current.phone} className={cn(plainButton, "h-[46px] text-[15px]", !current.phone && "pointer-events-none opacity-50")}><MessageSquareText className="size-5" /> Xabar yuborish</a>
        <a href={current.phone ? `tel:${current.phone.replace(/[^\d+]/g, "")}` : undefined} aria-disabled={!current.phone} className={cn(plainButton, "h-[46px] text-[15px]", !current.phone && "pointer-events-none opacity-50")}><Phone className="size-5" /> Qo&apos;ng&apos;iroq qilish</a>
        <button type="button" onClick={() => { update(current, { on: !current.on }); toast("success", current.on ? `${current.name} dam olishga chiqarildi` : `${current.name} ishga qaytdi`); }} className="col-span-2 flex h-[48px] items-center justify-center gap-2 rounded-[13px] border-2 border-[#f2170b] text-[16px] font-semibold text-[#e0201a]"><CalendarDays className="size-5" /> {current.on ? "Ta'tilga chiqarish" : "Ishga qaytarish"}</button>
        {drop === current.id ? <button type="button" onClick={() => { write(list.filter((item) => item.id !== current.id)); setDrop(""); setSheet(false); toast("success", `${current.name} o'chirildi`); }} className="col-span-2 h-[42px] rounded-[12px] bg-[#d92d20] text-[14.5px] font-semibold text-white">Ha, ro&apos;yxatdan o&apos;chirilsin</button> : <button type="button" onClick={() => setDrop(current.id)} className="col-span-2 flex h-[38px] items-center justify-center gap-2 text-[14.5px] font-medium text-[#c42b12]"><Trash2 className="size-4" /> Xodimni o&apos;chirish</button>}
      </div>
    </Card>
  ) : null;

  return (
    <Page red>
      <FoodHead icon={Users} title="Xodimlar" sub="Jamoangizni boshqaring, rollar, grafik va ish haqini nazorat qiling." brief="Jamoangizni boshqaring va ish vaqtini kuzating." />
      <div className="max-md:hidden"><Tabs items={STAFF_TABS} value={tab} set={setTab} /></div>
      <div className="mt-[14px] grid grid-cols-2 gap-[10px] md:gap-[14px] xl:grid-cols-5">
        <Tile icon={Users} label="Jami xodimlar" value={`${list.length} nafar`} />
        <Tile icon={CalendarDays} tone="green" label="Bugun ishda" value={`${working} nafar`} more={list.length ? <span className="rounded-full bg-[#dbf8dc] px-2 py-0.5 text-[13px] font-semibold text-[#11981b]">{Math.round((working / list.length) * 100)}%</span> : undefined} />
        <span className="contents max-md:hidden">
          <Tile icon={ChefHat} tone="orange" label="Oshpazlar" value={`${count("Oshpaz")} nafar`} />
          <Tile icon={Motorbike} tone="blue" label="Kuryerlar" value={`${count("Kuryer")} nafar`} />
          <Tile icon={Coins} tone="orange" label="Oylik ish haqi" value={payroll ? som(payroll) : "—"} />
        </span>
      </div>
      <div className="md:hidden"><Tabs items={STAFF_TABS.slice(0, 3)} value={tab} set={setTab} /></div>
      {tab === "Umumiy ko'rinish" || tab === "Xodimlar ro'yxati" ? (
        <div className={cn("mt-4 grid items-start gap-4", tab === "Umumiy ko'rinish" && "xl:grid-cols-[minmax(0,1fr)_minmax(0,560px)]")}>
          {table}
          {tab === "Umumiy ko'rinish" || sheet ? <div className={cn("max-xl:fixed max-xl:inset-0 max-xl:z-40 max-xl:overflow-y-auto max-xl:bg-black/45 max-xl:p-3 max-md:z-[60] max-md:bg-[linear-gradient(#2a0b10_0_40px,#f7f6fc_40px)] max-md:!p-0 max-md:!pt-[10px]", !sheet && "max-xl:hidden", tab !== "Umumiy ko'rinish" && "xl:fixed xl:inset-0 xl:z-40 xl:grid xl:place-items-center xl:bg-black/45 xl:p-6")} onClick={(event) => { if (event.target === event.currentTarget) setSheet(false); }}><div className="mx-auto max-w-[560px] max-md:min-h-full max-md:[&>section]:min-h-[calc(100dvh-10px)]">{profile}</div></div> : null}
        </div>
      ) : tab === "Ish grafigi" ? (
        <Card className="mt-4">
          <Title icon={CalendarDays} text="Ish grafigi" sub="Har bir xodimning ish vaqti. O'zgartirish uchun xodimni tahrirlang." />
          <ul className="mt-3 divide-y divide-line/60">{list.map((one) => <li key={one.id} className="flex flex-wrap items-center gap-3 py-2.5"><Face name={one.name} size={38} /><b className="min-w-[150px] flex-1 text-[15px] font-semibold text-ink">{one.name}</b><RoleChip role={one.role} /><span className="relative h-[10px] w-[260px] overflow-hidden rounded-full bg-[#f1eff8] max-md:w-full"><span className="absolute inset-y-0 rounded-full bg-[linear-gradient(90deg,#ff7a1a,#f2170b)]" style={{ left: `${(minutes(one.from) / 1440) * 100}%`, width: `${(hoursOf(one) / 24) * 100}%` }} /></span><span className="w-[110px] text-[14.5px] text-body">{one.from} – {one.to}</span><Toggle on={one.on} set={(on) => update(one, { on })} title="" name={`${one.name}: bugun ishda`} /></li>)}</ul>
          {!list.length ? <Nothing icon={Users} title="Hali xodim qo'shilmagan" text="Xodim qo'shsangiz, ish vaqti shu yerda chiqadi." /> : null}
        </Card>
      ) : tab === "Ish haqi" ? (
        <Card className="mt-4">
          <Title icon={Wallet} text="Ish haqi" sub={`Oylik jami: ${som(payroll)}. Bu siz yozgan summalar, to'lov shu yerdan o'tmaydi.`} />
          <ul className="mt-3 divide-y divide-line/60">{list.map((one) => <li key={one.id} className="flex items-center gap-3 py-2.5"><Face name={one.name} size={38} /><span className="min-w-0 flex-1"><b className="block truncate text-[15px] text-ink">{one.name}</b><span className="text-[13.5px] text-body">{one.role}</span></span><b className="text-[15px]">{one.salary ? som(one.salary) : "Yozilmagan"}</b><button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setForm(one)} className={small}><Pencil className="size-[17px]" /></button></li>)}</ul>
        </Card>
      ) : tab === "Rollar va ruxsatlar" ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{ROLES.map((one) => <Card key={one}><div className="flex items-center gap-3"><RoleChip role={one} /><span className="ml-auto text-[14px] text-body">{count(one)} nafar</span></div><ul className="mt-3 space-y-2 text-[14.5px]">{DUTIES[one].map((duty) => <li key={duty} className="flex items-center gap-2"><Check className="size-4 text-[#16a523]" strokeWidth={3} />{duty}</li>)}</ul></Card>)}<p className="rounded-[12px] bg-[#f6f3fd] px-4 py-3 text-[14px] text-body md:col-span-2 xl:col-span-3">Xodimlar uchun alohida kirish (login) hali yo&apos;q: panelga faqat siz kirasiz. Bu yerda har bir lavozimning vazifasi yozilgan.</p></div>
      ) : later(tab)}
      <p className="mt-3 text-[13px] text-muted">Xodimlar ro&apos;yxati shu qurilmada saqlanadi.</p>
      {form ? <WorkerForm start={form} onClose={() => setForm(null)} onSave={save} /> : null}
    </Page>
  );
}

function WorkerForm({ start, onClose, onSave }: { start: Worker; onClose: () => void; onSave: (one: Worker) => string }) {
  const [draft, setDraft] = useState(start);
  const [error, setError] = useState("");
  const patch = (next: Partial<Worker>) => { setDraft((old) => ({ ...old, ...next })); setError(""); };
  const submit = () => {
    const phone = cleanPhone(draft.phone);
    if (!draft.name.trim()) return setError("Xodim ismini yozing");
    if (draft.phone.replace(/\D/g, "").length > 3 && !phone) return setError("Telefonni to'liq yozing yoki bo'sh qoldiring");
    if (!draft.from || !draft.to) return setError("Ish vaqtini yozing");
    setError(onSave({ ...draft, name: draft.name.trim(), phone: phone ? showPhone(phone) : "" }));
  };
  return (
    <Sheet title={start.id ? "Xodimni tahrirlash" : "Yangi xodim"} icon={Users} onClose={onClose} onSubmit={submit} error={error}>
      <Field label="Ismi" must className="col-span-2"><input autoFocus name="xodim" maxLength={80} value={draft.name} onChange={(event) => patch({ name: event.target.value })} className={input} /></Field>
      <Field label="Lavozimi" must><select name="lavozim" value={draft.role} onChange={(event) => patch({ role: event.target.value as Role })} className={input}>{ROLES.map((role) => <option key={role}>{role}</option>)}</select></Field>
      <Field label="Telefon" hint="(ixtiyoriy)"><input name="xodim-telefon" {...phoneField(draft.phone, (phone) => patch({ phone }))} className={input} /></Field>
      <Field label="Ish boshlanishi"><input type="time" value={draft.from} onChange={(event) => patch({ from: event.target.value })} className={input} /></Field>
      <Field label="Ish tugashi"><input type="time" value={draft.to} onChange={(event) => patch({ to: event.target.value })} className={input} /></Field>
      <Field label="Oylik maosh" hint="(so'm)"><input name="maosh" inputMode="numeric" placeholder="0" value={draft.salary ? draft.salary.toLocaleString("ru-RU").replace(/\s/g, " ") : ""} onChange={(event) => patch({ salary: Number(event.target.value.replace(/\D/g, "").slice(0, 10)) || undefined })} className={input} /></Field>
      <Field label="Manzil" hint="(ixtiyoriy)"><input name="xodim-manzil" maxLength={120} value={draft.address ?? ""} onChange={(event) => patch({ address: event.target.value })} className={input} /></Field>
    </Sheet>
  );
}
