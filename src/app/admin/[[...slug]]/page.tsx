"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  AlertTriangle,
  Bell,
  Calendar,
  Check,
  ChevronLeft,
  CreditCard,
  Crown,
  Database,
  ExternalLink,
  Filter,
  HardDrive,
  Headphones,
  Home,
  Leaf,
  Lock,
  MessageSquare,
  Mic,
  MoreHorizontal,
  Pause,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Send,
  Server,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/cn";
import {
  AdminClient,
  AdminClients,
  AdminHome,
  AdminShell,
  LoginAdmin,
  Payments,
  PlansEditor,
  SupportGate,
  TemplatesAdmin,
  Tickets,
} from "@/components/admin-app";
import { AiAdmin, Announcements, DomainsAdmin, LeadsAdmin, ReportsAdmin, SettingsAdmin, SitesAdmin, TeamAdmin } from "@/components/admin-extra";
import { som } from "@/lib/format";
import { photos } from "@/lib/data/seed";

export default function AdminPage() {
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug ?? [];
  const key = slug[0];
  if (key === "kirish") return <LoginAdmin />;
  if (!key) return <AdminHome />;
  if (key === "mijozlar" && slug[1]) return <AdminClient id={slug[1]} />;
  if (key === "mijozlar") return <AdminClients />;
  if (key === "saytlar") return <SitesAdmin />;
  if (key === "tolovlar") return <Payments />;
  if (key === "tariflar") return <PlansEditor />;
  if (key === "domenlar") return <DomainsAdmin />;
  if (key === "shablonlar") return <TemplatesAdmin />;
  if (key === "murojaatlar") return <Tickets />;
  if (key === "ai") return <AiAdmin />;
  if (key === "elonlar") return <Announcements />;
  if (key === "leadlar") return <LeadsAdmin />;
  if (key === "hisobotlar") return <ReportsAdmin />;
  if (key === "jamoa") return <TeamAdmin />;
  if (key === "tizim") return (
    <AdminShell title="Tizim holati" subtitle="Avto yangilanish: 30 s">
      <div className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">To&apos;lov tizimi sekin ishlamoqda</div>
      <div className="grid gap-3 md:grid-cols-4">
        {["Saytlar", "To'lov", "SMS", "AI", "DNS", "Saqlash", "Navbat", "Telegram"].map((name, index) => (
          <div key={name} className="rounded-2xl bg-white p-4 text-sm"><div className="font-medium">{name}</div><div className={index === 1 ? "text-warning" : "text-success"}>{index === 1 ? "Diqqat" : "Normal"}</div></div>
        ))}
      </div>
    </AdminShell>
  );
  if (key === "sozlamalar") return <SettingsAdmin />;
  if (key === "support") return <SupportGate />;
  if (key === "m") return <AdminMobile which={slug[1] ?? "umumiy"} />;
  return <AdminHome />;
}

function AdminPhone({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-[844px] w-[390px] shrink-0 flex-col overflow-hidden rounded-[40px] border-[10px] border-black bg-[#f4f7fb] text-ink">
      <div className="bg-[#071428] px-4 pb-3 pt-6 text-white">
        <div className="text-[11px]">9:41</div>
        <div className="mt-2 text-sm">Sayt Studio · Super-admin</div>
        <div className="text-lg font-semibold">{title}</div>
      </div>
      <div className="flex-1 overflow-auto p-3">{children}</div>
      <div className="flex justify-around border-t bg-white py-2 text-[10px] text-primary">
        <span>Umumiy</span><span>Mijozlar</span><span>To&apos;lovlar</span><span>Murojaatlar</span><span>Yana</span>
      </div>
    </div>
  );
}

const mobileTabs = [
  ["umumiy", "Umumiy", Home, "/admin/m"],
  ["mijozlar", "Mijozlar", Users, "/admin/m/mijozlar"],
  ["tolovlar", "To'lovlar", CreditCard, "/admin/m/tolovlar"],
  ["murojaatlar", "Murojaatlar", MessageSquare, "/admin/m/murojaatlar"],
  ["yana", "Yana", MoreHorizontal, "/admin/m/yana"],
] as const;

function Clock() {
  return (
    <div className="relative flex h-9 items-end justify-between px-4 text-[12px] font-semibold text-white">
      <span>9:41</span>
      <span className="absolute left-1/2 top-1.5 h-[22px] w-[96px] -translate-x-1/2 rounded-full bg-black" />
      <span className="text-[10px]">▮▮▮ 5G</span>
    </div>
  );
}

function IPhone({ tab, children }: { tab: string; children: ReactNode }) {
  return (
    <div className="relative h-[868px] w-[400px] shrink-0 overflow-hidden rounded-[36px] border-[7px] border-black bg-[#f3f5f8] text-ink shadow-[0_14px_40px_rgba(15,23,42,0.16)]">
      {children}
      <nav className="absolute inset-x-0 bottom-0 z-40 flex items-end justify-between bg-white px-1 pb-2 pt-1">
        {mobileTabs.map(([id, label, Icon, href]) => {
          const on = id === tab;
          return (
            <a key={id} href={href} className={cn("flex flex-1 flex-col items-center text-[10px]", on ? "text-white" : "text-slate-500")}>
              <span className={cn("flex flex-col items-center rounded-2xl px-2 py-1", on && "bg-primary")}>
                <Icon className="size-4" />
                <span className="font-medium leading-none">{label}</span>
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

function SuperHead({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) {
  return (
    <div className="bg-[#071428] px-3 pb-3 text-white">
      <Clock />
      <div className="mt-1 flex items-center gap-1.5">
        <LogoMark size={22} />
        <span className="text-[13px] font-semibold">Sayt Studio</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-red-400 px-1.5 py-0.5 text-[9px] text-red-200"><Crown className="size-2.5" /> Super-admin</span>
        <span className="relative ml-auto"><Bell className="size-4" /><span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-red-500" /></span>
        <span className="grid size-6 place-items-center rounded-full bg-white/15 text-[10px] font-semibold">A</span>
      </div>
      <div className="mt-2.5 flex items-end justify-between gap-2">
        <div>
          <div className="text-[20px] font-bold leading-none">{title}</div>
          <div className="mt-1 text-[11px] text-white/60">{sub}</div>
        </div>
        {action}
      </div>
    </div>
  );
}

function DetailHead({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="bg-[#071428] px-3 pb-2.5 text-white">
      <Clock />
      <div className="mt-1 flex items-center gap-1">
        <ChevronLeft className="size-5" />
        <span className="flex-1 text-[16px] font-semibold">{title}</span>
        {right}
      </div>
    </div>
  );
}

function MiniSwitch({ on, set }: { on: boolean; set: (next: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className={cn("relative h-6 w-10 shrink-0 rounded-full", on ? "bg-primary" : "bg-slate-200")}>
      <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow", on ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

function Board({ children }: { children: ReactNode }) {
  return <div className="flex h-screen items-center justify-center gap-5 overflow-hidden bg-[#f6f8fb] px-3">{children}</div>;
}

function AdminMobile({ which }: { which: string }) {
  const phone = Number(useSearchParams().get("phone") || 0);
  const [renew, setRenew] = useState(true);
  const [period, setPeriod] = useState("oy");
  const [reply, setReply] = useState("");
  if (which === "umumiy" || which === "board") {
    return (
      <div className="flex min-h-screen gap-4 overflow-auto bg-[#eef3f8] p-6">
        <AdminPhone title="Kirish">
          <div className="rounded-2xl bg-white p-3 text-sm">
            <div>Email</div>
            <div className="mt-1 rounded-lg border px-2 py-2">admin@saytstudio.uz</div>
            <div className="mt-2 rounded-lg border px-2 py-2">••••••••</div>
            <div className="mt-3 rounded-xl bg-primary py-2 text-center text-white">Davom etish</div>
          </div>
        </AdminPhone>
        <AdminPhone title="Kod (2FA)">
          <div className="flex justify-center gap-1 text-lg">{["4", "7", "2", "9", "1", "6"].map((d) => <span key={d} className="grid size-10 place-items-center rounded-lg border">{d}</span>)}</div>
          <div className="mt-3 rounded-xl bg-primary py-2 text-center text-sm text-white">Kirish</div>
        </AdminPhone>
        <AdminPhone title="Umumiy">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-emerald-50 p-2"><div className="text-xs">Faol</div><b>1 248</b></div>
            <div className="rounded-xl bg-sky-50 p-2"><div className="text-xs">Tushum</div><b>{som(72400000)}</b></div>
            <div className="rounded-xl bg-violet-50 p-2"><div className="text-xs">Yangi</div><b>38</b></div>
            <div className="rounded-xl bg-red-50 p-2"><div className="text-xs">To&apos;lanmagan</div><b>14</b></div>
          </div>
          <svg viewBox="0 0 200 60" className="mt-3 h-16 w-full rounded-xl bg-white"><polyline fill="none" stroke="#0060FF" strokeWidth="2" points="0,40 40,36 80,30 120,28 160,18 200,12" /></svg>
        </AdminPhone>
        <AdminPhone title="Ogohlantirishlar">
          {["Yangi to'lov: ModaUZ", "To'lov xatosi: Nafis Parfum", "Tizim: SMS sekin", "Yangi murojaat #482"].map((item) => (
            <div key={item} className="mb-2 rounded-xl bg-white p-3 text-sm">{item}</div>
          ))}
        </AdminPhone>
      </div>
    );
  }
  const boards: Record<string, ReactNode[]> = {
    mijozlar: clientPhones(renew, setRenew),
    tolovlar: paymentPhones(period, setPeriod),
    murojaatlar: ticketPhones(reply, setReply),
    yana: morePhones(),
  };
  const items = boards[which] ?? boards.mijozlar;
  const shown = phone >= 1 && phone <= items.length ? [items[phone - 1]] : items;
  return <Board><style>{`nextjs-portal{display:none!important}`}</style>{shown}</Board>;
}

function clientPhones(renew: boolean, setRenew: (next: boolean) => void): ReactNode[] {
  const rows = [
    ["M", "bg-slate-900", "ModaUZ", "Kiyim va aksessuarlar", "Biznes", "bg-amber-50 text-amber-700", "Faol", "bg-emerald-50 text-emerald-600", "360 000 so'm"],
    ["✿", "bg-pink-500", "Nafis Parfum", "Parfyumeriya", "Pro", "bg-violet-50 text-violet-700", "Sinovda", "bg-sky-50 text-sky-700", "0 so'm"],
    ["+", "bg-teal-500", "ArtDent", "Stomatologiya", "Biznes", "bg-amber-50 text-amber-700", "Faol", "bg-emerald-50 text-emerald-600", "420 000 so'm"],
    ["☕", "bg-amber-800", "CoffeeLab", "Kafe va restoran", "Start", "bg-sky-50 text-sky-700", "To'lamagan", "bg-red-50 text-red-600", "99 000 so'm"],
    ["🌿", "bg-emerald-600", "EcoMarket", "Eko mahsulotlar", "Biznes", "bg-amber-50 text-amber-700", "Faol", "bg-emerald-50 text-emerald-600", "180 000 so'm"],
  ];
  return [
    <IPhone key="c1" tab="mijozlar">
      <SuperHead title="Mijozlar" sub="Platforma mijozlari (firma va do'konlar)" action={<span className="inline-flex h-8 items-center gap-1 rounded-xl bg-primary px-2.5 text-[11px] font-semibold"><Plus className="size-3.5" /> Mijoz qo&apos;shish</span>} />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex gap-2">
          <label className="flex h-9 flex-1 items-center gap-2 rounded-xl bg-white px-3 text-[12px] text-muted ring-1 ring-line"><Search className="size-3.5" /> Mijoz nomi, telefon yoki domen...</label>
          <span className="grid size-9 place-items-center rounded-xl bg-white ring-1 ring-line"><Filter className="size-4 text-slate-500" /></span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[["Hammasi", "1 248", true], ["Faol", "982", false], ["Sinovda", "38", false], ["Muddati o'tgan", "14", false], ["To'lamagan", "27", false]].map(([label, count, on]) => (
            <span key={String(label)} className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", on ? "bg-primary text-white" : "bg-white text-body ring-1 ring-line")}>{label} <b>{count}</b></span>
          ))}
        </div>
        {rows.map((row) => (
          <div key={row[2]} className="flex items-center gap-2.5 rounded-2xl bg-white px-2.5 py-2 shadow-sm">
            <span className={cn("grid size-10 place-items-center rounded-xl text-sm text-white", row[1])}>{row[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-semibold">{row[2]}</div>
              <div className="text-[11px] text-muted">{row[3]}</div>
              <div className="mt-1 flex gap-1">
                <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold", row[5])}>{row[4]}</span>
                <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold", row[7])}>{row[6]}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-muted">MRR</div>
              <div className="text-[12px] font-bold">{row[8]}</div>
            </div>
          </div>
        ))}
      </div>
    </IPhone>,
    <IPhone key="c2" tab="mijozlar">
      <DetailHead title="Mijoz profili" right={<span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">Faol</span>} />
      <div className="space-y-2.5 px-3 pb-16 pt-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-12 place-items-center rounded-2xl bg-slate-900 text-lg font-bold text-white">M</span>
          <div>
            <div className="text-[16px] font-bold">ModaUZ</div>
            <div className="text-[12px] text-muted">Kiyim va aksessuarlar</div>
          </div>
        </div>
        <div className="text-[12px] text-body">Egasi: Azizbek Raxmonov</div>
        <div className="flex items-center justify-between text-[12px]">
          <span>+998 90 123 45 67</span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-primary-soft px-2 py-1 font-semibold text-primary"><Phone className="size-3.5" /> Qo&apos;ng&apos;iroq</span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2 py-1 font-semibold text-sky-600"><Send className="size-3.5" /> Telegram</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[["Tarif", "Biznes", "Oylik: 360 000 so'm"], ["To'langan jami", "5 760 000 so'm", "(16 oy)"], ["Saytlar", "2 ta", ""]].map(([k, v, s]) => (
            <div key={k} className="rounded-xl bg-white p-2 text-center shadow-sm">
              <div className="text-[10px] text-muted">{k}</div>
              <div className="text-[12px] font-bold">{v}</div>
              <div className="text-[10px] text-muted">{s}</div>
            </div>
          ))}
        </div>
        {[
          ["Saytlar (2)", "modauz.uz, modauz-shop.uz"],
          ["To'lovlar (16)", "Jami: 5 760 000 so'm"],
          ["Murojaatlar (5)", "Oxirgisi: Bugun, 12:37"],
        ].map(([t, s]) => (
          <div key={t} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm">
            <div><div className="text-[13px] font-semibold">{t}</div><div className="text-[11px] text-muted">{s}</div></div>
            <ChevronLeft className="size-4 rotate-180 text-slate-300" />
          </div>
        ))}
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2 text-[13px] font-semibold"><Calendar className="size-4 text-primary" /> Obuna muddati</div>
          <div className="mt-1 flex justify-between text-[12px]"><span>15 Yan 2027 gacha</span><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">Qolgan: 35 kun</span></div>
          <div className="mt-2 flex items-center justify-between">
            <div><div className="text-[12px] font-medium">Avto uzaytirish</div><div className="text-[10px] text-muted">Faol (kartadan avtomatik to&apos;lov)</div></div>
            <MiniSwitch on={renew} set={setRenew} />
          </div>
        </div>
      </div>
    </IPhone>,
    <IPhone key="c3" tab="mijozlar">
      <DetailHead title="Mijoz profili" />
      <div className="absolute inset-0 top-16 bg-slate-900/40" />
      <div className="absolute inset-x-3 bottom-[250px] z-20 rounded-2xl bg-white p-3 shadow-xl">
        <div className="mb-2 flex items-center justify-between text-[14px] font-bold"><span className="inline-flex items-center gap-1"><Sparkles className="size-4 text-primary" /> Amallar</span><X className="size-4 text-muted" /></div>
        {([
          ["Support rejimida kirish", "Mijoz saytiga kirib, ko'rish yoki tahrirlash", Headphones, false],
          ["Muddatni uzaytirish", "Obuna muddatini qo'shimcha uzaytirish", Calendar, false],
          ["Tarifni o'zgartirish", "Boshqa tarifga o'tkazish (Start / Pro / Biznes)", CreditCard, false],
          ["Xabar yuborish", "Mijozga xabar (e-mail yoki Telegram)", Send, false],
          ["Bloklash", "Mijoz akkauntini vaqtincha yoki butunlay bloklash", AlertTriangle, true],
        ] as [string, string, typeof Headphones, boolean][]).map(([label, sub, Icon, danger]) => (
          <div key={label} className={cn("mt-1.5 flex items-center gap-2 rounded-xl px-2 py-1.5", danger ? "bg-red-50" : "bg-slate-50")}>
            <Icon className={cn("size-4", danger ? "text-danger" : "text-primary")} />
            <div><div className={cn("text-[12px] font-semibold", danger && "text-danger")}>{label}</div><div className="text-[10px] text-muted">{sub}</div></div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-[78px] z-30 rounded-2xl bg-white p-3 shadow-2xl">
        <div className="flex items-center justify-between text-[13px] font-bold"><span className="inline-flex items-center gap-1 text-danger"><AlertTriangle className="size-4" /> Mijozni bloklash?</span><X className="size-4 text-muted" /></div>
        <p className="mt-1 text-[11px] text-muted">ModaUZ akkauntini bloklaysizmi? Saytlar, kirish va xizmatlar vaqtincha to&apos;xtatiladi.</p>
        <div className="mt-2 text-[11px] font-medium">Sabab *</div>
        <div className="mt-1 flex h-8 items-center justify-between rounded-lg border border-line px-2 text-[12px]">To&apos;lov qilinmadi <span>▾</span></div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button className="h-9 rounded-xl border border-line text-[12px] font-semibold">Bekor qilish</button>
          <button className="inline-flex h-9 items-center justify-center gap-1 rounded-xl bg-danger text-[12px] font-semibold text-white"><Lock className="size-3.5" /> Bloklash</button>
        </div>
      </div>
    </IPhone>,
  ];
}

function paymentPhones(period: string, setPeriod: (next: string) => void): ReactNode[] {
  const pays = [
    ["M", "bg-slate-900", "ModaUZ", "Biznes tarif (1 oy)", "3 600 000 so'm", "To'landi", "bg-emerald-50 text-emerald-600", "Bugun, 14:28", "C", "bg-blue-600"],
    ["✿", "bg-pink-500", "Nafis Parfum", "Pro tarif (1 yil)", "12 000 000 so'm", "To'landi", "bg-emerald-50 text-emerald-600", "Bugun, 13:56", "U", "bg-violet-500"],
    ["+", "bg-teal-500", "ArtDent", "Biznes tarif (1 oy)", "420 000 so'm", "To'landi", "bg-emerald-50 text-emerald-600", "Bugun, 11:37", "P", "bg-emerald-500"],
    ["☕", "bg-amber-800", "CoffeeLab", "Start tarif (1 oy)", "99 000 so'm", "Kutilmoqda", "bg-amber-50 text-amber-700", "Bugun, 10:42", "C", "bg-blue-600"],
    ["🌿", "bg-emerald-600", "EcoMarket", "Biznes tarif (3 oy)", "1 080 000 so'm", "To'landi", "bg-emerald-50 text-emerald-600", "Bugun, 09:18", "C", "bg-blue-600"],
  ];
  return [
    <IPhone key="p1" tab="tolovlar">
      <SuperHead title="To'lovlar" sub="Barcha tushumlar va to'lovlar" action={<span className="rounded-xl bg-white/10 px-2 py-1 text-[11px] ring-1 ring-white/20">Obunalar</span>} />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="rounded-2xl bg-[#e8f1ff] p-3">
          <div className="flex items-center gap-2 text-[12px] text-primary"><Database className="size-4" /> Bu oy: tushum <span className="ml-auto rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white">+18.6%</span></div>
          <div className="mt-1 text-[22px] font-bold tracking-tight">{som(28450000)}</div>
          <div className="text-[11px] text-muted">(o&apos;tgan oyga nisbatan)</div>
        </div>
        <div className="grid grid-cols-3 rounded-xl bg-white p-1 text-center text-[12px] font-semibold shadow-sm">
          {[["bugun", "Bugun"], ["hafta", "Hafta"], ["oy", "Oy"]].map(([id, label]) => (
            <button key={id} onClick={() => setPeriod(id)} className={cn("h-8 rounded-lg", period === id ? "bg-primary text-white" : "text-body")}>{label}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {[["126 ta", "To'lov"], ["28.5 mln", "Tushum"], ["98.4%", "Muvaffaqiyatli"]].map(([v, l]) => (
            <div key={l} className="rounded-xl bg-white p-2 shadow-sm"><div className="text-[13px] font-bold">{v}</div><div className="text-[10px] text-muted">{l}</div></div>
          ))}
        </div>
        {pays.map((row) => (
          <div key={row[2]} className="flex items-center gap-2 rounded-2xl bg-white px-2.5 py-2 shadow-sm">
            <span className={cn("grid size-9 place-items-center rounded-xl text-white", row[1])}>{row[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-semibold">{row[2]}</div>
              <div className="text-[10px] text-muted">{row[3]}</div>
            </div>
            <span className={cn("grid size-5 place-items-center rounded-full text-[10px] font-bold text-white", row[9])}>{row[8]}</span>
            <div className="text-right">
              <div className="text-[12px] font-bold">{row[4]}</div>
              <div className={cn("inline-block rounded-full px-1.5 text-[10px] font-semibold", row[6])}>{row[5]}</div>
              <div className="text-[10px] text-muted">{row[7]}</div>
            </div>
          </div>
        ))}
      </div>
    </IPhone>,
    <IPhone key="p2" tab="tolovlar">
      <DetailHead title="To'lov tafsiloti" />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-slate-900 font-bold text-white">M</span>
          <div className="flex-1"><div className="font-semibold">ModaUZ</div><div className="text-[11px] text-muted">Kiyim va aksessuarlar</div></div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">To&apos;landi</span>
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <div className="text-[11px] text-muted">To&apos;lov summasi</div>
          <div className="text-[26px] font-bold leading-none">3 600 000 so&apos;m</div>
          <div className="mt-1 text-[11px] text-muted">To&apos;lov raqami #PAY-872634</div>
        </div>
        {[
          ["Tarif", "Biznes"],
          ["Davomiyligi", "1 oy (30 kun)"],
          ["To'lov usuli", "Click"],
          ["To'lov vaqti", "10 Dek 2026, 14:28"],
          ["Holat", "To'landi"],
          ["Tranzaksiya ID", "CL-984723610"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[12px] shadow-sm">
            <span className="text-muted">{k}</span>
            <span className="font-semibold">{v}</span>
          </div>
        ))}
        <div className="rounded-2xl bg-white p-3 text-[12px] shadow-sm">
          <div className="font-semibold">Amallar tarixi</div>
          {["To'lov qabul qilindi · 10 Dek 2026, 14:28", "Obuna faollashtirildi (Biznes) · 10 Dek 2026, 14:28", "Chek yuborildi (email) · 10 Dek 2026, 14:29"].map((line, index) => (
            <div key={line} className="mt-1.5 flex gap-2"><span className={cn("mt-1 size-2 rounded-full", index === 0 ? "bg-emerald-500" : "bg-primary")} /><span>{line}</span></div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className="h-9 rounded-xl bg-primary-soft text-[12px] font-semibold text-primary">Chekni yuborish</button>
          <button className="h-9 rounded-xl bg-primary-soft text-[12px] font-semibold text-primary">Qo&apos;lda tasdiqlash</button>
        </div>
        <button className="h-10 w-full rounded-xl bg-danger text-[13px] font-semibold text-white">Pulni qaytarish</button>
      </div>
    </IPhone>,
    <IPhone key="p3" tab="tolovlar">
      <DetailHead title="Obunalar" />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex gap-2 text-[12px] font-semibold">
          <span className="rounded-full bg-primary px-3 py-1 text-white">Muddati tugayotganlar 12</span>
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-line">Barcha obunalar</span>
        </div>
        <div className="flex gap-2 rounded-xl bg-amber-50 p-2.5 text-[12px] text-amber-800"><AlertTriangle className="size-4 shrink-0" /> Yaqin 7 kun ichida 12 ta mijoz obunasi tugaydi.</div>
        {[
          ["M", "bg-slate-900", "ModaUZ", "Biznes tarif", "Tugash: 11 Dek 2026", "1 kun", "bg-red-50 text-red-600"],
          ["+", "bg-teal-500", "ArtDent", "Biznes tarif", "Tugash: 13 Dek 2026", "3 kun", "bg-amber-50 text-amber-700"],
          ["✿", "bg-pink-500", "Nafis Parfum", "Pro tarif", "Tugash: 13 Dek 2026", "3 kun", "bg-amber-50 text-amber-700"],
          ["☕", "bg-amber-800", "CoffeeLab", "Start tarif", "Tugash: 14 Dek 2026", "4 kun", "bg-sky-50 text-sky-700"],
        ].map((row) => (
          <div key={row[2]} className="rounded-2xl bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className={cn("grid size-9 place-items-center rounded-xl text-white", row[1])}>{row[0]}</span>
              <div className="flex-1"><div className="text-[13px] font-semibold">{row[2]}</div><div className="text-[11px] text-muted">{row[3]} · {row[4]}</div></div>
              <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", row[6])}>{row[5]}</span>
            </div>
            <div className="mt-2 flex gap-2">
              <button className="h-8 flex-1 rounded-lg bg-primary-soft text-[11px] font-semibold text-primary">Eslatma yuborish</button>
              <button className="h-8 flex-1 rounded-lg bg-slate-50 text-[11px] font-semibold">Uzaytirish</button>
            </div>
          </div>
        ))}
      </div>
    </IPhone>,
  ];
}

function ticketPhones(reply: string, setReply: (next: string) => void): ReactNode[] {
  const tickets = [
    ["M", "bg-slate-900", "Sayt ochilmayapti", "ModaUZ · Texnik muammo", "#482 · Bugun, 14:37", "Yuqori", "bg-red-50 text-red-600", "SLA: 1 soat 24 daqiqa", "bg-red-50 text-red-600"],
    ["+", "bg-teal-500", "To'lov amal bo'lmadi", "ArtDent · To'lov va tarif", "#481 · Bugun, 13:56", "O'rta", "bg-amber-50 text-amber-700", "SLA: 3 soat 24 daqiqa", "bg-amber-50 text-amber-700"],
    ["✿", "bg-pink-500", "Domen ulash bo'yicha savol", "Nafis Parfum · Sozlamalar", "#480 · Bugun, 12:20", "Past", "bg-emerald-50 text-emerald-700", "SLA: 7 soat 40 daqiqa", "bg-emerald-50 text-emerald-700"],
    ["☕", "bg-amber-800", "Tarifni o'zgartirmoqchiman", "CoffeeLab · Tarif va hisob", "#479 · Bugun, 11:05", "O'rta", "bg-amber-50 text-amber-700", "SLA: 6 soat 12 daqiqa", "bg-emerald-50 text-emerald-700"],
  ];
  return [
    <IPhone key="t1" tab="murojaatlar">
      <SuperHead title="Murojaatlar" sub="Mijozlar murojaatlari va support" action={<span className="inline-flex h-8 items-center gap-1 rounded-xl bg-primary px-2 text-[11px] font-semibold"><Plus className="size-3.5" /> Murojaat</span>} />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex gap-2">
          <label className="flex h-9 flex-1 items-center gap-2 rounded-xl bg-white px-3 text-[12px] text-muted ring-1 ring-line"><Search className="size-3.5" /> Murojaat bo&apos;yicha qidirish...</label>
          <span className="grid size-9 place-items-center rounded-xl bg-white ring-1 ring-line"><Filter className="size-4" /></span>
        </div>
        <div className="flex gap-1.5 text-[11px] font-semibold">
          <span className="rounded-full bg-primary px-2.5 py-1 text-white">Yangi 6</span>
          <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-line">Jarayonda 14</span>
          <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-line">Yopilgan 248</span>
        </div>
        {tickets.map((row) => (
          <div key={row[4]} className="rounded-2xl bg-white p-2.5 shadow-sm">
            <div className="flex gap-2">
              <span className={cn("grid size-9 place-items-center rounded-xl text-white", row[1])}>{row[0]}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[13px] font-semibold leading-tight">{row[2]}</div>
                  <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold", row[6])}>{row[5]}</span>
                </div>
                <div className="text-[11px] text-muted">{row[3]}</div>
                <div className="text-[10px] text-muted">{row[4]}</div>
              </div>
            </div>
            <div className={cn("mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold", row[8])}>{row[7]}</div>
          </div>
        ))}
      </div>
    </IPhone>,
    <IPhone key="t2" tab="murojaatlar">
      <DetailHead title="Murojaat #482" right={<span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[11px] text-sky-200">Jarayonda ▾</span>} />
      <div className="flex h-[calc(100%-118px)] flex-col px-3 pb-16 pt-2">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-slate-900 text-xs font-bold text-white">M</span>
          <div className="flex-1 text-[12px]"><b>ModaUZ</b><div className="text-muted">Texnik muammo</div></div>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">Bugun</span>
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white p-2.5 text-[12px] shadow-sm">Assalomu alaykum! Saytimiz hozir ochilmayapti. https://modauz.uz adresda xatolik chiqyapti. Iltimos, tekshirib bering.<div className="mt-1 text-right text-[10px] text-muted">14:37</div></div>
        <div className="mt-2 max-w-[90%] self-end rounded-2xl bg-amber-50 p-2.5 text-[12px] text-amber-900 ring-1 ring-amber-100">
          <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold"><Lock className="size-3" /> Ichki izoh (jamoa uchun)</div>
          Hosting loglarida 502 xatolik bor. Serverni restart qildim, 5 daqiqa ichida tekshirib ko&apos;ramiz.
          <div className="text-right text-[10px]">14:42</div>
        </div>
        <div className="mt-2 max-w-[88%] self-end rounded-2xl bg-primary px-2.5 py-2 text-[12px] text-white">Salom! Muammo aniqlandi va hal qilindi. Iltimos, hozir saytni qayta tekshirib ko&apos;ring.<div className="text-right text-[10px] text-white/70">14:49</div></div>
        <div className="mt-2 max-w-[70%] rounded-2xl bg-white p-2 text-[12px] shadow-sm">Ha, endi ochilyapti. Rahmat!<div className="text-right text-[10px] text-muted">14:51</div></div>
        <div className="mt-2 text-[11px] font-semibold text-primary">Tayyor javoblar</div>
        <div className="mt-1 flex flex-wrap gap-1">
          {["Muammo hal qilindi", "Qo'shimcha ma'lumot so'rash", "Tarif bo'yicha ma'lumot", "Domenni tekshirish"].map((chip) => (
            <button key={chip} onClick={() => setReply(chip)} className="rounded-full bg-white px-2 py-1 text-[10px] ring-1 ring-line">{chip}</button>
          ))}
        </div>
        <form className="mt-auto flex items-center gap-2" onSubmit={(event) => { event.preventDefault(); setReply(""); }}>
          <input value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Javob yozing..." className="h-9 flex-1 rounded-full border border-line bg-white px-3 text-[12px] outline-none" />
          <button className="grid size-9 place-items-center rounded-full bg-primary text-white" aria-label="Yuborish"><Send className="size-4" /></button>
        </form>
      </div>
    </IPhone>,
    <IPhone key="t3" tab="murojaatlar">
      <DetailHead title="Murojaat #482" right={<span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[11px] text-sky-200">Jarayonda</span>} />
      <div className="px-3 pt-3 opacity-40">
        <div className="rounded-2xl bg-white p-3 text-[12px]">Assalomu alaykum! Saytimiz hozir ochilmayapti.</div>
      </div>
      <div className="absolute inset-x-3 bottom-[78px] z-30 rounded-2xl bg-white p-3 shadow-2xl">
        <div className="mb-2 flex items-center justify-between font-bold"><span className="inline-flex items-center gap-1"><Users className="size-4 text-primary" /> Mijoz haqida</span><X className="size-4 text-muted" /></div>
        <div className="flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-slate-900 font-bold text-white">M</span>
          <div className="flex-1"><div className="font-semibold">ModaUZ</div><div className="text-[11px] text-muted">Kiyim va aksessuarlar</div></div>
          <span className="text-[11px] font-semibold text-emerald-600">Faol</span>
        </div>
        {[
          ["Tarif", "Biznes (oylik)"],
          ["Obuna muddati", "11 Dek 2026 (qolgan: 35 kun)"],
          ["Sayt", "https://modauz.uz"],
          ["To'langan jami", "5 760 000 so'm"],
          ["Saytlar soni", "2 ta"],
        ].map(([k, v]) => (
          <div key={k} className="mt-1.5 flex justify-between text-[12px]"><span className="text-muted">{k}</span><span className="font-medium">{v}</span></div>
        ))}
        <Link href="/admin/support" className="mt-3 flex h-10 items-center justify-center gap-1 rounded-xl bg-primary text-[13px] font-semibold text-white"><Headphones className="size-4" /> Support rejimida kirish</Link>
        <button className="mt-2 h-9 w-full rounded-xl border border-line text-[12px] font-semibold">Yopish (murojaatni)</button>
      </div>
    </IPhone>,
  ];
}

function morePhones(): ReactNode[] {
  const services: [string, string, string, string, typeof Server][] = [
    ["Saytlar (hosting)", "Barcha saytlar ishlayapti", "Normal", "text-emerald-600", Server],
    ["Baza", "Ma'lumotlar bazasi barqaror", "Normal", "text-emerald-600", Database],
    ["To'lov tizimlari", "Click, Payme, Uzum", "Diqqat", "text-amber-600", CreditCard],
    ["SMS", "Xabarlar yuborilmoqda", "Normal", "text-emerald-600", MessageSquare],
    ["Telegram bot", "Bot faol ishlayapti", "Normal", "text-emerald-600", Send],
    ["AI xizmati", "Javob berish va generatsiya", "Normal", "text-emerald-600", Sparkles],
    ["Ovoz xizmati", "Ovozli yordamchi (TTS/STT)", "Xato", "text-red-600", Mic],
    ["Zaxira nusxa", "Oxirgi nusxa: Bugun, 03:00", "Normal", "text-emerald-600", HardDrive],
  ];
  return [
    <IPhone key="y1" tab="yana">
      <SuperHead title="Saytlar" sub="Platformadagi barcha saytlar" action={<span className="inline-flex h-8 items-center gap-1 rounded-xl bg-primary px-2 text-[11px] font-semibold"><Plus className="size-3.5" /> Sayt qo&apos;shish</span>} />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex gap-2">
          <label className="flex h-9 flex-1 items-center gap-2 rounded-xl bg-white px-3 text-[12px] text-muted ring-1 ring-line"><Search className="size-3.5" /> Sayt nomi yoki domen bo&apos;yicha...</label>
          <span className="grid size-9 place-items-center rounded-xl bg-white ring-1 ring-line"><Filter className="size-4" /></span>
        </div>
        <div className="flex gap-1.5 text-[11px] font-semibold">
          <span className="rounded-full bg-primary px-2.5 py-1 text-white">Hammasi 2 846</span>
          <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-line">Faol 2 611</span>
          <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-line">To&apos;xtatilgan 94</span>
        </div>
        {[
          [photos.woman, "ModaUZ", "https://modauz.uz", "Faol", "12 Dek 2026", false],
          [photos.perfume, "Nafis Parfum", "https://nafisparfum.uz", "Faol", "10 Dek 2026", false],
          [photos.coffee, "CoffeeLab (demo)", "coffee.demo.sstudio.uz", "Demo", "20 Noy 2026", true],
          [photos.doctor, "ArtDent", "https://artdent.uz", "Faol", "08 Dek 2026", false],
        ].map(([img, name, url, badge, date, demo]) => (
          <div key={String(name)} className="relative rounded-2xl bg-white p-2 shadow-sm">
            <div className="flex gap-2">
              <img src={String(img)} alt="" className="size-14 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between"><span className="text-[13px] font-semibold">{name}</span><span className={cn("rounded-full px-1.5 text-[10px] font-semibold", badge === "Demo" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-600")}>{badge}</span></div>
                <div className="truncate text-[11px] text-primary">{url}</div>
                <div className="text-[10px] text-emerald-600">SSL: Faol</div>
                <div className="text-[10px] text-muted">Yaratilgan: {date}</div>
              </div>
            </div>
            {demo ? <div className="mt-1 rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700">14 kundan eski demo</div> : null}
            {name === "ArtDent" ? (
              <div className="absolute inset-y-2 right-2 flex items-center gap-1">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-[10px] font-semibold text-white"><ExternalLink className="size-3.5" />Ochish</span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-danger text-[10px] font-semibold text-white"><Pause className="size-3.5" />To&apos;xtatish</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </IPhone>,
    <IPhone key="y2" tab="yana">
      <SuperHead title="Tizim holati" sub="Platforma xizmatlari va holati" action={<span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[11px]"><RefreshCw className="size-3" /> Yangilash</span>} />
      <div className="space-y-1.5 px-3 pb-16 pt-3">
        {services.map(([name, sub, state, tone, Icon]) => (
          <div key={name} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 shadow-sm">
            <span className="grid size-8 place-items-center rounded-lg bg-slate-50 text-slate-600"><Icon className="size-4" /></span>
            <div className="min-w-0 flex-1"><div className="text-[12px] font-semibold">{name}</div><div className="truncate text-[10px] text-muted">{sub}</div></div>
            <span className={cn("inline-flex items-center gap-1 text-[11px] font-semibold", tone)}>{state === "Xato" ? <X className="size-3" /> : state === "Diqqat" ? <AlertTriangle className="size-3" /> : <Check className="size-3" />} {state}</span>
          </div>
        ))}
        <div className="pt-1 text-[12px] font-semibold">Oxirgi xatolar <span className="float-right text-[11px] font-medium text-primary">Barchasini ko&apos;rish</span></div>
        <div className="rounded-xl bg-red-50 p-2 text-[11px] text-red-700"><b>To&apos;lov tizimi (Uzum):</b> Timeout xatosi · Bugun, 14:05 · 5 ta mijoz</div>
        <div className="rounded-xl bg-amber-50 p-2 text-[11px] text-amber-800"><b>Ovoz xizmati:</b> Javob sekin (8–12 s) · Bugun, 11:27 · 2 ta mijoz</div>
      </div>
    </IPhone>,
    <IPhone key="y3" tab="yana">
      <SuperHead title="Leadlar" sub="Sotuv jarayonidagi potensial mijozlar" action={<span className="inline-flex h-8 items-center gap-1 rounded-xl bg-primary px-2 text-[11px] font-semibold"><Plus className="size-3.5" /> Lead qo&apos;shish</span>} />
      <div className="space-y-2 px-3 pb-16 pt-3">
        <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
          {[["Yangi", "42", true], ["Aloqada", "28", false], ["Demo", "17", false], ["Taklif", "9", false], ["Yopilgan", "24", false]].map(([label, count, on]) => (
            <span key={String(label)} className={cn("rounded-full px-2.5 py-1", on ? "bg-primary text-white" : "bg-white ring-1 ring-line")}>{label} {count}</span>
          ))}
        </div>
        <label className="flex h-9 items-center gap-2 rounded-xl bg-white px-3 text-[12px] text-muted ring-1 ring-line"><Search className="size-3.5" /> Lead nomi, telefon yoki soha...</label>
        {([
          ["Toshkent Dental", "Stomatologiya klinikasi", "A", "82 ball", "CRM, onlayn yozuv, to'lovlar", Stethoscope],
          ["EcoMarket", "Do'kon (retail)", "B", "68 ball", "E-commerce sayt, to'lov integratsiyasi", Leaf],
          ["BeautyPro", "Go'zallik saloni", "A", "78 ball", "Onlayn yozuv, mijozlar bazasi", Sparkles],
        ] as [string, string, string, string, string, typeof Stethoscope][]).map(([name, niche, grade, score, note, Icon]) => (
          <div key={String(name)} className="rounded-2xl bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-full bg-primary-soft text-primary"><Icon className="size-4" /></span>
              <div className="flex-1"><div className="text-[13px] font-semibold">{name}</div><div className="text-[11px] text-muted">{niche}</div></div>
              <span className="text-[11px] font-semibold text-primary">{grade} · {score}</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px]">
              <span className="text-muted">{note}</span>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">Bugun follow-up</span>
            </div>
          </div>
        ))}
        <button className="flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-primary text-[13px] font-semibold text-white"><ExternalLink className="size-4" /> Demo havolasini ochish</button>
      </div>
    </IPhone>,
  ];
}
