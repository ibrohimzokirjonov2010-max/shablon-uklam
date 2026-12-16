"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  EyeOff,
  Heart,
  MapPin,
  MoreHorizontal,
  Package,
  Phone,
  Play,
  RefreshCw,
  Search,
  Send,
  Settings2,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./brand-icons";
import { photos } from "@/lib/data/seed";
import {
  canvasTitle,
  defaultColumns,
  defaultFaqs,
  defaultFeatures,
  defaultHours,
  defaultSocials,
  defaultStats,
  discountOf,
  productsForSection,
  readImages,
  readJson,
  type FeatureItem,
  type FooterColumn,
  type SocialItem,
} from "@/lib/section-presets";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import type { Product, Section, SiteStyle } from "@/lib/data/types";

const fontFamily: Record<string, string> = {
  Inter: "var(--font-inter), Inter, sans-serif",
  Montserrat: "var(--font-montserrat), Montserrat, sans-serif",
  Playfair: "var(--font-playfair), 'Playfair Display', serif",
  Manrope: "var(--font-manrope), Manrope, sans-serif",
};

const featureIcons: Record<string, LucideIcon> = {
  truck: Truck,
  shirt: Shirt,
  refresh: RefreshCw,
  card: CreditCard,
  star: Star,
  bag: ShoppingBag,
};

const socialIcons: Record<string, LucideIcon | typeof InstagramIcon> = {
  telegram: Send,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
};

export function Storefront({
  interactive = false,
  device = "desktop",
  onSelect,
  selectedId,
}: {
  interactive?: boolean;
  device?: "desktop" | "tablet" | "phone";
  onSelect?: (id: string) => void;
  selectedId?: string | null;
}) {
  const app = useApp();
  const { sections, style, products, selectedSectionId } = app;
  const currentId = selectedId === undefined ? selectedSectionId : selectedId;
  const header = sections.find((section) => section.type === "header");
  const visible = sections.filter((section) => !section.hidden || (interactive && section.id === currentId));

  return (
    <div
      className={cn(
        "mx-auto bg-white text-left shadow-sm",
        device === "phone" ? "w-[390px]" : device === "tablet" ? "w-[760px]" : "w-full",
        interactive ? "overflow-visible rounded-2xl" : "overflow-hidden",
      )}
      style={{
        fontFamily: fontFamily[style.font],
        color: style.text,
        ["--brand" as string]: style.primary,
      }}
    >
      {visible.map((section) => {
        const selected = interactive && currentId === section.id;
        return (
          <div
            key={section.id}
            id={`canvas-${section.id}`}
            onClick={(event) => {
              if (!interactive) return;
              event.stopPropagation();
              onSelect?.(section.id);
            }}
            className={cn(
              "relative scroll-mt-8",
              interactive && "cursor-pointer",
              selected && "z-20",
              selected && section.type === "hero" && "rounded-2xl",
              section.hidden && "opacity-40",
            )}
          >
            {selected ? (
              <SelectionChrome
                label={canvasTitle(section)}
                rounded={section.type === "hero" || section.type === "promo" || section.type === "footer"}
                onDuplicate={() => {
                  app.addSection({ ...section, id: app.newId("sec"), data: { ...section.data } }, section.id);
                  app.toast("success", "Nusxa yaratildi");
                }}
                onHide={() => {
                  app.toggleSection(section.id);
                  app.toast("info", section.hidden ? "Bo'lim ko'rsatildi" : "Bo'lim yashirildi");
                }}
                onUp={() => app.moveSection(section.id, -1)}
                onDown={() => app.moveSection(section.id, 1)}
              />
            ) : null}
            {section.hidden ? (
              <span className="absolute right-3 top-3 z-10 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-white">Yashirilgan</span>
            ) : null}
            <SectionView
              section={section}
              header={header}
              products={products}
              style={style}
              device={device}
              selected={selected}
            />
          </div>
        );
      })}
    </div>
  );
}

function SelectionChrome({
  label,
  rounded,
  onDuplicate,
  onHide,
  onUp,
  onDown,
}: {
  label: string;
  rounded?: boolean;
  onDuplicate: () => void;
  onHide: () => void;
  onUp: () => void;
  onDown: () => void;
}) {
  const points = [
    [0, 0],
    [50, 0],
    [100, 0],
    [0, 50],
    [100, 50],
    [0, 100],
    [50, 100],
    [100, 100],
  ];
  return (
    <>
      <span className={cn("pointer-events-none absolute inset-0 z-20 ring-2 ring-primary", rounded ? "rounded-2xl" : "")} />
      <span className="absolute left-3 top-0 z-30 -translate-y-1/2 rounded-md bg-primary px-2 py-0.5 text-[11px] font-medium text-white">{label}</span>
      <div className="absolute left-1/2 top-0 z-30 flex -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border border-line bg-white px-1 py-0.5 text-[11px] font-medium text-ink shadow-md">
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-2 py-1 hover:bg-slate-50" onClick={(event) => event.stopPropagation()}>
          <Settings2 className="size-3.5" /> Sozlash
        </button>
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-2 py-1 hover:bg-slate-50" onClick={(event) => { event.stopPropagation(); onDuplicate(); }}>
          <Copy className="size-3.5" /> Nusxa
        </button>
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-2 py-1 hover:bg-slate-50" onClick={(event) => { event.stopPropagation(); onHide(); }}>
          <EyeOff className="size-3.5" /> Yashirish
        </button>
        <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-slate-50" aria-label="Yuqoriga" onClick={(event) => { event.stopPropagation(); onUp(); }}>
          <ArrowUp className="size-3.5" />
        </button>
        <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-slate-50" aria-label="Pastga" onClick={(event) => { event.stopPropagation(); onDown(); }}>
          <ArrowDown className="size-3.5" />
        </button>
        <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-slate-50" aria-label="Yana" onClick={(event) => event.stopPropagation()}>
          <MoreHorizontal className="size-3.5" />
        </button>
      </div>
      {points.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute z-30 size-2.5 rounded-full border-2 border-primary bg-white"
          style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
        />
      ))}
    </>
  );
}

function SectionView({
  section,
  header,
  products,
  style,
  device,
  selected,
}: {
  section: Section;
  header?: Section;
  products: Product[];
  style: SiteStyle;
  device: "desktop" | "tablet" | "phone";
  selected: boolean;
}) {
  const data = section.data;
  const primary = style.primary;
  if (section.type === "header") return <HeaderView data={data} />;
  if (section.type === "hero") return <HeroView data={data} style={style} />;
  if (section.type === "categories") return <CategoriesView />;
  if (section.type === "products") return <ProductsView data={data} products={products} primary={primary} device={device} />;
  if (section.type === "features") return <FeaturesView data={data} primary={primary} selected={selected} device={device} />;
  if (section.type === "promo") return <PromoView data={data} style={style} />;
  if (section.type === "about") return <AboutView data={data} primary={primary} radius={style.radius} />;
  if (section.type === "faq") return <FaqView data={data} />;
  if (section.type === "contact") return <ContactView data={data} primary={primary} radius={style.radius} />;
  if (section.type === "gallery") return <GalleryView data={data} />;
  if (section.type === "testimonials") {
    return (
      <div className="px-5 py-6">
        <h3 className="mb-3 font-bold">{String(data.title)}</h3>
        <div className="rounded-xl border border-line p-4 text-sm text-body">“Sifatli kiyim, yetkazish tez bo‘ldi.” — Aziza</div>
      </div>
    );
  }
  if (section.type === "footer") return <FooterView data={data} header={header} />;
  return null;
}

function HeaderView({ data }: { data: Section["data"] }) {
  const items = String(data.items ?? "").split("|").filter(Boolean);
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-[13px]">
      <span className="inline-flex items-center gap-1.5 font-bold text-ink">
        <ShoppingBag className="size-4" />
        {String(data.logoText)}
      </span>
      <span className="flex items-center gap-1 text-body">
        {items.map((item, index) => (
          <span key={item} className={cn("inline-flex items-center gap-0.5 rounded-full px-2 py-1", index === 0 && "bg-slate-100 font-medium text-ink")}>
            {item}
            {item.startsWith("Katalog") ? <ChevronDown className="size-3" /> : null}
          </span>
        ))}
      </span>
      <span className="ml-auto flex items-center gap-2.5 text-muted">
        {data.showPhone ? (
          <span className="inline-flex items-center gap-1 text-ink">
            <Phone className="size-3.5" />
            {String(data.phone)}
          </span>
        ) : null}
        <Search className="size-4" />
        {data.showCart ? <ShoppingBag className="size-4" /> : null}
        {data.showLang ? <span className="rounded-md border border-line px-1.5 py-0.5 text-[11px] font-medium text-ink">UZ</span> : null}
      </span>
    </div>
  );
}

function HeroView({ data, style }: { data: Section["data"]; style: SiteStyle }) {
  const layout = style.heroLayout ?? "full";
  const full = layout === "full" || layout === "center" || layout === "slider" || layout === "video";
  const height = style.heroHeight ?? "mid";
  const align = style.heroAlign === "center" || layout === "center" ? "center" : "left";
  const overlay = Number(style.heroOverlay ?? 40);
  const minH = height === "small" ? "min-h-[168px]" : height === "screen" ? "min-h-[420px]" : "min-h-[228px]";
  const image = String(data.image || photos.woman);
  if (image.endsWith("hero-banner.jpg")) {
    return (
      <div className="px-3 py-3">
        <div className="relative h-[240px] overflow-hidden rounded-2xl">
          <Image src={image} alt="" fill className="object-cover object-left" sizes="900px" />
        </div>
      </div>
    );
  }
  return (
    <div className={cn("px-3 py-3", style.heroAnim === "fade" && "ss-fade-up")}>
      <div className={cn("relative overflow-hidden rounded-2xl", full ? minH : "grid min-h-[220px] grid-cols-2 items-center bg-white")}>
        {full ? (
          <>
            <Image src={image} alt="" fill className="object-cover object-[center_18%]" sizes="900px" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  style.heroBg === "gradient"
                    ? `linear-gradient(90deg, ${style.heroColor || "#0B1220"}, transparent 70%)`
                    : style.heroColor || "#0B1220",
                opacity: style.heroBg === "image" ? Math.max(0.25, overlay / 140) : overlay / 100,
              }}
            />
          </>
        ) : null}
        {layout === "left" ? (
          <div className="relative min-h-[220px]">
            <Image src={image} alt="" fill className="object-cover" sizes="400px" />
          </div>
        ) : null}
        <div className={cn("relative z-10 flex max-w-[460px] flex-col justify-center p-7", align === "center" ? "items-center text-center" : "items-start", full && "text-white", !full && layout === "left" && "order-2")}>
          <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: full ? "#fff" : style.primary }}>{String(data.eyebrow)}</div>
          <h2 className="mt-2 max-w-[420px] font-bold leading-[1.08] tracking-tight" style={{ fontSize: Math.min(style.headingSize || 36, 34) }}>{String(data.title)}</h2>
          <p className={cn("mt-2 max-w-sm text-sm", full ? "text-white/85" : "text-body")}>{String(data.text)}</p>
          <span
            className={cn("mt-4 inline-flex h-10 w-auto items-center self-start px-4 text-sm font-semibold", align === "center" && "self-center", full ? "bg-white text-ink" : "text-white")}
            style={{ background: full ? "#fff" : style.primary, borderRadius: full || style.buttonStyle === "pill" ? 999 : style.radius, border: style.buttonStyle === "outline" && !full ? `1px solid ${style.primary}` : undefined, color: style.buttonStyle === "outline" && !full ? style.primary : undefined }}
          >
            {String(data.button)} →
          </span>
        </div>
        {layout === "right" ? (
          <div className="relative min-h-[220px]">
            <Image src={image} alt="" fill className="object-cover" sizes="400px" />
          </div>
        ) : null}
        {layout === "video" ? (
          <span className="absolute left-1/2 top-1/2 z-10 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink">
            <Play className="size-5" />
          </span>
        ) : null}
        {full ? (
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {[0, 1, 2, 3].map((dot) => (
              <span key={dot} className={cn("size-1.5 rounded-full", dot === 0 ? "bg-white" : "bg-white/50")} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function CategoriesView() {
  const cats = [
    ["Ayollar kiyimi", photos.dress],
    ["Erkaklar kiyimi", photos.man],
    ["Poyabzal", photos.hoodie],
    ["Aksessuar", photos.bag],
    ["Ko'zoynak", photos.sunglasses],
    ["Sumkalar", photos.bag],
  ];
  return (
    <div className="grid grid-cols-6 gap-3 px-4 py-4">
      {cats.map(([name, image]) => (
        <div key={name} className="text-center">
          <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-slate-100">
            <Image src={image} alt="" fill className="object-cover" sizes="120px" />
          </div>
          <div className="mt-1.5 text-[12px] text-ink">{name}</div>
        </div>
      ))}
    </div>
  );
}

function ProductsView({
  data,
  products,
  primary,
  device,
}: {
  data: Section["data"];
  products: Product[];
  primary: string;
  device: "desktop" | "tablet" | "phone";
}) {
  const shown = productsForSection(products, data);
  const cols = device === "phone" ? 2 : Number(data.columns) || 4;
  const card = String(data.cardStyle ?? "border");
  return (
    <div className="px-4 py-5">
      <div className="mb-1 flex items-end justify-between gap-3">
        <h3 className="text-[22px] font-bold text-ink">{String(data.title)}</h3>
        {data.showCatalog !== false ? <span className="text-sm font-medium" style={{ color: primary }}>Katalogga o&apos;tish →</span> : null}
      </div>
      {data.text ? <p className="mb-3 text-sm text-muted">{String(data.text)}</p> : <div className="mb-3" />}
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {shown.map((product, index) => {
          const off = discountOf(product);
          const price = product.salePrice ?? product.price;
          return (
            <div key={`${product.id}-${index}`} className={cn("overflow-hidden rounded-2xl bg-white", card === "shadow" ? "shadow-md" : "border border-line")}>
              <div className="relative aspect-[4/5] bg-slate-100">
                <Image src={product.image} alt="" fill className="object-cover" sizes="180px" />
                {off ? <span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">−{off}%</span> : null}
                <Heart className="absolute right-2 top-2 size-4 text-white drop-shadow" />
              </div>
              <div className="relative p-2.5 pr-10 text-[13px]">
                <div className="truncate text-ink">{product.name}</div>
                {data.showPrice !== false ? (
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="font-semibold text-ink">{som(price)}</span>
                    {product.salePrice ? <span className="text-[11px] text-muted line-through">{som(product.price)}</span> : null}
                  </div>
                ) : null}
                <span className="absolute bottom-2.5 right-2 grid size-7 place-items-center rounded-lg text-white" style={{ background: primary }}>
                  <ShoppingCart className="size-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeaturesView({
  data,
  primary,
  selected,
  device,
}: {
  data: Section["data"];
  primary: string;
  selected: boolean;
  device: "desktop" | "tablet" | "phone";
}) {
  const items = readJson<FeatureItem[]>(data.items, defaultFeatures);
  const cols = device === "phone" ? 2 : Number(data.columns) || 4;
  const iconStyle = String(data.iconStyle ?? "circle");
  return (
    <div className="px-4 py-6 text-center">
      <h3 className="text-[22px] font-bold text-ink">{String(data.title)}</h3>
      {data.text ? <p className="mx-auto mt-1 max-w-md text-sm text-muted">{String(data.text)}</p> : null}
      <div className="mt-4 grid gap-3 text-left" style={{ gridTemplateColumns: `repeat(${Math.min(cols, items.length || 1)}, minmax(0, 1fr))` }}>
        {items.map((item, index) => {
          const Icon = featureIcons[item.icon] ?? Star;
          return (
            <div key={`${item.title}-${index}`} className={cn("rounded-2xl border border-line bg-white p-3 text-center", selected && index === 0 && "ring-2 ring-primary")}>
              <span
                className={cn(
                  "mx-auto mb-2 grid size-10 place-items-center text-primary",
                  iconStyle === "circle" && "rounded-full bg-primary-soft",
                  iconStyle === "square" && "rounded-xl bg-primary-soft",
                )}
                style={iconStyle === "plain" ? { color: primary } : undefined}
              >
                <Icon className="size-5" />
              </span>
              <div className="text-sm font-semibold text-ink">{item.title}</div>
              <p className="mt-1 text-[12px] leading-snug text-muted">{item.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PromoView({ data, style }: { data: Section["data"]; style: SiteStyle }) {
  const height = String(data.height ?? "mid");
  const minH = height === "small" ? "min-h-[120px]" : height === "tall" ? "min-h-[240px]" : "min-h-[168px]";
  const align = String(data.align ?? "left");
  const color = String(data.textColor ?? "#ffffff");
  return (
    <div className="px-3 py-3">
      <div className={cn("relative overflow-hidden rounded-2xl", minH)}>
        {data.bg === "color" ? (
          <div className="absolute inset-0" style={{ background: style.heroColor || "#0B1220" }} />
        ) : (
          <Image src={String(data.image || photos.woman)} alt="" fill className="object-cover object-top" sizes="900px" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#12345a]/88 via-[#12345a]/45 to-transparent" />
        <div className={cn("relative flex h-full flex-col justify-center p-7", align === "center" ? "items-center text-center" : align === "right" ? "items-end text-right" : "items-start")} style={{ color }}>
          <div className="text-2xl font-bold">{String(data.title)}</div>
          <div className="mt-2 inline-flex rounded-2xl bg-gradient-to-b from-red-400 to-red-600 px-4 py-1 text-3xl font-black text-white shadow">{String(data.badge ?? "-20%")}</div>
          <span className="mt-4 inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-semibold text-ink">{String(data.button)} →</span>
        </div>
      </div>
    </div>
  );
}

function AboutView({ data, primary, radius }: { data: Section["data"]; primary: string; radius: number }) {
  const stats = readJson(data.stats, defaultStats);
  const icons = [Users, Package, Star];
  return (
    <div className={cn("grid items-center gap-5 px-5 py-6 md:grid-cols-2", data.imageSide === "right" && "md:[&>*:first-child]:order-2")}>
      <div className="relative h-56 overflow-hidden rounded-2xl bg-slate-100">
        <Image src={String(data.image || photos.rack)} alt="" fill className="object-cover" sizes="420px" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: primary }}>{String(data.eyebrow)}</div>
        <h3 className="mt-1 text-[22px] font-bold leading-tight text-ink">{String(data.title)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-body">{String(data.text)}</p>
        {data.showStats !== false ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {stats.map((stat, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={stat.label} className="inline-flex items-center gap-2 rounded-xl border border-line px-2.5 py-1.5">
                  <span className="grid size-7 place-items-center rounded-lg bg-primary-soft text-primary"><Icon className="size-3.5" /></span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{stat.value}</span>
                    <span className="block text-[11px] text-muted">{stat.label}</span>
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
        <span className="mt-4 inline-flex h-9 items-center px-4 text-sm font-semibold text-white" style={{ background: primary, borderRadius: radius }}>{String(data.button)} →</span>
      </div>
    </div>
  );
}

function FaqView({ data }: { data: Section["data"] }) {
  const items = readJson(data.items, defaultFaqs);
  const open = Number(data.open ?? 1);
  return (
    <div className="px-5 py-6">
      <h3 className="text-center text-[22px] font-bold text-ink">{String(data.title)}</h3>
      {data.text ? <p className="mx-auto mt-1 max-w-lg text-center text-sm text-muted">{String(data.text)}</p> : null}
      <div className="mx-auto mt-4 max-w-3xl space-y-2">
        {items.map((item, index) => {
          const expanded = index === open;
          return (
            <div key={item.q} className={cn("rounded-xl border px-4 py-3", expanded ? "border-primary/40 bg-white" : "border-line")}>
              <div className="flex items-center justify-between gap-3 text-sm font-medium text-ink">
                <span className="inline-flex items-center gap-2">
                  <ChevronDown className={cn("size-4 text-muted", expanded && "rotate-180")} />
                  {item.q}
                </span>
                <span className="text-muted">{expanded ? "–" : "+"}</span>
              </div>
              {expanded ? <p className="mt-2 pl-6 text-sm leading-relaxed text-body">{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContactView({ data, primary, radius }: { data: Section["data"]; primary: string; radius: number }) {
  const hours = readJson(data.schedule, defaultHours);
  const summary = String(data.hours || "Dush–Yak, 09:00 – 21:00");
  const rows = [
    { icon: Phone, label: "Telefon", value: String(data.phone ?? "") },
    { icon: Send, label: "Telegram", value: String(data.telegram ?? "") },
    { icon: InstagramIcon, label: "Instagram", value: String(data.instagram ?? "") },
    { icon: MapPin, label: "Manzil", value: String(data.address ?? "") },
    { icon: Clock, label: "Ish vaqti", value: summary },
  ];
  return (
    <div className="grid gap-4 px-5 py-6 md:grid-cols-2">
      <div>
        <h3 className="text-[22px] font-bold text-ink">Biz bilan bog&apos;laning</h3>
        <p className="mt-1 text-sm text-muted">Savollaringiz bormi? Biz har doim yordam berishga tayyormiz.</p>
        <div className="mt-3 space-y-2">
          {rows.map((row) => (
            <div key={row.label} className="flex items-start gap-2 rounded-xl border border-line px-3 py-2 text-sm">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><row.icon className="size-3.5" /></span>
              <span>
                <span className="block text-[11px] text-muted">{row.label}</span>
                <span className="text-ink">{row.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className="relative h-36 overflow-hidden rounded-2xl bg-[#e7eef6]">
          <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(#d5e0ec 1px, transparent 1px), linear-gradient(90deg, #d5e0ec 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-primary"><MapPin className="size-8 fill-primary/20" /></div>
          <div className="absolute bottom-2 left-2 rounded-lg bg-white px-2 py-1 text-[11px] shadow-sm">
            <div className="font-semibold text-ink">ModaUZ butik</div>
            <div className="max-w-[180px] text-muted">{String(data.address)}</div>
          </div>
          <span className="sr-only">{hours.map((slot) => slot.d).join(" ")}</span>
        </div>
        <div className="rounded-2xl border border-line p-3">
          <div className="text-sm font-semibold text-ink">Qayta qo&apos;ng&apos;iroq</div>
          <p className="text-[12px] text-muted">Biz sizga qulay vaqtda qo&apos;ng&apos;iroq qilamiz.</p>
          <div className="mt-2 space-y-2">
            {data.formName !== false ? <div className="h-9 rounded-lg border border-line px-3 text-sm leading-9 text-slate-400">Ismingiz</div> : null}
            {data.formPhone !== false ? <div className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink"><Phone className="size-3.5 text-muted" />{String(data.phone)}</div> : null}
            {data.formNote !== false ? <div className="h-14 rounded-lg border border-line px-3 py-2 text-sm text-slate-400">Izoh (ixtiyoriy)</div> : null}
            <span className="flex h-10 items-center justify-center text-sm font-semibold text-white" style={{ background: primary, borderRadius: radius }}>{String(data.button || "Qayta qo'ng'iroq so'rash")} →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryView({ data }: { data: Section["data"] }) {
  const images = readImages(data.images);
  const layout = String(data.layout ?? "masonry");
  const cols = Number(data.columns) || 4;
  const gap = Number(data.gap ?? 16);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="px-5 py-5">
      <h3 className="text-[22px] font-bold text-ink">{String(data.title)}</h3>
      {data.text ? <p className="mt-1 text-sm text-muted">{String(data.text)}</p> : null}
      {layout === "carousel" ? (
        <div className="mt-3 flex gap-3 overflow-hidden">
          {images.map((image) => (
            <div key={image} className="relative h-36 w-40 shrink-0 overflow-hidden rounded-xl">
              <Image src={image} alt="" fill className="object-cover" sizes="160px" />
            </div>
          ))}
        </div>
      ) : layout === "grid" ? (
        <div className="mt-3 grid" style={{ gap, gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {images.map((image) => (
            <button key={image} type="button" className="relative aspect-square overflow-hidden rounded-xl" onClick={() => data.lightbox && setOpen(image)}>
              <Image src={image} alt="" fill className="object-cover" sizes="180px" />
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-3" style={{ columnCount: cols, columnGap: gap }}>
          {images.map((image, index) => (
            <button key={`${image}-${index}`} type="button" className="relative mb-3 block w-full overflow-hidden rounded-xl" style={{ height: index % 3 === 0 ? 148 : 108, breakInside: "avoid" }} onClick={() => data.lightbox && setOpen(image)}>
              <Image src={image} alt="" fill className="object-cover" sizes="180px" />
            </button>
          ))}
        </div>
      )}
      {open ? (
        <button type="button" className="fixed inset-0 z-50 grid place-items-center bg-slate-900/70 p-10" onClick={() => setOpen(null)}>
          <span className="relative h-[70vh] w-[min(860px,90vw)] overflow-hidden rounded-2xl">
            <Image src={open} alt="" fill className="object-contain" sizes="860px" />
          </span>
        </button>
      ) : null}
    </div>
  );
}

function FooterView({ data, header }: { data: Section["data"]; header?: Section }) {
  const columns = readJson<FooterColumn[]>(data.columns, defaultColumns);
  const socials = readJson<SocialItem[]>(data.socials, defaultSocials).filter((item) => item.on);
  const logo = String(data.logoText || header?.data.logoText || "ModaUZ");
  const theme = String(data.theme ?? "dark");
  const light = theme === "light";
  return (
    <div className="px-3 pb-3">
      <footer
        className={cn("rounded-2xl px-6 py-6 text-sm", light ? "bg-slate-100 text-ink" : "text-white/75")}
        style={{ background: light ? undefined : theme === "brand" ? "#0060FF" : "#0B1220" }}
      >
        <div className="grid gap-6 md:grid-cols-4">
          <div>
            {data.showLogo !== false ? (
              <div className={cn("inline-flex items-center gap-2 font-semibold", light ? "text-ink" : "text-white")}>
                <span className="grid size-8 place-items-center rounded-lg bg-white/10"><ShoppingBag className="size-4" /></span>
                {logo}
              </div>
            ) : null}
            <p className="mt-2 max-w-[220px] text-[13px] leading-relaxed">{String(data.text)}</p>
            <div className="mt-3 flex gap-2">
              {socials.map((item) => {
                const Icon = socialIcons[item.id] ?? Send;
                return (
                  <span key={item.id} className="grid size-7 place-items-center rounded-full bg-white/10 text-white">
                    <Icon className="size-3.5" />
                  </span>
                );
              })}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <div className={cn("font-semibold", light ? "text-ink" : "text-white")}>{column.title}</div>
              <ul className="mt-2 space-y-1 text-[13px]">
                {column.links.map((link) => (
                  <li key={link.label}>{link.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-[12px] text-white/50">
          <span>{String(data.copyright)}</span>
          <span className="flex gap-1.5">
            <span className="rounded bg-[#1e4ed8] px-2 py-0.5 text-[10px] font-bold text-white">Click</span>
            <span className="rounded bg-[#00b4d8] px-2 py-0.5 text-[10px] font-bold text-white">Payme</span>
            <span className="rounded bg-[#7c3aed] px-2 py-0.5 text-[10px] font-bold text-white">Uzum</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
