"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Bell, Building2, CalendarDays, Check, Clock, Coffee, Mail, MapPin, MessageSquareText, Palette, Pencil, Phone, Send, Settings, User, Volume2, type LucideIcon } from "lucide-react";
import { Avatar, Card, Field, Toggle, Tooth, input, mainBtn, softBtn, useClinicData, type Glyph } from "./clinic-kit";
import { useTouch } from "./food-kit";
import { useApp } from "@/lib/data/store";
import { alertStore } from "@/lib/device";
import { shrinkImage } from "@/lib/image";
import { useSite } from "@/lib/own";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { bookingOf, weekText, type Booking } from "@/lib/booking";
import { cn } from "@/lib/cn";
import { KINDS, type ClinicSettings } from "@/lib/clinic";
import { longTime } from "@/lib/salon";

const MENU = [["klinika", "Klinika ma'lumotlari", Building2], ["shifokor", "Shifokor (profil)", User], ["ish", "Ish vaqti", Clock], ["qabul", "Qabul sozlamalari", CalendarDays], ["xabar", "Bildirishnomalar", Bell], ["korinish", "Ko'rinish va til", Palette]] as const;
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
  const go = (key: Part) => {
    setPart(key);
    router.replace(`/kabinet/sozlamalar?bolim=${key}`, { scroll: false });
    if (["ish", "qabul", "xabar"].includes(key)) requestAnimationFrame(() => anchors.current[key]?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const reset = () => { setForm(start()); setDoctor(data.settings); setBook(bookingOf(style, site.hours)); setDirty(false); setError(""); };
  const save = () => {
    const name = form.name.trim();
    if (!name) { setError("Klinika nomini yozing"); go("klinika"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); go("klinika"); return; }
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
    data.setSettings(doctor);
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

  const top = part === "shifokor" ? (
    <>
      <Head icon={User} title="Shifokor (profil)" sub="Panel tepasida va qabul yozuvlarida ko'rinadi" />
      <div className="mt-[22px] flex gap-[22px] max-sm:flex-col">
        <label className="relative grid size-[128px] shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-[#eef4ff]">
          <Avatar name={doctor.doctor || "Shifokor"} size={128} photo={doctor.photo} />
          <span className="absolute bottom-[6px] right-[6px] grid size-[34px] place-items-center rounded-full border border-[#e3e8f2] bg-white text-[#0060FF] shadow"><Pencil className="size-[16px]" /></span>
          <input type="file" accept="image/*" className="sr-only" onChange={(event) => picture(event.target.files?.[0], (photo) => own({ photo }))} />
        </label>
        <div className="grid flex-1 gap-[16px] md:grid-cols-2">
          <Field label="F.I.Sh." must><input value={doctor.doctor} onChange={(event) => own({ doctor: event.target.value })} placeholder="Masalan: Dr. Shahobiddin" className={input} /></Field>
          <Field label="Mutaxassislik"><input value={doctor.job} onChange={(event) => own({ job: event.target.value })} placeholder="Masalan: Stomatolog" className={input} /></Field>
          {doctor.photo ? <button type="button" onClick={() => own({ photo: "" })} className="justify-self-start text-[14px] font-medium text-[#d61f3a]">Rasmni olib tashlash</button> : null}
        </div>
      </div>
    </>
  ) : part === "korinish" ? (
    <>
      <Head icon={Palette} title="Ko'rinish va til" sub="Saytingizning asosiy rangi va panel tili" />
      <div className="mt-[22px]">
        <span className="mb-[10px] block text-[14.5px] font-medium">Saytning asosiy rangi</span>
        <div className="flex flex-wrap gap-[12px]">{COLORS.map((color) => <button key={color} type="button" aria-label={color} aria-pressed={form.color.toLowerCase() === color.toLowerCase()} onClick={() => change({ color })} className={cn("grid size-[44px] place-items-center rounded-full ring-offset-2", form.color.toLowerCase() === color.toLowerCase() && "ring-2 ring-[#0060FF]")} style={{ background: color }}>{form.color.toLowerCase() === color.toLowerCase() ? <Check className="size-[20px] text-white" /> : null}</button>)}</div>
        <span className="mb-[10px] mt-[22px] block text-[14.5px] font-medium">Panel tili</span>
        <div className="flex flex-wrap items-center gap-[10px]"><span className="rounded-[11px] border border-[#0060FF] bg-[#eef4ff] px-[16px] py-[10px] text-[15px] font-semibold text-[#0060FF]">O&apos;zbekcha (lotin)</span><span className="flex items-center gap-2 rounded-[11px] border border-[#e3e8f2] px-[16px] py-[10px] text-[15px] text-muted">Русский {soon}</span></div>
      </div>
    </>
  ) : (
    <>
      <Head icon={Building2} title="Klinika ma'lumotlari" sub="Klinikangiz haqidagi asosiy ma'lumotlar" />
      <div className="mt-[20px] grid gap-[18px] md:grid-cols-[124px_1fr]">
        <label className="relative grid size-[124px] cursor-pointer place-items-center overflow-hidden rounded-[18px] bg-[#eef4ff] text-[#0060FF] max-md:size-[100px]">
          {form.logo ? <img src={form.logo} alt="Klinika logotipi" className="size-full object-contain p-2" /> : <Tooth className="size-[58px]" strokeWidth={1.7} />}
          <span className="absolute bottom-[8px] right-[8px] grid size-[34px] place-items-center rounded-full border border-[#e3e8f2] bg-white shadow"><Pencil className="size-[16px]" /></span>
          <input type="file" accept="image/*" aria-label="Logotip yuklash" className="sr-only" onChange={(event) => picture(event.target.files?.[0], (logo) => change({ logo }))} />
        </label>
        <div className="grid gap-[16px] md:grid-cols-2">
          <Field label="Klinika nomi" must><input value={form.name} onChange={(event) => change({ name: event.target.value })} className={input} /></Field>
          <Field label="Klinika turi">
            <span className="relative block"><Tooth className="pointer-events-none absolute left-[14px] top-[13px] size-[20px] text-[#0060FF]" /><select value={doctor.kind} onChange={(event) => own({ kind: event.target.value })} className={cn(input, "appearance-none pl-[46px] pr-9")}>{[...new Set([doctor.kind, ...KINDS])].map((one) => <option key={one}>{one}</option>)}</select><span aria-hidden className="pointer-events-none absolute right-[16px] top-[17px] size-[8px] rotate-45 border-b-2 border-r-2 border-ink" /></span>
          </Field>
          <Field label="Telefon raqami" must><span className="relative block"><Phone className="pointer-events-none absolute left-[14px] top-[13px] size-[20px]" strokeWidth={1.8} /><input {...phoneField(form.phone, (phone) => change({ phone }))} className={cn(input, "pl-[46px]")} /></span></Field>
          <Field label="Manzil"><span className="relative block"><MapPin className="pointer-events-none absolute left-[14px] top-[13px] size-[20px]" strokeWidth={1.8} /><input value={form.address} onChange={(event) => change({ address: event.target.value })} placeholder="Masalan: Toshkent, Yunusobod tumani, 12-uy" className={cn(input, "pl-[46px]")} /></span></Field>
        </div>
      </div>
      <Field label="Qisqacha tavsif" hint="· saytning bosh qismida chiqadi" className="mt-[16px]">
        <span className="relative block"><textarea rows={3} value={form.about} onChange={(event) => change({ about: event.target.value.slice(0, 200) })} className={cn(input, "h-auto resize-y py-3 pb-7")} /><span className="pointer-events-none absolute bottom-[10px] right-[14px] text-[13px] text-[#4a5272]">{form.about.length} / 200</span></span>
      </Field>
    </>
  );

  return (
    <>
      <header className="flex items-center gap-4"><Settings className="size-[46px] shrink-0 text-[#0060FF] max-md:size-[36px]" strokeWidth={1.6} /><div><h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] max-md:text-[23px]">Sozlamalar</h1><p className="text-[15.5px] text-[#4a5272] max-md:text-[14px]">Klinika va tizim sozlamalarini boshqaring</p></div></header>
      <div className="mt-[18px] grid gap-[16px] lg:grid-cols-[290px_minmax(0,1fr)]">
        <Card className="self-start p-[12px] lg:sticky lg:top-[88px] max-lg:overflow-x-auto">
          <nav aria-label="Sozlamalar bo'limlari" className="flex gap-[6px] lg:flex-col">
            {MENU.map(([key, text, Icon]) => <button key={key} type="button" aria-current={part === key ? "true" : undefined} onClick={() => go(key)} className={cn("flex h-[54px] shrink-0 items-center gap-[16px] whitespace-nowrap rounded-[12px] px-[16px] text-left text-[16px] font-medium max-lg:h-[44px] max-lg:px-[12px] max-lg:text-[14.5px]", part === key ? "bg-[#eaf2ff] text-[#0060FF]" : "hover:bg-[#f4f7fc]")}><Icon className="size-[23px] shrink-0" strokeWidth={1.8} />{text}</button>)}
          </nav>
        </Card>
        <div className="min-w-0">
          <Card className="p-[22px] max-md:p-[16px]">{top}</Card>
          <div className="mt-[16px] grid gap-[16px] 2xl:grid-cols-[1fr_1fr_0.85fr] lg:max-2xl:grid-cols-2">
            <section ref={(node) => { anchors.current.ish = node; }} className={cn("rounded-[16px] border bg-white p-[18px] shadow-[0_4px_20px_rgba(20,40,90,.05)]", part === "ish" ? "border-[#0060FF]" : "border-[#eef1f7]")}>
              <CardHead icon={CalendarDays} title="Ish vaqti" />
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
              <button type="button" onClick={() => setSplit(!split)} className="mt-[6px] text-[14px] font-medium text-[#0060FF]">{split ? "Ish kunlarini birga ko'rsatish" : "Har bir kunni alohida sozlash"}</button>
            </section>
            <section ref={(node) => { anchors.current.qabul = node; }} className={cn("rounded-[16px] border bg-white p-[18px] shadow-[0_4px_20px_rgba(20,40,90,.05)]", part === "qabul" ? "border-[#0060FF]" : "border-[#eef1f7]")}>
              <CardHead icon={CalendarDays} title="Qabul sozlamalari" />
              <Row><span className="min-w-0 flex-1">Uchrashuv davomiyligi (standart)</span><Small label="Uchrashuv davomiyligi" value={String(doctor.minutes)} set={(value) => own({ minutes: Number(value) })} options={[15, 20, 30, 40, 45, 60, 90].map((one) => [String(one), longTime(one)])} /></Row>
              <Row><span className="min-w-0 flex-1">Qabul oralig&apos;i<span className="block text-[12.5px] text-muted">saytda vaqtlar shu qadam bilan chiqadi</span></span><Small label="Qabul oralig'i" value={String(book.step)} set={(value) => rule({ step: Number(value) })} options={[10, 15, 20, 30, 60].map((one) => [String(one), longTime(one)])} /></Row>
              <Row><span className="min-w-0 flex-1">Oldindan yozilish</span><Small label="Oldindan yozilish muddati" value={String(book.ahead)} set={(value) => rule({ ahead: Number(value) })} options={[7, 14, 30, 60, 90].map((one) => [String(one), `${one} kun`])} /></Row>
              <Row last><span className="min-w-0 flex-1">Online yozuvni yoqish</span><Toggle on={book.on} set={(on) => rule({ on })} name="Online yozuvni yoqish" /></Row>
            </section>
            <section ref={(node) => { anchors.current.xabar = node; }} className={cn("rounded-[16px] border bg-white p-[18px] shadow-[0_4px_20px_rgba(20,40,90,.05)] lg:max-2xl:col-span-2", part === "xabar" ? "border-[#0060FF]" : "border-[#eef1f7]")}>
              <CardHead icon={Bell} title="Bildirishnomalar" />
              <Row>{icon(Volume2)}<span className="min-w-0 flex-1">Ovozli signal<span className="block text-[12.5px] text-muted">shu qurilmada, yangi yozilishda</span></span><Toggle on={alerts.sound} set={(sound) => alertStore.write({ ...alerts, sound })} name="Ovozli signal" /></Row>
              <Row>{icon(Bell)}<span className="min-w-0 flex-1">Brauzer xabari</span><Toggle on={alerts.browser} set={browser} name="Brauzer xabari" /></Row>
              <Row>{icon(Send)}<span className="min-w-0 flex-1">Telegram</span>{soon}<Toggle on={false} set={() => undefined} name="Telegram" disabled /></Row>
              <Row>{icon(Mail)}<span className="min-w-0 flex-1">Email</span>{soon}<Toggle on={false} set={() => undefined} name="Email" disabled /></Row>
              <Row last>{icon(MessageSquareText)}<span className="min-w-0 flex-1">SMS</span>{soon}<Toggle on={false} set={() => undefined} name="SMS" disabled /></Row>
            </section>
          </div>
          {error ? <p role="alert" className="mt-[14px] text-right text-[14.5px] font-medium text-[#d61f3a]">{error}</p> : null}
          <div className="mt-[16px] flex justify-end gap-[14px] py-[6px] max-md:sticky max-md:bottom-[72px] max-md:z-10 max-md:bg-[#f6f8fc]/95 max-md:backdrop-blur">
            {dirty ? <span className="mr-auto self-center text-[14px] text-[#4a5272] max-md:hidden">Saqlanmagan o&apos;zgarishlar bor</span> : null}
            <button type="button" onClick={reset} disabled={!dirty} className={cn(softBtn, "h-[54px] px-[40px] text-[16.5px] max-md:flex-1 max-md:px-4")}>Bekor qilish</button>
            <button type="button" onClick={save} className={cn(mainBtn, "h-[54px] px-[40px] text-[16.5px] max-md:flex-1 max-md:px-4")}><Check className="size-[21px]" /> Saqlash</button>
          </div>
        </div>
      </div>
    </>
  );
}
