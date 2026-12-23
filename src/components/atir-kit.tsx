"use client";

import { isValidElement, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUp, Bell, Check, ChevronDown, CircleHelp, Home, LayoutGrid, Megaphone, Settings, ShoppingCart, Sparkles, Users, X, BarChart3, Layers, Store as Shop, Warehouse, type LucideIcon,
} from "lucide-react";
import { AppLayer, useApp, type Store } from "@/lib/data/store";
import { useOrderStatus } from "@/lib/online";
import { buyersOf, useSite } from "@/lib/own";
import { useSample, useShopId } from "@/lib/sample-mode";
import { cn } from "@/lib/cn";
import { ART, atirStore, dataOf, goodsOf, productOfLine, sampleShop, saleNumber, setAtirSample, type AtirData, type Move, type MoveKind, type PersonCard, type Sale } from "@/lib/atir";
import { SAMPLE } from "@/lib/sample";
import { useTouch } from "./food-kit";
import type { Order, OrderStatus, Product, Promo } from "@/lib/data/types";

/** True when the open site is a perfume shop: the cabinet then takes the perfume look. */
export function useAtir() {
  const { own, sites, activeSiteId } = useApp();
  return own && sites.find((site) => site.id === activeSiteId)?.niche === "atir";
}

/** Everything the perfume panel reads: the site's orders and goods, and the owner's notes on this device. */
/** A counter sale and an online order sit side by side in a customer's history. */
export const fromCounter = (id: string) => id.startsWith("kassa-") || id.startsWith(`${SAMPLE}-k`);
export const orderHref = (order: Pick<Order, "id">) => (fromCounter(order.id) ? `/kabinet/kassa?chek=${order.id}` : `/kabinet/buyurtmalar?raqam=${order.id}`);
const asOrder = (sale: Sale): Order => ({
  id: sale.id, number: saleNumber(sale), customer: sale.name || sale.phone || "", phone: sale.phone ?? "", address: "", note: "Do'konda sotilgan", time: "", at: sale.at,
  items: sale.lines.map((line) => ({ name: line.name, qty: line.qty, price: line.price, image: line.image, meta: line.meta, pid: line.pid })), total: sale.total, payment: sale.payment, status: sale.back ? "bekor" : "yakunlangan",
});
/** Orders that hold goods: once the owner confirms one, its perfumes leave the stock; a cancel gives them back. */
const HOLDS = new Set<OrderStatus>(["jarayonda", "tayyor", "yolda", "yakunlangan"]);

export function useAtirData() {
  const app = useApp();
  const shop = useShopId();
  const all = atirStore.use();
  const data = useMemo(() => dataOf(all, shop), [all, shop]);
  const sample = useSample();
  const move = useOrderStatus();
  const touch = useTouch();
  const write = (change: (now: AtirData) => AtirData) => { const read = atirStore.read(); atirStore.write({ ...read, [shop]: change(dataOf(read, shop)) }); };
  const people = useMemo(() => {
    // Do'kondagi xaridlar ham mijozning tarixiga qo'shiladi, telefon raqami yozilgan bo'lsa.
    const every = [...app.orders, ...data.sales.filter((sale) => sale.phone).map(asOrder)].sort((a, b) => (b.at ?? "").localeCompare(a.at ?? ""));
    const list = buyersOf(every).map((buyer) => {
      const card = data.people[buyer.phone] ?? {};
      const mine = every.filter((order) => order.phone === buyer.phone);
      return { ...buyer, name: card.name || buyer.name, card, list: mine, lastAt: mine[0]?.at ?? "", firstAt: mine[mine.length - 1]?.at ?? "" };
    });
    const typed = Object.entries(data.people).filter(([phone, card]) => card.added && !list.some((one) => one.phone === phone)).map(([phone, card]) => ({
      id: phone, initials: "", name: card.name || phone, phone, orders: 0, spent: 0, last: "", tags: [], tg: card.tg ?? "", address: card.address ?? "", note: "", card, list: [] as Order[], lastAt: "", firstAt: card.added ?? "",
    }));
    return [...list, ...typed].map((one) => {
      const tags = one.card.tags ?? (one.orders > 2 ? ["Doimiy"] : one.orders ? ["Yangi"] : ["Yangi"]);
      return { ...one, tags, vip: tags.includes("VIP"), kind: tags.includes("VIP") ? "VIP mijoz" : one.orders > 2 ? "Doimiy mijoz" : one.orders > 1 ? "Faol mijoz" : "Yangi mijoz" };
    }).sort((a, b) => (b.lastAt || b.firstAt).localeCompare(a.lastAt || a.firstAt));
  }, [app.orders, data.people, data.sales]);
  /** Changes the bottles on hand of several perfumes at once and writes why. A perfume that runs out leaves the site if its card says so. */
  const shift = (changes: { pid: string; qty: number }[], kind: MoveKind, extra: Partial<Move> = {}) => {
    const at = new Date().toISOString();
    const moves: Move[] = [];
    const sums = new Map<string, number>();
    for (const { pid, qty } of changes) sums.set(pid, (sums.get(pid) ?? 0) + qty);
    for (const [pid, qty] of sums) {
      const product = app.products.find((one) => one.id === pid);
      if (!product || !qty) continue;
      const stock = Math.max(0, product.stock + qty);
      app.upsertProduct({ ...product, stock, active: product.active && !(product.autoOut && stock <= 0) });
      moves.push({ id: app.newId("harakat"), at, pid, qty, kind, ...extra });
    }
    if (!moves.length) return;
    touch();
    write((now) => ({ ...now, moves: [...moves, ...now.moves].slice(0, 3000) }));
  };
  const linesOf = (order: Order, sign: 1 | -1) => goodsOf(order).flatMap((item) => { const product = productOfLine(item, app.products); return product ? [{ pid: product.id, qty: sign * item.qty }] : []; });
  return {
    ...app, data, sample, shop, people,
    write, shift,
    setStatus: async (id: string, status: OrderStatus) => {
      const order = app.orders.find((one) => one.id === id);
      const taken = Boolean(data.taken[id]);
      write((now) => ({ ...now, orders: { ...now.orders, [id]: { ...now.orders[id], history: [...(now.orders[id]?.history ?? []).filter((step) => step.status !== status), { status, at: new Date().toISOString() }] } } }));
      // Onlayn buyurtma tasdiqlanganda atirlar ombordan ayriladi, bekor qilinsa qaytadi.
      if (order && HOLDS.has(status) && !taken) { shift(linesOf(order, -1), "onlayn", { note: `Buyurtma #${order.number}` }); write((now) => ({ ...now, taken: { ...now.taken, [id]: true } })); }
      if (order && status === "bekor" && taken) { shift(linesOf(order, 1), "qaytish", { note: `Buyurtma #${order.number} bekor qilindi` }); write((now) => ({ ...now, taken: Object.fromEntries(Object.entries(now.taken).filter(([key]) => key !== id)) })); }
      await move(id, status);
    },
    /** Records a counter sale and takes its bottles from the stock; decants take none. */
    sell: (sale: Omit<Sale, "id" | "number">) => {
      const made: Sale = { ...sale, id: `kassa-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, number: Math.max(0, ...atirStore.read()[shop]?.sales?.map((one) => one.number) ?? [0]) + 1 };
      write((now) => ({ ...now, sales: [made, ...now.sales], sellers: sale.seller && !now.sellers.includes(sale.seller) ? [...now.sellers, sale.seller] : now.sellers }));
      shift(made.lines.filter((line) => !line.ml).map((line) => ({ pid: line.pid, qty: -line.qty })), "sotuv", { note: saleNumber(made), who: made.seller });
      return made;
    },
    /** The customer brought the goods back: the sale stays in the list, marked, and the bottles return. */
    giveBack: (id: string) => {
      const sale = data.sales.find((one) => one.id === id);
      if (!sale || sale.back) return;
      write((now) => ({ ...now, sales: now.sales.map((one) => (one.id === id ? { ...one, back: new Date().toISOString() } : one)) }));
      shift(sale.lines.filter((line) => !line.ml).map((line) => ({ pid: line.pid, qty: line.qty })), "qaytish", { note: `${saleNumber(sale)} qaytarildi`, who: sale.seller });
    },
    notePerson: (phone: string, patch: PersonCard) => write((now) => ({ ...now, people: { ...now.people, [phone]: { ...now.people[phone], ...patch } } })),
    noteOrder: (id: string, patch: AtirData["orders"][string]) => write((now) => ({ ...now, orders: { ...now.orders, [id]: { ...now.orders[id], ...patch } } })),
  };
}
export type AtirApp = ReturnType<typeof useAtirData>;
export type Person = AtirApp["people"][number];

/** Puts the made-up shop in front of the panel; nothing done here reaches the site. */
export function AtirSample({ children }: { children: React.ReactNode }) {
  const on = useSample();
  const { activeSiteId } = useApp();
  return on ? <Fake key={activeSiteId}>{children}</Fake> : <>{children}</>;
}
function Fake({ children }: { children: React.ReactNode }) {
  const [shop] = useState(() => sampleShop(Date.now()));
  const key = useShopId();
  // Namuna yoqilgan, lekin uning eslatmalari yo'q bo'lsa (boshqa panel yoqqan), ularni qo'shamiz.
  useEffect(() => { if (!atirStore.read()[key]) atirStore.write({ ...atirStore.read(), [key]: shop.data }); }, [key, shop]);
  const [orders, setOrders] = useState<Order[]>(shop.orders);
  const [goods, setGoods] = useState<Product[]>(shop.goods);
  const [promos, setPromos] = useState<Promo[]>(shop.promos);
  const patch = useMemo<Partial<Store>>(() => ({
    orders, products: goods, promos, customers: [],
    setOrderStatus: (id, status) => setOrders((old) => old.map((order) => (order.id === id ? { ...order, status } : order))),
    upsertProduct: (product) => setGoods((old) => (old.some((one) => one.id === product.id) ? old.map((one) => (one.id === product.id ? product : one)) : [product, ...old])),
    removeProduct: (id) => setGoods((old) => old.filter((one) => one.id !== id)),
    toggleProduct: (id) => setGoods((old) => old.map((one) => (one.id === id ? { ...one, active: !one.active } : one))),
    upsertPromo: (promo) => setPromos((old) => [promo, ...old.filter((one) => one.id !== promo.id)]),
    removePromo: (id) => setPromos((old) => old.filter((one) => one.id !== id)),
    togglePromo: (id) => setPromos((old) => old.map((one) => (one.id === id ? { ...one, active: !one.active } : one))),
    addOrder: () => undefined, setOrders: () => undefined, upsertNote: () => undefined,
  }), [orders, goods, promos]);
  return <AppLayer patch={patch}>{children}</AppLayer>;
}

// ---- Ranglar va tugmalar ----
/** Any icon: Lucide or one drawn here. */
export type Glyph = React.ComponentType<{ className?: string; strokeWidth?: number }>;
export const PLUM = "#5c1a7b";
export const GRAPE = "linear-gradient(90deg,#7a2a9b,#561874)";
export const btn = "inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[12px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";
export const mainBtn = cn(btn, "bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white shadow-[0_8px_18px_rgba(92,26,123,.25)] hover:brightness-110");
export const softBtn = cn(btn, "border border-[#ebe2f3] bg-white text-ink shadow-[0_2px_8px_rgba(70,30,100,.05)] hover:bg-[#faf6fd]");
export const lilacBtn = cn(btn, "bg-[#efe4fa] text-[#5c1a7b] hover:bg-[#e6d6f7]");
export const field = "h-[44px] w-full rounded-[11px] border border-[#e6ddef] bg-white px-[14px] text-[15px] text-ink outline-none placeholder:text-[#9b93a8] focus:border-[#8a3db0] focus:ring-2 focus:ring-[#8a3db0]/15";

export function Card({ children, className, ...rest }: React.HTMLAttributes<HTMLElement>) {
  return <section {...rest} className={cn("rounded-[18px] border border-[#f0e8f6] bg-white shadow-[0_6px_24px_rgba(90,40,130,.06)]", className)}>{children}</section>;
}
/** A soft lilac square with an icon, as in the section titles. */
export function IconTile({ icon: Icon, size = 50, className }: { icon: LucideIcon; size?: number; className?: string }) {
  return <span className={cn("grid shrink-0 place-items-center rounded-[14px] bg-[#f4ecfb] text-[#7a2a9b]", className)} style={{ width: size, height: size }}><Icon style={{ width: size * 0.52, height: size * 0.52 }} strokeWidth={1.6} /></span>;
}
export function Title({ icon, title, sub, children, className }: { icon?: LucideIcon; title: string; sub?: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-[14px]", className)}>
      {icon ? <IconTile icon={icon} size={46} /> : null}
      <div className="min-w-0 flex-1"><h2 className="text-[21px] font-bold leading-tight tracking-[-0.03em] text-ink max-md:text-[18px]">{title}</h2>{sub ? <p className="text-[14px] text-[#5f5870] max-md:text-[13px]">{sub}</p> : null}</div>
      {children}
    </div>
  );
}
export function Growth({ value }: { value: number }) {
  if (!Number.isFinite(value) || !value) return null;
  const up = value > 0;
  return <span className={cn("inline-flex h-[26px] shrink-0 items-center gap-[3px] rounded-full px-[9px] text-[13.5px] font-semibold", up ? "bg-[#e3f7e6] text-[#1d9a3e]" : "bg-[#ffe7ea] text-[#d3284a]")}><ArrowUp className={cn("size-[14px]", !up && "rotate-180")} strokeWidth={2.4} />{up ? "+" : ""}{Math.round(value)}%</span>;
}
export const growth = (now: number, before: number) => (before ? ((now - before) / before) * 100 : 0);
export function Stat({ icon, label, value, grow, className, tone }: { icon: LucideIcon; label: string; value: React.ReactNode; grow?: number; className?: string; tone?: string }) {
  return (
    <Card className={cn("@container flex min-h-[90px] min-w-0 items-center gap-[14px] px-[16px] py-[12px] max-md:min-h-[74px] max-md:gap-[10px] max-md:px-[11px]", className)}>
      <IconTile icon={icon} size={52} className={cn("max-md:!size-[40px]", tone)} />
      <div className="min-w-0 flex-1"><div className="truncate text-[14.5px] font-medium text-ink max-md:text-[13px]">{label}</div><div className="flex flex-wrap items-center gap-x-[10px]"><b className={cn("whitespace-nowrap font-bold tracking-[-0.03em] text-ink", String(value).length > 12 ? "text-[23px] @max-[260px]:text-[18px] max-md:text-[14px] max-md:tracking-[-0.04em]" : "text-[26px] max-md:text-[19px]")}>{value}</b>{grow ? <Growth value={grow} /> : null}</div></div>
    </Card>
  );
}
export const PILL: Record<string, string> = {
  purple: "bg-[#f1e6fb] text-[#6b2190]", blue: "bg-[#e3eefe] text-[#1e5fd8]", green: "bg-[#e3f6e6] text-[#1d8a3a]", orange: "bg-[#fff0dc] text-[#d76b06]", red: "bg-[#ffe5e9] text-[#d3203f]", pink: "bg-[#ffe3ee] text-[#d1205e]", gray: "bg-[#f0eef4] text-[#5f5870]", gold: "bg-[#fff4d9] text-[#b67b00]",
};
export function Pill({ tone = "purple", children, className }: { tone?: keyof typeof PILL; children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex h-[28px] shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full px-[11px] text-[13.5px] font-semibold", PILL[tone], className)}>{children}</span>;
}
export function Chips<T extends string>({ value, set, items, label, className, small }: { value: T; set: (value: T) => void; items: [T, string, (LucideIcon | React.ReactElement)?][]; label: string; className?: string; small?: boolean }) {
  return (
    <div role="tablist" aria-label={label} className={cn("flex gap-[10px] overflow-x-auto [scrollbar-width:none] max-md:gap-[8px]", className)}>
      {items.map(([key, text, Icon]) => (
        <button key={key} type="button" role="tab" aria-selected={value === key} onClick={() => set(key)} className={cn("flex h-[42px] shrink-0 items-center gap-[8px] whitespace-nowrap rounded-[12px] border px-[16px] text-[15px] font-medium max-md:h-[38px] max-md:px-[12px] max-md:text-[14px]", small && "h-[40px] gap-[6px] px-[13px] text-[14.5px]", value === key ? "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white shadow-[0_6px_14px_rgba(92,26,123,.22)]" : "border-[#eee5f5] bg-white text-ink hover:bg-[#faf6fd]")}>
          {isValidElement(Icon) ? Icon : Icon ? <Icon className="size-[18px]" strokeWidth={1.9} /> : null}{text}
        </button>
      ))}
    </div>
  );
}
export function Switch({ on, set, name, disabled, purple }: { on: boolean; set: (on: boolean) => void; name: string; disabled?: boolean; /** Purple instead of green, as in the forms. */ purple?: boolean }) {
  return (
    <label className={cn("inline-flex shrink-0", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
      <input type="checkbox" role="switch" aria-label={name} checked={on} disabled={disabled} onChange={(event) => set(event.target.checked)} className="peer sr-only" />
      <span className={cn("relative h-[26px] w-[46px] rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#8a3db0]/40", on ? (purple ? "bg-[linear-gradient(90deg,#8a3db0,#6b2190)]" : "bg-[linear-gradient(90deg,#2fbf4f,#22a843)]") : "bg-[#d9d4e1]")}><span className={cn("absolute top-[3px] size-[20px] rounded-full bg-white shadow transition-[left]", on ? "left-[23px]" : "left-[3px]")} /></span>
    </label>
  );
}
export function Label({ text, must, children, className, hint }: { text: string; must?: boolean; children: React.ReactNode; className?: string; hint?: string }) {
  return <label className={cn("block min-w-0", className)}><span className="mb-[6px] block text-[14.5px] font-semibold text-ink">{text}{must ? <span className="text-[#e0244a]"> *</span> : null}{hint ? <span className="font-normal text-[#7d7590]"> {hint}</span> : null}</span>{children}</label>;
}
const FACES = ["bg-[#f1e6fb] text-[#6b2190]", "bg-[#ffe6ef] text-[#c41f63]", "bg-[#e5effe] text-[#1d5fd6]", "bg-[#e3f6e6] text-[#18803a]", "bg-[#fff0dc] text-[#c4610a]"];
export function Face({ name, photo, size = 40 }: { name: string; photo?: string; size?: number }) {
  if (photo) return <img src={photo} alt="" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
  const tone = FACES[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % FACES.length];
  return <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full font-semibold", tone)} style={{ width: size, height: size, fontSize: size * 0.42 }}>{name.trim().slice(0, 1).toUpperCase() || "?"}</span>;
}
/** A perfume picture, or a drawn bottle when there is none. */
export function Bottle({ src, size = 48, className }: { src?: string; size?: number; className?: string }) {
  if (src) return <img src={src} alt="" className={cn("shrink-0 rounded-[10px] bg-[#f6f1fa] object-cover", className)} style={{ width: size, height: size }} />;
  return (
    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-[10px] bg-[#f4ecfb] text-[#8a4bb0]", className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" style={{ width: size * 0.55, height: size * 0.55 }}><path d="M9.5 3h5v3h-5zM8 6h8l1.5 2.5V19a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V8.5Z" /><path d="M9 12h6" /></svg>
    </span>
  );
}
/** The perfume bottle icon drawn like the Lucide icons. */
export function Perfume({ className, strokeWidth = 1.8, style }: { className?: string; strokeWidth?: number; style?: React.CSSProperties }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden><path d="M10 2.5h4v3h-4z" /><path d="M7.5 7.5A2 2 0 0 1 9.5 5.5h5a2 2 0 0 1 2 2V19a2.5 2.5 0 0 1-2.5 2.5h-4A2.5 2.5 0 0 1 7.5 19Z" /><path d="M12 11.5v5M9.5 14h5" /></svg>;
}
export const PerfumeIcon = Perfume as unknown as LucideIcon;

/** A window over the page; Escape and a click outside close it. On a phone it fills the screen. */
export function Modal({ label, close, children, className }: { label: string; close: () => void; children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLElement>(null);
  const shut = useRef(close);
  useEffect(() => { shut.current = close; });
  useEffect(() => {
    box.current?.focus();
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") shut.current(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-[#2a1238]/45 backdrop-blur-[2px] md:items-center md:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={cn("my-auto w-full bg-white text-ink shadow-[0_30px_80px_rgba(60,20,90,.3)] outline-none max-md:min-h-full md:max-w-[520px] md:rounded-[22px]", className)}>
        <header className="flex items-center gap-3 border-b border-[#f0e8f6] px-[22px] py-[16px]"><h2 className="flex-1 text-[20px] font-bold tracking-[-0.03em]">{label}</h2><button type="button" aria-label="Yopish" onClick={close} className="grid size-[40px] place-items-center rounded-full hover:bg-[#f6f0fb]"><X className="size-[22px]" /></button></header>
        {children}
      </section>
    </div>
  );
}

// ---- Qobiq ----
function Mark() {
  const id = `atir-logo-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 40 44" className="size-[38px] shrink-0" aria-hidden>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3bff" /><stop offset=".55" stopColor="#a52ae0" /><stop offset="1" stopColor="#e2309f" /></linearGradient></defs>
      <path d="M20 2 37 12v20L20 42 3 32V12Z" fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="4" strokeLinejoin="round" />
      <text x="20" y="30.5" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">S</text>
    </svg>
  );
}
export const MENU: { href: string; label: string; icon: LucideIcon; also?: string[] }[] = [
  { href: "/kabinet", label: "Saytlarim", icon: Home, also: ["/kabinet/saytlar"] },
  { href: "/kabinet/kassa", label: "Kassa", icon: Shop },
  { href: "/kabinet/buyurtmalar", label: "Buyurtmalar", icon: ShoppingCart },
  { href: "/kabinet/mijozlar", label: "Mijozlar", icon: Users },
  { href: "/kabinet/mahsulotlar", label: "Mahsulotlar (Atirlar)", icon: PerfumeIcon, also: ["/kabinet/menyu"] },
  { href: "/kabinet/ombor", label: "Ombor", icon: Warehouse },
  { href: "/kabinet/analitika", label: "Analitika", icon: BarChart3 },
  { href: "/kabinet/aksiyalar", label: "Marketing", icon: Megaphone },
  { href: "/kabinet/tarif", label: "Tarif", icon: Layers },
  { href: "/kabinet/sozlamalar", label: "Sozlamalar", icon: Settings },
  { href: "/kabinet/yordam", label: "Yordam", icon: CircleHelp },
];
const BASE = ["/kabinet/kassa", "/kabinet/buyurtmalar", "/kabinet/mijozlar"];
/** The phone bar keeps the counter, orders and customers, and gives the fourth place to the one that is open. */
const phoneMenu = (pathname: string) => { const open = MENU.find((item) => !BASE.includes(item.href) && isOn(pathname, item)); return [...BASE, open?.href ?? "/kabinet/ombor"]; };
const isOn = (pathname: string, item: (typeof MENU)[number]) => (item.href === "/kabinet" ? pathname === "/kabinet" : pathname.startsWith(item.href)) || Boolean(item.also?.some((path) => pathname.startsWith(path)));

/** The shop's logo: the uploaded one, or its first letter on plum. */
export function ShopLogo({ size = 46 }: { size?: number }) {
  const { sections } = useApp();
  const site = useSite();
  const logo = String(sections.find((section) => section.type === "header")?.data.logoImage || "");
  if (logo) return <img src={logo} alt="" className="shrink-0 rounded-[11px] bg-[#2a0f36] object-cover" style={{ width: size, height: size }} />;
  return <span className="grid shrink-0 place-items-center rounded-[11px] bg-[radial-gradient(circle_at_50%_30%,#ffb35c,#c2410c_45%,#3b0d4d_80%)] text-white" style={{ width: size, height: size }}><Perfume style={{ width: size * 0.55, height: size * 0.55 }} /><span className="sr-only">{site.name}</span></span>;
}

function SiteSwitch() {
  const { sites, activeSiteId, openSite } = useApp();
  const site = useSite();
  const [open, setOpen] = useState(false);
  const mine = sites.filter((one) => one.id !== "aroma" && one.id !== "moda");
  return (
    <div className="relative mb-[22px]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center gap-[11px] rounded-[14px] border border-[#f0e8f6] bg-white p-[9px] text-left shadow-[0_6px_18px_rgba(90,40,130,.07)]">
        <ShopLogo size={46} />
        <span className="min-w-0 flex-1 leading-[1.25]"><b className="block truncate text-[17px] font-semibold tracking-[-0.02em]">{site.name}</b><span className="text-[14px] text-[#5f5870]">Atir do&apos;koni</span></span>
        <ChevronDown className={cn("size-[19px] transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div className="absolute inset-x-0 top-[calc(100%+6px)] z-30 rounded-[14px] border border-[#f0e8f6] bg-white p-[6px] shadow-[0_16px_40px_rgba(60,20,90,.16)]">
          {mine.map((one) => <button key={one.id} type="button" onClick={() => { openSite(one.id); setOpen(false); }} className="flex w-full items-center gap-2 rounded-[10px] px-[10px] py-[9px] text-left text-[15px] hover:bg-[#f8f2fc]"><span className="min-w-0 flex-1 truncate">{one.name}</span>{one.id === activeSiteId ? <Check className="size-[17px] text-[#7a2a9b]" /> : null}</button>)}
          <Link href="/boshlash" className="mt-1 flex items-center rounded-[10px] px-[10px] py-[9px] text-[15px] font-semibold text-[#6b2190] hover:bg-[#f8f2fc]">+ Yangi sayt</Link>
        </div>
      ) : null}
    </div>
  );
}

/** Bell and the owner's name; every page shows them at the top right. */
export function TopRight({ me = true }: { me?: boolean }) {
  const { orders, account } = useApp();
  const site = useSite();
  const fresh = orders.filter((order) => order.status === "yangi").length;
  const name = site.name || account.name;
  return (
    <div className="flex shrink-0 items-center gap-[14px] max-md:hidden">
      <Link href="/kabinet/buyurtmalar?holat=yangi" aria-label={fresh ? `${fresh} ta yangi buyurtma` : "Bildirishnomalar"} className="relative grid size-[54px] place-items-center rounded-[15px] border border-[#f0e8f6] bg-white shadow-[0_4px_14px_rgba(90,40,130,.07)]"><Bell className="size-[25px]" strokeWidth={1.7} />{fresh ? <span className="absolute right-[12px] top-[11px] size-[11px] rounded-full border-2 border-white bg-[#e2187c]" /> : null}</Link>
      {me ? <Link href="/kabinet/sozlamalar" className="flex h-[48px] items-center gap-[11px] rounded-[14px] pr-[6px]"><span className="grid size-[44px] place-items-center rounded-full bg-[#efe3fa] text-[19px] font-bold text-[#6b2190]">{name.slice(0, 1).toUpperCase()}</span><span className="max-w-[150px] truncate text-[16px] font-semibold">{name}</span><ChevronDown className="size-[18px]" /></Link> : null}
    </div>
  );
}
/** The page title with its lilac icon on the left. */
export function PageHead({ icon: Icon, title, sub, children, me = true, top = true }: { icon: Glyph; title: string; sub: string; children?: React.ReactNode; me?: boolean; /** Bell and name on the right. */ top?: boolean }) {
  return (
    <header className="flex items-center gap-[18px] max-md:flex-wrap max-md:items-start max-md:gap-[12px]">
      <span className="grid size-[64px] shrink-0 place-items-center rounded-[16px] bg-[linear-gradient(135deg,#f7effd,#efe2fa)] text-[#7a2a9b] max-md:size-auto max-md:bg-none max-md:pt-[4px]"><Icon className="size-[36px] max-md:size-[30px]" strokeWidth={1.5} /></span>
      <div className="min-w-0 flex-1 max-md:basis-[calc(100%-60px)]"><h1 className="text-[36px] font-bold leading-[1.1] tracking-[-0.04em] text-ink max-md:text-[25px]">{title}</h1><p className="mt-[2px] text-[16.5px] text-[#4f4860] max-md:text-[14.5px]">{sub}</p></div>
      {children}
      {top ? <TopRight me={me} /> : null}
    </header>
  );
}

/** The owner's perfume panel: nine sections on the left, decorated with a bottle at the bottom. */
export function AtirShell({ children, foot }: { children: React.ReactNode; foot?: React.ReactNode }) {
  return <AtirSample><Frame foot={foot}>{children}</Frame></AtirSample>;
}
function Frame({ children, foot }: { children: React.ReactNode; foot?: React.ReactNode }) {
  const pathname = usePathname();
  const { orders, activeSiteId } = useApp();
  const sample = useSample();
  const site = useSite();
  const [more, setMore] = useState("");
  const fresh = orders.filter((order) => order.status === "yangi").length;
  return (
    <div className="atir-ui flex min-h-[calc(100vh/var(--base-ui))] bg-[#fbf8fd] text-ink">
      <aside aria-label="Bo'limlar" className="sticky top-0 hidden h-[calc(100vh/var(--base-ui))] w-[266px] shrink-0 flex-col overflow-hidden border-r border-[#f0e8f6] bg-[linear-gradient(180deg,#fdfbfe,#f9f4fc)] px-[12px] pt-[16px] md:flex">
        <Link href="/" className="flex items-center gap-[10px] px-[10px] pb-[16px]"><Mark /><span className="text-[25px] font-bold tracking-[-0.04em]">Sayt Studio</span></Link>
        <SiteSwitch />
        <nav className="relative z-10 space-y-[6px]">
          {MENU.map((item) => {
            const Icon = item.icon;
            const on = isOn(pathname, item);
            return (
              <Link key={item.href} href={item.href} aria-current={on ? "page" : undefined} className={cn("flex h-[50px] items-center gap-[16px] rounded-[13px] px-[16px] text-[18.5px] font-medium tracking-[-0.02em]", on ? "bg-[#efe3fa] font-semibold text-[#6b2190]" : "text-ink hover:bg-[#f6eefb]")}>
                <Icon className="size-[25px] shrink-0" strokeWidth={1.6} /><span className="flex-1 whitespace-nowrap">{item.label}</span>
                {item.href === "/kabinet/buyurtmalar" && fresh ? <span className="grid h-[28px] min-w-[36px] place-items-center rounded-full bg-[linear-gradient(90deg,#7a2a9b,#561874)] px-2 text-[15px] font-semibold text-white">{fresh}</span> : null}
              </Link>
            );
          })}
        </nav>
        <div aria-hidden className="pointer-events-none mt-auto -mx-[12px] min-h-[120px] flex-1 bg-[url(/design/atir/side-bottle.jpg)] bg-[length:266px_auto] bg-bottom bg-no-repeat [mask-image:linear-gradient(to_bottom,transparent,#000_45%)]" />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {sample ? (
          <div role="status" data-sample className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#4a1466] px-4 py-[5px] text-[13.5px] text-white">
            <span><b>Namuna ma&apos;lumot, haqiqiy emas.</b> <span className="max-md:hidden">Buyurtmalar, mijozlar va atirlar o&apos;ylab topilgan, saytga ta&apos;sir qilmaydi.</span></span>
            <button type="button" onClick={() => setAtirSample(activeSiteId, false)} className="rounded-full bg-white px-3 py-0.5 font-semibold text-[#4a1466]">Namunani o&apos;chirish</button>
          </div>
        ) : null}
        <header data-phone-bar className="sticky top-0 z-30 flex items-center gap-[10px] bg-[#fbf8fd]/95 px-[16px] pb-[8px] pt-[14px] backdrop-blur md:hidden">
          <Link href="/kabinet" className="flex items-center gap-[8px]"><Mark /><span className="text-[22px] font-bold tracking-[-0.04em]">Sayt Studio</span></Link>
          <Link href="/kabinet/buyurtmalar?holat=yangi" aria-label="Bildirishnomalar" className="relative ml-auto grid size-[46px] place-items-center rounded-[14px] bg-white shadow-[0_4px_14px_rgba(90,40,130,.08)]"><Bell className="size-[23px]" strokeWidth={1.7} />{fresh ? <span className="absolute right-[11px] top-[10px] size-[10px] rounded-full border-2 border-white bg-[#e2187c]" /> : null}</Link>
          <Link href="/kabinet/sozlamalar" aria-label="Sozlamalar" className="grid size-[46px] place-items-center rounded-full bg-[#efe3fa] text-[19px] font-bold text-[#6b2190]">{site.name.slice(0, 1).toUpperCase()}</Link>
        </header>
        <main className="min-w-0 flex-1 px-[22px] pb-[26px] pt-[16px] max-md:px-[14px] max-md:pb-[110px] max-md:pt-[4px]">{children}</main>
        {foot}
      </div>
      <nav aria-label="Asosiy bo'limlar" className="fixed inset-x-0 bottom-0 z-40 flex gap-[4px] border-t border-[#f0e8f6] bg-white/97 px-[8px] pb-[calc(10px+env(safe-area-inset-bottom))] pt-[8px] shadow-[0_-6px_24px_rgba(90,40,130,.08)] md:hidden">
        {phoneMenu(pathname).map((href) => MENU.find((item) => item.href === href)!).map((item) => {
          const Icon = item.icon;
          const on = isOn(pathname, item);
          return (
            <Link key={item.href} href={item.href} aria-current={on ? "page" : undefined} className={cn("relative flex min-w-0 flex-1 flex-col items-center gap-[3px] rounded-[14px] py-[6px] text-[12.5px] font-medium", on ? "bg-[#f1e6fb] font-semibold text-[#6b2190]" : "text-[#3d3650]")}>
              <Icon className="size-[25px]" strokeWidth={1.7} /><span className="max-w-full truncate px-[2px]">{item.label.replace(" (Atirlar)", "")}</span>
              {item.href === "/kabinet/buyurtmalar" && fresh ? <span className="absolute right-[10%] top-0 grid h-[20px] min-w-[24px] place-items-center rounded-full bg-[#7a2a9b] px-1 text-[12px] font-semibold text-white">{fresh}</span> : null}
            </Link>
          );
        })}
        <button type="button" aria-expanded={more === pathname} onClick={() => setMore(more === pathname ? "" : pathname)} className={cn("flex min-w-0 flex-1 flex-col items-center gap-[3px] rounded-[14px] py-[6px] text-[12.5px] font-medium", more === pathname ? "bg-[#f1e6fb] font-semibold text-[#6b2190]" : "text-[#3d3650]")}><LayoutGrid className="size-[25px]" strokeWidth={1.7} />Yana</button>
      </nav>
      {more === pathname ? (
        <div className="fixed inset-0 z-[45] bg-[#2a1238]/40 md:hidden" onClick={() => setMore("")}>
          <div className="absolute inset-x-0 bottom-0 rounded-t-[26px] bg-white px-[16px] pb-[110px] pt-[12px]" onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setMore(""); else event.stopPropagation(); }}>
            <span className="mx-auto mb-[12px] block h-[5px] w-[44px] rounded-full bg-[#e2d8ea]" />
            <div className="grid grid-cols-3 gap-[10px]">
              {MENU.filter((item) => !phoneMenu(pathname).includes(item.href)).map((item) => {
                const Icon = item.icon;
                return <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-[8px] rounded-[16px] border border-[#f0e8f6] px-[6px] py-[14px] text-center text-[14px] font-medium", isOn(pathname, item) && "border-[#d9c2ec] bg-[#f6eefc] text-[#6b2190]")}><IconTile icon={Icon} size={46} />{item.label.replace(" (Atirlar)", "")}</Link>;
              })}
              <Link href="/kabinet" className="flex flex-col items-center gap-[8px] rounded-[16px] border border-[#f0e8f6] px-[6px] py-[14px] text-center text-[14px] font-medium"><span className="grid size-[46px] place-items-center"><ShopLogo size={42} /></span>{site.name}</Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** The head of a phone sub-page: back, the title in the middle and a menu; it takes the place of the logo bar. */
export function PhoneTop({ title, back, children }: { title: string; back: string | (() => void); children?: React.ReactNode }) {
  const router = useRouter();
  return (
    <div data-phone-top className="sticky top-0 z-30 -mx-[14px] mb-[6px] flex items-center gap-[10px] bg-[#fbf8fd]/95 px-[14px] pb-[8px] pt-[12px] backdrop-blur md:hidden">
      <button type="button" aria-label="Orqaga" onClick={() => (typeof back === "string" ? router.push(back) : back())} className="grid size-[48px] shrink-0 place-items-center rounded-[14px] bg-white shadow-[0_4px_14px_rgba(90,40,130,.08)]"><ChevronDown className="size-[24px] rotate-90" /></button>
      <h1 className="min-w-0 flex-1 truncate text-center text-[21px] font-bold tracking-[-0.03em]">{title}</h1>
      <span className="grid size-[48px] shrink-0 place-items-center">{children}</span>
    </div>
  );
}
/** A button that stays above the phone's bottom bar. */
export const stickyPhone = "max-md:fixed max-md:inset-x-[14px] max-md:bottom-[88px] max-md:z-30";

/** Offers the made-up shop while there is nothing of the owner's to show. */
export function SampleOffer({ text }: { text: string }) {
  const { activeSiteId } = useApp();
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[16px] border border-[#ead9f6] bg-[#faf4fe] px-4 py-3 text-[15px] text-ink">
      <Sparkles className="size-5 shrink-0 text-[#7a2a9b]" /><span className="mr-auto min-w-[60%] flex-1">{text}</span>
      <button type="button" onClick={() => setAtirSample(activeSiteId, true)} className="h-[38px] rounded-full bg-[#6b2190] px-4 text-[14px] font-semibold text-white">Namuna bilan ko&apos;rish</button>
    </div>
  );
}

/** Pages: 1 2 3 4 5 … 19 with arrows. */
export function Pager({ page, pages, set, total }: { page: number; pages: number; set: (page: number) => void; total: React.ReactNode }) {
  const list = pages <= 7 ? Array.from({ length: pages }, (_, index) => index + 1) : page <= 4 ? [1, 2, 3, 4, 5, 0, pages] : page >= pages - 3 ? [1, 0, pages - 4, pages - 3, pages - 2, pages - 1, pages] : [1, 0, page - 1, page, page + 1, 0, pages];
  const cell = "grid h-[40px] min-w-[40px] place-items-center rounded-[11px] border border-[#eee5f5] bg-white px-2 text-[16px] font-medium";
  return (
    <div className="flex flex-wrap items-center gap-[10px] px-[14px] py-[14px]">
      <span className="mr-auto text-[17px] text-ink">{total}</span>
      {pages > 1 ? (
        <div className="flex items-center gap-[8px]">
          <button type="button" aria-label="Oldingi sahifa" disabled={page <= 1} onClick={() => set(page - 1)} className={cn(cell, "disabled:opacity-40")}><ChevronDown className="size-[18px] rotate-90" /></button>
          {list.map((one, index) => (one ? <button key={`${one}-${index}`} type="button" aria-current={one === page ? "page" : undefined} onClick={() => set(one)} className={cn(cell, one === page && "border-transparent bg-[linear-gradient(90deg,#7a2a9b,#561874)] text-white")}>{one}</button> : <span key={`g${index}`} className="px-1 text-[#7d7590]">…</span>))}
          <button type="button" aria-label="Keyingi sahifa" disabled={page >= pages} onClick={() => set(page + 1)} className={cn(cell, "disabled:opacity-40")}><ChevronDown className="size-[18px] -rotate-90" /></button>
        </div>
      ) : null}
    </div>
  );
}

// ---- Sana ----
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
const two = (value: number) => String(value).padStart(2, "0");
export const dateText = (iso: string, year = true) => { if (!iso) return "—"; const date = new Date(iso); return `${date.getDate()} ${MONTHS[date.getMonth()]}${year ? `, ${date.getFullYear()}` : ""}`; };
export const clock = (iso: string) => { const date = new Date(iso); return `${two(date.getHours())}:${two(date.getMinutes())}`; };
export function whenText(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  const day = new Date(); day.setHours(0, 0, 0, 0);
  const diff = Math.round((day.getTime() - new Date(date).setHours(0, 0, 0, 0)) / 86_400_000);
  return `${diff === 0 ? "Bugun" : diff === 1 ? "Kecha" : dateText(iso, false)}, ${clock(iso)}`;
}
export const somText = (value: number) => `${Math.round(value).toLocaleString("ru-RU").replace(/\u00a0/g, " ")} so'm`;
export const spaced = (value: number) => Math.round(value).toLocaleString("ru-RU").replace(/\u00a0/g, " ");
export const digits = (text: string) => Number(text.replace(/\D/g, "").slice(0, 11)) || 0;
/** The time the screen opened: render code reads it instead of the clock. */
export function useNow() { const [now] = useState(() => Date.now()); return now; }
export const monthStart = (back = 0) => { const date = new Date(); date.setDate(1); date.setHours(0, 0, 0, 0); date.setMonth(date.getMonth() - back); return date.toISOString(); };

/** Goes to a page with search params kept tidy. */
export function useGo() {
  const router = useRouter();
  const pathname = usePathname();
  return (params: Record<string, string | null>, path = pathname) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(params)) if (value) next.set(key, value); else next.delete(key);
    router.push(`${path}${next.toString() ? `?${next}` : ""}`, { scroll: false });
  };
}
export { ART };

/** The mark of the way the customer pays. */
export function PayLogo({ id, size = 22 }: { id: string; size?: number }) {
  if (id === "click") return <svg viewBox="0 0 24 24" style={{ width: size, height: size }} aria-hidden><path d="M19 6.5A9 9 0 1 0 19 17.5" fill="none" stroke="#1673f2" strokeWidth="5" strokeLinecap="round" /></svg>;
  if (id === "payme") return <span aria-hidden className="grid shrink-0 place-items-center rounded-full bg-[#14b8a6] font-extrabold text-white" style={{ width: size, height: size, fontSize: size * 0.62 }}>P</span>;
  if (id === "uzum") return <span aria-hidden className="grid shrink-0 place-items-center rounded-[6px] bg-[#7000ff] font-extrabold text-white" style={{ width: size, height: size, fontSize: size * 0.6 }}>U</span>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="#2c2540" strokeWidth="1.7" style={{ width: size, height: size }} aria-hidden><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.6" /><path d="M6 9.5v5M18 9.5v5" /></svg>;
}
