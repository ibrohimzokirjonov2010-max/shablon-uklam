"use client";

import { useState } from "react";
import { CalendarDays, Coins, Copy, Megaphone, Pencil, Percent, Plus, Tag, Ticket, Trash2, UserRound } from "lucide-react";
import { Ask, Card, Empty, Field, Head, Info, Photo, Pick, Pill, Sheet, Stat, Stats, Sum, Switch, Tabs, box, lineBtn, mainBtn, muted, softBtn, type Tone } from "./shop-kit";
import { cn } from "@/lib/cn";
import { cleanCode, codeOf, dayNumber, todayNumber } from "@/lib/checkout";
import type { Deal, Promo } from "@/lib/data/types";
import { dealState } from "@/lib/deals";
import { money } from "@/lib/format";
import { sold, sumOf, useShopData, type ShopData } from "@/lib/shop-panel";

const flip = (value: string, from: string, to: string) => value.split(from).reverse().join(to);
const two = (value: number) => String(value).padStart(2, "0");
const dayFrom = (days: number) => { const date = new Date(); date.setDate(date.getDate() + days); return `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()}`; };
const STATE: Record<string, [string, Tone]> = { faol: ["Faol", "green"], kutilmoqda: ["Kutilmoqda", "blue"], tugagan: ["Tugagan", "gray"], "to'xtatilgan": ["To'xtatilgan", "gray"] };
const promoState = (promo: Promo, used: number) => (!promo.active ? "to'xtatilgan" : dayNumber(promo.to) < todayNumber() || (promo.limit > 0 && used >= promo.limit) ? "tugagan" : dayNumber(promo.from) > todayNumber() ? "kutilmoqda" : "faol");
const gives = (promo: Promo, currency?: "uzs" | "usd") => (promo.type === "foiz" ? `${promo.value}%` : promo.type === "summa" ? money(promo.value, currency) : "Bepul yetkazish");
const LOOK = ["bg-[linear-gradient(120deg,#2B1466,#6A2BB8)] text-white", "bg-[#F6E7D3] text-[#15103A]", "bg-[#E6D8FF] text-[#15103A]"];

export function ShopDeals() {
  const app = useShopData();
  const { style, orders, products, promos, toast, touch } = app;
  const deals = style.deals ?? [];
  const [tab, setTab] = useState<"aksiya" | "kod">("aksiya");
  const [deal, setDeal] = useState<Deal | null>(null);
  const [promo, setPromo] = useState<Promo | null>(null);
  const [gone, setGone] = useState<{ title: string; act: () => void } | null>(null);
  const real = sold(orders);
  const uses = (code: string) => real.filter((order) => codeOf(order) === code);
  const saveDeals = (next: Deal[]) => { app.patchStyle({ deals: next }); touch(); };
  const newDeal = (): Deal => ({ id: app.newId("ak"), title: "", percent: 20, category: "", from: dayFrom(0), to: dayFrom(14), active: true, banner: true });
  const newPromo = (): Promo => ({ id: app.newId("pr"), code: "", type: "foiz", value: 10, used: 0, limit: 0, from: dayFrom(0), to: dayFrom(30), active: true, minOrder: 0, newOnly: false });
  const image = (one: Deal) => products.find((product) => product.image && product.active && (!one.category || product.category === one.category))?.image;
  const withCode = real.filter(codeOf);
  return (
    <>
      <Head title="Aksiyalar">
        <button type="button" onClick={() => setPromo(newPromo())} className={cn(lineBtn, "h-[48px] px-4 text-[15.5px]")}><Ticket className="size-5" /><span className="max-md:sr-only">Promokod</span></button>
        <button type="button" onClick={() => setDeal(newDeal())} className={cn(mainBtn, "h-[48px] px-5 text-[15.5px]")}><Plus className="size-5" /><span><span className="max-md:hidden">Yangi aksiya</span><span className="md:hidden">Aksiya</span></span></button>
      </Head>
      <Stats>
        <Stat icon={Tag} label="Faol aksiyalar" value={`${deals.filter((one) => dealState(one) === "faol").length} ta`} />
        <Stat icon={Ticket} tone="green" label="Faol promokodlar" value={`${promos.filter((one) => promoState(one, uses(one.code).length) === "faol").length} ta`} />
        <Stat icon={UserRound} tone="blue" label="Kod bilan buyurtma" value={`${withCode.length} ta`} />
        <Stat icon={Coins} tone="amber" label="Kod orqali savdo" value={money(sumOf(withCode), style.currency)} />
      </Stats>
      <Card>
        <Tabs label="Bo'lim" value={tab} set={setTab} items={[["aksiya", "Aksiyalar", deals.length], ["kod", "Promokodlar", promos.length]]} />
        {tab === "aksiya" ? (
          <div className="p-3 md:p-5">
            {deals.length ? <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">{deals.map((one, index) => { const state = STATE[dealState(one)]; const photo = image(one); return (
              <li key={one.id} className={cn("relative flex min-h-[216px] flex-col overflow-hidden rounded-[18px] p-4", LOOK[index % 3], state[0] !== "Faol" && "opacity-75")}>
                {photo ? <img src={photo} alt="" className="absolute bottom-0 right-0 h-full w-[44%] object-cover [mask-image:linear-gradient(90deg,transparent,#000_45%)]" /> : null}
                <div className="relative flex max-w-[68%] flex-1 flex-col items-start"><Pill tone={state[1]}>{state[0]}</Pill><b className="mt-2.5 text-balance text-[21px] font-extrabold leading-[1.1] tracking-[-0.03em]">{one.title}</b><span className="mt-2 rounded-[11px] bg-white px-3 py-1 text-[20px] font-black text-[#5A0BCB]">−{one.percent}%</span><span className="mt-2 text-[15px] font-semibold">{one.category || "Hamma mahsulot"}</span><span className="mt-auto flex items-center gap-1.5 pt-2 text-[14.5px] font-semibold"><CalendarDays className="size-[18px]" />{one.from.slice(0, 5)} – {one.to.slice(0, 5)}</span></div>
                <div className="absolute right-3 top-3 flex gap-1.5"><button type="button" aria-label={`${one.title}: tahrirlash`} onClick={() => setDeal(one)} className="grid size-11 place-items-center rounded-[12px] bg-white text-[#15103A] shadow"><Pencil className="size-5" /></button><button type="button" aria-label={`${one.title}: o'chirish`} onClick={() => setGone({ title: one.title, act: () => { saveDeals(deals.filter((item) => item.id !== one.id)); toast("success", "Aksiya o'chirildi"); } })} className="grid size-11 place-items-center rounded-[12px] bg-white text-[#C4131F] shadow"><Trash2 className="size-5" /></button></div>
              </li>); })}</ul> : <Empty icon={Megaphone} title="Hali aksiya yo'q" text="Bo'limga yoki hamma mahsulotga foiz chegirma bering. Belgilangan kunda o'zi boshlanadi va o'zi tugaydi."><button type="button" onClick={() => setDeal(newDeal())} className={cn(mainBtn, "h-12 px-6 text-[16px]")}><Plus className="size-5" />Yangi aksiya</button></Empty>}
            <div className="mt-4"><Info icon={Megaphone}>Aksiya davrida saytdagi narxlar o&apos;zi tushadi, eski narx ustidan chizilgan holda turadi.</Info></div>
          </div>
        ) : promos.length ? (
          <ul className="divide-y divide-[#EDE8F7]">{promos.map((one) => { const used = uses(one.code).length; const state = STATE[promoState(one, used)]; return (
            <li key={one.id} className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3.5 md:px-5">
              <span className="flex min-w-[170px] flex-1 items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-[13px] bg-[#EDE2FF] text-[#5A0BCB]"><Ticket className="size-6" /></span><span className="leading-tight"><b className="block text-[18px] font-extrabold tracking-[0.01em]">{one.code}</b><span className={cn("text-[14.5px]", muted)}>{one.minOrder ? `${money(one.minOrder, style.currency)} dan` : "Hamma buyurtmaga"}{one.newOnly ? ", yangi mijozga" : ""}</span></span></span>
              <Pill className="!text-[16px]">{gives(one, style.currency)}</Pill>
              <span className={cn("flex items-center gap-2 whitespace-nowrap text-[15px]", muted)}><CalendarDays className="size-[18px]" />{one.from.slice(0, 5)} – {one.to.slice(0, 5)}</span>
              <span className="whitespace-nowrap text-[15px]"><b className="tabular-nums">{used}{one.limit ? ` / ${one.limit}` : ""}</b> <span className={muted}>ishlatildi</span></span>
              <Pill tone={state[1]}>{state[0]}</Pill>
              <span className="ml-auto flex items-center gap-1.5"><Switch on={one.active} set={(active) => { app.upsertPromo({ ...one, active }); touch(); }} label={`${one.code} ishlasin`} /><button type="button" aria-label={`${one.code}: nusxa olish`} onClick={() => void navigator.clipboard?.writeText(one.code).then(() => toast("success", "Kod nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className={cn(softBtn, "size-11")}><Copy className="size-5" /></button><button type="button" aria-label={`${one.code}: tahrirlash`} onClick={() => setPromo(one)} className={cn(softBtn, "size-11")}><Pencil className="size-5" /></button><button type="button" aria-label={`${one.code}: o'chirish`} onClick={() => setGone({ title: one.code, act: () => { app.removePromo(one.id); touch(); toast("success", "Promokod o'chirildi"); } })} className="grid size-11 place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F]"><Trash2 className="size-5" /></button></span>
            </li>); })}</ul>
        ) : <Empty icon={Ticket} title="Hali promokod yo'q" text="Mijoz kodni savatda yozadi va chegirma oladi. Masalan, Instagram obunachilariga 10%."><button type="button" onClick={() => setPromo(newPromo())} className={cn(mainBtn, "h-12 px-6 text-[16px]")}><Plus className="size-5" />Promokod yaratish</button></Empty>}
      </Card>
      {deal ? <DealForm app={app} start={deal} close={() => setDeal(null)} save={(next) => { saveDeals(deals.some((one) => one.id === next.id) ? deals.map((one) => (one.id === next.id ? next : one)) : [next, ...deals]); toast("success", `${next.title} saqlandi`); setDeal(null); setTab("aksiya"); }} /> : null}
      {promo ? <PromoForm app={app} start={promo} close={() => setPromo(null)} save={(next) => { app.upsertPromo(next); touch(); toast("success", `${next.code} saqlandi`); setPromo(null); setTab("kod"); }} /> : null}
      {gone ? <Ask title={`${gone.title} o'chirilsinmi?`} text="Saytda ham ishlamay qoladi." yes="O'chirish" act={gone.act} close={() => setGone(null)} /> : null}
    </>
  );
}

function Days({ from, to, set }: { from: string; to: string; set: (change: { from?: string; to?: string }) => void }) {
  return <div className="grid grid-cols-2 gap-3"><Field label="Boshlanishi"><input type="date" value={flip(from, ".", "-")} onChange={(event) => { if (event.target.value) set({ from: flip(event.target.value, "-", ".") }); }} className={cn(box, "h-12 !px-3")} /></Field><Field label="Tugashi"><input type="date" value={flip(to, ".", "-")} onChange={(event) => { if (event.target.value) set({ to: flip(event.target.value, "-", ".") }); }} className={cn(box, "h-12 !px-3")} /></Field></div>;
}
const Wrong = ({ text }: { text: string }) => (text ? <p role="alert" className="rounded-[12px] bg-[#FFE1E3] px-4 py-3 text-[15.5px] font-semibold text-[#8F0D18]">{text}</p> : null);

function DealForm({ app, start, save, close }: { app: ShopData; start: Deal; save: (deal: Deal) => void; close: () => void }) {
  const { products, style } = app;
  const [form, setForm] = useState(start);
  const [error, setError] = useState("");
  const patch = (change: Partial<Deal>) => { setForm({ ...form, ...change }); setError(""); };
  const cats = [...new Set(products.map((product) => product.category))];
  const fits = products.filter((product) => product.active && product.price && (!form.category || product.category === form.category));
  const example = fits[0];
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.title.trim()) { setError("Aksiya nomini yozing"); return; }
    if (!form.percent || form.percent > 90) { setError("Chegirma 1 dan 90 foizgacha bo'lsin"); return; }
    if (dayNumber(form.to) < dayNumber(form.from)) { setError("Tugash kuni boshlanishidan keyin bo'lsin"); return; }
    save({ ...form, title: form.title.trim() });
  };
  return (
    <Sheet title={start.title ? "Aksiyani tahrirlash" : "Yangi aksiya"} close={close}>
      <form onSubmit={submit} className="grid gap-4">
        <Field label="Nomi" must><input autoFocus value={form.title} maxLength={50} placeholder="Masalan: Qishki kolleksiya" onChange={(event) => patch({ title: event.target.value })} className={cn(box, "h-12")} /></Field>
        <Field label="Nimaga"><Pick label="Nimaga" value={form.category} set={(category) => patch({ category })} options={[["", "Hamma mahsulotga"], ...cats.map((one) => [one, one] as const)]} /></Field>
        <Field label="Chegirma" must><Sum label="Chegirma" unit="%" value={form.percent} set={(percent) => patch({ percent: Math.min(99, percent) })} /></Field>
        <div className="-mt-2 flex flex-wrap gap-2">{[10, 15, 20, 30, 50].map((one) => <button key={one} type="button" aria-pressed={form.percent === one} onClick={() => patch({ percent: one })} className={cn("min-h-11 min-w-[58px] rounded-[11px] border px-3 text-[16px] font-bold", form.percent === one ? "border-[#6A11E8] bg-[#EDE2FF] text-[#4A08A8]" : "border-[#DAD3EC]")}>{one}%</button>)}</div>
        {example ? <div className="flex items-center gap-3 rounded-[14px] bg-[#F3F0FB] p-3"><Photo src={example.image} size={54} /><span className="min-w-0 leading-tight"><b className="block truncate text-[16px]">{example.name}</b><s className={cn("mr-2 text-[15px] tabular-nums", muted)}>{money(example.price, style.currency)}</s><b className="tabular-nums text-[#5A0BCB]">{money(Math.round((example.price * (100 - form.percent)) / 100_000) * 1000 || Math.round((example.price * (100 - form.percent)) / 100), style.currency)}</b><span className={cn("block text-[14.5px]", muted)}>{fits.length} ta mahsulotga ta&apos;sir qiladi</span></span></div> : <p className="text-[15.5px] font-semibold text-[#8A4B00]">Bu bo&apos;limda narxi yozilgan mahsulot yo&apos;q.</p>}
        <Days from={form.from} to={form.to} set={patch} />
        {([["banner", "Sayt tepasida lenta bo'lib chiqsin"], ["active", "Aksiya yoqilgan"]] as const).map(([key, label]) => <div key={key} className="flex items-center justify-between gap-3 text-[16px] font-bold">{label}<Switch on={form[key]} set={(on) => patch({ [key]: on })} label={label} /></div>)}
        <Wrong text={error} />
        <button type="submit" className={cn(mainBtn, "h-[52px] text-[17px]")}>Saqlash</button>
      </form>
    </Sheet>
  );
}

function PromoForm({ app, start, save, close }: { app: ShopData; start: Promo; save: (promo: Promo) => void; close: () => void }) {
  const [form, setForm] = useState(start);
  const [error, setError] = useState("");
  const patch = (change: Partial<Promo>) => { setForm({ ...form, ...change }); setError(""); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (form.code.length < 3) { setError("Kod kamida 3 ta harf yoki raqam bo'lsin"); return; }
    if (app.promos.some((one) => one.code === form.code && one.id !== form.id)) { setError("Bunday kod bor"); return; }
    if (form.type !== "yetkazish" && !form.value) { setError("Chegirma miqdorini yozing"); return; }
    if (form.type === "foiz" && form.value > 90) { setError("Chegirma 90 foizdan oshmasin"); return; }
    if (dayNumber(form.to) < dayNumber(form.from)) { setError("Tugash kuni boshlanishidan keyin bo'lsin"); return; }
    save(form);
  };
  return (
    <Sheet title={start.code ? "Promokodni tahrirlash" : "Promokod yaratish"} close={close}>
      <form onSubmit={submit} className="grid gap-4">
        <div role="group" aria-label="Chegirma turi" className="grid grid-cols-3 gap-2">{([["foiz", "Foiz", Percent], ["summa", "Summa", Coins], ["yetkazish", "Yetkazish", Tag]] as const).map(([type, label, Icon]) => <button key={type} type="button" aria-pressed={form.type === type} onClick={() => patch({ type, value: type === "foiz" ? 10 : type === "summa" ? 20_000 : 0 })} className={cn("flex h-[52px] items-center justify-center gap-2 rounded-[12px] border-2 text-[16px] font-bold", form.type === type ? "border-[#6A11E8] bg-[#EDE2FF] text-[#4A08A8]" : "border-[#DAD3EC]")}><Icon className="size-5 max-[380px]:hidden" />{label}</button>)}</div>
        <Field label="Kod" must><input autoFocus value={form.code} placeholder="Masalan: MODA20" onChange={(event) => patch({ code: cleanCode(event.target.value) })} className={cn(box, "h-[52px] text-[19px] font-extrabold tracking-[0.03em]")} /></Field>
        {form.type === "yetkazish" ? <p className="text-[16px]">Shu kod bilan yetkazish bepul bo&apos;ladi.</p> : <Field label="Chegirma" must><Sum label="Chegirma" unit={form.type === "foiz" ? "%" : "so'm"} value={form.value} set={(value) => patch({ value })} /></Field>}
        <Days from={form.from} to={form.to} set={patch} />
        <div className="grid grid-cols-2 gap-3"><Field label="Eng kam summa"><Sum label="Eng kam summa" value={form.minOrder} set={(minOrder) => patch({ minOrder })} /></Field><Field label="Necha marta"><Sum label="Necha marta" unit="ta" placeholder="Cheksiz" value={form.limit} set={(limit) => patch({ limit })} /></Field></div>
        <div className="flex items-center justify-between gap-3 text-[16px] font-bold">Faqat birinchi buyurtmaga<Switch on={form.newOnly} set={(newOnly) => patch({ newOnly })} label="Faqat birinchi buyurtmaga" /></div>
        <Wrong text={error} />
        <button type="submit" className={cn(mainBtn, "h-[52px] text-[17px]")}>Saqlash</button>
      </form>
    </Sheet>
  );
}
