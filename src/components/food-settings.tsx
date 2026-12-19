"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Bell, Bike, Brush, Calculator, Check, ChefHat, ChevronDown, Clock, Coins, CreditCard, Globe, Pencil, Plus, Save, Settings, Store, Truck, UserRound, UserCog, Users, Volume2, X, type LucideIcon } from "lucide-react";
import { TelegramIcon } from "./icons";
import { Card, FoodHead, KINDS, Title, kindOf } from "./food-admin";
import { Field, Page, Tabs, Toggle, box, digits, plainButton, redButton, spaced, useTouch } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { DAYS, PAY, PAYS, hoursText, rulesOf } from "@/lib/checkout";
import { alertStore, ring } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { cn } from "@/lib/cn";
import type { PaymentMethod } from "@/lib/data/types";

const SECTIONS: [string, string, string, LucideIcon][] = [
  ["biz", "Biznes ma'lumotlari", "Kompaniya, aloqa va manzil ma'lumotlari", Store],
  ["brend", "Brend va dizayn", "Logotip, ranglar va sayt mavzusi", Brush],
  ["vaqt", "Ish vaqti", "Ish kunlari va ish soatlari", Clock],
  ["yetkaz", "Yetkazib berish sozlamalari", "Narxlar, hududlar va minimal buyurtma", Truck],
  ["tolov", "To'lov usullari", "Naqd pul, Click, Payme, Uzum Pay va boshqalar", CreditCard],
  ["bildir", "Bildirishnomalar", "Tovush, brauzer va Telegram xabarlari", Bell],
  ["rol", "Rollar va ruxsatlar", "Xodimlar rollari va ish joylari", Users],
  ["tizim", "Tizim sozlamalari", "Til, valyuta va vaqt zonasi", Settings],
  ["akk", "Akkaunt", "Ismingiz va telefoningiz", UserRound],
];
const TABS = [["Umumiy sozlamalar", Store], ["To'lovlar", CreditCard], ["Yetkazib berish", Truck], ["Bildirishnomalar", Bell], ["Akkaunt", UserRound]] as const;
type Tab = (typeof TABS)[number][0];

const TIMES = Array.from({ length: 48 }, (_, index) => `${String(Math.floor(index / 2)).padStart(2, "0")}:${index % 2 ? "30" : "00"}`);
export const COLORS = ["#E11D1D", "#FF6B00", "#F5A800", "#1F7A4D", "#3B1D12"];
const payLook: Record<PaymentMethod, [string, string]> = { naqd: ["so'm", "#16a34a"], click: ["C", "#0a84ff"], payme: ["P", "#12a8a4"], uzum: ["U", "#6b1fe0"], karta: ["▭", "#2b3a67"] };

export function PayMark({ id, size = 32 }: { id: PaymentMethod; size?: number }) {
  const [text, color] = payLook[id];
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-full font-extrabold text-white" style={{ background: color, width: size, height: size, fontSize: text.length > 1 ? size * 0.3 : size * 0.5 }}>{text}</span>;
}

export function Swatches({ value, set, wide }: { value: string; set: (color: string) => void; /** Rounded plates instead of circles. */ wide?: boolean }) {
  const shape = wide ? "h-[32px] w-[41px] rounded-[11px]" : "size-[38px] rounded-full";
  return (
    <div className={cn("flex flex-wrap items-center", wide ? "gap-[8px]" : "gap-[9px]")}>
      {COLORS.map((color) => <button key={color} type="button" aria-label={`Rang ${color}`} aria-pressed={value.toLowerCase() === color.toLowerCase()} onClick={() => set(color)} className={cn("grid place-items-center ring-offset-2 aria-pressed:ring-2", shape)} style={{ background: color, ["--tw-ring-color" as string]: color }}>{value.toLowerCase() === color.toLowerCase() ? <Check className="size-5 text-white" strokeWidth={3} /> : null}</button>)}
      <label className={cn("relative grid cursor-pointer place-items-center overflow-hidden border-2 border-dashed border-[#c5c9d8]", shape)} title="Boshqa rang"><Plus className="size-5 text-ink" /><input type="color" aria-label="Boshqa rang" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#e11d1d"} onChange={(event) => set(event.target.value)} className="absolute inset-0 cursor-pointer opacity-0" /></label>
    </div>
  );
}

/** Settings of the restaurant. "Saqlash" writes them into the site, so its cart and the server follow them. */
export function FoodSettings() {
  const { sections, style, patchSection, patchStyle, renameSite, account, patchAccount, toast, online, sites, activeSiteId } = useApp();
  const site = useSite();
  const touch = useTouch();
  const alerts = alertStore.use();
  const template = sites.find((one) => one.id === activeSiteId)?.template;
  const header = sections.find((section) => section.type === "header");
  const [tab, setTab] = useState<Tab>("Umumiy sozlamalar");
  // Telefonda sozlamalar ro'yxat bo'lib turadi, bosilgan bo'lim alohida ochiladi.
  const [open, setOpen] = useState("");
  const ph = (key: string) => (open === key ? "" : "max-md:hidden");
  const [form, setForm] = useState({ name: site.name, phone: site.phone, address: site.address, about: site.about, telegram: site.telegram, instagram: site.instagram, hours: site.hours, color: style.primary, button: style.buttonStyle, kind: kindOf(sections, template), logo: String(header?.data.logoImage || "") });
  const [rules, setRules] = useState(() => rulesOf(style));
  const [me, setMe] = useState({ name: account.name, phone: account.phone });
  const [zone, setZone] = useState("");
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const change = (next: Partial<typeof form>) => { setForm((old) => ({ ...old, ...next })); setDirty(true); setError(""); };
  const rule = (next: Partial<typeof rules>) => { setRules((old) => ({ ...old, ...next })); setDirty(true); setError(""); };
  const see = (name: Tab) => tab === name || (tab === "Umumiy sozlamalar" && name !== "Akkaunt");
  const hour = (day: number, side: 0 | 1, value: string) => {
    const hours = (rules.hours.length === 3 ? rules.hours : DAYS.map(() => ["", ""] as [string, string])).map((pair) => [...pair] as [string, string]);
    hours[day][side] = value;
    if (value && !hours[day][side ? 0 : 1]) hours[day][side ? 0 : 1] = side ? "09:00" : "23:00";
    if (!value) hours[day] = ["", ""];
    rule({ hours });
  };
  const addZone = () => {
    const name = zone.trim().replace(/\s+/g, " ").slice(0, 60);
    if (!name) return;
    if (!rules.zones.some((one) => one.toLowerCase() === name.toLowerCase())) rule({ zones: [...rules.zones, name] });
    setZone("");
  };
  const pickLogo = async (file?: File) => {
    if (!file) return;
    try { change({ logo: await shrinkImage(file, 320) }); } catch { toast("error", "Bu rasm ochilmadi. PNG yoki JPG tanlang"); }
  };

  const save = () => {
    const name = form.name.trim();
    if (!name) { setError("Korxona nomini yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!rules.delivery && !rules.pickup) { setError("Yetkazib berish yoki olib ketishdan kamida bittasi yoqilgan bo'lsin"); return; }
    if (!rules.pay.length) { setError("Kamida bitta to'lov turini yoqing"); return; }
    if (rules.free && rules.free <= rules.min) { setError("Bepul yetkazish summasi minimal buyurtmadan katta bo'lsin"); return; }
    if (me.phone.trim() && !cleanPhone(me.phone)) { setError("Akkaunt telefonini to'liq yozing"); return; }
    const hours = hoursText(rules.hours) || form.hours;
    for (const section of sections) {
      if (section.type === "header") patchSection(section.id, { logoText: name, phone: form.phone, logoImage: form.logo, kind: form.kind });
      if (section.type === "hero") patchSection(section.id, { text: form.about });
      if (section.type === "contact") patchSection(section.id, { phone: form.phone, telegram: form.telegram, instagram: form.instagram, address: form.address, hours });
      if (section.type === "footer") {
        let columns = String(section.data.columns ?? "");
        try {
          columns = JSON.stringify((JSON.parse(columns) as { title: string; links: { label: string; href: string }[] }[]).map((column) => ({ ...column, links: column.links.map((link) => (link.href.startsWith("tel:") ? { label: form.phone, href: `tel:${cleanPhone(form.phone)}` } : link.href === "/manzil" ? { ...link, label: form.address } : link)) })));
        } catch { /* ustunlar hali o'zgartirilmagan */ }
        patchSection(section.id, { columns, copyright: String(section.data.copyright ?? "").replace(site.name, name), payments: rules.pay.map((one) => ({ naqd: "Naqd", click: "Click", payme: "Payme", uzum: "Uzum", karta: "Karta" })[one]).join("|") });
      }
    }
    patchStyle({ primary: form.color, buttonStyle: form.button, checkout: rules });
    renameSite(name);
    patchAccount({ name: me.name.trim() || account.name, phone: me.phone });
    touch();
    setDirty(false);
    setError("");
    toast("success", online ? "Saqlandi. Endi «Saytga chiqarish» ni bosing" : "Saqlandi");
  };
  const browser = async (on: boolean) => {
    if (!on) { alertStore.write({ ...alerts, browser: false }); return; }
    if (!("Notification" in window)) { toast("error", "Bu brauzer xabar ko'rsata olmaydi"); return; }
    const answer = await Notification.requestPermission();
    if (answer !== "granted") { toast("error", "Brauzer ruxsat bermadi. Manzil yonidagi qulfdan yoqing"); return; }
    alertStore.write({ ...alerts, browser: true });
  };
  const money = (label: string, key: "min" | "price" | "free", hint: string) => (
    <label title={hint} className="flex items-center gap-3 border-t border-line/60 py-[2px] text-[15px]">
      <span className="min-w-0 flex-1 text-ink">{label}{tab === "Yetkazib berish" ? <span className="block text-[13px] text-muted">{hint}</span> : null}</span>
      <span className={cn(box, "flex h-[32px] !w-[136px] shrink-0 items-center gap-1.5 !rounded-[9px]")}><input name={`yetkazish-${key}`} aria-label={label} inputMode="numeric" placeholder="0" value={spaced(rules[key])} onChange={(event) => rule({ [key]: digits(event.target.value) })} className="w-full min-w-0 bg-transparent text-right font-semibold outline-none" /><span className="text-[13.5px] text-muted">so&apos;m</span></span>
    </label>
  );
  const places: [string, string, LucideIcon][] = [["Oshpaz", "/kabinet/oshxona", ChefHat], ["Kassir", "/kabinet/buyurtmalar", Calculator], ["Kuryer", "/kabinet/yetkazish", Bike], ["Menejer", "/kabinet/analitika", UserCog], ["Zal", "/kabinet/stollar", Store]];

  return (
    <Page red>
      <div className={cn(open && "max-md:hidden")}><FoodHead icon={Settings} title="Sozlamalar" sub="Tizim, biznes ma'lumotlari, to'lov, yetkazib berish va boshqa asosiy sozlamalar." brief="Tizim, biznes va saytga oid asosiy sozlamalar.">
        <button type="button" data-save onClick={save} disabled={!dirty} className={cn(redButton, "h-[48px] px-6 text-[15.5px] max-md:hidden")}><Save className="size-5" /> {dirty ? "Saqlash" : "Saqlangan"}</button>
      </FoodHead></div>
      {open ? <header className="flex items-center gap-2 md:hidden"><button type="button" aria-label="Orqaga" onClick={() => { setOpen(""); setTab("Umumiy sozlamalar"); }} className="-ml-1 grid size-[40px] place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><span className="min-w-0"><h1 className="truncate text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-ink">{SECTIONS.find(([key]) => key === open)?.[1]}</h1><p className="truncate text-[14.5px] text-body">{form.name} uchun sozlama</p></span></header> : (
        <ul className="mt-[14px] space-y-[9px] md:hidden">
          {SECTIONS.map(([key, title, text, Icon]) => <li key={key}><button type="button" data-section={key} onClick={() => { if (key === "akk") setTab("Akkaunt"); setOpen(key); window.scrollTo({ top: 0 }); }} className={cn("flex w-full items-center gap-[16px] rounded-[16px] px-[16px] py-[13px] text-left shadow-[0_2px_12px_rgba(70,40,90,.06)]", key === "biz" ? "bg-[#ffeceb]" : "bg-white")}><Icon className="size-[32px] shrink-0 text-[#f2170b]" strokeWidth={1.8} /><span className="min-w-0 flex-1"><b className="block text-[19px] font-semibold tracking-[-0.02em] text-ink">{title}</b><span className="block truncate text-[15px] text-body">{text}</span></span><ChevronRight className="size-5 shrink-0 text-ink" /></button></li>)}
        </ul>
      )}
      <span className="contents max-md:hidden"><Tabs items={TABS} value={tab} set={setTab}><Link href="/kabinet/xodimlar" className="flex h-[44px] items-center gap-2.5 rounded-[13px] bg-white/70 px-[15px] text-[16px] font-medium text-ink hover:bg-white"><Users className="size-5" strokeWidth={1.9} />Rollar va xodimlar</Link></Tabs></span>
      {error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#ffe1dc] px-4 py-3 text-[15px] font-semibold text-[#a81d0b]">{error}</p> : null}

      <div className="mt-4 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2 xl:grid-cols-[repeat(24,minmax(0,1fr))]" style={{ ["--toggle" as string]: "var(--food)" }}>
        {tab === "Umumiy sozlamalar" ? (
          <>
            <Card className={cn("space-y-[9px] xl:col-span-8 [&_input]:text-[15px] [&_label>span:first-child]:mb-[3px]", ph("biz"))}>
              <Title icon={Store} text="Biznes ma'lumotlari" />
              <div className="grid gap-x-4 gap-y-[9px] sm:grid-cols-2">
                <Field label="Korxona nomi" must><input name="korxona" maxLength={60} value={form.name} onChange={(event) => change({ name: event.target.value })} className={cn(box, "h-[37px]")} /></Field>
                <Field label="Biznes turi"><span className="relative block"><select name="turi" value={form.kind} onChange={(event) => change({ kind: event.target.value })} className={cn(box, "h-[37px] appearance-none !text-[15px]")}>{[...new Set([form.kind, ...KINDS])].map((one) => <option key={one}>{one}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-[10px] size-[17px]" /></span></Field>
              </div>
              <div className="grid gap-x-3 gap-y-[9px] sm:grid-cols-[1.3fr_1fr_1fr] [&_input]:!px-2.5 [&_input]:!text-[14.5px]">
                <Field label="Telefon raqam" must><input name="telefon" {...phoneField(form.phone, (phone) => change({ phone }))} className={cn(box, "h-[37px]")} /></Field>
                <Field label="Telegram"><input name="telegram" maxLength={80} placeholder="@nomingiz" value={form.telegram} onChange={(event) => change({ telegram: event.target.value })} className={cn(box, "h-[37px]")} /></Field>
                <Field label="Instagram"><input name="instagram" maxLength={80} placeholder="@nomingiz" value={form.instagram} onChange={(event) => change({ instagram: event.target.value })} className={cn(box, "h-[37px]")} /></Field>
              </div>
              <Field label="Manzil"><input name="manzil" maxLength={200} value={form.address} onChange={(event) => change({ address: event.target.value })} className={cn(box, "h-[37px]")} /></Field>
              <Field label="Qisqacha tavsif"><textarea name="tavsif" title="Saytning birinchi ekranida chiqadi" maxLength={240} value={form.about} onChange={(event) => change({ about: event.target.value })} className={cn(box, "block h-[54px] resize-none py-1.5 !text-[15px] leading-[1.35]")} /></Field>
            </Card>
            <Card className={cn("xl:col-span-9", ph("brend"))}>
              <Title icon={Brush} text="Brend va dizayn" />
              <div className="mt-3 flex flex-wrap gap-5 min-[93.75rem]:flex-nowrap">
                <div className="shrink-0">
                  <span className="mb-1.5 block text-[15px] text-ink">Logotip</span>
                  <label className="relative grid size-[150px] cursor-pointer place-items-center overflow-hidden rounded-[14px] bg-[linear-gradient(150deg,#fff5f3,#ffe3df)] text-center text-[14px] font-semibold text-[color:var(--food)]">
                    {form.logo ? <img src={form.logo} alt="Logotip" className="size-full object-contain p-4" /> : <span><Plus className="mx-auto size-7" />Logo yuklash</span>}
                    {form.logo ? <span className="absolute bottom-2 right-2 grid size-[30px] place-items-center rounded-full bg-white text-ink shadow"><Pencil className="size-4" /></span> : null}
                    <input type="file" accept="image/*" aria-label="Logo yuklash" className="sr-only" onChange={(event) => { void pickLogo(event.target.files?.[0]); event.target.value = ""; }} />
                  </label>
                  {form.logo ? <button type="button" onClick={() => change({ logo: "" })} className="mt-2 w-full text-[13.5px] font-medium text-[#b3261a]">Olib tashlash</button> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="mb-1.5 block text-[15px] text-ink">Asosiy rang (brend rangi)</span>
                  <Swatches value={form.color} set={(color) => change({ color })} />
                  <span className="mb-1.5 mt-3 block text-[15px] text-ink">Saytdagi tugma shakli</span>
                  <div role="group" aria-label="Tugma shakli" className="grid grid-cols-3 gap-2.5">{([["solid", "To'liq", "6px"], ["pill", "Yumaloq", "99px"], ["outline", "Chiziqli", "6px"]] as const).map(([id, label, radius]) => <button key={id} type="button" aria-pressed={form.button === id} onClick={() => change({ button: id })} className={cn("grid h-[94px] content-center justify-items-center gap-2.5 rounded-[12px] border-[1.5px] text-[14.5px] font-medium text-ink", form.button === id ? "border-[#f2170b] bg-[#ffeceb]" : "border-transparent bg-[#f6f5fb]")}><span aria-hidden className="grid h-[28px] w-[62px] place-items-center border-2 text-[11px] font-semibold" style={{ borderRadius: radius, borderColor: form.color, background: id === "outline" ? "#fff" : form.color, color: id === "outline" ? form.color : "#fff" }}>Savat</span>{label}</button>)}</div>
                  <Link href="/studio/ranglar" className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#d10c0c]"><Pencil className="size-4" /> Dizaynni to&apos;liq sozlash</Link>
                </div>
              </div>
            </Card>
            <Card className={cn("lg:col-span-2 xl:col-span-7", ph("vaqt"))}>
              <Title icon={Clock} text="Ish vaqti" />
              <div className="mt-2.5 divide-y divide-line/60">
                {DAYS.map((day, index) => {
                  const [from, to] = rules.hours[index] ?? ["", ""];
                  const none = rules.hours.length === 3 ? "Yopiq" : "—";
                  const time = (side: 0 | 1, value: string, list: string[]) => <span className="relative block w-[92px] shrink-0"><select aria-label={`${day}: ${side ? "yopilish" : "ochilish"}`} value={value} onChange={(event) => hour(index, side, event.target.value)} className={cn(box, "h-[39px] appearance-none !px-2.5 font-semibold")}><option value="">{none}</option>{list.map((one) => <option key={one}>{one}</option>)}</select><Clock className="pointer-events-none absolute right-2.5 top-[11px] size-[17px] text-muted" /></span>;
                  return <div key={day} className="flex flex-wrap items-center gap-x-2 gap-y-1 py-[9px]"><span className="min-w-[112px] flex-1 whitespace-nowrap text-[15px] text-ink">{day}</span>{time(0, from, TIMES)}<span>–</span>{time(1, to, [...TIMES.slice(1), "24:00"])}</div>;
                })}
              </div>
              <p className="mt-1 text-[13.5px] text-muted">{rules.hours.length === 3 ? `Saytda: ${hoursText(rules.hours)}` : form.hours ? `Hozir saytda: ${form.hours}` : "Vaqtni tanlang, saytda chiqadi."}</p>
            </Card>
          </>
        ) : null}

        {see("Yetkazib berish") ? (
          <Card className={cn("xl:col-span-10", ph("yetkaz"))}>
            <Title icon={Truck} text="Yetkazib berish sozlamalari" />
            <div className="mt-2.5 grid gap-4 pb-2 sm:grid-cols-2">
              <Toggle on={rules.delivery} set={(delivery) => rule({ delivery })} title="Yetkazib berish" />
              <Toggle on={rules.pickup} set={(pickup) => rule({ pickup })} title="Olib ketish" />
            </div>
            {rules.delivery ? (
              <>
                {money("Minimal buyurtma summasi", "min", "Bundan kam bo'lsa yetkazilmaydi")}
                {money("Yetkazib berish narxi", "price", "Savatda alohida qator bo'lib qo'shiladi")}
                {money("Bepul yetkazish sharti", "free", "Shu summadan boshlab bepul")}
                <div className="border-t border-line/60 pt-1.5">
                  <b className="text-[15px] font-semibold text-ink">Yetkazib berish hududlari</b> <span className="text-[13px] text-muted">{rules.zones.length ? "mijoz birini tanlaydi" : "bo'sh tursa, istalgan manzil"}</span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {rules.zones.map((name) => <span key={name} className="inline-flex h-[34px] items-center gap-2 rounded-[9px] bg-[#f0f0f8] pl-3 pr-1.5 text-[14px] font-semibold text-ink">{name}<button type="button" aria-label={`${name}: olib tashlash`} onClick={() => rule({ zones: rules.zones.filter((one) => one !== name) })} className="grid size-7 place-items-center rounded-full hover:bg-white"><X className="size-4" /></button></span>)}
                    <span className="flex gap-2"><input name="hudud" aria-label="Yangi hudud" placeholder="Masalan: Chilonzor" value={zone} onChange={(event) => setZone(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addZone(); } }} className={cn(box, "h-[34px] !w-[158px] text-[14px]")} /><button type="button" data-zone onClick={addZone} className={cn(plainButton, "h-[34px] border-dashed px-3 text-[14px]")}><Plus className="size-4" /> Hudud qo&apos;shish</button></span>
                  </div>
                </div>
              </>
            ) : null}
          </Card>
        ) : null}
        {see("To'lovlar") ? (
          <Card className={cn("xl:col-span-7", ph("tolov"))}>
            <Title icon={CreditCard} text="To'lov usullari" />
            <ul className="mt-2 divide-y divide-line/60">
              {PAYS.map((id) => {
                const on = rules.pay.includes(id);
                return <li key={id} className="flex items-center gap-4 py-[4.5px]"><PayMark id={id} size={29} /><span className="flex-1 text-[15.5px] text-ink">{PAY[id]}{id === "naqd" ? " (kuryerga)" : ""}</span><Toggle on={on} set={(next) => rule({ pay: next ? PAYS.filter((one) => one === id || rules.pay.includes(one)) : rules.pay.filter((one) => one !== id) })} title="" name={PAY[id]} /></li>;
              })}
            </ul>
            <p className="mt-1.5 text-[13px] leading-[1.35] text-[#7a4b00]">Pul saytda yechilmaydi: mijoz usulni tanlaydi, pulni kuryer yoki kassir oladi.</p>
          </Card>
        ) : null}
        {see("Bildirishnomalar") ? (
          <Card className={cn("lg:col-span-2 xl:col-span-7", ph("bildir"))}>
            <Title icon={Bell} text="Bildirishnomalar" />
            <div className="mt-2 divide-y divide-line/60">
              <div className="flex items-center gap-4 py-[9px]"><Volume2 className="size-6 text-[color:var(--food)]" /><span className="flex-1 text-[15px] text-ink">Yangi buyurtma tovushi</span><Toggle on={alerts.sound} set={(sound) => { alertStore.write({ ...alerts, sound }); if (sound) ring(); }} title="" name="Yangi buyurtma tovushi" /></div>
              <div className="flex items-center gap-4 py-[9px]"><Bell className="size-6 text-[color:var(--food)]" /><span className="flex-1 text-[15px] text-ink">Brauzer xabari</span><Toggle on={alerts.browser} set={(on) => void browser(on)} title="" name="Brauzer xabari" /></div>
              <div className="flex items-center gap-4 py-[9px]"><TelegramIcon className="size-6 text-[#1f9be6]" /><span className="flex-1 text-[15px] text-ink">Telegram xabari</span><span className="rounded-full bg-[#eeeff5] px-2.5 py-1 text-[12.5px] font-semibold text-[#555a70]">Hali ulanmagan</span></div>
            </div>
            <p className="mt-1 text-[13.5px] text-muted">Tovush va xabar panel ochiq turganda ishlaydi.</p>
          </Card>
        ) : null}
        {tab === "Umumiy sozlamalar" ? (
          <>
            <Card className={cn("xl:col-span-13", ph("rol"))}>
              <Title icon={Users} text="Rollar va ish joylari" sub="Har bir xodim o'z oynasini ochib ishlaydi. Alohida login hali yo'q." right={<Link href="/kabinet/xodimlar" className="flex h-[38px] items-center gap-2.5 whitespace-nowrap rounded-[12px] border border-[#f9b6b3] bg-[#fff3f2] px-4 text-[15px] font-medium text-[#c40909]"><Settings className="size-[19px]" /> Xodimlar</Link>} />
              <div className="mt-2.5 flex flex-wrap gap-[14px]">{places.map(([label, href, Icon]) => <Link key={label} href={href} className="flex h-[48px] items-center gap-2.5 rounded-full bg-[#f5f5f6] px-[19px] text-[16px] text-ink hover:bg-[#ffece6]"><Icon className="size-[24px]" strokeWidth={1.8} /> {label}</Link>)}</div>
            </Card>
            <Card className={cn("lg:col-span-2 xl:col-span-11", ph("tizim"))}>
              <Title icon={Settings} text="Tizim sozlamalari" />
              <dl className="mt-2 grid grid-cols-3 gap-4">{([["Til", "O'zbekcha", Globe], ["Valyuta", "so'm (UZS)", Coins], ["Vaqt zonasi", "(GMT+5) Toshkent", Clock]] as const).map(([label, value, Icon]) => <div key={label}><dt className="flex items-center gap-2 text-[15.5px] text-ink"><Icon className="size-[21px]" strokeWidth={1.8} /> {label}</dt><dd className="mt-2 flex min-h-[37px] items-center rounded-[10px] border border-line bg-[#faf9fd] px-3.5 text-[15.5px] font-medium text-ink">{value}</dd></div>)}</dl>
            </Card>
          </>
        ) : null}
        {tab === "Akkaunt" ? (
          <Card className={cn("space-y-3.5 xl:col-span-10", ph("akk"))}>
            <Title icon={UserRound} text="Akkaunt" sub="Faqat sizga ko'rinadi, saytda chiqmaydi" />
            <Field label="Ismingiz"><input name="egasi" maxLength={80} value={me.name} onChange={(event) => { setMe({ ...me, name: event.target.value }); setDirty(true); }} className={cn(box, "h-[46px]")} /></Field>
            <Field label="Telefon raqamingiz"><input name="egasi-telefon" {...phoneField(me.phone, (phone) => { setMe((old) => ({ ...old, phone })); setDirty(true); })} className={cn(box, "h-[46px]")} /></Field>
            <p className="text-[14px] leading-relaxed text-muted">Login va parol hali yo&apos;q: sayt shu brauzerda saqlanadi. Brauzer ma&apos;lumotlarini tozalasangiz, tahrirlash huquqi yo&apos;qoladi.</p>
          </Card>
        ) : null}
      </div>
      {open && open !== "rol" && open !== "tizim" ? <button type="button" data-save-phone onClick={save} disabled={!dirty} className={cn(redButton, "sticky bottom-[96px] z-20 mt-4 h-[52px] w-full text-[18px] md:hidden")}><Check className="size-5" /> {dirty ? "Saqlash" : "Saqlangan"}</button> : null}
    </Page>
  );
}
