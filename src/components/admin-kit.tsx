"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Banknote,
  BarChart3,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Coffee,
  CreditCard,
  Crown,
  Dumbbell,
  FileSpreadsheet,
  Filter,
  Gem,
  Globe,
  Home,
  Landmark,
  Laptop,
  Layers,
  LayoutGrid,
  Megaphone,
  MessageSquareMore,
  Rocket,
  Scissors,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Tag,
  Users,
  Utensils,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "./logo";
import { HangerIcon, MedicalIcon, PerfumeIcon } from "./icons";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const nav: { href: string; label: string; icon: LucideIcon; badge?: string }[] = [
  { href: "/admin", label: "Umumiy", icon: Home },
  { href: "/admin/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/admin/saytlar", label: "Saytlar", icon: Layers },
  { href: "/admin/tolovlar", label: "To'lovlar", icon: CreditCard },
  { href: "/admin/tariflar", label: "Tariflar", icon: Tag },
  { href: "/admin/domenlar", label: "Domenlar", icon: Globe },
  { href: "/admin/shablonlar", label: "Shablonlar", icon: LayoutGrid },
  { href: "/admin/murojaatlar", label: "Murojaatlar", icon: MessageSquareMore, badge: "12" },
  { href: "/admin/ai", label: "AI sarfi", icon: Sparkles },
  { href: "/admin/elonlar", label: "E'lonlar", icon: Megaphone },
  { href: "/admin/leadlar", label: "Leadlar", icon: Filter },
  { href: "/admin/hisobotlar", label: "Hisobotlar", icon: BarChart3 },
  { href: "/admin/jamoa", label: "Jamoa", icon: Users },
  { href: "/admin/tizim", label: "Tizim holati", icon: Activity },
  { href: "/admin/sozlamalar", label: "Sozlamalar", icon: Settings },
];

export function AdminSidebar({ dim = false }: { dim?: boolean }) {
  const pathname = usePathname();
  return (
    <aside
      className={cn(
        "sticky top-0 z-30 flex shrink-0 bg-[linear-gradient(180deg,#04122b,#071a3c)] text-white max-lg:items-center max-lg:gap-2 max-lg:overflow-x-auto max-lg:px-3 max-lg:py-2 lg:h-[calc(100vh/var(--ui))] lg:w-[198px] lg:flex-col lg:px-[7px] lg:pb-3 lg:pt-2.5",
        dim && "opacity-60 blur-[1px]",
      )}
    >
      <Link href="/admin" className="shrink-0 px-2.5"><Logo size={29} tone="light" className="max-lg:[&>span]:hidden lg:[&>span]:text-[18px]" /></Link>
      <span className="mx-auto mt-1.5 inline-flex shrink-0 items-center gap-2 rounded-[9px] border border-[#e5344a] bg-[#4a1024]/70 px-3 py-1 text-[13px] font-medium text-[#ffd9de] max-lg:hidden">
        <Crown className="size-4 text-[#ff7486]" /> Super-admin
      </span>
      <nav className="flex gap-1 lg:mt-3.5 lg:min-h-0 lg:flex-1 lg:flex-col lg:gap-[1px] lg:overflow-y-auto">
        {nav.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "flex h-[38px] shrink-0 items-center gap-4 rounded-[9px] px-4 text-[13.5px] font-medium",
                active ? "bg-[linear-gradient(180deg,#1f7bff,#0052ee)] text-white" : "text-white/85 hover:bg-white/[0.07]",
              )}
            >
              <Icon className="size-[19px] shrink-0" strokeWidth={1.8} />
              <span className="flex-1 whitespace-nowrap max-lg:hidden">{item.label}</span>
              {item.badge ? <span className="rounded-full bg-primary px-2 py-px text-[12px] font-semibold text-white ring-1 ring-white/20">{item.badge}</span> : null}
            </Link>
          );
        })}
      </nav>
      <div className="relative mx-1 mt-2 hidden h-[62px] shrink-0 overflow-hidden rounded-[11px] border border-white/10 bg-white/[0.07] [@media(min-height:900px)]:lg:block">
        <svg viewBox="0 0 170 62" className="absolute inset-0 size-full" aria-hidden><path d="M0 52C30 40 60 44 88 52S140 30 170 26V62H0Z" fill="#0b58d8" opacity=".55" /></svg>
        <div className="relative flex items-center gap-3 p-2.5">
          <Rocket className="size-6" strokeWidth={1.7} />
          <span className="text-[12px] leading-snug">Platforma holati<span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#2ddb79]" /> Ishlamoqda</span></span>
        </div>
      </div>
    </aside>
  );
}

export function AdminShell({
  title,
  subtitle,
  icon: Icon,
  search,
  tools,
  header,
  children,
  contentClassName,
  side,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  search?: string;
  tools?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  contentClassName?: string;
  side?: ReactNode;
}) {
  const { toast } = useApp();
  return (
    <div className="admin-ui flex min-h-screen text-[13px] max-lg:flex-col">
      <style>{`nextjs-portal{display:none!important}`}</style>
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <header className="flex min-h-[56px] items-center gap-3 border-b max-xl:flex-wrap border-[#e6edf8] bg-white/70 px-[18px] py-1.5 backdrop-blur">
          {header ?? (
            <>
              {Icon ? <Icon className="size-9 shrink-0 text-primary" strokeWidth={1.8} /> : null}
              <div className="min-w-0">
                <h1 className="truncate text-[22px] font-extrabold leading-tight text-ink">{title}</h1>
                {subtitle ? <p className="truncate text-[13px] text-body">{subtitle}</p> : null}
              </div>
            </>
          )}
          <div className="ml-auto flex shrink-0 items-center gap-4">
            {tools}
            {search ? (
              <label className="hidden h-[33px] w-[288px] items-center gap-2.5 rounded-[9px] border border-[#cbd7ee] bg-white px-3 focus-within:border-primary xl:flex">
                <Search className="size-[17px] text-ink" />
                <input placeholder={search} className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-body" />
                <kbd className="whitespace-nowrap font-sans text-[12px] text-ink">Ctrl + K</kbd>
              </label>
            ) : null}
            <button className="relative text-ink" aria-label="Bildirishnomalar" onClick={() => toast("info", "Yangi bildirishnomalar: 9+")}>
              <Bell className="size-[23px]" strokeWidth={1.8} />
              <span className="absolute -right-2.5 -top-2 rounded-full bg-[#e8112d] px-1 text-[10px] font-semibold leading-[15px] text-white">9+</span>
            </button>
            <Link href="/yordam" aria-label="Yordam" className="text-ink"><CircleHelp className="size-[24px]" strokeWidth={1.8} /></Link>
            <span className="flex items-center gap-2.5 border-l border-line pl-4 text-ink">
              <span className="grid size-[34px] place-items-center rounded-full bg-primary text-[15px] font-semibold text-white">A</span>
              <span className="text-[13px] font-semibold leading-tight max-sm:hidden">Admin<span className="block text-[12.5px] font-normal">Super-admin</span></span>
              <ChevronDown className="size-4" />
            </span>
          </div>
        </header>
        <div className="flex items-start gap-3 max-xl:flex-col">
          <div className={cn("w-full min-w-0 flex-1", contentClassName ?? "space-y-2.5 px-[14px] pb-4 pt-2.5")}>{children}</div>
          {side}
        </div>
      </div>
    </div>
  );
}

/** White card used everywhere in the panel. */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("rounded-[14px] border border-[#e3ebf9] bg-white shadow-[0_2px_10px_rgba(22,45,106,0.05)]", className)}>{children}</section>;
}

export function CardTitle({ icon: Icon, title, text, right, tone = "text-primary" }: { icon?: LucideIcon; title: ReactNode; text?: string; right?: ReactNode; tone?: string }) {
  return (
    <div className="flex items-center gap-3">
      {Icon ? <Icon className={cn("size-6 shrink-0", tone)} strokeWidth={1.9} /> : null}
      <div className="min-w-0">
        <h2 className="text-[15.5px] font-bold tracking-tight text-ink">{title}</h2>
        {text ? <p className="text-[12px] leading-snug text-body">{text}</p> : null}
      </div>
      {right ? <div className="ml-auto flex items-center gap-2">{right}</div> : null}
    </div>
  );
}

const trendTones = {
  up: "bg-[#def8e7] text-[#0a8a3e]",
  bad: "bg-[#ffe3e5] text-[#dc1c33]",
  warn: "bg-[#ffeed9] text-[#d96a00]",
};

export function Trend({ children, dir = "up", tone = "up" }: { children: ReactNode; dir?: "up" | "down" | "flat"; tone?: keyof typeof trendTones }) {
  const Icon = dir === "up" ? ArrowUp : dir === "down" ? ArrowDown : ArrowRight;
  return <span className={cn("inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold", trendTones[tone])}><Icon className="size-3.5" /> {children}</span>;
}

const kpiTones = {
  blue: { card: "from-white to-[#edf4ff]", tile: "bg-[#dfebff] text-primary" },
  green: { card: "from-white to-[#eafbf1]", tile: "bg-[#d9f7e5] text-[#0a9447]" },
  purple: { card: "from-white to-[#f2effe]", tile: "bg-[#e9e2ff] text-[#5b2be0]" },
  orange: { card: "from-white to-[#fff4e6]", tile: "bg-[#ffecd5] text-[#e87500]" },
  red: { card: "from-white to-[#ffecee]", tile: "bg-[#ffdfe2] text-[#e11931]" },
};
export type KpiTone = keyof typeof kpiTones;

export function Kpi({ icon: Icon, label, value, hint, trend, tone = "blue", small }: { icon: LucideIcon; label: string; value: ReactNode; hint?: string; trend?: ReactNode; tone?: KpiTone; small?: boolean }) {
  return (
    <article className={cn("flex min-w-0 flex-col rounded-[13px] border border-[#e0e9f9] bg-gradient-to-b px-3.5 py-2.5 shadow-[0_2px_10px_rgba(22,45,106,0.05)]", kpiTones[tone].card)}>
      <div className="flex items-center gap-3">
        <span className={cn("grid size-[34px] shrink-0 place-items-center rounded-[10px]", kpiTones[tone].tile)}><Icon className="size-[21px]" strokeWidth={1.9} /></span>
        <span className="text-[12.8px] font-semibold leading-[1.15] text-ink">{label}</span>
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-1.5">
        <span className={cn("whitespace-nowrap font-extrabold leading-tight tracking-tight text-ink", small ? "text-[20px]" : "text-[25px]")}>{value}</span>
        {trend}
      </div>
      {hint ? <div className="truncate text-[12px] text-body">{hint}</div> : null}
    </article>
  );
}

/** Labelled filter. The label sits above, or inside the control when `inline`. */
export function FilterSelect({ label, options = ["Barchasi"], inline, icon: Icon, className, value, onChange }: { label?: string; options?: string[]; inline?: boolean; icon?: LucideIcon; className?: string; value?: string; onChange?: (value: string) => void }) {
  const [own, setOwn] = useState(options[0]);
  const current = value ?? own;
  return (
    <label className={cn("block min-w-0", className)}>
      {label && !inline ? <span className="mb-1 block whitespace-nowrap text-[12.5px] font-medium text-ink">{label}</span> : null}
      <span className="relative flex h-[33px] items-center gap-2 rounded-[8px] border border-[#cbd7ee] bg-white pl-3 pr-2.5 text-[12.5px] text-ink">
        {Icon ? <Icon className="size-4 shrink-0" /> : null}
        {inline && label ? <span className="whitespace-nowrap">{label}:</span> : null}
        <span className="min-w-0 flex-1 truncate font-medium">{current}</span>
        <ChevronDown className="size-4 shrink-0" />
        <select
          aria-label={label ?? current}
          value={current}
          onChange={(event) => {
            setOwn(event.target.value);
            onChange?.(event.target.value);
          }}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        >
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </span>
    </label>
  );
}

export function SearchBox({ placeholder, className, value, onChange }: { placeholder: string; className?: string; value?: string; onChange?: (value: string) => void }) {
  return (
    <label className={cn("flex h-[33px] min-w-0 items-center gap-2.5 rounded-[8px] border border-[#cbd7ee] bg-white px-3 focus-within:border-primary", className)}>
      <Search className="size-4 shrink-0 text-ink" />
      <input value={value} onChange={(event) => onChange?.(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-[12.5px] text-ink outline-none placeholder:text-body" />
    </label>
  );
}

const btn = {
  primary: "bg-primary text-white",
  outline: "border border-[#bcd0f7] bg-white text-[#0b2fa8] hover:bg-[#f3f7ff]",
  dark: "border border-[#cbd7ee] bg-white text-ink hover:bg-slate-50",
  green: "border border-[#b9ebcb] bg-[#e6fbee] text-[#0a7a38] hover:bg-[#d6f6e2]",
  danger: "border border-[#ffc4ca] bg-[#ffe9eb] text-[#dc1c33] hover:bg-[#ffdcdf]",
};

export function Btn({ tone = "outline", className, children, size = "md", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof btn; size?: "sm" | "md" | "lg" }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-[26px] rounded-[7px] px-2.5 text-[12px]" : size === "lg" ? "h-[40px] rounded-[10px] px-5 text-[14.5px]" : "h-[33px] rounded-[8px] px-3.5 text-[13px]",
        btn[tone],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ExcelButton({ label = "Excel", name = "hisobot", rows, className }: { label?: string; name?: string; rows: (string | number)[][]; className?: string }) {
  const { toast } = useApp();
  return (
    <Btn
      tone="green"
      className={className}
      onClick={() => {
        const body = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(";")).join("\r\n");
        const url = URL.createObjectURL(new Blob(["﻿", body], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = `${name}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast("success", "Jadval yuklab olindi (Excel ochadi)");
      }}
    >
      <FileSpreadsheet className="size-[17px]" /> {label}
    </Btn>
  );
}

export function Tick({ on, onChange, label }: { on: boolean; onChange?: () => void; label?: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={label ?? "Tanlash"}
      onClick={(event) => {
        event.stopPropagation();
        onChange?.();
      }}
      className={cn("grid size-[17px] shrink-0 place-items-center rounded-[4px] border-[1.5px]", on ? "border-primary bg-primary text-white" : "border-[#9fb0cf] bg-white")}
    >
      {on ? <Check className="size-3" strokeWidth={3.4} /> : null}
    </button>
  );
}

export function CountTabs<T extends string>({ value, onChange, items }: { value: T; onChange: (next: T) => void; items: { id: T; label: string; count?: string; dot?: string; icon?: LucideIcon; iconTone?: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => {
        const active = item.id === value;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative inline-flex h-[39px] items-center gap-2.5 overflow-hidden rounded-[10px] border px-4 text-[13.5px] font-semibold",
              active ? "border-[#cfe0ff] bg-white text-primary shadow-[0_4px_14px_rgba(0,96,255,0.12)] after:absolute after:inset-x-0.5 after:bottom-0 after:h-[3px] after:rounded-full after:bg-primary" : "border-[#e3ebf9] bg-white text-ink hover:border-[#bcd0f7]",
            )}
          >
            {Icon ? <Icon className={cn("size-[18px]", active ? "" : item.iconTone)} /> : item.dot ? <span className="size-[9px] rounded-full" style={{ background: item.dot }} /> : null}
            {item.label}
            {item.count ? <span className={cn("rounded-full px-2 py-0.5 text-[12.5px]", active ? "bg-primary text-white" : "bg-[#e9effb] text-ink")}>{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const bizLook: Record<string, { icon: React.ComponentType<{ className?: string }>; tone: string }> = {
  Kiyim: { icon: ShoppingBag, tone: "bg-[#e2edff] text-[#1a34d8]" },
  Atir: { icon: PerfumeIcon, tone: "bg-[#f0e4ff] text-[#7a1fe0]" },
  Kafe: { icon: Coffee, tone: "bg-[#ffece2] text-[#ea3a12]" },
  Klinika: { icon: MedicalIcon, tone: "bg-[#dcf8e7] text-[#0a9447]" },
  Salon: { icon: Scissors, tone: "bg-[#ffe6f8] text-[#8a1fd0]" },
  Elektronika: { icon: Laptop, tone: "bg-[#e0eeff] text-[#0b5cf0]" },
  Sport: { icon: Dumbbell, tone: "bg-[#eee5ff] text-[#5b1fd0]" },
  "Uy jihozlari": { icon: Home, tone: "bg-[#fff0e0] text-[#ef7d0b]" },
  Restoran: { icon: Utensils, tone: "bg-[#ffe5e5] text-[#e02020]" },
};

export function BizIcon({ niche, size = 34 }: { niche: string; size?: number }) {
  const look = bizLook[niche] ?? bizLook.Kiyim;
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-[9px]", look.tone)} style={{ width: size, height: size }}>
      <span style={{ width: size * 0.6, height: size * 0.6 }}><look.icon className="size-full" /></span>
    </span>
  );
}

const nicheIcons: Record<string, React.ComponentType<{ className?: string }>> = { Kiyim: HangerIcon, Atir: PerfumeIcon, Kafe: Coffee, Klinika: MedicalIcon, Salon: Scissors, Elektronika: ShoppingCart, Sport: Dumbbell, "Uy jihozlari": Home };

export function NichePill({ niche }: { niche: string }) {
  const Icon = nicheIcons[niche] ?? LayoutGrid;
  return <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#eaf1ff] px-2.5 py-1 text-[12px] font-medium text-ink"><Icon className="size-4" /> {niche}</span>;
}

const planLook = {
  start: { label: "Start", icon: Zap, tone: "bg-[#e3eeff] text-[#0b4fe0]" },
  biznes: { label: "Biznes", icon: Crown, tone: "bg-[#ffeed9] text-[#d96a00]" },
  pro: { label: "Pro", icon: Gem, tone: "bg-[#f0e4ff] text-[#7a1fe0]" },
};

export function PlanPill({ plan, suffix }: { plan: keyof typeof planLook; suffix?: string }) {
  const look = planLook[plan];
  return <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] px-2 py-[3px] text-[12px] font-semibold", look.tone)}><look.icon className="size-[15px]" /> {look.label}{suffix ? ` ${suffix}` : ""}</span>;
}

const pillTones = {
  green: "bg-[#def8e7] text-[#0a7a38]",
  orange: "bg-[#ffeed9] text-[#d96a00]",
  red: "bg-[#ffe3e5] text-[#dc1c33]",
  gray: "bg-[#e6ebf5] text-[#2b3557]",
  blue: "bg-[#dfebff] text-primary",
  purple: "bg-[#efe3ff] text-[#7a1fe0]",
};

export function Pill({ tone = "green", icon: Icon, dot = !Icon, children, className }: { tone?: keyof typeof pillTones; icon?: LucideIcon; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-[3px] text-[12px] font-medium", pillTones[tone], className)}>
      {Icon ? <Icon className="size-[15px]" /> : dot ? <span className="size-2 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function PayBadge({ name }: { name: string }) {
  const tile = "grid size-[18px] shrink-0 place-items-center text-[11px] font-extrabold text-white";
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      {name === "Click" ? (
        <span className={cn(tile, "rounded-full bg-[#0a6cff]")}><span className="size-[7px] rounded-full border-2 border-white" /></span>
      ) : name === "Payme" ? (
        <span className={cn(tile, "rounded-[5px] bg-[#10c4b5]")}>P</span>
      ) : name === "Uzum" ? (
        <span className={cn(tile, "rounded-full bg-[#7000ff]")}>U</span>
      ) : name === "Naqd" ? (
        <Banknote className="size-[18px] text-[#0f9d72]" />
      ) : (
        <Landmark className="size-[18px] text-primary" />
      )}
      {name}
    </span>
  );
}

export function Pager({ total, pages, page, onPage, className, perPage = "20" }: { total: ReactNode; pages: number; page: number; onPage: (page: number) => void; className?: string; perPage?: string }) {
  const shown = Array.from({ length: Math.min(5, pages) }, (_, index) => index + 1);
  const cell = "grid h-[31px] min-w-[31px] place-items-center rounded-[8px] px-1 text-[13px] font-semibold";
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-ink", className)}>
      <span className="inline-flex items-center gap-3">Har bir sahifada: <FilterSelect options={[perPage, "50", "100"]} className="w-[68px]" /></span>
      <span>{total}</span>
      <span className="ml-auto inline-flex items-center gap-1">
        <button aria-label="Oldingi" disabled={page === 1} onClick={() => onPage(page - 1)} className={cn(cell, "border border-line bg-white disabled:opacity-40")}><ChevronLeft className="size-4" /></button>
        {shown.map((item) => <button key={item} onClick={() => onPage(item)} className={cn(cell, item === page ? "bg-primary text-white" : "hover:bg-white")}>{item}</button>)}
        {pages > 5 ? <><span className="px-1">…</span><button onClick={() => onPage(pages)} className={cn(cell, page === pages ? "bg-primary text-white" : "hover:bg-white")}>{pages}</button></> : null}
        <button aria-label="Keyingi" disabled={page === pages} onClick={() => onPage(page + 1)} className={cn(cell, "border border-line bg-white disabled:opacity-40")}><ChevronRight className="size-4" /></button>
      </span>
    </div>
  );
}

/** Right-hand details column of the list pages. */
export function SidePanel({ children, onClose, width = 296, title }: { children: ReactNode; onClose?: () => void; width?: number; title?: ReactNode }) {
  return (
    <aside className="sticky top-2 mr-0 min-h-[calc(100vh/var(--ui)-70px)] w-full shrink-0 rounded-l-[16px] border border-[#e3ebf9] bg-white p-3.5 shadow-[0_10px_34px_rgba(22,45,106,0.1)] xl:w-[var(--w)]" style={{ ["--w" as string]: `${width}px` }}>
      {title || onClose ? (
        <div className="mb-1 flex items-start justify-between gap-2">
          <div className="min-w-0 text-[18px] font-extrabold tracking-tight text-ink">{title}</div>
          {onClose ? <button onClick={onClose} aria-label="Yopish" className="grid size-7 shrink-0 place-items-center rounded-lg text-ink hover:bg-slate-100"><X className="size-[19px]" /></button> : null}
        </div>
      ) : null}
      {children}
    </aside>
  );
}

export function TableHead({ cells, className }: { cells: ReactNode[]; className?: string }) {
  return (
    <thead className={cn("bg-[#f4f8ff] text-left text-[12px] text-ink", className)}>
      <tr>{cells.map((cell, index) => <th key={index} className="whitespace-nowrap px-2 py-2 font-semibold first:pl-3.5">{cell}</th>)}</tr>
    </thead>
  );
}

export const DateFilter = ({ label }: { label: string }) => {
  const { toast } = useApp();
  return (
    <button onClick={() => toast("info", `Davr: ${label}`)} className="inline-flex h-[33px] items-center gap-2.5 whitespace-nowrap rounded-[8px] border border-[#cbd7ee] bg-white px-3 text-[13px] font-medium text-ink">
      <Calendar className="size-4" /> {label} <ChevronDown className="ml-2 size-4" />
    </button>
  );
};
