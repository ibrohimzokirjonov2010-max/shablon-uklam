"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  BarChart3,
  Bell,
  Calendar,
  Camera,
  Check,
  CircleHelp,
  ClipboardList,
  Download,
  Eye,
  FileText,
  Globe,
  GripVertical,
  Home,
  Image as ImageIcon,
  Loader2,
  Minus,
  Package,
  Palette,
  Pencil,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Truck,
  Upload,
  User,
  X,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/logo";
import { cn } from "@/lib/cn";

const swatches: [string, string, string][] = [
  ["Asosiy", "#0060FF", "light"],
  ["Hover", "#0050D6", "light"],
  ["Och", "#E8F1FF", "dark"],
  ["Sarlavha", "#0F172A", "light"],
  ["Matn", "#334155", "light"],
  ["Ikkinchi matn", "#64748B", "light"],
  ["Chegara", "#E2E8F0", "dark"],
  ["Fon", "#F8FAFC", "dark"],
  ["Muvaffaqiyat", "#16A34A", "light"],
  ["Ogohlantirish", "#D97706", "light"],
  ["Xato", "#DC2626", "light"],
];

const icons: [string, typeof Home][] = [
  ["Bosh sahifa", Home],
  ["Mahsulot", ShoppingBag],
  ["Katalog", Package],
  ["Savat", ShoppingCart],
  ["Profil", User],
  ["Sozlama", Settings],
  ["Bildirish", Bell],
  ["Yordam", CircleHelp],
  ["Tahrirlash", Pencil],
  ["O'chirish", Trash2],
  ["Qo'shish", Plus],
  ["Qidiruv", Search],
  ["Filtr", SlidersHorizontal],
  ["Saralash", ArrowUpDown],
  ["Yuklash", Upload],
  ["Yuklab olish", Download],
  ["Rasm", ImageIcon],
  ["Kamera", Camera],
  ["Telefon", Phone],
  ["Telegram", Send],
  ["Buyurtma", ClipboardList],
  ["Yetkazish", Truck],
  ["Statistika", BarChart3],
  ["Kalendar", Calendar],
];

const typeRows = [
  ["H1", "32 px", "text-[32px] font-bold leading-tight", "Zamonaviy sayt yarating"],
  ["H2", "24 px", "text-[24px] font-semibold leading-none", "Oson, tez va professional"],
  ["H3", "20 px", "text-[20px] font-semibold leading-none", "Biznesingizni onlayn rivojlantiring"],
  ["Matn", "16 px", "text-[16px] leading-snug", "Sayt yaratish, tahrirlash va boshqarish endi juda oson."],
  ["Kichik", "14 px", "text-[14px] leading-snug", "Barcha sozlamalar bitta joyda."],
  ["Izoh", "12 px", "text-[12px] leading-snug text-muted", "Bu qo'shimcha izoh matni (yordam, hint va h.k.)."],
];

function KitBtn({
  kind,
  state,
  children,
  className,
}: {
  kind: "primary" | "secondary" | "text" | "danger" | "icon";
  state: "normal" | "hover" | "press" | "off" | "load";
  children?: React.ReactNode;
  className?: string;
}) {
  const map = {
    primary: {
      normal: "bg-[#0060FF] text-white",
      hover: "bg-[#0050D6] text-white",
      press: "bg-[#0044B8] text-white",
      off: "bg-[#0060FF]/35 text-white",
      load: "bg-[#0060FF] text-white",
    },
    secondary: {
      normal: "bg-white text-ink ring-1 ring-[#E2E8F0]",
      hover: "bg-slate-50 text-ink ring-1 ring-[#CBD5E1]",
      press: "bg-slate-100 text-ink ring-1 ring-[#94A3B8]",
      off: "bg-white text-slate-300 ring-1 ring-[#E2E8F0]",
      load: "bg-white text-ink ring-1 ring-[#E2E8F0]",
    },
    text: {
      normal: "bg-transparent text-[#334155]",
      hover: "bg-slate-100 text-ink",
      press: "bg-slate-200 text-ink",
      off: "text-slate-300",
      load: "text-[#334155]",
    },
    danger: {
      normal: "bg-white text-[#DC2626] ring-1 ring-[#FECACA]",
      hover: "bg-red-50 text-[#DC2626] ring-1 ring-[#FCA5A5]",
      press: "bg-red-100 text-[#B91C1C]",
      off: "text-red-200 ring-1 ring-red-100",
      load: "bg-white text-[#DC2626] ring-1 ring-[#FECACA]",
    },
    icon: {
      normal: "bg-[#0060FF] text-white",
      hover: "bg-[#0050D6] text-white",
      press: "bg-[#0044B8] text-white",
      off: "bg-[#0060FF]/30 text-white",
      load: "bg-[#0060FF] text-white",
    },
  } as const;
  return (
    <span className={cn("inline-flex h-[22px] items-center justify-center rounded-md px-2 text-[10px] font-semibold", kind === "icon" && "size-[22px] px-0", map[kind][state], className)}>
      {state === "load" ? <Loader2 className="size-3 animate-spin" /> : children}
    </span>
  );
}

function MiniField({
  value,
  state,
  suffix,
  icon,
  area,
}: {
  value: string;
  state: "normal" | "focus" | "error" | "off";
  suffix?: string;
  icon?: React.ReactNode;
  area?: boolean;
}) {
  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 rounded-md border bg-white px-1.5 text-[10px]",
          area ? "h-9 items-start py-1" : "h-6",
          state === "focus" && "border-[#0060FF] ring-2 ring-[#0060FF]/20",
          state === "error" && "border-[#DC2626]",
          state === "off" && "border-[#E2E8F0] bg-slate-50 text-slate-400",
          state === "normal" && "border-[#E2E8F0] text-ink",
        )}
      >
        {icon}
        <span className="min-w-0 flex-1 truncate">{value}</span>
        {suffix ? <span className="text-muted">{suffix}</span> : null}
      </div>
      {state === "error" ? <div className="text-[8px] leading-none text-[#DC2626]">Majburiy</div> : null}
    </div>
  );
}

function Card({ title, sub, icon, children, className }: { title: string; sub?: string; icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("flex min-h-0 flex-col overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-white", className)}>
      <div className="mb-1.5 flex items-start gap-1.5">
        {icon ? <span className="mt-0.5 text-primary">{icon}</span> : null}
        <div>
          <div className="text-[13px] font-semibold leading-none text-ink">{title}</div>
          {sub ? <div className="mt-0.5 text-[9px] text-muted">{sub}</div> : null}
        </div>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

export default function UiKitPage() {
  const [on, setOn] = useState(true);
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState("1");
  const [seg, setSeg] = useState("sotuv");
  const [chips, setChips] = useState(["aksiya", "ombor"]);
  const [slider, setSlider] = useState(62);
  const [step, setStep] = useState(1);
  return (
    <div className="grid h-screen w-screen grid-rows-[44px_minmax(0,1.05fr)_minmax(0,1.15fr)_minmax(0,1.2fr)_minmax(0,0.95fr)_minmax(0,0.9fr)_minmax(0,0.82fr)] gap-2 overflow-hidden bg-[#e8eef8] p-2.5 text-ink">
      <style>{`nextjs-portal{display:none!important}`}</style>
      <header className="flex items-center gap-2.5 px-1">
        <Logo size={28} compact />
        <div className="leading-tight">
          <div className="text-[15px] font-semibold">UI Kit / Dizayn tizimi</div>
          <div className="text-[10px] text-muted">Komponentlar · Ranglar · Tipografiya · Xulq-atvor</div>
        </div>
        <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-primary ring-1 ring-[#d7e4ff]">v1.0</span>
      </header>

      <div className="grid min-h-0 grid-cols-[1fr_1.25fr_0.85fr] gap-2">
        <Card title="Ranglar" sub="Brend ranglari va asosiy interfeys ranglari" icon={<Palette className="size-3.5" />}>
          <div className="grid h-full grid-cols-4 gap-1.5">
            {swatches.map(([name, hex, tone]) => (
              <div key={name} className="min-w-0">
                <div className="h-8 rounded-lg border border-black/5" style={{ background: hex }} />
                <div className={cn("mt-0.5 truncate text-[9px] font-semibold", tone === "light" ? "text-ink" : "text-ink")}>{name}</div>
                <div className="font-mono text-[8px] text-muted">{hex}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Aa  Tipografiya (Inter)" sub="Inter — zamonaviy, o'qilishi qulay shrift">
          <div className="space-y-1.5">
            {typeRows.map(([token, size, cls, sample]) => (
              <div key={token} className="flex items-baseline gap-2">
                <div className="w-14 shrink-0 text-[9px] text-muted">
                  <div className="font-semibold text-ink">{token}</div>
                  {size}
                </div>
                <div className={cn("min-w-0 leading-tight", cls)}>{sample}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Belgilar (Badge)" sub="Holatlar va statuslar uchun tayyor belgilar">
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ["Yangi", "bg-emerald-50 text-emerald-600", Sparkles],
              ["Jarayonda", "bg-[#E8F1FF] text-[#0060FF]", Loader2],
              ["Yo'lda", "bg-violet-50 text-violet-600", Truck],
              ["Yakunlangan", "bg-emerald-50 text-emerald-600", Check],
              ["Bekor qilingan", "bg-red-50 text-red-600", X],
              ["Chop etilgan", "bg-[#E8F1FF] text-[#0060FF]", Globe],
              ["Qoralama", "bg-slate-100 text-slate-500", FileText],
              ["Tugagan", "bg-slate-100 text-slate-500", Minus],
            ] as [string, string, typeof Sparkles][]).map(([label, cls, Icon]) => (
              <span key={label} className={cn("inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold", cls)}>
                <Icon className="size-3" /> {label}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid min-h-0 grid-cols-[1.35fr_0.85fr] gap-2">
        <Card title="Tugmalar (Button)" sub="Asosiy harakat tugmalari, holatlar va o'lchamlar" icon={<span className="text-[10px]">▣</span>}>
          <div className="grid h-full grid-cols-[1fr_148px] gap-2">
            <div>
              <div className="grid grid-cols-[64px_repeat(5,1fr)] gap-1 text-center text-[9px] font-medium text-muted">
                <span />
                {["Asosiy", "Ikkinchi", "Matnli", "Xavfli", "Ikonkali"].map((h) => <span key={h}>{h}</span>)}
              </div>
              {(
                [
                  ["Oddiy", "normal"],
                  ["Ustiga borilganda", "hover"],
                  ["Bosilgan", "press"],
                  ["O'chirilgan", "off"],
                  ["Yuklanmoqda", "load"],
                ] as const
              ).map(([label, state]) => (
                <div key={label} className="mt-1 grid grid-cols-[64px_repeat(5,1fr)] items-center gap-1">
                  <span className="text-[9px] text-muted">{label}</span>
                  <span className="text-center"><KitBtn kind="primary" state={state}>Saqlash</KitBtn></span>
                  <span className="text-center"><KitBtn kind="secondary" state={state}>Bekor</KitBtn></span>
                  <span className="text-center"><KitBtn kind="text" state={state}>Batafsil</KitBtn></span>
                  <span className="text-center"><KitBtn kind="danger" state={state}>O&apos;chirish</KitBtn></span>
                  <span className="text-center"><KitBtn kind="icon" state={state}><Plus className="size-3" /></KitBtn></span>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 border-l border-line pl-2">
              <div className="text-[10px] font-semibold text-ink">O&apos;lchamlar</div>
              {[
                ["Katta (h: 48)", "h-12 px-3 text-[13px]"],
                ["O'rta (h: 40)", "h-10 px-3 text-[12px]"],
                ["Kichik (h: 32)", "h-8 px-2.5 text-[11px]"],
              ].map(([label, cls]) => (
                <div key={label}>
                  <div className="text-[9px] text-muted">{label}</div>
                  <span className={cn("mt-0.5 inline-flex items-center gap-1 rounded-[10px] bg-[#0060FF] font-semibold text-white", cls)}>
                    <Plus className="size-3.5" /> Qo&apos;shish
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card title="Tanlovlar (Controls)" sub="Tanlash, filtrlar va miqdorlarni boshqarish" icon={<Check className="size-3.5" />}>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <button className="flex items-center gap-1.5 text-left" onClick={() => setCheck(!check)}>
              <span className={cn("grid size-3.5 place-items-center rounded-[3px] border", check ? "border-[#0060FF] bg-[#0060FF] text-white" : "border-slate-300")}>{check ? <Check className="size-2.5" /> : null}</span>
              Tanlangan
            </button>
            <button className="flex items-center gap-1.5" onClick={() => setRadio("1")}>
              <span className={cn("grid size-3.5 place-items-center rounded-full border", radio === "1" ? "border-[#0060FF]" : "border-slate-300")}>{radio === "1" ? <span className="size-1.5 rounded-full bg-[#0060FF]" /> : null}</span>
              Variant 1
            </button>
            <button className="flex items-center gap-1.5" onClick={() => setOn(true)}>
              <span className={cn("relative h-4 w-7 rounded-full", on ? "bg-[#0060FF]" : "bg-slate-200")}><span className={cn("absolute top-0.5 size-3 rounded-full bg-white", on ? "left-3.5" : "left-0.5")} /></span>
              Yoqilgan
            </button>
            <button className="flex items-center gap-1.5 text-left" onClick={() => setCheck(false)}>
              <span className="size-3.5 rounded-[3px] border border-slate-300" />
              Tanlanmagan
            </button>
            <button className="flex items-center gap-1.5" onClick={() => setRadio("2")}>
              <span className={cn("grid size-3.5 place-items-center rounded-full border", radio === "2" ? "border-[#0060FF]" : "border-slate-300")}>{radio === "2" ? <span className="size-1.5 rounded-full bg-[#0060FF]" /> : null}</span>
              Variant 2
            </button>
            <button className="flex items-center gap-1.5" onClick={() => setOn(false)}>
              <span className="relative h-4 w-7 rounded-full bg-slate-200"><span className="absolute left-0.5 top-0.5 size-3 rounded-full bg-white" /></span>
              O&apos;chirilgan
            </button>
          </div>
          <div className="mt-2 inline-flex rounded-lg bg-slate-100 p-0.5 text-[10px] font-semibold">
            {[
              ["sotuv", "Sotuvlar"],
              ["buyurtma", "Buyurtmalar"],
              ["mijoz", "Mijozlar"],
            ].map(([id, label]) => (
              <button key={id} onClick={() => setSeg(id)} className={cn("rounded-md px-2 py-1", seg === id ? "bg-[#0060FF] text-white" : "text-body")}>{label}</button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1 text-[10px]">
            <span className="rounded-full bg-[#0060FF] px-2 py-0.5 font-semibold text-white">Barchasi</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5">Yangi</span>
            {[["aksiya", "Aksiya"], ["ombor", "Omborda"]].map(([id, label]) => (
              <button key={id} onClick={() => setChips((curr) => curr.filter((item) => item !== id))} className="inline-flex items-center gap-1 rounded-full bg-[#E8F1FF] px-2 py-0.5 font-medium text-[#0060FF]">
                {label} {chips.includes(id) ? <X className="size-2.5" /> : null}
              </button>
            ))}
          </div>
          <div className="mt-2">
            <div className="text-[9px] text-muted">Slider (oraliq) · {slider}%</div>
            <input type="range" min={0} max={100} value={slider} onChange={(event) => setSlider(Number(event.target.value))} className="mt-1 h-1 w-full accent-[#0060FF]" />
            <div className="text-[8px] text-muted">0 — 1 000 000 so&apos;m</div>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[10px]">
            <span className="text-muted">Stepper (son)</span>
            <span className="inline-flex items-center rounded-lg ring-1 ring-line">
              <button className="grid size-6 place-items-center" onClick={() => setStep((n) => Math.max(0, n - 1))}><Minus className="size-3" /></button>
              <span className="w-5 text-center font-semibold">{step}</span>
              <button className="grid size-6 place-items-center" onClick={() => setStep((n) => n + 1)}><Plus className="size-3" /></button>
            </span>
          </div>
        </Card>
      </div>

      <div className="grid min-h-0 grid-cols-[1.35fr_0.75fr] gap-2">
        <Card title="Maydonlar (Inputlar)" sub="Ma'lumot kiritish maydonlari va ularning holatlari">
          <div className="grid grid-cols-[70px_repeat(4,1fr)] gap-x-2 gap-y-1.5 text-[9px]">
            <span />
            {["Oddiy", "Fokus", "Xato", "O'chirilgan"].map((h) => <span key={h} className="font-semibold text-muted">{h}</span>)}
            {(
              [
                ["Matn", "Do'kon nomi", "Do'kon nomi", "Nom kiriting", "Do'kon nomi", false],
                ["Telefon", "+998 91 123 45 67", "+998 91 123 45 67", "+998 9", "+998 91 123 45 67", false],
                ["Narx", "350 000", "350 000", "0", "350 000", false],
                ["Textarea", "Tavsif...", "Tavsif kiritilmoqda", "Tavsif kiritilmagan", "Tavsif...", true],
                ["Select", "Toifa tanlang", "Toifa tanlang", "Toifa tanlang", "Toifa tanlang", false],
                ["Qidiruv", "Qidirish...", "Qidirish...", "Noto'g'ri so'rov", "Qidirish...", false],
              ] as const
            ).map(([label, a, b, c, d, area]) => (
              <div key={label} className="contents">
                <span className="pt-1 font-medium text-ink">{label}</span>
                <MiniField value={a} state="normal" area={area} suffix={label === "Narx" ? "so'm" : undefined} icon={label === "Qidiruv" ? <Search className="size-2.5 text-muted" /> : undefined} />
                <MiniField value={b} state="focus" area={area} suffix={label === "Narx" ? "so'm" : undefined} icon={label === "Qidiruv" ? <Search className="size-2.5 text-primary" /> : undefined} />
                <MiniField value={c} state="error" area={area} suffix={label === "Narx" ? "so'm" : undefined} />
                <MiniField value={d} state="off" area={area} suffix={label === "Narx" ? "so'm" : undefined} />
              </div>
            ))}
          </div>
        </Card>
        <Card title="Kartalar (Card)" sub="Turli ma'lumotlarni ko'rsatish uchun kartalar">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-xl bg-[#f4f8ff] p-2">
              <div className="text-[9px] text-muted">Statistika kartasi</div>
              <div className="text-[9px] text-muted">Jami buyurtmalar</div>
              <div className="flex items-end justify-between">
                <div className="text-[22px] font-bold leading-none">124</div>
                <ShoppingCart className="size-4 text-primary" />
              </div>
              <div className="text-[9px] font-semibold text-emerald-600">+12%</div>
            </div>
            <div className="flex gap-1.5 rounded-xl bg-white p-1.5 ring-1 ring-line">
              <img src="/photos/dress.jpg" alt="" className="size-14 rounded-lg object-cover" />
              <div className="min-w-0">
                <div className="text-[9px] text-muted">Mahsulot kartasi</div>
                <div className="truncate text-[11px] font-semibold">Qora kechki ko&apos;ylak</div>
                <div className="text-[10px] font-semibold text-ink">350 000 so&apos;m</div>
              </div>
            </div>
            <div className="rounded-xl bg-white p-2 ring-1 ring-line">
              <div className="text-[9px] text-muted">Buyurtma kartasi</div>
              <div className="text-[12px] font-bold">#B-00456</div>
              <div className="text-[9px] text-muted">12-dek, 14:20</div>
              <div className="text-[11px] font-semibold">350 000 so&apos;m</div>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-white p-2 ring-1 ring-line">
              <GripVertical className="size-3.5 text-slate-300" />
              <span className="grid size-7 place-items-center rounded-lg bg-primary-soft text-primary"><ImageIcon className="size-3.5" /></span>
              <div className="min-w-0 flex-1">
                <div className="text-[9px] text-muted">Bo&apos;lim qatori</div>
                <div className="truncate text-[11px] font-semibold">Aksiya banneri</div>
              </div>
              <Eye className="size-3.5 text-muted" />
            </div>
          </div>
        </Card>
      </div>

      <Card title="Oynalar va xabarlar (Overlays)" sub="Modal, o'ng panel, pastdan oyna, tooltip, menyu, toast va tasdiqlash oynalari">
        <div className="grid h-full grid-cols-7 gap-1.5 text-[9px]">
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Modal (dialog)</div>
            <div className="rounded-lg bg-white p-2 shadow-md">
              <div className="flex justify-between font-semibold text-ink">Yangi mahsulot <X className="size-3" /></div>
              <div className="mt-1 text-muted">Nomi</div>
              <div className="mt-0.5 rounded border border-line px-1 py-0.5">Qora ko&apos;ylak</div>
              <div className="mt-1.5 flex justify-end gap-1">
                <span className="rounded border border-line px-1.5 py-0.5">Bekor</span>
                <span className="rounded bg-[#0060FF] px-1.5 py-0.5 text-white">Saqlash</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">O&apos;ng panel (drawer)</div>
            <div className="rounded-lg bg-white p-2 shadow-md">
              <div className="flex justify-between font-semibold">Sozlamalar <X className="size-3" /></div>
              {["Umumiy", "Dizayn", "SEO", "Integratsiya"].map((item, i) => (
                <div key={item} className={cn("mt-1 rounded px-1.5 py-0.5", i === 1 && "bg-[#E8F1FF] font-semibold text-[#0060FF]")}>{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Pastdan oyna (sheet)</div>
            <div className="mt-4 rounded-t-xl bg-white p-2 shadow-md">
              <div className="mx-auto mb-1 h-1 w-8 rounded-full bg-slate-200" />
              <div className="font-semibold">Rasm manbasi</div>
              <div className="mt-1">Kamera</div>
              <div>Galereya</div>
              <div className="mt-1 text-center text-[#0060FF]">Bekor</div>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Tooltip</div>
            <div className="mt-6 rounded-lg bg-[#0F172A] px-2 py-1.5 text-center text-white">Bu sozlamani keyinroq o&apos;zgartirish mumkin</div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Dropdown menyu</div>
            <div className="rounded-lg bg-white p-1 shadow-md">
              {["Tahrirlash", "Nusxa olish", "Yashirish"].map((item) => <div key={item} className="rounded px-1.5 py-0.5">{item}</div>)}
              <div className="rounded px-1.5 py-0.5 text-[#DC2626]">O&apos;chirish</div>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Toast xabarlari</div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 rounded-lg bg-emerald-50 px-1.5 py-1 text-emerald-700"><Check className="size-3" /> Muvaffaqiyatli saqlandi <X className="ml-auto size-3" /></div>
              <div className="flex items-center gap-1 rounded-lg bg-red-50 px-1.5 py-1 text-red-600"><X className="size-3" /> Xatolik yuz berdi <X className="ml-auto size-3" /></div>
              <div className="flex items-center gap-1 rounded-lg bg-[#E8F1FF] px-1.5 py-1 text-[#0060FF]"><Bell className="size-3" /> Ma&apos;lumot yangilandi <X className="ml-auto size-3" /></div>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Tasdiqlash oynasi</div>
            <div className="rounded-lg bg-white p-2 text-center shadow-md">
              <div className="font-semibold text-ink">Haqiqatan o&apos;chirasizmi?</div>
              <div className="text-muted">Bu amalni ortga qaytarib bo&apos;lmaydi.</div>
              <div className="mt-1.5 flex justify-center gap-1">
                <span className="rounded border border-line px-1.5 py-0.5">Bekor</span>
                <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-white">O&apos;chirish</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Navigatsiya (Navigation)" sub="Asosiy navigatsiya komponentlari">
        <div className="grid h-full grid-cols-6 gap-1.5 text-[9px]">
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Yuqori panel (Header)</div>
            <div className="flex items-center gap-1 rounded-lg bg-white px-1.5 py-1 shadow-sm">
              <LogoMark size={14} />
              <span className="flex-1 rounded bg-slate-50 px-1 py-0.5 text-muted">Qidirish</span>
              <Bell className="size-3" />
              <span className="grid size-4 place-items-center rounded-full bg-[#0060FF] text-[8px] text-white">A</span>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Ikonka paneli</div>
            <div className="flex h-16 w-8 flex-col items-center justify-around rounded-lg bg-white py-1 shadow-sm">
              {[Home, Palette, ShoppingBag, BarChart3, Settings].map((Icon, i) => <Icon key={i} className={cn("size-3", i === 0 ? "text-[#0060FF]" : "text-slate-400")} />)}
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Yon menyu (Sidebar)</div>
            <div className="rounded-lg bg-white p-1.5 shadow-sm">
              <div className="mb-1 flex items-center gap-1 font-semibold"><LogoMark size={12} /> Sayt Studio</div>
              {[
                ["Bosh sahifa", false],
                ["Buyurtmalar", true],
                ["Mahsulotlar", false],
                ["Mijozlar", false],
                ["Sozlamalar", false],
              ].map(([label, badge]) => (
                <div key={String(label)} className={cn("flex items-center rounded px-1 py-0.5", label === "Bosh sahifa" && "bg-[#E8F1FF] font-semibold text-[#0060FF]")}>
                  <span className="flex-1">{label}</span>
                  {badge ? <span className="rounded-full bg-[#0060FF] px-1 text-[8px] text-white">12</span> : null}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Tablar</div>
            <div className="mt-4 flex gap-2 border-b border-line text-[10px]">
              <span className="border-b-2 border-[#0060FF] pb-1 font-semibold text-[#0060FF]">Kontent</span>
              <span className="pb-1 text-muted">Dizayn</span>
              <span className="pb-1 text-muted">Sozlamalar</span>
            </div>
          </div>
          <div className="rounded-xl bg-[#f4f7fb] p-1.5">
            <div className="mb-1 font-semibold text-muted">Telefon pastki menyusi</div>
            <div className="mt-3 flex items-end justify-between rounded-xl bg-white px-2 py-1.5 shadow-sm">
              <div className="text-center text-muted"><Home className="mx-auto size-3" />Bosh</div>
              <div className="text-center text-muted"><Package className="mx-auto size-3" />Katalog</div>
              <div className="-mt-3 grid size-7 place-items-center rounded-full bg-[#0060FF] text-white"><Plus className="size-3.5" /></div>
              <div className="text-center text-muted"><ShoppingCart className="mx-auto size-3" />Savat</div>
              <div className="text-center text-muted"><User className="mx-auto size-3" />Profil</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="rounded-xl bg-[#f4f7fb] p-1.5">
              <div className="mb-1 font-semibold text-muted">Qadamlar (Stepper)</div>
              <div className="flex items-center gap-1 text-[9px]">
                <span className="grid size-4 place-items-center rounded-full bg-emerald-500 text-white"><Check className="size-2.5" /></span>
                <span>Ma&apos;lumotlar</span>
                <span className="h-px flex-1 bg-[#0060FF]" />
                <span className="grid size-4 place-items-center rounded-full bg-[#0060FF] text-[8px] text-white">2</span>
                <span className="font-semibold text-[#0060FF]">Dizayn</span>
                <span className="h-px flex-1 bg-slate-200" />
                <span className="grid size-4 place-items-center rounded-full bg-slate-200 text-[8px]">3</span>
                <span>Nashr</span>
              </div>
            </div>
            <div className="rounded-xl bg-[#f4f7fb] p-1.5">
              <div className="mb-1 font-semibold text-muted">Sahifalash (Pagination)</div>
              <div className="flex items-center gap-1">
                <span className="grid size-5 place-items-center rounded-md bg-[#0060FF] text-white">1</span>
                {["2", "3", "4", "5"].map((n) => <span key={n} className="grid size-5 place-items-center rounded-md bg-white ring-1 ring-line">{n}</span>)}
                <span>…</span>
                <span className="grid size-5 place-items-center rounded-md bg-white ring-1 ring-line">10</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid min-h-0 grid-cols-[1.4fr_0.7fr_0.55fr_0.7fr] gap-2">
        <Card title="Ikonkalar (Lucide, 24 ta asosiy)" sub="Eng ko'p ishlatiladigan 24 ta belgi (24×24)">
          <div className="grid grid-cols-8 gap-x-1 gap-y-1">
            {icons.map(([label, Icon]) => (
              <div key={label} className="flex flex-col items-center text-center">
                <Icon className="size-4 text-[#334155]" />
                <span className="mt-0.5 text-[8px] leading-tight text-muted">{label}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Oraliqlar (Spacing)" sub="4 / 8 / 12 / 16 / 24 / 32">
          <div className="flex h-full items-end gap-2">
            {[4, 8, 12, 16, 24, 32].map((n) => (
              <div key={n} className="flex flex-col items-center gap-1">
                <div className="w-5 rounded-sm bg-[#0060FF]/80" style={{ height: n * 2 }} />
                <span className="text-[8px] text-muted">{n} px</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Burchaklar (Radius)" sub="8 / 10 / 12 / 20">
          <div className="flex h-full items-end justify-between gap-1">
            {[8, 10, 12, 20].map((n) => (
              <div key={n} className="text-center">
                <div className="size-9 border-2 border-[#0060FF]/70 bg-[#E8F1FF]" style={{ borderRadius: n }} />
                <div className="mt-0.5 text-[8px] text-muted">{n} px</div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Soyalar (Shadows)">
          <div className="grid h-full grid-cols-3 items-center gap-1.5">
            {[
              ["Kichik", "0 1px 2px rgba(0,0,0,0.06)"],
              ["O'rta", "0 4px 12px rgba(0,0,0,0.08)"],
              ["Katta", "0 10px 24px rgba(0,0,0,0.12)"],
            ].map(([label, shadow]) => (
              <div key={label} className="text-center">
                <div className="mx-auto h-10 w-full rounded-xl bg-white" style={{ boxShadow: shadow }} />
                <div className="mt-1 text-[9px] font-semibold">{label}</div>
                <div className="text-[7px] leading-tight text-muted">{shadow}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
