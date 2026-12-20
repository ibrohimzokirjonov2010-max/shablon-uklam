"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AtSign, Bell, CalendarDays, Check, CircleHelp, Clock, CreditCard, Crown, ExternalLink, Eye, Flower2, Home, ImagePlus, Layers, Link2, MapPin, MessageSquare, Palette, Pencil, Phone, Plus, Puzzle, Send, Settings, Store, Timer, Trash2, Upload, UserPlus, Users, Volume2, X, type LucideIcon } from "lucide-react";
import { Choice, Face, Toggle, useTouch } from "./food-kit";
import { PayMark } from "./food-settings";
import { Box, Head, Name, field, mainButton, softButton } from "./salon-admin";
import { Label, Sheet, SheetHead } from "./salon-visit";
import { useApp } from "@/lib/data/store";
import { PAY, PAYS, rulesOf } from "@/lib/checkout";
import { alertStore, ring } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { addressOf, useSite } from "@/lib/own";
import { PLANS } from "@/lib/format";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { bookingOf, weekText } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { JOBS, useSalonData, type Master } from "@/lib/salon";
import type { PaymentMethod } from "@/lib/data/types";

const TABS = [["umumiy", "Umumiy sozlamalar", Home], ["yozilish", "Yozilish sozlamalari", CalendarDays], ["tolov", "To'lovlar", CreditCard], ["xabar", "Bildirishnomalar", Bell], ["xodimlar", "Xodimlar va rollar", Users], ["xonalar", "Xonalar / Resurslar", Layers], ["ulash", "Integratsiyalar", Link2], ["dizayn", "Sayt va dizayn", Palette], ["tarif", "Tarif va obuna", Crown]] as const;
type Tab = (typeof TABS)[number][0];
const DAYS = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"];
const TIMES = Array.from({ length: 35 }, (_, index) => `${String(Math.floor(index / 2) + 6).padStart(2, "0")}:${index % 2 ? "30" : "00"}`);
const COLORS = ["#B83280", "#9C1C86", "#D9467A", "#A0522D", "#2F6B5E", "#1F2A44"];

function MasterDialog({ master, save, close }: { master: Master; save: (master: Master) => boolean; close: () => void }) {
  const [form, setForm] = useState(master);
  const [error, setError] = useState("");
  const set = (patch: Partial<Master>) => { setForm((old) => ({ ...old, ...patch })); setError(""); };
  const time = (label: string, value: string, change: (value: string) => void, none?: string) => <Choice label={label} icon={Clock} value={value} set={change} options={[...(none ? [["", none] as const] : []), ...TIMES.map((one) => [one, one] as const)]} className="h-[48px]" />;
  return (
    <Sheet label={master.name ? "Ustani tahrirlash" : "Usta qo'shish"} close={close} className="p-[24px] max-md:p-[16px] md:max-w-[660px]">
      <form noValidate onSubmit={(event) => {
        event.preventDefault();
        if (!form.name.trim()) { setError("Ismni yozing"); return; }
        if (form.phone.trim() && !cleanPhone(form.phone)) { setError("Telefonni to'liq yozing yoki bo'sh qoldiring"); return; }
        if (form.to <= form.from) { setError("Ish tugashi boshlanishidan keyin bo'lsin"); return; }
        if (save({ ...form, name: form.name.trim(), phone: showPhone(cleanPhone(form.phone)) })) close(); else setError("Brauzerda joy qolmadi");
      }}>
        <SheetHead icon={UserPlus} title={master.name ? "Ustani tahrirlash" : "Usta qo'shish"} sub="Usta kalendarda alohida ustun bo'lib chiqadi." close={close} />
        <div className="mt-[18px] grid gap-[16px] sm:grid-cols-2">
          <Label text="Ismi"><input name="ism" aria-label="Ismi" maxLength={60} value={form.name} onChange={(event) => set({ name: event.target.value })} className={cn(field, "h-[48px]")} /></Label>
          <Label text="Lavozimi"><input name="lavozim" aria-label="Lavozimi" list="lavozimlar" maxLength={60} value={form.job} onChange={(event) => set({ job: event.target.value })} className={cn(field, "h-[48px]")} /><datalist id="lavozimlar">{JOBS.map((one) => <option key={one} value={one} />)}</datalist></Label>
          <Label text="Telefon" hint="(ixtiyoriy)"><input name="telefon" aria-label="Telefon" {...phoneField(form.phone, (phone) => set({ phone }))} className={cn(field, "h-[48px]")} /></Label>
          <Label text="Tushlik" hint="(1 soat)">{time("Tushlik", form.lunch, (lunch) => set({ lunch }), "Tushliksiz")}</Label>
          <Label text="Ish boshlanishi">{time("Ish boshlanishi", form.from, (from) => set({ from }))}</Label>
          <Label text="Ish tugashi">{time("Ish tugashi", form.to, (to) => set({ to }))}</Label>
        </div>
        {error ? <p role="alert" className="mt-4 rounded-[12px] bg-[#ffe3e8] px-4 py-3 text-[15px] font-semibold text-[#a8122a]">{error}</p> : null}
        <footer className="mt-[20px] flex justify-end gap-[14px]"><button type="button" onClick={close} className={cn(softButton, "h-[50px] px-[26px] text-[16px]")}>Bekor qilish</button><button type="submit" data-save className={cn(mainButton, "h-[50px] px-[26px] text-[16px]")}><Check className="size-5" /> Saqlash</button></footer>
      </form>
    </Sheet>
  );
}

/** Settings of the salon. "Saqlash" writes them into the site, so its booking form and the server follow them. */
export function SalonSettings() {
  const { sections, style, patchSection, patchStyle, renameSite, account, patchAccount, toast, online, published, slug } = useApp();
  const site = useSite();
  const touch = useTouch();
  const alerts = alertStore.use();
  const { masters, salon, write, newId } = useSalonData();
  const path = usePathname();
  const router = useRouter();
  const wanted = useSearchParams().get("bolim");
  const tab: Tab = TABS.find(([key]) => key === wanted)?.[0] ?? (path.endsWith("/sayt") ? "dizayn" : path.endsWith("/xodimlar") ? "xodimlar" : "umumiy");
  const header = sections.find((section) => section.type === "header");
  const hero = sections.find((section) => section.type === "hero");
  const [form, setForm] = useState({ name: site.name, phone: site.phone, address: site.address, about: site.about, telegram: site.telegram, instagram: site.instagram, color: style.primary, logo: String(header?.data.logoImage || ""), cover: String(hero?.data.image || ""), title: String(hero?.data.title || ""), owner: account.name });
  const [book, setBook] = useState(() => bookingOf(style, site.hours));
  const [pay, setPay] = useState<PaymentMethod[]>(() => rulesOf(style).pay);
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const [person, setPerson] = useState<Master | null>(null);
  const [room, setRoom] = useState("");
  const change = (next: Partial<typeof form>) => { setForm((old) => ({ ...old, ...next })); setDirty(true); setError(""); };
  const rule = (next: Partial<typeof book>) => { setBook((old) => ({ ...old, ...next })); setDirty(true); setError(""); };
  const picture = async (key: "logo" | "cover", file?: File) => { if (!file) return; try { change({ [key]: await shrinkImage(file, key === "logo" ? 320 : 1200) }); } catch { toast("error", "Bu rasm ochilmadi. PNG yoki JPG tanlang"); } };

  const save = () => {
    const name = form.name.trim();
    if (!name) { setError("Salon nomini yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    if (!pay.length) { setError("Kamida bitta to'lov turini yoqing"); return; }
    if (book.week.some(([from, to]) => from && to <= from)) { setError("Ish tugashi boshlanishidan keyin bo'lsin"); return; }
    const phone = showPhone(cleanPhone(form.phone));
    const hours = book.set ? weekText(book.week) : site.hours;
    for (const section of sections) {
      if (section.type === "header") patchSection(section.id, { logoText: name, phone, logoImage: form.logo });
      if (section.type === "hero") patchSection(section.id, { text: form.about, title: form.title, ...(form.cover ? { image: form.cover } : {}) });
      if (section.type === "contact") patchSection(section.id, { phone, telegram: form.telegram, instagram: form.instagram, address: form.address, hours });
      if (section.type === "footer") {
        let columns = String(section.data.columns ?? "");
        try { columns = JSON.stringify((JSON.parse(columns) as { title: string; links: { label: string; href: string }[] }[]).map((column) => ({ ...column, links: column.links.map((link) => (link.href.startsWith("tel:") ? { label: phone, href: `tel:${cleanPhone(phone)}` } : link.href === "/manzil" ? { ...link, label: form.address } : link)) }))); } catch { /* ustunlar hali o'zgartirilmagan */ }
        patchSection(section.id, { columns, copyright: String(section.data.copyright ?? "").replace(site.name, name), payments: pay.map((one) => ({ naqd: "Naqd", click: "Click", payme: "Payme", uzum: "Uzum", karta: "Karta" })[one]).join("|") });
      }
    }
    patchStyle({ primary: form.color, booking: book, checkout: { ...rulesOf(style), pay } });
    renameSite(name);
    patchAccount({ name: form.owner.trim() || account.name });
    touch();
    setDirty(false);
    setError("");
    toast("success", online ? "Saqlandi. Endi «Saytga chiqarish» ni bosing" : "Saqlandi");
  };
  const keepMaster = (master: Master) => { const list = salon.masters; const ok = write({ masters: list.some((one) => one.id === master.id) ? list.map((one) => (one.id === master.id ? master : one)) : [...list, master] }); if (ok) toast("success", `${master.name} saqlandi`); return ok; };
  const browser = async (on: boolean) => {
    if (!on) { alertStore.write({ ...alerts, browser: false }); return; }
    if (!("Notification" in window)) { toast("error", "Bu brauzer xabar ko'rsata olmaydi"); return; }
    if ((await Notification.requestPermission()) !== "granted") { toast("error", "Brauzer ruxsat bermadi. Manzil yonidagi qulfdan yoqing"); return; }
    alertStore.write({ ...alerts, browser: true });
  };
  const input = (Icon: LucideIcon, node: React.ReactNode) => <span className="relative block"><Icon className="pointer-events-none absolute left-[12px] top-[12px] size-[18px] text-ink" strokeWidth={1.8} />{node}</span>;
  const row = (Icon: LucideIcon, title: string, text: string, right: React.ReactNode) => <div key={title} className="flex min-h-[46px] items-center gap-[16px]"><Icon className="size-[23px] shrink-0 text-ink" strokeWidth={1.7} /><span className="min-w-0 flex-1 leading-[1.4]"><b className="block text-[15px] font-medium tracking-[-0.02em] text-ink">{title}</b>{text ? <span className="block text-[13px] text-[#4a4f73]">{text}</span> : null}</span>{right}</div>;
  const soon = <span className="whitespace-nowrap rounded-full bg-[#f3eef5] px-3 py-1 text-[13px] font-medium text-[#4a4f73]">Hali ulanmagan</span>;
  const pick = (label: string, value: number, key: "ahead" | "step" | "seats", options: [number, string][]) => <Choice label={label} value={String(value)} set={(next) => rule({ [key]: Number(next) })} options={options.map(([one, text]) => [String(one), text] as const)} className="h-[38px] w-[122px] text-[14.5px]" />;

  const hoursBox = (
    <Box className="p-[16px]"><Name icon={Clock} text="Ish vaqti" sub="Salonning haftalik ish jadvali." />
      <div className="mt-[8px]">{DAYS.map((day, index) => {
        const [from, to] = book.week[index];
        const set = (pair: [string, string]) => rule({ set: true, week: book.week.map((one, at) => (at === index ? pair : one)) });
        const time = (side: 0 | 1) => <select aria-label={`${day}: ${side ? "tugashi" : "boshlanishi"}`} value={side ? to : from} onChange={(event) => set(side ? [from, event.target.value] : [event.target.value, to])} className="h-[34px] cursor-pointer appearance-none bg-transparent text-center text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[#a3208d]">{TIMES.map((one) => <option key={one}>{one}</option>)}</select>;
        return <div key={day} className="flex h-[41px] items-center gap-[16px] text-[15px] text-ink"><span className="w-[96px]">{day}</span><Toggle on={Boolean(from)} set={(on) => set(on ? ["09:00", "20:00"] : ["", ""])} title="" name={day} />{from ? <span className="ml-auto flex h-[36px] w-[142px] items-center justify-center gap-2 rounded-[10px] border border-[#f0dfee]">{time(0)} – {time(1)}</span> : <span className="ml-auto w-[142px] text-muted">Dam olish kuni</span>}</div>;
      })}</div>
    </Box>
  );
  const bookBox = (
    <Box className="p-[16px]"><Name icon={CalendarDays} text="Yozilish sozlamalari" sub="Onlayn yozilish va mijozlar uchun parametrlar." />
      <div className="mt-[8px] space-y-[6px]">
        {row(Settings, "Onlayn yozilish (saytda)", "Mijozlar saytingiz orqali yozila oladi.", <Toggle on={book.on} set={(on) => rule({ on })} title="" name="Onlayn yozilish" />)}
        {row(CalendarDays, "Oldindan yozilish muddati", "", pick("Oldindan yozilish muddati", book.ahead, "ahead", [[7, "7 kun"], [14, "14 kun"], [30, "30 kun"], [60, "60 kun"]]))}
        {row(Timer, "Minimal vaqt oralig'i", "", pick("Minimal vaqt oralig'i", book.step, "step", [[15, "15 daqiqa"], [30, "30 daqiqa"], [60, "1 soat"]]))}
        {row(Users, "Bir vaqtga nechta mijoz", "", pick("Bir vaqtga nechta mijoz", book.seats, "seats", [1, 2, 3, 4, 5, 6, 8, 10].map((one) => [one, `${one} mijoz`])))}
        {row(Check, "Yozilishni tasdiqlash", "", <Choice label="Yozilishni tasdiqlash" value={book.auto ? "auto" : "qol"} set={(next) => rule({ auto: next === "auto" })} options={[["auto", "Avtomatik"], ["qol", "Qo'lda"]]} className="h-[38px] w-[122px] text-[14.5px]" />)}
        <label className="flex min-h-[46px] cursor-pointer items-center gap-[18px]"><input type="checkbox" checked={alerts.sound} onChange={(event) => { alertStore.write({ ...alerts, sound: event.target.checked }); if (event.target.checked) ring(); }} className="size-[21px] accent-[#9c1c86]" /><span className="leading-[1.4]"><b className="block text-[15px] font-medium text-ink">Yangi yozilishda xabar berish</b><span className="text-[13px] text-[#4a4f73]">Panel ochiq turganda tovush chaladi.</span></span></label>
      </div>
    </Box>
  );
  const extraBox = (
    <Box className="p-[16px]"><Name icon={Puzzle} text="Qo'shimcha sozlamalar" /><div className="mt-[14px] space-y-[14px]">
      {row(Bell, "Yozilish eslatmalari", "1 kun oldin tayyor xabar chiqadi.", <Toggle on={salon.auto.remind} set={(remind) => write({ auto: { ...salon.auto, remind } })} title="" name="Yozilish eslatmalari" />)}
      {row(Send, "Tug'ilgan kun eslatmasi", "Tabrik matni tayyor turadi.", <Toggle on={salon.auto.birthday} set={(birthday) => write({ auto: { ...salon.auto, birthday } })} title="" name="Tug'ilgan kun eslatmasi" />)}
      {row(CreditCard, "Onlayn to'lov", "Click, Payme, Uzum.", soon)}
      {row(UserPlus, "Yangi mijozni saqlash", "Saytdan yozilgan CRM ga o'zi qo'shiladi.", <span className="rounded-full bg-[#e0f7e3] px-3 py-1 text-[13px] font-medium text-[#0f7a28]">Yoqilgan</span>)}
    </div></Box>
  );
  const coverBox = (
    <Box className="p-[16px]"><Name icon={ImagePlus} text="Sayt muqovasi (banner)" /><div className="relative mt-[12px] h-[135px] overflow-hidden rounded-[13px] bg-[linear-gradient(100deg,#b95590,#e3a3c8)]">{form.cover ? <img src={form.cover} alt="" className="absolute inset-0 size-full object-cover" /> : null}<span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(140,40,100,.82),rgba(140,40,100,.1)_75%)]" /><span className="relative block max-w-[70%] p-[20px] text-white"><b className="block truncate text-[23px] font-bold tracking-[-0.03em]">{form.name}</b><span className="mt-1 block text-[16px] leading-[1.3]">{form.title}</span></span><label className="absolute right-[11px] top-[11px] grid size-[34px] cursor-pointer place-items-center rounded-[9px] bg-white text-ink focus-within:ring-2"><Pencil className="size-[17px]" /><input type="file" accept="image/*" aria-label="Muqova rasmini almashtirish" className="sr-only" onChange={(event) => { void picture("cover", event.target.files?.[0]); event.target.value = ""; }} /></label></div></Box>
  );
  const logoBox = (
    <Box className="p-[16px]"><Name icon={Flower2} text="Salon logotipi" /><div className="mt-[10px] flex gap-[19px]"><span className="relative grid h-[134px] w-[190px] shrink-0 place-items-center overflow-hidden rounded-[13px] bg-[#fbe1ee] max-md:w-[140px]">{form.logo ? <img src={form.logo} alt="Logotip" className="absolute inset-0 size-full object-contain p-3" /> : <span className="px-2 text-center text-ink"><Flower2 className="mx-auto size-[45px] text-[#a3208d]" strokeWidth={1.3} /><b className="mt-1 block truncate text-[19px] font-bold">{form.name}</b><span className="text-[11px] uppercase tracking-[.12em]">Beauty salon</span></span>}</span><div className="min-w-0 flex-1 space-y-[11px]"><label className={cn(softButton, "h-[48px] cursor-pointer text-[15px] text-[#9c1c86] focus-within:ring-2 focus-within:ring-[#a3208d]")}><Upload className="size-[19px]" /> {form.logo ? "Rasmni almashtirish" : "Logo yuklash"}<input type="file" accept="image/*" aria-label="Logo yuklash" className="sr-only" onChange={(event) => { void picture("logo", event.target.files?.[0]); event.target.value = ""; }} /></label><button type="button" disabled={!form.logo} onClick={() => change({ logo: "" })} className={cn(softButton, "h-[48px] w-full text-[15px] text-[#9c1c86] disabled:opacity-50")}><Trash2 className="size-[19px] text-[#d3152f]" /> O&apos;chirish</button><p className="text-[13px] text-muted">Tavsiya: 512 × 512 px, PNG</p></div></div></Box>
  );
  const infoBox = (
    <Box className="p-[18px]"><Name icon={Store} text="Salon ma'lumotlari" sub="Salon haqidagi asosiy ma'lumotlar." />
      <div className="mt-[10px] grid gap-x-[18px] gap-y-[12px] sm:grid-cols-2 [&_.mb-\[8px\]]:mb-[5px] [&_.mb-\[8px\]]:text-[14.5px] [&_.mb-\[8px\]]:font-medium">
        <Label text="Salon nomi *">{input(Store, <input name="salon" aria-label="Salon nomi" maxLength={60} value={form.name} onChange={(event) => change({ name: event.target.value })} className={cn(field, "h-[42px] pl-[40px]")} />)}</Label>
        <Label text="Yo'nalish">{input(Flower2, <span className={cn(field, "flex h-[42px] items-center pl-[40px]")}>Go&apos;zallik saloni</span>)}</Label>
        <div className="sm:col-span-2"><Label text="Qisqa tavsif"><div className="relative"><textarea name="tavsif" aria-label="Qisqa tavsif" maxLength={200} value={form.about} onChange={(event) => change({ about: event.target.value })} className={cn(field, "block h-[62px] resize-none py-2 pb-4 text-[15.5px] leading-[1.35]")} /><span className="absolute bottom-1.5 right-3 text-[13px] text-muted">{form.about.length} / 200</span></div></Label></div>
        <Label text="Telefon raqam">{input(Phone, <input name="telefon" aria-label="Telefon raqam" {...phoneField(form.phone, (phone) => change({ phone }))} className={cn(field, "h-[42px] pl-[40px]")} />)}</Label>
        <Label text="Manzil">{input(MapPin, <input name="manzil" aria-label="Manzil" maxLength={200} value={form.address} onChange={(event) => change({ address: event.target.value })} className={cn(field, "h-[42px] pl-[40px]")} />)}</Label>
        <Label text="Instagram">{input(AtSign, <input name="instagram" aria-label="Instagram" maxLength={80} placeholder="@nomingiz" value={form.instagram} onChange={(event) => change({ instagram: event.target.value })} className={cn(field, "h-[42px] pl-[40px]")} />)}</Label>
        <Label text="Telegram">{input(Send, <input name="telegram" aria-label="Telegram" maxLength={80} placeholder="@nomingiz" value={form.telegram} onChange={(event) => change({ telegram: event.target.value })} className={cn(field, "h-[42px] pl-[40px]")} />)}</Label>
      </div>
    </Box>
  );

  return (
    <>
      <Head icon={Settings} title="Sozlamalar" sub="Salon, yozilish, to'lov va sayt sozlamalarini boshqaring.">
        <Link href={published ? `/s/${slug}` : "/studio/korish"} className={cn(softButton, "h-[44px] px-[18px] text-[15px] max-md:px-2")}><Eye className="size-[20px]" /> Saytni ko&apos;rish</Link>
        <button type="button" data-save onClick={save} disabled={!dirty} className={cn(mainButton, "h-[48px] px-[20px] text-[15px] max-md:h-[44px] max-md:px-2")}><Check className="size-[20px]" /> {dirty ? <><span className="max-md:hidden">O&apos;zgarishlarni saqlash</span><span className="md:hidden">Saqlash</span></> : "Saqlangan"}</button>
      </Head>
      {error ? <p role="alert" className="mt-3 rounded-[12px] bg-[#ffe3e8] px-4 py-3 text-[15px] font-semibold text-[#a8122a]">{error}</p> : null}
      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] items-start gap-[14px] xl:grid-cols-[226px_minmax(0,1fr)]">
        <Box className="p-[11px] xl:min-h-[800px]"><nav aria-label="Sozlama bo'limlari" className="side-scroll flex gap-[2px] max-xl:overflow-x-auto xl:flex-col">{TABS.map(([key, label, Icon]) => <button key={key} type="button" data-tab={label} aria-pressed={tab === key} onClick={() => router.replace(`/kabinet/sozlamalar${key === "umumiy" ? "" : `?bolim=${key}`}`, { scroll: false })} className={cn("flex h-[50px] shrink-0 items-center gap-[16px] whitespace-nowrap rounded-[11px] px-[14px] text-left text-[15px] tracking-[-0.02em]", tab === key ? "bg-[#fbe1f6] font-medium text-[#9c1c86]" : "text-ink hover:bg-[#fdf1fb]")}><Icon className="size-[21px] shrink-0" strokeWidth={1.8} />{label}</button>)}</nav></Box>
        <div className="min-w-0">
          {tab === "umumiy" ? <><div className="grid grid-cols-[minmax(0,1fr)] gap-[14px] xl:grid-cols-[minmax(0,652fr)_minmax(0,485fr)]">{infoBox}<div className="space-y-[14px]">{logoBox}{coverBox}</div></div><div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] gap-[14px] lg:grid-cols-2 xl:grid-cols-[minmax(0,357fr)_minmax(0,414fr)_minmax(0,353fr)]">{hoursBox}{bookBox}{extraBox}</div></> : null}
          {tab === "yozilish" ? <div className="grid gap-[14px] lg:grid-cols-2">{bookBox}{hoursBox}</div> : null}
          {tab === "tolov" ? <Box className="max-w-[640px]"><Name icon={CreditCard} text="Qabul qilinadigan to'lovlar" sub="Saytning pastki qismida ko'rinadi. Pul salonda olinadi." /><ul className="mt-3 divide-y divide-[#f9eff8]">{PAYS.map((id) => <li key={id} className="flex min-h-[54px] items-center gap-4 text-[16px] text-ink"><PayMark id={id} size={32} /><span className="flex-1">{PAY[id]}</span><Toggle on={pay.includes(id)} set={(on) => { setPay(on ? PAYS.filter((one) => one === id || pay.includes(one)) : pay.filter((one) => one !== id)); setDirty(true); setError(""); }} title="" name={PAY[id]} /></li>)}</ul></Box> : null}
          {tab === "xabar" ? <Box className="max-w-[680px]"><Name icon={Bell} text="Bildirishnomalar" sub="Panel ochiq turganda ishlaydi." /><div className="mt-3 space-y-3">{row(Volume2, "Yangi yozilish tovushi", "", <Toggle on={alerts.sound} set={(sound) => { alertStore.write({ ...alerts, sound }); if (sound) ring(); }} title="" name="Yangi yozilish tovushi" />)}{row(Bell, "Brauzer xabari", "", <Toggle on={alerts.browser} set={(on) => void browser(on)} title="" name="Brauzer xabari" />)}{row(Send, "Telegramga xabar", "Yozilish Telegram botga tushadi.", soon)}</div></Box> : null}
          {tab === "xodimlar" ? (
            <Box><Name icon={Users} text={`Ustalar (${masters.length})`} sub="Har bir usta kalendarda alohida ustun. Alohida login hali yo'q." right={<button type="button" data-master onClick={() => setPerson({ id: newId("m"), name: "", job: JOBS[0], phone: "", from: "09:00", to: "19:00", lunch: "13:00", on: true })} className={cn(mainButton, "h-[42px] px-5 text-[15px]")}><Plus className="size-[18px]" /> Usta qo&apos;shish</button>} />
              <div className="mt-[16px] grid gap-[14px] md:grid-cols-2 xl:grid-cols-3">{masters.map((one) => <div key={one.id} className="rounded-[14px] border border-[#f5e3f3] p-[16px]"><div className="flex items-center gap-[14px]"><Face name={one.name} size={50} /><span className="min-w-0 flex-1 leading-[1.4]"><b className="block truncate text-[17px] font-semibold text-ink">{one.name}</b><span className="text-[14.5px] text-[#4a4f73]">{one.job}</span></span><button type="button" aria-label={`${one.name}: tahrirlash`} onClick={() => setPerson(one)} className="grid size-[38px] place-items-center rounded-[10px] hover:bg-[#fbe9f8]"><Pencil className="size-[18px]" /></button><button type="button" aria-label={`${one.name}: o'chirish`} onClick={() => { if (window.confirm(`${one.name} ro'yxatdan o'chirilsinmi? Yozilishlari saqlanib qoladi.`)) write({ masters: masters.filter((item) => item.id !== one.id) }); }} className="grid size-[38px] place-items-center rounded-[10px] text-[#b3142a] hover:bg-[#ffeaf1]"><Trash2 className="size-[18px]" /></button></div><div className="mt-3 flex items-center justify-between border-t border-[#f9eff8] pt-3 text-[14.5px] text-ink"><span><Clock className="mr-2 inline size-[17px]" />{one.from} – {one.to}{one.lunch ? `, tushlik ${one.lunch}` : ""}</span><Toggle on={one.on} set={(on) => write({ masters: masters.map((item) => (item.id === one.id ? { ...item, on } : item)) })} title="" name={`${one.name}: ishlayapti`} /></div></div>)}</div>
              {!masters.length ? <p className="py-14 text-center text-[15.5px] text-muted">Hali usta yo&apos;q. Birinchi ustani qo&apos;shing, kalendar ochiladi.</p> : null}
            </Box>
          ) : null}
          {tab === "xonalar" ? <Box className="max-w-[680px]"><Name icon={Layers} text="Xonalar va joylar" sub="Xizmat qo'shganda qaysi xonada bajarilishini belgilaysiz." /><form onSubmit={(event) => { event.preventDefault(); const name = room.trim(); if (!name) return; write({ rooms: [...new Set([...salon.rooms, name])] }); setRoom(""); }} className="mt-4 flex gap-3"><input aria-label="Yangi xona" maxLength={40} placeholder="Masalan: Kosmetolog xonasi" value={room} onChange={(event) => setRoom(event.target.value)} className={cn(field, "h-[46px]")} /><button type="submit" className={cn(mainButton, "h-[46px] px-5 text-[15px]")}><Plus className="size-[18px]" /> Qo&apos;shish</button></form><div className="mt-4 flex flex-wrap gap-2.5">{salon.rooms.map((one) => <span key={one} className="flex h-[42px] items-center gap-2 rounded-full bg-[#fbe9f8] pl-4 pr-1.5 text-[15px] text-ink">{one}<button type="button" aria-label={`${one}: olib tashlash`} onClick={() => write({ rooms: salon.rooms.filter((item) => item !== one) })} className="grid size-[32px] place-items-center rounded-full hover:bg-white"><X className="size-4" /></button></span>)}</div></Box> : null}
          {tab === "ulash" ? <Box className="max-w-[720px]"><Name icon={Link2} text="Integratsiyalar" /><div className="mt-3 space-y-3">{row(ExternalLink, "Sayt havolasi", addressOf(slug), <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(`https://${addressOf(slug)}`); toast("success", "Havola nusxalandi"); } catch { toast("error", "Nusxa olinmadi"); } }} className={cn(softButton, "h-[38px] px-4 text-[14.5px]")}>Nusxalash</button>)}{row(Send, "Telegram bot", "Yozilish haqida xabar.", soon)}{row(MessageSquare, "SMS xizmati", "Mijozga o'zi yuboriladigan SMS.", soon)}{row(CreditCard, "Click, Payme, Uzum", "Saytda onlayn to'lov.", soon)}</div></Box> : null}
          {tab === "dizayn" ? <div className="grid gap-[14px] lg:grid-cols-2"><div className="space-y-[14px]">{logoBox}{coverBox}</div><Box><Name icon={Palette} text="Sayt rangi va ko'rinishi" /><div className="mt-4 flex flex-wrap gap-3">{COLORS.map((color) => <button key={color} type="button" aria-label={`Rang ${color}`} aria-pressed={form.color.toLowerCase() === color.toLowerCase()} onClick={() => change({ color })} className="grid size-[44px] place-items-center rounded-full ring-[#a3208d] ring-offset-2 aria-pressed:ring-2" style={{ background: color }}>{form.color.toLowerCase() === color.toLowerCase() ? <Check className="size-5 text-white" /> : null}</button>)}<label className="relative grid size-[44px] cursor-pointer place-items-center overflow-hidden rounded-full border-2 border-dashed border-[#d6b8d2]"><Plus className="size-5" /><input type="color" aria-label="Boshqa rang" value={/^#[0-9a-f]{6}$/i.test(form.color) ? form.color : "#b83280"} onChange={(event) => change({ color: event.target.value })} className="absolute inset-0 cursor-pointer opacity-0" /></label></div><div className="mt-5"><Label text="Birinchi ekran sarlavhasi"><input name="sarlavha" aria-label="Birinchi ekran sarlavhasi" maxLength={90} value={form.title} onChange={(event) => change({ title: event.target.value })} className={cn(field, "h-[46px]")} /></Label></div><div className="mt-5 grid gap-2.5 sm:grid-cols-2">{[["Sayt muharriri", "/studio"], ["Ranglar", "/studio/ranglar"], ["Shrift va tugmalar", "/studio/shrift"], ["Rasmlar galereyasi", "/studio/galereya"]].map(([label, href]) => <Link key={href} href={href} className={cn(softButton, "h-[46px] text-[15px]")}>{label}</Link>)}</div></Box></div> : null}
          {tab === "tarif" ? <Box className="max-w-[640px]"><Name icon={Crown} text={`${PLANS.find((one) => one.id === account.plan)?.name ?? "Start"} tarifi`} sub="Tarifni solishtirish va o'zgartirish alohida sahifada" /><div className="mt-5"><Label text="Panel egasining ismi"><input name="egasi" aria-label="Panel egasining ismi" maxLength={80} value={form.owner} onChange={(event) => change({ owner: event.target.value })} className={cn(field, "h-[46px]")} /></Label></div><div className="mt-5 flex flex-wrap gap-3"><Link href="/kabinet/tarif" className={cn(mainButton, "h-[46px] px-6 text-[15.5px]")}>Tariflarni ko&apos;rish</Link><Link href="/kabinet/yordam" className={cn(softButton, "h-[46px] px-6 text-[15.5px]")}><CircleHelp className="size-[18px]" /> Yordam</Link></div></Box> : null}
        </div>
      </div>
      {person ? <MasterDialog key={person.id} master={person} save={keepMaster} close={() => setPerson(null)} /> : null}
    </>
  );
}
