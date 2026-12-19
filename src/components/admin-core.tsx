"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Ban,
  BarChart3,
  Box,
  Calendar,
  Check,
  CircleCheck,
  ChartPie,
  Clock,
  Copy,
  Cpu,
  CreditCard,
  Crown,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Gem,
  Gift,
  Globe,
  Infinity as InfinityIcon,
  KeyRound,
  Layers,
  LayoutGrid,
  Link2,
  Lock,
  LogIn,
  Mail,
  MessageSquareText,
  Mic,
  MoreHorizontal,
  MoreVertical,
  Pause,
  Pencil,
  Percent,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Tag,
  Trash2,
  TrendingUp,
  User,
  UserPlus,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import {
  AdminShell,
  BizIcon,
  Btn,
  Card,
  CardTitle,
  CountTabs,
  DateFilter,
  ExcelButton,
  FilterSelect,
  Kpi,
  NichePill,
  Pager,
  PayBadge,
  Pill,
  PlanPill,
  SearchBox,
  SidePanel,
  TableHead,
  Tick,
  Trend,
} from "./admin-kit";
import { AreaChart, StackedBars } from "./charts";
import { Logo } from "./logo";
import { Modal, Switch } from "./ui";
import { adminClients } from "@/lib/data/seed";
import { PLANS, som, yearlyPrice } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import type { AdminClient as Client, PlanId } from "@/lib/data/types";
import { cn } from "@/lib/cn";

const statusPill: Record<Client["status"], React.ReactNode> = {
  faol: <Pill>Faol</Pill>,
  sinov: <Pill tone="orange">Sinov</Pill>,
  muddati: <Pill tone="red">Muddati o&apos;tgan</Pill>,
  tolamagan: <Pill tone="red" icon={AlertTriangle}>To&apos;lamagan</Pill>,
  blok: <Pill tone="red" icon={Ban}>Bloklangan</Pill>,
};

/* 83 — dashboard */
const growth = [67, 72, 76, 75, 80, 84, 82, 85, 89, 92, 95, 91, 93, 90, 88, 92, 95, 99, 103, 102, 107, 103, 104, 106, 109, 115, 121, 120, 122, 125, 128];
const joined = ["10.12.2026, 14:20", "10.12.2026, 11:05", "08.12.2026, 19:40", "07.12.2026, 16:12", "06.12.2026, 10:27"];

export function AdminHome() {
  const { setSupport, toast } = useApp();
  const router = useRouter();
  const bars = [["Kiyim", 42, "#0060ff"], ["Atir", 24, "#7db0ff"], ["Kafe", 21, "#5c9bff"], ["Klinika", 18, "#85b8ff"], ["Salon", 14, "#a9cdff"]] as const;
  return (
    <AdminShell title="Umumiy ko'rsatkichlar" subtitle="Sayt Studio platformasining umumiy holati va asosiy statistikalari." tools={<DateFilter label="Oxirgi 30 kun" />}>
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-[1fr_1.1fr_1.05fr_1.05fr_1.05fr]">
        <Kpi icon={Users} label="Faol mijozlar" value="128" hint="O'tgan oyga nisbatan" trend={<Trend>+12%</Trend>} />
        <Kpi icon={Database} tone="green" label="Oylik tushum" value={som(28450000)} small hint="O'tgan oyga nisbatan +18%" />
        <Kpi icon={UserPlus} tone="purple" label="Yangi ro'yxatdan o'tganlar (7 kun)" value="23" hint="O'tgan 7 kunda" trend={<Trend>+28%</Trend>} />
        <Kpi icon={Clock} tone="orange" label="Sinov muddati tugayotganlar" value="9" hint="Keyingi 7 kunda" trend={<Trend tone="warn">+50%</Trend>} />
        <Kpi icon={AlertTriangle} tone="red" label="To'lanmagan" value="5" hint="To'lov muddati o'tganlar" trend={<Trend tone="bad" dir="flat">0%</Trend>} />
      </div>
      <div className="grid gap-2.5 xl:grid-cols-[1.3fr_1fr]">
        <Card className="p-3.5 pb-1.5">
          <CardTitle icon={TrendingUp} title="Mijozlar o'sishi" text="Platformadagi faol mijozlar soni." right={<FilterSelect options={["Oxirgi 30 kun", "Oxirgi 7 kun", "Oxirgi 12 oy"]} className="w-[144px]" />} />
          <AreaChart data={growth.map((value, index) => ({ value, label: index % 4 === 0 ? `${index + 1} Dek` : "" }))} ticks={[60, 80, 100, 120, 140]} active={30} tip={{ title: "31 Dekabr", text: "128 mijoz" }} height={170} width={610} />
        </Card>
        <Card className="p-3.5 pb-1.5">
          <CardTitle icon={ChartPie} title="Sohalar bo'yicha" text="Mijozlar soni sohalar kesimida." />
          <div className="mt-3 flex h-[150px] items-end gap-4 border-b border-line pl-7 pr-3">
            {bars.map(([name, value, color]) => (
              <div key={name} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-[13px] font-bold text-ink">{value}</span>
                <span className="w-full rounded-t-[7px]" style={{ height: value * 2.9, background: `linear-gradient(180deg, ${color}, ${color}dd)` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-4 py-1 pl-7 pr-3 text-center text-[12.5px] text-ink">{bars.map(([name]) => <span key={name} className="flex-1">{name}</span>)}</div>
        </Card>
      </div>
      <Card className="overflow-x-auto p-2 pb-3 pt-3">
        <div className="px-2.5 pb-2.5"><CardTitle icon={Users} title="Oxirgi mijozlar" text="Platformaga so'nggi ro'yxatdan o'tgan mijozlar." right={<Link href="/admin/mijozlar" className="inline-flex h-[33px] items-center gap-2 rounded-[8px] border border-[#bcd0f7] px-4 text-[13px] font-semibold text-primary">Barcha mijozlar <ArrowRight className="size-4" /></Link>} /></div>
        <table className="w-full min-w-[1020px] text-[12.5px] text-ink">
          <TableHead cells={["#", "Biznes nomi", "Soha", "Tarif", "Holat", "Sayt havolasi", "Ro'yxatdan o'tgan sana", "Amallar"]} />
          <tbody>
            {adminClients.slice(0, 5).map((client, index) => (
              <tr key={client.id} className="border-b border-[#eaf0f8] last:border-0">
                <td className="px-3.5 py-[5px] font-medium">{index + 1}</td>
                <td className="px-2"><span className="flex items-center gap-2.5"><BizIcon niche={client.niche} size={31} /><span className="leading-tight"><b className="font-semibold">{client.name}</b><span className="block text-[11.5px]">{client.url}</span></span></span></td>
                <td className="px-2"><NichePill niche={client.niche} /></td>
                <td className="px-2"><PlanPill plan={client.plan} /></td>
                <td className="px-2">{statusPill[client.status]}</td>
                <td className="px-2"><a href={`https://${client.url}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#0b2fa8]"><Link2 className="size-4 -rotate-45" /> {client.url} <ExternalLink className="size-3.5 text-primary" /></a></td>
                <td className="px-2"><span className="inline-flex items-center gap-2 whitespace-nowrap"><Calendar className="size-4" /> {joined[index]}</span></td>
                <td className="px-2">
                  <span className="flex items-center gap-1.5">
                    <Link href={`/admin/mijozlar/${client.id}`} className="inline-flex h-[26px] items-center gap-1.5 rounded-[7px] border border-[#bcd0f7] px-2.5 text-[12px] font-semibold text-primary"><Eye className="size-4" /> Ko&apos;rish</Link>
                    <Btn tone="primary" size="sm" onClick={() => { setSupport({ client: client.name, reason: "#SUP-7842", permission: "view" }); router.push("/admin/support"); }}><ArrowUpRight className="size-4" /> Kirish (support rejimi)</Btn>
                    <button aria-label="Yana" onClick={() => toast("info", client.name)} className="px-1"><MoreVertical className="size-4" /></button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdminShell>
  );
}

/* 85 — login */
function LoginCard({ title, text, children, onSubmit }: { title: string; text: string; children: React.ReactNode; onSubmit: () => void }) {
  return (
    <form
      className="w-full max-w-[484px] rounded-[26px] bg-[linear-gradient(180deg,#fff,#eff4fe)] px-[33px] pb-7 pt-9 shadow-[0_30px_80px_rgba(0,10,40,0.5)]"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="flex justify-center"><Logo size={52} className="!gap-4 [&>span]:text-[31px]" /></div>
      <div className="mx-auto mt-2.5 flex w-fit items-center gap-2 rounded-[12px] border border-[#f2495c] bg-[#ffe9eb] px-4 py-1.5 text-[18px] font-medium text-[#dc1c33]"><Crown className="size-6" /> Super-admin</div>
      <h1 className="mt-5 text-center text-[27px] font-extrabold leading-tight text-ink">{title}</h1>
      <p className="mt-1 whitespace-nowrap text-center text-[15px] tracking-tight text-muted max-sm:whitespace-normal">{text}</p>
      {children}
      <p className="mt-6 flex items-center justify-center gap-2.5 border-t border-line pt-4 text-[15px] text-body"><ShieldCheck className="size-6" /> Har bir kirish harakatlar tarixiga yoziladi.</p>
    </form>
  );
}

export function LoginAdmin() {
  const { toast } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [code, setCode] = useState(["4", "8", "2", "6", "0", "9"]);
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const router = useRouter();
  const field = "flex h-[47px] items-center gap-4 rounded-[12px] border border-[#cbd7ee] bg-white/70 px-4 text-[17px] text-ink focus-within:border-primary";
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#04112b] px-4 py-8">
      <svg viewBox="0 0 1400 790" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <defs><linearGradient id="glow" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stopColor="#003bd1" stopOpacity=".7" /><stop offset="1" stopColor="#0a7bff" stopOpacity=".15" /></linearGradient></defs>
        <path d="M0 430C160 500 180 620 330 640S560 700 700 730S1000 800 1400 140V790H0Z" fill="url(#glow)" opacity=".4" />
        <path d="M0 430C100 480 120 520 160 560M380 790C600 700 700 700 820 760M1400 140C1330 170 1290 230 1240 300" stroke="#1c7dff" strokeWidth="3" fill="none" opacity=".8" />
      </svg>
      <div className="relative flex w-full max-w-[1052px] items-stretch justify-center gap-4 max-lg:flex-col">
        <LoginCard title="Administrator paneliga kirish" text="Sayt Studio platformasini boshqarish uchun tizimga kiring." onSubmit={() => { setStep(2); toast("info", "Authenticator kodini kiriting"); }}>
          <label htmlFor="admin-email" className="mt-5 block text-[16px] font-semibold text-ink">Email <span className="text-[#dc1c33]">*</span></label>
          <div className={cn(field, "mt-1.5")}><Mail className="size-6" /><input id="admin-email" type="email" required defaultValue="admin@saytstudio.uz" className="min-w-0 flex-1 bg-transparent outline-none" /></div>
          <label htmlFor="admin-pass" className="mt-5 block text-[16px] font-semibold text-ink">Parol <span className="text-[#dc1c33]">*</span></label>
          <div className={cn(field, "mt-1.5")}>
            <Lock className="size-6" />
            <input id="admin-pass" type={show ? "text" : "password"} required defaultValue="password12" className="min-w-0 flex-1 bg-transparent outline-none" />
            <button type="button" aria-label="Parolni ko'rsatish" onClick={() => setShow(!show)}>{show ? <EyeOff className="size-6" /> : <Eye className="size-6" />}</button>
          </div>
          <button type="submit" className="mt-8 flex h-[53px] w-full items-center justify-center gap-5 rounded-[13px] bg-primary text-[18px] font-semibold text-white"><LogIn className="size-6" /> Kirish</button>
        </LoginCard>
        <span className={cn("my-auto grid size-[46px] shrink-0 place-items-center rounded-[14px] text-white transition max-lg:rotate-90", step === 2 ? "bg-primary" : "bg-white/20")}><ArrowRight className="size-6" /></span>
        <LoginCard title="Tasdiqlash kodi" text="Authenticator ilovasidagi 6 xonali kodni kiriting." onSubmit={() => (code.every((digit) => /\d/.test(digit)) ? router.push("/admin") : toast("error", "6 ta raqamni to'liq kiriting"))}>
          <div className="mt-7 flex justify-center gap-3">
            {code.map((digit, index) => (
              <input
                key={index}
                aria-label={`${index + 1}-raqam`}
                inputMode="numeric"
                value={digit}
                maxLength={1}
                onChange={(event) => {
                  setCode((curr) => curr.map((item, i) => (i === index ? event.target.value : item)));
                  if (event.target.value) (event.target.nextElementSibling as HTMLInputElement | null)?.focus();
                }}
                className={cn("h-[54px] w-[56px] min-w-0 rounded-[12px] border bg-white/70 text-center text-[26px] font-bold text-ink outline-none focus:border-primary", index === 5 ? "border-2 border-primary" : "border-[#cbd7ee]")}
              />
            ))}
          </div>
          <div className="mt-7 flex items-center justify-center gap-3.5 text-[17px] text-ink"><button type="button" role="checkbox" aria-checked={remember} aria-label="Qurilmani eslab qolish" onClick={() => setRemember(!remember)} className={cn("grid size-[26px] place-items-center rounded-[7px] border", remember ? "border-primary bg-primary text-white" : "border-slate-400")}>{remember ? <Check className="size-4" strokeWidth={3} /> : null}</button> Bu qurilmani 30 kun eslab qolish</div>
          <button type="button" onClick={() => toast("info", "Zaxira kodni kiriting")} className="mx-auto mt-4 flex items-center gap-3 text-[17px] font-medium text-primary"><KeyRound className="size-6" /> Zaxira kod bilan kirish</button>
          <button type="submit" className="mt-[34px] flex h-[53px] w-full items-center justify-center gap-4 rounded-[13px] bg-primary text-[18px] font-semibold text-white"><Check className="size-6" /> Tasdiqlash va kirish</button>
        </LoginCard>
      </div>
    </div>
  );
}

/* 86 — clients */
type ClientTab = "all" | Client["status"];

export function AdminClients() {
  const [tab, setTab] = useState<ClientTab>("all");
  const [query, setQuery] = useState("");
  const [niche, setNiche] = useState("Barchasi");
  const [plan, setPlan] = useState("Barchasi");
  const [page, setPage] = useState(1);
  const [blocked, setBlocked] = useState<Client | null>(null);
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>(["a1", "a2", "a3", "a4", "a5"]);
  const [menu, setMenu] = useState<string | null>("a1");
  const { setSupport, toast } = useApp();
  const router = useRouter();
  const rows = adminClients
    .map((client) => (blockedIds.includes(client.id) ? { ...client, status: "blok" as const } : client))
    .filter((client) => tab === "all" || client.status === tab)
    .filter((client) => niche === "Barchasi" || client.niche === niche)
    .filter((client) => plan === "Barchasi" || client.plan === plan.toLowerCase())
    .filter((client) => `${client.name} ${client.owner} ${client.phone} ${client.url}`.toLowerCase().includes(query.toLowerCase()));
  const all = rows.length > 0 && rows.every((client) => selected.includes(client.id));
  return (
    <AdminShell icon={Users} title="Mijozlar" subtitle="Platforma mijozlari, ularning tariflari, to'lovlari va holati." search="Mijoz, sayt, telefon, to'lov ID...">
      <CountTabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "all", label: "Hammasi", count: "214", icon: LayoutGrid },
          { id: "faol", label: "Faol", count: "128", dot: "#12a150" },
          { id: "sinov", label: "Sinovda", count: "41", dot: "#ff7a00" },
          { id: "muddati", label: "Muddati o'tgan", count: "18", dot: "#e8112d" },
          { id: "tolamagan", label: "To'lamagan", count: "5", icon: AlertTriangle, iconTone: "text-[#e8112d]" },
          { id: "blok", label: "Bloklangan", count: "3", icon: Ban, iconTone: "text-[#e8112d]" },
        ]}
      />
      <Card className="flex flex-wrap items-end gap-4 px-2.5 py-2">
        <FilterSelect label="Soha" options={["Barchasi", "Kiyim", "Atir", "Kafe", "Klinika", "Salon", "Elektronika", "Sport", "Uy jihozlari"]} value={niche} onChange={setNiche} className="w-[128px]" />
        <FilterSelect label="Tarif" options={["Barchasi", "Start", "Biznes", "Pro"]} value={plan} onChange={setPlan} className="w-[128px]" />
        <FilterSelect label="Shahar" options={["Barchasi", "Toshkent", "Samarqand", "Buxoro"]} className="w-[128px]" />
        <FilterSelect label="Ro'yxatdan o'tgan sana" icon={Calendar} options={["Boshlanish – Tugash", "Oxirgi 30 kun", "Bu yil"]} className="w-[188px]" />
        <FilterSelect label="Oxirgi faollik" icon={Calendar} options={["Barchasi", "Bugun", "7 kun ichida"]} className="w-[144px]" />
        <SearchBox placeholder="Biznes nomi, egasi, telefon..." value={query} onChange={setQuery} className="min-w-[190px] flex-1" />
        <Btn aria-label="Filtrlar" className="!px-2.5" onClick={() => { setQuery(""); setNiche("Barchasi"); setPlan("Barchasi"); setTab("all"); }}><SlidersHorizontal className="size-[18px] text-primary" /></Btn>
      </Card>
      {selected.length ? (
        <div className="flex flex-wrap items-center gap-2.5 rounded-[12px] bg-[#dfe9ff] px-4 py-1.5">
          <Tick on onChange={() => setSelected([])} label="Tanlovni bekor qilish" />
          <span className="mr-6 text-[14px] font-medium text-ink">{selected.length} ta tanlandi</span>
          <Btn onClick={() => toast("info", `${selected.length} ta mijozga xabar oynasi`)}><Send className="size-4 text-primary" /> Xabar yuborish</Btn>
          <Btn onClick={() => toast("info", "Tarifni tanlang")}><ArrowLeftRight className="size-4 text-primary" /> Tarifni o&apos;zgartirish</Btn>
          <ExcelButton name="mijozlar" className="!border-[#bcd0f7] !bg-white !text-[#0b2fa8]" rows={[["Biznes", "Egasi", "Telefon", "Tarif", "MRR"], ...adminClients.filter((client) => selected.includes(client.id)).map((client) => [client.name, client.owner, client.phone, client.plan, client.mrr])]} />
          <button onClick={() => setSelected([])} className="ml-auto inline-flex items-center gap-2 text-[13px] font-medium text-[#dc1c33]"><X className="size-4" /> Tanlovni bekor qilish</button>
        </div>
      ) : null}
      <Card className="overflow-x-auto pb-1 xl:overflow-visible">
        <table className="w-full min-w-[1040px] text-[12.5px] text-ink">
          <TableHead
            className="!bg-transparent"
            cells={[<Tick key="all" on={all} label="Hammasini tanlash" onChange={() => setSelected(all ? [] : rows.map((client) => client.id))} />, "Biznes nomi", "Egasi va telefon", "Soha", "Tarif", "Holat", "MRR (oylik)", "Saytlar", "Oxirgi faollik", "Sinov tugashi", "Amallar"]}
          />
          <tbody>
            {rows.map((client) => {
              const on = selected.includes(client.id);
              return (
                <tr key={client.id} className={cn("border-t border-[#e6edf8]", on && "bg-[#e8f0ff]")}>
                  <td className="pl-3.5"><Tick on={on} label={client.name} onChange={() => setSelected((curr) => (on ? curr.filter((id) => id !== client.id) : [...curr, client.id]))} /></td>
                  <td className="px-2 py-[5px]"><Link href={`/admin/mijozlar/${client.id}`} className="flex items-center gap-2.5"><BizIcon niche={client.niche} size={33} /><span className="whitespace-nowrap leading-tight"><b className="text-[13px] font-semibold">{client.name}</b><span className="block text-[12px]">{client.url}</span></span></Link></td>
                  <td className="whitespace-nowrap px-2 leading-tight">{client.owner}<span className="block">{client.phone}</span></td>
                  <td className="px-2"><NichePill niche={client.niche} /></td>
                  <td className="px-2"><PlanPill plan={client.plan} /></td>
                  <td className="px-2">{statusPill[client.status]}</td>
                  <td className="whitespace-nowrap px-2 text-[13px] font-medium">{som(client.mrr)}</td>
                  <td className="px-2 text-center">{client.sites}</td>
                  <td className="whitespace-nowrap px-2"><span className="inline-flex items-center gap-2"><Clock className="size-4" /> {client.activity}</span></td>
                  <td className="px-2 text-[13px]">{client.trialEnds}</td>
                  <td className="relative px-2 text-center">
                    <button aria-label="Amallar" aria-expanded={menu === client.id} onClick={() => setMenu(menu === client.id ? null : client.id)} className={cn("grid h-7 w-8 place-items-center rounded-lg hover:bg-[#dfe9ff]", menu === client.id && "bg-[#dfe9ff]")}><MoreHorizontal className="size-[18px]" /></button>
                    {menu === client.id ? (
                      <div className="absolute right-1.5 top-[38px] z-20 w-[180px] rounded-[12px] border border-[#e3ebf9] bg-white p-1.5 text-left text-[12.5px] shadow-[0_18px_44px_rgba(22,45,106,0.2)]">
                        {[
                          { label: "Profilni ochish", icon: User, run: () => router.push(`/admin/mijozlar/${client.id}`) },
                          { label: "Support rejimida kirish", icon: ArrowUpRight, run: () => { setSupport({ client: client.name, reason: "#SUP-7842", permission: "edit" }); router.push("/admin/support"); } },
                          { label: "Muddatni uzaytirish", icon: Calendar, run: () => toast("success", `${client.name}: muddat 30 kunga uzaytirildi`) },
                          { label: "Tarifni o'zgartirish", icon: ArrowLeftRight, run: () => router.push("/admin/tariflar") },
                        ].map((item) => (
                          <button key={item.label} onClick={() => { setMenu(null); item.run(); }} className="flex h-[31px] w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 text-ink hover:bg-slate-50"><item.icon className="size-4" /> {item.label}</button>
                        ))}
                        <button onClick={() => { setMenu(null); setBlocked(client); }} className="mt-0.5 flex h-[31px] w-full items-center gap-2.5 rounded-lg bg-[#ffe9eb] px-2.5 font-medium text-[#dc1c33]"><Ban className="size-4" /> Bloklash</button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="py-10 text-center text-muted">Bu filtr bo&apos;yicha mijoz topilmadi.</p> : null}
      </Card>
      <Pager total={<>Jami: <b>214</b> ta mijoz</>} pages={11} page={page} onPage={setPage} className="px-3 pt-2" />
      <Modal
        open={Boolean(blocked)}
        onClose={() => setBlocked(null)}
        title="Mijozni bloklash?"
        width={420}
        footer={<><Btn tone="dark" onClick={() => setBlocked(null)}>Bekor qilish</Btn><Btn tone="danger" onClick={() => { if (blocked) { setBlockedIds((curr) => [...curr, blocked.id]); toast("error", `${blocked.name} bloklandi`); } setBlocked(null); }}><Ban className="size-4" /> Bloklash</Btn></>}
      >
        <p className="text-sm text-body"><b>{blocked?.name}</b> saytlari va kabineti vaqtincha to&apos;xtatiladi. Keyin qayta ochish mumkin.</p>
      </Modal>
    </AdminShell>
  );
}

/* 87 — sites */
const siteRows = [
  { id: "moda", name: "ModaUZ", niche: "Kiyim", client: "ModaUZ", sub: "modauz.saytstudio.uz", domain: "modauz.uz", ssl: "ok", tpl: "Moda v3", status: "live", visits: "12 430", orders: "256", date: "10.12.2026", time: "14:20" },
  { id: "parfum", name: "ParfumStore", niche: "Atir, parfyumeriya", client: "ParfumStore", sub: "parfum.saytstudio.uz", domain: "parfumstore.uz", ssl: "wait", tpl: "Beauty v2", status: "live", visits: "8 921", orders: "142", date: "09.12.2026", time: "19:11" },
  { id: "coffee", name: "CoffeeHub", niche: "Kafe", client: "CoffeeHub", sub: "coffee.saytstudio.uz", domain: "coffeehub.uz", ssl: "ok", tpl: "Kafe v1", status: "live", visits: "6 740", orders: "98", date: "08.12.2026", time: "10:05" },
  { id: "dent", name: "EvroDent Clinic", niche: "Klinika", client: "EvroDent", sub: "evrodent.saytstudio.uz", domain: "evrodent.uz", ssl: "ok", tpl: "Klinika v2", status: "live", visits: "4 210", orders: "61", date: "07.12.2026", time: "16:32" },
  { id: "beauty", name: "BeautySalon", niche: "Salon", client: "BeautySalon", sub: "beauty.saytstudio.uz", domain: "beautysalon.uz", ssl: "bad", tpl: "Salon v3", status: "paused", visits: "1 204", orders: "17", date: "05.12.2026", time: "11:20" },
  { id: "tech", name: "TechMarket", niche: "Elektronika", client: "TechMarket", sub: "tech.saytstudio.uz", domain: "techmarket.uz", ssl: "ok", tpl: "Market v2", status: "live", visits: "15 892", orders: "413", date: "10.12.2026", time: "09:47" },
  { id: "home", name: "HomeDecor", niche: "Uy jihozlari", client: "HomeDecor", sub: "home.saytstudio.uz", domain: "homedecor.uz", ssl: "wait", tpl: "Dekor v1", status: "draft", visits: "312", orders: "5", date: "—", time: "" },
  { id: "fit", name: "FitZone", niche: "Sport", client: "FitZone", sub: "fitzone.saytstudio.uz", domain: "fitzone.uz", ssl: "ok", tpl: "Sport v2", status: "live", visits: "9 430", orders: "118", date: "09.12.2026", time: "21:03" },
];
const sslLook: Record<string, { text: string; tone: string; icon: typeof Clock }> = {
  ok: { text: "(SSL: Ulangan)", tone: "text-[#0a8a3e]", icon: CircleCheck },
  wait: { text: "(SSL: Kutilmoqda)", tone: "text-[#d97800]", icon: Clock },
  bad: { text: "(SSL: Xato)", tone: "text-[#dc1c33]", icon: Clock },
};
const siteStatus: Record<string, React.ReactNode> = {
  live: <Pill>Chop etilgan</Pill>,
  paused: <Pill tone="red" icon={Pause}>To&apos;xtatilgan</Pill>,
  draft: <Pill tone="gray">Qoralama</Pill>,
};
type SiteTab = "all" | "live" | "draft" | "paused" | "demo";

export function SitesAdmin() {
  const { toast, setSupport } = useApp();
  const router = useRouter();
  const [open, setOpen] = useState<string | null>("moda");
  const [tab, setTab] = useState<SiteTab>("all");
  const [demo, setDemo] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<Record<string, string>>({});
  const list = siteRows.map((row) => ({ ...row, status: status[row.id] ?? row.status })).filter((row) => row.status !== "deleted" && (tab === "all" || row.status === tab));
  const site = siteRows.find((row) => row.id === open);
  const paused = site ? (status[site.id] ?? site.status) === "paused" : false;
  return (
    <AdminShell
      icon={Layers}
      title="Saytlar"
      subtitle="Platformadagi barcha mijozlar saytlarining ro'yxati va holati."
      search="Sayt nomi, domen, mijoz..."
      side={
        site ? (
          <SidePanel onClose={() => setOpen(null)} title={<a href={`https://${site.domain}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">{site.domain} <ExternalLink className="size-4 text-primary" /></a>}>
            <p className="text-[12.5px] text-body">{site.name} — {site.niche}</p>
            <Image src={site.id === "moda" ? "/design/adm/preview.jpg" : `/design/adm/${site.id}.jpg`} alt={`${site.name} ko'rinishi`} width={760} height={450} className="mt-3 w-full rounded-[10px] ring-1 ring-black/5" />
            <div className="mt-3.5 space-y-2">
              <a href={`https://${site.domain}`} target="_blank" rel="noreferrer" className="flex h-[32px] items-center justify-center gap-3 rounded-[8px] bg-primary text-[13px] font-semibold text-white"><ExternalLink className="size-4" /> Saytni ochish</a>
              <Btn className="w-full" onClick={() => { setSupport({ client: site.name, reason: "Saytni tekshirish", permission: "edit" }); router.push("/admin/support"); }}><Pencil className="size-4 text-primary" /> Muharrirda ochish (support)</Btn>
              <Btn className="w-full !bg-[#edf3ff]" onClick={() => { setStatus((curr) => ({ ...curr, [site.id]: paused ? "live" : "paused" })); toast("info", paused ? "Sayt qayta yoqildi" : "Sayt vaqtincha to'xtatildi"); }}><Pause className="size-4" /> {paused ? "Qayta yoqish" : "Vaqtincha to'xtatish"}</Btn>
              <Btn tone="danger" className="w-full" onClick={() => { if (window.confirm(`${site.name} saytini o'chirasizmi?`)) { setStatus((curr) => ({ ...curr, [site.id]: "deleted" })); setOpen(null); toast("error", "Sayt o'chirildi"); } }}><Trash2 className="size-4" /> O&apos;chirish</Btn>
            </div>
            <Card className="mt-3 p-3">
              <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink"><MessageSquareText className="size-[18px] text-primary" /> Shikoyatlar <span className="rounded-full bg-[#e9effb] px-2 text-[12px]">0</span> <ArrowRight className="ml-auto size-4" /></div>
              <p className="mt-1 pl-7 text-[11.5px] text-body">Ushbu sayt bo&apos;yicha hali shikoyatlar yo&apos;q.</p>
            </Card>
            <Card className="mt-2.5 p-3">
              <div className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink"><AlertTriangle className="size-[18px] text-[#dc1c33]" /> Oxirgi xatolar <ArrowRight className="ml-auto size-4" /></div>
              <ul className="mt-1.5 space-y-2 text-[11.5px] leading-snug text-ink">
                {[["10.12.2026, 13:47", "To'lov webhook xatosi (Click): 400 Bad Request"], ["09.12.2026, 22:15", "Rasm yuklashda xato (5 MB limit oshgan)"], ["08.12.2026, 17:03", "Domen SSL yangilashda xato: timeout"]].map(([time, text]) => (
                  <li key={time} className="flex gap-2"><span className="mt-1 size-[7px] shrink-0 rounded-full bg-[#e8112d]" /><span className="w-[98px] shrink-0 whitespace-nowrap text-[11px]">{time}</span><span>— {text}</span></li>
                ))}
              </ul>
            </Card>
          </SidePanel>
        ) : undefined
      }
    >
      <CountTabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "all", label: "Hammasi", count: "326", icon: LayoutGrid },
          { id: "live", label: "Chop etilgan", count: "284", dot: "#12a150" },
          { id: "draft", label: "Qoralama", count: "24", dot: "#5d6a89" },
          { id: "paused", label: "To'xtatilgan", count: "18", dot: "#e8112d" },
          { id: "demo", label: "Demo", count: "36", icon: Gift, iconTone: "text-[#ef6a0b]" },
        ]}
      />
      <Card className="flex flex-wrap items-end gap-2.5 px-2.5 py-2">
        <FilterSelect label="Shablon" options={["Barchasi", ...siteRows.map((row) => row.tpl)]} className="w-[120px]" />
        <FilterSelect label="Holat" options={["Barchasi", "Chop etilgan", "Qoralama", "To'xtatilgan"]} className="w-[120px]" />
        <FilterSelect label="Domen holati" options={["Barchasi", "Ulangan", "Kutilmoqda", "Xato"]} className="w-[120px]" />
        <span className="flex h-[33px] items-center text-[12px]"><Switch checked={demo} onChange={setDemo} label="Demo saytlar" /></span>
        <Btn onClick={() => toast("info", "14 kundan eski demolar: 4 ta")}><Clock className="size-4 text-primary" /> 14 kundan eski demolar</Btn>
        <Btn aria-label="Filtrlar" className="!px-2.5" onClick={() => toast("info", "Filtrlar")}><SlidersHorizontal className="size-[18px] text-primary" /></Btn>
      </Card>
      <div className="flex flex-wrap items-center gap-2.5 rounded-[12px] bg-[#e8f0ff] px-3.5 py-1.5">
        <Tick on={picked.length === list.length && list.length > 0} label="Hammasini tanlash" onChange={() => setPicked(picked.length === list.length ? [] : list.map((row) => row.id))} />
        <span className="mr-4 text-[13.5px] font-medium text-ink">{picked.length} ta tanlangan</span>
        <FilterSelect options={["Ommaviy amallar", "To'xtatish", "Yangilash"]} className="w-[146px]" />
        <ExcelButton name="saytlar" rows={[["Nomi", "Subdomen", "Domen", "Shablon", "Tashriflar", "Buyurtmalar"], ...siteRows.map((row) => [row.name, row.sub, row.domain, row.tpl, row.visits, row.orders])]} />
        <Btn tone="primary" className="ml-auto" onClick={() => router.push("/boshlash")}><Plus className="size-4" /> Yangi demo sayt</Btn>
      </div>
      <Card className="overflow-x-auto pb-1">
        <table className="w-full min-w-[760px] text-[10.8px] tracking-[-0.03em] [&_td]:px-1 [&_th]:px-1 [&_th]:!text-[10.8px] text-ink">
          <TableHead className="!bg-transparent !text-[11.5px]" cells={["", "Sayt", "Nomi", "Mijoz", "Manzil (subdomen)", "O'z domeni + SSL", "Shablon", "Holat", <>Tashriflar<br /><span className="font-normal">(30 kun)</span></>, <>Buyurtmalar<br /><span className="font-normal">(30 kun)</span></>, <>Oxirgi chop<br />etish</>, ""]} />
          <tbody>
            {list.map((row) => {
              const ssl = sslLook[row.ssl];
              const on = picked.includes(row.id);
              return (
                <tr key={row.id} onClick={() => setOpen(row.id)} className={cn("cursor-pointer border-t border-[#eaf0f8] hover:bg-[#f6f9ff]", open === row.id && "bg-[#f1f6ff]")}>
                  <td className="pl-3.5"><Tick on={on} label={row.name} onChange={() => setPicked((curr) => (on ? curr.filter((id) => id !== row.id) : [...curr, row.id]))} /></td>
                  <td className="px-2 py-[5px]"><Image src={`/design/adm/${row.id}.jpg`} alt="" width={110} height={66} className="h-[33px] w-[55px] min-w-[55px] rounded-[5px] object-cover" /></td>
                  <td className="px-1.5 leading-tight"><b className="text-[12px] font-semibold">{row.name}</b><span className="block text-[11px]">{row.niche}</span></td>
                  <td className="px-1.5">{row.client}</td>
                  <td className="px-1.5"><span className="inline-flex items-center gap-1.5 text-primary"><ExternalLink className="size-3 shrink-0" /> {row.sub}</span></td>
                  <td className="px-1.5 leading-tight"><span className="inline-flex items-center gap-1.5"><ssl.icon className={cn("size-3.5", ssl.tone)} /> {row.domain}</span><span className={cn("block whitespace-nowrap pl-5", ssl.tone)}>{ssl.text}</span></td>
                  <td className="whitespace-nowrap px-1.5">{row.tpl}</td>
                  <td className="px-1 [&>span]:!px-1.5 [&>span]:!text-[11px]">{siteStatus[row.status]}</td>
                  <td className="px-1.5 text-center">{row.visits}</td>
                  <td className="px-1.5 text-center">{row.orders}</td>
                  <td className="px-1.5 leading-tight">{row.date}<span className="block">{row.time}</span></td>
                  <td className="pr-2"><MoreHorizontal className="size-4" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {list.length === 0 ? <p className="py-8 text-center text-muted">Bu bo&apos;limda sayt yo&apos;q.</p> : null}
      </Card>
      <Pager total={<>Jami: <b>326</b> ta sayt</>} pages={17} page={page} onPage={setPage} className="px-2 pt-1" />
    </AdminShell>
  );
}

/* 88 — payments */
const revenue = [12.4, 14.1, 15.6, 16.8, 18.2, 19.4, 20.7, 22.1, 24, 25.6, 24.1, 28.5];
const mrr = [10.4, 11.2, 12.3, 13.3, 14.2, 16.6, 17.8, 19.6, 21, 22.3, 24, 27.6];
const months = ["Yan", "Fev", "Mar", "Apr", "May", "Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy", "Dek"];
type PayStatus = "ok" | "wait" | "back" | "fail";
const payRows: { date: string; client: string; niche: string; plan: PlanId; term: string; sum: number; method: string; tx: string; status: PayStatus }[] = [
  { date: "10.12.2026, 11:05", client: "ModaUZ", niche: "Kiyim", plan: "biznes", term: "(12 oy)", sum: 720000, method: "Click", tx: "CLK-98234765", status: "ok" },
  { date: "10.12.2026, 09:47", client: "ParfumStore", niche: "Atir", plan: "start", term: "(1 oy)", sum: 89000, method: "Payme", tx: "PAY-77123489", status: "ok" },
  { date: "09.12.2026, 21:03", client: "CoffeeHub", niche: "Kafe", plan: "biznes", term: "(12 oy)", sum: 720000, method: "Uzum", tx: "UZM-66543120", status: "wait" },
  { date: "09.12.2026, 16:20", client: "EvroDent Clinic", niche: "Klinika", plan: "biznes", term: "(12 oy)", sum: 720000, method: "Bank o'tkazmasi", tx: "BNK-22009123", status: "ok" },
  { date: "08.12.2026, 14:37", client: "BeautySalon", niche: "Salon", plan: "start", term: "(1 oy)", sum: 89000, method: "Naqd", tx: "CASH-00876", status: "back" },
  { date: "08.12.2026, 11:12", client: "TechMarket", niche: "Elektronika", plan: "biznes", term: "(12 oy)", sum: 720000, method: "Click", tx: "CLK-98234711", status: "ok" },
  { date: "07.12.2026, 19:40", client: "HomeDecor", niche: "Uy jihozlari", plan: "start", term: "(1 oy)", sum: 89000, method: "Payme", tx: "PAY-77123001", status: "fail" },
  { date: "07.12.2026, 10:26", client: "FitZone", niche: "Sport", plan: "biznes", term: "(12 oy)", sum: 720000, method: "Uzum", tx: "UZM-66543098", status: "ok" },
];
const payLook: Record<PayStatus, { label: string; tone: "green" | "orange" | "red" }> = {
  ok: { label: "To'langan", tone: "green" },
  wait: { label: "Kutilmoqda", tone: "orange" },
  back: { label: "Qaytarilgan", tone: "red" },
  fail: { label: "Xato", tone: "red" },
};

function printReceipt(row: (typeof payRows)[number]) {
  const win = window.open("", "_blank", "width=420,height=560");
  if (!win) return;
  win.document.write(`<title>Chek ${row.tx}</title><body style="font:15px/1.7 sans-serif;padding:28px"><h2>Sayt Studio — chek</h2><p>${row.tx}<br>${row.date}</p><p>Mijoz: <b>${row.client}</b><br>Tarif: ${row.plan} ${row.term}<br>To'lov usuli: ${row.method}<br>Summa: <b>${som(row.sum)}</b></p></body>`);
  win.document.close();
  win.print();
}

export function Payments() {
  const { toast } = useApp();
  const [open, setOpen] = useState<string | null>("CLK-98234765");
  const [method, setMethod] = useState("Barchasi");
  const [state, setState] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [changed, setChanged] = useState<Record<string, PayStatus>>({});
  const rows = payRows
    .map((row) => ({ ...row, status: changed[row.tx] ?? row.status }))
    .filter((row) => (method === "Barchasi" || row.method === method) && (state === "Barchasi" || payLook[row.status].label === state) && `${row.client} ${row.tx} ${row.sum}`.toLowerCase().includes(query.toLowerCase()));
  const pay = payRows.map((row) => ({ ...row, status: changed[row.tx] ?? row.status })).find((row) => row.tx === open);
  return (
    <AdminShell
      icon={CreditCard}
      title="To'lovlar va tushum"
      subtitle="Platforma bo'yicha barcha to'lovlar, MRR va daromad statistikasi."
      tools={<DateFilter label="Oxirgi 12 oy" />}
      side={
        pay ? (
          <SidePanel width={248} onClose={() => setOpen(null)} title={<span className="text-[15.5px]">To&apos;lov #{pay.tx}</span>}>
            <Pill tone={payLook[pay.status].tone}>{payLook[pay.status].label}</Pill>
            <div className="mt-1.5 text-[21px] font-extrabold tracking-tight text-ink">{som(pay.sum)}</div>
            <div className="text-[12px] text-body">{pay.date}</div>
            <dl className="mt-2.5 divide-y divide-[#eaf0f8] border-t border-[#eaf0f8] text-[12px] text-ink">
              {[
                [Users, "Mijoz", <b key="c" className="font-semibold">{pay.client}</b>],
                [Layers, "Tarif", <span key="t" className="inline-flex items-center gap-1.5"><Crown className="size-4 text-[#ef7d0b]" /> {pay.plan === "start" ? "Start" : "Biznes"} {pay.term}</span>],
                [CreditCard, "To'lov usuli", <PayBadge key="m" name={pay.method} />],
                [FileText, "Tranzaksiya ID", <button key="x" className="inline-flex items-center gap-1.5" onClick={() => { navigator.clipboard.writeText(pay.tx); toast("success", "ID nusxalandi"); }}>{pay.tx} <Copy className="size-3.5 text-muted" /></button>],
                [Wallet, "To'lov turi", "Tarif to'lovi (uzaytirish)"],
                [Calendar, "Davr", pay.term === "(1 oy)" ? "1 oy" : "10.12.2026 – 10.12.2027"],
              ].map(([Icon, label, value], index) => {
                const RowIcon = Icon as typeof Users;
                return <div key={index} className="flex items-center gap-1.5 py-[7px]"><RowIcon className="size-[15px] shrink-0 text-body" /><dt className="w-[78px] shrink-0 whitespace-nowrap text-[11.5px] text-body">{label as string}:</dt><dd className="min-w-0 truncate">{value as React.ReactNode}</dd></div>;
              })}
            </dl>
            <Card className="mt-2.5 p-2.5">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-ink"><CreditCard className="size-4 text-primary" /> To&apos;lov tarixi</div>
              <ol className="mt-1.5">
                {[["To'lov yaratildi", "10.12.2026, 11:04"], ["To'lov muvaffaqiyatli amalga oshirildi", "10.12.2026, 11:05"], ["Tarif avtomatik yangilandi", "10.12.2026, 11:06"]].map(([text, time], index) => (
                  <li key={text} className="relative flex gap-3 pb-2 pl-2.5 last:pb-0">{index < 2 ? <span className="absolute left-[16px] top-4 h-full w-px bg-[#b9ebcb]" /> : null}<CircleCheck className="relative mt-0.5 size-[15px] shrink-0 fill-[#0f9d4c] text-white" /><span className="text-[11.5px] font-medium leading-snug text-ink">{text}<span className="block font-normal text-body">{time}</span></span></li>
                ))}
              </ol>
            </Card>
            <div className="mt-3 space-y-2">
              <Btn tone="primary" className="w-full" onClick={() => toast("success", "Chek mijozga yuborishga tayyor")}><Send className="size-4" /> Chekni yuborish</Btn>
              <Btn className="w-full !bg-[#edf3ff]" disabled={pay.status === "ok"} onClick={() => { setChanged((curr) => ({ ...curr, [pay.tx]: "ok" })); toast("success", "To'lov qo'lda tasdiqlandi"); }}><Check className="size-4" /> Qo&apos;lda tasdiqlash</Btn>
              <Btn tone="danger" className="w-full" disabled={pay.status === "back"} onClick={() => { if (window.confirm(`${som(pay.sum)} qaytarilsinmi?`)) { setChanged((curr) => ({ ...curr, [pay.tx]: "back" })); toast("info", "To'lov qaytarildi deb belgilandi"); } }}><RotateCcw className="size-4" /> Pulni qaytarish</Btn>
            </div>
          </SidePanel>
        ) : undefined
      }
    >
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-5">
        {[
          { icon: Layers, tone: "blue" as const, label: "Bu oy tushum", value: som(28450000), hint: "O'tgan oy: 24 110 000 so'm", trend: <Trend>+18%</Trend> },
          { icon: Crown, tone: "blue" as const, label: "MRR", value: som(27600000), hint: "O'tgan oy: 24 000 000 so'm", trend: <Trend>+15%</Trend> },
          { icon: Users, tone: "purple" as const, label: "O'rtacha to'lov (ARPU)", value: som(222656), hint: "O'tgan oy: 209 117 so'm" },
          { icon: AlertTriangle, tone: "red" as const, label: "Muvaffaqiyatsiz to'lovlar", value: "4", hint: "O'tgan oy: 7 ta", trend: <Trend tone="bad" dir="down">-43%</Trend> },
          { icon: RotateCcw, tone: "orange" as const, label: "Qaytarilgan", value: som(1800000), hint: "O'tgan oy: 1 200 000 so'm", trend: <Trend tone="bad">+50%</Trend> },
        ].map((item) => (
          <div key={item.label} className="relative grid [&_article]:px-2.5">
            <Kpi icon={item.icon} tone={item.tone} label={item.label} value={<span className="text-[17.5px]">{item.value}</span>} hint={item.hint} small />
            {item.trend ? <span className="absolute right-1 top-[29px] origin-right scale-[.82]">{item.trend}</span> : null}
          </div>
        ))}
      </div>
      <div className="grid gap-2.5 lg:grid-cols-[1fr_178px]">
        <Card className="p-3 pb-1">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <BarChart3 className="size-5 text-primary" /><h2 className="-ml-2 text-[15.5px] font-bold text-ink">Oylik tushum va MRR</h2>
            <span className="inline-flex items-center gap-2 text-[11.5px] text-ink"><span className="size-2.5 rounded-full bg-primary" /> Tushum (oylik)</span>
            <span className="inline-flex items-center gap-2 text-[11.5px] text-ink"><span className="h-0.5 w-4 bg-[#0b3fb8]" /> MRR (takroriy oylik daromad)</span>
          </div>
          <StackedBars
            data={revenue.map((value, index) => ({ label: months[index], values: [value] }))}
            ticks={[0, 5, 10, 15, 20, 25, 30, 35]}
            format={(value) => (value ? `${value}M` : "0")}
            colors={["#8cc5ff"]}
            line={mrr}
            gap={0.22}
            valueLabel={(index) => `${revenue[index].toFixed(1)}M`}
            height={190}
            width={680}
          />
        </Card>
        <Card className="p-3">
          <CardTitle icon={Wallet} title={<span className="text-[13.5px]">Jami (12 oy)</span>} />
          {[["Tushum", som(237050000)], ["O'rtacha MRR", som(23350000)]].map(([label, value]) => <div key={label} className="border-b border-[#eaf0f8] py-2 text-[11.5px] text-body">{label}<b className="block text-[15.5px] tracking-tight text-ink">{value}</b></div>)}
          <div className="pt-2 text-[11.5px] text-body">O&apos;sish (yillik)<div className="mt-1"><Trend>+72%</Trend></div></div>
        </Card>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <FilterSelect inline icon={Calendar} label="Davr" options={["Oxirgi 30 kun", "Oxirgi 12 oy"]} className="w-[196px]" />
        <FilterSelect inline label="To'lov usuli" options={["Barchasi", "Click", "Payme", "Uzum", "Naqd", "Bank o'tkazmasi"]} value={method} onChange={setMethod} className="w-[176px]" />
        <FilterSelect inline label="Holat" options={["Barchasi", "To'langan", "Kutilmoqda", "Qaytarilgan", "Xato"]} value={state} onChange={setState} className="w-[144px]" />
        <SearchBox placeholder="Mijoz, to'lov ID, summa..." value={query} onChange={setQuery} className="min-w-[170px] flex-1" />
        <ExcelButton name="tolovlar" rows={[["Sana", "Mijoz", "Tarif", "Summa", "Usul", "Tranzaksiya", "Holat"], ...rows.map((row) => [row.date, row.client, row.plan, row.sum, row.method, row.tx, payLook[row.status].label])]} />
      </div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-[11.2px] [&_td]:px-1.5 [&_th]:px-1.5 text-ink">
          <TableHead className="!text-[11.5px]" cells={["#", "Sana", "Mijoz", "Tarif", "Summa", "Usul", "Tranzaksiya ID", "Holat", "Chek", ""]} />
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.tx} onClick={() => setOpen(row.tx)} className={cn("cursor-pointer border-t border-[#eaf0f8] hover:bg-[#f6f9ff]", row.tx === open && "bg-[#f1f6ff]")}>
                <td className="px-3.5 py-[2.5px]">{index + 1}</td>
                <td className="whitespace-nowrap px-2">{row.date}</td>
                <td className="px-2"><span className="inline-flex items-center gap-2 whitespace-nowrap font-semibold"><BizIcon niche={row.niche} size={23} /> {row.client}</span></td>
                <td className="px-2"><PlanPill plan={row.plan} suffix={row.term} /></td>
                <td className="whitespace-nowrap px-2 font-medium">{som(row.sum)}</td>
                <td className="px-2"><PayBadge name={row.method} /></td>
                <td className="whitespace-nowrap px-2">{row.tx}</td>
                <td className="px-2"><Pill tone={payLook[row.status].tone}>{payLook[row.status].label}</Pill></td>
                <td className="px-2"><button onClick={(event) => { event.stopPropagation(); printReceipt(row); }} className="inline-flex items-center gap-1.5 rounded-md border border-[#dbe6fb] px-2 py-0.5 font-medium text-primary"><Download className="size-3.5" /> Chek</button></td>
                <td className="pr-2"><MoreHorizontal className="size-4" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="py-8 text-center text-muted">To&apos;lov topilmadi.</p> : null}
      </Card>
      <Pager total={<>Jami: <b>1 248</b> ta to&apos;lov &nbsp;|&nbsp; Jami summa: <b>{som(237050000)}</b></>} pages={63} page={page} onPage={setPage} className="px-2 pt-1" />
    </AdminShell>
  );
}

/* 89 — plans */
const planIcons = { start: Zap, biznes: Crown, pro: Gem };
const subscribers: Record<PlanId, number> = { start: 52, biznes: 64, pro: 12 };
const planLimits: Record<PlanId, number[]> = { start: [50, 1, 5, 1, 60], biznes: [500, 3, 50, 10, 1000], pro: [100000, 10, 200, 30, 5000] };
const limitRows = [
  { icon: Box, label: "Mahsulotlar soni", unit: "" },
  { icon: CreditCard, label: "Saytlar soni", unit: "" },
  { icon: Database, label: "Xotira (saqlash)", unit: "GB" },
  { icon: Users, label: "Jamoa a'zolari", unit: "" },
  { icon: Cpu, label: "AI daqiqalari / oy", unit: "daq" },
];
const planFeatures = [
  { icon: Globe, label: "O'z domenini ulash", text: "(masalan: sizningbrendingiz.uz)" },
  { icon: Mic, label: "Ovozli yordamchi (AI)", text: "(matn va rasm orqali sayt yaratish)" },
  { icon: Percent, label: "Promo-kodlar", text: "(chegirmalar va aksiyalar)" },
  { icon: Send, label: "Telegram bildirishnoma", text: "(yangi buyurtmalar va xabarlar)" },
  { icon: BarChart3, label: "Analitika", text: "(tashriflar, buyurtmalar, sotuvlar)" },
  { icon: BadgeCheck, label: "“Sayt Studio” belgisini olib tashlash", text: "(sayt pastki qismidagi brend yozuvi)" },
];

export function PlansEditor() {
  const { toast } = useApp();
  const [id, setId] = useState<PlanId>("biznes");
  const [prices, setPrices] = useState<Record<PlanId, number>>({ start: 89000, biznes: 720000, pro: 1490000 });
  const [names, setNames] = useState<Record<PlanId, string>>({ start: "Start", biznes: "Biznes", pro: "Pro" });
  const [trial, setTrial] = useState(14);
  const [active, setActive] = useState<Record<PlanId, boolean>>({ start: true, biznes: true, pro: true });
  const [limits, setLimits] = useState(planLimits);
  const [features, setFeatures] = useState<Record<PlanId, boolean[]>>({ start: [false, false, true, false, true, false], biznes: [true, true, true, true, true, true], pro: [true, true, true, true, true, true] });
  const Icon = planIcons[id];
  const plan = PLANS.find((item) => item.id === id)!;
  const box = "flex h-[34px] items-center rounded-[8px] border border-[#cbd7ee] bg-white px-3 text-[14px] text-ink focus-within:border-primary";
  return (
    <AdminShell icon={Tag} title="Tariflar" subtitle="Platformadagi tarif rejalarini yarating, tahrirlang va boshqaring." search="Mijoz, sayt, tarif...">
      <div className="grid items-start gap-2.5 lg:grid-cols-[270px_1fr]">
        <Card className="min-h-[600px] p-2.5">
          <div className="border-b border-[#eaf0f8] px-1.5 pb-2.5 pt-0.5"><h2 className="text-[18px] font-extrabold text-ink">Tarif rejalari</h2><p className="text-[11.5px] text-body">Barcha tariflar va ularning asosiy ma&apos;lumotlari.</p></div>
          <div className="mt-3 space-y-3.5">
            {PLANS.map((item) => {
              const RowIcon = planIcons[item.id];
              return (
                <button key={item.id} onClick={() => setId(item.id)} className={cn("block w-full rounded-[11px] border p-3 text-left", item.id === id ? "border-primary bg-[#f3f8ff] shadow-[0_6px_18px_rgba(0,96,255,0.12)]" : "border-[#dbe6fb] bg-white hover:border-[#bcd0f7]")}>
                  <span className="flex items-start gap-3">
                    <span className={cn("grid size-[36px] shrink-0 place-items-center rounded-[10px]", item.id === "pro" ? "bg-[#efe3ff] text-[#5b1fe0]" : "bg-[#e2edff] text-primary")}><RowIcon className="size-[22px]" /></span>
                    <span className="min-w-0 flex-1"><b className="block text-[16px] text-ink">{names[item.id]}</b><span className="whitespace-nowrap text-[13px] text-ink">{som(prices[item.id])} / oy</span></span>
                    <Pill tone={active[item.id] ? "green" : "gray"}>{active[item.id] ? "Faol" : "O'chiq"}</Pill>
                  </span>
                  <span className="mt-3 flex items-center gap-2.5 text-[13px] text-ink"><Users className="size-4" /> {subscribers[item.id]} ta abonent <MoreHorizontal className="ml-auto size-4" /></span>
                </button>
              );
            })}
            <button onClick={() => toast("info", "Yangi tarif: nom va narxni kiriting")} className="flex h-[68px] w-full flex-col items-center justify-center rounded-[11px] border-2 border-dashed border-[#b9cdf3] text-[12.5px] text-body hover:bg-[#f3f8ff]"><b className="inline-flex items-center gap-3 text-[15.5px] text-primary"><Plus className="size-5" /> Yangi tarif</b>Yangi tarif rejasini yaratish</button>
          </div>
        </Card>
        <div className="space-y-2.5">
          <Card className="p-4">
            <div className="flex flex-wrap items-center gap-3 border-b border-[#eaf0f8] pb-3">
              <Icon className="size-8 text-primary" />
              <div className="mr-auto"><h2 className="text-[19px] font-extrabold text-ink">“{names[id]}” tarifini tahrirlash</h2><p className="text-[12.5px] text-body">Tarif nomi, narxi, limitlari va imkoniyatlarini sozlang.</p></div>
              <Pill tone={active[id] ? "green" : "gray"} className="!text-[13px]">{active[id] ? "Faol" : "O'chiq"}</Pill>
              <Switch checked={active[id]} onChange={(next) => setActive((curr) => ({ ...curr, [id]: next }))} />
            </div>
            <div className="mt-3 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <label className="text-[13px] font-medium text-ink">Nomi <span className="text-[#dc1c33]">*</span><span className={cn(box, "mt-1.5")}><input value={names[id]} onChange={(event) => setNames((curr) => ({ ...curr, [id]: event.target.value }))} className="w-full outline-none" /></span></label>
              <label className="text-[13px] font-medium text-ink">Oylik narx <span className="text-[#dc1c33]">*</span><span className={cn(box, "mt-1.5")}><input inputMode="numeric" value={som(prices[id], false)} onChange={(event) => setPrices((curr) => ({ ...curr, [id]: Number(event.target.value.replace(/\D/g, "")) }))} className="w-full outline-none" /> so&apos;m</span></label>
              <div className="text-[13px] font-medium text-ink">Yillik narx<span className={cn(box, "mt-1.5 justify-between")}>{som(yearlyPrice(prices[id]) * 12, false)} <span>so&apos;m</span></span><span className="mt-1 inline-flex items-center gap-2 rounded-[7px] bg-[#def8e7] px-2 py-0.5 text-[12.5px] text-[#0a7a38]"><Tag className="size-3.5" /> Yillik to&apos;lovda −20%</span></div>
              <label className="text-[13px] font-medium text-ink">Sinov muddati (kun)<span className={cn(box, "mt-1.5")}><input type="number" min={0} value={trial} onChange={(event) => setTrial(Number(event.target.value))} className="w-full outline-none" /></span></label>
            </div>
          </Card>
          <div className="grid gap-2.5 xl:grid-cols-[0.92fr_1fr]">
            <Card className="p-3.5">
              <CardTitle icon={Layers} title="Limitlar" text="Ushbu tarifda mavjud resurs limitlari." />
              <table className="mt-2.5 w-full text-[13px] text-ink">
                <TableHead cells={["Resurs", "Limit"]} />
                <tbody>
                  {limitRows.map((row, index) => (
                    <tr key={row.label} className="border-b border-[#eaf0f8] last:border-0">
                      <td className="px-3 py-[5px]"><span className="inline-flex items-center gap-3"><row.icon className="size-[18px]" /> {row.label}</span></td>
                      <td className="px-2"><span className="flex items-center gap-3"><input aria-label={row.label} type="number" min={0} value={limits[id][index]} onChange={(event) => setLimits((curr) => ({ ...curr, [id]: curr[id].map((item, i) => (i === index ? Number(event.target.value) : item)) }))} className="h-[28px] w-[100px] rounded-[7px] border border-[#cbd7ee] px-2.5 outline-none focus:border-primary" /> {index === 0 && id === "pro" ? <span className="rounded-full bg-[#dfe9ff] px-2.5 py-0.5" title="Cheksiz"><InfinityIcon className="size-4" /></span> : row.unit}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Card className="p-3.5 pb-1.5">
              <CardTitle icon={Zap} title="Imkoniyatlar" text="Ushbu tarifda qaysi funksiyalar mavjud bo'lishini tanlang." />
              <ul className="mt-1.5 divide-y divide-[#eaf0f8]">
                {planFeatures.map((row, index) => (
                  <li key={row.label} className="flex items-center gap-4 py-[4.5px]"><row.icon className="size-[22px] text-ink" strokeWidth={1.7} /><span className="flex-1 text-[12.5px] font-semibold leading-tight text-ink">{row.label}<span className="block text-[11.5px] font-normal text-body">{row.text}</span></span><Switch checked={features[id][index]} onChange={(next) => setFeatures((curr) => ({ ...curr, [id]: curr[id].map((item, i) => (i === index ? next : item)) }))} /></li>
                ))}
              </ul>
            </Card>
          </div>
          <div className="flex items-center gap-4 rounded-[11px] border border-[#ffd9b0] bg-[#fff3e5] px-4 py-2.5 text-[12.5px] text-[#7a3600]"><AlertTriangle className="size-6 shrink-0 text-[#e8590c]" /><span><b className="block text-[13.5px]">Narx o&apos;zgarishi faqat yangi obunalarga qo&apos;llanadi.</b>Mavjud {subscribers[id]} mijoz eski narxda ({som(plan.monthly)} / oy) qoladi.</span></div>
          <div className="flex justify-end gap-3 pt-1">
            <Btn size="lg" className="min-w-[178px]" onClick={() => toast("success", `${names[id]} tarifidan nusxa olindi`)}><Copy className="size-5" /> Nusxa olish</Btn>
            <Btn size="lg" tone="primary" className="min-w-[164px]" disabled={!names[id].trim() || !prices[id]} onClick={() => toast("success", "Tarif saqlandi")}><Check className="size-5" /> Saqlash</Btn>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
