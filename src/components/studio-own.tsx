"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Banknote, BarChart3, Check, CircleCheck, Copy, ExternalLink, Globe, Link2, Pencil, Rocket, Settings, ShoppingCart, User, Users, Wallet, type LucideIcon } from "lucide-react";
import { TelegramIcon } from "./icons";
import { ClassicFrame } from "./studio-canvas";
import { useApp } from "@/lib/data/store";
import type { Order } from "@/lib/data/types";
import { som } from "@/lib/format";
import { buyersOf, dayOf, timeOf, useSite, useWords } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { cn } from "@/lib/cn";

/** Screens of a real owner: only their own data, and a plain word where a service is not connected yet. */

const card = "rounded-[16px] border border-line/70 bg-white shadow-[0_3px_14px_rgba(20,50,120,.05)]";
const input = "h-[44px] w-full rounded-[11px] border border-[#cfd9ea] bg-white px-4 text-[15px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const main = "inline-flex h-[44px] items-center justify-center gap-2.5 rounded-[11px] bg-primary px-6 text-[15px] font-semibold text-white disabled:opacity-50";
const side = "inline-flex h-[44px] items-center justify-center gap-2.5 rounded-[11px] border border-[#cfd9ea] bg-white px-5 text-[15px] font-semibold text-ink hover:bg-slate-50";

function Frame({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children: React.ReactNode }) {
  return (
    <ClassicFrame help>
      <div className="panel-scroll h-full overflow-auto p-4 text-ink lg:p-6">
        <div className="mx-auto max-w-[980px]">
          <div className="flex items-center gap-4">
            <span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-white text-primary shadow-sm"><Icon className="size-6" strokeWidth={1.8} /></span>
            <div><h1 className="text-[25px] font-bold leading-tight tracking-[-0.03em]">{title}</h1><p className="text-[15px] text-body">{text}</p></div>
          </div>
          <div className="mt-5 space-y-4">{children}</div>
        </div>
      </div>
    </ClassicFrame>
  );
}

function Line({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-[14.5px] font-semibold">{label}</span>{children}{error ? <span role="alert" className="mt-1 block text-[13.5px] font-medium text-danger">{error}</span> : null}</label>;
}

/* ---------------------------------------------------------- settings */

export function OwnSettings() {
  const { sections, patchSection, renameSite, toast } = useApp();
  const site = useSite();
  const [form, setForm] = useState({ name: site.name, phone: site.phone, telegram: site.telegram, instagram: site.instagram, address: site.address, hours: site.hours });
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: event.target.value });
  const save = () => {
    if (!form.name.trim()) { toast("error", "Biznes nomini yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Raqamni to'liq yozing: +998 90 123 45 67"); return; }
    setError("");
    const name = form.name.trim();
    for (const section of sections) {
      if (section.type === "header") patchSection(section.id, { logoText: name, phone: form.phone });
      if (section.type === "contact") patchSection(section.id, { phone: form.phone, telegram: form.telegram, instagram: form.instagram, address: form.address, hours: form.hours });
      if (section.type === "footer") {
        // Pastki qismdagi eski telefon va manzil ham almashadi.
        let columns = String(section.data.columns ?? "");
        try {
          columns = JSON.stringify((JSON.parse(columns) as { title: string; links: { label: string; href: string }[] }[]).map((column) => ({
            ...column,
            links: column.links.map((link) => (link.href.startsWith("tel:") ? { label: form.phone, href: `tel:${cleanPhone(form.phone)}` } : link.href === "/manzil" ? { ...link, label: form.address } : link)),
          })));
        } catch { /* ustunlar hali o'zgartirilmagan */ }
        patchSection(section.id, { columns, copyright: String(section.data.copyright ?? "").replace(site.name, name) });
      }
    }
    renameSite(name);
    toast("success", "Saqlandi. Hammaga ko'rinishi uchun saytni qayta chop eting.");
  };
  return (
    <Frame icon={Settings} title="Sayt sozlamalari" text="Bu ma'lumotlar saytning tepasi, aloqa bo'limi va pastki qismida chiqadi.">
      <section className={cn(card, "grid gap-4 p-5 sm:grid-cols-2")}>
        <Line label="Biznes nomi"><input className={input} value={form.name} onChange={set("name")} /></Line>
        <Line label="Telefon raqam" error={error}><input className={input} {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} /></Line>
        <Line label="Telegram"><input className={input} value={form.telegram} onChange={set("telegram")} placeholder="@nomingiz" /></Line>
        <Line label="Instagram"><input className={input} value={form.instagram} onChange={set("instagram")} placeholder="@nomingiz" /></Line>
        <Line label="Manzil"><input className={input} value={form.address} onChange={set("address")} /></Line>
        <Line label="Ish vaqti"><input className={input} value={form.hours} onChange={set("hours")} placeholder="Dush–Shan, 09:00 – 20:00" /></Line>
        <div className="sm:col-span-2"><button type="button" onClick={save} className={main}><Check className="size-5" /> Saqlash</button></div>
      </section>
      <section className={cn(card, "flex flex-wrap items-center gap-4 p-5")}>
        <Globe className="size-6 text-primary" />
        <div className="min-w-0 flex-1"><div className="text-[15px] font-semibold">Sayt manzili</div><div className="truncate text-[15px] text-body">{site.link}</div></div>
        <Link href="/studio/domen" className={side}>O&apos;z domenim bor</Link>
      </section>
    </Frame>
  );
}

/* ------------------------------------------------------------- pages */

/* ------------------------------------------------------------ domain */

export function OwnDomain() {
  const { toast } = useApp();
  const site = useSite();
  return (
    <Frame icon={Globe} title="Sayt manzili va domen" text="Saytingiz hozir bepul manzilda ishlaydi.">
      <section className={cn(card, "flex flex-wrap items-center gap-4 p-5")}>
        <Link2 className="size-6 text-primary" /><span className="min-w-0 flex-1 truncate text-[17px] font-semibold">{site.link}</span>
        <button type="button" onClick={() => { void navigator.clipboard.writeText(`https://${site.link}`); toast("success", "Manzil nusxalandi"); }} className={side}><Copy className="size-[18px]" /> Nusxa olish</button>
      </section>
      <section className={cn(card, "p-5 text-[15px] leading-relaxed text-body")}><b className="block text-[16px] text-ink">O&apos;z domeningizni ulash</b>Domenni avtomatik ulash hali yoqilmagan. Domeningiz bo&apos;lsa, uni Sayt Studio jamoasi qo&apos;lda ulab beradi.</section>
    </Frame>
  );
}

/* --------------------------------------------------------- analytics */

const live = (orders: Order[]) => orders.filter((order) => order.status !== "bekor");
const sumOf = (orders: Order[]) => orders.reduce((sum, order) => sum + order.total, 0);

export function OwnAnalytics() {
  const words = useWords();
  const { orders } = useApp();
  const [days, setDays] = useState(30);
  const [now] = useState(() => Date.now());
  const list = live(orders).filter((order) => order.at && now - Date.parse(order.at) < days * 86_400_000);
  const paid = list.filter((order) => order.total > 0);
  const goods = new Map<string, number>();
  list.forEach((order) => order.items.forEach((item) => { if (item.price) goods.set(item.name, (goods.get(item.name) ?? 0) + item.qty); }));
  const best = [...goods].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const cards: [string, string, LucideIcon][] = [
    [words.list, String(list.length), ShoppingCart],
    ["Tushum", som(sumOf(list)), Banknote],
    ["O'rtacha chek", paid.length ? som(Math.round(sumOf(paid) / paid.length)) : "—", Wallet],
    [words.people, String(buyersOf(list).length), Users],
  ];
  return (
    <Frame icon={BarChart3} title="Statistika" text="Faqat saytingizdan kelgan ma'lumotlar hisoblanadi.">
      <div className="flex w-fit gap-1 rounded-[11px] border border-line bg-white p-1 text-[14px] font-semibold">{[7, 30, 90].map((value) => <button key={value} type="button" onClick={() => setDays(value)} className={cn("h-9 rounded-[8px] px-4", days === value ? "bg-primary text-white" : "hover:bg-slate-50")}>{value === 90 ? "3 oy" : `${value} kun`}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, Icon]) => <section key={label} className={cn(card, "p-5")}><div className="flex items-center gap-2.5 text-[14.5px] text-body"><Icon className="size-5 text-primary" /> {label}</div><div className="mt-2 whitespace-nowrap text-[22px] font-bold tracking-[-0.03em]">{value}</div></section>)}
      </div>
      <section className={cn(card, "p-5")}>
        <h2 className="text-[17px] font-bold">Ko&apos;p tanlangan {words.goods.toLowerCase()}</h2>
        {best.length ? best.map(([name, count]) => <div key={name} className="mt-3 flex items-center gap-4 text-[15px]"><span className="w-[38%] truncate">{name}</span><span className="h-2.5 flex-1 rounded-full bg-[#e8effc]"><span className="block h-full rounded-full bg-primary" style={{ width: `${(count / best[0][1]) * 100}%` }} /></span><b className="w-14 text-right">{count} ta</b></div>) : <p className="mt-2 text-[15px] text-body">{words.empty}</p>}
      </section>
    </Frame>
  );
}

/* ---------------------------------------------------------- overview */

export function OwnOverview() {
  const words = useWords();
  const { orders, products, published, online } = useApp();
  const site = useSite();
  const today = live(orders).filter((order) => order.at && dayOf(new Date(order.at)) === dayOf(new Date()));
  const cards: [string, string][] = [[`Bugungi ${words.list.toLowerCase()}`, String(today.length)], [`Jami ${words.list.toLowerCase()}`, String(orders.length)], ["Tushum", som(sumOf(live(orders)))], [words.people, String(buyersOf(orders).length)]];
  const steps: [string, string, boolean, string][] = [
    ["Saytni chop eting", "Manzil tanlang va tugmani bosing.", published, "/studio/chop-etish"],
    [words.service ? "O'z xizmatlaringizni kiriting" : "O'z mahsulotlaringizni kiriting", "Shablondagi namuna nom va narxlarni o'zingiznikiga almashtiring.", products.some((product) => product.id.startsWith("p-")), "/studio/mahsulotlar"],
    ["Telefon va manzilni tekshiring", `${site.phone}, ${site.address}`, Boolean(cleanPhone(site.phone) && site.address), "/studio/sozlamalar"],
  ];
  return (
    <div className="px-4 pb-8 pt-5 text-ink md:px-[26px]">
      <div className="flex flex-wrap items-center gap-4">
        {site.image ? <img src={site.image} alt="" className="h-[72px] w-[112px] rounded-[13px] object-cover" /> : null}
        <div className="min-w-0 flex-1">
          <h1 className="text-[27px] font-extrabold leading-tight">{site.name}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-[15px]"><span className="truncate text-body">{site.link}</span>{published ? <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#e2f8ea] px-2.5 py-1 text-[13.5px] font-medium text-[#0c8a41]"><CircleCheck className="size-4" /> {online ? "Hammaga ochiq" : "Chop etilgan"}</span> : <span className="rounded-lg bg-[#fff1d6] px-2.5 py-1 text-[13.5px] font-medium text-[#8a5200]">Qoralama</span>}</div>
        </div>
        <Link href={`/s/${site.slug}`} className={side}><ExternalLink className="size-[18px]" /> Saytni ochish</Link>
        <Link href="/studio" className={main}><Pencil className="size-[18px]" /> Tahrirlash</Link>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label, value]) => <section key={label} className={cn(card, "p-5")}><div className="text-[14.5px] text-body">{label}</div><div className="mt-1.5 text-[24px] font-bold tracking-[-0.03em]">{value}</div></section>)}</div>
      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <section className={cn(card, "p-5")}>
          <div className="flex items-center"><h2 className="flex-1 text-[18px] font-bold">Oxirgi {words.list.toLowerCase()}</h2><Link href="/kabinet/buyurtmalar" className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-primary">Barchasi <ArrowRight className="size-4" /></Link></div>
          {orders.length ? orders.slice(0, 6).map((order) => <div key={order.id} className="mt-3 flex items-center gap-4 border-t border-line/70 pt-3 text-[15px]"><b>№{order.number}</b><span className="min-w-0 flex-1 truncate">{order.customer}</span><span className="text-[14px] text-body max-sm:hidden">{timeOf(order)}</span><b className="whitespace-nowrap">{som(order.total)}</b></div>) : <p className="mt-3 text-[15px] text-body">{words.empty}</p>}
        </section>
        <section className={cn(card, "p-5")}>
          <h2 className="flex items-center gap-2.5 text-[18px] font-bold"><Rocket className="size-5 text-primary" /> Keyingi ishlar</h2>
          {steps.map(([title, text, done, href]) => <Link key={title} href={href} className="mt-3 flex items-start gap-3 rounded-[12px] border border-line/70 p-3 hover:bg-slate-50"><span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", done ? "bg-[#12b757] text-white" : "border-2 border-slate-300")}>{done ? <Check className="size-4" strokeWidth={3} /> : null}</span><span><b className="block text-[15px] font-semibold">{title}</b><span className="text-[14px] leading-snug text-body">{text}</span></span></Link>)}
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------------- telegram, plan, account */

export function OwnTelegram() {
  return (
    <div className="p-4 text-ink md:p-[26px]">
      <h1 className="text-[30px] font-extrabold">Telegram xabarnoma</h1>
      <section className={cn(card, "mt-5 max-w-[680px] p-6")}>
        <span className="grid size-[54px] place-items-center rounded-[14px] bg-[#1f9be6] text-white"><TelegramIcon className="size-8" /></span>
        <h2 className="mt-4 text-[20px] font-bold">Bot hali ulanmagan</h2>
        <p className="mt-1.5 text-[16px] leading-relaxed text-body">Bot ulangach, yangi buyurtma haqida Telegramga xabar keladi. Hozircha buyurtmalarni shu kabinetdagi «Buyurtmalar» bo&apos;limida ko&apos;rasiz.</p>
        <Link href="/kabinet/buyurtmalar" className={cn(main, "mt-5")}><ShoppingCart className="size-[18px]" /> Buyurtmalarni ochish</Link>
      </section>
    </div>
  );
}

export function OwnBilling() {
  const { products } = useApp();
  return (
    <Frame icon={Wallet} title="Tarif" text="Hozir sinov davri: hech qanday to'lov olinmaydi.">
      <section className={cn(card, "p-6")}>
        <div className="text-[14.5px] text-body">Joriy tarif</div><div className="text-[27px] font-bold tracking-[-0.03em]">Sinov, bepul</div>
        <p className="mt-2 text-[15.5px] leading-relaxed text-body">Saytingizda {products.length} ta mahsulot bor. To&apos;lov tizimi hali ulanmagan, shuning uchun karta ham so&apos;ralmaydi.</p>
        <Link href="/narxlar" className={cn(side, "mt-5")}>Tariflarni ko&apos;rish</Link>
      </section>
    </Frame>
  );
}

export function OwnAccount() {
  const { account, patchAccount, toast } = useApp();
  const [form, setForm] = useState({ name: account.name, phone: account.phone, email: account.email });
  const [error, setError] = useState("");
  const save = () => {
    if (!form.name.trim()) { toast("error", "Ismingizni yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Raqamni to'liq yozing: +998 90 123 45 67"); return; }
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) { toast("error", "Email manzilini to'g'ri yozing"); return; }
    patchAccount({ name: form.name.trim(), phone: form.phone, email: form.email });
    toast("success", "Profil saqlandi");
  };
  return (
    <Frame icon={User} title="Akkaunt" text="Bu ma'lumotlar faqat sizga ko'rinadi, saytda chiqmaydi.">
      <section className={cn(card, "grid gap-4 p-5 sm:grid-cols-2")}>
        <Line label="Ism"><input className={input} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Line>
        <Line label="Telefon raqam" error={error}><input className={input} {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} /></Line>
        <Line label="Email (ixtiyoriy)"><input type="email" className={input} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></Line>
        <div className="sm:col-span-2"><button type="button" onClick={save} className={main}><Check className="size-5" /> Saqlash</button></div>
      </section>
      <p className="text-[15px] leading-relaxed text-body">Login va parol hali yo&apos;q: sayt shu brauzerda saqlanadi. Brauzer ma&apos;lumotlarini tozalasangiz, tahrirlash huquqi yo&apos;qoladi.</p>
    </Frame>
  );
}

/** One place that decides between the owner's screen and the sample one. */
export function Mine({ own, sample }: { own: React.ReactNode; sample: React.ReactNode }) {
  return useApp().own ? own : sample;
}
