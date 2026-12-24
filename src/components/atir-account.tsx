"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight, Check, ChevronDown, ChevronUp, CircleCheck, Clock, Crown, Download, ExternalLink, FileText, Gem, Globe, Headphones, HelpCircle, Info, Layers, Link2, Lock, MapPin, Package, Paperclip, Phone, Play, Plus, Search, Send, Settings, ShoppingCart, Smile, Truck, Upload, Zap, CreditCard, Clock3, CalendarDays,
} from "lucide-react";
import { rulesOf } from "@/lib/checkout";
import { useApp } from "@/lib/data/store";
import { downloadTable } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { addressOf, useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { cleanPhone, phoneField } from "@/lib/phone";
import { readTickets, sendTicket, type TicketState } from "@/lib/support";
import { rankOf, TARIFFS, usedAbove, type TariffId, type Ticket } from "@/lib/atir";
import type { PaymentMethod } from "@/lib/data/types";
import { useTouch } from "./food-kit";
import { Card, Chips, clock, dateText, digits, field, IconTile, Label, mainBtn, Modal, monthStart, PageHead, PayLogo, PhoneTop, Pill, ShopLogo, softBtn, somText, spaced, stickyPhone, Switch, Title, useAtirData, useGo, useNow } from "./atir-kit";

// ---------------------------------------------------------------- Tarif
const ICONS = { start: Zap, biznes: Crown, pro: Gem };
const ART = { start: "/design/atir/tarif-bleu.jpg", biznes: "/design/atir/tarif-creed.jpg", pro: "/design/atir/tarif-baccarat.jpg" };

export function AtirTariff() {
  const app = useAtirData();
  const site = useSite();
  const plan = (TARIFFS.some((one) => one.id === app.account.plan) ? app.account.plan : "start") as TariffId;
  const current = TARIFFS.find((one) => one.id === plan)!;
  const [ask, setAsk] = useState<TariffId | null>(null);
  const params = useSearchParams();
  const go = useGo();
  const open = TARIFFS.find((one) => one.id === params.get("tarif"));
  const [method, setMethod] = useState<string>("click");
  const monthOrders = app.orders.filter((order) => (order.at ?? "") >= monthStart()).length;
  const bytes = useMemo(() => app.products.reduce((sum, product) => sum + [product.image, ...(product.images ?? [])].reduce((all, src) => all + (src.startsWith("data:") ? src.length * 0.75 : 0), 0), 0), [app.products]);
  const gb = app.sample ? 3.2 : bytes / 1024 ** 3;
  const use = { products: app.products.length, monthOrders, discounts: Object.values(app.data.people).filter((card) => card.discount).length, deals: app.data.deals.length, promos: app.promos.length, bot: app.data.settings.botOn };
  const bills = app.data.bills;
  const clockNow = useNow();
  const next = new Date(bills[0]?.at ?? clockNow); next.setMonth(next.getMonth() + 1);
  const left = Math.max(0, Math.ceil((next.getTime() - clockNow) / 86_400_000));
  const choose = (id: TariffId) => {
    app.setPlan(id);
    app.write((now) => ({ ...now, bills: [{ at: new Date().toISOString(), plan: id, sum: TARIFFS.find((one) => one.id === id)!.price }, ...now.bills] }));
    app.toast("success", `${TARIFFS.find((one) => one.id === id)!.name} tarifi tanlandi`);
    setAsk(null);
  };
  const receipt = (bill: (typeof bills)[number]) => downloadTable(`chek-${bill.at.slice(0, 10)}.csv`, [["Sayt Studio — tarif to'lovi"], ["Do'kon", site.name], ["Sana", dateText(bill.at)], ["Tarif", TARIFFS.find((one) => one.id === bill.plan)?.name ?? bill.plan], ["Summa", bill.sum]]);
  const bar = (label: string, Icon: typeof ShoppingCart, now: string, max: string, part: number) => (
    <div className="flex items-center gap-[14px]"><span className="grid size-[40px] shrink-0 place-items-center rounded-full bg-white/10"><Icon className="size-[20px]" /></span><div className="min-w-0 flex-1"><div className="flex justify-between gap-3 text-[15.5px]"><span>{label}</span><span><b>{now}</b> / {max}</span></div><span className="mt-[6px] block h-[7px] rounded-full bg-white/20"><span className="block h-full rounded-full bg-white" style={{ width: `${Math.min(100, Math.max(3, part * 100))}%` }} /></span></div></div>
  );
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      {open ? <PlanPage tariff={open} mine={open.id === plan} blocked={rankOf(open.id) < rankOf(plan) ? usedAbove(open.id, use) : []} pick={() => setAsk(open.id)} /> : null}
      <div className={cn("space-y-[16px] max-md:space-y-[12px]", open && "max-md:hidden")}>
      <PageHead icon={Layers} title="Tarif" sub={`${site.name} saytining tarifi, limitlari va to'lovlari.`} />
      <section className="relative max-md:hidden grid grid-cols-[1.25fr_0.8fr_1.6fr] items-center gap-[24px] overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_50%,#6a2378)] px-[30px] py-[20px] text-white shadow-[0_14px_34px_rgba(60,15,80,.2)] max-xl:grid-cols-1 max-md:px-[18px]">
        <div><div className="flex items-center gap-[14px]"><span className="grid size-[58px] place-items-center rounded-[14px] bg-white/15"><Crown className="size-[32px] text-[#ffd36b]" /></span><b className="text-[38px] font-bold tracking-[-0.03em]">{current.name}</b><span className="rounded-full bg-[#22b14c] px-[14px] py-[4px] text-[17px] font-semibold">Faol</span></div><p className="mt-[8px] text-[17px] text-white/90">{site.name} saytingiz {current.name} tarifi imkoniyatlarida ishlayapti.</p></div>
        <div className="border-white/20 xl:border-l xl:pl-[24px]"><span className="text-[15px] text-white/80">Keyingi to&apos;lov</span><b className="block text-[30px] font-bold">{dateText(next.toISOString())}</b><span className="text-[16px] text-white/85">({left} kun qoldi)</span></div>
        <div className="space-y-[12px] border-white/20 pr-[150px] xl:border-l xl:pl-[24px] max-xl:pr-0">
          {bar("Buyurtmalar (oylik)", ShoppingCart, spaced(monthOrders), current.orders === Infinity ? "cheksiz" : `${spaced(current.orders)} ta`, current.orders === Infinity ? 0.05 : monthOrders / current.orders)}
          {bar("Mahsulotlar", Package, String(app.products.length), current.products === Infinity ? "cheksiz" : `${current.products} ta`, current.products === Infinity ? 0.05 : app.products.length / current.products)}
          {bar("Saqlash hajmi", Layers, `${gb < 0.1 ? (gb * 1024).toFixed(1).replace(".", ",") + " MB" : gb.toFixed(1).replace(".", ",") + " GB"}`, `${current.gb} GB`, gb / current.gb)}
        </div>
        <img src="/design/atir/banner-tarif.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[170px] object-cover [mask-image:linear-gradient(to_right,transparent,#000_40%)] max-xl:hidden" />
      </section>
      <section className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_50%,#6a2378)] px-[16px] py-[16px] text-white md:hidden"><div className="relative z-10 flex items-center gap-[10px]"><Crown className="size-[30px] text-[#ffd36b]" /><b className="text-[28px] font-bold">{current.name}</b><span className="rounded-full bg-[#22b14c] px-[10px] py-[2px] text-[14px] font-semibold">Faol</span></div><p className="relative z-10 mt-[6px] max-w-[64%] text-[14.5px] text-white/90">{site.name} saytingiz {current.name} tarifida, {monthOrders} / {current.orders === Infinity ? "cheksiz" : spaced(current.orders)} buyurtma.</p><img src="/design/atir/banner-tarif.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[40%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_40%)]" /></section>
      <div className="space-y-[10px] md:hidden">{TARIFFS.map((tariff) => { const Icon = ICONS[tariff.id]; const mine = tariff.id === plan; return <button key={tariff.id} type="button" onClick={() => go({ tarif: tariff.id })} className={cn("flex w-full items-center gap-[12px] rounded-[18px] border bg-white p-[12px] text-left shadow-[0_4px_16px_rgba(90,40,130,.06)]", mine ? "border-2 border-[#b47ddc] bg-[#fdf9ff]" : "border-[#f0e8f6]")}><Icon className="size-[30px] shrink-0 self-start text-[#7a2a9b]" strokeWidth={1.6} /><span className="min-w-0 flex-1"><span className="flex items-center gap-[8px]"><b className="text-[20px] font-bold">{tariff.name}</b>{mine ? <span className="rounded-full bg-[linear-gradient(90deg,#8a3db0,#6b2190)] px-[9px] py-[2px] text-[12.5px] font-semibold text-white">Joriy tarif</span> : null}</span><span className="block text-[13.5px] text-[#4f4860]">{tariff.text}</span><b className={cn("mt-[2px] block text-[20px] font-bold", mine && "text-[#6b2190]")}>{spaced(tariff.price)} so&apos;m <span className="text-[15px] font-normal">/ oy</span></b></span><img src={ART[tariff.id]} alt="" className="h-[86px] w-[70px] rounded-[10px] object-cover mix-blend-multiply" /><ChevronDown className="size-[20px] -rotate-90" /></button>; })}</div>
      <div className="grid grid-cols-3 gap-[18px] max-xl:grid-cols-1 max-md:hidden">
        {TARIFFS.map((tariff) => {
          const Icon = ICONS[tariff.id];
          const mine = tariff.id === plan;
          const down = rankOf(tariff.id) < rankOf(plan);
          const blocked = down ? usedAbove(tariff.id, use) : [];
          return (
            <Card key={tariff.id} className={cn("relative flex flex-col overflow-hidden p-[20px]", mine && "border-2 border-[#b47ddc] bg-[linear-gradient(180deg,#fbf6fe,#fff)] shadow-[0_16px_40px_rgba(120,50,160,.14)]")}>
              <div className="flex items-start gap-[14px]"><IconTile icon={Icon} size={54} /><div className="min-w-0 flex-1"><h3 className="text-[25px] font-bold tracking-[-0.03em]">{tariff.name}</h3><p className="text-[15px] text-[#4f4860]">{tariff.text}</p></div>{mine ? <Pill className="bg-[linear-gradient(90deg,#8a3db0,#6b2190)] text-white">Joriy tarif</Pill> : null}</div>
              <div className="mt-[14px] flex items-baseline gap-[8px]"><b className={cn("text-[34px] font-bold tracking-[-0.03em]", mine && "text-[#6b2190]")}>{spaced(tariff.price)} so&apos;m</b><span className="text-[18px]">/ oy</span></div>
              <div className="relative mt-[10px] flex-1">
                <ul className="relative z-10 space-y-[6px] pr-[120px] text-[15.5px] max-md:pr-[90px]">{tariff.list.map((text) => <li key={text} className="flex gap-[10px]"><Check className="mt-[2px] size-[18px] shrink-0 text-[#7a2a9b]" strokeWidth={2.4} />{text}</li>)}</ul>
                <img src={ART[tariff.id]} alt="" className="absolute right-0 top-0 w-[120px] rounded-[12px] mix-blend-multiply max-md:w-[90px]" />
              </div>
              {blocked.length ? <p className="mt-[12px] flex gap-[8px] rounded-[12px] bg-[#fff4e6] px-[12px] py-[8px] text-[13.5px] leading-[1.4] text-[#9a4b00]"><Lock className="mt-[1px] size-[16px] shrink-0" /><span>{tariff.name}ga o&apos;tib bo&apos;lmaydi: {blocked.join("; ")}.</span></p> : null}
              <button type="button" disabled={mine || blocked.length > 0} onClick={() => setAsk(tariff.id)} className={cn("mt-[14px] h-[52px] w-full text-[18px]", mine ? cn(mainBtn, "disabled:opacity-100") : cn("inline-flex items-center justify-center gap-[9px] rounded-[12px] bg-[#efe4fa] font-semibold text-[#5c1a7b] hover:bg-[#e6d6f7] disabled:cursor-not-allowed disabled:opacity-50"))}>{mine ? <><Check className="size-[22px]" />Joriy tarifingiz</> : `${tariff.name} tarifini tanlash`}</button>
            </Card>
          );
        })}
      </div>
      <div className="grid grid-cols-[0.75fr_1fr] gap-[18px] max-xl:grid-cols-1">
        <Card className="p-[18px]">
          <Title icon={CreditCard} title="To'lov usullari" sub="Tarif to'lovini qulay usullar orqali amalga oshiring." />
          <div className="mt-[16px] grid grid-cols-4 gap-[12px] max-md:grid-cols-2">{[["click", "Click"], ["payme", "Payme"], ["uzcard", "UZCARD"], ["humo", "HUMO"]].map(([id, name]) => <button key={id} type="button" aria-pressed={method === id} onClick={() => setMethod(id)} className={cn("flex h-[92px] flex-col items-center justify-center gap-[6px] rounded-[16px] border bg-white text-[16px] font-semibold shadow-[0_4px_14px_rgba(90,40,130,.06)]", method === id ? "border-[#8a3db0] ring-2 ring-[#8a3db0]/20" : "border-[#f0e8f6]")}>{id === "uzcard" ? <b className="text-[22px] font-black text-[#0a5fb4]">U</b> : id === "humo" ? <b className="text-[20px] max-[1500px]:text-[16px] font-black italic text-[#1e2a3a]">HUMO<span className="text-[#c2913a]">)))</span></b> : <PayLogo id={id} size={36} />}<span className={id === "uzcard" ? "text-[12px] tracking-[.2em] text-[#0a5fb4]" : id === "humo" ? "sr-only" : ""}>{name}</span></button>)}</div>
          <p className="mt-[12px] text-[13.5px] text-[#7d7590]">Onlayn to&apos;lov tez orada ulanadi. Hozircha tarif tanlanadi, hisob alohida yuboriladi.</p>
        </Card>
        <Card className="p-[18px]">
          <Title icon={Clock} title="To'lovlar tarixi" sub="Tarif bo'yicha amalga oshirilgan to'lovlar."><button type="button" onClick={() => downloadTable("tarif-tolovlari.csv", [["Sana", "Tarif", "Summa"], ...bills.map((bill) => [dateText(bill.at), bill.plan, bill.sum])])} className="flex items-center gap-1 text-[15.5px] font-semibold text-[#6b2190] max-md:hidden">Barcha to&apos;lovlar <ArrowRight className="size-[17px]" /></button></Title>
          <div className="mt-[12px] grid grid-cols-[150px_100px_1fr_120px_120px_160px] gap-x-[10px] rounded-[10px] bg-[#f8f3fc] px-[12px] py-[8px] text-[14.5px] font-semibold max-md:hidden"><span>Sana</span><span>Tarif</span><span>Davr</span><span>Summa</span><span>Holat</span><span>Chek</span></div>
          {bills.map((bill, index) => { const end = new Date(bill.at); end.setMonth(end.getMonth() + 1); const paid = app.sample; return (
            <div key={index} className="grid grid-cols-[150px_100px_1fr_120px_120px_160px] items-center gap-x-[10px] border-b border-[#f6f1fa] px-[12px] py-[10px] text-[15px] last:border-0 max-md:grid-cols-[1fr_auto] max-md:gap-y-1">
              <span className="flex items-center gap-[8px]"><CalendarDays className="size-[18px]" />{dateText(bill.at)}</span>
              <Pill tone="purple" className="w-fit">{TARIFFS.find((one) => one.id === bill.plan)?.name}</Pill>
              <span className="max-md:hidden">1 oy ({dateText(bill.at, false)} – {dateText(end.toISOString(), false)})</span>
              <b className="font-semibold">{somText(bill.sum)}</b>
              {paid ? <Pill tone="green" className="w-fit"><Check className="size-[14px]" />To&apos;langan</Pill> : <Pill tone="orange" className="w-fit"><Clock3 className="size-[14px]" />Kutilmoqda</Pill>}
              <button type="button" onClick={() => receipt(bill)} className="flex items-center gap-[8px] text-[14.5px] font-medium text-[#6b2190] max-md:hidden"><Download className="size-[18px]" />Chek yuklab olish</button>
            </div>
          ); })}
          {!bills.length ? <p className="py-8 text-center text-[15px] text-[#7d7590]">Hali to&apos;lov yo&apos;q. Sinov davri bepul.</p> : null}
        </Card>
      </div>
      </div>
      {ask ? (
        <Modal label={`${TARIFFS.find((one) => one.id === ask)!.name} tarifiga o'tish`} close={() => setAsk(null)}>
          <div className="space-y-[14px] p-[22px] text-[16px]">
            <p>Oylik narx: <b>{somText(TARIFFS.find((one) => one.id === ask)!.price)}</b>. Yangi limitlar darhol ishlaydi.</p>
            <p className="rounded-[12px] bg-[#f6eefc] px-[14px] py-[10px] text-[15px]">Onlayn to&apos;lov hali ulanmagan: tarif hozir o&apos;zgaradi, to&apos;lov hisobi keyin yuboriladi.</p>
            <div className="flex justify-end gap-[10px]"><button type="button" onClick={() => setAsk(null)} className={cn(softBtn, "h-[48px] px-[20px]")}>Bekor qilish</button><button type="button" onClick={() => choose(ask)} className={cn(mainBtn, "h-[48px] px-[24px]")}>Tarifni tanlash</button></div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

/** One plan on its own phone page. */
function PlanPage({ tariff, mine, blocked, pick }: { tariff: (typeof TARIFFS)[number]; mine: boolean; blocked: string[]; pick: () => void }) {
  const Icon = ICONS[tariff.id];
  return (
    <div className="space-y-[12px] pb-[70px] md:hidden">
      <PhoneTop title={`${tariff.name} tarifi`} back="/kabinet/tarif" />
      <section className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_50%,#6a2378)] p-[18px] text-white"><div className="relative z-10 flex items-center gap-[10px]"><Icon className="size-[30px] text-[#ffd36b]" /><b className="text-[30px] font-bold">{tariff.name}</b></div><p className="relative z-10 mt-[6px] max-w-[60%] text-[16px] text-white/90">{tariff.text}</p><img src={ART[tariff.id]} alt="" className="absolute bottom-0 right-[10px] top-[10px] w-[34%] rounded-[12px] object-cover opacity-90" /></section>
      <div className="flex items-center justify-between"><b className="text-[28px] font-bold text-[#6b2190]">{spaced(tariff.price)} so&apos;m <span className="text-[18px] font-normal text-ink">/ oy</span></b>{mine ? <span className="inline-flex h-[32px] items-center gap-[6px] rounded-full bg-[linear-gradient(90deg,#8a3db0,#6b2190)] px-[12px] text-[14px] font-semibold text-white"><Check className="size-[15px]" />Joriy tarif</span> : null}</div>
      <Card className="p-[14px]"><Title icon={Layers} title="Tarif imkoniyatlari" className="[&>span]:!size-[38px]" /><ul className="mt-[10px] space-y-[8px] text-[15.5px]">{tariff.list.map((text) => <li key={text} className="flex gap-[10px]"><Check className="mt-[2px] size-[18px] shrink-0 text-[#7a2a9b]" strokeWidth={2.4} />{text}</li>)}</ul></Card>
      <Card className="grid grid-cols-3 py-[12px] text-center">{[[ShoppingCart, tariff.orders === Infinity ? "∞" : `${spaced(tariff.orders)} ta`, "buyurtma / oy"], [Layers, `${tariff.gb} GB`, "saqlash hajmi"], [Package, tariff.products === Infinity ? "∞" : `${tariff.products} ta`, "mahsulot"]].map(([Glyph, value, label], index) => { const G = Glyph as typeof Layers; return <div key={index} className={cn(index > 0 && "border-l border-[#eee5f5]")}><G className="mx-auto size-[24px] text-[#7a2a9b]" /><b className="mt-1 block text-[17px] font-bold">{String(value)}</b><span className="text-[13px] text-[#4f4860]">{String(label)}</span></div>; })}</Card>
      {blocked.length ? <p className="flex gap-[8px] rounded-[12px] bg-[#fff4e6] px-[12px] py-[8px] text-[14px] text-[#9a4b00]"><Lock className="mt-[1px] size-[16px] shrink-0" /><span>{tariff.name}ga o&apos;tib bo&apos;lmaydi: {blocked.join("; ")}.</span></p> : null}
      <button type="button" disabled={mine || blocked.length > 0} onClick={pick} className={cn(mainBtn, stickyPhone, "h-[54px] text-[18px]")}><CreditCard className="size-[21px]" />{mine ? "Joriy tarifingiz" : "Tarifni o'zgartirish"}</button>
    </div>
  );
}

// ---------------------------------------------------------------- Sozlamalar
const HOURS = ["Har kuni, 09:00 – 21:00", "Har kuni, 10:00 – 22:00", "Du–Sha, 09:00 – 20:00", "Du–Ju, 09:00 – 18:00", "24/7"];

export function AtirSettings() {
  const app = useAtirData();
  const store = useApp();
  const site = useSite();
  const touch = useTouch();
  const params = useSearchParams();
  const [tab, setTab] = useState<"asosiy" | "yetkazish">(params.get("bolim") === "yetkazish" ? "yetkazish" : "asosiy");
  const part = params.get("bolim") ?? "";
  const go = useGo();
  // Telefonda avval bo'limlar ro'yxati, bosilgan bo'lim alohida ochiladi.
  const show = (key: string) => (part === key ? "" : "max-md:hidden");
  const titles: Record<string, string> = { asosiy: "Asosiy ma'lumotlar", domen: "Domen holati", integratsiya: "Integratsiyalar", yetkazish: "Yetkazib berish" };
  const header = store.sections.find((section) => section.type === "header");
  const contact = store.sections.find((section) => section.type === "contact");
  const about = store.sections.find((section) => section.type === "about") ?? store.sections.find((section) => section.type === "hero");
  const text = (value: unknown) => (typeof value === "string" ? value : "");
  const rules = rulesOf(store.style);
  const [form, setForm] = useState(() => ({ name: site.name, phone: site.phone || "+998 ", hours: site.hours || app.data.settings.hours, address: site.address, about: text(about?.data.text).slice(0, 300), logo: text(header?.data.logoImage) }));
  const [ride, setRide] = useState(() => ({ delivery: rules.delivery, pickup: rules.pickup, price: rules.price, min: rules.min, free: rules.free, zones: rules.zones.join(", ") }));
  const [setup, setSetup] = useState<"click" | "payme" | "bot" | null>(null);
  const [bot, setBot] = useState(app.data.settings.bot);
  const change = (patch: Partial<typeof form>) => setForm((now) => ({ ...now, ...patch }));
  const pays = rules.pay;
  const togglePay = (id: PaymentMethod, on: boolean) => { store.patchStyle({ checkout: { ...rules, pay: on ? [...new Set([...pays, id])] : pays.filter((one) => one !== id).length ? pays.filter((one) => one !== id) : ["naqd"] } }); touch(); app.toast("success", on ? `${id === "click" ? "Click" : "Payme"} saytda to'lov usuli sifatida chiqadi` : "To'lov usuli olib tashlandi"); };
  const save = () => {
    if (!form.name.trim()) return app.toast("error", "Do'kon nomini yozing");
    if (form.phone.replace(/\D/g, "").length < 12) return app.toast("error", "Telefon raqamini to'liq yozing");
    if (header) store.patchSection(header.id, { ...header.data, logoText: form.name.trim(), phone: form.phone.trim(), logoImage: form.logo });
    if (contact) store.patchSection(contact.id, { ...contact.data, phone: form.phone.trim(), address: form.address.trim(), hours: form.hours });
    if (about) store.patchSection(about.id, { ...about.data, text: form.about.trim() });
    if (form.name.trim() !== site.name) store.renameSite(form.name.trim());
    if (tab === "yetkazish") store.patchStyle({ checkout: { ...rules, delivery: ride.delivery, pickup: ride.pickup, price: ride.price, min: ride.min, free: ride.free, zones: ride.zones.split(",").map((one) => one.trim()).filter(Boolean) } });
    app.write((now) => ({ ...now, settings: { ...now.settings, hours: form.hours } }));
    touch();
    app.toast("success", "O'zgarishlar saqlandi");
  };
  const link = store.domain && store.domainStatus === "ok" ? store.domain : addressOf(site.slug);
  const box = "rounded-[18px] border border-[#f0e8f6] bg-white p-[18px] shadow-[0_6px_24px_rgba(90,40,130,.06)]";
  return (
    <div className="space-y-[16px] max-md:space-y-[12px] max-md:pb-[70px]">
      {part ? <PhoneTop title={titles[part] ?? "Sozlamalar"} back="/kabinet/sozlamalar" /> : null}
      <div className={cn(part && "max-md:hidden")}><PageHead icon={Settings} title="Sozlamalar" sub={`${site.name} do'koni ma'lumotlari, domen va integratsiyalar.`} /></div>
      <div className={cn("space-y-[10px] md:hidden", part && "hidden")}>
        {([["asosiy", Info, "Asosiy ma'lumotlar", "Do'kon nomi, logo, aloqa va manzil."], ["domen", Globe, "Domen holati", "Sizning saytingiz manzili."], ["integratsiya", Layers, "Integratsiyalar", "To'lov, buyurtma va aloqa xizmatlari."], ["yetkazish", Truck, "Yetkazib berish", "Narx, hudud va olib ketish."]] as const).map(([key, Icon, name, text], index) => (
          <button key={key} type="button" onClick={() => { if (key === "yetkazish" || key === "asosiy") setTab(key); go({ bolim: key }); }} className={cn("flex w-full items-center gap-[14px] rounded-[18px] border bg-white px-[14px] py-[14px] text-left shadow-[0_4px_16px_rgba(90,40,130,.06)]", index === 0 ? "border-[#e6d6f2] bg-[#f8f0fd]" : "border-[#f0e8f6]")}><Icon className="size-[30px] shrink-0 text-[#7a2a9b]" strokeWidth={1.6} /><span className="min-w-0 flex-1"><b className="block text-[18px] font-bold">{name}</b><span className="text-[14px] text-[#4f4860]">{text}</span></span>{key === "domen" && store.online ? <Pill tone="green" className="h-[26px] text-[13px]"><Check className="size-[14px]" />Ulangan</Pill> : null}<ChevronDown className="size-[20px] -rotate-90" /></button>
        ))}
      </div>
      <div className="max-md:hidden"><Chips label="Sozlamalar bo'limlari" value={tab} set={setTab} items={[["asosiy", "Asosiy ma'lumotlar", Info], ["yetkazish", "Yetkazib berish", Truck]]} /></div>
      <div className="grid grid-cols-[1fr_1fr] items-start gap-[18px] max-xl:grid-cols-1">
        {tab === "asosiy" ? (
          <section className={cn(box, show("asosiy"))}>
            <Title icon={Info} title="Asosiy ma'lumotlar" sub="Do'koningiz haqidagi umumiy ma'lumotlar." />
            <div className="mt-[16px] grid grid-cols-[1fr_270px] gap-[18px] max-md:grid-cols-1">
              <div className="space-y-[12px]"><Label text="Do'kon nomi" must><input className={field} value={form.name} onChange={(event) => change({ name: event.target.value.slice(0, 40) })} /></Label><Label text="Telefon raqam" must><span className="relative flex items-center"><Phone className="pointer-events-none absolute left-[14px] size-[19px]" /><input className={cn(field, "pl-[44px]")} inputMode="tel" value={form.phone} onChange={(event) => change({ phone: event.target.value })} /></span></Label></div>
              <div><span className="mb-[6px] block text-[14.5px] font-semibold">Do&apos;kon logotipi</span><div className="flex gap-[12px]"><span className="relative">{form.logo ? <img src={form.logo} alt="Logotip" className="size-[124px] rounded-[14px] bg-[#2a0f36] object-cover" /> : <span className="grid size-[124px] place-items-center rounded-[14px] bg-[#2a0f36]"><ShopLogo size={90} /></span>}</span><label className="grid h-[124px] flex-1 cursor-pointer place-items-center rounded-[14px] border-2 border-dashed border-[#d9c2ec] text-center hover:bg-[#faf4fe]"><span><Upload className="mx-auto size-[24px]" /><b className="mt-1 block text-[14px] font-medium">Logoni yuklash</b><span className="text-[11.5px] text-[#5f5870]">PNG, JPG (maks. 5 MB)</span></span><input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (file) change({ logo: await shrinkImage(file, 320) }); event.target.value = ""; }} /></label></div>{form.logo ? <button type="button" onClick={() => change({ logo: "" })} className="mt-[6px] text-[13.5px] text-[#d3203f]">Logoni olib tashlash</button> : null}</div>
            </div>
            <div className="mt-[12px] space-y-[12px]">
              <Label text="Ish vaqti" must><span className="relative flex items-center"><Clock className="pointer-events-none absolute left-[14px] size-[19px]" /><select className={cn(field, "appearance-none pl-[44px]")} value={form.hours} onChange={(event) => change({ hours: event.target.value })}>{[...new Set([form.hours, ...HOURS])].map((one) => <option key={one}>{one}</option>)}</select><ChevronDown className="pointer-events-none absolute right-[14px] size-[19px]" /></span></Label>
              <Label text="Manzil" must><span className="relative flex items-center"><MapPin className="pointer-events-none absolute left-[14px] size-[19px]" /><input className={cn(field, "pl-[44px]")} value={form.address} onChange={(event) => change({ address: event.target.value })} placeholder="Toshkent shahri, Chilonzor tumani, ..." /></span></Label>
              <Label text="Qisqacha tavsif"><span className="relative block"><textarea rows={3} value={form.about} onChange={(event) => change({ about: event.target.value.slice(0, 300) })} className="w-full rounded-[11px] border border-[#e6ddef] px-[14px] py-[10px] pb-[26px] text-[15px] leading-[1.45] outline-none focus:border-[#8a3db0]" /><span className="absolute bottom-[10px] right-[14px] text-[13px] text-[#5f5870]">{form.about.length} / 300</span></span></Label>
            </div>
          </section>
        ) : (
          <section className={cn(box, show("yetkazish"))}>
            <Title icon={Truck} title="Yetkazib berish" sub="Saytdagi savat shu qoidalar bilan hisoblaydi." />
            <div className="mt-[16px] space-y-[14px] text-[15.5px]">
              <div className="flex items-center gap-3"><span className="flex-1">Kuryer bilan yetkazib berish</span><Switch purple on={ride.delivery} set={(delivery) => setRide({ ...ride, delivery })} name="Yetkazib berish" /></div>
              <div className="flex items-center gap-3"><span className="flex-1">Do&apos;kondan olib ketish</span><Switch purple on={ride.pickup} set={(pickup) => setRide({ ...ride, pickup })} name="Olib ketish" /></div>
              <div className="grid grid-cols-3 gap-[12px] max-md:grid-cols-1">
                <Label text="Yetkazish narxi"><input className={field} inputMode="numeric" value={ride.price ? spaced(ride.price) : ""} placeholder="Bepul" onChange={(event) => setRide({ ...ride, price: digits(event.target.value) })} /></Label>
                <Label text="Eng kam buyurtma"><input className={field} inputMode="numeric" value={ride.min ? spaced(ride.min) : ""} placeholder="Yo'q" onChange={(event) => setRide({ ...ride, min: digits(event.target.value) })} /></Label>
                <Label text="Bepul yetkazish"><input className={field} inputMode="numeric" value={ride.free ? spaced(ride.free) : ""} placeholder="summadan" onChange={(event) => setRide({ ...ride, free: digits(event.target.value) })} /></Label>
              </div>
              <Label text="Hududlar" hint="(vergul bilan)"><input className={field} value={ride.zones} onChange={(event) => setRide({ ...ride, zones: event.target.value })} placeholder="Chilonzor, Yunusobod, Mirzo Ulug'bek" /></Label>
            </div>
          </section>
        )}
        <div className={cn("space-y-[18px]", part !== "domen" && part !== "integratsiya" && "max-md:hidden")}>
          <section className={cn(box, show("domen"))}>
            <Title icon={Globe} title="Domen holati" sub="Sizning saytingiz internetda qanday manzilda ishlaydi." />
            <div className="mt-[14px] flex items-center gap-[14px] rounded-[16px] border border-[#f0e8f6] px-[16px] py-[12px] shadow-[0_4px_14px_rgba(90,40,130,.05)]"><Link2 className="size-[26px] text-[#7a2a9b]" /><b className="min-w-0 flex-1 truncate text-[22px] font-bold tracking-[-0.02em] max-md:text-[16px]">{link}</b>{store.online ? <Pill tone="green" className="h-[36px] px-[14px] text-[16px]"><Check className="size-[17px]" />Ulangan</Pill> : <Pill tone="orange" className="h-[36px] px-[14px] text-[15px]">Chop etilmagan</Pill>}<a href={`/s/${site.slug}`} target="_blank" rel="noreferrer" aria-label="Saytni ochish" className={cn(softBtn, "size-[44px] px-0")}><ExternalLink className="size-[20px]" /></a></div>
            {!store.domain ? <Link href="/studio/domen" className="mt-[10px] inline-flex items-center gap-1 text-[15px] font-semibold text-[#6b2190]">O&apos;z domeningizni ulash (masalan, nafisparfum.uz) <ArrowRight className="size-[16px]" /></Link> : null}
          </section>
          <section className={cn(box, show("integratsiya"))}>
            <Title icon={Layers} title="Integratsiyalar" sub="To'lov, buyurtma va kommunikatsiya xizmatlarini ulang." />
            <div className="mt-[14px] space-y-[12px]">
              {(["click", "payme"] as const).map((id) => (
                <div key={id} className="flex items-center gap-[14px] rounded-[16px] border border-[#f0e8f6] px-[14px] py-[12px] shadow-[0_4px_14px_rgba(90,40,130,.05)]"><PayLogo id={id} size={42} /><div className="min-w-0 flex-1"><b className="block text-[20px] font-bold">{id === "click" ? "Click" : "Payme"}</b><span className="text-[14.5px] text-[#4f4860]">Onlayn to&apos;lovlarni qabul qilish.</span></div>{pays.includes(id) ? <Pill tone="green" className="h-[36px] px-[12px] text-[15.5px]"><Check className="size-[16px]" />Ulangan</Pill> : null}<button type="button" onClick={() => setSetup(id)} className={cn(softBtn, "h-[42px] px-[14px] text-[15px] font-medium")}><Settings className="size-[18px]" />{pays.includes(id) ? "Sozlash" : "Ulash"}</button></div>
              ))}
              <div className="flex flex-wrap items-center gap-[14px] rounded-[16px] border border-[#f0e8f6] px-[14px] py-[12px] shadow-[0_4px_14px_rgba(90,40,130,.05)]"><span className="grid size-[42px] place-items-center rounded-full bg-[#2aa3e8] text-white"><Send className="size-[21px]" /></span><div className="min-w-0 flex-1"><b className="block text-[20px] font-bold">Telegram buyurtma boti</b><span className="text-[14.5px] text-[#4f4860]">Buyurtmalar va bildirishnomalar Telegram orqali.</span>{app.data.settings.bot ? <span className="mt-[6px] block w-fit rounded-full bg-[#f4ecfb] px-[14px] py-[3px] text-[15px] font-semibold text-[#6b2190]">@{app.data.settings.bot}</span> : null}</div>{app.data.settings.botOn ? <Pill tone="green" className="h-[36px] px-[12px] text-[15.5px]"><Check className="size-[16px]" />Ulangan</Pill> : null}<button type="button" onClick={() => setSetup("bot")} className={cn(softBtn, "h-[42px] px-[14px] text-[15px] font-medium")}><Settings className="size-[18px]" />{app.data.settings.botOn ? "Sozlash" : "Ulash"}</button></div>
            </div>
          </section>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_400px] items-center gap-[18px] max-xl:grid-cols-1">
        <section className={cn("relative flex h-[140px] items-center overflow-hidden rounded-[18px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_50%,#6a2378)] px-[26px] text-white max-md:h-[110px]", part && "max-md:hidden")}><Crown className="size-[38px] text-[#ffd36b]" /><div className="relative z-10 ml-[14px]"><b className="block text-[28px] font-bold tracking-[-0.03em] max-md:text-[21px]">{form.name || site.name}</b><span className="text-[17px] text-white/85">Premium atirlar do&apos;koni</span></div><img src="/design/atir/banner-marketing.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[66%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_20%)] max-md:opacity-40" /></section>
        <button type="button" onClick={save} className={cn(mainBtn, "h-[60px] text-[21px]", stickyPhone, "max-md:h-[54px] max-md:text-[18px]", (!part || part === "domen" || part === "integratsiya") && "max-md:hidden")}><Check className="size-[25px]" />O&apos;zgarishlarni saqlash</button>
      </div>
      {setup === "click" || setup === "payme" ? (
        <Modal label={`${setup === "click" ? "Click" : "Payme"} sozlamasi`} close={() => setSetup(null)}>
          <div className="space-y-[14px] p-[22px] text-[15.5px]">
            <div className="flex items-center gap-3"><span className="flex-1">Saytda to&apos;lov usuli sifatida ko&apos;rsatish</span><Switch purple on={pays.includes(setup)} set={(on) => togglePay(setup, on)} name="Saytda ko'rsatish" /></div>
            <p className="rounded-[12px] bg-[#f6eefc] px-[14px] py-[10px] text-[14.5px] leading-[1.5]">Yoqilganda mijoz buyurtmada {setup === "click" ? "Click" : "Payme"}ni tanlay oladi va siz to&apos;lovni buyurtma sahifasida &quot;To&apos;lov olindi&quot; deb belgilaysiz. Pulni avtomatik qabul qilish (merchant ulash) tez orada qo&apos;shiladi.</p>
            <div className="flex justify-end"><button type="button" onClick={() => setSetup(null)} className={cn(mainBtn, "h-[46px] px-[22px]")}>Tayyor</button></div>
          </div>
        </Modal>
      ) : setup === "bot" ? (
        <Modal label="Telegram buyurtma boti" close={() => setSetup(null)}>
          <div className="space-y-[14px] p-[22px] text-[15.5px]">
            <Label text="Bot nomi" hint="(@BotFather'da yaratilgan)"><input className={field} value={bot} onChange={(event) => setBot(event.target.value.replace(/[^A-Za-z0-9_]/g, "").slice(0, 32))} placeholder="NafisParfumBot" /></Label>
            <p className="rounded-[12px] bg-[#fff4e6] px-[14px] py-[10px] text-[14.5px] leading-[1.5] text-[#7a3d00]">Bot nomi saqlanadi va mijozlarga ko&apos;rsatiladi. Buyurtmalarni bot orqali avtomatik yuborish hali ulanmagan — hozircha yangi buyurtma shu panelda ovoz bilan bildiriladi.</p>
            <div className="flex justify-end gap-[10px]">{app.data.settings.botOn ? <button type="button" onClick={() => { app.write((now) => ({ ...now, settings: { ...now.settings, botOn: false } })); setSetup(null); }} className={cn(softBtn, "h-[46px] px-[18px] text-[#d3203f]")}>Uzish</button> : null}<button type="button" onClick={() => { if (!bot) return app.toast("error", "Bot nomini yozing"); app.write((now) => ({ ...now, settings: { ...now.settings, bot, botOn: true } })); app.toast("success", "Bot saqlandi"); setSetup(null); }} className={cn(mainBtn, "h-[46px] px-[22px]")}>Saqlash</button></div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------- Yordam
const FAQ: [typeof Globe, string, string][] = [
  [FileText, "Domenni qanday ulash mumkin?", "Saytingizga o'z domeningizni ulash uchun: Sozlamalar → Domen bo'limiga o'ting, \"Domen ulash\" tugmasini bosing, domen manzilingizni kiriting (masalan, nafisparfum.uz) va ko'rsatmalarga muvofiq DNS yozuvlarini sozlang. Odatda ulanish 5–30 daqiqa ichida faollashadi."],
  [CreditCard, "Click va Payme to'lovlarini qanday sozlash mumkin?", "Sozlamalar → Integratsiyalar bo'limida Click yoki Payme yonidagi \"Ulash\"ni bosing va \"Saytda ko'rsatish\"ni yoqing. Mijoz buyurtmada shu usulni tanlaydi, siz esa buyurtma sahifasida to'lovni \"olindi\" deb belgilaysiz."],
  [Package, "Mahsulotlarni qanday qo'shish mumkin?", "Mahsulotlar (Atirlar) → \"Mahsulot qo'shish\". Nom, brend, hajm, konsentratsiya, narx va qoldiqni kiriting, rasm yuklang va \"Mahsulotni qo'shish\"ni bosing. O'zgarishlar saytga \"Saytga chiqarish\" tugmasi bilan chiqadi."],
  [Send, "Telegram botni qanday ulash mumkin?", "@BotFather'da bot yarating, so'ng Sozlamalar → Integratsiyalar → Telegram buyurtma boti → \"Ulash\" oynasiga bot nomini yozing."],
  [Zap, "Aksiya qanday ishlaydi?", "Marketing → \"Yangi aksiya\": atirni va chegirma foizini tanlang. Narx saytda darhol o'zgaradi, belgilangan kun tugaganda o'zi eski narxga qaytadi."],
  [ShoppingCart, "Buyurtma holatini mijozga qanday bildiraman?", "Buyurtmani oching va \"Telegram orqali xabar yuborish\"ni bosing: tayyor matn nusxalanadi va mijozning Telegrami ochiladi."],
];
const ANSWERS: [RegExp, string][] = [[/domen/i, FAQ[0][2]], [/click|payme|to'?lov/i, FAQ[1][2]], [/mahsulot|atir|qo'?sh/i, FAQ[2][2]], [/telegram|bot/i, FAQ[3][2]], [/aksiya|chegirma|promokod/i, FAQ[4][2]], [/buyurtma|holat/i, FAQ[5][2]]];
/** The same answers as numbered steps, for the phone page of a question. */
const STEPS_OF: [string, string][][] = [
  [["Sozlamalar bo'limiga o'ting", "Asosiy menyudan \"Sozlamalar\"ni tanlang."], ["Domen bo'limini oching", "\"Domen ulash\" tugmasini bosing."], ["Domen manzilini kiriting", "Masalan, nafisparfum.uz."], ["DNS yozuvlarini sozlang", "Sizga kerakli DNS yozuvlari ko'rsatiladi, ularni domen provayderingizda kiriting."], ["Ulanishni tasdiqlang", "Odatda ulanish 5–30 daqiqa ichida faollashadi."]],
  [["Sozlamalarni oching", "\"Integratsiyalar\" bo'limiga o'ting."], ["Click yoki Payme'ni tanlang", "Yonidagi \"Ulash\" tugmasini bosing."], ["Saytda ko'rsatishni yoqing", "Mijoz buyurtmada shu usulni tanlay oladi."], ["To'lovni belgilang", "Buyurtma sahifasida \"To'lov olindi\" tugmasini bosing."]],
  [["Mahsulotlar bo'limini oching", "\"Mahsulot qo'shish\" tugmasini bosing."], ["Asosiy ma'lumotlarni yozing", "Nom, kategoriya, brend, hajm va konsentratsiya."], ["Narx va qoldiqni kiriting", "Chegirma bo'lsa, foizini qo'ying."], ["Rasm yuklang va saqlang", "\"Mahsulotni qo'shish\" tugmasini bosing."], ["Saytga chiqaring", "Pastdagi \"Saytga chiqarish\" tugmasi bilan."]],
  [["@BotFather'da bot yarating", "Telegramda /newbot buyrug'i bilan."], ["Sozlamalarni oching", "\"Integratsiyalar\" → Telegram buyurtma boti."], ["Bot nomini yozing", "Masalan, NafisParfumBot va saqlang."]],
  [["Marketing bo'limini oching", "\"Yangi aksiya\" tugmasini bosing."], ["Atir va foizni tanlang", "Qachongacha amal qilishini belgilang."], ["Aksiyani boshlang", "Narx saytda darhol o'zgaradi, muddat tugaganda qaytadi."]],
  [["Buyurtmani oching", "Buyurtmalar ro'yxatidan tanlang."], ["Holatni o'zgartiring", "Masalan, \"Yetkazilmoqda\"."], ["Telegram orqali yuboring", "Tayyor matn nusxalanadi va mijozning Telegrami ochiladi."]],
];
type Line = { me: boolean; text: string; at: string };

export function AtirHelp() {
  const app = useAtirData();
  const { account, slug } = useApp();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(0);
  const [all, setAll] = useState(false);
  const [chat, setChat] = useState<Line[]>(() => [{ me: false, text: "Assalomu alaykum! 👋\nSaytStudio bo'yicha savollaringiz bo'lsa, marhamat, yozing. Sizga yordam beraman.", at: new Date().toISOString() }]);
  const [say, setSay] = useState("");
  const [ticket, setTicket] = useState<{ subject: string; text: string; phone: string } | null>(null);
  const params = useSearchParams();
  const go = useGo();
  const asked = params.get("savol");
  const found = FAQ.map((item, index) => [item, index] as const).filter(([[, question, answer]]) => `${question} ${answer}`.toLowerCase().includes(query.trim().toLowerCase()));
  const shown = query || all ? found : found.slice(0, 4);
  const send = () => {
    const value = say.trim();
    if (!value) return;
    const answer = ANSWERS.find(([test]) => test.test(value))?.[1] ?? "Bu savolga tayyor javobim yo'q. \"Murojaat yuborish\" orqali yozing — jamoamiz javob beradi.";
    setChat((list) => [...list, { me: true, text: value, at: new Date().toISOString() }, { me: false, text: answer, at: new Date().toISOString() }]);
    setSay("");
  };
  const tickets = app.data.tickets;
  const state: Record<Ticket["state"], [string, Parameters<typeof Pill>[0]["tone"]]> = { yangi: ["Yuborildi", "purple"], korilmoqda: ["Ko'rib chiqilmoqda", "blue"], javob: ["Javob berildi", "green"], yopilgan: ["Yakunlangan", "green"] };
  // answers of the team
  const ids = tickets.map((one) => one.id).filter((id) => id.length === 36).join(",");
  const [news, setNews] = useState<TicketState[]>([]);
  useEffect(() => {
    let alive = true;
    void readTickets(ids ? ids.split(",") : []).then((list) => { if (alive) setNews(list); });
    return () => { alive = false; };
  }, [ids]);
  const [sending, setSending] = useState(false);
  const submitTicket = async () => {
    if (sending) return;
    if (!ticket?.subject.trim()) return app.toast("error", "Mavzuni yozing");
    if (!cleanPhone(ticket.phone)) return app.toast("error", "Telefon raqamingizni to'liq yozing");
    setSending(true);
    const result = await sendTicket({ name: account.name, phone: ticket.phone, subject: ticket.subject, text: ticket.text.trim() || ticket.subject, slug });
    setSending(false);
    if (!result.ok) return app.toast("error", result.text);
    app.write((now) => ({ ...now, tickets: [{ id: result.id, number: result.number, subject: ticket.subject.trim(), text: ticket.text.trim(), at: new Date().toISOString(), state: "yangi" }, ...now.tickets] }));
    app.toast("success", `Murojaat №${result.number} yuborildi`);
    setTicket(null);
  };
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      {asked !== null && FAQ[Number(asked)] ? (() => { const [Icon, question] = FAQ[Number(asked)]; return (
        <div className="space-y-[12px] pb-[70px] md:hidden">
          <PhoneTop title="Savol va javob (FAQ)" back="/kabinet/yordam" />
          <section className="relative flex items-center gap-[14px] overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,#3c1346,#6a2378)] p-[16px] text-white"><span className="grid size-[52px] shrink-0 place-items-center rounded-[14px] bg-white/15"><Icon className="size-[28px]" /></span><b className="text-[22px] font-bold leading-[1.2]">{question}</b><Globe className="ml-auto size-[56px] shrink-0 text-white/40" strokeWidth={1.2} /></section>
          <Card className="p-[16px]"><p className="text-[16px]">Quyidagi qadamlarni bajaring:</p><ol className="mt-[12px] space-y-[14px]">{STEPS_OF[Number(asked)].map(([title, text], index) => <li key={title} className="flex gap-[14px]"><span className={cn("grid size-[38px] shrink-0 place-items-center rounded-full border-2 text-[16px] font-semibold", index === 0 ? "border-[#7a2a9b] bg-[#7a2a9b] text-white" : "border-[#d9cde3]")}>{index + 1}</span><span><b className="block text-[17px] font-semibold">{title}</b><span className="text-[14.5px] text-[#4f4860]">{text}</span></span></li>)}</ol><p className="mt-[14px] flex gap-[10px] rounded-[12px] bg-[#f6eefc] p-[12px] text-[14.5px]"><Info className="size-[20px] shrink-0 text-[#7a2a9b]" /><span><b>Eslatma:</b> savol qolsa, yordam chatiga yozing.</span></p></Card>
          <button type="button" onClick={() => app.toast("info", "Video qo'llanmalar tez orada qo'shiladi")} className={cn(mainBtn, stickyPhone, "h-[54px] text-[18px]")}><Play className="size-[20px]" />Video qo&apos;llanmani ko&apos;rish</button>
        </div>
      ); })() : null}
      <div className={cn("space-y-[16px] max-md:space-y-[12px]", asked !== null && "max-md:hidden")}>
      <PageHead icon={HelpCircle} title="Yordam" sub="SaytStudio bilan ishlash bo'yicha yordam, qo'llanmalar va qo'llab-quvvatlash." />
      <section className="relative flex min-h-[146px] items-center gap-[40px] overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_50%,#6a2378)] px-[40px] py-[20px] text-white max-md:flex-col max-md:items-start max-md:gap-[12px] max-md:px-[18px]">
        <h2 className="text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] max-md:text-[24px]">Qanday yordam<br className="max-md:hidden" /> bera olamiz?</h2>
        <div className="relative z-10 w-full max-w-[740px]"><label className="relative flex h-[60px] items-center"><Search className="pointer-events-none absolute left-[22px] size-[25px] text-[#6b2190]" /><input type="search" aria-label="Savolni qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Savolingizni yozing..." className="h-full w-full rounded-[13px] bg-white pl-[64px] pr-4 text-[19px] text-ink outline-none" /></label><p className="mt-[10px] text-[16px] text-white/85">Masalan: {["domen ulash", "Click sozlash", "mahsulot qo'shish"].map((one, index) => <button key={one} type="button" onClick={() => setQuery(one.split(" ")[0])} className="hover:underline">{index ? ", " : ""}&ldquo;{one}&rdquo;</button>)}</p></div>
        <img src="/design/atir/banner-yordam.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[280px] object-cover [mask-image:linear-gradient(to_right,transparent,#000_40%)] max-xl:hidden" />
      </section>
      <div className="grid grid-cols-3 gap-[18px] max-md:gap-[8px]">
        {([[Play, "Video qo'llanmalar", "Platformadan foydalanish bo'yicha bosqichma-bosqich videolar.", () => app.toast("info", "Video qo'llanmalar tez orada qo'shiladi")], [Send, "Telegram qo'llab-quvvatlash", "Tezkor javob olish uchun yordam chatiga yozing.", () => document.getElementById("atir-chat")?.focus()], [Headphones, "Murojaat yuborish", "Muammo yoki taklifingizni rasmiy ravishda yuboring.", () => setTicket({ subject: "", text: "", phone: account.phone })]] as const).map(([Icon, title, text, go], index) => (
          <button key={title} type="button" onClick={go} className="flex items-center gap-[16px] rounded-[18px] border border-[#f0e8f6] bg-white p-[16px] text-left shadow-[0_6px_24px_rgba(90,40,130,.06)] hover:bg-[#fdfaff] max-md:flex-col max-md:gap-[6px] max-md:p-[10px] max-md:text-center">
            {index === 1 ? <span className="grid size-[70px] shrink-0 place-items-center rounded-full bg-[#2aa3e8] text-white max-md:size-[52px]"><Send className="size-[32px]" /></span> : <IconTile icon={Icon} size={70} className="max-md:!size-[52px]" />}
            <span className="min-w-0 flex-1"><b className="block text-[21px] font-bold tracking-[-0.02em] max-md:text-[14px] max-md:leading-[1.2]">{title}</b><span className="text-[15.5px] leading-[1.4] text-[#4f4860] max-md:hidden">{text}</span></span>
            <span className="grid size-[46px] shrink-0 place-items-center rounded-[12px] bg-[#f4ecfb] text-[#6b2190] max-md:size-auto max-md:bg-transparent"><ArrowRight className="size-[22px]" /></span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_0.88fr] items-start gap-[18px] max-xl:grid-cols-1">
        <Card className="p-[16px]">
          <Title icon={HelpCircle} title="Tez-tez so'raladigan savollar (FAQ)" sub="Eng ko'p beriladigan savollarga javoblar.">{!query && !all ? <button type="button" onClick={() => setAll(true)} className="flex items-center gap-1 text-[16px] font-semibold text-[#6b2190] max-md:hidden">Barcha savollar <ArrowRight className="size-[17px]" /></button> : null}</Title>
          <div className="mt-[14px] space-y-[12px]">
            {shown.map(([[Icon, question, answer], index]) => (
              <div key={question} className={cn("rounded-[14px] border", open === index ? "border-[#e6d6f2] bg-[#faf5fe]" : "border-[#f0e8f6]")}>
                <button type="button" aria-expanded={open === index} onClick={() => { if (window.matchMedia("(max-width: 767px)").matches) { go({ savol: String(index) }); return; } setOpen(open === index ? -1 : index); }} className={cn("flex w-full items-center gap-[14px] px-[18px] py-[14px] text-left text-[18.5px] font-semibold max-md:text-[16px]", open === index && "rounded-t-[14px] bg-[#f4ebfb] max-md:rounded-[14px]")}><Icon className="size-[24px] shrink-0 text-[#6b2190]" strokeWidth={1.7} /><span className="flex-1">{question}</span>{open === index ? <ChevronUp className="size-[22px]" /> : <ChevronDown className="size-[22px]" />}</button>
                {open === index ? <div className="px-[20px] pb-[16px] pt-[10px] text-[16px] leading-[1.55] max-md:hidden"><p>{answer}</p><ol className="mt-[10px] space-y-[6px]">{STEPS_OF[index].map(([title, text], number) => <li key={title} className="flex gap-[10px]"><span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-[#efe3fa] text-[13.5px] font-bold text-[#6b2190]">{number + 1}</span><span><b className="font-semibold">{title}.</b> {text}</span></li>)}</ol></div> : null}
              </div>
            ))}
            {!shown.length ? <p className="py-6 text-center text-[15.5px] text-[#7d7590]">Bu bo&apos;yicha javob topilmadi. Chatga yozing yoki murojaat yuboring.</p> : null}
          </div>
        </Card>
        <div className="space-y-[18px]">
          <Card className="p-[16px]">
            <Title icon={Headphones} title="Jonli yordam"><Pill tone="green"><span className="size-[9px] rounded-full bg-[#22b14c]" />Onlayn</Pill></Title>
            <div className="mt-[12px] max-h-[300px] space-y-[10px] overflow-y-auto pr-1">
              {chat.map((line, index) => line.me ? (
                <div key={index} className="ml-auto flex w-fit max-w-[85%] items-end gap-[10px] rounded-[12px] bg-[linear-gradient(90deg,#8a3db0,#6b2190)] px-[16px] py-[10px] text-[16px] text-white"><span className="whitespace-pre-line">{line.text}</span><span className="shrink-0 text-[13px] text-white/80">{clock(line.at)} ✓✓</span></div>
              ) : (
                <div key={index} className="flex items-start gap-[12px]"><img src="/design/atir/face-operator.jpg" alt="" className="size-[50px] shrink-0 rounded-full object-cover" /><div className="max-w-[85%] rounded-[14px] bg-[#f6f1fa] px-[16px] py-[10px] text-[15.5px] leading-[1.45]"><span className="whitespace-pre-line">{line.text}</span><span className="mt-1 block text-right text-[13px] text-[#5f5870]">{clock(line.at)}</span></div></div>
              ))}
            </div>
            <form onSubmit={(event) => { event.preventDefault(); send(); }} className="mt-[12px] flex gap-[10px]"><label className="flex h-[50px] min-w-0 flex-1 items-center gap-[10px] rounded-[13px] border border-[#ebe2f3] px-[14px] focus-within:border-[#8a3db0]"><Paperclip className="size-[20px] text-[#5f5870]" /><input id="atir-chat" aria-label="Xabar" value={say} onChange={(event) => setSay(event.target.value)} placeholder="Xabar yozing..." className="min-w-0 flex-1 text-[16px] outline-none" /><Smile className="size-[22px] text-[#5f5870]" /></label><button type="submit" aria-label="Yuborish" className={cn(mainBtn, "size-[50px] px-0")}><Send className="size-[22px]" /></button></form>
            <p className="mt-[8px] text-[13px] text-[#7d7590]">Tayyor javoblar avtomatik beriladi. Murakkab savol bo&apos;lsa, murojaat yuboring.</p>
          </Card>
          <Card className="p-[16px]">
            <Title icon={FileText} title="Mening murojaatlarim" sub="Yuborgan murojaatlaringiz holati."><button type="button" onClick={() => setTicket({ subject: "", text: "", phone: account.phone })} className="flex items-center gap-1 text-[16px] font-semibold text-[#6b2190]">Yangi murojaat <Plus className="size-[18px]" /></button></Title>
            <div className="mt-[10px]">{tickets.map((old) => { const fresh = news.find((item) => item.id === old.id); return { ...old, state: fresh?.state ?? old.state, answer: fresh?.answer ?? "" }; }).map((one) => <div key={one.id} className="grid grid-cols-[76px_minmax(0,1fr)_120px_auto] items-center gap-x-[12px] border-b border-[#f6f1fa] py-[10px] text-[15.5px] last:border-0 max-md:grid-cols-[66px_1fr_auto]"><Pill tone="gray" className="font-bold">#{one.number}</Pill><span className="truncate">{one.subject}</span><span className="text-[14.5px] text-[#4f4860] max-md:hidden">{dateText(one.at, false)}, {clock(one.at)}</span><Pill tone={state[one.state][1]} className="text-[13.5px]">{one.state === "korilmoqda" ? <Clock className="size-[14px]" /> : <CircleCheck className="size-[14px]" />}{state[one.state][0]}</Pill>{one.answer ? <p className="col-span-full mt-[8px] whitespace-pre-line rounded-[11px] bg-[#f6f1fa] px-[14px] py-[10px] text-[15px] leading-[1.45]"><b>Javob:</b> {one.answer}</p> : null}</div>)}{!tickets.length ? <p className="py-6 text-center text-[15px] text-[#7d7590]">Hali murojaat yo&apos;q.</p> : null}</div>
          </Card>
        </div>
      </div>
      </div>
      {ticket ? (
        <Modal label="Yangi murojaat" close={() => setTicket(null)}>
          <div className="space-y-[14px] p-[22px]">
            <Label text="Mavzu" must><input className={field} value={ticket.subject} onChange={(event) => setTicket({ ...ticket, subject: event.target.value.slice(0, 80) })} placeholder="Masalan: Click to'lovini ulashda muammo" /></Label>
            <Label text="Telefon" must><input className={field} autoComplete="tel" {...phoneField(ticket.phone, (value) => setTicket((old) => (old ? { ...old, phone: value } : old)))} /></Label>
            <Label text="Batafsil"><textarea rows={4} value={ticket.text} onChange={(event) => setTicket({ ...ticket, text: event.target.value.slice(0, 1000) })} className="w-full rounded-[11px] border border-[#e6ddef] p-[12px] text-[15px] outline-none focus:border-[#8a3db0]" /></Label>
            <p className="text-[13.5px] text-[#7d7590]">Javob shu yerda chiqadi yoki telefoningizga beriladi.</p>
            <div className="flex justify-end gap-[10px]"><button type="button" onClick={() => setTicket(null)} className={cn(softBtn, "h-[48px] px-[20px]")}>Bekor qilish</button><button type="button" disabled={sending} onClick={() => void submitTicket()} className={cn(mainBtn, "h-[48px] px-[24px]")}>Yuborish</button></div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

