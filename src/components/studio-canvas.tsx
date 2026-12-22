"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  ChevronDown,
  Copy,
  CreditCard,
  GripVertical,
  Headphones,
  Heart,
  Link2,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  Truck,
} from "lucide-react";
import { useInCabinet } from "./cabinet";
import { ClassicRail, EditorTop, type EditorDevice } from "./editor-shell";
import { BagIcon } from "./icons";
import { FitWidth } from "./design-site";
import { Storefront } from "./storefront";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import type { SiteStyle } from "@/lib/data/types";

/** Copy of the opening block in the classic editor. Lives on the hero section so edits are kept. */
export function useOpening() {
  const { own, sections, patchSection } = useApp();
  const data = sections.find((section) => section.id === "hero")?.data ?? {};
  // Haqiqiy saytda bu panel saytning o'z sarlavhasini o'zgartiradi, namunada alohida maydonlarni.
  const real: Record<string, string> = { openKicker: "eyebrow", openTitle: "title", openText: "text", openButton: "button", openLink: "buttonLink", openImage: "image", openImageName: "imageName" };
  const keyOf = (key: string) => (own ? real[key] ?? key : key);
  const read = (key: string, fallback: string) => String(data[keyOf(key)] ?? (own ? "" : fallback));
  return {
    kicker: read("openKicker", "Yangi kolleksiya"),
    title: read("openTitle", "Zamonaviy\nkiyimlar to'plami"),
    text: read("openText", "Ayollar va erkaklar uchun sifatli, zamonaviy va qulay kiyimlar bir joyda."),
    button: read("openButton", "Katalogni ko'rish"),
    link: read("openLink", "/katalog"),
    image: read("openImage", ""),
    imageName: read("openImageName", "hero-moda.jpg"),
    right: data.openRight !== false,
    bold: data.openBold !== false,
    italic: data.openItalic === true,
    underline: data.openUnderline === true,
    set: (patch: Record<string, string | boolean>) => patchSection("hero", Object.fromEntries(Object.entries(patch).map(([key, value]) => [keyOf(key), value]))),
  };
}

export function ClassicFrame({
  children,
  device,
  onDevice,
  onSave,
  dim,
  active,
  help,
}: {
  children: React.ReactNode;
  device?: EditorDevice;
  onDevice?: (next: EditorDevice) => void;
  onSave?: () => void;
  dim?: React.ReactNode;
  active?: string;
  help?: boolean;
}) {
  const { undo, redo } = useApp();
  const cabinet = useInCabinet();
  if (cabinet) {
    return (
      <div className="relative flex h-screen flex-col overflow-hidden bg-[#f1f6ff] pt-[8px]">
        <div className="min-h-0 min-w-0 flex-1 overflow-hidden">{children}</div>
        {dim}
      </div>
    );
  }
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#f1f6ff]">
      <EditorTop
        variant="classic"
        help={help}
        device={device}
        onDevice={onDevice}
        onSave={onSave}
        onUndo={undo}
        onRedo={redo}
      />
      <div className="flex min-h-0 flex-1">
        <ClassicRail active={active} />
        <div className="min-w-0 flex-1 overflow-hidden">{children}</div>
      </div>
      {dim}
    </div>
  );
}

const fonts: Record<SiteStyle["font"], string> = {
  Inter: "var(--font-inter), Inter, sans-serif",
  Montserrat: "var(--font-montserrat), Montserrat, sans-serif",
  Playfair: "var(--font-playfair), 'Playfair Display', serif",
  Manrope: "var(--font-manrope), Manrope, sans-serif",
};

const perks = [
  { icon: Truck, title: "Tez yetkazib berish", text: "Butun O'zbekiston bo'ylab" },
  { icon: BadgeCheck, title: "Sifat kafolati", text: "Original mahsulotlar" },
  { icon: CreditCard, title: "Qulay to'lov", text: "Click, Payme, Uzum" },
  { icon: Headphones, title: "Mijozlar bilan aloqa", text: "Har doim yordamdamiz" },
];

const collections = [
  ["Ayollar to'plami", "/design/set/m1.jpg"],
  ["Xudilar", "/design/set/m2.jpg"],
  ["Bosh kiyimlar", "/design/set/m3.jpg"],
  ["Erkaklar to'plami", "/design/set/m4.jpg"],
];

function Handles({ small }: { small?: boolean }) {
  return (
    <>
      {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map((place) => (
        <span key={place} className={cn("absolute z-20 rounded-full border-[1.5px] border-primary bg-white", small ? "size-[9px]" : "size-[10px]", place)} />
      ))}
    </>
  );
}

/** The ModaUZ page as the classic editor shows it. `tone` navy follows the site style, light is the neutral look. */
export function ModaCanvas(props: Parameters<typeof SampleCanvas>[0]) {
  const { own, sections, style, products } = useApp();
  if (!own) return <SampleCanvas {...props} />;
  return (
    <div className="mx-auto bg-white" style={{ maxWidth: props.device === "mobile" ? 390 : props.device === "tablet" ? 640 : undefined }}>
      {style.design && (props.device ?? "desktop") === "desktop" ? <FitWidth width={1280}><Storefront site={{ sections, style, products }} /></FitWidth> : <Storefront site={{ sections, style, products }} />}
      {props.onAdd ? <button type="button" onClick={props.onAdd} className="mx-auto my-4 flex h-[40px] items-center gap-2 rounded-[10px] border border-dashed border-primary px-5 text-[14px] font-medium text-primary">+ Bo&apos;lim qo&apos;shish</button> : null}
    </div>
  );
}

function SampleCanvas({
  tone = "light",
  size = "lg",
  editing = false,
  device = "desktop",
  onAdd,
}: {
  tone?: "light" | "navy";
  size?: "lg" | "md" | "sm";
  editing?: boolean;
  device?: EditorDevice;
  onAdd?: () => void;
}) {
  const { style, sections, toast } = useApp();
  const siteName = String(sections.find((section) => section.id === "header")?.data.logoText || "ModaUZ");
  const open = useOpening();
  const [liked, setLiked] = useState<number[]>([]);
  const navy = tone === "navy" || style.paletteId !== "kok";
  const phone = device === "mobile";
  const factor = phone ? 0.58 : device === "tablet" ? 0.7 : { lg: 0.83, md: 0.79, sm: 0.63 }[size];
  const gap = { compact: 0.7, normal: 1, wide: 1.35 }[style.density];
  const radius = style.buttonStyle === "pill" ? 999 : style.radius * 0.6;
  const accent = navy ? style.primary : "#171a20";
  const image = open.image || (navy ? "/design/couple-blue.jpg" : "/design/couple.jpg");
  const solid = style.buttonStyle !== "outline";

  const title = (
    <h1
      className="whitespace-pre-line leading-[1.08] tracking-[-0.045em] text-ink"
      style={{
        fontFamily: fonts[style.font],
        fontSize: style.headingSize * factor,
        fontWeight: open.bold ? 800 : 500,
        fontStyle: open.italic ? "italic" : undefined,
        textDecoration: open.underline ? "underline" : undefined,
      }}
    >
      {open.title}
    </h1>
  );

  return (
    <div
      className={cn("mx-auto min-h-full bg-white", size === "lg" ? "rounded-t-[12px]" : "rounded-t-[10px]")}
      style={{ maxWidth: phone ? 340 : device === "tablet" ? 600 : undefined, fontFamily: fonts[style.font] }}
    >
      <div
        className={cn("flex items-center justify-between rounded-t-[inherit]", size === "lg" ? "h-[80px] px-[28px]" : size === "md" ? "h-[62px] px-[22px]" : "h-[58px] px-[17px]", phone && "h-[56px] px-4")}
        style={navy ? { background: `linear-gradient(90deg, #031238, ${style.secondary === "#0F172A" ? "#08204f" : style.secondary})`, color: "white" } : undefined}
      >
        <span className={cn("flex items-center gap-2 font-bold tracking-[-0.045em]", size === "lg" ? "text-[21px]" : size === "md" ? "text-[19px]" : "text-[16px]", !navy && "text-ink")}>
          <BagIcon className={size === "lg" ? "size-[25px]" : "size-[21px]"} strokeWidth={1.8} /> {siteName}
        </span>
        {phone ? null : (
          <nav className={cn("flex font-medium tracking-[-0.03em]", size === "lg" ? "gap-[33px] text-[12.5px]" : size === "md" ? "gap-[19px] text-[11.5px]" : "gap-[15px] text-[10px]", !navy && "text-ink")}>
            {["Bosh sahifa", "Katalog", "Aksiyalar", "Biz haqimizda", "Aloqa"].map((item) => <span key={item}>{item}</span>)}
          </nav>
        )}
        <span className={cn("flex items-center", size === "sm" ? "gap-[10px]" : "gap-[15px]", !navy && "text-ink")}>
          {phone ? null : <Search className={size === "sm" ? "size-4" : "size-[18px]"} />}
          {phone ? null : <Heart className={size === "sm" ? "size-4" : "size-[18px]"} />}
          <span className="relative"><ShoppingCart className={size === "sm" ? "size-4" : "size-[19px]"} /><span className="absolute -right-[7px] -top-[7px] grid size-[14px] place-items-center rounded-full bg-primary text-[9px] font-semibold text-white">2</span></span>
        </span>
      </div>

      <div className={cn("relative", editing && "outline outline-[1.5px] outline-primary")}>
        {editing ? (
          <>
            <Handles />
            <span className="absolute left-[3px] top-0 z-20 inline-flex h-[28px] -translate-y-[12px] items-center gap-2.5 rounded-[6px] bg-primary px-3 text-[12.5px] font-medium tracking-[-0.02em] text-white">
              <GripVertical className="size-4" /> Bosh qism (Hero)
            </span>
          </>
        ) : null}
        <div
          className={cn("relative overflow-hidden", phone ? "min-h-[430px]" : size === "lg" ? "h-[349px]" : size === "md" ? "h-[352px]" : "h-[328px]")}
          style={{ background: navy ? "linear-gradient(115deg,#ffffff 0%,#e9f1ff 45%,#dbe8ff 100%)" : "linear-gradient(100deg,#edebea,#f3efee)" }}
        >
          <img
            src={image}
            alt=""
            className={cn("absolute bottom-0 object-cover object-top", phone ? "h-[56%] w-full" : "h-full", !phone && (open.right ? "right-0" : "left-0"))}
            style={phone ? undefined : { width: size === "lg" ? "55%" : size === "md" ? "52%" : "56%", maskImage: `linear-gradient(to ${open.right ? "right" : "left"}, transparent 0, black 7%)`, WebkitMaskImage: `linear-gradient(to ${open.right ? "right" : "left"}, transparent 0, black 7%)` }}
          />
          <div
            className={cn(
              "absolute z-10 flex flex-col items-start",
              phone ? "inset-x-5 top-6" : open.right ? (size === "lg" ? "left-[37px]" : size === "md" ? "left-[25px]" : "left-[17px]") : "right-[24px] w-[46%]",
              phone ? "" : editing ? "top-[33px]" : size === "md" ? "top-[53px]" : "top-[56px]",
            )}
          >
            {editing ? (
              <div className="mb-[24px] flex h-[38px] items-center rounded-[8px] bg-white text-ink shadow-[0_6px_20px_rgba(20,40,90,.16)]">
                <span className="flex h-full items-center gap-1.5 border-r border-line/70 px-3 text-[12.5px] font-medium">Matn <ChevronDown className="size-3.5" /></span>
                {([
                  ["bold", "B", "font-bold"],
                  ["italic", "I", "italic font-serif"],
                  ["underline", "U", "underline"],
                ] as const).map(([key, label, look]) => (
                  <button key={key} type="button" aria-pressed={open[key]} onClick={() => open.set({ [`open${key[0].toUpperCase()}${key.slice(1)}`]: !open[key] })} className={cn("mx-[2px] grid size-[31px] place-items-center rounded-[6px] text-[15px]", look, open[key] && "bg-[#dbe8ff] text-primary")}>{label}</button>
                ))}
                <span className="grid h-full w-[44px] place-items-center border-l border-line/70"><Link2 className="size-4" /></span>
                <span className="grid h-full w-[44px] place-items-center border-l border-line/70"><span className="size-[17px] rounded-full bg-primary" /></span>
                <span className="grid h-full w-[42px] place-items-center border-l border-line/70"><MoreHorizontal className="size-4" /></span>
              </div>
            ) : (
              <div className="mb-[15px] flex items-center gap-2 text-[14px] font-medium tracking-[-0.03em]" style={{ color: accent, fontSize: size === "sm" ? 12 : undefined }}>
                <span className="h-[1.5px] w-6" style={{ background: accent }} /> {open.kicker}
              </div>
            )}
            {editing ? (
              <div className="relative -ml-[8px] border border-primary bg-[#d5e4fb]/80 px-[7px] py-[3px] pr-[16px]">
                <Handles small />
                {title}
              </div>
            ) : title}
            <p
              className={cn("max-w-[290px] leading-[1.45] tracking-[-0.02em] text-[#3c4664]", editing ? "mt-[10px]" : "mt-[13px]")}
              style={{ fontSize: style.bodySize * (size === "sm" ? 0.72 : 0.84), maxWidth: size === "sm" ? 210 : size === "md" ? 238 : 272 }}
            >
              {open.text}
            </p>
            <div className={cn("flex flex-wrap items-center gap-[13px]", size === "sm" ? "mt-[19px]" : editing ? "mt-[24px]" : "mt-[25px]")}>
              <span
                className={cn("inline-flex items-center gap-1.5 whitespace-nowrap border font-medium tracking-[-0.03em]", size === "sm" ? "h-[32px] px-4 text-[11px]" : "h-[35px] px-[17px] text-[12.5px]")}
                style={{ borderRadius: radius, borderColor: accent, background: solid ? accent : "white", color: solid ? "white" : accent }}
              >
                {open.button} <ArrowRight className="size-3.5" />
              </span>
              <span
                className={cn("inline-flex items-center gap-1.5 whitespace-nowrap border bg-white font-medium tracking-[-0.03em] text-ink", size === "sm" ? "h-[31px] px-3 text-[10.5px]" : "h-[34px] px-[15px] text-[12px]")}
                style={{ borderRadius: radius, borderColor: navy ? accent : "#dfe3ea" }}
              >
                <Play className="size-3.5" style={{ color: navy ? accent : undefined }} /> Yangi kolleksiya
              </span>
            </div>
          </div>
        </div>
        {editing ? (
          <>
            <div className="absolute bottom-0 left-1/2 z-20 flex h-[34px] -translate-x-1/2 translate-y-[5px] items-center rounded-[7px] bg-white px-1 text-ink shadow-[0_6px_20px_rgba(20,40,90,.18)]">
              <button type="button" aria-label="Yuqoriga" onClick={() => toast("info", "Bo'lim yuqoriga ko'chirildi")} className="grid size-[30px] place-items-center"><ArrowUp className="size-4" /></button>
              <button type="button" aria-label="Pastga" onClick={() => toast("info", "Bo'lim pastga ko'chirildi")} className="grid size-[30px] place-items-center"><ArrowDown className="size-4" /></button>
              <button type="button" aria-label="Nusxa" onClick={() => toast("success", "Bo'lim nusxalandi")} className="ml-1 grid size-[32px] place-items-center border-l border-line"><Copy className="size-4" /></button>
              <button type="button" aria-label="O'chirish" onClick={() => toast("error", "Bosh qism majburiy bo'lim, uni o'chirib bo'lmaydi")} className="grid size-[32px] place-items-center border-l border-line text-[#e11d2e]"><Trash2 className="size-4" /></button>
            </div>
            <button type="button" aria-label="Bo'lim qo'shish" onClick={onAdd} className="absolute -bottom-[40px] left-1/2 z-20 grid size-[25px] -translate-x-1/2 place-items-center rounded-full bg-primary text-white"><Plus className="size-4" /></button>
          </>
        ) : null}
      </div>

      <div className={cn(size === "lg" ? "px-[17px]" : "px-[7px]")} style={{ paddingTop: (editing ? 59 : size === "sm" ? 30 : 27) * gap }}>
        <div className={cn("grid rounded-[9px]", phone || device === "tablet" ? "grid-cols-2 gap-y-3 py-3" : "grid-cols-4", size === "sm" ? "py-[14px]" : "py-[14px]")} style={{ background: navy ? "#f0f5ff" : "#f6f7f9" }}>
          {perks.map((perk, index) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className={cn("flex items-center", size === "lg" ? "gap-[13px] pl-[22px]" : size === "md" ? "gap-[11px] pl-[13px]" : "gap-[7px] pl-[9px]", index > 0 && "border-l border-line/60")}>
                <Icon className={cn("shrink-0", size === "sm" ? "size-[21px]" : "size-[27px]")} strokeWidth={1.4} style={{ color: navy ? accent : "#2a3350" }} />
                <span className="min-w-0 leading-[1.35] tracking-[-0.04em]">
                  <span className={cn("block truncate font-semibold text-ink", size === "lg" ? "text-[11.5px]" : size === "md" ? "text-[10.5px]" : "text-[8.6px]")}>{perk.title}</span>
                  <span className={cn("block truncate text-[#4b5675]", size === "lg" ? "text-[10px]" : size === "md" ? "text-[9px]" : "text-[7.6px]")}>{perk.text}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={cn("pb-10", size === "lg" ? "px-[17px]" : size === "md" ? "px-[18px]" : "px-[13px]")} style={{ paddingTop: (size === "lg" ? 38 : 44) * gap }}>
        <div className="text-center">
          <div className={cn("font-semibold tracking-[0.17em]", size === "sm" ? "text-[9.5px]" : "text-[11px]")} style={{ color: style.primary }}>YANGI KOLLEKSIYA</div>
          <div className="mt-[6px] font-bold tracking-[-0.045em] text-ink" style={{ fontSize: style.headingSize * factor * (phone ? 0.8 : 0.69) }}>Eng ommabop to&apos;plamlar</div>
        </div>
        <div className={cn("grid", phone || device === "tablet" ? "grid-cols-2" : "grid-cols-4", size === "lg" ? "mt-[25px] gap-[16px]" : "mt-[36px] gap-[12px]")}>
          {collections.map(([name, src], index) => (
            <div key={name}>
              <div className="relative overflow-hidden rounded-[9px] bg-[#f0f1f4]">
                <img src={src} alt="" className="aspect-[149/104] w-full object-cover" />
                <button type="button" aria-label="Yoqtirish" onClick={() => setLiked((list) => (list.includes(index) ? list.filter((item) => item !== index) : [...list, index]))} className="absolute right-[10px] top-[9px] text-ink">
                  <Heart className={cn("size-[17px]", liked.includes(index) && "fill-[#e11d2e] text-[#e11d2e]")} />
                </button>
              </div>
              <div className="mt-2 text-[12px] font-semibold tracking-[-0.03em] text-ink">{name}</div>
              <div className="text-[11px] text-muted">Katalogni ko&apos;rish</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-[12px] border border-line/60 bg-white shadow-[0_3px_16px_rgba(20,50,120,.05)]", className)}>{children}</section>;
}

export const field = "w-full rounded-[8px] border border-[#cfd9ea] bg-white px-3 text-[13.5px] tracking-[-0.025em] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";

export function PrimaryLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[9px] bg-primary font-medium tracking-[-0.02em] text-white", className)}>{children}</Link>;
}
