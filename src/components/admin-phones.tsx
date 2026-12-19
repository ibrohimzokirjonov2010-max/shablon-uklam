"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUp, Bell, BookOpenText, Building2, CalendarDays, Check, ChevronDown, ChevronRight, ChevronsUp, ChevronUp, CirclePause, CircleCheck, CircleUserRound, Clock, Coffee, Copy, Cpu, CreditCard, Crosshair, Crown, Database, ExternalLink, EyeOff, Eye, FileText, Funnel, Gauge, Headphones, House, Layers, Leaf, Link as LinkIcon, LockKeyhole, Mail, MessageSquareMore, Mic, Monitor, Activity, Ellipsis, EllipsisVertical, Paperclip, Phone, Plus, RefreshCw, RotateCcw, ScanFace, Search, Send, Settings, TrendingUp, TriangleAlert, UsersRound, X, Zap, User } from "lucide-react";
import { HomeBar, OkDot, Toggle, ph, type IconType } from "./phone-kit";
import { FadeHome } from "./phones-shop";
import { DesignBoard, FullPhone, PhoneFrame, StatusBar } from "./device";
import { Logo } from "./logo";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ kit */

const navy = "bg-[linear-gradient(180deg,#061433,#04102b)]";
const box = "rounded-[13px] border border-[#e6ecf6] bg-white";
const tones = {
  green: "bg-[#dff7e3] text-[#0c7a34]", red: "bg-[#ffe0e2] text-[#c8141f]", amber: "bg-[#ffefcd] text-[#9a5200]", blue: "bg-[#dfebff] text-[#0a3fc4]", violet: "bg-[#efe4ff] text-[#5f22c9]", gray: "bg-[#e9edf5] text-[#36415f]",
};
type Tone = keyof typeof tones;

function Mini({ tone = "green", icon: Icon, children, className }: { tone?: Tone; icon?: IconType; children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex h-[23px] items-center gap-[5px] whitespace-nowrap rounded-[8px] px-[8px] text-[12.500px] font-medium tracking-[-0.03em]", tones[tone], className)}>{Icon ? <Icon className="size-[14px]" strokeWidth={2.3} /> : null}{children}</span>;
}

const brands: Record<string, [string, ReactNode]> = {
  ModaUZ: ["linear-gradient(160deg,#23272f,#0b0d12)", <b key="m">M</b>],
  "Nafis Parfum": ["linear-gradient(160deg,#ff86c8,#f057ac)", <svg key="p" viewBox="0 0 24 24" className="size-[68%]" fill="none" stroke="currentColor" strokeWidth="1.6">{[0, 72, 144, 216, 288].map((turn) => <ellipse key={turn} cx="12" cy="6.2" rx="3" ry="4" transform={`rotate(${turn} 12 12)`} />)}<circle cx="12" cy="12" r="1.8" /></svg>],
  ArtDent: ["linear-gradient(160deg,#2bb3c6,#158ba3)", <svg key="a" viewBox="0 0 24 24" className="size-[66%]" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinejoin="round"><path d="M12 5.500c-2-1.600-4-2.300-5.700-1.700C4 4.600 3.400 7 3.900 9.600c.4 2.200 1.300 3.200 1.600 5.400.3 2.300.6 5.500 2.200 5.500 2 0 1.700-5.500 4.300-5.500s2.300 5.500 4.300 5.500c1.600 0 1.900-3.200 2.200-5.500.3-2.200 1.200-3.200 1.600-5.400.5-2.600-.1-5-2.400-5.800-1.700-.6-3.700.1-5.700 1.700z" /></svg>],
  CoffeeLab: ["linear-gradient(160deg,#7a4a2a,#573117)", <Coffee key="c" className="size-[64%]" strokeWidth={1.7} />],
  EcoMarket: ["linear-gradient(160deg,#25b02b,#0f8f1d)", <Leaf key="e" className="size-[62%]" strokeWidth={1.7} />],
};
const Brand = ({ name, size = 48 }: { name: string; size?: number }) => <span className="grid shrink-0 place-items-center text-white" style={{ width: size, height: size, borderRadius: size * 0.2, background: brands[name][0], fontSize: size * 0.56 }}>{brands[name][1]}</span>;

const tabs: [string, string, IconType][] = [["umumiy", "Umumiy", House], ["mijozlar", "Mijozlar", UsersRound], ["tolovlar", "To‘lovlar", CreditCard], ["murojaatlar", "Murojaatlar", MessageSquareMore], ["yana", "Yana", Ellipsis]];
const at = (page: string, phone = 1) => `/admin/m/${page}?phone=${phone}`;

function Screen({ tab, title, back, dim, children, head }: { tab?: string; title?: string; back?: string; dim?: boolean; children: ReactNode; head?: ReactNode }) {
  const { toast } = useApp();
  return (
    <div className={cn("phone relative flex h-full flex-col overflow-hidden", navy)}>
      <StatusBar light time="9:41" />
      {head ?? <div className="phone-top flex h-[49px] shrink-0 items-center px-[15px] text-white">
        {back ? <><Link href={back} aria-label="Orqaga" className="-ml-[3px] grid size-[34px] place-items-center"><ArrowLeft className="size-[23px]" strokeWidth={2.1} /></Link><b className="ml-[8px] text-[20px] font-semibold tracking-[-0.04em]">{title}</b><Link href={at("mijozlar", 3)} aria-label="Amallar" className="ml-auto grid size-[34px] place-items-center"><EllipsisVertical className="size-[23px]" strokeWidth={2.4} /></Link></> : <><Logo size={31} wordmark={false} /><b className="ml-[7px] text-[18px] font-semibold tracking-[-0.05em]">Sayt Studio</b><span className="ml-[9px] flex h-[28px] items-center gap-[6px] rounded-[8px] border border-[#a3323f] bg-[#4b1325] px-[9px] text-[13.500px] font-medium tracking-[-0.03em] text-[#ffc9ce]"><Crown className="size-[16px] text-[#ff7f86]" strokeWidth={2} />Super-admin</span><Link href={at("umumiy", 4)} aria-label="Bildirishnomalar" className="relative ml-auto"><Bell className="size-[24px]" strokeWidth={1.9} /><span className="absolute -right-[4px] -top-[4px] size-[11px] rounded-full bg-[#f5252f]" /></Link><button type="button" aria-label="Profil" onClick={() => toast("info", "admin@saytstudio.uz")} className="ml-[18px] grid size-[31px] place-items-center rounded-full border-[1.500px] border-white bg-white/15"><CircleUserRound className="size-[21px]" strokeWidth={1.7} /></button></>}
      </div>}
      <main className="flex min-h-0 flex-1 flex-col rounded-t-[17px] bg-[#fbfcff] text-[#0b1233]"><div className="scroll flex min-h-0 flex-1 flex-col">{children}</div>
        {tab ? <nav className="flex h-[103px] shrink-0 justify-between border-t border-[#e8eef8] bg-white px-[12px] pt-[7px]">{tabs.map(([id, label, Icon]) => <Link key={id} href={id === "umumiy" ? at(id, 3) : at(id)} aria-current={id === tab ? "page" : undefined} className={cn("flex h-[53px] flex-col items-center justify-center gap-[5px] rounded-[10px] text-[12.800px] font-medium tracking-[-0.045em]", id === "murojaatlar" ? "w-[79px]" : "w-[66px]", id === tab ? "bg-primary text-white" : "text-[#0b1233]")}><Icon className="size-[23px]" strokeWidth={1.9} />{label}</Link>)}</nav> : null}
      </main>
      {dim ? null : <HomeBar />}
    </div>
  );
}

function Head({ icon: Icon, title, sub, right }: { icon: IconType; title: string; sub: string; right?: ReactNode }) {
  return <div className="flex shrink-0 items-start gap-[9px] px-[13px] pt-[14px]"><Icon className="mt-[1px] size-[31px] shrink-0 text-[#0a5cf0]" strokeWidth={2} /><span className="min-w-0 flex-1"><h1 className="text-[23px] font-bold leading-[1.15] tracking-[-0.05em]">{title}</h1><p className="mt-[3px] whitespace-nowrap text-[12px] tracking-[-0.05em] text-[#46506c]">{sub}</p></span>{right}</div>;
}
const Add = ({ children, href }: { children: ReactNode; href: string }) => <Link href={href} className="mt-[3px] flex h-[38px] shrink-0 items-center gap-[4px] whitespace-nowrap rounded-[10px] bg-primary px-[9px] text-[13.500px] font-medium tracking-[-0.045em] text-white"><Plus className="size-[16px]" strokeWidth={2.2} />{children}</Link>;
function SearchRow({ value, set, hint, filter }: { value: string; set: (value: string) => void; hint: string; filter?: () => void }) {
  const { toast } = useApp();
  return <div className="mt-[18px] flex shrink-0 gap-[10px] px-[14px]"><label className={cn(box, "flex h-[40px] flex-1 items-center gap-[10px] !rounded-[10px] !border-[#d7e0ef] px-[11px]")}><Search className="size-[20px]" strokeWidth={2} /><input type="search" value={value} onChange={(event) => set(event.target.value)} placeholder={hint} className="min-w-0 flex-1 bg-transparent text-[14.500px] tracking-[-0.03em] outline-none placeholder:text-[#46506c]" /></label><button type="button" aria-label="Filtr" onClick={filter ?? (() => toast("info", "Saralash: yangilari birinchi"))} className={cn(box, "grid h-[40px] w-[43px] place-items-center !rounded-[10px] !border-[#d7e0ef]")}><Funnel className="size-[20px]" strokeWidth={1.9} /></button></div>;
}
function Chips({ items, value, set, wrap, className }: { items: [string, string][]; value: string; set: (id: string) => void; wrap?: boolean; className?: string }) {
  return <div className={cn("scroll mt-[16px] flex shrink-0 gap-[10px] px-[14px] pb-[2px]", wrap ? "flex-wrap" : "overflow-x-auto", className)}>{items.map(([label, count]) => <button key={label} type="button" aria-pressed={value === label} onClick={() => set(label)} className={cn("flex h-[32px] shrink-0 items-center gap-[8px] whitespace-nowrap rounded-[9px] border px-[11px] text-[14px] font-medium tracking-[-0.035em]", value === label ? "border-transparent bg-primary text-white" : "border-[#e0e8f5] bg-white")}>{label}<span className={cn("rounded-full px-[7px] text-[13px] leading-[20px]", value === label ? "bg-white text-[#0a3fc4]" : "bg-[#e6ecf8]")}>{count}</span></button>)}</div>;
}
const Next = ({ className }: { className?: string }) => <ChevronRight className={cn("size-[20px] shrink-0", className)} strokeWidth={2.1} />;
const None = () => <p className="py-[50px] text-center text-[15px] text-[#5d6a89]">Hech narsa topilmadi</p>;
const has = (text: string, ...fields: string[]) => fields.join(" ").toLowerCase().includes(text.trim().toLowerCase());
const solid = "flex items-center justify-center gap-[10px] rounded-[10px] font-medium tracking-[-0.03em]";

/* ------------------------------------------------------------ 101 umumiy */

const loginHead = <div className="phone-top flex h-[168px] shrink-0 flex-col items-center pt-[26px] text-white"><span className="flex items-center gap-[10px] text-[27px] font-semibold tracking-[-0.05em]"><Logo size={42} wordmark={false} />Sayt Studio</span><span className="mt-[9px] flex h-[36px] items-center gap-[9px] rounded-[9px] border border-[#c03c48] bg-[#5a1426] px-[14px] text-[16.500px] font-medium tracking-[-0.03em] text-[#ffd0d4]"><Crown className="size-[21px] text-[#ff8a90]" />Super-admin</span><span className="mt-[12px] text-[15.500px] tracking-[-0.02em]">Platforma boshqaruvi</span></div>;
function LoginSteps({ step }: { step: 1 | 2 }) {
  return <div className="mx-auto mt-[27px] flex items-center gap-[10px] text-[14px] font-medium tracking-[-0.03em] text-[#0a5cf0]"><OkDot size={28} tone="#0a63ff" />Kirish<span className="h-px w-[62px] bg-[#c3cfe4]" /><span className={cn("grid size-[28px] place-items-center rounded-full text-[15px]", step === 2 ? "bg-[#0a63ff] text-white" : "border border-[#aab5cb] text-[#0b1233]")}>2</span><span className={step === 2 ? "" : "text-[#0b1233]"}>Kod (2FA)</span></div>;
}
const Or = () => <div className="mt-[25px] flex items-center justify-center gap-[14px] text-[15.500px] text-[#46506c]"><span className="h-px w-[106px] bg-[#dbe3f0]" />Yoki<span className="h-px w-[106px] bg-[#dbe3f0]" /></div>;
function FaceId() {
  const { toast } = useApp();
  return <button type="button" onClick={() => toast("info", "Face ID telefon ilovasida ishlaydi")} className={cn(solid, box, "mt-[21px] h-[57px] w-full !gap-[16px] bg-[#f8faff] text-[18px]")}><ScanFace className="size-[36px] text-[#0a5cf0]" strokeWidth={1.7} />Face ID bilan kirish</button>;
}

function Sign() {
  const router = useRouter();
  const { toast } = useApp();
  const [mail, setMail] = useState("admin@saytstudio.uz");
  const [pass, setPass] = useState("namuna123");
  const [show, setShow] = useState(false);
  const row = "mt-[15px] flex h-[53px] items-center gap-[17px] rounded-[12px] border border-[#cfd9ea] bg-white px-[16px]";
  return (
    <Screen head={loginHead}>
      <form className="flex flex-1 flex-col px-[27px]" onSubmit={(event) => { event.preventDefault(); if (!mail.includes("@") || pass.length < 6) return toast("error", "Email yoki parol noto‘g‘ri"); router.push(at("umumiy", 2)); }}>
        <LoginSteps step={1} />
        <h1 className="mt-[27px] text-center text-[29px] font-bold tracking-[-0.05em]">Tizimga kirish</h1>
        <p className="mb-[8px] mt-[1px] text-center text-[16px] tracking-[-0.02em] text-[#46506c]">Super-admin paneliga kirish</p>
        <label className={row}><Mail className="size-[23px]" strokeWidth={1.8} /><input type="email" value={mail} aria-label="Email" onChange={(event) => setMail(event.target.value)} className="min-w-0 flex-1 bg-transparent text-[17px] tracking-[-0.03em] outline-none" /></label>
        <label className={row}><LockKeyhole className="size-[23px]" strokeWidth={1.8} /><input type={show ? "text" : "password"} value={pass} aria-label="Parol" onChange={(event) => setPass(event.target.value)} className={cn("min-w-0 flex-1 bg-transparent outline-none", show ? "text-[17px]" : "text-[23px] tracking-[0.06em]")} /><button type="button" aria-label="Parolni ko‘rsatish" onClick={() => setShow(!show)}>{show ? <Eye className="size-[25px]" strokeWidth={1.8} /> : <EyeOff className="size-[25px]" strokeWidth={1.8} />}</button></label>
        <button type="submit" className={cn(solid, "mt-[26px] h-[57px] bg-primary text-[19px] text-white")}>Davom etish<ChevronRight className="size-[22px]" strokeWidth={2.1} /></button>
        <Or /><FaceId />
        <button type="button" onClick={() => toast("info", "Parolni tiklash havolasi emailga yuboriladi")} className="mx-auto mt-[32px] text-[16.500px] tracking-[-0.03em] text-[#0a52d6]">Parolni unutdingizmi?</button>
      </form>
    </Screen>
  );
}

function Code() {
  const router = useRouter();
  const { toast } = useApp();
  const [code, setCode] = useState("472916");
  return (
    <Screen head={loginHead}>
      <form className="flex flex-1 flex-col px-[23px]" onSubmit={(event) => { event.preventDefault(); if (code.length !== 6) return toast("error", "6 xonali kodni kiriting"); router.push(at("umumiy", 3)); }}>
        <LoginSteps step={2} />
        <h1 className="mt-[25px] text-center text-[28px] font-bold tracking-[-0.05em]">Tasdiqlash kodi</h1>
        <p className="mt-[1px] text-center text-[16px] leading-[1.4] tracking-[-0.02em] text-[#46506c]">Email manzilingizga yuborilgan<br />6 xonali kodni kiriting</p>
        <label className="relative mt-[26px] flex justify-between"><input value={code} inputMode="numeric" autoComplete="one-time-code" aria-label="6 xonali kod" onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} className="absolute inset-0 z-10 size-full opacity-0" />{Array.from({ length: 6 }, (_, index) => <span key={index} className={cn("grid h-[55px] w-[48px] place-items-center rounded-[11px] border-[1.500px] bg-white text-[24px] font-semibold", index === Math.min(code.length, 5) ? "border-[#1769ff]" : "border-[#b9cff5]")}>{code[index] ?? ""}</span>)}</label>
        <p className="mt-[22px] text-center text-[15.500px] tracking-[-0.02em] text-[#46506c]">Kodni <b className="text-[#0a52d6]">02:55</b> ichida kiriting</p>
        <button type="submit" className={cn(solid, "mt-[44px] h-[51px] bg-primary text-[18px] text-white")}><Check className="size-[23px]" />Kirish</button>
        <Or /><FaceId />
        <button type="button" onClick={() => toast("success", "Kod qayta yuborildi")} className="mx-auto mt-[27px] text-[16.500px] tracking-[-0.03em] text-[#0a52d6]">Kodni qayta yuborish</button>
      </form>
    </Screen>
  );
}

const points = [50, 53, 56, 58, 62, 63, 67, 70, 72.5, 77];

function Overview() {
  const [span, setSpan] = useState(0);
  const spans = ["Oxirgi 30 kun", "Oxirgi 7 kun", "Oxirgi 90 kun"];
  const stats: [string, string, string, Tone, IconType, Tone][] = [["Faol mijozlar", "1 248", "+6.8%", "green", UsersRound, "green"], ["Bu oy tushum", "72 400 000 so‘m", "+18.6%", "blue", Database, "green"], ["Yangi (7 kun)", "38", "+26.7%", "blue", UsersRound, "green"], ["To‘lamagan", "14", "+7 ta", "red", MessageSquareMore, "red"]];
  const skin = { green: "bg-[#e6f9e9] border-[#d2f0d8] text-[#12a53b]", blue: "bg-[#eaf2ff] border-[#d9e6fb] text-[#0a5cf0]", red: "bg-[#ffe9ea] border-[#fbd5d8] text-[#e8232f]" } as Record<string, string>;
  const line = points.map((value, index) => [38 + index * 32.6, 108 - (value - 40) * 2.25]);
  const todo: [string, IconType, Tone, string][] = [["3 ta sinov muddati ertaga tugaydi", CalendarDays, "amber", at("tolovlar", 3)], ["2 ta SSL xatosi", TriangleAlert, "red", at("yana", 1)], ["6 ta yangi murojaat", MessageSquareMore, "blue", at("murojaatlar", 1)]];
  return (
    <Screen tab="umumiy">
      <div className="flex shrink-0 items-center justify-between px-[15px] pt-[13px]"><h1 className="pl-[9px] text-[25px] font-bold tracking-[-0.05em]">Umumiy</h1><button type="button" onClick={() => setSpan((span + 1) % 3)} className={cn(box, "flex h-[31px] items-center gap-[7px] !rounded-[9px] px-[9px] text-[13.800px] tracking-[-0.035em]")}><CalendarDays className="size-[17px]" strokeWidth={1.9} />{spans[span]}<ChevronDown className="size-[17px]" /></button></div>
      <div className="mt-[14px] grid shrink-0 grid-cols-2 gap-[8px] px-[13px]">{stats.map(([label, value, change, tone, Icon, state]) => <Link key={label} href={tone === "red" ? at("tolovlar", 3) : at(label.includes("tushum") ? "tolovlar" : "mijozlar")} className={cn("flex h-[90px] gap-[10px] rounded-[13px] border px-[12px] pt-[10px]", skin[tone])}><Icon className="mt-[4px] size-[28px] shrink-0" strokeWidth={1.9} /><span className="min-w-0 text-[#0b1233]"><span className="block text-[13.800px] tracking-[-0.035em]">{label}</span><b className="block whitespace-nowrap leading-[1.25] tracking-[-0.055em]" style={{ fontSize: value.length > 8 ? 16.2 : 23 }}>{value}</b><Mini tone={state} icon={ArrowUp} className="mt-[2px]">{change}</Mini></span></Link>)}</div>
      <section className={cn(box, "mx-[13px] mt-[12px] h-[168px] shrink-0 px-[12px] pt-[11px]")}><b className="flex items-center gap-[10px] text-[15.500px] font-semibold tracking-[-0.04em]"><TrendingUp className="size-[23px] text-[#0a5cf0]" />MRR (oylik takroriy tushum)</b><svg viewBox="0 0 340 130" className="mt-[4px] w-full overflow-visible" role="img" aria-label="MRR o‘sishi: 72.4 mln so‘m"><defs><linearGradient id="mrr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb9ff" stopOpacity=".85" /><stop offset="1" stopColor="#c9deff" stopOpacity=".5" /></linearGradient></defs>{[80, 70, 60, 50, 40].map((value) => <g key={value}><text x="0" y={112 - (value - 40) * 2.25} fontSize="11.500" fill="#1d2745">{value}M</text><path d={`M38 ${108 - (value - 40) * 2.25}H332`} stroke="#e6ecf6" strokeDasharray="3 3" /></g>)}<path d={`M${line.map((point) => point.join(" ")).join("L")}V108H38z`} fill="url(#mrr)" /><polyline points={line.map((point) => point.join(",")).join(" ")} fill="none" stroke="#0a5cf0" strokeWidth="2" />{line.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.800" fill="#fff" stroke="#0a5cf0" strokeWidth="1.500" />)}{["1 Dek", "8 Dek", "15 Dek", "22 Dek", "29 Dek"].map((label, index) => <text key={label} x={24 + index * 66} y="126" fontSize="11.500" fill="#1d2745">{label}</text>)}<g><rect x="244" y="-20" width="80" height="39" rx="7" fill="#fff" stroke="#dbe4f4" /><text x="252" y="-4" fontSize="12.500" fontWeight="600" fill="#0b1233">72.4M so‘m</text><text x="258" y="13" fontSize="11.500" fontWeight="600" fill="#0c7a34">↑ +18.6%</text></g></svg></section>
      <b className="mt-[17px] flex shrink-0 items-center gap-[11px] px-[21px] text-[18px] font-semibold tracking-[-0.045em]"><Crosshair className="size-[24px] text-[#0a5cf0]" />Bugun e’tibor bering</b>
      <div className="mx-[21px] mt-[7px] shrink-0">{todo.map(([label, Icon, tone, href]) => <Link key={label} href={href} className="flex h-[39px] items-center border-b border-[#e8eef8] text-[15px] tracking-[-0.035em] last:border-0"><span className={cn("grid size-[29px] place-items-center rounded-[9px]", tones[tone])}><Icon className="size-[18px]" strokeWidth={2} /></span><span className="ml-[11px] flex-1">{label}</span><Next /></Link>)}</div>
    </Screen>
  );
}

const alerts: { title: string; time: string; text: string; kind: string; icon: IconType; look: string; dot: string; href: string }[] = [
  { title: "Yangi to‘lov: ModaUZ — Biznes tarif", time: "Bugun, 14:28", text: "6 oylik to‘lov qabul qilindi: 3 600 000 so‘m", kind: "To‘lovlar", icon: Database, look: "bg-[#e6f9e9] border-[#d2f0d8] text-[#12a53b]", dot: "#12a53b", href: at("tolovlar", 2) },
  { title: "To‘lov xatosi: Nafis Parfum", time: "Bugun, 13:56", text: "Click orqali to‘lov amalga oshmadi.\n(Timeout)", kind: "To‘lovlar", icon: TriangleAlert, look: "bg-[#ffe9ea] border-[#fbd5d8] text-[#e8232f]", dot: "#e8232f", href: at("tolovlar", 1) },
  { title: "Tizim: SMS sekin ishlamoqda", time: "Bugun, 13:20", text: "Xabar yuborishdagi kechikish: o‘rtacha\n8–12 soniya", kind: "Tizim", icon: Settings, look: "bg-[#fff5e0] border-[#fbe6bd] text-[#f08a12]", dot: "#f08a12", href: at("yana", 2) },
  { title: "Yangi murojaat #482", time: "Bugun, 12:37", text: "Mijoz: ArtDent\nMavzu: Domen ulash (yangi sayt)", kind: "Murojaatlar", icon: MessageSquareMore, look: "bg-[#e9f2ff] border-[#d5e4fb] text-[#0a5cf0]", dot: "#0a5cf0", href: at("murojaatlar", 2) },
];

function Alerts() {
  const [kind, setKind] = useState("Barchasi");
  const [read, setRead] = useState<string[]>([]);
  return (
    <Screen tab="umumiy_">
      <div className="flex shrink-0 items-center gap-[10px] px-[18px] pt-[15px]"><Link href={at("umumiy", 3)} aria-label="Orqaga"><ArrowLeft className="size-[22px]" strokeWidth={2.1} /></Link><h1 className="flex-1 text-[21px] font-bold tracking-[-0.05em]">Ogohlantirishlar</h1><button type="button" onClick={() => setRead(alerts.map((alert) => alert.title))} className="text-[14.500px] tracking-[-0.035em] text-[#0a52d6]">Barchasini o‘qish</button></div>
      <Chips items={[["Barchasi", "24"], ["To‘lovlar", "8"], ["Tizim", "4"], ["Murojaatlar", "12"]]} value={kind} set={setKind} className="!mt-[21px]" />
      <div className="mt-[14px] flex flex-col gap-[10px] px-[14px] pb-[14px]">{alerts.filter((alert) => kind === "Barchasi" || alert.kind === kind).map(({ title, time, text, icon: Icon, look, dot, href }) => <Link key={title} href={href} onClick={() => setRead([...read, title])} className={cn("relative flex shrink-0 gap-[17px] rounded-[14px] border px-[15px] pb-[13px] pt-[12px]", look)}><Icon className="mt-[5px] size-[32px] shrink-0" strokeWidth={1.8} /><span className="text-[#0b1233]"><b className="block whitespace-nowrap text-[15.500px] font-semibold tracking-[-0.045em]">{title}</b><span className="block text-[12.500px] leading-[1.7] text-[#46506c]">{time}</span><span className="mt-[4px] block whitespace-pre-line text-[14.200px] leading-[1.4] tracking-[-0.03em]">{text}</span></span>{read.includes(title) ? null : <span className="absolute right-[13px] top-[21px] size-[10px] rounded-full" style={{ background: dot }} />}</Link>)}</div>
    </Screen>
  );
}

/* ---------------------------------------------------------- 102 mijozlar */

const clients: [string, string, string, Tone, string, Tone, string][] = [
  ["ModaUZ", "Kiyim va aksessuarlar", "Biznes", "blue", "Faol", "green", "360 000 so‘m"], ["Nafis Parfum", "Parfyumeriya", "Pro", "violet", "Sinovda", "amber", "0 so‘m"], ["ArtDent", "Stomatologiya", "Biznes", "blue", "Faol", "green", "420 000 so‘m"], ["CoffeeLab", "Kafe va restoran", "Start", "blue", "To‘lamagan", "red", "99 000 so‘m"], ["EcoMarket", "Eko mahsulotlar", "Biznes", "blue", "Faol", "green", "180 000 so‘m"],
];

function Clients() {
  const [text, setText] = useState("");
  const [kind, setKind] = useState("Hammasi");
  const shown = clients.filter((row) => (kind === "Hammasi" || row[4] === kind) && has(text, row[0], row[1]));
  return (
    <Screen tab="mijozlar">
      <Head icon={UsersRound} title="Mijozlar" sub="Platforma mijozlari (firma va do‘konlar)" right={<Add href="/admin/mijozlar">Mijoz qo‘shish</Add>} />
      <SearchRow value={text} set={setText} hint="Mijoz nomi, telefon yoki domen..." />
      <Chips wrap items={[["Hammasi", "1 248"], ["Faol", "982"], ["Sinovda", "38"], ["Muddati o‘tgan", "14"], ["To‘lamagan", "27"]]} value={kind} set={setKind} />
      <div className="mt-[11px] flex flex-col gap-[7px] px-[12px] pb-[10px]">{shown.map(([name, what, plan, planTone, state, stateTone, mrr]) => <Link key={name} href={at("mijozlar", 2)} className={cn(box, "flex h-[81px] shrink-0 items-center gap-[15px] px-[11px]")}><Brand name={name} /><span className="min-w-0 flex-1"><b className="block text-[16.500px] font-semibold tracking-[-0.045em]">{name}</b><span className="block whitespace-nowrap text-[12.500px] leading-[1.35] tracking-[-0.025em] text-[#46506c]">{what}</span><span className="mt-[4px] flex gap-[10px]"><Mini tone={planTone} icon={Crown}>{plan}</Mini><Mini tone={stateTone}><span className="size-[8px] rounded-full bg-current" />{state}</Mini></span></span><span className="whitespace-nowrap text-right text-[12.500px] leading-[1.6] text-[#46506c]">MRR<b className="block text-[15px] tracking-[-0.045em] text-[#0b1233]">{mrr}</b></span><Next className="-ml-[6px]" /></Link>)}{shown.length ? null : <None />}</div>
    </Screen>
  );
}

const ghost = "flex h-[32px] items-center justify-center gap-[9px] rounded-[9px] border border-[#b9cff5] bg-white text-[14.500px] font-medium tracking-[-0.035em] text-[#0a52d6]";

function Client({ dim }: { dim?: boolean }) {
  const [renew, setRenew] = useState(true);
  const facts: [string, string, string, IconType, string][] = [["Tarif", "Biznes", "Oylik: 360 000 so‘m", Crown, "text-[#6b3be0]"], ["To‘langan jami", "5 760 000 so‘m", "(16 oy)", Database, "text-[#0a5cf0]"], ["Saytlar", "2 ta", "", CreditCard, "text-[#0a5cf0]"]];
  const rows: [string, string, IconType, string][] = [["Saytlar (2)", "modauz.uz, modauz-shop.uz", Monitor, at("yana", 1)], ["To‘lovlar (16)", "Jami: 5 760 000 so‘m", CreditCard, at("tolovlar", 2)], ["Murojaatlar (5)", "Oxirgisi: Bugun, 12:37", MessageSquareMore, at("murojaatlar", 2)]];
  return (
    <Screen back={at("mijozlar")} title="Mijoz profili" dim={dim}>
      <div className="flex shrink-0 gap-[17px] px-[18px] pt-[18px]"><Brand name="ModaUZ" size={75} /><span className="pt-[7px]"><span className="flex items-center gap-[11px]"><h1 className="text-[25px] font-bold tracking-[-0.05em]">ModaUZ</h1><Mini>Є Faol</Mini></span><span className="mt-[5px] block text-[15px] tracking-[-0.03em]">Kiyim va aksessuarlar</span></span></div>
      <div className="mt-[14px] grid shrink-0 grid-cols-[1fr_126px] gap-y-[6px] px-[18px] text-[15px] tracking-[-0.035em]"><span className="flex items-center gap-[14px]"><User className="size-[20px]" strokeWidth={1.9} />Egasi: Azizbek Raxmonov</span><a href="tel:+998901234567" className={ghost}><Phone className="size-[19px]" />Qo‘ng‘iroq</a><span className="flex items-center gap-[14px]"><Phone className="size-[20px]" strokeWidth={1.9} />+998 90 123 45 67</span><a href="https://t.me/+998901234567" target="_blank" rel="noreferrer" className={ghost}><Send className="size-[19px]" />Telegram</a></div>
      <div className="mt-[17px] flex h-[113px] shrink-0 bg-[#e8f0ff]">{facts.map(([label, value, sub, Icon, tone], index) => <span key={label} className={cn("flex flex-col items-center border-r border-[#d5e2f8] pt-[12px] text-[13px] leading-[1.45] tracking-[-0.03em] last:border-0", index === 1 ? "flex-[1.15]" : "flex-1")}><Icon className={cn("mb-[3px] size-[25px]", tone)} strokeWidth={1.8} />{label}<b className="flex items-center gap-[6px] whitespace-nowrap text-[16px] tracking-[-0.045em]">{value}{sub ? null : <ExternalLink className="size-[15px] text-[#0a5cf0]" />}</b><span className="whitespace-nowrap text-[12px] text-[#46506c]">{sub}</span></span>)}</div>
      <div className="mt-[15px] flex shrink-0 flex-col gap-[4px] px-[13px]">{rows.map(([label, text, Icon, href]) => <Link key={label} href={href} className={cn(box, "flex h-[60px] items-center gap-[16px] px-[14px] text-[13.500px] leading-[1.5] tracking-[-0.025em]")}><Icon className="size-[28px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="flex-1"><b className="block text-[16px] font-semibold tracking-[-0.04em]">{label}</b>{text}</span><Next /></Link>)}</div>
      <div className={cn(box, "mx-[13px] mt-[14px] shrink-0 px-[14px]")}><Link href={at("tolovlar", 3)} className="flex h-[64px] items-center gap-[16px] border-b border-[#e8eef8] text-[13.800px] leading-[1.5] tracking-[-0.025em]"><CalendarDays className="size-[28px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="flex-1"><b className="block text-[16px] font-semibold tracking-[-0.04em]">Obuna muddati</b>15 Yan 2027 gacha</span><Mini className="!h-[30px] !text-[13.500px]">Qolgan: 35 kun</Mini></Link><div className="flex h-[61px] items-center gap-[16px] text-[13.800px] leading-[1.5] tracking-[-0.03em]"><Bell className="size-[27px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="flex-1 whitespace-nowrap"><b className="block text-[16px] font-semibold tracking-[-0.04em]">Avto uzaytirish</b>{renew ? "Faol (kartadan avtomatik to‘lov)" : "O‘chirilgan"}</span><Toggle on={renew} onChange={setRenew} label="Avto uzaytirish" w={51} /></div></div>
    </Screen>
  );
}

function ClientActions() {
  const router = useRouter();
  const { toast } = useApp();
  const [block, setBlock] = useState(true);
  const [why, setWhy] = useState("To‘lov qilinmadi");
  const rows: [string, string, IconType, () => void][] = [["Support rejimida kirish", "Mijoz saytiga kirib, ko‘rish yoki tahrirlash", Headphones, () => router.push("/admin/support")], ["Muddatni uzaytirish", "Obuna muddatini qo‘shimcha uzaytirish", CalendarDays, () => toast("success", "Muddat 1 oyga uzaytirildi")], ["Tarifni o‘zgartirish", "Boshqa tarifga o‘tkazish (Start / Pro / Biznes)", Layers, () => router.push("/admin/tariflar")], ["Xabar yuborish", "Mijozga xabar (e-mail yoki Telegram)", Send, () => router.push(at("murojaatlar", 2))], ["Bloklash", "Mijoz akkauntini vaqtincha yoki butunlay bloklash", Gauge, () => setBlock(true)]];
  return (
    <div className="relative h-full"><Client dim /><span className="absolute inset-0 z-30 bg-[#060b18]/50" />
      <section className="phone absolute inset-x-0 bottom-0 top-[157px] z-40 flex flex-col rounded-t-[18px] bg-[#fbfcff]">
        <div className="flex shrink-0 items-center gap-[13px] px-[23px] pt-[15px] text-[21px] font-bold tracking-[-0.045em]"><Zap className="size-[26px] text-[#0a5cf0]" strokeWidth={1.9} />Amallar<Link href={at("mijozlar", 2)} aria-label="Yopish" className="ml-auto"><X className="size-[22px]" /></Link></div>
        <div className="mt-[11px] shrink-0 px-[15px]">{rows.map(([label, text, Icon, run], index) => <button key={label} type="button" onClick={run} className={cn("flex h-[56px] w-full items-center gap-[17px] border-b border-[#e8eef8] px-[15px] text-left text-[12.500px] leading-[1.45] tracking-[-0.035em]", index === 0 && "rounded-[12px] border-0 bg-[#deeaff]", index === 4 && "rounded-[12px] border-0 bg-[#ffe1e3]")}><Icon className={cn("size-[28px] shrink-0", index === 4 ? "text-[#e8232f]" : "text-[#0a5cf0]")} strokeWidth={1.8} /><span className="flex-1 whitespace-nowrap"><b className={cn("block text-[15.800px] font-semibold", index === 4 && "text-[#c8141f]")}>{label}</b>{text}</span><Next /></button>)}</div>
      </section>
      {block ? <section role="dialog" aria-label="Mijozni bloklash" className="phone absolute inset-x-0 bottom-0 z-50 h-[311px] rounded-t-[18px] border-t border-[#dfe7f5] bg-white px-[24px] shadow-[0_-10px_30px_rgba(10,25,60,0.16)]">
        <div className="flex items-center gap-[14px] pt-[17px] text-[21px] font-bold tracking-[-0.05em]"><TriangleAlert className="size-[35px] text-[#e8232f]" strokeWidth={1.9} />Mijozni bloklash?<button type="button" aria-label="Yopish" onClick={() => setBlock(false)} className="ml-auto self-start"><X className="size-[22px]" /></button></div>
        <p className="mt-[6px] text-[14.800px] leading-[1.35] tracking-[-0.03em] text-[#36415f]">ModaUZ akkauntini bloklaysizmi? Saytlar, kirish va xizmatlar vaqtincha to‘xtatiladi.</p>
        <span className="mt-[15px] block text-[14.500px] font-medium">Sabab <span className="text-[#e8232f]">*</span></span>
        <label className="relative mt-[5px] flex h-[40px] items-center rounded-[9px] border border-[#cfd9ea]"><select value={why} aria-label="Sabab" onChange={(event) => setWhy(event.target.value)} className="size-full appearance-none bg-transparent px-[15px] text-[15.500px] tracking-[-0.03em] outline-none"><option>To‘lov qilinmadi</option><option>Qoidalar buzildi</option><option>Mijoz so‘radi</option></select><ChevronDown className="pointer-events-none absolute right-[13px] size-[21px]" /></label>
        <div className="mt-[26px] flex gap-[16px]"><button type="button" onClick={() => setBlock(false)} className={cn(solid, box, "h-[46px] flex-1 text-[16.500px]")}>Bekor qilish</button><button type="button" onClick={() => { setBlock(false); toast("success", `ModaUZ bloklandi: ${why}`); }} className={cn(solid, "h-[46px] flex-1 bg-[linear-gradient(180deg,#fb3d3d,#e81f26)] text-[16.500px] text-white")}><LockKeyhole className="size-[20px]" />Bloklash</button></div>
      </section> : null}
      <FadeHome />
    </div>
  );
}

/* ---------------------------------------------------------- 103 to'lovlar */

const payTone: Record<string, [string, string]> = { C: ["#1769ff", "C"], U: ["#7a2ff0", "U"], P: ["#16bfae", "P"] };
const Pay = ({ id }: { id: string }) => <span className="grid size-[22px] shrink-0 place-items-center rounded-[6px] text-[13px] font-bold text-white" style={{ background: payTone[id][0] }}>{payTone[id][1]}</span>;
const pays: [string, string, string, string, string, string][] = [["ModaUZ", "Biznes tarif (1 oy)", "C", "3 600 000 so‘m", "To‘landi", "Bugun, 14:28"], ["Nafis Parfum", "Pro tarif (1 yil)", "U", "12 000 000 so‘m", "To‘landi", "Bugun, 13:56"], ["ArtDent", "Biznes tarif (1 oy)", "P", "420 000 so‘m", "To‘landi", "Bugun, 11:37"], ["CoffeeLab", "Start tarif (1 oy)", "U", "99 000 so‘m", "Kutilmoqda", "Bugun, 10:42"], ["EcoMarket", "Biznes tarif (3 oy)", "C", "1 080 000 so‘m", "To‘landi", "Bugun, 09:18"]];

function Money() {
  const [span, setSpan] = useState("Oy");
  const data: Record<string, [string, string, string, string]> = { Bugun: ["17 199 000 so‘m", "5 ta", "17.2M so‘m", "80%"], Hafta: ["24 600 000 so‘m", "34 ta", "24.6M so‘m", "97.1%"], Oy: ["72 400 000 so‘m", "126 ta", "72.4M so‘m", "98.4%"] };
  const now = data[span];
  const stats: [string, string, IconType, string][] = [[now[1], "To‘lov", FileText, "text-[#0a5cf0]"], [now[2], "Tushum", Database, "text-[#0a5cf0]"], [now[3], "Muvaffaqiyatli", CircleCheck, "text-[#12a53b]"]];
  return (
    <Screen tab="tolovlar">
      <Head icon={CreditCard} title="To‘lovlar" sub="Barcha tushumlar va to‘lovlar" right={<Link href={at("tolovlar", 3)} className={cn(ghost, "mt-[2px] !h-[39px] px-[13px] !text-[14.500px]")}><Layers className="size-[19px]" />Obunalar</Link>} />
      <div className="mx-[13px] mt-[17px] flex h-[77px] shrink-0 items-center gap-[13px] rounded-[13px] bg-[#e8f0ff] px-[15px]"><Database className="size-[36px] text-[#0a5cf0]" strokeWidth={1.7} /><span className="flex-1 whitespace-nowrap text-[14px] tracking-[-0.03em]">Bu oy: tushum<b className="block text-[22px] leading-[1.3] tracking-[-0.055em]">72 400 000 so‘m</b></span><span className="flex flex-col items-end gap-[5px] whitespace-nowrap text-[11.500px] tracking-[-0.04em] text-[#46506c]"><Mini icon={ArrowUp} className="!text-[14px]">+18.6%</Mini>(o‘tgan oyga nisbatan)</span></div>
      <div className="mx-[13px] mt-[12px] flex h-[38px] shrink-0 rounded-[11px] bg-[#eef3fc] p-[2px]">{["Bugun", "Hafta", "Oy"].map((label) => <button key={label} type="button" aria-pressed={span === label} onClick={() => setSpan(label)} className={cn("flex-1 rounded-[9px] text-[15px] font-medium tracking-[-0.03em]", span === label && "bg-primary text-white")}>{label}</button>)}</div>
      <div className="mt-[12px] flex h-[59px] shrink-0 items-center px-[17px]">{stats.map(([value, label, Icon, tone], index) => <span key={label} className={cn("flex items-center gap-[10px] whitespace-nowrap border-r border-[#dfe7f5] text-[12px] leading-[1.35] tracking-[-0.035em] text-[#46506c] last:border-0", index === 0 ? "w-[107px]" : index === 1 ? "mr-[12px] w-[126px]" : "")}><Icon className={cn("size-[25px]", tone)} strokeWidth={1.8} /><span><b className="block text-[14.500px] text-[#0b1233]">{value}</b>{label}</span></span>)}</div>
      <div className="px-[12px] pb-[6px]">{pays.map(([name, plan, id, sum, state, time]) => <Link key={name} href={at("tolovlar", 2)} className={cn(box, "mb-[4px] flex h-[69px] items-center px-[10px]")}><Brand name={name} size={41} /><span className="ml-[12px] w-[122px] whitespace-nowrap text-[13px] leading-[1.6] tracking-[-0.035em]"><b className="block text-[15.500px] font-semibold">{name}</b>{plan}</span><Pay id={id} /><span className="ml-auto flex w-[125px] flex-col items-start whitespace-nowrap text-[11.800px] leading-[1.4] tracking-[-0.03em]"><b className="text-[15px] tracking-[-0.045em]">{sum}</b><Mini tone={state === "To‘landi" ? "green" : "amber"} className="!h-[19px] !text-[12px]">{state}</Mini>{time}</span><Next /></Link>)}</div>
    </Screen>
  );
}

function Payment() {
  const { toast } = useApp();
  const [ask, setAsk] = useState(false);
  const [state, setState] = useState("To‘landi");
  const copy = (text: string) => navigator.clipboard.writeText(text).then(() => toast("success", "Nusxalandi"), () => toast("info", text));
  const rows: [string, ReactNode, IconType, string?][] = [["Tarif", "Biznes", Crown, "text-[#6b3be0]"], ["Davomiyligi", "1 oy (30 kun)", CalendarDays], ["To‘lov usuli", <span key="c" className="flex items-center gap-[7px]"><Pay id="C" />Click</span>, CreditCard], ["To‘lov vaqti", "10 Dek 2026, 14:28", Clock], ["Holat", <Mini key="h" tone={state === "To‘landi" ? "green" : "amber"} icon={Check}>{state}</Mini>, CircleCheck], ["Tranzaksiya ID", <button key="t" type="button" onClick={() => copy("CL-98423610")} className="flex items-center gap-[11px]">CL-984**23610<Copy className="size-[17px]" /></button>, FileText]];
  const steps = [["To‘lov qabul qilindi", "10 Dek 2026, 14:28"], ["Obuna faollashtirildi (Biznes)", "10 Dek 2026, 14:28"], ["Chek yuborildi (email)", "10 Dek 2026, 14:29"]];
  return (
    <Screen back={at("tolovlar")} title="To‘lov tafsiloti">
      <div className="flex shrink-0 items-center gap-[14px] px-[21px] pt-[13px]"><Brand name="ModaUZ" size={53} /><span className="flex-1 text-[15px] leading-[1.45] tracking-[-0.03em]"><b className="block text-[21px] leading-[1.2] tracking-[-0.045em]">ModaUZ</b>Kiyim va aksessuarlar</span><Mini icon={Check} tone={state === "To‘landi" ? "green" : "amber"} className="!h-[32px] !px-[12px] !text-[15px]">{state}</Mini></div>
      <div className="mx-[13px] mt-[14px] flex h-[66px] shrink-0 items-center rounded-[13px] bg-[#eaf1ff] px-[15px] text-[12.800px] leading-[1.6] tracking-[-0.03em]"><span className="flex-1 whitespace-nowrap">To‘lov summasi<b className="block text-[24px] leading-[1.2] tracking-[-0.055em]">3 600 000 so‘m</b></span><span className="border-l border-[#cfdcf3] pl-[16px]">To‘lov raqami<button type="button" onClick={() => copy("PAY-872634")} className="flex items-center gap-[10px] whitespace-nowrap text-[14.500px] font-semibold">#PAY-872634<Copy className="size-[16px]" /></button></span></div>
      <div className={cn(box, "mx-[13px] mt-[14px] shrink-0 px-[14px]")}>{rows.map(([label, value, Icon, tone]) => <div key={label} className="flex h-[33px] items-center gap-[16px] border-b border-[#e8eef8] text-[14.500px] tracking-[-0.035em] last:border-0"><Icon className={cn("size-[20px]", tone)} strokeWidth={1.8} /><span className="flex-1">{label}</span><span className="font-medium">{value}</span></div>)}</div>
      <b className="mt-[17px] shrink-0 px-[21px] text-[17.500px] font-semibold tracking-[-0.045em]">Amallar tarixi</b>
      <div className="relative mt-[9px] shrink-0 pl-[30px]">{steps.map(([label, time], index) => <div key={label} className="relative flex h-[48.500px] gap-[20px] text-[13px] leading-[1.6] tracking-[-0.03em]">{index < 2 ? <span className="absolute left-[10px] top-[24px] h-[34px] w-[2px] bg-[#cdd7e8]" /> : null}<span className="pt-[4px]">{index === 0 ? <OkDot size={21} /> : <span className={cn("block size-[21px] rounded-full border-[2.500px] bg-white", index === 1 ? "border-[#1769ff]" : "border-[#aab5cb]")} />}</span><span><b className="block text-[15px] font-semibold tracking-[-0.04em]">{label}</b>{time}</span></div>)}</div>
      <div className="mx-[13px] mt-[15px] flex shrink-0 gap-[12px]"><button type="button" onClick={() => toast("success", "Chek emailga yuborildi")} className={cn(ghost, "!h-[41px] flex-1")}><Send className="size-[21px]" />Chekni yuborish</button><button type="button" onClick={() => { setState("To‘landi"); toast("success", "Qo‘lda tasdiqlandi"); }} className={cn(ghost, "!h-[41px] flex-1")}><Check className="size-[21px]" />Qo‘lda tasdiqlash</button></div>
      <button type="button" onClick={() => { if (!ask) return setAsk(true); setAsk(false); setState("Qaytarildi"); toast("info", "Pul qaytarish so‘rovi yuborildi"); }} className={cn(solid, "mx-[13px] mb-[44px] mt-[13px] h-[48px] shrink-0 bg-[linear-gradient(180deg,#fb3d3d,#e81f26)] text-[17px] text-white")}><RotateCcw className="size-[21px]" />{ask ? "Aniqmi? Yana bosing" : "Pulni qaytarish"}</button>
    </Screen>
  );
}

function Subs() {
  const { toast } = useApp();
  const [tab, setTab] = useState("soon");
  const [done, setDone] = useState<string[]>([]);
  const rows: [string, string, string, string, Tone][] = [["ModaUZ", "Biznes tarif", "11 Dek 2026", "1 kun", "red"], ["ArtDent", "Biznes tarif", "13 Dek 2026", "3 kun", "amber"], ["Nafis Parfum", "Pro tarif", "13 Dek 2026", "3 kun", "amber"], ["CoffeeLab", "Start tarif", "14 Dek 2026", "4 kun", "blue"]];
  const list = tab === "soon" ? rows : [...rows, ["EcoMarket", "Biznes tarif", "09 Mar 2027", "89 kun", "green"] as (typeof rows)[number]];
  return (
    <Screen back={at("tolovlar")} title="Obunalar" tab="tolovlar">
      <div className="flex shrink-0 gap-[9px] px-[13px] pt-[13px]">{[["soon", "Muddati tugayotganlar", Clock], ["all", "Barcha obunalar", CalendarDays]].map(([id, label, icon]) => { const Icon = icon as IconType; const on = tab === id; return <button key={String(id)} type="button" aria-pressed={on} onClick={() => setTab(String(id))} className={cn("flex h-[36px] flex-1 items-center justify-center gap-[7px] whitespace-nowrap rounded-[9px] text-[13.500px] font-medium tracking-[-0.045em]", on ? "bg-primary text-white" : box, id === "soon" && "flex-[1.5]")}><Icon className="size-[18px]" />{String(label)}{id === "soon" ? <span className={cn("rounded-full px-[7px] text-[13px] leading-[20px]", on ? "bg-white text-[#0a3fc4]" : "bg-[#e6ecf8]")}>12</span> : null}</button>; })}</div>
      <div className="mx-[13px] mt-[14px] flex h-[66px] shrink-0 items-center gap-[17px] rounded-[12px] border border-[#fbe1b0] bg-[#fff2da] px-[13px] text-[13.300px] leading-[1.55] tracking-[-0.05em] whitespace-nowrap"><TriangleAlert className="size-[33px] text-[#f07f12]" strokeWidth={1.8} /><span><b className="block text-[16px] font-semibold">Muddati tugayotgan obunalar</b>Yaqin 7 kun ichida 12 ta mijoz obunasi tugaydi.</span></div>
      <div className="mt-[14px] px-[13px]">{list.map(([name, plan, end, left, tone]) => <div key={name} className={cn(box, "mb-[5px] h-[116px] shrink-0 px-[12px] pt-[9px]")}><Link href={at("mijozlar", 2)} className="flex items-center"><Brand name={name} size={45} /><span className="ml-[15px] flex-1 text-[13px] leading-[1.45] tracking-[-0.03em]"><b className="block text-[16px] font-semibold leading-[1.3] tracking-[-0.045em]">{name}</b>{plan}<span className="flex items-center gap-[7px]"><CalendarDays className="size-[15px]" />Tugash: {end}</span></span><Mini tone={done.includes(name) ? "green" : tone} className="!h-[30px] !rounded-full !px-[13px] !text-[16px] !font-semibold">{done.includes(name) ? "Uzaytirildi" : left}</Mini><Next className="ml-[11px]" /></Link><div className="mt-[4px] flex gap-[17px]"><button type="button" onClick={() => toast("success", `${name}: eslatma yuborildi`)} className={cn(ghost, "flex-1")}><Send className="size-[19px]" />Eslatma yuborish</button><button type="button" disabled={done.includes(name)} onClick={() => { setDone([...done, name]); toast("success", `${name}: obuna 1 oyga uzaytirildi`); }} className={cn(ghost, "flex-1 !border-0 !bg-primary !text-white disabled:opacity-50")}><RotateCcw className="size-[18px]" />Uzaytirish</button></div></div>)}</div>
    </Screen>
  );
}

/* ------------------------------------------------------- 104 murojaatlar */

const tickets: [string, string, string, string, string, Tone, IconType, string, Tone, string][] = [
  ["ModaUZ", "Sayt ochilmayapti", "Texnik muammo", "#482 · Bugun, 14:37", "Yuqori", "red", ChevronsUp, "1 soat 24 daqiqa", "red", "Yangi"], ["ArtDent", "To‘lov amal bo‘lmadi", "To‘lov va tarif", "#481 · Bugun, 13:56", "O‘rta", "amber", Check, "3 soat 12 daqiqa", "amber", "Yangi"], ["Nafis Parfum", "Domen ulash bo‘yicha savol", "Sozlamalar", "#480 · Bugun, 12:20", "Past", "blue", Check, "7 soat 40 daqiqa", "green", "Yangi"], ["CoffeeLab", "Tarifni o‘zgartirmoqchiman", "Tarif va hisob", "#479 · Bugun, 11:48", "O‘rta", "amber", Check, "6 soat 12 daqiqa", "green", "Yangi"],
];

function Inbox() {
  const [text, setText] = useState("");
  const [kind, setKind] = useState("Yangi");
  const shown = tickets.filter((row) => row[9] === kind && has(text, row[0], row[1], row[3]));
  return (
    <Screen tab="murojaatlar">
      <Head icon={CreditCard} title="Murojaatlar" sub="Mijozlar murojaatlari va support" right={<Add href="/admin/murojaatlar">Murojaat</Add>} />
      <SearchRow value={text} set={setText} hint="Murojaat bo‘yicha qidirish..." />
      <Chips items={[["Yangi", "6"], ["Jarayonda", "14"], ["Yopilgan", "248"]]} value={kind} set={setKind} />
      <div className="mt-[9px] flex flex-col px-[13px]">{shown.map(([who, title, topic, id, level, tone, Icon, sla, slaTone], index) => <Link key={id} href={at("murojaatlar", 2)} className={cn(box, "mb-[4px] flex h-[113px] shrink-0 items-start gap-[15px] px-[10px] pt-[10px]")}><Brand name={who} size={48} /><span className="min-w-0 flex-1 whitespace-nowrap text-[13px] leading-[1.45] tracking-[-0.035em] text-[#36415f]"><b className="block text-[15.800px] font-semibold tracking-[-0.045em] text-[#0b1233]">{title}</b>{who} · {topic}<br />{id}<Mini tone={slaTone} icon={Clock} className="mt-[3px] !flex !h-[25px] w-fit !text-[13.800px]">SLA: {sla}</Mini></span><span className="relative flex h-[90px] w-[84px] shrink-0 flex-col items-start"><Mini tone={tone} icon={Icon} className={cn("!h-[26px] !text-[13.500px]", index > 1 ? "mt-[4px]" : "mt-[8px]")}>{level}</Mini>{index < 2 ? <span className="absolute -right-[1px] top-0 size-[9px] rounded-full bg-[#0a5cf0]" /> : null}<Next className="absolute -right-[6px] top-[36px]" /></span></Link>)}{shown.length ? null : <p className="py-[50px] text-center text-[15px] text-[#5d6a89]">{text ? "Hech narsa topilmadi" : "Bu bo‘limni kompyuterda ko‘ring"}</p>}</div>
    </Screen>
  );
}

function StateTag({ value, onClick }: { value: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={cn(ghost, "!h-[32px] px-[12px]")}><span className="grid size-[15px] place-items-center rounded-full bg-[#0a63ff]"><span className="size-[6px] rounded-full bg-white" /></span>{value}<ChevronDown className="size-[18px]" /></button>;
}

function Ticket({ dim }: { dim?: boolean }) {
  const [state, setState] = useState("Jarayonda");
  const [open, setOpen] = useState(true);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const quick: [string, string][] = [["Muammo hal qilindi", "Muammo hal qilindi. Saytni tekshirib ko‘ring."], ["Qo‘shimcha ma’lumot so‘rish", "Iltimos, xatolik ekranining rasmini yuboring."], ["Tarif bo‘yicha ma’lumot", "Sizda Biznes tarif, muddati 15.01.2027 gacha."], ["Domenni tekshirish", "Domen sozlamalarini hozir tekshiramiz."]];
  const states = ["Jarayonda", "Kutilmoqda", "Yopilgan"];
  return (
    <Screen back={at("murojaatlar")} title="Murojaat #482" dim={dim}>
      <div className="flex shrink-0 items-center gap-[13px] border-b border-[#e8eef8] px-[15px] pb-[13px] pt-[13px]"><Link href={at("murojaatlar", 3)} className="flex flex-1 items-center gap-[13px]"><Brand name="ModaUZ" size={44} /><span className="text-[14.500px] leading-[1.45] tracking-[-0.03em]"><b className="block text-[19px] leading-[1.2] tracking-[-0.045em]">ModaUZ</b>Texnik muammo</span></Link><StateTag value={state} onClick={() => setState(states[(states.indexOf(state) + 1) % 3])} /></div>
      <div className="scroll flex min-h-0 flex-1 flex-col px-[13px] pb-[12px] text-[14.800px] leading-[1.42] tracking-[-0.03em]">
        <span className="mx-auto mt-[12px] rounded-full border border-[#e0e8f5] bg-white px-[14px] py-[2px] text-[13px]">Bugun</span>
        <div className="mt-[12px] flex shrink-0 items-end gap-[10px]"><span className="self-start"><Brand name="ModaUZ" size={33} /></span><p className="w-[262px] rounded-[13px] bg-[#eef3fd] px-[14px] py-[7px]">Assalomu alaykum!<br />Saytimiz hozir ochilmayapti. <span className="text-[#0a52d6]">https://modauz.uz</span> adresida xatolik chiqyapti. Iltimos, tekshirib bering.</p><span className="text-[12px] text-[#5d6a89]">14:37</span></div>
        <div className="ml-auto mt-[16px] w-[324px] shrink-0 rounded-[12px] border border-[#fbe1a0] bg-[#fff2cf] px-[12px] pb-[4px] pt-[9px] text-[14px]"><b className="flex items-center gap-[9px] text-[14px] font-semibold"><FileText className="size-[19px] text-[#d07a08]" />Ichki izoh (jamoa uchun)<LockKeyhole className="ml-auto size-[18px] text-[#b06a0a]" strokeWidth={1.8} /></b><p className="mt-[3px] pl-[28px]">Hosting loglarida 502 xatolik bor. Serverni restart qildim, 5 daqiqa ichida tekshirib ko‘ramiz.</p><span className="-mt-[6px] block text-right text-[12px] text-[#5d6a89]">14:42</span></div>
        <div className="ml-auto mt-[14px] w-[270px] shrink-0 rounded-[13px] bg-[#d9e9ff] px-[14px] pb-[4px] pt-[7px]">Salom! Muammo aniqlandi va hal qilindi. Iltimos, hozir saytni qayta tekshirib ko‘ring.<span className="-mt-[14px] block text-right text-[12px] text-[#36415f]">14:49 <span className="font-bold text-[#0a63ff]">✓✓</span></span></div>
        <div className="mt-[13px] flex shrink-0 items-center gap-[10px]"><Brand name="ModaUZ" size={33} /><p className="rounded-[13px] bg-[#eef3fd] px-[14px] py-[6px]">Ha, endi ochilyapti. Rahmat!</p><span className="text-[12px] text-[#5d6a89]">14:51</span></div>
        {sent.map((line, index) => <p key={index} className="ml-auto mt-[10px] max-w-[270px] shrink-0 rounded-[13px] bg-[#d9e9ff] px-[14px] py-[7px]">{line}</p>)}
      </div>
      <div className="shrink-0 border-t border-[#e8eef8] bg-white px-[15px] pb-[44px] pt-[14px]">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center gap-[10px] text-[17px] font-semibold tracking-[-0.045em]"><Zap className="size-[21px] text-[#0a5cf0]" />Tayyor javoblar{open ? <ChevronUp className="ml-auto size-[21px]" /> : <ChevronDown className="ml-auto size-[21px]" />}</button>
        {open ? <div className="mt-[11px] flex flex-wrap gap-x-[8px] gap-y-[9px]">{quick.map(([label, full]) => <button key={label} type="button" onClick={() => setText(full)} className="h-[32px] whitespace-nowrap rounded-[10px] border border-[#d0dcf0] bg-white px-[13px] text-[13.800px] tracking-[-0.035em]">{label}</button>)}</div> : null}
        <form className="mt-[15px] flex items-center gap-[11px] border-t border-[#e8eef8] pt-[12px]" onSubmit={(event) => { event.preventDefault(); if (!text.trim()) return; setSent([...sent, text.trim()]); setText(""); }}><label className="cursor-pointer"><input type="file" className="sr-only" onChange={(event) => event.target.files?.[0] && setSent([...sent, `📎 ${event.target.files[0].name}`])} /><Paperclip className="size-[25px]" strokeWidth={1.9} /><span className="sr-only">Fayl biriktirish</span></label><input value={text} onChange={(event) => setText(event.target.value)} placeholder="Javob yozing..." aria-label="Javob" className="h-[41px] min-w-0 flex-1 rounded-[10px] border border-[#cfd9ea] px-[13px] text-[15.500px] outline-none focus:border-[#1769ff]" /><button type="submit" aria-label="Yuborish" className="grid size-[42px] place-items-center rounded-[10px] bg-primary text-white"><Send className="size-[23px]" /></button></form>
      </div>
    </Screen>
  );
}

function ClientInfo() {
  const router = useRouter();
  const { toast } = useApp();
  const rows: [string, ReactNode, IconType, string?][] = [["Tarif", <Link key="t" href="/admin/tariflar" className="flex items-center gap-[8px]">Biznes (oylik)<Next /></Link>, Crown, "text-[#6b3be0]"], ["Obuna muddati", <span key="o" className="flex items-center gap-[5px] text-[13px]">15 Yan 2027<Mini className="!text-[12.500px]">(qolgan: 35 kun)</Mini></span>, CalendarDays], ["Sayt", <Link key="s" href="/s/moda-uz" className="flex items-center gap-[10px] text-[#0a52d6]">https://modauz.uz<ExternalLink className="size-[18px]" /></Link>, LinkIcon], ["To‘langan jami", <b key="j">5 760 000 so‘m</b>, TrendingUp], ["Saytlar soni", <b key="n">2 ta</b>, Layers]];
  return (
    <div className="relative h-full"><Ticket dim /><span className="absolute inset-0 z-30 bg-[#060b18]/50" />
      <section className="phone absolute inset-x-0 bottom-0 top-[264px] z-40 flex flex-col rounded-t-[22px] bg-[#fbfcff] px-[14px]">
        <span className="mx-auto mt-[12px] h-[5px] w-[54px] shrink-0 rounded-full bg-[#a3acc2]" />
        <div className="mt-[13px] flex items-center gap-[15px] px-[6px] text-[21.500px] font-bold tracking-[-0.045em]"><User className="size-[30px] text-[#0a5cf0]" strokeWidth={1.9} />Mijoz haqida<Link href={at("murojaatlar", 2)} aria-label="Yopish" className="ml-auto"><X className="size-[23px]" /></Link></div>
        <div className={cn(box, "mt-[15px] shrink-0 px-[14px]")}><div className="flex items-center gap-[15px] border-b border-[#e8eef8] py-[12px]"><Brand name="ModaUZ" size={55} /><span className="flex-1 text-[14.500px] leading-[1.5] tracking-[-0.03em]"><b className="block text-[21px] leading-[1.2] tracking-[-0.045em]">ModaUZ</b>Kiyim va aksessuarlar</span><Mini icon={Check} className="!h-[31px] !px-[11px] !text-[14.500px]">Faol</Mini></div>{rows.map(([label, value, Icon, tone]) => <div key={label} className="flex h-[40px] items-center gap-[14px] whitespace-nowrap border-b border-[#e8eef8] text-[14.800px] tracking-[-0.04em] last:border-0"><Icon className={cn("size-[21px]", tone)} strokeWidth={1.8} /><span className="flex-1">{label}</span>{value}</div>)}</div>
        <Link href="/admin/support" className={cn(solid, "mt-[38px] h-[50px] shrink-0 bg-primary text-[17.500px] text-white")}><Headphones className="size-[25px]" strokeWidth={1.9} />Support rejimida kirish</Link>
        <button type="button" onClick={() => { toast("success", "Murojaat #482 yopildi"); router.push(at("murojaatlar")); }} className={cn(solid, box, "mt-[12px] h-[50px] shrink-0 !border-[#d0dcf0] text-[17.500px]")}><Check className="size-[24px]" />Yopish (murojaatni)</button>
      </section><FadeHome />
    </div>
  );
}

/* -------------------------------------------------------------- 105 yana */

const sites: [string, string, string, Tone, string, string][] = [["ModaUZ", "modauz.uz", "Faol", "green", "12 Dek 2026", "ad-moda"], ["Nafis Parfum", "nafisparfum.uz", "Faol", "green", "10 Dek 2026", "ad-parfum"], ["CoffeeLab (demo)", "coffee.demo.sstudio.uz", "Demo", "gray", "20 Noy 2026", "ad-coffee"], ["ArtDent", "artdent.uz", "Faol", "green", "08 Dek 2026", "s-denta"]];

function Sites() {
  const { toast } = useApp();
  const [text, setText] = useState("");
  const [kind, setKind] = useState("Hammasi");
  const [swiped, setSwiped] = useState("ArtDent");
  const [off, setOff] = useState<string[]>([]);
  const shown = sites.filter(([name, url, state]) => has(text, name, url) && (kind === "Hammasi" || (kind === "Faol" ? state === "Faol" && !off.includes(name) : off.includes(name))));
  return (
    <Screen tab="yana">
      <Head icon={Monitor} title="Saytlar" sub="Platformadagi barcha saytlar" right={<Add href="/admin/saytlar">Sayt qo‘shish</Add>} />
      <SearchRow value={text} set={setText} hint="Sayt nomi yoki domen bo‘yicha..." />
      <Chips items={[["Hammasi", "2 846"], ["Faol", "2 611"], ["To‘xtatilgan", "94"]]} value={kind} set={setKind} />
      <div className="mt-[16px] flex flex-col gap-[9px] overflow-x-hidden px-[12px]">{shown.map(([name, url, state, tone, made, image]) => { const open = swiped === name; return (
        <div key={name} className="relative h-[103px] shrink-0">
          {open ? <div className="absolute right-0 top-0 flex h-[88px] overflow-hidden rounded-[12px] text-[14px] font-medium text-white"><a href={`https://${url}`} target="_blank" rel="noreferrer" className="flex w-[67px] flex-col items-center justify-center gap-[8px] bg-primary"><ExternalLink className="size-[25px]" />Ochish</a><button type="button" onClick={() => { setOff(off.includes(name) ? off.filter((item) => item !== name) : [...off, name]); toast("info", off.includes(name) ? `${name} yoqildi` : `${name} to‘xtatildi`); }} className="flex w-[67px] flex-col items-center justify-center gap-[8px] bg-[linear-gradient(180deg,#fb3d3d,#e81f26)]"><CirclePause className="size-[26px]" strokeWidth={1.8} />{off.includes(name) ? "Yoqish" : "To‘xtatish"}</button></div> : null}
          <button type="button" aria-label={`${name}: amallar`} onClick={() => setSwiped(open ? "" : name)} className={cn(box, "absolute inset-y-0 left-0 flex w-full items-center gap-[15px] px-[8px] text-left transition-transform", open && "h-[88px] -translate-x-[140px]")}>
            <img src={ph(image)} alt="" className={cn("h-[78px] w-[89px] shrink-0 rounded-[9px] object-cover", open && "ml-[58px] h-[62px] !w-[76px]")} />
            <span className="min-w-0 flex-1 text-[13.500px] leading-[1.5] tracking-[-0.035em]"><span className="flex items-center justify-between"><b className="whitespace-nowrap font-semibold" style={{ fontSize: open ? 15 : 17 }}>{name}</b><Mini tone={off.includes(name) ? "red" : tone} className={open ? "!h-[21px]" : "!h-[25px] !text-[14px]"}><span className="size-[8px] rounded-full bg-current" />{off.includes(name) ? "To‘xtatilgan" : state}</Mini></span><span className={cn("flex items-center gap-[6px] whitespace-nowrap", state === "Demo" ? "" : "text-[#0a52d6]")}>{state === "Demo" ? url : `https://${url}`}{state === "Demo" ? null : <ExternalLink className="size-[14px]" />}</span><span className="mt-[4px] flex items-center justify-between">{state === "Demo" ? <Mini tone="amber" icon={TriangleAlert} className="!h-[26px]">14 kundan eski demo</Mini> : <Mini icon={LockKeyhole} className={open ? "" : "!h-[26px]"}>SSL: Faol</Mini>}{state === "Demo" || open ? null : <span className="whitespace-nowrap pt-[10px] text-[12.500px]">Yaratilgan: {made}</span>}</span>{state === "Demo" ? <span className="-mt-[3px] block text-right text-[12.500px]">Yaratilgan: {made}</span> : null}</span>
            <Next className="-ml-[10px]" />
          </button>
        </div>
      ); })}{shown.length ? null : <None />}</div>
    </Screen>
  );
}

function System() {
  const { toast } = useApp();
  const rows: [string, string, string, IconType][] = [["Saytlar (hosting)", "Barcha saytlar ishlayapti", "Normal", Layers], ["Baza", "Ma’lumotlar bazasi barqaror", "Normal", Database], ["To‘lov tizimlari", "Click, Payme, Uzum", "Diqqat", CreditCard], ["SMS", "Xabarlar yuborilmoqda", "Normal", MessageSquareMore], ["Telegram bot", "Bot faol ishlayapti", "Normal", Send], ["AI xizmat", "Javob berish va generatsiya", "Normal", Cpu], ["Ovoz xizmati", "Ovozli yordamchi (TTS/STT)", "Xato", Mic], ["Zaxira nusxa", "Oxirgi nusxa: Bugun, 03:00", "Normal", Database]];
  const look: Record<string, [Tone, IconType]> = { Normal: ["green", Check], Diqqat: ["amber", TriangleAlert], Xato: ["red", X] };
  const faults: [string, string, string, string, Tone][] = [["To‘lov tizimi (Uzum):", "Timeout xatosi", "Bugun, 14:05", "5 ta mijoz", "red"], ["Ovoz xizmati:", "Javob sekin (8–12 s)", "Bugun, 11:27", "2 ta mijoz", "amber"]];
  return (
    <Screen tab="yana">
      <Head icon={Activity} title="Tizim holati" sub="Platforma xizmatlari va holati" right={<button type="button" onClick={() => toast("success", "Holat yangilandi")} className={cn(ghost, "mt-[3px] !h-[35px] px-[12px]")}><RefreshCw className="size-[18px]" />Yangilash</button>} />
      <div className={cn(box, "mx-[13px] mt-[11px] shrink-0 px-[11px]")}>{rows.map(([label, text, state, Icon]) => <Link key={label} href="/admin/tizim" className="flex h-[49px] items-center gap-[14px] border-b border-[#e8eef8] text-[12.800px] leading-[1.45] tracking-[-0.03em] last:border-0"><Icon className="size-[27px] text-[#0a5cf0]" strokeWidth={1.8} /><span className="flex-1 whitespace-nowrap"><b className="block text-[15.500px] font-semibold tracking-[-0.045em]">{label}</b>{text}</span><Mini tone={look[state][0]} icon={look[state][1]} className="!h-[28px] w-[81px] justify-center !text-[14px]">{state}</Mini><Next className="-mr-[3px]" /></Link>)}</div>
      <div className="mt-[20px] flex shrink-0 items-center justify-between px-[15px]"><b className="text-[19px] font-semibold tracking-[-0.05em]">Oxirgi xatolar</b><Link href="/admin/tizim" className="text-[14px] tracking-[-0.03em] text-[#0a52d6]">Barchasini ko‘rish</Link></div>
      <div className="mt-[9px] flex shrink-0 flex-col gap-[4px] px-[13px]">{faults.map(([label, what, time, count, tone]) => <Link key={label} href="/admin/tizim" className={cn(box, "flex h-[55px] items-center gap-[13px] px-[9px] text-[13px] leading-[1.6] tracking-[-0.04em]")}><span className={cn("grid size-[35px] shrink-0 place-items-center rounded-[10px]", tones[tone])}><TriangleAlert className="size-[21px]" strokeWidth={1.9} /></span><span className="min-w-0 flex-1 whitespace-nowrap"><b className="font-semibold">{label}</b> {what}<br />{time}</span><Mini tone={tone} className="!px-[6px] !text-[12px]">{count}</Mini></Link>)}</div>
    </Screen>
  );
}

const leads0: [string, string, string, number, string, string, IconType][] = [["Toshkent Dental", "Stomatologiya klinikasi", "A", 82, "CRM, onlayn yozuv, to‘lovlar", "bg-[#dceaff] text-[#0a5cf0]", Building2], ["EcoMarket", "Do‘kon (retail)", "B", 68, "E-commerce sayt, to‘lov integratsiyasi", "bg-[#ece2ff] text-[#7a3df0]", Building2], ["BeautyPro", "Go‘zallik saloni", "A", 78, "Onlayn yozuv, mijozlar bazasi", "bg-[#fbe3fb] text-[#d13be0]", BookOpenText]];

function Leads() {
  const { toast } = useApp();
  const [text, setText] = useState("");
  const [kind, setKind] = useState("Yangi");
  const [done, setDone] = useState<string[]>([]);
  const shown = kind === "Yangi" ? leads0.filter((row) => has(text, row[0], row[1], row[4])) : [];
  return (
    <Screen tab="yana">
      <Head icon={UsersRound} title="Leadlar" sub="Sotuv jarayonidagi potensial mijozlar" right={<Add href="/admin/leadlar">Lead qo‘shish</Add>} />
      <div className="mt-[17px] flex shrink-0 gap-[5px] px-[14px]">{[["Yangi", 42], ["Aloqada", 28], ["Demo", 17], ["Taklif", 9], ["Yopilgan", 24]].map(([label, count]) => <button key={label} type="button" aria-pressed={kind === label} onClick={() => setKind(String(label))} className={cn("flex h-[57px] flex-1 flex-col items-center justify-center gap-[5px] rounded-[11px] text-[13.800px] font-medium tracking-[-0.04em]", kind === label ? "bg-primary text-white" : box)}>{label}<span className={cn("rounded-full px-[10px] text-[14px] leading-[20px]", kind === label ? "bg-white text-[#0a3fc4]" : "bg-[#e6ecf8]")}>{count}</span></button>)}</div>
      <div className="-mt-[3px]"><SearchRow value={text} set={setText} hint="Lead nomi, telefon yoki soha..." /></div>
      <div className="mt-[14px] flex flex-col gap-[7px] px-[13px]">{shown.map(([name, what, grade, score, need, look, Icon]) => <div key={name} className={cn(box, "relative h-[113px] shrink-0 pl-[70px] pr-[10px] pt-[8px] text-[13.500px] leading-[1.5] tracking-[-0.035em]")}><span className={cn("absolute left-[10px] top-[10px] grid size-[46px] place-items-center rounded-[11px]", look)}><User className="size-[28px]" strokeWidth={1.9} /></span><Link href="/admin/leadlar" className="flex items-center justify-between"><b className="text-[17px] font-semibold tracking-[-0.045em]">{name}</b><Next /></Link><span className="flex items-center gap-[6px]"><Icon className="size-[15px]" strokeWidth={1.8} />{what}</span><span className="mt-[3px] flex items-center justify-between"><Mini tone={grade === "A" ? "green" : "blue"} className="!h-[25px] !text-[13.800px]"><b className="mr-[4px] rounded-[5px] bg-[#a9ecb6] px-[4px] text-[#0c7a34]">{grade}</b>{score} ball</Mini><button type="button" disabled={done.includes(name)} onClick={() => { setDone([...done, name]); toast("success", `${name}: follow-up belgilandi`); }} className={cn(ghost, "!h-[28px] !bg-[#f1f6ff] px-[11px] !text-[13.500px] disabled:opacity-60")}>{done.includes(name) ? <Check className="size-[17px]" /> : <CalendarDays className="size-[17px]" />}{done.includes(name) ? "Belgilandi" : "Bugun follow-up"}</button></span><span className="mt-[4px] block whitespace-nowrap">Qiziqish: {need}</span></div>)}{shown.length ? null : <p className="py-[50px] text-center text-[15px] text-[#5d6a89]">{text ? "Hech narsa topilmadi" : "Bu bosqichni kompyuterda ko‘ring"}</p>}</div>
      <Link href="/s/moda-uz" className={cn(solid, "mx-[13px] mb-[9px] mt-auto h-[48px] shrink-0 bg-primary text-[17px] text-white")}><ExternalLink className="size-[22px]" />Demo havolasini ochish</Link>
    </Screen>
  );
}

/* --------------------------------------------------------------- boards */

const boards: Record<string, (() => ReactNode)[]> = {
  umumiy: [Sign, Code, Overview, Alerts],
  mijozlar: [Clients, () => <Client />, ClientActions],
  tolovlar: [Money, Payment, Subs],
  murojaatlar: [Inbox, () => <Ticket />, ClientInfo],
  yana: [Sites, System, Leads],
};

export function AdminMobile({ which }: { which: string }) {
  const phone = Number(useSearchParams().get("phone") || 0);
  const items = boards[which] ?? boards.umumiy;
  const One = items[phone - 1] ?? items[0];
  if (phone) return <FullPhone><One /></FullPhone>;
  const four = items.length === 4;
  return (
    <>
      <div className="md:hidden"><FullPhone><One /></FullPhone></div>
      <div className="hidden md:block"><DesignBoard gap={four ? 8 : 12} zoom={four ? 0.985 : 1.066} top={four ? 14 : 8}>{items.map((Item, index) => <PhoneFrame key={index} height={844}><Item /></PhoneFrame>)}</DesignBoard></div>
    </>
  );
}
