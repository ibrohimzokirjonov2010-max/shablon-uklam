"use client";

import { createContext, isValidElement, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Bell, CalendarDays, ChevronDown, ChevronRight, Globe, House, Layers, MoreHorizontal, Plus, Search, Settings, Sparkles, Stethoscope, User, UserPlus, Users, X, type LucideIcon } from "lucide-react";
import { Logo } from "./logo";
import { useApp } from "@/lib/data/store";
import { money } from "@/lib/format";
import { useSite } from "@/lib/own";
import { useShopId } from "@/lib/sample-mode";
import { cn } from "@/lib/cn";
import { BLANK, clinicOf, clinicStore, setClinicSample, stateOf, type ClinicSettings, type PatientNote, type Task } from "@/lib/clinic";
import { useClients, useSalonData, type Visit } from "@/lib/salon";

/** True when the open site is a clinic: the cabinet then becomes the doctor's panel. */
export function useClinic() {
  const { own, sites, activeSiteId } = useApp();
  return own && sites.find((site) => site.id === activeSiteId)?.niche === "klinika";
}

/** Visits, patients and the doctor's own notes, all in one place. */
/** Prices and takings in the site's own currency (so'm or $). */
export function useMoney() {
  const { style } = useApp();
  return (value: number) => money(value, style.currency);
}

export function useClinicData() {
  const data = useSalonData();
  const { activeSiteId } = useApp();
  const shop = useShopId();
  const all = clinicStore.use();
  const clinic = useMemo(() => clinicOf(all, shop), [all, shop]);
  // Sozlamalar namuna yoqilganda ham shifokorning o'zinikidan olinadi.
  const settings = useMemo(() => clinicOf(all, activeSiteId).settings, [all, activeSiteId]);
  const people = useClients(data.visits, data.today);
  const patients = useMemo(() => people.rows.map((client) => {
    const card = clinic.patients[client.phone] ?? {};
    return { ...client, card, state: stateOf(client, card, data.today) };
  }).sort((a, b) => (b.list[0]?.made || b.added).localeCompare(a.list[0]?.made || a.added)), [people.rows, clinic.patients, data.today]);
  const notePatient = (phone: string, note: PatientNote, old?: string) => {
    const now = clinicOf(clinicStore.read(), shop);
    const list = Object.fromEntries(Object.entries(now.patients).filter(([key]) => key !== old));
    return clinicStore.write({ ...clinicStore.read(), [shop]: { ...now, patients: { ...list, [phone]: { ...list[phone], ...note } } } });
  };
  const forget = (phone: string) => {
    const now = clinicOf(clinicStore.read(), shop);
    clinicStore.write({ ...clinicStore.read(), [shop]: { ...now, patients: Object.fromEntries(Object.entries(now.patients).filter(([key]) => key !== phone)) } });
  };
  const setSettings = (patch: Partial<ClinicSettings>) => {
    const now = clinicOf(clinicStore.read(), activeSiteId);
    return clinicStore.write({ ...clinicStore.read(), [activeSiteId]: { ...now, settings: { ...now.settings, ...patch } } });
  };
  const setTasks = (tasks: Task[]) => {
    const now = clinicOf(clinicStore.read(), shop);
    return clinicStore.write({ ...clinicStore.read(), [shop]: { ...now, tasks } });
  };
  return { ...data, clinic, settings, patients, savePatient: people.save, removePatient: people.remove, notePatient, forget, setSettings, setTasks };
}
export type ClinicData = ReturnType<typeof useClinicData>;
export type Patient = ClinicData["patients"][number];

// ---- Ko'rinish ----
/** Any icon: Lucide or one of ours. */
export type Glyph = React.ComponentType<{ className?: string; strokeWidth?: number }> | LucideIcon;
/** A tooth drawn like the Lucide icons. */
export function Tooth({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7.2 2.8C4.6 2.8 3 4.9 3 7.4c0 2.1.9 3.5 1.5 5.2.7 1.9.8 4.1 1.4 6 .4 1.4 1 2.6 2 2.6 1.3 0 1.5-1.6 1.9-3.6.3-1.5.8-2.9 2.2-2.9s1.9 1.4 2.2 2.9c.4 2 .6 3.6 1.9 3.6 1 0 1.6-1.2 2-2.6.6-1.9.7-4.1 1.4-6 .6-1.7 1.5-3.1 1.5-5.2 0-2.5-1.6-4.6-4.2-4.6-2 0-2.8 1.1-4.8 1.1s-2.8-1.1-4.8-1.1Z" />
    </svg>
  );
}
export const PRIMARY = "#0060FF";
export const btn = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[11px] font-semibold transition-colors disabled:opacity-50";
export const mainBtn = cn(btn, "bg-[#0060FF] text-white shadow-[0_6px_16px_rgba(0,96,255,.22)] hover:bg-[#0050D6] active:bg-[#0044B8]");
export const softBtn = cn(btn, "border border-[#e3e8f2] bg-white text-ink hover:bg-[#f4f7fc]");
export const dangerBtn = cn(btn, "border border-[#ffc9d0] bg-white text-[#d61f3a] hover:bg-[#fff3f5]");
export const input = "h-[46px] w-full rounded-[11px] border border-[#e1e6f0] bg-white px-3.5 text-[15.5px] text-ink outline-none transition-colors placeholder:text-[#9aa1b5] focus:border-[#0060FF] focus:ring-2 focus:ring-[#0060FF]/15";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-[16px] border border-[#eef1f7] bg-white shadow-[0_4px_20px_rgba(20,40,90,.05)]", !/(^|\s)p-/.test(className ?? "") && "p-[18px]", className)}>{children}</section>;
}
export function PageHead({ icon: Icon, title, sub, children }: { icon: Glyph; title: string; sub: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <Icon className="size-[46px] shrink-0 text-[#0060FF] max-md:size-[36px]" strokeWidth={1.6} />
      <div className="mr-auto min-w-0"><h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.035em] text-ink max-md:text-[23px]">{title}</h1><p className="text-[15.5px] text-[#4a5272] max-md:text-[14px]">{sub}</p></div>
      {children}
    </header>
  );
}
const TONES: Record<string, string> = { blue: "bg-[#e8f1ff] text-[#0060FF]", green: "bg-[#e4f7e8] text-[#16a34a]", red: "bg-[#ffe9ec] text-[#e11d48]", violet: "bg-[#f1ebff] text-[#7c3aed]", amber: "bg-[#fff1df] text-[#ea7a0c]" };
export function Stat({ icon: Icon, label, value, tone = "blue", hint }: { icon: Glyph; label: string; value: React.ReactNode; tone?: keyof typeof TONES | string; hint?: string }) {
  return (
    <Card className="flex min-h-[86px] items-center gap-[14px] p-[14px] max-md:gap-[10px] max-md:p-[11px]">
      <span className={cn("grid size-[52px] shrink-0 place-items-center rounded-[14px] max-md:size-[42px]", TONES[tone])}><Icon className="size-[27px] max-md:size-[22px]" strokeWidth={1.8} /></span>
      <div className="min-w-0"><div className="line-clamp-2 text-[14.5px] font-medium leading-[1.25] text-[#2c3350] max-md:text-[13px]">{label}</div><b className={cn("block truncate font-bold leading-[1.25] tracking-[-0.03em] text-ink", String(value).length > 10 ? "text-[21px] max-md:whitespace-normal max-md:text-[15.5px]" : "text-[25px] max-md:text-[20px]")}>{value}</b>{hint ? <div className="truncate text-[12.5px] text-muted max-md:hidden">{hint}</div> : null}</div>
    </Card>
  );
}
export function Pill({ text, className }: { text: string; className: string }) {
  return <span className={cn("inline-flex h-[28px] items-center whitespace-nowrap rounded-full px-[11px] text-[13.5px] font-semibold", className)}>{text}</span>;
}
const FACES = ["bg-[#e3eeff] text-[#1d5fd6]", "bg-[#e4f7e8] text-[#15803d]", "bg-[#fff0df] text-[#c2570c]", "bg-[#efe9ff] text-[#6d3fd0]", "bg-[#ffe7ef] text-[#c81e5a]", "bg-[#e0f6f6] text-[#0f766e]"];
export function Avatar({ name, size = 40, photo }: { name: string; size?: number; photo?: string }) {
  const letters = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "").join("") || "?";
  const tone = FACES[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % FACES.length];
  if (photo) return <img src={photo} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
  return <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full font-bold", tone)} style={{ width: size, height: size, fontSize: size * 0.36 }}>{letters}</span>;
}
/** A row of tabs drawn as pills; one is chosen. */
export function Tabs<T extends string>({ value, set, items, label, className }: { value: T; set: (value: T) => void; items: [T, string, (Glyph | React.ReactElement)?][]; label: string; className?: string }) {
  return (
    <div role="tablist" aria-label={label} className={cn("flex gap-[8px] overflow-x-auto pb-1 [scrollbar-width:none]", className)}>
      {items.map(([key, text, Icon]) => (
        <button key={key} type="button" role="tab" aria-selected={value === key} onClick={() => set(key)} className={cn("flex h-[40px] shrink-0 items-center gap-[7px] whitespace-nowrap rounded-[11px] border px-[14px] text-[14.5px] font-medium", value === key ? "border-[#0060FF] bg-[#0060FF] text-white" : "border-[#e3e8f2] bg-white text-ink hover:bg-[#f4f7fc]")}>
          {isValidElement(Icon) ? Icon : Icon ? <Icon className="size-[16px]" strokeWidth={2} /> : null}{text}
        </button>
      ))}
    </div>
  );
}
export function Toggle({ on, set, name, disabled }: { on: boolean; set: (on: boolean) => void; name: string; disabled?: boolean }) {
  return (
    <label className={cn("inline-flex shrink-0", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
      <input type="checkbox" role="switch" aria-label={name} checked={on} disabled={disabled} onChange={(event) => set(event.target.checked)} className="peer sr-only" />
      <span className={cn("relative h-[26px] w-[46px] rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0060FF]/40 peer-focus-visible:ring-offset-2", on ? "bg-[#0060FF]" : "bg-[#d5dae6]")}><span className={cn("absolute top-[3px] size-[20px] rounded-full bg-white shadow transition-[left]", on ? "left-[23px]" : "left-[3px]")} /></span>
    </label>
  );
}
export function Field({ label, must, hint, children, className }: { label: string; must?: boolean; hint?: string; children: React.ReactNode; className?: string }) {
  return <label className={cn("block min-w-0", className)}><span className="mb-[7px] block text-[14.5px] font-medium text-ink">{label}{must ? <span className="text-[#e11d2e]"> *</span> : null}{hint ? <span className="font-normal text-muted"> {hint}</span> : null}</span>{children}</label>;
}

/** A window over the page; Escape and a click outside close it. On a phone it fills the screen. */
export function Modal({ label, close, children, className }: { label: string; close: () => void; children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLElement>(null);
  const shut = useRef(close);
  useEffect(() => { shut.current = close; });
  useEffect(() => {
    box.current?.focus();
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") shut.current(); };
    document.addEventListener("keydown", key);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = old; };
  }, []);
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#0f1a33]/45 backdrop-blur-[2px] md:items-center md:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={cn("my-auto w-full bg-white text-ink shadow-[0_30px_80px_rgba(10,30,80,.28)] outline-none max-md:min-h-full md:rounded-[22px]", className)}>{children}</section>
    </div>
  );
}
export function ModalHead({ icon: Icon, title, sub, close }: { icon: Glyph; title: string; sub: string; close: () => void }) {
  return (
    <header className="flex items-center gap-[16px] border-b border-[#eef1f7] p-[22px] max-md:p-[16px]">
      <span className="grid size-[64px] shrink-0 place-items-center rounded-[16px] bg-[#e8f1ff] text-[#0060FF] max-md:size-[50px]"><Icon className="size-[34px] max-md:size-[28px]" strokeWidth={1.7} /></span>
      <div className="min-w-0 flex-1"><h2 className="text-[25px] font-bold leading-[1.2] tracking-[-0.03em] max-md:text-[20px]">{title}</h2><p className="text-[15px] text-[#4a5272]">{sub}</p></div>
      <button type="button" aria-label="Yopish" onClick={close} className="grid size-[42px] shrink-0 place-items-center rounded-full hover:bg-[#f1f4fa]"><X className="size-[24px]" /></button>
    </header>
  );
}

/** Opens the "new visit" window from anywhere in the panel. */
export type VisitStart = Partial<Visit> & { edit?: Visit };
const OpenVisit = createContext<(start?: VisitStart) => void>(() => undefined);
export const useOpenVisit = () => useContext(OpenVisit);

/** Offers the made-up month while the clinic is still empty. */
export function SampleOffer({ text }: { text: string }) {
  const { activeSiteId, products } = useApp();
  return (
    <div className="mt-[14px] flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[14px] border border-[#d6e4ff] bg-[#f1f6ff] px-4 py-3 text-[14.5px] text-ink">
      <Sparkles className="size-5 shrink-0 text-[#0060FF]" /><span className="mr-auto min-w-[60%] flex-1">{text}</span>
      <button type="button" onClick={() => setClinicSample(activeSiteId, true, products)} className="h-[36px] rounded-full bg-[#0060FF] px-4 text-[14px] font-semibold text-white">Namuna bilan ko&apos;rish</button>
    </div>
  );
}

const MENU: { href: string; label: string; icon: Glyph; phone?: Glyph; also?: string[] }[] = [
  { href: "/kabinet", label: "Bosh sahifa", icon: House },
  { href: "/kabinet/mijozlar", label: "Bemorlar", icon: Users },
  { href: "/kabinet/kalendar", label: "Uchrashuvlar", icon: CalendarDays, also: ["/kabinet/buyurtmalar"] },
  { href: "/kabinet/menyu", label: "Xizmatlar", icon: Layers, phone: Tooth },
  { href: "/kabinet/sayt", label: "Saytdagi bo'limlar", icon: Globe },
  { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
];
const SEARCH: [string, string][] = [["/kabinet/menyu", "Xizmat nomi bo'yicha qidirish..."], ["/kabinet/kalendar", "Bemor nomi yoki telefon raqamini qidirish..."], ["/kabinet/sozlamalar", "Bemor, xizmat yoki sozlama bo'yicha qidirish..."], ["/kabinet/mijozlar", "Bemor nomi yoki telefon raqamini qidirish..."], ["", "Bemor, telefon yoki karta raqamini qidirish..."]];

/** One search box for the whole panel: it filters the page it stands on, or opens the patients. */
function useSearchBox() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const here = pathname.startsWith("/kabinet/menyu") || pathname.startsWith("/kabinet/mijozlar") || pathname.startsWith("/kabinet/kalendar") || pathname.startsWith("/kabinet/buyurtmalar");
  const [text, setText] = useState(here ? params.get("q") ?? "" : "");
  const placeholder = SEARCH.find(([path]) => path && pathname.startsWith(path))?.[1] ?? SEARCH[SEARCH.length - 1][1];
  const go = (value: string) => {
    setText(value);
    const target = here ? pathname : "/kabinet/mijozlar";
    const next = new URLSearchParams(here ? params.toString() : "");
    if (value.trim()) next.set("q", value); else next.delete("q");
    next.delete("bemor");
    router.replace(`${target}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };
  return { text, go, placeholder };
}

function TopSearch() {
  const { text, go, placeholder } = useSearchBox();
  return (
    <label className="relative flex h-[46px] min-w-0 max-w-[530px] flex-1 items-center">
      <Search className="pointer-events-none absolute left-[15px] size-[20px] text-[#2c3350]" />
      <input type="search" aria-label="Qidirish" value={text} onChange={(event) => go(event.target.value)} placeholder={placeholder} className="h-full w-full rounded-[12px] border border-[#e6eaf3] bg-white pl-[46px] pr-4 text-[15px] text-ink outline-none placeholder:text-[#7d849c] focus:border-[#0060FF]" />
    </label>
  );
}

/** The same search on a phone, inside the page under its title. */
export function PhoneSearch({ placeholder: own, className }: { placeholder?: string; className?: string }) {
  const { text, go, placeholder } = useSearchBox();
  return (
    <label className={cn("relative mt-[12px] flex h-[48px] items-center md:hidden", className)}>
      <Search className="pointer-events-none absolute left-[15px] size-[21px] text-[#2c3350]" />
      <input type="search" aria-label="Qidirish" value={text} onChange={(event) => go(event.target.value)} placeholder={own ?? placeholder} className="h-full w-full rounded-[13px] border border-[#e3e8f2] bg-white pl-[46px] pr-4 text-[15.5px] text-ink outline-none placeholder:text-[#6b7290] focus:border-[#0060FF]" />
    </label>
  );
}

/** True on a tablet or a computer; on a phone the details open as their own screen. */
export const wide = () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;

/** A screen of its own on a phone: a back arrow, the title and what to do at the bottom. Never shown on a computer. */
export function PhoneScreen({ title, back, action, foot, children }: { title: string; back: () => void; action?: React.ReactNode; foot?: React.ReactNode; children: React.ReactNode }) {
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") back(); };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = old; document.removeEventListener("keydown", key); };
  });
  return (
    <section role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[55] flex flex-col bg-[#f6f8fc] text-ink md:hidden">
      <header className="flex h-[60px] shrink-0 items-center gap-[6px] border-b border-[#edf0f6] bg-white px-[8px]">
        <button type="button" aria-label="Orqaga" onClick={back} className="grid size-[46px] shrink-0 place-items-center rounded-full active:bg-[#eef2fa]"><ArrowLeft className="size-[25px]" strokeWidth={2} /></button>
        <h2 className="min-w-0 flex-1 truncate text-center text-[19px] font-bold tracking-[-0.03em]">{title}</h2>
        <span className="grid min-w-[46px] shrink-0 place-items-center">{action}</span>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-[14px] pb-[20px] pt-[14px]">{children}</div>
      {foot ? <footer className="shrink-0 border-t border-[#edf0f6] bg-white px-[14px] pb-[calc(12px+env(safe-area-inset-bottom))] pt-[12px]">{foot}</footer> : null}
    </section>
  );
}

/** A small menu of actions under three dots. */
export function DotsMenu({ label, items }: { label: string; items: { text: string; icon?: Glyph; run: () => void; danger?: boolean }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-[44px] place-items-center rounded-full active:bg-[#eef2fa]"><MoreHorizontal className="size-[24px]" /></button>
      {open ? (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <span className="absolute right-0 top-[44px] z-40 block w-[230px] rounded-[13px] border border-[#e9edf5] bg-white p-1.5 text-left shadow-[0_14px_36px_rgba(10,30,80,.16)]">
            {items.map(({ text, icon: Icon, run, danger }) => <button key={text} type="button" onClick={() => { setOpen(false); run(); }} className={cn("flex h-[46px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[15px] hover:bg-[#f2f5fb]", danger ? "text-[#d61f3a]" : "text-ink")}>{Icon ? <Icon className="size-[19px]" /> : null}{text}</button>)}
          </span>
        </>
      ) : null}
    </span>
  );
}

/** "Dr. Shahobiddin": the first name the doctor goes by. */
export function doctorName(data: ClinicData, full = false) {
  const name = data.settings.doctor.trim();
  if (!name) return "";
  const words = name.replace(/^dr\.?\s*/i, "").split(/\s+/);
  return `Dr. ${full ? words.join(" ") : words.find((word) => !/(ov|ev|ova|eva|yev|yeva)$/i.test(word)) ?? words[0]}`;
}

function DoctorBadge({ data }: { data: ClinicData }) {
  const { account } = useApp();
  const name = doctorName(data) || account.name.trim() || "Shifokor";
  return (
    <Link href="/kabinet/sozlamalar?bolim=shifokor" className="flex items-center gap-[11px] rounded-full pr-1 max-md:hidden">
      <Avatar name={name.replace(/^Dr\. /, "")} size={46} photo={data.settings.photo} />
      <span className="min-w-0 leading-[1.25]"><b className="block max-w-[180px] truncate text-[15.5px] font-semibold text-ink">{name}</b><span className="text-[13.5px] text-[#4a5272]">{data.settings.position || data.settings.job || "Shifokor"}</span></span>
      <ChevronDown className="size-[18px] text-ink" />
    </Link>
  );
}

/** The fifth tab on a phone: the rest of the panel. */
function MoreSheet({ close }: { close: () => void }) {
  const items: [string, string, Glyph][] = [["/kabinet/sayt", "Saytdagi bo'limlar", Globe], ["/kabinet/sozlamalar", "Sozlamalar", Settings], ["/kabinet/sozlamalar?bolim=shifokor", "Shifokor profili", User], ["/kabinet/mijozlar?yangi=1", "Yangi bemor qo'shish", UserPlus], ["/kabinet/saytlar", "Saytlarim", Globe]];
  return (
    <div className="fixed inset-0 z-[56] flex items-end bg-[#0f1a33]/40 md:hidden" onClick={close}>
      <nav aria-label="Yana" onClick={(event) => event.stopPropagation()} className="w-full rounded-t-[22px] bg-white px-[14px] pb-[calc(18px+env(safe-area-inset-bottom))] pt-[10px]">
        <span className="mx-auto mb-[10px] block h-[5px] w-[42px] rounded-full bg-[#d9deea]" />
        {items.map(([href, text, Icon]) => <Link key={href} href={href} onClick={close} className="flex h-[56px] items-center gap-[14px] rounded-[12px] px-[10px] text-[16.5px] font-medium active:bg-[#f2f5fb]"><Icon className="size-[23px] text-[#0060FF]" strokeWidth={1.8} /><span className="flex-1">{text}</span><ChevronRight className="size-[20px] text-[#8a91a8]" /></Link>)}
      </nav>
    </div>
  );
}

/** The doctor's panel: the sections on the left, search and the page's own buttons on top; on a phone five tabs at the bottom. */
export function ClinicShell({ children, foot, form }: { children: React.ReactNode; foot?: React.ReactNode; form: (start: VisitStart, close: () => void) => React.ReactNode }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const { activeSiteId, products, sections, account } = useApp();
  const site = useSite();
  const data = useClinicData();
  const [start, setStart] = useState<VisitStart | null>(null);
  const [more, setMore] = useState(false);
  const fresh = data.visits.filter((visit) => visit.fresh).length;
  const at = (item: (typeof MENU)[number]) => (item.href === "/kabinet" ? pathname === "/kabinet" : pathname.startsWith(item.href)) || Boolean(item.also?.some((path) => pathname.startsWith(path)));
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  const area = site.address.split(",").slice(0, 2).join(",").trim() || BLANK.settings.kind;
  const home = pathname === "/kabinet";
  const visitsPage = pathname.startsWith("/kabinet/kalendar") || pathname.startsWith("/kabinet/buyurtmalar");
  const profile = pathname.startsWith("/kabinet/sozlamalar") && params.get("bolim") === "shifokor";
  const name = doctorName(data) || account.name.trim() || "Shifokor";
  const moreOn = !MENU.slice(0, 4).some(at);
  return (
    <OpenVisit value={(next) => setStart(next ?? {})}>
      <div className="clinic-ui flex min-h-screen bg-[#f6f8fc] text-ink">
        <aside aria-label="Bo'limlar" className="sticky top-0 hidden h-screen w-[252px] shrink-0 flex-col border-r border-[#edf0f6] bg-white px-[14px] pb-[16px] pt-[18px] md:flex">
          <Link href="/" className="px-[8px] pb-[26px]"><Logo size={36} className="[&>span]:text-[21px]" /></Link>
          <nav className="space-y-[6px]">
            {MENU.map((item) => {
              const Icon = item.icon;
              const on = at(item);
              return (
                <Link key={item.href} href={item.href} aria-current={on ? "page" : undefined} className={cn("flex h-[52px] items-center gap-[16px] rounded-[13px] px-[16px] text-[17px] font-medium tracking-[-0.01em]", on ? "bg-[#0060FF] text-white shadow-[0_8px_18px_rgba(0,96,255,.25)]" : "text-ink hover:bg-[#f2f5fb]")}>
                  <Icon className="size-[24px]" strokeWidth={1.8} /><span className="flex-1">{item.label}</span>
                  {item.href === "/kabinet/kalendar" && fresh ? <span className={cn("grid h-[24px] min-w-[26px] place-items-center rounded-full px-1.5 text-[13px] font-semibold", on ? "bg-white text-[#0060FF]" : "bg-[#0060FF] text-white")}>{fresh}</span> : null}
                </Link>
              );
            })}
          </nav>
          <Link href="/kabinet/saytlar" className="mt-auto flex items-center gap-[12px] rounded-[14px] border border-[#edf0f6] bg-white p-[11px] shadow-[0_4px_16px_rgba(20,40,90,.06)] hover:bg-[#f8faff]">
            <span className="relative grid size-[50px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#e8f1ff] text-[#0060FF]">
              {logo ? <img src={logo} alt="" className="size-full object-contain p-1" /> : <Stethoscope className="size-[26px]" />}
              <span className="absolute bottom-[3px] right-[3px] size-[10px] rounded-full border-2 border-white bg-[#22c55e]" />
            </span>
            <span className="min-w-0 leading-[1.3]"><b className="block truncate text-[15.5px] font-semibold">{site.name}</b><span className="block truncate text-[13px] text-[#4a5272]">{area}</span></span>
          </Link>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          {data.sample ? (
            <div role="status" data-sample className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#0b2a6b] px-4 py-1.5 text-[13.5px] text-white max-md:py-1 max-md:text-[12.5px]">
              <span><b>Namuna ma&apos;lumot, haqiqiy emas.</b> <span className="max-md:hidden">Bemorlar va uchrashuvlar o&apos;ylab topilgan, saytga ta&apos;sir qilmaydi.</span></span>
              <button type="button" onClick={() => setClinicSample(activeSiteId, false, products)} className="rounded-full bg-white px-3 py-0.5 font-semibold text-[#0b2a6b]">Namunani o&apos;chirish</button>
            </div>
          ) : null}
          <header className="sticky top-0 z-30 flex items-center gap-[14px] border-b border-[#edf0f6] bg-white/95 px-[22px] py-[12px] backdrop-blur max-md:gap-[6px] max-md:px-[14px] max-md:py-[10px]">
            <Link href="/kabinet" aria-label="Bosh sahifa" className="mr-auto md:hidden"><Logo size={36} className="[&>span]:text-[19px]" /></Link>
            {profile ? (
              <nav aria-label="Joylashuv" className="flex min-w-0 flex-1 items-center gap-[10px] text-[16px] max-md:hidden"><Link href="/kabinet/sozlamalar" className="text-[#3a4160] hover:text-[#0060FF]">Sozlamalar</Link><ChevronRight className="size-[18px]" /><b className="font-semibold">Shifokor profili</b></nav>
            ) : <span className="contents max-md:hidden"><TopSearch /></span>}
            <span className="ml-auto flex items-center gap-[12px] max-md:hidden">
              {home ? (
                <>
                  <Link href="/kabinet/mijozlar?yangi=1" className={cn(mainBtn, "h-[46px] px-[20px] text-[15.5px]")}><Plus className="size-[21px]" strokeWidth={2.2} />Yangi bemor</Link>
                  <button type="button" onClick={() => setStart({})} className={cn(softBtn, "h-[46px] px-[18px] text-[15.5px]")}><CalendarDays className="size-[20px]" />Qabul qo&apos;shish</button>
                </>
              ) : visitsPage ? <button type="button" onClick={() => setStart({})} className={cn(mainBtn, "h-[46px] px-[20px] text-[15.5px]")}><Plus className="size-[21px]" strokeWidth={2.2} />Yangi uchrashuv</button> : null}
            </span>
            <Link href="/kabinet/kalendar?tab=yangi" aria-label={fresh ? `${fresh} ta yangi yozilish` : "Bildirishnomalar"} className="relative grid size-[46px] shrink-0 place-items-center rounded-full text-ink hover:bg-[#f2f5fb]"><Bell className="size-[25px]" strokeWidth={1.8} />{fresh ? <span className="absolute right-[10px] top-[9px] size-[10px] rounded-full border-2 border-white bg-[#ef233c]" /> : null}</Link>
            <DoctorBadge data={data} />
            <Link href="/kabinet/sozlamalar?bolim=shifokor" aria-label="Shifokor profili" className="md:hidden"><Avatar name={name.replace(/^Dr\. /, "")} size={42} photo={data.settings.photo} /></Link>
          </header>
          <main className="min-w-0 flex-1 px-[22px] pb-[28px] pt-[18px] max-md:px-[14px] max-md:pb-[100px] max-md:pt-[14px]">{children}</main>
          {foot}
        </div>
        <nav aria-label="Asosiy bo'limlar" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[#edf0f6] bg-white px-[4px] pb-[calc(8px+env(safe-area-inset-bottom))] pt-[8px] shadow-[0_-4px_20px_rgba(20,40,90,.08)] md:hidden">
          {MENU.slice(0, 4).map((item) => {
            const Icon = item.phone ?? item.icon;
            const on = at(item);
            return (
              <Link key={item.href} href={item.href} aria-current={on ? "page" : undefined} className={cn("relative flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-[4px] text-[12px] font-medium", on ? "text-[#0060FF]" : "text-[#2c3350]")}>
                <Icon className="size-[25px]" strokeWidth={on ? 2.2 : 1.8} />{item.label}
                {item.href === "/kabinet/kalendar" && fresh ? <span className="absolute right-[calc(50%-22px)] top-[2px] grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#ef233c] px-1 text-[11px] font-semibold text-white">{fresh}</span> : null}
              </Link>
            );
          })}
          <button type="button" onClick={() => setMore(true)} aria-expanded={more} className={cn("flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-[4px] text-[12px] font-medium", moreOn ? "text-[#0060FF]" : "text-[#2c3350]")}><MoreHorizontal className="size-[25px]" strokeWidth={moreOn ? 2.2 : 1.8} />Yana</button>
        </nav>
        {more ? <MoreSheet close={() => setMore(false)} /> : null}
      </div>
      {start ? form(start, () => setStart(null)) : null}
    </OpenVisit>
  );
}
