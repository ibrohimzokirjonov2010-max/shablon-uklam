"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Box,
  Calendar,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  GripVertical,
  Home,
  Image as ImageIcon,
  Info,
  Italic,
  Languages,
  LayoutGrid,
  Lightbulb,
  Link2,
  List,
  MapPin,
  Maximize2,
  MessageCircle,
  Minus,
  MountainSnow,
  PanelBottom,
  Pencil,
  Phone,
  Play,
  Plus,
  Send,
  ShoppingCart,
  Star,
  Tag,
  Trash2,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { InstagramIcon } from "./brand-icons";
import { BagIcon } from "./icons";
import { featureIcons, socialIcons } from "./storefront";
import { Switch } from "./ui";
import { phoneField } from "@/lib/phone";
import { useApp } from "@/lib/data/store";
import { photos } from "@/lib/data/seed";
import { LogoDialog, SiteMark } from "./site-logo";
import { cn } from "@/lib/cn";
import type { Section } from "@/lib/data/types";
import {
  defaultColumns,
  defaultFaqs,
  defaultFeatures,
  defaultHours,
  defaultSocials,
  defaultStats,
  galleryLibrary,
  readImages,
  readJson,
  type FaqItem,
  type FeatureItem,
  type FooterColumn,
  type FooterLink,
  type HourSlot,
  type SocialItem,
  type StatItem,
} from "@/lib/section-presets";

type Tab = "content" | "design";
type Data = Section["data"];
type PanelProps = { section: Section; tab: Tab };
type AnyIcon = LucideIcon | typeof InstagramIcon;

/* ------------------------------------------------------------ small parts */

const border = "border border-[#d9e2f0]";
const input = cn("w-full min-w-0 rounded-[7px] bg-white px-[11px] text-[12px] tracking-[-0.03em] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15", border);
const low = cn(input, "h-[25px] rounded-[6px]");
const mid = cn(input, "h-[33px]");

const Caption = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn("mb-[6px] text-[12.5px] font-semibold tracking-[-0.035em] text-ink", className)}>{children}</div>;
const Hint = ({ children }: { children: ReactNode }) => <div className="mb-[6px] text-[11.5px] tracking-[-0.03em] text-ink">{children}</div>;
const Split = ({ className }: { className?: string }) => <div className={cn("my-[12px] h-px bg-line/70", className)} />;

function Field({ label, children, tight }: { label: string; children: ReactNode; tight?: boolean }) {
  return (
    <label className="block">
      <span className={cn("block font-semibold tracking-[-0.035em] text-ink", tight ? "mb-[3px] text-[11.5px]" : "mb-[6px] text-[12px]")}>{label}</span>
      {children}
    </label>
  );
}

function Line({ label, children, width = 100 }: { label: ReactNode; children: ReactNode; width?: number }) {
  return (
    <div className="flex items-center text-[12px] tracking-[-0.03em] text-ink">
      <span className="shrink-0" style={{ width }}>{label}</span>
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  );
}

function Toggle({ icon: Icon, label, checked, onChange, className }: { icon?: AnyIcon; label: string; checked: boolean; onChange: (next: boolean) => void; className?: string }) {
  return (
    <div className={cn("flex items-center gap-[13px] text-[12px] font-medium tracking-[-0.035em] text-ink", className)}>
      {Icon ? <Icon className="size-[18px] shrink-0" strokeWidth={1.7} /> : null}
      <span className="flex-1">{label}</span>
      <Switch checked={checked} onChange={onChange} />
    </div>
  );
}

function Pick({ value, onChange, children, icon: Icon, small }: { value: string; onChange: (next: string) => void; children: ReactNode; icon?: LucideIcon; small?: boolean }) {
  return (
    <span className="relative block">
      {Icon ? <Icon className="pointer-events-none absolute left-[11px] top-1/2 size-[15px] -translate-y-1/2 text-ink" /> : null}
      <select value={value} onChange={(event) => onChange(event.target.value)} className={cn(small ? low : mid, "appearance-none pr-[28px]", Icon && "pl-[34px]")}>{children}</select>
      <ChevronDown className="pointer-events-none absolute right-[10px] top-1/2 size-[15px] -translate-y-1/2 text-ink" />
    </span>
  );
}

function Choice<T extends string>({ value, onChange, options, strong }: { value: T; onChange: (next: T) => void; options: { id: T; label: ReactNode; title?: string }[]; strong?: boolean }) {
  return (
    <div className="grid rounded-[9px] bg-[#f3f6fd]" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((option) => (
        <button key={option.id} type="button" aria-label={option.title} aria-pressed={value === option.id} onClick={() => onChange(option.id)} className={cn("grid h-[28px] place-items-center rounded-[8px] border text-[12px] font-medium tracking-[-0.03em]", value === option.id ? (strong ? "border-transparent bg-gradient-to-b from-[#1a7cff] to-[#0052ea] text-white" : "border-primary/70 bg-[#dbe8ff] text-primary") : "border-transparent text-ink")}>{option.label}</button>
      ))}
    </div>
  );
}

function Range({ label, value, min, max, unit, onChange }: { label?: ReactNode; value: number; min: number; max: number; unit: string; onChange: (next: number) => void }) {
  return (
    <div>
      {label ? <Hint>{label}</Hint> : null}
      <div className="flex items-center gap-[14px]">
        <input aria-label="Qiymat" type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="range-blue flex-1" style={{ backgroundSize: `${((value - min) / (max - min)) * 100}% 100%` }} />
        <span className="w-[40px] text-right text-[12px] font-medium tracking-[-0.03em] text-ink">{value}{unit}</span>
      </div>
    </div>
  );
}

function AddButton({ children, onClick, low: short }: { children: ReactNode; onClick: () => void; low?: boolean }) {
  return <button type="button" onClick={onClick} className={cn("flex w-full items-center justify-center gap-[11px] rounded-[8px] border border-[#bcd0f3] bg-[#f3f7ff] text-[12.5px] font-medium tracking-[-0.03em] text-primary hover:bg-[#e6efff]", short ? "h-[29px]" : "h-[33px]")}><Plus className="size-[16px]" /> {children}</button>;
}

function IconButton({ label, onClick, children, danger }: { label: string; onClick: () => void; children: ReactNode; danger?: boolean }) {
  return <button type="button" aria-label={label} onClick={onClick} className={cn("grid size-[20px] shrink-0 place-items-center", danger ? "text-[#e0202f]" : "text-ink")}>{children}</button>;
}
const CopyMark = () => <Copy className="size-[14.5px]" strokeWidth={1.8} />;
const TrashMark = () => <Trash2 className="size-[14.5px]" strokeWidth={1.8} />;
const Grip = () => <GripVertical className="size-[15px] shrink-0 text-ink" />;

function ImageRow({ src, name, size }: { src: string; name: string; size: string }) {
  return (
    <div className="flex items-center gap-[10px] rounded-[9px] border border-line/70 p-[5px] tracking-[-0.035em]">
      <img src={src} alt="" className="h-[41px] w-[80px] rounded-[6px] object-cover" />
      <span className="min-w-0 flex-1 text-[10.5px] leading-[1.35]"><span className="block truncate text-ink">{name}</span><span className="text-muted">{size}</span></span>
      <Link href="/studio/rasmlar" className="flex h-[26px] items-center gap-[6px] rounded-[7px] border border-line px-[8px] text-[11px] font-medium text-primary"><ExternalLink className="size-[13px]" /> Almashtirish</Link>
    </div>
  );
}

const without = <T,>(list: T[], index: number) => list.filter((_, at) => at !== index);
const twice = <T,>(list: T[], index: number) => [...list.slice(0, index + 1), list[index], ...list.slice(index + 1)];
const changed = <T,>(list: T[], index: number, next: Partial<T>) => list.map((item, at) => (at === index ? { ...item, ...next } : item));

/* ------------------------------------------------------------ shell */

const heads: Record<string, [string, AnyIcon]> = {
  header: ["Sarlavha", Home],
  hero: ["Asosiy qism (Hero)", ImageIcon],
  products: ["Mahsulotlar", ImageIcon],
  features: ["Afzalliklar", ImageIcon],
  about: ["Biz haqimizda", Info],
  gallery: ["Galereya", ImageIcon],
  faq: ["Savol-javob", MessageCircle],
  contact: ["Aloqa", Phone],
  promo: ["Aksiya banneri", ImageIcon],
  footer: ["Pastki qism", PanelBottom],
};

const panels: Partial<Record<Section["type"], (props: PanelProps) => ReactNode>> = {
  header: HeaderPanel,
  hero: HeroPanel,
  products: ProductsPanel,
  features: FeaturesPanel,
  about: AboutPanel,
  gallery: GalleryPanel,
  faq: FaqPanel,
  contact: ContactPanel,
  promo: PromoPanel,
  footer: FooterPanel,
};

export function SectionInspector({ section, tab, setTab, onClose }: { section: Section; tab: Tab; setTab: (tab: Tab) => void; onClose: () => void }) {
  const [title, Icon] = heads[section.type] ?? [section.label, LayoutGrid];
  const Body = panels[section.type] ?? SimpleTitle;
  return (
    <div className="px-[12px] pb-[14px] pt-[12px]">
      <div className="flex items-center gap-[15px] pl-[4px] pr-[2px] text-ink">
        <Icon className="size-[21px]" strokeWidth={1.7} />
        <h2 className="flex-1 truncate text-[16px] font-bold tracking-[-0.045em]">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Yopish"><X className="size-[19px]" strokeWidth={1.8} /></button>
      </div>
      <div className="mb-[14px] mt-[10px]">
        <Choice strong value={tab} onChange={setTab} options={[{ id: "content", label: "Kontent" }, { id: "design", label: "Dizayn" }]} />
      </div>
      <Body key={section.id} section={section} tab={tab} />
    </div>
  );
}

function usePatch(section: Section) {
  const { patchSection } = useApp();
  return (patch: Data) => patchSection(section.id, patch);
}

function SimpleTitle({ section }: PanelProps) {
  const set = usePatch(section);
  return <Field label="Sarlavha"><input className={mid} value={String(section.data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>;
}

/* ------------------------------------------------------------ 34 */

function HeaderPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const items = String(data.items ?? "").split("|").filter(Boolean);
  const [editing, setEditing] = useState<number | null>(null);
  const save = (next: string[]) => set({ items: next.map((item) => item.replace(/\|/g, "")).join("|") });
  const [upload, setUpload] = useState(false);
  const size = Number(data.logoSize ?? 120);
  const logo = (
    <>
      <Caption>Logo</Caption>
      <div className="mb-[8px] flex gap-[8px] text-[12px] font-medium text-primary"><button type="button" onClick={() => setUpload(true)} className="h-[29px] flex-1 rounded-[8px] border border-[#b9cffa] bg-[#f3f7ff]">{data.logoImage ? "Logoni almashtirish" : "Logo rasmini yuklash"}</button>{data.logoImage ? <button type="button" onClick={() => set({ logoImage: "" })} className="h-[29px] rounded-[8px] border border-line px-[12px] text-ink">Olib tashlash</button> : null}</div>
      <LogoDialog open={upload} onClose={() => setUpload(false)} onDone={(image) => { set({ logoImage: image }); setUpload(false); }} />
      <div className="flex items-center gap-[12px]">
        <div className="flex h-[42px] w-[140px] shrink-0 items-center gap-[6px] rounded-[9px] border border-line/60 pl-[12px] pr-[8px] text-[15.5px] font-bold tracking-[-0.05em] text-ink shadow-[0_2px_8px_rgba(20,50,120,.05)]">
          <SiteMark image={data.logoImage} size={21} /> <span className="min-w-0 flex-1 truncate">{String(data.logoText || "ModaUZ")}</span>
          <button type="button" aria-label="Logo matnini o'zgartirish" onClick={() => { const next = window.prompt("Logo matni", String(data.logoText ?? "ModaUZ")); if (next?.trim()) set({ logoText: next.trim() }); }} className="grid size-[22px] shrink-0 place-items-center rounded-[6px] bg-[#f0f4fc]"><Pencil className="size-[12px]" /></button>
        </div>
        <div className="flex-1">
          <div className="mb-[8px] flex justify-between text-[11px] tracking-[-0.03em] text-ink"><span>Logo o&apos;lchami</span><span>{size} px</span></div>
          <input aria-label="Logo o'lchami" type="range" min={80} max={170} value={size} onChange={(event) => set({ logoSize: Number(event.target.value) })} className="range-blue block" style={{ backgroundSize: `${((size - 80) / 90) * 100}% 100%` }} />
        </div>
      </div>
    </>
  );
  if (tab === "design") return logo;
  return (
    <div>
      {logo}
      <Split />
      <Caption>Menyu bandlari</Caption>
      <div className="space-y-[6px]">
        {items.map((item, index) => (
          <div key={index} className={cn("flex h-[29px] items-center gap-[19px] rounded-[7px] px-[9px] text-[12px] tracking-[-0.03em] text-ink", border)}>
            <Grip />
            {editing === index ? <input autoFocus value={item} onChange={(event) => save(items.map((row, at) => (at === index ? event.target.value : row)))} onBlur={() => setEditing(null)} onKeyDown={(event) => { if (event.key === "Enter") setEditing(null); }} className="min-w-0 flex-1 outline-none" /> : <span className="flex-1 truncate">{item}</span>}
            <span className="flex gap-[13px]"><IconButton label="Tahrirlash" onClick={() => setEditing(index)}><Pencil className="size-[14px]" strokeWidth={1.8} /></IconButton><IconButton danger label="O'chirish" onClick={() => save(without(items, index))}><TrashMark /></IconButton></span>
          </div>
        ))}
        <div className="pt-[2px]"><AddButton onClick={() => { save([...items, "Yangi band"]); setEditing(items.length); }}>Band qo&apos;shish</AddButton></div>
      </div>
      <Split />
      <Caption>Tugma</Caption>
      <div className="space-y-[7px]">
        <Line label="Matn" width={94}><input className={cn(mid, "h-[28px]")} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Line>
        <Line label="Havola (link)" width={94}><Pick small icon={Link2} value={String(data.buttonLink ?? "/buyurtma")} onChange={(buttonLink) => set({ buttonLink })}><option>/buyurtma</option><option>/katalog</option><option>/aloqa</option></Pick></Line>
      </div>
      <Split className="mb-[3px]" />
      {([["showPhone", Phone, "Telefon raqamni ko'rsatish"], ["showCart", ShoppingCart, "Savat ikonkasini ko'rsatish"], ["showLang", Languages, "Til almashtirgich (UZ/RU)"]] as const).map(([key, icon, label]) => (
        <Toggle key={key} icon={icon} label={label} checked={Boolean(data[key])} onChange={(next) => set({ [key]: next })} className="h-[41px] border-b border-line/60 pl-[4px]" />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ 35 */

const layouts = [["right", "Rasm o'ngda"], ["left", "Rasm chapda"], ["full", "To'liq fon rasm"], ["center", "Markazda matn"], ["slider", "Slayder"], ["video", "Video fon"]] as const;

function LayoutGlyph({ kind }: { kind: (typeof layouts)[number][0] }) {
  const lines = (className: string) => <span className={cn("flex flex-col gap-[4px]", className)}>{[100, 100, 70].map((width, index) => <span key={index} className="h-[3px] rounded-full bg-[#86acf2]" style={{ width: `${width}%` }} />)}</span>;
  const photo = <span className="grid size-[27px] shrink-0 place-items-center rounded-[6px] bg-[#cbdcfb] text-[#6f9bf0]"><MountainSnow className="size-[17px]" /></span>;
  if (kind === "right" || kind === "left") return <span className="flex h-[36px] items-center justify-center gap-[7px] px-[11px]">{kind === "left" ? photo : null}{lines("flex-1")}{kind === "right" ? photo : null}</span>;
  if (kind === "full") return <span className="grid h-[36px] place-items-center rounded-[6px] bg-[#92a8d0] text-white"><MountainSnow className="size-[20px]" /></span>;
  return <span className="grid h-[36px] place-items-center rounded-[6px] bg-[#d3e1fb] text-[#6f9bf0]">{kind === "center" ? lines("w-[36px] items-center") : kind === "video" ? <Play className="size-[17px]" /> : <span className="flex flex-col items-center gap-[2px]"><MountainSnow className="size-[19px]" /><span className="flex gap-[3px]">{[0, 1, 2].map((dot) => <span key={dot} className="size-[3px] rounded-full bg-white" />)}</span></span>}</span>;
}

function HeroPanel({ section, tab }: PanelProps) {
  const { style, patchStyle } = useApp();
  const set = usePatch(section);
  const { data } = section;
  if (tab === "content") {
    return (
      <div className="space-y-[12px]">
        <Field label="Kichik sarlavha"><input className={mid} value={String(data.eyebrow ?? "")} onChange={(event) => set({ eyebrow: event.target.value })} /></Field>
        <Field label="Sarlavha"><textarea className={cn(input, "block h-[58px] py-[7px]")} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
        <Field label="Matn"><textarea className={cn(input, "block h-[58px] py-[7px]")} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field>
        <Field label="Tugma matni"><input className={mid} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Field>
        <Field label="Tugma havolasi"><input className={mid} value={String(data.buttonLink ?? "")} onChange={(event) => set({ buttonLink: event.target.value })} /></Field>
        <div><Caption>Rasm</Caption><ImageRow src={String(data.image || photos.hero)} name={String(data.imageName ?? "hero.jpg")} size="" /></div>
      </div>
    );
  }
  return (
    <div className="space-y-[11px]">
      <div>
        <Caption>Joylashuv (layout)</Caption>
        <div className="grid grid-cols-3 gap-[7px]">
          {layouts.map(([id, label]) => (
            <button key={id} type="button" onClick={() => patchStyle({ heroLayout: id })} className={cn("h-[70px] rounded-[9px] border p-[5px] text-[10.5px] font-medium tracking-[-0.035em] text-ink", style.heroLayout === id ? "border-[1.5px] border-primary bg-[#eef4ff]" : "border-line/60 bg-white shadow-[0_2px_8px_rgba(20,50,120,.04)]")}>
              <LayoutGlyph kind={id} /><span className="mt-[5px] block whitespace-nowrap">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <Caption>Fon</Caption>
        <Choice strong value={style.heroBg} onChange={(heroBg) => patchStyle({ heroBg })} options={[{ id: "color", label: "Rang" }, { id: "image", label: "Rasm" }, { id: "gradient", label: "Gradient" }]} />
        <label className={cn("mt-[9px] flex h-[32px] cursor-pointer items-center gap-[13px] rounded-[7px] pl-[5px] pr-[10px]", border)}>
          <span className="relative h-[23px] w-[26px] overflow-hidden rounded-[5px]" style={{ background: style.heroColor }}><input type="color" aria-label="Fon rangi" value={/^#[0-9a-f]{6}$/i.test(style.heroColor) ? style.heroColor : "#0b1220"} onChange={(event) => patchStyle({ heroColor: event.target.value.toUpperCase() })} className="absolute inset-0 cursor-pointer opacity-0" /></span>
          <input aria-label="Rang kodi" value={style.heroColor} onChange={(event) => patchStyle({ heroColor: event.target.value })} className="min-w-0 flex-1 bg-transparent text-[12.5px] uppercase tracking-[-0.02em] text-ink outline-none" />
          <ChevronDown className="size-[16px] text-ink" />
        </label>
      </div>
      <Range label="Qoraytirish (rasm ustiga)" unit="%" value={style.heroOverlay ?? 40} min={0} max={97} onChange={(heroOverlay) => patchStyle({ heroOverlay })} />
      <div className="border-t border-line/60 pt-[9px]"><Caption>Balandlik</Caption><Choice value={style.heroHeight ?? "mid"} onChange={(heroHeight) => patchStyle({ heroHeight })} options={[{ id: "small", label: "Kichik" }, { id: "mid", label: "O'rta" }, { id: "screen", label: "To'liq ekran" }]} /></div>
      <div>
        <Caption>Matn tekislash</Caption>
        <div className="grid grid-cols-2 gap-[8px]">
          {([["left", AlignLeft], ["center", AlignCenter]] as const).map(([id, Icon]) => <button key={id} type="button" aria-label={id === "left" ? "Chapga" : "Markazga"} onClick={() => patchStyle({ heroAlign: id })} className={cn("grid h-[34px] place-items-center rounded-[9px] border", (style.heroAlign ?? "left") === id ? "border-primary/70 bg-[#dbe8ff] text-primary" : "border-line/60 text-ink")}><Icon className="size-[22px]" strokeWidth={1.7} /></button>)}
        </div>
      </div>
      <div className="border-t border-line/60 pt-[8px]"><Caption>Animatsiya</Caption><Pick value={style.heroAnim || "fade"} onChange={(heroAnim) => patchStyle({ heroAnim })}><option value="fade">Yumshoq paydo bo&apos;lish</option><option value="slide">Pastdan chiqish</option><option value="none">Animatsiyasiz</option></Pick></div>
    </div>
  );
}

/* ------------------------------------------------------------ 36 */

function ProductsPanel({ section, tab }: PanelProps) {
  const { products } = useApp();
  const set = usePatch(section);
  const { data } = section;
  const source = String(data.source ?? "all");
  const names = [...new Set(products.map((product) => product.category))];
  const picked = Array.isArray(data.picked) ? data.picked.map(String) : [];
  const count = Number(data.count ?? 8);
  if (tab === "design") {
    return (
      <div className="space-y-[14px]">
        <div><Caption>Kartochka ko&apos;rinishi</Caption><Choice value={String(data.cardStyle ?? "border")} onChange={(cardStyle) => set({ cardStyle })} options={[{ id: "border", label: "Ramkali" }, { id: "shadow", label: "Soyali" }, { id: "rich", label: "Katta" }, { id: "service", label: "Xizmat" }]} /></div>
        <div><Caption>Qatorda (ustunlar soni)</Caption><Choice value={String(data.columns ?? 4)} onChange={(columns) => set({ columns: Number(columns) })} options={["2", "3", "4"].map((id) => ({ id, label: id }))} /></div>
        <Toggle icon={Tag} label="Narxni ko'rsatish" checked={data.showPrice !== false} onChange={(showPrice) => set({ showPrice })} />
      </div>
    );
  }
  const sources: [string, string, LucideIcon][] = [["all", "Barchasi", Box], ["category", "Toifa bo'yicha", Tag], ["manual", "Qo'lda tanlash", List]];
  return (
    <div className="pt-[6px]">
      <Field label="Sarlavha"><input className={mid} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <div className="mt-[13px]"><Field label="Qisqa matn"><textarea className={cn(input, "block h-[62px] py-[7px] leading-[1.5]")} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field></div>
      <Caption className="mt-[13px]">Qaysi mahsulotlar?</Caption>
      <div className="grid grid-cols-3 items-center gap-[6px]">
        {sources.map(([id, label, Icon]) => {
          const on = source === id;
          return (
            <div key={id} className={cn("relative rounded-[9px] border text-[11px] font-medium tracking-[-0.04em] text-ink", on ? "border-primary bg-[#f4f8ff]" : "border-line/60", id === "category" ? "h-[106px]" : "h-[104px]")}>
              <button type="button" onClick={() => set({ source: id, ...(id === "category" && !data.category ? { category: names[0] } : {}) })} className="block size-full pl-[10px] text-left">
                <Icon className={cn("size-[21px]", on && "text-primary")} strokeWidth={1.6} style={{ marginBottom: id === "category" && on ? 24 : 8, marginTop: id === "category" && on ? -14 : 0 }} />
                <span className={cn("block whitespace-nowrap", id === "category" && on && "-mt-[18px]")}>{label}</span>
              </button>
              <span className={cn("pointer-events-none absolute right-[8px] top-[8px] grid size-[14px] place-items-center rounded-full border-[1.5px]", on ? "border-primary" : "border-[#c5d0e6]")}>{on ? <span className="size-[7px] rounded-full bg-primary" /> : null}</span>
              {id === "category" && on ? (
                <span className="absolute inset-x-[7px] bottom-[9px]">
                  <select aria-label="Toifa" value={String(data.category ?? names[0])} onChange={(event) => set({ category: event.target.value })} className={cn(input, "h-[25px] appearance-none px-[8px] text-[10.5px]")}>{names.map((name) => <option key={name}>{name}</option>)}</select>
                  <ChevronDown className="pointer-events-none absolute right-[6px] top-[6px] size-[13px]" />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
      {source === "manual" ? (
        <div className="panel-scroll mt-[8px] max-h-[130px] space-y-[5px] overflow-auto rounded-[8px] border border-line p-[8px]">
          {products.map((product) => <label key={product.id} className="flex items-center gap-[8px] text-[12px] text-ink"><input type="checkbox" checked={picked.includes(product.id)} onChange={() => set({ picked: picked.includes(product.id) ? picked.filter((id) => id !== product.id) : [...picked, product.id] })} />{product.name}</label>)}
        </div>
      ) : null}
      <div className="mt-[20px] grid grid-cols-[122px_1fr] gap-[19px] border-t border-line/60 pt-[14px]">
        <div>
          <Caption>Soni</Caption>
          <div className={cn("flex h-[33px] items-center justify-between rounded-[7px] px-[9px] text-[12.5px] text-ink", border)}>
            <button type="button" aria-label="Kamaytirish" onClick={() => set({ count: Math.max(1, count - 1) })} className="text-primary"><Minus className="size-[15px]" /></button><span>{count}</span><button type="button" aria-label="Ko'paytirish" onClick={() => set({ count: Math.min(24, count + 1) })} className="text-primary"><Plus className="size-[15px]" /></button>
          </div>
        </div>
        <div><Caption>Saralash</Caption><Pick value={String(data.sort ?? "new")} onChange={(sort) => set({ sort })}><option value="new">Eng yangilari</option><option value="cheap">Arzonlari</option><option value="expensive">Qimmatlari</option><option value="name">Nomi bo&apos;yicha</option></Pick></div>
      </div>
      <Toggle icon={LayoutGrid} label="Katalogga o'tish tugmasi" checked={Boolean(data.showCatalog)} onChange={(showCatalog) => set({ showCatalog })} className="mt-[14px] h-[48px] border-y border-line/60 pl-[4px]" />
      <Link href="/studio/mahsulotlar" className="mt-[15px] flex h-[37px] items-center justify-center gap-[12px] rounded-[8px] border border-[#bcd0f3] bg-[#f3f7ff] text-[12.5px] font-medium tracking-[-0.03em] text-primary"><ExternalLink className="size-[16px]" /> Mahsulotlarni boshqarish →</Link>
    </div>
  );
}

/* ------------------------------------------------------------ 37 */

function FeaturesPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const items = readJson<FeatureItem[]>(data.items, defaultFeatures);
  const [open, setOpen] = useState(0);
  const [choosing, setChoosing] = useState(false);
  const save = (next: FeatureItem[]) => set({ items: JSON.stringify(next) });
  const look = String(data.iconStyle ?? "square");
  const Truck = featureIcons.truck;
  const design = (
    <div>
      <Caption>Dizayn</Caption>
      <div className="grid grid-cols-[108px_1fr] gap-[16px]">
        <div><Hint>Qatorda (ustunlar)</Hint><Choice value={String(data.columns ?? 4)} onChange={(columns) => set({ columns: Number(columns) })} options={["2", "3", "4"].map((id) => ({ id, label: id }))} /></div>
        <div>
          <Hint>Ikon uslubi</Hint>
          <div className="grid grid-cols-3 rounded-[9px] border border-line/60">
            {([["plain", "Oddiy"], ["circle", "Doira ichida"], ["square", "Kvadrat"]] as const).map(([id, label]) => (
              <button key={id} type="button" onClick={() => set({ iconStyle: id })} className={cn("flex h-[72px] flex-col items-center justify-center gap-[9px] whitespace-nowrap rounded-[8px] text-[9.5px] font-medium tracking-[-0.05em] text-ink", look === id && "bg-[#dbe8ff]")}>
                <span className={cn("grid size-[30px] place-items-center", id === "circle" && "rounded-full", id === "square" && "rounded-[7px]", id !== "plain" && (look === id ? "bg-primary text-white" : "bg-[#dbe5f8]"))}><Truck className="size-[19px]" /></span>{label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
  if (tab === "design") return design;
  return (
    <div>
      <div className="-mt-[4px] space-y-[8px]">
        <Field tight label="Sarlavha"><input className={cn(low, "h-[28px]")} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
        <Field tight label="Matn"><input className={cn(low, "h-[28px]")} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field>
      </div>
      <Caption className="mb-[5px] mt-[9px]">Bandlar ({items.length} ta)</Caption>
      <div className="space-y-[5px]">
        {items.map((item, index) => {
          const expanded = open === index;
          const Icon = featureIcons[item.icon] ?? Star;
          return (
            <div key={index} className={cn("rounded-[8px]", border, expanded && "border-[#b7cdf5] bg-[#f7faff]")}>
              <div className={cn("flex h-[26px] items-center gap-[7px] px-[9px] text-[11.5px] font-medium tracking-[-0.035em] text-ink", expanded && "border-b border-line/60")}>
                <Grip /><button type="button" onClick={() => setOpen(expanded ? -1 : index)} className="ml-[8px] min-w-0 flex-1 truncate text-left">{item.title}</button>
                <IconButton label="Nusxa" onClick={() => save(twice(items, index))}><CopyMark /></IconButton><IconButton danger label="O'chirish" onClick={() => save(without(items, index))}><TrashMark /></IconButton><IconButton label="Ochish" onClick={() => setOpen(expanded ? -1 : index)}><ChevronDown className={cn("size-[15px]", expanded && "rotate-180")} /></IconButton>
              </div>
              {expanded ? (
                <div className="grid grid-cols-[82px_1fr] gap-[11px] p-[9px]">
                  <button type="button" onClick={() => setChoosing(!choosing)} className="rounded-[8px] bg-white text-[10px] font-medium tracking-[-0.04em] text-primary"><span className="grid h-[57px] place-items-center"><span className="grid size-[39px] place-items-center rounded-[9px] bg-[#e1ebff]"><Icon className="size-[25px]" /></span></span><span className="block rounded-[6px] bg-[#e8f0ff] py-[6px]">Ikonni tanlash</span></button>
                  <div className="space-y-[6px]">
                    <Field tight label="Sarlavha"><input className={low} value={item.title} onChange={(event) => save(changed(items, index, { title: event.target.value }))} /></Field>
                    <Field tight label="Matn"><textarea className={cn(input, "block h-[41px] rounded-[6px] py-[4px] text-[11.5px] leading-[1.35]")} value={item.text} onChange={(event) => save(changed(items, index, { text: event.target.value }))} /></Field>
                  </div>
                  {choosing ? <div className="col-span-2 grid grid-cols-7 gap-[5px]">{Object.entries(featureIcons).map(([id, Pic]) => <button key={id} type="button" aria-label={id} onClick={() => { save(changed(items, index, { icon: id })); setChoosing(false); }} className={cn("grid h-[31px] place-items-center rounded-[7px] border", item.icon === id ? "border-primary bg-[#dbe8ff] text-primary" : "border-line")}><Pic className="size-[17px]" /></button>)}</div> : null}
                </div>
              ) : null}
            </div>
          );
        })}
        <AddButton onClick={() => { save([...items, { icon: "star", title: "Yangi band", text: "Qisqa izoh" }]); setOpen(items.length); }}>Band qo&apos;shish</AddButton>
      </div>
      <div className="mt-[12px]">{design}</div>
    </div>
  );
}

/* ------------------------------------------------------------ 38 */

function AboutPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const stats = readJson<StatItem[]>(data.stats, defaultStats);
  const save = (next: StatItem[]) => set({ stats: JSON.stringify(next) });
  if (tab === "design") return <div><Caption>Rasm joylashuvi</Caption><Choice value={String(data.imageSide ?? "left")} onChange={(imageSide) => set({ imageSide })} options={[{ id: "left", label: "Chapda" }, { id: "right", label: "O'ngda" }]} /></div>;
  return (
    <div className="-mt-[6px] space-y-[6px]">
      <Field tight label="Kichik sarlavha"><input className={low} value={String(data.eyebrow ?? "")} onChange={(event) => set({ eyebrow: event.target.value })} /></Field>
      <Field tight label="Sarlavha"><input className={cn(low, "text-[11.5px]")} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <div>
        <Caption className="mb-[3px] text-[11.5px]">Matn</Caption>
        <div className={cn("rounded-[7px]", border)}>
          <div className="flex h-[25px] items-center gap-[17px] border-b border-line/60 px-[16px] text-ink"><Bold className="size-[13px]" /><Italic className="mr-[8px] size-[13px]" /><span className="flex items-center gap-[3px]"><List className="size-[14px]" /><ChevronDown className="size-[12px]" /></span><Link2 className="size-[14px]" /></div>
          <textarea aria-label="Matn" value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} className="block h-[68px] w-full resize-y bg-transparent px-[12px] py-[6px] text-[11.5px] leading-[1.25] tracking-[-0.035em] text-ink outline-none" />
        </div>
      </div>
      <div><Caption className="mb-[3px] text-[11.5px]">Rasm</Caption><ImageRow src={String(data.image || photos.store)} name={String(data.imageName || "biz-haqimizda.jpg")} size={String(data.imageSize || "")} /></div>
      <div>
        <Caption className="mb-[3px] text-[11.5px]">Raqamlar</Caption>
        <div className="space-y-[5px]">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center gap-[7px]">
              <Grip />
              <input aria-label="Raqam" className={cn(low, "h-[23px] !w-[68px] shrink-0 text-[11px]")} value={stat.value} onChange={(event) => save(changed(stats, index, { value: event.target.value }))} />
              <input aria-label="Izoh" className={cn(low, "h-[23px] !w-0 flex-1 text-[11px]")} value={stat.label} onChange={(event) => save(changed(stats, index, { label: event.target.value }))} />
              <IconButton label="Nusxa" onClick={() => save(twice(stats, index))}><CopyMark /></IconButton><IconButton danger label="O'chirish" onClick={() => save(without(stats, index))}><TrashMark /></IconButton>
            </div>
          ))}
          <AddButton low onClick={() => save([...stats, { value: "1", label: "Yangi" }])}>Qo&apos;shish</AddButton>
        </div>
      </div>
      <Toggle label="Raqamlarni ko'rsatish" checked={data.showStats !== false} onChange={(showStats) => set({ showStats })} className="pt-[4px]" />
      <div className="space-y-[6px] border-t border-line/60 pt-[7px]">
        <Caption className="mb-0 text-[11.5px]">Tugma</Caption>
        <Line label="Matn" width={94}><input className={low} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Line>
        <Line label="Havola (link)" width={94}><Pick small icon={Link2} value={String(data.link ?? "/biz-haqimizda")} onChange={(link) => set({ link })}><option>/biz-haqimizda</option><option>/katalog</option><option>/aloqa</option></Pick></Line>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 39 */

function GalleryGlyph({ kind }: { kind: string }) {
  const box = "rounded-[2px] bg-[#a9c4f5]";
  if (kind === "carousel") return <span className="flex h-[27px] items-center gap-[2px]"><span className={cn(box, "h-[17px] w-[7px]")} /><span className={cn(box, "h-[25px] w-[21px] bg-[#7fa7f0]")} /><span className={cn(box, "h-[17px] w-[7px]")} /></span>;
  return <span className="grid h-[27px] w-[32px] grid-cols-3 grid-rows-4 gap-[2px]">{kind === "grid" ? [0, 1, 2, 3, 4, 5].map((cell) => <span key={cell} className={cn(box, "row-span-2")} />) : ["row-span-3", "row-span-2", "row-span-3", "row-span-2", "row-span-1", "row-span-1"].map((span, index) => <span key={index} className={cn(box, span, "bg-[#6f9bee]")} />)}</span>;
}

function GalleryPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const images = readImages(data.images);
  const layout = String(data.layout ?? "masonry");
  const move = (from: number, to: number) => {
    const next = [...images];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    set({ images: next });
  };
  const design = (
    <div>
      <Caption className="mb-[4px] text-[13.5px]">Dizayn</Caption>
      <Hint>Joylashuv (layout)</Hint>
      <div className="grid grid-cols-3 gap-[7px]">
        {([["grid", "To'r"], ["masonry", "Masonry"], ["carousel", "Karusel"]] as const).map(([id, label]) => <button key={id} type="button" onClick={() => set({ layout: id })} className={cn("flex h-[65px] flex-col items-center justify-center gap-[7px] rounded-[9px] border text-[11.5px] font-medium tracking-[-0.03em] text-ink", layout === id ? "border-primary/70 bg-[#dbe8ff]" : "border-line/60")}><GalleryGlyph kind={id} />{label}</button>)}
      </div>
      <Caption className="mt-[12px]">Qatorda <span className="font-normal">(ustunlar soni)</span></Caption>
      <Choice value={String(data.columns ?? 4)} onChange={(columns) => set({ columns: Number(columns) })} options={["2", "3", "4", "5"].map((id) => ({ id, label: id }))} />
      <Caption className="mt-[12px]">Oraliq <span className="font-normal">(rasmlar orasidagi masofa)</span></Caption>
      <Range unit=" px" value={Number(data.gap ?? 24)} min={4} max={54} onChange={(gap) => set({ gap })} />
      <Toggle icon={Maximize2} label="Bosganda kattalashtirish (lightbox)" checked={Boolean(data.lightbox)} onChange={(lightbox) => set({ lightbox })} className="mt-[15px] rounded-[9px] bg-[#f7f9fe] px-[6px] py-[7px]" />
    </div>
  );
  if (tab === "design") return design;
  return (
    <div>
      <Field label="Sarlavha"><input className={cn(mid, "h-[28px]")} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <Caption className="mt-[13px]">Rasmlar ({images.length} ta)</Caption>
      <div className="grid grid-cols-4 gap-[7px]">
        <button type="button" onClick={() => set({ images: [...images, galleryLibrary.find((src) => !images.includes(src)) ?? galleryLibrary[0]] })} className="flex h-[73px] flex-col items-center justify-center gap-[6px] rounded-[8px] border border-dashed border-[#7da3ef] bg-[#f0f5ff] text-[9.5px] font-medium tracking-[-0.04em] text-primary"><Plus className="size-[18px]" /> Rasm yuklash</button>
        {images.map((src, index) => (
          <div key={`${src}-${index}`} draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); move(Number(event.dataTransfer.getData("text/plain")), index); }} className="relative h-[73px] overflow-hidden rounded-[8px] bg-slate-100">
            <img src={src} alt="" className="size-full object-cover" />
            <span className="absolute left-[4px] top-[4px] grid size-[16px] place-items-center rounded-[4px] bg-white/90"><GripVertical className="size-[12px] text-ink" /></span>
            <button type="button" aria-label="Olib tashlash" onClick={() => set({ images: without(images, index) })} className="absolute right-[4px] top-[4px] grid size-[16px] place-items-center rounded-full bg-white text-primary"><X className="size-[11px]" strokeWidth={2.6} /></button>
          </div>
        ))}
      </div>
      <Split className="my-[14px]" />
      {design}
    </div>
  );
}

/* ------------------------------------------------------------ 40 */

function FaqPanel({ section, tab }: PanelProps) {
  const { toast } = useApp();
  const set = usePatch(section);
  const { data } = section;
  const items = readJson<FaqItem[]>(data.items, defaultFaqs);
  const open = Number(data.open ?? 1);
  const save = (next: FaqItem[], nextOpen = open) => set({ items: JSON.stringify(next), open: nextOpen });
  if (tab === "design") return <p className="text-[12.5px] leading-[1.5] tracking-[-0.02em] text-body">Savol-javob bo&apos;limi saytning umumiy shrifti va rangidan foydalanadi. Ularni «Uslub» panelida o&apos;zgartirasiz.</p>;
  return (
    <div>
      <Field label="Sarlavha"><input className={cn(mid, "h-[28px]")} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <Caption className="mb-[5px] mt-[10px]">Savollar ({items.length} ta)</Caption>
      <div className="space-y-[4px]">
        {items.map((item, index) => {
          const expanded = open === index;
          return (
            <div key={index} className={cn("rounded-[8px] border border-line/60", expanded && "bg-[#fafcff]")}>
              <div className="flex h-[25px] items-center gap-[8px] px-[7px] text-[11.5px] font-medium tracking-[-0.04em] text-ink">
                <Grip /><button type="button" onClick={() => set({ open: expanded ? -1 : index })} className="min-w-0 flex-1 truncate text-left">{item.q}</button>
                {expanded ? <><IconButton label="Nusxa" onClick={() => save(twice(items, index), index + 1)}><CopyMark /></IconButton><IconButton danger label="O'chirish" onClick={() => save(without(items, index), 0)}><TrashMark /></IconButton></> : null}
                <IconButton label="Ochish" onClick={() => set({ open: expanded ? -1 : index })}><ChevronDown className={cn("size-[15px]", expanded && "rotate-180")} /></IconButton>
              </div>
              {expanded ? <div className="space-y-[5px] px-[9px] pb-[8px] pl-[30px]"><Field tight label="Savol"><input className={low} value={item.q} onChange={(event) => save(changed(items, index, { q: event.target.value }))} /></Field><Field tight label="Javob"><textarea className={cn(input, "block h-[74px] rounded-[6px] px-[9px] py-[5px] text-[11.5px] leading-[1.35]")} value={item.a} onChange={(event) => save(changed(items, index, { a: event.target.value }))} /></Field></div> : null}
            </div>
          );
        })}
      </div>
      <div className="mt-[13px]"><AddButton onClick={() => save([...items, { q: "Yangi savol?", a: "Javobni shu yerga yozing." }], items.length)}>Savol qo&apos;shish</AddButton></div>
      <div className="mt-[18px] flex gap-[11px] rounded-[9px] bg-[#eaf1ff] px-[12px] py-[13px] tracking-[-0.04em]">
        <Lightbulb className="size-[20px] shrink-0 text-primary" strokeWidth={1.7} />
        <div className="flex-1">
          <div className="text-[12px] font-bold text-ink">Ko&apos;p so&apos;raladigan savollar namunasi</div>
          <p className="mt-[6px] text-[10.5px] leading-[1.35] text-body">Do&apos;konlar uchun tayyor savollar to&apos;plami (buyurtma, yetkazib berish, to&apos;lov, qaytarish va h.k.).</p>
          <button type="button" onClick={() => { save(defaultFaqs, 1); toast("success", "Namunalar qo'shildi"); }} className="mx-auto mt-[10px] flex h-[29px] items-center rounded-[8px] border border-[#9dbdf5] bg-white px-[16px] text-[11.5px] font-medium text-primary">Namunalarni qo&apos;shish &nbsp;→</button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 41 */

function ContactPanel({ section, tab }: PanelProps) {
  const { toast } = useApp();
  const set = usePatch(section);
  const { data } = section;
  const hours = readJson<HourSlot[]>(data.schedule, defaultHours);
  const saveHours = (index: number, next: Partial<HourSlot>) => set({ schedule: JSON.stringify(changed(hours, index, next)) });
  if (tab === "design") return <p className="text-[12.5px] leading-[1.5] tracking-[-0.02em] text-body">Aloqa bloki sahifa rangi va tugma uslubidan foydalanadi. Ularni «Uslub» panelida o&apos;zgartirasiz.</p>;
  const contacts: [string, string, AnyIcon][] = [["phone", "Telefon", Phone], ["telegram", "Telegram", Send], ["instagram", "Instagram", InstagramIcon]];
  return (
    <div>
      <div className="space-y-[7px]">
        {contacts.map(([key, label, Icon]) => <Line key={key} width={70} label={<b className="text-[11.5px] font-semibold">{label}</b>}><span className="relative block"><Icon className="absolute left-[10px] top-1/2 size-[15px] -translate-y-1/2 text-ink" /><input aria-label={label} className={cn(low, "h-[27px] pl-[36px]")} {...(key === "phone" ? phoneField(String(data.phone ?? ""), (phone) => set({ phone })) : { value: String(data[key] ?? ""), onChange: (event: React.ChangeEvent<HTMLInputElement>) => set({ [key]: event.target.value }) })} /></span></Line>)}
        <Line width={70} label={<b className="text-[11.5px] font-semibold">Manzil</b>}><span className="relative block"><MapPin className="absolute left-[10px] top-1/2 size-[15px] -translate-y-1/2 text-ink" /><textarea aria-label="Manzil" className={cn(input, "block h-[43px] resize-none py-[5px] pl-[36px] pr-[4px] text-[11.5px] leading-[1.4]")} value={String(data.address ?? "")} onChange={(event) => set({ address: event.target.value })} /></span></Line>
      </div>
      <div className="mt-[9px] grid grid-cols-[117px_1fr] gap-[12px]">
        <div className="relative h-[51px] overflow-hidden rounded-[8px]"><img src="/design/set/map.jpg" alt="Xarita namunasi" className="size-full object-cover" /><MapPin className="absolute left-1/2 top-1/2 size-[20px] -translate-x-1/2 -translate-y-1/2 fill-primary text-white" /></div>
        <div className="grid place-items-center rounded-[8px] border border-line/60"><button type="button" onClick={() => { set({ pinned: true }); toast("success", "Xaritada belgilandi"); }} className="flex h-[29px] items-center gap-[8px] rounded-[8px] border border-line px-[11px] text-[11.5px] font-medium tracking-[-0.035em] text-primary"><MapPin className="size-[15px]" /> Xaritada belgilash</button></div>
      </div>
      <Caption className="mb-[4px] mt-[11px]">Ish vaqti</Caption>
      <div className="grid grid-cols-7 rounded-[8px] border border-line/60 py-[6px] text-center text-[10.5px] text-ink">
        {hours.map((slot, index) => (
          <div key={slot.d}>
            <div className="mb-[6px] border-b border-line/60 pb-[5px] font-semibold">{slot.d}</div>
            <input aria-label={`${slot.d} ochilish`} value={slot.a} onChange={(event) => saveHours(index, { a: event.target.value })} className="block w-full bg-transparent text-center leading-[1.2] outline-none focus:text-primary" />
            <input aria-label={`${slot.d} yopilish`} value={slot.b} onChange={(event) => saveHours(index, { b: event.target.value })} className="block w-full bg-transparent text-center leading-[1.2] outline-none focus:text-primary" />
          </div>
        ))}
      </div>
      <Caption className="mb-[2px] mt-[12px]">Forma</Caption>
      {([["formName", User, "Ism maydoni"], ["formPhone", Phone, "Telefon maydoni"], ["formNote", MessageCircle, "Izoh maydoni"]] as const).map(([key, icon, label]) => <Toggle key={key} icon={icon} label={label} checked={data[key] !== false} onChange={(next) => set({ [key]: next })} className="h-[27px] pl-[11px]" />)}
      <div className="mt-[8px] border-t border-line/60 pt-[7px]"><Field label="Arizalar qayerga boradi?"><Pick small icon={Send} value={String(data.destination ?? "Telegram bot")} onChange={(destination) => set({ destination })}><option>Telegram bot</option><option>Email</option><option>Sayt paneli</option></Pick></Field></div>
      <div className="mt-[9px]"><Field label="Tugma matni"><input className={cn(low, "h-[28px]")} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Field></div>
    </div>
  );
}

/* ------------------------------------------------------------ 42 */

function PromoPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const color = String(data.textColor ?? "#ffffff");
  const image = String(data.bg ?? "image") === "image";
  const design = (
    <div className="space-y-[9px]">
      <div><Caption className="mb-[3px]">Dizayn</Caption><Hint>Banner balandligi</Hint><Choice value={String(data.height ?? "mid")} onChange={(height) => set({ height })} options={[{ id: "small", label: "Kichik" }, { id: "mid", label: "O'rta" }, { id: "tall", label: "Baland" }]} /></div>
      <Line label="Matn rangi" width={101}>
        <span className="flex items-center gap-[15px]">
          {["#ffffff", "#0B1033", "#a9cdfb"].map((item) => <button key={item} type="button" aria-label={`Matn rangi ${item}`} onClick={() => set({ textColor: item })} className={cn("size-[19px] rounded-full border-[1.5px]", color === item ? "border-primary ring-2 ring-primary/20" : "border-transparent")} style={{ background: item }} />)}
          <label className="relative size-[19px] cursor-pointer overflow-hidden rounded-full" style={{ background: "conic-gradient(#f43f5e,#f59e0b,#22c55e,#3b82f6,#a855f7,#f43f5e)" }}><input type="color" aria-label="Boshqa rang" value={/^#[0-9a-f]{6}$/i.test(color) ? color : "#ffffff"} onChange={(event) => set({ textColor: event.target.value })} className="absolute inset-0 cursor-pointer opacity-0" /></label>
        </span>
      </Line>
      <Line label="Matn joylashuvi" width={101}><Choice value={String(data.align ?? "left")} onChange={(align) => set({ align })} options={([["left", AlignLeft, "Chapga"], ["center", AlignCenter, "Markazga"], ["right", AlignRight, "O'ngga"]] as const).map(([id, Icon, title]) => ({ id: id as string, title, label: <Icon className="size-[17px]" /> }))} /></Line>
    </div>
  );
  if (tab === "design") return design;
  return (
    <div className="-mt-[6px]">
      <div className="space-y-[5px]">
        {([["title", "Sarlavha"], ["text", "Matn"], ["button", "Tugma matni"]] as const).map(([key, label]) => <Field key={key} tight label={label}><input className={cn(low, "h-[24px]")} value={String(data[key] ?? "")} onChange={(event) => set({ [key]: event.target.value })} /></Field>)}
        <div className="pt-[3px]"><Line label={<b className="font-semibold">Havola (link)</b>} width={92}><Pick small icon={Link2} value={String(data.link ?? "Katalog → Qishki")} onChange={(link) => set({ link })}><option>Katalog → Qishki</option><option>Bosh sahifa</option><option>Aloqa</option></Pick></Line></div>
      </div>
      <Caption className="mb-[3px] mt-[10px]">Fon</Caption>
      <div className="mb-[7px] flex gap-[30px] pl-[5px] text-[11.5px] tracking-[-0.03em] text-ink">
        {([["image", "Rasm"], ["color", "Rang"]] as const).map(([id, label]) => <button key={id} type="button" role="radio" aria-checked={image === (id === "image")} onClick={() => set({ bg: id })} className="flex items-center gap-[10px]"><span className={cn("grid size-[14px] place-items-center rounded-full border-[1.5px]", image === (id === "image") ? "border-primary" : "border-[#b7c3da]")}>{image === (id === "image") ? <span className="size-[7px] rounded-full bg-primary" /> : null}</span>{label}</button>)}
      </div>
      {image ? <ImageRow src={String(data.image || photos.winter)} name={String(data.imageName || "qishki-banner.jpg")} size={String(data.imageSize || "2.4 MB")} /> : null}
      <Caption className="mb-[2px] mt-[9px]">Aksiya muddati</Caption>
      <div className="grid grid-cols-2 gap-[21px]">
        {([["start", "Boshlanish"], ["end", "Tugash"]] as const).map(([key, label]) => <label key={key} className="text-[11px] tracking-[-0.03em] text-ink">{label}<span className="relative mt-[2px] block"><Calendar className="absolute left-[11px] top-1/2 size-[14px] -translate-y-1/2" /><input className={cn(low, "pl-[35px] text-[11.5px]")} value={String(data[key] ?? "")} onChange={(event) => set({ [key]: event.target.value })} /></span></label>)}
      </div>
      <Toggle icon={Clock} label="Muddat tugagach avtomatik yashirish" checked={Boolean(data.autoHide)} onChange={(autoHide) => set({ autoHide })} className="mt-[9px] pl-[4px]" />
      <div className="mb-[11px] mt-[8px] flex h-[31px] items-center gap-[13px] rounded-[7px] bg-[#e2ecff] px-[12px] text-[11.5px] font-medium tracking-[-0.03em] text-primary"><Calendar className="size-[15px]" /> Aksiya: {String(data.start)} – {String(data.end)}</div>
      {design}
    </div>
  );
}

/* ------------------------------------------------------------ 43 */

const changeLink = (columns: FooterColumn[], column: number, row: number, next: Partial<FooterLink>) => changed(columns, column, { links: changed(columns[column].links, row, next) });

function FooterPanel({ section, tab }: PanelProps) {
  const set = usePatch(section);
  const { data } = section;
  const columns = readJson<FooterColumn[]>(data.columns, defaultColumns);
  const socials = readJson<SocialItem[]>(data.socials, defaultSocials);
  const [open, setOpen] = useState(1);
  const save = (next: FooterColumn[]) => set({ columns: JSON.stringify(next) });
  const saveSocials = (next: SocialItem[]) => set({ socials: JSON.stringify(next) });
  if (tab === "design") return <div><Caption>Fon</Caption><Choice value={String(data.theme ?? "dark")} onChange={(theme) => set({ theme })} options={[{ id: "dark", label: "To'q" }, { id: "light", label: "Och" }, { id: "brand", label: "Asosiy rang" }]} /></div>;
  const tiny = cn(input, "h-[20px] rounded-[5px] px-[6px] text-[10px] tracking-[-0.045em]");
  return (
    <div className="-mt-[6px]">
      <Caption className="mb-0 text-[11.5px]">Logo</Caption>
      <Toggle label="Logoni ko'rsatish" checked={data.showLogo !== false} onChange={(showLogo) => set({ showLogo })} className="-mt-[2px] pl-[4px] text-[11.5px] font-normal" />
      <div className="mt-[3px] flex h-[34px] items-center gap-[8px] rounded-[8px] border border-line/60 pl-[12px] pr-[6px] text-[15px] font-bold tracking-[-0.05em] text-ink"><BagIcon className="size-[20px]" /><span className="flex-1">{String(data.logoText || "ModaUZ")}</span><Link href="/studio/rasmlar" className="flex h-[25px] items-center gap-[6px] rounded-[7px] border border-line px-[9px] text-[11px] font-medium tracking-[-0.03em] text-primary"><ExternalLink className="size-[13px]" /> Almashtirish</Link></div>
      <div className="mt-[6px]"><Field tight label="Qisqa matn"><textarea className={cn(input, "block h-[35px] resize-none rounded-[6px] py-[3px] text-[11px] leading-[1.25]")} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field></div>
      <Caption className="mb-[3px] mt-[6px] text-[11.5px]">Ustunlar</Caption>
      <div className="space-y-[3px]">
        {columns.map((column, index) => {
          const expanded = open === index;
          return (
            <div key={index} className={cn("rounded-[7px] border border-line/70", expanded && "border-[#b7cdf5]")}>
              <div className={cn("flex h-[21px] items-center gap-[7px] rounded-t-[6px] px-[6px] text-[11px] tracking-[-0.04em] text-ink", expanded && "bg-[#e6eeff]")}>
                <Grip /><button type="button" onClick={() => setOpen(expanded ? -1 : index)} className="ml-[8px] flex-1 text-left"><b className="font-semibold">{column.title}</b> <span className="text-[10px] text-body">({column.links.length} ta havola)</span></button>
                <IconButton label="Nusxa" onClick={() => save(twice(columns, index))}><Copy className="size-[12px]" /></IconButton><IconButton label="Ochish" onClick={() => setOpen(expanded ? -1 : index)}><ChevronDown className={cn("size-[14px]", expanded && "rotate-180")} /></IconButton>
              </div>
              {expanded ? (
                <div className="space-y-[2px] py-[3px] pl-[7px] pr-[5px]">
                  {column.links.map((link, row) => (
                    <div key={row} className="flex items-center gap-[7px]">
                      <Grip /><input aria-label="Havola nomi" className={cn(tiny, "flex-1")} value={link.label} onChange={(event) => save(changeLink(columns, index, row, { label: event.target.value }))} />
                      <span className="relative w-[112px]"><Link2 className="absolute left-[6px] top-[4px] size-[12px] text-ink" /><input aria-label="Havola manzili" className={cn(tiny, "pl-[24px]")} value={link.href} onChange={(event) => save(changeLink(columns, index, row, { href: event.target.value }))} /></span>
                      <IconButton danger label="O'chirish" onClick={() => save(changed(columns, index, { links: without(column.links, row) }))}><Trash2 className="size-[13px]" /></IconButton>
                    </div>
                  ))}
                  <button type="button" onClick={() => save(changed(columns, index, { links: [...column.links, { label: "Havola", href: "/" }] }))} className="block pl-[23px] text-[10px] font-medium leading-[1.2] text-primary">+ Havola qo&apos;shish</button>
                </div>
              ) : null}
            </div>
          );
        })}
        <AddButton low onClick={() => { save([...columns, { title: "Yangi ustun", links: [{ label: "Havola", href: "/" }] }]); setOpen(columns.length); }}>Ustun qo&apos;shish</AddButton>
      </div>
      <Caption className="mb-[3px] mt-[7px] text-[11.5px]">Ijtimoiy tarmoqlar</Caption>
      {socials.map((item, index) => {
        const { icon: Icon, color } = socialIcons[item.id] ?? socialIcons.telegram;
        return (
          <div key={item.id} className="flex h-[25px] items-center gap-[12px] pl-[9px] text-[11px] tracking-[-0.03em] text-ink">
            <Icon className="size-[16px] shrink-0" style={{ color }} /><span className="w-[49px]">{item.label}</span><input aria-label={item.label} className={cn(tiny, "flex-1")} value={item.url} onChange={(event) => saveSocials(changed(socials, index, { url: event.target.value }))} /><span className="origin-right scale-[.82]"><Switch checked={item.on} onChange={(on) => saveSocials(changed(socials, index, { on }))} /></span>
          </div>
        );
      })}
      <div className="mt-[8px]"><Field tight label="Pastki yozuv (copyright)"><input className={cn(low, "text-[11.5px]")} value={String(data.copyright ?? "")} onChange={(event) => set({ copyright: event.target.value })} /></Field></div>
    </div>
  );
}
