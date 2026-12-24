"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, Camera, ChevronDown, ChevronRight, CircleHelp, Ellipsis, ExternalLink, Home, Layers, MapPin, Phone, Plus, Search, Settings, ShoppingCart, Trash2, Users, X, type LucideIcon } from "lucide-react";
import { useMenu } from "./food-kit";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import type { Order, OrderStatus, Product } from "@/lib/data/types";
import { money } from "@/lib/format";
import { shrinkImage } from "@/lib/image";
import { useOrderStatus } from "@/lib/online";
import { useWords } from "@/lib/own";
import { PAY } from "@/lib/checkout";

/**
 * The phone panel of clothes, shoes, watches and other shops. The other directions have panels of their own;
 * these four used the computer's tables. One thumb is enough here: named tabs at the bottom, a card per order,
 * its next step on one wide button.
 */

const card = "rounded-[18px] border border-[#e1e9f7] bg-white shadow-[0_3px_14px_rgba(30,70,160,.06)]";
const blue = "inline-flex items-center justify-center gap-2 rounded-[14px] bg-primary font-semibold text-white disabled:opacity-50";
const soft = "inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#d3def2] bg-white font-semibold text-ink";
const box = "w-full rounded-[13px] border border-[#cfdaee] bg-white px-4 text-[16px] text-ink outline-none focus:border-primary";
const TONE: Record<OrderStatus, string> = { yangi: "bg-[#dfeaff] text-[#0a3fd0]", jarayonda: "bg-[#fff0d6] text-[#8a4b00]", tayyor: "bg-[#eee6ff] text-[#5b21b6]", yolda: "bg-[#e3f3ff] text-[#075985]", yakunlangan: "bg-[#def8e7] text-[#0a6b32]", bekor: "bg-[#ffe7e9] text-[#b3142a]" };

const day = (iso?: string) => (iso ? new Date(iso).toDateString() : "");
const today = () => new Date().toDateString();
function when(iso?: string) {
  if (!iso) return "";
  const time = new Date(iso).toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", hour12: false });
  if (day(iso) === today()) return `Bugun, ${time}`;
  const [, month, date] = new Date(iso).toLocaleDateString("sv-SE").split("-");
  return `${date}.${month}, ${time}`;
}
const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

function Title({ text, side }: { text: string; side?: ReactNode }) {
  return <div className="mb-3 flex min-h-[46px] items-center justify-between gap-3"><h1 className="text-[28px] font-extrabold tracking-[-0.035em] text-ink">{text}</h1>{side}</div>;
}
function Empty({ text }: { text: string }) {
  return <p className={cn(card, "px-6 py-12 text-center text-[16px] leading-relaxed text-body")}>{text}</p>;
}
function Find({ value, set, hint }: { value: string; set: (value: string) => void; hint: string }) {
  return <label className="relative mb-3 block"><Search className="pointer-events-none absolute left-4 top-[14px] size-5 text-body" /><input type="search" aria-label={hint} placeholder={hint} value={value} onChange={(event) => set(event.target.value)} className={cn(box, "h-12 pl-12")} /></label>;
}
/** A panel that rises from the bottom of the screen. */
function Sheet({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-end bg-[#0b1634]/45" onClick={close}>
      <section role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") close(); }} className="max-h-[92dvh] w-full overflow-y-auto rounded-t-[24px] bg-white px-4 pb-[calc(20px+env(safe-area-inset-bottom))] pt-3">
        <div className="sticky top-0 z-10 -mx-4 mb-2 flex items-center justify-between bg-white px-4 py-1"><h2 className="text-[21px] font-bold text-ink">{title}</h2><button type="button" autoFocus aria-label="Yopish" onClick={close} className="grid size-11 place-items-center rounded-full bg-[#f0f4fc]"><X className="size-5" /></button></div>
        {children}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------- tabs */

export function PhoneBar() {
  const { slug, sites, activeSiteId, online } = useApp();
  const name = sites.find((site) => site.id === activeSiteId)?.name ?? "Sayt Studio";
  return (
    <header className="sticky top-0 z-30 flex h-[60px] items-center gap-3 border-b border-[#e1e9f7] bg-white px-4 md:hidden">
      <span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-primary text-[18px] font-bold text-white">{name.slice(0, 1).toUpperCase()}</span>
      <b className="min-w-0 flex-1 truncate text-[19px] tracking-[-0.02em] text-ink">{name}</b>
      {online ? <a href={`/s/${slug}`} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-1.5 rounded-[12px] px-2 text-[15.5px] font-semibold text-primary">Saytim<ExternalLink className="size-[18px]" /></a> : null}
    </header>
  );
}

export function PhoneTabs() {
  const path = usePathname();
  const words = useWords();
  const { orders, own } = useApp();
  const [more, setMore] = useState(false);
  const fresh = own ? orders.filter((order) => order.status === "yangi").length : 0;
  const tabs: [string, string, LucideIcon, number][] = [["/kabinet", "Bosh sahifa", Home, 0], ["/kabinet/buyurtmalar", words.list, ShoppingCart, fresh], ["/kabinet/mahsulotlar", words.goods, Boxes, 0], ["/kabinet/mijozlar", words.people, Users, 0]];
  const rest: [string, string, LucideIcon][] = [["/kabinet/analitika", "Statistika", BarChart3], ["/kabinet/tarif", "Tarif", Layers], ["/kabinet/sozlamalar", "Hisobim", Settings], ["/kabinet/yordam", "Yordam", CircleHelp]];
  const is = (href: string) => (href === "/kabinet" ? path === href : path.startsWith(href));
  const tab = "relative flex min-h-[56px] min-w-0 flex-col items-center justify-center gap-1 rounded-[14px] text-[12px] font-semibold tracking-[-0.03em]";
  return (
    <>
      <nav aria-label="Asosiy bo'limlar" className="shop-tabs fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 gap-0.5 border-t border-[#e1e9f7] bg-white px-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 md:hidden">
        {tabs.map(([href, label, Icon, count]) => (
          <Link key={href} href={href} aria-current={is(href) ? "page" : undefined} className={cn(tab, is(href) ? "bg-[#e6efff] text-[#0a3fd0]" : "text-[#41506f]")}>
            <Icon className="size-6" strokeWidth={1.9} /><span className="max-w-full truncate">{label}</span>
            {count ? <span className="absolute left-[calc(50%+5px)] top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#d6112b] px-1 text-[12.5px] font-bold text-white">{count}</span> : null}
          </Link>
        ))}
        <button type="button" aria-expanded={more} onClick={() => setMore(true)} className={cn(tab, rest.some(([href]) => is(href)) ? "bg-[#e6efff] text-[#0a3fd0]" : "text-[#41506f]")}><Ellipsis className="size-6" />Yana</button>
      </nav>
      {more ? (
        <Sheet title="Yana" close={() => setMore(false)}>
          {rest.map(([href, label, Icon]) => <Link key={href} href={href} onClick={() => setMore(false)} className="flex min-h-[58px] items-center gap-4 border-b border-[#e8eef9] text-[18px] font-semibold text-ink last:border-0"><Icon className="size-6 text-primary" strokeWidth={1.8} /><span className="flex-1">{label}</span><ChevronRight className="size-5 text-body" /></Link>)}
        </Sheet>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------- today */

export function PhoneToday() {
  const { orders, style } = useApp();
  const words = useWords();
  const now = orders.filter((order) => day(order.at) === today() && order.status !== "bekor");
  const fresh = orders.filter((order) => order.status === "yangi");
  return (
    <section aria-label="Bugun" className="px-4 pt-5 md:hidden">
      <Title text="Bugun" />
      <div className="grid grid-cols-2 gap-2.5">
        <div className={cn(card, "p-4")}><span className="text-[15px] text-body">{words.list}</span><b className="mt-1 block text-[24px] tabular-nums tracking-[-0.03em] text-ink">{now.length} ta</b></div>
        <div className={cn(card, "p-4")}><span className="text-[15px] text-body">Summa</span><b className="mt-1 block whitespace-nowrap text-[21px] leading-[36px] tabular-nums tracking-[-0.03em] text-ink">{money(now.reduce((sum, order) => sum + order.total, 0), style.currency)}</b></div>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <Link href="/kabinet/buyurtmalar" className={cn(fresh.length ? blue : soft, "h-[52px] px-3 text-[16px]")}>{fresh.length ? `${fresh.length} ta yangi` : words.list}</Link>
        <Link href="/kabinet/mahsulotlar?yangi=1" className={cn(soft, "h-[52px] px-3 text-[16px]")}><Plus className="size-5" />{words.item}</Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- orders */

export function PhoneOrders() {
  const { orders, own, style, products } = useApp();
  const words = useWords();
  const setStatus = useOrderStatus();
  const [tab, setTab] = useState<"" | OrderStatus>("");
  const [text, setText] = useState("");
  const [open, setOpen] = useState("");
  const [stop, setStop] = useState<Order | null>(null);
  const list = own ? orders : [];
  const count = (status: OrderStatus) => list.filter((order) => order.status === status).length;
  const key = text.trim().toLowerCase();
  const shown = list.filter((order) => (!tab || order.status === tab) && (!key || `${order.number} ${order.customer} ${order.phone}`.toLowerCase().includes(key) || (key.replace(/\D/g, "").length > 2 && order.phone.replace(/\D/g, "").includes(key.replace(/\D/g, "")))));
  const tabs = (["yangi", "jarayonda", "tayyor", "yolda", "yakunlangan", "bekor"] as OrderStatus[]).filter((status) => count(status));
  return (
    <div className="px-4 pt-5">
      <Title text={words.list} />
      {tabs.length > 1 ? <div role="group" aria-label="Holat" className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none]">{(["", ...tabs] as ("" | OrderStatus)[]).map((status) => <button key={status} type="button" aria-pressed={tab === status} onClick={() => setTab(status)} className={cn("h-11 shrink-0 rounded-full px-4 text-[15.5px] font-semibold", tab === status ? "bg-primary text-white" : "border border-[#d3def2] bg-white text-ink")}>{status ? `${words.status[status]} ${count(status)}` : `Hammasi ${list.length}`}</button>)}</div> : null}
      {list.length > 4 ? <Find value={text} set={setText} hint="Ism, telefon yoki raqam" /> : null}
      <div className="grid gap-3">
        {shown.map((order) => {
          const next = words.next[order.status];
          const on = open === order.id;
          const call = order.items.some((item) => /qo'ng'iroq so'rovi/.test(item.name));
          return (
            <article key={order.id} className={cn(card, "overflow-hidden")}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? "" : order.id)} className="block w-full p-4 pb-3 text-left">
                <span className="flex items-center gap-2"><span className={cn("rounded-full px-3 py-1 text-[14px] font-semibold", TONE[order.status])}>{words.status[order.status]}</span><span className="text-[14.5px] text-body">№{order.number}, {when(order.at) || order.time}</span><ChevronDown className={cn("ml-auto size-5 text-body transition-transform", on && "rotate-180")} /></span>
                <span className="mt-2.5 flex items-baseline justify-between gap-3"><b className="min-w-0 truncate text-[19px] tracking-[-0.02em] text-ink">{order.customer}</b>{order.total ? <b className="shrink-0 text-[18px] tabular-nums text-ink">{money(order.total, style.currency)}</b> : null}</span>
                {on ? null : <span className="mt-0.5 line-clamp-2 text-[15.5px] leading-snug text-body">{order.items.map((item) => `${item.name}${item.meta ? ` (${item.meta})` : ""}${item.qty > 1 ? ` × ${item.qty}` : ""}`).join(", ")}</span>}
              </button>
              {on ? (
                <div className="grid gap-3 px-4 pb-3 text-[16px] text-ink">
                  {call ? <p>Qayta qo&apos;ng&apos;iroq qilishingizni so&apos;ragan.</p> : order.items.map((item, index) => { const photo = item.image || products.find((product) => product.name === item.name)?.image; return <div key={index} className="flex items-center gap-3">{photo ? <img src={photo} alt="" className="size-14 shrink-0 rounded-[12px] object-cover" /> : null}<span className="min-w-0 flex-1 leading-snug"><b className="font-semibold">{item.name}</b><span className="block text-[15px] text-body">{[item.meta, `${item.qty} dona`].filter(Boolean).join(", ")}</span></span><span className="shrink-0 tabular-nums">{money(item.price * item.qty, style.currency)}</span></div>; })}
                  {order.address ? <a href={`https://yandex.uz/maps/?text=${encodeURIComponent(order.address)}`} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 rounded-[13px] bg-[#f2f6fe] px-3.5 py-2"><MapPin className="size-5 shrink-0 text-primary" /><span className="flex-1">{order.address}</span><ExternalLink className="size-4 text-body" /></a> : null}
                  {order.note ? <p className="rounded-[13px] bg-[#fff7e6] px-3.5 py-2.5">{order.note}</p> : null}
                  {order.total ? <p className="text-body">To&apos;lov: {PAY[order.payment]}</p> : null}
                  {next ? <button type="button" onClick={() => setStop(order)} className="h-11 justify-self-start text-[15.5px] font-semibold text-[#b3142a]">Bekor qilish</button> : null}
                </div>
              ) : null}
              <div className="flex gap-2 px-4 pb-4">
                <a href={tel(order.phone)} aria-label={`${order.customer}ga qo'ng'iroq, ${order.phone}`} className={cn(soft, "h-[50px] text-[16px]", next ? "w-[58px] shrink-0" : "flex-1")}><Phone className="size-5 text-[#0a7a38]" />{next ? null : order.phone}</a>
                {next ? <button type="button" onClick={() => void setStatus(order.id, next[0])} className={cn(blue, "h-[50px] flex-1 text-[16.5px]")}>{next[1]}</button> : null}
              </div>
            </article>
          );
        })}
        {!shown.length ? <Empty text={list.length ? "Bunday buyurtma topilmadi." : words.empty} /> : null}
      </div>
      {stop ? <Sheet title={`№${stop.number} bekor qilinsinmi?`} close={() => setStop(null)}><p className="mb-4 text-[16px] text-body">{stop.customer}, {stop.phone}. Avval mijozga aytib qo&apos;ying.</p><div className="grid grid-cols-2 gap-2.5"><button type="button" onClick={() => setStop(null)} className={cn(soft, "h-[52px] text-[16px]")}>Yo&apos;q</button><button type="button" onClick={() => { void setStatus(stop.id, "bekor"); setStop(null); }} className="h-[52px] rounded-[14px] bg-[#c8102e] text-[16px] font-semibold text-white">Bekor qilish</button></div></Sheet> : null}
    </div>
  );
}

/* ------------------------------------------------------------- customers */

export function PhonePeople() {
  const { orders, own, style } = useApp();
  const words = useWords();
  const [text, setText] = useState("");
  const people = new Map<string, { name: string; phone: string; count: number; sum: number; last?: string }>();
  for (const order of own ? orders : []) {
    if (order.status === "bekor") continue;
    const id = order.phone.replace(/\D/g, "");
    const old = people.get(id);
    people.set(id, { name: old?.name ?? order.customer, phone: order.phone, count: (old?.count ?? 0) + 1, sum: (old?.sum ?? 0) + order.total, last: old?.last ?? order.at });
  }
  const list = [...people.values()].filter((one) => `${one.name} ${one.phone.replace(/\D/g, "")}`.toLowerCase().includes(text.trim().toLowerCase()));
  return (
    <div className="px-4 pt-5">
      <Title text={words.people} side={people.size ? <span className="text-[16px] text-body">{people.size} ta</span> : undefined} />
      {people.size > 4 ? <Find value={text} set={setText} hint="Ism yoki telefon" /> : null}
      <div className="grid gap-2.5">
        {list.map((one) => (
          <div key={one.phone} className={cn(card, "flex items-center gap-3 p-4")}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e6efff] text-[19px] font-bold text-[#0a3fd0]">{one.name.slice(0, 1).toUpperCase()}</span>
            <div className="min-w-0 flex-1"><b className="block truncate text-[17.5px] text-ink">{one.name}</b><span className="block text-[15px] text-body">{one.phone}</span><span className="block text-[15px] text-body">{one.count} marta{one.sum ? `, ${money(one.sum, style.currency)}` : ""}</span></div>
            <a href={tel(one.phone)} aria-label={`${one.name}ga qo'ng'iroq`} className="grid size-12 shrink-0 place-items-center rounded-full bg-[#def8e7] text-[#0a7a38]"><Phone className="size-5" /></a>
          </div>
        ))}
        {!list.length ? <Empty text={people.size ? "Bunday mijoz topilmadi." : words.crm.empty} /> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- goods */

const digits = (value: string) => value.replace(/\D/g, "").slice(0, 10).replace(/\B(?=(\d{3})+$)/g, " ");

export function PhoneGoods({ start }: { start?: boolean }) {
  const { products, save, remove, newId } = useMenu();
  const { style, toast } = useApp();
  const words = useWords();
  const blank = (): Product => ({ id: newId("p"), name: "", sku: `P-${String(products.length + 1).padStart(3, "0")}`, category: products.at(-1)?.category ?? "", price: 0, stock: 10, active: true, image: "", description: "", sizes: products.at(-1)?.sizes ?? [], colors: [] });
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<Product | null>(() => (start ? blank() : null));
  const [error, setError] = useState("");
  const [sure, setSure] = useState(false);
  const old = products.some((one) => one.id === draft?.id);
  const cats = [...new Set(products.map((one) => one.category).filter(Boolean))];
  const list = products.filter((one) => `${one.name} ${one.category}`.toLowerCase().includes(text.trim().toLowerCase()));
  const change = (patch: Partial<Product>) => { setDraft((now) => (now ? { ...now, ...patch } : now)); setError(""); };
  const edit = (product: Product) => { setDraft(product); setError(""); setSure(false); };
  const done = () => {
    if (!draft) return;
    if (!draft.name.trim()) { setError("Nomini yozing"); return; }
    save({ ...draft, name: draft.name.trim(), category: draft.category.trim() || words.goods, hidePrice: !draft.price, sizes: draft.sizes.map((one) => one.trim()).filter(Boolean) });
    toast("success", old ? "Saqlandi" : "Qo'shildi");
    setDraft(null);
  };
  const photo = async (file?: File) => { if (!file) return; try { change({ image: await shrinkImage(file, 900) }); } catch { setError("Bu rasm ochilmadi, boshqasini tanlang"); } };
  return (
    <div className="px-4 pt-5">
      <Title text={words.goods} side={<button type="button" onClick={() => edit(blank())} className={cn(blue, "h-[46px] px-4 text-[16px]")}><Plus className="size-5" />Qo&apos;shish</button>} />
      {products.length > 6 ? <Find value={text} set={setText} hint="Nomi yoki bo'limi" /> : null}
      <div className="grid gap-2.5">
        {list.map((product) => (
          <div key={product.id} className={cn(card, "flex items-center gap-3 p-3")}>
            <button type="button" onClick={() => edit(product)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              {product.image ? <img src={product.image} alt="" className={cn("size-[68px] shrink-0 rounded-[14px] object-cover", !product.active && "opacity-45")} /> : <span className="grid size-[68px] shrink-0 place-items-center rounded-[14px] bg-[#eef3fd] text-body"><Camera className="size-6" /></span>}
              <span className="min-w-0 flex-1"><b className="line-clamp-2 text-[17px] leading-tight text-ink">{product.name}</b><span className="mt-0.5 block text-[16px] font-semibold text-[#0a3fd0]">{product.hidePrice || !product.price ? "Narxini so'rang" : money(product.price, style.currency)}</span><span className="block truncate text-[14.5px] text-body">{product.active ? product.category : "Saytda yashirin"}</span></span>
            </button>
            <button type="button" role="switch" aria-checked={product.active} aria-label={`${product.name} saytda ko'rinsin`} onClick={() => save({ ...product, active: !product.active })} className="grid h-12 w-[58px] shrink-0 place-items-center"><span className={cn("relative h-[30px] w-[52px] rounded-full transition-colors", product.active ? "bg-[#12924a]" : "bg-[#aab6cd]")}><span className={cn("absolute left-[3px] top-[3px] size-6 rounded-full bg-white transition-transform", product.active && "translate-x-[22px]")} /></span></button>
          </div>
        ))}
        {!list.length ? <Empty text={products.length ? "Bunday nom topilmadi." : "Hali hech narsa yo'q. \"Qo'shish\" tugmasini bosing."} /> : null}
      </div>
      {draft ? (
        <Sheet title={old ? "Tahrirlash" : `Yangi ${words.item.toLowerCase()}`} close={() => setDraft(null)}>
          <form onSubmit={(event) => { event.preventDefault(); done(); }} className="grid gap-4 text-[15.5px] font-semibold text-ink">
            <label className="flex cursor-pointer items-center gap-4 rounded-[16px] border-2 border-dashed border-[#c4d4f3] p-3 focus-within:border-primary">
              {draft.image ? <img src={draft.image} alt="Tanlangan rasm" className="size-[84px] rounded-[13px] object-cover" /> : <span className="grid size-[84px] place-items-center rounded-[13px] bg-[#eef3fd] text-primary"><Camera className="size-8" /></span>}
              <span>{draft.image ? "Rasmni almashtirish" : "Rasm qo'shish"}</span><input type="file" accept="image/*" className="sr-only" onChange={(event) => { void photo(event.target.files?.[0]); event.target.value = ""; }} />
            </label>
            <label>Nomi<input className={cn(box, "mt-1.5 h-[52px] font-normal")} value={draft.name} maxLength={80} onChange={(event) => change({ name: event.target.value })} /></label>
            <label>Narxi, {style.currency === "usd" ? "$" : "so'm"}<input className={cn(box, "mt-1.5 h-[52px] font-normal tabular-nums")} inputMode="numeric" placeholder="Bo'sh qolsa: Narxini so'rang" value={draft.price ? digits(String(draft.price)) : ""} onChange={(event) => change({ price: Number(event.target.value.replace(/\D/g, "").slice(0, 10)) })} /></label>
            <label>Bo&apos;limi<input className={cn(box, "mt-1.5 h-[52px] font-normal")} value={draft.category} maxLength={40} placeholder={words.ask} onChange={(event) => change({ category: event.target.value })} /></label>
            {cats.length > 1 ? <div className="-mt-2 flex flex-wrap gap-2">{cats.slice(0, 8).map((one) => <button key={one} type="button" onClick={() => change({ category: one })} className={cn("h-11 rounded-full border px-4 text-[15px]", draft.category === one ? "border-primary bg-[#e6efff] text-[#0a3fd0]" : "border-[#d3def2]")}>{one}</button>)}</div> : null}
            {words.service ? null : <label>O&apos;lchamlar <span className="font-normal text-body">(vergul bilan, ixtiyoriy)</span><input className={cn(box, "mt-1.5 h-[52px] font-normal")} placeholder="Masalan: S, M, L" value={draft.sizes.join(",")} onChange={(event) => change({ sizes: event.target.value ? event.target.value.split(",") : [] })} /></label>}
            <label>Tavsif <span className="font-normal text-body">(ixtiyoriy)</span><textarea rows={3} maxLength={400} className={cn(box, "mt-1.5 py-3 font-normal")} value={draft.description} onChange={(event) => change({ description: event.target.value })} /></label>
            {error ? <p role="alert" className="text-[#b3142a]">{error}</p> : null}
            <button type="submit" className={cn(blue, "h-[54px] text-[17px]")}>Saqlash</button>
            {old ? <button type="button" onClick={() => { if (!sure) { setSure(true); return; } remove(draft.id); toast("info", "O'chirildi"); setDraft(null); }} className="flex h-12 items-center justify-center gap-2 text-[16px] font-semibold text-[#b3142a]"><Trash2 className="size-5" />{sure ? "Rostdan o'chirish" : "O'chirish"}</button> : null}
          </form>
        </Sheet>
      ) : null}
    </div>
  );
}
