"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AtSign, Bell, Camera, Check, Copy, CreditCard, ExternalLink, Globe, Info as InfoIcon, Link2, MapPin, Pencil, Phone, Plus, Send, Store, Trash2, Truck, UserRound, Users, Volume2 } from "lucide-react";
import { PayLogo } from "./atir-kit";
import { DeviceCard } from "./owner-sync";
import { TeamContact } from "./marketing";
import { Card, Field, Head, Info, Pill, Sheet, Sum, Switch, Tabs, Title, box, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { cn } from "@/lib/cn";
import { DAYS, PAY, hoursText, rulesOf } from "@/lib/checkout";
import type { Checkout, PaymentMethod, Rate } from "@/lib/data/types";
import { alertStore, ring } from "@/lib/device";
import { money } from "@/lib/format";
import { shrinkImage } from "@/lib/image";
import { useSite, useWords } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { useShopData } from "@/lib/shop-panel";

type Tab = "umumiy" | "yetkazish" | "ulanish" | "hisob";
const PAY_NOTE: Record<PaymentMethod, string> = { naqd: "Mahsulotni olganda naqd", karta: "Kartaga o'tkazma yoki terminal", click: "Click ilovasidan sizga o'tkazadi", payme: "Payme ilovasidan sizga o'tkazadi", uzum: "Uzum ilovasidan sizga o'tkazadi" };
const LINKS: Record<PaymentMethod, string> = { naqd: "Naqd", click: "Click", payme: "Payme", uzum: "Uzum", karta: "Karta" };

export function ShopSettings() {
  const app = useShopData();
  const { sections, style, account, online, toast } = app;
  const site = useSite();
  const words = useWords();
  const router = useRouter();
  const params = useSearchParams();
  const want = params.get("bolim") as Tab | null;
  const tab: Tab = want && ["umumiy", "yetkazish", "ulanish", "hisob"].includes(want) && !(want === "yetkazish" && words.service) ? want : "umumiy";
  const setTab = (next: Tab) => router.replace(next === "umumiy" ? "/kabinet/sozlamalar" : `/kabinet/sozlamalar?bolim=${next}`, { scroll: false });
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  const [form, setForm] = useState({ name: site.name, phone: site.phone, telegram: site.telegram, instagram: site.instagram, address: site.address, hours: site.hours, logo });
  const [rules, setRules] = useState<Checkout>(() => { const now = rulesOf(style); return { ...now, rates: now.rates ?? now.zones.map((name) => ({ name, price: now.price, free: now.free, on: true })), points: now.points ?? [] }; });
  const [me, setMe] = useState({ name: account.name, phone: account.phone, email: account.email });
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const [rate, setRate] = useState<{ at: number; one: Rate } | null>(null);
  const [point, setPoint] = useState<{ at: number; one: { name: string; address: string } } | null>(null);
  const alerts = alertStore.use();
  useEffect(() => {
    if (!dirty) return;
    const stay = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", stay);
    return () => window.removeEventListener("beforeunload", stay);
  }, [dirty]);
  const change = (next: Partial<typeof form>) => { setForm((now) => ({ ...now, ...next })); setDirty(true); setError(""); };
  const rule = (next: Partial<Checkout>) => { setRules((now) => ({ ...now, ...next })); setDirty(true); setError(""); };
  const mine = (next: Partial<typeof me>) => { setMe((now) => ({ ...now, ...next })); setDirty(true); setError(""); };
  const rates = rules.rates ?? [];
  const points = rules.points ?? [];
  const cash = (value: number) => money(value, style.currency);
  const wrong = (text: string, where: Tab) => { setError(text); setTab(where); };
  const save = () => {
    const name = form.name.trim();
    if (!name) return wrong("Do'kon nomini yozing", "umumiy");
    if (!cleanPhone(form.phone)) return wrong("Telefonni to'liq yozing: +998 90 123 45 67", "umumiy");
    if (!words.service && !rules.delivery && !rules.pickup) return wrong("Yetkazish yoki olib ketishdan kamida bittasi yoqilgan bo'lsin", "yetkazish");
    if (!words.service && rules.delivery && rates.length && !rates.some((one) => one.on)) return wrong("Kamida bitta hudud yoqilgan bo'lsin yoki hududlarni o'chirib tashlang", "yetkazish");
    if (!rules.pay.length) return wrong("Kamida bitta to'lov usulini yoqing", "yetkazish");
    if (me.phone.trim() && !cleanPhone(me.phone)) return wrong("O'z telefoningizni to'liq yozing", "hisob");
    if (me.email.trim() && !/^\S+@\S+\.\S+$/.test(me.email.trim())) return wrong("Email manzilini to'g'ri yozing", "hisob");
    const hours = rules.hours.length ? hoursText(rules.hours) || form.hours : form.hours;
    for (const section of sections) {
      if (section.type === "header") app.patchSection(section.id, { logoText: name, phone: form.phone, logoImage: form.logo });
      if (section.type === "contact") app.patchSection(section.id, { phone: form.phone, telegram: form.telegram.trim(), instagram: form.instagram.trim(), address: form.address.trim(), hours });
      if (section.type === "footer") {
        // Pastki qismdagi eski telefon va manzil ham almashadi.
        let columns = String(section.data.columns ?? "");
        try { columns = JSON.stringify((JSON.parse(columns) as { title: string; links: { label: string; href: string }[] }[]).map((column) => ({ ...column, links: column.links.map((link) => (link.href.startsWith("tel:") ? { label: form.phone, href: `tel:${cleanPhone(form.phone)}` } : link.href === "/manzil" ? { ...link, label: form.address } : link)) }))); } catch { /* ustunlar hali o'zgartirilmagan */ }
        app.patchSection(section.id, { columns, copyright: String(section.data.copyright ?? "").replace(site.name, name), payments: rules.pay.map((one) => LINKS[one]).join("|") });
      }
    }
    app.patchStyle({ checkout: { ...rules, zones: rates.filter((one) => one.on).map((one) => one.name) } });
    app.renameSite(name);
    app.patchAccount({ name: me.name.trim() || account.name, phone: me.phone, email: me.email.trim() });
    app.touch();
    setDirty(false);
    setError("");
    toast("success", online ? "Saqlandi. Endi \"Saytga chiqarish\"ni bosing" : "Saqlandi");
  };
  const pickLogo = async (file?: File) => { if (!file) return; try { change({ logo: await shrinkImage(file, 400, "image/png") }); } catch { toast("error", "Bu rasm ochilmadi. PNG yoki JPG tanlang"); } };
  const browser = async (on: boolean) => {
    if (!on) { alertStore.write({ ...alerts, browser: false }); return; }
    if (!("Notification" in window)) { toast("error", "Bu brauzer xabar ko'rsata olmaydi"); return; }
    if ((await Notification.requestPermission()) !== "granted") { toast("error", "Brauzer ruxsat bermadi. Manzil yonidagi qulfdan yoqing"); return; }
    alertStore.write({ ...alerts, browser: true });
  };
  const iconInput = (Icon: typeof Phone, input: React.ReactNode) => <span className="relative block [&_input]:!pl-12"><Icon className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2" strokeWidth={1.9} />{input}</span>;
  const tile = "grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-[#EDE2FF] text-[#5A0BCB]";
  const line = "flex items-center gap-3 border-t border-[#EDE8F7] py-3 first:border-0 md:gap-4";
  return (
    <>
      <Head title="Sozlamalar" sub="Do'kon ma'lumotlari, yetkazish, to'lov va ulanishlar" />
      <Card className="mb-4"><Tabs label="Sozlamalar bo'limi" value={tab} set={setTab} items={[["umumiy", "Umumiy", Store], ...(words.service ? [] : [["yetkazish", "Yetkazish va to'lov", Truck] as const]), ["ulanish", "Domen va xabarlar", Link2], ["hisob", "Hisobim", UserRound]]} /></Card>
      {error ? <p role="alert" className="mb-4 rounded-[14px] bg-[#FFE1E3] px-4 py-3 text-[16px] font-semibold text-[#8F0D18]">{error}</p> : null}

      {tab === "umumiy" ? (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-2">
          <Card className="grid gap-4 p-4 md:p-5">
            <Title sub="Saytning tepasida va pastida chiqadi">Do&apos;kon ma&apos;lumotlari</Title>
            <Field label="Do'kon nomi" must><input value={form.name} maxLength={60} onChange={(event) => change({ name: event.target.value })} className={cn(box, "h-12 font-semibold")} /></Field>
            <div><b className="mb-1.5 block text-[15px]">Logo</b><div className="flex items-center gap-4">{form.logo ? <img src={form.logo} alt="Do'kon logosi" className="size-[96px] rounded-[20px] border border-[#E5DFF4] object-contain p-1.5" /> : <span className="grid size-[96px] place-items-center rounded-[20px] bg-[#15103A] text-[40px] font-black text-white">{form.name.trim().slice(0, 1).toUpperCase() || "S"}</span>}<div className="grid gap-2"><label className={cn(lineBtn, "h-12 cursor-pointer px-4 text-[15.5px] focus-within:bg-[#F6F0FF]")}><Camera className="size-5" />{form.logo ? "Almashtirish" : "Rasm yuklash"}<input type="file" accept="image/*" className="sr-only" onChange={(event) => { void pickLogo(event.target.files?.[0]); event.target.value = ""; }} /></label>{form.logo ? <button type="button" onClick={() => change({ logo: "" })} className="min-h-10 text-[15px] font-bold text-[#B5121F]">Olib tashlash</button> : <span className={cn("text-[14.5px]", muted)}>PNG yoki JPG</span>}</div></div></div>
          </Card>
          <Card className="grid gap-4 p-4 md:p-5">
            <Title sub="Mijoz sizni shu yerdan topadi">Aloqa</Title>
            <Field label="Telefon" must>{iconInput(Phone, <input {...phoneField(form.phone, (phone) => change({ phone }))} className={cn(box, "h-12")} />)}</Field>
            <Field label="Manzil">{iconInput(MapPin, <input value={form.address} onChange={(event) => change({ address: event.target.value })} placeholder="Toshkent, Chilonzor, Bunyodkor ko'chasi 45" className={cn(box, "h-12")} />)}</Field>
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Instagram">{iconInput(AtSign, <input value={form.instagram} autoCapitalize="none" onChange={(event) => change({ instagram: event.target.value })} placeholder="@dokon" className={cn(box, "h-12")} />)}</Field><Field label="Telegram">{iconInput(Send, <input value={form.telegram} autoCapitalize="none" onChange={(event) => change({ telegram: event.target.value })} placeholder="@dokon" className={cn(box, "h-12")} />)}</Field></div>
          </Card>
          <Card className="p-4 md:p-5 lg:col-span-2">
            <Title side={<Switch on={rules.hours.length === 3} set={(on) => rule({ hours: on ? [["09:00", "20:00"], ["09:00", "20:00"], ["", ""]] : [] })} label="Kunma-kun ish vaqti" />} sub="Yopiq paytda mijozga ogohlantirish chiqadi">Ish vaqti</Title>
            {rules.hours.length === 3 ? <div className="mt-3 grid gap-3 md:grid-cols-3">{DAYS.map((name, index) => { const [from, to] = rules.hours[index]; const open = Boolean(from && to); const set = (next: [string, string]) => rule({ hours: rules.hours.map((one, at) => (at === index ? next : one)) as [string, string][] }); return <div key={name} className="rounded-[14px] border border-[#E5DFF4] p-3"><div className="flex items-center justify-between"><b className="text-[16px]">{name}</b><Switch on={open} set={(on) => set(on ? ["09:00", "20:00"] : ["", ""])} label={`${name} ochiq`} /></div>{open ? <div className="mt-1 grid grid-cols-2 gap-2"><input type="time" aria-label={`${name} ochilish`} value={from} onChange={(event) => set([event.target.value, to])} className={cn(box, "h-11 !px-3")} /><input type="time" aria-label={`${name} yopilish`} value={to} onChange={(event) => set([from, event.target.value])} className={cn(box, "h-11 !px-3")} /></div> : <p className={cn("mt-1 text-[15.5px]", muted)}>Dam olish kuni</p>}</div>; })}</div> : <input aria-label="Ish vaqti" value={form.hours} onChange={(event) => change({ hours: event.target.value })} placeholder="Dush–Shan, 09:00 – 20:00" className={cn(box, "mt-3 h-12")} />}
          </Card>
        </div>
      ) : null}

      {tab === "yetkazish" ? (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="grid gap-4">
            <Card className="p-4 md:p-5">
              <Title side={<Switch on={rules.delivery} set={(delivery) => rule({ delivery })} label="Yetkazib berish" />} sub={rules.delivery ? "Mijoz savatda hududini tanlaydi" : "Hozir yetkazib berilmaydi"}>Yetkazib berish</Title>
              {rules.delivery ? (
                <>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3"><Field label="Narxi"><Sum label="Yetkazish narxi" value={rules.price} set={(price) => rule({ price })} placeholder="Bepul" /></Field><Field label="Bepul, shu summadan"><Sum label="Bepul yetkazish chegarasi" value={rules.free} set={(free) => rule({ free })} placeholder="Yo'q" /></Field><Field label="Eng kam buyurtma"><Sum label="Eng kam buyurtma" value={rules.min} set={(min) => rule({ min })} placeholder="Yo'q" /></Field></div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDE8F7] pt-4"><div><b className="text-[17px]">Hududlar</b><span className={cn("block text-[15px]", muted)}>Har biriga alohida narx</span></div><button type="button" onClick={() => setRate({ at: -1, one: { name: "", price: rules.price, free: rules.free, on: true } })} className={cn(lineBtn, "h-11 px-4 text-[15px]")}><Plus className="size-5" />Hudud</button></div>
                  {rates.length ? <ul className="mt-1">{rates.map((one, index) => <li key={one.name} className={line}><span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-[#F3F0FB]"><MapPin className="size-5" /></span><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[16.5px]">{one.name}</b><span className={cn("text-[15px]", muted)}>{one.price ? cash(one.price) : "Bepul"}{one.free && one.price ? `, ${cash(one.free)} dan bepul` : ""}</span></span><Switch on={one.on} set={(on) => rule({ rates: rates.map((item, at) => (at === index ? { ...item, on } : item)) })} label={`${one.name}ga yetkazish`} /><button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setRate({ at: index, one })} className={cn(softBtn, "size-11")}><Pencil className="size-5" /></button></li>)}</ul> : <p className={cn("mt-3 text-[15.5px] leading-snug", muted)}>Hudud qo&apos;shilmagan: hamma manzilga bir xil narx.</p>}
                </>
              ) : null}
            </Card>
            <Card className="p-4 md:p-5">
              <Title side={<Switch on={rules.pickup} set={(pickup) => rule({ pickup, points: pickup && !points.length && form.address.trim() ? [{ name: "Asosiy do'kon", address: form.address.trim() }] : points })} label="Olib ketish" />} sub="Mijoz o'zi kelib oladi">Olib ketish</Title>
              {rules.pickup ? <><ul className="mt-2">{points.map((one, index) => <li key={index} className={line}><span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-[#F3F0FB]"><Store className="size-5" /></span><span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[16.5px]">{one.name}</b><span className={cn("text-[15px]", muted)}>{one.address}</span></span>{index ? null : <Pill>Asosiy</Pill>}<button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setPoint({ at: index, one })} className={cn(softBtn, "size-11")}><Pencil className="size-5" /></button></li>)}</ul><button type="button" onClick={() => setPoint({ at: -1, one: { name: points.length ? "" : "Asosiy do'kon", address: "" } })} className={cn(lineBtn, "mt-2 h-11 px-4 text-[15px]")}><Plus className="size-5" />Manzil qo&apos;shish</button></> : null}
            </Card>
          </div>
          <div className="grid gap-4">
            <Card className="p-4 md:p-5">
              <Title sub="Mijoz savatda shulardan tanlaydi"><span className="flex items-center gap-2.5"><CreditCard className="size-6" />To&apos;lov usullari</span></Title>
              <ul className="mt-2">{(["naqd", "karta", "click", "payme", "uzum"] as PaymentMethod[]).map((one) => <li key={one} className={line}><span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] border border-[#E5DFF4]"><PayLogo id={one} size={30} /></span><span className="min-w-0 flex-1 leading-tight"><b className="block text-[16.5px]">{PAY[one]}</b><span className={cn("text-[14.5px]", muted)}>{PAY_NOTE[one]}</span></span><Switch on={rules.pay.includes(one)} set={(on) => rule({ pay: on ? [...rules.pay, one] : rules.pay.filter((item) => item !== one) })} label={PAY[one]} /></li>)}</ul>
            </Card>
            <Info icon={InfoIcon} title="Pul o'zingizga tushadi">Click va Payme bilan avtomatik to&apos;lov hali ulanmagan. Hozir mijoz usulni tanlaydi, pulni siz qabul qilasiz va buyurtmada &quot;Pul oldim&quot;ni bosasiz.</Info>
          </div>
        </div>
      ) : null}

      {tab === "ulanish" ? (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-2">
          <Card className="p-4 md:p-5">
            <div className="flex items-center gap-4"><span className={tile}><Globe className="size-7" strokeWidth={1.8} /></span><Title className="flex-1" sub="Do'koningizning internetdagi manzili" side={<Pill tone={online ? "green" : "amber"}>{online ? "Ishlayapti" : "Chiqmagan"}</Pill>}>Sayt manzili</Title></div>
            <div className="mt-4 flex items-center gap-2 rounded-[14px] bg-[#EDE2FF] p-2 pl-4"><b className="min-w-0 flex-1 truncate text-[16.5px]">{site.link}</b><button type="button" aria-label="Manzildan nusxa olish" onClick={() => void navigator.clipboard?.writeText(`https://${site.link}`).then(() => toast("success", "Manzil nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className={cn(softBtn, "size-11")}><Copy className="size-5" /></button><a href={`/s/${site.slug}`} target="_blank" rel="noopener" aria-label="Saytni ochish" className={cn(softBtn, "size-11")}><ExternalLink className="size-5" /></a></div>
            <button type="button" onClick={() => router.push("/boshlash/nashr")} className={cn(lineBtn, "mt-3 h-12 px-5 text-[15.5px]")}><Pencil className="size-5" />{online ? "Manzilni o'zgartirish" : "Internetga chiqarish"}</button>
            <p className={cn("mt-4 border-t border-[#EDE8F7] pt-4 text-[15.5px] leading-snug", muted)}><b className="text-[#15103A]">O&apos;z domeningiz bormi?</b> Masalan, dokon.uz. Uni jamoamiz ulab beradi, bizga yozing:</p><TeamContact className="mt-3" />
          </Card>
          <div className="grid gap-4">
            <Card className="p-4 md:p-5">
              <div className="flex items-center gap-4"><span className={tile}><Bell className="size-7" strokeWidth={1.8} /></span><Title className="flex-1" sub={`Panel ochiq turganda yangi ${words.one.toLowerCase()} haqida`}>Xabarlar</Title></div>
              <ul className="mt-3"><li className={line}><Volume2 className="size-6 shrink-0" /><span className="flex-1 text-[16.5px] font-bold">Ovozli signal</span><button type="button" onClick={() => ring()} className="min-h-11 rounded-[10px] px-3 text-[15px] font-bold text-[#5A0BCB] hover:bg-[#F6F0FF]">Eshitish</button><Switch on={alerts.sound} set={(sound) => alertStore.write({ ...alerts, sound })} label="Ovozli signal" /></li><li className={line}><Bell className="size-6 shrink-0" /><span className="flex-1 leading-tight"><b className="block text-[16.5px]">Brauzer xabari</b><span className={cn("text-[14.5px]", muted)}>Boshqa oynada bo&apos;lsangiz ham chiqadi</span></span><Switch on={alerts.browser} set={(on) => void browser(on)} label="Brauzer xabari" /></li></ul>
            </Card>
            <Card className="p-4 md:p-5"><div className="flex items-center gap-4"><span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-[#DCEFFF] text-[#0B6FB8]"><Send className="size-7" strokeWidth={1.8} /></span><Title className="flex-1" side={<Pill tone="gray">Hali yo&apos;q</Pill>} sub="Buyurtma kelsa, telefoningizga xabar">Telegram bot</Title></div><p className={cn("mt-3 text-[15.5px] leading-snug", muted)}>Ustida ishlayapmiz. Hozircha yangi buyurtma shu panelda chiqadi.</p></Card>
            <Card className="p-4 md:p-5"><div className="flex items-center gap-4"><span className={tile}><Users className="size-7" strokeWidth={1.8} /></span><Title className="flex-1" side={<Pill tone="gray">Hali yo&apos;q</Pill>} sub="Menejer, omborchi, operator">Xodimlar</Title></div><p className={cn("mt-3 text-[15.5px] leading-snug", muted)}>Xodimlarga alohida kirish hali ochilmagan. Panelga faqat siz kirasiz.</p></Card>
          </div>
        </div>
      ) : null}

      {tab === "hisob" ? (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-2">
        <Card className="p-4 md:p-5">
          <Title sub="Saytda ko'rinmaydi, faqat siz uchun">Hisobim</Title>
          <div className="mt-4 grid gap-4 sm:grid-cols-2"><Field label="Ismingiz"><input value={me.name} onChange={(event) => mine({ name: event.target.value })} className={cn(box, "h-12")} /></Field><Field label="Telefoningiz"><input {...phoneField(me.phone, (phone) => mine({ phone }))} className={cn(box, "h-12")} /></Field><Field label="Email" note="ixtiyoriy" className="sm:col-span-2"><input type="email" value={me.email} onChange={(event) => mine({ email: event.target.value })} className={cn(box, "h-12")} /></Field></div>
          <div className="mt-5"><Info icon={InfoIcon}>Ombor tarixi, mijoz eslatmalari va &quot;to&apos;langan&quot; belgilari shu qurilmada saqlanadi. Boshqa qurilmada ular ko&apos;rinmaydi.</Info></div>
        </Card>
        <DeviceCard />
        </div>
      ) : null}

      <div className={cn("sticky bottom-0 z-40 -mx-4 mt-4 flex items-center gap-3 border-t border-[#E5DFF4] bg-white/95 px-4 py-3 backdrop-blur max-md:bottom-[88px] max-md:rounded-[18px] max-md:border md:-mx-6 md:px-6", !dirty && "hidden")}><span className="mr-auto text-[15.5px] font-semibold">Saqlanmagan o&apos;zgarish bor</span><button type="button" onClick={save} className={cn(mainBtn, "h-[50px] px-7 text-[16.5px]")}><Check className="size-5" strokeWidth={3} />Saqlash</button></div>

      {rate ? <RateForm start={rate.one} taken={rates.filter((_, at) => at !== rate.at).map((one) => one.name.toLowerCase())} close={() => setRate(null)} drop={rate.at < 0 ? undefined : () => { rule({ rates: rates.filter((_, at) => at !== rate.at) }); setRate(null); }} save={(one) => { rule({ rates: rate.at < 0 ? [...rates, one] : rates.map((item, at) => (at === rate.at ? one : item)) }); setRate(null); }} /> : null}
      {point ? <PointForm start={point.one} close={() => setPoint(null)} drop={point.at < 0 ? undefined : () => { rule({ points: points.filter((_, at) => at !== point.at) }); setPoint(null); }} save={(one) => { rule({ points: point.at < 0 ? [...points, one] : points.map((item, at) => (at === point.at ? one : item)) }); setPoint(null); }} /> : null}
    </>
  );
}

const Actions = ({ drop }: { drop?: () => void }) => <div className="flex gap-2.5">{drop ? <button type="button" aria-label="O'chirish" onClick={drop} className="grid size-[52px] shrink-0 place-items-center rounded-[12px] border border-[#FFC9CD] bg-[#FFF2F3] text-[#C4131F]"><Trash2 className="size-5" /></button> : null}<button type="submit" className={cn(mainBtn, "h-[52px] flex-1 text-[17px]")}>Tayyor</button></div>;

function RateForm({ start, taken, save, drop, close }: { start: Rate; taken: string[]; save: (one: Rate) => void; drop?: () => void; close: () => void }) {
  const [form, setForm] = useState(start);
  const [error, setError] = useState("");
  return (
    <Sheet title={start.name ? "Hududni tahrirlash" : "Hudud qo'shish"} close={close}>
      <form onSubmit={(event) => { event.preventDefault(); const name = form.name.trim(); if (!name) setError("Hudud nomini yozing"); else if (taken.includes(name.toLowerCase())) setError("Bu hudud bor"); else save({ ...form, name }); }} className="grid gap-4">
        <Field label="Nomi" must error={error}><input autoFocus={!start.name} value={form.name} maxLength={50} placeholder="Masalan: Toshkent viloyati" onChange={(event) => { setForm({ ...form, name: event.target.value }); setError(""); }} className={cn(box, "h-12")} /></Field>
        <div className="grid grid-cols-2 gap-3"><Field label="Yetkazish narxi"><Sum label="Yetkazish narxi" placeholder="Bepul" value={form.price} set={(price) => setForm({ ...form, price })} /></Field><Field label="Bepul, shu summadan"><Sum label="Bepul yetkazish" placeholder="Yo'q" value={form.free} set={(free) => setForm({ ...form, free })} /></Field></div>
        <Actions drop={drop} />
      </form>
    </Sheet>
  );
}
function PointForm({ start, save, drop, close }: { start: { name: string; address: string }; save: (one: { name: string; address: string }) => void; drop?: () => void; close: () => void }) {
  const [form, setForm] = useState(start);
  const [error, setError] = useState("");
  return (
    <Sheet title={start.address ? "Manzilni tahrirlash" : "Olib ketish manzili"} close={close}>
      <form onSubmit={(event) => { event.preventDefault(); if (!form.name.trim() || !form.address.trim()) setError("Nomi va manzilini yozing"); else save({ name: form.name.trim(), address: form.address.trim() }); }} className="grid gap-4">
        <Field label="Nomi" must><input value={form.name} maxLength={50} placeholder="Masalan: Sergeli filiali" onChange={(event) => { setForm({ ...form, name: event.target.value }); setError(""); }} className={cn(box, "h-12")} /></Field>
        <Field label="Manzil" must error={error}><input value={form.address} maxLength={160} placeholder="Tuman, ko'cha, uy" onChange={(event) => { setForm({ ...form, address: event.target.value }); setError(""); }} className={cn(box, "h-12")} /></Field>
        <Actions drop={drop} />
      </form>
    </Sheet>
  );
}
