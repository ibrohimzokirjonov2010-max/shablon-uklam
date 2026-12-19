"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Bell, Box, Calendar, Camera, ChartColumn, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, CircleCheck, CircleX, Copy, Ellipsis, EllipsisVertical, Eye, EyeOff, Flag, GripVertical, Heart, House, Image as ImageIcon, Layers, LayoutGrid, LoaderCircle, Menu, Minus, MousePointer2, Palette, PanelTop, Pencil, Phone, Plus, Printer, Puzzle, Search, SearchCheck, Send, Settings, ShoppingBag, ShoppingCart, SquarePen, Tag, Trash2, Truck, User, UsersRound, X, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const colors = [["Asosiy", "#0060FF"], ["Hover", "#0050D6"], ["Och", "#E8F1FF"], ["Sarlavha", "#0B1233"], ["Matn", "#36415F"], ["Ikkinchi matn", "#5D6A89"], ["Chegara", "#DDE5F2"], ["Fon", "#F8FAFC"]];
const signals = [["Muvaffaqiyat", "#16A34A"], ["Ogohlantirish", "#D97706"], ["Xato", "#DC2626"]];
const type: [string, number, string, string][] = [
  ["H1", 32, "Zamonaviy sayt yarating", "font-bold text-[30px] tracking-[-0.05em]"], ["H2", 24, "Oson, tez va professional", "font-semibold text-[23px] tracking-[-0.04em]"], ["H3", 20, "Biznesingizni onlayn rivojlantiring", "font-semibold text-[20.500px] tracking-[-0.045em]"],
  ["Matn", 16, "Sayt yaratish, tahrirlash va boshqarish endi juda oson.", "text-[18.500px] leading-[1.25] tracking-[-0.025em]"], ["Kichik", 14, "Barcha sozlamalar bitta joyda.", "text-[16.500px] tracking-[-0.025em] text-body"], ["Izoh", 12, "Bu qo'shimcha izoh matni (yordam, hint va h.k.).", "text-[15.500px] tracking-[-0.035em] text-body"],
];
const badges: [string, LucideIcon | null, string][] = [
  ["Yangi", null, "bg-[#dcf8e3] text-[#12923a]"], ["Jarayonda", null, "bg-[#deeaff] text-primary"], ["Yo'lda", Truck, "bg-[#ebe1ff] text-[#5b21d6]"], ["Yakunlangan", CircleCheck, "bg-[#dcf8e3] text-[#12823a]"],
  ["Bekor qilingan", CircleX, "bg-[#ffe0e2] text-[#c8141f]"], ["Chop etilgan", Printer, "bg-[#deeaff] text-primary"], ["Qoralama", SquarePen, "bg-[#e6ecf6] text-body"], ["Tugagan", Flag, "bg-[#dbe3f0] text-body"],
];
const look = {
  main: "bg-primary text-white", second: "border-[1.500px] border-primary bg-white text-primary", text: "text-primary", danger: "bg-[#ffe3e5] text-[#d0182a]",
};
const states: [string, string, string, string, string, string][] = [
  ["Oddiy", look.main, look.second, look.text, look.danger, look.main],
  ["Ustiga borilganda", "bg-primary-hover text-white", "border-[1.500px] border-primary bg-[#eef5ff] text-primary", "bg-[#e3eeff] text-primary", "bg-[#ffcfd3] text-[#d0182a]", "bg-primary-hover text-white"],
  ["Bosilgan", "bg-primary-press text-white", "border-[1.500px] border-primary bg-[#d5e5ff] text-primary-press", "text-primary-press", "bg-[#c8141f] text-white", "bg-primary-press text-white"],
  ["O'chirilgan", "bg-[#e6ecf6] text-[#9aa6bf]", "border-[1.500px] border-[#c3ccdd] text-[#8592ad]", "text-[#8592ad]", "bg-[#ffeff0] text-[#e69aa1]", "bg-[#dfe5f0] text-[#a5b0c6]"],
  ["Yuklanmoqda", look.main, look.second, look.text, look.danger, "bg-[#c0cbde] text-white"],
];
const fields: [string, string, string, string, LucideIcon?, LucideIcon?][] = [
  ["Matn", "Do'kon nomi", "Iltimos, nom kiriting", "Bu maydon majburiy"], ["Telefon", "+998 91 123 45 67", "+998 9_ _ _ _ _ _ _", "Telefon raqam noto'g'ri"], ["Narx", "350 000 so'm", "Narx kiriting", "Raqam kiriting"],
  ["Textarea", "Tavsif...", "Tavsif kiriting", "Bu maydon majburiy"], ["Select", "Toifa tanlang", "Toifa tanlang", "", undefined, ChevronDown], ["Qidiruv", "Qidirish...", "Noto'g'ri so'rov", "", Search],
];
const icons: [string, LucideIcon][] = [
  ["Bosh sahifa", House], ["Mahsulot", ShoppingBag], ["Katalog", LayoutGrid], ["Savat", ShoppingCart], ["Profil", User], ["Sozlama", Settings], ["Qidiruv", Search], ["Qo'shish", Plus],
  ["Tahrirlash", Pencil], ["Nusxa", Copy], ["O'chirish", Trash2], ["Ko'rish", Eye], ["Yashirish", EyeOff], ["Yuqoriga", ArrowUp], ["Pastga", ArrowDown], ["Sudrash", GripVertical],
  ["Rasm", ImageIcon], ["Kamera", Camera], ["Telefon", Phone], ["Telegram", Send], ["Buyurtma", Box], ["Yetkazish", Truck], ["Statistika", ChartColumn], ["Kalendar", Calendar],
];
const box = "rounded-[13px] border border-[#dde6f6] bg-white";
const lift = "rounded-[12px] border border-[#e6ecf8] bg-white shadow-[0_5px_16px_rgba(30,60,130,0.13)]";
const spaced = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

function Card({ icon, title, sub, className, children }: { icon?: ReactNode; title: string; sub?: string; className?: string; children: ReactNode }) {
  return (
    <section className={cn("min-w-0 rounded-[18px] border border-[#d6e2f7] bg-[linear-gradient(180deg,#fff,#f9fbff)] px-[20px] pb-[14px] pt-[10px] shadow-[0_4px_16px_rgba(50,90,180,0.05)] max-lg:overflow-x-auto", className)}>
      <div className="flex gap-[15px] pl-[6px] text-primary">{icon}<div><h2 className="whitespace-nowrap text-[24px] font-semibold leading-[1.4] tracking-[-0.04em] text-ink">{title}</h2>{sub ? <p className="whitespace-nowrap text-[16px] leading-[1.35] tracking-[-0.025em] text-body">{sub}</p> : null}</div></div>
      {children}
    </section>
  );
}
const Cap = ({ children, className }: { children: ReactNode; className?: string }) => <h3 className={cn("text-[15.500px] font-medium tracking-[-0.035em] text-ink", className)}>{children}</h3>;

function Controls() {
  const [on, setOn] = useState([true, false]);
  const [radio, setRadio] = useState(0);
  const [power, setPower] = useState([true, false]);
  const [tab, setTab] = useState("Sotuvlar");
  const [chips, setChips] = useState(["Yangi", "Aksiya", "Omborda"]);
  const [price, setPrice] = useState(650000);
  const [count, setCount] = useState(1);
  const line = "flex items-center gap-[13px] text-[16.500px] tracking-[-0.03em] text-ink";
  return (
    <Card icon={<span className="mt-[1px] grid size-[31px] place-items-center rounded-[7px] bg-primary text-white"><Check className="size-[22px]" strokeWidth={3} /></span>} title="Tanlovlar (Controls)" sub="Tanlash, filtrlash va miqdorlarni boshqarish">
      <div className="mt-[14px] grid grid-cols-[200px_186px_1fr] px-[6px]">
        <div className="space-y-[10px]">{["Tanlangan", "Tanlanmagan"].map((label, index) => <button key={label} type="button" role="checkbox" aria-checked={on[index]} onClick={() => setOn(on.map((value, at) => (at === index ? !value : value)))} className={line}><span className={cn("grid size-[23px] place-items-center rounded-[5px] border-[1.500px]", on[index] ? "border-primary bg-primary text-white" : "border-[#b6c2d8] bg-white")}>{on[index] ? <Check className="size-[16px]" strokeWidth={3} /> : null}</span>{label}</button>)}<span className={cn(line, "!text-[#8592ad]")}><span className="grid size-[23px] place-items-center rounded-[5px] border border-[#dbe2ee] bg-[#eef2f8] text-[#c3ccdd]"><Check className="size-[16px]" strokeWidth={3} /></span>O&apos;chirilgan</span></div>
        <div className="space-y-[10px]">{["Variant 1", "Variant 2", "Variant 3"].map((label, index) => <button key={label} type="button" role="radio" aria-checked={radio === index} disabled={index === 2} onClick={() => setRadio(index)} className={cn(line, index === 2 && "!text-[#8592ad]")}><span className={cn("grid size-[23px] place-items-center rounded-full border-[1.500px]", index === 2 ? "border-[#dbe2ee]" : radio === index ? "border-primary" : "border-[#8e9bb5]")}>{index === 2 || radio === index ? <span className={cn("size-[12px] rounded-full", index === 2 ? "bg-[#c8d1e2]" : "bg-primary")} /> : null}</span>{label}</button>)}</div>
        <div className="space-y-[14px]">{["Yoqilgan", "O'chirilgan"].map((label, index) => <button key={label} type="button" role="switch" aria-checked={power[index]} onClick={() => setPower(power.map((value, at) => (at === index ? !value : value)))} className={line}><span className={cn("relative h-[27px] w-[50px] rounded-full transition-colors", power[index] ? "bg-primary" : "bg-[#c8d1e2]")}><span className={cn("absolute left-[2.500px] top-[2.500px] size-[22px] rounded-full bg-white transition-transform", power[index] && "translate-x-[23px]")} /></span>{label}</button>)}</div>
      </div>
      <div className={cn(box, "mx-[70px] mt-[18px] flex h-[44px] p-[3px] text-[16.500px] font-medium tracking-[-0.03em]")}>{["Sotuvlar", "Buyurtmalar", "Mijozlar"].map((label) => <button key={label} type="button" onClick={() => setTab(label)} className={cn("flex-1 rounded-[10px]", tab === label ? "bg-primary text-white" : "text-ink")}>{label}</button>)}</div>
      <div className="mt-[17px] flex min-h-[38px] gap-[13px] pl-[40px] text-[16.500px] font-medium tracking-[-0.03em]"><button type="button" onClick={() => setChips(["Yangi", "Aksiya", "Omborda"])} className="rounded-full bg-primary px-[18px] text-white">Barchasi</button>{chips.map((label) => <button key={label} type="button" onClick={() => setChips(chips.filter((chip) => chip !== label))} className={cn(box, "!rounded-full flex items-center gap-[11px] px-[18px] text-ink")}>{label}<X className="size-[18px]" /></button>)}</div>
      <div className="mt-[11px] flex items-end justify-between px-[24px] text-[16.500px] tracking-[-0.03em] text-ink"><label className="w-[335px]"><span className="font-medium">Slider (oraliq)</span><input type="range" min={0} max={1000000} step={10000} value={price} onChange={(event) => setPrice(Number(event.target.value))} className="range-blue mt-[10px] block w-full" style={{ backgroundSize: `${price / 10000}% 100%` }} /></label><span className="whitespace-nowrap">0 – {spaced(price === 650000 ? 1000000 : price)} so&apos;m</span></div>
      <div className="mt-[19px] flex items-center justify-between pl-[24px] pr-[10px] text-[17px] font-medium text-ink">Stepper (son)<span className={cn(box, "flex h-[48px] w-[179px] items-center overflow-hidden text-[20px]")}><button type="button" aria-label="Kamaytirish" onClick={() => setCount(Math.max(0, count - 1))} className="grid h-full w-[47px] place-items-center bg-[#f5f8fe]"><Minus className="size-[19px]" /></button><span className="flex-1 text-center font-semibold">{count}</span><button type="button" aria-label="Ko'paytirish" onClick={() => setCount(count + 1)} className="grid h-full w-[47px] place-items-center bg-[#f5f8fe]"><Plus className="size-[19px]" /></button></span></div>
    </Card>
  );
}

function Overlays() {
  const { toast } = useApp();
  const row = "flex h-[35px] items-center gap-[14px] whitespace-nowrap rounded-[8px] px-[14px] text-[15.500px] tracking-[-0.035em]";
  const button = "flex h-[37px] flex-1 items-center justify-center rounded-[8px] text-[15.500px] font-medium tracking-[-0.035em]";
  return (
    <Card icon={<PanelTop className="mt-[2px] size-[32px]" />} title="Oynalar va xabarlar (Overlays)" sub="Modal, bottom sheet, drawer, tooltip, menu, toast va tasdiqlash oynalari">
      <div className="mt-[7px] flex gap-[25px] text-ink max-lg:w-[1500px] [&>div>h3]:flex [&>div>h3]:h-[36px] [&>div>h3]:items-center [&>div>h3]:justify-center [&>div>h3]:text-center [&>div>h3]:leading-[1]">
        <div className="w-[262px]"><Cap className="!justify-start pl-[26px]">Modal (dialog)</Cap><div className={cn(lift, "mt-[6px] h-[187px] px-[15px] pt-[16px]")}><b className="flex justify-between text-[18.500px] font-semibold tracking-[-0.04em]">Yangi mahsulot<X className="size-[21px]" /></b><span className="mt-[9px] block text-[15px] font-medium">Nomi</span><span className="mt-[5px] flex h-[36px] items-center rounded-[8px] border border-[#cfdaed] px-[16px] text-[15px]">Qora ko&apos;ylak</span><span className="mt-[23px] flex gap-[11px]"><span className={cn(button, "bg-[#f1f5fc]")}>Bekor</span><span className={cn(button, "bg-primary text-white")}>Saqlash</span></span></div></div>
        <div className="w-[182px]"><Cap>O&apos;ng panel (drawer)</Cap><div className={cn(lift, "mt-[4px] h-[197px] px-[5px] pt-[13px]")}><b className="mb-[7px] flex justify-between px-[12px] text-[17px] font-semibold tracking-[-0.04em]">Sozlamalar<X className="size-[18px]" /></b>{([["Umumiy", Settings], ["Dizayn", Palette], ["SEO", SearchCheck], ["Integratsiya", Puzzle]] as [string, LucideIcon][]).map(([label, Icon]) => <span key={label} className={cn(row, label === "Dizayn" && "bg-[#deeaff] font-medium text-primary")}><Icon className="size-[19px]" />{label}</span>)}</div></div>
        <div className="w-[188px]"><Cap>Pastdan oyna<br />(bottom sheet)</Cap><div className={cn(lift, "mt-[15px] h-[184px] px-[12px] pt-[10px]")}><span className="mx-auto block h-[4px] w-[34px] rounded-full bg-[#c6cfe0]" /><b className="mb-[4px] mt-[26px] block text-[17px] font-semibold tracking-[-0.04em]">Rasm manbasi</b><span className={cn(row, "border border-[#e6ecf8] !px-[9px]")}><Camera className="size-[19px]" />Kamera</span><span className={cn(row, "!px-[9px]")}><ImageIcon className="size-[19px]" />Galereya</span><span className={cn(button, "mt-[2px] bg-[#f1f5fc]")}>Bekor</span></div></div>
        <div className="w-[132px]"><Cap>Tooltip</Cap><div className="relative mt-[29px] rounded-[8px] bg-[#36415f] px-[10px] py-[10px] text-[13px] leading-[1.25] tracking-[-0.03em] text-white after:absolute after:left-1/2 after:top-full after:-ml-[9px] after:border-x-[9px] after:border-t-[9px] after:border-x-transparent after:border-t-[#36415f]">Bu bo&apos;lim sayt menyusida ko&apos;rinadi</div></div>
        <div className="w-[154px]"><Cap>Dropdown menu</Cap><span className={cn(lift, "ml-auto mr-[10px] grid size-[35px] place-items-center")}><Ellipsis className="size-[21px]" /></span><div className={cn(lift, "h-[158px] px-[7px] py-[7px]")}>{([["Tahrirlash", Pencil], ["Nusxa olish", Copy], ["Yashirish", EyeOff], ["O'chirish", Trash2]] as [string, LucideIcon][]).map(([label, Icon]) => <span key={label} className={cn(row, Icon === Trash2 && "text-danger")}><Icon className="size-[18px]" />{label}</span>)}</div></div>
        <div className="w-[229px]"><Cap>Toast xabarlari</Cap><div className="mt-[10px] space-y-[12px] text-[14.500px] font-medium tracking-[-0.06em]">{([["success", "Muvaffaqiyatli saqlandi", CircleCheck, "border-[#a9e6b8] bg-[#dcf8e3] text-[#12823a]"], ["error", "Xatolik yuz berdi", CircleX, "border-[#f7c3c7] bg-[#ffe3e5] text-[#c8141f]"], ["info", "Ma'lumot yangilandi", CircleAlert, "border-[#c3d8fd] bg-[#e1ecff] text-primary"]] as const).map(([kind, label, Icon, tone]) => <button key={kind} type="button" title="Jonli ko'rish" onClick={() => toast(kind, label)} className={cn("flex h-[49px] w-full items-center gap-[7px] whitespace-nowrap rounded-[9px] border px-[9px] text-left", tone)}><Icon className="size-[22px]" /><span className="flex-1">{label}</span><X className="size-[17px]" /></button>)}</div></div>
        <div className="w-[211px]"><Cap>Tasdiqlash oynasi</Cap><div className={cn(lift, "relative h-[195px] px-[10px] pt-[14px] text-center text-[14px] leading-[1.35] tracking-[-0.03em] text-body")}><X className="absolute right-[12px] top-[12px] size-[19px] text-ink" /><CircleAlert className="mx-auto size-[35px] text-[#f08a12]" strokeWidth={1.8} /><b className="mb-[6px] mt-[9px] block whitespace-nowrap text-[17px] font-semibold tracking-[-0.05em] text-ink">Haqiqatan o&apos;chirasizmi?</b>Bu amalni ortga qaytarib bo&apos;lmaydi.<span className="mt-[16px] flex gap-[8px]"><span className={cn(button, "border border-[#e3eaf6] text-ink")}>Bekor</span><span className={cn(button, "bg-[#cf1f2b] text-white")}>O&apos;chirish</span></span></div></div>
      </div>
    </Card>
  );
}

function Navigation() {
  const [tab, setTab] = useState("Kontent");
  const [step, setStep] = useState(1);
  const [page, setPage] = useState(1);
  const [phone, setPhone] = useState("Bosh");
  const side: [string, LucideIcon, string?][] = [["Bosh sahifa", House], ["Mahsulotlar", ShoppingBag], ["Buyurtmalar", Box, "12"], ["Mijozlar", UsersRound], ["Sozlamalar", Settings]];
  const logo = (size: number) => <Logo size={size} className="!gap-[8px] [&>span]:text-[18px]" />;
  return (
    <Card icon={<Layers className="mt-[1px] size-[33px]" />} title="Navigatsiya (Navigation)" sub="Asosiy navigatsiya komponentlari">
      <div className="-mt-[2px] flex text-ink max-lg:w-[1500px]">
        <div className="w-[362px] pt-[16px]"><Cap className="pl-[16px]">Yuqori panel (Header)</Cap><div className={cn(lift, "mt-[10px] flex h-[51px] w-[328px] items-center gap-[18px] px-[14px]")}><Menu className="size-[20px]" />{logo(24)}<Bell className="ml-auto size-[21px]" /><span className="grid size-[32px] place-items-center rounded-full bg-primary text-[15px] text-white">D</span></div></div>
        <div className="-mt-[2px] w-[128px]"><Cap className="-ml-[24px] text-center leading-[1.1]">Chap ikonka menyusi<br />(ikonka-only)</Cap><div className={cn(lift, "mt-[8px] flex h-[187px] w-[77px] flex-col items-center gap-[5px] pt-[8px]")}>{[House, ShoppingBag, LayoutGrid, User, Settings].map((Icon, index) => <span key={index} className={cn("grid h-[31px] w-[43px] place-items-center rounded-[8px]", index ? "" : "bg-primary text-white")}><Icon className="size-[19px]" /></span>)}</div></div>
        <div className="-mt-[2px] w-[272px]"><Cap className="pl-[14px] leading-[1.15]">Yozuvli yon menyu<br />(Sidebar)</Cap><div className={cn(lift, "mt-[7px] h-[189px] w-[232px] px-[9px] pt-[9px]")}><span className="block pl-[8px]">{logo(26)}</span><div className="mt-[7px]">{side.map(([label, Icon, badge], index) => <span key={label} className={cn("flex h-[29px] items-center gap-[16px] rounded-[7px] px-[14px] text-[15px] tracking-[-0.04em]", index ? "" : "bg-[#deeaff] font-medium text-primary")}><Icon className="size-[19px]" /><span className="flex-1">{label}</span>{badge ? <span className="rounded-full bg-primary px-[7px] text-[12px] leading-[18px] text-white">{badge}</span> : null}</span>)}</div></div></div>
        <div className="w-[400px]"><Cap className="pl-[6px]">Tablar</Cap><div className={cn(lift, "mt-[8px] flex h-[45px] w-[350px] p-[5px] text-[16px] font-medium tracking-[-0.035em]")}>{["Kontent", "Dizayn", "Sozlamalar"].map((label) => <button key={label} type="button" onClick={() => setTab(label)} className={cn("flex-1 rounded-[7px]", tab === label && "bg-primary text-white")}>{label}</button>)}</div><Cap className="mt-[17px] pl-[10px]">Telefon pastki tab menyusi</Cap><div className={cn(lift, "mt-[5px] flex h-[61px] w-[350px] items-center justify-around text-[14px] tracking-[-0.035em]")}>{([["Bosh", House], ["Katalog", Truck], ["", Plus], ["Savat", ShoppingCart], ["Profil", User]] as [string, LucideIcon][]).map(([label, Icon]) => label ? <button key={label} type="button" onClick={() => setPhone(label)} className={cn("flex w-[50px] flex-col items-center", phone === label && "font-medium text-primary")}><Icon className="size-[21px]" />{label}</button> : <span key="plus" className="grid size-[48px] place-items-center rounded-full bg-primary text-white"><Icon className="size-[25px]" /></span>)}</div></div>
        <div className="-mt-[2px] flex-1"><Cap>Qadamlar (Stepper)</Cap><div className="mt-[11px] flex justify-between whitespace-nowrap pl-[4px] text-[14.500px] tracking-[-0.04em]">{["Ma'lumotlar", "Dizayn", "Nashr"].map((label, index) => <button key={label} type="button" onClick={() => setStep(index)} className={cn("flex items-center gap-[10px]", step === index && "text-primary")}><span className={cn("grid size-[36px] place-items-center rounded-full text-[17px] font-medium", index <= step ? "bg-primary text-white" : "border-2 border-[#a9b5cc] text-ink")}>{index < step ? <Check className="size-[20px]" strokeWidth={2.6} /> : index + 1}</span>{label}</button>)}</div><Cap className="mt-[30px]">Sahifalash (Pagination)</Cap><div className="mt-[18px] flex items-center gap-[4px] text-[16px] font-medium [&>button]:grid [&>button]:size-[35px] [&>button]:place-items-center [&>button]:rounded-[8px] [&>button]:border [&>button]:border-[#e6ecf8]"><button type="button" aria-label="Oldingi" onClick={() => setPage(Math.max(1, page - 1))}><ChevronLeft className="size-[20px]" /></button>{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" onClick={() => setPage(value)} className={cn(page === value && "bg-primary text-white")}>{value}</button>)}<Ellipsis className="size-[18px]" /><button type="button" onClick={() => setPage(10)} className={cn(page === 10 && "bg-primary text-white")}>10</button><button type="button" aria-label="Keyingi" onClick={() => setPage(Math.min(10, page + 1))}><ChevronRight className="size-[20px]" /></button></div></div>
      </div>
    </Card>
  );
}

export default function UiKitPage() {
  const { toast } = useApp();
  const copy = (value: string) => navigator.clipboard.writeText(value).then(() => toast("success", `${value} nusxalandi`), () => toast("info", value));
  const swatch = ([name, value]: string[], tall: boolean) => <button key={name} type="button" title="Rang kodini nusxalash" onClick={() => copy(value)} className="text-left text-[15px] leading-[1.25] tracking-[-0.03em] text-body"><span className={cn("mb-[8px] block rounded-[9px] border border-black/5", tall ? "h-[52px]" : "h-[42px]")} style={{ background: value }} /><b className="block pl-[3px] font-medium text-ink">{name}</b><span className="pl-[3px]">{value}</span></button>;
  const spin = <LoaderCircle className="size-[21px] animate-spin" />;
  const cell = "flex h-[38px] items-center justify-center rounded-[8px] text-[16px] font-medium tracking-[-0.035em]";
  return (
    <div className="no-ui-zoom min-h-screen bg-[#f6f9ff]">
      <main className="kit-board mx-auto w-[1568px] px-[14px] pb-[16px] max-lg:w-full max-lg:px-[10px]">
        <header className="relative -mx-[14px] flex h-[102px] items-start gap-[32px] overflow-hidden px-[49px] pt-[14px] max-lg:mx-0 max-lg:h-auto max-lg:flex-wrap max-lg:gap-[10px] max-lg:px-[6px] max-lg:pb-[14px]">
          <svg viewBox="0 0 900 102" className="absolute right-0 top-0 h-full max-lg:hidden" aria-hidden><path d="M0 102C190 60 250 10 400 12s190 60 300 72 150-20 200-10V0H150z" fill="#e3edff" /><path d="M140 102c150-24 190-82 330-84s210 76 430 62v22z" fill="#cfe0ff" opacity="0.75" /></svg>
          <Link href="/" className="relative"><Logo size={57} className="!gap-[16px] [&>span]:text-[41px]" /></Link><span className="relative mt-[8px] h-[44px] border-l border-[#b9c6de] max-lg:hidden" /><span className="relative mt-[8px] text-[27px] tracking-[-0.03em] text-body">UI Kit / Dizayn tizimi</span>
          <span className="relative ml-auto mt-[13px] flex items-center gap-[14px] text-[16.500px] tracking-[-0.025em] text-body max-lg:ml-0 max-lg:mt-0 max-lg:flex-wrap max-lg:text-[14px]"><b className="rounded-full bg-primary px-[16px] font-medium leading-[30px] text-white">v1.0</b>Komponentlar · Ranglar · Tipografiya · Xulq-atvor</span>
        </header>

        <div className="grid gap-[15px] [&>div]:grid [&>div]:gap-[15px] [&>div]:max-lg:!grid-cols-1">
          <div className="grid-cols-[503px_543px_1fr]">
            <Card icon={<Palette className="mt-[2px] size-[33px]" />} title="Ranglar" sub="Brend ranglari va asosiy interfeys ranglari" className="pb-[10px]"><div className="mt-[22px] grid grid-cols-4 gap-x-[28px] gap-y-[12px]">{colors.map((item) => swatch(item, true))}</div><div className="mt-[13px] grid grid-cols-3 gap-[30px]">{signals.map((item) => swatch(item, false))}</div></Card>
            <Card icon={<b className="text-[31px] font-semibold leading-[1.2] tracking-[-0.06em]">Aa</b>} title="Tipografiya (Inter)" sub="Inter — zamonaviy, o'qilishi qulay shrift"><div className="mt-[17px]">{type.map(([name, size, text, style]) => <div key={name} className="grid min-h-[40px] grid-cols-[75px_86px_1fr] items-center border-t border-[#e6ecf8] py-[6px] text-[16px] text-ink"><span className={name[0] === "H" ? "text-[18px] font-semibold" : ""}>{name}</span><span className="text-body">{size} px</span><span className={cn("-mr-[16px]", style, name === "Izoh" && "whitespace-nowrap")}>{text}</span></div>)}</div></Card>
            <Card icon={<Tag className="mt-[1px] size-[34px]" />} title="Belgilar (Badge)" sub="Holatlar va statuslar uchun tayyor belgilar"><div className="mt-[24px] grid grid-cols-2 gap-[19px]">{badges.map(([label, Icon, tone]) => <span key={label} className={cn("flex h-[51px] items-center gap-[14px] whitespace-nowrap rounded-[10px] px-[20px] text-[19px] font-medium tracking-[-0.04em]", tone)}>{Icon ? <Icon className="size-[25px] shrink-0" strokeWidth={1.9} /> : <span className="size-[14px] rounded-full bg-current" />}{label}</span>)}</div></Card>
          </div>

          <div className="grid-cols-[916px_1fr]">
            <Card icon={<MousePointer2 className="mt-[1px] size-[33px]" />} title="Tugmalar (Button)" sub="Asosiy harakat tugmalari, holatlar va o'lchamlar">
              <div className="mt-[9px] flex gap-[19px] max-lg:w-[880px]">
                <div className="flex-1 text-[16px] tracking-[-0.035em] text-ink"><div className="grid h-[46px] grid-cols-[121px_101px_101px_101px_101px_1fr] items-center gap-x-[12px] text-center font-semibold"><span className="pl-[26px] text-left font-medium">Holat</span><span className="text-primary">Asosiy</span><span>Ikkinchi</span><span className="text-primary">Matnli</span><span className="text-danger">Xavfli</span><span>Ikonkali</span></div>{states.map(([name, a, b, c, d, e], index) => <div key={name} className="grid h-[59px] grid-cols-[121px_101px_101px_101px_101px_1fr] items-center gap-x-[12px] border-t border-[#e6ecf8]"><span className="pl-[26px] leading-[1.25]">{name}</span><button type="button" disabled={index === 3} className={cn(cell, a)}>{index === 4 ? spin : "Saqlash"}</button><button type="button" disabled={index === 3} className={cn(cell, b)}>{index === 4 ? spin : "Bekor"}</button><button type="button" disabled={index === 3} className={cn(cell, c)}>{index === 4 ? spin : "Batafsil"}</button><button type="button" disabled={index === 3} className={cn(cell, d)}>{index === 4 ? spin : "O'chirish"}</button><button type="button" aria-label="Qo'shish" disabled={index === 3} className={cn(cell, "mx-auto w-[47px]", e)}>{index === 4 ? spin : <Plus className="size-[21px]" />}</button></div>)}</div>
                <div className="-mb-[8px] -mr-[18px] w-[199px] rounded-[15px] border border-[#d6e2f7] bg-[#f7faff] text-[16px] font-medium tracking-[-0.03em] text-ink"><p className="rounded-t-[15px] bg-[#eef4ff] px-[25px] leading-[50px]">O&apos;lchamlar</p>{([["Katta (h: 48)", "h-[47px] w-[151px] bg-primary text-white"], ["O'rta (h: 40)", "h-[35px] w-[137px] bg-primary text-white"], ["Kichik (h: 32)", "h-[32px] w-[129px] border border-[#9fc2fd] bg-[#eaf2ff] text-primary"]] as const).map(([label, style]) => <div key={label} className="border-t border-[#e6ecf8] px-[25px] pb-[14px] pt-[11px]">{label}<span className={cn("mx-auto mt-[12px] flex items-center justify-center gap-[12px] rounded-[9px]", style)}><Plus className="size-[20px]" />Qo&apos;shish</span></div>)}</div>
              </div>
            </Card>
            <Controls />
          </div>

          <div className="grid-cols-[939px_1fr]">
            <Card icon={<Pencil className="mt-[1px] size-[32px]" />} title="Maydonlar (Inputlar)" sub="Ma'lumot kiritish maydonlari va ularning holatlari">
              <div className="mt-[6px] text-[16px] tracking-[-0.035em] text-ink max-lg:w-[890px]">
                <div className="grid h-[39px] grid-cols-[122px_168px_168px_180px_168px] items-center gap-x-[23px] border-t border-[#e6ecf8] font-medium">{["Maydon turi", "Oddiy", "Fokus", "Xato", "O'chirilgan"].map((label, index) => <span key={label} className={index ? "" : "pl-[10px]"}>{label}</span>)}</div>
                {fields.map(([name, value, wrong, error, Before, After]) => {
                  const area = name === "Textarea"; const before = Before ? <Before className="size-[20px] shrink-0" /> : null; const after = After ? <After className="ml-auto size-[20px] shrink-0" /> : null;
                  const frame = cn("flex w-full gap-[9px] rounded-[8px] border px-[13px] text-[15.500px]", area ? "h-[60px] pt-[9px]" : "h-[37px] items-center");
                  const entry = area ? <textarea aria-label={name} placeholder={value} className="size-full resize-none bg-transparent outline-none placeholder:text-body" /> : <input aria-label={name} defaultValue={After || Before ? "" : value} placeholder={value} className="w-full min-w-0 bg-transparent outline-none placeholder:text-body" />;
                  return <div key={name} className={cn("grid grid-cols-[122px_168px_168px_180px_168px] items-start gap-x-[23px] border-t border-[#e6ecf8] pt-[6px]", area ? "h-[75px]" : error ? "h-[60px]" : "h-[56px] !pt-[9px]")}><span className="pl-[11px] pt-[8px]">{name}</span><span className={cn(frame, "border-[#cfdaed] bg-white focus-within:border-primary focus-within:ring-1 focus-within:ring-primary")}>{before}{entry}{after}</span><span className={cn(frame, "border-primary bg-white ring-1 ring-primary")}>{before}{value}{after}</span><span><span className={cn(frame, "border-[#e5484d] bg-[#fff8f8]", area && "!h-[40px]", before && "text-[#c8141f]")}>{before}<span>{wrong.replace(/ kiriting| nom kiriting/, "")}<span className="text-[#c8141f]">{wrong.match(/ kiriting| nom kiriting/)?.[0]}</span></span>{after}</span>{error ? <span className="mt-[1px] flex items-center gap-[4px] whitespace-nowrap pl-[4px] text-[13px] leading-[1.2] text-[#c8141f]"><CircleAlert className="size-[13px]" />{error}</span> : null}</span><span className={cn(frame, "border-[#dbe2ee] bg-[#f5f8fd] text-[#7a87a3]")}>{before}{value}{after}</span></div>;
                })}
              </div>
            </Card>
            <Card icon={<Layers className="mt-[1px] size-[33px]" />} title="Kartalar (Card)" sub="Turli ma'lumotlarni ko'rsatish uchun kartalar">
              <div className="mt-[10px] px-[10px] text-ink">
                <div className="flex gap-[23px]"><div className="w-[256px]"><Cap className="pl-[7px] pt-[3px]">Statistika kartasi</Cap><div className="relative mt-[5px] h-[132px] rounded-[13px] border border-[#cfdff9] bg-[linear-gradient(135deg,#f8fbff,#e2edff)] px-[20px] pt-[15px] text-[15.500px] tracking-[-0.03em]">Jami buyurtmalar<b className="block text-[33px] font-bold leading-[1.35]">124</b><span className="inline-flex items-center gap-[5px] rounded-full bg-[#cdf6d6] px-[10px] font-medium leading-[27px] text-[#12823a]"><ArrowUp className="size-[16px]" strokeWidth={2.4} />+12%</span><span className="absolute right-[18px] top-[16px] grid size-[52px] place-items-center rounded-[12px] bg-[#d9e7ff] text-primary"><ShoppingCart className="size-[31px]" strokeWidth={1.8} /></span></div></div>
                  <div className="flex-1"><Cap className="pl-[7px]">Mahsulot kartasi</Cap><div className={cn(lift, "relative mt-[6px] h-[170px] overflow-hidden")}><span className="grid h-[103px] place-items-center bg-[#eaeef5]"><img src="/design/ph/k-dress.jpg" alt="Qora kechki ko'ylak" className="h-[103px]" /></span><span className="absolute right-[8px] top-[6px] grid size-[35px] place-items-center rounded-full bg-white"><Heart className="size-[22px]" /></span><p className="mt-[8px] px-[15px] text-[16px] font-medium leading-[1.6] tracking-[-0.035em]">Qora kechki ko&apos;ylak<b className="block text-[18px] font-semibold">350 000 so&apos;m</b></p></div></div></div>
                <Cap className="mt-[3px] pl-[8px]">Buyurtma kartasi</Cap><Link href="/studio/buyurtmalar" className={cn(lift, "mt-[4px] flex h-[64px] items-center gap-[34px] px-[19px] text-[16.500px] tracking-[-0.035em]")}><span className="grid size-[53px] place-items-center rounded-[11px] bg-[#e4eeff] text-primary"><ShoppingBag className="size-[32px]" /></span><span className="flex-1 leading-[1.4]"><b className="block font-semibold">#B-00456</b>12-dek, 14:20</span><span className="text-right leading-[1.5]"><span className="inline-block rounded-full bg-[#cdf6d6] px-[10px] text-[14.500px] font-medium leading-[21px] text-[#12823a]">+ Yakunlangan</span><b className="block font-semibold">350 000 so&apos;m</b></span><ChevronRight className="-ml-[10px] size-[22px]" /></Link>
                <Cap className="mt-[15px] pl-[9px]">Bo&apos;lim qatori (drag + ko&apos;z)</Cap><Link href="/studio" className={cn(lift, "mt-[4px] flex h-[54px] items-center gap-[19px] px-[13px] text-[18px] font-medium tracking-[-0.035em]")}><GripVertical className="size-[22px]" /><span className="grid size-[43px] place-items-center rounded-[10px] bg-[#e4eeff] text-primary"><ImageIcon className="size-[25px]" /></span><span className="flex-1">Aksiya banneri</span><Eye className="size-[28px]" /><EllipsisVertical className="size-[23px]" strokeWidth={2.6} /></Link>
              </div>
            </Card>
          </div>

          <Overlays />
          <Navigation />

          <div className="grid-cols-[669px_264px_235px_1fr]">
            <Card icon={<Box className="mt-[1px] size-[34px]" />} title="Ikonkalar (Lucide, 24 ta asosiy)" sub="Eng ko'p ishlatiladigan 24 ta belgi (24×24)" className="!pt-[2px]"><div className="mt-[8px] grid grid-cols-8 gap-y-[6px]">{icons.map(([label, Icon]) => <button key={label} type="button" onClick={() => copy(label)} className="flex flex-col items-center gap-[2px] whitespace-nowrap text-[12.500px] leading-[1.6] tracking-[-0.04em] text-ink"><Icon className="size-[28px]" strokeWidth={1.8} />{label}</button>)}</div></Card>
            <Card title="Oraliqlar (Spacing)" className="[&_h2]:text-[19px]"><div className="-mx-[10px] mt-[45px] flex items-end justify-between text-[14px] tracking-[-0.06em] text-ink">{[4, 8, 12, 16, 24, 32].map((size) => <span key={size} className="flex flex-col items-center gap-[17px] whitespace-nowrap"><span className="rounded-[5px] bg-[linear-gradient(135deg,#a9c8fd,#cfe0ff)]" style={{ width: 9 + size * 1.15, height: 9 + size * 1.15 }} />{size} px</span>)}</div></Card>
            <Card title="Burchaklar (Radius)" className="[&_h2]:text-[19px]"><div className="-mx-[6px] mt-[45px] flex items-end justify-between text-[14.500px] tracking-[-0.04em] text-ink">{[[8, 31], [10, 33], [12, 38], [20, 47]].map(([radius, size]) => <span key={radius} className="flex flex-col items-center gap-[17px] whitespace-nowrap"><span className="bg-[linear-gradient(135deg,#a9c8fd,#cfe0ff)]" style={{ width: size, height: size, borderRadius: radius }} />{radius} px</span>)}</div></Card>
            <Card title="Soyalar (Shadows)" className="[&_h2]:text-[19px]"><div className="-mx-[12px] mt-[29px] flex justify-between text-center text-[12.500px] leading-[1.35] tracking-[-0.05em] text-body">{[["Kichik", "0 1px 3px", "0.07"], ["O'rta", "0 6px 20px", "0.08"], ["Katta", "0 18px 44px", "0.14"]].map(([name, size, alpha], index) => <span key={name} className="w-[33%]"><span className="mx-auto mb-[17px] block h-[54px] rounded-[9px] bg-white" style={{ width: 64 + index * 7, boxShadow: `${size} rgba(22,45,106,${alpha}), 0 0 0 1px #eef2fa` }} /><b className="block text-[14px] font-medium text-ink">{name}</b>({size}<br />{alpha})</span>)}</div></Card>
          </div>
        </div>
      </main>
    </div>
  );
}
