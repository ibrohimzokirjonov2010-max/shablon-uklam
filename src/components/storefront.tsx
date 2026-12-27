"use client";

import { PayIcon } from "./brand";
import { useState } from "react";
import { tashkent } from "@/lib/booking";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calendar,
  ChevronDown,
  Clock,
  Coffee,
  Copy,
  CreditCard,
  ExternalLink,
  EyeOff,
  Gift,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  MoreHorizontal,
  Phone,
  Play,
  Plus,
  RefreshCw,
  Send,
  Settings,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Stethoscope,
  Trash2,
  Truck,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./brand-icons";
import { HangerIcon } from "./icons";
import { CallForm, useAct, useShop } from "./shop";
import { photos } from "@/lib/data/seed";
import {
  canvasTitle,
  defaultColumns,
  defaultFaqs,
  defaultFeatures,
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
import { money, type Currency } from "@/lib/format";
import type { Category } from "@/lib/goods";
import { useApp } from "@/lib/data/store";
import { SiteMark } from "./site-logo";
import { AlibiSite } from "./alibi-site";
import { AlmazSite } from "./almaz-site";
import { HomeBekaSite } from "./homebeka-site";
import { AppleboxSite } from "./applebox-site";
import { KlubSite } from "./klub-site";
import { FortimeSite } from "./fortime-site";
import { SoulSite } from "./soul-site";
import { UmarSite } from "./umar-site";
import { WatchesSite } from "./watches-site";
import { MediumSite } from "./medium-site";
import { AzizSite } from "./aziz-site";
import { BurgerSite } from "./burger-site";
import { DentaSite } from "./denta-site";
import { SadafSite } from "./sadaf-site";
import { BeautySite } from "./beauty-site";
import { PabloSite } from "./pablo-site";
import { DesignSite } from "./design-site";
import { cn } from "@/lib/cn";
import type { Product, Section, SiteStyle } from "@/lib/data/types";

const fontFamily: Record<string, string> = {
  Inter: "var(--font-inter), Inter, sans-serif",
  Montserrat: "var(--font-montserrat), Montserrat, sans-serif",
  Playfair: "var(--font-playfair), 'Playfair Display', serif",
  Manrope: "var(--font-manrope), Manrope, sans-serif",
};

type AnyIcon = LucideIcon | typeof HangerIcon | typeof InstagramIcon;

export const featureIcons: Record<string, AnyIcon> = {
  truck: Truck,
  hanger: HangerIcon,
  shirt: Shirt,
  refresh: RefreshCw,
  card: CreditCard,
  star: Star,
  bag: ShoppingBag,
  clock: Clock,
  shield: ShieldCheck,
  spark: Sparkles,
  gift: Gift,
  phone: Phone,
  coffee: Coffee,
  health: Stethoscope,
};

export const socialIcons: Record<string, { icon: AnyIcon; color: string }> = {
  telegram: { icon: Send, color: "#2391e8" },
  instagram: { icon: InstagramIcon, color: "#e1306c" },
  facebook: { icon: FacebookIcon, color: "#1877f2" },
  youtube: { icon: YoutubeIcon, color: "#f00" },
};

type Data = Section["data"];

/**
 * The client's site. `focus` shows a short version around one section, the way the section editors do:
 * header, hero, that section, then what usually follows.
 */
export function Storefront({
  interactive = false,
  onSelect,
  selectedId,
  focus,
  site,
  live,
  rich,
}: {
  interactive?: boolean;
  onSelect?: (id: string) => void;
  selectedId?: string | null;
  focus?: string;
  /** A ready-made site to show instead of the one being edited. */
  site?: { sections: Section[]; style: SiteStyle; products: Product[] };
  /** The visitor's page itself, not a preview. */
  live?: boolean;
  /** A big preview on a page of its own: 3D may run in it. */
  rich?: boolean;
}) {
  const app = useApp();
  const { selectedSectionId } = app;
  const { sections, style, products } = site ?? app;
  const currentId = selectedId === undefined ? selectedSectionId : selectedId;
  if (style.design === "atir-c6") return <AzizSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "kiyim-c6") return <MediumSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "klub-c1") return <KlubSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "elektronika-c1") return <AppleboxSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "uy-c1") return <HomeBekaSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "taqinchoq-c1") return <AlmazSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "sartarosh-c1") return <UmarSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "soat-c8") return <SoulSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "soat-c7") return <WatchesSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "soat-c6") return <FortimeSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "krossovka-c6") return <AlibiSite site={{ sections, style, products }} live={live} rich={rich} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "stomatologiya-c6") return <DentaSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "stomatologiya-c7") return <SadafSite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "salon-c6") return <BeautySite site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  if (style.design === "fastfood-c7") return <BurgerSite site={{ sections, style, products }} live={live} editing={interactive && !site} />;
  if (style.design === "fastfood-c6") return <PabloSite site={{ sections, style, products }} live={live} editing={interactive && !site} />;
  if (style.design) return <DesignSite design={style.design} site={{ sections, style, products }} live={live} onText={interactive && !site ? (id, text) => app.patchStyle({ texts: { ...(app.style.texts ?? {}), [id]: text } }) : undefined} />;
  const header = sections.find((section) => section.type === "header");
  const all = sections.filter((section) => !section.hidden || (interactive && section.id === currentId));
  const opening = focus === "header" || focus === "hero";
  const order = !focus ? null : opening ? ["header", "hero", "categories", "products"] : focus === "footer" ? ["header", "hero", "features", "footer"] : ["header", "hero", focus, "products"];
  const visible = order ? [...new Set(order)].map((id) => all.find((section) => section.id === id)).filter((section): section is Section => Boolean(section)) : all;

  return (
    <div
      className={cn("@container w-full text-left tracking-[-0.03em]", !interactive && (site && !live ? "bg-white p-3" : "store-public bg-white p-3"), style.font === "Playfair" && "site-serif", style.text !== DEFAULT_INK && "site-ink", style.bodySize !== 16 && "site-text")}
      style={{ ...siteVars(style), fontFamily: fontFamily[style.font === "Playfair" ? "Inter" : style.font], color: style.text, background: style.page }}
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
            className={cn("relative scroll-mt-[64px]", { compact: "mb-[6px]", normal: "mb-[14px]", wide: "mb-[40px]" }[style.density] ?? "mb-[14px]", interactive && "cursor-pointer", selected && "z-20 mb-[22px] mt-[52px]", selected && section.type === "header" && "mt-[70px]", section.hidden && "opacity-45")}
          >
            {selected ? (
              <SelectionChrome
                label={canvasTitle(section)}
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
                onRemove={() => {
                  app.removeSection(section.id);
                  app.toast("success", "Bo'lim o'chirildi");
                }}
              />
            ) : null}
            <SectionView
              section={section}
              header={header}
              products={products}
              style={style}
              selected={selected}
              short={Boolean(order) && !opening && section.type === "hero"}
              peek={focus === "products"}
              compact={focus === "footer"}
              teaser={opening && section.type === "products"}
            />
          </div>
        );
      })}
    </div>
  );
}

function SelectionChrome({ label, onDuplicate, onHide, onUp, onDown, onRemove }: { label: string; onDuplicate: () => void; onHide: () => void; onUp: () => void; onDown: () => void; onRemove: () => void }) {
  const [more, setMore] = useState(false);
  const points = [[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]];
  const item = "flex h-full items-center gap-[7px] whitespace-nowrap px-[9px] hover:text-primary";
  const run = (event: React.MouseEvent, action: () => void) => {
    event.stopPropagation();
    action();
    setMore(false);
  };
  return (
    <>
      <span className="pointer-events-none absolute -inset-[6px] z-20 border-[2.5px] border-primary" />
      <span className="absolute -left-[4px] -top-[33px] z-20 flex h-[28px] items-center rounded-t-[8px] bg-primary px-[14px] text-[12px] font-medium text-white">{label}</span>
      <div className="absolute left-1/2 top-[-50px] z-30 flex h-[34px] -translate-x-1/2 items-center rounded-[9px] border border-line/60 bg-white px-[5px] text-[11.5px] font-medium text-ink shadow-[0_5px_18px_rgba(20,50,120,.13)]">
        <button type="button" className={item} onClick={(event) => event.stopPropagation()}><Settings className="size-[17px]" strokeWidth={1.7} /> Sozlash</button>
        <button type="button" className={item} onClick={(event) => run(event, onDuplicate)}><Copy className="size-[16px]" strokeWidth={1.7} /> Nusxa</button>
        <button type="button" className={item} onClick={(event) => run(event, onHide)}><EyeOff className="size-[17px]" strokeWidth={1.7} /> Yashirish</button>
        <button type="button" className={item} aria-label="Yana" aria-expanded={more} onClick={(event) => { event.stopPropagation(); setMore(!more); }}><MoreHorizontal className="size-4" strokeWidth={2.6} /></button>
        {more ? (
          <div className="absolute right-0 top-[38px] w-[150px] rounded-[9px] border border-line bg-white p-1 text-[12px] shadow-lg">
            <button type="button" onClick={(event) => run(event, onUp)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 hover:bg-slate-50"><ArrowUp className="size-4" /> Yuqoriga</button>
            <button type="button" onClick={(event) => run(event, onDown)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 hover:bg-slate-50"><ArrowDown className="size-4" /> Pastga</button>
            <button type="button" onClick={(event) => run(event, onRemove)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-danger hover:bg-red-50"><Trash2 className="size-4" /> O&apos;chirish</button>
          </div>
        ) : null}
      </div>
      {points.map(([x, y]) => (
        <span key={`${x}-${y}`} className="pointer-events-none absolute z-30 size-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" style={{ left: `calc(${x}% + ${(x - 50) / 9}px)`, top: `calc(${y}% + ${(y - 50) / 9}px)` }} />
      ))}
    </>
  );
}

export function SectionView({ section, header, products, style, selected, short, peek, compact, teaser }: { section: Section; header?: Section; products: Product[]; style: SiteStyle; selected: boolean; short: boolean; peek: boolean; compact: boolean; teaser: boolean }) {
  const { data } = section;
  switch (section.type) {
    case "header":
      return <HeaderView data={data} style={style} />;
    case "hero":
      return peek ? <div className="flex h-[76px] flex-col justify-end overflow-hidden rounded-b-[9px]"><div className="shrink-0"><HeroView data={data} style={style} short /></div></div> : <HeroView data={data} style={style} short={short} />;
    case "categories":
      return <CategoriesView data={data} products={products} currency={style.currency} />;
    case "products":
      return <ProductsView data={data} products={products} primary={style.primary} teaser={teaser} currency={style.currency} />;
    case "features":
      return <FeaturesView data={data} primary={style.primary} selected={selected} compact={compact} />;
    case "promo":
      return <PromoView data={data} style={style} />;
    case "about":
      return <AboutView data={data} style={style} />;
    case "faq":
      return <FaqView data={data} />;
    case "contact":
      return <ContactView data={data} style={style} name={String(header?.data.logoText || "ModaUZ")} />;
    case "gallery":
      return <GalleryView data={data} />;
    case "testimonials":
      return <ReviewsView data={data} />;
    case "footer":
      return <FooterView data={data} header={header} primary={style.primary} second={style.secondary === DEFAULT_INK ? "" : style.secondary} />;
    default:
      return null;
  }
}

/** Text and second colour of every template until the owner picks their own. */
const DEFAULT_INK = "#0F172A";

function buttonStyle(style: SiteStyle): React.CSSProperties {
  const outline = style.buttonStyle === "outline";
  return {
    background: outline ? "white" : style.primary,
    color: outline ? style.primary : onColor(style.primary),
    border: `1px solid ${style.primary}`,
    borderRadius: style.buttonStyle === "pill" ? 999 : style.radius * 0.6,
  };
}

/** Readable text colour on top of the given background. */
function onColor(hex: string) {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "0b1220";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 165 ? "#14161f" : "#ffffff";
}

/** The main colour and its tints for the sections. The default blue keeps the exact tints of the design. */
export function siteVars(style: SiteStyle): React.CSSProperties {
  const main = style.primary;
  const mix = (share: number, base: string) => `color-mix(in srgb, ${main} ${share}%, ${base})`;
  const own: Record<string, string> = main.toUpperCase() === "#0060FF" ? {} : { "--on-site": onColor(main), "--site-soft": mix(13, "white"), "--site-tint": mix(5, "white"), "--site-line": mix(35, "white"), "--site-deep": mix(82, "black") };
  return { "--site": main, "--site-btn": style.buttonStyle === "pill" ? "999px" : `${style.radius * 0.75}px`, "--site-ink": style.text, "--site-text": (style.bodySize || 16) / 16, ...own } as React.CSSProperties;
}

function HeaderView({ data, style }: { data: Data; style: SiteStyle }) {
  const dark = data.theme === "dark";
  const items = String(data.items ?? "").split("|").filter(Boolean);
  const scale = Number(data.logoSize ?? 120) / 120;
  const act = useAct();
  const shop = useShop();
  return (
    <div className={cn("flex h-[57px] items-center justify-between rounded-[9px] px-[18px] text-[11px] font-medium shadow-[0_3px_14px_rgba(20,50,120,.07)]", dark ? "text-white" : "bg-white text-ink")} style={dark ? { background: style.secondary !== DEFAULT_INK && onColor(style.secondary) === "#ffffff" ? style.secondary : onColor(style.heroColor) === "#ffffff" ? style.heroColor : "#16273B" } : undefined}>
      <span className="flex items-center gap-[7px] whitespace-nowrap font-bold tracking-[-0.05em]" style={{ fontSize: 19.5 * scale }}>
        {dark && data.logoImage ? <span className="grid place-items-center rounded-[7px] bg-white/95 p-[3px]"><SiteMark image={data.logoImage} size={20 * scale} /></span> : <SiteMark image={data.logoImage} size={26 * scale} />} {String(data.logoText || "ModaUZ")}
      </span>
      <span className="hidden items-center gap-[9px] @[600px]:flex">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} {...act((live) => (index === 0 ? window.scrollTo({ top: 0, behavior: "smooth" }) : live.go("", item)))} className={cn("flex h-[25px] items-center gap-[7px] whitespace-nowrap rounded-[7px] px-[11px]", index === 0 && (dark ? "bg-white/15" : "bg-[var(--site-soft,#e6effe)] text-[color:var(--site)]"))}>
            {item} {item.startsWith("Katalog") ? <ChevronDown className="size-[13px]" /> : null}
          </span>
        ))}
      </span>
      <span className="flex items-center gap-[12px]">
        {data.showPhone ? <span {...act((live) => live.go(`tel:${String(data.phone).replace(/[^+\d]/g, "")}`))} className={cn("hidden items-center gap-[7px] whitespace-nowrap", String(data.logoText).length > 8 ? "@[720px]:flex" : "@[600px]:flex")}><Phone className="size-[14px]" /> {String(data.phone)}</span> : null}
        {data.showLang && !shop ? <span className="flex items-center gap-[7px] border-line pl-[12px] @[600px]:border-l">UZ <ChevronDown className="size-[13px]" /></span> : null}
        {data.showCart ? <span {...act((live) => live.openCart())} aria-label={shop ? "Savat" : undefined} className="relative mr-[4px]"><ShoppingCart className="size-[20px]" strokeWidth={1.7} /><span className="absolute -right-[7px] -top-[7px] grid size-[14px] place-items-center rounded-full bg-[var(--site)] text-[8.5px] font-semibold text-[color:var(--on-site,#fff)]">{shop ? shop.count : 2}</span></span> : null}
      </span>
    </div>
  );
}

function rgba(hex: string, alpha: number) {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "0b1220";
  return `rgba(${parseInt(value.slice(0, 2), 16)},${parseInt(value.slice(2, 4), 16)},${parseInt(value.slice(4, 6), 16)},${alpha})`;
}

/** Template hero: text on a calm colour, the photo melts into it. On a phone the photo goes under the text. */
function ArtHero({ data, style, short }: { data: Data; style: SiteStyle; short: boolean }) {
  const color = style.heroColor || "#0B1220";
  const ink = onColor(color);
  const light = ink !== "#ffffff";
  const height = short ? 190 : { small: 260, mid: 330, screen: 430 }[style.heroHeight ?? "mid"];
  const round = style.buttonStyle === "pill" ? 999 : style.radius * 0.75;
  const flip = data.openRight === false;
  const outline = style.buttonStyle === "outline";
  const act = useAct();
  return (
    <div className={cn("relative flex flex-col overflow-hidden rounded-[14px] @[560px]:h-[var(--hero-h)] @[560px]:flex-row", flip && "@[560px]:justify-end", style.heroAnim !== "none" && "ss-fade-up")} style={{ background: color, color: ink, ["--hero-h" as string]: `${height}px` }}>
      <div className={cn("relative z-10 flex flex-col items-start justify-center px-[24px] pb-[6px] pt-[28px] @[560px]:w-[54%] @[560px]:py-0 @[560px]:pl-[38px] @[560px]:pr-0", style.heroAlign === "center" && "@[560px]:items-center @[560px]:text-center")}>
        {!short && data.eyebrow ? <span className="mb-[13px] flex items-center gap-[8px] text-[11px] font-semibold"><span className="h-[2px] w-[22px] rounded-full" style={{ background: style.primary }} />{String(data.eyebrow)}</span> : null}
        <h2 className="text-balance font-bold leading-[1.08] tracking-[-0.03em]" style={{ fontSize: short ? 25 : Math.min(48, (style.headingSize || 52) * 0.75) }}>{String(data.title)}</h2>
        <p className="mt-[11px] max-w-[330px] text-[13px] leading-[1.5] opacity-80">{String(data.text)}</p>
        <div className={cn("flex flex-wrap items-center gap-x-[18px] gap-y-[10px]", short ? "mt-[11px]" : "mt-[19px]")}>
          <span {...act((live) => live.go(String(data.buttonLink ?? ""), live.service && /yozil|qabul/i.test(String(data.button)) ? "Katalog" : String(data.button)))} className="inline-flex h-[40px] items-center gap-[12px] whitespace-nowrap px-[22px] text-[13px] font-semibold" style={{ background: outline ? "transparent" : light ? style.primary : "#ffffff", color: outline ? (light ? style.primary : ink) : light ? onColor(style.primary) : "#14161f", border: outline ? "1.5px solid currentColor" : undefined, borderRadius: round }}>{String(data.button)} <ArrowRight className="size-[16px]" /></span>
          {data.button2 && !short ? <span {...act((live) => live.go("", String(data.button2)))} className="whitespace-nowrap border-b border-current pb-[1px] text-[12.5px] font-medium opacity-85">{String(data.button2)}</span> : null}
        </div>
      </div>
      <img src={String(data.image || photos.hero)} alt="" className={cn("site-art h-[230px] w-full object-cover @[560px]:absolute", flip ? "site-art-left @[560px]:left-0" : "@[560px]:right-0") + "  @[560px]:top-0 @[560px]:h-full @[560px]:w-[54%]"} style={{ objectPosition: String(data.imagePosition || "center") }} />
    </div>
  );
}

function HeroView({ data, style, short }: { data: Data; style: SiteStyle; short: boolean }) {
  const act = useAct();
  if (style.heroLayout === "art") return <ArtHero data={data} style={style} short={short} />;
  const layout = style.heroLayout ?? "full";
  const full = layout !== "left" && layout !== "right";
  const center = style.heroAlign === "center" || layout === "center";
  const alpha = (style.heroOverlay ?? 40) / 100;
  const color = style.heroColor || "#0B1220";
  const height = short ? 183 : { small: 200, mid: 257, screen: 420 }[style.heroHeight ?? "mid"];
  const image = String(data.image || photos.hero);
  const shade =
    style.heroBg === "gradient"
      ? `linear-gradient(90deg, ${rgba(color, Math.min(1, alpha * 2))}, transparent 75%)`
      : style.heroBg === "image"
        ? `linear-gradient(90deg, ${rgba(color, alpha * 0.6)}, transparent 60%)`
        : `linear-gradient(90deg, ${rgba(color, alpha)} 0%, ${rgba(color, alpha * 0.6)} 45%, ${rgba(color, alpha * 0.15)} 100%)`;
  return (
    <div className={cn("relative overflow-hidden rounded-[9px]", full ? "bg-[#2a4668] text-white" : "bg-[#eef3fb] text-ink", style.heroAnim !== "none" && "ss-fade-up")} style={{ height }}>
      <img src={image} alt="" className={cn("absolute object-cover object-[center_15%]", full ? "inset-0 size-full" : cn("top-0 h-full w-1/2", layout === "left" ? "left-0" : "right-0"))} />
      {full ? <div className="absolute inset-0" style={{ background: shade }} /> : null}
      <div className={cn("relative flex h-full flex-col justify-center", full ? (center ? "items-center px-6 text-center" : "items-start pl-[34px]") : cn("w-1/2 items-start px-[24px]", layout === "left" && "ml-[50%]"))}>
        {!short && data.eyebrow ? <span className={cn("mb-[10px] rounded-[7px] px-[12px] py-[5px] text-[11px] font-medium leading-none", full ? "bg-white/25" : "bg-[var(--site-soft,#dce8ff)] text-[color:var(--site)]")}>{String(data.eyebrow)}</span> : null}
        <h2 className="max-w-[300px] text-balance font-bold leading-[1.1] tracking-[-0.035em]" style={{ fontSize: Math.min(40, (style.headingSize || 48) * 0.59) }}>{String(data.title)}</h2>
        <p className={cn("mt-[9px] max-w-[232px] text-[13px] leading-[1.42]", full ? "text-white/85" : "text-body")}>{String(data.text)}</p>
        <span {...act((live) => live.go("", String(data.button)))} className={cn("inline-flex h-[36px] items-center gap-[13px] rounded-full px-[25px] text-[13px] font-medium", short ? "mt-[11px]" : "mt-[15px]", full ? "bg-white text-[color:var(--site-deep,#0a4be0)]" : "bg-[var(--site)] text-[color:var(--on-site,#fff)]")}>{String(data.button)} <ArrowRight className="size-[16px]" /></span>
      </div>
      {layout === "video" ? <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink"><Play className="size-5" /></span> : null}
      {full ? <div className="absolute bottom-[17px] left-1/2 flex -translate-x-1/2 gap-[8px]">{[1, 0.6, 0.35].map((opacity) => <span key={opacity} className="size-[9px] rounded-full bg-white" style={{ opacity }} />)}</div> : null}
    </div>
  );
}

const categories = [
  ["Ayollar kiyimi", photos.catWomen],
  ["Erkaklar kiyimi", photos.catMen],
  ["Poyabzal", photos.catShoes],
  ["Aksessuar", photos.catCap],
  ["Ko'zoynak", photos.sunglasses],
  ["Sumkalar", photos.catBag],
];

function CategoriesView({ data, products, currency }: { data: Data; products: Product[]; currency?: Currency }) {
  const act = useAct();
  const shop = useShop();
  const own = readJson<Category[] | null>(data.items, null)?.filter((item) => !item.hidden);
  if (own) {
    const blocks = own.filter((item) => item.home).map((item) => ({ ...item, goods: products.filter((product) => product.active && product.category.trim() === item.title).slice(0, 4) })).filter((item) => item.goods.length);
    return (
      <>
      <div className="grid grid-cols-3 gap-[12px] px-[6px] py-[6px] @[560px]:grid-cols-6 @[560px]:gap-[18px]">
        {own.map((item) => (
          <div key={item.title} {...act((live) => live.pick(item.title))} aria-pressed={shop ? shop.category === item.title : undefined} className="relative min-w-0 text-center">
            {item.sale ? <span className="absolute right-[4px] top-0 z-10 rounded-full bg-[#f23a43] px-[7px] py-[2px] text-[9.5px] font-semibold text-white">Aksiya</span> : null}
            <img src={item.image} alt="" className="mx-auto aspect-square w-full max-w-[104px] rounded-full bg-[#f1f2f6] object-cover" />
            <div className="mt-[7px] truncate text-[12px] font-semibold text-ink">{item.title}</div>
          </div>
        ))}
      </div>
      {blocks.map((block) => (
        <div key={block.title} className="px-[10px] pb-[6px] pt-[12px]">
          <h3 className="text-[18px] font-bold tracking-[-0.04em] text-ink">{block.title}</h3>
          {block.text ? <p className="text-[12.5px] text-body">{block.text}</p> : null}
          <div className="mt-[10px] grid grid-cols-2 gap-[12px] @[560px]:grid-cols-4">
            {block.goods.map((product) => (
              <div key={product.id} data-good={product.id} {...act((live) => live.add(product))} className="overflow-hidden rounded-[13px] border border-line/60 bg-white">
                <img src={product.image} alt="" className="h-[110px] w-full bg-[#f1f2f4] object-cover" />
                <div className="p-[9px]"><div className="truncate text-[12.5px] font-bold text-ink">{product.name}</div><div className="text-[12.5px] font-semibold text-ink">{product.price && !product.hidePrice ? money(product.salePrice || product.price, currency) : "Narxini so'rang"}</div></div>
              </div>
            ))}
          </div>
        </div>
      ))}
      </>
    );
  }
  return (
    <div className="grid grid-cols-3 gap-[10px] px-[6px] @[560px]:grid-cols-6">
      {categories.map(([name, image]) => (
        <div key={name} {...act((live) => live.go("", "Katalog"))} className="h-[103px] rounded-[10px] bg-[var(--site-tint,#f0f3fc)] pt-[7px] text-center">
          <img src={image} alt="" className="mx-auto h-[64px] w-[84%] object-contain mix-blend-multiply" />
          <div className="mt-[5px] text-[11px] font-medium text-ink">{name}</div>
        </div>
      ))}
    </div>
  );
}

function ProductsView({ data, products, primary, teaser, currency }: { data: Data; products: Product[]; primary: string; teaser: boolean; currency?: Currency }) {
  const shown = productsForSection(products, data).slice(0, teaser ? 3 : undefined);
  const [liked, setLiked] = useState<string[]>([]);
  const look = String(data.cardStyle);
  const action = String(data.action || "Savatga");
  const act = useAct();
  const shop = useShop();
  const [every, setEvery] = useState(false);
  const [today] = useState(() => tashkent().today);
  const active = products.filter((product) => product.active);
  // A tapped category narrows the list; a category without goods shows everything.
  const chosen = shop?.category ? active.filter((product) => product.category.trim() === shop.category) : [];
  const list = chosen.length ? chosen : every ? active : shown;
  return (
    <div className="rounded-[9px] px-[10px] pb-[12px] pt-[9px]">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[20px] font-bold leading-tight tracking-[-0.045em] text-ink">{teaser ? "Yangi mahsulotlar" : chosen.length ? shop?.category : String(data.title)}</h3>
        {chosen.length ? <span {...act((live) => live.pick(""))} className="ml-auto text-[12px] font-medium" style={{ color: primary }}>Barchasi</span> : null}
        {data.showCatalog !== false && !chosen.length && !(shop && list.length >= active.length) ? <span {...act(() => setEvery(true))} className="flex items-center gap-[9px] text-[12px] font-medium" style={{ color: primary }}>{teaser || shop ? "Barchasini ko'rish" : "Katalogga o'tish"} <ArrowRight className="size-[14px]" /></span> : null}
      </div>
      {data.text && !teaser ? <p className="mt-[2px] text-[12.5px] text-body">{String(data.text)}</p> : null}
      <div className={cn("mt-[14px] grid gap-[13px] @[560px]:grid-cols-[repeat(var(--cols),minmax(0,1fr))]", look === "service" ? "grid-cols-1" : "grid-cols-2")} style={{ ["--cols" as string]: teaser ? 3 : Number(data.columns) || 4 }}>
        {list.map((product, index) => {
          const off = discountOf(product);
          const key = `${product.id}-${index}`;
          const like = liked.includes(key);
          const cost = product.hidePrice ? 0 : product.salePrice ?? product.price;
          if (look === "service") {
            return (
              <div key={key} className="flex flex-col rounded-[14px] border border-line/60 bg-white p-[14px] shadow-[0_3px_14px_rgba(30,40,80,.05)]">
                <div className="flex items-center gap-[12px]"><img src={product.image} alt="" className="size-[54px] shrink-0 rounded-[13px] object-cover" /><div className="min-w-0"><div className="text-[14px] font-bold leading-tight text-ink">{product.name}{product.newTill && product.newTill >= today ? <span className="ml-[6px] whitespace-nowrap rounded-full px-[7px] py-[2px] text-[9.5px] font-semibold" style={{ background: primary, color: onColor(primary) }}>Yangi</span> : null}{off ? <span className="ml-[6px] whitespace-nowrap rounded-full bg-[#d81f3c] px-[7px] py-[2px] text-[9.5px] font-semibold text-white">−{off}%</span> : null}</div>{product.minutes ? <div className="mt-[3px] text-[11px] text-muted">{product.minutes} daqiqa</div> : null}<p className="mt-[4px] text-[11.5px] leading-[1.35] text-body">{product.description}</p></div></div>
                <div className="mt-[14px] flex flex-1 flex-wrap items-end justify-between gap-2 border-t border-line/60 pt-[11px]">{data.showPrice !== false ? <span className="whitespace-nowrap text-[12.5px] font-bold leading-[28px] text-ink">{cost ? <>{money(cost, currency)} {off ? <s className="text-[10.5px] font-normal text-muted">{money(product.price, currency)}</s> : product.from ? <span className="font-medium text-muted">dan</span> : null}</> : "Narxini so'rang"}</span> : <span />}<span {...act((live) => live.add(product))} className="whitespace-nowrap rounded-full px-[13px] py-[6px] text-[11.5px] font-semibold" style={{ background: "var(--site-soft,#dfeaff)", color: "var(--site-deep,#0b2f8f)" }}>{product.offline ? "Qo'ng'iroq qilish" : action}</span></div>
              </div>
            );
          }
          if (look === "rich") {
            return (
              <div key={key} data-good={product.id} className="flex flex-col overflow-hidden rounded-[13px] border border-line/60 bg-white shadow-[0_3px_14px_rgba(30,40,80,.05)]">
                <div className="relative h-[168px] bg-[#f1f2f4]">
                  <img src={product.image} alt="" className="size-full object-cover" />
                  {off || product.promo ? <span className="absolute left-[8px] top-[8px] rounded-[6px] bg-[#f23a43] px-[8px] py-[2px] text-[10px] font-semibold text-white">{off ? `−${off}%` : "Aksiya"}</span> : null}
                  <button type="button" aria-label="Yoqtirish" onClick={(event) => { event.stopPropagation(); setLiked(like ? liked.filter((item) => item !== key) : [...liked, key]); }} className="absolute right-[8px] top-[8px] grid size-[27px] place-items-center rounded-full bg-white/85 text-ink"><Heart className={cn("size-[15px]", like && "fill-[#f23a43] text-[#f23a43]")} strokeWidth={1.9} /></button>
                </div>
                <div className="flex flex-1 flex-col p-[11px]">
                  <div className="truncate text-[13px] font-bold text-ink">{product.name}</div>
                  <p className="mt-[3px] line-clamp-2 min-h-[30px] text-[11px] leading-[1.35] text-body">{product.description}</p>
                  {data.showPrice !== false ? <div className="mt-[7px] flex items-baseline gap-[7px] whitespace-nowrap text-[13px] font-bold text-ink">{cost ? money(cost, currency) : "Narxini so'rang"}{product.salePrice ? <s className="text-[10px] font-normal text-muted">{money(product.price, currency)}</s> : null}</div> : null}
                  <span {...act((live) => live.add(product))} className="mt-[9px] flex h-[31px] items-center justify-center gap-[8px] rounded-[var(--site-btn,9px)] text-[11.5px] font-semibold" style={{ background: primary, color: onColor(primary) }}><ShoppingCart className="size-[14px]" /> {action}</span>
                </div>
              </div>
            );
          }
          return (
            <div key={key} data-good={product.id} className={cn("overflow-hidden rounded-[9px] bg-white", String(data.cardStyle) === "shadow" ? "shadow-[0_5px_18px_rgba(20,50,120,.12)]" : "border border-line/60")}>
              <div className={cn("relative bg-[#ececee]", teaser ? "h-[170px]" : "h-[117px]")}>
                <img src={product.image} alt="" className="size-full object-cover object-top" />
                {off && !teaser ? <span className="absolute left-[7px] top-[7px] rounded-[5px] bg-[#f23a43] px-[8px] py-[2px] text-[9.5px] font-semibold text-white">−{off}%</span> : null}
                <button type="button" aria-label="Yoqtirish" onClick={(event) => { event.stopPropagation(); setLiked(like ? liked.filter((item) => item !== key) : [...liked, key]); }} className="absolute right-[8px] top-[7px] text-ink"><Heart className={cn(teaser ? "size-[20px]" : "size-[17px]", like && "fill-[#f23a43] text-[#f23a43]")} strokeWidth={1.8} /></button>
              </div>
              <div className="relative h-[54px] px-[8px] pt-[6px] leading-[1.25]">
                <div className="truncate text-[10.5px] font-medium text-ink">{product.name}</div>
                {data.showPrice !== false ? <><div className="whitespace-nowrap text-[11.5px] font-bold text-ink">{cost ? money(cost, currency) : "Narxini so'rang"}</div>{product.salePrice ? <div className="text-[9px] text-muted line-through">{money(product.price, currency)}</div> : null}</> : null}
                <span {...act((live) => live.add(product))} aria-label={shop ? `${product.name}: savatga` : undefined} className="absolute right-[6px] top-[17px] grid h-[23px] w-[27px] place-items-center rounded-[6px]" style={{ background: primary, color: onColor(primary) }}><ShoppingCart className="size-[14px]" /></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Title({ data, className }: { data: Data; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-[21px] font-bold leading-tight tracking-[-0.045em] text-ink">{String(data.title)}</h3>
      {data.text ? <p className="mt-[3px] text-[12.5px] text-body">{String(data.text)}</p> : null}
    </div>
  );
}

function FeaturesView({ data, primary, selected, compact }: { data: Data; primary: string; selected: boolean; compact: boolean }) {
  const items = readJson<FeatureItem[]>(data.items, defaultFeatures);
  const look = String(data.iconStyle ?? "square");
  return (
    <div className={compact ? "px-[4px] pt-[2px]" : "px-[16px] pb-[10px] pt-[13px]"}>
      {compact ? <h3 className="text-[20px] font-bold leading-tight tracking-[-0.045em] text-ink">{String(data.title)}</h3> : <Title data={data} className="text-center" />}
      <div className="mt-[10px] grid grid-cols-2 gap-[14px] @[560px]:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" style={{ ["--cols" as string]: Math.min(Number(data.columns) || 4, items.length || 1) }}>
        {items.map((item, index) => {
          const Icon = featureIcons[item.icon] ?? Star;
          return (
            <div key={`${item.title}-${index}`} className={cn("rounded-[11px] px-[17px]", compact ? "flex min-h-[100px] flex-col items-center bg-white px-[10px] py-[8px] text-center shadow-[0_2px_10px_rgba(20,50,120,.05)] [&_p]:mt-[2px] [&_p]:text-[10.5px] [&_p]:leading-[1.3]" : "min-h-[150px] bg-[var(--site-tint,#f6f9ff)] py-[13px]", selected && index === 0 && "bg-white ring-2 ring-primary")}>
              <span className={cn("grid place-items-center", compact ? "size-[28px] !bg-transparent" : "size-[38px]", look === "circle" ? "rounded-full" : "rounded-[9px]", look === "plain" ? "-ml-[7px]" : "bg-[var(--site-soft,#dfeaff)]")} style={{ color: primary }}><Icon className="size-[25px]" strokeWidth={1.7} /></span>
              <div className={cn("text-[12.5px] font-bold text-ink", compact ? "mt-[3px]" : "mt-[8px]")}>{item.title}</div>
              <p className="mt-[6px] text-[11.5px] leading-[1.45] text-body">{item.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PromoView({ data, style }: { data: Data; style: SiteStyle }) {
  const height = { small: 150, mid: 200, tall: 270 }[String(data.height ?? "mid") as "small" | "mid" | "tall"] ?? 200;
  const align = String(data.align ?? "left");
  const act = useAct();
  return (
    <div className="relative overflow-hidden rounded-[10px]" style={{ height, background: style.heroColor || "#0B1220" }}>
      {data.bg !== "color" ? <img src={String(data.image || photos.winter)} alt="" className="absolute inset-0 size-full object-cover object-[right_25%]" /> : null}
      <div className={cn("relative flex h-full flex-col justify-center px-[32px]", align === "center" ? "items-center" : align === "right" ? "items-end" : "items-start")} style={{ color: String(data.textColor ?? "#ffffff") }}>
        <div className="text-[31px] font-bold leading-none tracking-[-0.045em]">{String(data.title)}</div>
        <div className="relative mt-[10px] rounded-[22px] bg-gradient-to-br from-[#ff6a70] to-[#e5233a] px-[18px] py-[7px] text-[51px] font-extrabold leading-none tracking-[-0.05em] text-white shadow-[0_8px_22px_rgba(220,30,50,.35)]">
          {String(data.badge ?? "-20%")}
          <svg viewBox="0 0 24 60" className="absolute -right-[33px] top-[4px] h-[56px] w-[22px]" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><path d="M3 17 11 5M6 30l14-5M6 43l13 5M3 53l5 5" /></svg>
        </div>
        <span {...act((live) => live.go("", "Katalog"))} className="mt-[13px] inline-flex h-[38px] items-center gap-[15px] rounded-[17px] bg-white px-[32px] text-[15px] font-semibold text-ink">{String(data.button)} <ArrowRight className="size-[18px]" /></span>
      </div>
    </div>
  );
}

const statIcons = [Users, Shirt, Calendar];

function AboutView({ data, style }: { data: Data; style: SiteStyle }) {
  const stats = readJson(data.stats, defaultStats);
  const act = useAct();
  return (
    <div className={cn("grid items-center gap-[32px] p-[10px] @[560px]:grid-cols-[311px_minmax(0,1fr)]", data.imageSide === "right" && "@[560px]:grid-cols-[minmax(0,1fr)_311px]")}>
      <img src={String(data.image || photos.store)} alt="" className={cn("h-[242px] w-full rounded-[10px] object-cover", data.imageSide === "right" && "@[560px]:order-2")} />
      <div>
        <span className="inline-block rounded-[7px] bg-[var(--site-soft,#e1ebff)] px-[11px] py-[4px] text-[11px] font-medium" style={{ color: style.primary }}>{String(data.eyebrow)}</span>
        <h3 className="mt-[8px] text-balance text-[22.5px] font-bold leading-[1.14] tracking-[-0.05em] text-ink">{String(data.title)}</h3>
        <p className="mt-[7px] text-[11.8px] leading-[1.32] text-body">{String(data.text)}</p>
        {data.showStats !== false ? (
          <div className="mt-[11px] grid grid-cols-3 gap-[9px]">
            {stats.map((stat, index) => {
              const Icon = statIcons[index % statIcons.length];
              return (
                <div key={`${stat.label}-${index}`} className="rounded-[8px] bg-[var(--site-tint,#f4f7fe)] px-[8px] py-[7px]">
                  <div className="flex items-center gap-[7px] whitespace-nowrap text-[15px] font-bold tracking-[-0.05em] text-ink"><Icon className="size-[18px] shrink-0" strokeWidth={1.7} style={{ color: style.primary }} /> {stat.value}</div>
                  <div className="mt-[1px] truncate text-[10px] text-body">{stat.label}</div>
                </div>
              );
            })}
          </div>
        ) : null}
        <span {...act((live) => live.go(String(data.link ?? ""), String(data.button)))} className="mt-[11px] inline-flex h-[28px] items-center gap-[11px] px-[16px] text-[11.5px] font-medium" style={buttonStyle(style)}>{String(data.button)} <ArrowRight className="size-[14px]" /></span>
      </div>
    </div>
  );
}

function FaqView({ data }: { data: Data }) {
  const { patchSection, sections } = useApp();
  const items = readJson(data.items, defaultFaqs);
  const id = sections.find((section) => section.data === data)?.id;
  const [local, setLocal] = useState<number | null>(null);
  const open = id || local === null ? Number(data.open ?? 1) : local;
  return (
    <div className="px-[13px] pb-[12px] pt-[11px]">
      <Title data={data} className="text-center" />
      <div className="mt-[10px] space-y-[7px]">
        {items.map((item, index) => {
          const expanded = index === open;
          return (
            <div key={`${item.q}-${index}`} className={cn("overflow-hidden rounded-[8px] border", expanded ? "border-[var(--site-line,#a9c8ff)] bg-[var(--site-tint,#f6f9ff)]" : "border-line/60 bg-white")}>
              <button type="button" onClick={() => { const next = expanded ? -1 : index; if (id) patchSection(id, { open: next }); else setLocal(next); }} className={cn("flex h-[33px] w-full items-center gap-[19px] px-[17px] text-left text-[13.5px] font-semibold tracking-[-0.04em] text-ink", expanded && "bg-[var(--site-soft,#dfeaff)] text-[color:var(--site-deep,#0b2f8f)]")}>
                <ChevronDown className={cn("size-[17px] shrink-0", expanded && "rotate-180")} /> <span className="flex-1 truncate">{item.q}</span> {expanded ? <Minus className="size-[17px]" /> : <Plus className="size-[17px]" />}
              </button>
              {expanded ? <p className="py-[8px] pl-[53px] pr-[40px] text-[12.5px] leading-[1.4] text-body">{item.a}</p> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContactView({ data, style, name }: { data: Data; style: SiteStyle; name: string }) {
  const { toast } = useApp();
  const shop = useShop();
  const handle = (value: string) => value.trim().replace(/^https?:\/\/[^/]+\//, "").replace(/^@/, "");
  const links: Record<string, (value: string) => string> = {
    Telefon: (value) => `tel:${value.replace(/[^+\d]/g, "")}`,
    Telegram: (value) => `https://t.me/${handle(value)}`,
    Instagram: (value) => `https://instagram.com/${handle(value)}`,
    Manzil: (value) => `https://yandex.uz/maps/?text=${encodeURIComponent(value)}`,
  };
  const rows: [AnyIcon, string, string, AnyIcon | null, string?][] = [
    [Phone, "Telefon", String(data.phone ?? ""), Copy],
    [Send, "Telegram", String(data.telegram ?? ""), ExternalLink],
    [InstagramIcon, "Instagram", String(data.instagram ?? ""), ExternalLink, "#d6249f"],
    [MapPin, "Manzil", String(data.address ?? ""), ExternalLink],
    [Clock, "Ish vaqti", String(data.hours || (shop ? "" : "Ish vaqtini kiriting")), null],
  ];
  const box = "flex items-center gap-[8px] rounded-[8px] border border-line px-[11px] text-[11px] text-muted";
  return (
    <div className="grid gap-[19px] px-[17px] pb-[7px] pt-[13px] @[560px]:grid-cols-[292px_minmax(0,1fr)]">
      <div>
        <h3 className="text-[22.5px] font-bold leading-tight tracking-[-0.05em] text-ink">{String(data.title || "Biz bilan bog'laning")}</h3>
        <p className="mt-[4px] text-[12px] leading-[1.35] text-body">{String(data.text || "Savollaringiz bormi? Biz har doim yordam berishga tayyormiz.")}</p>
        <div className="mt-[8px] space-y-[7px]">
          {rows.filter((row) => !shop || row[2]).map(([Icon, label, value, Action, color]) => (
            <div key={label} className="flex min-h-[37px] items-center rounded-[8px] border border-line/50 bg-white px-[8px] py-[5px] text-[11px] shadow-[0_2px_8px_rgba(20,50,120,.04)]">
              <Icon className="size-[20px] shrink-0" strokeWidth={1.7} style={{ color: color ?? style.primary }} />
              <span className="ml-[15px] w-[68px] shrink-0 font-semibold text-ink">{label}</span>
              <span className="flex-1 leading-[1.35] text-ink">{value}</span>
              {Action ? <button type="button" aria-label={`${label} — ochish`} onClick={(event) => { event.stopPropagation(); if (shop) { shop.go(links[label](value)); return; } void navigator.clipboard?.writeText(value); toast("success", "Nusxalandi"); }} className="ml-[6px] shrink-0 text-[color:var(--site)]"><Action className="size-[15px]" /></button> : null}
            </div>
          ))}
        </div>
      </div>
      <div>
        {shop ? (data.address ? <iframe title="Xarita" loading="lazy" src={`https://yandex.uz/map-widget/v1/?text=${encodeURIComponent(String(data.address))}&z=15`} className="block h-[119px] w-full rounded-[9px] border-0 bg-[#e7eef6]" /> : null) : <div className="relative h-[119px] overflow-hidden rounded-[9px] bg-[#e7eef6]">
          <img src="/design/set/map.jpg" alt="Xarita namunasi" className="size-full object-cover" />
          <div className="absolute left-[75px] top-[8px] max-w-[230px] truncate rounded-[8px] bg-white px-[13px] py-[7px] text-[9.5px] leading-[1.4] text-body shadow-[0_4px_14px_rgba(20,50,120,.15)]"><b className="block text-[11px] text-ink">{name === "ModaUZ" ? "ModaUZ butik" : name}</b>{name === "ModaUZ" ? "Toshkent, Abdulla Qodiriy ko'chasi, 12" : String(data.address ?? "")}</div>
          <svg viewBox="0 0 24 32" className="absolute left-1/2 top-[60px] h-[29px] w-[22px] -translate-x-1/2"><path fill={style.primary} d="M12 0C5 0 0 5 0 11.500 0 19.500 12 32 12 32s12-12.500 12-20.500C24 5 19 0 12 0z" /><circle cx="12" cy="11.5" r="4.5" fill="#fff" /></svg>
        </div>}
        <div className="mt-[13px] rounded-[9px] bg-white p-[12px] shadow-[0_3px_14px_rgba(20,50,120,.07)]">
          <div className="text-[16.5px] font-bold leading-tight text-ink">Qayta qo&apos;ng&apos;iroq</div>
          <p className="text-[11px] text-body">Biz sizga qulay vaqtda qo&apos;ng&apos;iroq qilamiz.</p>
          {shop ? <CallForm shop={shop} note={data.formNote !== false} label={String(data.button || "Qayta qo'ng'iroq so'rash")} buttonStyle={buttonStyle(style)} /> : <>{data.formName !== false || data.formPhone !== false ? (
            <div className="mt-[8px] flex gap-[10px]">
              {data.formName !== false ? <span className={cn(box, "h-[30px] flex-1")}><User className="size-[14px] text-ink" /> Ismingiz</span> : null}
              {data.formPhone !== false ? <span className={cn(box, "h-[30px] flex-1 whitespace-nowrap")}><Phone className="size-[14px] text-ink" /> {String(data.phone)}</span> : null}
            </div>
          ) : null}
          {data.formNote !== false ? <span className={cn(box, "mt-[9px] h-[44px] !items-start pt-[9px]")}><MessageCircle className="size-[14px] text-ink" /> Izoh (ixtiyoriy)</span> : null}
          <span className="mt-[10px] flex h-[35px] items-center justify-center gap-[12px] text-[13px] font-medium" style={buttonStyle(style)}>{String(data.button || "Qayta qo'ng'iroq so'rash")} <ArrowRight className="size-[16px]" /></span></>}
        </div>
      </div>
    </div>
  );
}

/** Seven-photo mosaic from the design: one wide column on the left, two rows on the right. */
const mosaic = ["col-[1/13] row-[1/7]", "col-[13/24] row-[1/5]", "col-[24/35] row-[1/5]", "col-[1/13] row-[7/10]", "col-[13/20] row-[5/10]", "col-[20/28] row-[5/10]", "col-[28/35] row-[5/10]"];

function GalleryView({ data }: { data: Data }) {
  const images = readImages(data.images);
  const layout = String(data.layout ?? "masonry");
  const gap = Number(data.gap ?? 24) / 3.4;
  const [open, setOpen] = useState<string | null>(null);
  const useMosaic = layout === "masonry" && images.length === 7 && Number(data.columns ?? 4) === 4;
  const photo = (image: string, index: number, className: string, height?: number) => (
    <button key={`${image}-${index}`} type="button" style={{ height }} className={cn("overflow-hidden rounded-[8px]", className)} onClick={() => data.lightbox && setOpen(image)}>
      <img src={image} alt="" className="size-full object-cover" />
    </button>
  );
  return (
    <div className="px-[16px] pb-[9px] pt-[11px]">
      <Title data={data} />
      {useMosaic ? (
        <div className="mt-[10px] grid h-[220px] grid-cols-[repeat(34,minmax(0,1fr))] grid-rows-[repeat(9,minmax(0,1fr))]" style={{ columnGap: 0, rowGap: 0, margin: -gap / 2, marginTop: 10 - gap / 2 }}>
          {images.map((image, index) => <div key={`${image}-${index}`} className={mosaic[index]} style={{ padding: gap / 2 }}>{photo(image, index, "block size-full")}</div>)}
        </div>
      ) : layout === "carousel" ? (
        <div className="panel-scroll mt-[10px] flex overflow-x-auto" style={{ gap }}>{images.map((image, index) => photo(image, index, "h-[150px] w-[190px] shrink-0"))}</div>
      ) : (
        <div className={cn("mt-[10px]", layout === "grid" ? "grid" : "")} style={layout === "grid" ? { gap, gridTemplateColumns: `repeat(${Number(data.columns) || 4}, minmax(0, 1fr))` } : { columnCount: Number(data.columns) || 4, columnGap: gap }}>
          {images.map((image, index) => photo(image, index, layout === "grid" ? "h-[110px]" : "mb-2 block w-full break-inside-avoid", layout === "grid" ? undefined : index % 3 === 0 ? 130 : 95))}
        </div>
      )}
      {open ? (
        <button type="button" aria-label="Yopish" className="fixed inset-0 z-50 grid place-items-center bg-slate-900/75 p-10" onClick={(event) => { event.stopPropagation(); setOpen(null); }}>
          <img src={open} alt="" className="max-h-full max-w-full rounded-2xl object-contain" />
        </button>
      ) : null}
    </div>
  );
}

const reviews = [
  ["Dildora", "/design/face/dildora.jpg", "Sifatli kiyim, yetkazish tez bo'ldi."],
  ["Javohir", "/design/face/javohir.jpg", "O'lchami aynan tushdi, matosi yumshoq."],
  ["Temur", "/design/face/temur.jpg", "Operator hamma savolga javob berdi."],
];

function ReviewsView({ data }: { data: Data }) {
  // Namuna fikrlar haqiqiy saytda ko'rinmaydi.
  if (useShop()) return null;
  return (
    <div className="px-[16px] py-[12px]">
      <Title data={data} />
      <div className="mt-[11px] grid gap-[12px] @[560px]:grid-cols-3">
        {reviews.map(([name, face, text]) => (
          <div key={name} className="rounded-[10px] border border-line/60 bg-white p-[13px]">
            <div className="flex items-center gap-[9px]"><img src={face} alt="" className="size-[32px] rounded-full object-cover" /><div><div className="text-[12px] font-semibold text-ink">{name}</div><div className="flex gap-[1px]">{[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-[11px] fill-[#f7a81b] text-[#f7a81b]" />)}</div></div></div>
            <p className="mt-[9px] text-[11.5px] leading-[1.45] text-body">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FooterView({ data, header, primary, second }: { data: Data; header?: Section; primary: string; second: string }) {
  const columns = readJson<FooterColumn[]>(data.columns, defaultColumns);
  const socials = readJson<SocialItem[]>(data.socials, defaultSocials).filter((item) => item.on);
  const theme = String(data.theme ?? "dark");
  const act = useAct();
  const light = theme === "light";
  const linkIcon = (href: string) => (href.startsWith("tel:") ? Phone : href.startsWith("mailto:") ? Mail : href === "/manzil" ? MapPin : null);
  return (
    <footer className={cn("rounded-[9px] px-[23px] pb-[12px] pt-[16px] text-[11px]", light ? "bg-[#eef2f9] text-body" : "text-white/85")} style={light ? undefined : { background: theme === "brand" ? primary : second && onColor(second) === "#ffffff" ? second : data.color ? String(data.color) : "linear-gradient(115deg,#0a1730,#10284a)" }}>
      <div className="grid gap-[18px] @[560px]:grid-cols-[170px_repeat(var(--cols),minmax(0,1fr))]" style={{ ["--cols" as string]: columns.length }}>
        <div>
          {data.showLogo !== false ? <div className={cn("flex items-center gap-[9px] text-[21px] font-bold tracking-[-0.05em]", light ? "text-ink" : "text-white")}>{header?.data.logoImage && !light ? <span className="grid place-items-center rounded-[7px] bg-white/95 p-[3px]"><SiteMark image={header.data.logoImage} size={21} /></span> : <SiteMark image={header?.data.logoImage} size={27} />} {String(data.logoText || header?.data.logoText || "ModaUZ")}</div> : null}
          <p className="mt-[9px] leading-[1.35]">{String(data.text)}</p>
          <div className="mt-[12px] flex gap-[8px]">
            {socials.map((item) => {
              const Icon = socialIcons[item.id]?.icon ?? Send;
              return <span key={item.id} title={item.label} {...act((live) => live.go(item.url))} className={cn("grid size-[30px] place-items-center rounded-[8px]", light ? "bg-white text-ink" : "bg-white/12 text-white")}><Icon className="size-[16px]" /></span>;
            })}
          </div>
        </div>
        {columns.map((column, index) => (
          <div key={`${column.title}-${index}`} className="pl-[8px]">
            <div className={cn("text-[12.5px] font-bold", light ? "text-ink" : "text-white")}>{column.title}</div>
            <ul className="mt-[8px] space-y-[5px] leading-[1.35]">
              {column.links.map((link, row) => {
                const Icon = linkIcon(link.href);
                return <li key={`${link.href}-${row}`} className="flex gap-[9px]">{Icon ? <Icon className="mt-[1px] size-[13px] shrink-0" /> : null}<span {...act((live) => live.go(link.href, link.label))}>{link.label}</span></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className={cn("mt-[13px] flex flex-wrap items-center justify-between gap-3 border-t pt-[10px]", light ? "border-line" : "border-white/30")}>
        <span>{String(data.copyright)}</span>
        <span className="flex gap-[8px] text-[10.5px] font-bold">
          {String(data.payments || "naqd").split("|").map((name) => <span key={name} className="inline-flex items-center gap-[5px] rounded-full bg-white py-[3px] pl-[4px] pr-[11px] text-[#160E3A]"><PayIcon id={name} size={18} />{name === "naqd" ? "Naqd" : name === "karta" ? "Karta" : name}</span>)}
        </span>
      </div>
    </footer>
  );
}
