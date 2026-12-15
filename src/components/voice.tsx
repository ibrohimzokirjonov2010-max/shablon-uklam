"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  AudioLines,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Ellipsis,
  Eye,
  EyeOff,
  Heart,
  Keyboard,
  Layers,
  MapPin,
  Mic,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Send,
  Settings,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { EditorTop } from "./editor-shell";
import { photos } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";

const primaryBtn =
  "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover";
const ghostBtn =
  "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-slate-50";

type VoiceStep = {
  id: string;
  title: string;
  ask: string;
  transcript: string;
  skipped?: boolean;
};

const STEPS: VoiceStep[] = [
  { id: "name", title: "Biznes nomi", ask: "Biznesingiz nomi nima?", transcript: "ModaUZ" },
  { id: "sell", title: "Nima sotasiz", ask: "Nima sotasiz?", transcript: "Kiyim, aksessuarlar" },
  { id: "phone", title: "Telefon", ask: "Telefon raqamingiz qanday?", transcript: "+998 90 123 45 67" },
  {
    id: "address",
    title: "Manzil",
    ask: "Do'koningiz qayerda? Tuman, ko'cha, mo'ljal.",
    transcript: "Chilonzor tumani, 9-kvartal, Makro yonida . . .",
  },
  { id: "hours", title: "Ish vaqti", ask: "Ish vaqtingiz qachon?", transcript: "Har kuni 09:00 dan 21:00 gacha" },
  { id: "logo", title: "Logo", ask: "Logotipingiz bormi?", transcript: "Hozircha logotip yo'q" },
  { id: "color", title: "Rang", ask: "Saytingiz qanday rangda bo'lsin?", transcript: "Ko'k rang" },
  { id: "delivery", title: "Yetkazish", ask: "Yetkazib berish qanday ishlaydi?", transcript: "Toshkent bo'ylab bepul" },
  { id: "pay", title: "To'lov", ask: "Qanday to'lov qabul qilasiz?", transcript: "Click, Payme va naqd" },
  { id: "products", title: "Mahsulotlar", ask: "Mahsulotlarni keyinroq qo'shamizmi?", transcript: "Keyinroq qo'shaman", skipped: true },
];

const SHOWCASE = [
  { name: "Qora kechki ko'ylak", price: 350000, image: photos.dress },
  { name: "Palto (klassik)", price: 890000, image: photos.woman },
  { name: "Sviter", price: 290000, image: photos.hoodie },
  { name: "Ko'ylak", price: 420000, image: photos.bag },
];

const VOICE_DRAFT = {
  name: "Qora kechki ko'ylak",
  priceText: "350 000 so'm",
  sizes: ["S", "M", "L"],
  category: "Ko'ylaklar",
  description:
    "Zamonaviy qora kechki ko'ylak. Elegant dizayn, tanaga chiroyli o'tiradi. To'y, tadbir va maxsus kechalar uchun mukammal tanlov. O'lchamlar: S, M, L.",
};

type AddedProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  category: string;
};

const INITIAL_ADDED: AddedProduct[] = [
  {
    id: "voice-1",
    name: "Qora kechki ko'ylak",
    price: 350000,
    image: photos.dress,
    description: VOICE_DRAFT.description,
    sizes: ["S", "M", "L"],
    category: "Ko'ylaklar",
  },
  {
    id: "voice-2",
    name: "Palto (klassik)",
    price: 890000,
    image: photos.woman,
    description: "Klassik bej palto, kuz-qish mavsumi uchun.",
    sizes: ["S", "M"],
    category: "Kostyumlar",
  },
  {
    id: "voice-3",
    name: "Sviter",
    price: 290000,
    image: photos.hoodie,
    description: "Yumshoq trikotaj sviter.",
    sizes: ["M", "L"],
    category: "Ko'ylaklar",
  },
];

function spokenText(value: string) {
  return value.replace(/\s*\.\s*\.\s*\.\s*$/, "").trim();
}

function displayAddress(value: string) {
  if (!value) return "Manzil kiritilmagan";
  if (value === "Chilonzor tumani, 9-kvartal, Makro yonida") {
    return "Toshkent sh., Chilonzor tumani, 9-kvartal, Makro yonida";
  }
  return value;
}

function displayHours(value: string) {
  if (!value || value === "Har kuni 09:00–21:00") return "Har kuni: 09:00 – 21:00";
  return value;
}

function parseSom(value: string) {
  const digits = value.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

function Advisor({ size = 48, badge = true }: { size?: number; badge?: boolean }) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 80 80" className="size-full">
        <defs>
          <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7FAFF" />
            <stop offset="100%" stopColor="#D7E6FF" />
          </linearGradient>
          <linearGradient id={`${gid}-skin`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD8C4" />
            <stop offset="100%" stopColor="#E8B294" />
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="39" fill={`url(#${gid}-bg)`} />
        <path d="M16 74c6-16 14-22 24-22s18 6 24 22" fill="#fff" />
        <path d="M33 56l7 9 7-9" fill="#E4EEFF" />
        <circle cx="40" cy="18" r="8" fill="#1B1614" />
        <path d="M18 44c2-16 9-26 22-26s20 10 22 26c-4-9-10-13-22-13S22 35 18 44z" fill="#231C19" />
        <ellipse cx="40" cy="43" rx="14.5" ry="16" fill={`url(#${gid}-skin)`} />
        <path d="M25 36c2.5-11 8-16 15-16s12.5 5 15 16c-3.5-6-8-8.5-15-8.5S28.5 30 25 36z" fill="#231C19" />
        <ellipse cx="34.2" cy="43" rx="1.7" ry="2" fill="#2A211C" />
        <ellipse cx="45.8" cy="43" rx="1.7" ry="2" fill="#2A211C" />
        <path d="M33.5 50.5c2.4 2.2 10.2 2.2 12.8 0" stroke="#C57B6C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </svg>
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-primary text-white shadow ring-2 ring-white">
          <Sparkles className="size-2.5" />
        </span>
      ) : null}
    </span>
  );
}

function UserFace({ size = 32 }: { size?: number }) {
  return (
    <span className="inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#d9e4f2]" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 40 40" className="size-full">
        <circle cx="20" cy="20" r="20" fill="#D5E2F4" />
        <circle cx="20" cy="16" r="7" fill="#F3C2A8" />
        <path d="M8 36c2-8 7-12 12-12s10 4 12 12" fill="#8AA4C8" />
        <path d="M13 15c1-6 4-8 7-8s6 2 7 8c-2-3-4-4-7-4s-5 1-7 4z" fill="#3A2E28" />
      </svg>
    </span>
  );
}

function Waveform({
  count = 22,
  className,
  bar = "bg-primary",
}: {
  count?: number;
  className?: string;
  bar?: string;
}) {
  const pattern = [0.35, 0.55, 0.85, 0.45, 1, 0.6, 0.4, 0.9, 0.5, 0.78, 1, 0.42, 0.66, 0.36, 0.9, 0.52, 0.72, 0.4, 0.96, 0.48, 0.62, 0.34, 0.8, 0.5];
  return (
    <span className={cn("inline-flex h-8 items-center gap-[3px]", className)} aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={cn("w-[3px] rounded-full", bar)}
          style={{ height: `${Math.round(6 + pattern[index % pattern.length] * 22)}px` }}
        />
      ))}
    </span>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SiteHeader({ phone, active = "" }: { phone: string; active?: string }) {
  const nav = ["Bosh sahifa", "Katalog", "Biz haqimizda", "Aksiyalar", "Aloqa"];
  return (
    <div className="flex items-center gap-4 border-b border-line bg-white px-4 py-2.5">
      <div className="flex shrink-0 items-center gap-2">
        <span className="grid size-8 place-items-center rounded-[10px] bg-[#111827] text-white">
          <ShoppingBag className="size-4" />
        </span>
        <span className="text-[15px] font-bold tracking-tight text-ink">ModaUZ</span>
      </div>
      <nav className="flex min-w-0 items-center gap-4 text-[13px] text-slate-600">
        {nav.map((item) => (
          <span
            key={item}
            className={cn(
              "inline-flex items-center gap-0.5 whitespace-nowrap",
              item === active && "border-b-2 border-primary font-semibold text-primary",
            )}
          >
            {item}
            {item === "Katalog" ? <ChevronDown className="size-3.5 opacity-70" /> : null}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-3 text-[13px] text-slate-600">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Phone className="size-3.5" />
          {phone}
        </span>
        <Heart className="size-4" />
        <span className="relative">
          <ShoppingBag className="size-4" />
          <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-white">2</span>
        </span>
      </div>
    </div>
  );
}

function HeroBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("relative grid grid-cols-[1.15fr_0.85fr] bg-[#071425]", compact ? "h-[158px]" : "h-[186px]")}>
      <div className="relative z-10 flex flex-col justify-center px-7 text-white">
        <h2 className={cn("font-bold leading-[1.12] tracking-tight", compact ? "text-[24px]" : "text-[28px]")}>
          Zamonaviy kiyimlar
          <br />
          har doim olamda
        </h2>
        <p className="mt-1.5 text-[13px] leading-snug text-white/75">
          Sifatli, qulay va uslubiy kiyimlar
          <br />
          endi onlayn do&apos;konda
        </p>
        <span className="mt-3 inline-flex h-8 w-fit items-center rounded-full bg-white px-4 text-[13px] font-semibold text-ink">
          Katalogni ko&apos;rish →
        </span>
      </div>
      <div className="relative">
        <Image src={photos.woman} alt="" fill className="object-cover object-[center_42%]" sizes="680px" priority />
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#071425] to-transparent" />
      </div>
      <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        <span className="size-1.5 rounded-full bg-white" />
        <span className="size-1.5 rounded-full bg-white/50" />
        <span className="size-1.5 rounded-full bg-white/50" />
      </div>
    </div>
  );
}

function SelectionFrame({ label, children, fill = false }: { label: string; children: ReactNode; fill?: boolean }) {
  const { toast } = useApp();
  const handles = [
    "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
    "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-0 translate-x-1/2 -translate-y-1/2",
    "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
    "left-0 bottom-0 -translate-x-1/2 translate-y-1/2",
    "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
    "right-0 bottom-0 translate-x-1/2 translate-y-1/2",
  ];
  return (
    <div className={cn("relative mx-3", fill ? "mb-3 flex min-h-0 flex-1 flex-col pt-9" : "mb-3 mt-9")}>
      <div className="absolute bottom-[calc(100%+8px)] right-0 z-20 flex items-center gap-0.5 rounded-full border border-line bg-white px-1.5 py-1 text-[12px] text-slate-600 shadow-sm">
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 hover:bg-slate-50" onClick={() => toast("info", "Sozlash")}>
          <Settings className="size-3.5" /> Sozlash
        </button>
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 hover:bg-slate-50" onClick={() => toast("info", "Nusxa olindi")}>
          <Copy className="size-3.5" /> Nusxa
        </button>
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 hover:bg-slate-50" onClick={() => toast("info", "Yashirildi")}>
          <EyeOff className="size-3.5" /> Yashirish
        </button>
        <button type="button" className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-red-500 hover:bg-red-50" onClick={() => toast("error", "O'chirish bekor qilindi")}>
          <Trash2 className="size-3.5" /> O&apos;chirish
        </button>
        <button type="button" className="grid size-6 place-items-center rounded-full hover:bg-slate-50" aria-label="Yana" onClick={() => toast("info", "Boshqa amallar")}>
          <Ellipsis className="size-4" />
        </button>
      </div>
      <span className="absolute -top-2.5 left-3 z-20 rounded-md bg-primary px-2 py-0.5 text-[11px] font-semibold text-white">{label}</span>
      <div className={cn("relative rounded-[14px] border-2 border-primary bg-white", fill && "min-h-0 flex-1")}>
        {handles.map((place) => (
          <span key={place} className={cn("absolute z-20 size-2.5 rounded-[2px] border-2 border-primary bg-white", place)} />
        ))}
        {children}
      </div>
    </div>
  );
}

function MiniMap({ label }: { label: string }) {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="relative h-full min-h-[168px] overflow-hidden rounded-xl bg-[#e4ecee]">
      <svg viewBox="0 0 320 220" className="h-full w-full origin-center" style={{ transform: `scale(${zoom})` }} aria-hidden>
        <rect width="320" height="220" fill="#e7eeef" />
        <g stroke="#f7fbfb" strokeWidth="14">
          <path d="M0 36h320M0 92h320M0 154h320M48 0v220M128 0v220M214 0v220M276 0v220" />
        </g>
        <path d="M0 118h320" stroke="#f6c453" strokeWidth="7" />
        <rect x="58" y="48" width="58" height="34" rx="3" fill="#d5e0e3" />
        <rect x="150" y="128" width="78" height="36" rx="3" fill="#d0dbdf" />
        <rect x="230" y="48" width="36" height="52" rx="3" fill="#d7e3df" />
        <rect x="16" y="164" width="90" height="34" rx="3" fill="#cfdbe0" />
      </svg>
      <div className="pointer-events-none absolute left-1/2 top-[46%] w-[190px] -translate-x-1/2 -translate-y-full text-center">
        <div className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium leading-snug text-ink shadow-md">{label}</div>
        <div className="mx-auto -mt-1 size-2 rotate-45 bg-white" />
      </div>
      <svg viewBox="0 0 24 36" className="absolute left-1/2 top-1/2 h-8 w-6 -translate-x-1/2 -translate-y-full drop-shadow" aria-hidden>
        <path fill="#0060FF" d="M12 0C5.4 0 0 5.3 0 11.8 0 20.6 12 36 12 36s12-15.4 12-24.2C24 5.3 18.6 0 12 0zm0 16.2a4.4 4.4 0 1 1 0-8.8 4.4 4.4 0 0 1 0 8.8z" />
        <circle cx="12" cy="11.8" r="2.2" fill="white" />
      </svg>
      <div className="absolute bottom-2 right-2 flex flex-col overflow-hidden rounded-md bg-white shadow">
        <button type="button" className="grid size-6 place-items-center text-sm text-slate-600 hover:bg-slate-50" onClick={() => setZoom((value) => Math.min(1.4, value + 0.1))} aria-label="Yaqinlashtirish">+</button>
        <button type="button" className="grid size-6 place-items-center border-t border-line text-sm text-slate-600 hover:bg-slate-50" onClick={() => setZoom((value) => Math.max(1, value - 0.1))} aria-label="Uzoqlashtirish">−</button>
      </div>
    </div>
  );
}

function ContactBlock({
  phone,
  address,
  hours,
  highlightPhone,
}: {
  phone: string;
  address: string;
  hours: string;
  highlightPhone?: boolean;
}) {
  const { toast } = useApp();
  return (
    <div className="grid h-full grid-cols-[1.05fr_1.15fr_0.95fr] gap-4 p-4">
      <div>
        <h3 className="text-[16px] font-bold text-ink">Aloqa</h3>
        <div className="mt-3 space-y-2.5">
          <div className="flex items-center gap-2">
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", highlightPhone ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>
              <Phone className="size-3.5" />
            </span>
            <span className={cn("text-[13px] font-semibold text-ink", highlightPhone && "rounded-full bg-emerald-50 px-2 py-1 text-emerald-700")}>{phone}</span>
            {highlightPhone ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                <Sparkles className="size-3" /> Hozir qo&apos;shildi
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-2 text-[13px] text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-slate-100 text-slate-500"><Send className="size-3.5" /></span>
            @modauz_uz
          </div>
          <div className="flex items-center gap-2 text-[13px] text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-slate-100 text-slate-500"><InstagramIcon className="size-3.5" /></span>
            @modauz
          </div>
          <div className="flex items-start gap-2 text-[13px] leading-snug text-ink">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500"><MapPin className="size-3.5" /></span>
            {address}
          </div>
          <div className="flex items-center gap-2 text-[13px] text-ink">
            <span className="grid size-7 place-items-center rounded-full bg-slate-100 text-slate-500"><Clock className="size-3.5" /></span>
            {hours}
          </div>
        </div>
      </div>
      <MiniMap label="Chilonzor tumani, 9-kvartal, Makro yonida" />
      <form
        className="flex flex-col"
        onSubmit={(event) => {
          event.preventDefault();
          toast("success", "So'rov yuborildi");
        }}
      >
        <h3 className="text-[16px] font-bold text-ink">Qayta qo&apos;ng&apos;iroq</h3>
        <p className="mt-1 text-[12px] leading-snug text-muted">Ma&apos;lumot qoldiring, biz sizga tez orada qo&apos;ng&apos;iroq qilamiz.</p>
        <label className="mt-3 flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-[13px] text-muted">
          <User className="size-3.5" />
          <input name="name" placeholder="Ismingiz" className="w-full bg-transparent text-ink outline-none placeholder:text-muted" />
        </label>
        <label className="mt-2 flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-[13px] text-muted">
          <Phone className="size-3.5" />
          <input name="phone" placeholder="Telefon raqamingiz" className="w-full bg-transparent text-ink outline-none placeholder:text-muted" />
        </label>
        <button type="submit" className="mt-2.5 h-10 rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary-hover">
          Yuborish →
        </button>
      </form>
    </div>
  );
}

function QuestionsPanel({
  active,
  doneBefore,
  progress,
  answers,
  showActiveValue = false,
  onPick,
}: {
  active: number;
  doneBefore: number;
  progress: number;
  answers: Record<string, string>;
  showActiveValue?: boolean;
  onPick?: (index: number) => void;
}) {
  return (
    <aside className="flex h-full min-h-0 flex-col rounded-[20px] bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full bg-primary-soft text-primary">
          <Mic className="size-4" />
        </span>
        <h1 className="text-[16px] font-bold text-ink">Savollar</h1>
      </div>
      <p className="mt-2 text-[12px] leading-snug text-muted">
        Ovozli yordamchi bilan sayt ma&apos;lumotlarini bosqichma-bosqich to&apos;ldiramiz.
      </p>
      <div className="mt-3 space-y-0.5">
        {STEPS.map((step, index) => {
          const done = index < doneBefore && !step.skipped;
          const isActive = index === active;
          const value = answers[step.id];
          if (step.skipped && !isActive) {
            return (
              <div key={step.id} className="flex items-center gap-2.5 rounded-xl px-1.5 py-2 text-[13px] text-slate-500">
                <span className="size-5 shrink-0 rounded-full border-2 border-slate-200" />
                <span className="flex-1">{step.title}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">Keyinroq</span>
              </div>
            );
          }
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onPick?.(index)}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left",
                isActive && "bg-primary-soft",
              )}
            >
              {done ? (
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
              ) : isActive ? (
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary">
                  <span className="size-2 rounded-full bg-white" />
                </span>
              ) : (
                <span className="size-5 shrink-0 rounded-full border-2 border-slate-200" />
              )}
              <span className="min-w-0 flex-1">
                <span className={cn("block text-[13px] font-semibold", isActive ? "text-primary" : "text-ink")}>{step.title}</span>
                {done || (isActive && showActiveValue && value) ? (
                  <span className="block truncate text-[12px] text-muted">{value}</span>
                ) : null}
              </span>
              {isActive ? <Waveform count={5} className="h-4 shrink-0 gap-[2px]" /> : null}
              {step.skipped ? <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">Keyinroq</span> : null}
            </button>
          );
        })}
      </div>
      <div className="mt-auto border-t border-line pt-3">
        <div className="mb-1.5 flex items-center justify-between text-[12px] text-muted">
          <span>
            Jarayon: <span className="font-semibold text-ink">{progress}/10</span>
          </span>
          <span>{progress * 10}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-primary" style={{ width: `${progress * 10}%` }} />
        </div>
      </div>
    </aside>
  );
}

function useContactView() {
  const app = useApp();
  const contact = app.sections.find((section) => section.id === "contact");
  return {
    ...app,
    phone: String(contact?.data.phone ?? "+998 90 123 45 67"),
    address: displayAddress(String(contact?.data.address ?? "")),
    hours: displayHours(String(contact?.data.hours ?? "")),
  };
}

export function VoiceStart() {
  const [holding, setHolding] = useState(false);
  const { toast } = useApp();
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eef5ff,_#f7f9fc_55%)]">
      <EditorTop variant="v2" />
      <div className="mx-auto max-w-3xl px-6 py-8 text-center">
        <div className="flex items-center justify-between">
          <Link href="/studio" className="rounded-full border bg-white px-3 py-1 text-sm">← Orqaga</Link>
          <div className="rounded-full bg-white px-4 py-1 text-sm shadow-sm">Savol 1 / 14 <span className="ml-2 inline-block size-2 rounded-full bg-primary" /></div>
          <span />
        </div>
        <h1 className="mt-8 text-[44px] font-bold tracking-tight text-ink"><Sparkles className="mr-2 inline size-8 text-primary" />Gapirib sayt yarating</h1>
        <p className="mt-2 text-body">Savollarga ovoz bilan javob bering — saytingizni o&apos;zimiz to&apos;ldiramiz. Taxminan 5 daqiqa.</p>
        <div className="mt-8 flex items-center justify-center gap-6">
          <div className="h-10 w-24 rounded-full bg-primary/10" />
          <button
            onMouseDown={() => setHolding(true)}
            onMouseUp={() => { setHolding(false); toast("success", "Eshitildi: ModaUZ"); }}
            className="relative grid size-[120px] place-items-center rounded-full bg-primary text-white shadow-lg"
          >
            <span className="ss-pulse absolute inset-0 rounded-full bg-primary" />
            <Mic className="relative size-10" />
          </button>
          <div className="h-10 w-24 rounded-full bg-primary/10" />
        </div>
        <div className="mt-3 text-sm text-primary">{holding ? "Tinglayapman..." : "Bosib turing va gapiring"}</div>
        <div className="mx-auto mt-6 flex max-w-lg items-start gap-3 text-left">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#f6d7c4] text-lg">A</span>
          <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
            Assalomu alaykum! Biznesingiz nomi nima?
            <button className="mt-1 block text-xs text-primary" onClick={() => toast("info", "Savol qayta eshitildi")}>Qayta eshitish</button>
          </div>
        </div>
        <Link href="/ovoz/savol" className="mt-5 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm"><Keyboard className="size-4" /> Yozib javob berish</Link>
        <p className="mt-3 text-xs text-muted">Mikrofonga ruxsat so&apos;raladi</p>
      </div>
    </div>
  );
}

export function VoiceQuestions() {
  const [current, setCurrent] = useState(3);
  const [composing, setComposing] = useState(false);
  const [typed, setTyped] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({
    name: "ModaUZ",
    sell: "Kiyim, aksessuarlar",
    phone: "+998 90 123 45 67",
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const { phone, address, hours, patchSection, toast } = useContactView();
  const step = STEPS[current];

  useEffect(() => {
    if (composing) inputRef.current?.focus();
  }, [composing, current]);

  function commit(raw: string) {
    const value = spokenText(raw || step.transcript || "Ha");
    if (step.id === "address") patchSection("contact", { address: value });
    if (step.id === "phone") patchSection("contact", { phone: value });
    if (step.id === "hours") patchSection("contact", { hours: value });
    if (step.id === "name") patchSection("header", { logoText: value });
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
    toast("success", "Yozib oldim");
    setComposing(false);
    setTyped("");
    setCurrent((index) => Math.min(STEPS.length - 1, index + 1));
  }

  function skip() {
    setComposing(false);
    setTyped("");
    setCurrent((index) => Math.min(STEPS.length - 1, index + 1));
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#eef3f9]">
      <div className="shrink-0">
        <EditorTop />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[252px_minmax(0,1fr)] gap-2.5 p-2.5">
        <QuestionsPanel
          active={current}
          doneBefore={current}
          progress={current}
          answers={answers}
          onPick={(index) => {
            if (index <= current) {
              setCurrent(index);
              setComposing(false);
            }
          }}
        />
        <div className="relative h-full min-h-0 overflow-hidden rounded-[20px] bg-[#f7f9fc] shadow-sm ring-1 ring-slate-200/60">
          <div className="absolute inset-0 flex min-h-0 flex-col overflow-hidden bg-white">
            <SiteHeader phone={phone} active="Aloqa" />
            <HeroBanner compact />
            <div className="flex min-h-0 flex-1 flex-col pb-[78px]">
              <SelectionFrame label="Aloqa" fill>
                <ContactBlock phone={phone} address={address} hours={hours} highlightPhone={current === 3} />
              </SelectionFrame>
            </div>
          </div>
          <form
            className="absolute inset-x-3 bottom-3 z-30 flex items-center gap-3 rounded-[22px] bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80"
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              commit(typed);
            }}
          >
            <Advisor size={54} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[15px] font-semibold text-ink">{step.ask}</div>
              {composing ? (
                <input
                  ref={inputRef}
                  value={typed}
                  onChange={(event) => setTyped(event.target.value)}
                  placeholder={spokenText(step.transcript)}
                  className="mt-1 h-8 w-full rounded-full border border-line px-3 text-sm outline-none focus:border-primary"
                  aria-label="Javob"
                />
              ) : (
                <p className="mt-0.5 truncate text-[13px] italic text-slate-500">&quot;{step.transcript}&quot;</p>
              )}
            </div>
            <Waveform count={16} className="hidden shrink-0 xl:inline-flex" />
            <button
              type="button"
              onClick={() => commit(typed)}
              className="grid size-[52px] shrink-0 place-items-center rounded-full bg-[#ff3b30] text-white shadow-[0_8px_18px_rgba(255,59,48,0.35)]"
              aria-label="Javobni yuborish"
            >
              <Mic className="size-6" />
            </button>
            <span className="hidden items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#ff3b30] sm:inline-flex">
              <span className="size-1.5 rounded-full bg-[#ff3b30]" /> Tinglayapman...
            </span>
            <button type="button" onClick={skip} className="whitespace-nowrap px-1 text-[13px] font-medium text-slate-600 hover:text-ink">
              O&apos;tkazib yuborish
            </button>
            <button
              type="button"
              onClick={() => setComposing((value) => !value)}
              className={cn("grid size-10 shrink-0 place-items-center rounded-xl border", composing ? "border-primary text-primary" : "border-line text-slate-500")}
              aria-label="Yozib javob berish"
              aria-pressed={composing}
            >
              <Keyboard className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function VoiceConfirm() {
  const { phone: savedPhone, address, hours, patchSection, toast } = useContactView();
  const [phone, setPhone] = useState("+998 91 123 45 67");
  const [editing, setEditing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(true);

  function confirmPhone() {
    patchSection("contact", { phone });
    setConfirmed(true);
    setEditing(false);
    toast("success", "Telefon yozildi");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#eef3f9]">
      <div className="shrink-0">
        <EditorTop />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[252px_minmax(0,1fr)] gap-2.5 p-2.5">
        <QuestionsPanel
          active={3}
          doneBefore={3}
          progress={4}
          showActiveValue
          answers={{
            name: "ModaUZ",
            sell: "Kiyim, aksessuarlar",
            phone: "+998 90 123 45 67",
            address: "Chilonzor tumani, ...",
          }}
        />
        <div className="relative h-full min-h-0 overflow-hidden rounded-[20px] bg-[#f7f9fc] shadow-sm ring-1 ring-slate-200/60">
          <div className="absolute inset-0 flex min-h-0 flex-col overflow-hidden bg-white">
            <SiteHeader phone={savedPhone} active="Aloqa" />
            <HeroBanner compact />
            <div className="flex min-h-0 flex-1 flex-col">
              <SelectionFrame label="Aloqa" fill>
                <ContactBlock phone={savedPhone} address={address} hours={hours} />
              </SelectionFrame>
            </div>
          </div>

          {showToast ? (
            <div className="absolute right-4 top-[62px] z-40 flex items-center gap-2 rounded-full bg-emerald-50 py-1.5 pl-1.5 pr-2 text-[13px] text-emerald-800 shadow-md ring-1 ring-emerald-100">
              <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-white">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="font-medium">Manzil yozildi</span>
              <span className="text-emerald-300">·</span>
              <button
                type="button"
                className="font-semibold text-emerald-700 hover:underline"
                onClick={() => {
                  patchSection("contact", { address: "" });
                  setShowToast(false);
                  toast("info", "Manzil qaytarildi");
                }}
              >
                Orqaga qaytarish
              </button>
              <button type="button" aria-label="Yopish" className="grid size-6 place-items-center text-emerald-700" onClick={() => setShowToast(false)}>
                <X className="size-3.5" />
              </button>
            </div>
          ) : null}

          <div className="absolute left-1/2 top-[78px] z-30 w-[min(460px,86%)] -translate-x-1/2 rounded-[20px] bg-white p-4 shadow-[0_16px_40px_rgba(15,23,42,0.14)] ring-1 ring-slate-200/80">
            <div className="mb-3 flex justify-end">
              <div className="flex items-center gap-2">
                <Waveform count={7} className="h-5" />
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[13px] font-medium text-ink">350 ming</span>
                <UserFace size={32} />
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Advisor size={40} />
              <div className="rounded-2xl rounded-tl-md bg-[#f3f6fb] px-3 py-2 text-[13px] font-medium leading-snug text-ink">
                350 000 so&apos;mmi yoki 3 500 000 so&apos;mmi?
              </div>
            </div>
            <div className="mt-3 flex gap-2 pl-[52px]">
              {[
                ["350 000 so'm", "350000"],
                ["3 500 000 so'm", "3500000"],
              ].map(([label, value]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setChoice(value);
                    toast("info", `${label} deb olindi`);
                  }}
                  className={cn(
                    "h-9 flex-1 rounded-full border px-3 text-[13px] font-medium",
                    choice === value ? "border-primary bg-primary-soft text-primary" : "border-line bg-white text-ink hover:bg-slate-50",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="absolute left-1/2 top-[292px] z-30 w-[min(680px,94%)] -translate-x-1/2 rounded-[24px] bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.16)] ring-1 ring-slate-200/80">
            <div className="flex gap-4">
              <Advisor size={68} />
              <div className="min-w-0 flex-1">
                <p className="text-[16px] font-semibold leading-snug text-ink">
                  Telefon raqamingiz: {phone} — to&apos;g&apos;rimi?
                </p>
                {editing ? (
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="mt-3 h-16 w-full rounded-2xl border border-primary bg-[#f4f7fb] px-4 text-center text-[26px] font-bold tracking-wide text-ink outline-none"
                    aria-label="Telefon raqami"
                  />
                ) : (
                  <div className="mt-3 flex h-16 items-center justify-center gap-3 rounded-2xl bg-[#f4f7fb] text-[28px] font-bold tracking-wide text-ink">
                    <Phone className="size-5 text-primary" />
                    {phone}
                  </div>
                )}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={confirmPhone} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white hover:bg-primary-hover">
                    <Check className="size-4" /> {confirmed ? "Yozildi" : "Ha, to'g'ri"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing((value) => !value)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white text-sm font-semibold text-ink hover:bg-slate-50"
                  >
                    <Pencil className="size-4" /> Tuzatish
                  </button>
                </div>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-muted">
                  <Mic className="size-3.5" />
                  Yoki ovoz bilan ayting: &quot;ha&quot; yoki &quot;yo&apos;q, oxiri 68&quot;
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-5">
              <Waveform count={14} />
              <button
                type="button"
                onClick={confirmPhone}
                className="grid size-16 place-items-center rounded-full bg-primary text-white shadow-[0_10px_24px_rgba(0,96,255,0.35)]"
                aria-label="Ha deb tasdiqlash"
              >
                <Mic className="size-7" />
              </button>
              <Waveform count={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VoiceProduct() {
  const { upsertProduct, removeProduct, newId, toast } = useApp();
  const [open, setOpen] = useState(true);
  const [added, setAdded] = useState<AddedProduct[]>(INITIAL_ADDED);
  const [editingId, setEditingId] = useState<string | null>(INITIAL_ADDED[0].id);
  const [name, setName] = useState(VOICE_DRAFT.name);
  const [priceText, setPriceText] = useState(VOICE_DRAFT.priceText);
  const [sizes, setSizes] = useState<string[]>(VOICE_DRAFT.sizes);
  const [category, setCategory] = useState(VOICE_DRAFT.category);
  const [description, setDescription] = useState(VOICE_DRAFT.description);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function load(product: AddedProduct) {
    setEditingId(product.id);
    setName(product.name);
    setPriceText(som(product.price));
    setSizes(product.sizes);
    setCategory(product.category);
    setDescription(product.description);
    setPreview(product.image.startsWith("blob:") ? product.image : null);
    setOpen(true);
  }

  function resetDraft() {
    setEditingId(INITIAL_ADDED[0].id);
    setName(VOICE_DRAFT.name);
    setPriceText(VOICE_DRAFT.priceText);
    setSizes(VOICE_DRAFT.sizes);
    setCategory(VOICE_DRAFT.category);
    setDescription(VOICE_DRAFT.description);
    setPreview(null);
  }

  function startNew() {
    setEditingId(null);
    setName("");
    setPriceText("");
    setSizes(["S", "M", "L"]);
    setCategory("Ko'ylaklar");
    setDescription("");
    setPreview(null);
    setOpen(true);
  }

  function addSize() {
    const pool = ["XS", "S", "M", "L", "XL", "XXL"];
    const next = pool.find((size) => !sizes.includes(size));
    if (next) setSizes((current) => [...current, next]);
  }

  function save() {
    const price = parseSom(priceText);
    if (!name.trim()) {
      toast("error", "Mahsulot nomini kiriting");
      return;
    }
    const id = editingId ?? newId("p");
    const image = preview || added.find((item) => item.id === id)?.image || photos.dress;
    const product = {
      id,
      name: name.trim(),
      sku: "MD-VOICE",
      category,
      price,
      stock: 3,
      active: true,
      image,
      description,
      sizes,
      colors: ["Qora"],
    };
    upsertProduct(product);
    const row: AddedProduct = { id, name: product.name, price, image, description, sizes, category };
    setAdded((rows) => (rows.some((item) => item.id === id) ? rows.map((item) => (item.id === id ? row : item)) : [row, ...rows]));
    setEditingId(id);
    toast("success", "Mahsulot qo'shildi");
  }

  function remove(id: string) {
    removeProduct(id);
    setAdded((rows) => rows.filter((item) => item.id !== id));
    if (editingId === id) startNew();
    toast("success", "Mahsulot o'chirildi");
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#eef3f9]">
      <div className="shrink-0">
        <EditorTop />
      </div>
      <div className={cn("grid min-h-0 flex-1 gap-2.5 p-2.5", open ? "grid-cols-[minmax(0,1fr)_400px]" : "grid-cols-1")}>
        <div className="relative min-h-0 overflow-hidden rounded-[20px] bg-[#f7f9fc] shadow-sm ring-1 ring-slate-200/60">
          <div className="overflow-hidden rounded-[16px] bg-white">
            <SiteHeader phone="+998 90 123 45 67" />
            <HeroBanner compact />
            <SelectionFrame label="Mahsulotlar">
              <div className="px-4 pb-4 pt-3">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[20px] font-bold tracking-tight text-ink">Ommabop mahsulotlar</h3>
                  <Link href="/studio/mahsulotlar" className="text-[13px] font-medium text-primary">Barchasini ko&apos;rish →</Link>
                </div>
                <div className="grid grid-cols-5 gap-3">
                  {SHOWCASE.map((product) => (
                    <article key={product.name}>
                      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                        <Image src={product.image} alt="" fill className="object-cover" sizes="180px" />
                        <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-slate-400">
                          <Heart className="size-3.5" />
                        </span>
                      </div>
                      <div className="mt-2 truncate text-[13px] font-medium text-ink">{product.name}</div>
                      <div className="text-[13px] text-slate-500">{som(product.price)}</div>
                    </article>
                  ))}
                  <button
                    type="button"
                    onClick={startNew}
                    className="grid place-items-center rounded-2xl border border-dashed border-primary/40 bg-primary-soft/40 text-center text-primary"
                  >
                    <Plus className="size-6" />
                    <span className="mt-2 px-3 text-[13px] font-medium leading-snug">Yangi mahsulot qo&apos;shish</span>
                  </button>
                </div>
              </div>
            </SelectionFrame>
          </div>

          <div className="absolute inset-x-3 bottom-3 z-30">
            <div className="mb-2 flex items-end gap-2">
              <Advisor size={44} />
              <div className="max-w-[420px] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[13px] leading-snug text-ink shadow-md ring-1 ring-slate-200/80">
                Qo&apos;shdim. Rasmini yuklaysizmi?
                <br />
                Keyingisini ayting yoki &quot;bo&apos;ldi&quot; deng.
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80">
              <AudioLines className="size-4 shrink-0 text-primary" />
              <p className="min-w-0 flex-1 truncate text-[13px] italic text-slate-500">
                &quot;Qora kechki ko&apos;ylak, 350 ming, o&apos;lchamlari S, M, L&quot;
              </p>
              <Waveform count={16} className="shrink-0" />
              <button
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-white shadow-md"
                aria-label="Tinglash"
                onClick={() => toast("info", "Tinglayapman...")}
              >
                <Mic className="size-5" />
              </button>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#ff3b30]">
                <span className="size-1.5 rounded-full bg-[#ff3b30]" /> Tinglayapman...
              </span>
              <span className="text-[13px] tabular-nums text-muted">0:04</span>
            </div>
          </div>
          {!open ? (
            <button type="button" onClick={() => setOpen(true)} className="absolute right-3 top-3 z-30 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-primary shadow ring-1 ring-slate-200">
              Yangi mahsulot
            </button>
          ) : null}
        </div>

        {open ? (
          <aside className="flex min-h-0 flex-col overflow-hidden rounded-[20px] bg-white shadow-sm ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                <Tag className="size-4 text-primary" /> Yangi mahsulot (ovozdan)
              </h2>
              <button type="button" aria-label="Yopish" onClick={() => setOpen(false)} className="grid size-7 place-items-center rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="size-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
              <div className="grid grid-cols-[108px_minmax(0,1fr)] gap-3">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="relative grid min-h-[128px] place-items-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 px-2 text-center text-slate-500 hover:border-primary hover:text-primary"
                >
                  {preview ? <Image src={preview} alt="" fill className="object-cover" sizes="120px" /> : null}
                  <span className={cn("relative", preview && "rounded-lg bg-white/85 px-1 py-1")}>
                    <Camera className="mx-auto size-5" />
                    <span className="mt-1 block text-[12px] font-semibold">Rasm yuklash</span>
                    <span className="mt-0.5 block text-[10px] leading-tight text-muted">JPG, PNG (maks. 10 MB)</span>
                  </span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      setPreview(URL.createObjectURL(file));
                    }}
                  />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium text-muted">Mahsulot nomi</span>
                    <input value={name} onChange={(event) => setName(event.target.value)} className="h-9 w-full rounded-lg border border-line px-2.5 text-[13px] outline-none focus:border-primary" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium text-muted">Narx</span>
                    <input value={priceText} onChange={(event) => setPriceText(event.target.value)} className="h-9 w-full rounded-lg border border-line px-2.5 text-[13px] outline-none focus:border-primary" />
                  </label>
                  <div>
                    <span className="mb-1 block text-[11px] font-medium text-muted">O&apos;lchamlar</span>
                    <div className="flex flex-wrap items-center gap-1">
                      {sizes.map((size) => (
                        <span key={size} className="inline-flex h-7 items-center gap-0.5 rounded-lg border border-line bg-white px-1.5 text-[12px] font-medium text-ink">
                          {size}
                          <button type="button" aria-label={`${size} ni olib tashlash`} onClick={() => setSizes((current) => current.filter((item) => item !== size))} className="text-slate-400">
                            <X className="size-3" />
                          </button>
                        </span>
                      ))}
                      <button type="button" aria-label="O'lcham qo'shish" onClick={addSize} className="grid size-7 place-items-center rounded-lg border border-dashed border-line text-slate-500 hover:border-primary hover:text-primary">
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-medium text-muted">Kategoriya</span>
                    <span className="relative block">
                      <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-9 w-full appearance-none rounded-lg border border-line bg-white px-2.5 pr-7 text-[13px] outline-none focus:border-primary">
                        {["Ko'ylaklar", "Kostyumlar", "Aksessuar", "Sumkalar"].map((item) => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                    </span>
                  </label>
                </div>
              </div>

              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-muted">Mahsulot tavsifi</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-medium text-primary">
                    <Sparkles className="size-3" /> AI yozdi — tahrirlash mumkin
                  </span>
                </div>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-line px-3 py-2 text-[13px] leading-snug outline-none focus:border-primary"
                />
              </div>

              <div className="mt-3 flex gap-2">
                <button type="button" onClick={save} className={cn(primaryBtn, "flex-1")}>
                  <Check className="size-4" /> Saqlash
                </button>
                <button type="button" onClick={resetDraft} className={ghostBtn}>
                  <X className="size-4" /> Bekor qilish
                </button>
              </div>

              <div className="mt-4 border-t border-line pt-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
                    <Layers className="size-4 text-slate-400" /> Qo&apos;shilgan mahsulotlar ({added.length})
                  </h3>
                  <Link href="/studio/mahsulotlar" className="shrink-0 text-[12px] font-medium text-primary">Barchasini ko&apos;rish →</Link>
                </div>
                <ul className="space-y-2">
                  {added.map((item) => (
                    <li key={item.id} className="flex items-center gap-2">
                      <span className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        <Image src={item.image} alt="" fill className="object-cover" sizes="40px" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] font-medium text-ink">{item.name}</div>
                        <div className="text-[12px] text-muted">{som(item.price)}</div>
                      </div>
                      <button type="button" aria-label="Tahrirlash" onClick={() => load(item)} className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-ink">
                        <Pencil className="size-4" />
                      </button>
                      <button type="button" aria-label="O'chirish" onClick={() => remove(item.id)} className="grid size-8 place-items-center rounded-lg text-red-400 hover:bg-red-50">
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

export function VoiceStates() {
  const [permission, setPermission] = useState<"ask" | "granted" | "denied">("ask");
  const [typing, setTyping] = useState<null | "perm" | "miss" | "noise">(null);
  const [retry, setRetry] = useState<null | "miss" | "noise">(null);
  const [note, setNote] = useState("");

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[radial-gradient(circle_at_top,#f8fbff,#e7f0fb_72%)] px-5 pb-4 pt-4">
      <p className="mb-3 shrink-0 text-center text-[15px] text-slate-500">
        Ovozli rejimda uchraydigan asosiy holatlar va foydalanuvchi ko&apos;radigan ekranlar.
      </p>
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-4">
        <article className="flex min-h-0 flex-col rounded-[22px] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">1</span>
            <h2 className="text-[16px] font-semibold text-ink">Mikrofonga ruxsat</h2>
          </header>
          <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_0.9fr] items-center gap-3">
            <div className="rounded-xl border border-line bg-white p-3 shadow-sm">
              <div className="mb-2 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="px-1 text-center">
                <Mic className="mx-auto size-5 text-primary" />
                <p className="mt-1 text-[12px] font-medium leading-snug text-ink">
                  {permission === "granted"
                    ? "Mikrofondan foydalanishga ruxsat berildi"
                    : permission === "denied"
                      ? "Mikrofon bloklandi"
                      : "saytstudio.uz sizning mikrofoningizdan foydalanmoqchi"}
                </p>
                <div className="mt-2 flex justify-center gap-1.5">
                  <button type="button" onClick={() => setPermission("denied")} className="h-7 rounded-md bg-slate-100 px-2.5 text-[11px] font-medium text-slate-600">Bloklash</button>
                  <button type="button" onClick={() => setPermission("granted")} className="h-7 rounded-md bg-primary px-2.5 text-[11px] font-semibold text-white">Ruxsat berish</button>
                </div>
              </div>
            </div>
            <p className="text-[12px] leading-snug text-muted">
              Ovoz bilan javob berish uchun mikrofon ruxsat bering. Bu faqat sizning javobingizni eshitish uchun kerak.
            </p>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setPermission("granted")} className={cn(primaryBtn, "flex-1")}>
              <Check className="size-4" /> {permission === "granted" ? "Ruxsat berildi" : "Ruxsat berish"}
            </button>
            <button type="button" onClick={() => setTyping((value) => (value === "perm" ? null : "perm"))} className={cn(ghostBtn, "flex-1")}>
              <Keyboard className="size-4" /> Yozib javob berish
            </button>
          </div>
          {typing === "perm" ? (
            <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Javobingizni yozing" className="mt-2 h-9 rounded-lg border border-line px-3 text-sm outline-none focus:border-primary" />
          ) : null}
        </article>

        <article className="flex min-h-0 flex-col rounded-[22px] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">2</span>
            <h2 className="text-[16px] font-semibold text-ink">Tinglayapman</h2>
          </header>
          <div className="grid flex-1 place-items-center">
            <div className="text-center">
              <div className="flex items-center justify-center gap-4">
                <Waveform count={10} />
                <span className="grid size-[84px] place-items-center rounded-full bg-primary text-white shadow-[0_12px_28px_rgba(0,96,255,0.35)]">
                  <Mic className="size-9" />
                </span>
                <Waveform count={10} />
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#ff3b30]">
                <span className="size-1.5 rounded-full bg-[#ff3b30]" /> Tinglayapman...
              </p>
            </div>
          </div>
        </article>

        <article className="flex min-h-0 flex-col rounded-[22px] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">3</span>
            <h2 className="text-[16px] font-semibold text-ink">O&apos;ylayapman</h2>
          </header>
          <div className="grid flex-1 place-items-center text-center">
            <div>
              <div className="flex items-center justify-center gap-3">
                <Advisor size={72} />
                <div className="rounded-2xl rounded-bl-md bg-[#f3f6fb] px-4 py-3 shadow-sm">
                  <span className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-primary" />
                    <span className="size-2.5 rounded-full bg-primary/70" />
                    <span className="size-2.5 rounded-full bg-primary/40" />
                  </span>
                </div>
              </div>
              <p className="mt-4 text-[13px] text-muted">Javobingizni yozyapman...</p>
            </div>
          </div>
        </article>

        <article className="flex min-h-0 flex-col rounded-[22px] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">4</span>
            <h2 className="text-[16px] font-semibold text-ink">Tushunmadim</h2>
          </header>
          <div className="flex flex-1 items-center gap-3">
            <Advisor size={64} />
            <div className="rounded-2xl rounded-tl-md bg-[#f3f6fb] px-3.5 py-3 text-[13px] leading-snug text-ink">
              {retry === "miss"
                ? "Yana eshityapman. Qisqaroq ayting."
                : "Kechirasiz, yaxshi eshitmadim. Yana bir bor ayta olasizmi?"}
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setRetry("miss")} className={cn(primaryBtn, "flex-1 rounded-full")}>
              <RotateCcw className="size-4" /> Qayta gapirish
            </button>
            <button type="button" onClick={() => setTyping((value) => (value === "miss" ? null : "miss"))} className={cn(ghostBtn, "flex-1 rounded-full")}>
              <Keyboard className="size-4" /> Yozib yuborish
            </button>
          </div>
          {typing === "miss" ? (
            <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Javobingizni yozing" className="mt-2 h-9 rounded-lg border border-line px-3 text-sm outline-none focus:border-primary" />
          ) : null}
        </article>

        <article className="flex min-h-0 flex-col rounded-[22px] bg-[#fff8ee] p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] ring-1 ring-amber-100">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">5</span>
            <h2 className="text-[16px] font-semibold text-ink">Shovqin ko&apos;p</h2>
          </header>
          <div className="grid flex-1 place-items-center text-center">
            <div>
              <div className="relative mx-auto grid h-16 w-40 place-items-center">
                <Waveform count={12} bar="bg-amber-500" className="opacity-90" />
                <span className="absolute grid size-10 place-items-center rounded-full bg-amber-100 text-amber-600 ring-4 ring-[#fff8ee]">
                  <AlertTriangle className="size-5" />
                </span>
              </div>
              <p className="mx-auto mt-3 max-w-[280px] text-[14px] font-medium leading-snug text-ink">
                {retry === "noise"
                  ? "Yana urinib ko'ring — tinchroq joyda gapiring."
                  : "Atrofda shovqin ko'p — tinchroq joyda gapiring yoki yozib yuboring."}
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setRetry("noise")} className={cn(primaryBtn, "flex-1 rounded-full")}>
              <RotateCcw className="size-4" /> Qayta gapirish
            </button>
            <button type="button" onClick={() => setTyping((value) => (value === "noise" ? null : "noise"))} className={cn(ghostBtn, "flex-1 rounded-full")}>
              <Keyboard className="size-4" /> Yozib yuborish
            </button>
          </div>
          {typing === "noise" ? (
            <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Javobingizni yozing" className="mt-2 h-9 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-primary" />
          ) : null}
        </article>

        <article className="flex min-h-0 flex-col rounded-[22px] bg-[#f1fbf4] p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] ring-1 ring-emerald-100">
          <header className="mb-3 flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white">6</span>
            <h2 className="text-[16px] font-semibold text-ink">Tugadi</h2>
          </header>
          <div className="grid flex-1 place-items-center text-center">
            <div>
              <div className="relative mx-auto size-16">
                <Sparkles className="absolute -left-3 -top-1 size-4 text-emerald-500" />
                <Sparkles className="absolute -right-3 top-2 size-3.5 text-emerald-400" />
                <span className="grid size-16 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_10px_24px_rgba(22,163,74,0.35)]">
                  <Check className="size-8" strokeWidth={3} />
                </span>
              </div>
              <h3 className="mt-3 text-[20px] font-bold text-ink">Saytingiz tayyor!</h3>
              <p className="mt-1 text-[13px] text-muted">12 ta savolga javob berildi, 2 tasi qoldi.</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Link href="/studio" className={cn(primaryBtn, "flex-1 rounded-full")}>
              <Eye className="size-4" /> Ko&apos;rib chiqish
            </Link>
            <Link href="/ovoz/savol" className={cn(ghostBtn, "flex-1 rounded-full")}>
              <ArrowRight className="size-4" /> Qolganlarini to&apos;ldirish
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
