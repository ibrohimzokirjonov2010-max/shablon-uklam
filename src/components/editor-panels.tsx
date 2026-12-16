"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  Copy,
  CreditCard,
  ExternalLink,
  GripVertical,
  Pencil,
  ImageIcon,
  Info,
  Italic,
  Link2,
  List,
  MapPin,
  Phone,
  Play,
  Plus,
  RefreshCw,
  Send,
  Shirt,
  ShoppingBag,
  Star,
  Trash2,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./brand-icons";
import { Input, Segmented, Select, Slider, Switch, Textarea } from "./ui";
import { useApp } from "@/lib/data/store";
import { photos } from "@/lib/data/seed";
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

const featureIcons: Record<string, LucideIcon> = {
  truck: Truck,
  shirt: Shirt,
  refresh: RefreshCw,
  card: CreditCard,
  star: Star,
  bag: ShoppingBag,
};

const iconChoices = [
  ["truck", "Yetkazish"],
  ["shirt", "Kiyim"],
  ["refresh", "Qaytarish"],
  ["card", "To'lov"],
  ["star", "Yulduz"],
  ["bag", "Savdo"],
] as const;

const labelCls = "mb-1 block text-[11px] font-medium text-muted";
const inputCls = "!h-9 w-full rounded-lg border border-line bg-white px-2.5 text-[13px] text-ink outline-none focus:border-primary";

export function SectionInspector({
  section,
  tab,
  setTab,
  onClose,
}: {
  section: Section;
  tab: "content" | "design";
  setTab: (tab: "content" | "design") => void;
  onClose: () => void;
}) {
  return (
    <div className="p-3">
      <PanelHead section={section} tab={tab} setTab={setTab} onClose={onClose} />
      {section.type === "hero" ? <HeroPanel section={section} tab={tab} /> : null}
      {section.type === "products" ? <ProductsPanel section={section} tab={tab} /> : null}
      {section.type === "features" ? <FeaturesPanel section={section} tab={tab} /> : null}
      {section.type === "about" ? <AboutPanel section={section} tab={tab} /> : null}
      {section.type === "gallery" ? <GalleryPanel section={section} tab={tab} /> : null}
      {section.type === "faq" ? <FaqPanel section={section} tab={tab} /> : null}
      {section.type === "contact" ? <ContactPanel section={section} tab={tab} /> : null}
      {section.type === "promo" ? <PromoPanel section={section} tab={tab} /> : null}
      {section.type === "footer" ? <FooterPanel section={section} tab={tab} /> : null}
      {section.type === "header" ? <HeaderPanel section={section} tab={tab} /> : null}
      {section.type === "categories" || section.type === "testimonials" ? <SimpleTitle section={section} /> : null}
    </div>
  );
}

function PanelHead({
  section,
  tab,
  setTab,
  onClose,
}: {
  section: Section;
  tab: "content" | "design";
  setTab: (tab: "content" | "design") => void;
  onClose: () => void;
}) {
  const titles: Record<string, string> = {
    hero: "Asosiy qism (Hero)",
    products: "Mahsulotlar",
    features: "Afzalliklar",
    about: "Biz haqimizda",
    gallery: "Galereya",
    faq: "Savol-javob",
    contact: "Aloqa",
    promo: "Aksiya banneri",
    footer: "Pastki qism",
    header: "Sarlavha (menyu)",
  };
  const icons: Record<string, LucideIcon> = {
    hero: ImageIcon,
    products: ShoppingBag,
    features: Star,
    about: Info,
    gallery: ImageIcon,
    faq: Info,
    contact: Phone,
    promo: Star,
    footer: Info,
    header: ShoppingBag,
  };
  const Icon = icons[section.type] ?? Info;
  return (
    <>
      <div className="mb-2.5 flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-primary-soft text-primary">
          <Icon className="size-3.5" />
        </span>
        <h2 className="flex-1 truncate text-sm font-semibold text-ink">{titles[section.type] ?? section.label}</h2>
        <button type="button" onClick={onClose} aria-label="Yopish" className="grid size-7 place-items-center rounded-lg text-muted hover:bg-slate-100">
          <X className="size-4" />
        </button>
      </div>
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { id: "content", label: "Kontent" },
          { id: "design", label: "Dizayn" },
        ]}
        className="mb-3 grid w-full grid-cols-2"
      />
    </>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  );
}

function SoftChoice<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (next: T) => void;
  options: { id: T; label: ReactNode }[];
}) {
  return (
    <div className={cn("grid gap-1 rounded-lg bg-slate-100 p-0.5", options.length === 2 ? "grid-cols-2" : options.length === 4 ? "grid-cols-4" : "grid-cols-3")}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={cn(
            "flex h-8 items-center justify-center rounded-md text-[12px] font-medium",
            value === option.id ? "bg-primary-soft text-primary ring-1 ring-primary" : "text-body",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function HeroPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { style, patchStyle, patchSection } = useApp();
  const data = section.data;
  if (tab === "content") {
    return (
      <div className="space-y-2.5">
        <Field label="Kichik sarlavha"><input className={inputCls} value={String(data.eyebrow ?? "")} onChange={(event) => patchSection(section.id, { eyebrow: event.target.value })} /></Field>
        <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} /></Field>
        <Field label="Matn"><Textarea className="min-h-16" value={String(data.text ?? "")} onChange={(event) => patchSection(section.id, { text: event.target.value })} /></Field>
        <Field label="Tugma matni"><input className={inputCls} value={String(data.button ?? "")} onChange={(event) => patchSection(section.id, { button: event.target.value })} /></Field>
        <Field label="Tugma havolasi"><input className={inputCls} value={String(data.buttonLink ?? "")} onChange={(event) => patchSection(section.id, { buttonLink: event.target.value })} /></Field>
      </div>
    );
  }
  const layouts = [
    ["right", "Rasm o'ngda"],
    ["left", "Rasm chapda"],
    ["full", "To'liq fon rasm"],
    ["center", "Markazda matn"],
    ["slider", "Slayder"],
    ["video", "Video fon"],
  ] as const;
  return (
    <div className="space-y-3">
      <div>
        <div className={labelCls}>Joylashuv (layout)</div>
        <div className="grid grid-cols-3 gap-1.5">
          {layouts.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => patchStyle({ heroLayout: id })}
              className={cn(
                "rounded-xl border px-1 py-1.5 text-center",
                style.heroLayout === id ? "border-primary bg-primary-soft text-primary" : "border-line text-muted",
              )}
            >
              <LayoutGlyph kind={id} active={style.heroLayout === id} />
              <div className="mt-1 text-[10px] font-medium leading-tight">{label}</div>
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className={labelCls}>Fon</div>
        <Segmented
          value={style.heroBg}
          onChange={(heroBg) => patchStyle({ heroBg })}
          options={[
            { id: "color", label: "Rang" },
            { id: "image", label: "Rasm" },
            { id: "gradient", label: "Gradient" },
          ]}
          className="grid w-full grid-cols-3"
        />
        <div className="mt-2 flex h-9 items-center gap-2 rounded-lg border border-line px-2">
          <input
            aria-label="Fon rangi"
            type="color"
            value={style.heroColor || "#0B1220"}
            onChange={(event) => patchStyle({ heroColor: event.target.value.toUpperCase() })}
            className="size-5 cursor-pointer rounded border-0 bg-transparent p-0"
          />
          <input
            value={style.heroColor || "#0B1220"}
            onChange={(event) => patchStyle({ heroColor: event.target.value })}
            className="w-full bg-transparent font-mono text-[13px] uppercase outline-none"
          />
          <ChevronDown className="size-3.5 text-muted" />
        </div>
      </div>
      <div>
        <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-muted">
          <span>Qoraytirish (rasm ustiga)</span>
          <span className="text-ink">{style.heroOverlay ?? 40}%</span>
        </div>
        <Slider value={style.heroOverlay ?? 40} min={0} max={80} onChange={(heroOverlay) => patchStyle({ heroOverlay })} />
      </div>
      <div>
        <div className={labelCls}>Balandlik</div>
        <SoftChoice
          value={style.heroHeight ?? "mid"}
          onChange={(heroHeight) => patchStyle({ heroHeight })}
          options={[
            { id: "small", label: "Kichik" },
            { id: "mid", label: "O'rta" },
            { id: "screen", label: "To'liq ekran" },
          ]}
        />
      </div>
      <div>
        <div className={labelCls}>Matn tekislash</div>
        <div className="grid grid-cols-2 gap-1.5">
          {([
            ["left", AlignLeft],
            ["center", AlignCenter],
          ] as const).map(([id, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => patchStyle({ heroAlign: id })}
              className={cn("grid h-9 place-items-center rounded-lg border", (style.heroAlign ?? "left") === id ? "border-primary bg-primary-soft text-primary" : "border-line text-muted")}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>
      <Field label="Animatsiya">
        <Select className="!h-9" value={style.heroAnim || "fade"} onChange={(event) => patchStyle({ heroAnim: event.target.value })}>
          <option value="fade">Yumshoq paydo bo&apos;lish</option>
          <option value="none">Animatsiyasiz</option>
          <option value="slide">Pastdan chiqish</option>
        </Select>
      </Field>
    </div>
  );
}

function LayoutGlyph({ kind, active }: { kind: string; active: boolean }) {
  const line = active ? "bg-primary" : "bg-slate-400";
  const photo = active ? "bg-primary" : "bg-slate-500";
  if (kind === "left" || kind === "right") {
    const image = <div className={cn("h-full w-5 shrink-0 rounded-sm", photo)} />;
    const copy = (
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
        <div className={cn("h-1 w-full rounded", line)} />
        <div className={cn("h-1 w-2/3 rounded", line)} />
        <div className={cn("mt-0.5 h-1.5 w-4 rounded-full", line)} />
      </div>
    );
    return (
      <div className="mx-auto flex h-9 w-full items-stretch gap-0.5 rounded-md bg-slate-100 p-1">
        {kind === "left" ? image : null}
        {copy}
        {kind === "right" ? image : null}
      </div>
    );
  }
  return (
    <div className="relative mx-auto h-9 w-full overflow-hidden rounded-md bg-slate-200">
      <div className={cn("absolute inset-0", photo, "opacity-80")} />
      {kind === "center" ? (
        <div className="absolute inset-x-2 top-2 flex flex-col items-center gap-0.5">
          <div className="h-1 w-8 rounded bg-white" />
          <div className="h-1 w-5 rounded bg-white/80" />
        </div>
      ) : (
        <div className="absolute left-1 top-1.5 flex w-1/2 flex-col gap-0.5">
          <div className="h-1 rounded bg-white" />
          <div className="h-1 w-2/3 rounded bg-white/80" />
        </div>
      )}
      {kind === "video" ? <Play className="absolute left-1/2 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 fill-white text-white" /> : null}
      {kind === "slider" || kind === "full" ? (
        <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 gap-0.5">
          <span className="size-1 rounded-full bg-white" />
          <span className="size-1 rounded-full bg-white/60" />
          <span className="size-1 rounded-full bg-white/60" />
        </div>
      ) : null}
    </div>
  );
}

function ProductsPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { products, patchSection } = useApp();
  const data = section.data;
  const set = (patch: Section["data"]) => patchSection(section.id, patch);
  const source = String(data.source ?? "all");
  const categories = Array.from(new Set(products.map((product) => product.category)));
  if (tab === "design") {
    return (
      <div className="space-y-3">
        <div>
          <div className={labelCls}>Ko&apos;rinish</div>
          <SoftChoice
            value={String(data.cardStyle ?? "border") as "border" | "shadow"}
            onChange={(cardStyle) => set({ cardStyle })}
            options={[
              { id: "border", label: "Ramkali" },
              { id: "shadow", label: "Soyali" },
            ]}
          />
        </div>
        <div>
          <div className={labelCls}>Qatorda</div>
          <SoftChoice
            value={String(data.columns ?? 4)}
            onChange={(columns) => set({ columns: Number(columns) })}
            options={[
              { id: "2", label: "2" },
              { id: "3", label: "3" },
              { id: "4", label: "4" },
            ]}
          />
        </div>
        <Switch checked={data.showPrice !== false} onChange={(showPrice) => set({ showPrice })} label="Narxni ko'rsatish" />
      </div>
    );
  }
  const picked = Array.isArray(data.picked) ? data.picked.map(String) : [];
  return (
    <div className="space-y-2.5">
      <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <Field label="Qisqa matn"><input className={inputCls} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field>
      <div>
        <div className={labelCls}>Qaysi mahsulotlar?</div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ["all", "Barchasi", ShoppingBag],
            ["category", "Toifa bo'yicha", Star],
            ["manual", "Qo'lda tanlash", List],
          ].map(([id, label, Icon]) => (
            <button
              key={String(id)}
              type="button"
              onClick={() => set({ source: String(id) })}
              className={cn("relative rounded-xl border px-1 py-2 text-center", source === id ? "border-primary bg-primary-soft text-primary" : "border-line text-body")}
            >
              {source === id ? <span className="absolute right-1 top-1 size-2.5 rounded-full border-2 border-primary bg-white" /> : null}
              <Icon className="mx-auto size-4" />
              <div className="mt-1 text-[10px] font-medium leading-tight">{String(label)}</div>
            </button>
          ))}
        </div>
        {source === "category" ? (
          <Select className="mt-1.5 h-9" value={String(data.category ?? categories[0] ?? "")} onChange={(event) => set({ category: event.target.value })}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </Select>
        ) : null}
        {source === "manual" ? (
          <div className="mt-1.5 max-h-28 space-y-1 overflow-auto rounded-lg border border-line p-2">
            {products.map((product) => {
              const on = picked.includes(product.id);
              return (
                <label key={product.id} className="flex items-center gap-2 text-[12px] text-ink">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => {
                      const next = on ? picked.filter((id) => id !== product.id) : [...picked, product.id];
                      set({ picked: next });
                    }}
                  />
                  {product.name}
                </label>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className={labelCls}>Soni</div>
          <div className="flex h-9 items-center justify-between rounded-lg border border-line px-1">
            <button type="button" className="grid size-7 place-items-center rounded-md hover:bg-slate-50" onClick={() => set({ count: Math.max(1, Number(data.count) - 1) })}>−</button>
            <span className="text-sm font-semibold">{String(data.count ?? 8)}</span>
            <button type="button" className="grid size-7 place-items-center rounded-md hover:bg-slate-50" onClick={() => set({ count: Number(data.count || 8) + 1 })}>+</button>
          </div>
        </div>
        <Field label="Saralash">
          <Select className="!h-9" value={String(data.sort ?? "new")} onChange={(event) => set({ sort: event.target.value })}>
            <option value="new">Eng yangilari</option>
            <option value="cheap">Arzonlari</option>
            <option value="expensive">Qimmatlari</option>
            <option value="name">Nomi bo&apos;yicha</option>
          </Select>
        </Field>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg py-1">
        <span className="inline-flex items-center gap-1.5 text-[13px] text-ink"><ExternalLink className="size-3.5 text-muted" /> Katalogga o&apos;tish tugmasi</span>
        <Switch checked={Boolean(data.showCatalog)} onChange={(showCatalog) => set({ showCatalog })} />
      </div>
      <Link href="/studio/mahsulotlar" className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line text-[13px] font-medium text-primary">
        <ExternalLink className="size-3.5" /> Mahsulotlarni boshqarish →
      </Link>
    </div>
  );
}

function FeaturesPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  const items = readJson<FeatureItem[]>(data.items, defaultFeatures);
  const [open, setOpen] = useState(0);
  const [picker, setPicker] = useState(false);
  function save(next: FeatureItem[], extra?: Section["data"]) {
    patchSection(section.id, { items: JSON.stringify(next), ...extra });
  }
  const design = (
    <div className="mt-3 space-y-2 border-t border-line pt-3">
      <div className="text-[12px] font-semibold text-ink">Dizayn</div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className={labelCls}>Qatorda (ustunlar soni)</div>
          <SoftChoice
            value={String(data.columns ?? 4)}
            onChange={(columns) => patchSection(section.id, { columns: Number(columns) })}
            options={[{ id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4" }]}
          />
        </div>
        <div>
          <div className={labelCls}>Ikon uslubi</div>
          <div className="grid grid-cols-3 gap-1">
            {([
              ["plain", "Oddiy"],
              ["circle", "Doira ichida"],
              ["square", "Kvadrat ichida"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => patchSection(section.id, { iconStyle: id })}
                className={cn("rounded-lg border px-1 py-1 text-center", String(data.iconStyle ?? "circle") === id ? "border-primary bg-primary-soft text-primary" : "border-line text-muted")}
              >
                <Truck className="mx-auto size-3.5" />
                <div className="text-[9px] leading-tight">{label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
  if (tab === "design") return <div className="-mt-3">{design}</div>;
  return (
    <div>
      <div className="space-y-2.5">
        <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} /></Field>
        <Field label="Matn"><input className={inputCls} value={String(data.text ?? "")} onChange={(event) => patchSection(section.id, { text: event.target.value })} /></Field>
        <div className="text-[12px] font-semibold text-ink">Bandlar ({items.length} ta)</div>
        <div className="space-y-1.5">
          {items.map((item, index) => {
            const Icon = featureIcons[item.icon] ?? Star;
            const expanded = open === index;
            return (
              <div key={`${item.title}-${index}`} className="rounded-xl border border-line">
                <div className="flex items-center gap-1 px-1.5 py-1.5">
                  <GripVertical className="size-3.5 text-muted" />
                  {!expanded ? <Icon className="size-3.5 text-primary" /> : null}
                  <button type="button" className="flex-1 truncate text-left text-[13px] font-medium" onClick={() => setOpen(expanded ? -1 : index)}>{item.title}</button>
                  <button type="button" aria-label="Nusxa" onClick={() => save([...items.slice(0, index + 1), { ...item }, ...items.slice(index + 1)])}><Copy className="size-3.5 text-muted" /></button>
                  <button type="button" aria-label="O'chirish" onClick={() => save(items.filter((_, itemIndex) => itemIndex !== index))}><Trash2 className="size-3.5 text-danger" /></button>
                  <button type="button" aria-label="Ochish" onClick={() => setOpen(expanded ? -1 : index)}><ChevronDown className={cn("size-3.5 text-muted", expanded && "rotate-180")} /></button>
                </div>
                {expanded ? (
                  <div className="space-y-2 border-t border-line px-2 py-2">
                    <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-line px-2 py-1 text-[12px]" onClick={() => setPicker((value) => !value)}>
                      <span className="grid size-7 place-items-center rounded-lg bg-primary-soft text-primary"><Icon className="size-3.5" /></span>
                      Ikonni tanlash
                    </button>
                    {picker ? (
                      <div className="grid grid-cols-6 gap-1">
                        {iconChoices.map(([id]) => {
                          const Choice = featureIcons[id];
                          return (
                            <button key={id} type="button" className={cn("grid h-8 place-items-center rounded-lg border", item.icon === id ? "border-primary bg-primary-soft text-primary" : "border-line")} onClick={() => { save(items.map((row, rowIndex) => rowIndex === index ? { ...row, icon: id } : row)); setPicker(false); }}>
                              <Choice className="size-3.5" />
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                    <Field label="Sarlavha"><input className={inputCls} value={item.title} onChange={(event) => save(items.map((row, rowIndex) => rowIndex === index ? { ...row, title: event.target.value } : row))} /></Field>
                    <Field label="Matn"><Textarea className="min-h-14" value={item.text} onChange={(event) => save(items.map((row, rowIndex) => rowIndex === index ? { ...row, text: event.target.value } : row))} /></Field>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="flex h-9 w-full items-center justify-center gap-1 rounded-lg border border-dashed border-primary/40 text-[13px] font-medium text-primary"
          onClick={() => {
            save([...items, { icon: "star", title: "Yangi band", text: "Qisqa izoh" }]);
            setOpen(items.length);
          }}
        >
          <Plus className="size-3.5" /> Band qo&apos;shish
        </button>
      </div>
      {design}
    </div>
  );
}

function AboutPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  const stats = readJson<StatItem[]>(data.stats, defaultStats);
  function saveStats(next: StatItem[]) {
    patchSection(section.id, { stats: JSON.stringify(next) });
  }
  if (tab === "design") {
    return (
      <div className="space-y-2">
        <div className={labelCls}>Rasm joylashuvi</div>
        <SoftChoice
          value={String(data.imageSide ?? "left") as "left" | "right"}
          onChange={(imageSide) => patchSection(section.id, { imageSide })}
          options={[{ id: "left", label: "Chapda" }, { id: "right", label: "O'ngda" }]}
        />
      </div>
    );
  }
  const library = [photos.rack, photos.woman, photos.dress, photos.man];
  return (
    <div className="space-y-2.5">
      <Field label="Kichik sarlavha"><input className={inputCls} value={String(data.eyebrow ?? "")} onChange={(event) => patchSection(section.id, { eyebrow: event.target.value })} /></Field>
      <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} /></Field>
      <div>
        <div className="mb-1 flex items-center justify-between">
          <span className={labelCls}>Matn</span>
          <span className="mb-1 inline-flex gap-1 text-muted">
            <Bold className="size-3.5" />
            <Italic className="size-3.5" />
            <List className="size-3.5" />
            <Link2 className="size-3.5" />
          </span>
        </div>
        <Textarea className="min-h-20" value={String(data.text ?? "")} onChange={(event) => patchSection(section.id, { text: event.target.value })} />
      </div>
      <div>
        <div className={labelCls}>Rasm</div>
        <div className="flex items-center gap-2 rounded-lg border border-line p-1.5">
          <span className="relative size-10 overflow-hidden rounded-md bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={String(data.image || photos.rack)} alt="" className="size-full object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-medium">{String(data.imageName || "biz-haqimizda.jpg")}</span>
            <span className="block text-[11px] text-muted">{String(data.imageSize || "1.2 MB")}</span>
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-primary"
            onClick={() => {
              const current = String(data.image || photos.rack);
              const index = library.indexOf(current);
              const next = library[(index + 1) % library.length];
              patchSection(section.id, { image: next, imageName: "biz-haqimizda.jpg" });
            }}
          >
            <RefreshCw className="size-3.5" /> Almashtirish
          </button>
        </div>
      </div>
      <div className="text-[12px] font-semibold text-ink">Raqamlar</div>
      <div className="space-y-1.5">
        {stats.map((stat, index) => (
          <div key={`${stat.label}-${index}`} className="flex items-center gap-1">
            <GripVertical className="size-3.5 shrink-0 text-muted" />
            <input className={cn(inputCls, "w-20")} value={stat.value} onChange={(event) => saveStats(stats.map((row, rowIndex) => rowIndex === index ? { ...row, value: event.target.value } : row))} />
            <input className={inputCls} value={stat.label} onChange={(event) => saveStats(stats.map((row, rowIndex) => rowIndex === index ? { ...row, label: event.target.value } : row))} />
            <button type="button" aria-label="Nusxa" onClick={() => saveStats([...stats.slice(0, index + 1), { ...stat }, ...stats.slice(index + 1)])}><Copy className="size-3.5 text-muted" /></button>
            <button type="button" aria-label="O'chirish" onClick={() => saveStats(stats.filter((_, rowIndex) => rowIndex !== index))}><Trash2 className="size-3.5 text-danger" /></button>
          </div>
        ))}
      </div>
      <button type="button" className="text-[13px] font-medium text-primary" onClick={() => saveStats([...stats, { value: "1", label: "Yangi" }])}>+ Qo&apos;shish</button>
      <Switch checked={data.showStats !== false} onChange={(showStats) => patchSection(section.id, { showStats })} label="Raqamlarni ko'rsatish" />
      <div className="text-[12px] font-semibold text-ink">Tugma</div>
      <Field label="Matn"><input className={inputCls} value={String(data.button ?? "")} onChange={(event) => patchSection(section.id, { button: event.target.value })} /></Field>
      <Field label="Havola (link)">
        <Select className="!h-9" value={String(data.link ?? "/biz-haqimizda")} onChange={(event) => patchSection(section.id, { link: event.target.value })}>
          <option value="/biz-haqimizda">/biz-haqimizda</option>
          <option value="/katalog">/katalog</option>
          <option value="/aloqa">/aloqa</option>
        </Select>
      </Field>
    </div>
  );
}

function GalleryPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  const images = readImages(data.images);
  function save(next: string[]) {
    patchSection(section.id, { images: next });
  }
  const design = (
    <div className="mt-3 space-y-2.5 border-t border-line pt-3">
      <div className="text-[12px] font-semibold text-ink">Dizayn</div>
      <div>
        <div className={labelCls}>Joylashuv (layout)</div>
        <div className="grid grid-cols-3 gap-1.5">
          {([
            ["grid", "To'r"],
            ["masonry", "Masonry"],
            ["carousel", "Karusel"],
          ] as const).map(([id, label]) => (
            <button key={id} type="button" onClick={() => patchSection(section.id, { layout: id })} className={cn("rounded-xl border px-1 py-2 text-[11px] font-medium", String(data.layout ?? "masonry") === id ? "border-primary bg-primary-soft text-primary" : "border-line text-muted")}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className={labelCls}>Qatorda</div>
        <SoftChoice
          value={String(data.columns ?? 4)}
          onChange={(columns) => patchSection(section.id, { columns: Number(columns) })}
          options={[{ id: "2", label: "2" }, { id: "3", label: "3" }, { id: "4", label: "4" }, { id: "5", label: "5" }]}
        />
      </div>
      <div>
        <div className="mb-1 flex justify-between text-[11px] font-medium text-muted">
          <span>Oraliq (rasmlar orasidagi masofa)</span>
          <span className="text-ink">{Number(data.gap ?? 24)} px</span>
        </div>
        <Slider value={Number(data.gap ?? 24)} min={4} max={40} onChange={(gap) => patchSection(section.id, { gap })} />
      </div>
      <div className="flex items-center justify-between text-[13px]">
        <span>Bosganda kattalashtirish (lightbox)</span>
        <Switch checked={Boolean(data.lightbox)} onChange={(lightbox) => patchSection(section.id, { lightbox })} />
      </div>
    </div>
  );
  if (tab === "design") return <div className="-mt-3">{design}</div>;
  return (
    <div>
      <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} /></Field>
      <div className="mt-2">
        <div className={labelCls}>Rasmlar ({images.length} ta)</div>
        <div className="grid grid-cols-4 gap-1.5">
          <button
            type="button"
            className="grid aspect-square place-items-center rounded-lg border border-dashed border-primary/50 text-center text-[10px] font-medium text-primary"
            onClick={() => {
              const next = galleryLibrary.find((src) => !images.includes(src)) ?? galleryLibrary[0];
              save([...images, next]);
            }}
          >
            <Plus className="size-4" />
            Rasm yuklash
          </button>
          {images.map((src, index) => (
            <div key={`${src}-${index}`} className="group relative aspect-square overflow-hidden rounded-lg bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="size-full object-cover" />
              <button type="button" aria-label="Olib tashlash" className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-white text-danger shadow" onClick={() => save(images.filter((_, imageIndex) => imageIndex !== index))}>
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
      {design}
    </div>
  );
}

function FaqPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection, toast } = useApp();
  const data = section.data;
  const items = readJson<FaqItem[]>(data.items, defaultFaqs);
  const open = Number(data.open ?? 1);
  function save(next: FaqItem[], nextOpen = open) {
    patchSection(section.id, { items: JSON.stringify(next), open: nextOpen });
  }
  if (tab === "design") {
    return <p className="text-[13px] text-muted">Savol-javob dizayni sahifa uslubidagi shrift va oraliqqa amal qiladi.</p>;
  }
  return (
    <div className="space-y-2">
      <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} /></Field>
      <div className="text-[12px] font-semibold text-ink">Savollar ({items.length} ta)</div>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={`${item.q}-${index}`} className="rounded-xl border border-line">
            <div className="flex items-center gap-1 px-1.5 py-1.5">
              <GripVertical className="size-3.5 text-muted" />
              <button type="button" className="flex-1 truncate text-left text-[12px] font-medium" onClick={() => patchSection(section.id, { open: expanded ? -1 : index })}>{item.q}</button>
              {expanded ? (
                <>
                  <button type="button" aria-label="Nusxa" onClick={() => save([...items.slice(0, index + 1), { ...item }, ...items.slice(index + 1)], index + 1)}><Copy className="size-3.5 text-muted" /></button>
                  <button type="button" aria-label="O'chirish" onClick={() => save(items.filter((_, row) => row !== index), 0)}><Trash2 className="size-3.5 text-danger" /></button>
                </>
              ) : null}
              <ChevronDown className={cn("size-3.5 text-muted", expanded && "rotate-180")} />
            </div>
            {expanded ? (
              <div className="space-y-2 border-t border-line px-2 py-2">
                <Field label="Savol"><input className={inputCls} value={item.q} onChange={(event) => save(items.map((row, rowIndex) => rowIndex === index ? { ...row, q: event.target.value } : row))} /></Field>
                <Field label="Javob"><Textarea className="min-h-16" value={item.a} onChange={(event) => save(items.map((row, rowIndex) => rowIndex === index ? { ...row, a: event.target.value } : row))} /></Field>
              </div>
            ) : null}
          </div>
        );
      })}
      <button type="button" className="flex h-9 w-full items-center justify-center gap-1 rounded-lg border border-dashed border-primary/40 text-[13px] font-medium text-primary" onClick={() => save([...items, { q: "Yangi savol?", a: "Javobni shu yerga yozing." }], items.length)}>
        <Plus className="size-3.5" /> Savol qo&apos;shish
      </button>
      <div className="rounded-xl bg-emerald-50 p-3 text-[12px] text-emerald-800">
        <div className="font-semibold">Ko&apos;p so&apos;raladigan savollar namunasi</div>
        <p className="mt-1 text-emerald-700">Do&apos;konlar uchun tayyor savollar to&apos;plami (buyurtma, yetkazib berish, to&apos;lov, qaytarish va h.k.).</p>
        <button type="button" className="mt-2 font-semibold" onClick={() => { save(defaultFaqs, 1); toast("success", "Namunalar qo'shildi"); }}>Namunalarni qo&apos;shish →</button>
      </div>
    </div>
  );
}

function ContactPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection, toast } = useApp();
  const data = section.data;
  const hours = readJson<HourSlot[]>(data.schedule, defaultHours);
  function set(patch: Section["data"]) {
    patchSection(section.id, patch);
  }
  if (tab === "design") {
    return <p className="text-[13px] text-muted">Aloqa bloki sahifa rangi va tugma uslubidan foydalanadi. Tugma matnini Kontent ichida o&apos;zgartiring.</p>;
  }
  return (
    <div className="space-y-2">
      <IconField icon={Phone} label="Telefon" value={String(data.phone ?? "")} onChange={(phone) => set({ phone })} />
      <IconField icon={Send} label="Telegram" value={String(data.telegram ?? "")} onChange={(telegram) => set({ telegram })} />
      <IconField icon={InstagramIcon} label="Instagram" value={String(data.instagram ?? "")} onChange={(instagram) => set({ instagram })} />
      <IconField icon={MapPin} label="Manzil" value={String(data.address ?? "")} onChange={(address) => set({ address })} />
      <div className="overflow-hidden rounded-xl border border-line">
        <div className="relative h-16 bg-[#e7eef6]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary"><MapPin className="size-5" /></div>
        </div>
        <button type="button" className="flex h-8 w-full items-center justify-center gap-1 text-[12px] font-medium text-primary" onClick={() => { set({ pinned: true }); toast("success", "Xaritada belgilandi"); }}>
          <MapPin className="size-3.5" /> Xaritada belgilash
        </button>
      </div>
      <div>
        <div className={labelCls}>Ish vaqti</div>
        <div className="grid grid-cols-7 gap-0.5">
          {hours.map((slot) => <div key={slot.d} className="text-center text-[10px] font-medium text-muted">{slot.d}</div>)}
          {hours.map((slot, index) => (
            <input key={`${slot.d}-a`} className="h-7 rounded border border-line text-center text-[9px]" value={slot.a} onChange={(event) => {
              const next = hours.map((row, rowIndex) => rowIndex === index ? { ...row, a: event.target.value } : row);
              set({ schedule: JSON.stringify(next) });
            }} />
          ))}
          {hours.map((slot, index) => (
            <input key={`${slot.d}-b`} className="h-7 rounded border border-line text-center text-[9px]" value={slot.b} onChange={(event) => {
              const next = hours.map((row, rowIndex) => rowIndex === index ? { ...row, b: event.target.value } : row);
              set({ schedule: JSON.stringify(next) });
            }} />
          ))}
        </div>
      </div>
      <div className="text-[12px] font-semibold text-ink">Forma</div>
      <Switch checked={data.formName !== false} onChange={(formName) => set({ formName })} label="Ism maydoni" />
      <Switch checked={data.formPhone !== false} onChange={(formPhone) => set({ formPhone })} label="Telefon maydoni" />
      <Switch checked={data.formNote !== false} onChange={(formNote) => set({ formNote })} label="Izoh maydoni" />
      <Field label="Arizalar qayerga boradi?">
        <Select className="!h-9" value={String(data.destination ?? "Telegram bot")} onChange={(event) => set({ destination: event.target.value })}>
          <option>Telegram bot</option>
          <option>Email</option>
          <option>Sayt paneli</option>
        </Select>
      </Field>
      <Field label="Tugma matni"><input className={inputCls} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Field>
    </div>
  );
}

function IconField({ icon: Icon, label, value, onChange }: { icon: LucideIcon | typeof InstagramIcon; label: string; value: string; onChange: (value: string) => void }) {
  return (
    <Field label={label}>
      <Input className="!h-9" icon={<Icon className="size-3.5" />} value={value} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

function PromoPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  function set(patch: Section["data"]) {
    patchSection(section.id, patch);
  }
  const design = (
    <div className="mt-3 space-y-2.5 border-t border-line pt-3">
      <div className="text-[12px] font-semibold text-ink">Dizayn</div>
      <div>
        <div className={labelCls}>Banner balandligi</div>
        <SoftChoice
          value={String(data.height ?? "mid") as "small" | "mid" | "tall"}
          onChange={(height) => set({ height })}
          options={[{ id: "small", label: "Kichik" }, { id: "mid", label: "O'rta" }, { id: "tall", label: "Baland" }]}
        />
      </div>
      <div>
        <div className={labelCls}>Matn rangi</div>
        <div className="flex gap-1.5">
          {["#ffffff", "#0B1220", "#111827", "#0060FF"].map((color) => (
            <button key={color} type="button" aria-label={color} onClick={() => set({ textColor: color })} className={cn("size-7 rounded-full border", String(data.textColor ?? "#ffffff") === color ? "ring-2 ring-primary ring-offset-1" : "border-line")} style={{ background: color }} />
          ))}
        </div>
      </div>
      <div>
        <div className={labelCls}>Matn joylashuvi</div>
        <div className="grid grid-cols-3 gap-1">
          {([
            ["left", AlignLeft],
            ["center", AlignCenter],
            ["right", AlignRight],
          ] as const).map(([id, Icon]) => (
            <button key={id} type="button" onClick={() => set({ align: id })} className={cn("grid h-8 place-items-center rounded-lg border", String(data.align ?? "left") === id ? "border-primary bg-primary-soft text-primary" : "border-line text-muted")}>
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
  if (tab === "design") return <div className="-mt-3">{design}</div>;
  return (
    <div className="space-y-2.5">
      <Field label="Sarlavha"><input className={inputCls} value={String(data.title ?? "")} onChange={(event) => set({ title: event.target.value })} /></Field>
      <Field label="Matn"><input className={inputCls} value={String(data.text ?? "")} onChange={(event) => set({ text: event.target.value })} /></Field>
      <Field label="Tugma matni"><input className={inputCls} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Field>
      <Field label="Havola (link)">
        <Select className="!h-9" value={String(data.link ?? "Katalog → Qishki")} onChange={(event) => set({ link: event.target.value })}>
          <option>Katalog → Qishki</option>
          <option>Bosh sahifa</option>
          <option>Aloqa</option>
        </Select>
      </Field>
      <div>
        <div className={labelCls}>Fon</div>
        <div className="flex gap-3 text-[13px]">
          {(["image", "color"] as const).map((id) => (
            <label key={id} className="inline-flex items-center gap-1">
              <input type="radio" checked={String(data.bg ?? "image") === id} onChange={() => set({ bg: id })} />
              {id === "image" ? "Rasm" : "Rang"}
            </label>
          ))}
        </div>
        {String(data.bg ?? "image") === "image" ? (
          <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-line p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={String(data.image || photos.woman)} alt="" className="h-8 w-12 rounded object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px]">{String(data.imageName || "qishki-banner.jpg")}</span>
              <span className="text-[11px] text-muted">{String(data.imageSize || "2.4 MB")}</span>
            </span>
            <button type="button" className="inline-flex items-center gap-1 text-[12px] text-primary" onClick={() => set({ image: String(data.image) === photos.woman ? photos.rack : photos.woman })}>
              <RefreshCw className="size-3.5" /> Almashtirish
            </button>
          </div>
        ) : null}
      </div>
      <div>
        <div className={labelCls}>Aksiya muddati</div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Boshlanish"><input className={inputCls} value={String(data.start ?? "")} onChange={(event) => set({ start: event.target.value })} /></Field>
          <Field label="Tugash"><input className={inputCls} value={String(data.end ?? "")} onChange={(event) => set({ end: event.target.value })} /></Field>
        </div>
      </div>
      <Switch checked={Boolean(data.autoHide)} onChange={(autoHide) => set({ autoHide })} label="Muddat tugagach avtomatik yashirish" />
      <div className="rounded-lg bg-primary-soft px-2.5 py-2 text-[12px] text-primary">Aksiya: {String(data.start)} – {String(data.end)}</div>
      {design}
    </div>
  );
}

function FooterPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  const columns = readJson<FooterColumn[]>(data.columns, defaultColumns);
  const socials = readJson<SocialItem[]>(data.socials, defaultSocials);
  const [open, setOpen] = useState(1);
  function saveColumns(next: FooterColumn[]) {
    patchSection(section.id, { columns: JSON.stringify(next) });
  }
  function saveSocials(next: SocialItem[]) {
    patchSection(section.id, { socials: JSON.stringify(next) });
  }
  if (tab === "design") {
    return (
      <div>
        <div className={labelCls}>Fon</div>
        <SoftChoice
          value={String(data.theme ?? "dark") as "dark" | "light" | "brand"}
          onChange={(theme) => patchSection(section.id, { theme })}
          options={[{ id: "dark", label: "To'q" }, { id: "light", label: "Och" }, { id: "brand", label: "Asosiy rang" }]}
        />
      </div>
    );
  }
  const socialIcon: Record<string, LucideIcon | typeof InstagramIcon> = { telegram: Send, instagram: InstagramIcon, facebook: FacebookIcon, youtube: YoutubeIcon };
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">Logo</span>
        <Switch checked={data.showLogo !== false} onChange={(showLogo) => patchSection(section.id, { showLogo })} label="Logoni ko'rsatish" />
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-line p-1.5">
        <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-white"><ShoppingBag className="size-4" /></span>
        <span className="flex-1 text-[13px] font-semibold">ModaUZ</span>
        <button type="button" className="inline-flex items-center gap-1 text-[12px] text-primary" onClick={() => patchSection(section.id, { logoText: data.logoText === "Moda UZ" ? "ModaUZ" : "Moda UZ" })}>
          <RefreshCw className="size-3.5" /> Almashtirish
        </button>
      </div>
      <Field label="Qisqa matn"><Textarea className="min-h-16" value={String(data.text ?? "")} onChange={(event) => patchSection(section.id, { text: event.target.value })} /></Field>
      <div className="text-[12px] font-semibold text-ink">Ustunlar</div>
      {columns.map((column, index) => (
        <div key={`${column.title}-${index}`} className="rounded-xl border border-line">
          <button type="button" className="flex w-full items-center gap-1 px-2 py-1.5 text-left text-[13px]" onClick={() => setOpen(open === index ? -1 : index)}>
            <GripVertical className="size-3.5 text-muted" />
            <span className="flex-1 font-medium">{column.title} ({column.links.length} ta havola)</span>
            <ChevronDown className={cn("size-3.5 text-muted", open === index && "rotate-180")} />
          </button>
          {open === index ? (
            <div className="space-y-1 border-t border-line px-2 py-2">
              {column.links.map((link, linkIndex) => (
                <div key={`${link.href}-${linkIndex}`} className="flex items-center gap-1">
                  <GripVertical className="size-3 text-muted" />
                  <input className={cn(inputCls, "h-8")} value={link.label} onChange={(event) => saveColumns(updateLink(columns, index, linkIndex, { ...link, label: event.target.value }))} />
                  <input className={cn(inputCls, "h-8 w-24")} value={link.href} onChange={(event) => saveColumns(updateLink(columns, index, linkIndex, { ...link, href: event.target.value }))} />
                  <button type="button" aria-label="O'chirish" onClick={() => saveColumns(columns.map((col, colIndex) => colIndex === index ? { ...col, links: col.links.filter((_, row) => row !== linkIndex) } : col))}><Trash2 className="size-3.5 text-danger" /></button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <button type="button" className="flex h-9 w-full items-center justify-center gap-1 rounded-lg border border-dashed border-primary/40 text-[13px] font-medium text-primary" onClick={() => { saveColumns([...columns, { title: "Yangi ustun", links: [{ label: "Havola", href: "/" }] }]); setOpen(columns.length); }}>
        <Plus className="size-3.5" /> Ustun qo&apos;shish
      </button>
      <div className="text-[12px] font-semibold text-ink">Ijtimoiy tarmoqlar</div>
      {socials.map((item, index) => {
        const Icon = socialIcon[item.id] ?? Send;
        return (
          <div key={item.id} className="flex items-center gap-1.5">
            <Icon className="size-3.5 shrink-0 text-muted" />
            <span className="w-16 shrink-0 text-[11px] text-muted">{item.label}</span>
            <input className={cn(inputCls, "h-8")} value={item.url} onChange={(event) => saveSocials(socials.map((row, rowIndex) => rowIndex === index ? { ...row, url: event.target.value } : row))} />
            <Switch checked={item.on} onChange={(on) => saveSocials(socials.map((row, rowIndex) => rowIndex === index ? { ...row, on } : row))} />
          </div>
        );
      })}
      <Field label="Pastki yozuv (copyright)"><input className={inputCls} value={String(data.copyright ?? "")} onChange={(event) => patchSection(section.id, { copyright: event.target.value })} /></Field>
    </div>
  );
}

function updateLink(columns: FooterColumn[], columnIndex: number, linkIndex: number, link: FooterLink) {
  return columns.map((column, index) => index === columnIndex ? { ...column, links: column.links.map((row, rowIndex) => rowIndex === linkIndex ? link : row) } : column);
}

function HeaderPanel({ section, tab }: { section: Section; tab: "content" | "design" }) {
  const { patchSection } = useApp();
  const data = section.data;
  const set = (patch: Section["data"]) => patchSection(section.id, patch);
  if (tab === "design") {
    return (
      <div>
        <div className="mb-1 text-[11px] text-muted">Logo o&apos;lchami {String(data.logoSize ?? 120)} px</div>
        <Slider value={Number(data.logoSize ?? 120)} min={60} max={180} onChange={(logoSize) => set({ logoSize })} />
      </div>
    );
  }
  const items = String(data.items ?? "").split("|").filter(Boolean);
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-line p-3">
        <div className="text-xs font-semibold">Logo</div>
        <div className="mt-2 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-xl bg-primary text-sm font-bold text-white">M</span>
          <div>
            <div className="text-sm font-medium">{String(data.logoText || "ModaUZ")}</div>
            <button type="button" className="text-xs text-primary" onClick={() => set({ logoText: String(data.logoText || "ModaUZ") })}>Logoni almashtirish</button>
          </div>
        </div>
        <div className="mt-3 text-[11px] text-muted">Logo o&apos;lchami {String(data.logoSize ?? 120)} px</div>
        <Slider value={Number(data.logoSize ?? 120)} min={60} max={180} onChange={(logoSize) => set({ logoSize })} />
      </div>
      <div>
        <div className="mb-1 text-xs font-semibold">Menyu bandlari</div>
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="mb-1 flex items-center gap-2 rounded-lg border border-line px-2 py-1.5 text-sm">
            <GripVertical className="size-3.5 text-muted" />
            <span className="flex-1 truncate">{item}</span>
            <Pencil className="size-3.5 text-muted" />
            <button type="button" aria-label="O'chirish" onClick={() => set({ items: items.filter((_, i) => i !== index).join("|") })}><Trash2 className="size-3.5 text-red-500" /></button>
          </div>
        ))}
        <button type="button" className="mt-1 text-sm font-medium text-primary" onClick={() => set({ items: [...items, "Yangi band"].join("|") })}>+ Band qo&apos;shing</button>
      </div>
      <div className="rounded-xl border border-line p-3">
        <div className="text-xs font-semibold">Tugma</div>
        <Field label="Matn"><input className={inputCls} value={String(data.button ?? "")} onChange={(event) => set({ button: event.target.value })} /></Field>
        <Field label="Havola"><input className={inputCls} value={String(data.buttonLink ?? "")} onChange={(event) => set({ buttonLink: event.target.value })} /></Field>
      </div>
      <Switch checked={Boolean(data.showPhone)} onChange={(showPhone) => set({ showPhone })} label="Telefon raqamni ko'rsatish" />
      <Switch checked={Boolean(data.showCart)} onChange={(showCart) => set({ showCart })} label="Savat ikonkasini ko'rsatish" />
      <Switch checked={Boolean(data.showLang)} onChange={(showLang) => set({ showLang })} label="Til almashtirgich (UZ/RU)" />
    </div>
  );
}

function SimpleTitle({ section }: { section: Section }) {
  const { patchSection } = useApp();
  return (
    <Field label="Sarlavha">
      <input className={inputCls} value={String(section.data.title ?? "")} onChange={(event) => patchSection(section.id, { title: event.target.value })} />
    </Field>
  );
}
