"use client";

import Image from "next/image";
import { Heart, Phone, Search, ShoppingBag } from "lucide-react";
import { faqs, features, photos } from "@/lib/data/seed";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import type { Section } from "@/lib/data/types";

const fontFamily: Record<string, string> = {
  Inter: "var(--font-inter), Inter, sans-serif",
  Montserrat: "var(--font-montserrat), Montserrat, sans-serif",
  Playfair: "var(--font-playfair), 'Playfair Display', serif",
  Manrope: "var(--font-manrope), Manrope, sans-serif",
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
        "mx-auto overflow-hidden bg-white text-left shadow-sm",
        device === "phone" ? "w-[390px]" : device === "tablet" ? "w-[760px]" : "w-full",
      )}
      style={{
        fontFamily: fontFamily[style.font],
        color: style.text,
        ["--brand" as string]: style.primary,
      }}
    >
      {visible.map((section) => (
        <div
          key={section.id}
          onClick={(event) => {
            if (!interactive) return;
            event.stopPropagation();
            onSelect?.(section.id);
          }}
          className={cn(
            "relative",
            interactive && "cursor-pointer",
            interactive && currentId === section.id && "outline outline-2 outline-offset-[-2px] outline-primary",
            section.hidden && "opacity-40",
          )}
        >
          {interactive && currentId === section.id ? (
            <span className="absolute -top-3 left-3 z-10 rounded-md bg-primary px-2 py-0.5 text-[11px] font-medium text-white">
              {section.label}
            </span>
          ) : null}
          {section.hidden ? (
            <span className="absolute right-3 top-3 z-10 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-white">Yashirilgan</span>
          ) : null}
          <SectionView section={section} header={header} products={products} primary={style.primary} heroLayout={style.heroLayout} radius={style.radius} heading={style.headingSize} />
        </div>
      ))}
    </div>
  );
}

function SectionView({
  section,
  header,
  products,
  primary,
  heroLayout,
  radius,
  heading,
}: {
  section: Section;
  header?: Section;
  products: ReturnType<typeof useApp>["products"];
  primary: string;
  heroLayout: string;
  radius: number;
  heading: number;
}) {
  const data = section.data;
  if (section.type === "header") {
    const items = String(data.items ?? "").split("|");
    return (
      <div className="flex items-center gap-4 border-b border-line px-5 py-3 text-[13px]">
        <span className="font-bold">{String(data.logoText)}</span>
        <span className="flex gap-3 text-muted">{items.map((item) => <span key={item}>{item}</span>)}</span>
        <span className="ml-auto flex items-center gap-3 text-muted">
          {data.showPhone ? <span className="inline-flex items-center gap-1"><Phone className="size-3.5" />{String(data.phone)}</span> : null}
          <Search className="size-4" />
          {data.showCart ? <ShoppingBag className="size-4" /> : null}
          {data.showLang ? <span className="rounded border border-line px-1.5 py-0.5 text-[11px]">UZ</span> : null}
        </span>
      </div>
    );
  }
  if (section.type === "hero") {
    const full = heroLayout === "full" || heroLayout === "center";
    return (
      <div className={cn("relative grid items-center", full ? "min-h-[280px] grid-cols-1" : "grid-cols-2")}>
        {full ? <Image src={String(data.image)} alt="" fill className="object-cover" sizes="800px" /> : null}
        {full ? <div className="absolute inset-0 bg-[#0b1220]/55" /> : null}
        <div className={cn("relative p-8", full && "text-white")} style={{ maxWidth: full ? 460 : undefined }}>
          <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: full ? "#fff" : primary }}>{String(data.eyebrow)}</div>
          <h2 className="mt-2 font-bold leading-[1.05] tracking-tight" style={{ fontSize: Math.min(heading, 40) }}>{String(data.title)}</h2>
          <p className={cn("mt-2 text-sm", full ? "text-white/80" : "text-body")}>{String(data.text)}</p>
          <span className="mt-4 inline-flex h-10 items-center px-4 text-sm font-semibold text-white" style={{ background: primary, borderRadius: radius }}>{String(data.button)} →</span>
        </div>
        {!full ? (
          <div className="relative min-h-[220px]">
            <Image src={String(data.image || photos.woman)} alt="" fill className="object-cover" sizes="400px" />
          </div>
        ) : null}
      </div>
    );
  }
  if (section.type === "categories") {
    const cats = [
      ["Ayollar kiyimi", photos.dress],
      ["Erkaklar kiyimi", photos.man],
      ["Poyabzal", photos.hoodie],
      ["Aksessuar", photos.sunglasses],
      ["Ko'zoynak", photos.sunglasses],
      ["Sumkalar", photos.bag],
    ];
    return (
      <div className="grid grid-cols-6 gap-3 px-5 py-5">
        {cats.map(([name, image]) => (
          <div key={name} className="text-center">
            <div className="relative mx-auto aspect-square w-[72px] overflow-hidden rounded-full bg-slate-100">
              <Image src={image} alt="" fill className="object-cover" sizes="120px" />
            </div>
            <div className="mt-1 text-[12px]">{name}</div>
          </div>
        ))}
      </div>
    );
  }
  if (section.type === "products") {
    return (
      <div className="px-5 py-6">
        <div className="mb-3 flex items-end justify-between">
          <h3 className="text-xl font-bold">{String(data.title)}</h3>
          {data.showCatalog ? <span className="text-sm" style={{ color: primary }}>Barchasini ko&apos;rish →</span> : null}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {products.slice(0, Number(data.count) || 4).map((product) => (
            <div key={product.id} className="overflow-hidden rounded-xl border border-line">
              <div className="relative aspect-[4/5] bg-slate-100">
                <Image src={product.image} alt="" fill className="object-cover" sizes="160px" />
                {product.salePrice ? <span className="absolute left-2 top-2 rounded-full bg-red-500 px-2 text-[10px] text-white">−15%</span> : null}
                <Heart className="absolute right-2 top-2 size-4 text-white" />
              </div>
              <div className="p-2 text-[13px]">
                <div className="truncate">{product.name}</div>
                {data.showPrice !== false ? <div className="font-semibold">{som(product.salePrice ?? product.price)}</div> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (section.type === "features") {
    return (
      <div className="grid grid-cols-4 gap-3 px-5 py-6">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-line p-3 text-center">
            <div className="text-sm font-semibold">{feature.title}</div>
            <div className="text-[12px] text-muted">{feature.text}</div>
          </div>
        ))}
      </div>
    );
  }
  if (section.type === "promo") {
    return (
      <div className="mx-5 my-4 flex items-center justify-between rounded-2xl bg-[#0b1220] px-6 py-6 text-white">
        <div>
          <div className="text-xl font-bold">{String(data.title)}</div>
          <p className="text-sm text-white/70">{String(data.text)}</p>
        </div>
        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">{String(data.button)}</span>
      </div>
    );
  }
  if (section.type === "about") {
    return (
      <div className="grid grid-cols-2 items-center gap-6 px-5 py-6">
        <div className="relative h-48 overflow-hidden rounded-xl">
          <Image src={photos.rack} alt="" fill className="object-cover" sizes="320px" />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase" style={{ color: primary }}>{String(data.eyebrow)}</div>
          <h3 className="mt-1 text-xl font-bold">{String(data.title)}</h3>
          <p className="mt-2 text-sm text-body">{String(data.text)}</p>
        </div>
      </div>
    );
  }
  if (section.type === "faq") {
    return (
      <div className="px-5 py-6">
        <h3 className="mb-3 text-xl font-bold">{String(data.title)}</h3>
        {faqs.slice(0, 4).map((item, index) => (
          <div key={item.q} className="border-b border-line py-2 text-sm">
            <div className="font-medium">{item.q}</div>
            {index === 1 ? <p className="mt-1 text-muted">{item.a}</p> : null}
          </div>
        ))}
      </div>
    );
  }
  if (section.type === "contact") {
    return (
      <div className="grid grid-cols-2 gap-4 px-5 py-6">
        <div className="space-y-1 text-sm">
          <div>{String(data.phone)}</div>
          <div>{String(data.telegram)}</div>
          <div>{String(data.address)}</div>
          <div className="text-muted">{String(data.hours)}</div>
        </div>
        <div className="flex h-36 items-center justify-center rounded-xl bg-[#e8eef8] text-xs text-muted">Xarita · Toshkent</div>
      </div>
    );
  }
  if (section.type === "gallery") {
    return (
      <div className="grid grid-cols-4 gap-2 px-5 py-5">
        {[photos.rack, photos.woman, photos.dress, photos.bag].map((image) => (
          <div key={image} className="relative h-24 overflow-hidden rounded-lg">
            <Image src={image} alt="" fill className="object-cover" sizes="140px" />
          </div>
        ))}
      </div>
    );
  }
  if (section.type === "testimonials") {
    return (
      <div className="px-5 py-6">
        <h3 className="mb-3 font-bold">{String(data.title)}</h3>
        <div className="rounded-xl border border-line p-4 text-sm text-body">“Sifatli kiyim, yetkazish tez bo‘ldi.” — Aziza</div>
      </div>
    );
  }
  if (section.type === "footer") {
    return (
      <footer className="bg-[#0b1220] px-6 py-8 text-sm text-white/80">
        <div className="font-semibold text-white">{String(header?.data.logoText ?? "ModaUZ")}</div>
        <p className="mt-1 max-w-sm">{String(data.text)}</p>
        <div className="mt-4 text-xs text-white/50">{String(data.copyright)}</div>
      </footer>
    );
  }
  return null;
}
