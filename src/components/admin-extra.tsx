"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bold,
  BookOpen,
  Calendar,
  CalendarDays,
  Car,
  Check,
  CheckCheck,
  CircleAlert,
  CircleCheck,
  CircleX,
  Clock,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Filter,
  Flag,
  Globe,
  GripVertical,
  Headphones,
  ImageIcon,
  Info,
  Italic,
  Layers,
  LayoutGrid,
  Link2,
  List,
  ListOrdered,
  Lock,
  MapPin,
  Megaphone,
  MessageCircle,
  Mic,
  Monitor,
  MoreHorizontal,
  Palette,
  Paperclip,
  Pencil,
  Phone,
  Pin,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shirt,
  SlidersHorizontal,
  Sparkles,
  Store,
  Tag,
  Timer,
  Trash2,
  Trophy,
  Underline,
  Unlink,
  Upload,
  User,
  UserPlus,
  Users,
  X,
  type LucideIcon,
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
import { StackedBars } from "./charts";
import { LogoMark } from "./logo";
import { Modal, Switch } from "./ui";
import { DNS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";

/* 90 — domains */
type DnsState = "ok" | "bad" | "wait";
const domainRows: { name: string; niche: string; client: string; site: string; cname: DnsState; ssl: DnsState; date: string; check: string }[] = [
  { name: "modauz.uz", niche: "Kiyim", client: "ModaUZ", site: "ModaUZ", cname: "ok", ssl: "ok", date: "10.12.2026", check: "5 daqiqa oldin" },
  { name: "parfumstore.uz", niche: "Atir", client: "ParfumStore", site: "ParfumStore", cname: "bad", ssl: "bad", date: "09.12.2026", check: "2 daqiqa oldin" },
  { name: "coffeehub.uz", niche: "Kafe", client: "CoffeeHub", site: "CoffeeHub", cname: "ok", ssl: "ok", date: "08.12.2026", check: "7 daqiqa oldin" },
  { name: "evrodent.uz", niche: "Klinika", client: "EvroDent Clinic", site: "EvroDent", cname: "ok", ssl: "ok", date: "07.12.2026", check: "6 daqiqa oldin" },
  { name: "beautysalon.uz", niche: "Salon", client: "BeautySalon", site: "BeautySalon", cname: "ok", ssl: "ok", date: "05.12.2026", check: "9 daqiqa oldin" },
  { name: "techmarket.uz", niche: "Elektronika", client: "TechMarket", site: "TechMarket", cname: "ok", ssl: "ok", date: "03.12.2026", check: "12 daqiqa oldin" },
  { name: "homedecor.uz", niche: "Uy jihozlari", client: "HomeDecor", site: "HomeDecor", cname: "ok", ssl: "ok", date: "02.12.2026", check: "15 daqiqa oldin" },
  { name: "fitzone.uz", niche: "Sport", client: "FitZone", site: "FitZone", cname: "ok", ssl: "ok", date: "01.12.2026", check: "17 daqiqa oldin" },
  { name: "cafeteria.uz", niche: "Restoran", client: "Cafeteria", site: "Cafeteria", cname: "wait", ssl: "wait", date: "30.11.2026", check: "20 daqiqa oldin" },
  { name: "salonlux.uz", niche: "Salon", client: "SalonLux", site: "SalonLux", cname: "ok", ssl: "ok", date: "28.11.2026", check: "23 daqiqa oldin" },
];

const DnsMark = ({ state }: { state: DnsState }) =>
  state === "ok" ? <CircleCheck className="size-4 shrink-0 fill-[#0f9d4c] text-white" /> : state === "bad" ? <CircleX className="size-4 shrink-0 fill-[#e8112d] text-white" /> : <Clock className="size-4 shrink-0 text-[#ef7d0b]" />;

const sslPill: Record<DnsState, ReactNode> = {
  ok: <Pill icon={Lock}>Ulangan</Pill>,
  bad: <Pill tone="red" icon={Lock}>Xato</Pill>,
  wait: <Pill tone="orange" icon={Lock}>Kutilmoqda</Pill>,
};
const sslName: Record<DnsState, string> = { ok: "Ulangan", bad: "Xato", wait: "Kutilmoqda" };

export function DomainsAdmin() {
  const { toast } = useApp();
  const [open, setOpen] = useState<string | null>("parfumstore.uz");
  const [picked, setPicked] = useState<string[]>(["parfumstore.uz"]);
  const [ssl, setSsl] = useState("Barchasi");
  const [client, setClient] = useState("Barchasi");
  const [removed, setRemoved] = useState<string[]>([]);
  const [tab, setTab] = useState("dns");
  const [page, setPage] = useState(1);
  const rows = domainRows.filter((row) => !removed.includes(row.name) && (ssl === "Barchasi" || sslName[row.ssl] === ssl) && (client === "Barchasi" || row.client === client));
  const domain = domainRows.find((row) => row.name === open);
  const good = domain?.cname === "ok";
  return (
    <AdminShell
      icon={Globe}
      title="Domenlar"
      subtitle="Mijozlarning o'z domenlarini ulash, DNS va SSL holatini nazorat qilish."
      search="Domen, mijoz, sayt nomi..."
      side={
        domain ? (
          <SidePanel width={334} onClose={() => setOpen(null)} title={<a href={`https://${domain.name}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-[20px]">{domain.name} <ExternalLink className="size-[17px] text-primary" /></a>}>
            <p className="text-[12.5px] text-body">{domain.client} — {domain.niche === "Atir" ? "Atir, parfyumeriya" : domain.niche}</p>
            <div className={cn("mt-2.5 flex items-center gap-3.5 rounded-[10px] px-3 py-2.5", good ? "bg-[#e3f9eb]" : "bg-[#ffe3e5]")}>
              <span className={cn("grid size-9 place-items-center rounded-[9px] bg-white/60", good ? "text-[#0a8a3e]" : "text-[#e8112d]")}><Lock className="size-6" /></span>
              <span className={cn("text-[14.5px] font-bold leading-snug", good ? "text-[#0a7a38]" : "text-[#c01028]")}>{good ? "Domen to'liq ulangan" : "Domen to'liq ulanmagan"}<span className="block text-[12.5px] font-normal text-ink">{good ? "DNS va SSL ishlayapti." : domain.cname === "wait" ? "CNAME yozuvi tarqalishi kutilmoqda." : "CNAME yozuvi noto'g'ri (www uchun)."}</span></span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 border-b border-line text-[13px] font-medium text-ink">
              {[["dns", "DNS va ulanish"], ["tarix", "Tarix"], ["soz", "Sozlamalar"]].map(([id, label]) => <button key={id} onClick={() => setTab(id)} className={cn("relative pb-2.5 pt-1", tab === id && "text-primary after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-primary")}>{label}</button>)}
            </div>
            {tab === "dns" ? (
              <>
                <h3 className="mt-3 text-[15px] font-bold text-ink">DNS yozuvlari tekshiruvi</h3>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11.5px] text-ink">
                  {[
                    { title: "Kerak bo'ladigan (to'g'ri) yozuvlar", value: DNS.cnameValue, state: "ok" as DnsState, tone: "bg-[#eafbf0] [&>b]:bg-[#d3f5de]" },
                    { title: "Hozirgi (topilgan) yozuvlar", value: domain.cname === "ok" ? DNS.cnameValue : domain.name, state: domain.cname, tone: good ? "bg-[#eafbf0] [&>b]:bg-[#d3f5de]" : "bg-[#fff0f1] [&>b]:bg-[#ffdcdf]" },
                  ].map((box) => (
                    <div key={box.title} className={cn("overflow-hidden rounded-[8px]", box.tone)}>
                      <b className="block whitespace-nowrap px-1.5 py-1.5 text-[9.8px] font-semibold tracking-tight">{box.title}</b>
                      <div className="space-y-2.5 p-2">
                        <div className="flex gap-2"><DnsMark state="ok" /><span className="leading-snug"><b className="font-semibold">A (asosiy domen)</b><span className="block">@ → {DNS.aRecord}</span></span></div>
                        <div className="flex gap-2"><DnsMark state={box.state} /><span className="min-w-0 leading-snug"><b className="font-semibold">CNAME (www)</b><span className="block whitespace-nowrap text-[10.6px] tracking-tight">www → {box.value}</span></span></div>
                      </div>
                    </div>
                  ))}
                </div>
                {!good ? (
                  <>
                    <div className="mt-2.5 flex gap-3 rounded-[10px] border border-[#ffe0b8] bg-[#fff6ea] px-3 py-2.5 text-[12px] leading-[1.45] text-ink"><Info className="mt-0.5 size-[19px] shrink-0 text-[#ef7d0b]" /><span><b>CNAME yozuvi noto&apos;g&apos;ri</b> — mijoz panelida<br />www uchun <b>{DNS.cnameValue}</b> yozuvini qo&apos;yishi kerak.</span></div>
                    <Card className="mt-2.5 bg-[#f7faff] p-3">
                      <h3 className="text-[14px] font-bold text-ink">Qanday tuzatish kerak?</h3>
                      <ol className="mt-1.5 space-y-2 text-[12px] leading-snug text-ink">
                        {["Domen provayder (masalan, Reg.uz, UzDomain, Nic.uz) paneliga kiring.", "DNS yozuvlar bo'limida www uchun CNAME yozuvini toping."].map((text, index) => <li key={text} className="flex gap-3"><span className="grid h-[17px] w-5 shrink-0 place-items-center rounded-[5px] bg-primary text-[11px] font-semibold text-white">{index + 1}</span>{text}</li>)}
                        <li className="flex gap-3"><span className="grid h-[17px] w-5 shrink-0 place-items-center rounded-[5px] bg-primary text-[11px] font-semibold text-white">3</span><span>Uning qiymatini <code>{domain.name}</code> o&apos;rniga <code className="rounded border border-[#dbe6fb] bg-white px-1 font-semibold">{DNS.cnameValue}</code> ga o&apos;zgartiring.</span></li>
                      </ol>
                    </Card>
                    <Btn tone="primary" size="lg" className="mt-3.5 w-full" onClick={() => { navigator.clipboard.writeText(`${domain.name}: www uchun CNAME → ${DNS.cnameValue}; @ uchun A → ${DNS.aRecord}`); toast("success", "Yo'riqnoma matni nusxalandi — Telegramga joylang"); }}><Send className="size-5" /> Yo&apos;riqnomani Telegramga yuborish</Btn>
                  </>
                ) : null}
              </>
            ) : tab === "tarix" ? (
              <ol className="mt-3 space-y-2.5 text-[12.5px] text-ink">{[["Domen ulandi", domain.date], ["Oxirgi DNS tekshiruv", domain.check]].map(([text, time]) => <li key={text} className="flex justify-between rounded-[9px] bg-[#f4f8ff] px-3 py-2.5"><b>{text}</b>{time}</li>)}</ol>
            ) : (
              <div className="mt-3 rounded-[10px] bg-[#f4f8ff] px-3 py-3 text-[12.5px] text-ink">Saytga bog&apos;langan: <b>{domain.site}</b>. SSL sertifikati avtomatik yangilanadi.</div>
            )}
            <div className="mt-4 grid grid-cols-[1.15fr_1fr] gap-2.5 border-t border-[#eaf0f8] pt-3">
              <Btn size="lg" className="!px-2" onClick={() => toast("info", `${domain.name} qayta tekshirilmoqda`)}><RefreshCw className="size-[18px]" /> Qayta tekshirish</Btn>
              <Btn size="lg" tone="danger" onClick={() => { if (window.confirm(`${domain.name} domenini uzasizmi?`)) { setRemoved((curr) => [...curr, domain.name]); setOpen(null); toast("error", "Domen uzildi"); } }}><Unlink className="size-[18px]" /> Uzish</Btn>
            </div>
          </SidePanel>
        ) : undefined
      }
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi icon={CircleCheck} tone="green" label="Ulangan" value="52" trend={<Trend>+12%</Trend>} />
        <Kpi icon={Clock} tone="orange" label="DNS kutilmoqda" value="7" />
        <Kpi icon={AlertTriangle} tone="red" label="SSL xatosi" value="2" />
        <Kpi icon={CalendarDays} tone="orange" label="Muddati tugayapti" value="3" />
      </div>
      <Card className="flex flex-wrap items-end gap-3 px-4 py-2.5">
        <FilterSelect label="Holat" options={["Barchasi", "Ulangan", "Ulanmagan"]} className="w-[106px]" />
        <FilterSelect label="DNS holati" options={["Barchasi", "To'g'ri", "Xato"]} className="w-[106px]" />
        <FilterSelect label="SSL holati" options={["Barchasi", "Ulangan", "Xato", "Kutilmoqda"]} value={ssl} onChange={setSsl} className="w-[106px]" />
        <FilterSelect label="Mijoz" options={["Barchasi", ...domainRows.map((row) => row.client)]} value={client} onChange={setClient} className="w-[106px]" />
        <FilterSelect label="Ulangan sana" icon={Calendar} options={["Boshlanish – Tugash", "Oxirgi 30 kun"]} className="w-[172px]" />
        <Btn aria-label="Qidirish" className="!px-2.5" onClick={() => toast("info", `${rows.length} ta domen topildi`)}><Search className="size-[17px]" /></Btn>
        <Btn aria-label="Filtrni tozalash" className="!px-2.5" onClick={() => { setSsl("Barchasi"); setClient("Barchasi"); }}><SlidersHorizontal className="size-[17px] text-primary" /></Btn>
      </Card>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-[11.3px] tracking-[-0.03em] [&_td]:px-1 [&_th]:px-1 text-ink">
          <TableHead className="!bg-transparent" cells={[<Tick key="all" on={picked.length === rows.length && rows.length > 0} label="Hammasi" onChange={() => setPicked(picked.length === rows.length ? [] : rows.map((row) => row.name))} />, "Domen", "Mijoz", "Sayt", "DNS (A / CNAME)", "SSL holati", "Ulangan sana", "Oxirgi tekshiruv", "Amallar"]} />
          <tbody>
            {rows.map((row) => {
              const on = picked.includes(row.name);
              return (
                <tr key={row.name} onClick={() => { setOpen(row.name); setTab("dns"); }} className={cn("h-[36px] cursor-pointer border-t border-[#eaf0f8]", row.name === open ? "bg-[#dfe9fb]" : "hover:bg-[#f6f9ff]")}>
                  <td className="pl-3.5"><Tick on={on} label={row.name} onChange={() => setPicked((curr) => (on ? curr.filter((name) => name !== row.name) : [...curr, row.name]))} /></td>
                  <td className="px-2"><span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium">{row.name} <ExternalLink className="size-3.5 text-primary" /></span></td>
                  <td className="px-2"><span className="inline-flex items-center gap-2 whitespace-nowrap font-medium"><BizIcon niche={row.niche} size={26} /> {row.client}</span></td>
                  <td className="px-2">{row.site}</td>
                  <td className="px-2"><span className="inline-flex items-center gap-3"><span className="inline-flex items-center gap-1"><DnsMark state="ok" /> A</span><span className="inline-flex items-center gap-1"><DnsMark state={row.cname} /> CNAME</span></span></td>
                  <td className="px-2">{sslPill[row.ssl]}</td>
                  <td className="px-2">{row.date}</td>
                  <td className="whitespace-nowrap px-2">{row.check}</td>
                  <td className="px-2 text-center"><MoreHorizontal className="mx-auto size-[18px]" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <Pager total={<>Jami: <b>64</b> ta domen</>} pages={4} page={page} onPage={setPage} className="px-1.5 pt-3" />
    </AdminShell>
  );
}

/* 91 — templates */
const tplRows = [
  { id: "moda", img: "t-moda", name: "Moda v3", niche: "Kiyim", status: "Faol", used: 64 },
  { id: "parfum", img: "t-parfum", name: "Parfyumeriya", niche: "Atir", status: "Beta", used: 18 },
  { id: "kafe", img: "t-kafe", name: "Kafe", niche: "Kafe", status: "Faol", used: 31 },
  { id: "klinika", img: "t-klinika", name: "Klinika", niche: "Klinika", status: "Faol", used: 25 },
  { id: "salon", img: "t-salon", name: "Salon", niche: "Salon", status: "Yashirin", used: 7 },
  { id: "elektro", img: "t-elektro", name: "Elektronika", niche: "Elektronika", status: "Faol", used: 22 },
];
const tplStatus: Record<string, ReactNode> = { Faol: <Pill>Faol</Pill>, Beta: <Pill tone="purple">Beta</Pill>, Yashirin: <Pill tone="orange" icon={EyeOff}>Yashirin</Pill> };
const stdSections = ["Hero (asosiy banner)", "Kategoriyalar", "Mahsulotlar", "Aksiyalar", "Afzalliklar (bizning ustunliklarimiz)", "Mijozlar fikri", "FAQ (tez-tez so'raladigan savollar)"];
type TplTab = "tpl" | "sec" | "col";

export function TemplatesAdmin() {
  const { toast } = useApp();
  const [tab, setTab] = useState<TplTab>("tpl");
  const [open, setOpen] = useState<string | null>("moda");
  const [niche, setNiche] = useState("Barchasi");
  const [status, setStatus] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [list, setList] = useState(false);
  const [questions, setQuestions] = useState(["Ushbu mahsulotning narxi qancha?", "O'lchamlar qaysilar mavjud?", "Yetkazib berish qancha vaqt oladi?", "Qanday to'lov usullari bor?", "Aksiya va chegirmalar bormi?"]);
  const [sections, setSections] = useState(stdSections.map((_, index) => index < 6));
  const [visible, setVisible] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const rows = tplRows.filter((row) => (niche === "Barchasi" || row.niche === niche) && (status === "Barchasi" || row.status === status) && row.name.toLowerCase().includes(query.toLowerCase()));
  const tpl = tplRows.find((row) => row.id === open);
  return (
    <AdminShell
      icon={LayoutGrid}
      title="Shablonlar va bo'limlar"
      subtitle="Sayt shablonlari, tayyor bo'limlar va dizayn rang to'plamlarini boshqaring."
      search="Shablon, bo'lim, soha..."
      side={
        tpl && tab === "tpl" ? (
          <SidePanel width={312} title={<span className="text-[17px]">Shablon sozlamalari</span>} onClose={() => setOpen(null)}>
            <div className="flex items-center gap-2.5"><Image src={`/design/adm/${tpl.img}.jpg`} alt="" width={120} height={70} className="h-[35px] w-[57px] rounded-[5px] object-cover" /><div><div className="flex items-center gap-3 text-[14.5px] font-bold text-ink">{tpl.name} <span className="rounded-full bg-[#e9effb] px-2 py-0.5 text-[11.5px] font-medium">v1.4</span> {tplStatus[tpl.status]}</div><p className="text-[11.5px] text-body">{tpl.niche} sohasiga mo&apos;ljallangan shablon</p></div></div>
            <div className="mt-2.5"><FilterSelect key={tpl.id} label="Soha *" options={[tpl.niche, ...tplRows.filter((row) => row.id !== tpl.id).map((row) => row.niche)]} /></div>
            <h3 className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-ink">Ovozli yordamchi savollari <Info className="size-3.5 text-body" /></h3>
            <p className="text-[10.5px] text-body">Mijozlar savol berishi mumkin bo&apos;lgan tayyor savollar.</p>
            <ul className="mt-1.5 divide-y divide-[#eaf0f8] rounded-[8px] border border-[#e3ebf9]">
              {questions.map((question, index) => (
                <li key={index} className="flex h-[23px] items-center gap-2.5 px-1.5 text-[11.5px] text-ink">
                  <GripVertical className="size-3.5 shrink-0" />
                  <span className="min-w-0 flex-1 truncate">{question}</span>
                  <button aria-label="Tahrirlash" onClick={() => { const next = window.prompt("Savol", question); if (next?.trim()) setQuestions((curr) => curr.map((item, i) => (i === index ? next.trim() : item))); }}><Pencil className="size-3.5 text-primary" /></button>
                  <button aria-label="O'chirish" onClick={() => setQuestions((curr) => curr.filter((_, i) => i !== index))}><Trash2 className="size-3.5 text-[#e8112d]" /></button>
                </li>
              ))}
            </ul>
            <Btn className="mt-2 !h-[28px] w-full !bg-[#f3f8ff] !text-[12.5px] !text-primary" onClick={() => { const next = window.prompt("Yangi savol"); if (next?.trim()) setQuestions((curr) => [...curr, next.trim()]); }}><Plus className="size-4" /> Savol qo&apos;shish</Btn>
            <h3 className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-ink">Standart bo&apos;limlar (yangi sayt uchun) <Info className="size-3.5 text-body" /></h3>
            <p className="text-[10.5px] text-body">Shablon asosida yaratilganda avtomatik qo&apos;shiladigan bo&apos;limlar.</p>
            <ul className="mt-1 divide-y divide-[#eaf0f8]">
              {stdSections.map((name, index) => <li key={name} className="flex h-[21px] items-center gap-3 px-2.5 text-[11.5px] text-ink"><span className="scale-[.82]"><Tick on={sections[index]} label={name} onChange={() => setSections((curr) => curr.map((on, i) => (i === index ? !on : on)))} /></span><span className="flex-1">{name}</span><GripVertical className="size-3.5" /></li>)}
            </ul>
            <div className="mt-3.5 flex items-center gap-2 text-[12.5px] font-semibold text-ink"><span className="flex-1">Yangi mijozlarga ko&apos;rsatish<span className="block text-[10.5px] font-normal text-body">Yangi sayt yaratayotganda ushbu shablonni ko&apos;rsatish</span></span><Switch checked={visible} onChange={setVisible} /></div>
            <div className="mt-4 grid grid-cols-[1fr_1.08fr] gap-2.5 border-t border-[#eaf0f8] pt-3"><Btn className="!h-[36px]" onClick={() => toast("success", `${tpl.name} nusxalandi`)}><Copy className="size-[17px]" /> Nusxa olish</Btn><Btn tone="primary" className="!h-[36px]" onClick={() => toast("success", "Shablon saqlandi")}><Check className="size-[18px]" /> Saqlash</Btn></div>
          </SidePanel>
        ) : undefined
      }
    >
      <CountTabs value={tab} onChange={setTab} items={[{ id: "tpl", label: "Shablonlar", count: "28", icon: LayoutGrid }, { id: "sec", label: "Bo'limlar", count: "86", icon: Layers, iconTone: "text-primary" }, { id: "col", label: "Ranglar to'plami", count: "12", icon: Palette, iconTone: "text-primary" }]} />
      {tab === "tpl" ? (
        <>
          <div className="flex flex-wrap items-end gap-3 px-2.5">
            <FilterSelect label="Soha" options={["Barchasi", ...tplRows.map((row) => row.niche)]} value={niche} onChange={setNiche} className="w-[104px]" />
            <FilterSelect label="Holat" options={["Barchasi", "Faol", "Beta", "Yashirin"]} value={status} onChange={setStatus} className="w-[104px]" />
            <FilterSelect label="Versiya" options={["Barchasi", "v1.4"]} className="w-[104px]" />
            <SearchBox placeholder="Shablon nomi bo'yicha izlash..." value={query} onChange={setQuery} className="w-[178px] flex-1 [&>input]:text-[11.5px]" />
            <span className="flex rounded-[8px] border border-[#cbd7ee] bg-white p-px">{[LayoutGrid, List].map((Icon, index) => <button key={index} aria-label={index ? "Ro'yxat" : "Katak"} onClick={() => setList(index === 1)} className={cn("grid h-[29px] w-[33px] place-items-center rounded-[7px]", list === (index === 1) && "bg-[#e3eeff] text-primary")}><Icon className="size-[18px]" /></button>)}</span>
            <Btn tone="primary" onClick={() => toast("info", "Yangi shablon paketi yuklang (.zip)")}><Plus className="size-4" /> Yangi shablon</Btn>
          </div>
          <div className={cn("grid gap-2.5", list ? "grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3")}>
            {rows.map((row) => (
              <article key={row.id} onClick={() => setOpen(row.id)} className={cn("cursor-pointer rounded-[12px] border bg-white p-2 shadow-[0_2px_10px_rgba(22,45,106,0.06)]", open === row.id ? "border-[1.5px] border-primary" : "border-[#e3ebf9]", list && "flex items-center gap-4")}>
                <Image src={`/design/adm/${row.img}.jpg`} alt={`${row.name} shabloni`} width={520} height={290} className={cn("rounded-[8px] object-cover", list ? "h-[90px] w-[160px]" : "aspect-[262/150] w-full")} />
                <div className="flex-1 px-1">
                  <h3 className="mt-1 text-[14.5px] font-bold leading-tight text-ink">{row.name}</h3>
                  <div className="mt-1 flex items-center gap-2"><NichePill niche={row.niche} /><span className="rounded-full bg-[#e9effb] px-2 py-0.5 text-[11.5px] text-ink">v1.4</span><span className="ml-auto">{tplStatus[row.status]}</span></div>
                  <p className="mt-1.5 flex items-center gap-2 text-[12px] text-ink"><Layers className="size-4" /> {row.used} ta sayt ishlatyapti</p>
                </div>
                <div className="mt-1.5 flex justify-between gap-1 [&>button]:!gap-1 [&>button]:!px-1.5 [&>button]:!text-[10.8px]"><Btn size="sm" onClick={(event) => { event.stopPropagation(); setPreview(row.img); }}><Eye className="size-3.5 text-primary" /> Ko&apos;rish</Btn><Btn size="sm" onClick={() => setOpen(row.id)}><Pencil className="size-3.5 text-primary" /> Tahrirlash</Btn><Btn size="sm" onClick={() => toast("info", `${row.name}: yangi versiya faylini tanlang`)}><Upload className="size-3.5 text-primary" /> Yangi versiya</Btn></div>
              </article>
            ))}
          </div>
          <Pager total={<>Jami: <b>28</b> ta shablon</>} perPage="6" pages={5} page={page} onPage={setPage} className="px-1.5" />
        </>
      ) : tab === "sec" ? (
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">{stdSections.map((name) => <Card key={name} className="p-4 text-[13.5px] font-semibold text-ink"><Layers className="mb-3 size-6 text-primary" />{name}<div className="mt-2"><Pill>Faol</Pill></div></Card>)}</div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">{[["Moda", "#0b1233", "#c8a27a", "#f5efe9"], ["Parfyum", "#4b1457", "#e58fc0", "#fff0f8"], ["Kafe", "#3a2417", "#c98b4a", "#f7efe6"], ["Klinika", "#0b6f9c", "#62c6e8", "#eaf8fd"]].map(([name, ...colors]) => <Card key={name} className="p-4 text-[13.5px] font-semibold text-ink"><div className="mb-3 flex h-12 overflow-hidden rounded-[9px]">{colors.map((color) => <span key={color} className="flex-1" style={{ background: color }} />)}</div>{name}</Card>)}</div>
      )}
      <Modal open={Boolean(preview)} onClose={() => setPreview(null)} title="Shablon ko'rinishi" width={760}>{preview ? <Image src={`/design/adm/${preview}.jpg`} alt="Shablon" width={1040} height={580} className="w-full rounded-xl" /> : null}</Modal>
    </AdminShell>
  );
}

/* 92 — support inbox */
type Channel = "Telegram" | "Chat" | "Qo'ng'iroq";
const ChannelMark = ({ name }: { name: Channel }) => <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px] text-ink">{name === "Telegram" ? <Send className="size-4 fill-[#1c9bef] text-[#1c9bef]" /> : name === "Chat" ? <MessageCircle className="size-4 text-primary" /> : <Phone className="size-4 text-primary" />} {name}</span>;
const inbox: { id: string; client: string; niche: string; subject: string; channel: Channel; time: string; level: "Yuqori" | "O'rta" | "Past" }[] = [
  { id: "#45821", client: "ModaUZ", niche: "Kiyim", subject: "Domen ulanmayapti, yordam bering", channel: "Telegram", time: "14:18", level: "Yuqori" },
  { id: "#45820", client: "ParfumStore", niche: "Atir", subject: "To'lov o'tmadi, chek chiqmayapti", channel: "Chat", time: "13:56", level: "O'rta" },
  { id: "#45819", client: "CoffeeHub", niche: "Kafe", subject: "Saytga yangi bo'lim qo'shish mumkinmi?", channel: "Qo'ng'iroq", time: "13:40", level: "O'rta" },
  { id: "#45818", client: "EvroDent Clinic", niche: "Klinika", subject: "Shablonni o'zgartirishda nima qilish kerak?", channel: "Telegram", time: "12:27", level: "Yuqori" },
  { id: "#45817", client: "TechMarket", niche: "Elektronika", subject: "AI mahsulot tavsifi ishlamayapti", channel: "Chat", time: "11:03", level: "Past" },
  { id: "#45816", client: "BeautySalon", niche: "Salon", subject: "Rasmlar yuklanmayapti (xato 413)", channel: "Telegram", time: "10:47", level: "O'rta" },
];
const levelTone = { Yuqori: "red", "O'rta": "orange", Past: "green" } as const;
type Msg = { kind: "client" | "support" | "note" | "file"; text: string; time: string };
const firstChat: Msg[] = [
  { kind: "client", time: "14:18", text: "Assalomu alaykum! Biz o'z domenimizni (modauz.uz) uladik, lekin sayt hali ochilmayapti. Yordam bera olasizmi?" },
  { kind: "support", time: "14:22", text: "Va alaykum assalom! Albatta, tekshirib ko'ramiz. Iltimos, domenni qachon ulaganingizni va hozirgi xato xabarini (screenshot) yuboring." },
  { kind: "file", time: "14:27", text: "Mana, hozir shunday xato chiqayapti." },
  { kind: "note", time: "14:29", text: "DNS tekshirildi — CNAME noto'g'ri. Mijozga yo'riqnoma yuborish va 15 daqiqadan so'ng qayta tekshirish." },
  { kind: "support", time: "14:31", text: "Rahmat! Muammo aniq: CNAME yozuvi noto'g'ri. Men sizga to'g'ri sozlash bo'yicha yo'riqnomani yuboraman." },
];
const ready = ["Tayyor javoblar", "Rahmat, tekshirib javob beramiz.", "Iltimos, ekran rasmini yuboring.", "Muammo hal bo'ldi, qayta urinib ko'ring."];
type InTab = "new" | "work" | "wait" | "done";
const Letter = ({ size = 36, children = "M" }: { size?: number; children?: ReactNode }) => <span className="grid shrink-0 place-items-center rounded-full bg-[#c3a5f5] font-semibold text-white" style={{ width: size, height: size, fontSize: size * 0.45 }}>{children}</span>;

export function Tickets() {
  const { toast, setSupport } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState<InTab>("new");
  const [active, setActive] = useState("#45821");
  const [channel, setChannel] = useState("Barcha kanallar");
  const [level, setLevel] = useState("Barcha ustuvorlik");
  const [chats, setChats] = useState<Record<string, Msg[]>>({ "#45821": firstChat });
  const [mode, setMode] = useState<"reply" | "note">("reply");
  const [draft, setDraft] = useState("");
  const [tags, setTags] = useState(["Domen", "Ulash"]);
  const [page, setPage] = useState(1);
  const item = inbox.find((row) => row.id === active)!;
  const chat = chats[active] ?? [{ kind: "client" as const, time: item.time, text: item.subject }];
  const rows = tab === "new" ? inbox.filter((row) => (channel === "Barcha kanallar" || row.channel === channel) && (level === "Barcha ustuvorlik" || row.level === level)) : [];
  const send = () => {
    if (!draft.trim()) return;
    const now = new Date().toLocaleTimeString("uz", { hour: "2-digit", minute: "2-digit", hour12: false });
    setChats((curr) => ({ ...curr, [active]: [...chat, { kind: mode === "note" ? "note" : "support", text: draft.trim(), time: now }] }));
    setDraft("");
  };
  return (
    <AdminShell icon={Headphones} title="Murojaatlar (Support)" subtitle="Mijozlar murojaatlarini qabul qilish va boshqarish." search="Murojaat ID, mijoz, mavzu...">
      <div className="grid items-start gap-2.5 xl:grid-cols-[1fr_304px]">
        <div className="min-w-0 space-y-2.5">
          <CountTabs value={tab} onChange={setTab} items={[{ id: "new", label: "Yangi", count: "6", dot: "#0060ff" }, { id: "work", label: "Jarayonda", count: "12", dot: "#5d6ab8" }, { id: "wait", label: "Javob kutilmoqda", count: "4", dot: "#ef6a0b" }, { id: "done", label: "Yopilgan", count: "184", dot: "#12a150" }]} />
          <div className="grid items-start gap-2.5 lg:grid-cols-[342px_1fr]">
            <div>
              <Card className="p-1.5">
                <div className="flex items-center gap-2.5 px-1 pb-2.5 pt-1.5"><FilterSelect options={["Barcha kanallar", "Telegram", "Chat", "Qo'ng'iroq"]} value={channel} onChange={setChannel} className="flex-1" /><FilterSelect options={["Barcha ustuvorlik", "Yuqori", "O'rta", "Past"]} value={level} onChange={setLevel} className="flex-1" /><Btn aria-label="Tozalash" className="!px-2.5" onClick={() => { setChannel("Barcha kanallar"); setLevel("Barcha ustuvorlik"); }}><Filter className="size-[18px]" /></Btn></div>
                <div className="space-y-1">
                  {rows.map((row) => (
                    <button key={row.id} onClick={() => setActive(row.id)} className={cn("grid w-full grid-cols-[38px_1fr_auto] gap-x-3 rounded-[11px] border px-2.5 py-2 text-left", row.id === active ? "border-[1.5px] border-primary bg-[#f3f8ff]" : "border-[#e6edf8]")}>
                      {row.id === "#45821" ? <Letter /> : <BizIcon niche={row.niche} size={37} />}
                      <span className="flex min-w-0 items-start justify-between"><span className="text-[13.5px] font-semibold leading-tight text-ink">{row.client}<span className="block text-[12px] font-normal text-body">{row.id}</span></span><ChannelMark name={row.channel} /></span>
                      <span className="flex flex-col items-end gap-1 text-[12px] text-ink">{row.time}<span className="size-[8px] rounded-full bg-primary" /></span>
                      <span className="col-start-2 mt-0.5 truncate text-[12px] text-ink">{row.subject}</span>
                      <Pill tone={levelTone[row.level]} dot={false} className="!py-[2px]">{row.level}</Pill>
                    </button>
                  ))}
                  {rows.length === 0 ? <p className="py-16 text-center text-muted">Bu bo&apos;limdagi murojaatlar demo ma&apos;lumotda yo&apos;q.</p> : null}
                </div>
              </Card>
              <div className="flex items-center justify-between px-1 pt-5 text-[11.5px] text-ink"><span className="flex items-center gap-2">Har bir sahifada: <FilterSelect options={["20", "50"]} className="w-[62px]" /></span>Jami: 6 ta yangi<span className="flex items-center gap-1">{[1, 2, 3].map((n) => <button key={n} onClick={() => setPage(n)} className={cn("grid size-[21px] place-items-center rounded-[6px] font-semibold", page === n && "bg-primary text-white")}>{n}</button>)} …</span></div>
            </div>
            <Card className="flex min-h-[618px] min-w-0 flex-col">
              <div className="flex items-center gap-3 border-b border-[#eaf0f8] px-3 py-2"><Letter>{item.client[0]}</Letter><div className="mr-auto text-[15.5px] font-bold leading-tight text-ink">{item.client}<span className="block text-[12px] font-normal text-body">{item.id} &nbsp;•&nbsp; {item.subject}</span></div><Pill tone="blue" dot={false} className="!px-4">Yangi</Pill><button aria-label="Amallar" onClick={() => toast("info", item.id)}><MoreHorizontal className="size-5" /></button></div>
              <div className="max-h-[430px] flex-1 space-y-2.5 overflow-y-auto px-3 py-2 text-[12px] leading-[1.45] text-ink">
                {chat.map((msg, index) =>
                  msg.kind === "note" ? (
                    <div key={index} className="rounded-[9px] border border-[#ffdfae] bg-[#fff3dc] px-3 py-1.5"><div className="flex items-center gap-3 font-semibold"><Pin className="size-[17px] rotate-45 text-[#ef8d0b]" /> Ichki izoh (faqat jamoa uchun)<span className="ml-auto font-normal">Admin • {msg.time}</span></div><p className="pl-[29px]">{msg.text}</p></div>
                  ) : msg.kind === "support" ? (
                    <div key={index} className="flex items-start justify-end gap-2.5"><div className="max-w-[320px]"><div className="text-right font-semibold">Support — Azizbek <span className="ml-1.5 font-normal text-body">{msg.time}</span></div><div className="rounded-[9px] bg-[#d9e8ff] px-3 py-1.5">{msg.text}<CheckCheck className="ml-auto size-4 text-primary" /></div></div><Image src="/design/face/azizbek.jpg" alt="Azizbek" width={60} height={60} className="size-[31px] rounded-full object-cover" /></div>
                  ) : (
                    <div key={index} className="flex items-start gap-2.5"><Letter size={31}>{item.client[0]}</Letter><div className="max-w-[336px]"><div className="font-semibold">{item.client} <span className="ml-1.5 font-normal text-body">{msg.time}</span></div><div className="overflow-hidden rounded-[9px] bg-[#edf0f9]">{msg.kind === "file" ? <div className="flex items-center gap-3 bg-[#e3e8f5] px-3 py-1.5 font-medium"><ImageIcon className="size-6" /><span className="mr-12 leading-snug">domen_xato.png<span className="block font-normal text-body">428 KB</span></span><button aria-label="Yuklab olish" onClick={() => toast("info", "Demo fayl")}><Download className="size-[18px] text-primary" /></button></div> : null}<div className="px-3 py-2">{msg.text}</div></div></div></div>
                  ),
                )}
              </div>
              <div className="border-t border-[#eaf0f8] px-3 pb-2.5">
                <div className="flex items-center gap-5 text-[12.5px] font-medium">
                  {([["reply", "Javob yozish"], ["note", "Ichki izoh"]] as const).map(([id, label]) => <button key={id} onClick={() => setMode(id)} className={cn("relative h-[34px] px-2", mode === id && "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-primary")}>{label}</button>)}
                  <FilterSelect options={ready} value={ready[0]} onChange={(value) => value !== ready[0] && setDraft(value)} className="ml-auto w-[122px]" />
                </div>
                <textarea aria-label="Xabar matni" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={mode === "reply" ? "Mijozga javob yozing..." : "Jamoa uchun izoh..."} className="mt-2 h-[50px] w-full resize-none rounded-[9px] border border-[#cbd7ee] px-3 py-2 text-[12.5px] outline-none focus:border-primary" />
                <div className="mt-1 flex items-center gap-4 max-sm:flex-wrap max-sm:gap-y-2 pl-1 text-ink">
                  {([[Bold, "**"], [Italic, "_"], [Underline, "__"], [Link2, "https://"], [List, "• "], [ListOrdered, "1. "]] as [LucideIcon, string][]).map(([Icon, mark], index) => <button key={index} aria-label={`Format ${index + 1}`} onClick={() => setDraft((curr) => curr + mark)}><Icon className="size-4" /></button>)}
                  <Btn size="sm" className="ml-auto !h-[29px] !text-ink" onClick={() => toast("info", "Fayl tanlang")}><Paperclip className="size-4" /> Fayl biriktirish</Btn>
                  <Btn tone="primary" size="sm" className="!h-[29px] !px-3" disabled={!draft.trim()} onClick={send}><Send className="size-4" /> Yuborish</Btn>
                </div>
              </div>
            </Card>
          </div>
        </div>
        <div className="space-y-2.5">
          <Card className="p-2.5">
            <div className="flex items-center gap-3 px-1"><Letter size={41}>{item.client[0]}</Letter><div className="text-[17px] font-bold leading-tight text-ink"><span className="inline-flex items-center gap-2">{item.client} <ExternalLink className="size-4 text-primary" /></span><span className="block text-[12.5px] font-normal text-body">{item.niche === "Kiyim" ? "Kiyim do'koni" : item.niche}</span></div></div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 [&>span]:justify-center"><PlanPill plan="biznes" /><Pill>Faol</Pill><span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#dbe6fb] text-[12px]"><Calendar className="size-4" /> 12 oy</span></div>
            <div className="mt-2.5 space-y-1.5 border-t border-[#eaf0f8] px-1 pt-2 text-[12px] text-ink"><div>Sayt: <Link className="ml-7 text-primary" href="/s/moda-uz">modauz.saytstudio.uz <ExternalLink className="inline size-3" /></Link></div><div className="flex items-center">Domen: <span className="ml-4 text-primary">modauz.uz</span><span className="ml-auto"><Pill icon={Lock}>Ulangan (SSL)</Pill></span></div></div>
            <div className="mt-2 border-t border-[#eaf0f8] px-1.5 pt-2 text-[12px] text-ink"><div className="flex justify-between text-[13.5px] font-bold">Oxirgi to&apos;lovlar <button className="text-[11.5px] font-medium text-primary" onClick={() => router.push("/admin/tolovlar")}>Barchasini ko&apos;rish</button></div>{[["10.12.2026", "Click"], ["10.11.2026", "Payme"], ["10.10.2026", "Click"]].map(([date, method]) => <div key={date} className="flex items-center justify-between py-1"><span className="flex items-center gap-2"><DnsMark state="ok" /> {date}</span>{som(720000)}<span className="w-[66px]"><PayBadge name={method} /></span></div>)}</div>
            <Btn tone="primary" className="mt-2.5 w-full" onClick={() => { setSupport({ client: item.client, reason: `${item.id} — ${item.subject}`, permission: "edit" }); router.push("/admin/support"); }}><Monitor className="size-[18px]" /> Support rejimida kirish</Btn>
            <Btn className="mt-1.5 w-full !bg-[#edf3ff]" onClick={() => toast("success", "Muddat 30 kunga uzaytirildi")}><Calendar className="size-[18px] text-primary" /> Muddatni uzaytirish</Btn>
          </Card>
          <Card className="space-y-2 p-3 text-[12px] text-ink">
            <h2 className="text-[15.5px] font-bold">Murojaat ma&apos;lumotlari</h2>
            <div className="flex items-center gap-2"><User className="size-4" /><span className="w-[68px]">Mas&apos;ul:</span><FilterSelect options={["Azizbek", "Dildora", "Javohir"]} className="flex-1" /></div>
            <div className="flex items-center gap-2"><Flag className="size-4" /><span className="w-[68px]">Ustuvorlik:</span><FilterSelect key={item.id} options={[item.level, ...["Yuqori", "O'rta", "Past"].filter((name) => name !== item.level)]} className="flex-1" /></div>
            <div className="flex items-center gap-2"><Tag className="size-4" /><span className="w-[68px]">Teglar:</span><span className="flex h-[35px] flex-1 items-center gap-1.5 rounded-[8px] border border-[#cbd7ee] px-1.5">{tags.map((tag) => <button key={tag} aria-label={`${tag} tegini olib tashlash`} onClick={() => setTags(tags.filter((name) => name !== tag))} className="inline-flex items-center gap-1 rounded-[6px] bg-[#e6eefc] px-2 py-1">{tag} <X className="size-3" /></button>)}<button aria-label="Teg qo'shish" className="ml-auto" onClick={() => { const tag = window.prompt("Yangi teg"); if (tag?.trim() && !tags.includes(tag.trim())) setTags([...tags, tag.trim()]); }}><Plus className="size-4" /></button></span></div>
          </Card>
          <div className="flex items-center gap-3 rounded-[11px] border border-[#ffd0d5] bg-[#ffe9eb] px-3 py-2.5 text-[13.5px] font-semibold text-ink"><Timer className="size-6 text-[#e8112d]" /><span>Javob berish: <span className="whitespace-nowrap text-[14.5px] text-[#e8112d]">0:42 qoldi</span></span><span className="ml-auto text-[10.5px] font-normal">SLA: 15 daqiqa</span></div>
        </div>
      </div>
    </AdminShell>
  );
}

/* 93 — AI spend */
const aiTotals = [94, 84, 72, 89, 105, 127, 108, 98, 86, 102, 112, 124, 106, 117, 116, 93, 112, 110, 124, 130, 148, 168, 190, 182, 218, 205, 158, 180, 206, 224, 250];
const aiDays = aiTotals.map((total, index) => ({ label: `${index + 1} Dek`, values: index === 24 ? [130, 56, 32] : [Math.round(total * 0.5), Math.round(total * 0.27), Math.round(total * 0.23)] }));
const aiTop: [string, number][] = [["ModaUZ", 1280], ["EvroDent Clinic", 920], ["ParfumStore", 640], ["CoffeeHub", 410], ["BeautySalon", 380], ["TechMarket", 320], ["HomeDecor", 290], ["FitZone", 210], ["Cafeteria", 180], ["SalonLux", 170]];
const aiRows: { name: string; niche: string; plan: "start" | "biznes"; ask: string; voice: string; cost: number; used: number; max: number; state: "near" | "over" | "ok" }[] = [
  { name: "ModaUZ", niche: "Kiyim", plan: "biznes", ask: "12 840", voice: "3 420", cost: 1280000, used: 8500, max: 10000, state: "near" },
  { name: "EvroDent Clinic", niche: "Klinika", plan: "biznes", ask: "9 680", voice: "2 340", cost: 920000, used: 9200, max: 10000, state: "over" },
  { name: "ParfumStore", niche: "Atir", plan: "biznes", ask: "7 040", voice: "1 860", cost: 640000, used: 6400, max: 10000, state: "ok" },
  { name: "CoffeeHub", niche: "Kafe", plan: "start", ask: "4 320", voice: "1 080", cost: 410000, used: 4100, max: 5000, state: "near" },
  { name: "BeautySalon", niche: "Salon", plan: "biznes", ask: "3 980", voice: "960", cost: 380000, used: 3800, max: 5000, state: "ok" },
  { name: "TechMarket", niche: "Elektronika", plan: "start", ask: "3 240", voice: "720", cost: 320000, used: 3250, max: 5000, state: "ok" },
];
const aiState = { near: { label: "Limitga yaqin", pill: <Pill tone="orange" icon={AlertTriangle}>Limitga yaqin</Pill> }, over: { label: "Limitdan oshgan", pill: <Pill tone="red" icon={AlertTriangle}>Limitdan oshgan</Pill> }, ok: { label: "Normal", pill: <Pill icon={CircleCheck}>Normal</Pill> } };
const aiColors = ["#0b5cf0", "#17b6a7", "#8b2fe6"];

export function AiAdmin() {
  const { toast } = useApp();
  const [day, setDay] = useState(24);
  const [plan, setPlan] = useState("Barchasi");
  const [state, setState] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [limits, setLimits] = useState<Record<string, number>>({});
  const [edit, setEdit] = useState<string | null>(null);
  const rows = aiRows.map((row) => ({ ...row, max: limits[row.name] ?? row.max })).filter((row) => (plan === "Barchasi" || row.plan === plan.toLowerCase()) && (state === "Barchasi" || aiState[row.state].label === state) && row.name.toLowerCase().includes(query.toLowerCase()));
  const current = aiRows.find((row) => row.name === edit);
  const values = aiDays[day].values;
  return (
    <AdminShell icon={Sparkles} title="AI sarfi va xarajatlar" subtitle="AI (matn), ovoz funksiyalari va ularning xarajatlarini nazorat qiling." tools={<DateFilter label="Dekabr 2026" />}>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi icon={Cpu} label="Bu oy AI xarajati" value={som(4320000)} small hint="O'tgan oy: 5 280 000 so'm" trend={<Trend dir="down">-18%</Trend>} />
        <Kpi icon={Mic} label="Ovoz daqiqalari" value="12 480 daqiqa" small hint="O'tgan oy: 9 920 daqiqa" trend={<Trend>+26%</Trend>} />
        <Kpi icon={Users} tone="purple" label="O'rtacha 1 mijozga" value={som(20187)} small hint="Umumiy: 214 mijoz" trend={<Trend dir="down">-12%</Trend>} />
        <Kpi icon={AlertTriangle} tone="red" label="Limitga yetganlar" value="6" small hint="O'tgan oy: 4 ta" trend={<Trend tone="bad">+2</Trend>} />
      </div>
      <div className="grid gap-2.5 xl:grid-cols-[1.5fr_1fr]">
        <Card className="relative p-3 pb-1">
          <div className="flex flex-wrap items-center gap-x-6"><BarChart3 className="size-6 text-primary" /><h2 className="-ml-3 mr-auto text-[16px] font-bold text-ink">Kunlik AI xarajati (so&apos;m)</h2>{["Matn AI (GPT)", "Ovozni matnga (STT)", "Matnni ovozga (TTS)"].map((name, index) => <span key={name} className="inline-flex items-center gap-2 text-[11.5px] text-ink"><span className="size-2.5 rounded-full" style={{ background: aiColors[index] }} /> {name}</span>)}</div>
          <div className="relative">
            <StackedBars data={aiDays} ticks={[0, 50, 100, 150, 200, 250, 300]} format={(value) => (value ? `${value}K` : "0")} colors={aiColors} labelEvery={2} gap={0.2} height={184} width={680} />
            <div className="absolute inset-y-0 left-[5.5%] right-[1%] flex">{aiDays.map((item, index) => <button key={item.label} aria-label={item.label} onMouseEnter={() => setDay(index)} onFocus={() => setDay(index)} className="flex-1" />)}</div>
            <div className="pointer-events-none absolute -top-1 z-10 max-sm:!left-[4%] w-[196px] whitespace-nowrap rounded-[9px] bg-white px-3 py-1.5 text-[11px] text-ink shadow-[0_8px_26px_rgba(22,45,106,0.22)]" style={{ left: `${Math.min(Math.max(5.5 + (day + 0.5) * 3.016 - 29, 5), 70)}%` }}><b>{day + 1} Dekabr</b>{["Matn AI (GPT)", "Ovozni matnga", "Matnni ovozga"].map((name, index) => <div key={name} className="flex items-center gap-2 py-px"><span className="size-2 rounded-full" style={{ background: aiColors[index] }} /> {name}<span className="ml-auto">{values[index]} 000 so&apos;m</span></div>)}<div className="mt-1 border-t border-[#eaf0f8] pt-1 text-[12px] font-semibold">Jami: &nbsp;{values.reduce((sum, value) => sum + value, 0)} 000 so&apos;m</div></div>
          </div>
        </Card>
        <Card className="p-3 pb-2"><CardTitle icon={Trophy} title="AI sarfi bo'yicha TOP 10 mijoz" /><ol className="mt-1.5">{aiTop.map(([name, value], index) => <li key={name} className="grid grid-cols-[20px_88px_1fr_86px] items-center gap-2 text-[11.5px] leading-[16.2px] text-ink"><span>{index + 1}</span><span className="truncate font-medium">{name}</span><span className="h-[11px] rounded-[3px]" style={{ width: `${(value / 1280) * 100}%`, background: index < 3 ? "#1f6ff2" : "#a6c9ff" }} /><span className="text-right">{som(value * 1000)}</span></li>)}</ol></Card>
      </div>
      <div className="flex items-center gap-4 rounded-[11px] border border-[#ffd0d5] bg-[#ffe9eb] px-4 py-1.5 text-[15px] font-semibold text-[#9c1023]"><AlertTriangle className="size-6 text-[#e8112d]" /> 3 ta mijoz kunlik limitdan 5 baravar ko&apos;p ishlatdi — tekshiring.<Btn className="ml-auto !h-[30px]" onClick={() => setState("Limitdan oshgan")}><ExternalLink className="size-4 text-primary" /> Batafsil ko&apos;rish</Btn></div>
      <div className="flex flex-wrap items-center gap-3"><FilterSelect inline label="Tarif" options={["Barchasi", "Start", "Biznes"]} value={plan} onChange={setPlan} className="w-[182px]" /><FilterSelect inline label="Holat" options={["Barchasi", "Normal", "Limitga yaqin", "Limitdan oshgan"]} value={state} onChange={setState} className="w-[184px]" /><SearchBox placeholder="Mijoz nomi yoki sayt..." value={query} onChange={setQuery} className="min-w-[200px] flex-1" /><ExcelButton name="ai-sarfi" rows={[["Mijoz", "Tarif", "So'rovlar", "Ovoz daqiqa", "Xarajat"], ...aiRows.map((row) => [row.name, row.plan, row.ask, row.voice, row.cost])]} /></div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[1020px] text-[12px] text-ink">
          <TableHead cells={["#", "Mijoz", "Tarif", "AI so'rovlar", "Ovoz daqiqalari", "Xarajat (bu oy)", "Tarif limiti (oylik)", "Holat", "Amallar", ""]} />
          <tbody>{rows.map((row, index) => { const pct = Math.round((row.used / row.max) * 100); return <tr key={row.name} className="h-[27.5px] border-t border-[#eaf0f8]"><td className="pl-3.5">{index + 1}</td><td className="px-2"><span className="inline-flex items-center gap-2.5 font-medium"><BizIcon niche={row.niche} size={23} /> {row.name}</span></td><td className="px-2"><PlanPill plan={row.plan} /></td><td className="px-2">{row.ask}</td><td className="px-2">{row.voice} daq</td><td className="px-2 font-medium">{som(row.cost)}</td><td className="px-2 text-[11px] leading-tight"><b className="font-medium">{pct}%</b> ({som(row.used, false)} / {som(row.max, false)})<span className="mt-0.5 block h-[7px] w-[150px] overflow-hidden rounded-full bg-[#dfe7f5]"><span className="block h-full rounded-full bg-primary" style={{ width: `${Math.min(100, pct)}%` }} /></span></td><td className="px-2">{aiState[row.state].pill}</td><td className="px-2"><Btn size="sm" className="!h-[23px]" onClick={() => setEdit(row.name)}><Settings className="size-3.5 text-primary" /> Limitni o&apos;zgartirish</Btn></td><td className="pr-3"><MoreHorizontal className="size-4" /></td></tr>; })}</tbody>
        </table>
        {rows.length === 0 ? <p className="py-8 text-center text-muted">Mijoz topilmadi.</p> : null}
      </Card>
      <Pager total={<>Jami: <b>214</b> ta mijoz</>} pages={11} page={page} onPage={setPage} className="px-2.5" />
      <Modal open={Boolean(current)} onClose={() => setEdit(null)} title={`${current?.name ?? ""} — oylik limit`} width={400}>
        <div className="grid grid-cols-3 gap-2">{[5000, 10000, 20000].map((value) => <Btn key={value} onClick={() => { if (current) setLimits((curr) => ({ ...curr, [current.name]: value })); setEdit(null); toast("success", "Limit yangilandi"); }}>{som(value, false)}</Btn>)}</div>
      </Modal>
    </AdminShell>
  );
}

/* 94 — announcements */
type NewsChannel = "Panel" | "Telegram" | "SMS";
type News = { id: number; title: string; channel: NewsChannel; to: string; state: "sent" | "plan" | "draft"; date: string; time: string; read: number | null };
const firstNews: News[] = [
  { id: 1, title: "Yangi “Kiyim” shablonlari qo'shildi 🎉", channel: "Panel", to: "Kiyim sohasi", state: "sent", date: "09.12.2026", time: "14:20", read: 86 },
  { id: 2, title: "Yil yakuni aksiyasi — -30% chegirma!", channel: "Telegram", to: "Hamma", state: "sent", date: "07.12.2026", time: "10:00", read: 72 },
  { id: 3, title: "Yangi funksiyalar: AI yordamchi va ovozli qidiruv", channel: "Panel", to: "Hamma", state: "plan", date: "12.12.2026", time: "11:00", read: null },
  { id: 4, title: "Sinov muddati tugashiga 3 kun qoldi", channel: "SMS", to: "Sinovdagilar", state: "sent", date: "06.12.2026", time: "09:30", read: 94 },
  { id: 5, title: "Texnik ishlar: 10-dekabr 02:00 – 04:00", channel: "Panel", to: "Hamma", state: "sent", date: "05.12.2026", time: "18:00", read: 78 },
  { id: 6, title: "Yangi yil dizayn to'plami endi mavjud 🎄", channel: "Panel", to: "Hamma", state: "draft", date: "—", time: "", read: null },
  { id: 7, title: "To'lov usullarida yangilik: Uzum Pay qo'shildi", channel: "Telegram", to: "Hamma", state: "sent", date: "01.12.2026", time: "16:45", read: 68 },
  { id: 8, title: "Kiyim do'konlari uchun marketing tavsiyalari", channel: "Panel", to: "Kiyim sohasi", state: "sent", date: "29.11.2026", time: "12:10", read: 83 },
];
const channelIcon: Record<NewsChannel, ReactNode> = { Panel: <Monitor className="size-[17px] shrink-0 text-primary" />, Telegram: <Send className="size-[17px] shrink-0 fill-[#1c9bef] text-[#1c9bef]" />, SMS: <MessageCircle className="size-[17px] shrink-0 text-primary" /> };
const newsState = { sent: <Pill icon={CircleCheck}>Yuborilgan</Pill>, plan: <Pill tone="blue" icon={Clock}>Rejalashtirilgan</Pill>, draft: <Pill tone="gray" icon={Pencil}>Qoralama</Pill> };
const newsText = "Sayt Studio'da ikkita yangi imkoniyat endi mavjud:\n• AI yordamchi — mahsulot matnlarini yozish, tavsiflarni yaxshilash va g'oyalar berish.\n• Ovozli qidiruv — endi do'koningizda mahsulotlarni ovoz orqali ham topish mumkin.\n\nHozir sinab ko'ring! 🚀";

export function Announcements() {
  const { toast } = useApp();
  const [news, setNews] = useState(firstNews);
  const [active, setActive] = useState<number | null>(3);
  const [title, setTitle] = useState("Yangi funksiyalar: AI yordamchi va ovozli qidiruv");
  const [text, setText] = useState(newsText);
  const [via, setVia] = useState<Record<NewsChannel, boolean>>({ Panel: true, Telegram: true, SMS: false });
  const [view, setView] = useState<"panel" | "tg">("panel");
  const [channel, setChannel] = useState("Barcha kanallar");
  const [state, setState] = useState("Barcha holat");
  const [time, setTime] = useState("11:00");
  const [page, setPage] = useState(1);
  const stateNames = { sent: "Yuborilgan", plan: "Rejalashtirilgan", draft: "Qoralama" };
  const rows = news.filter((row) => (channel === "Barcha kanallar" || row.channel === channel) && (state === "Barcha holat" || stateNames[row.state] === state));
  const open = (row: News) => { setActive(row.id); setTitle(row.title); setText(row.id === 3 ? newsText : row.title); };
  const save = () => {
    const main = (Object.keys(via) as NewsChannel[]).find((name) => via[name]) ?? "Panel";
    const next: News = { id: active && active > 0 ? active : news.length + 1, title, channel: main, to: "Hamma", state: "plan", date: "12.12.2026", time, read: null };
    setNews((curr) => (curr.some((row) => row.id === next.id) ? curr.map((row) => (row.id === next.id ? next : row)) : [next, ...curr]));
    setActive(next.id);
    toast("success", `E'lon 12.12.2026, ${time} ga rejalashtirildi`);
  };
  const field = "w-full rounded-[8px] border border-[#cbd7ee] bg-white text-[12.5px] text-ink outline-none focus:border-primary";
  return (
    <AdminShell
      icon={Megaphone}
      title="E'lonlar va xabarlar"
      subtitle="Platforma foydalanuvchilariga yangiliklar, e'lonlar va muhim xabarlar yuboring."
      search="E'lon nomi, matn, auditoriya..."
      side={
        active !== null ? (
          <SidePanel width={552} title={<span className="text-[16.5px]">E&apos;lon yaratish / tahrirlash</span>} onClose={() => setActive(null)}>
            <div className="grid gap-3.5 border-t border-[#eaf0f8] pt-2.5 md:grid-cols-[1.13fr_1fr]">
              <div className="space-y-2.5 text-[12.5px] font-medium text-ink">
                <label className="block">Sarlavha <span className="text-[#dc1c33]">*</span><input value={title} onChange={(event) => setTitle(event.target.value)} className={cn(field, "mt-1 h-[29px] px-2.5 font-normal")} /></label>
                <div>Matn <span className="text-[#dc1c33]">*</span>
                  <div className={cn(field, "mt-1 overflow-hidden font-normal focus-within:border-primary")}>
                    <div className="flex items-center gap-4 border-b border-[#eaf0f8] px-3 py-1.5">{([[Bold, "**matn**"], [Italic, "_matn_"], [Underline, "__matn__"], [List, "\n• "], [ListOrdered, "\n1. "], [Link2, "https://"]] as [LucideIcon, string][]).map(([Icon, mark], index) => <button key={index} aria-label={`Format ${index + 1}`} onClick={() => setText((curr) => curr + mark)}><Icon className="size-4" /></button>)}</div>
                    <textarea aria-label="E'lon matni" maxLength={2000} value={text} onChange={(event) => setText(event.target.value)} className="block h-[150px] w-full resize-none px-3.5 py-2 text-[12px] leading-[1.42] outline-none" />
                  </div>
                  <div className="text-right text-[11.5px] font-normal text-body">{text.length} / 2000</div>
                </div>
                <div><FilterSelect label="Auditoriya *" icon={Users} options={["Hamma mijozlar (faol + sinov)", "Faol mijozlar", "Sinovdagilar", "Kiyim sohasi"]} /><span className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-[#ffeed9] px-3 py-1 text-[12.5px] font-semibold text-[#a04d00]"><Users className="size-4" /> 41 ta mijoz</span><p className="mt-1.5 flex gap-3 rounded-[8px] border border-[#ffe0b8] bg-[#fff5e8] px-2.5 py-1.5 text-[11.5px] font-normal leading-snug text-[#6d3a00]"><Info className="size-4 shrink-0" /> Faqat xabar olishga rozi bo&apos;lgan foydalanuvchilarga yuboriladi.</p></div>
                <div>Kanal(lar) <span className="text-[#dc1c33]">*</span><div className="mt-1.5 flex justify-between whitespace-nowrap text-[11.3px] font-normal">{(["Panel", "Telegram", "SMS"] as const).map((name) => <span key={name} className="inline-flex items-center gap-1"><Tick on={via[name]} label={name} onChange={() => setVia((curr) => ({ ...curr, [name]: !curr[name] }))} /> {channelIcon[name]} {name === "Panel" ? "Panel ichida" : name}</span>)}</div></div>
                <div>Yuborish vaqti<div className="mt-1 grid grid-cols-[1.2fr_1fr] gap-2"><FilterSelect icon={Calendar} options={["12.12.2026", "13.12.2026", "14.12.2026"]} /><FilterSelect icon={Clock} options={["11:00", "14:00", "18:00"]} value={time} onChange={setTime} /></div></div>
              </div>
              <div className="border-l border-[#eaf0f8] pl-3 text-ink">
                <h3 className="text-[13.5px] font-semibold">Ko&apos;rinish (oldindan)</h3>
                <div className="mt-2 grid grid-cols-2 rounded-[8px] bg-[#f1f5fd] text-[12.5px] font-medium">{([["panel", "Panel ichida", Monitor], ["tg", "Telegram", Send]] as const).map(([id, label, Icon]) => <button key={id} onClick={() => setView(id)} className={cn("inline-flex h-[32px] items-center justify-center gap-2", view === id && "border-b-[3px] border-primary bg-white text-primary")}><Icon className="size-[17px] text-primary" /> {label}</button>)}</div>
                <h3 className={cn("mt-3.5 text-[12.5px] font-semibold", view === "tg" && "opacity-50")}>Do&apos;kon egasi panelida</h3>
                <div className={cn("relative mt-1.5 overflow-hidden rounded-[10px] border border-[#dbe6fb] bg-[linear-gradient(110deg,#fff_55%,#d8e8ff)] p-2.5", view === "tg" && "opacity-50")}>
                  <div className="flex gap-2.5 text-[12px] font-semibold leading-tight"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e2edff]"><Sparkles className="size-4 text-primary" /></span><span className="line-clamp-2 flex-1">{title || "Sarlavha"}</span><X className="size-4 shrink-0" /></div>
                  <p className="mt-2 line-clamp-3 w-[63%] text-[11px] leading-snug">{text}</p>
                  <span className="mt-2 inline-flex items-center gap-2 rounded-[7px] border border-[#dbe6fb] bg-white px-3 py-1.5 text-[11.5px] font-medium text-primary">Batafsil ko&apos;rish <ArrowRight className="size-3.5" /></span>
                  <span className="absolute bottom-9 right-5 grid size-9 place-items-center rounded-[9px] bg-white text-primary shadow"><Cpu className="size-6" /></span><span className="absolute bottom-2 right-10 grid size-8 place-items-center rounded-[8px] bg-white text-primary shadow"><Mic className="size-5" /></span>
                </div>
                <h3 className={cn("mt-4 text-[12.5px] font-semibold", view === "panel" && "opacity-90")}>Telegramda</h3>
                <div className="mt-1.5 rounded-[10px] bg-[linear-gradient(135deg,#a9cf8a,#bfdc9d)] p-2.5"><div className="rounded-[11px] rounded-bl-none bg-white px-2.5 py-2 text-[11px] leading-[1.42]"><div className="flex items-center gap-2 font-semibold text-[#1c8adb]"><LogoMark size={22} /><span>Sayt Studio<span className="block font-medium text-ink">📢 Yangilik!</span></span></div><b className="mt-1 block text-[12px] leading-snug">{title || "Sarlavha"}</b><p className="mt-1 whitespace-pre-line">{text}</p><div className="mt-1 flex items-center justify-end gap-1.5 text-body">{time} <CheckCheck className="size-4 text-[#12a150]" /></div></div></div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#eaf0f8] px-2 pt-3"><Btn size="lg" onClick={() => toast("info", "Test xabar faqat sizga ko'rsatildi")}><Play className="size-5 text-primary" /> Test yuborish (o&apos;zimga)</Btn><Btn size="lg" tone="primary" disabled={!title.trim() || !text.trim() || !Object.values(via).some(Boolean)} onClick={save}><Clock className="size-5" /> Rejalashtirish</Btn></div>
          </SidePanel>
        ) : undefined
      }
    >
      <div className="flex flex-wrap items-center gap-2 pb-1.5 pt-1"><Btn tone="primary" className="min-w-[126px]" onClick={() => { setActive(0); setTitle(""); setText(""); }}><Plus className="size-[18px]" /> Yangi e&apos;lon</Btn><FilterSelect options={["Barcha kanallar", "Panel", "Telegram", "SMS"]} value={channel} onChange={setChannel} className="flex-1" /><FilterSelect options={["Barcha auditoriya", "Hamma", "Kiyim sohasi", "Sinovdagilar"]} className="flex-1" /><FilterSelect options={["Barcha holat", "Yuborilgan", "Rejalashtirilgan", "Qoralama"]} value={state} onChange={setState} className="flex-1" /></div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[540px] text-[11.5px] text-ink">
          <TableHead cells={["", "Sarlavha", "Kanal", "Auditoriya", "Holat", "Sana", "O'qilganlar", ""]} />
          <tbody>{rows.map((row) => <tr key={row.id} onClick={() => open(row)} className={cn("h-[52px] cursor-pointer border-t border-[#eaf0f8]", row.id === active ? "bg-[#dfe9fb]" : "hover:bg-[#f6f9ff]")}><td className="pl-2"><Tick on={row.id === active} label={row.title} onChange={() => open(row)} /></td><td className="max-w-[142px] px-1 font-medium leading-tight">{row.title}</td><td className="px-1"><span className="inline-flex items-center gap-1.5">{channelIcon[row.channel]} {row.channel}</span></td><td className="px-1"><span className="inline-flex max-w-[86px] items-center gap-1.5 leading-tight">{row.to === "Kiyim sohasi" ? <Shirt className="size-4 shrink-0 text-[#b01fe0]" /> : row.to === "Hamma" ? <Users className="size-4 shrink-0 text-primary" /> : <Timer className="size-4 shrink-0 text-[#7a1fe0]" />} {row.to}</span></td><td className="px-1 [&>span]:!px-1.5 [&>span]:!text-[11px]">{newsState[row.state]}</td><td className="px-1 leading-tight">{row.date}<span className="block">{row.time}</span></td><td className="px-1">{row.read ? <span>{row.read}%<span className="mt-1 block h-1 w-[37px] overflow-hidden rounded-full bg-[#dfe7f5]"><span className="block h-full bg-[#12a150]" style={{ width: `${row.read}%` }} /></span></span> : "—"}</td><td className="pr-1.5"><MoreHorizontal className="size-4" /></td></tr>)}</tbody>
        </table>
      </Card>
      <Pager total={<>Jami: <b>28</b> ta e&apos;lon</>} pages={4} page={page} onPage={setPage} className="!gap-x-3 pt-8 text-[11.5px]" />
    </AdminShell>
  );
}

/* 95 — leads */
type Lead = { id: string; name: string; niche: string; score: number; demo?: string; date: string; time?: string; note: string; tone: "red" | "orange" | "green" | "purple"; icon?: LucideIcon };
const L = (name: string, niche: string, score: number, demo: string | undefined, date: string, note: string, tone: Lead["tone"], icon?: LucideIcon, time?: string): Lead => ({ id: name, name, niche, score, demo, date: `${date}.12.2026`, note, tone, icon, time });
const leadCols: { name: string; count: number; dot: string; head: string; body: string; cards: Lead[] }[] = [
  { name: "Yangi", count: 24, dot: "#5d6ab8", head: "bg-[#e3eaf9]", body: "bg-[#f5f8fe]", cards: [L("TrendShop", "Kiyim", 56, undefined, "10", "Bugun follow-up", "red"), L("SmileDent", "Stomatologiya", 78, undefined, "10", "Bugun follow-up", "red"), L("TechZone", "Elektronika", 60, undefined, "09", "Bugun follow-up", "red")] },
  { name: "Saralandi", count: 18, dot: "#0060ff", head: "bg-[#dcebff]", body: "bg-[#f3f8ff]", cards: [L("BeautyLine", "Go'zallik saloni", 80, undefined, "09", "Bugun follow-up", "red", User), L("AutoPlus", "Avtoservis", 58, undefined, "09", "Ertaga follow-up", "orange", Car), L("HomeDecor", "Uy jihozlari", 62, undefined, "08", "Ertaga follow-up", "orange")] },
  { name: "Demo tayyor", count: 12, dot: "#8b2fe6", head: "bg-[#eee3ff]", body: "bg-[#f9f5ff]", cards: [L("Zara Boutique", "Kiyim", 82, "zara", "10", "Bugun follow-up", "red"), L("ModernHome", "Mebel", 76, "home", "09", "Bugun follow-up", "red"), L("KidsWorld", "Bolalar tovarlari", 59, "kids", "08", "Ertaga follow-up", "orange")] },
  { name: "Yozildi", count: 10, dot: "#ef7d0b", head: "bg-[#ffeedd]", body: "bg-[#fffaf4]", cards: [L("FitZone", "Sport tovarlari", 81, "fit", "10", "Bugun follow-up", "red"), L("ParfumStore", "Atir-parfyumeriya", 79, "parfum", "09", "Ertaga follow-up", "orange"), L("BookMarket", "Kitoblar", 64, "book", "08", "Ertaga follow-up", "orange", BookOpen)] },
  { name: "Javob berdi", count: 9, dot: "#0060ff", head: "bg-[#dcebff]", body: "bg-[#f3f8ff]", cards: [L("CoffeeHub", "Kafe / Restoran", 83, "coffee", "09", "Ertaga follow-up", "orange"), L("EcoMarket", "Oziq-ovqat", 67, "eco", "08", "Ertaga follow-up", "orange"), L("OptikaPlus", "Optika", 61, "optika", "08", "2 kunda follow-up", "orange", Eye)] },
  { name: "Uchrashuv", count: 6, dot: "#8b2fe6", head: "bg-[#eee3ff]", body: "bg-[#f9f5ff]", cards: [L("MedLife", "Klinika", 83, "med", "10", "Uchrashuv bugun", "purple", Plus, "15:00"), L("StroyMarket", "Qurilish", 70, "stroy", "11", "Ertaga uchrashuv", "purple", Store, "11:00")] },
  { name: "Shartnoma", count: 4, dot: "#12a150", head: "bg-[#d9f7e3]", body: "bg-[#f1fcf5]", cards: [L("EvroDent", "Stomatologiya", 86, "evro", "09", "Shartnoma tayyor", "green"), L("FashionLux", "Kiyim", 80, "lux", "08", "Shartnoma imzo", "green")] },
  { name: "Yopildi", count: 17, dot: "#12a150", head: "bg-[#d9f7e3]", body: "bg-[#f1fcf5]", cards: [L("AuraSalon", "Go'zallik saloni", 86, undefined, "08", "Mijozga aylandi", "green", User), L("CityMarket", "Supermarket", 84, undefined, "05", "Mijozga aylandi", "green")] },
  { name: "Yo'qotildi", count: 5, dot: "#e8112d", head: "bg-[#ffe1e4]", body: "bg-[#fff6f7]", cards: [L("GadgetUz", "Elektronika", 52, undefined, "09", "Qiziqish yo'q", "red"), L("AutoFix", "Avtoservis", 55, undefined, "07", "Byudjet mos emas", "red", Car)] },
];
const noteTone = { red: "bg-[#ffe6e8] text-[#b3122a]", orange: "bg-[#ffeedd] text-[#8f4300]", green: "bg-[#def8e7] text-[#0a6a32]", purple: "bg-[#eee3ff] text-[#5b1fa8]" };
const Score = ({ value }: { value: number }) => <span className={cn("inline-flex gap-1 rounded-full px-1.5 py-[2px] text-[11.5px] font-bold", value >= 70 ? "bg-[#def8e7] text-[#0a6a32]" : "bg-[#ffeedd] text-[#b34b00]")}>{value >= 70 ? "A" : "B"} {value}</span>;

export function LeadsAdmin() {
  const { toast } = useApp();
  const router = useRouter();
  const [cols, setCols] = useState(leadCols);
  const [open, setOpen] = useState<string | null>("Zara Boutique");
  const [table, setTable] = useState(false);
  const [tab, setTab] = useState("Umumiy");
  const [drag, setDrag] = useState<string | null>(null);
  const [rating, setRating] = useState("Barchasi");
  const all = cols.flatMap((col) => col.cards.map((card) => ({ ...card, stage: col.name })));
  const lead = all.find((card) => card.id === open);
  const fits = (card: Lead) => rating === "Barchasi" || (rating === "A (70+)" ? card.score >= 70 : card.score < 70);
  const add = () => {
    const name = window.prompt("Biznes nomi");
    if (!name?.trim()) return;
    if (all.some((card) => card.id === name.trim())) return toast("error", "Bu nomdagi lead bor");
    setCols((curr) => curr.map((col, index) => (index === 0 ? { ...col, count: col.count + 1, cards: [L(name.trim(), "Tahlil qilinmagan", 45, undefined, "16", "Bugun follow-up", "red"), ...col.cards] } : col)));
    setOpen(name.trim());
  };
  const move = (target: string) => {
    const card = all.find((item) => item.id === drag);
    if (!card || card.stage === target) return;
    setCols((curr) => curr.map((col) => (col.name === card.stage ? { ...col, count: col.count - 1, cards: col.cards.filter((item) => item.id !== card.id) } : col.name === target ? { ...col, count: col.count + 1, cards: [card, ...col.cards] } : col)));
    toast("success", `${card.name} → ${target}`);
  };
  return (
    <AdminShell
      icon={Filter}
      title="Leadlar — Sotuv voronkasi (Agency)"
      subtitle="Potensial mijozlar bilan ishlash, demo ko'rsatish va shartnomagacha bo'lgan jarayonni boshqaring."
      search="Kompaniya nomi, telefon, soha..."
      side={
        lead ? (
          <SidePanel width={292} onClose={() => setOpen(null)} title={<span className="flex items-center gap-2.5 text-[17px] leading-tight"><span className="grid size-9 place-items-center rounded-full bg-[#eee3ff] text-[#7a1fe0]"><Store className="size-5" /></span><span><span className="flex items-center gap-3">{lead.name} <Score value={lead.score} /></span><span className="block text-[12px] font-normal tracking-normal text-body">{lead.niche} • {lead.stage}</span></span></span>}>
            <div className="mt-2 grid grid-cols-4 border-b border-line text-[12px] font-medium text-ink">{["Umumiy", "Audit", "Xabarlar", "Fayllar"].map((name) => <button key={name} onClick={() => setTab(name)} className={cn("relative pb-2", tab === name && "text-primary after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-full after:bg-primary")}>{name}</button>)}</div>
            {tab === "Fayllar" ? <p className="py-8 text-center text-[12.5px] text-muted">Hali fayl biriktirilmagan.</p> : null}
            {tab === "Umumiy" || tab === "Audit" ? (
              <div className="mt-2.5 rounded-[10px] border border-[#d5e4fd] bg-[#eff5ff] p-2.5 text-[12px] text-ink"><div className="mb-1 flex items-center gap-2.5 text-[14px] font-bold"><Sparkles className="size-5 text-primary" /> Audit xulosasi <Pill dot={false} className="ml-auto"><b>{lead.score}</b> / 100</Pill></div>{(lead.id === "Zara Boutique" ? [["ok", "Sohaga mos, talab yuqori"], ["ok", "Instagram faol (14.2K obunachi)"], ["ok", "Onlayn sotuvga tayyor"], ["warn", "Hozirda professional sayt yo'q"], ["info", "Savdo hajmi: o'rta (taxm. 30–100 buyurtma/oy)"]] : [["info", "Batafsil audit hali yozilmagan"]]).map(([kind, text]) => <div key={text} className="flex items-center gap-2.5 py-[1.5px]">{kind === "ok" ? <DnsMark state="ok" /> : kind === "warn" ? <CircleAlert className="size-4 text-[#ef7d0b]" /> : <Info className="size-4 text-primary" />} {text}</div>)}</div>
            ) : null}
            {tab === "Umumiy" && lead.demo ? (
              <>
                <div className="mt-3 flex justify-between text-[13px] font-semibold text-ink">Demo sayt <span className="inline-flex items-center gap-2 font-medium text-primary">demo.ss.uz/{lead.demo} <ExternalLink className="size-3.5" /></span></div>
                {lead.id === "Zara Boutique" ? <Image src="/design/adm/zara.jpg" alt="Zara Boutique demo sayti" width={600} height={300} className="mt-2 w-full rounded-[9px] border border-[#e3ebf9]" /> : null}
                <div className="mt-2 flex items-center justify-between whitespace-nowrap rounded-[9px] border border-[#ffdfae] bg-[#fff1dd] px-2 py-2 text-[11.3px] font-semibold text-[#7a3600]"><span className="inline-flex items-center gap-2"><Clock className="size-[18px] text-[#ef7d0b]" /> 14 kundan keyin o&apos;chadi</span><span className="text-[#dc1c33]">13 kun 06:24:18</span></div>
              </>
            ) : null}
            {tab === "Umumiy" || tab === "Xabarlar" ? (
              <div className="mt-3 text-[12px] text-ink"><div className="flex justify-between text-[13px] font-semibold">Xabarlar tarixi <button onClick={() => setTab("Xabarlar")} className="text-[11.5px] font-medium text-primary">Barchasini ko&apos;rish</button></div>{(lead.id === "Zara Boutique" ? [["Z", "Zara Boutique", "Demo sayt juda yaxshi chiqibdi, narxlari ...", "14:18"], ["A", "Azizbek (Sotuv)", "Ajoyib! Unda ertaga 15:00 da uchrashuv...", "14:22"]] : []).map(([letter, name, text, time]) => <div key={name} className="mt-2 flex items-center gap-2.5"><span className={cn("grid size-[31px] shrink-0 place-items-center rounded-full text-[15px] font-semibold", letter === "Z" ? "bg-[#eadcff] text-[#7a1fe0]" : "bg-[#cfeafc] text-[#0b6fc0]")}>{letter}</span><span className="min-w-0 flex-1"><span className="flex justify-between font-medium">{name}<span className="inline-flex items-center gap-1 text-[10.5px] font-normal">10.12, {time} <CheckCheck className="size-3.5 text-[#12a150]" /></span></span><span className="block truncate text-[11px] text-body">{text}</span></span></div>)}{lead.id !== "Zara Boutique" ? <p className="py-3 text-muted">Hali xabar yo&apos;q.</p> : null}</div>
            ) : null}
            <div className="mt-3.5 space-y-2 border-t border-[#eaf0f8] pt-3"><Btn size="lg" tone="primary" className="!h-[36px] w-full !text-[13.5px]" onClick={() => router.push("/admin/mijozlar")}><UserPlus className="size-[18px]" /> Mijozga aylantirish</Btn><Btn size="lg" className="!h-[36px] w-full !bg-[#f3f7ff] !text-[13.5px]" onClick={() => toast("info", "Test xabar faqat sizga ko'rsatiladi")}><Send className="size-[18px] text-primary" /> Test xabar yuborish</Btn></div>
          </SidePanel>
        ) : undefined
      }
    >
      <div className="flex flex-wrap items-center gap-2 pb-2"><FilterSelect inline icon={Calendar} label="Soha" options={["Barchasi", "Kiyim", "Kafe", "Klinika"]} className="w-[150px]" /><FilterSelect inline icon={MapPin} label="Shahar" options={["Barchasi", "Toshkent", "Samarqand"]} className="w-[162px]" /><FilterSelect inline icon={BarChart3} label="Ball" options={["Barchasi", "A (70+)", "B (45–69)"]} value={rating} onChange={setRating} className="w-[140px]" /><span className="ml-auto flex rounded-[8px] border border-[#cbd7ee] bg-white text-[12.5px] font-semibold">{["Kanban", "Jadval"].map((name, index) => <button key={name} onClick={() => setTable(index === 1)} className={cn("inline-flex h-[31px] items-center gap-2 rounded-[7px] px-3.5", table === (index === 1) ? "bg-primary text-white" : "text-ink")}><LayoutGrid className="size-4" /> {name}</button>)}</span><Btn tone="primary" onClick={add}><Plus className="size-4" /> Lead</Btn></div>
      {table ? (
        <Card className="overflow-x-auto"><table className="w-full min-w-[700px] text-[12.5px] text-ink"><TableHead cells={["Biznes", "Soha", "Ball", "Bosqich", "Demo", "Sana", "Keyingi qadam"]} /><tbody>{all.filter(fits).map((card) => <tr key={card.id} onClick={() => setOpen(card.id)} className={cn("h-9 cursor-pointer border-t border-[#eaf0f8] hover:bg-[#f6f9ff]", open === card.id && "bg-[#e8f0ff]")}><td className="pl-3.5 font-semibold">{card.name}</td><td className="px-2">{card.niche}</td><td className="px-2"><Score value={card.score} /></td><td className="px-2">{card.stage}</td><td className="px-2 text-primary">{card.demo ? `demo.ss.uz/${card.demo}` : "—"}</td><td className="px-2">{card.date}</td><td className="px-2"><span className={cn("rounded-full px-2 py-0.5", noteTone[card.tone])}>{card.note}</span></td></tr>)}</tbody></table></Card>
      ) : (
        <div className="overflow-x-auto"><div className="grid min-w-[790px] grid-cols-9 gap-1">{cols.map((col) => (
          <section key={col.name} onDragOver={(event) => event.preventDefault()} onDrop={() => move(col.name)} className={cn("min-h-[508px] min-w-0 rounded-[9px]", col.body)}>
            <h2 className={cn("flex h-[37px] items-center gap-1 whitespace-nowrap rounded-t-[9px] px-1.5 text-[11px] font-semibold !tracking-[-0.05em] text-ink", col.head)}><span className="size-[6px] shrink-0 rounded-full" style={{ background: col.dot }} />{col.name}<span className="ml-auto text-[12px]">{col.count}</span></h2>
            <div className="space-y-1 p-[2px]">
              {col.cards.filter(fits).map((card) => { const Icon = card.icon ?? Store; return (
                <button key={card.id} draggable onDragStart={() => setDrag(card.id)} onClick={() => setOpen(card.id)} className={cn("block h-[150px] w-full rounded-[9px] border bg-white px-1 py-2 text-left text-[10.2px] text-ink shadow-[0_2px_6px_rgba(22,45,106,0.06)]", open === card.id ? "border-[1.5px] border-primary" : "border-[#e8eefa]")}>
                  <span className="flex items-center gap-[3px] text-[10.3px] font-semibold tracking-[-0.045em]"><span className="grid size-[15px] shrink-0 place-items-center rounded-full" style={{ background: `${col.dot}1c`, color: col.dot }}><Icon className="size-3" /></span><span className="truncate">{card.name}</span></span>
                  <span className="mt-1 block truncate">{card.niche}</span><span className="mt-1.5 block"><Score value={card.score} /></span>
                  <span className="mt-2 flex items-center gap-[3px] whitespace-nowrap text-[8.8px] tracking-tight text-[#0b4fe0]"><ExternalLink className="size-3 shrink-0" /> {card.demo ? `demo.ss.uz/${card.demo}` : "–"}</span>
                  <span className="mt-1.5 flex items-center gap-[3px] whitespace-nowrap text-[9.6px] tracking-tight"><Calendar className="size-3 shrink-0" /> {card.date}{card.time ? `, ${card.time}` : ""}</span>
                  <span className={cn("mt-2 flex h-[19px] w-fit max-w-full items-center gap-[2px] whitespace-nowrap rounded-full px-1 text-[8.8px] font-medium tracking-[-0.04em]", noteTone[card.tone])}><Calendar className="size-2.5 shrink-0" /> {card.note}</span>
                </button>
              ); })}
              {col.name === "Yangi" ? <button onClick={add} className="flex w-full items-center justify-center gap-1.5 py-1 text-[11.5px] font-medium text-primary"><Plus className="size-3.5" /> Yangi lead</button> : null}
            </div>
          </section>
        ))}</div></div>
      )}
      <Card className="px-3 py-2"><h2 className="text-[13px] font-bold text-ink">Voronka bo&apos;yicha qisqa statistika <span className="font-normal">(oxirgi 30 kun)</span></h2><div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">{([["Yangi leadlar", "96", "+18%", UserPlus, "#8b2fe6"], ["Demolar", "38", "+27%", Monitor, "#8b2fe6"], ["Uchrashuvlar", "21", "+31%", CalendarDays, "#8b2fe6"], ["Shartnomalar", "14", "+40%", Check, "#12a150"], ["Yopilgan (Mijoz)", "17", "+42%", CheckCheck, "#12a150"], ["Konversiya", "17.7%", "+4.3 pp", Filter, "#0060ff"]] as [string, string, string, LucideIcon, string][]).map(([label, value, trend, Icon, color]) => <div key={label} className="flex items-center gap-2 border-r border-[#eaf0f8] last:border-0"><span className="grid size-[30px] shrink-0 place-items-center rounded-[9px]" style={{ color, background: `${color}18` }}><Icon className="size-[18px]" /></span><span className="whitespace-nowrap text-[10.8px] leading-tight text-ink">{label}<span className="flex items-center gap-1.5 text-[17px] font-extrabold">{value}<span className="rounded-full bg-[#def8e7] px-1 py-px text-[10px] font-semibold text-[#0a7a38]">↑ {trend}</span></span></span></div>)}</div></Card>
    </AdminShell>
  );
}
