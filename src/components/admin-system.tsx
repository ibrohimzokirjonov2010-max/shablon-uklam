"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Ban,
  BarChart3,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleCheck,
  Clock,
  Coins,
  Copy,
  Cpu,
  CreditCard,
  Crown,
  Database,
  Download,
  Droplet,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Filter,
  FlaskConical,
  Gauge,
  Gem,
  Globe,
  HardDrive,
  Headphones,
  Heart,
  History,
  Home,
  ImageIcon,
  Info,
  Layers,
  LayoutGrid,
  Lightbulb,
  Link2,
  LogIn,
  LogOut,
  MemoryStick,
  Megaphone,
  MessageSquareMore,
  Mic,
  Monitor,
  MoreHorizontal,
  MoreVertical,
  Network,
  NotebookPen,
  Palette,
  Pencil,
  Phone,
  Plus,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Save,
  Scissors,
  Search,
  Send,
  Settings,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Tablet,
  Tag,
  Trash2,
  TrendingUp,
  Truck,
  Type,
  Upload,
  User,
  UserMinus,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { AdminShell, AdminSidebar, BizIcon, Btn, Card, CardTitle, DateFilter, ExcelButton, FilterSelect, Pager, PayBadge, Pill, PlanPill, SearchBox, TableHead, Trend } from "./admin-kit";
import { AreaChart, Donut, Sparkline } from "./charts";
import { Modal, Switch } from "./ui";
import { adminClients, photos } from "@/lib/data/seed";
import { som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

const PdfButton = ({ size = "md", className }: { size?: "md" | "lg"; className?: string }) => <Btn size={size} className={className} onClick={() => window.print()}><FileText className="size-5 text-primary" /> PDF hisobot</Btn>;

/* 96 — reports */
const mrrYear = [10.4, 11.9, 13.1, 13.8, 14.9, 16.6, 17.8, 19.6, 21, 22.3, 24, 27.6];
const monthNames = ["Yan", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy", "Dek"];
const cohort: [string, number[]][] = [["Iyul 2026", [100, 93, 90, 87, 85, 84]], ["Avg 2026", [100, 94, 91, 88, 86]], ["Sen 2026", [100, 95, 92, 89]], ["Okt 2026", [100, 94, 91]], ["Noy 2026", [100, 96]], ["Dek 2026", [100]]];
const byNiche: [string, number, string, LucideIcon, string][] = [["Kiyim va moda", 7226000, "25.4%", ShoppingBag, "#8b2fe6"], ["Go'zallik va salon", 4410000, "15.5%", Scissors, "#b01fe0"], ["Kafe va restoran", 4097000, "14.4%", Store, "#ef6a0b"], ["Elektronika", 3386000, "11.9%", Monitor, "#0060ff"], ["Stomatologiya", 2902000, "10.2%", Plus, "#0060ff"], ["Boshqa", 6429000, "22.6%", LayoutGrid, "#36415f"]];
const churn = [{ label: "Qimmat (narx yuqori)", value: 3, color: "#f5363f" }, { label: "Kerak bo'lmadi", value: 2, color: "#ff9f1a" }, { label: "Boshqa platformaga o'tdi", value: 1, color: "#1f78f5" }, { label: "Funksiya yetarli emas", value: 1, color: "#8b2fe6" }, { label: "Boshqa sabab", value: 1, color: "#b3bccd" }];

export function ReportsAdmin() {
  const [range, setRange] = useState("30 kun");
  const funnel = [
    { label: "Ro'yxatdan o'tdi", value: "1 240", pct: "100%", icon: User, color: "#0a4fe0", inset: [0, 2.5] },
    { label: "Sayt yaratdi", value: "860", pct: "69.4%", icon: Monitor, color: "#1a82f5", inset: [4.5, 7] },
    { label: "Chop etdi", value: "540", pct: "43.5%", icon: Upload, color: "#12aab4", inset: [9, 11.5] },
    { label: "To'ladi", value: "512", pct: "41.2%", icon: CreditCard, color: "#0fa85a", inset: [13, 15.5] },
  ];
  return (
    <AdminShell
      icon={BarChart3}
      title="Hisobotlar — Biznes tahlili"
      subtitle="Platforma o'sishi, daromad, mijozlar va konversiyalar bo'yicha to'liq tahlil."
      tools={<div className="flex items-center gap-2.5 max-xl:hidden"><DateFilter label="01 Dek 2026 – 31 Dek 2026" /><span className="flex rounded-[8px] border border-[#dbe6fb] bg-white p-0.5 text-[12px] font-medium">{["7 kun", "30 kun", "3 oy", "1 yil"].map((name) => <button key={name} onClick={() => setRange(name)} className={cn("h-[27px] whitespace-nowrap rounded-[6px] px-2", range === name ? "bg-primary text-white" : "text-ink")}>{name}</button>)}</span></div>}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-[1.25fr_1fr_1.15fr_1.15fr_1.1fr]">
        {([
          { icon: Coins, label: "MRR", value: som(27600000), trend: "+15%", hint: "O'tgan oy: 24 000 000 so'm", tone: "from-[#f3f8ff] to-[#dfebff] text-primary", line: [3, 4, 3.6, 5, 4.6, 6.4, 8], color: "#1f6ff2" },
          { icon: UserPlus, label: "Yangi mijozlar", value: "38", trend: "+26.7%", hint: "O'tgan oy: 30", tone: "from-white to-[#e8faef] text-[#0a9447]", line: [3, 4, 3.6, 5, 4.6, 6.4, 8], color: "#12a150" },
          { icon: UserMinus, label: "Chiqib ketganlar", value: "8", hint: "O'tgan oy: 11 (5.4%)", tone: "from-white to-[#ffe9eb] text-[#e8112d]", line: [3, 4, 3.6, 5, 4.6, 6.4, 8], color: "#e8112d", tag: "Churn: 3.8%" },
          { icon: Filter, label: "Sinovdan to'lovga o'tish", value: "41.2%", trend: "+6.4 pp", hint: "O'tgan oy: 34.8%", tone: "from-white to-[#eaf2ff] text-primary", line: [3, 4, 3.6, 5, 4.6, 6.4, 8], color: "#1f6ff2" },
          { icon: Gem, label: "LTV (o'rtacha)", value: som(1820000), trend: "+12.9%", hint: "O'tgan oy: 1 610 000 so'm", tone: "from-white to-[#f1eaff] text-[#7a1fe0]" },
        ] as { icon: LucideIcon; label: string; value: string; trend?: string; hint: string; tone: string; line?: number[]; color?: string; tag?: string }[]).map((item) => (
          <article key={item.label} className={cn("relative rounded-[13px] border border-[#e0e9f9] bg-gradient-to-b px-3 py-2.5 shadow-[0_2px_10px_rgba(22,45,106,0.05)]", item.tone)}>
            <div className="flex gap-2.5"><item.icon className="size-[26px] shrink-0" /><div className="min-w-0 text-ink"><div className="flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-semibold">{item.label} <Info className="size-3.5 text-body" /></div><div className="flex items-center gap-2 whitespace-nowrap text-[21px] font-extrabold leading-snug tracking-tight">{item.value}{item.tag ? <Pill tone="red" dot={false}>{item.tag}</Pill> : null}</div><div className="h-[19px] text-[12.5px] font-semibold text-[#0a8a3e]">{item.trend ? `↑ ${item.trend}` : ""}</div><div className="text-[11.5px] text-body">{item.hint}</div></div></div>
            {item.line ? <Sparkline values={item.line} color={item.color} className="absolute bottom-7 right-3 h-[22px] w-[46px]" /> : null}
          </article>
        ))}
      </div>
      <div className="grid gap-2.5 xl:grid-cols-[0.84fr_1fr]">
        <Card className="p-3 pb-1"><CardTitle icon={TrendingUp} title="MRR o'sishi (oylik takroriy tushum)" /><AreaChart data={mrrYear.map((value, index) => ({ label: monthNames[index], value }))} ticks={[0, 5, 10, 15, 20, 25, 30, 35]} format={(value) => (value ? `${value}M` : "0")} active={11} tip={{ title: "Dek 2026 · +15%", text: "27 600 000 so'm" }} dots height={194} width={500} /></Card>
        <Card className="p-3.5">
          <CardTitle icon={Filter} title="Konversiya voronkasi" />
          <div className="mt-2 grid items-center gap-3 sm:grid-cols-[1fr_208px]">
            <div className="space-y-1">{funnel.map((row) => <div key={row.label} className="flex items-center gap-3"><div className="relative flex h-[38px] w-[84%] items-center text-[13px] font-medium text-white" style={{ paddingLeft: `${row.inset[1] + 7}%`, paddingRight: `${row.inset[1] + 5}%` }}><span className="absolute inset-y-0" style={{ left: `${row.inset[0]}%`, right: `${row.inset[0]}%`, background: `linear-gradient(90deg, ${row.color}, ${row.color}e0)`, clipPath: "polygon(0 0, 100% 0, 95.5% 100%, 4.5% 100%)" }} /><row.icon className="relative size-[18px]" /><span className="relative ml-3 flex-1 whitespace-nowrap">{row.label}</span><b className="relative whitespace-nowrap">{row.value}</b></div><span className="text-[12.5px] text-ink">{row.pct}</span></div>)}</div>
            <div className="rounded-[11px] border border-[#e3ebf9] p-2"><div className="space-y-2 px-1 pb-2.5 text-[11.5px] text-ink"><b className="text-[13px]">Asosiy ko&apos;rsatkichlar</b>{[["Ro'yxat → Sayt yaratish:", "69.4%"], ["Sayt yaratish → Chop etish:", "62.8%"], ["Chop etish → To'lov:", "94.8%"]].map(([label, value]) => <div key={label} className="flex justify-between">{label}<b>{value}</b></div>)}</div><div className="flex gap-3 rounded-[9px] bg-[#def8e7] p-2.5 text-[12.5px] font-semibold text-ink"><TrendingUp className="size-5 text-[#0a8a3e]" /><span>Umumiy konversiya<span className="block text-[17px] font-extrabold text-[#0a8a3e]">41.2% <span className="text-[12.5px] font-medium">(+6.4 pp)</span></span></span></div></div>
          </div>
        </Card>
      </div>
      <div className="grid gap-2.5 xl:grid-cols-[1fr_1.05fr_1fr]">
        <Card className="p-3"><CardTitle icon={Users} title={<>Kohort retention <span className="text-[12.5px] font-normal">(mijozlar saqlanishi, %)</span></>} /><table className="mt-2 w-full text-center text-[12px] text-ink"><thead><tr className="text-[11.5px]"><th className="pb-1.5 text-left font-semibold">Ro&apos;yxat oyi</th>{[1, 2, 3, 4, 5, 6].map((n) => <th key={n} className="font-semibold">{n}-oy</th>)}</tr></thead><tbody>{cohort.map(([name, values]) => <tr key={name} className="h-[21.5px] border-b border-white"><td className="whitespace-nowrap text-left">{name}</td>{[0, 1, 2, 3, 4, 5].map((index) => { const value = values[index]; const shade = ["#1769f2", "#69aaff", "#82baff", "#9ac7ff", "#abd1ff", "#b8d8ff"][index]; return <td key={index} style={value ? { background: shade, color: index < 2 ? "#fff" : "#0b1233" } : { background: "#f5f8fd" }}>{value ? `${value}%` : "–"}</td>; })}</tr>)}</tbody></table></Card>
        <Card className="p-3"><CardTitle icon={Coins} title="Sohalar bo'yicha tushum (bu oy)" /><div className="mt-2.5 space-y-[7px]">{byNiche.map(([name, value, pct, Icon, color], index) => <div key={name} className="grid grid-cols-[18px_98px_1fr_138px] items-center gap-2 text-[11.5px] text-ink"><Icon className="size-[17px]" style={{ color }} /><span className="truncate">{name}</span><span className="h-[12px] rounded-[3px]" style={{ width: `${(value / 7226000) * 100}%`, background: index === 5 ? "#c2d6fb" : `rgb(31 111 242 / ${1 - index * 0.1})` }} /><span className="whitespace-nowrap">{som(value)} ({pct})</span></div>)}</div></Card>
        <Card className="p-3"><CardTitle icon={LogOut} tone="text-[#e8112d]" title={<>Nega ketishdi? <span className="text-[12.5px] font-normal">(oxirgi 30 kun, 8 mijoz)</span></>} /><div className="mt-3 flex items-center gap-3"><Donut slices={churn} size={108} thickness={21}><span className="text-[12px] leading-none text-ink"><b className="block text-[20px]">8</b>mijoz</span></Donut><ul className="min-w-0 flex-1 text-[11.5px] text-ink">{churn.map((row) => <li key={row.label} className="flex items-center gap-2 whitespace-nowrap border-b border-[#eaf0f8] py-[5px] last:border-0"><span className="size-2.5 shrink-0 rounded-full" style={{ background: row.color }} /><span className="flex-1 truncate">{row.label}</span><b>{row.value}</b><span className="w-[38px] text-right">{(row.value * 12.5).toFixed(1)}%</span></li>)}</ul></div></Card>
      </div>
      <div className="flex flex-wrap items-center gap-5 pt-1"><div className="flex min-w-[300px] flex-1 items-start gap-4 rounded-[12px] border border-[#c5eed6] bg-[#e9fbf2] px-4 py-2 text-[13px] text-ink"><Lightbulb className="size-8 text-[#12b886]" /><span><b className="text-[15.5px]">Asosiy xulosa</b><br />MRR 15% ga o&apos;sdi, sinovdan to&apos;lovga o&apos;tish 41.2% ga yetdi. Churn 3.8% (−1.6 pp).<br />Kiyim va moda sohasi eng katta tushumni (25.4%) ta&apos;minlamoqda.</span></div><PdfButton size="lg" className="!h-[46px] min-w-[186px] !text-[16px]" /><ExcelButton name="hisobot" className="!h-[46px] min-w-[140px] !text-[16px]" rows={[["Oy", "MRR (mln so'm)"], ...mrrYear.map((value, index) => [monthNames[index], value])]} /></div>
    </AdminShell>
  );
}

/* 97 — team */
type Role = "Bosh admin" | "Support" | "Buxgalter" | "Sotuv menejeri";
const roleLook: Record<Role, { tone: string; icon: LucideIcon }> = { "Bosh admin": { tone: "bg-[#ffeedd] text-[#b34b00]", icon: Crown }, Support: { tone: "bg-[#dfebff] text-[#0b4fe0]", icon: Headphones }, Buxgalter: { tone: "bg-[#ffeedd] text-[#b34b00]", icon: Briefcase }, "Sotuv menejeri": { tone: "bg-[#eee3ff] text-[#5b1fa8]", icon: User } };
const RoleTag = ({ role, small }: { role: Role; small?: boolean }) => { const look = roleLook[role]; return <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-[7px] font-medium", look.tone, small ? "px-1.5 py-px text-[10px]" : "px-1.5 py-1 text-[10.3px]")}><look.icon className={small ? "size-3" : "size-3.5"} /> {role}</span>; };
type Member = { name: string; mail: string; role: Role; twofa: boolean; seen: string; face?: string; color?: string };
const firstTeam: Member[] = [
  { name: "Azizbek R.", mail: "azizbek@saytstudio.uz", role: "Bosh admin", twofa: true, seen: "Bugun, 14:28", face: "azizbek" },
  { name: "Dildora T.", mail: "dildora@saytstudio.uz", role: "Support", twofa: true, seen: "Bugun, 13:10", face: "dildora" },
  { name: "Javohir M.", mail: "javohir@saytstudio.uz", role: "Buxgalter", twofa: true, seen: "Kecha, 19:42", face: "javohir" },
  { name: "Temur S.", mail: "temur@saytstudio.uz", role: "Sotuv menejeri", twofa: true, seen: "Bugun, 14:56", face: "temur" },
  { name: "Muslima K.", mail: "muslima@saytstudio.uz", role: "Support", twofa: false, seen: "12.12.2026, 22:17", color: "#b79af2" },
  { name: "Otabek A.", mail: "otabek@saytstudio.uz", role: "Sotuv menejeri", twofa: true, seen: "12.12.2026, 18:03", color: "#6aa5f8" },
  { name: "Sarvar B.", mail: "sarvar@saytstudio.uz", role: "Support", twofa: true, seen: "11.12.2026, 20:25", color: "#a98bee" },
  { name: "Nilufar X.", mail: "nilufar@saytstudio.uz", role: "Buxgalter", twofa: false, seen: "10.12.2026, 16:40", color: "#fb9ad4" },
];
const Face = ({ person, size = 33 }: { person: Pick<Member, "name" | "face" | "color">; size?: number }) => person.face ? <Image src={`/design/face/${person.face}.jpg`} alt="" width={size * 2} height={size * 2} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} /> : <span className="grid shrink-0 place-items-center rounded-full font-semibold text-white" style={{ width: size, height: size, background: person.color ?? "#6aa5f8", fontSize: size * 0.45 }}>{person.name[0]}</span>;
const rights: [string, string, boolean[]][] = [["Mijozlarni ko'rish", "", [true, true, false, true]], ["Support rejimi", "(mijoz paneliga kirish)", [true, true, false, false]], ["To'lovlarni ko'rish", "", [true, false, true, true]], ["Pul qaytarish", "(refund)", [true, false, true, false]], ["Tariflarni o'zgartirish", "(ko'tarish/pasaytirish)", [true, false, false, true]], ["Bloklash", "(akkauntni to'xtatish)", [true, false, false, false]], ["Sozlamalar", "(umumiy, integratsiya, API)", [true, false, false, false]]];
const audit: { time: string; who: number; icon: LucideIcon; color: string; act: string; obj: string; ip: string; why: string }[] = [
  { time: "12.12.2026 14:28", who: 0, icon: LogIn, color: "#0060ff", act: "ModaUZ akkauntiga support rejimida kirdi", obj: "ModaUZ (mijoz)", ip: "185.15.72.11", why: "Mijoz so'rovi" },
  { time: "12.12.2026 13:56", who: 1, icon: RotateCcw, color: "#12a150", act: "To'lovni qaytardi (480 000 so'm)", obj: "#PAY-7842", ip: "185.15.72.11", why: "Xatolik (ikki marta to'lov)" },
  { time: "12.12.2026 12:20", who: 2, icon: ArrowLeftRight, color: "#0060ff", act: "Mijoz tarifini o'zgartirdi (Biznes → Pro)", obj: "EvroDent (mijoz)", ip: "91.212.45.8", why: "Mijoz so'rovi" },
  { time: "11.12.2026 18:47", who: 3, icon: UserPlus, color: "#0060ff", act: "Yangi mijoz yaratdi", obj: "FitZone (mijoz)", ip: "185.17.90.20", why: "Yangi shartnoma" },
  { time: "11.12.2026 16:02", who: 0, icon: CircleAlert, color: "#e8112d", act: "Mijozni blokladi (qarzdorlik sabab)", obj: "OldMarket (mijoz)", ip: "185.15.72.11", why: "To'lov muddati o'tgan (7 kun)" },
  { time: "10.12.2026 11:33", who: 6, icon: CircleCheck, color: "#12a150", act: "Support so'rovini yopdi", obj: "#T-45820", ip: "91.213.10.77", why: "Muammo hal qilindi" },
  { time: "10.12.2026 10:21", who: 1, icon: MessageSquareMore, color: "#0060ff", act: "Mijozga e'lon yubordi", obj: "Barcha mijozlar", ip: "185.15.72.11", why: "Yangi funksiya" },
  { time: "09.12.2026 22:15", who: 0, icon: Users, color: "#0060ff", act: "Yangi rol yaratdi (“Analitik”)", obj: "Rollar", ip: "185.15.72.11", why: "Ichki jarayonni yaxshilash" },
];
const roles = Object.keys(roleLook) as Role[];

export function TeamAdmin() {
  const { toast } = useApp();
  const [tab, setTab] = useState("Jamoa");
  const [team, setTeam] = useState(firstTeam);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("Barcha rollar");
  const [matrix, setMatrix] = useState(rights.map((row) => row[2]));
  const [invite, setInvite] = useState(false);
  const [mail, setMail] = useState("");
  const [newRole, setNewRole] = useState<string>("Support");
  const [page, setPage] = useState(1);
  const rows = team.filter((person) => (role === "Barcha rollar" || person.role === role) && `${person.name} ${person.mail}`.toLowerCase().includes(query.toLowerCase()));
  const secured = team.filter((person) => person.twofa).length;
  const teamCard = (
    <Card className="flex min-h-[580px] flex-col p-2">
      <div className="px-1 pt-1.5"><CardTitle icon={Users} title={`Jamoa a'zolari (${team.length})`} text="Platformaning ichki jamoasi." right={<Btn tone="primary" className="!px-3" onClick={() => setInvite(true)}><Plus className="size-4" /> Taklif qilish</Btn>} /></div>
      <div className="mb-2 mt-4 flex gap-2"><SearchBox placeholder="A'zo nomi yoki email..." value={query} onChange={setQuery} className="!h-[29px] flex-1" /><FilterSelect options={["Barcha rollar", ...roles]} value={role} onChange={setRole} className="w-[122px]" /></div>
      <ul className="flex-1 max-sm:overflow-x-auto">{rows.map((person) => <li key={person.mail} className="flex h-[52.5px] max-sm:min-w-[376px] items-center gap-1.5 border-t border-[#eaf0f8] text-[10px] text-ink"><Face person={person} size={30} /><span className="w-[100px] whitespace-nowrap leading-tight"><b className="block text-[12px]">{person.name}</b><span className="tracking-tight">{person.mail}</span></span><span className="ml-auto"><RoleTag role={person.role} /></span><span className={cn("inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px]", person.twofa ? "bg-[#def8e7] text-[#0a6a32]" : "bg-[#e9eef8]")}><CircleCheck className="size-3" /> 2FA</span><span className="w-[76px] whitespace-nowrap leading-snug">So&apos;nggi kirish<br />{person.seen}</span><button aria-label={`${person.name} amallari`} onClick={() => toast("info", person.mail)}><MoreHorizontal className="size-4" /></button></li>)}</ul>
      <div className="flex items-center justify-between px-1 py-2 text-[12.5px] text-ink"><span>Jami: <b>{team.length}</b> ta a&apos;zo</span><span className="inline-flex items-center gap-2 rounded-[8px] bg-[#def8e7] px-2 py-1 font-medium text-[#0a6a32]"><Shield className="size-4" /> 2FA yoqilgan: {secured} ({Math.round((secured / team.length) * 100)}%)</span></div>
    </Card>
  );
  const rightsCard = (
    <Card className="min-h-[580px] p-2">
      <div className="flex gap-2.5 px-1 pt-1.5"><Shield className="size-7 shrink-0 text-primary" /><div className="flex-1"><h2 className="text-[15.5px] font-bold text-ink">Rollar va ruxsatlar</h2><p className="text-[11.5px] leading-tight text-body">Jamoa rollari va ularning platformadagi ruxsatlarini sozlang.</p></div><ChevronDown className="size-5" /></div>
      <table className="mt-4 w-full text-[11px] text-ink"><thead><tr><th className="text-left text-[11.5px] font-semibold">Ruxsatlar</th>{roles.map((name, index) => { const Icon = roleLook[name].icon; return <th key={name} className="h-[58px] w-[40px] text-center text-[9.6px] font-medium leading-tight tracking-[-0.04em]" style={{ background: ["#f1e8ff", "#eaf2ff", "#fff1e0", "#eefbf2"][index] }}><Icon className="mx-auto mb-1 size-[17px]" style={{ color: ["#7a1fe0", "#0060ff", "#ef6a0b", "#12a150"][index] }} />{name}</th>; })}</tr></thead><tbody>{rights.map(([name, hint], row) => <tr key={name} className="h-[52px] border-t border-[#eaf0f8]"><td className="pr-1 leading-tight"><span className="font-medium">{name}</span><span className="block text-[9.5px] text-body">{hint}</span></td>{roles.map((item, col) => <td key={item} style={{ background: ["#f9f5ff", "#fff", "#fffaf3", "#f7fdf9"][col] }}><button role="checkbox" aria-checked={matrix[row][col]} aria-label={`${name}: ${item}`} disabled={col === 0} onClick={() => setMatrix((curr) => curr.map((line, r) => (r === row ? line.map((on, c) => (c === col ? !on : on)) : line)))} className={cn("mx-auto grid size-[16px] place-items-center rounded-[4px] border-[1.5px]", matrix[row][col] ? "border-primary bg-primary text-white" : "border-[#b3c0d8] bg-white")}>{matrix[row][col] ? <Check className="size-3" strokeWidth={3.2} /> : null}</button></td>)}</tr>)}</tbody></table>
    </Card>
  );
  const auditCard = (
    <Card className="flex min-h-[580px] min-w-0 flex-col p-2">
      <div className="px-1 pt-1"><CardTitle icon={Clock} title="Harakatlar tarixi (Audit log)" text="Platformadagi muhim amallar tarixi." /></div>
      <div className="my-2.5 flex gap-5"><DateFilter label="01 Dek 2026 – 31 Dek 2026" /><FilterSelect options={["Barcha amallar", "Kirishlar", "To'lovlar"]} className="w-[140px]" /></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[476px] text-[10.8px] leading-tight text-ink"><TableHead className="!bg-transparent !text-[11px] [&_th]:!px-1" cells={["Vaqt", "Kim", "Harakat", "Obyekt", "IP manzil", "Sabab"]} /><tbody>{audit.map((row) => <tr key={row.time} className="h-[43.5px] border-t border-[#eaf0f8]"><td className="w-[64px] px-1">{row.time}</td><td className="px-1"><span className="flex items-center gap-1.5"><Face person={firstTeam[row.who]} size={26} /><span className="font-semibold">{firstTeam[row.who].name}<span className="block"><RoleTag small role={firstTeam[row.who].role} /></span></span></span></td><td className="max-w-[124px] px-1"><span className="flex items-center gap-1.5"><row.icon className="size-4 shrink-0" style={{ color: row.color }} /> {row.act}</span></td><td className="max-w-[60px] px-1">{row.obj}</td><td className="px-1">{row.ip}</td><td className="max-w-[76px] px-1">{row.why}</td></tr>)}</tbody></table></div>
      <Pager total={<>Jami: <b>1 248</b></>} pages={63} page={page} onPage={setPage} className="mt-auto !gap-x-2 pt-3 !text-[11px]" />
    </Card>
  );
  return (
    <AdminShell icon={Users} title="Jamoa, rollar va harakatlar tarixi" subtitle="Platforma jamoasini boshqaring, rollar va ruxsatlarni sozlang, barcha harakatlarni nazorat qiling." search="A'zo, harakat, obyekt yoki IP...">
      <div className="flex flex-wrap items-center gap-2.5 pb-1"><div className="flex rounded-[10px] border border-[#dbe6fb] bg-white text-[13.5px] font-semibold">{([["Jamoa", Users], ["Rollar", Shield], ["Harakatlar tarixi", Clock]] as [string, LucideIcon][]).map(([name, Icon]) => <button key={name} onClick={() => setTab(name)} className={cn("inline-flex h-[35px] items-center gap-2.5 rounded-[9px] px-6", tab === name ? "bg-primary text-white" : "text-ink")}><Icon className="size-[18px]" /> {name}</button>)}</div><PdfButton className="ml-auto !h-[36px]" /><ExcelButton name="jamoa" className="!h-[36px]" rows={[["Ism", "Email", "Rol", "2FA"], ...team.map((person) => [person.name, person.mail, person.role, person.twofa ? "Ha" : "Yo'q"])]} /></div>
      {tab === "Jamoa" ? <div className="grid items-stretch gap-1.5 xl:grid-cols-[384px_246px_1fr]">{teamCard}{rightsCard}{auditCard}</div> : tab === "Rollar" ? rightsCard : auditCard}
      <Modal open={invite} onClose={() => setInvite(false)} title="Jamoaga taklif qilish" width={420} footer={<><Btn tone="dark" onClick={() => setInvite(false)}>Bekor qilish</Btn><Btn tone="primary" disabled={!/^\S+@\S+\.\S+$/.test(mail)} onClick={() => { setTeam((curr) => [...curr, { name: mail.split("@")[0], mail, role: newRole as Role, twofa: false, seen: "Taklif kutilmoqda" }]); setInvite(false); setMail(""); toast("success", "A'zo ro'yxatga qo'shildi"); }}>Taklif qilish</Btn></>}>
        <label className="block text-[13px] font-medium text-ink">Email<input type="email" value={mail} onChange={(event) => setMail(event.target.value)} className="mt-1 h-10 w-full rounded-[9px] border border-[#cbd7ee] px-3 outline-none focus:border-primary" /></label><FilterSelect label="Rol" options={roles} value={newRole} onChange={setNewRole} className="mt-3" />
      </Modal>
    </AdminShell>
  );
}

/* 98 — system health */
const hours = ["16:00", "18:00", "20:00", "22:00", "00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00"];
const series = (values: number[]) => values.map((value, index) => ({ value, label: index % 2 === 0 ? (hours[index / 2] ?? "") : "" }));
const speed = [1, 1, 1.2, 1.05, 1.05, 1, 1.15, 1, 0.9, 1.15, 1.1, 1.3, 1.2, 1.5, 1.35, 1.2, 1.5, 1.7, 1.75, 2.2, 2.65, 2.8, 2.4, 1.9, 1.6];
const faults = [0.2, 0.3, 0.2, 0.28, 0.2, 0.22, 0.35, 0.24, 0.34, 0.25, 0.3, 0.46, 0.36, 0.4, 0.5, 0.4, 0.38, 0.66, 0.42, 0.8, 0.78, 0.95, 1.86, 0.82, 0.7];

export function SystemAdmin() {
  const { toast } = useApp();
  const router = useRouter();
  const [solved, setSolved] = useState(false);
  const [detail, setDetail] = useState<string | null>(null);
  const ok = <Pill icon={CircleCheck}>Normal</Pill>;
  const services: [LucideIcon, string, string, string, ReactNode][] = [[Database, "#0060ff", "Saytlar (hosting)", "326 ta sayt faol", ok], [Database, "#12a150", "Baza", "PostgreSQL • 12 ms", ok], [CreditCard, "#ef7d0b", "To'lov tizimlari", "Javob vaqti: 2.8 s (odatda 0.8 s)", solved ? ok : <Pill key="w" tone="orange" icon={AlertTriangle}>Diqqat</Pill>], [MessageSquareMore, "#12a150", "SMS", "Yuborish: 98.7%", ok], [Send, "#0060ff", "Telegram bot", "Uptime: 99.98%", ok], [Cpu, "#0060ff", "AI xizmati", "Javob vaqti: 1.2 s", ok], [Mic, "#0060ff", "Ovoz xizmati", "RTT: 420 ms • Muvaffaqiyat: 99.4%", ok], [Layers, "#12a150", "Zaxira nusxa", "Oxirgi: bugun 03:00 • Saqlangan", ok]];
  const errors: [string, string, LucideIcon, string, string, string, boolean][] = [["14:32", "To'lov tizimi", CreditCard, "bg-[#fff0dc] text-[#a04d00]", "Click API: javob vaqti oshgan (timeout, 2.8 s)", "183 ta", true], ["12:17", "AI xizmati", Cpu, "bg-[#ffe4e7] text-[#b3122a]", "AI API: vaqtinchalik 502 (Bad Gateway)", "27 ta", true], ["09:48", "Ovoz xizmati", Mic, "bg-[#fff0dc] text-[#a04d00]", "TTS: ba'zi so'rovlarda xato (5xx)", "14 ta", true], ["03:05", "Baza", Database, "bg-[#ffe4e7] text-[#b3122a]", "Replikatsiya kechikishi (lag: 18 s)", "0 ta", false], ["Kecha, 23:41", "SMS", MessageSquareMore, "bg-[#fff0dc] text-[#a04d00]", "Operatorda vaqtinchalik uzilish (3 daqiqa)", "56 ta", true]];
  return (
    <AdminShell icon={Activity} title="Tizim holati — System Health" subtitle="Platforma xizmatlarining real vaqt rejimidagi holati, ishlash ko'rsatkichlari va xatolar." tools={<div className="flex gap-3.5 max-lg:hidden"><DateFilter label="Oxirgi 24 soat" /><span className="inline-flex h-[33px] items-center gap-2 whitespace-nowrap rounded-[8px] border border-[#cbd7ee] bg-white px-3 text-[12.5px] font-medium text-ink"><span className="size-2 rounded-full bg-[#12a150]" /> Avto yangilash: 30 sn</span></div>}>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{services.map(([Icon, color, name, text, state]) => <Card key={name} className="relative flex h-[64px] items-center gap-3 px-3.5"><span className="grid size-[42px] shrink-0 place-items-center rounded-full" style={{ color, background: `${color}12` }}><Icon className="size-[27px]" strokeWidth={1.8} /></span><span className="min-w-0 pb-1 text-[12px] text-ink"><b className="block text-[14px] leading-relaxed">{name}</b><span className="block truncate">{text}</span></span><span className="absolute right-2.5 top-2.5">{state}</span></Card>)}</div>
      {!solved ? <div className="flex flex-wrap items-center gap-4 rounded-[12px] border border-[#ffdfae] bg-[linear-gradient(90deg,#fff6e6,#ffefd0)] px-4 py-2"><AlertTriangle className="size-9 text-[#ef6a0b]" /><div className="mr-auto text-[12.5px] text-ink"><b className="text-[17.5px] text-[#8f1420]">To&apos;lov tizimi sekin ishlamoqda — 14:05 dan beri</b><br />Click / Payme integratsiyalarida javob vaqti oshgan (o&apos;rtacha 2.8 s). To&apos;lovlar qabul qilinmoqda, lekin sekinroq.</div><Btn onClick={() => router.push("/admin/elonlar")}><Megaphone className="size-[18px] text-primary" /> Mijozlarga e&apos;lon qilish</Btn><Btn tone="green" onClick={() => { setSolved(true); toast("success", "Muammo hal qilindi deb belgilandi"); }}><Check className="size-[18px]" /> Hal qilindi</Btn></div> : null}
      <div className="grid gap-3 xl:grid-cols-2">
        <Card className="p-3 pb-1"><CardTitle icon={Gauge} title="Javob vaqti (Response Time)" right={<Pill dot={false}>O&apos;rtacha: 1.24 s ↓</Pill>} /><AreaChart data={series(speed)} ticks={[0, 0.5, 1, 1.5, 2, 2.5, 3]} format={(value) => `${value.toFixed(1)} s`} compare={speed.map(() => 1)} active={21} tip={{ title: "Bugun, 14:30", text: "2.8 s" }} height={158} width={540} /></Card>
        <Card className="p-3 pb-1"><CardTitle icon={AlertTriangle} tone="text-[#e8112d]" title="Xatoliklar ulushi (Error Rate)" right={<Pill dot={false}>O&apos;rtacha: 0.37% ↓</Pill>} /><AreaChart data={series(faults)} ticks={[0, 0.5, 1, 1.5, 2, 2.5]} format={(value) => `${value.toFixed(1)}%`} color="#f5363f" active={22} tip={{ title: "Bugun, 14:30", text: "1.86%" }} height={158} width={540} /></Card>
      </div>
      <div className="grid gap-2.5 xl:grid-cols-[1.8fr_1fr]">
        <Card className="overflow-x-auto p-3 pb-1.5"><CardTitle icon={AlertTriangle} tone="text-[#e8112d]" title="Oxirgi xatolar" /><table className="mt-2 w-full min-w-[620px] text-[12px] text-ink"><TableHead cells={["Vaqt", "Xizmat", "Xabar (xato tavsifi)", "Ta'sirlangan mijozlar", "Amallar"]} /><tbody>{errors.map(([time, name, Icon, tone, text, count, bad]) => <tr key={time} className="h-[31px] border-b border-[#eaf0f8] last:border-0"><td className="pl-3.5">{time}</td><td className="px-2"><span className={cn("inline-flex items-center gap-2 rounded-[7px] px-2 py-1", tone)}><Icon className="size-4" /> {name}</span></td><td className="px-2">{text}</td><td className="px-2"><Pill dot={false} tone={bad ? "red" : "green"}>{count}</Pill></td><td className="px-2"><Btn size="sm" className="!h-[23px] !text-primary" onClick={() => setDetail(`${name}: ${text}. Ta'sirlangan: ${count}.`)}>Batafsil</Btn></td></tr>)}</tbody></table></Card>
        <Card className="p-3"><CardTitle icon={Activity} title="Tizim ko'rsatkichlari (real vaqt)" /><div className="mt-3 space-y-[14px] text-[12px] text-ink">{([[Cpu, "CPU", 42, "42%"], [MemoryStick, "RAM", 61, "61% (9.8 / 16 GB)"], [HardDrive, "Disk", 58, "58% (290 / 500 GB)"], [Network, "Tarmoq", 50, "↑ 24.6 MB/s  ↓ 8.4 MB/s"]] as [LucideIcon, string, number, string][]).map(([Icon, name, pct, text]) => <div key={name} className="grid grid-cols-[20px_44px_1fr_132px] items-center gap-2"><Icon className="size-[19px]" /><b className="font-medium">{name}</b><span className="h-[9px] overflow-hidden rounded-full bg-[#d4ddee]"><span className="block h-full rounded-full bg-[#12a12f]" style={{ width: `${pct}%` }} /></span><span className="whitespace-nowrap text-right">{text}</span></div>)}<div className="flex items-center gap-2"><Clock className="size-[19px]" /><b className="w-[60px] font-medium">Uptime</b><span className="rounded-full bg-[#def8e7] px-3 py-1 text-[12.5px] text-[#0a6a32]"><b>99.98%</b> (oxirgi 30 kun)</span></div></div></Card>
      </div>
      <Modal open={Boolean(detail)} onClose={() => setDetail(null)} title="Xato tafsiloti" width={440}><p className="text-[13.5px] leading-relaxed text-body">{detail}</p></Modal>
    </AdminShell>
  );
}

/* 99 — platform settings */
const settingGroups: [string, string, LucideIcon][] = [["Umumiy", "Platforma nomi, logo, til, vaqt zonasi", Settings], ["To'lov tizimlari", "Click, Payme, Uzum integratsiyasi", CreditCard], ["SMS", "SMS provayder va shablonlar", MessageSquareMore], ["Telegram bot", "Bot, token va buyruqlar sozlamasi", Send], ["AI va ovoz", "AI model, limitlar, TTS/STT", Cpu], ["Domen va hosting", "Asosiy domen, SSL va hosting", Globe], ["Huquqiy hujjatlar", "Oferta, maxfiylik siyosati va boshqalar", FileText], ["Zaxira", "Ma'lumotlar zaxirasi va tiklash", Database]];
const providers = [{ name: "Click", text: "Click.uz orqali onlayn to'lovlar", id: "1234567", test: false, look: "bg-[#0a7cff]", letter: "C" }, { name: "Payme", text: "Payme.uz orqali to'lovlar", id: "PM-987654", test: true, look: "bg-[#14c9b8] italic", letter: "P" }, { name: "Uzum", text: "Uzum Pay orqali to'lovlar", id: "UZM-445566", test: false, look: "bg-[#7000ff]", letter: "U" }];

export function SettingsAdmin() {
  const { toast } = useApp();
  const [group, setGroup] = useState("To'lov tizimlari");
  const [rows, setRows] = useState(providers);
  const [shown, setShown] = useState<string | null>(null);
  const [dirty, setDirty] = useState(true);
  const [doc, setDoc] = useState<string | null>(null);
  const payments = group === "To'lov tizimlari";
  const legal = payments || group === "Huquqiy hujjatlar";
  const meta = settingGroups.find(([name]) => name === group)!;
  const GroupIcon = meta[2];
  return (
    <AdminShell icon={Settings} title="Platforma sozlamalari" subtitle="Platformaning asosiy parametrlari, integratsiyalar va huquqiy sozlamalar." search="Sozlama, integratsiya yoki modulni qidiring..." contentClassName="px-[10px] pt-3">
      <div className="grid items-start gap-3 lg:grid-cols-[224px_1fr]">
        <Card className="divide-y divide-[#eaf0f8] p-1">{settingGroups.map(([name, text, Icon]) => <button key={name} onClick={() => setGroup(name)} className={cn("flex min-h-[60px] w-full items-center gap-3.5 rounded-[9px] px-3 py-2 text-left", group === name ? "bg-primary text-white" : "text-ink hover:bg-[#f3f7ff]")}><Icon className={cn("size-[24px] shrink-0", group === name ? "" : "text-[#0b2fa8]")} strokeWidth={1.8} /><span className="text-[13.5px] font-semibold">{name}<span className="block text-[11px] font-normal leading-tight">{text}</span></span></button>)}</Card>
        <div className="space-y-3">
          {payments ? (
            <Card className="p-3"><div className="flex items-center gap-3"><CreditCard className="size-9 text-primary" strokeWidth={1.8} /><div><h2 className="text-[19px] font-extrabold leading-tight text-ink">To&apos;lov tizimlari</h2><p className="text-[12.5px] text-body">Platformadagi to&apos;lovlarni qabul qilish uchun to&apos;lov provayderlarini sozlang.</p></div></div>
              <div className="mt-3.5 space-y-2">{rows.map((row) => <div key={row.name} className="flex min-h-[77px] flex-wrap items-center gap-x-4 gap-y-2 rounded-[12px] border border-[#dfe8f8] px-3 py-2 text-[12px] text-ink"><span className={cn("grid size-[48px] shrink-0 place-items-center rounded-[12px] text-[30px] font-black text-white", row.look)}>{row.letter}</span><span className="w-[98px] leading-snug"><b className="block text-[16px]">{row.name}</b>{row.text}</span><Pill icon={Check} className="!py-1">Ulangan</Pill><label className="font-medium">Merchant ID<span className="mt-1 flex h-[30px] w-[140px] items-center rounded-[8px] border border-[#cbd7ee] px-2.5"><input value={row.id} onChange={(event) => { setRows((curr) => curr.map((item) => (item.name === row.name ? { ...item, id: event.target.value } : item))); setDirty(true); }} className="min-w-0 flex-1 outline-none" /><button type="button" aria-label="Nusxa olish" onClick={() => { navigator.clipboard.writeText(row.id); toast("success", "Merchant ID nusxalandi"); }}><Copy className="size-4" /></button></span></label><label className="font-medium">Secret key<span className="mt-1 flex h-[30px] w-[152px] items-center rounded-[8px] border border-[#cbd7ee] px-2.5"><input type={shown === row.name ? "text" : "password"} defaultValue="demo-kalit" onChange={() => setDirty(true)} className="min-w-0 flex-1 outline-none" /><button type="button" aria-label="Kalitni ko'rsatish" onClick={() => setShown(shown === row.name ? null : row.name)}>{shown === row.name ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</button></span></label><span className="ml-auto border-l border-[#dfe8f8] pl-5 font-medium">Test rejimi<span className="mt-1.5 block"><Switch checked={row.test} onChange={(next) => { setRows((curr) => curr.map((item) => (item.name === row.name ? { ...item, test: next } : item))); setDirty(true); }} /></span></span><Btn className="!h-[31px]" onClick={() => toast(row.id.trim() ? "success" : "error", row.id.trim() ? `${row.name}: demo tekshiruv muvaffaqiyatli` : "Merchant ID kiriting")}><FlaskConical className="size-4 text-primary" /> Tekshirish</Btn></div>)}</div>
              <div className="mt-2.5 flex items-center gap-4 rounded-[10px] bg-[#e0ebff] px-3.5 py-2 text-[12.5px] text-ink"><Info className="size-5 text-primary" /><span><b>Eslatma:</b> Test rejimi faqat sinov (development) uchun ishlatiladi. Asosiy to&apos;lovlar uchun uni o&apos;chirib qo&apos;ying.</span></div></Card>
          ) : null}
          {legal ? (
            <Card className="p-3"><div className="flex items-center gap-3"><FileText className="size-9 text-primary" strokeWidth={1.8} /><div><h2 className="text-[19px] font-extrabold leading-tight text-ink">Huquqiy hujjatlar</h2><p className="text-[12.5px] text-body">Platforma foydalanuvchilari uchun majburiy hujjatlar (shartnoma, maxfiylik va boshqalar).</p></div></div><div className="mt-3.5 grid gap-2.5 xl:grid-cols-2">{([["Oferta", "v1.4", "Foydalanish shartlari, huquq va majburiyatlar.", "10.12.2026, 11:24", FileText], ["Maxfiylik siyosati", "v1.3", "Shaxsiy ma'lumotlarni yig'ish, saqlash va himoya qilish siyosati.", "08.12.2026, 17:40", Shield]] as [string, string, string, string, LucideIcon][]).map(([name, version, text, time, Icon]) => <div key={name} className="flex items-start gap-3 rounded-[11px] border border-[#dfe8f8] p-3 text-[11.5px] text-ink"><div className="min-w-0 flex-1"><div className="flex gap-3"><span className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-[#e6f0ff] text-primary"><Icon className="size-6" /></span><span><b className="mr-2.5 text-[14px]">{name}</b><Pill dot={false} className="!py-px">{version}</Pill><span className="mt-1 block">{text}</span></span></div><div className="mt-3 flex items-center gap-4">Oxirgi tahrir: {time} <Pill icon={CircleCheck} className="!py-px">Nashrda</Pill></div></div><div className="w-[104px] space-y-2"><Btn className="!h-[28px] w-full !text-[12.5px]" onClick={() => setDoc(`${name} (${version})`)}><Eye className="size-4" /> Ko&apos;rish</Btn><Btn className="!h-[28px] w-full !text-[12.5px]" onClick={() => { setDirty(true); toast("info", `${name} tahrirlash uchun ochildi`); }}><Pencil className="size-4 text-primary" /> Tahrirlash</Btn></div></div>)}</div></Card>
          ) : (
            <Card className="min-h-[300px] p-4"><div className="flex items-center gap-3"><GroupIcon className="size-9 text-primary" strokeWidth={1.8} /><div><h2 className="text-[19px] font-extrabold leading-tight text-ink">{group}</h2><p className="text-[12.5px] text-body">{meta[1]}</p></div></div><label className="mt-5 block max-w-[420px] text-[13px] font-medium text-ink">Nomi<input defaultValue={`Sayt Studio — ${group}`} onChange={() => setDirty(true)} className="mt-1.5 h-9 w-full rounded-[9px] border border-[#cbd7ee] px-3 outline-none focus:border-primary" /></label><div className="mt-4 flex items-center gap-3 text-[13px] text-ink"><Switch checked onChange={() => setDirty(true)} /> Bo&apos;lim yoqilgan</div></Card>
          )}
        </div>
      </div>
      <div className="sticky bottom-0 z-10 -mx-[10px] mt-2.5 flex min-h-[70px] items-center gap-5 max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-2 max-sm:py-3 max-sm:[&>span+span]:w-[75%] rounded-t-[12px] border border-[#e3ebf9] bg-white px-5 text-ink"><span className={cn("grid size-[30px] place-items-center rounded-full", dirty ? "bg-[#def8e7] text-[#0a8a3e]" : "bg-slate-100 text-slate-400")}><Check className="size-5" strokeWidth={3} /></span><span className="mr-auto text-[12px]"><b className="block text-[13.5px]">{dirty ? "Sozlamalarda o'zgarishlar mavjud" : "Barcha o'zgarishlar saqlangan"}</b>{dirty ? "Saqlamasangiz, kiritilgan sozlamalar yo'qoladi." : "Yangi o'zgarish yo'q."}</span><Btn size="lg" tone="dark" disabled={!dirty} className="!h-[36px]" onClick={() => { setRows(providers); setDirty(false); }}><RefreshCw className="size-[18px]" /> Bekor qilish</Btn><Btn size="lg" tone="primary" disabled={!dirty} className="!h-[36px]" onClick={() => { setDirty(false); toast("success", "Sozlamalar saqlandi"); }}><Save className="size-[18px]" /> O&apos;zgarishlarni saqlash</Btn></div>
      <Modal open={Boolean(doc)} onClose={() => setDoc(null)} title={doc ?? ""} width={480}><p className="text-[13.5px] leading-relaxed text-body">Hujjat matni hali kiritilmagan. Tasdiqlangan yuridik matnni “Tahrirlash” orqali joylang.</p></Modal>
    </AdminShell>
  );
}

/* 100 — support mode */
export function SupportGate() {
  const { support, setSupport, toast } = useApp();
  const router = useRouter();
  const client = support?.client ?? "ModaUZ";
  const [entered, setEntered] = useState(false);
  const [reason, setReason] = useState(support?.reason.includes("—") ? support.reason : `${support?.reason ?? "#SUP-7842"} — To'lov muammosi`);
  const [edit, setEdit] = useState(support?.permission !== "view");
  const [device, setDevice] = useState(0);
  const [active, setActive] = useState("Bosh sahifa");
  const [tab, setTab] = useState("Blok");
  const [hero, setHero] = useState({ title: "Qishki kolleksiya", text: "Issiq, zamonaviy va qulay kiyimlar", button: "Katalogni ko'rish", link: "/katalog" });
  const [image, setImage] = useState(true);
  const [sections, setSections] = useState<Record<string, boolean>>({ Kontent: true, "Fon rasmi": true });
  const leave = () => { setSupport(null); router.push("/admin/mijozlar"); };
  const locked = !entered || !edit;
  const groups: [string, [string, LucideIcon][]][] = [["Sahifalar", [["Bosh sahifa", Home], ["Katalog", LayoutGrid], ["Aksiya", Tag], ["Biz haqimizda", Info], ["Aloqa", Phone]]], ["Dizayn", [["Shablon", Palette], ["Ranglar", Droplet], ["Shriftlar", Type], ["Tugmalar", Monitor]]], ["Sozlamalar", [["Umumiy", Settings], ["To'lovlar", CreditCard], ["Yetkazib berish", Truck], ["Integratsiyalar", Puzzle]]]];
  const field = "mt-1 h-[29px] w-full rounded-[8px] border border-[#cbd7ee] bg-white px-2.5 text-[12px] outline-none focus:border-primary disabled:bg-white";
  const Fold = ({ name, icon: Icon, children }: { name: string; icon: LucideIcon; children?: ReactNode }) => <div className="border-t border-[#eaf0f8] py-2.5"><button onClick={() => setSections((curr) => ({ ...curr, [name]: !curr[name] }))} className="flex w-full items-center gap-2.5 text-[12.5px] font-semibold"><Icon className="size-4" /> {name} {sections[name] ? <ChevronUp className="ml-auto size-4" /> : <ChevronDown className="ml-auto size-4" />}</button>{sections[name] ? children ?? <p className="mt-2 text-[11.5px] text-body">Standart sozlama ishlatilmoqda.</p> : null}</div>;
  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#0b1730]">
      <style>{`nextjs-portal{display:none!important}`}</style>
      {!entered ? <><div aria-hidden className="pointer-events-none max-lg:hidden"><AdminSidebar dim /></div><div className="w-[153px] shrink-0 max-lg:hidden" /></> : null}
      {!entered ? (
        <form className="absolute left-[86px] top-1/2 z-40 w-[250px] -translate-y-[58%] rounded-[15px] bg-white p-4 text-ink shadow-[0_24px_70px_rgba(0,0,0,0.45)] max-lg:fixed max-lg:left-1/2 max-lg:w-[330px] max-lg:-translate-x-1/2" onSubmit={(event) => { event.preventDefault(); setSupport({ client, reason, permission: edit ? "edit" : "view" }); setEntered(true); }}>
          <div className="flex items-start justify-between"><span className="grid size-[48px] place-items-center rounded-[10px] bg-[#dfebff] text-primary"><Headphones className="size-8" /></span><button type="button" aria-label="Yopish" onClick={leave}><X className="size-5" /></button></div>
          <h1 className="mt-2.5 text-[18px] font-extrabold leading-[1.25]">{client} akkauntiga kirasizmi?</h1><p className="mt-1 text-[10.5px] leading-snug text-body">Support rejimida mijoz akkauntiga kirib, muammoni ko&apos;rish va hal qilish imkoniga ega bo&apos;lasiz.</p>
          <label className="mt-3.5 block text-[11.5px] font-semibold">Sabab (murojaat raqami) <span className="text-[#dc1c33]">*</span><input required value={reason} onChange={(event) => setReason(event.target.value)} className={field} /></label>
          <div className="mt-3.5 text-[11.5px] font-semibold">Ruxsat <span className="text-[#dc1c33]">*</span></div>
          {([[false, "Faqat ko'rish", "Ma'lumotlarni ko'rish, tekshirish (o'zgartirishsiz).", Eye], [true, "Tahrirlash", "Ko'rish va zarur o'zgarishlarni kiritish.", Pencil]] as const).map(([value, name, text, Icon]) => <button type="button" role="radio" aria-checked={edit === value} key={name} onClick={() => setEdit(value)} className={cn("mt-1.5 flex w-full gap-2.5 rounded-[9px] border px-2.5 py-2 text-left", edit === value ? "border-primary bg-[#e8f1ff]" : "border-[#e3ebf9]")}><span className={cn("mt-0.5 size-[14px] shrink-0 rounded-full", edit === value ? "border-[4.5px] border-primary bg-white" : "border border-[#9fb0cf]")} /><Icon className="size-[17px] shrink-0" /><span className="text-[11.5px] font-semibold">{name}<span className="block text-[10px] font-normal leading-snug text-body">{text}</span></span></button>)}
          <p className="mt-4 flex gap-2 rounded-[8px] bg-[#e8f1ff] px-2 py-2 text-[9.5px] leading-snug"><Info className="size-4 shrink-0 text-primary" /> Barcha harakatlar tizimda qayd etiladi va mijozga support rejimi yoqilgani haqida xabar yuboriladi.</p>
          <div className="mt-4 grid grid-cols-[1fr_1.25fr] gap-2"><Btn tone="dark" className="!h-[38px] !px-2 !text-[12.5px]" onClick={leave}>Bekor qilish</Btn><button type="submit" className="flex h-[38px] items-center justify-center gap-2 rounded-[9px] bg-primary text-[13px] font-semibold text-white"><LogIn className="size-[17px]" /> Kirish</button></div>
        </form>
      ) : null}
      <main className={cn("flex min-h-full min-w-0 flex-1 flex-col overflow-hidden bg-white text-ink", !entered && "lg:rounded-[10px]")}>
        <div className="flex min-h-[59px] items-center gap-4 bg-[linear-gradient(180deg,#ff7a12,#ff5f00)] px-6 text-[14.5px] text-white"><Headphones className="size-8 shrink-0" /><span className="mr-auto"><b className="text-[16.5px]">Support rejimi:</b> &nbsp;Siz {client} akkauntidasiz • Barcha harakatlar yozib boriladi • Mijozga xabar berildi</span><button onClick={leave} className="inline-flex h-[36px] items-center gap-2 rounded-[8px] bg-white px-4 font-semibold text-[#e0450a]"><LogOut className="size-5" /> Chiqish</button></div>
        <div className="flex h-[74px] shrink-0 items-center gap-4 px-5"><span className="grid size-[41px] place-items-center rounded-[10px] bg-[#f0e6ff] text-[#5b1fa8]"><Store className="size-6" /></span><div><div className="flex items-center gap-3 text-[20px] font-extrabold leading-tight">{client} <Pill dot={false}>Faol</Pill></div><span className="inline-flex items-center gap-1.5 text-[12.5px]">modauz.uz <ExternalLink className="size-3.5" /></span></div><div className="mx-auto flex rounded-[10px] border border-[#dbe6fb] p-[3px]">{[Monitor, Tablet, Smartphone].map((Icon, index) => <button key={index} aria-label={["Kompyuter", "Planshet", "Telefon"][index]} onClick={() => setDevice(index)} className={cn("grid h-[30px] w-[45px] place-items-center rounded-[7px]", device === index && "bg-primary text-white")}><Icon className="size-[19px]" /></button>)}</div><Btn size="lg" className="!h-[38px] max-md:hidden" onClick={() => window.open("/s/moda-uz", "_blank")}><Eye className="size-[18px]" /> Oldindan ko&apos;rish</Btn><Btn size="lg" tone="primary" className="!h-[38px]" disabled={entered && !edit} onClick={() => toast(entered ? "success" : "info", entered ? "O'zgarishlar nashr qilindi" : "Avval support rejimiga kiring")}><Upload className="size-[18px]" /> Nashr qilish</Btn><MoreVertical className="size-5" /></div>
        <div className="grid min-h-0 flex-1 grid-cols-[148px_1fr_228px] gap-2 px-3 max-md:grid-cols-1">
          <aside className="rounded-t-[11px] border border-[#e8eefa] p-2 max-md:hidden">{groups.map(([name, items], index) => <div key={name} className={cn("pb-2", index > 0 && "border-t border-[#eaf0f8] pt-2.5")}><div className="flex items-center justify-between px-1.5 pb-1.5 pt-1 text-[12px] font-semibold">{name}{index === 0 ? <Plus className="size-4" /> : null}</div>{items.map(([label, Icon]) => <button key={label} onClick={() => setActive(label)} className={cn("flex h-[31px] w-full items-center gap-2.5 whitespace-nowrap rounded-[7px] px-2 text-[12px]", active === label && "bg-[#dfebff] font-medium text-primary")}><Icon className="size-[17px]" /> {label}</button>)}</div>)}</aside>
          <section className="min-w-0 overflow-hidden border-x border-[#e8eefa] px-3 pt-3"><div className="mx-auto transition-all" style={{ maxWidth: ["100%", "420px", "300px"][device] }}>
            <div className="flex h-[46px] items-center px-3 text-[10px]"><b className="text-[15px]">{client}</b><nav className="mx-auto flex gap-5 max-xl:gap-3">{device === 0 ? ["Bosh sahifa", "Katalog", "Aksiya", "Biz haqimizda", "Aloqa"].map((name) => <span key={name} className="whitespace-nowrap">{name}</span>) : null}</nav><span className="flex items-center gap-3"><Search className="size-4" /><Heart className="size-4" /><span className="relative"><ShoppingCart className="size-[17px]" /><span className="absolute -right-2 -top-2 rounded-full bg-primary px-1 text-[9px] text-white">3</span></span></span></div>
            <div className="relative h-[260px] overflow-hidden rounded-[10px] bg-[#e7dad4]">{image ? <Image src="/design/adm/winter-woman.jpg" alt="" fill sizes="600px" className="object-contain object-right" /> : null}<div className="absolute inset-y-0 left-[38%] w-[26%] bg-[linear-gradient(90deg,#e7dad4_35%,transparent)]" /><div className="absolute inset-y-0 left-[7%] flex w-[48%] flex-col items-start justify-center"><span className="text-[13px]">Yangi kolleksiya</span><b className="mt-1 text-[clamp(22px,2.7vw,37px)] leading-[1.02] tracking-tight">{hero.title}</b><span className="mt-2 text-[12.5px]">{hero.text}</span><span className="mt-4 inline-flex h-[32px] items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#0f1426] px-4 text-[11.5px] text-white">{hero.button} <ArrowRight className="size-3.5" /></span></div></div>
            <div className="mt-3.5 grid grid-cols-5 gap-2.5">{[["ayol", "Ayollar kiyimi"], ["erkak", "Erkaklar kiyimi"], ["bola", "Bolalar kiyimi"], ["sumka", "Aksessuarlar"], ["poyabzal", "Poyabzal"]].map(([id, name]) => <div key={id} className="flex flex-col items-center rounded-[9px] bg-[#f4f4f7] px-1 py-2 text-center text-[10.5px] font-semibold leading-tight"><Image src={`/design/adm/c-${id}.jpg`} alt="" width={120} height={100} className="mb-1 h-[48px] w-auto object-contain mix-blend-multiply" />{name}</div>)}</div>
            <div className="mt-5 flex items-center justify-between"><b className="text-[17px]">Ommabop mahsulotlar</b><span className="inline-flex items-center gap-1 whitespace-nowrap text-[11.5px] text-primary">Barchasini ko&apos;rish <ArrowRight className="size-3.5" /></span></div>
            <div className="mt-3 grid grid-cols-4 gap-2.5">{[photos.sweater, photos.jacket, photos.hoodie, photos.bag].map((src, index) => <div key={index} className="relative h-[150px] overflow-hidden rounded-[9px] bg-[#f0eeee]"><Image src={src} alt="" fill sizes="160px" className="object-cover object-top" /><span className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-white"><Heart className="size-3" /></span></div>)}</div>
          </div></section>
          <aside className="px-2 max-md:hidden"><div className="grid grid-cols-3 border-b border-line text-[11.5px] font-medium">{["Blok", "Uslub", "Kengaytirilgan"].map((name) => <button key={name} onClick={() => setTab(name)} className={cn("relative h-[39px]", tab === name && "text-primary after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-primary")}>{name}</button>)}</div>
            {tab === "Blok" ? <><div className="flex items-center gap-2.5 py-3.5 text-[12.5px] font-semibold"><ImageIcon className="size-[17px]" /> Blok: Banner (Hero)</div>{Fold({ name: "Kontent", icon: NotebookPen, children: <div className="mt-2.5 space-y-2.5 text-[11.5px]">{([["title", "Sarlavha"], ["text", "Matn"], ["button", "Tugma matni"], ["link", "Havola"]] as const).map(([key, label]) => <label key={key} className="block">{label}<span className="relative block"><input disabled={locked} value={hero[key]} onChange={(event) => setHero((curr) => ({ ...curr, [key]: event.target.value }))} className={field} />{key === "link" ? <Link2 className="absolute right-2.5 top-[11px] size-4" /> : null}</span></label>)}</div> })}{Fold({ name: "Fon rasmi", icon: ImageIcon, children: <><div className="relative mt-2.5 h-[52px] overflow-hidden rounded-[8px] bg-[#e7dad4]">{image ? <Image src="/design/adm/winter-woman.jpg" alt="Banner foni" fill sizes="220px" className="object-contain object-right" /> : null}</div><div className="mt-2 flex gap-2"><Btn disabled={locked} tone="dark" size="sm" className="!h-[29px] flex-1" onClick={() => setImage(true)}><Upload className="size-4" /> Rasmni o&apos;zgartirish</Btn><Btn disabled={locked} aria-label="Rasmni o'chirish" tone="danger" size="sm" className="!h-[29px]" onClick={() => setImage(false)}><Trash2 className="size-4" /></Btn></div></> })}{Fold({ name: "Ko'rinish", icon: Eye })}{Fold({ name: "Animatsiya", icon: Activity })}</> : <p className="py-6 text-[12.5px] text-body">{tab} sozlamalari: blok standart uslubda.</p>}
          </aside>
        </div>
      </main>
    </div>
  );
}

/* 84 — client card */
export function AdminClient({ id }: { id: string }) {
  const client = adminClients.find((item) => item.id === id) ?? adminClients[0];
  const { setSupport, toast } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState("Umumiy");
  const [block, setBlock] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState("Barchasi");
  const [notes, setNotes] = useState([{ role: "Admin", time: "Bugun, 14:05", text: "Mijoz tarifi Biznes ga yangilandi.\nDomen ulandi, sayt to'liq ishlayapti." }, { role: "Support", time: "08.12.2026, 12:30", text: "Sayt dizayni bo'yicha yordam berildi.\nBanner va ranglar o'zgartirildi." }, { role: "Admin", time: "05.12.2026, 18:10", text: "Mijoz bilan telefon orqali gaplashildi.\nKampaniya uchun promo-kod kerak." }]);
  const moda = client.id === "a1";
  const planName = { start: "Start (1 oy)", biznes: "Biznes (12 oy)", pro: "Pro (12 oy)" }[client.plan];
  const price = { start: 89000, biznes: 720000, pro: 1490000 }[client.plan];
  const recent = [["10.12.2026, 11:05", "Click"], ["10.11.2026, 10:22", "Payme"], ["10.10.2026, 09:47", "Uzum"], ["10.09.2026, 14:20", "Naqd"]];
  const ledger = ([["ModaUZ", "Kiyim", "biznes", "(12 oy)", 720000, "Click", "10.12.2026, 11:05"], ["ParfumStore", "Atir", "start", "(1 oy)", 89000, "Payme", "09.12.2026, 16:40"], ["EvroDent Clinic", "Klinika", "biznes", "(12 oy)", 720000, "Uzum", "08.12.2026, 14:12"]] as const).filter((row) => method === "Barchasi" || row[5] === method);
  const receipt = (text: string) => toast("success", `Chek: ${text}`);
  const paid = <Pill>To&apos;langan</Pill>;
  return (
    <AdminShell title={client.name} header={<nav className="flex items-center gap-4 text-[14px] text-body"><Link href="/admin/mijozlar" className="inline-flex items-center gap-3"><ArrowLeft className="size-5" /> Mijozlar</Link><ChevronRight className="size-5" /><b className="font-medium text-ink">{client.name}</b></nav>} contentClassName="space-y-2 px-[14px] pb-3 pt-2">
      <Card className="flex flex-wrap items-center gap-3.5 px-3 py-2.5"><span className="grid size-[48px] place-items-center rounded-[12px] bg-primary text-white"><ShoppingBag className="size-7" /></span><div><h1 className="text-[22px] font-extrabold leading-tight text-ink">{client.name}</h1><p className="flex items-center gap-3 text-[12.5px] text-ink">Egasi: {moda ? "Azizbek Rahmonov" : client.owner}<span className="inline-flex items-center gap-1.5"><Phone className="size-4" /> {moda ? "+998 91 123 45 67" : client.phone}</span></p></div><PlanPill plan={client.plan} />{blocked ? <Pill tone="red">Bloklangan</Pill> : <Pill>Faol</Pill>}<div className="ml-auto flex flex-wrap gap-1.5 [&>button]:!px-2.5 [&>button]:!text-[12.5px]"><Btn tone="primary" onClick={() => { setSupport({ client: client.name, reason: "#SUP-7842", permission: "edit" }); router.push("/admin/support"); }}><ArrowUpRight className="size-[18px]" /> Support rejimida kirish</Btn><Btn onClick={() => router.push("/admin/tariflar")}><ArrowLeftRight className="size-4" /> Tarifni o&apos;zgartirish</Btn><Btn onClick={() => toast("success", "Muddat 30 kunga uzaytirildi")}><Calendar className="size-4" /> Muddatni uzaytirish</Btn><Btn tone="danger" onClick={() => (blocked ? setBlocked(false) : setBlock(true))}><Ban className="size-4" /> {blocked ? "Ochish" : "Bloklash"}</Btn></div></Card>
      <div className="flex w-fit max-w-full flex-wrap rounded-[11px] border border-[#e3ebf9] bg-white px-1 text-[13.5px] font-medium">{([["Umumiy", Home], ["Saytlar", Layers], ["To'lovlar", CreditCard], ["Murojaatlar", MessageSquareMore], ["Tarix", History]] as [string, LucideIcon][]).map(([name, Icon]) => <button key={name} onClick={() => setTab(name)} className={cn("relative inline-flex h-[39px] items-center gap-3 px-5", tab === name ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-primary" : "text-ink")}><Icon className="size-[19px]" /> {name}{name === "Murojaatlar" ? <span className="rounded-full bg-primary px-2 text-[11.5px] text-white">3</span> : null}</button>)}</div>
      {tab === "Umumiy" ? (
        <>
          <div className="grid items-start gap-2 xl:grid-cols-[1fr_336px]">
            <div className="space-y-2">
              <Card className="grid gap-4 p-2.5 md:grid-cols-[212px_1fr_232px]">
                <div className="overflow-hidden rounded-[11px] border border-[#dbe6fb] bg-[#eef4ff] p-1.5"><Image src={moda ? "/design/adm/t-moda.jpg" : "/design/adm/preview.jpg"} alt={`${client.name} sayti`} width={420} height={320} className="h-[148px] w-full rounded-[7px] object-cover object-left" /></div>
                <div className="text-[12.5px] text-ink"><b className="text-[15.5px]">{client.name} sayti</b><div className="mt-1 flex flex-wrap items-center gap-2"><a href={`https://${client.url}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary"><Link2 className="size-4" /> {client.url} <ExternalLink className="size-3.5" /></a><Pill icon={CircleCheck} className="!px-1.5 !text-[10.5px]">O&apos;z domeni ulangan</Pill></div><dl className="mt-1.5">{([["Domen", client.url, Globe], ["Tarif", planName, Layers], ["Muddati", "10.12.2027 gacha (360 kun)", Calendar], ["Oxirgi faollik", client.activity, Clock]] as [string, string, LucideIcon][]).map(([label, value, Icon]) => <div key={label} className="flex h-[28px] items-center gap-2 border-t border-[#eaf0f8]"><Icon className="size-4" /><dt className="w-[80px]">{label}</dt><dd className="whitespace-nowrap">{value}</dd></div>)}</dl></div>
                <div className="border-l border-[#eaf0f8] pl-3"><CardTitle icon={Layers} title="Foydalanish" />{([["Mahsulotlar", "428 / 1 000", 43, ImageIcon], ["Rasmlar (saqlash)", "2.1 GB / 5 GB", 42, ImageIcon], ["Tashriflar (oylik)", "14 320 / 50 000", 29, Users]] as [string, string, number, LucideIcon][]).map(([label, value, pct, Icon]) => <div key={label} className="mt-3 flex items-center gap-3 text-[11.5px] text-ink"><Icon className="size-[18px]" /><div className="flex-1"><div className="flex justify-between whitespace-nowrap">{label}<b className="font-medium">{value}</b></div><div className="mt-1.5 h-[7px] rounded-full bg-[#dfe7f5]"><div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div></div></div>)}</div>
              </Card>
              <Card className="overflow-x-auto px-3 pb-1 pt-2"><CardTitle icon={CreditCard} title="Oxirgi to'lovlar" right={<Btn size="sm" className="!text-primary" onClick={() => router.push("/admin/tolovlar")}>Barcha to&apos;lovlar <ArrowRight className="size-4" /></Btn>} /><table className="mt-1 w-full min-w-[600px] text-[12px] text-ink"><TableHead className="!bg-transparent" cells={["Sana", "Summa", "Usul", "Tarif / Tavsif", "Holat", "Chek"]} /><tbody>{recent.map(([date, pay]) => <tr key={date} className="h-[24px] border-t border-[#eaf0f8]"><td className="pl-3.5"><span className="inline-flex items-center gap-3"><Calendar className="size-4" /> {date}</span></td><td className="px-2 font-semibold">{som(price)}</td><td className="px-2"><PayBadge name={pay} /></td><td className="px-2">{planName}</td><td className="px-2">{paid}</td><td className="px-2"><button onClick={() => receipt(`${client.name}, ${date}`)} className="inline-flex items-center gap-2 font-medium text-primary"><Download className="size-4" /> Chek</button></td></tr>)}</tbody></table></Card>
            </div>
            <Card className="p-3.5"><CardTitle icon={NotebookPen} title="Eslatmalar" text="Ichki izohlar (faqat jamoa uchun)." /><ol className="relative mt-3 max-h-[226px] space-y-3 overflow-y-auto border-l border-[#cfe0ff] pl-4">{notes.map((item, index) => <li key={index} className="relative flex gap-2.5 text-[12px] text-ink"><span className="absolute -left-[20.5px] top-1.5 size-2 rounded-full border-2 border-primary bg-white" /><span className={cn("grid size-[25px] shrink-0 place-items-center rounded-full text-white", item.role === "Support" ? "bg-[#a892f0]" : "bg-[#5c9bff]")}>{item.role[0]}</span><div className="flex-1"><b className="font-semibold">{item.role}</b> <span className="ml-3 text-[11px] text-body">{item.time}</span><p className="mt-1 whitespace-pre-line rounded-[8px] bg-[#edf2fb] px-3 py-1.5 leading-[1.35]">{item.text}</p></div></li>)}</ol><form className="mt-3.5 flex h-[34px] items-center gap-3 rounded-[9px] border border-[#cbd7ee] pl-3 pr-1" onSubmit={(event) => { event.preventDefault(); if (!note.trim()) return; setNotes((curr) => [{ role: "Admin", time: "Hozir", text: note.trim() }, ...curr]); setNote(""); }}><Pencil className="size-4" /><input aria-label="Izoh" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Izoh qo'shish..." className="min-w-0 flex-1 outline-none" /><button aria-label="Yuborish" className="grid h-[26px] w-[33px] place-items-center rounded-[6px] bg-primary text-white"><Send className="size-4" /></button></form></Card>
          </div>
          <Card className="px-3.5 py-2.5"><div className="flex flex-wrap items-center gap-3"><CreditCard className="size-10 text-primary" strokeWidth={1.7} /><div className="mr-auto"><h2 className="text-[19px] font-extrabold leading-tight text-ink">To&apos;lovlar</h2><p className="text-[12.5px] text-body">Barcha mijozlar bo&apos;yicha to&apos;lovlar va tushumlar.</p></div><FilterSelect inline label="Holat" options={["Barchasi", "To'langan"]} className="w-[154px]" /><FilterSelect inline label="To'lov usuli" options={["Barchasi", "Click", "Payme", "Uzum"]} value={method} onChange={setMethod} className="w-[172px]" /><DateFilter label="01.12.2026 – 31.12.2026" /><ExcelButton label="Excel" name="tolovlar" rows={[["Mijoz", "Summa", "Usul", "Sana"], ...ledger.map((row) => [row[0], row[4], row[5], row[6]])]} /></div>
            <div className="mt-2 grid gap-2.5 xl:grid-cols-[212px_1fr]"><div className="relative rounded-[11px] border border-[#d5e4fd] bg-[linear-gradient(180deg,#f5f9ff,#dfebff)] p-3 text-[12.5px] text-ink"><span className="flex items-center gap-3"><Coins className="size-7 text-primary" /> Davr bo&apos;yicha jami tushum</span><b className="block whitespace-nowrap text-[22px] tracking-tight">{som(28450000)}</b><span className="mt-0.5 block text-right"><Trend>+18%</Trend></span></div><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-[12px] text-ink"><TableHead cells={["#", "Mijoz (biznes nomi)", "Tarif", "Summa", "Usul", "Sana", "Holat", "Chek"]} /><tbody>{ledger.map((row, index) => <tr key={row[0]} className="h-[27px] border-t border-[#eaf0f8]"><td className="pl-3.5">{index + 1}</td><td className="px-2"><span className="inline-flex items-center gap-2.5 font-semibold"><BizIcon niche={row[1]} size={23} /> {row[0]}</span></td><td className="px-2"><PlanPill plan={row[2]} suffix={row[3]} /></td><td className="px-2">{som(row[4])}</td><td className="px-2"><PayBadge name={row[5]} /></td><td className="px-2">{row[6]}</td><td className="px-2">{paid}</td><td className="px-2"><button onClick={() => receipt(`${row[0]}, ${row[6]}`)} className="inline-flex items-center gap-2 font-medium text-primary"><Download className="size-4" /> Chek</button></td></tr>)}</tbody></table></div></div>
          </Card>
        </>
      ) : (
        <Card className="p-4"><CardTitle icon={tab === "Saytlar" ? Layers : tab === "To'lovlar" ? CreditCard : tab === "Murojaatlar" ? MessageSquareMore : History} title={tab} text={`${client.name} bo'yicha ma'lumotlar`} /><ul className="mt-3 divide-y divide-[#eaf0f8] text-[13px] text-ink">{(tab === "Saytlar" ? [[client.name, client.url]] : tab === "To'lovlar" ? recent.map(([date, pay]) => [`${som(price)} — ${pay}`, date]) : tab === "Murojaatlar" ? [["Domen ulanmayapti, yordam bering", "#45821"], ["To'lov cheki kelmadi", "#45702"], ["Banner rasmini almashtirish", "#45533"]] : notes.map((item) => [item.text, item.time])).map(([label, value]) => <li key={label + value} className="flex justify-between gap-4 py-3"><b className="font-medium">{label}</b><span className="text-body">{value}</span></li>)}</ul></Card>
      )}
      <Modal open={block} onClose={() => setBlock(false)} title="Mijozni bloklash?" width={420} footer={<><Btn tone="dark" onClick={() => setBlock(false)}>Bekor qilish</Btn><Btn tone="danger" disabled={!reason.trim()} onClick={() => { setBlock(false); setBlocked(true); toast("error", "Mijoz bloklandi"); }}>Bloklash</Btn></>}><p className="text-[13.5px] text-body">{client.name} akkaunti vaqtincha to&apos;xtatiladi.</p><input aria-label="Sabab" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Sabab" className="mt-3 h-10 w-full rounded-[9px] border border-[#cbd7ee] px-3 outline-none focus:border-primary" /></Modal>
    </AdminShell>
  );
}
