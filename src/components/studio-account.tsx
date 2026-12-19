"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Box,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  CircleHelp,
  Crown,
  Download,
  FileText,
  Globe,
  Headphones,
  Image as ImageIcon,
  Infinity as InfinityIcon,
  Info,
  Layers,
  Loader,
  Lock,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  RefreshCw,
  Settings,
  ShoppingCart,
  Trash2,
  Upload,
  User,
  Users,
  Wallet,
  WifiOff,
  X,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "./logo";
import { ClassicFrame, field, Panel } from "./studio-canvas";
import { Chip, PayTile } from "./studio-sales";
import { Switch } from "./ui";
import { useApp } from "@/lib/data/store";
import { PLANS, som } from "@/lib/format";
import { cn } from "@/lib/cn";

const page = "panel-scroll h-full overflow-auto p-3 tracking-[-0.04em] text-ink lg:p-[11px_6px_14px_8px]";
const card = "rounded-[13px] border border-line/60 bg-white shadow-[0_3px_14px_rgba(20,50,120,.05)]";

function Heading({ icon: Icon, title, text, big }: { icon: LucideIcon; title: string; text: string; big?: boolean }) {
  const Tag = big ? "h1" : "h2";
  return (
    <div className="flex items-center gap-[14px]">
      <Icon className={big ? "size-[37px]" : "size-[30px]"} strokeWidth={1.4} />
      <div>
        <Tag className={cn("font-bold leading-tight tracking-[-0.05em]", big ? "text-[23px]" : "text-[17px]")}>{title}</Tag>
        <p className={cn("leading-tight text-body", big ? "text-[13.5px]" : "text-[12.5px]")}>{text}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 29 */

const benefits: [string, LucideIcon][] = [
  ["200 ta mahsulot", InfinityIcon],
  ["5 GB rasm xotirasi", ImageIcon],
  ["O'z domeni", Globe],
  ["Keng statistika", BarChart3],
  ["Prioritet yordam", Headphones],
];
const methods = [
  ["click", "Click", "Click orqali tez va xavfsiz to'lov."],
  ["payme", "Payme", "Payme ilovasi orqali to'lov."],
  ["uzum", "Uzum", "Uzum ilovasi orqali to'lov."],
];
const payments: [string, string, number][] = [
  ["10.12.2026, 14:25", "Biznes (1 oy)", 720000],
  ["10.11.2026, 14:20", "Biznes (1 oy)", 720000],
  ["10.10.2026, 14:18", "Start (1 oy)", 89000],
  ["10.09.2026, 14:13", "Start (1 oy)", 89000],
];

function Limit({ icon: Icon, label, value, hint }: { icon: LucideIcon; label: string; value: number; hint: string }) {
  return (
    <div className="flex items-center gap-[14px]">
      <span className="grid size-[45px] shrink-0 place-items-center rounded-[10px] bg-[#f0f4fd]"><Icon className="size-[25px]" strokeWidth={1.6} /></span>
      <div className="flex-1">
        <div className="flex items-baseline justify-between"><span className="text-[14px] font-semibold">{label}</span><span className="text-[14.5px] font-medium">{hint}</span></div>
        <div className="mt-[5px] flex items-center gap-[12px]">
          <span className="h-[12px] flex-1 overflow-hidden rounded-full bg-[#e2e8f7]"><span className="block h-full rounded-full bg-[linear-gradient(90deg,#0a5cff,#3a80ff)]" style={{ width: `${value}%` }} /></span>
          <span className="rounded-[9px] bg-[#e3ecfe] px-[9px] py-[1px] text-[12.5px] font-medium text-[#0a3fd0]">{value}%</span>
        </div>
      </div>
    </div>
  );
}

export function BillingScreen() {
  const { account, products, setPlan, toast } = useApp();
  const [method, setMethod] = useState("click");
  const [choosing, setChoosing] = useState(false);
  const plan = PLANS.find((item) => item.id === account.plan) ?? PLANS[1];
  const receipt = (date: string, name: string, amount: number) => {
    const url = URL.createObjectURL(new Blob([`Sayt Studio – to'lov cheki\n\nSana: ${date}\nTarif: ${name}\nSumma: ${som(amount)}\nHolat: To'langan\n\nNamuna hujjat, fiskal chek emas.\n`], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `chek-${date.slice(0, 10)}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast("success", "Chek yuklandi");
  };
  return (
    <ClassicFrame help onSave={() => toast("success", "O'zgarishlar saqlandi")}>
      <div className={page}>
        <div className="px-[14px] pt-[2px]"><Heading big icon={Wallet} title="To'lov va tarif (Billing)" text="Tarifingizni boshqaring, to'lov usulini tanlang va to'lovlar tarixini ko'ring." /></div>
        <div className="mt-[14px] grid gap-[15px] lg:grid-cols-[1.435fr_1fr]">
          <section className={cn(card, "p-[14px_17px_10px_22px]")}>
            <div className="flex gap-[25px]">
              <span className="grid h-[69px] w-[84px] shrink-0 place-items-center rounded-[14px] bg-[linear-gradient(150deg,#6ba3ff,#0a5cff_65%)] text-white"><Crown className="size-[45px]" strokeWidth={1.4} /></span>
              <div className="flex-1"><div className="text-[13.5px]">Joriy tarif</div><div className="text-[26px] font-bold leading-[1.05] tracking-[-0.055em]">{plan.name}</div><p className="mt-[3px] text-[13.5px] text-body">Keng imkoniyatlar, o&apos;sayotgan bizneslar uchun.</p></div>
              <Chip tone="green" icon={Check} className="px-[11px] text-[12.5px]">Faol</Chip>
            </div>
            <div className="mt-[17px] flex flex-wrap justify-between gap-x-[10px] gap-y-2 border-b border-line/70 pb-[20px] text-[11.5px] font-medium">
              {benefits.map(([label, Icon]) => <span key={label} className="flex items-center gap-[7px] whitespace-nowrap"><Icon className="size-[20px] text-primary" strokeWidth={1.6} /> {label}</span>)}
            </div>
            <div className="mt-[8px] flex flex-wrap items-center gap-[13px] text-[13px]"><Calendar className="size-[22px]" strokeWidth={1.6} /> <span>Keyingi yangilanish: <b>10.01.2027</b> (30 kun qoldi)</span><button type="button" onClick={() => setChoosing(!choosing)} className="ml-auto flex h-[38px] items-center gap-[13px] rounded-[9px] bg-primary px-[23px] text-[14px] font-medium text-white"><ArrowLeftRight className="size-[18px]" /> Tarifni o&apos;zgartirish</button></div>
            {choosing ? (
              <div className="mt-[12px] grid gap-2 sm:grid-cols-3">
                {PLANS.map((item) => (
                  <button key={item.id} type="button" onClick={() => { setPlan(item.id); setChoosing(false); toast("success", `${item.name} tarifi tanlandi`); }} className={cn("rounded-[10px] border p-[10px_12px] text-left", item.id === plan.id ? "border-primary bg-[#eef4ff]" : "border-line hover:border-primary/50")}><b className="text-[14px]">{item.name}</b><div className="text-[12px] text-body">{som(item.monthly)} / oy</div></button>
                ))}
              </div>
            ) : null}
          </section>
          <section className={cn(card, "p-[13px_17px_12px_19px]")}>
            <div className="flex items-center gap-[17px] text-[16px] font-bold tracking-[-0.05em]"><Layers className="size-[26px]" strokeWidth={1.6} /> Foydalanish limiti</div>
            <div className="mt-[15px] space-y-[28px]">
              <Limit icon={Box} label="Mahsulotlar" hint={`${products.length} / 200`} value={Math.round(products.length / 2)} />
              <Limit icon={ImageIcon} label="Rasmlar (xotira)" hint="1.2 GB / 5 GB" value={24} />
            </div>
          </section>
        </div>

        <section className={cn(card, "mt-[15px] p-[7px_14px_10px_17px]")}>
          <Heading icon={Wallet} title="To'lov usuli" text="Tarif uchun to'lov qilishda qulay usulni tanlang." />
          <div className="mt-[11px] grid gap-[17px] sm:grid-cols-3">
            {methods.map(([id, label, text]) => (
              <button key={id} type="button" aria-pressed={method === id} onClick={() => { setMethod(id); toast("success", `${label} tanlandi`); }} className={cn("flex h-[57px] items-center gap-[21px] rounded-[10px] border-[1.4px] pl-[18px] pr-2 text-left", method === id ? "border-primary bg-[#eef4ff]" : "border-line bg-white")}>
                <span className={cn("grid size-[19px] shrink-0 place-items-center rounded-full border-[1.6px]", method === id ? "border-primary" : "border-[#b9c6de]")}>{method === id ? <span className="size-[10px] rounded-full bg-primary" /> : null}</span>
                <PayTile id={id} size={39} />
                <span className="min-w-0"><b className="block text-[15.5px] leading-tight">{label}</b><span className="block truncate text-[12px] text-body">{text}</span></span>
              </button>
            ))}
          </div>
        </section>

        <section className={cn(card, "mt-[14px] p-[7px_13px_11px_15px]")}>
          <Heading icon={FileText} title="To'lovlar tarixi" text="Tarif bo'yicha amalga oshirilgan to'lovlar." />
          <div className="panel-scroll mt-[9px] overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead><tr className="bg-[#e9effc] text-[12.5px] [&>th]:h-[28px] [&>th]:font-semibold"><th className="rounded-l-[7px] pl-[22px]">Sana</th><th>Tarif</th><th>Summa</th><th>Holat</th><th className="rounded-r-[7px]">Chek</th></tr></thead>
              <tbody>
                {payments.map(([date, name, amount]) => (
                  <tr key={date} className="border-b border-line/60 [&>td]:h-[31.4px]"><td className="w-[22%] pl-[22px]">{date}</td><td className="w-[21.5%] font-medium">{name}</td><td className="w-[21%] font-semibold">{som(amount)}</td><td className="w-[22.5%]"><Chip tone="green" icon={Check}>To&apos;langan</Chip></td><td><button type="button" onClick={() => receipt(date, name, amount)} className="flex items-center gap-[9px] font-medium text-[#0a3fd0]"><Download className="size-[17px]" strokeWidth={1.7} /> Chek</button></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ClassicFrame>
  );
}

/* ------------------------------------------------------------------ 30 */

const tabs: [string, string, LucideIcon][] = [["profil", "Profil", User], ["xavfsizlik", "Xavfsizlik", Lock], ["jamoa", "Jamoa", Users], ["xabar", "Bildirishnomalar", Bell]];
const roles = {
  Egasi: { tone: "purple", icon: Crown, face: "bg-[#cfe0fd] text-[#0a2a8a]" },
  Menejer: { tone: "blue", icon: Users, face: "bg-[#d3f3ec] text-[#0b7a66]" },
  Operator: { tone: "green", icon: Headphones, face: "bg-[#e3d8ff] text-[#4d1fd0]" },
} as const;
type Member = { initials: string; name: string; mail: string; role: keyof typeof roles };
const startTeam: Member[] = [
  { initials: "AS", name: "Ahmadov Sarvar", mail: "sarvar@modauz.uz", role: "Egasi" },
  { initials: "DM", name: "Diyorbek Murodov", mail: "diyor@modauz.uz", role: "Menejer" },
  { initials: "NO", name: "Nilufar Ortiqova", mail: "nilufar@modauz.uz", role: "Operator" },
];

function Row({ label, must, icon: Icon, children }: { label: string; must?: boolean; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <label className="grid items-center gap-1 text-[13px] sm:grid-cols-[126px_1fr] sm:gap-0">
      <span>{label}{must ? <span className="text-[#c8102e]"> *</span> : null}</span>
      <span className="relative block"><Icon className="pointer-events-none absolute left-[14px] top-[9px] z-10 size-[18px]" strokeWidth={1.6} />{children}</span>
    </label>
  );
}

function Notice({ label }: { label: string }) {
  const [on, setOn] = useState(true);
  return <div className="flex items-center justify-between border-b border-line/60 py-3 text-[14px] last:border-0">{label}<Switch checked={on} onChange={setOn} /></div>;
}

export function AccountScreen() {
  const { patchAccount, toast } = useApp();
  const [tab, setTab] = useState("profil");
  const [form, setForm] = useState({ name: "Ahmadov Sarvar", phone: "+998 90 123 45 67", email: "sarvar@modauz.uz", lang: "O'zbekcha" });
  const [photo, setPhoto] = useState("/design/st/me.jpg");
  const [team, setTeam] = useState(startTeam);
  const [inviting, setInviting] = useState(false);
  const [mail, setMail] = useState("");
  const [menu, setMenu] = useState<string | null>(null);
  const input = cn(field, "h-[36px] pl-[43px] text-[14px]");
  const upload = (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast("error", "Rasm 5 MB dan oshmasin"); return; }
    const reader = new FileReader();
    reader.onload = () => { setPhoto(String(reader.result)); toast("success", "Profil rasmi yangilandi"); };
    reader.readAsDataURL(file);
  };
  const save = () => {
    if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 12 || !/^\S+@\S+\.\S+$/.test(form.email)) { toast("error", "Ism, telefon va emailni to'g'ri to'ldiring"); return; }
    patchAccount({ name: form.name, phone: form.phone, email: form.email, language: form.lang === "O'zbekcha" ? "uz" : "ru" });
    toast("success", "Profil saqlandi");
  };
  const invite = () => {
    if (!/^\S+@\S+\.\S+$/.test(mail)) { toast("error", "Email manzilini to'g'ri yozing"); return; }
    setTeam([...team, { initials: mail.slice(0, 2).toUpperCase(), name: mail.split("@")[0], mail, role: "Operator" }]);
    setMail("");
    setInviting(false);
    toast("success", "Jamoaga qo'shildi");
  };
  const teamCard = (
    <section className={cn(card, "p-[14px_16px_27px_15px]")}>
      <div className="flex items-start justify-between gap-3"><Heading icon={Users} title="Jamoa" text="Saytingiz ustida birgalikda ishlaydigan jamoa a'zolari." /><button type="button" onClick={() => setInviting(!inviting)} className="flex h-[39px] shrink-0 items-center gap-[13px] rounded-[9px] bg-primary px-[18px] text-[14px] font-medium text-white"><Plus className="size-[18px]" /> Taklif qilish</button></div>
      {inviting ? <div className="mt-3 flex gap-2"><input autoFocus value={mail} onChange={(event) => setMail(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") invite(); }} placeholder="email@modauz.uz" className={cn(field, "h-[36px]")} /><button type="button" onClick={invite} className="rounded-[8px] border border-primary px-4 text-[13px] font-medium text-primary">Qo&apos;shish</button></div> : null}
      <div className="mt-[20px] divide-y divide-line/70 rounded-[11px] border border-line/70">
        {team.map((member) => {
          const role = roles[member.role];
          return (
            <div key={member.mail} className="relative flex h-[64.5px] items-center pl-[21px] pr-[18px]">
              <span className={cn("grid size-[48px] shrink-0 place-items-center rounded-full text-[18px] font-semibold", role.face)}>{member.initials}</span>
              <span className="ml-[22px] min-w-0 flex-1"><b className="block truncate text-[14px] font-semibold leading-tight">{member.name}</b><span className="block truncate text-[13px] text-body">{member.mail}</span></span>
              <span className="w-[150px]"><Chip tone={role.tone} icon={role.icon} className="h-[27px] rounded-full px-[13px] text-[13px]">{member.role}</Chip></span>
              <button type="button" aria-label="Amallar" disabled={member.role === "Egasi"} onClick={() => setMenu(menu === member.mail ? null : member.mail)} className="disabled:opacity-60"><MoreHorizontal className="size-[20px]" /></button>
              {menu === member.mail ? (
                <div className="absolute right-[14px] top-[46px] z-10 w-[180px] rounded-[9px] border border-line bg-white p-1 text-[12.5px] shadow-lg">
                  <button type="button" onClick={() => { setTeam(team.map((item) => (item.mail === member.mail ? { ...item, role: item.role === "Menejer" ? "Operator" : "Menejer" } : item))); setMenu(null); toast("success", "Rol o'zgartirildi"); }} className="block w-full rounded-md px-3 py-2 text-left hover:bg-slate-50">{member.role === "Menejer" ? "Operator qilish" : "Menejer qilish"}</button>
                  <button type="button" onClick={() => { setTeam(team.filter((item) => item.mail !== member.mail)); setMenu(null); toast("info", "Jamoadan chiqarildi"); }} className="block w-full rounded-md px-3 py-2 text-left text-danger hover:bg-red-50">Jamoadan chiqarish</button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
  return (
    <ClassicFrame help onSave={save}>
      <div className={cn(page, "lg:p-[19px_17px_14px_19px]")}>
        <Heading big icon={Settings} title="Sozlamalar" text="Akkauntingiz, jamoa a'zolari va tizim sozlamalarini boshqaring." />
        <div className="mt-[18px] flex flex-wrap gap-[13px]">
          {tabs.map(([id, label, Icon]) => <button key={id} type="button" onClick={() => setTab(id)} className={cn("flex h-[43px] items-center gap-[12px] rounded-[10px] px-[23px] text-[14px] font-medium shadow-[0_2px_8px_rgba(20,50,120,.06)]", tab === id ? "bg-primary text-white" : "border border-line/60 bg-white")}><Icon className="size-[22px]" strokeWidth={1.6} /> {label}</button>)}
        </div>
        {tab === "profil" ? (
          <div className="mt-[22px] grid items-start gap-[19px] xl:grid-cols-[1fr_1.1fr]">
            <section className={cn(card, "p-[13px_19px_18px_22px]")}>
              <Heading icon={User} title="Profil ma'lumotlari" text="Shaxsiy ma'lumotlaringiz va aloqa ma'lumotlaringiz." />
              <div className="mt-[14px] flex flex-wrap items-center gap-[25px] pl-[8px]">
                <span className="relative size-[131px] shrink-0">{photo ? <img src={photo} alt="" className="size-full rounded-full object-cover" /> : <span className="grid size-full place-items-center rounded-full bg-[#cfe0fd] text-[38px] font-bold text-[#0a2a8a]">AS</span>}<label className="absolute bottom-[1px] right-[1px] grid size-[40px] cursor-pointer place-items-center rounded-full bg-white text-primary shadow-[0_3px_12px_rgba(20,50,120,.18)]"><Camera className="size-[20px]" strokeWidth={1.7} /><input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(event) => upload(event.target.files?.[0])} /></label></span>
                <div><div className="text-[14.5px] font-semibold">Profil rasmi</div><p className="text-[12.5px] text-body">JPG, PNG. Maksimal hajm: 5 MB.</p><div className="mt-[15px] flex gap-[14px] text-[13.5px] font-medium"><label className="flex h-[41px] cursor-pointer items-center gap-[12px] rounded-[9px] border border-[#bcd0f7] px-[21px] text-[#0a3fd0]"><Upload className="size-[19px]" strokeWidth={1.7} /> Rasmni yuklash<input type="file" accept="image/png,image/jpeg" className="hidden" onChange={(event) => upload(event.target.files?.[0])} /></label><button type="button" onClick={() => setPhoto("")} className="flex h-[41px] items-center gap-[12px] rounded-[9px] border border-line px-[15px]"><Trash2 className="size-[18px]" strokeWidth={1.7} /> O&apos;chirish</button></div></div>
              </div>
              <div className="mt-[15px] space-y-[12.5px]">
                <Row label="Ism va familiya" must icon={User}><input className={input} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Row>
                <Row label="Telefon raqam" must icon={Phone}><input className={input} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></Row>
                <Row label="Email" must icon={Mail}><input type="email" className={input} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></Row>
                <Row label="Til" icon={Globe}><select className={cn(input, "appearance-none")} value={form.lang} onChange={(event) => setForm({ ...form, lang: event.target.value })}><option>O&apos;zbekcha</option><option>Русский</option></select><ChevronDown className="pointer-events-none absolute right-[12px] top-[9px] size-[19px]" /></Row>
              </div>
              <button type="button" onClick={save} className="ml-auto mt-[27px] flex h-[42px] items-center gap-[14px] rounded-[9px] bg-primary px-[33px] text-[14.5px] font-medium text-white"><Check className="size-[20px]" /> Saqlash</button>
            </section>
            <div className="space-y-[18px]">
              {teamCard}
              <section className={cn(card, "p-[14px_24px_28px_23px]")}>
                <div className="flex gap-[22px]"><span className="grid h-[77px] w-[83px] shrink-0 place-items-center rounded-[14px] bg-[#e3edff] text-primary"><Users className="size-[53px]" strokeWidth={1.2} /></span><div><div className="text-[16px] font-bold tracking-[-0.05em]">Jamoa bilan samaraliroq ishlang</div><p className="mt-[5px] text-[13.5px] leading-[1.45] text-body">Dizayn, mahsulotlar, buyurtmalar va mijozlar bilan ishlashni jamoa a&apos;zolari o&apos;rtasida taqsimlang.</p></div></div>
                <div className="mt-[16px] flex flex-wrap justify-between gap-2 pl-[14px] text-[12.5px] font-medium">{["Rollar va ruxsatlar", "Xavfsiz kirish", "Birgalikda tahrirlash"].map((item) => <span key={item} className="flex items-center gap-[10px]"><span className="grid size-[23px] place-items-center rounded-full bg-[#d9f7e2] text-[#0a7a38]"><Check className="size-[14px]" strokeWidth={2.4} /></span>{item}</span>)}</div>
              </section>
            </div>
          </div>
        ) : null}
        {tab === "jamoa" ? <div className="mt-[22px] max-w-[760px]">{teamCard}</div> : null}
        {tab === "xavfsizlik" ? <Security /> : null}
        {tab === "xabar" ? <section className={cn(card, "mt-[22px] max-w-[620px] p-[18px_22px]")}><Heading icon={Bell} title="Bildirishnomalar" text="Qaysi xabarlar kelishini tanlang." /><div className="mt-3">{["Yangi buyurtma", "Mahsulot tugadi", "Kunlik hisobot", "Tarif muddati tugashi"].map((label) => <Notice key={label} label={label} />)}</div></section> : null}
      </div>
    </ClassicFrame>
  );
}

function Security() {
  const { toast } = useApp();
  const [first, setFirst] = useState("");
  const [again, setAgain] = useState("");
  const [two, setTwo] = useState(false);
  return (
    <section className={cn(card, "mt-[22px] max-w-[620px] space-y-[13px] p-[18px_22px]")}>
      <Heading icon={Lock} title="Xavfsizlik" text="Parol va ikki bosqichli himoya." />
      <Row label="Yangi parol" icon={Lock}><input type="password" autoComplete="new-password" className={cn(field, "h-[36px] pl-[43px]")} value={first} onChange={(event) => setFirst(event.target.value)} /></Row>
      <Row label="Takrorlang" icon={Lock}><input type="password" autoComplete="new-password" className={cn(field, "h-[36px] pl-[43px]")} value={again} onChange={(event) => setAgain(event.target.value)} /></Row>
      <div className="flex items-center justify-between text-[13.5px]">Ikki bosqichli himoya (SMS kod)<Switch checked={two} onChange={setTwo} /></div>
      <button type="button" onClick={() => { if (first.length < 8) { toast("error", "Parol kamida 8 belgidan iborat bo'lsin"); return; } if (first !== again) { toast("error", "Parollar bir xil emas"); return; } setFirst(""); setAgain(""); toast("info", "Namuna rejimi: parol serverga yuborilmadi"); }} className="h-[40px] rounded-[9px] bg-primary px-6 text-[14px] font-medium text-white">Parolni yangilash</button>
    </section>
  );
}

/* ------------------------------------------------------------------ 33 */

function State({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <section className="flex min-h-[317px] flex-col rounded-[14px] border border-line/60 bg-white p-[12px_16px_16px] shadow-[0_4px_18px_rgba(20,50,120,.06)]">
      <div className="flex h-[32px] w-fit items-center gap-[13px] rounded-[9px] bg-[#f1f5fd] px-[13px] text-[14px] font-medium"><Icon className="size-[22px]" strokeWidth={1.6} /> {title}</div>
      {children}
    </section>
  );
}

function Empty({ image, title, text, children }: { image: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center text-center">
      <img src={image} alt="" className="-mt-[2px] h-[132px] mix-blend-multiply" />
      <h2 className="mt-[5px] text-[20.5px] font-bold leading-tight tracking-[-0.05em]">{title}</h2>
      <p className="mt-[6px] max-w-[270px] text-[14px] leading-[1.4] text-body">{text}</p>
      {children}
    </div>
  );
}

const bar = "block h-[10px] rounded-full bg-[#d3d9ec]";

export function StatesScreen() {
  const { toast } = useApp();
  const [closed, setClosed] = useState<string[]>([]);
  const [asking, setAsking] = useState(true);
  const toasts: [string, string, string, string, LucideIcon][] = [
    ["Saqlandi", "O'zgarishlar muvaffaqiyatli saqlandi.", "border-[#c8eed4] bg-[linear-gradient(100deg,#e0f8e8,#d3f3dd)]", "bg-[#35c463]", Check],
    ["Rasm yuklanmadi", "Fayl hajmi 5 MB dan oshmasligi kerak.", "border-[#ffd3d5] bg-[linear-gradient(100deg,#ffeaeb,#ffdfe1)]", "bg-[#fb5561]", X],
    ["Ma'lumot", "Bo'lim sozlamalari yangilandi.", "border-[#cbe0fd] bg-[linear-gradient(100deg,#e3f0ff,#d6e8ff)]", "bg-[#2f8bf5]", Info],
  ];
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f4f7fe,#e9f0fd)] px-4 pb-[12px] pt-[10px] tracking-[-0.04em] text-ink lg:px-[17px]">
      <div className="flex flex-wrap items-center gap-3 px-[8px]">
        <Link href="/screens" aria-label="Ekranlar"><Logo size={35} /></Link>
        <span className="mx-[14px] hidden h-[22px] w-px bg-[#cfd8ea] sm:block" />
        <h1 className="text-[20px]"><b className="font-semibold">UI States</b> — Asosiy holatlar (UI States)</h1>
        <Link href="/ui-kit" className="ml-auto flex h-[35px] items-center gap-[10px] rounded-[10px] border border-[#bcd0f7] bg-[#eaf1ff] px-[13px] text-[15px] font-medium text-[#0a3fd0]"><Layers className="size-[22px]" strokeWidth={1.6} /> Design System</Link>
      </div>
      <div className="mt-[20px] grid gap-[13px] md:grid-cols-2 xl:grid-cols-3">
        <State icon={Box} title="Bo'sh holat — Mahsulotlar"><Empty image="/design/st/box.png" title="Hali mahsulot yo'q" text="Do'koningizda ko'rsatiladigan birinchi mahsulotni qo'shing."><Link href="/studio/mahsulot" className="mt-[11px] flex h-[37px] items-center gap-[13px] rounded-[9px] bg-primary px-[21px] text-[14px] font-medium text-white"><Plus className="size-[19px]" /> Birinchi mahsulotni qo&apos;shing</Link></Empty></State>
        <State icon={ShoppingCart} title="Bo'sh holat — Buyurtmalar"><div className="flex flex-1 items-center pb-[14px]"><Empty image="/design/st/clip.png" title="Buyurtmalar shu yerda paydo bo'ladi" text="Mijozlar buyurtma berganidan so'ng, ular ro'yxati shu yerda ko'rinadi." /></div></State>
        <State icon={Loader} title="Yuklanish holati — Jadval (Skeleton)">
          <div className="mt-[24px] animate-pulse">
            <div className="grid h-[35px] grid-cols-[minmax(0,1fr)_86px_86px_62px] items-center rounded-[8px] bg-[#e6ebf8] px-[12px]"><span className={cn(bar, "w-[52px]")} />{[50, 52, 50].map((width, index) => <span key={index} className={bar} style={{ width }} />)}</div>
            {[[58, 42], [70, 48], [74, 44], [62, 50]].map(([a, b]) => <div key={a} className="grid h-[43.5px] grid-cols-[minmax(0,1fr)_86px_86px_62px] items-center border-b border-line/70 px-[11px]"><span className="flex items-center gap-[12px]"><span className="size-[30px] shrink-0 rounded-[6px] bg-[#d3d9ec]" /><span><span className={bar} style={{ width: a }} /><span className={cn(bar, "mt-[5px] opacity-70")} style={{ width: b }} /></span></span>{[62, 63, 56].map((width) => <span key={width} className={bar} style={{ width }} />)}</div>)}
          </div>
        </State>
        <State icon={WifiOff} title="Xatolik holati — Internet"><Empty image="/design/st/wifi.png" title="Internet aloqasi yo'q" text="Iltimos, internet aloqangizni tekshirib, qayta urinib ko'ring."><button type="button" onClick={() => toast(navigator.onLine ? "success" : "error", navigator.onLine ? "Internet aloqasi tiklandi" : "Hali ham aloqa yo'q")} className="mt-[9px] flex h-[37px] items-center gap-[12px] rounded-[9px] border border-[#7fa8f7] bg-[#f3f7ff] px-[31px] text-[14.5px] font-medium text-[#0a3fd0]"><RefreshCw className="size-[21px]" strokeWidth={1.7} /> Qayta urinish</button></Empty></State>
        <State icon={Bell} title="Xabarlar (Toast)">
          <div className="mt-[21px] space-y-[12px]">
            {toasts.filter(([title]) => !closed.includes(title)).map(([title, text, look, dot, Icon]) => <div key={title} className={cn("flex h-[60px] items-center gap-[14px] rounded-[11px] border px-[17px]", look)}><span className={cn("grid size-[30px] shrink-0 place-items-center rounded-full text-white", dot)}><Icon className="size-[19px]" strokeWidth={2.4} /></span><span className="min-w-0 flex-1"><b className="block text-[16px] font-semibold leading-tight">{title}</b><span className="block truncate text-[13px]">{text}</span></span><button type="button" aria-label="Yopish" onClick={() => setClosed([...closed, title])} className="self-start pt-[10px]"><X className="size-[18px]" strokeWidth={1.6} /></button></div>)}
            {closed.length ? <button type="button" onClick={() => setClosed([])} className="text-[13px] font-medium text-primary">Qayta ko&apos;rsatish</button> : null}
          </div>
        </State>
        <State icon={CircleHelp} title="Tasdiqlash oynasi (Confirm)">
          {asking ? (
            <div className="relative mx-[11px] mt-[16px] rounded-[13px] border border-line/60 p-[25px_18px_18px] shadow-[0_8px_26px_rgba(20,50,120,.12)]">
              <button type="button" aria-label="Yopish" onClick={() => setAsking(false)} className="absolute right-[18px] top-[14px]"><X className="size-[20px]" strokeWidth={1.6} /></button>
              <div className="flex gap-[18px]"><span className="grid size-[56px] shrink-0 place-items-center rounded-[12px] bg-[#ffe3e6] text-[#e0182f]"><Trash2 className="size-[30px]" strokeWidth={1.7} /></span><div><div className="text-[19px] font-bold tracking-[-0.05em]">Bo&apos;limni o&apos;chirasizmi?</div><p className="mt-[4px] text-[12.5px] leading-[1.5] text-body">Ushbu bo&apos;lim va undagi barcha ma&apos;lumotlar butunlay o&apos;chirib tashlanadi. Bu amalni qaytarib bo&apos;lmaydi.</p></div></div>
              <div className="mt-[24px] grid grid-cols-2 gap-[10px] text-[15px] font-medium"><button type="button" onClick={() => setAsking(false)} className="h-[41px] rounded-[9px] border border-[#cbd6ec]">Bekor qilish</button><button type="button" onClick={() => { setAsking(false); toast("info", "Bo'lim o'chirildi"); }} className="flex h-[41px] items-center justify-center gap-[11px] rounded-[9px] bg-[linear-gradient(180deg,#f5454f,#df2230)] text-white"><Trash2 className="size-[20px]" strokeWidth={1.7} /> O&apos;chirish</button></div>
            </div>
          ) : <button type="button" onClick={() => setAsking(true)} className="m-auto h-[40px] rounded-[9px] border border-[#cbd6ec] px-6 text-[14px] font-medium">Oynani ochish</button>}
        </State>
      </div>
    </div>
  );
}
