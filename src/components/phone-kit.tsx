"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Check, ChevronRight, ExternalLink, House, Menu, Monitor, MoreHorizontal, Package, Palette, Search, ShoppingCart, SlidersHorizontal, Tag, X, type LucideIcon } from "lucide-react";
import { BagIcon } from "./icons";
import { Logo, Wordmark } from "./logo";
import { StatusBar } from "./device";
import { useApp } from "@/lib/data/store";
import { som as money } from "@/lib/format";
import { cn } from "@/lib/cn";

export type IconType = LucideIcon | React.ComponentType<{ className?: string; strokeWidth?: number }>;
export const ph = (name: string) => `/design/ph/${name}.jpg`;
export const som = (value: number) => money(value).replace("'", "‘");
export const card = "rounded-[14px] border border-[#e7edf8] bg-white shadow-[0_3px_12px_rgba(40,80,170,0.08)]";

/* ---------------------------------------------------------------- screen */

/** One phone screen: status bar, content column, home indicator. */
export function Scr({ children, className, light, time, dim }: { children: ReactNode; className?: string; light?: boolean; time?: string; dim?: boolean }) {
  return (
    <div className={cn("phone relative flex h-full flex-col overflow-hidden bg-[#fbfcff]", className)}>
      <StatusBar light={light} time={time} />
      {children}
      {dim ? null : <HomeBar light={light} />}
    </div>
  );
}

export function HomeBar({ light }: { light?: boolean }) {
  return <span className={cn("fake-bar pointer-events-none absolute bottom-[9px] left-1/2 z-50 h-[5px] w-[144px] -translate-x-1/2 rounded-full", light ? "bg-white" : "bg-black")} aria-hidden />;
}

export function Round({ children, href, onClick, label, className, flat }: { children: ReactNode; href?: string; onClick?: () => void; label: string; className?: string; flat?: boolean }) {
  const look = cn("grid size-[40px] shrink-0 place-items-center rounded-full text-[#0b1233]", !flat && "bg-white shadow-[0_2px_10px_rgba(40,80,170,0.12)]", className);
  return href ? <Link href={href} aria-label={label} className={look}>{children}</Link> : <button type="button" aria-label={label} onClick={onClick} className={look}>{children}</button>;
}

/** Bag glyph with the shop name. */
export function ShopName({ size = 15, icon = 20, className }: { size?: number; icon?: number; className?: string }) {
  return <span className={cn("inline-flex items-center gap-[6px] font-semibold", className)} style={{ fontSize: size }}><span style={{ width: icon, height: icon }}><BagIcon className="size-full" strokeWidth={2} /></span>ModaUZ</span>;
}

export function Ok({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex h-[29px] items-center gap-[5px] whitespace-nowrap rounded-[10px] bg-[#dcf8e3] px-[10px] text-[13px] font-medium text-[#0c7a34]", className)}>{children}<Check className="size-[13px]" strokeWidth={2.6} /></span>;
}

/** Header of the shop owner app: shop, site state, publish button or bell. */
export function ShopTop({ back, publish, live, bell }: { back?: string; publish?: boolean; live?: boolean; bell?: boolean }) {
  return (
    <div className="phone-top flex h-[50px] shrink-0 items-center pl-[14px] pr-[14px] pt-[4px]">
      {back ? <Round href={back} label="Orqaga" className="-ml-[2px]"><ArrowLeft className="size-[20px]" strokeWidth={2.2} /></Round> : <Round href="/m/p/66/1" label="Menyu"><Menu className="size-[19px]" strokeWidth={2.2} /></Round>}
      <ShopName className="ml-[10px]" size={14.5} />
      <span className={cn("ml-auto flex items-center", publish && live ? "gap-[7px]" : "gap-[9px]")}>
        <Ok className={publish ? (live ? "!gap-[4px] !px-[7px] !text-[12.500px]" : "") : "mr-[8px]"}>{live ? "Sayt ishlayapti" : "Saqlandi"}</Ok>
        {publish ? <Link href="/m/p/64/1" className="inline-flex h-[33px] items-center gap-[6px] whitespace-nowrap rounded-[9px] bg-primary px-[10px] text-[13px] font-medium text-white">Chop etish<ExternalLink className="size-[14px]" strokeWidth={2.2} /></Link> : null}
        {bell ? <Round href="/m/p/54/3" label="Bildirishnomalar"><Bell className="size-[20px]" strokeWidth={2} /></Round> : null}
      </span>
    </div>
  );
}

/** Header with the Sayt Studio logo. */
export function BrandTop({ back, bell, menu, save, close, center, size = 17 }: { back?: string; bell?: boolean; menu?: boolean; save?: boolean | (() => void); close?: string; center?: boolean; size?: number }) {
  const { toast } = useApp();
  return (
    <div className="phone-top relative flex h-[52px] shrink-0 items-center px-[18px] pt-[4px]">
      {back ? <Round href={back} label="Orqaga" flat={!center} className={cn("-ml-[7px]", center ? "absolute left-[21px]" : "mr-[6px]")}><ArrowLeft className="size-[21px]" strokeWidth={2.2} /></Round> : null}
      <span className={cn("flex items-center gap-[9px] font-semibold tracking-[-0.04em]", center && "mx-auto")} style={{ fontSize: size }}><Logo size={Math.round(size * 1.75)} wordmark={false} /><Wordmark /></span>
      <span className="ml-auto flex items-center gap-[4px]">
        {bell ? <Round href="/m/p/54/3" label="Bildirishnomalar" flat><Bell className="size-[22px]" strokeWidth={1.9} /></Round> : null}
        {menu ? <Round href="/m/p/66/1" label="Menyu" flat className="-mr-[8px]"><Menu className="size-[24px]" strokeWidth={2} /></Round> : null}
        {close ? <Round href={close} label="Yopish"><X className="size-[19px]" strokeWidth={2.2} /></Round> : null}
        {save ? <button type="button" onClick={() => (typeof save === "function" ? save() : toast("success", "Saqlandi"))} className="h-[34px] rounded-[9px] bg-primary px-[19px] text-[15px] font-medium text-white">Saqlash</button> : null}
      </span>
    </div>
  );
}

export function Title({ children, sub, right, size = 25, className }: { children: ReactNode; sub?: ReactNode; right?: ReactNode; size?: number; className?: string }) {
  return (
    <div className={cn("shrink-0", className)}>
      <div className="flex items-center justify-between"><h1 className="font-bold leading-[1.15] tracking-[-0.04em]" style={{ fontSize: Math.round(size * 1.07) }}>{children}</h1>{right}</div>
      {sub ? <p className="mt-[5px] text-[15px] leading-[1.35] text-[#46506c]">{sub}</p> : null}
    </div>
  );
}

export function FindFilter() {
  const { toast } = useApp();
  return <span className="flex items-center gap-[8px]"><Round label="Qidirish" onClick={() => document.querySelector<HTMLInputElement>("input[type=search]")?.focus()}><Search className="size-[20px]" strokeWidth={2.1} /></Round><Round label="Filtrlar" onClick={() => toast("info", "Filtr: yangilari birinchi")}><SlidersHorizontal className="size-[19px]" strokeWidth={2.1} /></Round></span>;
}

/* --------------------------------------------------------------- bottom */

const tabs = [
  { id: "home", href: "/m", label: "Bosh sahifa", icon: House },
  { id: "orders", href: "/m/p/61/1", label: "Buyurtmalar", icon: ShoppingCart },
  { id: "site", href: "/m/p/55/1", label: "Sayt", icon: Monitor },
  { id: "products", href: "/m/p/59/1", label: "Mahsulotlar", icon: Tag },
  { id: "more", href: "/m/p/66/1", label: "Yana", icon: MoreHorizontal },
];

export function Tabs({ active, badge, box }: { active: string; badge?: number; box?: boolean }) {
  return (
    <nav className="relative z-20 mt-auto flex h-[88px] shrink-0 items-start justify-between border-t border-[#eef2fa] bg-white px-[8px] pt-[11px]">
      {tabs.map((tab) => {
        const on = tab.id === active;
        const Icon = tab.id === "orders" && box ? Package : tab.icon;
        return (
          <Link key={tab.id} href={tab.href} aria-current={on ? "page" : undefined} className={cn("relative flex w-[74px] flex-col items-center gap-[5px] text-[11.500px] font-medium tracking-[-0.045em]", on ? "font-semibold text-primary" : "text-[#0b1233]")}>
            <Icon className="size-[23px]" strokeWidth={1.8} fill={on ? "currentColor" : "none"} />
            {tab.label}
            {tab.id === "orders" && badge ? <span className="absolute left-[42px] top-[-5px] grid size-[17px] place-items-center rounded-full bg-[#f5252f] text-[10.500px] font-bold text-white">{badge}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}

/* -------------------------------------------------------------- controls */

const looks = {
  primary: "bg-primary text-white shadow-[0_5px_14px_rgba(0,96,255,0.22)]",
  soft: "bg-[#e3eefe] text-[#0a52d6]",
  line: "border-[1.300px] border-[#5b96ff] bg-white text-[#0a52d6]",
  pale: "border border-[#dfe7f5] bg-white text-[#0b1233] shadow-[0_2px_8px_rgba(40,80,170,0.07)]",
  gray: "bg-[#eaf0fb] text-[#0b1233]",
  red: "bg-[linear-gradient(180deg,#f0382f,#dd1f19)] text-white",
};

export function Btn({ children, href, onClick, look = "primary", h = 53, size = 18.5, icon: Icon, after: After, className, disabled, iconSize = 20 }: { children: ReactNode; href?: string; onClick?: () => void; look?: keyof typeof looks; h?: number; size?: number; icon?: IconType; after?: IconType; className?: string; disabled?: boolean; iconSize?: number }) {
  const style = cn("flex w-full min-w-0 items-center justify-center gap-[11px] rounded-[12px] font-medium disabled:opacity-50", looks[look], className);
  const body = <>{Icon ? <span style={{ width: iconSize, height: iconSize }} className="grid place-items-center"><Icon className="size-full" strokeWidth={2} /></span> : null}<span className="whitespace-nowrap">{children}</span>{After ? <span style={{ width: iconSize, height: iconSize }} className="grid place-items-center"><After className="size-full" strokeWidth={2} /></span> : null}</>;
  return href ? <Link href={href} onClick={onClick} className={style} style={{ height: h, minHeight: h, fontSize: size }}>{body}</Link> : <button type="button" onClick={onClick} disabled={disabled} className={style} style={{ height: h, minHeight: h, fontSize: size }}>{body}</button>;
}

export function Toggle({ on, onChange, label, w = 44 }: { on: boolean; onChange?: (next: boolean) => void; label: string; w?: number }) {
  const h = Math.round(w * 0.575);
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange?.(!on)} className={cn("relative shrink-0 rounded-full transition-colors", on ? "bg-[#0a63ff]" : "bg-[#c9d2e4]")} style={{ width: w, height: h }}>
      <span className="absolute left-0 top-[2px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform" style={{ width: h - 4, height: h - 4, transform: `translateX(${on ? w - h + 2 : 2}px)` }} />
    </button>
  );
}

export function Seg({ items, value, onChange, h = 38, size = 14.5, className }: { items: { id: string; label: string; icon?: IconType }[]; value: string; onChange: (id: string) => void; h?: number; size?: number; className?: string }) {
  return (
    <div className={cn("flex shrink-0 rounded-[11px] border border-[#e0e8f6] bg-[#f4f7fd]", className)} style={{ height: h }}>
      {items.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" onClick={() => onChange(id)} className={cn("flex flex-1 items-center justify-center gap-[8px] rounded-[10px] font-medium", value === id ? "bg-primary text-white" : "text-[#0b1233]")} style={{ fontSize: size }}>
          {Icon ? <Icon className="size-[17px]" strokeWidth={2} /> : null}{label}
        </button>
      ))}
    </div>
  );
}

/** Horizontal filter chips. */
export function ChipRow({ items, value, onChange, h = 32, size = 12.5, className }: { items: { id: string; label: ReactNode }[]; value: string; onChange: (id: string) => void; h?: number; size?: number; className?: string }) {
  return (
    <div className={cn("scroll flex shrink-0 gap-[8px] overflow-x-auto pb-[4px]", className)}>
      {items.map(({ id, label }) => (
        <button key={id} type="button" onClick={() => onChange(id)} className={cn("flex shrink-0 items-center gap-[6px] whitespace-nowrap rounded-[10px] border px-[12px] font-medium", value === id ? "border-transparent bg-primary text-white" : "border-[#e3eaf7] bg-white shadow-[0_1px_5px_rgba(40,80,170,0.06)]")} style={{ height: h, fontSize: size }}>{label}</button>
      ))}
    </div>
  );
}

export function Find({ value, onChange, placeholder, h = 40, size = 13.5, className }: { value: string; onChange: (value: string) => void; placeholder: string; h?: number; size?: number; className?: string }) {
  return (
    <label className={cn("flex shrink-0 items-center gap-[10px] rounded-[11px] border border-[#dfe7f5] bg-white px-[14px]", className)} style={{ height: h }}>
      <Search className="size-[18px] shrink-0 text-[#1d2745]" strokeWidth={2} />
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#5d6a89]" style={{ fontSize: size }} />
    </label>
  );
}

export function In({ value, onChange, label, icon: Icon, h = 44, size = 15, className, focus, placeholder, mode }: { value: string; onChange: (value: string) => void; label?: ReactNode; icon?: IconType; h?: number; size?: number; className?: string; focus?: boolean; placeholder?: string; mode?: "numeric" | "tel" | "email" }) {
  return (
    <label className={cn("block shrink-0", className)}>
      {label ? <span className="mb-[6px] block text-[13.500px] font-semibold">{label}</span> : null}
      <span className={cn("flex items-center gap-[12px] rounded-[10px] border bg-white px-[14px]", focus ? "border-[1.500px] border-[#1769ff]" : "border-[#d5dff0]", "focus-within:border-[#1769ff]")} style={{ height: h }}>
        {Icon ? <Icon className="size-[19px] shrink-0 text-[#25304f]" strokeWidth={1.9} /> : null}
        <input value={value} inputMode={mode} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#7a86a3]" style={{ fontSize: size }} />
      </span>
    </label>
  );
}

export function Tile({ icon: Icon, tone = "blue", size = 40, className }: { icon: IconType; tone?: "blue" | "green" | "amber" | "red" | "none"; size?: number; className?: string }) {
  const tones = { blue: "bg-[#eaf2ff] text-[#0a5cf0]", green: "bg-[#e0f7e6] text-[#0f7a3a]", amber: "bg-[#fff0d6] text-[#a35c00]", red: "bg-[#ffe3e5] text-[#e0202c]", none: "text-[#0a5cf0]" };
  return <span className={cn("grid shrink-0 place-items-center rounded-[11px]", tones[tone], className)} style={{ width: size, height: size }}><Icon className="size-[52%]" strokeWidth={1.9} /></span>;
}

export function Tag2({ children, tone = "blue", className }: { children: ReactNode; tone?: "blue" | "green" | "amber" | "red" | "violet"; className?: string }) {
  const tones = { blue: "bg-[#dfebff] text-[#0a52d6]", green: "bg-[#dcf8e3] text-[#0c7a34]", amber: "bg-[#fff0d3] text-[#a85a00]", red: "bg-[#ffdfe1] text-[#cf1522]", violet: "bg-[#eee3ff] text-[#6b21d8]" };
  return <span className={cn("inline-flex h-[27px] shrink-0 items-center justify-center gap-[5px] whitespace-nowrap rounded-[8px] px-[10px] text-[13px] font-medium", tones[tone], className)}>{children}</span>;
}

export function Arrow({ className }: { className?: string }) {
  return <ChevronRight className={cn("size-[19px] shrink-0", className)} strokeWidth={2.2} />;
}

export function OkDot({ size = 24, tone = "#0fa035", className }: { size?: number; tone?: string; className?: string }) {
  return <span className={cn("grid shrink-0 place-items-center rounded-full text-white", className)} style={{ width: size, height: size, background: tone }}><Check className="size-[62%]" strokeWidth={3} /></span>;
}

export function Thumb({ src, w = 62, h = 62, r = 9, className }: { src: string; w?: number | string; h?: number; r?: number; className?: string }) {
  return <img src={src} alt="" className={cn("shrink-0 object-cover", className)} style={{ width: w, height: h, borderRadius: r }} />;
}

export function Bar({ value, h = 9, className }: { value: number; h?: number; className?: string }) {
  return <span className={cn("block overflow-hidden rounded-full bg-[#dbe4f5]", className)} style={{ height: h }}><span className="block h-full rounded-full bg-[linear-gradient(90deg,#1c7dff,#0056ff)]" style={{ width: `${value}%` }} /></span>;
}

/* ---------------------------------------------------------------- sheets */

/** Dark veil over the screen below. */
export function Veil({ children }: { children?: ReactNode }) {
  return <div className="pointer-events-none absolute inset-0 z-30 bg-[#0b1020]/35" aria-hidden>{children}</div>;
}

export function Sheet({ top, title, sub, icon: Icon, close, children, size = 22, pad = 18, className }: { top: number; title?: ReactNode; sub?: ReactNode; icon?: IconType; close?: string; children: ReactNode; size?: number; pad?: number; className?: string }) {
  return (
    <section className={cn("absolute inset-x-0 bottom-0 z-40 flex flex-col rounded-t-[26px] bg-[#fcfdff] shadow-[0_-8px_30px_rgba(20,40,90,0.14)]", className)} style={{ top, paddingInline: pad }}>
      <span className="mx-auto mt-[10px] h-[5px] w-[44px] shrink-0 rounded-full bg-[#a3acc2]" aria-hidden />
      {title ? (
        <header className="relative mt-[13px] flex shrink-0 items-start gap-[11px] pr-[44px]">
          {Icon ? <Icon className="mt-[1px] size-[27px] shrink-0 text-[#0a5cf0]" strokeWidth={2} /> : null}
          <div><h2 className="font-bold leading-[1.2] tracking-[-0.045em]" style={{ fontSize: size }}>{title}</h2>{sub ? <p className="mt-[4px] text-[14px] leading-[1.3] text-[#46506c]">{sub}</p> : null}</div>
          {close ? <Round href={close} label="Yopish" className="!absolute -right-[4px] -top-[6px]"><X className="size-[20px]" strokeWidth={2.2} /></Round> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

/** Bottom strip that keeps a button above the home indicator. */
export function Foot({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mt-auto flex shrink-0 flex-col gap-[10px] pb-[34px] pt-[12px]", className)}>{children}</div>;
}

/* -------------------------------------------------------------- key pad */

const keys = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["", ""], ["0", ""], ["x", ""]];

export function Keypad({ onKey, h = 49 }: { onKey: (key: string) => void; h?: number }) {
  return (
    <div className="mt-auto grid shrink-0 grid-cols-3 gap-[6px] bg-[#d3d8e2] px-[6px] pb-[44px] pt-[6px]">
      {keys.map(([key, letters], index) => key === "" ? <span key={index} /> : (
        <button key={key} type="button" aria-label={key === "x" ? "O‘chirish" : key} onClick={() => onKey(key)} className={cn("flex flex-col items-center justify-center rounded-[7px]", key !== "x" && "bg-white shadow-[0_1px_1px_rgba(0,0,0,0.25)]")} style={{ height: h }}>
          {key === "x" ? <svg viewBox="0 0 28 22" className="h-[21px]" fill="none" stroke="#0b1020" strokeWidth="1.900" strokeLinejoin="round" strokeLinecap="round"><path d="M9 2.500h15a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H9L1.800 11zM13.500 7.500l7 7m0-7-7 7" /></svg> : <span className="text-[23px] leading-none">{key}</span>}
          {letters ? <span className="mt-[3px] text-[10px] font-semibold leading-none tracking-[0.14em]">{letters}</span> : null}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------- shop site pieces */

/** The shop's own header inside the editor. */
export function ShopHead({ h = 46 }: { h?: number }) {
  return (
    <div className="flex shrink-0 items-center rounded-t-[10px] bg-white pl-[12px] pr-[13px]" style={{ height: h }}>
      <ShopName size={15.5} icon={21} />
      <span className="ml-auto flex items-center gap-[19px]">
        <Search className="size-[20px]" strokeWidth={2.1} />
        <span className="relative"><ShoppingCart className="size-[21px]" strokeWidth={2.1} /><span className="absolute -right-[8px] -top-[8px] grid size-[16px] place-items-center rounded-full bg-[#0a63ff] text-[10px] font-semibold text-white">2</span></span>
        <Menu className="size-[21px]" strokeWidth={2.3} />
      </span>
    </div>
  );
}

/** Navy hero of the shop. */
export function ShopHero({ h = 218, title, text, button, className }: { h?: number; title?: string; text?: string; button?: string; className?: string }) {
  return (
    <div className={cn("relative shrink-0 overflow-hidden bg-[#0e2a3f] text-white", className)} style={{ height: h }}>
      <img src={ph("teal")} alt="" className="absolute right-0 top-0 h-full w-[46%] object-cover object-top" style={{ maskImage: "linear-gradient(90deg,transparent,black 24%)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 24%)" }} />
      <div className="absolute inset-y-0 left-[20px] flex w-[56%] flex-col justify-center pt-[16px]">
        <h3 className="text-[25px] font-bold leading-[1.18] tracking-[-0.045em]">{title ?? "Zamonaviy ayollar kiyimlari"}</h3>
        <p className="mt-[8px] whitespace-nowrap text-[13.500px]">{text ?? "Yangi kolleksiya endi do‘konda"}</p>
        <span className="mt-[11px] inline-flex h-[32px] w-fit items-center gap-[7px] rounded-full bg-white px-[15px] text-[13px] font-semibold text-[#0b1233]">{button ?? "Katalogni ko‘rish"} <span aria-hidden>→</span></span>
      </div>
    </div>
  );
}

export function Dots({ n = 4, on = 0, className }: { n?: number; on?: number; className?: string }) {
  return <span className={cn("flex shrink-0 justify-center gap-[8px]", className)} aria-hidden>{Array.from({ length: n }, (_, index) => <span key={index} className={cn("size-[9px] rounded-full", index === on ? "bg-[#0a5cf0]" : "bg-[#cdd5e5]")} />)}</span>;
}

export const contentTabs = (Content: IconType) => [{ id: "kontent", label: "Kontent", icon: Content }, { id: "dizayn", label: "Dizayn", icon: Palette as IconType }];

/** Soft blue wave used at the foot of the voice screens. */
export function Hills({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 390 170" preserveAspectRatio="none" className={cn("pointer-events-none absolute inset-x-0 h-[170px] w-full", flip && "-scale-x-100", className)} aria-hidden>
      <path d="M0 45c60-30 110 10 180 25s120-40 210-60v160H0z" fill="#dfeafd" opacity="0.6" />
      <path d="M0 95c70 25 130 30 200 5s120-40 190-35v105H0z" fill="#d3e3fc" opacity="0.5" />
    </svg>
  );
}
