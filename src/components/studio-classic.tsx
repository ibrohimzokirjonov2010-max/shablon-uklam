"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Crop,
  Home,
  Image as ImageIcon,
  Info,
  Layers,
  Link2,
  MapPin,
  MessageSquareText,
  Paintbrush,
  PanelTop,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import { ClassicFrame, field, ModaCanvas, useOpening } from "./studio-canvas";
import type { EditorDevice } from "./editor-shell";
import { Switch } from "./ui";
import { useApp } from "@/lib/data/store";
import { palettes } from "@/lib/data/seed";
import { cn } from "@/lib/cn";
import type { SectionType, SiteStyle } from "@/lib/data/types";

/* ------------------------------------------------------------------ 12–15 */

export function ClassicEditor({ view }: { view: "kontent" | "shrift" | "ranglar" | "bolim" }) {
  const router = useRouter();
  const { toast } = useApp();
  const styled = view === "shrift" || view === "ranglar";
  const [tab, setTab] = useState<"content" | "style">(styled ? "style" : "content");
  const [device, setDevice] = useState<EditorDevice>("desktop");
  const [adding, setAdding] = useState(view === "bolim");
  return (
    <ClassicFrame
      device={device}
      onDevice={setDevice}
      onSave={() => toast("success", "O'zgarishlar saqlandi")}
      dim={adding ? <AddSection onClose={() => (view === "bolim" ? router.push("/studio/kontent") : setAdding(false))} /> : null}
    >
      <div className="flex h-full flex-col gap-3 overflow-auto lg:flex-row lg:overflow-hidden">
        <main className={cn("panel-scroll min-w-0 flex-1 lg:overflow-auto", styled ? "p-3 pt-[22px] lg:pl-[6px] lg:pr-0" : "p-3 pt-[18px] lg:pl-[13px] lg:pr-[3px]")}>
          <ModaCanvas tone={styled ? "navy" : "light"} size={styled ? "md" : "lg"} editing={!styled} device={device} onAdd={() => setAdding(true)} />
        </main>
        <aside className={cn("panel-scroll shrink-0 overflow-auto bg-white shadow-[0_3px_16px_rgba(20,50,120,.06)]", styled ? "rounded-b-[12px] lg:mb-[14px] lg:w-[456px]" : "rounded-[12px] lg:mb-[11px] lg:mr-[6px] lg:mt-[9px] lg:w-[316px]")}>
          <div className={cn("flex gap-2", styled ? "px-[16px] pt-[11px]" : "p-[6px]")}>
            {([
              ["content", "Kontent", PanelTop],
              ["style", "Uslub", Paintbrush],
            ] as const).map(([id, label, Icon]) => (
              <button key={id} type="button" onClick={() => setTab(id)} className={cn("flex h-[40px] flex-1 items-center justify-center gap-2.5 rounded-[8px] text-[14px] font-medium tracking-[-0.02em]", tab === id ? "border-b-2 border-primary bg-[#dfeaff] text-primary" : "text-ink")}>
                <Icon className="size-5" strokeWidth={1.7} /> {label}
              </button>
            ))}
          </div>
          {tab === "content" ? <ContentFields /> : <StyleFields start={view === "ranglar" ? "Ranglar" : "Shriftlar"} wide={styled} />}
        </aside>
      </div>
    </ClassicFrame>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-[5px] block text-[12px] font-medium tracking-[-0.03em] text-ink">{label}</span>
      {children}
    </label>
  );
}

function ContentFields() {
  const open = useOpening();
  const { own } = useApp();
  return (
    <div className="space-y-[11px] px-[18px] pb-5 pt-[13px]">
      {own ? <div className="flex items-center justify-between rounded-[9px] bg-[#f1f6ff] px-3 py-2 text-[12.5px]"><b className="font-semibold text-ink">Bosh banner</b><Link href="/studio" className="font-medium text-primary">Boshqa bo&apos;limlar →</Link></div> : null}
      <Row label="Kichik sarlavha"><input value={open.kicker} onChange={(event) => open.set({ openKicker: event.target.value })} className={cn(field, "h-[33px]")} /></Row>
      <Row label="Sarlavha"><textarea rows={3} value={open.title} onChange={(event) => open.set({ openTitle: event.target.value })} className={cn(field, "block h-[69px] py-2 leading-[1.35]")} /></Row>
      <Row label="Matn"><textarea rows={3} value={open.text} onChange={(event) => open.set({ openText: event.target.value })} className={cn(field, "block h-[64px] py-2 leading-[1.3]")} /></Row>
      <Row label="Tugma matni"><input value={open.button} onChange={(event) => open.set({ openButton: event.target.value })} className={cn(field, "h-[32px]")} /></Row>
      <Row label="Tugma havolasi">
        <span className="relative block">
          <Link2 className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input value={open.link} onChange={(event) => open.set({ openLink: event.target.value })} className={cn(field, "h-[33px] pl-9")} />
        </span>
      </Row>
      <div>
        <div className="mb-[5px] text-[12px] font-medium tracking-[-0.03em] text-ink">Rasm</div>
        <div className="rounded-[9px] border border-line p-[7px]">
          <div className="flex items-center gap-[11px]">
            <img src={open.image || "/design/couple.jpg"} alt="" className="h-[51px] w-[98px] rounded-[6px] object-cover object-[50%_18%]" />
            <span className="min-w-0 text-[12px] leading-[1.35] tracking-[-0.03em] text-ink">
              <span className="block truncate">{open.imageName}</span>
              {own ? null : <span className="text-muted">1.2 MB • 1920 × 1080</span>}
            </span>
          </div>
          <div className={cn("mt-[8px] grid gap-[9px]", !own && "grid-cols-[1.2fr_1fr]")}>
            <Link href="/studio/rasmlar" className="flex h-[32px] items-center justify-center gap-2 rounded-[7px] border border-line text-[12px] font-medium tracking-[-0.03em] text-ink hover:border-primary/40"><ImageIcon className="size-4" /> Almashtirish</Link>
            {own ? null : <Link href="/studio/rasmlar" className="flex h-[32px] items-center justify-center gap-2 rounded-[7px] border border-line text-[12px] font-medium tracking-[-0.03em] text-ink hover:border-primary/40"><Crop className="size-4" /> Kesish</Link>}
          </div>
        </div>
      </div>
      <div className="flex items-start gap-3 pt-[7px]">
        <div className="flex-1 tracking-[-0.03em]">
          <div className="text-[12.5px] font-semibold text-ink">Rasm o&apos;ng tomonda</div>
          <div className="mt-[3px] text-[12px] leading-[1.35] text-muted">Rasmni sarlavha va matnning o&apos;ng tomonida ko&apos;rsatish.</div>
        </div>
        <Switch checked={open.right} onChange={(next) => open.set({ openRight: next })} />
      </div>
    </div>
  );
}

const styleTabs = ["Umumiy", "Ranglar", "Shriftlar", "Oraliqlar", "Chegaralar"] as const;

function StyleFields({ start, wide }: { start: (typeof styleTabs)[number]; wide: boolean }) {
  const [tab, setTab] = useState<(typeof styleTabs)[number]>(start);
  return (
    <div className={cn("pb-5", wide ? "px-[20px] pt-[14px]" : "px-[12px] pt-[8px]")}>
      <div className={cn("mb-[18px] flex justify-between rounded-[9px] border border-line/60", !wide && "flex-wrap")}>
        {styleTabs.map((item) => (
          <button key={item} type="button" onClick={() => setTab(item)} className={cn("h-[29px] rounded-[8px] px-[18px] text-[12.5px] font-medium tracking-[-0.03em]", !wide && "px-2.5 text-[11.5px]", tab === item ? "bg-[#dfeaff] text-primary" : "text-ink")}>{item}</button>
        ))}
      </div>
      {tab === "Umumiy" ? <><Palettes /><Divider /><Buttons /><Divider /><Spacing /></> : null}
      {tab === "Ranglar" ? <Palettes detailed /> : null}
      {tab === "Shriftlar" ? <><Fonts /><Divider /><Buttons /><Divider /><Spacing /></> : null}
      {tab === "Oraliqlar" ? <Spacing /> : null}
      {tab === "Chegaralar" ? <Buttons /> : null}
    </div>
  );
}

const Divider = () => <div className="my-[15px] h-px bg-line/70" />;

function Head({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="mb-[12px] flex items-center gap-[13px]">
      <span className="grid w-[28px] shrink-0 place-items-center text-primary">{icon}</span>
      <div className="tracking-[-0.035em]">
        <div className="text-[16px] font-bold leading-tight text-ink">{title}</div>
        <div className="text-[12px] leading-tight text-muted">{text}</div>
      </div>
    </div>
  );
}

const pairs: { id: SiteStyle["font"]; name: string; head: string; body: string; css: string }[] = [
  { id: "Inter", name: "Inter", head: "Inter", body: "Inter", css: "var(--font-inter)" },
  { id: "Montserrat", name: "Montserrat + Inter", head: "Montserrat", body: "Inter", css: "var(--font-montserrat)" },
  { id: "Playfair", name: "Playfair + Inter", head: "Playfair Display", body: "Inter", css: "var(--font-playfair)" },
  { id: "Manrope", name: "Manrope", head: "Manrope", body: "Manrope", css: "var(--font-manrope)" },
];

const Tick = () => <span className="absolute -right-px -top-px m-[5px] grid size-[17px] place-items-center rounded-full bg-primary text-white"><Check className="size-3" strokeWidth={3} /></span>;

export function RangeRow({ label, value, min, max, unit = "px", onChange }: { label: string; value: number; min: number; max: number; unit?: string; onChange: (next: number) => void }) {
  const done = ((value - min) / (max - min)) * 100;
  return (
    <label className="grid grid-cols-[118px_1fr_52px] items-center gap-[10px] text-[12.5px] tracking-[-0.03em] text-ink">
      {label}
      <input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="range-blue" style={{ backgroundSize: `${done}% 100%` }} />
      <span className="grid h-[24px] place-items-center rounded-[7px] bg-[#eef4ff] text-[12px]">{value} {unit}</span>
    </label>
  );
}

function Fonts() {
  const { style, patchStyle } = useApp();
  return (
    <>
      <Head icon={<span className="text-[23px] font-bold tracking-tight">Tt</span>} title="Shriftlar" text="Saytingizdagi matnlar uchun shrift juftligini tanlang." />
      <div className="grid grid-cols-2 gap-[9px]">
        {pairs.map((pair) => (
          <button key={pair.id} type="button" onClick={() => patchStyle({ font: pair.id })} className={cn("relative flex h-[68px] items-center gap-[15px] rounded-[9px] border pl-[16px] text-left", style.font === pair.id ? "border-[1.5px] border-primary bg-[#f7faff]" : "border-line")}>
            <span className={cn("w-[46px] text-[33px] font-semibold leading-none tracking-[-0.06em] text-ink", pair.id === "Playfair" && "italic")} style={{ fontFamily: pair.css }}>Aa</span>
            <span className="min-w-0 text-[10.5px] leading-[1.45] tracking-[-0.03em] text-body">
              <span className="block truncate text-[13px] font-semibold text-ink">{pair.name}</span>
              <span className="block truncate">Sarlavha: {pair.head}</span>
              <span className="block truncate">Matn: {pair.body}</span>
            </span>
            {style.font === pair.id ? <Tick /> : null}
          </button>
        ))}
      </div>
      <div className="mt-[16px] space-y-[10px]">
        <RangeRow label="Sarlavha o'lchami" value={style.headingSize} min={24} max={69} onChange={(headingSize) => patchStyle({ headingSize })} />
        <RangeRow label="Matn o'lchami" value={style.bodySize} min={12} max={24} onChange={(bodySize) => patchStyle({ bodySize })} />
      </div>
    </>
  );
}

function Buttons() {
  const { style, patchStyle } = useApp();
  return (
    <>
      <Head icon={<PanelTop className="size-[26px]" strokeWidth={1.7} />} title="Tugmalar" text="Saytdagi barcha tugmalar ko'rinishini sozlang." />
      <div className="grid grid-cols-3 gap-[8px]">
        {([
          ["solid", "To'liq", "(Fonli tugma)"],
          ["outline", "Chiziqli", "(Fon shaffof)"],
          ["pill", "Yumaloq", "(Pill uslub)"],
        ] as const).map(([id, name, hint]) => (
          <button key={id} type="button" onClick={() => patchStyle({ buttonStyle: id })} className={cn("relative flex h-[94px] flex-col items-center rounded-[9px] border pt-[14px] text-[12.5px] font-medium leading-[1.25] tracking-[-0.03em] text-ink", style.buttonStyle === id ? "border-[1.5px] border-primary bg-[#f4f8ff]" : "border-line")}>
            <span className={cn("mb-[6px] grid h-[31px] w-[88px] place-items-center border-[1.5px] border-primary text-[13px]", id === "solid" ? "rounded-[7px] bg-primary text-white" : id === "pill" ? "rounded-full text-primary" : "rounded-[7px] text-primary")}>Tugma</span>
            {name}
            <span className="font-normal text-body">{hint}</span>
            {style.buttonStyle === id ? <Tick /> : null}
          </button>
        ))}
      </div>
      <div className="mt-[18px]"><RangeRow label="Burchak yumaloqligi" value={style.radius} min={0} max={31} onChange={(radius) => patchStyle({ radius })} /></div>
    </>
  );
}

function Spacing() {
  const { style, patchStyle } = useApp();
  return (
    <>
      <Head icon={<Layers className="size-[27px]" strokeWidth={1.7} />} title="Oraliqlar" text="Bo'limlar va elementlar orasidagi masofani sozlang." />
      <div className="grid grid-cols-3 rounded-[9px] border border-line">
        {([["compact", "Ixcham"], ["normal", "Oddiy"], ["wide", "Keng"]] as const).map(([id, name]) => (
          <button key={id} type="button" onClick={() => patchStyle({ density: id })} className={cn("h-[39px] rounded-[8px] text-[14px] font-medium tracking-[-0.02em]", style.density === id ? "border-b-2 border-primary bg-[#dfeaff] text-primary" : "text-ink")}>{name}</button>
        ))}
      </div>
    </>
  );
}

function luminance(hex: string) {
  const value = /^#?([0-9a-f]{6})$/i.exec(hex.trim())?.[1];
  if (!value) return null;
  const parts = [0, 2, 4].map((at) => {
    const channel = parseInt(value.slice(at, at + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return parts[0] * 0.2126 + parts[1] * 0.7152 + parts[2] * 0.0722;
}

function Palettes({ detailed }: { detailed?: boolean }) {
  const { own, sections, style: saved, patchStyle: patchSaved } = useApp();
  // Shablonlarda fon alohida (page), ikkinchi rang esa tanlanmaguncha pastki qism rangidan olinadi.
  const foot = String(sections.find((section) => section.type === "footer")?.data.color || "");
  const style = own ? { ...saved, background: saved.page || saved.background, secondary: saved.secondary === "#0F172A" && foot ? foot : saved.secondary } : saved;
  const patchStyle = (patch: Partial<SiteStyle>) => patchSaved(own && patch.background ? { ...patch, page: patch.background } : patch);
  const light = luminance(style.primary);
  const ratio = light === null ? null : 1.05 / (light + 0.05);
  return (
    <>
      <Head icon={<Paintbrush className="size-[25px]" strokeWidth={1.7} />} title="Ranglar" text="Saytingiz uchun ranglar palitrasini tanlang." />
      <div className="grid grid-cols-2 gap-[9px]">
        {palettes.map((palette) => (
          <button
            key={palette.id}
            type="button"
            onClick={() => patchStyle({ paletteId: palette.id, primary: palette.colors[0], secondary: palette.colors[1], background: palette.colors[2] })}
            className={cn("relative rounded-[9px] border p-[10px] text-left", style.paletteId === palette.id ? "border-[1.5px] border-primary bg-[#f7faff]" : "border-line")}
          >
            <span className="flex h-[30px] w-[84%] overflow-hidden rounded-[6px] border border-line/60">
              {palette.colors.map((color) => <span key={color} className="flex-1" style={{ background: color }} />)}
            </span>
            <span className="mt-[7px] block text-[12.5px] font-medium tracking-[-0.03em] text-ink">{palette.name}</span>
            {style.paletteId === palette.id ? <Tick /> : null}
          </button>
        ))}
      </div>
      {detailed ? (
        <>
          <Divider />
          <div className="space-y-[10px]">
            {([["primary", "Asosiy rang"], ["secondary", "Ikkinchi rang"], ["background", "Fon rangi"], ["text", "Matn rangi"]] as const).map(([key, label]) => (
              <div key={key} className="flex items-center gap-3 text-[13px] tracking-[-0.03em] text-ink">
                <span className="w-[110px]">{label}</span>
                <label className="relative size-[34px] shrink-0 overflow-hidden rounded-[8px] border border-line" style={{ background: style[key] }}>
                  <input type="color" aria-label={label} value={/^#[0-9a-f]{6}$/i.test(style[key]) ? style[key] : "#0060ff"} onChange={(event) => patchStyle({ [key]: event.target.value.toUpperCase(), paletteId: "ozim" })} className="absolute inset-0 cursor-pointer opacity-0" />
                </label>
                <input aria-label={`${label} kodi`} value={style[key]} onChange={(event) => patchStyle({ [key]: event.target.value, paletteId: "ozim" })} className={cn(field, "h-[34px] flex-1 font-mono text-[13px]")} />
              </div>
            ))}
          </div>
          {ratio ? (
            <div className={cn("mt-[16px] rounded-[9px] px-4 py-3 text-[13px] font-medium tracking-[-0.02em]", ratio >= 4.5 ? "bg-[#e3f8ea] text-[#067a3c]" : "bg-[#fff3df] text-[#9a5b00]")}>
              {ratio >= 4.5 ? "Tugmadagi oq matn yaxshi o'qiladi" : "Tugmadagi oq matn qiyin o'qiladi, to'qroq rang tanlang"} · {ratio.toFixed(1)} : 1
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ 12 */

const cats: { type: SectionType; label: string; icon: LucideIcon; text: string }[] = [
  { type: "hero", label: "Bosh qism", icon: Home, text: "Saytingizning asosiy (hero) qismi. Mijozlar birinchi bo'lib ko'radigan bo'lim." },
  { type: "products", label: "Mahsulotlar", icon: ShoppingBag, text: "Katalogdagi mahsulotlar kartochka ko'rinishida chiqadi." },
  { type: "features", label: "Afzalliklar", icon: Star, text: "Nega aynan sizni tanlashlari kerakligini qisqa ko'rsating." },
  { type: "about", label: "Biz haqimizda", icon: Info, text: "Do'koningiz haqida qisqa hikoya va rasm." },
  { type: "gallery", label: "Rasmlar galereyasi", icon: ImageIcon, text: "Do'kon, mahsulot va jamoa rasmlari." },
  { type: "faq", label: "Savol-javob", icon: MessageSquareText, text: "Mijozlar ko'p so'raydigan savollarga javoblar." },
  { type: "contact", label: "Aloqa va xarita", icon: MapPin, text: "Telefon, manzil, ish vaqti va xarita." },
  { type: "promo", label: "Aksiya banneri", icon: Tag, text: "Chegirma va yangiliklar uchun banner." },
  { type: "footer", label: "Pastki qism", icon: Layers, text: "Havolalar, kontaktlar va ijtimoiy tarmoqlar." },
];

type Variant = { name: string; hint?: string; image?: string };
const heroes: Variant[] = [
  { name: "Klassik hero", image: "/design/hero/klassik.jpg" },
  { name: "Banner hero", hint: "(aksentli)" },
  { name: "Minimal hero", image: "/design/hero/minimal.jpg" },
  { name: "Zamonaviy (dark)", image: "/design/hero/zamonaviy.jpg" },
  { name: "Slayder hero", hint: "(bir nechta banner)", image: "/design/hero/slayder.jpg" },
  { name: "Ikki yo'nalishli hero", image: "/design/hero/ikki.jpg" },
];
const others: Variant[] = [{ name: "Klassik" }, { name: "Banner" }, { name: "Minimal" }, { name: "Zamonaviy" }, { name: "Kartochkali" }, { name: "Ikki ustunli" }];

export function AddSection({ onClose }: { onClose: () => void }) {
  const { addSection, newId, toast, sections } = useApp();
  const [cat, setCat] = useState<SectionType>("hero");
  const [query, setQuery] = useState("");
  const [hover, setHover] = useState("Banner hero");
  const current = cats.find((item) => item.type === cat) ?? cats[0];
  const list = (cat === "hero" ? heroes : others).filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));
  const add = (variant: Variant) => {
    addSection(
      { id: newId("sec"), type: cat, label: `${current.label} · ${variant.name}`, hidden: false, data: { title: current.label, text: current.text, button: "Ko'rish", image: "/design/couple.jpg" } },
      sections[1]?.id,
    );
    toast("success", "Bo'lim qo'shildi");
    onClose();
  };
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#26365c]/55 p-3 lg:pt-[28px]" role="dialog" aria-modal="true" aria-label="Bo'lim qo'shish">
      <button type="button" aria-label="Yopish" onClick={onClose} className="absolute inset-0 cursor-default" />
      <div className="relative flex max-h-full w-full max-w-[1014px] flex-col overflow-hidden rounded-[18px] bg-[#fbfcff] shadow-[0_30px_80px_rgba(10,25,70,.35)] lg:h-[661px]">
        <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-line/60 bg-white px-5 py-4 lg:h-[96px] lg:pl-[24px] lg:pr-[30px]">
          <Layers className="size-[37px] text-primary" strokeWidth={1.7} />
          <div className="ml-[8px] flex-1 tracking-[-0.04em]">
            <div className="text-[23px] font-bold leading-tight text-ink">Bo&apos;lim qo&apos;shish</div>
            <div className="text-[14.5px] text-body">Saytingizga tayyor bo&apos;limlardan birini qo&apos;shing.</div>
          </div>
          <label className="flex h-[40px] w-full items-center gap-3 rounded-[9px] border border-[#cfd9ea] px-4 sm:w-[282px]">
            <Search className="size-[18px] text-body" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Bo'lim shablonini qidirish..." className="w-full bg-transparent text-[13.5px] tracking-[-0.02em] outline-none placeholder:text-muted" />
          </label>
          <button type="button" onClick={onClose} aria-label="Yopish" className="ml-[24px] text-ink"><X className="size-[22px]" strokeWidth={1.8} /></button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-auto md:flex-row md:overflow-hidden">
          <div className="flex shrink-0 gap-1 overflow-x-auto border-r border-line/60 bg-white p-3 md:w-[228px] md:flex-col md:gap-[7px] md:overflow-visible md:p-[18px_8px_0_18px]">
            {cats.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.type} type="button" onClick={() => setCat(item.type)} className={cn("flex h-[42px] shrink-0 items-center gap-[17px] whitespace-nowrap rounded-[9px] px-[14px] text-left text-[15px] font-medium tracking-[-0.035em]", cat === item.type ? "bg-[#dfeaff] text-primary" : "text-ink hover:bg-slate-50")}>
                  <Icon className="size-[23px]" strokeWidth={1.6} /> <span className="flex-1">{item.label}</span>
                  {cat === item.type ? <ChevronRight className="hidden size-4 md:block" /> : null}
                </button>
              );
            })}
          </div>
          <div className="panel-scroll min-w-0 flex-1 p-4 md:overflow-auto md:p-[14px_18px_20px_26px]">
            <div className="text-[21px] font-bold tracking-[-0.045em] text-ink">{current.label}</div>
            <div className="mt-[2px] text-[14px] tracking-[-0.03em] text-body">{current.text}</div>
            <div className="mt-[17px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-[20px]">
              {list.map((variant) => {
                const on = hover === variant.name;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onMouseEnter={() => setHover(variant.name)}
                    onFocus={() => setHover(variant.name)}
                    onClick={() => add(variant)}
                    className={cn("relative h-[219px] overflow-hidden rounded-[11px] border text-left", on ? "border-[1.5px] border-primary bg-[#e9f1ff] p-[5px]" : "border-line bg-white")}
                  >
                    <span className={cn("relative block h-[164px] overflow-hidden", on ? "rounded-[8px]" : "rounded-[10px]")}>
                      {variant.image ? <img src={variant.image} alt="" className="size-full object-cover object-top" /> : cat === "hero" ? <BannerThumb /> : <Wire type={cat} name={variant.name} />}
                      {on && variant.image ? <span className="absolute inset-0 bg-ink/35" /> : null}
                      {on ? <span className="absolute bottom-0 right-0 inline-flex h-[32px] items-center gap-2 rounded-[8px] bg-primary px-[13px] text-[13.5px] font-medium text-white"><Plus className="size-4" /> Qo&apos;shish</span> : null}
                    </span>
                    <span className={cn("block text-[13.5px] font-semibold leading-[1.28] tracking-[-0.035em] text-ink", on ? "px-[8px] pt-[8px]" : "px-[11px] pt-[11px]")}>
                      {variant.name}
                      {variant.hint ? <span className="block font-medium text-body">{variant.hint}</span> : null}
                    </span>
                  </button>
                );
              })}
              {!list.length ? <div className="col-span-full py-10 text-center text-[14px] text-muted">Bunday shablon topilmadi.</div> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BannerThumb() {
  return (
    <span className="relative block size-full bg-[#363a42] text-white">
      <img src="/design/media/model-ayol.jpg" alt="" className="absolute bottom-0 right-0 h-[86%] w-[62%] object-cover object-top brightness-[.5] grayscale" style={{ maskImage: "linear-gradient(to right,transparent,black 45%)", WebkitMaskImage: "linear-gradient(to right,transparent,black 45%)" }} />
      <span className="absolute inset-x-[14px] top-[10px] flex items-center justify-between text-[7.5px]"><b className="flex items-center gap-1 text-[9px]"><ShoppingBag className="size-2.5" /> ModaUZ</b><span className="flex gap-3"><i className="not-italic">Bosh sahifa</i><i className="not-italic">Katalog</i><i className="not-italic">Aloqa</i></span></span>
      <span className="absolute left-[15px] top-[50px] text-[17px] font-semibold tracking-[-0.04em]">Yangi kolleksiya</span>
      <span className="absolute left-[15px] top-[75px] text-[8.5px] text-white/80">Kuz / Qish 2026</span>
      <span className="absolute left-[15px] top-[100px] rounded-[4px] bg-white/45 px-2.5 py-1.5 text-[7.5px] text-ink">Kolleksiyani ko&apos;rish →</span>
    </span>
  );
}

/** Simple wireframe for the sections that have no photo preview. */
function Wire({ type, name }: { type: SectionType; name: string }) {
  const dark = name === "Zamonaviy";
  const bar = dark ? "bg-white/30" : "bg-[#b9cdf2]";
  const box = dark ? "bg-white/15" : "bg-[#dbe7fc]";
  const cols = type === "products" || type === "gallery" ? 3 : name === "Ikki ustunli" || type === "about" || type === "contact" ? 2 : type === "features" || type === "footer" ? 3 : 1;
  return (
    <span className={cn("flex size-full flex-col gap-2.5 p-4", dark ? "bg-[#0b1a3d]" : "bg-[#f3f7ff]")}>
      <span className={cn("h-2.5 w-1/2 rounded-full", dark ? "bg-white/70" : "bg-[#5b86d8]", name === "Minimal" && "mx-auto")} />
      <span className={cn("h-1.5 w-2/3 rounded-full", bar, name === "Minimal" && "mx-auto")} />
      {type === "faq" ? (
        <span className="mt-1 flex flex-1 flex-col gap-2">{[0, 1, 2].map((row) => <span key={row} className={cn("flex-1 rounded-md", box)} />)}</span>
      ) : (
        <span className="mt-1 grid flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: name === "Kartochkali" ? cols * 2 : cols }).map((_, index) => <span key={index} className={cn("rounded-md", box)} />)}
        </span>
      )}
    </span>
  );
}
