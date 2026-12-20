"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Coins, Copy, Gift, Image as ImageIcon, Megaphone, Pencil, Plus, Send, Tag, Trash2, ExternalLink } from "lucide-react";
import { codeLine, cleanCode } from "@/lib/checkout";
import { addressOf, useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import { goodsOf, priceOf, type Deal } from "@/lib/atir";
import type { Product, Promo } from "@/lib/data/types";
import { useTouch } from "./food-kit";
import { Bottle, Card, Chips, dateText, digits, field, growth, Label, mainBtn, Modal, monthStart, PageHead, Pill, softBtn, somText, spaced, Stat, Switch, Title, useAtirData, type AtirApp } from "./atir-kit";

type Tab = "aksiya" | "promo" | "banner" | "telegram";
const toIso = (text: string) => { const [day, month, year] = text.split("."); return year ? `${year}-${month}-${day}` : ""; };
const fromIso = (iso: string) => iso.split("-").reverse().join(".");
const endText = (text: string) => (!text || text.endsWith("2099") ? "Doimiy" : dateText(`${toIso(text)}T12:00:00`));
const today = () => new Date().toISOString().slice(0, 10);

function Instagram({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden><defs><linearGradient id="ig-atir" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".6" stopColor="#d62976" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="url(#ig-atir)" strokeWidth="2.2" /><circle cx="12" cy="12" r="4.4" fill="none" stroke="url(#ig-atir)" strokeWidth="2.2" /><circle cx="17.6" cy="6.4" r="1.3" fill="#d62976" /></svg>;
}

/** Deals that really change prices on the site, promo codes the checkout accepts, banners and ready posts. */
export function AtirMarketing() {
  const app = useAtirData();
  const site = useSite();
  const touch = useTouch();
  const [tab, setTab] = useState<Tab>("aksiya");
  const [deal, setDeal] = useState<Partial<Deal> | null>(null);
  const [promo, setPromo] = useState<Partial<Promo> | null>(null);
  const [post, setPost] = useState<"instagram" | "telegram" | null>(null);
  const deals = app.data.deals;
  const productOf = (id: string) => app.products.find((product) => product.id === id);
  // Aksiyani yoqish narxni saytda o'zgartiradi, o'chirish eski narxni qaytaradi.
  const price = (product: Product, percent: number) => { app.upsertProduct({ ...product, salePrice: percent ? Math.round((product.price * (100 - percent)) / 100 / 1000) * 1000 : undefined, promo: Boolean(percent) }); touch(); };
  const setDeals = (next: Deal[]) => app.write((now) => ({ ...now, deals: next }));
  const switchDeal = (one: Deal, on: boolean) => { const product = productOf(one.productId); if (product) price(product, on ? one.percent : 0); setDeals(deals.map((item) => (item.id === one.id ? { ...item, active: on } : item))); };
  useEffect(() => {
    // Muddati o'tgan aksiya o'zi o'chadi va narx qaytadi.
    const late = deals.filter((one) => one.active && one.till && one.till < today());
    if (!late.length) return;
    for (const one of late) { const product = productOf(one.productId); if (product) price(product, 0); }
    setDeals(deals.map((one) => (late.includes(one) ? { ...one, active: false } : one)));
    app.toast("info", `${late.length} ta aksiya muddati tugadi va o'chirildi`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const usedBy = (code: string) => app.orders.filter((order) => order.items.some((item) => item.name === codeLine(code))).length;
  const dealOrders = (one: Deal) => { const product = productOf(one.productId); return product ? app.orders.filter((order) => goodsOf(order).some((item) => item.name.startsWith(product.name) && item.price === priceOf(product))).length : 0; };
  const month = monthStart();
  const lastMonth = monthStart(1);
  const promoOrders = (from: string, to = "9") => app.orders.filter((order) => (order.at ?? "") >= from && (order.at ?? "") < to && order.items.some((item) => item.name.startsWith(codeLine(""))));
  const dealMoney = (from: string, to = "9") => app.orders.filter((order) => order.status !== "bekor" && (order.at ?? "") >= from && (order.at ?? "") < to && (order.items.some((item) => item.price < 0) || goodsOf(order).some((item) => { const product = app.products.find((one) => item.name.startsWith(one.name)); return product?.salePrice && item.price < product.price; }))).reduce((sum, order) => sum + order.total, 0);
  const promoNow = app.sample ? app.promos.reduce((sum, one) => sum + one.used, 0) : promoOrders(month).length;
  const promoBefore = app.sample ? Math.round(promoNow / 1.37) : promoOrders(lastMonth, month).length;
  const active = deals.filter((one) => one.active).length;
  const saveDeal = () => {
    if (!deal?.productId || !deal.percent) return app.toast("error", "Atir va chegirma foizini tanlang");
    const product = productOf(deal.productId)!;
    const next: Deal = { id: deal.id ?? `d${Date.now()}`, productId: deal.productId, name: deal.name?.trim() || `${product.name} — maxsus chegirma`, percent: Math.min(90, deal.percent), till: deal.till || "", active: deal.active ?? true };
    setDeals(deal.id ? deals.map((one) => (one.id === deal.id ? next : one)) : [next, ...deals]);
    if (next.active) price(product, next.percent);
    app.toast("success", deal.id ? "Aksiya saqlandi" : "Aksiya boshlandi: narx saytda o'zgardi");
    setDeal(null);
  };
  const removeDeal = (one: Deal) => { if (!window.confirm(`"${one.name}" aksiyasi o'chirilsinmi? Atir eski narxiga qaytadi.`)) return; if (one.active) { const product = productOf(one.productId); if (product) price(product, 0); } setDeals(deals.filter((item) => item.id !== one.id)); };
  const savePromo = () => {
    const code = cleanCode(promo?.code);
    if (!code || !promo?.value) return app.toast("error", "Promokod va chegirmani yozing");
    if (app.promos.some((one) => one.code === code && one.id !== promo.id)) return app.toast("error", "Bunday promokod bor");
    app.upsertPromo({ id: promo.id ?? app.newId("promo"), code, type: promo.type ?? "foiz", value: promo.value, used: promo.used ?? 0, limit: promo.limit ?? 0, from: promo.from || fromIso(today()), to: promo.to || "31.12.2099", active: promo.active ?? true, minOrder: promo.minOrder ?? 0, newOnly: Boolean(promo.newOnly) });
    touch();
    app.toast("success", "Promokod saqlandi, saytda ishlaydi");
    setPromo(null);
  };
  const dealRows = (list: Deal[]) => list.map((one) => {
    const product = productOf(one.productId);
    return (
      <div key={one.id} className="grid grid-cols-[52px_minmax(0,1fr)_86px_168px_86px_110px_80px] items-center gap-x-[10px] border-b border-[#f6f1fa] px-[10px] py-[6px] text-[15px] last:border-0 max-md:grid-cols-[48px_1fr_auto] max-md:gap-y-1">
        <Bottle src={product?.image} size={42} className="max-md:row-span-2" />
        <b className="truncate font-semibold">{one.name}</b>
        <Pill tone="pink" className="justify-self-center">-{one.percent}%</Pill>
        <span className="flex items-center gap-[8px] whitespace-nowrap max-md:col-start-2"><CalendarDays className="size-[17px]" />{one.till ? `${dateText(`${one.till}T12:00:00`)} gacha` : "Muddatsiz"}</span>
        <b className="text-center font-semibold max-md:hidden">{dealOrders(one)} ta</b>
        <span className="flex items-center gap-[8px] max-md:col-start-3 max-md:row-start-2"><Switch on={one.active} set={(on) => switchDeal(one, on)} name={`${one.name} faol`} /><span className="max-md:hidden">{one.active ? "Faol" : "Nofaol"}</span></span>
        <span className="flex gap-[4px] max-md:hidden"><button type="button" aria-label="Tahrirlash" onClick={() => setDeal(one)} className="grid size-[36px] place-items-center rounded-[9px] hover:bg-[#f6eefb]"><Pencil className="size-[19px]" /></button><button type="button" aria-label="O'chirish" onClick={() => removeDeal(one)} className="grid size-[36px] place-items-center rounded-[9px] text-[#e0244a] hover:bg-[#fff3f5]"><Trash2 className="size-[19px]" /></button></span>
      </div>
    );
  });
  const promoRows = app.promos.map((one) => (
    <div key={one.id} className="grid grid-cols-[minmax(110px,1.2fr)_80px_minmax(100px,1fr)_minmax(124px,1.2fr)_86px_100px_80px] items-center gap-x-[10px] border-b border-[#f6f1fa] px-[10px] py-[6px] text-[15px] last:border-0 max-md:grid-cols-[1fr_auto] max-md:gap-y-1">
      <button type="button" onClick={() => { void navigator.clipboard?.writeText(one.code).catch(() => undefined); app.toast("success", `${one.code} nusxalandi`); }} className="w-fit"><Pill tone="purple" className="h-[32px] px-[14px] text-[15.5px] font-bold">{one.code}</Pill></button>
      <Pill tone="pink" className="justify-self-center max-md:justify-self-end">{one.type === "foiz" ? `${one.value}%` : one.type === "summa" ? `-${spaced(one.value)}` : "Bepul yetkazish"}</Pill>
      <span className="text-center max-md:hidden">{one.minOrder ? somText(one.minOrder) : "—"}</span>
      <span className="flex items-center gap-[8px] whitespace-nowrap max-md:text-[14px]"><CalendarDays className="size-[17px]" />{endText(one.to)}</span>
      <b className="text-center font-semibold max-md:hidden">{one.used + (app.sample ? 0 : usedBy(one.code))} ta</b>
      <span className="flex items-center gap-[8px] max-md:justify-self-end"><Switch on={one.active} set={() => { app.togglePromo(one.id); touch(); }} name={`${one.code} faol`} /><span className="max-md:hidden">{one.active ? "Faol" : "Nofaol"}</span></span>
      <span className="flex gap-[4px] max-md:hidden"><button type="button" aria-label="Tahrirlash" onClick={() => setPromo(one)} className="grid size-[36px] place-items-center rounded-[9px] hover:bg-[#f6eefb]"><Pencil className="size-[19px]" /></button><button type="button" aria-label="O'chirish" onClick={() => { if (window.confirm(`${one.code} o'chirilsinmi?`)) { app.removePromo(one.id); touch(); } }} className="grid size-[36px] place-items-center rounded-[9px] text-[#e0244a] hover:bg-[#fff3f5]"><Trash2 className="size-[19px]" /></button></span>
    </div>
  ));
  const head = (cols: string[], grid: string) => <div className={cn("grid items-center gap-x-[10px] rounded-[10px] bg-[#f8f3fc] px-[10px] py-[8px] text-[14px] font-semibold max-md:hidden", grid)}>{cols.map((col, index) => <span key={index} className={index > 1 && index < cols.length - 1 ? "text-center" : ""}>{col}</span>)}</div>;
  const dealsCard = (
    <Card className="p-[14px]">
      <Title icon={Gift} title="Faol aksiyalar" sub="Do'koningizda amal qilayotgan aksiyalar.">{tab === "aksiya" && deals.length > 3 ? <button type="button" onClick={() => setTab("aksiya")} className="flex items-center gap-1 text-[15.5px] font-semibold text-[#6b2190]">Barcha aksiyalar <ArrowRight className="size-[17px]" /></button> : <button type="button" onClick={() => setDeal({ percent: 10 })} className="flex items-center gap-1 text-[15.5px] font-semibold text-[#6b2190]"><Plus className="size-[17px]" />Qo&apos;shish</button>}</Title>
      <div className="mt-[10px]">{head(["", "Aksiya nomi", "Chegirma", "Amal qilish muddati", "Buyurtmalar", "Holat", "Amallar"], "grid-cols-[52px_minmax(0,1fr)_86px_168px_86px_110px_80px]")}{dealRows(deals)}{!deals.length ? <p className="py-6 text-center text-[15px] text-[#7d7590]">Hali aksiya yo&apos;q. Bir atirga chegirma qo&apos;ying — narx saytda darhol o&apos;zgaradi.</p> : null}</div>
    </Card>
  );
  const promosCard = (
    <Card className="p-[14px]">
      <Title icon={Tag} title="Promokodlar" sub="Mijozlar uchun maxsus promokodlar (chegirmalar)."><button type="button" onClick={() => setPromo({ type: "foiz", value: 10 })} className="flex items-center gap-1 text-[15.5px] font-semibold text-[#6b2190]"><Plus className="size-[17px]" />Yangi promokod</button></Title>
      <div className="mt-[10px]">{head(["Promokod", "Chegirma", "Minimal summa", "Amal qilish muddati", "Ishlatilgan", "Holat", "Amallar"], "grid-cols-[minmax(110px,1.2fr)_80px_minmax(100px,1fr)_minmax(124px,1.2fr)_86px_100px_80px]")}{promoRows}{!app.promos.length ? <p className="py-6 text-center text-[15px] text-[#7d7590]">Hali promokod yo&apos;q.</p> : null}</div>
    </Card>
  );
  return (
    <div className="space-y-[16px] max-md:space-y-[12px]">
      <PageHead icon={Megaphone} title="Marketing" sub={`${site.name} uchun aksiyalar, promokodlar va marketing kampaniyalarini boshqaring.`} />
      <section className="relative flex min-h-[156px] items-center overflow-hidden rounded-[22px] bg-[linear-gradient(100deg,#2a0d34,#3c1346_45%,#6a2378)] text-white shadow-[0_14px_34px_rgba(60,15,80,.2)] max-md:min-h-[130px]">
        <div className="relative z-10 px-[40px] max-md:px-[18px]">
          <h2 className="text-[32px] font-semibold tracking-[-0.03em] max-md:text-[21px]">Sotuvlarni marketing bilan oshiring</h2>
          <ul className="mt-[10px] grid grid-cols-[auto_auto] gap-x-[46px] gap-y-[8px] text-[18px] max-md:grid-cols-1 max-md:gap-y-[3px] max-md:text-[13.5px]">{["Aksiyalar va chegirmalar", "Telegram xabarnomalar", "Promokodlar", "Bannerlar va reklama"].map((text) => <li key={text} className="flex items-center gap-[10px]"><Check className="size-[21px]" />{text}</li>)}</ul>
        </div>
        <img src="/design/atir/banner-marketing.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[46%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_12%)] max-md:w-[34%] max-md:object-[62%_50%]" />
      </section>
      <div className="grid grid-cols-[1fr_1.05fr_1.2fr_0.68fr] items-center gap-[14px] max-xl:grid-cols-2 max-md:gap-[10px]">
        <Stat icon={Gift} label="Faol aksiyalar" value={`${active} ta`} grow={app.sample ? 50 : 0} />
        <Stat icon={Tag} label="Promokod orqali buyurtmalar" value={`${promoNow} ta`} grow={growth(promoNow, promoBefore)} />
        <Stat icon={Coins} label="Marketingdan tushum" value={somText(dealMoney(month))} grow={growth(dealMoney(month), dealMoney(lastMonth, month))} />
        <button type="button" onClick={() => setDeal({ percent: 10 })} className={cn(mainBtn, "h-[58px] text-[20px] max-md:h-[50px] max-md:text-[17px]")}><Plus className="size-[24px]" />Yangi aksiya</button>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_456px] items-start gap-[18px] max-xl:grid-cols-1">
        <div className="min-w-0 space-y-[14px]">
          <Chips label="Marketing bo'limlari" value={tab} set={setTab} items={[["aksiya", "Aksiyalar", Gift], ["promo", "Promokodlar", Tag], ["banner", "Bannerlar", ImageIcon], ["telegram", "Telegram xabarnoma", Send]]} className="[&>button]:min-w-[186px] [&>button]:justify-center max-md:[&>button]:min-w-0" />
          {tab === "aksiya" ? <>{dealsCard}{promosCard}</> : tab === "promo" ? promosCard : tab === "banner" ? <Banners /> : <TelegramBox app={app} />}
        </div>
        <div className="space-y-[14px]">
          <Card className="p-[16px]">
            <div className="flex items-start gap-[12px]"><Instagram className="size-[46px] shrink-0" /><div className="min-w-0 flex-1"><h3 className="text-[20px] font-bold">Instagram kampaniyasi</h3><p className="text-[15px] text-[#4f4860]">Yangi koleksiya – {deals.find((one) => one.active)?.percent ?? 20}% chegirma</p></div><Pill tone="green" className="text-[13px]"><Check className="size-[14px]" />Tavsiya etiladi</Pill></div>
            <div className="mt-[12px] flex gap-[16px]"><img src="/design/atir/sauvage-hero.jpg" alt="" className="h-[124px] w-[190px] shrink-0 rounded-[12px] object-cover" /><ul className="space-y-[6px] text-[15.5px]">{["Reels va postlar", "Maqsadli auditoriya", "Saytga yo'naltirish"].map((text) => <li key={text} className="flex items-center gap-[10px]"><Check className="size-[18px] text-[#7a2a9b]" strokeWidth={2.4} />{text}</li>)}<li className="flex items-center gap-[10px]"><Check className="size-[18px] text-[#7a2a9b]" strokeWidth={2.4} />Promokod: <Pill className="h-[26px] font-bold">{app.promos.find((one) => one.active)?.code ?? "ATIR20"}</Pill></li></ul></div>
            <button type="button" onClick={() => setPost("instagram")} className={cn(mainBtn, "mt-[14px] h-[48px] w-full text-[16.5px]")}><Instagram className="size-[21px] rounded-[6px] bg-white p-[1px]" />Instagram kampaniyasini boshlash</button>
          </Card>
          <Card className="p-[16px]">
            <div className="flex items-start gap-[12px]"><span className="grid size-[46px] shrink-0 place-items-center rounded-full bg-[#2aa3e8] text-white"><Send className="size-[23px]" /></span><div className="min-w-0 flex-1"><h3 className="text-[20px] font-bold">Telegram xabarnoma</h3><p className="text-[15px] text-[#4f4860]">Obunachilarga maxsus taklif</p></div><Pill tone="green" className="text-[13px]"><Check className="size-[14px]" />Tayyor</Pill></div>
            <div className="mt-[12px] flex gap-[16px]"><img src="/design/atir/b-baccarat.jpg" alt="" className="h-[124px] w-[190px] shrink-0 rounded-[12px] bg-[#f6e9f2] object-contain" /><ul className="space-y-[6px] text-[15.5px]">{["Aksiya haqida xabar", "Promokod yuborish", "Yangi mahsulotlar", "To'g'ridan-to'g'ri havola"].map((text) => <li key={text} className="flex items-center gap-[10px]"><Check className="size-[18px] text-[#7a2a9b]" strokeWidth={2.4} />{text}</li>)}</ul></div>
            <button type="button" onClick={() => setPost("telegram")} className={cn(mainBtn, "mt-[14px] h-[48px] w-full text-[16.5px]")}><Send className="size-[20px]" />Telegram xabarnoma yuborish</button>
          </Card>
        </div>
      </div>
      {deal ? (
        <Modal label={deal.id ? "Aksiyani tahrirlash" : "Yangi aksiya"} close={() => setDeal(null)}>
          <div className="space-y-[14px] p-[22px]">
            <Label text="Atir" must><select className={field} value={deal.productId ?? ""} onChange={(event) => setDeal({ ...deal, productId: event.target.value })}><option value="">Atirni tanlang</option>{app.products.filter((one) => !one.draft).map((one) => <option key={one.id} value={one.id}>{one.name} {one.volume ?? ""} — {somText(one.price)}</option>)}</select></Label>
            <Label text="Aksiya nomi"><input className={field} value={deal.name ?? ""} onChange={(event) => setDeal({ ...deal, name: event.target.value })} placeholder="Masalan: Dior Sauvage – maxsus chegirma" /></Label>
            <div className="grid grid-cols-2 gap-[12px]"><Label text="Chegirma (%)" must><input className={field} inputMode="numeric" value={deal.percent ?? ""} onChange={(event) => setDeal({ ...deal, percent: Number(event.target.value.replace(/\D/g, "").slice(0, 2)) || 0 })} /></Label><Label text="Qachongacha"><input type="date" className={field} value={deal.till ?? ""} min={today()} onChange={(event) => setDeal({ ...deal, till: event.target.value })} /></Label></div>
            {deal.productId && deal.percent ? <p className="rounded-[12px] bg-[#f6eefc] px-[14px] py-[10px] text-[15px]">Saytdagi narx: <s>{somText(productOf(deal.productId)?.price ?? 0)}</s> → <b className="text-[#6b2190]">{somText(Math.round(((productOf(deal.productId)?.price ?? 0) * (100 - deal.percent)) / 100 / 1000) * 1000)}</b>. Muddat tugaganda narx o&apos;zi qaytadi.</p> : null}
            <div className="flex justify-end gap-[10px]"><button type="button" onClick={() => setDeal(null)} className={cn(softBtn, "h-[48px] px-[20px]")}>Bekor qilish</button><button type="button" onClick={saveDeal} className={cn(mainBtn, "h-[48px] px-[24px]")}>{deal.id ? "Saqlash" : "Aksiyani boshlash"}</button></div>
          </div>
        </Modal>
      ) : null}
      {promo ? (
        <Modal label={promo.id ? "Promokodni tahrirlash" : "Yangi promokod"} close={() => setPromo(null)}>
          <div className="space-y-[14px] p-[22px]">
            <div className="grid grid-cols-2 gap-[12px]"><Label text="Promokod" must><input className={cn(field, "font-bold uppercase")} value={promo.code ?? ""} onChange={(event) => setPromo({ ...promo, code: cleanCode(event.target.value) })} placeholder="ATIR20" /></Label><Label text="Turi"><select className={field} value={promo.type ?? "foiz"} onChange={(event) => setPromo({ ...promo, type: event.target.value as Promo["type"] })}><option value="foiz">Foiz (%)</option><option value="summa">Summa (so&apos;m)</option><option value="yetkazish">Bepul yetkazish</option></select></Label></div>
            <div className="grid grid-cols-2 gap-[12px]"><Label text={promo.type === "summa" ? "Chegirma (so'm)" : "Chegirma (%)"} must><input className={field} inputMode="numeric" value={promo.value ? spaced(promo.value) : ""} onChange={(event) => setPromo({ ...promo, value: promo.type === "summa" ? digits(event.target.value) : Math.min(90, digits(event.target.value)) })} /></Label><Label text="Minimal summa"><input className={field} inputMode="numeric" value={promo.minOrder ? spaced(promo.minOrder) : ""} onChange={(event) => setPromo({ ...promo, minOrder: digits(event.target.value) })} placeholder="0" /></Label></div>
            <div className="grid grid-cols-2 gap-[12px]"><Label text="Qachongacha" hint="(bo'sh = doimiy)"><input type="date" className={field} value={promo.to && !promo.to.endsWith("2099") ? toIso(promo.to) : ""} onChange={(event) => setPromo({ ...promo, to: event.target.value ? fromIso(event.target.value) : "31.12.2099" })} /></Label><Label text="Necha marta" hint="(0 = cheksiz)"><input className={field} inputMode="numeric" value={promo.limit ?? 0} onChange={(event) => setPromo({ ...promo, limit: digits(event.target.value) })} /></Label></div>
            <label className="flex items-center gap-3 text-[15.5px]"><input type="checkbox" checked={Boolean(promo.newOnly)} onChange={(event) => setPromo({ ...promo, newOnly: event.target.checked })} className="size-[20px] accent-[#6b2190]" />Faqat birinchi buyurtma uchun</label>
            <div className="flex justify-end gap-[10px]"><button type="button" onClick={() => setPromo(null)} className={cn(softBtn, "h-[48px] px-[20px]")}>Bekor qilish</button><button type="button" onClick={savePromo} className={cn(mainBtn, "h-[48px] px-[24px]")}>Saqlash</button></div>
          </div>
        </Modal>
      ) : null}
      {post ? <PostWindow app={app} kind={post} close={() => setPost(null)} /> : null}
    </div>
  );
}

/** A ready text for a post: the best deal, the promo code and the site's address. */
function useAd(app: AtirApp) {
  const site = useSite();
  const deal = app.data.deals.find((one) => one.active);
  const product = deal ? app.products.find((one) => one.id === deal.productId) : app.products.find((one) => one.featured) ?? app.products[0];
  const code = app.promos.find((one) => one.active && !one.newOnly)?.code;
  const link = `https://${addressOf(site.slug)}`;
  return useMemo(() => [
    `✨ ${site.name} — original atirlar`,
    product ? `${product.name}${product.volume ? ` ${product.volume}` : ""}${deal ? ` endi ${deal.percent}% chegirmada: ${somText(priceOf(product))}` : ` — ${somText(priceOf(product))}`}.` : "",
    code ? `🎁 Promokod: ${code}` : "",
    "🚚 Toshkent bo'ylab tez yetkazib beramiz.",
    `🛍 Buyurtma: ${link}`,
  ].filter(Boolean).join("\n"), [site.name, product, deal, code, link]);
}

function PostWindow({ app, kind, close }: { app: AtirApp; kind: "instagram" | "telegram"; close: () => void }) {
  const site = useSite();
  const ready = useAd(app);
  const [text, setText] = useState(ready);
  const copy = () => { void navigator.clipboard?.writeText(text).catch(() => undefined); app.toast("success", "Matn nusxalandi"); };
  const link = `https://${addressOf(site.slug)}`;
  return (
    <Modal label={kind === "instagram" ? "Instagram uchun post" : "Telegram xabarnoma"} close={close}>
      <div className="space-y-[14px] p-[22px]">
        <p className="text-[15px] text-[#4f4860]">{kind === "instagram" ? "Matn tayyor. Nusxa oling, Instagramda post yoki Reels ochib joylang. Profilingizga sayt manzilini ham qo'ying." : "Matn tayyor. Telegram ochiladi: kanalingiz yoki guruhingizni tanlab yuboring."}</p>
        <textarea aria-label="Post matni" rows={7} value={text} onChange={(event) => setText(event.target.value)} className="w-full rounded-[12px] border border-[#e6ddef] p-[12px] text-[15.5px] leading-[1.5] outline-none focus:border-[#8a3db0]" />
        <div className="flex flex-wrap justify-end gap-[10px]">
          <button type="button" onClick={copy} className={cn(softBtn, "h-[48px] px-[18px]")}><Copy className="size-[18px]" />Nusxa olish</button>
          {kind === "instagram" ? <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" onClick={copy} className={cn(mainBtn, "h-[48px] px-[20px]")}><ExternalLink className="size-[18px]" />Instagramni ochish</a> : <a href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text.replace(`🛍 Buyurtma: ${link}`, "").trim())}`} target="_blank" rel="noreferrer" className={cn(mainBtn, "h-[48px] px-[20px]")}><Send className="size-[18px]" />Telegramda yuborish</a>}
        </div>
      </div>
    </Modal>
  );
}

function Banners() {
  const { sections } = useAtirData();
  const hero = sections.find((section) => section.type === "hero")?.data ?? {};
  const promo = sections.find((section) => section.type === "promo")?.data;
  const text = (value: unknown) => (typeof value === "string" ? value : "");
  return (
    <Card className="p-[14px]">
      <Title icon={ImageIcon} title="Bannerlar" sub="Saytingizning bosh sahifasidagi katta rasm va aksiya bloki." />
      <div className="mt-[12px] grid grid-cols-2 gap-[12px] max-md:grid-cols-1">
        {[["Bosh banner", text(hero.title), text(hero.image)], ["Aksiya bloki", promo ? text(promo.title) : "Hali qo'shilmagan", promo ? text(promo.image) : ""]].map(([name, title, image]) => (
          <div key={name} className="overflow-hidden rounded-[14px] border border-[#f0e8f6]">
            <div className="relative h-[150px] bg-[#2a0d34]">{image ? <img src={image} alt="" className="size-full object-cover opacity-80" /> : null}<b className="absolute bottom-[12px] left-[14px] right-[14px] text-[18px] text-white">{title}</b></div>
            <div className="flex items-center gap-2 p-[12px]"><b className="flex-1 text-[15.5px]">{name}</b><Link href="/studio" className={cn(softBtn, "h-[38px] px-[14px] text-[14px]")}><Pencil className="size-[16px]" />Tahrirlash</Link></div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TelegramBox({ app }: { app: AtirApp }) {
  const site = useSite();
  const ready = useAd(app);
  const [text, setText] = useState(ready);
  const link = `https://${addressOf(site.slug)}`;
  return (
    <Card className="p-[14px]">
      <Title icon={Send} title="Telegram xabarnoma" sub="Kanal yoki guruhingizga aksiya haqida xabar." />
      <textarea aria-label="Xabar matni" rows={7} value={text} onChange={(event) => setText(event.target.value)} className="mt-[12px] w-full rounded-[12px] border border-[#e6ddef] p-[12px] text-[15.5px] leading-[1.5] outline-none focus:border-[#8a3db0]" />
      <div className="mt-[10px] flex flex-wrap items-center gap-[10px]"><span className="mr-auto text-[14px] text-[#5f5870]">Telegram ochiladi, kanalingizni tanlab yuborasiz.</span><a href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className={cn(mainBtn, "h-[46px] px-[20px]")}><Send className="size-[18px]" />Telegramda yuborish</a></div>
    </Card>
  );
}
