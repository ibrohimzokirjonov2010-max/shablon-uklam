"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown, ArrowRight, ArrowUp, BarChart3, Bell, Bike, CalendarDays, ChefHat, ChevronDown, CircleCheck, CircleHelp, ClipboardList, Clock, Coins, Crown, ExternalLink, Flame, Hamburger, Home, Layers,
  LayoutGrid, Link2, MapPin, Megaphone, Monitor, MoreHorizontal, Motorbike, Pencil, Plus, Settings, ShoppingBag, ShoppingCart, Sparkles, Store, Tag, TicketPercent, TrendingUp, Users, Wallet, X, Zap,
} from "lucide-react";
import { AreaChart, Donut } from "./charts";
import { dishesOf, openAt, rulesOf } from "@/lib/checkout";
import { useApp } from "@/lib/data/store";
import { SampleLayer, setSample, useSample, useShopId } from "@/lib/sample-mode";
import { hallStore } from "@/lib/team";
import { addressOf, buyersOf, dayOf, timeOf, useSite, useWords } from "@/lib/own";
import { PLANS, som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, OrderStatus } from "@/lib/data/types";

/** The restaurant cabinet always wears the same red, as drawn; the colour of the site itself is chosen in Sozlamalar. */
export const RED = "#F2170B";
export const ORANGE = "#FF5A00";
export const FLAME = "linear-gradient(90deg,#ff7d0c,#ff2a08)";
export const useAccent = () => RED;

/** True when the open site is a cafe or fast food: the cabinet then takes the restaurant look. */
export function useFood() {
  const { own, sites, activeSiteId } = useApp();
  return own && sites.find((site) => site.id === activeSiteId)?.niche === "kafe";
}

const menu: { href: string; label: string; icon: LucideIcon; badge?: boolean; only?: boolean }[] = [
  { href: "/kabinet", label: "Bosh sahifa", icon: Home },
  { href: "/kabinet/buyurtmalar", label: "Buyurtmalar", icon: ShoppingCart, badge: true },
  { href: "/kabinet/oshxona", label: "Oshxona (KDS)", icon: ChefHat },
  { href: "/kabinet/menyu", label: "Menyu va taomlar", icon: Hamburger },
  { href: "/kabinet/kategoriyalar", label: "Kategoriyalar", icon: Layers },
  { href: "/kabinet/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/kabinet/yetkazish", label: "Yetkazib berish", icon: Motorbike },
  { href: "/kabinet/stollar", label: "Stol band qilish", icon: CalendarDays },
  { href: "/kabinet/analitika", label: "Analitika", icon: BarChart3 },
  { href: "/kabinet/aksiyalar", label: "Marketing", icon: Megaphone },
  { href: "/kabinet/moliya", label: "Moliya", icon: Wallet },
  { href: "/kabinet/sayt", label: "Sayt", icon: Monitor, only: true },
  { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
  { href: "/kabinet/yordam", label: "Yordam", icon: CircleHelp },
];

function Hexagon() {
  // Har bir belgi o'z gradientini oladi: yashirin yon menyudagi nusxa telefondagi belgini o'chirib qo'ymaydi.
  const id = `food-logo-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 40 44" className="size-[38px] shrink-0 drop-shadow-[0_0_10px_rgba(180,60,255,.55)]" aria-hidden>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3bff" /><stop offset=".55" stopColor="#b02bf0" /><stop offset="1" stopColor="#ef2fc0" /></linearGradient></defs>
      <path d="M20 2 37 12v20L20 42 3 32V12Z" fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="3" strokeLinejoin="round" />
      <text x="20" y="30.5" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">S</text>
    </svg>
  );
}

export const KINDS = ["Fast Food", "Kafe", "Restoran", "Pitsa", "Shirinliklar"];
/** What the owner calls the place; the template tells it until then. */
export const kindOf = (sections: { type: string; data: Record<string, unknown> }[], template = "") => String(sections.find((section) => section.type === "header")?.data.kind || "") || (/coffee|kafe|qahva|choy/i.test(template) ? "Kafe" : "Fast Food");

/** Says plainly that the figures on the screen are made up. */
function SampleStrip() {
  const { activeSiteId, products } = useApp();
  if (!useSample()) return null;
  return (
    <div role="status" data-sample className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#4b1fb8] px-4 py-1 text-[13.5px] text-white max-md:mx-[12px] max-md:mt-[10px] max-md:rounded-full max-md:py-[3px] max-md:text-[12.5px]">
      <span><b>Namuna ma&apos;lumot, haqiqiy emas.</b> <span className="max-md:hidden">Buyurtma, mijoz va pullar o&apos;ylab topilgan, saytga ta&apos;sir qilmaydi.</span></span>
      <button type="button" onClick={() => setSample(activeSiteId, false, products)} className="rounded-full bg-white px-3 py-0.5 font-semibold text-[#4b1fb8]">Namunani o&apos;chirish</button>
    </div>
  );
}

export function FoodShell({ children, foot }: { children: React.ReactNode; foot?: React.ReactNode }) {
  return <SampleLayer><Frame foot={foot}>{children}</Frame></SampleLayer>;
}

function Frame({ children, foot }: { children: React.ReactNode; foot?: React.ReactNode }) {
  const pathname = usePathname();
  const { orders, account, sections, sites, activeSiteId, style } = useApp();
  // Telefonda to'liq menyu chap tomondan ochiladi va boshqa sahifaga o'tganda yopiladi.
  const [opened, setOpened] = useState("");
  const drawer = opened === pathname;
  // iPhone kichik yozuvli maydonga bosilganda butun sahifani kattalashtirib yuboradi: shuni to'xtatamiz.
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
    if (!meta || !/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
    const old = meta.content;
    meta.content = `${old}, maximum-scale=1`;
    return () => { meta.content = old; };
  }, []);
  const site = useSite();
  const dark = pathname === "/kabinet/oshxona";
  const fresh = orders.filter((order) => order.status === "yangi").length;
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  const plan = PLANS.find((item) => item.id === account.plan)?.name ?? "Start";
  const kind = kindOf(sections, sites.find((one) => one.id === activeSiteId)?.template);
  return (
    <div className="food-ui flex min-h-[calc(100vh/var(--base-ui))] bg-[#4a0d0c] max-md:flex-col max-md:bg-[linear-gradient(180deg,#2a0b10,#3d0d12_120px,#2a0b10)]" style={{ ["--food" as string]: RED }}>
      {drawer ? <button type="button" aria-label="Menyuni yopish" onClick={() => setOpened("")} className="fixed inset-0 z-40 bg-black/50 md:hidden" /> : null}
      <aside id="food-menu" onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setOpened(""); }} className={cn("top-0 flex h-[calc(100dvh/var(--base-ui))] w-[270px] shrink-0 flex-col bg-[#2b0d0b] px-[15px] pb-[30px] pt-[12px] text-white max-md:fixed max-md:left-0 max-md:z-50 max-md:w-[320px] max-md:overflow-y-auto max-md:pt-[20px] md:sticky md:z-20 md:h-[calc(100vh/var(--base-ui))]", !drawer && "max-md:hidden")} style={{ backgroundImage: "radial-gradient(30px 130px at 100% 33%, rgba(255,30,20,.7), transparent), radial-gradient(52px 190px at 100% 62%, rgba(255,20,14,.75), transparent), radial-gradient(130px 150px at 100% 100%, rgba(225,10,8,.75), transparent), radial-gradient(420px 260px at 0 0, rgba(130,60,50,.3), transparent), linear-gradient(90deg, #33150f 0, #3a1512 55%, #4a0d0c)" }}>
        <Link href="/" className="flex shrink-0 items-center gap-[11px] px-[11px] pb-[18px]">
          <Hexagon />
          <span className="text-[24px] font-bold tracking-[-0.03em]">Sayt Studio</span>
        </Link>
        <Link href="/kabinet/saytlar" className="mb-[17px] flex h-[56px] shrink-0 items-center gap-[14px] rounded-[12px] bg-white/10 px-[14px]">
          <span className="grid size-[32px] shrink-0 place-items-center overflow-hidden rounded-[8px]">{logo ? <img src={logo} alt="" className="size-full rounded-[8px] bg-white/90 object-contain p-0.5" /> : <Hamburger className="size-[30px] text-[#ffa63d]" strokeWidth={1.9} />}</span>
          <span className="min-w-0 flex-1 leading-[1.2]"><b className="block truncate text-[17px] font-semibold">{site.name}</b><span className="text-[14px] text-white/90">{kind}</span></span>
          <ChevronDown className="size-[18px]" />
        </Link>
        <nav className="side-scroll min-h-0 flex-1 overflow-y-auto max-md:shrink-0 max-md:flex-none">
          {menu.filter((item) => shown(item.href, style.modules)).map((item) => {
            const active = item.href === "/kabinet" ? pathname === "/kabinet" : item.only ? pathname === item.href : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} aria-label={item.label} aria-current={active ? "page" : undefined} className={cn("flex shrink-0 items-center gap-[17px] rounded-[11px] px-[15px] text-[17px] font-medium tracking-[-0.01em] max-md:h-[50px]", active ? "text-white shadow-[0_4px_18px_rgba(255,50,10,.35)] md:h-[44px]" : "text-white/95 hover:bg-white/10 md:h-[41.3px]")} style={active ? { background: FLAME } : undefined}>
                <Icon className="size-[25px]" strokeWidth={1.7} />
                <span className="flex-1 whitespace-nowrap">{item.label}</span>
                {item.badge && fresh ? <span className="grid h-[25px] min-w-[35px] place-items-center rounded-full bg-[#fb1f1f] px-1.5 text-[15px] font-semibold">{fresh}</span> : null}
              </Link>
            );
          })}
        </nav>
        <Link href="/kabinet/tarif" className="mt-3 flex h-[70px] shrink-0 items-center gap-[13px] rounded-[13px] bg-[linear-gradient(100deg,#b8502f,#d8392a_50%,#d71f1c)] px-[16px]">
          <Crown className="size-[36px] text-[#ffb62e]" fill="#ffb62e" strokeWidth={1.6} />
          <span className="flex-1 leading-[1.25]"><b className="block text-[17px] font-semibold">{plan} tarifi</b><span className="text-[13px] text-white/95">Tarifni ko&apos;rish</span></span>
          <ArrowRight className="size-[22px]" />
        </Link>
      </aside>
      <PhoneBar />
      <div className={cn("relative flex min-w-0 flex-1 flex-col overflow-x-clip md:rounded-l-[15px] max-md:rounded-t-[24px]", dark ? "bg-[#150a08]" : "bg-[linear-gradient(180deg,#fff,#f9f8fd_120px,#f7f6fc)]")}><SampleStrip /><div className="relative min-w-0 flex-1 max-md:pt-[8px]">{children}</div>{foot}</div>
      <PhoneNav pathname={pathname} fresh={fresh} more={() => setOpened(pathname)} />
    </div>
  );
}

/** Phone: the brand, the bell and the business, on the dark band above the sheet. Inner screens bring their own way back. */
function PhoneBar() {
  const site = useSite();
  const pathname = usePathname();
  const { orders, sections } = useApp();
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  if (/^\/kabinet\/[^/]+\/[^/]+$/.test(pathname)) return <div aria-hidden className="h-[10px] shrink-0 md:hidden" />;
  return (
    <div className="relative z-10 flex shrink-0 items-center gap-[10px] px-[16px] pb-[12px] pt-[12px] text-white md:hidden">
      <Link href="/" className="mr-auto flex min-w-0 items-center gap-[9px]"><span className="[zoom:.88]"><Hexagon /></span><b className="truncate text-[24px] font-semibold tracking-[-0.03em]">Sayt Studio</b></Link>
      <Link href="/kabinet/buyurtmalar" aria-label="Buyurtmalar" className="relative grid size-[40px] shrink-0 place-items-center"><Bell className="size-[25px]" strokeWidth={1.8} />{orders.some((order) => order.status === "yangi") ? <span className="absolute right-[7px] top-[5px] size-[9px] rounded-full bg-[#fb1f1f] ring-2 ring-[#2a0b10]" /> : null}</Link>
      <Link href="/kabinet/saytlar" className="flex h-[40px] min-w-0 max-w-[176px] items-center gap-[7px] rounded-full bg-white/12 py-1 pl-[4px] pr-[10px]">
        <span className="grid size-[32px] shrink-0 place-items-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#ff9a12,#ff6a06)] text-[17px] font-bold">{logo && !logo.endsWith(".svg") ? <img src={logo} alt="" className="size-full bg-white object-contain p-0.5" /> : site.name.slice(0, 1).toUpperCase()}</span>
        <span className="truncate text-[15px] font-medium">{site.name}</span><ChevronDown className="size-4 shrink-0" />
      </Link>
    </div>
  );
}

/** Sections switched off by the functions chosen when the site was made are hidden; old sites keep everything. */
function shown(href: string, modules?: { delivery?: boolean; promos?: boolean }) {
  if (href === "/kabinet/yetkazish") return modules?.delivery !== false;
  if (href === "/kabinet/aksiyalar") return modules?.promos !== false;
  return true;
}

/** Phone: five places at the bottom, as drawn. The fourth follows the open screen; "Yana" opens the whole menu. */
function PhoneNav({ pathname, fresh, more }: { pathname: string; fresh: number; more: () => void }) {
  const at = (href: string) => (href === "/kabinet" ? pathname === href : pathname.startsWith(href));
  const now = [...menu].reverse().find((item) => at(item.href)) ?? menu[0];
  const stats = menu.find((item) => item.href === "/kabinet/analitika")!;
  const fixed = ["/kabinet", "/kabinet/buyurtmalar", "/kabinet/menyu", "/kabinet/kategoriyalar", "/kabinet/analitika"].includes(now.href);
  const fourth = fixed ? stats : { ...now, label: now.label.replace(" (KDS)", "").replace("Yetkazib berish", "Yetkazish").replace("Stol band qilish", "Stollar") };
  const items = [menu[0], menu[1], { href: "/kabinet/menyu", label: "Menyu", icon: Hamburger }, fourth];
  const look = "flex min-w-0 flex-1 flex-col items-center gap-[5px] text-[14.5px] font-medium tracking-[-0.02em]";
  return (
    <nav aria-label="Asosiy bo'limlar" className="food-nav sticky bottom-0 z-30 flex shrink-0 rounded-t-[22px] bg-[#2b0b10] px-[4px] pb-[calc(12px+env(safe-area-inset-bottom))] pt-[13px] text-white shadow-[0_-4px_22px_rgba(40,0,10,.25)] md:hidden">
      {items.map(({ href, label, icon: Icon }) => {
        const on = href === "/kabinet/menyu" ? at(href) || at("/kabinet/kategoriyalar") : at(href);
        return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={cn(look, on ? "text-[#ffb21f]" : "text-white/92")}><span className="relative"><Icon className="size-[29px]" strokeWidth={1.7} fill={on ? "currentColor" : "none"} fillOpacity={on ? 0.25 : 0} />{href === "/kabinet/buyurtmalar" && fresh ? <span className="absolute -right-[15px] -top-[8px] grid h-[21px] min-w-[23px] place-items-center rounded-full bg-[#fb1f1f] px-1.5 text-[12.5px] font-semibold text-white">{fresh}</span> : null}</span><span className="max-w-full truncate">{label}</span></Link>;
      })}
      <button type="button" data-drawer aria-controls="food-menu" onClick={more} className={cn(look, "text-white/92")}><MoreHorizontal className="size-[29px]" strokeWidth={1.9} />Yana</button>
    </nav>
  );
}

export const paid = (order: Order) => (order.status === "bekor" ? 0 : order.total);
export const dayKey = (order: Order) => (order.at ? dayOf(new Date(order.at)) : "");
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
export const shortDay = (date: Date) => `${date.getDate()} ${MONTHS[date.getMonth()]}`;

/** "10:00 – 23:00" against the clock: null when the hours cannot be read. */
function openNow(hours: string) {
  const match = /(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})/.exec(hours);
  if (!match) return null;
  const [from, to] = [Number(match[1]) * 60 + Number(match[2]), Number(match[3]) * 60 + Number(match[4])];
  const now = new Date();
  const at = now.getHours() * 60 + now.getMinutes();
  return to > from ? at >= from && at < to : at >= from || at < to;
}

export const looks: Record<OrderStatus, [string, string]> = {
  yangi: ["#fb3a0c", "bg-[#ffe7e6] text-[#ef1f1f]"],
  jarayonda: ["#ff9a0c", "bg-[#ffeeda] text-[#f56a00]"],
  tayyor: ["#8b5cf6", "bg-[#efe7ff] text-[#6d3fd6]"],
  yolda: ["#2b86f5", "bg-[#dfeeff] text-[#0f6ff0]"],
  yakunlangan: ["#1aa321", "bg-[#dbf8dc] text-[#11981b]"],
  bekor: ["#98a2b3", "bg-slate-100 text-slate-500"],
};
const marks: Record<OrderStatus, LucideIcon> = { yangi: Bell, jarayonda: ChefHat, tayyor: CircleCheck, yolda: Bike, yakunlangan: CircleCheck, bekor: X };

/** How a restaurant names the steps of an order. */
export const foodStatus: Record<OrderStatus, string> = { yangi: "Yangi", jarayonda: "Tayyorlanmoqda", tayyor: "Tayyor", yolda: "Kuryerda", yakunlangan: "Yetkazildi", bekor: "Bekor qilingan" };

export function StatusChip({ status }: { status: OrderStatus }) {
  const Icon = marks[status];
  return <span className={cn("inline-flex h-[28px] items-center gap-[5px] whitespace-nowrap rounded-full px-[10px] text-[14.5px] font-medium", looks[status][1])}><Icon className="size-[16px]" strokeWidth={2.2} />{foodStatus[status]}</span>;
}

/** Now against the time before, only when there was something before. */
export function Change({ now, before, title = "Kechagiga nisbatan" }: { now: number; before: number; title?: string }) {
  if (!before) return null;
  const change = Math.round(((now - before) / before) * 100);
  if (!change) return null;
  const up = change > 0;
  return (
    <span className={cn("inline-flex h-[25px] items-center gap-0.5 whitespace-nowrap rounded-full px-[8px] text-[13.5px] font-semibold tracking-normal", up ? "bg-[#dbf8dc] text-[#11981b]" : "bg-[#ffe7e6] text-[#e02020]")} title={title}>
      {up ? <ArrowUp className="size-[15px]" strokeWidth={2.6} /> : <ArrowDown className="size-[15px]" strokeWidth={2.6} />}{up ? "+" : ""}{change}%
    </span>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-[16px] shadow-[0_4px_22px_rgba(70,40,90,.07)]", !/(^|\s)bg-/.test(className ?? "") && "bg-white", !/(^|\s)p-/.test(className ?? "") && "p-[18px]", className)}>{children}</section>;
}

export function Title({ icon: Icon, text, sub, right }: { icon: LucideIcon; text: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="size-[27px] shrink-0 text-[color:var(--mark,#ff4d0a)]" strokeWidth={2} fill="currentColor" fillOpacity={0.18} />
      <div className="min-w-0 flex-1"><h2 className="text-[20px] font-bold leading-[1.3] tracking-[-0.025em] text-ink">{text}</h2>{sub ? <p className="text-[15px] leading-[1.35] text-muted">{sub}</p> : null}</div>
      {right}
    </div>
  );
}

/** The coloured square behind an icon. */
export type Tone = "red" | "orange" | "green" | "blue" | "violet";
const TONES: Record<Tone, string> = {
  red: "bg-[linear-gradient(135deg,#fff3f2,#ffe4e4)] text-[#f2170b]",
  orange: "bg-[linear-gradient(135deg,#fff6ea,#ffead2)] text-[#ff7a0a]",
  green: "bg-[linear-gradient(135deg,#effcef,#d9f6da)] text-[#16a523]",
  blue: "bg-[linear-gradient(135deg,#eef5ff,#dbe9ff)] text-[#1f78f2]",
  violet: "bg-[linear-gradient(135deg,#f6f1ff,#e9defe)] text-[#7a3df0]",
};
export function ToneIcon({ icon: Icon, tone = "red", size = 52 }: { icon: LucideIcon; tone?: Tone; size?: number }) {
  return <span className={cn("grid shrink-0 place-items-center rounded-[13px]", TONES[tone])} style={{ width: size, height: size }}><Icon strokeWidth={2.1} fill="currentColor" fillOpacity={0.22} style={{ width: size * 0.58, height: size * 0.58 }} /></span>;
}

/** One figure: icon, name, number, and the change at the right edge. */
export function Tile({ icon, tone, label, value, more, className, phone = "row", brief }: { icon: LucideIcon; tone?: Tone; label: string; value: React.ReactNode; more?: React.ReactNode; className?: string; /** On a phone: beside the icon, four narrow columns, or the change on its own line. */ phone?: "row" | "stack" | "under" | "mini"; /** A shorter name for the narrow phone columns. */ brief?: string }) {
  return (
    <Card className={cn("flex min-h-[82px] items-center gap-[14px] p-[14px]", { row: "max-md:min-h-[74px] max-md:gap-[9px] max-md:p-[10px] max-md:[&_[title]]:h-[23px] max-md:[&_[title]]:px-[6px] max-md:[&_[title]]:text-[12.5px]", stack: "max-md:min-h-[158px] max-md:flex-col max-md:items-start max-md:gap-[7px] max-md:p-[12px]", under: "max-md:items-start max-md:gap-[14px] max-md:p-[13px]", mini: "max-md:min-h-[64px] max-md:gap-[8px] max-md:p-[8px]" }[phone], className)}>
      <span className={cn("shrink-0", { row: "max-md:[zoom:.86]", stack: "max-md:[zoom:.74]", under: "", mini: "max-md:[zoom:.76]" }[phone])}><ToneIcon icon={icon} tone={tone} /></span>
      <div className={cn("min-w-0 flex-1", phone === "stack" && "max-md:flex max-md:w-full max-md:flex-col", phone === "mini" && "max-md:flex max-md:flex-col-reverse")}>
        <div className={cn("whitespace-nowrap text-[15.5px] font-medium text-ink", { row: "max-md:text-[15px] max-md:font-semibold max-md:tracking-[-0.02em]", stack: "max-md:min-h-[39px] max-md:whitespace-normal max-md:leading-[1.25] max-md:tracking-[-0.02em]", under: "", mini: "max-md:text-[13px] max-md:font-normal max-md:tracking-[-0.02em] max-md:text-body" }[phone])}>{brief ? <><span className="max-md:hidden">{label}</span><span className="md:hidden">{brief}</span></> : label}</div>
        <div className={cn("flex flex-wrap items-center justify-between gap-x-1 min-[93.75rem]:flex-nowrap", { row: "", stack: "max-md:mt-[5px] max-md:flex-1 max-md:flex-col max-md:items-start max-md:gap-[5px]", under: "max-md:flex-col max-md:items-start max-md:gap-[3px]", mini: "" }[phone])}><b className={cn("whitespace-nowrap text-[24px] font-bold leading-[1.3] tracking-[-0.035em] text-ink", { row: "max-md:text-[21px]", stack: "max-md:whitespace-normal max-md:text-[21px] max-md:leading-[1.1]", under: "max-md:text-[22px]", mini: "max-md:text-[19px] max-md:leading-[1.15]" }[phone])}>{value}</b>{more}</div>
      </div>
    </Card>
  );
}

/** The business chip of the top bar: opens the list of the owner's sites. */
export function SiteChip() {
  const { sections } = useApp();
  const site = useSite();
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  return (
    <Link href="/kabinet/saytlar" className="flex h-[46px] max-w-[260px] items-center gap-3 rounded-full bg-white py-1 pl-[9px] pr-5 shadow-[0_2px_14px_rgba(70,40,90,.08)]">
      <span className="grid size-[37px] shrink-0 place-items-center overflow-hidden rounded-full text-[19px] font-semibold text-white" style={{ background: "linear-gradient(135deg,#ff8f12,#ff5a06)" }}>{logo ? <img src={logo} alt="" className="size-full bg-white object-contain p-1" /> : site.name.slice(0, 1).toUpperCase()}</span>
      <b className="truncate text-[17px] font-semibold text-ink">{site.name}</b>
      <ChevronDown className="size-[18px] shrink-0 text-ink" />
    </Link>
  );
}

export function BellLink({ dark }: { dark?: boolean }) {
  const { orders } = useApp();
  const fresh = orders.some((order) => order.status === "yangi");
  return <Link href="/kabinet/buyurtmalar" aria-label="Yangi buyurtmalar" className={cn("relative grid size-[46px] shrink-0 place-items-center rounded-full", dark ? "bg-white/10 text-white" : "bg-[#f4f2fa] text-ink")}><Bell className="size-[25px]" strokeWidth={1.8} />{fresh ? <span className="absolute -top-[1px] right-[5px] size-[11px] rounded-full bg-[#fb1f1f]" /> : null}</Link>;
}

/** The page head of every restaurant screen: icon, title, line under it, then the bell and the business. */
export function FoodHead({ icon: Icon, title, sub, brief, children }: { icon: LucideIcon; title: string; sub: string; /** The line under the title on a phone. */ brief?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-center gap-4 max-md:flex-nowrap max-md:gap-[14px]">
      <Icon className="size-[48px] shrink-0 text-[color:var(--mark,#ff6a0a)]" strokeWidth={1.7} fill="currentColor" fillOpacity={0.12} />
      <div className="mr-auto min-w-0 flex-1">
        <h1 className="text-[33px] font-bold leading-[1.15] tracking-[-0.035em] text-ink">{title}</h1>
        <p className="text-[16.5px] text-[#4a4f73] max-md:text-[16px] max-md:leading-[1.3] max-md:tracking-[-0.02em]">{brief ? <><span className="max-md:hidden">{sub}</span><span className="md:hidden">{brief}</span></> : sub}</p>
      </div>
      {children}
      <span className="contents max-md:hidden"><BellLink /><SiteChip /></span>
    </header>
  );
}

/** The site of this business on a tablet, drawn from its own name and dishes. */
function Tablet({ name, image, pictures }: { name: string; image: string; pictures: string[] }) {
  return (
    <div aria-hidden className="hidden h-[146px] w-[156px] shrink-0 overflow-hidden rounded-[12px] border-[5px] border-b-0 border-[#17171c] bg-white shadow-[8px_10px_26px_rgba(60,10,10,.25)] [transform:perspective(600px)_rotateY(-9deg)] sm:block">
      <div className="relative h-[88px] overflow-hidden bg-[linear-gradient(100deg,#210604,#6d0f09)]"><img src={image} alt="" className="absolute inset-y-0 right-0 h-full w-[62%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_45%)]" /><b className="absolute left-2 top-[24px] w-[56%] truncate text-[11.5px] text-white">{name}</b><span className="absolute left-2 top-[44px] h-[3px] w-[44px] rounded bg-white/50" /><span className="absolute left-2 top-[50px] h-[3px] w-[34px] rounded bg-white/35" /><span className="absolute left-2 top-[62px] h-[10px] w-[26px] rounded-full bg-[#ff6a0a]" /></div>
      <div className="grid grid-cols-4 gap-1 p-1.5">{pictures.slice(0, 4).map((one, index) => <span key={index} className="overflow-hidden rounded-[4px] bg-[#f6f3fa]"><img src={one} alt="" className="h-[24px] w-full object-cover" /><span className="mx-1 my-1 block h-[2.5px] rounded bg-slate-300" /></span>)}</div>
    </div>
  );
}

const SPANS = [7, 14, 30] as const;

/** Home of the restaurant cabinet. Every number comes from the orders of this site. */
export function FoodHome() {
  const { orders, products, slug, published, activeSiteId, sections, sites } = useApp();
  const site = useSite();
  const words = useWords();
  const shop = useShopId();
  const sample = useSample();
  const hall = hallStore.use()[shop];
  const [span, setSpan] = useState<number>(7);
  const [now] = useState(() => Date.now());
  const dayAgo = (days: number) => { const date = new Date(now); date.setDate(date.getDate() - days); return date; };
  const ofDay = (key: string) => orders.filter((order) => dayKey(order) === key);
  const ofToday = ofDay(dayOf(dayAgo(0)));
  const ofPast = ofDay(dayOf(dayAgo(1)));
  const income = (list: Order[]) => list.reduce((sum, order) => sum + paid(order), 0);
  const mean = (list: Order[]) => { const real = list.filter((order) => paid(order) > 0); return real.length ? Math.round(income(real) / real.length / 100) * 100 : 0; };
  const week = Array.from({ length: span }, (_, index) => { const date = dayAgo(span - 1 - index); return { label: shortDay(date), value: income(ofDay(dayOf(date))) }; });
  const top = Math.max(...week.map((point) => point.value));
  const rough = top / 5;
  const power = 10 ** Math.floor(Math.log10(rough || 1));
  const step = top ? ([1, 1.5, 2, 2.5, 3, 4, 5, 10].find((one) => one * power >= rough) ?? 10) * power : 1000;
  const edge = dayAgo(7).toISOString();
  const recent = orders.filter((order) => !order.at || order.at > edge);
  const people = buyersOf(orders).length;
  const sold = new Map<string, { qty: number; image: string }>();
  for (const order of recent) if (order.status !== "bekor") for (const item of dishesOf(order)) if (item.price) sold.set(item.name, { qty: (sold.get(item.name)?.qty ?? 0) + item.qty, image: item.image || products.find((product) => product.name === item.name)?.image || "" });
  const best = [...sold].sort((a, b) => b[1].qty - a[1].qty).slice(0, 4);
  const rules = rulesOf(site.style);
  const open = openAt(rules.hours) ?? openNow(site.hours);
  const count = (status: OrderStatus) => ofToday.filter((order) => order.status === status).length;
  const states = (["yangi", "jarayonda", "tayyor", "yolda", "yakunlangan"] as const).filter((status) => status !== "tayyor" || count(status));
  const ownPhoto = site.image && !site.image.startsWith("/");
  const picture = ownPhoto ? site.image : "/design/food/hero.jpg";
  const yes = "rounded-full bg-[#dbf8dc] px-[11px] py-[2px] text-[14.5px] font-semibold text-[#11981b]";
  const no = "rounded-full bg-slate-100 px-[11px] py-[2px] text-[14.5px] font-semibold text-slate-600";

  const quick: [string, string, LucideIcon][] = [
    ["Yangi taom qo'shish", "/kabinet/menyu/taom", Plus],
    ["Menyu tartibini o'zgartirish", "/kabinet/kategoriyalar", LayoutGrid],
    ["Aksiya yaratish", "/kabinet/aksiyalar", Tag],
    ["Promokod qo'shish", "/kabinet/aksiyalar", TicketPercent],
    ["Sayt dizaynini tahrirlash", "/studio/ranglar", Monitor],
  ];

  return (
    <div className="p-4 max-md:flex max-md:flex-col max-md:gap-[12px] max-md:px-[14px] max-md:pt-[6px] md:px-[16px] md:py-[11px]">
      <header className="flex flex-wrap items-center gap-4 max-md:px-[4px] md:pl-[13px]">
        <div className="mr-auto min-w-0">
          <h1 className="text-[30px] font-bold leading-[1.2] tracking-[-0.035em] text-ink max-md:text-[24px]">👋 Xush kelibsiz, {site.name}!</h1>
          <p className="text-[18px] leading-[1.35] text-muted max-md:text-[15px] max-md:pl-[36px]">{kindOf(sections, sites.find((one) => one.id === activeSiteId)?.template)} biznesingizni bitta joydan boshqaring.</p>
        </div>
        <span className="contents max-md:hidden"><BellLink /><SiteChip /></span>
      </header>

      {!orders.length && !sample ? (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[14px] bg-[#f1ecff] max-md:mt-0 px-4 py-2.5 text-[15px] text-ink">
          <Sparkles className="size-5 text-[#6d3fd6]" /><span className="mr-auto max-md:min-w-[70%] max-md:flex-1">Hali buyurtma yo&apos;q, shuning uchun raqamlar bo&apos;sh. Panel to&apos;lganda qanday bo&apos;lishini namuna ma&apos;lumot bilan ko&apos;rib chiqing.</span>
          <button type="button" data-sample-on onClick={() => setSample(activeSiteId, true, products)} className="h-[36px] rounded-full bg-[#6d3fd6] px-4 text-[14.5px] font-semibold text-white">Namuna bilan ko&apos;rish</button>
        </div>
      ) : null}

      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] gap-4 max-md:contents xl:grid-cols-[minmax(0,936fr)_minmax(0,419fr)]">
        <section className="relative h-[174px] overflow-hidden rounded-[18px] text-white max-md:order-1 max-md:h-[180px]" style={{ background: "radial-gradient(60% 120% at 62% 60%, #a3100b, transparent 75%), linear-gradient(100deg, #4a0504, #6d0806 45%, #a80f0a)" }}>
          <img src={picture} alt="" className="absolute inset-y-0 right-0 h-full w-[56%] object-cover [mask-image:linear-gradient(to_right,transparent,#000_22%)] max-md:bottom-0 max-md:top-auto max-md:h-[84%] max-md:w-[66%] max-md:[mask-composite:intersect] max-md:[mask-image:linear-gradient(to_right,transparent,#000_22%),linear-gradient(to_bottom,transparent,#000_30%)]" />
          <div className="relative max-w-[60%] px-[38px] py-[25px] max-md:max-w-[50%] max-md:pl-[22px] max-md:pr-0 max-md:py-[18px]">
            <h2 className="text-[34px] font-bold leading-[1.2] tracking-[-0.035em] max-md:text-[26px] max-md:leading-[1.15]">{published ? "Saytingiz tayyor! 🚀" : "Saytingiz deyarli tayyor 🚀"}</h2>
            <p className="mt-[4px] text-[17.5px] max-md:text-[15px] max-md:leading-[1.25]">{published ? "Mijozlar onlayn buyurtma berishi mumkin." : "Chop eting, shunda mijozlar buyurtma bera oladi."}</p>
            <Link href={published ? `/s/${slug}` : "/studio/chop-etish"} className="mt-[16px] inline-flex h-[43px] items-center gap-3 rounded-full bg-white px-[20px] text-[17px] max-md:mt-[11px] max-md:h-[38px] max-md:text-[16px] font-medium text-ink">{published ? <><ExternalLink className="size-[21px]" /> Saytni ko&apos;rish</> : "Chop etish"} <ArrowRight className="size-[19px]" /></Link>
          </div>
        </section>
        <Card className="flex items-center gap-[18px] max-md:order-6 bg-[linear-gradient(120deg,#fbf9ff,#fdeef0)] p-[16px]">
          <div className="min-w-0 flex-1 space-y-[10px]">
            <span className={cn("inline-flex h-[32px] items-center gap-2 rounded-full px-2 pr-3 text-[16px] font-medium", published ? "bg-[#e6f9e6] text-[#11981b]" : "bg-[#fff1d9] text-[#b86e00]")}><span className={cn("size-[16px] rounded-full", published ? "bg-[#16a523]" : "bg-[#f6a313]")} />{published ? "Sayt faol" : "Qoralama"}</span>
            <Link href={published ? `/s/${slug}` : "/studio/chop-etish"} className="flex h-[40px] items-center gap-2 rounded-[12px] bg-white/75 px-2 text-[16.5px] font-medium text-ink"><Link2 className="size-5 shrink-0" /><span className="min-w-0 flex-1 truncate">{addressOf(slug)}</span><ExternalLink className="size-[18px] shrink-0" /></Link>
            <Link href="/studio" className="flex h-[44px] items-center justify-center gap-3 whitespace-nowrap rounded-full border border-[#f6cfd2] bg-white text-[16.5px] font-medium text-ink"><Pencil className="size-[19px]" /> Saytni tahrirlash</Link>
          </div>
          <Tablet name={site.name} image={picture} pictures={products.filter((product) => product.image).map((product) => product.image)} />
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 max-md:order-2 max-md:mt-0 max-md:gap-[10px] md:gap-[14px] xl:grid-cols-[minmax(0,296fr)_minmax(0,362fr)_minmax(0,333fr)_minmax(0,337fr)]">
        <Tile icon={ShoppingBag} label={`Bugungi ${words.list.toLowerCase()}`} value={`${ofToday.length} ta`} more={<Change now={ofToday.length} before={ofPast.length} />} />
        <Tile icon={Coins} label="Bugungi tushum" value={som(income(ofToday))} more={<Change now={income(ofToday)} before={income(ofPast)} />} />
        <Tile icon={TrendingUp} label="O'rtacha chek" value={mean(orders) ? som(mean(ofToday) || mean(orders)) : "—"} more={<Change now={mean(ofToday)} before={mean(ofToday) ? mean(ofPast) : 0} />} />
        <Tile icon={Users} label="Jami mijozlar" value={`${people} ta`} more={<Change now={people} before={buyersOf(orders.filter((order) => order.at && order.at <= edge)).length} title="Bir hafta oldingiga nisbatan" />} />
      </div>

      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] gap-[14px] max-md:contents xl:grid-cols-[minmax(0,582fr)_minmax(0,448fr)_minmax(0,311fr)]">
        <Card className="max-md:order-3 max-md:p-[14px]">
          <Title icon={BarChart3} text="Savdo dinamikasi" sub={`So'nggi ${span} kunlik tushum (so'm)`} right={<label className="relative flex h-[34px] items-center rounded-[10px] border border-line pl-3 pr-8 text-[14.5px] text-body"><select aria-label="Davr" value={span} onChange={(event) => setSpan(Number(event.target.value))} className="appearance-none bg-transparent outline-none">{SPANS.map((one) => <option key={one} value={one}>So&apos;nggi {one} kun</option>)}</select><ChevronDown className="pointer-events-none absolute right-2.5 size-4 text-ink" /></label>} />
          <div className="mt-2">
            <AreaChart data={week} ticks={[0, 1, 2, 3, 4, 5].map((index) => index * step)} format={(value) => value.toLocaleString("ru-RU").replace(/\s/g, " ")} color={ORANGE} width={546} height={204} font={12.5} dots={span === 7} active={span - 1} labelEvery={span === 7 ? 1 : span === 14 ? 2 : 5} pill={top ? som(week[span - 1].value) : undefined} />
          </div>
        </Card>
        <Card className="max-md:order-5 max-md:p-[14px]">
          <Title icon={ShoppingBag} text={`So'nggi ${words.list.toLowerCase()}`} right={<Link href="/kabinet/buyurtmalar" className="flex items-center gap-1.5 whitespace-nowrap pt-1 text-[14.5px] font-medium text-[#6a4ff0]">Barchasini ko&apos;rish <ArrowRight className="size-4" /></Link>} />
          <div className="mt-[6px] divide-y divide-line/60">
            {orders.slice(0, 4).map((order) => (
              <Link key={order.id} href="/kabinet/buyurtmalar" className="flex h-[52px] items-center gap-3 text-[15.5px]">
                <b className="w-[56px] shrink-0 truncate font-semibold">#{order.number}</b>
                <span className="w-[42px] shrink-0 truncate text-muted">{timeOf(order).replace(/^.*, /, "")}</span>
                <b className="flex-1 truncate font-semibold">{som(order.total)}</b>
                <span className="flex justify-center md:w-[148px] max-md:w-[148px]"><StatusChip status={order.status} /></span>
                <ArrowRight className="size-[17px] shrink-0 text-ink" />
              </Link>
            ))}
            {!orders.length ? <p className="py-10 text-center text-[15px] text-muted">{words.empty}</p> : null}
          </div>
        </Card>
        <Card className="max-md:hidden">
          <div className="flex items-center gap-3"><Zap className="size-[26px] text-[#ff9a0c]" fill="#ff7a0a" /><h2 className="text-[20px] font-bold tracking-[-0.025em] text-ink">Tezkor amallar</h2></div>
          <div className="mt-[9px] space-y-[6px]">
            {quick.map(([label, href, Icon], index) => (
              <Link key={label} href={href} className={cn("flex h-[38px] items-center gap-[21px] whitespace-nowrap rounded-[11px] px-[17px] text-[16px] font-medium", index ? "bg-[#f6f3fd] text-ink hover:bg-[#efeafb]" : "text-white")} style={index ? undefined : { background: FLAME }}>
                <Icon className="size-[23px]" strokeWidth={1.9} /> {label}
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-[14px] grid grid-cols-[minmax(0,1fr)] gap-[14px] max-md:order-4 max-md:mt-0 max-md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-md:gap-[10px] xl:grid-cols-[minmax(0,620fr)_minmax(0,365fr)_minmax(0,356fr)]">
        <Card className="max-md:col-span-2 max-md:p-[12px] max-md:[&_h2]:text-[17px]">
          <Title icon={Flame} text="Eng ko'p sotilgan taomlar" sub="So'nggi 7 kun" right={<Link href="/kabinet/analitika" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#f1efff] px-2.5 py-1 text-[13.5px] font-medium text-[#5b45e0] md:hidden">Barchasini ko&apos;rish <ArrowRight className="size-3.5" /></Link>} />
          {best.length ? (
            <div className="mt-[10px] grid grid-cols-2 gap-[11px] max-md:grid-cols-4 max-md:gap-[7px] md:grid-cols-4">
              {best.map(([name, { qty, image }], index) => (
                <div key={name} className="overflow-hidden rounded-[12px] bg-white shadow-[0_2px_10px_rgba(70,40,90,.13)]">
                  <div className="relative h-[97px] bg-[#f6efe9] max-md:h-[62px]">{image ? <img src={image} alt="" className="size-full object-cover" /> : null}<span className="absolute right-[4px] top-0 rounded-b-[10px] px-[10px] py-[2px] text-[15px] font-semibold text-white max-md:px-[6px] max-md:text-[12px]" style={{ background: index ? "#7476cf" : "#f08a00" }}>#{index + 1}</span></div>
                  <div className="min-w-0 px-3 py-[7px] leading-[1.35] max-md:px-[6px] max-md:py-[5px]"><b className="block truncate text-[15.5px] font-semibold text-ink max-md:text-[12.5px]">{name}</b><span className="text-[15px] text-muted max-md:text-[12.5px]">{qty} ta</span></div>
                </div>
              ))}
            </div>
          ) : <p className="py-12 text-center text-[15px] text-muted">Hali sotuv yo&apos;q. Taomlar buyurtma qilinganda reyting shu yerda chiqadi.</p>}
        </Card>
        <Card className="max-md:col-span-2 max-md:p-[14px] max-md:[&_h2]:text-[17px]">
          <div className="flex items-center gap-3"><ClipboardList className="size-[27px] shrink-0 text-[#ff5a0a]" /><h2 className="text-[20px] font-bold tracking-[-0.025em] text-ink">{words.list} holati <span className="text-[17px] font-medium max-md:hidden">(bugun)</span></h2></div>
          <div className="mt-[14px] flex flex-wrap items-center gap-[12px] max-md:flex-nowrap max-md:gap-[7px]">
            <span className="shrink-0 max-md:[zoom:.8]"><Donut size={147} thickness={25} slices={ofToday.length ? states.map((status) => ({ label: foodStatus[status], value: count(status), color: looks[status][0] })) : [{ label: "Bo'sh", value: 1, color: "#efeaf4" }]}>
              <span className="text-center"><b className="block text-[27px] font-bold leading-none">{ofToday.length}</b><span className="text-[16px] font-medium">ta</span></span>
            </Donut></span>
            <ul className={cn("min-w-0 flex-1 text-[15.5px] max-md:text-[14.5px] md:min-w-[150px] max-md:[&_li]:gap-[6px] max-md:[&_li>span:first-child]:size-[9px]", states.length > 4 ? "space-y-[8px]" : "space-y-[14px]")}>
              {states.map((status) => <li key={status} className="flex items-center gap-[9px]"><span className="size-[12px] shrink-0 rounded-full" style={{ background: looks[status][0] }} /><span className="flex-1 whitespace-nowrap">{foodStatus[status]}</span><b className="whitespace-nowrap font-semibold">{count(status)} ta</b></li>)}
            </ul>
          </div>
        </Card>
        <Card className="max-md:hidden">
          <div className="flex items-center gap-3"><Store className="size-[27px] text-[#ff5a0a]" fill="currentColor" fillOpacity={0.18} /><h2 className="text-[20px] font-bold tracking-[-0.025em] text-ink">Restoran holati</h2></div>
          <ul className="mt-[8px] divide-y divide-line/60 text-[15.5px] [&>li]:flex [&>li]:min-h-[40px] [&>li]:items-center [&>li]:gap-[13px]">
            <li><Clock className="size-[21px] shrink-0" /><span className="flex-1">Ish vaqti</span><b className="text-right font-medium">{site.hours.replace(/^Har kuni,?\s*/i, "") || "—"}</b>{open === null ? null : <span className={open ? yes : no}>{open ? "Ochiq" : "Yopiq"}</span>}</li>
            <li><MapPin className="size-[21px] shrink-0" /><span className="flex-1">Manzil</span><span className="max-w-[64%] truncate text-right text-muted">{site.address || "—"}</span></li>
            <li><Motorbike className="size-[21px] shrink-0" /><Link href="/kabinet/yetkazish" className="flex-1">Yetkazib berish</Link><span className={rules.delivery ? yes : no}>{rules.delivery ? "Faol" : "O'chiq"}</span></li>
            <li><CalendarDays className="size-[21px] shrink-0" /><Link href="/kabinet/stollar" className="flex-1">Stol band qilish</Link><span className={hall?.tables ? yes : no}>{hall?.tables ? "Faol" : "Sozlanmagan"}</span></li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
