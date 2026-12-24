"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, ArrowLeft, ChevronDown, CloudUpload, Globe, type LucideIcon } from "lucide-react";
import { BellLink, SiteChip, Tile, useAccent, type Tone } from "./food-admin";
import { useApp } from "@/lib/data/store";
import { changedStore } from "@/lib/device";
import { allCategories, type Category } from "@/lib/goods";
import { publishSite } from "@/lib/online";
import { useSite } from "@/lib/own";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/data/types";

export const box = "w-full rounded-[12px] border border-[#dcdfea] bg-white px-3.5 text-[15.5px] text-ink outline-none focus:border-[color:var(--food)]";
export const redButton = "flex items-center justify-center gap-2.5 rounded-[13px] bg-[linear-gradient(90deg,#ee0f0a,#b30505)] font-semibold text-white shadow-[0_8px_18px_color-mix(in_srgb,var(--food)_28%,transparent)] disabled:opacity-50";
export const plainButton = "flex items-center justify-center gap-2.5 rounded-[13px] border border-line bg-white font-semibold text-ink hover:bg-[#fffaf7]";
export const digits = (text: string) => Number(text.replace(/\D/g, "").slice(0, 10)) || 0;
export const spaced = (value: number | undefined) => (value ? String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : "");

export function Page({ children, red }: { children: React.ReactNode; /** Red icons instead of orange ones. */ red?: boolean }) {
  const accent = useAccent();
  return <div className="p-4 max-md:px-[14px] max-md:pb-[18px] max-md:pt-[8px] md:px-[16px] md:py-[11px]" style={{ ["--food" as string]: accent, ...(red ? { ["--mark" as string]: "#f2170b" } : null) }}>{children}</div>;
}

/** The page's "add" button: small, beside the title on a phone and a computer. */
export function AddBtn({ href, onClick, label, short }: { href?: string; onClick?: () => void; label: string; /** One word for a phone. */ short: string }) {
  const look = cn(redButton, "h-[48px] shrink-0 gap-2 whitespace-nowrap px-5 text-[16px] font-medium max-md:h-[44px] max-md:gap-1.5 max-md:px-[14px] max-md:text-[16px]");
  const inner = <><Plus className="size-5" /><span className="max-md:hidden">{label}</span><span className="md:hidden">{short}</span></>;
  return href ? <Link href={href} aria-label={label} data-add className={look}>{inner}</Link> : <button type="button" aria-label={label} data-add onClick={onClick} className={look}>{inner}</button>;
}

/** Head of an "add" screen: the way back, title, bell and the business. */
export function BackHead({ href, title }: { href: string; title: string }) {
  return (
    <header className="flex items-center gap-4 max-md:gap-[6px]">
      <Link href={href} aria-label="Orqaga" className="grid size-[46px] shrink-0 place-items-center rounded-full bg-white shadow-sm max-md:size-[42px] max-md:bg-transparent max-md:shadow-none"><ArrowLeft className="size-6 text-ink" /></Link>
      <div className="mr-auto min-w-0 flex-1"><h1 className="text-[31px] font-bold leading-[1.2] tracking-[-0.035em] text-ink max-md:text-[24px]">{title}</h1></div>
      <span className="contents max-md:hidden"><BellLink /><SiteChip /></span>
    </header>
  );
}

export function Field({ label, must, hint, children, className }: { label: string; must?: boolean; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[14.5px] font-semibold text-ink">{label}{must ? <span className="text-[#e11d2e]"> *</span> : null}{hint ? <span className="font-normal text-muted"> {hint}</span> : null}</span>
      {children}
    </label>
  );
}

export function Toggle({ on, set, title, text, name }: { on: boolean; set: (on: boolean) => void; title: string; text?: string; /** Read aloud when there is no visible title. */ name?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" role="switch" aria-label={name} checked={on} onChange={(event) => set(event.target.checked)} className="peer sr-only" />
      <span className={cn("relative mt-0.5 h-[28px] w-[50px] shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2", on ? "bg-[var(--toggle,#16a34a)]" : "bg-[#d5d8e4]")}><span className={cn("absolute top-[3px] size-[22px] rounded-full bg-white shadow transition-[left]", on ? "left-[25px]" : "left-[3px]")} /></span>
      {title ? <span className="text-[14.5px]"><b className="block pt-0.5 font-semibold text-ink">{title}</b>{text ? <span className="text-[13.5px] text-muted">{text}</span> : null}</span> : null}
    </label>
  );
}

/** Remembers that the live site is now behind the cabinet. */
export function useTouch() {
  const { activeSiteId, online } = useApp();
  return () => { if (online) changedStore.write({ ...changedStore.read(), [activeSiteId]: true }); };
}

/** The red tabs under the head of a screen. */
export function Tabs<T extends string>({ items, brief, value, set, children }: { items: readonly (readonly [T, LucideIcon])[]; /** Short names: on a phone all tabs then stand in one row, icon over name. */ brief?: readonly string[]; value: T; set: (tab: T) => void; children?: React.ReactNode }) {
  return (
    <div className={cn("mt-[14px] flex flex-wrap items-center gap-2", brief ? "max-md:grid max-md:auto-cols-fr max-md:grid-flow-col" : "side-scroll max-md:-mx-[14px] max-md:flex-nowrap max-md:overflow-x-auto max-md:px-[14px]")}>
      {items.map(([item, Icon], index) => <button key={item} type="button" data-tab={item} aria-pressed={value === item} onClick={() => set(item)} className={cn("flex h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-[13px] px-[15px] text-[16px] font-medium", brief ? "max-md:h-[62px] max-md:flex-col max-md:justify-center max-md:gap-[5px] max-md:px-1 max-md:text-[14.5px] max-md:tracking-[-0.02em] max-md:[&>svg]:size-[25px]" : "", value === item ? "bg-[linear-gradient(90deg,#d60b0b,#6b0303)] text-white" : "bg-white/70 text-ink hover:bg-white max-md:bg-white max-md:shadow-[0_2px_10px_rgba(70,40,90,.06)]")}><Icon className="size-5" strokeWidth={1.9} />{brief ? <><span className="max-md:hidden">{item}</span><span className="md:hidden">{brief[index]}</span></> : item}</button>)}
      {children ? <><span className="flex-1 max-md:hidden" />{children}</> : null}
    </div>
  );
}

/** Figures in a row of four. */
export function Tiles({ items, className }: { items: (readonly [string, string, LucideIcon, React.ReactNode?, Tone?])[]; className?: string }) {
  return <div className={cn("mt-[14px] grid grid-cols-2 gap-[10px] md:gap-[14px]", className ?? "xl:grid-cols-4")}>{items.map(([label, value, icon, more, tone]) => <Tile key={label} icon={icon} tone={tone} label={label} value={value} more={more} />)}</div>;
}

/** Reads and changes the menu of the open site. */
export function useMenu() {
  const { sections, products, patchSection, addSection, upsertProduct, removeProduct, newId } = useApp();
  const touch = useTouch();
  const list = allCategories(sections, products);
  const saveCategories = (next: Category[]) => {
    const section = sections.find((one) => one.type === "categories");
    const items = JSON.stringify(next);
    if (section) patchSection(section.id, { items });
    else addSection({ id: newId("categories"), type: "categories", label: "Kategoriyalar", hidden: false, data: { title: "Kategoriyalar", items } }, sections.find((one) => one.type === "hero")?.id);
    touch();
  };
  return {
    list, products, newId, saveCategories,
    of: (title: string) => products.filter((product) => (product.category.trim() || "Boshqa") === title),
    save: (product: Product) => { upsertProduct(product); touch(); },
    remove: (id: string) => { removeProduct(id); touch(); },
  };
}

/** Tells the owner that the live site still shows the old menu, and sends the new one. */
/** Asks OwnerSync which copy to keep. */
export const NEWER = "saytstudio-yangiroq";

export function ChangedBar() {
  const app = useApp();
  const site = useSite();
  const path = usePathname();
  const changed = changedStore.use();
  const [busy, setBusy] = useState(false);
  if (!app.online || !changed[app.activeSiteId] || path.endsWith("/taom") || path.endsWith("/yangi")) return null;
  const send = async () => {
    setBusy(true);
    const result = await publishSite(app, app.slug, site.name);
    setBusy(false);
    if (result.state === "newer") { window.dispatchEvent(new Event(NEWER)); return; }
    if (!("token" in result)) { app.toast("error", result.state === "big" ? "Rasmlar juda ko'p: bir nechtasini o'chirib qayta bosing" : "Yuborilmadi. Internetni tekshirib qayta bosing"); return; }
    app.publish(app.slug, { online: result.state === "online", token: result.token });
    changedStore.write({ ...changedStore.read(), [app.activeSiteId]: false });
    app.toast("success", "O'zgarishlar saytga chiqdi");
  };
  return (
    <div role="status" className="sticky bottom-0 max-md:bottom-[86px] z-30 flex flex-wrap items-center gap-3 border-t border-line bg-white px-5 py-3 max-md:gap-2.5 max-md:px-4 max-md:py-2 shadow-[0_-8px_24px_rgba(60,20,10,.08)]">
      <Globe className="size-6 text-[color:var(--food)]" /><span className="mr-auto text-[15px] text-ink"><b>O&apos;zgarishlar bor.</b><span className="max-md:hidden"> Mijozlar saytda hali eskisini ko&apos;ryapti.</span></span>
      <button type="button" disabled={busy} onClick={send} data-publish className={cn(redButton, "h-[44px] px-5 text-[15px]")}><CloudUpload className="size-5" /> {busy ? "Yuborilmoqda..." : "Saytga chiqarish"}</button>
    </div>
  );
}

const FACES = ["bg-[#e4e2ff] text-[#2a18e0]", "bg-[#ffe0e0] text-[#d31414]", "bg-[#ffecd4] text-[#e07300]", "bg-[#dff3ff] text-[#0b6fc2]", "bg-[#ffe1f6] text-[#b9158a]"];
/** The first letter of a name in its own pale colour. */
export function Face({ name, size = 38 }: { name: string; size?: number }) {
  const letter = name.trim().slice(0, 1).toUpperCase() || "?";
  return <span className={cn("grid shrink-0 place-items-center rounded-full font-semibold", FACES[letter.charCodeAt(0) % FACES.length])} style={{ width: size, height: size, fontSize: size * 0.43 }}>{letter}</span>;
}

/** A select drawn as a white box with one arrow. */
export function Choice({ label, value, set, options, icon: Icon, className }: { label: string; value: string; set: (value: string) => void; options: readonly (readonly [string, string])[]; icon?: LucideIcon; className?: string }) {
  return (
    <span className={cn("relative flex items-center gap-2.5 rounded-[11px] border border-line bg-white text-[15.5px] font-medium text-ink", !/(^|\s)h-/.test(className ?? "") && "h-[44px]", className)}>
      {Icon ? <Icon className="pointer-events-none absolute left-3.5 size-[18px] text-[color:var(--choice,#8c0f0f)]" /> : null}
      <select aria-label={label} value={value} onChange={(event) => set(event.target.value)} className={cn("h-full w-full cursor-pointer appearance-none rounded-[11px] bg-transparent pr-9 outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--food)]", Icon ? "pl-[42px]" : "pl-3.5")}>{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select>
      <ChevronDown className="pointer-events-none absolute right-3 size-4" />
    </span>
  );
}

/** Phone: the steps of a long form, as drawn — a red circle for the open step, a line between them. */
export function Stepper({ steps, at, go }: { steps: readonly string[]; at: number; go: (step: number) => void }) {
  return (
    <ol className="mt-[14px] grid grid-flow-col auto-cols-fr md:hidden">
      {steps.map((label, index) => (
        <li key={label} className="relative text-center">
          {index ? <span aria-hidden className={cn("absolute right-1/2 top-[17px] h-[2px] w-full", index <= at ? "bg-[#f2170b]" : "bg-[#d9dbe6]")} /> : null}
          <button type="button" onClick={() => index < at && go(index)} aria-current={index === at ? "step" : undefined} className={cn("relative z-[1] mx-auto grid size-[36px] place-items-center rounded-full border-2 text-[16px] font-semibold", index === at ? "border-[#f2170b] bg-[#f2170b] text-white shadow-[0_4px_12px_rgba(242,23,11,.35)]" : index < at ? "border-[#f2170b] bg-white text-[#f2170b]" : "border-[#b8bccd] bg-white text-body")}>{index + 1}</button>
          <span className={cn("mt-[6px] block text-[13.5px] leading-[1.2] tracking-[-0.02em]", index === at ? "font-semibold text-ink" : "text-body")}>{label}</span>
        </li>
      ))}
    </ol>
  );
}
