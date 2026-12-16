"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BarChart3,
  Bell,
  Bold,
  Bot,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Crop,
  Crown,
  Eye,
  EyeOff,
  Gift,
  Globe,
  GripVertical,
  Hand,
  Headphones,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  Italic,
  Keyboard,
  LayoutGrid,
  Link2,
  List,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Mic,
  Monitor,
  MoreHorizontal,
  Move,
  Package,
  Palette,
  Paperclip,
  Pause,
  Pencil,
  Percent,
  Phone,
  Pipette,
  Plus,
  Rocket,
  Search,
  Send,
  Settings,
  Share2,
  Shield,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Tag,
  Trash2,
  Truck,
  Type,
  User,
  Users,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { Logo } from "./logo";
import { OwnerTabs } from "./owner-tabs";
import { StatusBar } from "./device";
import { photos } from "@/lib/data/seed";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";

function Toggle({ on, onClick }: { on: boolean; onClick?: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`relative h-[22px] w-10 shrink-0 rounded-full transition ${on ? "bg-primary" : "bg-slate-300"}`}>
      <span className={`absolute top-[2px] size-[18px] rounded-full bg-white shadow ${on ? "left-[18px]" : "left-[2px]"}`} />
    </button>
  );
}

function Seg({ items, value, onChange }: { items: string[]; value: string; onChange?: (value: string) => void }) {
  return (
    <div className="grid rounded-full bg-slate-100 p-1" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <button key={item} type="button" onClick={() => onChange?.(item)} className={`h-8 rounded-full text-[12px] font-semibold ${value === item ? "bg-primary text-white shadow-sm" : "text-slate-500"}`}>{item}</button>
      ))}
    </div>
  );
}

const field = "h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-ink outline-none focus:border-primary";

function Label({ children }: { children: ReactNode }) {
  return <div className="mb-1 mt-2 text-[11px] font-medium text-slate-500">{children}</div>;
}

function SavedTop() {
  return (
    <div className="flex items-center gap-1 px-2.5">
      <ChevronLeft className="size-5 shrink-0" />
      <span className="grid size-6 place-items-center rounded-md bg-slate-100"><ShoppingBag className="size-3.5" /></span>
      <span className="text-[13px] font-bold">ModaUZ</span>
      <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600"><Check className="size-3" /> Saqlandi</span>
      <span className="inline-flex items-center gap-0.5 rounded-full bg-primary px-2 py-1 text-[10px] font-semibold text-white">Chop etish <Rocket className="size-3" /></span>
    </div>
  );
}

function LiveTop({ publish = false }: { publish?: boolean }) {
  return (
    <div className="flex items-center gap-1.5 px-3">
      <ChevronLeft className="size-5 shrink-0" />
      <span className="grid size-6 place-items-center rounded-md bg-white shadow-sm"><ShoppingBag className="size-3.5" /></span>
      <span className="text-[13px] font-bold">ModaUZ</span>
      <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600"><Check className="size-3" /> Sayt ishlayapti</span>
      {publish ? <span className="rounded-full bg-primary px-2 py-1 text-[10px] font-semibold text-white">Chop etish</span> : <Bell className="size-4" />}
    </div>
  );
}

function MenuLive() {
  return (
    <div className="flex items-center gap-1.5 px-3">
      <Menu className="size-5" />
      <span className="grid size-6 place-items-center rounded-md bg-white shadow-sm"><ShoppingBag className="size-3.5" /></span>
      <span className="text-[13px] font-bold">ModaUZ</span>
      <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600"><Check className="size-3" /> Sayt ishlayapti</span>
      <Bell className="size-4" />
    </div>
  );
}

function StudioTop({ mode = "save" }: { mode?: "save" | "close" | "menu" }) {
  return (
    <div className="flex items-center gap-1 px-2">
      <ChevronLeft className="size-5 shrink-0" />
      <Logo size={20} compact />
      <span className="ml-auto flex items-center gap-2">
        {mode === "save" ? <span className="rounded-full bg-primary px-3 py-1 text-[12px] font-semibold text-white">Saqlash</span> : null}
        {mode === "close" ? <X className="size-5 text-slate-500" /> : null}
        {mode === "menu" ? <><Bell className="size-4" /><Menu className="size-5" /></> : null}
      </span>
    </div>
  );
}

function HeroCard({ height = 132, title = "Zamonaviy ayollar kiyimlari", sub = "Yangi kolleksiya endi do'konda", cta = "Katalogni ko'rish →" }: { height?: number; title?: string; sub?: string; cta?: string }) {
  return (
    <div className="mx-2.5 overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center gap-1.5 px-2 py-1.5 text-[11px]">
        <ShoppingBag className="size-3.5" /><b>ModaUZ</b>
        <span className="ml-auto flex items-center gap-2 text-slate-500">
          <Search className="size-3.5" />
          <span className="relative"><ShoppingBag className="size-3.5" /><i className="absolute -right-1.5 -top-1.5 grid size-3.5 place-items-center rounded-full bg-primary text-[8px] not-italic font-bold text-white">2</i></span>
          <Menu className="size-3.5" />
        </span>
      </div>
      <div className="relative bg-[#0c3b4c] text-white" style={{ height }}>
        <img src="/design/model.jpg" alt="" className="absolute inset-y-0 right-0 h-full w-[58%] object-cover object-[center_20%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16324f] via-[#16324f]/90 to-transparent" />
        <div className="relative z-10 max-w-[62%] p-3">
          <div className="text-[15px] font-bold leading-[1.15]">{title}</div>
          <div className="mt-1 text-[10px] text-white/80">{sub}</div>
          <span className="mt-2 inline-flex rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-ink">{cta}</span>
        </div>
      </div>
    </div>
  );
}

function Sheet({ top = "248px", title, sub, children }: { top?: string; title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="absolute inset-x-2 bottom-2 z-20 flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.18)]" style={{ top }}>
      <div className="flex items-start gap-2 px-3.5 pt-3">
        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-bold leading-tight text-ink">{title}</div>
          {sub ? <p className="text-[11px] leading-snug text-muted">{sub}</p> : null}
        </div>
        <X className="mt-0.5 size-4 shrink-0 text-slate-400" />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-3.5 pb-3 pt-2">{children}</div>
    </div>
  );
}

function IconTile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary ${className}`}>{children}</span>;
}

function AppPhone({ children, tab, badge }: { children: ReactNode; tab: string; badge?: number }) {
  return (
    <div className="relative h-full overflow-hidden bg-[#f4f7fb]">
      <StatusBar />
      {children}
      <OwnerTabs active={tab} badge={badge} />
    </div>
  );
}

function Wave({ className = "text-primary" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 36" className={`h-8 w-44 ${className}`} fill="currentColor" aria-hidden>
      {Array.from({ length: 28 }).map((_, i) => {
        const h = 8 + ((i * 17) % 24);
        return <rect key={i} x={i * 6.4} y={(36 - h) / 2} width="3" height={h} rx="1.5" opacity={0.35 + (i % 5) * 0.12} />;
      })}
    </svg>
  );
}

function RobotFace({ big = false }: { big?: boolean }) {
  return (
    <span className={`grid place-items-center rounded-2xl bg-primary text-white ${big ? "size-14" : "size-8"}`}>
      <Bot className={big ? "size-8" : "size-4"} />
    </span>
  );
}

function CuteRobot({ mood = "smile" }: { mood?: "smile" | "think" | "cheer" }) {
  return (
    <div className="relative mx-auto h-28 w-28">
      <div className="absolute inset-x-6 bottom-0 h-16 rounded-[24px] bg-white shadow-md" />
      <div className="absolute left-1/2 top-2 h-14 w-16 -translate-x-1/2 rounded-[18px] border border-slate-200 bg-white shadow">
        <span className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary" />
        <span className="absolute left-3 top-5 size-3 rounded-full bg-primary" />
        <span className="absolute right-3 top-5 size-3 rounded-full bg-primary" />
        <span className="absolute left-1/2 top-9 h-1.5 w-5 -translate-x-1/2 rounded-full border-b-2 border-primary" />
      </div>
      {mood === "think" ? <span className="absolute -right-1 top-0 grid size-7 place-items-center rounded-full bg-white text-sm shadow">?</span> : null}
      {mood === "cheer" ? <span className="absolute -right-1 top-0 grid size-7 place-items-center rounded-full bg-emerald-500 text-white shadow"><Check className="size-4" /></span> : null}
    </div>
  );
}

function Social({ kind }: { kind: "ig" | "tg" | "wa" | "fb" | "yt" | "g" }) {
  const map = {
    ig: ["#E1306C", "IG"],
    tg: ["#2AABEE", "TG"],
    wa: ["#25D366", "WA"],
    fb: ["#1877F2", "f"],
    yt: ["#FF0033", "YT"],
    g: ["#4285F4", "G"],
  } as const;
  const [color, text] = map[kind];
  return <span className="grid size-8 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: color }}>{text}</span>;
}

export function HeroSheet() {
  const router = useRouter();
  const { patchSection, toast } = useApp();
  const [title, setTitle] = useState("Zamonaviy ayollar kiyimlari");
  const [text, setText] = useState("Yangi kolleksiya endi do'konda");
  const [button, setButton] = useState("Katalogni ko'rish");
  const [tab, setTab] = useState("Kontent");
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <div className="mt-2"><HeroCard title={title} sub={text} cta={`${button} →`} /></div>
      <Sheet top="236px" title="Bosh qism">
        <Seg items={["Kontent", "Dizayn"]} value={tab} onChange={(value) => { setTab(value); if (value === "Dizayn") router.push("/m/p/56/2"); }} />
        <Label>Sarlavha</Label>
        <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} />
        <Label>Matn</Label>
        <input className={field} value={text} onChange={(e) => setText(e.target.value)} />
        <Label>Tugma matni</Label>
        <input className={field} value={button} onChange={(e) => setButton(e.target.value)} />
        <Label>Rasm</Label>
        <div className="flex items-center gap-2">
          <img src={photos.woman} alt="" className="size-12 rounded-lg object-cover" />
          <Link href="/m/p/56/3" className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-xl border text-[12px] font-medium"><ImageIcon className="size-3.5" /> Almashtirish</Link>
          <button onClick={() => { patchSection("hero", { title, text, button }); toast("success", "Saqlandi"); }} className="inline-flex h-9 items-center gap-1 rounded-xl border px-2 text-[12px] font-medium"><Crop className="size-3.5" /> Kesish</button>
        </div>
      </Sheet>
    </div>
  );
}

export function DesignSheet() {
  const router = useRouter();
  const { style, patchStyle } = useApp();
  const layouts = ["left", "right", "full", "center"] as const;
  const [height, setHeight] = useState("O'rta");
  const [dim, setDim] = useState(true);
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <div className="mt-2"><HeroCard /></div>
      <Sheet top="236px" title="Bosh qism">
        <Seg items={["Kontent", "Dizayn"]} value="Dizayn" onChange={(value) => { if (value === "Kontent") router.push("/m/p/56/1"); }} />
        <Label>Joylashuv (layout)</Label>
        <div className="grid grid-cols-2 gap-2">
          {layouts.map((layout) => (
            <button key={layout} type="button" onClick={() => patchStyle({ heroLayout: layout })} className={`relative h-16 overflow-hidden rounded-xl border bg-white p-1.5 ${style.heroLayout === layout ? "border-primary ring-1 ring-primary" : "border-line"}`}>
              {layout === "left" ? <span className="flex h-full gap-1"><span className="w-1/2 rounded bg-slate-200" /><span className="flex w-1/2 flex-col justify-center gap-1"><i className="h-1.5 w-full rounded bg-slate-300" /><i className="h-1.5 w-2/3 rounded bg-slate-200" /></span></span> : null}
              {layout === "right" ? <span className="flex h-full gap-1"><span className="flex w-1/2 flex-col justify-center gap-1"><i className="h-1.5 w-full rounded bg-slate-300" /><i className="h-1.5 w-2/3 rounded bg-slate-200" /></span><span className="w-1/2 rounded bg-slate-200" /></span> : null}
              {layout === "full" ? <span className="block h-full rounded bg-slate-200" /> : null}
              {layout === "center" ? <span className="flex h-full flex-col items-center justify-center gap-1"><i className="h-1.5 w-2/3 rounded bg-slate-300" /><i className="h-6 w-1/2 rounded bg-slate-200" /></span> : null}
              {style.heroLayout === layout ? <Check className="absolute right-1 top-1 size-3.5 text-primary" /> : null}
            </button>
          ))}
        </div>
        <Label>Balandlik</Label>
        <Seg items={["Kichik", "O'rta", "To'liq"]} value={height} onChange={setHeight} />
        <div className="mt-3 flex items-center gap-2 text-[13px]">
          <Sparkles className="size-4 text-slate-400" />
          <span className="flex-1">Rasm ustida qoraytirish</span>
          <Toggle on={dim} onClick={() => setDim(!dim)} />
        </div>
      </Sheet>
    </div>
  );
}

export function ImageSheet() {
  const rows = [
    [Camera, "Kamera", "Hozir suratga olish"],
    [ImageIcon, "Galereya", "Telefoningizdan rasm tanlash"],
    [Search, "Bepul rasmlar", "Mualliflik huquqi yo'q rasmlar"],
    [Wand2, "Fonni olib tashlash (AI)", "Rasm fonini avtomatik o'chirish"],
  ] as const;
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <div className="mt-2 opacity-90"><HeroCard height={150} /></div>
      <div className="absolute inset-0 top-[250px] bg-gradient-to-b from-transparent to-black/10" />
      <Sheet top="250px" title="Rasmni almashtirish">
        {rows.map(([Icon, title, sub]) => (
          <button key={title} type="button" className="mb-2 flex w-full items-center gap-2 rounded-2xl border border-slate-100 px-2 py-2 text-left">
            <IconTile><Icon className="size-4" /></IconTile>
            <span className="min-w-0 flex-1"><span className="block text-[13px] font-semibold">{title}</span><span className="block text-[11px] text-muted">{sub}</span></span>
            <ChevronRight className="size-4 text-slate-300" />
          </button>
        ))}
        <button type="button" className="mb-2 flex w-full items-center gap-2 rounded-2xl bg-red-50 px-2 py-2 text-left text-danger">
          <span className="grid size-9 place-items-center rounded-xl bg-red-100"><Trash2 className="size-4" /></span>
          <span><span className="block text-[13px] font-semibold">O&apos;chirish</span><span className="block text-[11px]">Joriy rasmni butunlay o&apos;chirish</span></span>
        </button>
        <Link href="/m/p/56/1" className="flex h-10 items-center justify-center rounded-xl border border-primary text-[13px] font-semibold text-primary">Bekor qilish</Link>
      </Sheet>
    </div>
  );
}

const categories = [
  [Tag, "Aksiya banneri", "Chegirma va yangiliklar uchun", true],
  [ImageIcon, "Galereya", "Rasm va ishlaringiz ko'rgazmasi", false],
  [Info, "Savol-javob (FAQ)", "Mijozlar tez-tez so'raydigan savollar", false],
  [MapPin, "Aloqa va xarita", "Manzil, telefon va xarita bilan", false],
  [Star, "Mijozlar fikri", "Mijozlaringiz sharhlari va baholari", false],
  [PlayIcon, "Video", "Tanishtiruv yoki reklama video", false],
] as const;

function PlayIcon(props: { className?: string }) {
  return <span className={props.className}>▶</span>;
}

export function AddCategory() {
  const [q, setQ] = useState("");
  const list = categories.filter((item) => item[1].toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="h-full bg-white">
      <StatusBar />
      <div className="flex items-start justify-between px-4">
        <div>
          <h1 className="text-[22px] font-bold">Bo&apos;lim qo&apos;shish</h1>
          <p className="text-[12px] text-muted">Saytingizga yangi bo&apos;lim qo&apos;shing.</p>
        </div>
        <Link href="/m/p/55/2"><X className="size-5 text-slate-400" /></Link>
      </div>
      <div className="mx-4 mt-3 flex h-10 items-center gap-2 rounded-xl border px-3 text-[13px] text-muted">
        <Search className="size-4" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Bo'lim nomi yoki maqsadini qidiring..." className="w-full outline-none placeholder:text-slate-400" />
      </div>
      <div className="mt-3 space-y-2 px-4">
        {list.map(([Icon, title, sub, hot]) => (
          <Link key={title} href={hot ? "/m/p/57/2" : "/m/p/57/3"} className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 ${hot ? "border-primary/30 bg-primary-soft" : "border-slate-100"}`}>
            <IconTile><Icon className="size-4" /></IconTile>
            <span className="min-w-0 flex-1"><span className="block text-[14px] font-semibold">{title}</span><span className="block text-[11px] text-muted">{sub}</span></span>
            <ChevronRight className="size-4 text-slate-300" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function AddVariant() {
  const [sel, setSel] = useState(0);
  const cards = [
    { title: "Mavsumiy chegirmalar!", sub: "Barcha kiyimlarga -30%", cta: "Batafsil →", tone: "bg-[#12324f] text-white", badge: "-30%", image: photos.woman },
    { title: "Yangi kolleksiya", sub: "Endi do'konda!", cta: "Ko'rish →", tone: "bg-[#fde8ea] text-ink", badge: "NEW", image: photos.rack },
    { title: "Maxsus aksiya", sub: "2 ta mahsulot olsangiz 3-chisi bepul!", cta: "Batafsil →", tone: "bg-[#e7f8ee] text-ink", badge: "2+1", image: photos.bag },
    { title: "Chegirma haftaligi", sub: "Sevimli mahsulotlar arzonroq!", cta: "Ko'rish →", tone: "bg-[#1a1a1a] text-white", badge: "-50%", image: photos.hoodie },
  ];
  return (
    <div className="h-full bg-white">
      <StatusBar />
      <div className="flex items-center gap-2 px-3">
        <Link href="/m/p/57/1"><ChevronLeft className="size-5" /></Link>
        <div className="flex-1 text-center">
          <div className="text-[16px] font-bold">Aksiya banneri</div>
          <div className="text-[11px] text-muted">Aksiya uchun mos dizaynni tanlang.</div>
        </div>
        <Link href="/m/p/57/1"><X className="size-5 text-slate-400" /></Link>
      </div>
      <div className="mt-2 space-y-2 px-3">
        {cards.map((card, index) => (
          <button key={card.title} type="button" onClick={() => setSel(index)} className={`relative block w-full overflow-hidden rounded-2xl border-2 text-left ${sel === index ? "border-primary" : "border-transparent"}`}>
            <div className={`flex h-[92px] items-center ${card.tone}`}>
              <div className="flex-1 p-3">
                <div className="text-[15px] font-bold leading-tight">{card.title}</div>
                <div className="text-[11px] opacity-80">{card.sub}</div>
                <span className="mt-1 inline-flex rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-ink">{card.cta}</span>
              </div>
              <img src={card.image} alt="" className="h-full w-24 object-cover" />
              <span className="absolute right-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">{card.badge}</span>
            </div>
            {sel === index ? <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-primary text-white"><Check className="size-3" /></span> : null}
          </button>
        ))}
      </div>
      <Link href="/m/p/57/3" className="mx-3 mt-3 flex h-11 items-center justify-center rounded-xl bg-primary font-semibold text-white">Davom etish</Link>
    </div>
  );
}

export function AddPlace() {
  const { addSection, newId, toast } = useApp();
  const rows = [
    [Type, "Sarlavha"],
    [Home, "Bosh qism"],
    [null, "slot"],
    [Package, "Mahsulotlar"],
    [LayoutGrid, "Toifalar"],
    [Zap, "Afzalliklar"],
    [Info, "Biz haqimizda"],
    [Phone, "Aloqa"],
    [CreditCard, "Pastki qism"],
  ] as const;
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <div className="flex items-start gap-2 px-3">
        <Link href="/m/p/57/2"><ChevronLeft className="mt-1 size-5" /></Link>
        <div className="flex-1">
          <h1 className="text-[20px] font-bold leading-tight">Qayerga qo&apos;yilsin?</h1>
          <p className="text-[11px] text-muted">Yangi bo&apos;limni saytingizda qaysi joyga joylashtirishni tanlang.</p>
        </div>
        <X className="size-5 text-slate-400" />
      </div>
      <div className="mt-2 flex-1 space-y-1.5 overflow-hidden px-3">
        {rows.map(([Icon, label]) => label === "slot" ? (
          <div key="slot" className="flex h-10 items-center justify-center rounded-xl border border-dashed border-primary text-[13px] font-semibold text-primary">+ Shu yerga</div>
        ) : (
          <div key={label} className="flex h-10 items-center gap-2 rounded-xl border border-slate-100 px-3 text-[13px] font-medium">
            {Icon ? <Icon className="size-4 text-slate-500" /> : null}
            <span className="flex-1">{label}</span>
            <GripVertical className="size-4 text-slate-300" />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          addSection({ id: newId("sec"), type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Mavsumiy chegirmalar!", text: "Barcha kiyimlarga -30%", button: "Batafsil" } });
          toast("success", "Bo'lim qo'shildi");
        }}
        className="mx-3 mb-4 flex h-11 items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"
      >
        <Plus className="size-4" /> Qo&apos;shish
      </button>
    </div>
  );
}

export function ColorsPhone() {
  const { style, patchStyle } = useApp();
  const palettes = [
    ["kok", "Ko'k biznes", ["#0060FF", "#8eb6ff", "#dbe8ff"]],
    ["bordo", "Bordo moda", ["#7A1F3D", "#c47a90", "#f3d5dc"]],
    ["oltin", "Qora va oltin", ["#111111", "#C6A15B", "#f3e6c8"]],
    ["yashil", "Yashil tabiiy", ["#1F7A4D", "#8dceab", "#d9f3e4"]],
    ["olov", "Olovrang", ["#E85D04", "#f0a36a", "#fde6d4"]],
  ] as const;
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <div className="mt-2"><HeroCard height={150} /></div>
      <div className="mt-2 flex justify-center gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={`size-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-slate-300"}`} />)}</div>
      <Sheet top="268px" title="Ranglar" sub="Saytingiz uchun tayyor rang mavzulari.">
        <div className="mb-2 flex justify-center"><span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600"><Check className="size-3" /> Yaxshi o&apos;qiladi</span></div>
        <div className="flex gap-2 overflow-hidden">
          {palettes.map(([id, name, colors]) => (
            <button key={id} type="button" onClick={() => patchStyle({ paletteId: id, primary: colors[0] })} className={`w-[62px] shrink-0 rounded-xl border-2 p-1 ${style.paletteId === id ? "border-primary" : "border-transparent"}`}>
              <span className="relative grid grid-cols-2 gap-0.5 overflow-hidden rounded-lg">
                <i className="col-span-2 h-5" style={{ background: colors[0] }} />
                <i className="h-4" style={{ background: colors[1] }} />
                <i className="h-4" style={{ background: colors[2] }} />
                {style.paletteId === id ? <Check className="absolute right-0.5 top-0.5 size-3 text-white" /> : null}
              </span>
              <span className="mt-1 block text-center text-[9px] leading-tight font-medium">{name}</span>
            </button>
          ))}
        </div>
        <Link href="/m/p/58/2" className="mt-3 flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px] font-medium"><Palette className="size-4 text-primary" /> O&apos;z rangingiz <ChevronRight className="ml-auto size-4 text-slate-300" /></Link>
      </Sheet>
    </div>
  );
}

export function ColorWheel() {
  const { patchStyle, toast } = useApp();
  const [hex, setHex] = useState("#0060FF");
  const recent = ["#0060FF", "#14b8a6", "#0ea5e9", "#1e293b", "#166534", "#7f1d1d", "#a16207"];
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <div className="mt-2 opacity-70"><HeroCard height={70} /></div>
      <Sheet top="150px" title="O'z rangingiz" sub="Brendingizga mos rangni tanlang.">
        <div className="relative mx-auto size-40 rounded-full" style={{ background: "conic-gradient(#ff2d2d, #ffe14a, #3dff6a, #2de2ff, #2d4bff, #b02dff, #ff2d8a, #ff2d2d)" }}>
          <div className="absolute inset-[22px] rounded-full" style={{ background: "radial-gradient(circle, #fff 0%, #7aa2ff 42%, #08122b 78%)" }} />
          <span className="absolute left-1 top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow" />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="size-8 rounded-lg border" style={{ background: hex }} />
          <input className={`${field} font-mono`} value={hex} onChange={(e) => setHex(e.target.value)} />
          <Pipette className="size-4 text-slate-500" />
        </div>
        <div className="mt-2 text-[12px] text-slate-500">So&apos;nggi ranglar</div>
        <div className="mt-1 flex gap-1.5">
          {recent.map((color) => <button key={color} type="button" onClick={() => setHex(color)} className="size-7 rounded-lg border border-white shadow" style={{ background: color }} />)}
        </div>
        <button type="button" onClick={() => { patchStyle({ primary: hex.startsWith("#") ? hex : "#0060FF", paletteId: "kok" }); toast("success", "Rang qo'llandi"); }} className="mt-3 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white">Qo&apos;llash <Check className="size-4" /></button>
      </Sheet>
    </div>
  );
}

export function FontPhone() {
  const { patchStyle, toast } = useApp();
  const [font, setFont] = useState("Inter");
  const [size, setSize] = useState("O'rta");
  const fonts = [
    ["Inter", "Inter — zamonaviy va aniq", "var(--font-inter), Inter, sans-serif"],
    ["Poppins", "Poppins — zamonaviy va do'stona", "Poppins, var(--font-montserrat), sans-serif"],
    ["Playfair", "Playfair — nafis va premium", "var(--font-playfair), Georgia, serif"],
    ["Montserrat", "Montserrat — toza va biznes uslubida", "var(--font-montserrat), sans-serif"],
  ];
  return (
    <div className="relative h-full bg-[#f3f6fb]">
      <StatusBar />
      <SavedTop />
      <Sheet top="78px" title="Shrift" sub="Saytingiz matnlari uchun shriftni tanlang.">
        {fonts.map(([id, sub, family]) => (
          <button key={id} type="button" onClick={() => setFont(id)} className={`mb-2 flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left ${font === id ? "border-primary" : "border-slate-200"}`}>
            <span className="text-[22px] font-semibold" style={{ fontFamily: family }}>Aa</span>
            <span className="flex-1"><span className="block text-[14px] font-semibold" style={{ fontFamily: family }}>Moda Uz</span><span className="block text-[11px] text-muted">{sub}</span></span>
            <span className={`grid size-5 place-items-center rounded-full border ${font === id ? "border-primary bg-primary text-white" : "border-slate-300"}`}>{font === id ? <Check className="size-3" /> : null}</span>
          </button>
        ))}
        <Label>Matn o&apos;lchami</Label>
        <Seg items={["Kichik", "O'rta", "Katta"]} value={size} onChange={setSize} />
        <button type="button" onClick={() => { patchStyle({ font: font === "Playfair" ? "Playfair" : font === "Montserrat" ? "Montserrat" : font === "Poppins" ? "Manrope" : "Inter", bodySize: size === "Kichik" ? 14 : size === "Katta" ? 18 : 16 }); toast("success", "Shrift qo'llandi"); }} className="mt-3 flex h-11 w-full items-center justify-center rounded-xl bg-primary font-semibold text-white">Qo&apos;llash ✓</button>
      </Sheet>
    </div>
  );
}

const catalog = [
  { id: "p1", name: "Ko'ylak Elegant", price: 350000, stock: 12, on: true, image: photos.woman, cat: "Ko'ylaklar" },
  { id: "p3", name: "Kostyum Classic", price: 1250000, stock: 5, on: true, image: photos.man, cat: "Kostyumlar" },
  { id: "p5", name: "Sumka Luxury", price: 780000, stock: 8, on: true, image: photos.bag, cat: "Sumkalar" },
  { id: "p2", name: "Hoodie Basic", price: 350000, stock: 0, on: false, image: photos.hoodie, cat: "Tugagan" },
];

export function ProductsPhone() {
  const { toggleProduct } = useApp();
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("Hammasi");
  const [flags, setFlags] = useState<Record<string, boolean>>({ p1: true, p3: true, p5: true, p2: false });
  const chips = ["Hammasi", "Ko'ylaklar", "Kostyumlar", "Sumkalar", "Tugagan"];
  const rows = catalog.filter((item) => (chip === "Hammasi" || item.cat === chip || (chip === "Tugagan" && item.stock === 0)) && item.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <AppPhone tab="products">
      <LiveTop publish />
      <div className="px-3 pb-24">
        <div className="mt-2 flex items-center">
          <h1 className="text-[22px] font-bold">Mahsulotlar (24)</h1>
          <span className="ml-auto flex gap-2 text-slate-500"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span>
        </div>
        <div className="mt-2 flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-[12px] text-muted">
          <Search className="size-4" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mahsulot nomi bo'yicha qidirish..." className="w-full outline-none" />
        </div>
        <div className="mt-2 flex gap-1.5 overflow-hidden">
          {chips.map((item) => <button key={item} type="button" onClick={() => setChip(item)} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${chip === item ? "bg-primary text-white" : "bg-white text-slate-600"}`}>{item}</button>)}
        </div>
        {rows.map((item) => (
          <div key={item.id} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm">
            <img src={item.image} alt="" className="size-12 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold">{item.name}</div>
              <div className="text-[12px] font-bold">{som(item.price)}</div>
              <div className="text-[11px] text-muted">{item.stock} dona</div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Toggle on={flags[item.id]} onClick={() => { setFlags((curr) => ({ ...curr, [item.id]: !curr[item.id] })); toggleProduct(item.id); }} />
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.stock ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>{item.stock ? "Sotuvda" : "Tugagan"}</span>
            </div>
          </div>
        ))}
      </div>
      <Link href="/m/p/60/1" className="absolute bottom-[88px] right-4 grid size-12 place-items-center rounded-full bg-primary text-white shadow-lg"><Plus className="size-6" /></Link>
    </AppPhone>
  );
}

export function SwipeProduct() {
  return (
    <AppPhone tab="products">
      <LiveTop publish />
      <div className="px-3">
        <div className="mt-2 flex items-center"><h1 className="text-[22px] font-bold">Mahsulotlar (24)</h1><span className="ml-auto flex gap-2"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span></div>
        <div className="mt-2 flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-[12px] text-muted"><Search className="size-4" /> Mahsulot nomi bo&apos;yicha qidirish...</div>
        <div className="mt-2 flex gap-1.5 text-[11px] font-semibold"><span className="rounded-full bg-primary px-2.5 py-1 text-white">Hammasi</span>{["Ko'ylaklar", "Kostyumlar", "Sumkalar", "Tugagan"].map((item) => <span key={item} className="rounded-full bg-white px-2 py-1 text-slate-600">{item}</span>)}</div>
        <div className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm">
          <img src={photos.woman} alt="" className="size-12 rounded-xl object-cover" />
          <div className="flex-1"><div className="text-[13px] font-semibold">Ko&apos;ylak Elegant</div><div className="text-[12px] font-bold">350 000 so&apos;m</div><div className="text-[11px] text-muted">12 dona</div></div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">Sotuvda</span>
        </div>
        <div className="mt-2 flex h-[72px] overflow-hidden rounded-2xl">
          <div className="flex flex-1 items-center gap-2 bg-white px-2">
            <img src={photos.man} alt="" className="size-12 rounded-xl object-cover" />
            <div><div className="text-[13px] font-semibold">Kostyum Classic</div><div className="text-[12px] font-bold">1 250 000 so&apos;m</div><div className="text-[11px] text-muted">5 dona</div></div>
          </div>
          <span className="grid w-16 place-items-center bg-primary text-[11px] font-semibold text-white"><Pencil className="size-4" />Tahrir</span>
          <span className="grid w-14 place-items-center bg-sky-100 text-[11px] font-semibold text-primary"><Copy className="size-4" />Nusxa</span>
          <span className="grid w-16 place-items-center bg-red-500 text-[11px] font-semibold text-white"><Trash2 className="size-4" />O&apos;chir</span>
        </div>
        {[{ name: "Sumka Luxury", price: "780 000", stock: "8 dona", image: photos.bag, ok: true }, { name: "Hoodie Basic", price: "350 000", stock: "0 dona", image: photos.hoodie, ok: false }].map((item) => (
          <div key={item.name} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2">
            <img src={item.image} alt="" className="size-12 rounded-xl object-cover" />
            <div className="flex-1"><div className="text-[13px] font-semibold">{item.name}</div><div className="text-[12px] font-bold">{item.price} so&apos;m</div><div className="text-[11px] text-muted">{item.stock}</div></div>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.ok ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>{item.ok ? "Sotuvda" : "Tugagan"}</span>
          </div>
        ))}
      </div>
      <Link href="/m/p/60/1" className="absolute bottom-[88px] right-4 grid size-12 place-items-center rounded-full bg-primary text-white shadow-lg"><Plus /></Link>
    </AppPhone>
  );
}

export function BulkProducts() {
  const { toggleProduct, toast } = useApp();
  const [checked, setChecked] = useState<Record<string, boolean>>({ p1: true, p3: true, p5: true, p2: false });
  const count = Object.values(checked).filter(Boolean).length;
  return (
    <AppPhone tab="products">
      <div className="flex items-center gap-2 px-3">
        <button type="button" onClick={() => setChecked({ p1: false, p3: false, p5: false, p2: false })}><X className="size-5" /></button>
        <b className="text-[16px]">{count} ta tanlandi</b>
        <button type="button" className="ml-auto text-[12px] font-semibold text-primary" onClick={() => setChecked({ p1: true, p3: true, p5: true, p2: true })}>Hammasini tanlang</button>
      </div>
      <div className="px-3">
        <div className="mt-2 flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-[12px]"><Search className="size-4 text-muted" /><span className="text-muted">Mahsulot nomi bo&apos;yicha qidirish...</span></div>
        <div className="mt-2 flex gap-1.5 text-[11px] font-semibold"><span className="rounded-full bg-primary px-2.5 py-1 text-white">Hammasi</span>{["Ko'ylaklar", "Kostyumlar", "Sumkalar", "Tugagan"].map((item) => <span key={item} className="rounded-full bg-white px-2 py-1">{item}</span>)}</div>
        {catalog.map((item) => (
          <button key={item.id} type="button" onClick={() => { setChecked((curr) => ({ ...curr, [item.id]: !curr[item.id] })); toggleProduct(item.id); }} className={`mt-2 flex w-full items-center gap-2 rounded-2xl border bg-white p-2 text-left ${checked[item.id] ? "border-primary bg-primary-soft/40" : "border-transparent"}`}>
            <span className={`grid size-5 place-items-center rounded-md border ${checked[item.id] ? "border-primary bg-primary text-white" : "border-slate-300"}`}>{checked[item.id] ? <Check className="size-3" /> : null}</span>
            <img src={item.image} alt="" className="size-11 rounded-lg object-cover" />
            <span className="flex-1"><span className="block text-[13px] font-semibold">{item.name}</span><span className="block text-[12px] font-bold">{som(item.price)}</span><span className="block text-[11px] text-muted">{item.stock} dona</span></span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.stock ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>{item.stock ? "Sotuvda" : "Tugagan"}</span>
          </button>
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-[86px] flex items-center justify-around rounded-2xl bg-white py-2 text-[10px] shadow-lg">
        <span className="font-semibold text-primary">{count} ta tanlandi:</span>
        <button type="button" onClick={() => toast("info", "Narx oynasi")} className="flex flex-col items-center"><Tag className="size-4" />Narxni<br />o&apos;zgartirish</button>
        <button type="button" onClick={() => toast("info", "Yashirildi")} className="flex flex-col items-center"><EyeOff className="size-4" />Yashirish</button>
        <button type="button" className="flex flex-col items-center text-danger"><Trash2 className="size-4" />O&apos;chirish</button>
      </div>
    </AppPhone>
  );
}

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="mt-2 flex items-center gap-1 px-4 text-[11px] font-semibold">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex flex-1 items-center gap-1">
          <span className={`grid size-6 place-items-center rounded-full ${n < step ? "bg-primary text-white" : n === step ? "bg-primary text-white" : "bg-slate-200 text-slate-500"}`}>{n < step ? <Check className="size-3" /> : `${n}/3`}</span>
          {n < 3 ? <span className={`h-1 flex-1 rounded-full ${n < step ? "bg-primary" : "bg-slate-200"}`} /> : null}
        </div>
      ))}
    </div>
  );
}

export function CameraPhone() {
  return (
    <div className="h-full bg-white">
      <StatusBar />
      <div className="flex items-center justify-center gap-2"><Link href="/m/p/59/1"><ChevronLeft className="size-5" /></Link><b>Yangi mahsulot qo&apos;shish</b></div>
      <Stepper step={1} />
      <div className="px-4">
        <h1 className="mt-2 text-[22px] font-bold">Rasm</h1>
        <p className="text-[12px] text-muted">Mahsulotning aniq va sifatli rasmlarini oling.</p>
        <div className="relative mt-2 h-[250px] overflow-hidden rounded-2xl bg-slate-100">
          <img src="/design/dress.jpg" alt="" className="h-full w-full object-cover object-top" />
          <span className="absolute left-3 top-3 text-white"><Camera className="size-5" /></span>
          <span className="absolute right-2 top-3 grid size-9 place-items-center rounded-full bg-black/45 text-white">⚡</span>
          <span className="absolute right-2 top-14 grid size-9 place-items-center rounded-full bg-black/45 text-white"><Camera className="size-4" /></span>
          <span className="absolute right-2 top-[6.2rem] grid size-9 place-items-center rounded-full bg-black/45 text-[12px] font-semibold text-white">1×</span>
          <span className="absolute bottom-3 left-3 right-3 rounded-full bg-black/55 px-3 py-1 text-center text-[11px] text-white">Yorug&apos; joyda, oq fon ustida suratga oling.</span>
        </div>
        <div className="mt-3 flex items-center justify-between px-6">
          <span className="grid size-10 place-items-center rounded-full bg-slate-100"><ImageIcon className="size-5" /></span>
          <span className="grid size-16 place-items-center rounded-full border-4 border-primary"><span className="size-12 rounded-full border border-slate-200" /></span>
          <span className="grid size-10 place-items-center rounded-full bg-slate-100"><Camera className="size-5" /></span>
        </div>
        <div className="mt-2 text-[12px] font-semibold">Olingan rasmlar (3)</div>
        <div className="mt-1 flex gap-2">
          {["/design/dress.jpg", photos.woman, "/design/dress.jpg"].map((src, index) => (
            <span key={index} className="relative"><img src={src} alt="" className={`size-14 rounded-xl object-cover ${index === 2 ? "object-bottom" : "object-top"}`} /><i className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-white text-[10px] shadow">×</i></span>
          ))}
        </div>
        <Link href="/m/p/60/2" className="mt-3 flex h-11 items-center justify-center gap-1 rounded-xl border border-primary text-[13px] font-semibold text-primary"><Sparkles className="size-4" /> Fonni olib tashlash (AI)</Link>
      </div>
    </div>
  );
}

export function ProductInfoPhone() {
  const [name, setName] = useState("Ko'ylak Elegant");
  const [price, setPrice] = useState("350000");
  function press(key: string) {
    setPrice((curr) => (key === "x" ? curr.slice(0, -1) : (curr + key).replace(/\D/g, "").slice(0, 9)));
  }
  const shown = price.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const keys: [string, string][] = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["", ""], ["0", ""], ["x", ""]];
  return (
    <div className="h-full bg-[#f6f7fb]">
      <StatusBar />
      <div className="flex items-center justify-center"><Link href="/m/p/60/1"><ChevronLeft className="size-5" /></Link><b className="mx-2">Yangi mahsulot qo&apos;shish</b></div>
      <Stepper step={2} />
      <div className="px-4">
        <h1 className="mt-1 text-[20px] font-bold">Ma&apos;lumot</h1>
        <p className="text-[11px] text-muted">Mahsulot haqida asosiy ma&apos;lumotlarni kiriting.</p>
        <Label>Nomi</Label>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
        <Label>Narxi (so&apos;m)</Label>
        <input className={`${field} border-primary ring-2 ring-primary/20`} value={shown} readOnly />
        <Label>Chegirmali narx (ixtiyoriy)</Label>
        <input className={field} defaultValue="299 000" />
        <Label>Toifa</Label>
        <div className={`${field} flex items-center gap-2`}><ShirtIcon /> Ko&apos;ylaklar <ChevronDown className="ml-auto size-4 text-slate-400" /></div>
        <div className="mt-2 rounded-xl border border-primary/20 bg-primary-soft p-2 text-[12px]">
          <div className="flex items-center gap-1 font-semibold text-primary"><Sparkles className="size-3.5" /> AI tavsif yozdi <button type="button" className="ml-auto inline-flex items-center gap-1"><Pencil className="size-3" /> Tahrirlash</button></div>
          <p className="mt-1 text-slate-600">Zamonaviy va nafis ko&apos;ylak. Kundalik kiyim uchun ham, maxsus tadbirlar uchun ham mos.</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-1 bg-[#e7ebf0] p-1.5 pb-3">
        {keys.map(([key, letters]) => (
          <button key={`${key}${letters}`} type="button" onClick={() => key && press(key)} className="h-11 rounded-lg bg-white text-center shadow-sm">
            <span className="block text-[16px] font-medium leading-none">{key === "x" ? "⌫" : key}</span>
            {letters ? <span className="text-[10px] font-semibold tracking-wide text-slate-700">{letters}</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function ShirtIcon() {
  return <ShoppingBag className="size-4 text-slate-400" />;
}

export function ProductSizesPhone() {
  const { upsertProduct, newId, toast } = useApp();
  const [size, setSize] = useState("L");
  const [color, setColor] = useState("Bordo");
  const [stock, setStock] = useState({ M: 12, L: 18, XL: 8 });
  const colors = [["Bordo", "#6b1d33"], ["Qora", "#111"], ["Krem", "#e7d3b0"], ["Ko'k", "#0060FF"], ["Yashil", "#1f7a4d"]] as const;
  return (
    <div className="h-full overflow-hidden bg-white">
      <StatusBar />
      <div className="flex items-center justify-center"><Link href="/m/p/60/2"><ChevronLeft className="size-5" /></Link><b className="mx-2">Yangi mahsulot qo&apos;shish</b></div>
      <Stepper step={3} />
      <div className="px-4">
        <h1 className="mt-1 text-[18px] font-bold">O&apos;lcham va rang</h1>
        <p className="text-[11px] text-muted">Mavjud o&apos;lchamlar, ranglar va miqdorni belgilang.</p>
        <Label>O&apos;lchamlar</Label>
        <div className="flex gap-1">{["XS", "S", "M", "L", "XL", "XXL"].map((item) => <button key={item} type="button" onClick={() => setSize(item)} className={`h-8 flex-1 rounded-lg text-[12px] font-semibold ${size === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>)}</div>
        <Label>Ranglar</Label>
        <div className="flex gap-2">{colors.map(([name, value]) => <button key={name} type="button" onClick={() => setColor(name)} className="text-center"><span className={`mx-auto block size-7 rounded-full ${color === name ? "ring-2 ring-primary ring-offset-2" : ""}`} style={{ background: value }} /><span className="text-[9px]">{name}</span></button>)}<span className="grid size-7 place-items-center rounded-full border text-slate-400">+</span></div>
        <Label>Miqdor (zaxira)</Label>
        {(["M", "L", "XL"] as const).map((key) => (
          <div key={key} className="mt-1 flex items-center gap-2 text-[13px]">
            <b className="w-6">{key}</b><span className="text-muted">{stock[key]} dona</span>
            <span className="ml-auto flex items-center gap-2"><button type="button" onClick={() => setStock((s) => ({ ...s, [key]: Math.max(0, s[key] - 1) }))} className="grid size-7 place-items-center rounded-lg bg-slate-100">−</button><b>{stock[key]}</b><button type="button" onClick={() => setStock((s) => ({ ...s, [key]: s[key] + 1 }))} className="grid size-7 place-items-center rounded-lg bg-slate-100">+</button></span>
          </div>
        ))}
        <div className="mt-2 flex gap-2 rounded-2xl border p-2">
          <img src="/design/dress.jpg" alt="" className="size-16 rounded-xl object-cover object-top" />
          <div className="text-[12px]">
            <div className="flex items-center gap-1 text-[10px] text-muted">Saytda ko&apos;rinishi <Share2 className="size-3" /></div>
            <b>Ko&apos;ylak Elegant</b>
            <div className="font-bold text-primary">299 000 so&apos;m</div>
            <div className="text-[10px] text-slate-400 line-through">350 000 so&apos;m <span className="ml-1 rounded bg-red-50 px-1 text-red-500 no-underline">-15%</span></div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            upsertProduct({ id: newId("p"), name: "Ko'ylak Elegant", sku: "MD-EL", category: "Ko'ylaklar", price: 350000, salePrice: 299000, stock: stock.M + stock.L + stock.XL, active: true, image: photos.dress, description: "Zamonaviy va nafis ko'ylak.", sizes: [size], colors: [color] });
            toast("success", "Mahsulot saqlandi");
          }}
          className="mt-2 flex h-11 w-full items-center justify-center rounded-xl bg-primary font-semibold text-white"
        >
          Saqlash ✓
        </button>
      </div>
    </div>
  );
}

const orderCards = [
  { id: "10456", name: "Aziza Rahimova", items: "2 ta mahsulot", total: 780000, pay: "Click", mark: "C", status: "Yangi", time: "14:25", image: photos.dress, tone: "blue" },
  { id: "10455", name: "Sardor Ismoilov", items: "1 ta mahsulot", total: 1250000, pay: "Payme", mark: "P", status: "Yangi", time: "13:47", image: photos.man, tone: "blue" },
  { id: "10454", name: "Kamola To'xtayeva", items: "3 ta mahsulot", total: 1050000, pay: "Click", mark: "C", status: "Jarayonda", time: "12:31", image: photos.woman, tone: "orange" },
  { id: "10453", name: "Dilshoda Karimova", items: "1 ta mahsulot", total: 650000, pay: "Uzum Pay", mark: "U", status: "Jarayonda", time: "11:20", image: photos.bag, tone: "orange" },
];

export function OrdersList() {
  const [tab, setTab] = useState("Yangi");
  const tabs = [["Yangi", "4"], ["Jarayonda", "6"], ["Yo'lda", "3"], ["Yakunlangan", ""]] as const;
  const rows = orderCards.filter((order) => (tab === "Yangi" ? order.status === "Yangi" : tab === "Jarayonda" ? order.status === "Jarayonda" : true));
  return (
    <AppPhone tab="orders" badge={4}>
      <LiveTop />
      <div className="px-3">
        <div className="mt-2 flex items-center gap-2">
          <h1 className="text-[22px] font-bold">Buyurtmalar</h1>
          <span className="grid size-5 place-items-center rounded-full bg-red-500 text-[11px] font-bold text-white">4</span>
          <span className="ml-auto flex gap-2 text-slate-500"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span>
        </div>
        <div className="mt-2 flex gap-1.5 overflow-hidden text-[12px] font-semibold">
          {tabs.map(([label, count]) => <button key={label} type="button" onClick={() => setTab(label)} className={`rounded-full px-2.5 py-1 ${tab === label ? "bg-primary text-white" : "bg-white text-slate-600"}`}>{label} {count}</button>)}
        </div>
        {rows.map((order) => (
          <Link key={order.id} href="/m/p/61/2" className={`mt-2 flex gap-2 rounded-2xl border-l-4 bg-white p-2 shadow-sm ${order.tone === "blue" ? "border-primary" : "border-amber-400"}`}>
            <img src={order.image} alt="" className="size-12 rounded-xl object-cover" />
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[11px] text-muted"><span>#{order.id}</span><span>{order.time}</span></span>
              <span className="block text-[13px] font-semibold">{order.name}</span>
              <span className="block text-[11px] text-muted">{order.items}</span>
              <span className="block text-[13px] font-bold">{som(order.total)}</span>
              <span className="text-[11px] text-primary">{order.mark} {order.pay}</span>
            </span>
            <span className={`h-fit rounded-full px-2 py-0.5 text-[10px] font-semibold ${order.tone === "blue" ? "bg-primary-soft text-primary" : "bg-amber-50 text-amber-700"}`}>{order.status}</span>
          </Link>
        ))}
      </div>
    </AppPhone>
  );
}

export function OrderDetail() {
  const { setOrderStatus, toast } = useApp();
  return (
    <div className="h-full overflow-hidden bg-[#f6f8fb]">
      <StatusBar />
      <div className="flex items-center px-3"><Link href="/m/p/61/1"><ChevronLeft className="size-5" /></Link><b className="mx-auto">Buyurtma #10456</b><MoreHorizontal className="size-5" /></div>
      <div className="px-3">
        <div className="mt-3 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">AR</span>
          <div><div className="font-semibold">Aziza Rahimova</div><div className="text-[12px] text-muted">+998 91 234 56 78</div></div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <a href="tel:+998912345678" className="flex h-10 items-center justify-center gap-1 rounded-xl bg-primary text-[13px] font-semibold text-white"><Phone className="size-4" /> Qo&apos;ng&apos;iroq</a>
          <button type="button" onClick={() => toast("info", "Telegram ochildi")} className="flex h-10 items-center justify-center gap-1 rounded-xl bg-primary-soft text-[13px] font-semibold text-primary"><Send className="size-4" /> Telegram</button>
        </div>
        <div className="mt-3 text-[13px] font-semibold">Buyurtma tarkibi (2 ta)</div>
        {[["Ko'ylak Elegant", "O'lcham: M · Rang: Bordo", 450000, photos.dress], ["Sumka Classic", "Rang: Krem", 330000, photos.bag]].map(([name, meta, price, image]) => (
          <div key={String(name)} className="mt-2 flex gap-2 rounded-xl bg-white p-2">
            <img src={String(image)} alt="" className="size-12 rounded-lg object-cover" />
            <div className="flex-1 text-[12px]"><b>{name}</b><div className="text-muted">{meta}</div><b>{som(Number(price))}</b></div>
            <span className="text-[11px] text-muted">1 dona</span>
          </div>
        ))}
        <div className="mt-3 rounded-xl bg-white p-3 text-[12px]">
          <div className="flex items-start gap-2"><MapPin className="size-4 text-primary" /><div><b>Yetkazib berish manzili</b><div className="text-muted">Toshkent sh., Yunusobod tumani, Amir Temur ko&apos;chasi, 12-uy</div></div><span className="ml-auto text-primary">Xaritada ochish</span></div>
          <div className="mt-2 flex justify-between"><span>To&apos;lov usuli</span><b className="text-primary">Click</b></div>
          <div className="mt-2 flex justify-between text-[15px]"><span>Jami summa</span><b>{som(780000)}</b></div>
        </div>
        <button type="button" onClick={() => { setOrderStatus("o1", "jarayonda"); toast("success", "Qabul qilindi"); }} className="mt-3 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Check className="size-4" /> Qabul qilish</button>
        <Link href="/m/p/61/3" className="mt-2 block text-center text-[13px] font-semibold text-danger">Bekor qilish</Link>
      </div>
    </div>
  );
}

export function OrderStatusSheet() {
  const { setOrderStatus, toast } = useApp();
  const [step, setStep] = useState(1);
  const [sms, setSms] = useState(true);
  const steps = [["Yangi", "Buyurtma qabul qilindi"], ["Tayyorlanmoqda", "Buyurtma tayyorlanmoqda"], ["Yo'lda", "Yetkazib berishga yuborildi"], ["Yetkazildi", "Buyurtma mijozga topshirildi"]];
  const map = ["yangi", "jarayonda", "yolda", "yakunlangan"] as const;
  return (
    <div className="relative h-full">
      <div className="pointer-events-none h-full opacity-40"><OrderDetail /></div>
      <div className="absolute inset-0 bg-slate-900/35" />
      <div className="absolute inset-x-3 bottom-3 top-[180px] rounded-[24px] bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between"><b className="text-[16px]">Holatni o&apos;zgartirish</b><Link href="/m/p/61/2"><X className="size-4" /></Link></div>
        <p className="text-[11px] text-muted">Buyurtmaning joriy holatini yangilang.</p>
        <div className="mt-3 space-y-3">
          {steps.map(([label, sub], index) => (
            <button key={label} type="button" onClick={() => setStep(index)} className="flex w-full items-start gap-3 text-left">
              <span className={`mt-0.5 grid size-6 place-items-center rounded-full border-2 ${index < step ? "border-emerald-500 bg-emerald-500 text-white" : index === step ? "border-primary bg-white" : "border-slate-300"}`}>{index < step ? <Check className="size-3" /> : index === step ? <span className="size-2.5 rounded-full bg-primary" /> : null}</span>
              <span><span className="block text-[13px] font-semibold">{label}</span><span className="block text-[11px] text-muted">{sub}</span></span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 p-2 text-[12px]"><Send className="size-4 text-primary" /><span className="flex-1">Mijozga SMS/Telegram xabar yuborish</span><Toggle on={sms} onClick={() => setSms(!sms)} /></div>
        <button type="button" onClick={() => { setOrderStatus("o1", map[step]); toast("success", "Holat saqlandi"); }} className="mt-3 h-11 w-full rounded-xl bg-primary font-semibold text-white">Saqlash ✓</button>
      </div>
    </div>
  );
}

const people = [
  ["AR", "Aziza Rahimova", "+998 91 234 56 78", "5 ta buyurtma · 2 400 000 so'm", "bg-primary", true],
  ["SI", "Sardor Ismoilov", "+998 90 123 45 67", "8 ta buyurtma · 4 950 000 so'm", "bg-sky-500", false],
  ["KT", "Kamola To'xtayeva", "+998 93 765 43 21", "3 ta buyurtma · 1 180 000 so'm", "bg-emerald-500", false],
  ["DK", "Dilshoda Karimova", "+998 97 654 32 10", "12 ta buyurtma · 6 750 000 so'm", "bg-amber-500", true],
  ["AB", "Anvar Bektosh", "+998 90 987 65 43", "4 ta buyurtma · 1 960 000 so'm", "bg-violet-500", false],
] as const;

export function CustomersPhone() {
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("Hammasi");
  const rows = people.filter((person) => person[1].toLowerCase().includes(q.toLowerCase()) && (chip === "Hammasi" || (chip === "VIP" ? person[5] : true)));
  return (
    <AppPhone tab="more" badge={4}>
      <MenuLive />
      <div className="px-3">
        <div className="mt-2 flex items-center"><h1 className="text-[22px] font-bold">Mijozlar (318)</h1><span className="ml-auto flex gap-2"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span></div>
        <div className="mt-2 flex h-10 items-center gap-2 rounded-xl border bg-white px-3 text-[12px]"><Search className="size-4 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mijoz nomi yoki telefon bo'yicha qidirish..." className="w-full outline-none" /></div>
        <div className="mt-2 flex gap-1.5 text-[12px] font-semibold">
          {["Hammasi", "Doimiy", "Yangi", "VIP"].map((item) => <button key={item} type="button" onClick={() => setChip(item)} className={`rounded-full px-3 py-1 ${chip === item ? "bg-primary text-white" : "bg-white"}`}>{item === "VIP" ? "♛ VIP" : item}</button>)}
        </div>
        {rows.map(([ini, name, phone, meta, color, vip]) => (
          <Link key={name} href="/m/p/62/2" className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2">
            <span className={`grid size-10 place-items-center rounded-full text-[12px] font-bold text-white ${color}`}>{ini}</span>
            <span className="min-w-0 flex-1"><span className="flex items-center gap-1 text-[13px] font-semibold">{name} {vip ? <Crown className="size-3 text-amber-500" /> : null}</span><span className="block text-[11px] text-muted">{phone}</span><span className="block text-[11px] text-slate-500">{meta}</span></span>
            <ChevronRight className="size-4 text-slate-300" />
          </Link>
        ))}
      </div>
      <Link href="/m/p/62/3" className="absolute bottom-[88px] right-4 grid size-12 place-items-center rounded-full bg-primary text-white shadow-lg"><Plus /></Link>
    </AppPhone>
  );
}

export function CustomerProfile() {
  const router = useRouter();
  const [tab, setTab] = useState("Buyurtmalar");
  return (
    <div className="h-full overflow-hidden bg-[#f6f8fb]">
      <StatusBar />
      <div className="flex items-center px-3"><Link href="/m/p/62/1"><ChevronLeft /></Link><b className="mx-auto">Mijoz profili</b><MoreHorizontal className="size-5" /></div>
      <div className="px-3 text-center">
        <span className="mx-auto mt-2 grid size-16 place-items-center rounded-full bg-primary text-lg font-bold text-white">AR</span>
        <div className="mt-1 font-bold">Aziza Rahimova</div>
        <div className="text-[12px] text-muted">+998 91 234 56 78 <Copy className="inline size-3" /></div>
        <div className="mt-2 flex justify-center gap-1 text-[11px] font-semibold">
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">♛ VIP</span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-primary">Doimiy mijoz</span>
          <span className="rounded-full bg-sky-50 px-2 py-0.5 text-sky-600">Telegram bor</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <a href="tel:+998912345678" className="flex h-10 items-center justify-center gap-1 rounded-xl bg-primary text-[13px] font-semibold text-white"><Phone className="size-4" /> Qo&apos;ng&apos;iroq</a>
          <span className="flex h-10 items-center justify-center gap-1 rounded-xl bg-primary-soft text-[13px] font-semibold text-primary"><Send className="size-4" /> Telegram</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center">
          {[["5", "Buyurtma"], ["2 400 000", "Jami summa"], ["28 kun", "Oxirgi buyurtma"]].map(([n, l]) => <div key={l} className="rounded-xl bg-white p-2"><b className="block text-[13px] text-primary">{n}</b><span className="text-[10px] text-muted">{l}</span></div>)}
        </div>
        <div className="mt-2"><Seg items={["Buyurtmalar", "Eslatmalar", "Ma'lumot"]} value={tab} onChange={(value) => { setTab(value); if (value === "Eslatmalar") router.push("/m/p/62/3"); }} /></div>
        {tab === "Buyurtmalar" ? (
          <div className="mt-3 text-left">
            <div className="text-[13px] font-semibold">Buyurtmalar tarixi</div>
            {[[photos.dress, "#10456", "2 ta mahsulot", "780 000 so'm", "10 Dek, 14:25", "Yangi"], [photos.man, "#10392", "1 ta mahsulot", "350 000 so'm", "02 Dek, 11:17", "Yakunlangan"], [photos.bag, "#10311", "2 ta mahsulot", "670 000 so'm", "25 Noy, 16:40", "Yakunlangan"]].map(([image, id, meta, price, time, status]) => (
              <div key={String(id)} className="mt-2 flex items-center gap-2 rounded-xl bg-white p-2 text-left">
                <span className="size-2 rounded-full bg-primary" />
                <img src={String(image)} alt="" className="size-10 rounded-lg object-cover" />
                <span className="flex-1 text-[12px]"><b>{id}</b><div className="text-muted">{meta}</div><b>{price}</b></span>
                <span className="text-right text-[10px] text-muted">{time}<span className={`mt-1 block rounded-full px-1.5 py-0.5 font-semibold ${status === "Yangi" ? "bg-primary-soft text-primary" : "bg-emerald-50 text-emerald-600"}`}>{status}</span></span>
              </div>
            ))}
          </div>
        ) : <p className="mt-4 text-[13px] text-muted">Ma&apos;lumotlar saqlangan.</p>}
      </div>
    </div>
  );
}

export function NoteSheet() {
  const { toast, setCustomerNote } = useApp();
  const [text, setText] = useState("Qora rang yoqadi, L o'lcham");
  const [birth, setBirth] = useState(true);
  return (
    <div className="relative h-full">
      <div className="pointer-events-none opacity-40"><CustomerProfile /></div>
      <div className="absolute inset-0 bg-slate-900/40" />
      <div className="absolute inset-x-3 bottom-3 rounded-[24px] bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between"><b>Eslatma qo&apos;shish</b><Link href="/m/p/62/2"><X className="size-4" /></Link></div>
        <p className="text-[11px] text-muted">Mijoz haqida muhim eslatma qo&apos;shing.</p>
        <div className="mt-2 rounded-xl border p-2">
          <div className="text-[11px] text-muted">Eslatma matni</div>
          <textarea value={text} maxLength={200} onChange={(e) => setText(e.target.value)} className="mt-1 h-16 w-full resize-none text-[13px] outline-none" />
          <div className="text-right text-[10px] text-muted">{text.length} / 200</div>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[12px]"><span className="flex-1"><b>Tug&apos;ilgan kunini eslatish</b><div className="text-[11px] text-muted">Tug&apos;ilgan kunlarda tabrik xabari yuborish.</div></span><Toggle on={birth} onClick={() => setBirth(!birth)} /></div>
        <div className="mt-2 flex items-center justify-between rounded-xl border px-3 py-2 text-[13px]"><span>Tug&apos;ilgan sana</span><b>14 May ›</b></div>
        <button type="button" onClick={() => { setCustomerNote("c1", text); toast("success", "Eslatma saqlandi"); }} className="mt-3 h-11 w-full rounded-xl bg-primary font-semibold text-white">Saqlash ✓</button>
      </div>
    </div>
  );
}

export function StatsPhone() {
  const [range, setRange] = useState("Bugun");
  return (
    <AppPhone tab="more" badge={4}>
      <MenuLive />
      <div className="px-3">
        <h1 className="mt-1 text-[22px] font-bold">Statistika</h1>
        <div className="mt-2"><Seg items={["Bugun", "7 kun", "30 kun"]} value={range} onChange={setRange} /></div>
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <div className="text-[12px] text-muted">Daromad</div>
          <div className="flex items-end justify-between"><b className="text-[20px]">12 450 000 so&apos;m</b><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">+18%</span></div>
          <div className="text-[11px] text-muted">Kecha: 10 550 000 so&apos;m</div>
          <svg viewBox="0 0 280 90" className="mt-1 h-24 w-full">
            <polyline fill="none" stroke="#0060FF" strokeWidth="3" points="0,70 30,62 60,58 90,48 120,52 150,40 180,42 210,30 240,28 270,12" />
            <polyline fill="rgba(0,96,255,0.12)" stroke="none" points="0,70 30,62 60,58 90,48 120,52 150,40 180,42 210,30 240,28 270,12 270,90 0,90" />
          </svg>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[["Buyurtmalar", "24", "+20%"], ["Tashriflar", "1 860", "+14%"], ["Konversiya", "1,29%", "+0,28 pp"], ["O'rtacha chek", "518 750 so'm", "+6%"]].map(([l, n, d]) => (
            <div key={l} className="rounded-2xl bg-white p-3 shadow-sm"><div className="text-[11px] text-muted">{l}</div><b className="text-[18px]">{n}</b><div className="text-[11px] font-semibold text-emerald-600">{d}</div></div>
          ))}
        </div>
      </div>
    </AppPhone>
  );
}

export function TopProducts() {
  const [range, setRange] = useState("Bugun");
  const rows = [
    ["1", photos.dress, "Ko'ylak Elegant", "18 ta sotilgan", 36],
    ["2", photos.man, "Kostyum Classic", "12 ta sotilgan", 24],
    ["3", photos.bag, "Sumka Luxury", "8 ta sotilgan", 16],
    ["4", photos.hoodie, "Hoodie Basic", "6 ta sotilgan", 12],
    ["5", photos.sunglasses, "Krossovka Urban", "4 ta sotilgan", 8],
  ] as const;
  return (
    <AppPhone tab="more" badge={4}>
      <MenuLive />
      <div className="px-3">
        <h1 className="mt-1 text-[20px] font-bold">Eng ko&apos;p sotilgan</h1>
        <p className="text-[11px] text-muted">Tanlangan davrda eng ko&apos;p sotilgan mahsulotlar.</p>
        <div className="mt-2"><Seg items={["Bugun", "7 kun", "30 kun"]} value={range} onChange={setRange} /></div>
        {rows.map(([n, image, name, meta, pct]) => (
          <div key={name} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2">
            <span className={`grid size-6 place-items-center rounded-full text-[11px] font-bold ${n === "1" ? "bg-amber-100 text-amber-700" : n === "2" ? "bg-slate-200" : n === "3" ? "bg-orange-100 text-orange-700" : "bg-slate-100"}`}>{n}</span>
            <img src={image} alt="" className="size-10 rounded-lg object-cover" />
            <span className="min-w-0 flex-1"><span className="block text-[13px] font-semibold">{name}</span><span className="block text-[11px] text-muted">{meta}</span><span className="mt-1 block h-1.5 rounded-full bg-slate-100"><i className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></span></span>
            <b className="text-[12px]">{pct}%</b>
          </div>
        ))}
      </div>
    </AppPhone>
  );
}

export function SourcesPhone() {
  const [range, setRange] = useState("Bugun");
  const legend = [["ig", "Instagram", "48%", "#E1306C"], ["tg", "Telegram", "26%", "#2AABEE"], ["g", "Google", "16%", "#4285F4"], ["fb", "To'g'ridan-to'g'ri", "10%", "#7C3AED"]] as const;
  return (
    <AppPhone tab="more" badge={4}>
      <MenuLive />
      <div className="px-3">
        <h1 className="mt-1 text-[18px] font-bold leading-tight">Mijozlar qayerdan keladi</h1>
        <p className="text-[11px] text-muted">Saytingizga tashrif buyuruvchilar manbalari.</p>
        <div className="mt-2"><Seg items={["Bugun", "7 kun", "30 kun"]} value={range} onChange={setRange} /></div>
        <div className="mt-3 flex items-center gap-3">
          <svg viewBox="0 0 42 42" className="size-32 -rotate-90">
            <circle cx="21" cy="21" r="14" fill="none" stroke="#E1306C" strokeWidth="7" strokeDasharray="42 100" />
            <circle cx="21" cy="21" r="14" fill="none" stroke="#2AABEE" strokeWidth="7" strokeDasharray="23 100" strokeDashoffset="-42" />
            <circle cx="21" cy="21" r="14" fill="none" stroke="#4285F4" strokeWidth="7" strokeDasharray="14 100" strokeDashoffset="-65" />
            <circle cx="21" cy="21" r="14" fill="none" stroke="#7C3AED" strokeWidth="7" strokeDasharray="9 100" strokeDashoffset="-79" />
          </svg>
          <div className="absolute left-[78px] text-center"><b className="text-[16px]">1 860</b><div className="text-[10px] text-muted">tashrif</div></div>
          <div className="space-y-1 text-[12px]">{legend.map(([kind, name, pct]) => <div key={name} className="flex items-center gap-2"><Social kind={kind === "fb" ? "fb" : kind} /> {name} <b className="ml-auto">{pct}</b></div>)}</div>
        </div>
        <div className="mt-3 flex gap-2 rounded-2xl bg-emerald-50 p-3 text-[12px] text-emerald-800"><Sparkles className="size-4 shrink-0" /> Ko&apos;p mijoz Instagramdan kelyapti — bio&apos;ga sayt havolasini qo&apos;ying.</div>
      </div>
    </AppPhone>
  );
}

export function PublishPhone() {
  const { slug, publish, toast } = useApp();
  const checks = [
    [ImageIcon, "Logo", "Saytingiz uchun logo yuklangan", true],
    [Phone, "Telefon", "+998 91 234 56 78", true],
    [Package, "Mahsulotlar", "12 ta mahsulot qo'shilgan", true],
    [Clock, "Ish vaqti", "Ish vaqti yozilmagan", false],
  ] as const;
  return (
    <AppPhone tab="site" badge={4}>
      <MenuLive />
      <div className="px-3">
        <h1 className="mt-2 text-[24px] font-bold">Chop etish</h1>
        <p className="text-[12px] text-muted">Saytingizni internetda e&apos;lon qiling.</p>
        <div className="mt-3 flex items-center rounded-2xl border bg-white p-1 text-[13px]">
          <span className="flex-1 px-3 font-semibold">{slug || "moda-uz"}</span>
          <span className="text-muted">.saytstudio.uz</span>
          <span className="ml-2 rounded-xl bg-emerald-50 px-2 py-2 text-[11px] font-semibold text-emerald-600">Bo&apos;sh ✓</span>
        </div>
        <div className="mt-3 space-y-2">
          {checks.map(([Icon, title, sub, ok]) => (
            <div key={title} className="flex items-center gap-2 rounded-2xl bg-white p-3">
              <IconTile><Icon className="size-4" /></IconTile>
              <span className="flex-1"><b className="block text-[13px]">{title}</b><span className="text-[11px] text-muted">{sub}</span></span>
              {ok ? <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-white"><Check className="size-3.5" /></span> : <span className="rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700">Qo&apos;shish</span>}
            </div>
          ))}
        </div>
        <button type="button" onClick={() => { publish(slug || "moda-uz"); toast("success", "Chop etildi"); }} className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><Rocket className="size-4" /> Chop etish</button>
      </div>
    </AppPhone>
  );
}

export function SuccessPhone() {
  const { toast } = useApp();
  return (
    <AppPhone tab="site" badge={4}>
      <MenuLive />
      <div className="px-4 text-center">
        <div className="mx-auto mt-3 grid size-16 place-items-center rounded-2xl bg-emerald-500 text-white shadow-[0_0_0_10px_rgba(16,185,129,0.15)]"><Check className="size-8" /></div>
        <h1 className="mt-3 text-[20px] font-bold">Saytingiz internetda!</h1>
        <p className="text-[12px] text-muted">Tabriklaymiz! Saytingiz muvaffaqiyatli ishga tushirildi.</p>
        <button type="button" onClick={() => { navigator.clipboard?.writeText("https://moda-uz.saytstudio.uz"); toast("success", "Nusxa olindi"); }} className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl border bg-white text-[12px]"><Link2 className="size-4" /> https://moda-uz.saytstudio.uz <Copy className="size-3.5" /> Nusxa olish</button>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <Link href="/s/moda-uz" className="flex h-11 items-center justify-center gap-1 rounded-xl bg-primary text-[13px] font-semibold text-white">Ochish <Share2 className="size-4" /></Link>
          <button type="button" onClick={() => toast("info", "Ulashish")} className="flex h-11 items-center justify-center gap-1 rounded-xl bg-primary-soft text-[13px] font-semibold text-primary"><Share2 className="size-4" /> Ulashish</button>
        </div>
        <div className="mt-3 text-left text-[13px] font-semibold">Tez ulashish</div>
        <div className="mt-2 grid grid-cols-4 gap-2 text-[10px]">{(["tg", "ig", "wa", "g"] as const).map((kind, i) => <div key={kind} className="rounded-2xl bg-white py-2"><span className="mx-auto block w-fit"><Social kind={kind} /></span>{["Telegram", "Instagram", "WhatsApp", "QR-kod"][i]}</div>)}</div>
        <div className="mt-3 flex gap-2 rounded-2xl bg-emerald-50 p-3 text-left text-[12px] text-emerald-800"><Rocket className="size-4 shrink-0" /><span><b>Keyingi qadam</b><div>Ko&apos;proq xaridor jalb qilish uchun saytingiz havolasini ijtimoiy tarmoqlarda ulashing.</div></span></div>
      </div>
    </AppPhone>
  );
}

export function DomainPhone() {
  const { toast, setDomain } = useApp();
  const [domain, setValue] = useState("modauz.uz");
  function copy(text: string) {
    navigator.clipboard?.writeText(text);
    toast("success", "Nusxa olindi");
  }
  return (
    <AppPhone tab="site" badge={4}>
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/64/2"><ChevronLeft /></Link><div><b>O&apos;z domeningiz</b><div className="text-[11px] text-muted">Saytingizga o&apos;z domen nomingizni ulang.</div></div></div>
      <div className="px-3">
        <div className={`${field} mt-3 flex items-center gap-2`}><Globe className="size-4 text-muted" /><input value={domain} onChange={(e) => { setValue(e.target.value); setDomain(e.target.value, "pending"); }} className="w-full outline-none" /></div>
        {["Domenni xarid qiling — Istalgan provayderda (uzum.com, reg.uz va h.k.).", "DNS yozuvlarini qo'shing — Domen boshqaruv panelida quyidagi yozuvlarni kiriting.", "Tekshirishni kuting — Sozlamalar 5–30 daqiqada faollashadi."].map((text, i) => (
          <div key={text} className="mt-2 flex gap-2 text-[12px]"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-white">{i + 1}</span><span>{text}</span></div>
        ))}
        <div className="mt-3 rounded-2xl border bg-white p-3 text-[12px]">
          <div className="flex items-center"><b className="text-primary">A</b> yozuvi<span className="ml-auto font-mono">45.12.93.27</span><button type="button" onClick={() => copy("45.12.93.27")} className="ml-2 text-primary"><Copy className="size-3.5" /> Nusxa olish</button></div>
          <div className="mt-2 flex items-center border-t pt-2"><b className="text-primary">CNAME</b> yozuvi<span className="ml-2 text-muted">www →</span><span className="font-mono text-[11px]">moda-uz.saytstudio.uz</span><button type="button" onClick={() => copy("moda-uz.saytstudio.uz")} className="ml-auto text-primary"><Copy className="size-3.5" /></button></div>
        </div>
        <div className="mt-2 rounded-2xl bg-primary-soft p-3 text-[12px] text-primary"><b>Tekshirilmoqda...</b><div>DNS sozlamalari tekshirilmoqda. Bu odatda 5–30 daqiqa vaqt oladi.</div></div>
        <div className="mt-2 flex gap-2 rounded-2xl bg-emerald-50 p-3 text-[12px] text-emerald-800"><Lock className="size-4" /><span><b>https avtomatik ulanadi</b><div>SSL sertifikat avtomatik ravishda faollashadi.</div></span></div>
      </div>
    </AppPhone>
  );
}

export function HelpPhone() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="flex h-full flex-col bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center gap-2 px-3">
        <Link href="/m/p/66/1"><ChevronLeft /></Link>
        <RobotFace />
        <div className="flex-1"><b className="text-[13px]">Yordamchi · Onlayn</b><div className="text-[10px] text-muted">Saytingiz bo&apos;yicha yordamchi</div></div>
        <Info className="size-4" /><MoreHorizontal className="size-4" />
      </div>
      <div className="mx-auto mt-2 rounded-full bg-white px-3 py-1 text-[11px] text-muted">Bugun</div>
      <div className="flex-1 px-3">
        <div className="mt-2 flex gap-2">
          <RobotFace />
          <div className="rounded-2xl rounded-tl-sm bg-white p-3 text-[12px] shadow-sm">
            <b>Salom, Ibrohim!</b> Saytingizni yanada yaxshilashda sizga yordam beraman. Hoziroq quyidagilarni qilishingiz mumkin:
            {["Mahsulot qo'shing — Sotuvni boshlash uchun.", "Dizaynni moslang — Rang va shriftlarni o'zgartiring.", "Saytni e'lon qiling — Mijozlar uchun havolani oling."].map((line, i) => <div key={line} className="mt-1"><b className="text-primary">{i + 1}</b> {line}</div>)}
            <Link href="/m/p/59/1" className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 font-semibold text-white"><ShoppingBag className="size-3.5" /> Mahsulotlarga o&apos;tish</Link>
            <div className="mt-1 text-right text-[10px] text-muted">13:36</div>
          </div>
        </div>
        {sent.map((item) => <div key={item} className="mt-2 ml-auto max-w-[80%] rounded-2xl bg-primary px-3 py-2 text-[12px] text-white">{item}</div>)}
        <div className="mt-3 grid grid-cols-2 gap-2 text-[12px] font-medium">
          {[[ShoppingBag, "Mahsulot qo'shish", "/m/p/60/1"], [Palette, "Rangni o'zgartirish", "/m/p/58/1"], [Globe, "Domen ulash", "/m/p/64/3"], [Headphones, "Operator", "/m/p/65/2"]].map(([Icon, label, href]) => (
            <Link key={String(label)} href={String(href)} className="flex items-center gap-1 rounded-full border bg-white px-2 py-1.5">{Icon === ShoppingBag || Icon === Palette || Icon === Globe || Icon === Headphones ? <Icon className="size-3.5 text-primary" /> : null}{String(label)}</Link>
          ))}
        </div>
      </div>
      <form className="flex items-center gap-2 px-3 pb-4" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setSent((curr) => [...curr, text]); setText(""); }}>
        <Paperclip className="size-5 text-slate-400" />
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Xabar yozing..." className="h-10 flex-1 rounded-full border bg-white px-3 text-[13px] outline-none" />
        <Link href="/m/p/65/2" className="grid size-10 place-items-center rounded-full bg-primary text-white"><Mic className="size-4" /></Link>
      </form>
    </div>
  );
}

export function VoiceListen() {
  return (
    <div className="flex h-full flex-col bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/65/1"><ChevronLeft /></Link><RobotFace /><div><b className="text-[13px]">Yordamchi · Onlayn</b><div className="text-[10px] text-muted">Saytingiz bo&apos;yicha yordamchi</div></div></div>
      <div className="mx-auto mt-2 rounded-full bg-white px-3 py-1 text-[11px]">Bugun</div>
      <div className="px-4">
        <div className="mt-3 flex gap-2"><RobotFace /><div className="rounded-2xl bg-white p-3 text-[13px]"><b>Salom, Ibrohim!</b> Sizga qanday yordam bera olaman?</div></div>
        <div className="mt-3 ml-auto flex w-fit items-center gap-2 rounded-2xl bg-primary-soft px-3 py-2"><Mic className="size-4 text-primary" /><Wave /> <span className="text-[11px]">0:12</span></div>
      </div>
      <div className="mt-auto mb-8 text-center">
        <div className="mx-auto grid size-24 place-items-center rounded-full bg-primary text-white shadow-[0_0_0_14px_rgba(0,96,255,0.15)]"><Mic className="size-10" /></div>
        <div className="mt-3 font-semibold">Tinglayapman...</div>
        <Wave className="mx-auto mt-2 text-primary" />
        <Link href="/m/p/65/3" className="mx-auto mt-4 flex h-10 w-40 items-center justify-center gap-1 rounded-full bg-white text-[13px] font-semibold text-primary shadow"><Pause className="size-4" /> To&apos;xtatish</Link>
      </div>
    </div>
  );
}

export function VoiceAction() {
  const { addSection, newId, toast } = useApp();
  return (
    <div className="flex h-full flex-col bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/65/2"><ChevronLeft /></Link><RobotFace /><div className="flex-1"><b className="text-[13px]">Yordamchi · Onlayn</b><div className="text-[10px] text-muted">Saytingiz bo&apos;yicha yordamchi</div></div></div>
      <div className="px-3">
        <div className="mt-3 ml-auto w-fit rounded-2xl bg-primary-soft px-3 py-2 text-[12px]"><Mic className="inline size-3" /> <Wave /> 0:12</div>
        <div className="mt-3 flex gap-2"><RobotFace /><div className="rounded-2xl bg-white p-3 text-[12px]">Ajoyib! Sizning so&apos;rovingizga asosan bosh qismga aksiya banneri qo&apos;shishni tavsiya qilaman.</div></div>
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <div className="text-[13px] font-semibold"><Sparkles className="inline size-4 text-primary" /> Bosh qismga aksiya banneri qo&apos;shaymi?</div>
          <div className="mt-2 flex overflow-hidden rounded-xl bg-[#12324f] text-white">
            <div className="flex-1 p-2 text-[11px]"><span className="rounded bg-white/20 px-1">AKSIYA</span><div className="text-[14px] font-bold">Yangi kolleksiya</div>Tanlangan modellarga −30% chegirma!</div>
            <img src={photos.woman} alt="" className="h-20 w-24 object-cover" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => { addSection({ id: newId("sec"), type: "promo", label: "Aksiya banneri", hidden: false, data: { title: "Yangi kolleksiya", text: "−30% chegirma" } }); toast("success", "Banner qo'shildi"); }} className="h-10 rounded-xl bg-primary text-[13px] font-semibold text-white">✓ Ha, qo&apos;sh</button>
            <Link href="/m/p/65/1" className="flex h-10 items-center justify-center rounded-xl bg-slate-100 text-[13px] font-semibold">✕ Yo&apos;q</Link>
          </div>
        </div>
      </div>
      <div className="mt-auto flex items-center gap-2 px-3 pb-4"><Paperclip className="size-5 text-slate-400" /><div className="h-10 flex-1 rounded-full border bg-white" /><span className="grid size-10 place-items-center rounded-full bg-primary text-white"><Mic className="size-4" /></span></div>
    </div>
  );
}

export function MorePhone() {
  const groups = [
    ["Biznes", BarChart3, [["/m/p/62/1", Users, "Mijozlar"], ["/m/p/63/1", BarChart3, "Analitika"], ["/m/p/81/1", Megaphone, "Aksiyalar"]]],
    ["Sayt", Monitor, [["/m/p/66/2", Settings, "Sozlamalar"], ["/m/p/64/3", Globe, "Domen"], ["/m/p/66/2", Type, "Tillar"]]],
    ["Akkaunt", User, [["/m/p/71/1", CreditCard, "Tarif va to'lov"], ["/m/p/71/3", Users, "Jamoa"], ["/m/p/66/3", Bell, "Bildirishnomalar"]]],
    ["Yordam", Headphones, [["/m/p/65/1", Info, "Yordam markazi"], ["/m/p/65/1", Headphones, "Operator bilan aloqa"]]],
  ] as const;
  return (
    <AppPhone tab="more" badge={4}>
      <MenuLive />
      <div className="px-3 pb-24">
        <h1 className="mt-1 text-[24px] font-bold">Yana</h1>
        {groups.map(([title, GIcon, rows]) => (
          <div key={title} className="mt-2">
            <div className="flex items-center gap-1 rounded-t-xl bg-primary-soft px-3 py-1 text-[11px] font-semibold text-primary"><GIcon className="size-3.5" /> {title}</div>
            <div className="overflow-hidden rounded-b-xl bg-white">
              {rows.map(([href, Icon, label]) => (
                <Link key={label} href={href} className="flex items-center gap-2 border-b border-slate-50 px-3 py-2.5 text-[13px] font-medium last:border-0"><Icon className="size-4 text-slate-500" /> {label} <ChevronRight className="ml-auto size-4 text-slate-300" /></Link>
              ))}
            </div>
          </div>
        ))}
        <Link href="/kirish" className="mt-3 flex h-11 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 font-semibold text-danger">Chiqish</Link>
      </div>
    </AppPhone>
  );
}

export function SettingsRows() {
  const rows = [
    [Phone, "Aloqa", "Telefon, Telegram, Email", "+998 91 234 56 78"],
    [Clock, "Ish vaqti", "Do'konning ish vaqti", "Dush–Yak, 09:00 – 20:00"],
    [Truck, "Yetkazib berish", "Yetkazib berish shartlari", "Toshkent: 25 000 so'm"],
    [CreditCard, "To'lov usullari", "Qabul qilinadigan to'lovlar", "Click, Payme, Uzum, Naqd"],
    [Type, "Tillar", "Sayt tillari", "O'zbek, Русский"],
  ] as const;
  return (
    <AppPhone tab="more" badge={4}>
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/66/1"><ChevronLeft /></Link><div><b className="text-[16px]">Sayt sozlamalari</b><div className="text-[11px] text-muted">Saytingizning asosiy ma&apos;lumotlarini boshqaring.</div></div></div>
      <div className="mt-3 space-y-2 px-3">
        {rows.map(([Icon, title, sub, value]) => (
          <Link key={title} href="/m/p/74/1" className="flex items-center gap-2 rounded-2xl bg-white p-3">
            <IconTile><Icon className="size-4" /></IconTile>
            <span className="min-w-0 flex-1"><b className="block text-[13px]">{title}</b><span className="block truncate text-[11px] text-muted">{sub}</span></span>
            <span className="max-w-[110px] truncate text-right text-[11px] text-slate-400">{value}</span>
            <ChevronRight className="size-4 text-slate-300" />
          </Link>
        ))}
      </div>
    </AppPhone>
  );
}

export function NotifyPhone() {
  const { toast } = useApp();
  const [flags, setFlags] = useState([true, true, false, true]);
  const rows = [["Yangi buyurtma", "Yangi buyurtma kelganda xabar berish"], ["Mahsulot tugadi", "Omborda mahsulot qolganda xabar"], ["Kunlik hisobot (21:00)", "Har kuni savdo hisobotini yuborish"], ["Telegram'ga ham yuborish", "Xabarlarni Telegram botga ham jo'natish"]];
  return (
    <AppPhone tab="more" badge={4}>
      <div className="px-3"><div className="flex items-center gap-2"><Link href="/m/p/66/1"><ChevronLeft /></Link><div><b>Bildirishnomalar</b><div className="text-[11px] text-muted">Qaysi holatlarda xabar olishni tanlang.</div></div></div>
        {rows.map(([title, sub], i) => (
          <div key={title} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-3"><Bell className="size-4 text-primary" /><span className="flex-1"><b className="block text-[13px]">{title}</b><span className="text-[11px] text-muted">{sub}</span></span><Toggle on={flags[i]} onClick={() => setFlags((curr) => curr.map((v, idx) => idx === i ? !v : v))} /></div>
        ))}
        <div className="mt-3 rounded-2xl bg-primary-soft p-3 text-[12px]">
          <div className="flex items-center gap-2 font-semibold text-primary"><Send className="size-4" /> Telegram bilan ulash</div>
          <p className="mt-1 text-slate-600">Xabarlarni o&apos;z Telegram hisobingizga olish uchun ulang.</p>
          <button type="button" onClick={() => toast("success", "Telegram ulandi")} className="mt-2 flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Link2 className="size-4" /> Ulash</button>
        </div>
      </div>
    </AppPhone>
  );
}

export function EmptyProducts() {
  return (
    <AppPhone tab="products" badge={4}>
      <MenuLive />
      <div className="px-4 text-center">
        <div className="mt-2 flex items-center"><h1 className="text-[22px] font-bold">Mahsulotlar</h1><span className="ml-auto flex gap-2"><Search className="size-5" /><SlidersHorizontal className="size-5" /></span></div>
        <div className="mx-auto mt-10 h-28 w-32 rounded-3xl bg-gradient-to-b from-sky-100 to-white shadow-inner">
          <div className="mx-auto mt-6 h-16 w-20 rounded-xl border-4 border-primary/30 bg-white" />
        </div>
        <h2 className="mt-4 text-[20px] font-bold">Hali mahsulot yo&apos;q</h2>
        <p className="text-[13px] text-muted">Birinchi mahsulotni 1 daqiqada qo&apos;shing.</p>
        <Link href="/m/p/60/1" className="mt-4 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><Camera className="size-4" /> Kamera bilan qo&apos;shish</Link>
        <Link href="/m/p/77/1" className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-100 font-semibold"><Mic className="size-4" /> Gapirib qo&apos;shish</Link>
      </div>
    </AppPhone>
  );
}

export function ConfirmSheet() {
  const { toast, removeSection } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <MenuLive />
      <div className="px-3 opacity-40">
        <h1 className="mt-2 text-[22px] font-bold">Mahsulotlar</h1>
        {catalog.slice(0, 2).map((item) => <div key={item.id} className="mt-2 flex items-center gap-2 rounded-xl bg-white p-2"><img src={item.image} alt="" className="size-10 rounded-lg object-cover" /><span className="text-[13px]"><b>{item.name}</b><div>{som(item.price)}</div></span></div>)}
      </div>
      <div className="absolute inset-0 bg-slate-900/35" />
      <div className="absolute inset-x-5 top-44 rounded-3xl bg-white p-4 text-center shadow-xl">
        <Link href="/m/p/67/1" className="absolute right-3 top-3"><X className="size-4" /></Link>
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-red-50 text-danger"><Trash2 /></span>
        <h2 className="mt-2 text-[16px] font-bold">Bo&apos;limni o&apos;chirasizmi?</h2>
        <p className="text-[12px] text-muted">Buni orqaga qaytarish mumkin.</p>
        <button type="button" onClick={() => { removeSection("promo"); toast("success", "O'chirildi"); }} className="mt-3 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-red-500 font-semibold text-white"><Trash2 className="size-4" /> O&apos;chirish</button>
        <Link href="/m/p/67/1" className="mt-2 flex h-11 items-center justify-center rounded-xl bg-slate-100 font-semibold">Bekor qilish</Link>
      </div>
      <div className="absolute inset-x-4 bottom-24 flex items-center gap-2 rounded-2xl bg-emerald-600 px-3 py-3 text-[13px] font-semibold text-white"><Check className="size-4" /> Saqlandi ✓ <X className="ml-auto size-4" /></div>
      <OwnerTabs active="products" badge={4} />
    </div>
  );
}

export function OfflinePhone() {
  const [tryAgain, setTryAgain] = useState(false);
  return (
    <AppPhone tab="products" badge={4}>
      <MenuLive />
      <div className="px-3">
        <div className="mt-2 flex items-center"><h1 className="text-[22px] font-bold">Mahsulotlar</h1><span className="ml-auto flex gap-2"><Search /><SlidersHorizontal /></span></div>
        <div className="mt-2 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-[12px] font-semibold text-danger"><span className="text-lg">⌁</span> Internet yo&apos;q — o&apos;zgarishlar telefoningizda saqlanmoqda.</div>
        {[0, 1, 2].map((i) => <div key={i} className="mt-2 h-16 animate-pulse rounded-2xl bg-white"><div className="m-3 h-8 rounded-lg bg-slate-100" /></div>)}
        <button type="button" onClick={() => setTryAgain(true)} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white">↻ Qayta urinish</button>
        {tryAgain ? <p className="mt-2 text-center text-[12px] text-muted">Hali ham oflayn.</p> : null}
      </div>
    </AppPhone>
  );
}

export function PublicHomePhone() {
  return (
    <div className="h-full overflow-hidden bg-white">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={22} compact /><Menu className="size-6" /></div>
      <div className="px-4">
        <h1 className="mt-3 text-[26px] font-bold leading-[1.15]">Biznesingiz uchun sayt — <span className="text-primary underline decoration-primary/40">10 daqiqada</span></h1>
        <p className="mt-2 text-[12px] text-muted">Do&apos;kon, kafe, klinika yoki xizmat biznesingiz uchun zamonaviy saytni kod yozmasdan o&apos;zingiz yarating.</p>
        <Link href="/boshlash" className="mt-3 flex h-11 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><Rocket className="size-4" /> Bepul boshlash →</Link>
        <Link href="/shablonlar" className="mt-2 flex h-11 items-center justify-center gap-2 rounded-xl border font-semibold"><LayoutGrid className="size-4" /> Shablonlarni ko&apos;rish</Link>
        <div className="relative mt-4 overflow-hidden rounded-2xl border bg-slate-50 p-3 shadow">
          <div className="text-[11px] font-semibold">ModaUZ</div>
          <img src={photos.woman} alt="" className="mt-1 h-24 w-full rounded-xl object-cover" />
        </div>
        {[["1", "Shablon tanlang", "Sizga mos dizaynni tanlang."], ["2", "Ma'lumotlarni kiriting", "Mahsulot, narx va aloqa ma'lumotlarini qo'shing."], ["3", "Saytni chop eting", "Saytingiz tayyor — havola bilan ulashing."]].map(([n, t, s]) => (
          <div key={n} className="mt-2 flex gap-2 text-[12px]"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-white">{n}</span><span><b>{t}</b><div className="text-muted">{s}</div></span></div>
        ))}
      </div>
    </div>
  );
}

export function PublicTemplatesPhone() {
  const [chip, setChip] = useState("Hammasi");
  const cards = [
    ["Moda Store", "Kiyim do'koni", photos.woman, "Yangi kolleksiya"],
    ["Aroma Shop", "Atir va kosmetika", photos.perfume, "Parfyumlar dunyosi"],
    ["CoffeeLab", "Kafe / Restoran", photos.coffee, "Kafe va shirinliklar"],
    ["DentaCare", "Klinika", photos.doctor, "Sog'lom tabassum"],
  ];
  return (
    <div className="h-full overflow-hidden bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={22} compact /><Menu className="size-6" /></div>
      <div className="px-4">
        <h1 className="mt-2 text-[22px] font-bold">Shablonlar</h1>
        <p className="text-[12px] text-muted">Biznesingizga mos tayyor dizaynlar.</p>
        <div className="mt-2 flex gap-1 overflow-hidden">{["Hammasi", "Kiyim", "Atir", "Kafe", "Klinika", "Salon"].map((item) => <button key={item} type="button" onClick={() => setChip(item)} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${chip === item ? "bg-primary text-white" : "bg-white"}`}>{item}</button>)}</div>
        {cards.filter((card) => chip === "Hammasi" || card[1].includes(chip) || (chip === "Kiyim" && card[0] === "Moda Store")).map(([name, niche, image, title]) => (
          <div key={name} className="mt-2 flex gap-2 rounded-2xl bg-white p-2 shadow-sm">
            <img src={image} alt="" className="h-16 w-24 rounded-xl object-cover" />
            <div className="min-w-0 flex-1"><div className="text-[10px] text-muted">{title}</div><b className="text-[13px]">{name}</b><div className="text-[10px] text-muted">{niche}</div>
              <div className="mt-1 flex gap-1"><Link href={`/s/moda-uz`} className="rounded-lg border px-2 py-1 text-[10px]">Ko&apos;rish</Link><Link href="/boshlash" className="rounded-lg bg-primary px-2 py-1 text-[10px] text-white">Tanlash</Link></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicPricingPhone() {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState(false);
  const plans = [
    ["Start", "Yangi boshlovchilar uchun", "89 000", ["1 ta sayt", "10 ta mahsulot", "Asosiy shablonlar", "SaytStudio subdomeni"]],
    ["Biznes", "O'sayotgan bizneslar uchun", "720 000", ["3 ta sayt", "Cheksiz mahsulot", "Premium shablonlar", "O'z domenini ulash", "Analitika va sotuvlar hisoboti"]],
    ["Pro", "Katta bizneslar uchun", "1 490 000", ["Cheksiz saytlar", "Cheksiz mahsulot", "Jamoa (3+ operator)", "Kengaytirilgan analitika", "Priority qo'llab-quvvatlash"]],
  ] as const;
  return (
    <div className="h-full overflow-hidden bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={22} compact /><Menu className="size-6" /></div>
      <div className="px-4">
        <h1 className="mt-2 text-[22px] font-bold">Tariflar</h1>
        <p className="text-[12px] text-muted">Ehtiyojingizga mos tarifni tanlang.</p>
        <div className="mt-2 grid grid-cols-2 rounded-full bg-white p-1 text-[12px] font-semibold">
          <button type="button" onClick={() => setYearly(false)} className={`h-8 rounded-full ${yearly ? "" : "bg-primary text-white"}`}>Oylik</button>
          <button type="button" onClick={() => setYearly(true)} className={`h-8 rounded-full ${yearly ? "bg-primary text-white" : ""}`}>Yillik −20%</button>
        </div>
        {plans.map(([name, sub, price, feats], index) => (
          <div key={name} className={`mt-2 rounded-2xl bg-white p-3 ${index === 1 ? "border-2 border-primary" : ""}`}>
            <div className="flex items-center gap-1 text-[14px] font-bold">{name} {index === 1 ? <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] text-white">Ommabop</span> : null}<span className="ml-auto text-[12px]">{yearly ? Math.round(Number(price.replace(/\s/g, "")) * 0.8).toLocaleString("fr-FR").replace(/\u202f/g, " ") : price} so&apos;m / oy</span></div>
            <div className="text-[11px] text-muted">{sub}</div>
            {feats.map((feat) => <div key={feat} className="mt-0.5 text-[11px] text-emerald-700">✓ {feat}</div>)}
            <Link href="/boshlash" className={`mt-2 flex h-9 items-center justify-center rounded-xl text-[12px] font-semibold ${index === 1 ? "bg-primary text-white" : "border"}`}>Tanlash</Link>
          </div>
        ))}
        <button type="button" onClick={() => setOpen(!open)} className="mt-3 flex w-full items-center justify-between text-left text-[13px] font-semibold">Saytni yaratish uchun dasturlash bilimi kerakmi? <ChevronDown className="size-4" /></button>
        {open ? <p className="text-[12px] text-muted">Yo&apos;q. Shablonni tanlab, ma&apos;lumotlarni kiriting.</p> : null}
        <div className="mt-2 text-[13px] font-semibold">O&apos;z domenimni ulay olamanmi?</div>
      </div>
    </div>
  );
}

export function SiteListPhone() {
  const cards = [
    ["ModaUZ", "moda-uz.saytstudio.uz", "Chop etilgan", photos.woman, true],
    ["CoffeeLab", "coffeelab.saytstudio.uz", "Qoralama", photos.coffee, false],
    ["DentaCare", "dentacare.saytstudio.uz", "Chop etilgan", photos.doctor, true],
  ] as const;
  return (
    <div className="h-full bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={22} compact /><span className="flex gap-2"><Bell className="size-5" /><Menu className="size-5" /></span></div>
      <div className="px-4">
        <h1 className="mt-2 text-[22px] font-bold">Saytlarim</h1>
        <p className="text-[12px] text-muted">Barcha yaratgan saytlaringiz shu yerda.</p>
        {cards.map(([name, url, status, image, live]) => (
          <div key={name} className="mt-2 flex gap-2 rounded-2xl bg-white p-2 shadow-sm">
            <img src={image} alt="" className="h-16 w-20 rounded-xl object-cover" />
            <div className="min-w-0 flex-1"><b>{name}</b><div className="truncate text-[11px] text-primary">{url}</div><span className={`text-[11px] font-semibold ${live ? "text-emerald-600" : "text-amber-600"}`}>{live ? "✓" : "●"} {status}</span>
              <div className="mt-1 flex gap-1"><Link href="/m/p/55/1" className="rounded-lg border px-2 py-1 text-[11px]">Tahrirlash</Link><span className="rounded-lg border px-2 py-1 text-[11px]">···</span></div>
            </div>
          </div>
        ))}
        <Link href="/m/p/69/2" className="mt-3 flex h-14 items-center justify-center rounded-2xl border border-dashed border-primary text-[13px] font-semibold text-primary">+ Yangi sayt</Link>
      </div>
    </div>
  );
}

export function BuildingPhone() {
  const steps = [["Ma'lumotlar tahlil qilindi", true], ["Dizayn tanlandi", true], ["Sahifalar yaratilmoqda", true], ["Saytni yakuniy sozlash...", false]] as const;
  return (
    <div className="h-full bg-white text-center">
      <StatusBar />
      <div className="flex items-center px-3"><Link href="/m/p/69/1"><ChevronLeft /></Link><Logo size={22} compact className="mx-auto" /></div>
      <div className="mx-auto mt-4 h-28 w-40 rounded-2xl bg-primary-soft">
        <div className="mx-auto mt-4 h-16 w-24 rounded-lg bg-white shadow" />
      </div>
      <h1 className="mt-3 text-[20px] font-bold">Saytingiz tayyorlanmoqda...</h1>
      <p className="px-8 text-[12px] text-muted">AI yordamida saytingiz tayyorlanmoqda. Iltimos, biroz kuting.</p>
      <div className="mx-4 mt-3 space-y-2 text-left text-[13px]">
        {steps.map(([label, done]) => <div key={label} className="flex items-center gap-2">{done ? <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-white"><Check className="size-3" /></span> : <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />}<span>{label}</span></div>)}
      </div>
      <div className="mx-4 mt-4 text-left text-[12px]">Tayyorlik: 80% <b className="float-right">80%</b><div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-full w-4/5 rounded-full bg-primary" /></div></div>
      <p className="mt-3 text-[11px] text-muted">Odatda bu jarayon 30–60 soniya davom etadi.</p>
      <Link href="/m/p/69/3" className="mx-4 mt-4 flex h-11 items-center justify-center rounded-xl bg-primary font-semibold text-white">Ko&apos;rish</Link>
    </div>
  );
}

export function PreviewPhone() {
  const [desk, setDesk] = useState(true);
  return (
    <div className="relative h-full bg-white">
      <StatusBar />
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/69/2"><ChevronLeft /></Link><div><b>Ko&apos;rish rejimi</b><div className="text-[11px] text-muted">Saytingiz mijozlar ko&apos;radigan ko&apos;rinishda.</div></div></div>
      <div className="mx-3 mt-2 overflow-hidden rounded-2xl border">
        <div className="flex items-center gap-2 bg-white px-2 py-1 text-[11px]"><b>ModaUZ</b><span className="ml-auto">Bosh sahifa</span><Search className="size-3" /></div>
        <div className="relative h-36 bg-[#12324f] text-white">
          <img src={photos.woman} alt="" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover" />
          <div className="relative p-3"><div className="text-[18px] font-bold leading-tight">Yangi<br />kolleksiya</div><div className="text-[10px]">Zamonaviy va sifatli kiyimlar</div><span className="mt-2 inline-flex rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-ink">Kolleksiyani ko&apos;rish →</span></div>
        </div>
        <div className="grid grid-cols-3 gap-1 bg-white p-2 text-center text-[9px]"><span>Tez yetkazib berish</span><span>Sifat kafolati</span><span>Qulay to&apos;lov</span></div>
        <div className="bg-slate-50 p-2"><div className="text-[12px] font-bold">Mashhur mahsulotlar</div><div className="mt-1 flex gap-1">{[photos.dress, photos.woman, photos.bag].map((src) => <img key={src} src={src} alt="" className="h-14 flex-1 rounded-lg object-cover" />)}</div></div>
      </div>
      <div className="mx-3 mt-2 flex items-center gap-2 rounded-2xl border p-2 text-[12px]">
        <Monitor className="size-4" /><span className="flex-1">Kompyuterda qanday ko&apos;rinadi</span><Toggle on={desk} onClick={() => setDesk(!desk)} />
        {desk ? <img src={photos.woman} alt="" className="h-8 w-14 rounded object-cover" /> : null}
      </div>
      <div className="absolute inset-x-6 bottom-4 flex gap-2">
        <span className="flex h-11 flex-1 items-center justify-center gap-1 rounded-full border bg-white text-[12px] font-semibold"><Eye className="size-4" /> Ko&apos;rish rejimi</span>
        <Link href="/m/p/55/1" className="flex h-11 flex-1 items-center justify-center gap-1 rounded-full bg-primary text-[12px] font-semibold text-white"><Pencil className="size-4" /> Tahrirga qaytish</Link>
      </div>
    </div>
  );
}

const pages = [
  [Home, "Bosh sahifa", "/"],
  [LayoutGrid, "Katalog", "/katalog"],
  [Info, "Biz haqimizda", "/biz-haqimizda"],
  [Phone, "Aloqa", "/aloqa"],
  [ShoppingCart, "Savat", "/savat"],
] as const;

export function PagesPhone() {
  const [on, setOn] = useState([true, true, true, true, false]);
  return (
    <div className="h-full bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-4"><Logo size={22} compact /><span className="flex gap-2"><Bell className="size-5" /><Menu className="size-5" /></span></div>
      <div className="px-4">
        <h1 className="mt-2 text-[22px] font-bold">Sahifalar</h1>
        <p className="text-[12px] text-muted">Saytingizdagi sahifalarni boshqaring.</p>
        {pages.map(([Icon, name, slug], i) => (
          <div key={name} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-3">
            <IconTile><Icon className="size-4" /></IconTile>
            <span className="flex-1"><b className="text-[13px]">{name}</b><div className="text-[11px] text-muted">{slug}</div></span>
            <Link href="/m/p/70/2" className="text-slate-400">···</Link>
            <span className="text-right text-[10px] text-muted">Menyuda<Toggle on={on[i]} onClick={() => setOn((curr) => curr.map((v, idx) => idx === i ? !v : v))} /></span>
          </div>
        ))}
        <button type="button" className="mt-3 flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Plus className="size-4" /> Sahifa qo&apos;shish</button>
      </div>
    </div>
  );
}

export function PageSettingsPhone() {
  const { toast } = useApp();
  const [name, setName] = useState("Biz haqimizda");
  const [slug, setSlug] = useState("biz-haqimizda");
  const [menu, setMenu] = useState(true);
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="px-4 opacity-30"><h1 className="text-[22px] font-bold">Sahifalar</h1><p className="text-[12px]">Saytingizdagi sahifalarni boshqaring.</p></div>
      <div className="absolute inset-0 bg-slate-900/30" />
      <div className="absolute inset-x-3 bottom-3 top-28 overflow-hidden rounded-[24px] bg-white p-4">
        <div className="flex items-center justify-between"><b>Sahifa sozlamalari</b><Link href="/m/p/70/1"><X className="size-4" /></Link></div>
        <Label>Nomi</Label>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
        <Label>Havola (URL)</Label>
        <div className="flex h-9 items-center overflow-hidden rounded-xl border text-[11px]"><span className="bg-slate-50 px-2 text-muted">moda-uz.saytstudio.uz/</span><input value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-2 outline-none" /></div>
        <div className="mt-3 flex items-center gap-2 text-[12px]"><span className="flex-1"><b>Menyuda ko&apos;rsatish</b><div className="text-muted">Bu sahifa sayt menyusida ko&apos;rinadi.</div></span><Toggle on={menu} onClick={() => setMenu(!menu)} /></div>
        <div className="mt-3 text-[13px] font-semibold">Google&apos;da ko&apos;rinishi</div>
        <div className="mt-1 rounded-xl border p-2 text-[12px]"><div className="text-[11px] text-emerald-700">moda-uz.saytstudio.uz › {slug}</div><b className="text-primary">{name} — ModaUZ</b><div className="text-muted">ModaUZ — zamonaviy va sifatli kiyimlar do&apos;koni.</div></div>
        <div className="mt-2 flex gap-2 rounded-xl bg-primary-soft p-2 text-[11px] text-primary"><Info className="size-4 shrink-0" /> Bu sahifa Google&apos;da shunday nom va tavsif bilan ko&apos;rinadi.</div>
        <button type="button" onClick={() => toast("success", "Sahifa saqlandi")} className="mt-3 h-11 w-full rounded-xl bg-primary font-semibold text-white">✓ Saqlash</button>
      </div>
    </div>
  );
}

export function MediaPhone() {
  const { toast } = useApp();
  const [tab, setTab] = useState("Mening rasmlarim");
  const [sel, setSel] = useState(1);
  const imgs = [photos.hoodie, photos.woman, photos.bag, photos.woman, photos.hoodie, photos.perfume, photos.rack, photos.woman, photos.coffee];
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <div className="flex items-center gap-2 px-3"><Link href="/m/p/70/1"><ChevronLeft /></Link><Logo size={20} compact /></div>
      <div className="px-4">
        <h1 className="text-[22px] font-bold">Rasmlar</h1>
        <p className="text-[12px] text-muted">Saytingiz uchun rasm tanlang yoki yuklang.</p>
        <div className="mt-2"><Seg items={["Mening rasmlarim", "Bepul rasmlar"]} value={tab} onChange={setTab} /></div>
        <div className="mt-2 grid grid-cols-2 gap-2"><button type="button" className="flex h-10 items-center justify-center gap-1 rounded-xl border text-[12px]"><Camera className="size-4" /> Kamera</button><button type="button" className="flex h-10 items-center justify-center gap-1 rounded-xl border text-[12px]"><ImageIcon className="size-4" /> Galereya</button></div>
        <div className="mt-2 grid grid-cols-3 gap-2">{imgs.map((src, i) => <button key={src + i} type="button" onClick={() => setSel(i)} className={`relative overflow-hidden rounded-xl ${sel === i ? "ring-2 ring-primary" : ""}`}><img src={src} alt="" className="h-20 w-full object-cover" />{sel === i ? <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-white"><Check className="size-3" /></span> : null}</button>)}</div>
      </div>
      <button type="button" onClick={() => toast("success", "Rasm tanlandi")} className="mx-4 mt-auto mb-4 h-11 rounded-xl bg-primary font-semibold text-white">✓ Tanlash (1)</button>
    </div>
  );
}

function SiteNav({ active = "" }: { active?: string }) {
  return (
    <div className="mx-2 mt-2 flex items-center gap-1 overflow-hidden rounded-xl border bg-white px-2 py-1.5 text-[9px]">
      <ShoppingBag className="size-3" /><b className="text-[11px]">ModaUZ</b>
      {["Bosh sahifa", "Katalog", "Biz haqimizda", "Aloqa"].map((item) => <span key={item} className={`rounded px-1 ${active === item ? "bg-primary-soft text-primary" : "text-slate-500"}`}>{item}</span>)}
      <Search className="ml-auto size-3" /><ShoppingBag className="size-3" />
    </div>
  );
}

export function HeaderSheet() {
  const { toast, patchSection } = useApp();
  const [items, setItems] = useState(["Bosh sahifa", "Katalog", "Biz haqimizda", "Aloqa"]);
  const [flags, setFlags] = useState([true, true, true]);
  const [tab, setTab] = useState("Kontent");
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar /><StudioTop />
      <SiteNav />
      <div className="mx-2 mt-1 h-24 overflow-hidden rounded-xl bg-[#12324f] text-white"><img src={photos.woman} alt="" className="float-right h-full w-28 object-cover" /><div className="p-2 text-[14px] font-bold">Yangi kolleksiya<div className="text-[10px] font-normal">−30% chegirma</div></div></div>
      <div className="absolute inset-x-2 bottom-2 top-[230px] overflow-hidden rounded-[22px] bg-white p-3 shadow-lg">
        <Seg items={["Kontent", "Dizayn"]} value={tab} onChange={setTab} />
        <div className="mt-2 text-[14px] font-bold">Sarlavha (Menyu)</div>
        <Label>Logo</Label>
        <div className="flex items-center gap-2"><span className="flex h-9 flex-1 items-center gap-1 rounded-xl border px-2 text-[13px]"><ShoppingBag className="size-4" /> ModaUZ</span><button type="button" className="h-9 rounded-xl border px-2 text-[12px]">Almashtirish</button></div>
        <Label>Menyu bandlari</Label>
        {items.map((item) => (
          <div key={item} className="mt-1 flex items-center gap-2 rounded-xl border px-2 py-1.5 text-[12px]"><GripVertical className="size-3 text-slate-300" />{item}<button type="button" onClick={() => setItems((curr) => curr.filter((x) => x !== item))} className="ml-auto text-danger"><Trash2 className="size-3.5" /></button></div>
        ))}
        <button type="button" onClick={() => setItems((curr) => [...curr, "Yangi band"])} className="mt-2 w-full text-center text-[12px] font-semibold text-primary">+ Band qo&apos;shish</button>
        {["Telefon raqam", "Savat", "Til (UZ / RU)"].map((label, i) => (
          <div key={label} className="mt-2 flex items-center text-[12px]"><span className="flex-1">{label}</span><Toggle on={flags[i]} onClick={() => setFlags((curr) => curr.map((v, idx) => idx === i ? !v : v))} /></div>
        ))}
        <button type="button" onClick={() => { patchSection("header", { items: items.join("|") }); toast("success", "Menyu saqlandi"); }} className="mt-2 h-9 w-full rounded-xl bg-primary text-[12px] font-semibold text-white">Saqlash</button>
      </div>
    </div>
  );
}

export function ProductsSectionSheet() {
  const [mode, setMode] = useState("Barchasi");
  const [count, setCount] = useState(8);
  const [cols, setCols] = useState("3");
  const [price, setPrice] = useState(true);
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar /><StudioTop />
      <SiteNav />
      <div className="mx-2 mt-1 rounded-xl border border-dashed border-primary bg-white p-2">
        <div className="flex text-[11px] font-semibold"><span>Mashhur mahsulotlar</span><span className="ml-auto text-primary">Barchasini ko&apos;rish</span></div>
        <div className="mt-1 flex gap-1">{[photos.dress, photos.woman, photos.bag, photos.hoodie].map((src) => <img key={src} src={src} alt="" className="h-12 flex-1 rounded-lg object-cover" />)}</div>
      </div>
      <div className="absolute inset-x-2 bottom-2 top-[250px] overflow-hidden rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Mahsulotlar bo&apos;limi</div>
        <Label>Sarlavha</Label>
        <input className={field} defaultValue="Mashhur mahsulotlar" />
        <Label>Mahsulotlarni ko&apos;rsatish</Label>
        <div className="grid grid-cols-3 gap-1 text-[10px]">
          {["Barchasi", "Toifa bo'yicha", "Qo'lda tanlash"].map((item) => <button key={item} type="button" onClick={() => setMode(item)} className={`rounded-xl border p-1 ${mode === item ? "border-primary bg-primary-soft" : ""}`}>{item}</button>)}
        </div>
        <div className="mt-2 flex items-center text-[13px]">Soni <span className="ml-auto flex items-center gap-2"><button type="button" onClick={() => setCount((n) => Math.max(1, n - 1))} className="grid size-7 place-items-center rounded-lg bg-slate-100">−</button><b>{count}</b><button type="button" onClick={() => setCount((n) => n + 1)} className="grid size-7 place-items-center rounded-lg bg-slate-100">+</button></span></div>
        <div className="mt-2 flex items-center text-[13px]">Qatorda <span className="ml-auto w-24"><Seg items={["2", "3"]} value={cols} onChange={setCols} /></span></div>
        <div className="mt-2 flex items-center text-[13px]"><span className="flex-1">Narxni ko&apos;rsatish</span><Toggle on={price} onClick={() => setPrice(!price)} /></div>
      </div>
    </div>
  );
}

export function FeaturesSheet() {
  const [open, setOpen] = useState("Qulay to'lov");
  const rows = [["Tez yetkazib berish", Truck], ["Sifat kafolati", Shield], ["Qulay to'lov", CreditCard], ["Yordam", Headphones]] as const;
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar /><StudioTop />
      <SiteNav />
      <div className="mx-2 mt-1 grid grid-cols-4 gap-1 rounded-xl border border-dashed border-primary bg-white p-2 text-center text-[8px]">
        {rows.map(([label, Icon]) => <div key={label}><Icon className="mx-auto size-4 text-primary" />{label}</div>)}
      </div>
      <div className="absolute inset-x-2 bottom-2 top-[210px] overflow-hidden rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Afzalliklar</div>
        {rows.map(([label, Icon]) => (
          <div key={label} className="mt-1 rounded-xl border">
            <button type="button" onClick={() => setOpen(open === label ? "" : label)} className="flex w-full items-center gap-2 px-2 py-2 text-left text-[12px]"><Icon className="size-4 text-primary" />{label}<ChevronDown className="ml-auto size-4" /></button>
            {open === label ? (
              <div className="px-2 pb-2">
                <div className="flex items-center gap-2 text-[12px]">Icon <CreditCard className="size-4" /><span className="rounded-lg border px-2 py-1">Almashtirish</span></div>
                <Label>Sarlavha</Label><input className={field} defaultValue={label} />
                <Label>Matn</Label><input className={field} defaultValue="Click, Payme, Uzum" />
              </div>
            ) : null}
          </div>
        ))}
        <button type="button" className="mt-2 w-full text-[12px] font-semibold text-primary">+ Band qo&apos;shish</button>
      </div>
    </div>
  );
}

export function BillingPhone() {
  const [pay, setPay] = useState("Click");
  return (
    <div className="h-full overflow-hidden bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-3"><Logo size={20} compact /><span className="flex gap-2"><Bell className="size-4" /><Menu className="size-5" /></span></div>
      <div className="px-3">
        <h1 className="mt-1 text-[20px] font-bold">Tarif va to&apos;lov</h1>
        <p className="text-[11px] text-muted">Tarifingiz va to&apos;lov ma&apos;lumotlarini boshqaring.</p>
        <div className="mt-2 rounded-2xl bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2"><Crown className="size-4 text-primary" /><div><b>Biznes</b><div className="text-[11px] text-muted">Joriy tarif · Keyingi yangilanish: 15-yan, 2027</div></div><span className="ml-auto rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">Faol</span></div>
          <div className="mt-2 text-[12px]">Mahsulotlar <b className="float-right">24 / 200</b><div className="h-1.5 rounded-full bg-slate-100"><div className="h-full w-[12%] rounded-full bg-primary" /></div></div>
          <div className="mt-2 text-[12px]">Rasmlar (saqlash) <b className="float-right">1.2 GB / 5 GB</b><div className="h-1.5 rounded-full bg-slate-100"><div className="h-full w-1/4 rounded-full bg-sky-400" /></div></div>
        </div>
        <div className="mt-2 text-[13px] font-bold">To&apos;lov usuli</div>
        <div className="mt-1 grid grid-cols-3 gap-2">{["Click", "Payme", "Uzum"].map((name) => <button key={name} type="button" onClick={() => setPay(name)} className={`h-14 rounded-xl border bg-white text-[12px] font-semibold ${pay === name ? "border-primary" : ""}`}>{name}</button>)}</div>
        <button type="button" className="mt-2 h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-white">Tarifni uzaytirish / Yangilash</button>
        <div className="mt-2 text-[13px] font-bold">To&apos;lovlar tarixi</div>
        {[["Biznes (1 oy)", "15-dek, 2026"], ["Biznes (1 oy)", "15-noy, 2026"], ["Start (1 oy)", "15-okt, 2026"]].map(([name, date]) => (
          <div key={date} className="mt-1 flex items-center gap-2 rounded-xl bg-white px-2 py-2 text-[12px]"><Check className="size-4 text-emerald-500" /><span><b>{name}</b><div className="text-muted">{date}</div></span><span className="ml-auto">— so&apos;m</span><span className="text-primary">Chek</span></div>
        ))}
      </div>
    </div>
  );
}

export function ProfilePhone() {
  const { patchAccount, toast } = useApp();
  const [name, setName] = useState("Ibrohim Aka");
  const [phone, setPhone] = useState("+998 91 234 56 78");
  const [email, setEmail] = useState("ibrohim@saytstudio.uz");
  return (
    <div className="h-full bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center px-2"><Link href="/m/p/71/1"><ChevronLeft /></Link><Logo size={20} compact className="mx-auto" /><Bell className="size-4" /><Menu className="ml-2 size-5" /></div>
      <div className="px-4 text-center">
        <h1 className="text-left text-[22px] font-bold">Profil</h1>
        <p className="text-left text-[12px] text-muted">Shaxsiy ma&apos;lumotlaringizni boshqaring.</p>
        <div className="relative mx-auto mt-2 size-20">
          <img src={photos.man} alt="" className="size-20 rounded-full object-cover" />
          <span className="absolute bottom-0 right-0 grid size-7 place-items-center rounded-full bg-primary text-white"><Camera className="size-3.5" /></span>
        </div>
        <div className="mt-2 text-left"><Label>Ism va familiya</Label><div className={`${field} flex items-center gap-2`}><User className="size-4 text-muted" /><input value={name} onChange={(e) => setName(e.target.value)} className="w-full outline-none" /></div></div>
        <div className="text-left"><Label>Telefon raqam</Label><div className={`${field} flex items-center gap-2`}><Phone className="size-4 text-muted" /><input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full outline-none" /></div></div>
        <div className="text-left"><Label>Email</Label><div className={`${field} flex items-center gap-2`}><Mail className="size-4 text-muted" /><input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full outline-none" /></div></div>
        <div className="text-left"><Label>Til</Label><div className={`${field} flex items-center`}><Globe className="mr-2 size-4 text-muted" /> O&apos;zbek <ChevronDown className="ml-auto size-4" /></div></div>
        <button type="button" onClick={() => { patchAccount({ name, email, phone }); toast("success", "Profil saqlandi"); }} className="mt-4 h-11 w-full rounded-xl bg-primary font-semibold text-white">✓ Saqlash</button>
      </div>
    </div>
  );
}

export function TeamPhone() {
  const [open, setOpen] = useState(true);
  const [role, setRole] = useState("Egasi");
  const members = [
    ["IA", "Ibrohim Aka", "ibrohim@saytstudio.uz", "Egasi", "bg-emerald-500", "text-emerald-700 bg-emerald-50"],
    ["AZ", "Aziza Karimova", "aziza@saytstudio.uz", "Menejer", "bg-sky-500", "text-primary bg-primary-soft"],
    ["DK", "Dilshod Xasanov", "dilshod@saytstudio.uz", "Operator", "bg-amber-500", "text-violet-700 bg-violet-50"],
  ];
  return (
    <div className="relative h-full bg-[#f7f9fc]">
      <StatusBar />
      <div className="flex items-center px-2"><Link href="/m/p/71/2"><ChevronLeft /></Link><Logo size={20} compact className="mx-auto" /><Menu className="size-5" /></div>
      <div className={`px-3 ${open ? "opacity-40" : ""}`}>
        <h1 className="text-[22px] font-bold">Jamoa</h1>
        <p className="text-[12px] text-muted">Saytingiz ustida ishlaydigan jamoa a&apos;zolari.</p>
        <button type="button" onClick={() => setOpen(true)} className="mt-2 flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Plus className="size-4" /> Taklif qilish</button>
        {members.map(([ini, name, mail, badge, color, tone]) => (
          <div key={name} className="mt-2 flex items-center gap-2 rounded-2xl bg-white p-2"><span className={`grid size-9 place-items-center rounded-full text-[11px] font-bold text-white ${color}`}>{ini}</span><span className="flex-1"><b className="text-[13px]">{name}</b><div className="text-[11px] text-muted">{mail}</div></span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone}`}>{badge}</span></div>
        ))}
      </div>
      {open ? (
        <>
          <div className="absolute inset-0 bg-slate-900/30" />
          <div className="absolute inset-x-3 bottom-3 rounded-3xl bg-white p-4 shadow-xl">
            <div className="flex justify-between"><b>Rolni tanlang</b><button type="button" onClick={() => setOpen(false)}><X className="size-4" /></button></div>
            {([["Egasi", "To'liq boshqaruv: barcha sozlamalar, to'lov, jamoa va o'chirish huquqi.", Crown], ["Menejer", "Kontent va savdo bilan ishlaydi: mahsulotlar, buyurtmalar, sahifalar.", User], ["Operator", "Buyurtmalar va mijozlar bilan ishlaydi, asosiy ma'lumotlarni ko'radi.", Headphones]] as const).map(([title, text, Icon]) => (
              <button key={String(title)} type="button" onClick={() => setRole(String(title))} className={`mt-2 flex w-full items-start gap-2 rounded-xl border p-2 text-left ${role === title ? "border-primary bg-primary-soft" : ""}`}>
                <Icon className="mt-0.5 size-4 text-primary" />
                <span className="flex-1"><b className="text-[13px]">{title}</b><div className="text-[11px] text-muted">{text}</div></span>
                <span className={`mt-1 size-4 rounded-full border ${role === title ? "border-primary bg-primary" : ""}`} />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export function AboutSheet() {
  const { toast, patchSection } = useApp();
  const [title, setTitle] = useState("Biz haqimizda");
  const [text, setText] = useState("ModaUZ — zamonaviy kiyimlar, qulay narx va sifatli xizmatni ta'minlaydigan onlayn do'kon.");
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop />
      <SiteNav active="Biz haqimizda" />
      <div className="mx-2 mt-1 h-20 overflow-hidden rounded-xl bg-slate-200"><img src={photos.rack} alt="" className="h-full w-full object-cover" /><div className="absolute left-4 top-[150px] text-[16px] font-bold text-white">Biz haqimizda</div></div>
      <div className="absolute inset-x-2 bottom-2 top-[230px] overflow-hidden rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Biz haqimizda</div>
        <Label>Sarlavha</Label><input className={field} value={title} onChange={(e) => setTitle(e.target.value)} />
        <Label>Matn</Label>
        <div className="mb-1 flex gap-2 text-slate-500"><Bold className="size-4" /><Italic className="size-4" /><List className="size-4" /><Link2 className="size-4" /></div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-16 w-full rounded-xl border p-2 text-[12px] outline-none" />
        <Label>Rasm</Label>
        <div className="flex items-center gap-2"><img src={photos.rack} alt="" className="h-10 w-14 rounded-lg object-cover" /><span className="rounded-lg border px-2 py-1 text-[12px]">Almashtirish</span><Trash2 className="ml-auto size-4 text-danger" /></div>
        <Label>Raqamlar</Label>
        {[["5+", "Yillik tajriba"], ["10 000+", "Mamnun mijozlar"]].map(([n, l]) => <div key={l} className="mt-1 flex items-center gap-2 text-[12px]"><GripVertical className="size-3" /><b>{n}</b> {l}<Trash2 className="ml-auto size-3 text-danger" /></div>)}
        <button type="button" onClick={() => { patchSection("about", { title, text }); toast("success", "Saqlandi"); }} className="mt-2 w-full text-[12px] font-semibold text-primary">+ Qo&apos;shish</button>
      </div>
    </div>
  );
}

export function GallerySheet() {
  const [layout, setLayout] = useState("To'r");
  const imgs = [photos.woman, photos.woman, photos.bag, photos.hoodie, photos.woman, photos.perfume, photos.rack, photos.woman];
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop /><SiteNav />
      <div className="mx-2 mt-1 rounded-xl bg-white p-2 text-[12px]"><b>Galereya</b><div className="mt-1 flex gap-1">{imgs.slice(0, 3).map((src) => <img key={src} src={src} alt="" className="h-10 flex-1 rounded object-cover" />)}</div></div>
      <div className="absolute inset-x-2 bottom-2 top-[200px] rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Galereya</div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {imgs.map((src, i) => <span key={src + i} className="relative"><img src={src} alt="" className="h-16 w-full rounded-lg object-cover" /><i className="absolute right-0.5 top-0.5 text-[10px] text-white">×</i></span>)}
          <span className="grid h-16 place-items-center rounded-lg border border-dashed text-[11px] text-primary">+ Rasm</span>
        </div>
        <div className="mt-2 text-[12px]">Ko&apos;rinish</div>
        <div className="mt-1 grid grid-cols-2 gap-2">{["To'r", "Karusel"].map((item) => <button key={item} type="button" onClick={() => setLayout(item)} className={`h-9 rounded-xl text-[12px] font-semibold ${layout === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>)}</div>
      </div>
    </div>
  );
}

export function FaqSheet() {
  const { toast } = useApp();
  const [open, setOpen] = useState(1);
  const faqs = ["Yetkazib berish qancha vaqt oladi?", "Qanday to'lov usullari mavjud?", "Mahsulotni qaytarish mumkinmi?", "O'lchamni qanday tanlash mumkin?"];
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop /><SiteNav />
      <div className="mx-2 mt-1 rounded-xl bg-white p-3 text-[13px] font-bold">Savol-javob</div>
      <div className="absolute inset-x-2 bottom-2 top-[180px] overflow-hidden rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Savol-javob (FAQ)</div>
        {faqs.map((q, i) => (
          <div key={q} className="mt-1 rounded-xl border">
            <button type="button" onClick={() => setOpen(i)} className="flex w-full items-center px-2 py-2 text-left text-[12px] font-medium">{q}<ChevronDown className="ml-auto size-4" /></button>
            {open === i ? <div className="px-2 pb-2 text-[12px]"><Label>Savol</Label><input className={field} defaultValue={q} /><Label>Javob</Label><textarea className="h-14 w-full rounded-xl border p-2 text-[12px]" defaultValue="Hozirda Click, Payme va Uzum orqali onlayn to'lov qilish mumkin." /></div> : null}
          </div>
        ))}
        <button type="button" className="mt-2 w-full text-[12px] font-semibold text-primary">+ Savol qo&apos;shish</button>
        <button type="button" onClick={() => toast("success", "Namuna savollar qo'shildi")} className="mt-2 w-full rounded-xl bg-primary-soft p-2 text-left text-[11px] text-primary"><Sparkles className="inline size-3" /> Namuna savollarni qo&apos;shish</button>
      </div>
    </div>
  );
}

export function ContactSheet() {
  const { toast, patchSection } = useApp();
  const [phone, setPhone] = useState("+998 91 234 56 78");
  const [tg, setTg] = useState("@modauz");
  const [ig, setIg] = useState("@modauz");
  const [addr, setAddr] = useState("Toshkent, Chilonzor 12");
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop /><SiteNav active="Aloqa" />
      <div className="mx-2 mt-1 rounded-xl bg-sky-50 p-3 text-[14px] font-bold">Aloqa<div className="text-[11px] font-normal text-muted">Biz bilan qulay usulda bog&apos;laning.</div></div>
      <div className="absolute inset-x-2 bottom-2 top-[200px] overflow-hidden rounded-[22px] bg-white p-3">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Aloqa</div>
        {([[Phone, "Telefon", phone, setPhone], [Send, "Telegram", tg, setTg], [ImageIcon, "Instagram", ig, setIg], [MapPin, "Manzil", addr, setAddr]] as const).map(([Icon, label, value, set]) => (
          <div key={String(label)} className="mt-1 flex items-center gap-2 text-[12px]"><Icon className="size-4 text-primary" /><span className="w-16">{label}</span><input className="h-8 flex-1 rounded-lg border px-2 outline-none" value={String(value)} onChange={(e) => (set as (v: string) => void)(e.target.value)} /></div>
        ))}
        <div className="mt-2 h-16 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-100" />
        <div className="mt-1 text-[12px]">Ish vaqti <b className="float-right">Har kuni, 09:00 – 21:00 ›</b></div>
        <div className="mt-2 text-[12px]">Arizalar qayerga boradi?<div className={`${field} mt-1 flex items-center`}>Telegram bot <ChevronDown className="ml-auto size-4" /></div></div>
        <button type="button" onClick={() => { patchSection("contact", { phone, telegram: tg, instagram: ig, address: addr }); toast("success", "Aloqa saqlandi"); }} className="mt-2 h-9 w-full rounded-xl bg-primary text-[12px] font-semibold text-white">Saqlash</button>
      </div>
    </div>
  );
}

export function PromoSheet() {
  const [title, setTitle] = useState("Yangi kolleksiya");
  const [text, setText] = useState("– 30% chegirma");
  const [cta, setCta] = useState("Xarid qilish");
  const [hide, setHide] = useState(true);
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop /><SiteNav />
      <div className="mx-2 mt-1 flex h-20 overflow-hidden rounded-xl bg-[#12324f] text-white"><div className="p-2 text-[13px] font-bold">{title}<div className="text-[11px] font-normal">{text}</div></div><img src={photos.woman} alt="" className="ml-auto h-full w-24 object-cover" /></div>
      <div className="absolute inset-x-2 bottom-2 top-[210px] overflow-hidden rounded-[22px] bg-white p-3 text-[12px]">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Aksiya banneri</div>
        <Label>Sarlavha</Label><input className={field} value={title} onChange={(e) => setTitle(e.target.value)} />
        <Label>Matn</Label><input className={field} value={text} onChange={(e) => setText(e.target.value)} />
        <Label>Tugma matni</Label><input className={field} value={cta} onChange={(e) => setCta(e.target.value)} />
        <Label>Havola</Label><div className={`${field} flex items-center`}>Katalog sahifasi <ChevronDown className="ml-auto size-4" /></div>
        <div className="mt-2 flex items-center gap-2">Fon <span className="rounded-lg border border-primary px-2 py-1">Rasm</span><span className="rounded-lg border px-2 py-1">Rang</span></div>
        <div className="mt-2">Aksiya muddati <b>15-dek, 2026 — 31-yan, 2027</b></div>
        <div className="mt-2 flex items-center">Muddat tugagach yashirish <Toggle on={hide} onClick={() => setHide(!hide)} /></div>
      </div>
    </div>
  );
}

export function FooterSheet() {
  const [logo, setLogo] = useState(true);
  const [socials, setSocials] = useState([true, true, true, false]);
  const [tone, setTone] = useState("To'q");
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop /><SiteNav />
      <div className={`mx-2 mt-1 rounded-xl p-3 text-white ${tone === "To'q" ? "bg-[#0f172a]" : tone === "Och" ? "bg-slate-100 text-ink" : "bg-primary"}`}>
        <b>ModaUZ</b><div className="text-[11px] opacity-80">Zamonaviy kiyimlar do&apos;koni.</div>
      </div>
      <div className="absolute inset-x-2 bottom-2 top-[200px] overflow-hidden rounded-[22px] bg-white p-3 text-[12px]">
        <Seg items={["Kontent", "Dizayn"]} value="Kontent" />
        <div className="mt-2 font-bold">Pastki qism (Footer)</div>
        <div className="mt-2 flex items-center">Logo <Toggle on={logo} onClick={() => setLogo(!logo)} /></div>
        <Label>Qisqa matn</Label><input className={field} defaultValue="Zamonaviy kiyimlar do'koni." />
        {["Telegram", "Instagram", "Facebook", "YouTube"].map((name, i) => (
          <div key={name} className="mt-1 flex items-center gap-2"><span className="w-20">{name}</span><span className="flex-1 truncate text-muted">https://{name.toLowerCase()}.com/modauz</span><Toggle on={socials[i]} onClick={() => setSocials((curr) => curr.map((v, idx) => idx === i ? !v : v))} /></div>
        ))}
        <div className="mt-2">Fon</div>
        <div className="mt-1 grid grid-cols-3 gap-1">{["To'q", "Och", "Asosiy rang"].map((item) => <button key={item} type="button" onClick={() => setTone(item)} className={`h-8 rounded-lg text-[11px] font-semibold ${tone === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>)}</div>
      </div>
    </div>
  );
}

function EditorChrome() {
  return (<><StatusBar /><StudioTop /><SiteNav /></>);
}

export function TouchStates() {
  return (
    <div className="relative h-full bg-white">
      <EditorChrome />
      <div className="mx-3 mt-2">
        <span className="inline-flex rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-white">Sarlavha (Hero)</span>
        <div className="mt-1 overflow-hidden rounded-xl border-2 border-primary">
          <div className="relative h-28 bg-[#12324f] text-white"><img src={photos.woman} alt="" className="absolute inset-y-0 right-0 w-1/2 object-cover" /><div className="relative p-3 text-[16px] font-bold">Yangi kolleksiya<div className="text-[12px] font-normal">−30% chegirma</div><span className="mt-2 inline-flex rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-ink">Xarid qilish →</span></div></div>
        </div>
        <div className="mt-2 flex justify-between rounded-2xl bg-white px-2 py-2 text-[10px] shadow">{([[Pencil, "Tahrirlash"], [ArrowUp, "Yuqoriga"], [ArrowDown, "Pastga"], [EyeOff, "Yashirish"], [MoreHorizontal, ""]] as const).map(([Icon, label]) => <span key={label || "m"} className="flex flex-col items-center"><Icon className="size-4" />{label}</span>)}</div>
        <div className="mt-3 text-[13px] font-bold">Mashhur mahsulotlar</div>
        <div className="mt-1 flex gap-1">{[photos.dress, photos.woman, photos.bag].map((src) => <img key={src} src={src} alt="" className="h-16 flex-1 rounded-lg object-cover" />)}</div>
        <div className="mx-auto mt-2 w-fit rounded-full border-2 border-primary px-3 py-1 text-[11px] font-semibold">Xarid qilish →</div>
        <div className="mx-auto mt-1 flex w-fit gap-2 rounded-full bg-white px-3 py-1 text-[10px] shadow"><span>Aa Matn</span><span>Havola</span><span>Uslub</span></div>
      </div>
    </div>
  );
}

export function DragState() {
  return (
    <div className="relative h-full bg-[#f7f9fc]">
      <EditorChrome />
      <div className="mx-3 mt-2 h-24 overflow-hidden rounded-xl"><img src={photos.woman} alt="" className="h-full w-full object-cover" /></div>
      <div className="mx-6 -mt-6 rounded-2xl bg-white p-3 text-center shadow-xl">
        <b className="text-[13px]">Afzalliklar</b>
        <div className="mt-2 grid grid-cols-4 gap-1 text-[8px]">{[Truck, Shield, CreditCard, Headphones].map((Icon, i) => <div key={i}><Icon className="mx-auto size-4 text-primary" /></div>)}</div>
      </div>
      <div className="mx-6 mt-2 border-t-2 border-dashed border-primary pt-1 text-center text-[12px] font-semibold text-primary">Qo&apos;yib yuboring</div>
      <div className="mx-auto mt-2 grid size-10 place-items-center rounded-full bg-primary text-white"><Plus /></div>
      <div className="text-center text-[12px] font-semibold text-primary">Bo&apos;lim qo&apos;shish</div>
      <div className="mx-3 mt-3 text-[13px] font-bold">Mashhur mahsulotlar</div>
      <div className="mx-3 mt-1 flex gap-1">{[photos.dress, photos.woman, photos.bag].map((src) => <img key={src} src={src} alt="" className="h-16 flex-1 rounded-lg object-cover" />)}</div>
    </div>
  );
}

export function HiddenState() {
  const { toggleSection, toast } = useApp();
  return (
    <div className="relative h-full bg-white">
      <EditorChrome />
      <div className="mx-3 mt-2 h-28 overflow-hidden rounded-xl"><img src={photos.woman} alt="" className="h-full w-full object-cover" /></div>
      <div className="mx-3 mt-2 rounded-2xl border border-dashed bg-slate-50 p-3 text-center opacity-70">
        <div className="text-[13px] font-semibold text-slate-400">Afzalliklar</div>
        <div className="text-[11px] text-muted">Yashirilgan — saytda ko&apos;rinmaydi</div>
        <button type="button" onClick={() => { toggleSection("features"); toast("success", "Bo'lim ko'rsatildi"); }} className="mt-2 rounded-full bg-primary px-3 py-1 text-[12px] font-semibold text-white">Ko&apos;rsatish</button>
      </div>
      <div className="mx-3 mt-3 text-[13px] font-bold">Mashhur mahsulotlar</div>
      <div className="mx-3 mt-1 flex gap-1">{[photos.dress, photos.woman, photos.bag].map((src) => <img key={src} src={src} alt="" className="h-16 flex-1 rounded-lg object-cover" />)}</div>
      <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-2xl bg-[#0f172a] px-3 py-2 text-[12px] text-white"><Check className="size-4 text-emerald-400" /> Bo&apos;lim yashirildi · Orqaga <X className="ml-auto size-4" /></div>
    </div>
  );
}

export function ActionsSheet() {
  const rows = [[Settings, "Sozlash"], [Copy, "Nusxa olish"], [ArrowUp, "Yuqoriga"], [ArrowDown, "Pastga"], [Plus, "Saqlangan bo'limlarga qo'shish"], [EyeOff, "Yashirish"]] as const;
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <EditorChrome />
      <div className="mx-3 mt-2 h-28 overflow-hidden rounded-xl opacity-60"><img src={photos.woman} alt="" className="h-full w-full object-cover" /></div>
      <div className="absolute inset-0 bg-slate-900/25" />
      <div className="absolute inset-x-3 bottom-3 rounded-3xl bg-white p-3 shadow-xl">
        <div className="flex items-center justify-between"><b>Amallar</b><X className="size-4" /></div>
        {rows.map(([Icon, label]) => <div key={label} className="mt-1 flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px]"><Icon className="size-4 text-slate-500" />{label}<ChevronRight className="ml-auto size-4 text-slate-300" /></div>)}
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-[13px] text-danger"><Trash2 className="size-4" /> O&apos;chirish <ChevronRight className="ml-auto size-4" /></div>
        <div className="mt-2 text-center text-[13px] font-semibold text-primary">Bekor qilish</div>
      </div>
    </div>
  );
}

export function IconPicker() {
  const icons = [ShoppingBag, ShoppingCart, Tag, Gift, Package, Crown, Star, Heart, Percent, Sparkles, Flame, Zap, Shield, Headphones, Store, CreditCard];
  const [sel, setSel] = useState(5);
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <EditorChrome />
      <div className="mx-3 mt-2 h-24 overflow-hidden rounded-xl opacity-50"><img src={photos.woman} alt="" className="h-full w-full object-cover" /></div>
      <div className="absolute inset-0 bg-slate-900/20" />
      <div className="absolute inset-x-3 bottom-3 top-40 rounded-3xl bg-white p-3 shadow-xl">
        <div className="flex items-center justify-between"><b><LayoutGrid className="mr-1 inline size-4 text-primary" /> Ikonka tanlash</b><X className="size-4" /></div>
        <div className="mt-2 flex h-9 items-center gap-2 rounded-xl border px-2 text-[12px] text-muted"><Search className="size-4" /> Ikonka qidirish...</div>
        <div className="mt-2 flex gap-1 text-[11px]">{["Savdo", "Yetkazish", "Aloqa", "Ijtimoiy"].map((item, i) => <span key={item} className={`rounded-full px-2 py-1 ${i === 0 ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</span>)}</div>
        <div className="mt-2 grid grid-cols-4 gap-2">{icons.map((Icon, i) => <button key={i} type="button" onClick={() => setSel(i)} className={`grid h-12 place-items-center rounded-xl border ${sel === i ? "border-primary bg-primary-soft text-primary" : ""}`}><Icon className="size-5" />{sel === i ? <Check className="absolute size-3" /> : null}</button>)}</div>
        <div className="mt-3 flex justify-center gap-1">{[0, 1, 2].map((i) => <span key={i} className={`size-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-slate-300"}`} />)}</div>
      </div>
    </div>
  );
}

export function LinkPicker() {
  const [tab, setTab] = useState("Sahifa");
  const [sel, setSel] = useState("Bosh sahifa");
  const [blank, setBlank] = useState(true);
  const pagesList = [["Bosh sahifa", Home], ["Katalog", LayoutGrid], ["Biz haqimizda", Info], ["Aloqa", Phone], ["Savat", ShoppingCart], ["Yangi oynada ochish", Share2]] as const;
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <EditorChrome />
      <div className="mx-3 mt-2 h-24 overflow-hidden rounded-xl opacity-50"><img src={photos.woman} alt="" className="h-full w-full object-cover" /></div>
      <div className="absolute inset-0 bg-slate-900/20" />
      <div className="absolute inset-x-2 bottom-2 top-36 rounded-3xl bg-white p-3 shadow-xl">
        <div className="flex justify-between"><b><Link2 className="mr-1 inline size-4" /> Havola tanlash</b><X className="size-4" /></div>
        <div className="mt-2 grid grid-cols-4 gap-1 text-[10px]">{["Sahifa", "Telefon", "Telegram", "Tashqi"].map((item) => <button key={item} type="button" onClick={() => setTab(item)} className={`h-12 rounded-xl ${tab === item ? "bg-primary text-white" : "bg-slate-100"}`}>{item}</button>)}</div>
        <div className="mt-2">
          {pagesList.slice(0, 5).map(([label, Icon]) => (
            <button key={label} type="button" onClick={() => setSel(label)} className="flex w-full items-center gap-2 border-b py-2 text-left text-[13px]"><Icon className="size-4 text-slate-500" />{label}<span className={`ml-auto size-4 rounded-full border ${sel === label ? "border-primary bg-primary" : ""}`} /></button>
          ))}
        </div>
        <div className="mt-2 flex items-center text-[12px]">Yangi oynada ochish <Toggle on={blank} onClick={() => setBlank(!blank)} /></div>
        <button type="button" className="mt-2 h-10 w-full rounded-xl bg-primary font-semibold text-white">✓ Saqlash</button>
      </div>
      <div className="absolute bottom-16 right-2 w-36 rounded-2xl bg-white p-2 text-[11px] shadow-xl">
        <div className="flex justify-between font-semibold">Rang tanlash <X className="size-3" /></div>
        <div className="text-muted">Sayt ranglari (tema)</div>
        <div className="mt-1 flex gap-1">{["#0060FF", "#14b8a6", "#22d3ee", "#a78bfa", "#f9a8d4"].map((c, i) => <span key={c} className={`size-4 rounded ${i === 0 ? "ring-2 ring-primary" : ""}`} style={{ background: c }} />)}</div>
        <div className="mt-1">Boshqa rang</div>
        <div className="font-mono">#0060FF</div>
        <div className="mt-1 h-8 rounded" style={{ background: "linear-gradient(#fff, #0060FF)" }} />
        <div className="mt-1 h-2 rounded-full" style={{ background: "linear-gradient(90deg, red, yellow, lime, cyan, blue, magenta)" }} />
      </div>
    </div>
  );
}

function VoiceShell({ progress, children }: { progress: string; children: ReactNode }) {
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-b from-white to-[#eef4ff]">
      <StatusBar />
      <div className="flex items-center px-2"><ChevronLeft className="size-5" /><Logo size={20} compact className="mx-auto" /><span className="rounded-full bg-primary px-3 py-1 text-[12px] font-semibold text-white">Saqlash</span></div>
      <div className="mx-4 mt-3 h-1.5 rounded-full bg-slate-200"><div className="h-full rounded-full bg-primary" style={{ width: progress }} /></div>
      <div className="absolute right-4 top-[92px] text-[11px] text-muted">{progress === "8%" ? "1 / 14" : progress === "36%" ? "5 / 14" : progress === "64%" ? "9 / 14" : "12 / 14"}</div>
      {children}
    </div>
  );
}

export function VoicePhone() {
  const [on, setOn] = useState(false);
  return (
    <VoiceShell progress="8%">
      <div className="px-5">
        <h1 className="mt-4 text-[22px] font-bold"><Sparkles className="inline size-5 text-primary" /> Gapirib sayt yarating</h1>
        <p className="text-[12px] text-muted">Savollarga ovoz orqali javob bering, biz siz uchun tayyor sayt yaratamiz.</p>
        <div className="mt-4 flex gap-2"><RobotFace big /><div className="rounded-2xl bg-white p-3 text-[13px] shadow">Assalomu alaykum! Do&apos;koningiz nomi nima?</div></div>
        <div className="mt-6 text-center">{on ? <Wave className="mx-auto" /> : <Wave className="mx-auto opacity-60" />}</div>
        <button type="button" onClick={() => setOn(!on)} className="mx-auto mt-3 grid size-20 place-items-center rounded-full bg-primary text-white shadow-[0_0_0_12px_rgba(0,96,255,0.15)]"><Mic className="size-8" /></button>
        <div className="mt-2 text-center text-[12px] text-muted">{on ? "Tinglayapman..." : "Bosib turing va gapiring"}</div>
        <Link href="/m/p/77/2" className="mx-auto mt-3 flex w-fit items-center gap-1 text-[13px] font-semibold text-primary"><Keyboard className="size-4" /> Yozib javob berish</Link>
      </div>
    </VoiceShell>
  );
}

export function VoiceConfirmPhone() {
  const { patchOnboarding, toast } = useApp();
  return (
    <VoiceShell progress="36%">
      <CuteRobot />
      <div className="mx-4 rounded-2xl bg-white p-4 text-center shadow">
        <div className="text-[12px] text-muted"><Phone className="inline size-3" /> Telefon raqamingiz:</div>
        <div className="mt-1 text-[22px] font-bold">+998 91 123 45 67</div>
        <div className="text-[13px] text-muted">— to&apos;g&apos;rimi?</div>
      </div>
      <div className="mx-4 mt-3 space-y-2">
        <button type="button" onClick={() => { patchOnboarding({ phone: "+998 91 123 45 67" }); toast("success", "Tasdiqlandi"); }} className="flex h-11 w-full items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Check className="size-4" /> Ha, to&apos;g&apos;ri</button>
        <Link href="/m/p/77/1" className="flex h-11 items-center justify-center gap-1 rounded-xl border bg-white font-semibold"><Pencil className="size-4" /> Tuzatish</Link>
        <div className="text-center text-[12px] text-muted"><Mic className="inline size-3" /> Yoki ayting: &quot;ha&quot;</div>
      </div>
      <Wave className="mx-auto mt-4 opacity-70" />
    </VoiceShell>
  );
}

export function VoiceProductPhone() {
  const { upsertProduct, newId, toast } = useApp();
  const [name, setName] = useState("Qora kechki ko'ylak");
  const [price, setPrice] = useState("350 000");
  const [sizes, setSizes] = useState(["S", "M", "L"]);
  return (
    <VoiceShell progress="64%">
      <div className="mx-3 mt-6 flex gap-2"><RobotFace /><div className="rounded-2xl bg-white px-3 py-2 text-[12px] shadow">Qora kechki ko&apos;ylak, 350 ming, S, M, L <Wave className="inline h-4 w-16" /></div></div>
      <div className="mx-3 mt-2 rounded-2xl bg-white p-3 text-[12px] shadow">
        <b><ShoppingBag className="inline size-4" /> Yangi mahsulot (qoralama)</b>
        <div className="mt-2 flex gap-2">
          <div className="grid h-20 w-20 place-items-center rounded-xl border border-dashed text-center text-[10px] text-primary"><Camera className="size-4" />Suratga olish</div>
          <div className="flex-1"><div>Nomi</div><input className={field} value={name} onChange={(e) => setName(e.target.value)} /><div className="mt-1">Narxi</div><input className={field} value={price} onChange={(e) => setPrice(e.target.value)} /></div>
        </div>
        <div className="mt-2">O&apos;lchamlar <span className="ml-1">{["S", "M", "L", "X"].map((s) => <button key={s} type="button" onClick={() => setSizes((curr) => curr.includes(s) ? curr.filter((x) => x !== s) : [...curr, s])} className={`ml-1 rounded-full px-2 py-0.5 ${sizes.includes(s) ? "bg-primary text-white" : "bg-slate-100"}`}>{s}</button>)}</span></div>
        <div className="mt-2 flex">Tavsif <span className="ml-auto text-primary">AI yozdi</span></div>
        <textarea className="mt-1 h-14 w-full rounded-xl border p-2" defaultValue="Zamonaviy qora kechki ko'ylak. Maxsus tadbirlar uchun ideal tanlov." />
        <div className="text-right text-[10px] text-muted">87 / 300</div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => { upsertProduct({ id: newId("p"), name, sku: "MD-V", category: "Ko'ylaklar", price: 350000, stock: 4, active: true, image: photos.dress, description: "Ovozdan", sizes, colors: ["Qora"] }); toast("success", "Saqlandi"); }} className="h-10 rounded-xl border font-semibold text-primary">✓ Saqlash</button>
          <Link href="/m/p/78/3" className="flex h-10 items-center justify-center rounded-xl bg-primary font-semibold text-white">Keyingisi →</Link>
        </div>
      </div>
    </VoiceShell>
  );
}

export function MicPermission() {
  return (
    <VoiceShell progress="8%">
      <div className="px-6 text-center">
        <div className="mx-auto mt-6 grid size-28 place-items-center rounded-3xl bg-primary-soft"><Mic className="size-10 text-primary" /></div>
        <h1 className="mt-4 text-[22px] font-bold">Mikrofonga ruxsat</h1>
        <p className="text-[12px] text-muted">Savollarga ovoz bilan javob berish uchun mikrofon kerak.</p>
        {["Savollarga ovoz orqali javob berasiz", "Tezroq va qulayroq sayt yaratasiz", "Ma'lumotlaringiz xavfsiz saqlanadi"].map((line) => <div key={line} className="mt-2 flex items-center gap-2 text-left text-[13px]"><Mic className="size-4 text-primary" />{line}</div>)}
        <button type="button" className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white"><Mic className="size-4" /> Ruxsat berish</button>
        <Link href="/m/p/77/1" className="mt-2 flex h-11 items-center justify-center gap-1 rounded-xl border font-semibold text-primary"><Keyboard className="size-4" /> Yozib javob berish</Link>
      </div>
    </VoiceShell>
  );
}

export function DidntHear() {
  return (
    <VoiceShell progress="36%">
      <CuteRobot mood="think" />
      <div className="mx-4 rounded-2xl bg-white p-4 text-center shadow">
        <b className="text-[16px]">Kechirasiz, yaxshi eshitmadim.</b>
        <div className="text-[13px] text-muted">Yana bir bor aytasizmi?</div>
      </div>
      <div className="mx-auto mt-3 w-fit rounded-full bg-amber-100 px-3 py-1 text-[12px] font-semibold text-amber-800"><AlertTriangle className="inline size-3" /> Atrofda shovqin ko&apos;p</div>
      <div className="mx-4 mt-3 space-y-2">
        <Link href="/m/p/77/1" className="flex h-11 items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Mic className="size-4" /> Qayta gapirish</Link>
        <Link href="/m/p/77/3" className="flex h-11 items-center justify-center gap-1 rounded-xl border bg-white font-semibold"><Keyboard className="size-4" /> Yozib yuborish</Link>
      </div>
      <Wave className="mx-auto mt-4" />
    </VoiceShell>
  );
}

export function VoiceDone() {
  return (
    <VoiceShell progress="86%">
      <div className="px-4 text-center">
        <CuteRobot mood="cheer" />
        <h1 className="text-[24px] font-bold">Saytingiz tayyor!</h1>
        <p className="text-[13px] text-muted">12 ta savolga javob berildi, <b className="text-primary">2 tasi qoldi.</b></p>
        <div className="mt-3 rounded-2xl bg-white p-3 text-left shadow">
          <b className="text-[13px]">Qolgan savollar (2 ta)</b>
          <Link href="/m/p/78/1" className="mt-2 flex items-center gap-2 text-[13px]"><ImageIcon className="size-4 text-primary" /> Do&apos;kon logotipi <ChevronRight className="ml-auto size-4" /></Link>
          <Link href="/m/p/74/1" className="mt-2 flex items-center gap-2 text-[13px]"><Truck className="size-4 text-primary" /> Yetkazib berish shartlari <ChevronRight className="ml-auto size-4" /></Link>
        </div>
        <Link href="/m/p/69/3" className="mt-3 flex h-11 items-center justify-center gap-1 rounded-xl bg-primary font-semibold text-white"><Share2 className="size-4" /> Saytni ko&apos;rish</Link>
        <Link href="/m/p/77/1" className="mt-2 flex h-11 items-center justify-center gap-1 rounded-xl border bg-white font-semibold"><Pencil className="size-4" /> Qolganlarini to&apos;ldirish</Link>
      </div>
    </VoiceShell>
  );
}

export function Editor31() {
  const { sections, selectSection } = useApp();
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <StatusBar />
      <div className="flex items-center gap-2 px-2"><Logo size={18} compact /><span className="ml-auto flex gap-2 text-slate-500"><span className="text-xs">↩ ↪</span><Eye className="size-4" /></span><span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">Saqlash</span></div>
      <div className="mx-3 mt-1 flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] shadow-sm"><Store className="size-3" /> ModaUZ <span className="text-emerald-600">✓ Chop etilgan</span> <ChevronDown className="size-3" /></div>
      <button type="button" onClick={() => selectSection("hero")} className="mx-3 mt-2 block w-[calc(100%-1.5rem)] overflow-hidden rounded-2xl bg-white text-left">
        <div className="flex items-center justify-between px-3 py-2 text-[12px]"><Menu className="size-4" /><b>ModaUZ</b><ShoppingBag className="size-4" /></div>
        <div className="relative h-36 bg-[#16324f] text-white"><img src={photos.woman} alt="" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover" /><div className="relative p-3"><div className="text-[16px] font-bold leading-tight">Zamonaviy kiyimlar har doim olamda</div><div className="text-[11px]">Yangi kolleksiya endi onlayn do&apos;konda</div><span className="mt-2 inline-flex rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-ink">Kolleksiyani ko&apos;rish</span></div></div>
      </button>
      <div className="mx-3 mt-2 grid grid-cols-4 gap-1 text-center text-[9px]">{["Ayollar kiyimi", "Erkaklar kiyimi", "Poyabzal", "Aksessuar"].map((item) => <div key={item} className="rounded-xl bg-white p-2">{item}</div>)}</div>
      <div className="mx-3 mt-2 text-[13px] font-bold">Yangi mahsulotlar <span className="float-right text-[11px] font-medium text-primary">Barchasini ko&apos;rish</span></div>
      <div className="mx-3 mt-1 flex gap-1">{[photos.dress, photos.hoodie].map((src) => <img key={src} src={src} alt="" className="h-16 flex-1 rounded-xl object-cover" />)}</div>
      <Link href="/m/p/64/1" className="absolute bottom-[78px] left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-4 py-2 text-[12px] font-semibold text-white shadow-lg"><Send className="size-3.5" /> Chop etish</Link>
      <nav className="absolute inset-x-0 bottom-0 flex h-[70px] items-start justify-around border-t bg-white pt-2 text-[10px]">
        {([[LayoutGrid, "Bo'limlar", "/m/p/31/2"], [Palette, "Uslub", "/m/p/58/1"], [Tag, "Mahsulotlar", "/m/p/59/1"], [Headphones, "Yordam", "/m/p/65/1"]] as const).map(([Icon, label, href], i) => (
          <Link key={String(label)} href={String(href)} className={`flex flex-col items-center ${i === 0 ? "text-primary" : "text-slate-400"}`}><Icon className="size-5" />{label}</Link>
        ))}
      </nav>
      <span className="sr-only">{sections.length}</span>
    </div>
  );
}

export function Sections31() {
  const { sections, toggleSection } = useApp();
  const shown = sections.filter((section) => ["hero", "categories", "products", "promo", "about", "contact"].includes(section.id));
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <div className="pointer-events-none h-full opacity-50"><Editor31 /></div>
      <div className="absolute inset-0 bg-slate-900/25" />
      <div className="absolute inset-x-2 bottom-2 top-36 overflow-hidden rounded-[24px] bg-white p-3">
        <div className="flex items-start justify-between"><div><b>Bo&apos;limlar</b><div className="text-[11px] text-muted">Saytingiz bo&apos;limlarini tartiblang va boshqaring.</div></div><Link href="/m/p/31/1"><X className="size-4" /></Link></div>
        <div className="mt-2 space-y-1">
          {(shown.length ? shown : sections.slice(0, 6)).map((section) => (
            <div key={section.id} className="flex items-center gap-2 rounded-xl border px-2 py-2 text-[12px]">
              <GripVertical className="size-3 text-slate-300" />
              <span className="flex-1">{section.label}</span>
              <Toggle on={!section.hidden} onClick={() => toggleSection(section.id)} />
            </div>
          ))}
        </div>
        <Link href="/m/p/57/1" className="mt-3 flex h-11 items-center justify-center rounded-xl border font-semibold text-primary">+ Bo&apos;lim qo&apos;shish</Link>
      </div>
    </div>
  );
}

export function Text31() {
  const { patchSection, toast } = useApp();
  const [title, setTitle] = useState("Zamonaviy kiyimlar har doim olamda");
  const [text, setText] = useState("Yangi kolleksiya endi onlayn do'konda");
  const [button, setButton] = useState("Kolleksiyani ko'rish");
  return (
    <div className="relative h-full bg-[#f4f7fb]">
      <div className="pointer-events-none h-40 opacity-40"><Editor31 /></div>
      <div className="absolute inset-0 bg-slate-900/20" />
      <div className="absolute inset-x-2 bottom-2 top-28 rounded-[24px] bg-white p-4">
        <div className="flex justify-between"><div><b>Asosiy matnni tahrirlash</b><div className="text-[11px] text-muted">Saytingiz bosh qismidagi matn va tugmani o&apos;zgartiring.</div></div><Link href="/m/p/31/1"><X className="size-4" /></Link></div>
        <Label>Sarlavha (asosiy matn)</Label>
        <textarea value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} className="h-14 w-full rounded-xl border p-2 text-[13px] outline-none" />
        <div className="text-right text-[10px] text-muted">{title.length} / 60</div>
        <Label>Tavsif (qo&apos;shimcha matn)</Label>
        <textarea value={text} maxLength={120} onChange={(e) => setText(e.target.value)} className="h-14 w-full rounded-xl border p-2 text-[13px] outline-none" />
        <div className="text-right text-[10px] text-muted">{text.length} / 120</div>
        <Label>Tugma matni</Label>
        <input className={field} value={button} onChange={(e) => setButton(e.target.value)} />
        <button type="button" onClick={() => { patchSection("hero", { title, text, button }); toast("success", "Matn saqlandi"); }} className="mt-4 h-11 w-full rounded-xl bg-primary font-semibold text-white">✓ Saqlash</button>
      </div>
    </div>
  );
}

const lockOrders = [
  ["10456", "Ahmadov Sarvar", "2 ta mahsulot", 780000, "14:20", photos.hoodie],
  ["10455", "Diyorbek Murodov", "1 ta mahsulot", 390000, "13:47", photos.man],
  ["10454", "Nilufar Ortiqova", "3 ta mahsulot", 1290000, "12:36", photos.sunglasses],
  ["10453", "Azizbek Karimov", "2 ta mahsulot", 690000, "11:59", photos.hoodie],
] as const;

export function Orders32() {
  const [tab, setTab] = useState("Yangi");
  const [q, setQ] = useState("");
  return (
    <div className="relative h-full bg-[#f5f8fc]">
      <StatusBar />
      <div className="flex items-center justify-between px-3"><Logo size={18} compact /><Bell className="size-5" /></div>
      <div className="px-3">
        <h1 className="mt-1 flex items-center gap-1 text-[20px] font-bold"><ShoppingCart className="size-5" /> Buyurtmalar</h1>
        <p className="text-[11px] text-muted">Saytingiz orqali kelgan buyurtmalar.</p>
        <div className="mt-2 flex gap-1 text-[11px] font-semibold">{[["Yangi", "4"], ["Jarayonda", ""], ["Yetkazilmoqda", ""], ["Yakunlangan", ""]].map(([label, n]) => <button key={label} type="button" onClick={() => setTab(label)} className={`rounded-full px-2 py-1 ${tab === label ? "bg-primary text-white" : "bg-white"}`}>{label} {n}</button>)}</div>
        <div className="mt-2 flex h-9 items-center gap-2 rounded-xl border bg-white px-2 text-[12px]"><Search className="size-4 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buyurtma yoki mijozni qidiring..." className="w-full outline-none" /></div>
        {lockOrders.filter((row) => row[1].toLowerCase().includes(q.toLowerCase())).map(([id, name, items, total, time, image], index) => (
          <Link key={id} href="/m/p/32/2" className={`mt-2 flex gap-2 rounded-2xl bg-white p-2 ${index === 0 ? "border-2 border-primary" : ""}`}>
            <img src={image} alt="" className="size-12 rounded-lg object-cover" />
            <span className="flex-1 text-[12px]"><span className="flex justify-between text-muted"><b className="text-ink">#{id}</b>{time}</span><b>{name}</b><div className="text-muted">{items}</div><b>{som(total)}</b></span>
            <span className="h-fit rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary">Yangi</span>
          </Link>
        ))}
      </div>
      <nav className="absolute inset-x-0 bottom-0 flex h-[68px] items-start justify-around border-t bg-white pt-1.5 text-[10px]">
        {([[Home, "Bosh sahifa"], [ShoppingCart, "Buyurtmalar"], [Package, "Mahsulotlar"], [BarChart3, "Statistika"], [Menu, "Menu"]] as const).map(([Icon, label], i) => (
          <span key={String(label)} className={`relative flex flex-col items-center ${i === 1 ? "text-primary" : "text-slate-400"}`}><Icon className="size-5" />{label}{i === 1 ? <i className="absolute -right-2 top-0 grid size-4 place-items-center rounded-full bg-red-500 text-[9px] not-italic text-white">4</i> : null}</span>
        ))}
      </nav>
    </div>
  );
}

export function Order32() {
  const { setOrderStatus, toast } = useApp();
  return (
    <div className="h-full overflow-hidden bg-[#f6f8fb]">
      <StatusBar />
      <div className="flex items-center px-3"><Link href="/m/p/32/1"><ChevronLeft /></Link><b className="mx-auto">Buyurtma #10456</b><MoreHorizontal className="size-5" /></div>
      <div className="px-3 text-[12px]">
        <div className="mt-2 flex justify-between"><span className="rounded-full bg-primary-soft px-2 py-0.5 font-semibold text-primary">Yangi</span><span className="text-muted">12.12.2026, 14:20</span></div>
        <div className="mt-3 font-semibold">Mijoz ma&apos;lumotlari</div>
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-white p-2"><span className="grid size-10 place-items-center rounded-full bg-primary-soft font-bold text-primary">AS</span><span><b>Ahmadov Sarvar</b><div>+998 90 123 45 67</div></span><Send className="ml-auto size-4 text-sky-500" /><span className="text-emerald-500">WA</span></div>
        <div className="mt-1 flex gap-2 text-muted"><MapPin className="size-4 text-primary" /> Toshkent, Chilonzor tumani, Bunyodkor ko&apos;chasi, 15-uy</div>
        <div className="mt-3 font-semibold">Buyurtma tarkibi (2 ta)</div>
        {[[photos.hoodie, "Hoodie Classic", "Bej, L", "1 ta", 490000], [photos.man, "Futbolka Basic", "Oq, L", "1 ta", 290000]].map(([image, name, meta, qty, price]) => (
          <div key={String(name)} className="mt-1 flex items-center gap-2 rounded-xl bg-white p-2"><img src={String(image)} alt="" className="size-10 rounded object-cover" /><span className="flex-1"><b>{name}</b><div className="text-muted">{meta}</div></span><span>{qty}</span><b>{som(Number(price))}</b></div>
        ))}
        <div className="mt-2 flex justify-between text-[15px]"><span>Jami summa</span><b>{som(780000)}</b></div>
        <div className="mt-2 flex justify-between rounded-xl bg-white p-2"><span>To&apos;lov turi</span><b>Click</b></div>
        <div className="mt-1 flex justify-between rounded-xl bg-white p-2"><span>Yetkazib berish</span><b>Kuryer orqali</b></div>
        <button type="button" onClick={() => { setOrderStatus("o1", "jarayonda"); toast("success", "Qabul qilindi"); }} className="mt-3 h-11 w-full rounded-xl bg-primary font-semibold text-white">✓ Qabul qilish</button>
        <a href="tel:+998901234567" className="mt-2 flex items-center justify-center gap-1 text-[13px] font-semibold text-primary"><Phone className="size-4" /> Qo&apos;ng&apos;iroq qilish</a>
      </div>
    </div>
  );
}

export function Lock32() {
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-b from-[#7ec8ff] via-[#2f7bff] to-[#0a3d91] text-white">
      <StatusBar light />
      <div className="mt-6 text-center"><Lock className="mx-auto size-4" /><div className="mt-2 text-[13px]">Chor, 10-dekabr</div><div className="text-[64px] font-semibold leading-none tracking-tight">14:25</div></div>
      <div className="mx-4 mt-6 flex items-center gap-3 rounded-2xl bg-white/25 p-3 backdrop-blur">
        <Logo size={36} wordmark={false} />
        <div className="min-w-0 flex-1 text-[12px]"><div className="flex justify-between"><b>Sayt Studio</b><span className="text-[10px]">hozir</span></div><b>Yangi buyurtma: 780 000 so&apos;m</b><div>#10456 — Ahmadov Sarvar</div></div>
      </div>
      <div className="absolute inset-x-8 bottom-8 flex justify-between"><span className="grid size-11 place-items-center rounded-full bg-black/25">🔦</span><span className="grid size-11 place-items-center rounded-full bg-black/25"><Camera /></span></div>
    </div>
  );
}

export function Voice50a() {
  const [on, setOn] = useState(false);
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-white to-[#eef4ff]">
      <StatusBar />
      <div className="flex items-center px-3"><Logo size={20} compact /><X className="ml-auto size-5" /></div>
      <div className="px-4 text-[12px] font-semibold text-primary">6 / 14 <span className="ml-2 inline-flex gap-1 align-middle">{Array.from({ length: 14 }).map((_, i) => <i key={i} className={`inline-block h-1.5 w-2 rounded-full ${i < 6 ? "bg-primary" : "bg-slate-200"}`} />)}</span></div>
      <div className="mt-6 text-center"><img src={photos.woman} alt="" className="mx-auto size-16 rounded-full object-cover" /></div>
      <div className="mx-6 mt-3 rounded-3xl bg-white p-4 text-center text-[18px] font-bold shadow">Soat nechadan nechagacha ishlaysiz?</div>
      <button type="button" onClick={() => setOn(!on)} className="mx-auto mt-8 grid size-20 place-items-center rounded-full bg-primary text-white shadow-[0_0_0_12px_rgba(0,96,255,0.12)]"><Mic className="size-8" /></button>
      <div className="mt-2 text-center text-[12px]">{on ? "Tinglayapman..." : ""}</div>
      <Link href="/m/p/50/2" className="mx-auto mt-auto mb-6 flex h-10 items-center gap-1 rounded-full border bg-white px-4 text-[13px] font-semibold"><Keyboard className="size-4" /> Yozib javob berish</Link>
    </div>
  );
}

export function Voice50b() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-white to-[#eef4ff]">
      <StatusBar />
      <div className="flex items-center px-3"><Logo size={20} compact /><X className="ml-auto size-5" /></div>
      <div className="px-4 text-[12px] font-semibold text-primary">6 / 14</div>
      <div className="mt-4 flex gap-2 px-4"><img src={photos.woman} alt="" className="size-10 rounded-full object-cover" /><div className="rounded-2xl bg-white p-3 text-[13px] font-semibold shadow">Soat nechadan nechagacha ishlaysiz?</div></div>
      <div className="mx-6 mt-4 rounded-2xl bg-white p-4 text-center text-[14px] italic text-slate-600 shadow">&quot;Har kuni 9 dan 21 gacha, yakshanba dam&quot;</div>
      <Wave className="mx-auto mt-6" />
      <div className="mt-3 text-center text-[13px] font-semibold text-danger">● Tinglayapman...</div>
      <Link href="/m/p/50/3" className="mx-auto mt-6 grid size-14 place-items-center rounded-full bg-primary text-white"><Pause /></Link>
    </div>
  );
}

export function Voice50c() {
  const { patchSection, toast } = useApp();
  return (
    <div className="h-full bg-gradient-to-b from-white to-[#eef4ff]">
      <StatusBar />
      <div className="flex items-center px-3"><Logo size={20} compact /><X className="ml-auto size-5" /></div>
      <div className="px-4 text-[12px] font-semibold text-primary">6 / 14</div>
      <div className="mx-4 mt-3 rounded-2xl bg-emerald-50 p-3 text-[13px] font-semibold text-emerald-700">✓ Yozib oldim ✓<div className="font-normal text-emerald-800">Ish vaqtingiz saytingizga qo&apos;shildi.</div></div>
      <div className="mx-4 mt-3 rounded-2xl bg-white p-3 text-[13px] shadow">
        <b>Aloqa</b>
        <div className="mt-2 flex gap-2"><Phone className="size-4 text-primary" /> +998 90 123 45 67</div>
        <div className="mt-1 flex gap-2"><Send className="size-4 text-sky-500" /> @modauz_uz</div>
        <div className="mt-1 flex gap-2"><ImageIcon className="size-4 text-pink-500" /> @modauz</div>
        <div className="mt-1 flex gap-2"><MapPin className="size-4 text-primary" /> Toshkent sh., Chilonzor tumani 9-kvartal, Makro yonida</div>
        <div className="mt-2 rounded-xl bg-emerald-50 p-2 font-semibold text-emerald-700"><Clock className="inline size-4" /> Har kuni: 09:00 – 21:00</div>
      </div>
      <button type="button" onClick={() => { patchSection("contact", { hours: "Har kuni 09:00–21:00" }); toast("success", "Ish vaqti saqlandi"); }} className="mx-4 mt-4 flex h-12 w-[calc(100%-2rem)] items-center justify-center rounded-xl bg-primary font-semibold text-white">Keyingi savol →</button>
    </div>
  );
}

export function Promos81() {
  const { togglePromo } = useApp();
  const [tab, setTab] = useState("Promo-kodlar");
  const cards = [
    { id: "pr1", code: "QISH20", value: "-20%", used: "34 / 100 ishlatildi", pct: 34, dates: "01.12.2026 – 31.12.2026" },
    { id: "pr2", code: "CHEGIRMA50", value: "-50 000 so'm", used: "12 / 50 ishlatildi", pct: 24, dates: "01.12.2026 – 31.12.2026" },
    { id: "pr3", code: "YETKAZISHO", value: "Bepul yetkazish", used: "78 / 200 ishlatildi", pct: 39, dates: "01.12.2026 – 31.12.2026" },
  ];
  const [on, setOn] = useState([true, true, true]);
  return (
    <div className="relative h-full bg-[#f5f7fb]">
      <StatusBar /><StudioTop />
      <div className="px-3">
        <h1 className="mt-1 flex items-center gap-1 text-[20px] font-bold"><Megaphone className="size-5 text-primary" /> Aksiyalar</h1>
        <p className="text-[11px] text-muted">Chegirmalar, promo-kodlar va maxsus takliflar.</p>
        <div className="mt-2 flex gap-4 border-b text-[13px] font-semibold">
          {["Aksiyalar", "Promo-kodlar"].map((item) => <button key={item} type="button" onClick={() => setTab(item)} className={`pb-2 ${tab === item ? "border-b-2 border-primary text-primary" : "text-slate-400"}`}>{item}</button>)}
        </div>
        {tab === "Promo-kodlar" ? cards.map((promo, index) => (
          <div key={promo.id} className="mt-2 rounded-2xl bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2"><Tag className="size-4 text-primary" /><b>{promo.code}</b><span className="ml-auto text-[11px] font-semibold text-emerald-600">Faol</span><Toggle on={on[index]} onClick={() => { setOn((curr) => curr.map((v, i) => i === index ? !v : v)); togglePromo(promo.id); }} /></div>
            <div className="mt-1 text-[18px] font-bold text-primary">{promo.value}</div>
            <div className="text-[11px] text-muted">{promo.used}</div>
            <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary" style={{ width: `${promo.pct}%` }} /></div>
            <div className="mt-1 text-[11px] text-muted">{promo.dates}</div>
          </div>
        )) : <p className="mt-4 text-[13px] text-muted">Faol aksiyalar ro&apos;yxati.</p>}
      </div>
      <Link href="/m/p/81/2" className="absolute bottom-6 right-4 grid size-12 place-items-center rounded-full bg-primary text-white shadow-lg"><Plus /></Link>
    </div>
  );
}

export function PromoForm81() {
  const { upsertPromo, newId, toast } = useApp();
  const [code, setCode] = useState("QISH20");
  const [kind, setKind] = useState<"foiz" | "summa" | "yetkazish">("foiz");
  const [value, setValue] = useState("20");
  const [fresh, setFresh] = useState(false);
  return (
    <div className="relative h-full bg-[#eef2f6]">
      <StatusBar /><StudioTop />
      <div className="absolute inset-x-3 bottom-3 top-24 rounded-[24px] bg-white p-4 shadow-xl">
        <div className="flex justify-between"><b><Tag className="inline size-4 text-primary" /> Yangi promo-kod</b><Link href="/m/p/81/1"><X className="size-4" /></Link></div>
        <Label>Kod *</Label>
        <div className="flex gap-2"><input className={field} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} /><button type="button" onClick={() => setCode("QISH" + Math.floor(Math.random() * 90 + 10))} className="rounded-xl border px-2 text-[12px]">Yaratish</button></div>
        <Label>Chegirma turi *</Label>
        <div className="grid grid-cols-3 gap-1 text-[11px]">{[["foiz", "Foiz"], ["summa", "Summa"], ["yetkazish", "Bepul yetkazish"]].map(([id, label]) => <button key={id} type="button" onClick={() => setKind(id as "foiz")} className={`h-12 rounded-xl ${kind === id ? "bg-primary text-white" : "bg-slate-100"}`}>{label}</button>)}</div>
        <Label>Chegirma qiymati *</Label>
        <div className="flex gap-2"><input className={field} value={value} onChange={(e) => setValue(e.target.value)} /><span className="grid w-10 place-items-center rounded-xl border">%</span></div>
        <Label>Amal qilish muddati *</Label>
        <div className={`${field} flex items-center`}>01.12.2026 – 31.12.2026</div>
        <div className="mt-3 flex items-center text-[12px]"><span className="flex-1"><b>Faqat yangi mijozlar uchun</b><div className="text-muted">Bu promo-kod faqat birinchi buyurtma uchun.</div></span><Toggle on={fresh} onClick={() => setFresh(!fresh)} /></div>
        <button type="button" onClick={() => { upsertPromo({ id: newId("pr"), code, type: kind, value: Number(value) || 0, used: 0, limit: 100, from: "01.12.2026", to: "31.12.2026", active: true, minOrder: 0, newOnly: fresh }); toast("success", "Promo saqlandi"); }} className="mt-3 h-11 w-full rounded-xl bg-primary font-semibold text-white">✓ Saqlash</button>
      </div>
    </div>
  );
}

export function PromoShare81() {
  const { toast } = useApp();
  return (
    <div className="relative h-full bg-[#eef2f6]">
      <StatusBar /><StudioTop />
      <div className="absolute inset-x-3 bottom-6 top-28 rounded-[24px] bg-white p-4">
        <div className="flex justify-between"><b><Share2 className="inline size-4 text-primary" /> Promo-kodni ulashish</b><Link href="/m/p/81/1"><X className="size-4" /></Link></div>
        <p className="text-[12px] text-muted">Promo-kodni mijozlaringiz bilan ulashing va ko&apos;proq buyurtma oling.</p>
        <div className="mt-3 rounded-2xl bg-gradient-to-br from-primary to-violet-500 p-4 text-center text-white">
          <div className="text-[11px]">Promo-kod</div>
          <div className="text-[28px] font-bold tracking-wide">QISH20</div>
          <div className="mx-auto mt-1 w-fit rounded-full bg-white/20 px-3 py-1 text-[12px]">-20% chegirma</div>
        </div>
        <button type="button" onClick={() => toast("info", "Telegram")} className="mt-3 flex w-full items-center gap-2 rounded-xl border px-3 py-3 text-[13px]"><Social kind="tg" /> Telegram&apos;da ulashish <ChevronRight className="ml-auto size-4" /></button>
        <button type="button" className="mt-2 flex w-full items-center gap-2 rounded-xl border px-3 py-3 text-[13px]"><Social kind="ig" /> Instagram story uchun rasm <ChevronRight className="ml-auto size-4" /></button>
        <button type="button" onClick={() => { navigator.clipboard?.writeText("QISH20"); toast("success", "Nusxa olindi"); }} className="mt-2 flex w-full items-center gap-2 rounded-xl border px-3 py-3 text-[13px]"><Copy className="size-4" /> Nusxa olish <span className="ml-auto rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-bold text-primary">QISH20</span></button>
      </div>
    </div>
  );
}

export function extraCaption(id: string, index: number): ReactNode | null {
  if (id !== "75") return null;
  const rows = [
    [Hand, "Bosilganda", "Istalgan bo'lim yoki elementni bosing va tez tahrirlang."],
    [Move, "Uzoq bosib sudrash", "Bo'limni ushlab, kerakli joyga sudrab o'tkazing."],
    [EyeOff, "Yashirilgan", "Bo'limni vaqtincha saytga ko'rsatmaslik mumkin, istalgan vaqtda qayta yoqiladi."],
  ] as const;
  const [Icon, title, text] = rows[index];
  return (
    <div className="flex w-[330px] items-start gap-2 rounded-2xl bg-[#e7f0ff] px-3 py-2.5 text-left">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div>
        <div className="text-[13px] font-semibold text-ink">{title}</div>
        <div className="text-[11px] font-normal leading-snug text-slate-500">{text}</div>
      </div>
    </div>
  );
}

function Flame(props: { className?: string }) {
  return <Zap {...props} />;
}

const sectionRows = [
  ["Sarlavha", "T"],
  ["Bosh qism", "H"],
  ["Toifalar", "G"],
  ["Mahsulotlar", "B"],
  ["Afzalliklar", "Z"],
  ["Biz haqimizda", "I"],
  ["Aloqa", "P"],
  ["Pastki qism", "F"],
] as const;

function SectionGlyph({ kind }: { kind: string }) {
  const common = "size-4 text-slate-500";
  if (kind === "T") return <span className={`${common} font-serif text-base leading-none`}>T</span>;
  if (kind === "H") return <span className={common}>⌂</span>;
  if (kind === "G") return <span className={common}>▦</span>;
  if (kind === "B") return <ShoppingBag className={common} />;
  if (kind === "Z") return <Zap className={common} />;
  if (kind === "I") return <span className={common}>i</span>;
  if (kind === "P") return <span className={common}>☎</span>;
  return <span className={common}>≡</span>;
}

export function SectionsSheet() {
  const { toggleSection } = useApp();
  return (
    <div className="relative h-full bg-[#dfe6ef]">
      <StatusBar />
      <div className="pointer-events-none opacity-45"><HeroCard height={150} /></div>
      <div className="absolute inset-x-0 bottom-0 top-[46%] flex flex-col rounded-t-[24px] bg-white px-3 pb-3 pt-3 shadow-[0_-12px_30px_rgba(15,23,42,0.18)]">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-semibold">Bo&apos;limlar</div>
            <p className="text-[11px] text-muted">Saytingizdagi bo&apos;limlarni boshqaring.</p>
          </div>
          <span className="text-muted">×</span>
        </div>
        <div className="mt-1 flex-1 overflow-auto">
          {sectionRows.map(([label, kind]) => (
            <div key={label} className="flex items-center gap-2 border-b border-line py-2 text-[13px]">
              <GripVertical className="size-4 text-slate-300" />
              <span className="grid size-8 place-items-center rounded-lg bg-slate-50"><SectionGlyph kind={kind} /></span>
              <span className="flex-1">{label}</span>
              <button aria-label="Ko'rinish" onClick={() => toggleSection("products")} className="h-5 w-9 rounded-full bg-primary">
                <span className="block size-4 translate-x-4 rounded-full bg-white shadow" />
              </button>
            </div>
          ))}
        </div>
        <Link href="/m/p/57/1" className="mt-2 flex h-11 items-center justify-center rounded-xl bg-primary font-semibold text-white">+ Bo&apos;lim qo&apos;shish</Link>
      </div>
    </div>
  );
}

export function DragHint() {
  return (
    <div className="relative h-full bg-[#dfe6ef]">
      <StatusBar />
      <div className="pointer-events-none opacity-40"><HeroCard height={120} /></div>
      <div className="absolute inset-x-0 bottom-0 top-[38%] rounded-t-[24px] bg-white px-3 pt-3 shadow-[0_-12px_30px_rgba(15,23,42,0.18)]">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-semibold">Bo&apos;limlar</div>
            <p className="text-[11px] text-muted">Saytingizdagi bo&apos;limlarni boshqaring.</p>
          </div>
          <span>×</span>
        </div>
        <div className="mt-2 flex gap-2 rounded-xl bg-primary-soft p-2 text-[12px] text-primary">
          <span className="font-semibold">Ushlab turib suring</span>
          <span className="text-[11px]">Bo&apos;lim tartibini o&apos;zgartirish uchun elementni ushlab, yuqoriga yoki pastga suring.</span>
        </div>
        {["Sarlavha", "Bosh qism", "Mahsulotlar", "Toifalar", "Afzalliklar", "Biz haqimizda", "Aloqa", "Pastki qism"].map((label) => {
          const kind = sectionRows.find((row) => row[0] === label)?.[1] ?? "F";
          const lifted = label === "Mahsulotlar";
          return (
            <div key={label}>
              {lifted ? <div className="my-1 h-0.5 rounded-full bg-primary" /> : null}
              <div className={`mt-1 flex items-center gap-2 rounded-xl px-1 py-1.5 text-[13px] ${lifted ? "-mt-0 border-2 border-primary bg-white shadow-lg" : ""}`}>
                <GripVertical className="size-4 text-slate-300" />
                <span className="grid size-7 place-items-center"><SectionGlyph kind={kind} /></span>
                <span className="flex-1">{label}</span>
                <span className="h-5 w-9 rounded-full bg-primary"><span className="block size-4 translate-x-4 rounded-full bg-white" /></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
