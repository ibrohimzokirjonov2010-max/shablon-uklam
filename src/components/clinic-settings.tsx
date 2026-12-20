"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Bell, BriefcaseBusiness, Building2, Camera, CalendarDays, Check, ChevronDown, ChevronRight, Clock, Coffee, Crown, FileText, Layers, Mail, MapPin, MessageSquareText, Palette, Pencil, Phone, Plus, Send, Settings, Star, User, UserCheck, Volume2, X, type LucideIcon } from "lucide-react";
import { Card, Field, PhoneScreen, Toggle, Tooth, input, mainBtn, softBtn, useClinicData, wide, type Glyph } from "./clinic-kit";
import { useTouch } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { alertStore } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { bookingOf, weekText, type Booking } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { KINDS, POSITIONS, SPECIALTIES, type ClinicSettings } from "@/lib/clinic";
import { longTime } from "@/lib/salon";

const MENU = [["klinika", "Klinika ma'lumotlari", Building2, "Klinikangiz haqidagi asosiy ma'lumotlar"], ["shifokor", "Shifokor profili", User, "Shifokor haqidagi ma'lumotlar va ish sozlamalari"], ["ish", "Ish vaqti", Clock, "Ish kunlari va qabul soatlarini sozlash"], ["qabul", "Qabul sozlamalari", CalendarDays, "Uchrashuv vaqti, davomiyligi va qoidalar"], ["xabar", "Bildirishnomalar", Bell, "Telegram, Email va SMS sozlamalari"], ["korinish", "Ko'rinish va til", Palette, "Tizim tili va interfeys sozlamalari"]] as const;
type Part = (typeof MENU)[number][0];
const DAYS = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"];
const TIMES = Array.from({ length: 35 }, (_, index) => `${String(Math.floor(index / 2) + 6).padStart(2, "0")}:${index % 2 ? "30" : "00"}`);
const COLORS = ["#0060FF", "#0B6FB8", "#0F766E", "#16A34A", "#7C3AED", "#DB2777", "#EA580C", "#1F2A44"];
const box = "flex h-[38px] items-center justify-center gap-1 rounded-[10px] border border-[#e3e8f2] bg-white px-2 text-[14.5px] font-medium";
const select = "h-[38px] cursor-pointer appearance-none rounded-[10px] border border-[#e3e8f2] bg-white pl-3 pr-8 text-[14.5px] font-medium outline-none focus-visible:border-[#0060FF]";

function Small({ label, value, set, options, width = "w-[136px]" }: { label: string; value: string; set: (value: string) => void; options: [string, string][]; width?: string }) {
  return <span className={cn("relative inline-block shrink-0", width)}><select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className={cn(select, "w-full")}>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select><span aria-hidden className="pointer-events-none absolute right-[13px] top-[13px] size-[7px] rotate-45 border-b-2 border-r-2 border-ink" /></span>;
}
function Head({ icon: Icon, title, sub }: { icon: Glyph; title: string; sub?: string }) {
  return <div className="flex items-center gap-[14px]"><span className="grid size-[54px] shrink-0 place-items-center rounded-[14px] bg-[#eef4ff] text-[#0060FF] max-md:size-[46px]"><Icon className="size-[30px]" strokeWidth={1.7} /></span><div><h2 className="text-[23px] font-bold leading-[1.2] tracking-[-0.03em] max-md:text-[20px]">{title}</h2>{sub ? <p className="text-[15px] text-[#4a5272]">{sub}</p> : null}</div></div>;
}
function CardHead({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return <h3 className="mb-[10px] flex items-center gap-[12px] text-[17.5px] font-bold tracking-[-0.02em]"><Icon className="size-[24px] text-[#0060FF]" strokeWidth={1.8} />{title}</h3>;
}
const Row = ({ children, last }: { children: React.ReactNode; last?: boolean }) => <div className={cn("flex min-h-[48px] items-center gap-[12px] py-[5px] text-[15px]", !last && "border-b border-[#f0f2f7]")}>{children}</div>;

function Times({ day, pair, set }: { day: string; pair: [string, string]; set: (pair: [string, string]) => void }) {
  const time = (side: 0 | 1) => <select aria-label={`${day}: ${side ? "tugashi" : "boshlanishi"}`} value={pair[side]} onChange={(event) => set(side ? [pair[0], event.target.value] : [event.target.value, pair[1]])} className="h-[34px] cursor-pointer appearance-none bg-transparent text-center outline-none focus-visible:text-[#0060FF]">{TIMES.map((one) => <option key={one}>{one}</option>)}</select>;
  return <span className={cn(box, "w-[132px]")}>{time(0)} – {time(1)}</span>;
}

/** Sozlamalar: the clinic, the doctor and the rules of booking, saved together. */
export function ClinicSettings() {
  const { sections, style, patchSection, patchStyle, renameSite, toast, online } = useApp();
  const site = useSite();
  const touch = useTouch();
  const data = useClinicData();
  const alerts = alertStore.use();
  const router = useRouter();
  const params = useSearchParams();
  const wanted = params.get("bolim");
  const [part, setPart] = useState<Part>(MENU.find(([key]) => key === wanted)?.[0] ?? "klinika");
  const header = sections.find((section) => section.type === "header");
  const start = () => ({ name: site.name, phone: site.phone, address: site.address, about: site.about, logo: String(header?.data.logoImage || ""), color: style.primary });
  const [form, setForm] = useState(start);
  const [doctor, setDoctor] = useState<ClinicSettings>(data.settings);
  const [book, setBook] = useState<Booking>(() => bookingOf(style, site.hours));
  const [split, setSplit] = useState(() => book.week.slice(0, 5).some((pair) => pair.join() !== book.week[0].join()));
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const anchors = useRef<Record<string, HTMLElement | null>>({});
  const change = (patch: Partial<typeof form>) => { setForm((now) => ({ ...now, ...patch })); setDirty(true); setError(""); };
  const own = (patch: Partial<ClinicSettings>) => { setDoctor((now) => ({ ...now, ...patch })); setDirty(true); setError(""); };
  const rule = (patch: Partial<Booking>) => { setBook((now) => ({ ...now, ...patch })); setDirty(true); setError(""); };
  const day = (index: number, pair: [string, string]) => rule({ set: true, week: book.week.map((one, at) => (at === index || (!split && index === 0 && at < 5) ? pair : one)) });
  const picture = async (file: File | undefined, done: (image: string) => void) => { if (!file) return; try { done(await shrinkImage(file, 320)); } catch { toast("error", "Bu rasm ochilmadi. PNG yoki JPG tanlang"); } };
  // Telefonda bo'lim ro'yxati ochiladi, bo'lim esa alohida ekranda.
  const [screen, setScreen] = useState<Part | null>(null);
  // Telefonda havola orqali kelinsa (masalan, avatar bosilsa) bo'lim darhol ochiladi; kompyuterda ochilmaydi.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (wanted && !wide()) setScreen(MENU.find(([key]) => key === wanted)?.[0] ?? null); }, [wanted]);
  const go = (key: Part) => {
    setPart(key);
    router.replace(`/kabinet/sozlamalar?bolim=${key}`, { scroll: false });
    if (["ish", "qabul", "xabar"].includes(key)) requestAnimationFrame(() => anchors.current[key]?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const openScreen = (key: Part) => { setPart(key); setScreen(key); router.replace(`/kabinet/sozlamalar?bolim=${key}`, { scroll: false }); };
  const closeScreen = () => { setScreen(null); router.replace("/kabinet/sozlamalar", { scroll: false }); };
  const reset = () => { setForm(start()); setDoctor(data.settings); setBook(bookingOf(style, site.hours)); setDirty(false); setError(""); };
  const save = () => {
    const name = form.name.trim();
    if (!name) { setError("Klinika nomini yozing"); go("klinika"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); go("klinika"); return; }
    if (part === "shifokor" && !doctor.doctor.trim()) { setError("Shifokorning ismini yozing"); return; }
    if (doctor.phone.trim() && !cleanPhone(doctor.phone)) { setError("Shifokor telefonini to'liq yozing: +998 90 123 45 67"); return; }
    if (doctor.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doctor.email.trim())) { setError("Email manzilini to'g'ri yozing"); return; }
    if (book.week.some(([from, to]) => from && to <= from)) { setError("Ish tugashi boshlanishidan keyin bo'lsin"); return; }
    if (doctor.lunch && doctor.lunchTo <= doctor.lunchFrom) { setError("Tushlik tugashi boshlanishidan keyin bo'lsin"); return; }
    const phone = showPhone(cleanPhone(form.phone));
    const hours = book.set ? weekText(book.week) : site.hours;
    for (const section of sections) {
      if (section.type === "header") patchSection(section.id, { logoText: name, phone, logoImage: form.logo });
      if (section.type === "hero") patchSection(section.id, { text: form.about });
      if (section.type === "contact") patchSection(section.id, { phone, address: form.address, hours });
      if (section.type === "footer") {
        let columns = String(section.data.columns ?? "");
        try { columns = JSON.stringify((JSON.parse(columns) as { title: string; links: { label: string; href: string }[] }[]).map((column) => ({ ...column, links: column.links.map((link) => (link.href.startsWith("tel:") ? { label: phone, href: `tel:${cleanPhone(phone)}` } : link.href === "/manzil" ? { ...link, label: form.address } : link)) }))); } catch { /* ustunlar hali o'zgartirilmagan */ }
        patchSection(section.id, { columns, copyright: String(section.data.copyright ?? "").replace(site.name, name) });
      }
    }
    patchStyle({ primary: form.color, booking: book });
    renameSite(name);
    data.setSettings({ ...doctor, doctor: doctor.doctor.trim(), phone: doctor.phone.trim() ? showPhone(cleanPhone(doctor.phone)) : "", email: doctor.email.trim(), bio: doctor.bio.trim() });
    touch();
    setDirty(false);
    setError("");
    toast("success", online ? "Saqlandi. Saytda ko'rinishi uchun «Saytga chiqarish» ni bosing" : "Saqlandi");
  };
  const browser = async (on: boolean) => {
    if (!on) { alertStore.write({ ...alerts, browser: false }); return; }
    if (!("Notification" in window)) { toast("error", "Bu brauzer xabar ko'rsata olmaydi"); return; }
    if ((await Notification.requestPermission()) !== "granted") { toast("error", "Brauzer ruxsat bermadi. Manzil yonidagi qulfdan yoqing"); return; }
    alertStore.write({ ...alerts, browser: true });
  };
  const soon = <span className="whitespace-nowrap rounded-full bg-[#f1f3f7] px-[10px] py-[3px] text-[12.5px] font-medium text-[#4a5272]">Tez orada</span>;
  const icon = (Icon: LucideIcon) => <Icon className="size-[21px] shrink-0 text-[#2c3350]" strokeWidth={1.8} />;

  const workDays = (
    <>
      {(split ? DAYS.map((name, index) => [name, index] as const) : [["Dushanba – Juma", 0] as const, ["Shanba", 5] as const, ["Yakshanba", 6] as const]).map(([name, index], at, all) => {
        const pair = book.week[index];
        return (
          <Row key={name} last={at === all.length - 1}>
            <span className="min-w-0 flex-1 font-medium">{name}</span>
            <Toggle on={Boolean(pair[0])} set={(on) => day(index, on ? ["09:00", "18:00"] : ["", ""])} name={`${name}: ishlaydi`} />
            {pair[0] ? <Times day={name} pair={pair} set={(next) => day(index, next)} /> : <span className={cn(box, "w-[132px] text-[#4a5272]")}>Dam olish kuni</span>}
          </Row>
        );
      })}
      <Row last>
        <Coffee className="size-[19px] shrink-0 text-[#2c3350]" strokeWidth={1.8} /><span className="min-w-0 flex-1 font-medium">Tushlik</span>
        <Toggle on={doctor.lunch} set={(lunch) => own({ lunch })} name="Tushlik tanaffusi" />
        {doctor.lunch ? <Times day="Tushlik" pair={[doctor.lunchFrom, doctor.lunchTo]} set={([lunchFrom, lunchTo]) => own({ lunchFrom, lunchTo })} /> : <span className={cn(box, "w-[132px] text-[#4a5272]")}>Tanaffussiz</span>}
      </Row>
      <button type="button" onClick={() => setSplit(!split)} className="mt-[6px] min-h-[36px] text-[14px] font-medium text-[#0060FF]">{split ? "Ish kunlarini birga ko'rsatish" : "Har bir kunni alohida sozlash"}</button>
    </>
  );
  const bookRows = (
    <>
      <Row><span className="min-w-0 flex-1">Uchrashuv davomiyligi (standart)</span><Small label="Uchrashuv davomiyligi" value={String(doctor.minutes)} set={(value) => own({ minutes: Number(value) })} options={[15, 20, 30, 40, 45, 60, 90].map((one) => [String(one), longTime(one)])} /></Row>
      <Row><span className="min-w-0 flex-1">Qabul oralig&apos;i<span className="block text-[12.5px] text-muted">saytda vaqtlar shu qadam bilan chiqadi</span></span><Small label="Qabul oralig'i" value={String(book.step)} set={(value) => rule({ step: Number(value) })} options={[10, 15, 20, 30, 60].map((one) => [String(one), longTime(one)])} /></Row>
      <Row><span className="min-w-0 flex-1">Oldindan yozilish</span><Small label="Oldindan yozilish muddati" value={String(book.ahead)} set={(value) => rule({ ahead: Number(value) })} options={[7, 14, 30, 60, 90].map((one) => [String(one), `${one} kun`])} /></Row>
      <Row last><span className="min-w-0 flex-1">Online yozuvni yoqish</span><Toggle on={book.on} set={(on) => rule({ on })} name="Online yozuvni yoqish" /></Row>
    </>
  );
  const alertRows = (
    <>
      <Row>{icon(Volume2)}<span className="min-w-0 flex-1">Ovozli signal<span className="block text-[12.5px] text-muted">shu qurilmada, yangi yozilishda</span></span><Toggle on={alerts.sound} set={(sound) => alertStore.write({ ...alerts, sound })} name="Ovozli signal" /></Row>
      <Row>{icon(Bell)}<span className="min-w-0 flex-1">Brauzer xabari</span><Toggle on={alerts.browser} set={browser} name="Brauzer xabari" /></Row>
      <Row>{icon(Send)}<span className="min-w-0 flex-1">Telegram</span>{soon}<Toggle on={false} set={() => undefined} name="Telegram" disabled /></Row>
      <Row>{icon(Mail)}<span className="min-w-0 flex-1">Email</span>{soon}<Toggle on={false} set={() => undefined} name="Email" disabled /></Row>
      <Row last>{icon(MessageSquareText)}<span className="min-w-0 flex-1">SMS</span>{soon}<Toggle on={false} set={() => undefined} name="SMS" disabled /></Row>
    </>
  );
  const look = (
    <>
      <span className="mb-[10px] block text-[14.5px] font-medium">Saytning asosiy rangi</span>
      <div className="flex flex-wrap gap-[12px]">{COLORS.map((color) => <button key={color} type="button" aria-label={color} aria-pressed={form.color.toLowerCase() === color.toLowerCase()} onClick={() => change({ color })} className={cn("grid size-[44px] place-items-center rounded-full ring-offset-2", form.color.toLowerCase() === color.toLowerCase() && "ring-2 ring-[#0060FF]")} style={{ background: color }}>{form.color.toLowerCase() === color.toLowerCase() ? <Check className="size-[20px] text-white" /> : null}</button>)}</div>
      <span className="mb-[10px] mt-[22px] block text-[14.5px] font-medium">Panel tili</span>
      <div className="flex flex-wrap items-center gap-[10px]"><span className="rounded-[11px] border border-[#0060FF] bg-[#eef4ff] px-[16px] py-[10px] text-[15px] font-semibold text-[#0060FF]">O&apos;zbekcha (lotin)</span><span className="flex items-center gap-2 rounded-[11px] border border-[#e3e8f2] px-[16px] py-[10px] text-[15px] text-muted">Русский {soon}</span></div>
    </>
  );
  const logoTile = (size: string) => (
    <label className={cn("relative grid shrink-0 cursor-pointer place-items-center rounded-[18px] bg-[#eef4ff] text-[#0060FF]", size)}>
      {form.logo ? <img src={form.logo} alt="Klinika logotipi" className="size-full rounded-[18px] object-contain p-2" /> : <Tooth className="size-[52%]" strokeWidth={1.7} />}
      <span className="absolute -bottom-[4px] -right-[4px] grid size-[34px] place-items-center rounded-full border border-[#e3e8f2] bg-white text-[#0060FF] shadow"><Pencil className="size-[16px]" /></span>
      <input type="file" accept="image/*" aria-label="Logotip yuklash" className="sr-only" onChange={(event) => picture(event.target.files?.[0], (logo) => change({ logo }))} />
    </label>
  );
  const nameField = <Field label="Klinika nomi" must><input value={form.name} onChange={(event) => change({ name: event.target.value })} className={input} /></Field>;
  const kindField = (
    <Field label="Klinika turi">
      <span className="relative block"><Tooth className="pointer-events-none absolute left-[14px] top-[13px] size-[20px] text-[#0060FF]" /><select value={doctor.kind} onChange={(event) => own({ kind: event.target.value })} className={cn(input, "appearance-none pl-[46px] pr-9")}>{[...new Set([doctor.kind, ...KINDS])].map((one) => <option key={one}>{one}</option>)}</select><span aria-hidden className="pointer-events-none absolute right-[16px] top-[17px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" /></span>
    </Field>
  );
  const phoneInput = <Field label="Telefon raqami" must><span className="relative block"><Phone className="pointer-events-none absolute left-[14px] top-[13px] size-[20px]" strokeWidth={1.8} /><input {...phoneField(form.phone, (phone) => change({ phone }))} className={cn(input, "pl-[46px]")} /></span></Field>;
  const addressInput = <Field label="Manzil"><span className="relative block"><MapPin className="pointer-events-none absolute left-[14px] top-[13px] size-[20px]" strokeWidth={1.8} /><input value={form.address} onChange={(event) => change({ address: event.target.value })} placeholder="Masalan: Toshkent, Yunusobod tumani, 12-uy" className={cn(input, "pl-[46px]")} /></span></Field>;
  const aboutInput = (
    <Field label="Qisqacha tavsif" hint="· saytning bosh qismida chiqadi">
      <span className="relative block"><textarea rows={3} value={form.about} onChange={(event) => change({ about: event.target.value.slice(0, 200) })} className={cn(input, "h-auto resize-y py-3 pb-7")} /><span className="pointer-events-none absolute bottom-[10px] right-[14px] text-[13px] text-[#4a5272]">{form.about.length} / 200</span></span>
    </Field>
  );

  // ---- Shifokor profili ----
  const shown = doctor.doctor.trim() ? `Dr. ${doctor.doctor.trim().replace(/^dr\.?\s*/i, "")}` : "Shifokor";
  const [skill, setSkill] = useState<string | null>(null);
  const addSkill = () => {
    const text = (skill ?? "").trim();
    if (text && !doctor.skills.some((one) => one.toLowerCase() === text.toLowerCase())) own({ skills: [...doctor.skills, text.slice(0, 40)] });
    setSkill(null);
  };
  const photo = (size: string) => (
    <label className={cn("relative block shrink-0 cursor-pointer", size)}>
      <span className="grid size-full place-items-center overflow-hidden rounded-[16px] bg-[#eef4ff]">{doctor.photo ? <img src={doctor.photo} alt={shown} className="size-full object-cover" /> : <User className="size-[46%] text-[#0060FF]" strokeWidth={1.4} />}</span>
      <span className="absolute -bottom-[8px] -right-[8px] grid size-[42px] place-items-center rounded-full border-[3px] border-white bg-[#eef4ff] text-[#0060FF] shadow-[0_4px_12px_rgba(20,40,90,.15)]"><Camera className="size-[19px]" /></span>
      <input type="file" accept="image/*" aria-label="Shifokor rasmini yuklash" className="sr-only" onChange={(event) => picture(event.target.files?.[0], (next) => own({ photo: next }))} />
    </label>
  );
  const badges = (
    <div className="flex flex-wrap gap-[8px]">
      <span className="inline-flex h-[34px] items-center gap-[6px] rounded-[10px] bg-[#e8f1ff] px-[12px] text-[14.5px] font-semibold text-[#0060FF]"><Tooth className="size-[18px]" />{doctor.job || "Shifokor"}</span>
      {doctor.position ? <span className="inline-flex h-[34px] items-center gap-[6px] rounded-[10px] bg-[#f4f6fa] px-[12px] text-[14.5px] font-medium"><Crown className="size-[17px] text-[#f0a400]" />{doctor.position}</span> : null}
    </div>
  );
  const iconInput = (Icon: Glyph, node: React.ReactNode) => <span className="relative block"><Icon className="pointer-events-none absolute left-[14px] top-[13px] z-10 size-[20px] text-[#2c3350]" strokeWidth={1.8} />{node}</span>;
  const selectBox = (value: string, set: (value: string) => void, list: string[], label: string) => (
    <><select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className={cn(input, "appearance-none pl-[46px] pr-9")}>{[...new Set([value, ...list].filter(Boolean))].map((one) => <option key={one}>{one}</option>)}</select><span aria-hidden className="pointer-events-none absolute right-[16px] top-[17px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" /></>
  );
  const doctorFields = (
    <div className="grid gap-[14px] md:grid-cols-2 md:gap-x-[24px]">
      <Field label="F.I.Sh." must>{iconInput(User, <input value={doctor.doctor} onChange={(event) => own({ doctor: event.target.value })} placeholder="Masalan: Shahobiddin Aliyev" className={cn(input, "pl-[46px]")} />)}</Field>
      <Field label="Lavozim">{iconInput(Crown, selectBox(doctor.position, (position) => own({ position }), POSITIONS, "Lavozim"))}</Field>
      <Field label="Mutaxassislik" must>{iconInput(Tooth, selectBox(doctor.job, (job) => own({ job }), SPECIALTIES, "Mutaxassislik"))}</Field>
      <Field label="Ish tajribasi">{iconInput(BriefcaseBusiness, <span className="relative block"><input inputMode="numeric" value={doctor.years} onChange={(event) => own({ years: event.target.value.replace(/\D/g, "").slice(0, 2) })} placeholder="0" className={cn(input, "pl-[46px] pr-[52px]")} /><span className="pointer-events-none absolute right-[16px] top-[12px] text-[15px] text-[#4a5272]">yil</span></span>)}</Field>
      <Field label="Telefon raqami" must>{iconInput(Phone, <input {...phoneField(doctor.phone, (next) => own({ phone: next }))} className={cn(input, "pl-[46px]")} />)}</Field>
      <Field label="Email" hint="(ixtiyoriy)">{iconInput(Mail, <input type="email" value={doctor.email} onChange={(event) => own({ email: event.target.value })} placeholder="ism@klinika.uz" className={cn(input, "pl-[46px]")} />)}</Field>
      <Field label="Qisqacha biografiya" className="md:col-span-2">
        <span className="relative block"><textarea rows={3} value={doctor.bio} onChange={(event) => own({ bio: event.target.value.slice(0, 300) })} placeholder="Qaysi davolashlar bo'yicha mutaxassis, qayerda o'qigan" className={cn(input, "h-auto resize-y py-3 pb-7")} /><span className="pointer-events-none absolute bottom-[10px] right-[14px] text-[13px] text-[#4a5272]">{doctor.bio.length} / 300</span></span>
      </Field>
    </div>
  );
  const line = (label: string, must: boolean, Icon: Glyph, node: React.ReactNode, last?: boolean) => (
    <label className={cn("flex min-h-[50px] items-center gap-[10px] text-[15px]", !last && "border-b border-[#f0f2f7]")}>
      <span className="w-[38%] shrink-0 text-[#2c3350]">{label}{must ? <span className="text-[#e11d2e]"> *</span> : null}</span>
      <Icon className="size-[19px] shrink-0 text-[#2c3350]" strokeWidth={1.8} />
      <span className="relative min-w-0 flex-1">{node}</span>
    </label>
  );
  const bare = "h-[44px] w-full min-w-0 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-[#9aa1b5] focus:text-[#0060FF]";
  const bareSelect = (value: string, set: (value: string) => void, list: string[], label: string) => <><select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className={cn(bare, "appearance-none pr-6")}>{[...new Set([value, ...list].filter(Boolean))].map((one) => <option key={one}>{one}</option>)}</select><ChevronRight aria-hidden className="pointer-events-none absolute right-0 top-[12px] size-[19px]" /></>;
  const doctorLines = (
    <div>
      {line("F.I.Sh.", true, User, <input aria-label="F.I.Sh." value={doctor.doctor} onChange={(event) => own({ doctor: event.target.value })} placeholder="Ism familiya" className={bare} />)}
      {line("Lavozim", false, Crown, bareSelect(doctor.position, (position) => own({ position }), POSITIONS, "Lavozim"))}
      {line("Mutaxassislik", true, Tooth, bareSelect(doctor.job, (job) => own({ job }), SPECIALTIES, "Mutaxassislik"))}
      {line("Ish tajribasi", false, BriefcaseBusiness, <span className="flex items-center"><input aria-label="Ish tajribasi" inputMode="numeric" value={doctor.years} onChange={(event) => own({ years: event.target.value.replace(/\D/g, "").slice(0, 2) })} placeholder="0" className={cn(bare, "w-[44px] flex-none")} /><span className="text-[15px] font-medium">yil</span></span>)}
      {line("Telefon raqami", true, Phone, <input aria-label="Telefon raqami" {...phoneField(doctor.phone, (next) => own({ phone: next }))} className={bare} />)}
      {line("Email", false, Mail, <input aria-label="Email" type="email" value={doctor.email} onChange={(event) => own({ email: event.target.value })} placeholder="ixtiyoriy" className={bare} />, true)}
    </div>
  );
  const bioBox = <span className="relative block"><textarea aria-label="Qisqacha biografiya" rows={4} value={doctor.bio} onChange={(event) => own({ bio: event.target.value.slice(0, 300) })} placeholder="Qaysi davolashlar bo'yicha mutaxassis" className={cn(input, "h-auto resize-y py-3 pb-7")} /><span className="pointer-events-none absolute bottom-[10px] right-[14px] text-[13px] text-[#4a5272]">{doctor.bio.length} / 300</span></span>;
  const skillChips = (
    <div className="flex flex-wrap gap-[10px]">
      {doctor.skills.map((one) => <span key={one} className="inline-flex h-[42px] items-center gap-[8px] rounded-[11px] border border-[#e3e8f2] bg-white pl-[14px] pr-[6px] text-[15px] font-medium">{one}<button type="button" aria-label={`${one}: olib tashlash`} onClick={() => own({ skills: doctor.skills.filter((item) => item !== one) })} className="grid size-[30px] place-items-center rounded-full hover:bg-[#fff3f5] hover:text-[#d61f3a]"><X className="size-[17px]" /></button></span>)}
      {skill === null ? <button type="button" onClick={() => setSkill("")} className="inline-flex h-[42px] items-center gap-[6px] rounded-[11px] border border-[#cfe0ff] bg-[#f1f6ff] px-[16px] text-[15px] font-semibold text-[#0060FF]"><Plus className="size-[19px]" />Qo&apos;shish</button> : (
        <span className="inline-flex h-[42px] items-center gap-[6px] rounded-[11px] border border-[#0060FF] bg-white pl-[12px] pr-[5px]">
          <input autoFocus value={skill} onChange={(event) => setSkill(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addSkill(); } if (event.key === "Escape") setSkill(null); }} placeholder="Masalan: Ortodontiya" aria-label="Yangi yo'nalish" className="w-[170px] text-[15px] outline-none" />
          <button type="button" aria-label="Qo'shish" onClick={addSkill} className="grid size-[32px] place-items-center rounded-[8px] bg-[#0060FF] text-white"><Check className="size-[17px]" /></button>
        </span>
      )}
    </div>
  );
  const doctorDays = (
    <ul>
      {DAYS.map((name, index) => {
        const pair = book.week[index];
        const on = Boolean(pair[0]);
        return (
          <li key={name} className="flex min-h-[46px] items-center gap-[14px] py-[3px]">
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-[14px] text-[16px] font-medium">
              <input type="checkbox" checked={on} onChange={(event) => rule({ set: true, week: book.week.map((one, at) => (at === index ? (event.target.checked ? ["09:00", "18:00"] : ["", ""]) : one)) })} className="peer sr-only" />
              <span className={cn("grid size-[26px] shrink-0 place-items-center rounded-[7px] peer-focus-visible:ring-2 peer-focus-visible:ring-[#0060FF]/40", on ? "bg-[#0060FF] text-white" : "bg-[#e9edf5]")}>{on ? <Check className="size-[17px]" strokeWidth={3} /> : null}</span>
              <span className={on ? "" : "text-[#3a4160]"}>{name}</span>
            </label>
            {on ? <Times day={name} pair={pair} set={(next) => rule({ set: true, week: book.week.map((one, at) => (at === index ? next : one)) })} /> : <span className={cn(box, "w-[132px] justify-start border-transparent bg-[#f4f6fa] px-[14px] text-[#4a5272]")}>Dam olish kuni</span>}
          </li>
        );
      })}
    </ul>
  );
  const profileToggles = (
    <ul>
      {([[CalendarDays, "Online qabulga ruxsat berish", book.on, (on: boolean) => rule({ on })], [UserCheck, "Meni bemorlarga ko'rsatish", doctor.showDoctor, (on: boolean) => own({ showDoctor: on })], [Star, "Asosiy shifokor sifatida belgilash", doctor.mainDoctor, (on: boolean) => own({ mainDoctor: on })]] as const).map(([Icon, text, on, set]) => (
        <li key={text} className="flex min-h-[50px] items-center gap-[14px] text-[15.5px]"><Icon className="size-[22px] shrink-0 text-[#2c3350]" strokeWidth={1.8} /><span className="min-w-0 flex-1">{text}</span><Toggle on={on} set={set} name={text} /></li>
      ))}
    </ul>
  );
  const buttons = (className?: string) => (
    <div className={cn("flex justify-end gap-[14px]", className)}>
      {dirty ? <span className="mr-auto self-center text-[14px] text-[#4a5272] max-md:hidden">Saqlanmagan o&apos;zgarishlar bor</span> : null}
      <button type="button" onClick={reset} disabled={!dirty} className={cn(softBtn, "h-[54px] px-[40px] text-[16.5px] max-md:h-[52px] max-md:flex-1 max-md:px-4")}>Bekor qilish</button>
      <button type="button" onClick={save} className={cn(mainBtn, "h-[54px] px-[40px] text-[16.5px] max-md:h-[52px] max-md:flex-1 max-md:px-4")}><Check className="size-[21px]" /> Saqlash</button>
    </div>
  );
  const problem = error ? <p role="alert" className="mt-[12px] text-right text-[14.5px] font-medium text-[#d61f3a] max-md:text-left">{error}</p> : null;

  const settingsNav = (
    <Card className="self-start p-[12px] lg:sticky lg:top-[88px] max-lg:overflow-x-auto">
      <nav aria-label="Sozlamalar bo'limlari" className="flex gap-[6px] lg:flex-col">
        {MENU.map(([key, text, Icon]) => <button key={key} type="button" aria-current={part === key ? "true" : undefined} onClick={() => go(key)} className={cn("flex h-[54px] shrink-0 items-center gap-[16px] whitespace-nowrap rounded-[12px] px-[16px] text-left text-[16px] font-medium max-lg:h-[44px] max-lg:px-[12px] max-lg:text-[14.5px]", part === key ? "bg-[#eaf2ff] text-[#0060FF]" : "hover:bg-[#f4f7fc]")}><Icon className="size-[23px] shrink-0" strokeWidth={1.8} />{text}</button>)}
      </nav>
    </Card>
  );
  const card = (key: string, Icon: LucideIcon, title: string, body: React.ReactNode, className?: string) => (
    <section ref={(node) => { anchors.current[key] = node; }} className={cn("rounded-[16px] border bg-white p-[18px] shadow-[0_4px_20px_rgba(20,40,90,.05)]", part === key ? "border-[#0060FF]" : "border-[#eef1f7]", className)}>
      <CardHead icon={Icon} title={title} />{body}
    </section>
  );

  const desktop = part === "shifokor" ? (
    <div className="grid gap-[16px] lg:grid-cols-[minmax(230px,260px)_minmax(0,1fr)]">
      <div className="self-start lg:sticky lg:top-[88px]">
        <h1 className="mb-[12px] flex items-center gap-[12px] px-[6px] text-[25px] font-bold tracking-[-0.03em]"><Settings className="size-[30px] text-[#0060FF]" strokeWidth={1.7} />Sozlamalar</h1>
        {settingsNav}
      </div>
      <div className="min-w-0">
        <header className="mb-[14px] flex items-center gap-[16px]"><User className="size-[42px] text-[#0060FF]" strokeWidth={1.6} /><div><h2 className="text-[27px] font-bold leading-[1.15] tracking-[-0.035em]">Shifokor profili</h2><p className="text-[15.5px] text-[#4a5272]">Shifokor haqidagi ma&apos;lumotlar va ish sozlamalari</p></div></header>
        <div className="grid gap-[16px] 2xl:grid-cols-[minmax(0,1.45fr)_minmax(340px,1fr)] xl:max-2xl:grid-cols-[minmax(0,1.3fr)_minmax(330px,1fr)]">
          <Card className="p-[20px]">
            <div className="mb-[22px] flex items-center gap-[24px]">
              {photo("size-[150px]")}
              <div className="min-w-0"><h3 className="text-[26px] font-bold leading-[1.2] tracking-[-0.03em]">{shown}</h3><div className="mt-[10px]">{badges}</div>{doctor.skills.length ? <p className="mt-[12px] text-[15.5px] text-[#2c3350]">{doctor.skills.slice(0, 3).join(", ")}</p> : null}</div>
            </div>
            {doctorFields}
          </Card>
          <div className="grid content-start gap-[16px]">
            {card("ish", CalendarDays, "Ish vaqti", <>{doctorDays}<p className="mt-[6px] text-[13px] text-muted">Saytdagi qabul vaqtlari shu jadvalga qarab chiqadi.</p></>)}
            {card("profil", Settings, "Profil sozlamalari", profileToggles)}
          </div>
        </div>
        {card("yonalish", Layers, "Mutaxassislik yo'nalishlari", skillChips, "mt-[16px]")}
        {problem}
        {buttons("mt-[16px] py-[6px]")}
      </div>
    </div>
  ) : (
    <>
      <header className="flex items-center gap-4"><Settings className="size-[46px] shrink-0 text-[#0060FF]" strokeWidth={1.6} /><div><h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em]">Sozlamalar</h1><p className="text-[15.5px] text-[#4a5272]">Klinika va tizim sozlamalarini boshqaring</p></div></header>
      <div className="mt-[18px] grid gap-[16px] lg:grid-cols-[minmax(240px,290px)_minmax(0,1fr)]">
        {settingsNav}
        <div className="min-w-0">
          <Card className="p-[22px]">
            {part === "korinish" ? <><Head icon={Palette} title="Ko'rinish va til" sub="Saytingizning asosiy rangi va panel tili" /><div className="mt-[22px]">{look}</div></> : (
              <>
                <Head icon={Building2} title="Klinika ma'lumotlari" sub="Klinikangiz haqidagi asosiy ma'lumotlar" />
                <div className="mt-[20px] grid gap-[18px] md:grid-cols-[124px_1fr]">
                  {logoTile("size-[124px]")}
                  <div className="grid gap-[16px] md:grid-cols-2">{nameField}{kindField}{phoneInput}{addressInput}</div>
                </div>
                <div className="mt-[16px]">{aboutInput}</div>
              </>
            )}
          </Card>
          <div className="mt-[16px] grid gap-[16px] 2xl:grid-cols-[1fr_1fr_0.85fr] lg:max-2xl:grid-cols-2">
            {card("ish", CalendarDays, "Ish vaqti", workDays)}
            {card("qabul", CalendarDays, "Qabul sozlamalari", bookRows)}
            {card("xabar", Bell, "Bildirishnomalar", alertRows, "lg:max-2xl:col-span-2")}
          </div>
          {problem}
          {buttons("mt-[16px] py-[6px]")}
        </div>
      </div>
    </>
  );

  // ---- Telefon: bo'limlar ro'yxati, har biri alohida ekranda ----
  const [fold, setFold] = useState<string | null>(null);
  const folding = (key: string, Icon: LucideIcon, title: string, sub: string, body: React.ReactNode) => (
    <section className="rounded-[16px] border border-[#eef1f7] bg-white shadow-[0_2px_12px_rgba(20,40,90,.05)]">
      <button type="button" aria-expanded={fold === key} onClick={() => setFold(fold === key ? null : key)} className="flex min-h-[64px] w-full items-center gap-[14px] px-[16px] text-left">
        <Icon className="size-[24px] shrink-0 text-[#0060FF]" strokeWidth={1.8} /><span className="min-w-0 flex-1"><b className="block text-[16px] font-semibold">{title}</b><span className="block truncate text-[14px] text-[#4a5272]">{sub}</span></span><ChevronDown className={cn("size-[21px] shrink-0 transition-transform", fold === key && "rotate-180")} />
      </button>
      {fold === key ? <div className="border-t border-[#f0f2f7] px-[16px] pb-[12px] pt-[4px]">{body}</div> : null}
    </section>
  );
  const phoneBody: Record<Part, React.ReactNode> = {
    klinika: (
      <div className="space-y-[12px]">
        <Card className="space-y-[14px] p-[16px]">
          <div className="flex gap-[14px]">{logoTile("size-[92px]")}<div className="min-w-0 flex-1 space-y-[12px]">{nameField}</div></div>
          {kindField}{phoneInput}{addressInput}{aboutInput}
        </Card>
        {folding("ish", CalendarDays, "Ish vaqti", weekText(book.week), workDays)}
        {folding("qabul", CalendarDays, "Qabul sozlamalari", `Uchrashuv davomiyligi: ${longTime(doctor.minutes)}`, bookRows)}
        {folding("xabar", Bell, "Bildirishnomalar", "Ovozli signal, brauzer, Telegram, SMS", alertRows)}
      </div>
    ),
    shifokor: (
      <div className="space-y-[12px]">
        <div className="flex items-center gap-[16px] px-[2px]">
          {photo("size-[118px]")}
          <div className="min-w-0"><h3 className="text-[21px] font-bold leading-[1.2] tracking-[-0.03em]">{shown}</h3><div className="mt-[8px]">{badges}</div>{doctor.skills.length ? <p className="mt-[8px] text-[14px] text-[#2c3350]">{doctor.skills.slice(0, 3).join(", ")}</p> : null}</div>
        </div>
        <Card className="p-[16px] pb-[6px]"><h3 className="mb-[4px] flex items-center gap-[10px] text-[17px] font-bold"><User className="size-[22px] text-[#0060FF]" />Asosiy ma&apos;lumotlar</h3>{doctorLines}</Card>
        <Card className="p-[16px]"><h3 className="mb-[12px] flex items-center gap-[10px] text-[17px] font-bold"><FileText className="size-[22px] text-[#0060FF]" />Qisqacha biografiya</h3>{bioBox}</Card>
        <Card className="p-[16px]"><h3 className="mb-[8px] flex items-center gap-[10px] text-[17px] font-bold"><CalendarDays className="size-[22px] text-[#0060FF]" />Ish vaqti</h3>{doctorDays}</Card>
        <Card className="p-[16px]"><h3 className="mb-[4px] flex items-center gap-[10px] text-[17px] font-bold"><Settings className="size-[22px] text-[#0060FF]" />Profil sozlamalari</h3>{profileToggles}</Card>
        <Card className="p-[16px]"><h3 className="mb-[12px] flex items-center gap-[10px] text-[17px] font-bold"><Layers className="size-[22px] text-[#0060FF]" />Mutaxassislik yo&apos;nalishlari</h3>{skillChips}</Card>
      </div>
    ),
    ish: <Card className="p-[16px]">{workDays}</Card>,
    qabul: <Card className="p-[16px]">{bookRows}</Card>,
    xabar: <Card className="p-[16px]">{alertRows}</Card>,
    korinish: <Card className="p-[16px]">{look}</Card>,
  };

  return (
    <>
      <div className="max-md:hidden">{desktop}</div>
      <div className="md:hidden">
        <header className="flex items-center gap-[14px]"><Settings className="size-[40px] shrink-0 text-[#0060FF]" strokeWidth={1.6} /><div><h1 className="text-[25px] font-bold leading-[1.15] tracking-[-0.035em]">Sozlamalar</h1><p className="text-[14.5px] text-[#4a5272]">Klinika va tizim sozlamalarini boshqaring</p></div></header>
        <nav aria-label="Sozlamalar bo'limlari" className="mt-[16px] space-y-[10px]">
          {MENU.map(([key, text, Icon, sub]) => (
            <button key={key} type="button" onClick={() => openScreen(key)} className="flex min-h-[74px] w-full items-center gap-[16px] rounded-[16px] border border-[#eef1f7] bg-white px-[16px] text-left shadow-[0_2px_12px_rgba(20,40,90,.05)] active:bg-[#f2f6ff]">
              <Icon className="size-[28px] shrink-0 text-[#2c3350]" strokeWidth={1.7} /><span className="min-w-0 flex-1"><b className="block text-[16.5px] font-semibold">{text}</b><span className="block text-[13.5px] leading-[1.35] text-[#4a5272]">{sub}</span></span><ChevronRight className="size-[22px] shrink-0" />
            </button>
          ))}
        </nav>
        {dirty ? <p className="mt-[12px] text-center text-[13.5px] text-[#4a5272]">Saqlanmagan o&apos;zgarishlar bor</p> : null}
      </div>
      {screen ? (
        <PhoneScreen title={MENU.find(([key]) => key === screen)?.[1] ?? "Sozlamalar"} back={closeScreen} foot={<>{problem}{buttons(problem ? "mt-[8px]" : "")}</>}>
          {phoneBody[screen]}
        </PhoneScreen>
      ) : null}
    </>
  );
}
