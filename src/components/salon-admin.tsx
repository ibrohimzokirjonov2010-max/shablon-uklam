"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight, BarChart3, Bell, Cake, CalendarCheck, CalendarDays, CalendarPlus, Check, ChevronDown, ChevronRight, CircleCheck, Clock, Coins, Crown, Flower2, Home, Hourglass, LayoutGrid, Menu, MoreHorizontal, Pencil, Phone, Plus, Scissors, Send, Settings, Sparkles, Tag, Trash2, Users, X, Zap, type LucideIcon,
} from "lucide-react";
import { Donut } from "./charts";
import { Change } from "./food-admin";
import { Face } from "./food-kit";
import { VisitDialog } from "./salon-visit";
import { useApp } from "@/lib/data/store";
import { useSite } from "@/lib/own";
import { PLANS, som } from "@/lib/format";
import { cn } from "@/lib/cn";
import { mins, money, nameOf, setSalonSample, shift, shortDate, until, useClients, useSalonData, type Visit, type VisitState } from "@/lib/salon";

export const PINK = "#9c1c86";
export const mainButton = "flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[11px] bg-[linear-gradient(90deg,#a3208d,#861073)] font-semibold text-white shadow-[0_6px_16px_rgba(140,20,120,.22)] disabled:opacity-50";
export const softButton = "flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[11px] border border-[#eedcec] bg-white font-semibold text-ink hover:bg-[#fdf3fc]";
export const field = "w-full rounded-[10px] border border-[#e9d9e8] bg-white px-3.5 text-[16px] text-ink outline-none focus:border-[#a3208d]";
/** Shades of one plum for the parts of a ring. */
export const SHADES = ["#a02089", "#bf4cae", "#d676c6", "#e99ddc", "#f5c3ec", "#f9dcf4"];

/** True when the open site is a beauty salon: the cabinet then takes the salon look. */
export function useSalon() {
  const { own, sites, activeSiteId } = useApp();
  return own && sites.find((site) => site.id === activeSiteId)?.niche === "salon";
}

const menu: { href: string; label: string; icon: LucideIcon; badge?: boolean }[] = [
  { href: "/kabinet", label: "Bosh sahifa", icon: Home },
  { href: "/kabinet/kalendar", label: "Kalendar", icon: CalendarDays },
  { href: "/kabinet/buyurtmalar", label: "Yozilishlar", icon: CalendarCheck, badge: true },
  { href: "/kabinet/mijozlar", label: "Mijozlar (CRM)", icon: Users },
  { href: "/kabinet/menyu", label: "Xizmatlar va mahsulotlar", icon: LayoutGrid },
  { href: "/kabinet/analitika", label: "Analitika", icon: BarChart3 },
  { href: "/kabinet/aksiyalar", label: "Marketing", icon: Send },
  { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
];

function Hexagon() {
  return (
    <svg viewBox="0 0 40 44" className="size-[38px] shrink-0" aria-hidden>
      <defs><linearGradient id="salon-logo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d23aa9" /><stop offset="1" stopColor="#7b0f86" /></linearGradient></defs>
      <path d="M20 2 37 12v20L20 42 3 32V12Z" fill="url(#salon-logo)" stroke="url(#salon-logo)" strokeWidth="3" strokeLinejoin="round" />
      <text x="20" y="30" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">S</text>
    </svg>
  );
}

export function useLogo() {
  const { sections } = useApp();
  return String(sections.find((section) => section.type === "header")?.data.logoImage || "");
}
function Mark({ size = 45 }: { size?: number }) {
  const logo = useLogo();
  return <span className="grid shrink-0 place-items-center overflow-hidden rounded-[11px] bg-[#fbe3f6] text-[#9c1c86]" style={{ width: size, height: size }}>{logo ? <img src={logo} alt="" className="size-full object-contain p-1" /> : <Flower2 className="size-[58%]" strokeWidth={1.7} />}</span>;
}

export function SalonShell({ children, foot }: { children: React.ReactNode; foot?: React.ReactNode }) {
  const pathname = usePathname();
  const { account, activeSiteId, products } = useApp();
  const site = useSite();
  const { visits, sample, today } = useSalonData();
  const clients = useClients(visits, today).rows.length;
  // Telefonda menyu chapdan ochiladi va boshqa sahifaga o'tganda yopiladi.
  const [opened, setOpened] = useState("");
  const drawer = opened === pathname;
  const waiting = visits.filter((visit) => visit.fresh || (visit.date === today && visit.state === "kutilmoqda")).length;
  const at = (href: string) => (href === "/kabinet" ? pathname === href : pathname.startsWith(href));
  const plan = PLANS.find((item) => item.id === account.plan)?.name ?? "Start";
  const phone = [menu[0], menu[1], menu[2], menu[3]];
  return (
    <div className="food-ui salon-ui flex min-h-[calc(100vh/var(--base-ui))] bg-[#fef8fe] max-md:flex-col" style={{ ["--food" as string]: PINK, ["--toggle" as string]: PINK, ["--mark" as string]: PINK, ["--choice" as string]: "#1b1f45" }}>
      {drawer ? <button type="button" aria-label="Menyuni yopish" onClick={() => setOpened("")} className="fixed inset-0 z-40 bg-black/40 md:hidden" /> : null}
      <aside id="salon-menu" onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setOpened(""); }} className={cn("top-0 flex h-[calc(100dvh/var(--base-ui))] w-[267px] shrink-0 flex-col overflow-hidden border-r border-[#f7e6f5] bg-[linear-gradient(180deg,#fffcff,#fef3fc)] px-[16px] pt-[13px] text-ink max-md:fixed max-md:left-0 max-md:z-50 max-md:w-[310px] max-md:overflow-y-auto md:sticky md:z-20 md:h-[calc(100vh/var(--base-ui))]", !drawer && "max-md:hidden")}>
        <Link href="/" className="flex shrink-0 items-center gap-[11px] px-[5px] pb-[15px]"><Hexagon /><span className="text-[22.5px] font-bold tracking-[-0.03em]">Sayt Studio</span></Link>
        <Link href="/kabinet/saytlar" className="mb-[13px] flex h-[63px] shrink-0 items-center gap-[11px] rounded-[12px] border border-[#f6e9f5] bg-white px-[8px] shadow-[0_2px_10px_rgba(150,60,140,.05)]">
          <Mark />
          <span className="min-w-0 flex-1 leading-[1.3]"><b className="block truncate text-[16.5px] font-semibold tracking-[-0.02em]">{site.name}</b><span className="text-[13.5px] text-[#555a7c]">Go&apos;zallik saloni</span></span>
          <ChevronDown className="mr-1 size-[18px]" />
        </Link>
        <nav aria-label="Bo'limlar" className="shrink-0 space-y-[2px]">
          {menu.map(({ href, label, icon: Icon, badge }) => {
            const on = at(href);
            return (
              <Link key={href} href={href} aria-current={on ? "page" : undefined} className={cn("flex h-[48px] items-center gap-[19px] rounded-[11px] px-[15px] tracking-[-0.02em]", label.length > 20 ? "text-[15px]" : "text-[16.5px]", on ? "bg-[#fbe1f6] font-semibold text-[#9c1c86]" : "font-medium hover:bg-[#fdeefb]")}>
                <Icon className="size-[23px] shrink-0" strokeWidth={1.8} /><span className="flex-1 whitespace-nowrap">{label}</span>
                {badge && waiting ? <span className="grid h-[25px] min-w-[34px] place-items-center rounded-full bg-[#a3208d] px-1.5 text-[14.5px] font-medium text-white">{waiting}</span> : null}
              </Link>
            );
          })}
        </nav>
        <div className="relative z-[1] mt-auto rounded-[14px] border border-[#f6e9f5] bg-white/95 p-[14px] shadow-[0_3px_16px_rgba(150,60,140,.07)] max-md:mt-6">
          <div className="flex items-center gap-[12px] text-[17px] font-semibold tracking-[-0.02em]"><Crown className="size-[25px] text-[#f59a0c]" fill="#f59a0c" strokeWidth={1.6} /> {plan} tarif</div>
          <p className="mt-[9px] text-[15px] text-[#4a4f73]">Mijozlar bazasi: <b className="font-semibold text-ink">{clients} ta</b></p>
          <Link href="/kabinet/tarif" className="mt-[11px] grid h-[46px] place-items-center rounded-[10px] bg-[#fbe1f6] text-[16px] font-semibold text-[#9c1c86] hover:bg-[#f8d4f1]">Tarifni ko&apos;rish</Link>
        </div>
        <div aria-hidden className="pointer-events-none -mx-[16px] h-[108px] shrink-0"><img src="/design/salon/flower.webp" alt="" className="h-full w-[190px] object-cover object-left [mask-composite:intersect] [mask-image:linear-gradient(to_right,#000_60%,transparent),linear-gradient(to_bottom,transparent,#000_30%)]" /></div>
      </aside>
      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip">
        {sample ? (
          <div role="status" data-sample className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#6b1d8f] px-4 py-1 text-[13.5px] text-white">
            <span><b>Namuna ma&apos;lumot, haqiqiy emas.</b> <span className="max-md:hidden">Yozilish, mijoz va pullar o&apos;ylab topilgan, saytga ta&apos;sir qilmaydi.</span></span>
            <button type="button" onClick={() => setSalonSample(activeSiteId, false, products)} className="rounded-full bg-white px-3 py-0.5 font-semibold text-[#6b1d8f]">Namunani o&apos;chirish</button>
          </div>
        ) : null}
        <div className="flex items-center gap-[13px] px-[16px] pb-[4px] pt-[12px] md:hidden">
          <button type="button" data-drawer aria-label="Menyu" aria-controls="salon-menu" onClick={() => setOpened(pathname)} className="-ml-2 grid size-[44px] shrink-0 place-items-center text-ink"><Menu className="size-[29px]" /></button>
          <Link href="/kabinet/saytlar" className="flex min-w-0 flex-1 items-center gap-[12px]"><Mark /><span className="min-w-0 leading-[1.25]"><b className="block truncate text-[20px] font-bold tracking-[-0.03em] text-ink">{site.name}</b><span className="text-[15px] text-muted">Go&apos;zallik saloni</span></span></Link>
          <Bells /><Link href="/kabinet/sozlamalar" aria-label="Sozlamalar" className="grid size-[42px] shrink-0 place-items-center rounded-full bg-[#fbe1f6] text-[19px] font-bold text-[#9c1c86]">{(account.name || site.name).trim().slice(0, 1).toUpperCase()}</Link>
        </div>
        <div className="min-w-0 flex-1 px-[16px] py-[12px] max-md:px-[14px]">{children}</div>
        {foot}
      </div>
      <nav aria-label="Asosiy bo'limlar" className="food-nav sticky bottom-0 z-30 flex shrink-0 rounded-t-[22px] bg-white px-[6px] pb-[calc(12px+env(safe-area-inset-bottom))] pt-[13px] shadow-[0_-4px_22px_rgba(120,40,110,.12)] md:hidden">
        {phone.map(({ href, label, icon: Icon, badge }) => <Link key={href} href={href} aria-current={at(href) ? "page" : undefined} className={cn("flex min-w-0 flex-1 flex-col items-center gap-[5px] text-[14.5px] font-medium tracking-[-0.02em]", at(href) ? "text-[#a3208d]" : "text-ink")}><span className="relative"><Icon className="size-[27px]" strokeWidth={1.8} />{badge && waiting ? <span className="absolute -right-[17px] -top-[9px] grid h-[23px] min-w-[25px] place-items-center rounded-full bg-[#a3208d] px-1.5 text-[14px] text-white">{waiting}</span> : null}</span>{label.replace(" (CRM)", "")}</Link>)}
        <button type="button" onClick={() => setOpened(pathname)} className={cn("flex min-w-0 flex-1 flex-col items-center gap-[5px] text-[14.5px] font-medium", phone.some((item) => at(item.href)) ? "text-ink" : "text-[#a3208d]")}><LayoutGrid className="size-[27px]" strokeWidth={1.8} />Boshqa</button>
      </nav>
    </div>
  );
}

function Bells() {
  const fresh = useSalonData().visits.some((visit) => visit.fresh);
  return <Link href="/kabinet/buyurtmalar" aria-label="Yangi yozilishlar" className="relative grid size-[46px] shrink-0 place-items-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgba(150,60,140,.08)]"><Bell className="size-[23px]" strokeWidth={1.8} />{fresh ? <span className="absolute right-[7px] top-[4px] size-[9px] rounded-full bg-[#d81b8c]" /> : null}</Link>;
}

/** Bell and the owner at the right of the page head. */
export function Owner() {
  const { account } = useApp();
  const site = useSite();
  const name = account.name.trim() || site.name;
  return <span className="contents max-md:hidden"><Bells /><Link href="/kabinet/sozlamalar" className="flex h-[46px] max-w-[230px] items-center gap-[11px] rounded-full pr-2"><span className="grid size-[40px] shrink-0 place-items-center rounded-full bg-[#fbe1f6] text-[17px] font-semibold text-[#9c1c86]">{name.slice(0, 1).toUpperCase()}</span><b className="truncate text-[16px] font-semibold text-ink">{name}</b><ChevronDown className="size-[17px] shrink-0" /></Link></span>;
}

/** Page title. On a phone the line under it is dropped, the main action stays beside the title
 *  and the other controls share one even row under it. */
export function Head({ icon: Icon, title, sub, action, children }: { icon?: LucideIcon; title: string; sub: string; action?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 max-md:gap-x-[12px] max-md:gap-y-[12px]">
      {Icon ? <span className="grid size-[52px] shrink-0 place-items-center rounded-[14px] bg-[#fce7f8] text-[#9c1c86] max-md:size-[44px] max-md:rounded-[12px]"><Icon className="size-[31px] max-md:size-[25px]" strokeWidth={1.8} /></span> : null}
      <div className="mr-auto min-w-0 max-md:flex-1"><h1 className="text-[27px] font-bold leading-[1.2] tracking-[-0.035em] text-ink max-md:truncate max-md:text-[24px]">{title}</h1><p className="text-[15.5px] leading-[1.35] tracking-[-0.01em] text-[#4a4f73] max-md:hidden">{sub}</p></div>
      {action}
      {children ? <div className="flex flex-wrap items-center gap-x-4 gap-y-3 max-md:w-full max-md:flex-nowrap max-md:gap-[10px] max-md:*:min-w-0 max-md:*:flex-1">{children}</div> : null}
    </header>
  );
}
/** The page's main button: full size on a computer, a small one beside the title on a phone. */
export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <button type="button" data-new aria-label={label} onClick={onClick} className={cn(mainButton, "h-[48px] px-[26px] text-[16px] max-md:h-[40px] max-md:gap-1.5 max-md:rounded-[12px] max-md:px-[13px] max-md:text-[15px]")}><Plus className="size-[21px] max-md:size-[18px]" /> <span className="max-md:hidden">{label}</span><span className="md:hidden">Yangi</span></button>;
}

export function Box({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-[16px] border border-[#faeef9] shadow-[0_4px_20px_rgba(150,60,140,.06)]", !/(^|\s)bg-/.test(className ?? "") && "bg-white", !/(^|\s)p-/.test(className ?? "") && "p-[18px]", className)}>{children}</section>;
}
export function Name({ icon: Icon, text, sub, right }: { icon: LucideIcon; text: React.ReactNode; sub?: string; right?: React.ReactNode }) {
  return <div className="flex items-start gap-[12px]"><Icon className="mt-[1px] size-[23px] shrink-0 text-[#a3208d]" strokeWidth={1.9} /><div className="min-w-0 flex-1"><h2 className="text-[17.5px] font-semibold leading-[1.4] tracking-[-0.025em] text-ink">{text}</h2>{sub ? <p className="text-[13.5px] text-muted">{sub}</p> : null}</div>{right}</div>;
}
export function Stat({ icon: Icon, label, value, more, gold }: { icon: LucideIcon; label: string; value: React.ReactNode; more?: React.ReactNode; gold?: boolean }) {
  return (
    <Box className="flex min-h-[92px] items-center gap-[14px] p-[11px] max-md:min-h-[82px] max-md:gap-[10px]">
      <span className={cn("grid size-[60px] shrink-0 place-items-center rounded-full max-md:size-[46px]", gold ? "bg-[#fff3dd] text-[#ef8a00]" : "bg-[#fce3f7] text-[#a3208d]")}><Icon className="size-[31px] max-md:size-[25px]" strokeWidth={1.7} /></span>
      <div className="min-w-0 flex-1"><div className="truncate text-[15.5px] font-medium tracking-[-0.02em] text-ink max-md:text-[14.5px]">{label}</div><div className="flex flex-wrap items-center justify-between gap-x-2"><b className="whitespace-nowrap text-[23px] font-bold leading-[1.45] tracking-[-0.04em] text-ink max-md:text-[19px]">{value}</b>{more}</div></div>
    </Box>
  );
}
export const More = ({ href, children }: { href: string; children: React.ReactNode }) => <Link href={href} className="flex items-center gap-1.5 whitespace-nowrap pt-[3px] text-[14.5px] font-medium text-[#a3208d]">{children} <ArrowRight className="size-[16px]" /></Link>;

const LOOK: Record<string, [string, LucideIcon, string]> = {
  keldi: ["Keldi", Check, "bg-[#e0f7e3] text-[#0f8a2c]"],
  kutilmoqda: ["Kutilmoqda", Hourglass, "bg-[#fff2d8] text-[#b96200]"],
  yaqin: ["Yaqinlashmoqda", Clock, "bg-[#f3e8fb] text-[#4a2a6b]"],
  kelmadi: ["Kelmadi", X, "bg-[#ffe3e8] text-[#d3152f]"],
  bekor: ["Bekor qilingan", X, "bg-[#eff0f5] text-[#5b6078]"],
  yangi: ["Yangi", Sparkles, "bg-[#fbe1f6] text-[#9c1c86]"],
};
export const lookOf = (visit: Visit, today: string, now: number) => {
  if (visit.fresh) return "yangi";
  const left = visit.time ? mins(visit.time) - (new Date(now).getHours() * 60 + new Date(now).getMinutes()) : -1;
  return visit.state === "kutilmoqda" && visit.date === today && left >= 0 && left <= 120 ? "yaqin" : visit.state;
};
export function StateChip({ look }: { look: string }) {
  const [text, Icon, color] = LOOK[look];
  return <span className={cn("inline-flex h-[30px] items-center gap-[6px] whitespace-nowrap rounded-full px-[11px] text-[14px] font-medium tracking-[-0.02em]", color)}><Icon className="size-[15px]" strokeWidth={2.4} />{text}</span>;
}

/** The three dots of one visit. */
export function VisitMenu({ visit, data, edit }: { visit: Visit; data: ReturnType<typeof useSalonData>; edit: (visit: Visit) => void }) {
  const [open, setOpen] = useState(false);
  const state = (next: VisitState) => { data.move(visit, next); setOpen(false); };
  const row = "flex h-[40px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[15px] text-ink hover:bg-[#fdeefb]";
  return (
    <span className="relative" onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <button type="button" data-more aria-label={`${visit.name}: amallar`} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-[36px] place-items-center rounded-full text-ink hover:bg-[#fdeefb]"><MoreHorizontal className="size-[20px]" /></button>
      {open ? (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <span className="absolute right-0 top-[38px] z-40 block w-[214px] rounded-[13px] border border-[#f3e2f1] bg-white p-1.5 shadow-[0_14px_36px_rgba(90,20,80,.18)]">
            {visit.fresh ? <button type="button" onClick={() => state("kutilmoqda")} className={row}><CircleCheck className="size-[18px] text-[#a3208d]" /> Tasdiqlash</button> : null}
            {visit.state !== "keldi" ? <button type="button" onClick={() => state("keldi")} className={row}><Check className="size-[18px] text-[#0f8a2c]" /> Keldi</button> : null}
            {visit.state !== "kelmadi" ? <button type="button" onClick={() => state("kelmadi")} className={row}><X className="size-[18px] text-[#d3152f]" /> Kelmadi</button> : null}
            {visit.state !== "kutilmoqda" ? <button type="button" onClick={() => state("kutilmoqda")} className={row}><Hourglass className="size-[18px] text-[#b96200]" /> Kutilmoqda</button> : null}
            <button type="button" onClick={() => { setOpen(false); edit(visit); }} className={row}><Pencil className="size-[18px]" /> Tahrirlash</button>
            {visit.phone ? <a href={`tel:${visit.phone.replace(/\s/g, "")}`} className={row}><Phone className="size-[18px]" /> Qo&apos;ng&apos;iroq</a> : null}
            {visit.state !== "bekor" ? <button type="button" onClick={() => state("bekor")} className={cn(row, "text-[#b3142a]")}><X className="size-[18px]" /> Bekor qilish</button> : visit.number ? null : <button type="button" onClick={() => { data.remove(visit.id); setOpen(false); }} className={cn(row, "text-[#b3142a]")}><Trash2 className="size-[18px]" /> O&apos;chirish</button>}
          </span>
        </>
      ) : null}
    </span>
  );
}

/** Offers the made-up month while the salon is still empty. */
export function Offer() {
  const { activeSiteId, products } = useApp();
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[14px] border border-[#f3dcef] bg-[#fdeefb] px-4 py-2.5 text-[15px] text-ink">
      <Sparkles className="size-5 text-[#a3208d]" /><span className="mr-auto max-md:min-w-[70%] max-md:flex-1">Hali yozilish yo&apos;q, shuning uchun raqamlar bo&apos;sh. Panel to&apos;lganda qanday bo&apos;lishini namuna bilan ko&apos;rib chiqing.</span>
      <button type="button" data-sample-on onClick={() => setSalonSample(activeSiteId, true, products)} className="h-[36px] rounded-full bg-[#a3208d] px-4 text-[14.5px] font-semibold text-white">Namuna bilan ko&apos;rish</button>
    </div>
  );
}

/** Round steps for an axis: five lines that cover the highest value. */
export function stepsOf(top: number, least = 5) {
  const rough = Math.max(top, least) / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 2.5, 5, 10].find((one) => one * power >= rough) ?? 10) * power;
  return [0, 1, 2, 3, 4].map((index) => index * step);
}
export const short = (value: number) => (value >= 1_000_000 ? `${Math.round(value / 100_000) / 10}M` : value >= 1000 ? `${Math.round(value / 1000)}K` : String(value));

/** Pale columns; the chosen one is dark. */
export function Columns({ data, height = 190, width = 500, active = data.length - 1, format = short, every = 1 }: { data: { label: string; value: number }[]; height?: number; width?: number; active?: number; format?: (value: number) => string; every?: number }) {
  const ticks = stepsOf(Math.max(...data.map((one) => one.value)), 4);
  const left = 52;
  const bottom = height - 28;
  const band = (width - left) / data.length;
  const wide = Math.min(38, band * 0.66);
  const y = (value: number) => bottom - (value / ticks[4]) * (bottom - 12);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Ustunli grafik" className="block h-auto w-full">
      {ticks.map((tick) => <g key={tick}><line x1={left - 8} x2={width} y1={y(tick)} y2={y(tick)} stroke="#f4e8f3" /><text x={left - 16} y={y(tick) + 5} fontSize="14" textAnchor="end" fill="#3f4363">{format(tick)}</text></g>)}
      {data.map((one, index) => <g key={index}><rect x={left + band * index + (band - wide) / 2} y={y(one.value)} width={wide} height={Math.max(0, bottom - y(one.value))} rx="5" fill={index === active ? "#9c1c86" : "#f3c5ec"}><title>{`${one.label}: ${format(one.value)}`}</title></rect>{index % every === 0 ? <text x={left + band * (index + 0.5)} y={height - 6} fontSize="13.5" textAnchor="middle" fill="#3f4363">{one.label}</text> : null}</g>)}
    </svg>
  );
}

/** The sum by service category for a list of visits. */
export function byCategory(list: Visit[], categories: Map<string, string>) {
  const sums = new Map<string, number>();
  for (const visit of list) if (visit.state === "keldi") for (const part of visit.parts) { const key = categories.get(part.name) || "Boshqa"; sums.set(key, (sums.get(key) ?? 0) + part.price); }
  const rows = [...sums].filter(([, sum]) => sum > 0).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((sum, [, value]) => sum + value, 0);
  const shown = rows.length > 5 ? [...rows.slice(0, 4), ["Qolganlari", rows.slice(4).reduce((sum, [, value]) => sum + value, 0)] as [string, number]] : rows;
  return { total, rows: shown };
}

const SPANS = [7, 14, 30] as const;

/** Home of the salon cabinet. Every number comes from the visits written in the calendar and on the site. */
export function SalonHome() {
  const data = useSalonData();
  const { visits, today, now, sample, products, masters } = data;
  const { rows: clients } = useClients(visits, today);
  const { account } = useApp();
  const site = useSite();
  const [span, setSpan] = useState<number>(7);
  const [open, setOpen] = useState<Visit | "new" | null>(null);
  const day = (iso: string) => visits.filter((visit) => visit.date === iso && visit.state !== "bekor");
  const todays = day(today);
  const past = day(shift(today, -1));
  const came = (list: Visit[]) => list.filter((visit) => visit.state === "keldi");
  const newOn = (iso: string) => clients.filter((client) => client.list.filter((visit) => visit.date).at(-1)?.date === iso).length;
  const line = Array.from({ length: span }, (_, index) => { const iso = shift(today, index + 1 - span); return { label: shortDate(iso), value: money(day(iso)) }; });
  const total = line.reduce((sum, one) => sum + one.value, 0);
  const earlier = Array.from({ length: span }, (_, index) => money(day(shift(today, index + 1 - span * 2)))).reduce((sum, one) => sum + one, 0);
  const shares = byCategory(visits.filter((visit) => visit.date > shift(today, -span) && visit.date <= today), new Map(products.map((product) => [product.name, product.category.trim()])));
  const minute = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const plan = [...todays].filter((visit) => visit.time).sort((a, b) => a.time.localeCompare(b.time));
  const ahead = plan.findIndex((visit) => mins(visit.time) + visit.minutes > minute);
  const from = Math.max(0, Math.min(plan.length - 4, (ahead < 0 ? plan.length : ahead) - 2));
  const latest = [...visits].sort((a, b) => b.made.localeCompare(a.made)).slice(0, 3);
  const late = todays.filter((visit) => visit.state === "kutilmoqda" && visit.time && mins(visit.time) < minute).length;
  const left = todays.filter((visit) => visit.state === "kutilmoqda").length;
  const fresh = visits.filter((visit) => visit.fresh).length;
  const tomorrow = day(shift(today, 1)).filter((visit) => visit.state === "kutilmoqda" && visit.remind.length && !visit.reminded).length;
  const born = clients.filter((client) => client.birthday && [0, 1, 2, 3].some((gap) => shift(today, gap).slice(5) === client.birthday.slice(5))).length;
  const notes: [LucideIcon, string, string][] = [];
  if (fresh) notes.push([Sparkles, `Saytdan ${fresh} ta yangi yozilish keldi, tasdiqlang.`, "/kabinet/buyurtmalar"]);
  if (late) notes.push([CalendarDays, `${late} ta mijozning vaqti o'tdi: keldimi yoki yo'q, belgilang.`, "/kabinet/kalendar"]);
  else if (left) notes.push([CalendarDays, `Bugun yana ${left} ta mijoz kutilmoqda.`, "/kabinet/kalendar"]);
  if (born) notes.push([Cake, `${born} ta mijozning tug'ilgan kuni yaqin (3 kun ichida).`, "/kabinet/aksiyalar?bolim=xabarlar"]);
  if (tomorrow) notes.push([Send, `Ertaga keladigan ${tomorrow} ta mijozga eslatma yuboring.`, "/kabinet/aksiyalar?bolim=xabarlar"]);
  if (!masters.length) notes.push([Users, "Ustalarni kiriting, kalendar ular bo'yicha ochiladi.", "/kabinet/sozlamalar?bolim=xodimlar"]);
  const quick: [string, LucideIcon, string | null][] = [["Yangi yozilish", CalendarPlus, null], ["Yangi mijoz", Users, "/kabinet/mijozlar?yangi=1"], ["Xizmat qo'shish", Scissors, "/kabinet/menyu?yangi=1"], ["Aksiya yaratish", Tag, "/kabinet/aksiyalar?yangi=1"]];
  const tile = "flex h-[104px] flex-col items-center justify-center gap-[12px] rounded-[14px] text-center text-[15.5px] font-medium leading-[1.2] tracking-[-0.02em]";
  return (
    <>
      <Head title={`Xush kelibsiz, ${account.name.trim().split(/\s+/)[0] || site.name}! 👋`} sub={`${site.name} salonining bugungi holati va asosiy ko'rsatkichlari.`}>
        <Link href="/kabinet/kalendar" className="flex h-[44px] items-center gap-[13px] rounded-[12px] border border-[#f3e2f1] bg-white px-[24px] text-[15px] font-medium text-ink max-md:hidden"><CalendarDays className="size-[20px]" /> Bugun, {shortDate(today)}, {today.slice(0, 4)} <ChevronDown className="size-4" /></Link><Owner />
      </Head>
      {!visits.length && !sample ? <Offer /> : null}
      <div className="mt-[14px] grid grid-cols-2 gap-[14px] max-md:gap-[10px] xl:grid-cols-[316fr_320fr_364fr_318fr]">
        <Stat icon={CalendarDays} label="Bugungi yozilishlar" value={`${todays.length} ta`} more={<Change now={todays.length} before={past.length} />} />
        <Stat icon={CircleCheck} label="Bajarilgan xizmatlar" value={`${came(todays).length} ta`} more={<Change now={came(todays).length} before={came(past).length} />} />
        <Stat icon={Coins} label="Bugungi tushum" value={som(money(todays))} more={<Change now={money(todays)} before={money(past)} />} />
        <Stat icon={Users} label="Yangi mijozlar" value={`${newOn(today)} ta`} more={<Change now={newOn(today)} before={newOn(shift(today, -1))} />} />
      </div>
      <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] xl:grid-cols-[minmax(0,672fr)_minmax(0,687fr)]">
        <section className="relative h-[198px] overflow-hidden rounded-[16px] bg-[linear-gradient(100deg,#fbd8ee,#f9c9e6_55%,#f3b8da)] max-md:hidden">
          <img src="/design/salon/mirror.webp" alt="" className="absolute inset-y-0 right-0 h-full w-[52%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_30%)]" />
          <div className="relative px-[36px] py-[17px] text-ink max-md:px-[20px]"><h2 className="text-[27px] font-bold leading-[1.22] tracking-[-0.035em] max-md:text-[23px]">Salon boshqaruvini<br />bir joyda olib boring</h2><ul className="mt-[8px] space-y-[2px] text-[16px] font-medium tracking-[-0.02em] max-md:text-[15px]">{["Yozilishlar va kalendar", "Mijozlar bazasi (CRM)", "Daromad va analitika", "Marketing va aksiyalar"].map((text) => <li key={text} className="flex items-center gap-[14px]"><Check className="size-[18px] text-[#a3208d]" strokeWidth={2.6} />{text}</li>)}</ul></div>
        </section>
        <Box className="p-[15px]">
          <Name icon={Zap} text="Tezkor amallar" />
          <div className="mt-[14px] grid grid-cols-4 gap-[14px] max-md:gap-[8px]">{quick.map(([text, Icon, href]) => href ? <Link key={text} href={href} className={cn(tile, "border border-[#f7e6f5] bg-white text-ink shadow-[0_2px_10px_rgba(150,60,140,.05)] hover:bg-[#fdf3fc]")}><Icon className="size-[29px] text-[#a3208d]" strokeWidth={1.8} />{text}</Link> : <button key={text} type="button" data-new onClick={() => setOpen("new")} className={cn(tile, "bg-[linear-gradient(160deg,#c451b2,#a3208d)] text-white")}><Icon className="size-[29px]" strokeWidth={1.7} />{text}</button>)}</div>
        </Box>
      </div>
      <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] lg:grid-cols-2 xl:grid-cols-[minmax(0,467fr)_minmax(0,390fr)_minmax(0,487fr)]">
        <Box>
          <Name icon={BarChart3} text="Daromad dinamikasi" right={<span className="relative flex h-[36px] items-center rounded-[10px] border border-[#f0dfee] pl-3 pr-8 text-[14px] font-medium text-ink"><select aria-label="Davr" value={span} onChange={(event) => setSpan(Number(event.target.value))} className="appearance-none bg-transparent outline-none">{SPANS.map((one) => <option key={one} value={one}>So&apos;nggi {one} kun</option>)}</select><ChevronDown className="pointer-events-none absolute right-2.5 size-4" /></span>} />
          <div className="mt-[6px] flex flex-wrap items-center gap-x-[14px]"><b className="text-[23px] font-bold tracking-[-0.04em] text-ink">{som(total)}</b><Change now={total} before={earlier} title={`O'tgan ${span} kunga nisbatan`} />{earlier ? <span className="text-[13px] text-muted">o&apos;tgan {span} kunga nisbatan</span> : null}</div>
          <div className="mt-[6px]"><Columns data={line} height={186} width={440} every={span === 7 ? 1 : span === 14 ? 2 : 5} /></div>
        </Box>
        <Box>
          <Name icon={BarChart3} text="Xizmatlar bo'yicha tushum" />
          {shares.total ? (
            <div className="mt-[18px] flex flex-wrap items-center justify-center gap-x-[16px] gap-y-3">
              <Donut size={160} thickness={30} slices={shares.rows.map(([label, value], index) => ({ label, value, color: SHADES[index] }))}><span><b className="block text-[21px] font-bold leading-tight tracking-[-0.03em] text-ink">{short(shares.total)}</b><span className="text-[14px] font-medium text-ink">so&apos;m</span></span></Donut>
              <ul className="min-w-[150px] flex-1 space-y-[15px] text-[15px] tracking-[-0.02em] text-ink">{shares.rows.map(([label, value], index) => <li key={label} className="flex items-center gap-[9px]"><span className="size-[11px] shrink-0 rounded-full" style={{ background: SHADES[index] }} /><span className="min-w-0 flex-1 truncate">{label}</span><b className="font-semibold">{Math.round((value / shares.total) * 100)}%</b></li>)}</ul>
            </div>
          ) : <p className="py-16 text-center text-[15px] text-muted">Mijoz kelib ketgach, qaysi xizmat ko&apos;p daromad berishi shu yerda chiqadi.</p>}
        </Box>
        <Box className="lg:col-span-2 xl:col-span-1">
          <Name icon={CalendarDays} text="Bugungi jadval" right={<More href="/kabinet/kalendar">Barcha yozilishlar</More>} />
          <div className="mt-[7px]">{plan.slice(from, from + 4).map((visit) => <div key={visit.id} className="flex min-h-[57px] items-center gap-[13px]"><span className="w-[46px] shrink-0 text-[14.5px] leading-[1.35]"><b className="block font-semibold text-ink">{visit.time}</b><span className="text-muted">{until(visit)}</span></span><Face name={visit.name} size={41} /><span className="min-w-0 flex-1 leading-[1.35]"><b className="block truncate text-[15px] font-semibold tracking-[-0.02em] text-ink">{visit.name}</b><span className="block truncate text-[14px] text-[#4a4f73]">{nameOf(visit)}</span></span><StateChip look={lookOf(visit, today, now)} /><VisitMenu visit={visit} data={data} edit={setOpen} /></div>)}</div>
          {!plan.length ? <p className="py-14 text-center text-[15px] text-muted">Bugunga hali hech kim yozilmagan.</p> : null}
        </Box>
      </div>
      <div className="mt-[16px] grid grid-cols-[minmax(0,1fr)] gap-[16px] xl:grid-cols-[minmax(0,778fr)_minmax(0,578fr)]">
        <Box>
          <Name icon={Clock} text="So'nggi yozilishlar" right={<More href="/kabinet/buyurtmalar">Barchasini ko&apos;rish</More>} />
          <div className="mt-[6px]">{latest.map((visit) => <button key={visit.id} type="button" onClick={() => setOpen(visit)} className="grid min-h-[47px] w-full grid-cols-[auto_1.15fr_1.2fr_1fr_.9fr_auto] items-center gap-[13px] rounded-[10px] text-left text-[15px] tracking-[-0.02em] text-ink hover:bg-[#fef5fd] max-md:grid-cols-[auto_1fr_auto_auto] max-md:py-1.5"><Face name={visit.name} size={36} /><span className="min-w-0"><b className="block truncate font-semibold">{visit.name}</b><span className="block truncate text-[13.5px] text-muted md:hidden">{nameOf(visit)}</span></span><span className="truncate max-md:hidden">{nameOf(visit)}</span><span className="truncate max-md:hidden">{visit.date ? `${visit.date === today ? "Bugun" : shortDate(visit.date)}, ${visit.time}` : "Vaqt belgilanmagan"}</span><b className="whitespace-nowrap font-semibold">{visit.price ? som(visit.price) : "—"}</b><span className={cn("grid size-[34px] place-items-center rounded-full", visit.state === "keldi" ? "bg-[#e0f7e3] text-[#0f8a2c]" : visit.state === "kutilmoqda" ? "bg-[#fff2d8] text-[#ef8a00]" : "bg-[#ffe3e8] text-[#d3152f]")}>{visit.state === "keldi" ? <Check className="size-[18px]" /> : visit.state === "kutilmoqda" ? <Clock className="size-[18px]" /> : <X className="size-[18px]" />}</span></button>)}</div>
          {!latest.length ? <p className="py-10 text-center text-[15px] text-muted">Yozilishlar shu yerda chiqadi.</p> : null}
        </Box>
        <Box>
          <Name icon={Bell} text="Eslatmalar" />
          <div className="mt-[13px] space-y-[10px]">{notes.slice(0, 2).map(([Icon, text, href]) => <Link key={text} href={href} className="flex min-h-[46px] items-center gap-[16px] rounded-[12px] border border-[#f7e3f4] bg-[#fef4fd] px-[16px] text-[15.5px] tracking-[-0.02em] text-ink hover:bg-[#fdeafa]"><Icon className="size-[22px] shrink-0 text-[#a3208d]" strokeWidth={1.8} /><span className="flex-1 py-1.5">{text}</span><ChevronRight className="size-[18px]" /></Link>)}</div>
          {!notes.length ? <p className="py-8 text-center text-[15px] text-muted">Hammasi joyida, eslatma yo&apos;q.</p> : null}
        </Box>
      </div>
      {open ? <VisitDialog key={open === "new" ? "new" : open.id} visit={open === "new" ? undefined : open} data={data} clients={clients} close={() => setOpen(null)} /> : null}
    </>
  );
}
