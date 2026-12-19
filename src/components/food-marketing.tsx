"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3, CalendarDays, TrendingUp, Check, ChevronDown, ChevronRight, CircleUser, Coins, Copy, Globe, Info, LayoutGrid, Link2, Megaphone, MessageSquareText, Pencil, Percent, Plus, RotateCcw, Send, Share2, ShoppingCart, Tag, Target, Trash2, Truck, Users, Wallet, X, Zap, type LucideIcon } from "lucide-react";
import { InstagramIcon } from "./brand-icons";
import { TelegramIcon } from "./icons";
import { AreaChart, Donut, StackedBars } from "./charts";
import { Card, Change, FoodHead, Title, paid, useAccent } from "./food-admin";
import { Field, Page, Tabs, Tiles, Toggle, box, digits, plainButton, redButton, spaced, useTouch } from "./food-kit";
import { isoDay } from "./food-money";
import { short, ticksOf } from "./food-stats";
import { useApp } from "@/lib/data/store";
import { useShopId } from "@/lib/sample-mode";
import { cleanCode, codeOf } from "@/lib/checkout";
import { guestStore, moneyStore, planStore, type Post } from "@/lib/device";
import { buyersOf, useSite } from "@/lib/own";
import { cleanPhone } from "@/lib/phone";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Order, Promo } from "@/lib/data/types";

const TABS = [["Umumiy ko'rinish", LayoutGrid], ["Promokodlar", Tag], ["Kontent rejasi", CalendarDays], ["Ijtimoiy tarmoqlar", Share2], ["Mijozlar bilan aloqa", MessageSquareText]] as const;
type Tab = (typeof TABS)[number][0];
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const dayText = (iso: string) => { const [, month, day] = iso.split("-").map(Number); return `${day}-${MONTHS[month - 1]}`; };
/** "2026-12-18" ↔ "18.12.2026" */
const flip = (text: string, from: string, to: string) => text.split(from).reverse().join(to);
const gives = (promo: Promo) => (promo.type === "yetkazish" ? "Bepul yetkazish" : promo.type === "foiz" ? `−${promo.value}%` : `−${som(promo.value)}`);
const KINDS: [Promo["type"], string, LucideIcon][] = [["foiz", "Foiz", Percent], ["summa", "Summa", Wallet], ["yetkazish", "Bepul yetkazish", Truck]];

function Sheet({ title, onClose, onSubmit, error, action, children }: { title: string; onClose: () => void; onSubmit: () => void; error: string; action: string; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 grid items-center overflow-y-auto bg-[#1a0d0a]/60 p-3" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={(event) => { if (event.key === "Escape") onClose(); }}>
      <form role="dialog" aria-modal="true" aria-label={title} noValidate onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className="mx-auto w-full max-w-[540px] space-y-4 rounded-[22px] bg-white p-5 sm:p-6">
        <div className="flex items-center"><h2 className="flex-1 text-[22px] font-extrabold tracking-[-0.03em] text-ink">{title}</h2><button type="button" aria-label="Yopish" onClick={onClose} className="grid size-10 place-items-center rounded-full bg-slate-100"><X className="size-5" /></button></div>
        {children}
        {error ? <p role="alert" className="rounded-[12px] bg-[#ffe1dc] px-4 py-2.5 text-[14.5px] font-semibold text-[#a81d0b]">{error}</p> : null}
        <button type="submit" className={cn(redButton, "h-[52px] w-full text-[16px]")}><Check className="size-5" /> {action}</button>
      </form>
    </div>
  );
}

function PromoForm({ start, taken, onClose, onSave }: { start: Promo; taken: (code: string, id: string) => boolean; onClose: () => void; onSave: (promo: Promo) => void }) {
  const [draft, setDraft] = useState(start);
  const [error, setError] = useState("");
  const patch = (next: Partial<Promo>) => { setDraft({ ...draft, ...next }); setError(""); };
  const submit = () => {
    if (draft.code.length < 3) { setError("Kod kamida 3 ta harf yoki raqam bo'lsin"); return; }
    if (taken(draft.code, draft.id)) { setError("Bunday promokod bor"); return; }
    if (draft.type !== "yetkazish" && !draft.value) { setError("Chegirma miqdorini yozing"); return; }
    if (draft.type === "foiz" && draft.value > 100) { setError("Foiz 100 dan oshmasin"); return; }
    if (!draft.from || !draft.to || flip(draft.from, ".", "") > flip(draft.to, ".", "")) { setError("Muddatni to'g'ri tanlang"); return; }
    onSave(draft);
  };
  const number = (label: string, key: "value" | "minOrder" | "limit", unit: string, hint?: string) => <Field label={label} hint={hint}><span className={cn(box, "flex h-[46px] items-center gap-2")}><input name={`promo-${key}`} inputMode="numeric" placeholder="0" value={spaced(draft[key])} onChange={(event) => patch({ [key]: digits(event.target.value) })} className="w-full min-w-0 bg-transparent font-semibold outline-none" /><span className="text-[14px] text-muted">{unit}</span></span></Field>;
  return (
    <Sheet title={start.id ? "Promokodni tahrirlash" : "Yangi promokod"} action="Saqlash" error={error} onClose={onClose} onSubmit={submit}>
      <Field label="Promokod" must><input autoFocus name="promo-kod" placeholder="Masalan: BURGER10" value={draft.code} onChange={(event) => patch({ code: cleanCode(event.target.value) })} className={cn(box, "h-[50px] text-[18px] font-bold tracking-[.04em]")} /></Field>
      <div role="group" aria-label="Chegirma turi" className="grid grid-cols-3 gap-2">{KINDS.map(([id, label, Icon]) => <button key={id} type="button" aria-pressed={draft.type === id} onClick={() => patch({ type: id, value: 0 })} className={cn("flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border px-2 text-[14px] font-semibold", draft.type === id ? "border-[color:var(--food)] bg-[#fff0ed] text-[color:var(--food)]" : "border-line text-ink")}><Icon className="size-[18px] shrink-0" /> {label}</button>)}</div>
      <div className="grid grid-cols-2 gap-4">
        {draft.type === "yetkazish" ? null : number("Chegirma", "value", draft.type === "foiz" ? "%" : "so'm")}
        {number("Eng kam buyurtma", "minOrder", "so'm")}
        {number("Necha marta ishlaydi", "limit", "marta", "(0 — cheksiz)")}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Boshlanishi"><input type="date" name="promo-dan" value={flip(draft.from, ".", "-")} onChange={(event) => patch({ from: flip(event.target.value, "-", ".") })} className={cn(box, "h-[46px]")} /></Field>
        <Field label="Tugashi"><input type="date" name="promo-gacha" value={flip(draft.to, ".", "-")} onChange={(event) => patch({ to: flip(event.target.value, "-", ".") })} className={cn(box, "h-[46px]")} /></Field>
      </div>
      <Toggle on={draft.newOnly} set={(newOnly) => patch({ newOnly })} title="Faqat birinchi buyurtma uchun" text="Mijoz telefon raqami bo'yicha tekshiriladi" />
    </Sheet>
  );
}

function PostForm({ onClose, onSave }: { onClose: () => void; onSave: (post: Omit<Post, "id" | "done">) => void }) {
  const [draft, setDraft] = useState(() => ({ date: isoDay(new Date()), title: "", kind: "Reels" as Post["kind"], place: "Instagram" as Post["place"] }));
  const [error, setError] = useState("");
  const pick = <T extends string>(label: string, items: readonly T[], value: T, set: (next: T) => void) => <div><span className="mb-1.5 block text-[14.5px] font-semibold text-ink">{label}</span><div className="flex gap-2">{items.map((item) => <button key={item} type="button" aria-pressed={item === value} onClick={() => set(item)} className={cn("h-[44px] flex-1 rounded-[12px] border text-[14.5px] font-semibold", item === value ? "border-[color:var(--food)] bg-[#fff0ed] text-[color:var(--food)]" : "border-line text-ink")}>{item}</button>)}</div></div>;
  return (
    <Sheet title="Kontent rejasiga qo'shish" action="Rejaga qo'shish" error={error} onClose={onClose} onSubmit={() => { if (!draft.title.trim()) { setError("Nima haqida ekanini yozing"); return; } onSave({ ...draft, title: draft.title.trim() }); }}>
      <Field label="Nima haqida" must><input autoFocus name="reja-nomi" maxLength={120} placeholder="Masalan: yangi burger haqida video" value={draft.title} onChange={(event) => { setDraft({ ...draft, title: event.target.value }); setError(""); }} className={cn(box, "h-[48px]")} /></Field>
      <Field label="Sana"><input type="date" name="reja-sana" value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value || draft.date })} className={cn(box, "h-[46px]")} /></Field>
      {pick("Turi", ["Reels", "Post", "Story"] as const, draft.kind, (kind) => setDraft({ ...draft, kind }))}
      {pick("Qayerga", ["Instagram", "Telegram"] as const, draft.place, (place) => setDraft({ ...draft, place }))}
    </Sheet>
  );
}

/** Promo codes, the posts plan and talking to guests. Every figure comes from this site's orders. */
export function FoodMarketing() {
  const { orders, products, promos, upsertPromo, removePromo, newId, toast, sections, patchSection, published } = useApp();
  const activeSiteId = useShopId();
  const site = useSite();
  const accent = useAccent();
  const touch = useTouch();
  const guests = guestStore.use()[activeSiteId] ?? [];
  const posts = [...(planStore.use()[activeSiteId] ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  const costs = moneyStore.use()[activeSiteId]?.costs ?? [];
  const [tab, setTab] = useState<Tab>("Umumiy ko'rinish");
  const [promo, setPromo] = useState<Promo | null>(null);
  const [post, setPost] = useState(false);
  const [ask, setAsk] = useState("");
  const [social, setSocial] = useState({ instagram: site.instagram, telegram: site.telegram });
  const [text, setText] = useState("");
  const [days, setDays] = useState(30);
  const [onlyNews, setOnlyNews] = useState(true);
  const [view, setView] = useState("");
  const [measure, setMeasure] = useState<"count" | "value">("count");

  const today = isoDay(new Date());
  const since = new Date();
  since.setDate(since.getDate() - days + 1);
  const from = isoDay(since);
  const dayOf = (order: Order) => (order.at ? isoDay(new Date(order.at)) : "");
  const real = orders.filter((order) => order.status !== "bekor");
  const coded = real.filter((order) => codeOf(order) && dayOf(order) >= from);
  const income = coded.reduce((sum, order) => sum + paid(order), 0);
  const buyers = buyersOf(real);
  const first = (phone: string) => real.filter((order) => order.phone === phone).map(dayOf).sort()[0] ?? "";
  const fresh = buyers.filter((buyer) => first(buyer.phone) >= from).length;
  const spent = costs.filter((cost) => cost.kind === "reklama" && cost.date >= from).reduce((sum, cost) => sum + cost.sum, 0);
  const usedOf = (code: string) => real.filter((order) => codeOf(order) === code).length;
  const working = (one: Promo) => one.active && flip(one.from, ".", "-") <= today && flip(one.to, ".", "-") >= today && (!one.limit || usedOf(one.code) < one.limit);
  const live = promos.filter(working);

  const points = Array.from({ length: days }, (_, index) => { const date = new Date(since); date.setDate(date.getDate() + index); const key = isoDay(date); const list = coded.filter((order) => dayOf(order) === key); return { label: dayText(key), count: list.length, value: list.reduce((sum, order) => sum + paid(order), 0) }; });
  const top = Math.max(...points.map((point) => point.value));
  const peak = points.findIndex((point) => point.value === top);
  const again = buyers.filter((buyer) => buyer.orders > 1).length;
  const quiet = guests.filter((guest) => !buyers.some((buyer) => buyer.phone === guest.phone)).length;
  const crowd = [{ label: "Bir marta olgan", value: buyers.length - again, color: "#3d8bf7" }, { label: "Qayta kelgan", value: again, color: "#b266f7" }, { label: "Hali buyurtmasiz", value: quiet, color: "#f59a23" }];
  const people = buyers.length + quiet;
  const known = guests.filter((guest) => guest.sex);
  const men = known.length ? Math.round((known.filter((guest) => guest.sex === "erkak").length / known.length) * 100) : null;
  // Oldingi shuncha kun bilan solishtirish.
  const past = new Date(since);
  past.setDate(past.getDate() - days);
  const older = isoDay(past);
  const oldCoded = real.filter((order) => codeOf(order) && dayOf(order) >= older && dayOf(order) < from);
  const oldFresh = buyers.filter((buyer) => { const day = first(buyer.phone); return day >= older && day < from; }).length;
  const than = "Oldingi shuncha kunga nisbatan";
  const dishOf = (title: string) => products.find((product) => product.image && title.toLowerCase().includes(product.name.toLowerCase()))?.image;
  const reach = (...statuses: Order["status"][]) => real.filter((order) => statuses.includes(order.status)).length;
  const funnel: [string, number, string][] = [["Buyurtma berildi", orders.length, "linear-gradient(#f5433b,#ee2419)"], ["Qabul qilindi", reach("jarayonda", "tayyor", "yolda", "yakunlangan"), "linear-gradient(#ff9d3f,#fb8216)"], ["Tayyorlandi", reach("tayyor", "yolda", "yakunlangan"), "linear-gradient(#ffd91f,#f5c400)"], ["Mijozga yetdi", reach("yakunlangan"), "linear-gradient(#37cf3b,#12ad1b)"]];

  const add = () => {
    const end = new Date();
    end.setDate(end.getDate() + 30);
    setPromo({ id: "", code: "", type: "foiz", value: 10, used: 0, limit: 100, from: flip(today, "-", "."), to: flip(isoDay(end), "-", "."), active: true, minOrder: 0, newOnly: false });
  };
  const keep = (next: Promo) => { upsertPromo(next.id ? next : { ...next, id: newId("pr") }); touch(); };
  const writePosts = (next: Post[]) => planStore.write({ ...planStore.read(), [activeSiteId]: next });
  const copy = (value: string, done: string) => navigator.clipboard.writeText(value).then(() => toast("success", done), () => toast("info", value));
  const contact = sections.find((section) => section.type === "contact");
  const saveSocial = () => { if (!contact) { toast("error", "Saytda aloqa bo'limi yo'q"); return; } patchSection(contact.id, { instagram: social.instagram.trim(), telegram: social.telegram.trim() }); touch(); toast("success", "Saqlandi, saytning aloqa bo'limida chiqadi"); };

  const nets = [["Instagram", site.instagram, "https://instagram.com/", InstagramIcon, "bg-[linear-gradient(135deg,#f9a825,#e1306c,#7b2ff7)]"], ["Telegram", site.telegram, "https://t.me/", TelegramIcon, "bg-[#1f9be6]"]] as const;
  const nick = (value: string) => value.trim().replace(/^https?:\/\/[^/]+\//, "").replace(/^@/, "").replace(/\/$/, "");
  const promoRow = (one: Promo, full: boolean) => {
    const used = usedOf(one.code);
    const on = working(one);
    const late = flip(one.to, ".", "-") < today;
    return (
      <li key={one.id} data-promo-row={one.code} role={full ? undefined : "button"} tabIndex={full ? undefined : 0} onClick={full ? undefined : () => setView(one.id)} onKeyDown={full ? undefined : (event) => { if (event.key === "Enter") setView(one.id); }} className={cn("flex items-center gap-3", full ? "py-3" : "cursor-pointer py-[11px]", full && "max-md:flex-wrap")}>
        <span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-[#fff0ed] text-[color:var(--food)]">{one.type === "yetkazish" ? <Truck className="size-6" /> : <Percent className="size-6" />}</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2"><b className="truncate text-[15.5px] text-ink">{one.code}</b><span className={cn("rounded-full px-2 py-0.5 text-[12px] font-semibold", on ? "bg-[#dcf6e5] text-[#0b7431]" : "bg-[#eeeff5] text-[#555a70]")}>{on ? "Faol" : late ? "Tugagan" : one.active ? "Kutilmoqda" : "O'chiq"}</span></div>
          <span className={cn("block text-[13.5px] text-muted", !full && "truncate")}>{gives(one)}{one.minOrder ? `, ${som(one.minOrder)} dan` : ""} · {one.to.slice(0, 5)} gacha{one.newOnly ? " · yangi mijozga" : ""}</span>
          {one.limit ? <span className="mt-1.5 flex items-center gap-2.5 text-[12.5px] text-body"><span className="h-[5px] flex-1 overflow-hidden rounded-full bg-[#ececf4]"><span className="block h-full rounded-full" style={{ width: `${Math.min(100, (used / one.limit) * 100)}%`, background: accent }} /></span>{used} / {one.limit}</span> : <span className="text-[12.5px] text-body">{used} marta ishlatildi</span>}
        </div>
        {full ? null : <ChevronRight className="size-5 shrink-0 text-ink" />}
        {full ? (
          <div className="flex items-center gap-1.5">
            <button type="button" aria-label={`${one.code}: batafsil`} onClick={() => setView(one.id)} className="grid size-10 place-items-center rounded-[10px] hover:bg-slate-100"><BarChart3 className="size-[18px]" /></button>
            <button type="button" aria-label={`${one.code}: nusxa olish`} onClick={() => copy(one.code, `${one.code} nusxalandi`)} className="grid size-10 place-items-center rounded-[10px] hover:bg-slate-100"><Copy className="size-[18px]" /></button>
            <button type="button" aria-label={`${one.code}: tahrirlash`} onClick={() => setPromo(one)} className="grid size-10 place-items-center rounded-[10px] hover:bg-slate-100"><Pencil className="size-[18px]" /></button>
            {ask === one.id ? <button type="button" data-promo-remove onClick={() => { removePromo(one.id); touch(); setAsk(""); toast("success", `${one.code} o'chirildi`); }} className="h-10 rounded-[10px] bg-[#d92d20] px-3 text-[13.5px] font-semibold text-white">O&apos;chirilsinmi?</button> : <button type="button" aria-label={`${one.code}: o'chirish`} onClick={() => setAsk(one.id)} className="grid size-10 place-items-center rounded-[10px] text-[#b3261a] hover:bg-[#ffece8]"><Trash2 className="size-[18px]" /></button>}
            <Toggle on={one.active} set={(active) => keep({ ...one, active })} title="" name={`${one.code} yoqilgan`} />
          </div>
        ) : null}
      </li>
    );
  };
  const postRow = (one: Post) => (
    <li key={one.id} className="flex items-center gap-3 py-3">
      <button type="button" aria-pressed={one.done} aria-label={`${one.title}: ${one.done ? "qaytarish" : "joylandi"}`} onClick={() => writePosts(posts.map((item) => (item.id === one.id ? { ...item, done: !one.done } : item)))} className={cn("grid size-[46px] shrink-0 place-items-center rounded-[13px]", one.done ? "bg-[#dcf6e5] text-[#0b7431]" : "bg-[#fff0ed] text-[color:var(--food)]")}>{one.done ? <Check className="size-6" /> : one.place === "Instagram" ? <InstagramIcon className="size-6" /> : <TelegramIcon className="size-6" />}</button>
      <span className="min-w-0 flex-1"><b className={cn("block truncate text-[14.5px]", one.done ? "text-muted line-through" : "text-ink")}>{one.title}</b><span className={cn("text-[13px]", !one.done && one.date < today ? "font-semibold text-[#c4271a]" : "text-muted")}>{dayText(one.date)}{!one.done && one.date < today ? " · kechikdi" : ""}</span></span>
      <span className="rounded-[10px] bg-[#f0edff] px-2.5 py-1 text-[13px] font-semibold text-[#4c2ac9]">{one.kind}</span>
      <button type="button" aria-label={`${one.title}: o'chirish`} onClick={() => writePosts(posts.filter((item) => item.id !== one.id))} className="grid size-9 place-items-center rounded-[10px] text-muted hover:bg-slate-100"><X className="size-4" /></button>
    </li>
  );
  const planRow = (one: Post) => {
    const picture = dishOf(one.title);
    const Net = one.place === "Instagram" ? InstagramIcon : TelegramIcon;
    return (
      <li key={one.id} className="flex items-center gap-3.5 py-[9px]">
        <button type="button" aria-label={`${one.title}: joylandi`} title="Joylandi deb belgilash" onClick={() => writePosts(posts.map((item) => (item.id === one.id ? { ...item, done: true } : item)))} className="relative grid h-[64px] w-[84px] shrink-0 place-items-center overflow-hidden rounded-[11px] bg-[linear-gradient(135deg,#7d0d08,#2a0604)] text-white">{picture ? <img src={picture} alt="" className="absolute inset-0 size-full object-cover" /> : null}<span className="relative grid size-[30px] place-items-center rounded-full bg-black/45"><Net className="size-[17px]" /></span></button>
        <span className="min-w-0 flex-1"><b className="line-clamp-2 text-[15px] font-semibold leading-[1.3] text-ink">{one.title}</b><span className={cn("mt-[3px] flex items-center gap-1.5 text-[14px]", one.date < today ? "font-semibold text-[#c4271a]" : "text-body")}><CalendarDays className="size-4" /> {dayText(one.date)}{one.date < today ? " · kechikdi" : ""}</span></span>
        <span className={cn("rounded-[10px] px-3 py-[5px] text-[14px] font-semibold", one.kind === "Post" ? "bg-[#f1edff] text-[#2f2a63]" : "bg-[#ffe9e8] text-[#e0140c]")}>{one.kind}</span>
      </li>
    );
  };
  const empty = (words: string, button: React.ReactNode) => <div className="grid min-h-[170px] place-items-center text-center text-[14.5px] text-muted"><span>{words}<span className="mt-3 flex justify-center">{button}</span></span></div>;
  const addPromo = <button type="button" data-add-promo onClick={add} className={cn(redButton, "h-[44px] px-4 text-[14.5px]")}><Plus className="size-5" /> Promokod</button>;
  const addPost = <button type="button" data-add-post onClick={() => setPost(true)} className={cn(redButton, "h-[44px] px-4 text-[14.5px]")}><Plus className="size-5" /> Rejaga qo&apos;shish</button>;
  const quick: [string, () => void, LucideIcon][] = [["Promokod yaratish", add, Tag], ["Kontent rejasini tuzish", () => setPost(true), CalendarDays], ["Ijtimoiy tarmoqlarni kiritish", () => setTab("Ijtimoiy tarmoqlar"), Share2], ["Xabar yuborish (mijozlarga)", () => setTab("Mijozlar bilan aloqa"), Send]];
  const everyone = [...guests.map((guest) => ({ name: guest.name, phone: guest.phone, news: guest.news })), ...buyers.filter((buyer) => !guests.some((guest) => guest.phone === buyer.phone)).map((buyer) => ({ name: buyer.name, phone: buyer.phone, news: false }))];
  const receivers = onlyNews ? everyone.filter((one) => one.news) : everyone;
  const letter = text || `Assalomu alaykum, {ism}! ${site.name}da yangi taklif bor.${live[0] ? ` ${live[0].code} promokodi bilan ${gives(live[0])}.` : ""}${published ? ` Menyu: https://${site.link}` : ""}`;

  return (
    <Page red>
      <FoodHead icon={Megaphone} title="Marketing" sub="Reklama, aksiyalar, kontent va mijozlar jalb qilishni bir joyda boshqaring." brief="Reklama, aksiyalar va mijozlar jalb qilish." />
      <Tabs items={TABS} brief={["Umumiy", "Aksiyalar", "Kontent", "Tarmoqlar", "Aloqa"]} value={tab} set={setTab} />
      {tab === "Umumiy ko'rinish" ? (
        <>
          <Tiles className="xl:grid-cols-[minmax(0,328fr)_minmax(0,378fr)_minmax(0,312fr)_minmax(0,306fr)]" items={[
            ["Promokodli buyurtmalar", `${coded.length} ta`, Megaphone, <Change key="a" now={coded.length} before={oldCoded.length} title={than} />],
            ["Promokodli tushum", som(income), Coins, <Change key="b" now={income} before={oldCoded.reduce((sum, order) => sum + paid(order), 0)} title={than} />, "orange"],
            ["Yangi mijozlar", `${fresh} ta`, Users, <Change key="c" now={fresh} before={oldFresh} title={than} />],
            ["ROI (reklama qaytimi)", spent ? `${Math.round((income / spent) * 10) / 10}×` : "—", BarChart3, <span key="d" title={spent ? `Promokodli tushum ÷ reklama xarajati (${som(spent)}, Moliya bo'limidan)` : "Qaytimni ko'rish uchun reklama xarajatini Moliya bo'limida yozing"} className="mr-auto pl-1"><Info className="size-5" /></span>],
          ]} />
          <div className="mt-4 grid grid-cols-2 items-stretch gap-4 max-md:mt-[10px] max-md:gap-[10px] lg:grid-cols-2 xl:grid-cols-[repeat(24,minmax(0,1fr))]">
            <Card className="min-w-0 max-lg:col-span-2 lg:col-span-2 xl:col-span-11">
              <Title icon={Megaphone} text="Marketing samaradorligi" right={<label className="relative flex h-[36px] items-center rounded-[10px] border border-line pl-3.5 pr-9 text-[15px] font-medium text-ink"><select aria-label="Davr" value={days} onChange={(event) => setDays(Number(event.target.value))} className="appearance-none bg-transparent outline-none"><option value={7}>So&apos;nggi 7 kun</option><option value={30}>So&apos;nggi 30 kun</option><option value={90}>So&apos;nggi 90 kun</option></select><ChevronDown className="pointer-events-none absolute right-3 size-4" /></label>} />
              <div className="mb-3 mt-1 flex justify-center gap-5 text-[15px] max-md:mb-0 max-md:justify-start max-md:pl-[40px]"><span className="flex items-center gap-2"><span className="size-3 rounded-full" style={{ background: accent }} />Tushum</span><span className="flex items-center gap-2"><span className="size-3 rounded-full bg-[#ffdcda]" />Buyurtmalar</span></div>
              <AreaChart data={points} ticks={ticksOf(top)} format={short} color={accent} font={13} bars={points.map((point) => point.count)} width={600} height={212} labelEvery={days === 7 ? 1 : days === 30 ? 4 : 15} active={top ? peak : undefined} tip={top ? { title: points[peak].label, text: som(top), lines: [[accent, `Tushum: ${som(top)}`], ["#ffbcb8", `Buyurtma: ${points[peak].count} ta`]] } : undefined} />
              {!top ? <p className="text-center text-[13.5px] text-muted">Hali promokod bilan buyurtma yo&apos;q.</p> : null}
            </Card>
            <Card className="min-w-0 max-md:order-2 max-md:col-span-2 max-md:p-[13px] max-md:[&_h2]:text-[17px] xl:col-span-7">
              <Title icon={Target} text="Faol aksiyalar" right={<button type="button" onClick={() => setTab("Promokodlar")} className="flex items-center gap-1 whitespace-nowrap pt-1 text-[14.5px] font-medium text-ink">Barchasi <ChevronRight className="size-4" /></button>} />
              {live.length ? <ul className="mt-1 divide-y divide-line/60">{live.slice(0, 3).map((one) => promoRow(one, false))}</ul> : empty("Hozir faol aksiya yo'q.", addPromo)}
            </Card>
            <Card className="min-w-0 max-md:order-5 max-md:col-span-2 xl:col-span-6">
              <Title icon={Link2} text="Ijtimoiy tarmoqlar" right={<button type="button" onClick={() => setTab("Ijtimoiy tarmoqlar")} className="pt-1 text-[14.5px] font-medium text-ink">Boshqarish</button>} />
              <ul className="mt-2 divide-y divide-line/60">
                {nets.map(([name, value, base, Icon, tone]) => <li key={name} className="flex items-center gap-3.5 py-[11px]"><span className={cn("grid size-[42px] shrink-0 place-items-center rounded-[11px] text-white", tone)}><Icon className="size-6" /></span><span className="min-w-0 flex-1 leading-[1.3]"><b className="block text-[15.5px] font-semibold text-ink">{name}</b><span className="block truncate text-[14px] text-body">{value ? `@${nick(value)}` : "kiritilmagan"}</span></span>{value ? <a href={base + nick(value)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[14.5px] font-medium text-[#11981b]"><span className="rounded-[10px] bg-[#e3f9e4] px-3 py-1.5">Ochish</span><ChevronRight className="size-[18px] text-ink" /></a> : <button type="button" onClick={() => setTab("Ijtimoiy tarmoqlar")} className="flex items-center gap-2 text-[14.5px] font-medium text-ink"><span className="rounded-[10px] bg-[#f3f1fa] px-4 py-1.5">Ulash</span><ChevronRight className="size-[18px]" /></button>}</li>)}
                <li className="flex items-center gap-3.5 py-[11px]"><span className="grid size-[42px] shrink-0 place-items-center rounded-[11px] bg-[linear-gradient(135deg,#ff7a0a,#f2170b)] text-white"><Globe className="size-6" /></span><span className="min-w-0 flex-1 leading-[1.3]"><b className="block text-[15.5px] font-semibold text-ink">Sayt</b><span className="block truncate text-[14px] text-body">{site.link}</span></span><Link href="/kabinet/sayt" className="flex items-center gap-2 text-[14.5px] font-medium"><span className={cn("rounded-[10px] px-3 py-1.5", published ? "bg-[#e3f9e4] text-[#11981b]" : "bg-[#f3f1fa] text-ink")}>{published ? "Faol" : "Qoralama"}</span><ChevronRight className="size-[18px] text-ink" /></Link></li>
              </ul>
            </Card>
            <Card className="min-w-0 max-md:order-1 max-md:col-span-2 max-md:p-[13px] max-md:[&_h2]:text-[17px] xl:col-span-7">
              <Title icon={CalendarDays} text="Kontent rejasi" right={<button type="button" onClick={() => setTab("Kontent rejasi")} className="flex items-center gap-1 whitespace-nowrap pt-1 text-[14.5px] font-medium text-ink">Barcha<span className="-ml-0.5 max-md:hidden">&nbsp;reja</span> <ChevronRight className="size-4" /></button>} />
              {posts.some((one) => !one.done) ? <ul className="mt-1 divide-y divide-line/60">{posts.filter((one) => !one.done).slice(0, 3).map(planRow)}</ul> : empty("Rejada hali hech narsa yo'q.", addPost)}
            </Card>
            <Card className="min-w-0 max-md:order-3 max-md:col-span-2 max-md:p-[13px] max-md:[&_h2]:text-[17px] xl:col-span-6">
              <Title icon={Users} text="Auditoriya tahlili" />
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 max-md:flex-nowrap max-md:gap-[8px] min-[93.75rem]:flex-nowrap">
                <span className="shrink-0 max-md:[zoom:.85]"><Donut size={146} thickness={25} slices={people ? crowd : [{ label: "Bo'sh", value: 1, color: "#f1e7e2" }]}><span><b className="block text-[23px] font-bold leading-none text-ink">{people}</b><span className="text-[15px] text-ink">mijoz</span></span></Donut></span>
                <ul className="min-w-0 flex-1 space-y-3.5 text-[14px]">{crowd.map((item) => <li key={item.label} className="flex items-center gap-2 whitespace-nowrap"><span className="size-3 shrink-0 rounded-full" style={{ background: item.color }} /><span className="flex-1 tracking-[-0.02em]">{item.label}</span><b className="font-semibold">{people ? Math.round((item.value / people) * 100) : 0}%</b></li>)}</ul>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">{([["Erkaklar", men, "text-[#1f78f2]"], ["Ayollar", men === null ? null : 100 - men, "text-[#f2170b]"]] as const).map(([name, value, tone]) => <div key={name} title="Mijoz kartasida jinsi yozilganlar orasida" className="flex items-center gap-3 rounded-[13px] border border-line/70 px-3.5 py-2 max-md:gap-[7px] max-md:px-[8px]"><CircleUser className={cn("size-[28px]", tone)} /><span className="leading-[1.25]"><span className="block text-[15px] text-ink">{name}</span><b className="text-[21px] font-bold text-ink">{value === null ? "—" : `${value}%`}</b></span></div>)}</div>
            </Card>
            <Card className="min-w-0 max-md:order-4 max-md:col-span-2 max-md:p-[13px] max-md:[&_h2]:text-[17px] xl:col-span-5">
              <Title icon={ShoppingCart} text="Buyurtma voronkasi" />
              <div className="mt-2 space-y-[3px]">{funnel.map(([name, value, color], index) => <div key={name} className="mx-auto grid h-[58px] content-center text-center text-[14.5px] font-medium leading-[1.3] text-white" style={{ background: color, color: index === 2 ? "#3b2a00" : undefined, width: `${100 - index * 15}%`, clipPath: `polygon(0 0,100% 0,${100 - 7.5 / (1 - index * 0.15)}% 100%,${7.5 / (1 - index * 0.15)}% 100%)` }}>{name}<b className="block font-semibold">{value.toLocaleString("ru-RU").replace(/\s/g, " ")}{orders.length && index ? ` (${Math.round((value / orders.length) * 100)}%)` : ""}</b></div>)}</div>
            </Card>
            <Card className="min-w-0 max-md:order-6 max-md:col-span-2 max-md:bg-[linear-gradient(90deg,#fff1ef,#ffe6e5)] xl:col-span-6">
              <Title icon={Zap} text="Tezkor amallar" />
              <div className="mt-2.5 space-y-[11px] max-md:grid max-md:grid-cols-4 max-md:gap-[10px] max-md:space-y-0">{quick.map(([label, run, Icon]) => <button key={label} type="button" onClick={run} className="flex h-[49px] w-full items-center gap-4 rounded-[11px] bg-[linear-gradient(90deg,#ffebea,#fff0ef)] px-4 text-left text-[15.5px] font-medium text-ink hover:bg-[#ffe4de] max-md:h-[82px] max-md:flex-col max-md:justify-center max-md:gap-[6px] max-md:bg-white max-md:bg-none max-md:px-[4px] max-md:text-center max-md:text-[14px] max-md:leading-[1.15]"><Icon className="size-[23px] shrink-0 text-[#f2170b] max-md:size-[26px]" /><span className="min-w-0 flex-1 truncate max-md:hidden">{label}</span><span className="md:hidden">{label.replace(/ (tuzish|\(mijozlarga\))$/, "").replace("Ijtimoiy tarmoqlarni kiritish", "Tarmoqlar").replace("Kontent rejasini", "Kontent rejasi")}</span><ChevronRight className="size-[18px] max-md:hidden" /></button>)}</div>
            </Card>
          </div>
        </>
      ) : null}
      {tab === "Promokodlar" ? (
        <Card className="mt-4">
          <Title icon={Tag} text="Promokodlar" sub="Mijoz kodni savatda yozadi, chegirma o'zi hisoblanadi" right={addPromo} />
          {promos.length ? <ul className="mt-2 divide-y divide-line/60">{promos.map((one) => promoRow(one, true))}</ul> : empty("Hali promokod yo'q. Masalan, yangi mijozga 10% chegirma bering.", addPromo)}
          <p className="mt-3 rounded-[12px] bg-[#f6f6fb] px-4 py-3 text-[14px] text-body">Bitta taomning o&apos;ziga chegirma qo&apos;ymoqchimisiz? Uni <Link href="/kabinet/menyu" className="font-semibold text-[color:var(--food)] underline">menyudagi taom kartasida</Link> belgilang.</p>
        </Card>
      ) : null}
      {tab === "Kontent rejasi" ? <Card className="mt-4"><Title icon={CalendarDays} text="Kontent rejasi" sub="Qachon nima joylashni yozib qo'ying. Postni o'zingiz joylaysiz." right={addPost} />{posts.length ? <ul className="mt-2 divide-y divide-line/60">{posts.map(postRow)}</ul> : empty("Rejada hali hech narsa yo'q.", addPost)}</Card> : null}
      {tab === "Ijtimoiy tarmoqlar" ? (
        <Card className="mt-4 max-w-[640px] space-y-4">
          <Title icon={Share2} text="Ijtimoiy tarmoqlar" sub="Saytning aloqa bo'limida chiqadi" />
          {(["instagram", "telegram"] as const).map((key) => <Field key={key} label={key === "instagram" ? "Instagram" : "Telegram"}><input name={`tarmoq-${key}`} placeholder="@nomingiz" maxLength={80} value={social[key]} onChange={(event) => setSocial({ ...social, [key]: event.target.value })} className={cn(box, "h-[48px]")} /></Field>)}
          <button type="button" data-social onClick={saveSocial} className={cn(redButton, "h-[50px] px-7 text-[16px]")}><Check className="size-5" /> Saqlash</button>
        </Card>
      ) : null}
      {tab === "Mijozlar bilan aloqa" ? (
        <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-[1fr_1.2fr]">
          <Card className="space-y-4">
            <Title icon={MessageSquareText} text="Xabar matni" sub="{ism} o'rniga mijozning ismi qo'yiladi" />
            <textarea name="xabar" aria-label="Xabar matni" maxLength={600} value={letter} onChange={(event) => setText(event.target.value)} className={cn(box, "block h-[170px] resize-none py-3 leading-relaxed")} />
            <button type="button" onClick={() => setText("")} className={cn(plainButton, "h-[44px] px-4 text-[14.5px]")}><RotateCcw className="size-[18px]" /> Tayyor matnga qaytarish</button>
            <p className="rounded-[12px] bg-[#f6f6fb] px-4 py-3 text-[14px] text-body">Xabarlar avtomatik ketmaydi. Har bir mijozga matnni nusxalab, Telegramda o&apos;zingiz yuborasiz.</p>
          </Card>
          <Card>
            <Title icon={Users} text="Kimga" sub={`${receivers.length} ta mijoz`} />
            <div className="mt-3"><Toggle on={onlyNews} set={setOnlyNews} title="Faqat xabar olishga rozi bo'lganlar" text="Rozilik mijoz kartasida belgilanadi" /></div>
            {receivers.length ? <ul className="mt-2 divide-y divide-line/60">{receivers.slice(0, 100).map((one) => <li key={one.phone} className="flex flex-wrap items-center gap-3 py-3"><span className="min-w-[130px] flex-1"><b className="block truncate text-[15px] text-ink">{one.name}</b><span className="text-[13.5px] text-muted">{one.phone}</span></span><button type="button" onClick={() => copy(letter.replaceAll("{ism}", one.name.split(" ")[0]), "Matn nusxalandi")} className={cn(plainButton, "h-[42px] px-3.5 text-[14px]")}><Copy className="size-4" /> Matn</button><a href={`https://t.me/${cleanPhone(one.phone)}`} target="_blank" rel="noreferrer" className="flex h-[42px] items-center gap-2 rounded-[13px] bg-[#1f9be6] px-3.5 text-[14px] font-semibold text-white"><TelegramIcon className="size-4" /> Chat</a></li>)}</ul> : empty(onlyNews ? "Rozilik bergan mijoz hali yo'q." : "Hali mijoz yo'q.", <Link href="/kabinet/mijozlar" className={cn(plainButton, "h-[44px] px-4 text-[14.5px]")}>Mijozlarni ochish</Link>)}
          </Card>
        </div>
      ) : null}
      {(() => {
        const one = promos.find((item) => item.id === view);
        if (!one) return null;
        const mine = real.filter((order) => codeOf(order) === one.code);
        const gain = mine.reduce((sum, order) => sum + paid(order), 0);
        const newcomers = new Set(mine.filter((order) => first(order.phone) === dayOf(order)).map((order) => order.phone)).size;
        const start = flip(one.from, ".", "-");
        const end = flip(one.to, ".", "-");
        const span = Math.max(1, Math.min(60, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86_400_000) + 1));
        const bars = Array.from({ length: span }, (_, index) => { const date = new Date(start); date.setDate(date.getDate() + index); const key = isoDay(date); const list = mine.filter((order) => dayOf(order) === key); return { label: dayText(key), values: [measure === "count" ? list.length : list.reduce((sum, order) => sum + paid(order), 0)] }; });
        const peakBar = Math.max(0, ...bars.map((bar) => bar.values[0]));
        const share = one.limit ? Math.min(100, Math.round((mine.length / one.limit) * 100)) : null;
        const picture = products.find((product) => product.image && !product.image.endsWith(".svg"))?.image;
        const on = working(one);
        const human = (value: string) => { const [y, m, d] = value.split("-").map(Number); return `${d}-${MONTHS[m - 1]}, ${y}`; };
        return (
          <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/45 p-3 max-md:bg-[linear-gradient(#2a0b10_0_40px,#f7f6fc_40px)] max-md:p-0 max-md:pt-[10px]" onClick={(event) => { if (event.target === event.currentTarget) setView(""); }}>
            <section data-campaign={one.code} className="mx-auto max-w-[560px] space-y-[12px] rounded-[20px] bg-[#f7f6fc] p-[16px] max-md:min-h-[calc(100dvh/var(--base-ui)-10px)] max-md:rounded-b-none max-md:rounded-t-[24px]">
              <header className="flex items-start gap-2"><button type="button" aria-label="Orqaga" onClick={() => setView("")} className="-ml-1 grid size-[40px] shrink-0 place-items-center"><ArrowLeft className="size-[26px] text-ink" /></button><span className="min-w-0"><h2 className="truncate text-[27px] font-bold leading-[1.15] tracking-[-0.03em] text-ink">{one.code} aksiyasi</h2><p className="text-[15.5px] text-body">Kampaniya tafsilotlari va natijalari.</p></span></header>
              <div className="flex items-center gap-[14px] rounded-[16px] bg-white p-[12px] shadow-[0_2px_12px_rgba(70,40,90,.06)]">
                {picture ? <img src={picture} alt="" className="size-[92px] shrink-0 rounded-[14px] object-cover" /> : <span className="grid size-[92px] shrink-0 place-items-center rounded-[14px] bg-[#fff0ed] text-[#f2170b]"><Percent className="size-10" /></span>}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2"><b className="min-w-0 flex-1 text-[19px] font-bold leading-[1.2] text-ink">{one.code} aksiyasi</b><span className={cn("rounded-full px-3 py-1 text-[14px] font-semibold", on ? "bg-[#dcf6e5] text-[#0b7431]" : "bg-[#eeeff5] text-[#555a70]")}>{on ? "Faol" : "Faol emas"}</span></div>
                  <p className="mt-[3px] text-[15px] text-body">{gives(one)}{one.minOrder ? `, ${som(one.minOrder)} dan` : ""}{one.newOnly ? " · yangi mijozga" : ""}</p>
                  {share === null ? <p className="mt-2 text-[14px] text-body">{mine.length} marta ishlatildi</p> : <div className="mt-2 flex items-center gap-3"><span className="h-[8px] flex-1 overflow-hidden rounded-full bg-[#ececf4]"><span className="block h-full rounded-full bg-[#f2170b]" style={{ width: `${share}%` }} /></span><b className="text-[16px] text-ink">{share}%</b></div>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-[10px]">
                <div className="flex items-center gap-3 rounded-[16px] bg-white p-[12px] shadow-[0_2px_12px_rgba(70,40,90,.06)]"><CalendarDays className="size-[28px] shrink-0 text-[#f2170b]" /><span className="min-w-0"><b className="block text-[16px] text-ink">Davr</b><span className="text-[14.5px] text-body">{human(start).replace(/, \d+$/, "")} – {human(end)}</span></span></div>
                <div className="flex items-center gap-3 rounded-[16px] bg-white p-[12px] shadow-[0_2px_12px_rgba(70,40,90,.06)]"><Target className="size-[28px] shrink-0 text-[#f2170b]" /><span className="min-w-0"><b className="block text-[16px] text-ink">Maqsad</b><span className="text-[14.5px] text-body">{one.limit ? `${one.limit.toLocaleString("ru-RU").replace(/\s/g, " ")} buyurtma` : "Cheklanmagan"}</span></span></div>
              </div>
              <div className="rounded-[16px] bg-white p-[14px] shadow-[0_2px_12px_rgba(70,40,90,.06)]">
                <Title icon={BarChart3} text="Kampaniya natijalari" />
                <ul className="mt-2 divide-y divide-line/60 text-[16px]">
                  {([[ShoppingCart, "Jami buyurtma", `${mine.length} ta`], [Coins, "Jami tushum", som(gain)], [Users, "Yangi mijozlar", `${newcomers} ta`], [Wallet, "O'rtacha chek", mine.length ? som(Math.round(gain / mine.length / 100) * 100) : "—"]] as [LucideIcon, string, string][]).map(([Icon, label, value]) => <li key={label} className="flex items-center gap-3 py-[9px]"><Icon className="size-[22px] text-[#f2170b]" /><span className="flex-1 text-ink">{label}</span><b className="text-ink">{value}</b></li>)}
                </ul>
              </div>
              <div className="rounded-[16px] bg-white p-[14px] shadow-[0_2px_12px_rgba(70,40,90,.06)]">
                <Title icon={TrendingUp} text="Samaradorlik dinamikasi" />
                <div className="mt-3 grid grid-cols-2 rounded-[12px] bg-[#f4f3f9] p-1">{([["count", "Buyurtmalar"], ["value", "Tushum"]] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={measure === key} onClick={() => setMeasure(key)} className={cn("h-[38px] rounded-[10px] text-[15.5px] font-medium", measure === key ? "bg-[linear-gradient(90deg,#e31a12,#b10808)] text-white" : "text-ink")}>{label}</button>)}</div>
                <div className="mt-3">{peakBar ? <StackedBars data={bars} ticks={measure === "count" ? Array.from({ length: 6 }, (_, index) => index * Math.max(1, Math.ceil(peakBar / 5))) : ticksOf(peakBar)} colors={["#ff5a52"]} format={measure === "count" ? (value) => String(value) : short} width={430} height={220} labelEvery={Math.max(1, Math.ceil(span / 5))} gap={0.3} /> : <p className="grid h-[160px] place-items-center text-center text-[15px] text-muted">Bu kod bilan hali buyurtma yo&apos;q.</p>}</div>
              </div>
              <button type="button" onClick={() => { setView(""); setPromo(one); }} className={cn(redButton, "h-[54px] w-full text-[19px]")}><Pencil className="size-5" /> Kampaniyani tahrirlash</button>
            </section>
          </div>
        );
      })()}
      {promo ? <PromoForm start={promo} taken={(code, id) => promos.some((one) => one.code === code && one.id !== id)} onClose={() => setPromo(null)} onSave={(next) => { keep(next); setPromo(null); toast("success", `${next.code} saqlandi`); }} /> : null}
      {post ? <PostForm onClose={() => setPost(false)} onSave={(next) => { writePosts([...posts, { ...next, id: newId("k"), done: false }]); setPost(false); toast("success", "Rejaga qo'shildi"); }} /> : null}
    </Page>
  );
}
