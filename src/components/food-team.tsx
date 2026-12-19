"use client";

import { useState } from "react";
import Link from "next/link";
import { Armchair, Bike, CalendarDays, Check, ChefHat, CircleCheck, Clock, Coins, Headset, MapPin, Minus, Motorbike, Pencil, Phone, Plus, ShoppingBag, Trash2, UserRoundCog, Users, Wallet, X, type LucideIcon } from "lucide-react";
import { Card, FoodHead, StatusChip, Title, ToneIcon, dayKey, paid, type Tone } from "./food-admin";
import { Choice, Face, Field, Page, Tiles, Toggle, box, plainButton, redButton } from "./food-kit";
import { delivery } from "./food-orders";
import { isDish, rulesOf } from "@/lib/checkout";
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

export function FoodDelivery() {
  const { orders, style, toast } = useApp();
  const shop = useShopId();
  const { list: team } = useTeam();
  const rides = rideStore.use()[shop] ?? {};
  const setStatus = useOrderStatus();
  const rules = rulesOf(style);
  const couriers = team.filter((worker) => worker.role === "Kuryer");
  const today = dayOf(new Date());
  const all = orders.filter(delivery);
  const ready = all.filter((order) => order.status === "tayyor");
  const road = all.filter((order) => order.status === "yolda");
  const done = all.filter((order) => order.status === "yakunlangan" && dayKey(order) === today);
  const fee = [...road, ...done].filter((order) => dayKey(order) === today).reduce((sum, order) => sum + (order.items.find((item) => !isDish(item) && item.price > 0)?.price ?? 0), 0);
  const give = (order: string, courier: string) => { if (!rideStore.write({ ...rideStore.read(), [shop]: { ...rides, [order]: courier } })) toast("error", FULL); };
  const zones = new Map<string, number>();
  for (const order of all.filter((one) => dayKey(one) === today && one.status !== "bekor")) { const zone = order.address.split(",")[0].trim(); zones.set(zone, (zones.get(zone) ?? 0) + 1); }
  const top = [...zones].sort((a, b) => b[1] - a[1]).slice(0, 5);
  return (
    <Page>
      <FoodHead icon={Motorbike} title="Yetkazib berish" sub="Tayyor buyurtmalarni kuryerga bering va yo'ldagilarni kuzating." />
      <Tiles items={[["Kuryer kutmoqda", `${ready.length} ta`, ShoppingBag, undefined, "orange"], ["Hozir yo'lda", `${road.length} ta`, Motorbike, undefined, "blue"], ["Bugun yetkazildi", `${done.length} ta`, CircleCheck, undefined, "green"], ["Yetkazish puli (bugun)", som(fee), Coins]]} />
      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
        <Card className="min-w-0">
          <Title icon={Motorbike} text="Faol yetkazishlar" sub="Tayyor bo'lgan va yo'ldagi buyurtmalar" />
          <ul className="mt-3 space-y-[10px]">
            {[...ready, ...road].map((order) => (
              <li key={order.id} data-ride={order.number} className="flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-[14px] border border-line/70 px-4 py-[11px]">
                <span className="w-[66px] rounded-[10px] bg-[#ffe6e4] py-[3px] text-center text-[15.5px] font-semibold text-[#b30c0c]">#{order.number}</span>
                <span className="min-w-[200px] flex-1 leading-[1.35]"><b className="block text-[15.5px] font-medium text-ink">{order.customer} <span className="font-normal text-muted">{timeOf(order).replace(/^Bugun, /, "")}</span></b><span className="flex items-center gap-1.5 text-[14.5px] text-body"><MapPin className="size-4 shrink-0 text-[color:var(--food)]" /> {order.address}</span></span>
                <b className="whitespace-nowrap text-[15.5px] font-semibold">{som(order.total)}</b>
                <StatusChip status={order.status} />
                {couriers.length ? <Choice label={`#${order.number} kuryeri`} icon={Bike} value={rides[order.id] ?? ""} set={(value) => give(order.id, value)} options={[["", "Kuryer tanlang"], ...couriers.map((one) => [one.id, one.name] as const)]} className="h-[40px] w-[184px]" /> : null}
                <a href={`tel:${order.phone.replace(/[^\d+]/g, "")}`} aria-label={`${order.customer}ga qo'ng'iroq`} className={small}><Phone className="size-[18px]" /></a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.address)}`} target="_blank" rel="noreferrer" aria-label="Xaritada ko'rish" className={small}><MapPin className="size-[18px]" /></a>
                {order.status === "tayyor"
                  ? <button type="button" onClick={() => { if (couriers.length && !rides[order.id]) { toast("error", "Avval kuryerni tanlang"); return; } void setStatus(order.id, "yolda"); toast("success", `#${order.number} kuryerga topshirildi`); }} className={cn(redButton, "h-[40px] px-4 text-[14.5px]")}><Motorbike className="size-[18px]" /> Kuryerga topshirish</button>
                  : <button type="button" onClick={() => { void setStatus(order.id, "yakunlangan"); toast("success", `#${order.number} yetkazildi`); }} className="flex h-[40px] items-center gap-2 rounded-[12px] bg-[linear-gradient(180deg,#129a31,#0a7a22)] px-4 text-[14.5px] font-semibold text-white"><Check className="size-[18px]" /> Yetkazildi</button>}
              </li>
            ))}
          </ul>
          {!ready.length && !road.length ? <Nothing icon={Motorbike} title="Hozir yetkaziladigan buyurtma yo'q" text="Oshxonada «Tayyor» bosilgan yetkazib berish buyurtmalari shu yerda chiqadi." /> : null}
        </Card>
        <div className="space-y-4">
          <Card>
            <Title icon={Users} text="Kuryerlar" right={<Link href="/kabinet/xodimlar" className="pt-1 text-[14.5px] font-medium text-[#6a4ff0]">Xodimlar</Link>} />
            {couriers.length ? <ul className="mt-3 divide-y divide-line/60">{couriers.map((one) => { const mine = (list: typeof orders) => list.filter((order) => rides[order.id] === one.id); return <li key={one.id} className="flex items-center gap-3 py-2.5"><Face name={one.name} size={42} /><span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15.5px] font-medium text-ink">{one.name}</b><span className="text-[14px] text-muted">{one.on ? `${one.from} – ${one.to}` : "Bugun ishda emas"}</span></span><span className="text-right text-[14px] text-body">Yo&apos;lda: <b>{mine(road).length}</b><span className="block">Yetkazdi: <b>{mine(done).length}</b></span></span></li>; })}</ul>
              : <div className="mt-3 rounded-[13px] bg-[#f6f3fd] p-4 text-[15px] text-body">Kuryer qo&apos;shsangiz, buyurtmani aynan kimga berganingiz ko&apos;rinib turadi.<Link href="/kabinet/xodimlar" className={cn(redButton, "mt-3 h-[42px] text-[15px]")}><Plus className="size-5" /> Kuryer qo&apos;shish</Link></div>}
          </Card>
          <Card>
            <Title icon={MapPin} text="Hududlar (bugun)" />
            {top.length ? <ul className="mt-2 space-y-2.5 text-[15px]">{top.map(([zone, count]) => <li key={zone}><span className="flex"><span className="min-w-0 flex-1 truncate">{zone}</span><b className="font-semibold">{count} ta</b></span><span className="mt-1 block h-[5px] overflow-hidden rounded-full bg-[#ffe4e4]"><span className="block h-full rounded-full bg-[#f2170b]" style={{ width: `${(count / top[0][1]) * 100}%` }} /></span></li>)}</ul> : <p className="mt-3 text-[15px] text-muted">Bugun yetkazish buyurtmasi yo&apos;q.</p>}
          </Card>
          <Card className="flex items-center gap-3"><ToneIcon icon={Wallet} tone="violet" size={46} /><span className="min-w-0 flex-1 text-[14.5px] leading-[1.4] text-body"><b className="block text-[16px] font-semibold text-ink">{rules.delivery ? `Yetkazish: ${rules.price ? som(rules.price) : "bepul"}` : "Yetkazib berish o'chiq"}</b>{rules.delivery && rules.free ? `${som(rules.free)} dan bepul` : "Narx va hududlar sozlamalarda"}</span><Link href="/kabinet/sozlamalar" aria-label="Yetkazish sozlamalari" className={small}><Pencil className="size-[18px]" /></Link></Card>
        </div>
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

export function FoodStaff() {
  const { newId, toast, orders } = useApp();
  const shop = useShopId();
  const { list, write } = useTeam();
  const rides = rideStore.use()[shop] ?? {};
  const [role, setRole] = useState<Role | "">("");
  const [form, setForm] = useState<Worker | null>(null);
  const [drop, setDrop] = useState("");
  const shown = list.filter((one) => !role || one.role === role);
  const count = (name: Role) => list.filter((one) => one.role === name).length;
  const save = (one: Worker) => {
    const ready = { ...one, id: one.id || newId("xodim") };
    if (!write(one.id ? list.map((item) => (item.id === one.id ? ready : item)) : [...list, ready])) return FULL;
    setForm(null); toast("success", "Xodim saqlandi");
    return "";
  };
  return (
    <Page>
      <FoodHead icon={Users} title="Xodimlar" sub="Oshpaz, kuryer, kassir va boshqa xodimlar ro'yxati, ish vaqti bilan." />
      <Tiles items={[["Jami xodimlar", `${list.length} ta`, Users], ["Bugun ishda", `${list.filter((one) => one.on).length} ta`, CircleCheck, undefined, "green"], ["Oshpazlar", `${count("Oshpaz")} ta`, ChefHat, undefined, "orange"], ["Kuryerlar", `${count("Kuryer")} ta`, Motorbike, undefined, "blue"]]} />
      <Card className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["", ...ROLES] as const).map((name) => <button key={name} type="button" aria-pressed={role === name} onClick={() => setRole(name)} className={cn("h-[42px] rounded-[12px] px-4 text-[15.5px] font-medium", role === name ? "bg-[linear-gradient(90deg,#c40909,#5c0202)] text-white" : "bg-[#f5f3fb] text-ink")}>{name || "Barchasi"} <span className="opacity-70">({name ? count(name) : list.length})</span></button>)}
          <button type="button" data-worker-add onClick={() => setForm({ id: "", name: "", role: role || "Oshpaz", phone: "", from: "09:00", to: "18:00", on: true })} className={cn(redButton, "ml-auto h-[42px] px-5 text-[15.5px]")}><Plus className="size-5" /> Xodim qo&apos;shish</button>
        </div>
        {shown.length ? (
          <ul className="mt-4 grid gap-[14px] md:grid-cols-2 min-[93.75rem]:grid-cols-3">
            {shown.map((one) => {
              const [Icon, tone] = LOOK[one.role];
              return (
                <li key={one.id} data-worker={one.name} className="rounded-[14px] border border-line/70 p-4">
                  <div className="flex items-center gap-3"><Face name={one.name} size={50} /><span className="min-w-0 flex-1"><b className="block truncate text-[17px] font-semibold text-ink">{one.name}</b><span className="text-[14.5px] text-body">{one.phone || "Telefon yozilmagan"}</span></span><ToneIcon icon={Icon} tone={tone} size={42} /></div>
                  <div className="mt-3 flex items-center gap-2 text-[14.5px] text-body"><Clock className="size-[17px]" /> {one.from} – {one.to}<span className="ml-auto">{one.role}</span></div>
                  {one.role === "Kuryer" ? <p className="mt-1 text-[14.5px] text-body">Yetkazgan: <b>{orders.filter((order) => rides[order.id] === one.id && order.status === "yakunlangan").length} ta</b>, <b>{som(orders.filter((order) => rides[order.id] === one.id && order.status === "yakunlangan").reduce((sum, order) => sum + paid(order), 0))}</b></p> : null}
                  <div className="mt-3 flex items-center gap-2 border-t border-line/60 pt-3"><span className="flex-1"><Toggle on={one.on} set={(on) => { if (!write(list.map((item) => (item.id === one.id ? { ...item, on } : item)))) toast("error", FULL); }} title={one.on ? "Bugun ishda" : "Dam olmoqda"} /></span><button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setForm(one)} className={small}><Pencil className="size-[17px]" /></button>{drop === one.id ? <button type="button" onClick={() => { write(list.filter((item) => item.id !== one.id)); setDrop(""); toast("success", `${one.name} o'chirildi`); }} className="h-[40px] rounded-[11px] bg-[#d92d20] px-3 text-[14px] font-semibold text-white">Ha, o&apos;chirish</button> : <button type="button" aria-label={`${one.name}: o'chirish`} onClick={() => setDrop(one.id)} className={cn(small, "text-[#c42b12]")}><Trash2 className="size-[17px]" /></button>}</div>
                </li>
              );
            })}
          </ul>
        ) : <Nothing icon={Users} title={list.length ? "Bu lavozimda xodim yo'q" : "Hali xodim qo'shilmagan"} text="Oshpazlar oshxona ekranida, kuryerlar yetkazib berish bo'limida chiqadi." />}
        <p className="mt-4 rounded-[12px] bg-[#f6f3fd] px-4 py-2.5 text-[14px] text-body">Ro&apos;yxat shu qurilmada saqlanadi. Xodimlarga alohida kirish (login) hozircha yo&apos;q.</p>
      </Card>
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
    </Sheet>
  );
}
