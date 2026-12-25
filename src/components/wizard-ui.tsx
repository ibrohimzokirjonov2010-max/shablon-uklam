"use client";

import { LogoMark, Wordmark } from "./logo";
import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronUp,
  ArrowLeft, ArrowRight, Bike, Calendar, Check, ChevronDown, CircleHelp, Lock, CreditCard, Grid2x2, Hamburger, Link2, Megaphone, MapPin, Phone, Send, ShoppingCart, Tag, Tags, Target,
  type LucideIcon,
} from "lucide-react";
import { Storefront } from "./storefront";
import { useApp } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { addressOf } from "@/lib/own";
import { cn } from "@/lib/cn";
import { nicheOf, slugOf, type Wiz } from "@/lib/wizard";
import type { Product, Section, SiteStyle } from "@/lib/data/types";

/* The look of the flow: purple, as in the designs. */
export const W = { primary: "#7B2CF0", deep: "#5B16D6", soft: "#F2EAFF", line: "#E7DCFA", ink: "#18123F", muted: "#6E68A0", page: "#F8F5FF" };
export const mainBtn = "inline-flex items-center justify-center gap-3 rounded-[14px] bg-[linear-gradient(90deg,#8A33F6,#6519E4)] font-bold text-white shadow-[0_10px_24px_rgba(110,30,230,.28)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none";
export const softBtn = "inline-flex items-center justify-center gap-3 rounded-[14px] border border-[#E4D8F8] bg-white font-bold text-[#4B3F86] shadow-[0_4px_14px_rgba(80,40,160,.06)] transition hover:bg-[#FBF8FF]";

export const STEPS = [
  { label: "Yo'nalish", href: "/boshlash" },
  { label: "Biznesingiz", href: "/boshlash?savol=nom" },
  { label: "Logo", href: "/boshlash?savol=logo" },
  { label: "Dizayn", href: "/boshlash?savol=dizayn" },
  { label: "Mahsulotlar", href: "/boshlash?savol=mahsulot" },
  { label: "Yaratish", href: "/boshlash/yaratish" },
];

export const ICONS: Record<string, LucideIcon> = {
  cart: ShoppingCart, phone: Phone, burger: Hamburger, grid: Grid2x2, megaphone: Megaphone, pin: MapPin, calendar: Calendar, card: CreditCard, scooter: Bike, send: Send, tag: Tag, tag2: Tags, target: Target,
};

export function Brand({ small }: { small?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" style={{ color: "#160E3A" }}>
      <LogoMark size={small ? 36 : 42} />
      <Wordmark className={small ? "text-[20px]" : "text-[24px]"} />
    </Link>
  );
}

export function UserChip() {
  const { account, own } = useApp();
  const [open, setOpen] = useState(false);
  const name = own ? account.name.trim().split(/\s+/)[0] || "Profil" : (account.name !== SAMPLE_OWNER && account.name.trim().split(/\s+/)[0]) || "Mehmon";
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(!open)} className="flex items-center gap-2.5">
        <span className="grid size-[38px] place-items-center rounded-full bg-[#EFE4FF] text-[16px] font-bold" style={{ color: W.primary }}>{name[0]?.toUpperCase() ?? "S"}</span>
        <span className="max-w-[120px] truncate text-[17px] font-bold max-sm:max-w-[90px]" style={{ color: W.ink }}>{name}</span>
        <ChevronDown className="size-4" style={{ color: W.muted }} />
      </button>
      {open ? (
        <div className="absolute right-0 top-[48px] z-50 w-[220px] rounded-[14px] border bg-white p-1.5 shadow-[0_18px_40px_rgba(40,20,100,.16)]" style={{ borderColor: W.line }}>
          <Link href="/panel" className="block rounded-[10px] px-3 py-2.5 text-[15px] font-semibold hover:bg-[#F6F0FF]" style={{ color: W.ink }}>Shaxsiy panel</Link>
          <Link href="/kabinet" className="block rounded-[10px] px-3 py-2.5 text-[15px] font-semibold hover:bg-[#F6F0FF]" style={{ color: W.ink }}>Biznes paneli</Link>
          <Link href="/kirish" className="block rounded-[10px] px-3 py-2.5 text-[15px] font-semibold hover:bg-[#F6F0FF]" style={{ color: W.ink }}>Boshqa hisob bilan kirish</Link>
        </div>
      ) : null}
    </div>
  );
}

function TopBar() {
  return (
    <header className="flex items-center justify-between px-5 pt-4 sm:px-8 lg:px-10">
      <Brand />
      <div className="flex items-center gap-5">
        <Link href="/yordam" className="hidden items-center gap-2 text-[16px] font-bold sm:flex" style={{ color: W.ink }}><CircleHelp className="size-[22px]" style={{ color: W.muted }} /> Yordam</Link>
        <span className="hidden h-7 w-px bg-[#E4DAF7] sm:block" />
        <UserChip />
      </div>
    </header>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="mx-auto mt-5 hidden max-w-[1440px] grid-cols-6 px-10 lg:grid">
      {STEPS.map((item, index) => {
        const n = index + 1;
        const done = n < step;
        const now = n === step;
        const body = (
          <>
            <span className={cn("relative z-10 grid size-[44px] place-items-center rounded-full text-[19px] font-extrabold", done || now ? "text-white" : "border-2 bg-white")} style={done || now ? { background: "linear-gradient(145deg,#8E37F8,#6619E5)", boxShadow: now ? "0 0 0 6px #EADDFE" : undefined } : { borderColor: "#D9CCF3", color: W.muted }}>
              {done ? <Check className="size-6" strokeWidth={3} /> : n}
            </span>
            <span className={cn("mt-2 rounded-full px-3.5 py-1 text-[17px] font-bold tracking-[-0.02em]", now && "bg-[#EEE2FF]")} style={{ color: now ? W.primary : done ? W.ink : W.muted }}>{item.label}</span>
          </>
        );
        return (
          <li key={item.href} className="relative flex flex-col items-center">
            {index ? <span className="absolute right-1/2 top-[21px] h-[3px] w-full -translate-x-[22px]" style={{ background: done || now ? "#8A3BF2" : "#E2D8F4" }} /> : null}
            {done ? <Link href={item.href} className="flex flex-col items-center">{body}</Link> : <div className="flex flex-col items-center">{body}</div>}
          </li>
        );
      })}
    </ol>
  );
}

export function PhoneStep({ step, label, back, sub }: { step?: number; label: string; back?: string; sub?: string }) {
  const router = useRouter();
  return (
    <div className="mt-4 flex items-start gap-4 px-5 sm:px-8 lg:hidden">
      <button type="button" aria-label="Orqaga" onClick={() => (back ? router.push(back) : router.back())} className="grid size-[52px] shrink-0 place-items-center rounded-[14px] border bg-white shadow-sm" style={{ borderColor: W.line, color: W.primary }}><ArrowLeft className="size-6" /></button>
      <div className="min-w-0 flex-1 pt-1">
        <div className="text-[21px] font-extrabold tracking-[-0.03em]" style={{ color: W.ink }}>{step ? `Qadam ${step}/${STEPS.length} · ${label}` : label}</div>
        {sub ? <div className="text-[15px] font-semibold" style={{ color: W.muted }}>{sub}</div> : null}
        {step ? <div className="mt-2 h-[9px] overflow-hidden rounded-full bg-[#E7DDF8]"><div className="h-full rounded-full bg-[linear-gradient(90deg,#8A33F6,#6519E4)]" style={{ width: `${(step / STEPS.length) * 100}%` }} /></div> : null}
      </div>
    </div>
  );
}

/** The frame of the steps: logo, the step line (computer) or "Qadam n/6" (phone), the page. */
export function WizShell({ step, children }: { step: number; children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen pb-28 lg:pb-8" style={{ background: `radial-gradient(900px 500px at 85% -10%, #EFE3FF, transparent), ${W.page}`, color: W.ink }}>
      <div className="ss-fit">
        <TopBar />
        <Stepper step={step} />
        <PhoneStep step={step} label={STEPS[step - 1].label} back={step > 1 ? STEPS[step - 2].href : "/"} />
        <main className="mx-auto mt-4 max-w-[1480px] px-4 sm:px-8 lg:mt-7 lg:px-6">{children}</main>
      </div>
    </div>
  );
}

/** Left card + right summary card, as in every step design. */
export function Split({ children, aside, wide }: { children: React.ReactNode; aside?: React.ReactNode; wide?: boolean }) {
  return (
    <div className={cn("grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:gap-4", aside ? (wide ? "lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]") : "")}>
      <section className="ss-step min-w-0 rounded-[26px] border bg-white/92 p-4 shadow-[0_14px_40px_rgba(70,30,150,.07)] sm:p-7" style={{ borderColor: W.line }}>{children}</section>
      {aside ? <aside className="ss-step ss-step-2 min-w-0 space-y-4 rounded-[26px] border bg-white/80 p-4 shadow-[0_14px_40px_rgba(70,30,150,.06)] sm:p-6" style={{ borderColor: W.line }}>{aside}</aside> : null}
    </div>
  );
}

export function StepHead({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text?: string }) {
  return (
    <div className="mb-5 flex items-center gap-4 sm:gap-5">
      <span className="grid size-[64px] shrink-0 place-items-center rounded-[18px] bg-[#F0E6FF] sm:size-[84px]" style={{ color: W.primary }}><Icon className="size-8 sm:size-10" strokeWidth={1.9} /></span>
      <div className="min-w-0">
        <h1 className="text-[27px] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-[38px]" style={{ color: W.ink }}>{title}</h1>
        {text ? <p className="mt-1 text-[16px] font-semibold leading-snug sm:text-[19px]" style={{ color: W.muted }}>{text}</p> : null}
      </div>
    </div>
  );
}

export function NavButtons({ back, onNext, disabled, label = "Keyingi qadam", note }: { back: string; onNext: () => void; disabled?: boolean; label?: string; note?: string }) {
  return (
    <>
      {note ? <p className="mt-4 text-center text-[15px] font-semibold" style={{ color: W.muted }}>{note}</p> : null}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t bg-white/95 px-4 py-3 backdrop-blur lg:static lg:mt-6 lg:justify-between lg:border-0 lg:bg-transparent lg:p-0" style={{ borderColor: W.line }}>
        <Link href={back} className={cn(softBtn, "h-[58px] w-[38%] text-[19px] lg:w-[220px]")}><ArrowLeft className="size-5" /> Orqaga</Link>
        <button type="button" disabled={disabled} onClick={onNext} className={cn(mainBtn, "h-[58px] flex-1 text-[19px] lg:w-[300px] lg:flex-none")}>{label} <ArrowRight className="size-5" /></button>
      </div>
    </>
  );
}

/** The business card on top of the right column: picture, name and the site address. */
export function BizCard({ wiz }: { wiz: Wiz }) {
  const info = nicheOf(wiz.niche);
  const slug = slugOf(wiz.name) || "sizning-saytingiz";
  return (
    <div className="flex items-center gap-4">
      <span className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-[18px] bg-[#F3ECFF]">
        {wiz.logo ? <img src={wiz.logo} alt="Logo" className="size-full object-contain p-1.5" /> : <span className="grid size-full place-items-center bg-[linear-gradient(135deg,#9B4DFF,#6519E4)] text-[34px] font-extrabold text-white">{(wiz.name.trim()[0] ?? info.title[0]).toUpperCase()}</span>}
      </span>
      <div className="min-w-0">
        <div className="truncate text-[26px] font-extrabold tracking-[-0.045em]" style={{ color: W.ink }}>{wiz.name || "Biznes nomi"}</div>
        <div className="mt-1 inline-flex max-w-full items-center gap-2 rounded-[11px] bg-[#F1E8FF] px-3 py-1.5 text-[15px] font-bold" style={{ color: W.primary }}><Link2 className="size-4 shrink-0" /><span className="truncate">{addressOf(slug)}</span></div>
      </div>
    </div>
  );
}

export function AsideTitle({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2.5 text-[20px] font-extrabold tracking-[-0.035em]" style={{ color: W.ink }}><span className="grid size-7 place-items-center rounded-full text-white" style={{ background: W.primary }}><Check className="size-4" strokeWidth={3} /></span>{children}</div>;
}

export function AsideRow({ icon: Icon, label, right }: { icon?: LucideIcon; label: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 rounded-[13px] border bg-white px-3.5 py-2.5 text-[16px] font-bold" style={{ borderColor: "#EFE7FB", color: W.ink }}>
      {Icon ? <Icon className="size-5 shrink-0" style={{ color: W.muted }} /> : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {right ?? <span className="grid size-7 place-items-center rounded-full bg-[#E4F7E9] text-[#15A04A]"><Check className="size-4" strokeWidth={3} /></span>}
    </div>
  );
}

/** A tile that is ticked or not, as on the goal and function steps. */
export function OptionRow({ icon, title, text, on, onClick, soon }: { icon: string; title: string; text: string; on: boolean; onClick: () => void; soon?: boolean }) {
  const Icon = ICONS[icon] ?? Grid2x2;
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn("flex w-full items-center gap-4 rounded-[18px] border-2 bg-white p-3.5 text-left transition sm:p-4", on ? "shadow-[0_8px_22px_rgba(110,40,230,.1)]" : "hover:border-[#D8C6F7]")} style={{ borderColor: on ? "#A66BF7" : "#EEE6FA", background: on ? "#FCF9FF" : undefined }}>
      <span className="grid size-[58px] shrink-0 place-items-center rounded-[15px] bg-[#F3ECFF]" style={{ color: W.primary }}><Icon className="size-7" strokeWidth={1.9} /></span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2 text-[20px] font-extrabold tracking-[-0.035em]" style={{ color: W.ink }}>{title}{soon ? <span className="rounded-full bg-[#FFF2D9] px-2.5 py-0.5 text-[12.5px] font-bold text-[#A86400]">Tez orada</span> : null}</span>
        <span className="mt-0.5 block text-[15.5px] font-semibold leading-snug" style={{ color: W.muted }}>{text}</span>
      </span>
      <span className={cn("grid size-[38px] shrink-0 place-items-center rounded-[10px] border-2", on ? "border-transparent text-white" : "bg-white")} style={on ? { background: "linear-gradient(145deg,#8E37F8,#6619E5)" } : { borderColor: "#D5C8EE" }}>{on ? <Check className="size-5" strokeWidth={3} /> : null}</span>
    </button>
  );
}

/** The real storefront drawn small: a preview that is the site itself, not a picture of it. With `scroll` it can be looked through from top to bottom; nothing inside can be pressed. */
export function MiniSite({ site, width = 1280, height, className, scroll }: { site: { sections: Section[]; style: SiteStyle; products: Product[] }; width?: number; height: number | string; className?: string; scroll?: RefObject<HTMLDivElement | null> }) {
  const host = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [long, setLong] = useState(0);
  const scale = room ? room / width : 0;
  const drawn = scale > 0;
  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const watch = new ResizeObserver(() => { setRoom(box.clientWidth); if (page.current) setLong(page.current.offsetHeight); });
    watch.observe(box);
    if (page.current) watch.observe(page.current);
    return () => watch.disconnect();
  }, [drawn]);
  const body = drawn ? (
    <div ref={page} inert aria-hidden className="pointer-events-none absolute left-0 top-0 origin-top-left" style={{ width, transform: `scale(${scale})` }}>
      <Storefront site={site} live />
    </div>
  ) : null;
  return (
    <div ref={host} className={cn("relative overflow-hidden", className)} style={{ height }} aria-hidden={scroll ? undefined : true}>
      {scroll ? <div ref={scroll} data-sayt-surish className="ss-nobar h-full overflow-y-auto overscroll-y-contain"><div className="relative overflow-hidden" style={{ height: Math.floor(long * scale) || "100%" }}>{body}</div></div> : body}
    </div>
  );
}

/** Buttons beside a preview: they carry the site up and down, and the line between them shows the place on the page. */
export function ScrollPad({ of, watch, className }: { of: RefObject<HTMLDivElement | null>; /** Changes when another page is shown in the same frame. */ watch?: string; className?: string }) {
  const [at, setAt] = useState({ top: 0, view: 1, moved: false });
  useEffect(() => {
    const box = of.current;
    if (!box) return;
    const look = () => {
      const all = box.scrollHeight || 1;
      setAt((old) => ({ top: box.scrollTop / all, view: Math.min(1, box.clientHeight / all), moved: old.moved || box.scrollTop > 12 }));
    };
    look();
    // A page inside a frame tells about its scrolling through its document.
    const whole = box === box.ownerDocument.scrollingElement;
    const heard: Element | Document = whole ? box.ownerDocument : box;
    heard.addEventListener("scroll", look, { passive: true });
    const size = new ResizeObserver(look);
    size.observe(box);
    const inside = whole ? box.ownerDocument.body : box.firstElementChild;
    if (inside) size.observe(inside);
    return () => { heard.removeEventListener("scroll", look); size.disconnect(); };
  }, [of, watch]);
  const step = (way: number) => { const box = of.current; box?.scrollBy({ top: way * box.clientHeight * 0.7, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  const first = at.top < 0.002, last = at.top + at.view > 0.996;
  if (at.view >= 0.996) return <div aria-hidden className={cn("w-11 shrink-0", className)} />;
  const key = "grid size-11 place-items-center rounded-full bg-white text-[#5312CC] shadow-[0_4px_16px_rgba(60,25,140,.16)] transition-colors hover:bg-[#5312CC] hover:text-white disabled:bg-white/60 disabled:text-[#B9A9DC] disabled:shadow-none";
  return (
    <div role="group" aria-label="Saytni surib ko'rish" className={cn("flex w-11 shrink-0 flex-col items-center gap-3", className)}>
      <button type="button" aria-label="Saytni tepaga surish" disabled={first} onClick={() => step(-1)} className={key}><ChevronUp className="size-6" strokeWidth={2.4} /></button>
      <span aria-hidden className="relative h-[96px] w-[6px] overflow-hidden rounded-full bg-[#DDCFF6]"><span className="absolute inset-x-0 top-0 rounded-full bg-[#6A22E0]" style={{ height: `${Math.max(18, at.view * 100)}%`, transform: `translateY(${(at.view < 1 ? at.top / (1 - at.view) : 0) * (100 / Math.max(18, at.view * 100) - 1) * 100}%)` }} /></span>
      <button type="button" aria-label="Saytni pastga surish" disabled={last} onClick={() => step(1)} className={cn(key, !at.moved && "ss-pastga")}><ChevronDown className="size-6" strokeWidth={2.4} /></button>
    </div>
  );
}

export function BrowserBar({ address }: { address: string }) {
  return (
    <div className="flex items-center gap-3 rounded-t-[16px] bg-[#F3EEFB] px-4 py-2.5">
      <span className="flex gap-1.5">{["#FF5F57", "#FEBC2E", "#28C840"].map((color) => <span key={color} className="size-3 rounded-full" style={{ background: color }} />)}</span>
      <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1 text-center text-[14px] font-bold" style={{ color: W.ink }}><Lock className="mr-1.5 inline size-3.5 -translate-y-px" />{address}</span>
    </div>
  );
}
