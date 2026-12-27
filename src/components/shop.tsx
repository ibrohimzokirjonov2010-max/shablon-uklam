"use client";

import { CardBrands, PayIcon } from "./brand";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { billOf, giftsOf, cleanCode, codeOf, openAt, PAY, promoProblem, rateOf, rulesOf, todayNumber } from "@/lib/checkout";
import { bannerDeal, withDeals } from "@/lib/deals";
import { BookingTimes, whenWords, type Book, type When } from "./booking-times";
import { addDays, bookingOf, doctorLine, doctorOf, hoursIn, lengthOf, tashkent, timeProblem, whenLine, whenOf, type Taken } from "@/lib/booking";
import { useApp } from "@/lib/data/store";
import type { Checkout, PaymentMethod, Product, Promo, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { lineKey, needsChoice, portionPrice, priceOf, unitPrices, type Choice, colorsOf, sizesOf } from "@/lib/goods";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { PayByCard, type CardPay } from "./card-pay";
import { leftOf, soldOut } from "@/lib/stock";
import { clientStore, NO_CLIENT, patchClient } from "@/lib/xaridor";
import { cn } from "@/lib/cn";

export type ShopSite = { /** Tells whether the shop counts its goods. */ niche?: string; sections: Section[]; style: SiteStyle; products: Product[]; /** True when the site has promo codes. */ promo?: boolean; /** True when the shop takes card payments through HamyonAPI. */ card?: boolean };
type Send = { customer: string; phone: string; address?: string; note?: string; call?: boolean; pickup?: boolean; zone?: string; payment?: PaymentMethod; card?: boolean; promo?: Promo | null; when?: When; /** The doctor the visitor chose. */ doctor?: { id: string; name: string } };
type Check = { promo: Promo } | { problem: string };
type Result = { ok: true; number: string; local: boolean; /** Lets the visitor see the visit again and call it off. */ key?: string; /** Null when the payment could not be opened. */ pay?: CardPay | null } | { ok: false; text: string };
type Basket = ({ id: string; qty: number } & Choice)[];
type Line = { key: string; product: Product; qty: number; price: number; meta: string };
type Shop = { category: string; pick: (category: string) => void; count: number; service: boolean; add: (product: Product) => void; /** Puts a choice made on the page itself straight into the basket. */ put: (product: Product, choice?: Choice, qty?: number) => /** False when there is not enough of it left. */ boolean; openCart: () => void; go: (href: string, label?: string) => void; send: (form: Send, /** Lines of a design that keeps its own basket. */ given?: Basket) => Promise<Result>;
  /** For designs that show the basket on the page itself; `free` counts the gifts of the 2+1 offer. */ slug: string; /** Nothing is kept: a template being looked at. */ demo: boolean; /** The site is not on the internet yet. */ local: boolean; lines: Line[]; total: number; free: number; change: (key: string, by: number) => void; /** Puts an earlier order into the basket and opens it. */ refill: (items: ({ id: string; qty: number } & Choice)[]) => void;
  /** For designs with their own booking window: the salon's free times and a visit for one service, past the basket. */ book: Book | null; card: boolean; /** The shop has promo codes; `check` tells whether one works for this basket. */ promos: boolean; check: (code: string, phone: string, sum?: number) => Promise<Check>; visit: (product: Product, form: Send) => Promise<Result>; say: (text: string) => void };

const offered = ({ product, qty, price, meta }: Line) => ({ name: product.name, qty, price, meta, gift: product.gift });

const Ctx = createContext<Shop | null>(null);
/** The live shop; null in the editor and in previews, where nothing is sold. */
export const useShop = () => useContext(Ctx);

/** Turns a drawn button into a working one when the site is live. */
export function useAct() {
  const shop = useShop();
  return (run: (shop: Shop) => void) =>
    shop
      ? {
          role: "button",
          tabIndex: 0,
          "data-act": "",
          onClick: () => run(shop),
          onKeyDown: (event: React.KeyboardEvent) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            run(shop);
          },
        }
      : {};
}

let serial = 0;
/** Number of a trial order; real ones get theirs from the database. */
const trialNumber = () => `S${String(Date.now()).slice(-4)}${(serial += 1)}`;
const visit = (href: string) => window.location.assign(href);

const readable = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "0060ff";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 165 ? "#14161f" : "#ffffff";
};

/** Which section a menu word or a button leads to; everything else goes to the goods. */
const places: [RegExp, Section["type"][]][] = [
  [/aloqa|bog'lan|manzil|qabul|yozil|band qil/i, ["contact"]],
  [/haqi|shifokor/i, ["about"]],
  [/aksiya|chegirma/i, ["promo", "products"]],
  [/savol/i, ["faq"]],
  [/galereya|ishlar/i, ["gallery"]],
  [/bosh sahifa/i, ["header"]],
];

/** The site with today's discounts already counted in. */
export const withPrices = (site: ShopSite): ShopSite => (site.style.deals?.length ? { ...site, products: withDeals(site.products, site.style.deals) } : site);

/** Designs with their own basket button, and those that keep the visitor's details and orders on this device. */
const OWN_BUTTON = ["atir-c6", "fastfood-c6", "salon-c6", "krossovka-c6", "fastfood-c7", "stomatologiya-c6", "stomatologiya-c7", "kiyim-c6", "soat-c6", "soat-c7", "elektronika-c1", "klub-c1", "taqinchoq-c1", "uy-c1", "soat-c8", "sartarosh-c1"];
const KEEPS = ["fastfood-c6", "fastfood-c7"];

export function ShopProvider({ site, slug, local, demo, children }: { site: ShopSite; slug: string; local: boolean; /** A template being looked at: the basket works, but an order is kept nowhere. */ demo?: boolean; children: ReactNode }) {
  const { addOrder, newId, toast, promos, orders } = useApp();
  const rules = rulesOf(site.style);
  const [cart, setCart] = useState<Basket>([]);
  const [category, setCategory] = useState("");
  const [dish, setDish] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const service = site.sections.some((section) => section.type === "products" && section.data.cardStyle === "service");
  const linesOf = useCallback(
    (basket: Basket): Line[] =>
      basket.flatMap((item) => {
        const product = site.products.find((one) => one.id === item.id);
        const cost = product ? priceOf(product, item) : null;
        return product && cost ? [{ key: lineKey(item), product, qty: item.qty, ...cost }] : [];
      }),
    [site.products],
  );
  const lines = useMemo(() => linesOf(cart), [cart, linesOf]);
  const deal = bannerDeal(site.style.deals);
  const ownOffer = giftsOf(lines.map(offered)), offer = ownOffer;
  const total = lines.reduce((sum, { price, qty }) => sum + price * qty, 0) - offer.off;
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const left = (id: string, choice: Choice) => { const product = site.products.find((one) => one.id === id); return product && !local ? leftOf(site, product, choice) : Infinity; };
  const over = (count: number) => toast("info", `Omborda ${count} ta bor`);
  const change = (key: string, by: number) => {
    const line = cart.find((item) => lineKey(item) === key);
    if (line && by > 0 && line.qty + by > left(line.id, line)) { over(left(line.id, line)); return; }
    setCart((old) => old.map((item) => (lineKey(item) === key ? { ...item, qty: Math.min(99, item.qty + by) } : item)).filter((item) => item.qty > 0));
  };

  /** A trial site checks the code against the owner's list in this browser. */
  const checkLocal = (raw: string, phone: string, sum = total): Check => {
    const code = cleanCode(raw);
    const promo = promos.find((one) => one.code === code);
    const real = orders.filter((order) => order.status !== "bekor");
    const problem = promoProblem(promo, { goods: sum, used: real.filter((order) => codeOf(order) === code).length, orders: phone ? real.filter((order) => cleanPhone(order.phone) === phone).length : 0, today: todayNumber() });
    return problem ? { problem } : { promo: promo! };
  };
  const check = async (raw: string, typed: string, sum = total): Promise<Check> => {
    const phone = cleanPhone(typed);
    if (!cleanCode(raw)) return { problem: "Promokodni yozing" };
    if (local) return checkLocal(raw, phone, sum);
    const answer = await fetch("/api/promo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, code: raw, goods: sum, phone }) }).then((response) => response.json(), () => null).catch(() => null);
    return answer?.promo || answer?.problem ? answer : { problem: "Tekshirib bo'lmadi. Qayta bosing." };
  };

  // Yozilish vaqti: qoidalarni egasi kabinetda belgilaydi.
  const hours = hoursIn(site.sections);
  const taken = async (date: string) => {
    if (!local) return fetch(`/api/vaqt?slug=${slug}&kun=${date}`).then((response) => response.json()).then((answer) => (Array.isArray(answer?.taken) ? answer.taken : []), () => []);
    return orders.flatMap((order): Taken => {
      const when = order.status === "bekor" ? null : whenOf(order.note ?? "");
      const who = doctorOf(order.note ?? "", site.style.people?.doctors)?.id;
      return when?.date === date ? [[when.time, lengthOf(order.items.map((item) => site.products.find((one) => one.name === item.name))), who]] : [];
    });
  };
  const span = async (from: string, days: number): Promise<Record<string, Taken>> => {
    if (local) return Object.fromEntries(await Promise.all(Array.from({ length: days }, async (_, index) => { const date = addDays(from, index); return [date, await taken(date)] as const; })));
    const response = await fetch(`/api/vaqt?slug=${slug}&kun=${from}&kunlar=${days}`), answer = await response.json();
    if (!answer?.days) throw new Error("vaqt");
    return answer.days;
  };
  const book: Book | null = service && site.style.booking?.on ? { rules: bookingOf(site.style, hours), taken, span } : null;

  const send = async (form: Send, given?: Basket): Promise<Result> => {
    const sent = lines;
    const result = await sendOrder(form, undefined, given);
    if (result.ok && !demo && !form.call && KEEPS.includes(site.style.design ?? "")) {
      const picks = cart;
      const order = {
        number: result.number, at: new Date().toISOString(), pickup: Boolean(form.pickup), total: billOf(rules, total, Boolean(form.pickup), form.promo, form.zone).total,
        items: sent.map(({ key, product, qty, price, meta }) => ({ ...picks.find((item) => lineKey(item) === key), id: product.id, name: product.name, meta, qty, price })),
      };
      patchClient(slug, { name: form.customer.trim(), phone: showPhone(cleanPhone(form.phone) ?? "") || form.phone, pickup: Boolean(form.pickup), ...(form.pickup ? {} : { address: form.address?.trim() ?? "" }), orders: [order, ...(clientStore.read()[slug]?.orders ?? [])].slice(0, 20) });
    }
    return result;
  };
  /** `given`: a design that keeps its own basket (engraved rings) sends its lines itself. */
  const sendOrder = async (form: Send, only?: Product, given?: Basket): Promise<Result> => {
    const picks: Line[] = only ? [{ key: only.id, product: only, qty: 1, price: priceOf(only)?.price ?? 0, meta: "" }] : given ? linesOf(given) : lines;
    const offer = given ? giftsOf(picks.map(offered)) : ownOffer;
    const sum = only ? picks[0].price : given ? picks.reduce((all, { price, qty }) => all + price * qty, 0) - offer.off : total;
    if (given && picks.length !== given.length) return { ok: false, text: "Mahsulotlar yangilangan. Sahifani yangilab, qayta tanlang." };
    const phone = cleanPhone(form.phone);
    if (!form.customer.trim()) return { ok: false, text: "Ismingizni yozing" };
    if (!phone) return { ok: false, text: "Telefonni to'liq yozing: +998 90 123 45 67" };
    const note = [form.when ? whenLine(form.when.date, form.when.time) : "", form.doctor ? doctorLine(form.doctor.name) : "", form.note?.trim()].filter(Boolean).join(" ");
    if (local) {
      const wrong = form.when && book ? timeProblem(book.rules, await taken(form.when.date), { ...form.when, minutes: lengthOf(picks.map((line) => line.product)), ...tashkent(), who: form.doctor?.id, team: site.style.people?.doctors.length }) : "";
      if (wrong) return { ok: false, text: `${wrong}. Boshqasini tanlang.` };
      if (demo) { if (!form.call && !only) setCart([]); return { ok: true, number: trialNumber(), local: true }; }
      // Baza hali ulanmagan: buyurtma faqat shu brauzerdagi kabinetga tushadi.
      const found = form.promo && !form.call ? checkLocal(form.promo.code, phone, sum) : null;
      if (found && "problem" in found) return { ok: false, text: found.problem };
      const bill = billOf(rules, sum, Boolean(form.pickup), found?.promo, form.zone);
      const number = trialNumber();
      addOrder({
        id: newId("o"), number, customer: form.customer.trim(), phone: showPhone(phone), address: form.pickup ? "" : [form.zone, form.address?.trim()].filter(Boolean).join(", "), note,
        payment: form.payment ?? "naqd", status: form.when && book?.rules.auto ? "jarayonda" : "yangi", time: "", at: new Date().toISOString(), total: form.call ? 0 : service ? sum : bill.total,
        items: form.call
          ? [{ name: "Qayta qo'ng'iroq so'rovi", qty: 1, price: 0, image: "", meta: "" }]
          : [...picks.map(({ product, qty, price, meta }) => ({ name: product.name, qty, price, image: product.image, meta })), ...(service ? [] : [...offer.items.map((item) => ({ ...item, image: picks.find((line) => line.product.name === item.name)?.product.image ?? "" })), ...offer.extra, ...bill.extra])],
      });
      if (!form.call && !only) setCart([]);
      return { ok: true, number, local: true };
    }
    const response = await fetch("/api/buyurtma", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, items: form.call ? [] : only ? [{ id: only.id, qty: 1 }] : given ?? cart, customer: form.customer, phone, address: form.address, note, call: form.call, pickup: form.pickup, zone: form.zone, payment: form.payment, card: form.card, promo: form.promo?.code }),
    }).catch(() => null);
    const answer = await response?.json().catch(() => null);
    if (response?.ok) {
      if (!form.call && !only) setCart([]);
      return { ok: true, number: String(answer?.number ?? ""), local: false, key: answer?.key || undefined, pay: answer?.pay };
    }
    if (answer?.error === "items") return { ok: false, text: "Mahsulotlar yangilangan. Sahifani yangilab, qayta tanlang." };
    if (answer?.error === "stock") return { ok: false, text: String(answer.text) };
    if (answer?.error === "time") return { ok: false, text: `${String(answer.text)}. Boshqasini tanlang.` };
    if (answer?.error === "promo") return { ok: false, text: String(answer.text) };
    if (answer?.error === "min" || answer?.error === "zone") return { ok: false, text: "Yetkazish shartlari o'zgargan. Sahifani yangilab, qayta urinib ko'ring." };
    if (answer?.error === "limit") return { ok: false, text: "Juda ko'p urinish. Telefon orqali bog'laning." };
    return { ok: false, text: "Yuborilmadi. Internetni tekshirib qayta bosing yoki telefon qiling." };
  };

  const go = (href: string, label = "") => {
    if (/^(tel|mailto):/.test(href)) { visit(href); return; }
    if (/^https?:\/\//.test(href)) { window.open(href, "_blank", "noopener"); return; }
    const types = places.find(([test]) => test.test(label))?.[1] ?? places.find(([test]) => test.test(href))?.[1] ?? ["products"];
    const target = types.map((type) => site.sections.find((section) => section.type === type && !section.hidden)).find(Boolean) ?? site.sections.find((section) => section.type === "products");
    document.getElementById(`canvas-${target?.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const put = (product: Product, choice: Choice = {}, qty = 1) => {
    const line = { id: product.id, ...choice };
    const key = lineKey(line);
    const can = left(product.id, choice);
    if (can <= 0) { toast("info", `${product.name} tugagan`); return false; }
    if ((cart.find((item) => lineKey(item) === key)?.qty ?? 0) + qty > can) { over(can); return false; }
    setCart((old) =>
      old.some((item) => lineKey(item) === key)
        ? old.map((item) => (lineKey(item) === key ? { ...item, qty: service ? 1 : Math.min(99, item.qty + qty) } : item))
        : [...old, { ...line, qty }],
    );
    if (service) setOpen(true);
    // There the photo flies into the basket and the bar shows the sum.
    else if (!["fastfood-c7", "kiyim-c6", "soat-c6", "soat-c7", "elektronika-c1"].includes(site.style.design ?? "")) toast("success", `${product.name} savatga qo'shildi`);
    return true;
  };
  const call = `tel:${site.sections.find((section) => section.type === "contact")?.data.phone ?? ""}`.replace(/[^\d+tel:]/g, "");
  const gone = useMemo(() => (local ? [] : site.products.filter((one) => one.active && soldOut(site, one)).map((one) => CSS.escape(one.id))), [site, local]);
  const add = (product: Product) => (!local && soldOut(site, product) ? toast("info", `${product.name} tugagan`) : product.offline ? go(call) : needsChoice(product) && !service ? setDish(product) : put(product));
  const refill = (items: ({ id: string; qty: number } & Choice)[]) => {
    const kept = items.flatMap(({ id, qty, portion, extras, color }) => {
      const product = site.products.find((one) => one.id === id && one.active);
      const choice = { ...(portion ? { portion } : {}), ...(extras?.length ? { extras } : {}), ...(color ? { color } : {}) };
      const can = product && priceOf(product, choice) ? Math.min(qty, left(id, choice)) : 0;
      return can > 0 ? [{ id, qty: can, ...choice }] : [];
    });
    if (!kept.length) { toast("info", "Bu taomlar hozir menyuda yo'q"); return; }
    setCart(kept);
    setOpen(true);
  };
  const pick = (title: string) => {
    setCategory(title);
    go("", "Katalog");
  };

  return (
    <Ctx.Provider value={{ category, pick, count, service, add, put, openCart: () => setOpen(true), go, send, slug, demo: Boolean(demo), local, lines, total, free: offer.items.reduce((sum, item) => sum + item.qty, 0), change, refill, book, card: !local && Boolean(site.card), promos: local ? promos.some((one) => one.active) : Boolean(site.promo), check, visit: (product, form) => sendOrder(form, product), say: (text) => toast("success", text) }}>
      {deal ? <p className="px-4 py-2.5 text-center text-[15px] font-semibold leading-snug" style={{ background: site.style.primary, color: readable(site.style.primary) }}>{deal.title}: {deal.category ? `${deal.category.toLowerCase()} uchun` : "hamma mahsulotga"} −{deal.percent}%, {deal.to.slice(0, 5)} gacha</p> : null}
      {gone.length ? <style>{`${gone.map((id) => `[data-pid="${id}"][data-cat],[data-good="${id}"]`).join(",")}{position:relative;opacity:.6}${gone.map((id) => `[data-pid="${id}"][data-cat]::after,[data-good="${id}"]::after`).join(",")}{content:"Tugagan";position:absolute;z-index:3;left:8px;top:8px;border-radius:8px;background:#14161f;color:#fff;font:600 13px/1 inherit;padding:7px 10px}`}</style> : null}
      {children}
      {count && !open && !OWN_BUTTON.includes(site.style.design ?? "") ? (
        <button type="button" onClick={() => setOpen(true)} className="fixed bottom-4 left-1/2 z-40 flex h-[54px] -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full px-6 text-[16px] font-semibold shadow-[0_12px_34px_rgba(10,20,60,.3)]" style={{ background: site.style.primary, color: readable(site.style.primary) }}>
          <ShoppingCart className="size-5" /> {service ? "Yozilish" : "Savat"} ({count}) {total ? <span>{money(total, site.style.currency)}</span> : null}
        </button>
      ) : null}
      {dish ? <DishSheet left={(choice) => left(dish.id, choice)} product={dish} style={site.style} onClose={() => setDish(null)} onAdd={(choice, qty) => { put(dish, choice, qty); setDish(null); }} /> : null}
      {open ? <Cart client={KEEPS.includes(site.style.design ?? "") ? clientStore.read()[slug] ?? NO_CLIENT : NO_CLIENT} card={!local && Boolean(site.card)} style={site.style} rules={rules} promos={local ? promos.some((one) => one.active) : Boolean(site.promo)} check={check} service={service} demo={demo} book={book} lines={lines} total={total} change={change} send={send} onClose={() => setOpen(false)} /> : null}
    </Ctx.Provider>
  );
}

const input = "h-[48px] w-full rounded-[12px] border border-[#cfd6e4] bg-white px-4 text-[16px] text-[#14161f] outline-none focus:border-[#14161f]";

function Cart({ client, card, style, rules, promos, check, service, demo, book, lines, total, change: setQty, send, onClose }: { /** What the visitor left here before. */ client: { name: string; phone: string; address: string; pickup?: boolean }; card: boolean; style: SiteStyle; rules: Checkout; promos: boolean; check: (code: string, phone: string) => Promise<Check>; service: boolean; demo?: boolean; book: Book | null; lines: Line[]; total: number; change: (key: string, by: number) => void; send: Shop["send"]; onClose: () => void }) {
  const [form, setForm] = useState({ customer: client.name, phone: client.phone, address: client.address, note: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ number: string; local: boolean; pay?: CardPay | null } | null>(null);
  const [pickup, setPickup] = useState(!service && (!rules.delivery || (rules.pickup && Boolean(client.pickup))));
  const [zone, setZone] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>(rules.pay[0] ?? "naqd");
  // Narxi aniq bo'lgan buyurtmani hozir karta orqali to'lash mumkin.
  const cardOk = card && total > 0 && lines.every(({ product, price }) => price > 0 && !product.from && !product.hidePrice);
  const [byCard, setByCard] = useState(false);
  const ways: PaymentMethod[] = cardOk ? rules.pay.filter((one) => one !== "karta") : rules.pay;
  const payNow = cardOk && (byCard || !ways.length);
  const [when, setWhen] = useState<When>({ date: "", time: "" });
  const [again, setAgain] = useState(0);
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState<Promo | null>(null);
  const change = (key: string, by: number) => { setQty(key, by); setError(""); };
  const offer = giftsOf(lines.map(offered));
  const bill = billOf(rules, total, pickup, promo, zone);
  const rate = rateOf(rules, zone);
  const short = !service && !pickup && total < rules.min ? rules.min - total : 0;
  const closed = !service && openAt(rules.hours) === false;
  const main = { background: style.primary, color: readable(style.primary) };
  const mark = (on: boolean) => (on ? { borderColor: style.primary, background: `color-mix(in srgb, ${style.primary} 9%, white)` } : undefined);
  const apply = async () => {
    const answer = await check(code, form.phone);
    if ("problem" in answer) { setPromo(null); setError(answer.problem); return; }
    setPromo(answer.promo);
    setError("");
  };
  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [key]: event.target.value });
    setError("");
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!form.customer.trim()) { setError("Ismingizni yozing"); return; }
    if (book && !when.time) { setError("Kun va vaqtni tanlang"); return; }
    if (!service && !pickup && rules.zones.length && !zone) { setError("Hududni tanlang"); return; }
    if (!service && !pickup && !form.address.trim()) { setError("Yetkazish manzilini yozing"); return; }
    if (short) { setError(`Yetkazish ${money(rules.min, style.currency)} dan. Yana ${money(short, style.currency)}lik tanlang.`); return; }
    setBusy(true);
    const result = await send({ ...form, pickup, zone: pickup ? "" : zone, payment, card: payNow, promo, when: book ? when : undefined });
    setBusy(false);
    if (result.ok) setDone(result);
    else { setError(result.text); if (book) { setWhen((old) => ({ ...old, time: "" })); setAgain((old) => old + 1); } }
  };
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0b1020]/50" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-label={service ? "Yozilish" : "Savat"} onClick={(event) => event.stopPropagation()} className="flex h-full w-full max-w-[440px] flex-col bg-white text-[#14161f] shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#e6eaf2] px-5 py-4">
          <h2 className="text-[21px] font-bold">{done?.pay ? "To'lov" : done ? "Qabul qilindi" : service ? "Yozilish" : "Savat"}</h2>
          <button type="button" aria-label="Yopish" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-slate-100"><X className="size-5" /></button>
        </header>
        {done?.pay ? <PayByCard first={done.pay} number={done.number} word={service ? "Yozilish" : "Buyurtma"} main={main} close={onClose} /> : done ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <CheckCircle2 className="size-16 text-[#0f9d4c]" />
            <p className="mt-4 text-[20px] font-bold">{book ? "Yozildingiz," : service ? "Arizangiz" : "Buyurtmangiz"} №{done.number}</p>
            {book && when.time ? <p className="mt-2 text-[18px] font-semibold">{whenWords(when)}</p> : null}
            <p className="mt-2 text-[16px] leading-relaxed text-[#4a5468]">
              {done.pay === null ? "Karta orqali to'lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. " : ""}{demo ? "Bu namuna: buyurtma hech kimga yuborilmadi. O'z saytingizda u panelingizga tushadi." : done.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin mijozlar buyurtmasi panelingizga tushadi." : book?.rules.auto ? "Sizni shu vaqtda kutamiz." : `Tez orada ${showPhone(cleanPhone(form.phone))} raqamiga qo'ng'iroq qilamiz.`}
            </p>
            <button type="button" onClick={onClose} className="mt-6 h-[50px] w-full rounded-[13px] text-[17px] font-semibold" style={main}>Yopish</button>
          </div>
        ) : lines.length ? (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {lines.map(({ key, product, qty, price, meta }) => {
                  return (
                    <li key={key} className="flex items-center gap-3">
                      {product.image ? <img src={product.image} alt="" className="size-[60px] shrink-0 rounded-[11px] bg-[#f1f2f4] object-cover" /> : <span aria-hidden className="grid size-[60px] shrink-0 place-items-center rounded-[11px] bg-[#f1f2f4] text-[24px] font-bold text-[#7c879c]">{product.name.charAt(0)}</span>}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[15.5px] font-semibold">{product.name}</div>
                        {meta ? <div className="text-[13.5px] text-[#4a5468]">{meta}</div> : null}
                        <div className="text-[14.5px] text-[#4a5468]">{price ? money(price * qty, style.currency) : "Narxini so'rang"}</div>
                      </div>
                      {service ? (
                        <button type="button" aria-label={`${product.name}: olib tashlash`} onClick={() => change(key, -qty)} className="grid size-10 place-items-center rounded-full text-[#8a1c28] hover:bg-red-50"><Trash2 className="size-[18px]" /></button>
                      ) : (
                        <span className="flex items-center rounded-full border border-[#dbe1ec]">
                          <button type="button" aria-label="Kamaytirish" onClick={() => change(key, -1)} className="grid size-10 place-items-center">{qty > 1 ? <Minus className="size-4" /> : <Trash2 className="size-4" />}</button>
                          <b className="min-w-5 text-center text-[15px]">{qty}</b>
                          <button type="button" aria-label="Ko'paytirish" onClick={() => change(key, 1)} className="grid size-10 place-items-center"><Plus className="size-4" /></button>
                        </span>
                      )}
                    </li>
                  );
                })}
                {offer.items.map((item) => { const image = lines.find((line) => line.product.name === item.name)?.product.image; return <li key={`sovga-${item.name}-${item.meta}`} data-sovga className="flex items-center gap-3">{image ? <img src={image} alt="" className="size-[60px] shrink-0 rounded-[11px] bg-[#f1f2f4] object-cover" /> : null}<div className="min-w-0 flex-1"><div className="truncate text-[15.5px] font-semibold">{item.name}</div><div className="text-[14.5px] font-semibold text-[#0a6b35]">+{item.qty} sovg&apos;a</div></div><b className="text-[15px]">Bepul</b></li>; })}
              </ul>
              <div className="mt-5 space-y-3 border-t border-[#e6eaf2] pt-5">
                {closed ? <p className="rounded-[11px] bg-[#fff3d9] px-4 py-2.5 text-[14.5px] text-[#7a4b00]">Hozir yopiqmiz. Buyurtmangiz ochilganda tayyorlanadi.</p> : null}
                {!service && rules.delivery && rules.pickup ? <div role="group" aria-label="Olish usuli" className="grid grid-cols-2 gap-2">{([[false, "Yetkazib berish"], [true, "Olib ketish"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={pickup === value} onClick={() => { setPickup(value); setError(""); }} className="h-[48px] rounded-[12px] border border-[#cfd6e4] text-[15px] font-semibold" style={mark(pickup === value)}>{label}</button>)}</div> : null}
                {book ? <BookingTimes book={book} minutes={lengthOf(lines.map((line) => line.product))} value={when} set={(next) => { setWhen(next); setError(""); }} main={main} again={again} /> : null}
                <input name="ism" aria-label="Ismingiz" autoComplete="name" placeholder="Ismingiz" value={form.customer} onChange={set("customer")} className={input} />
                <input name="telefon" aria-label="Telefon" autoComplete="tel" {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} className={input} />
                {!service && !pickup && rules.zones.length ? <select name="tuman" aria-label="Tuman" value={zone} onChange={(event) => { setZone(event.target.value); setError(""); }} className={input}><option value="">Hududni tanlang</option>{rules.zones.map((one) => <option key={one}>{one}</option>)}</select> : null}
                {!service && pickup && rules.points?.length ? <div className="rounded-[12px] bg-[#f3f5f9] px-4 py-3 text-[15px] leading-snug">{rules.points.map((one) => <p key={one.name + one.address}><b>{one.name}.</b> {one.address}</p>)}</div> : null}
                {service || pickup ? null : <input name="manzil" aria-label="Yetkazish manzili" autoComplete="street-address" placeholder="Yetkazish manzili" value={form.address} onChange={set("address")} className={input} />}
                <textarea name="izoh" aria-label="Izoh" placeholder={service && !book ? "Qulay kun va vaqt" : "Izoh (ixtiyoriy)"} value={form.note} onChange={set("note")} className={cn(input, "h-[76px] resize-none py-3")} />
                {cardOk || (!service && rules.pay.length > 1) ? <div role="group" aria-label="To'lov turi"><div className="mb-2 text-[15px] font-semibold">To&apos;lov turi</div><div className="flex flex-wrap gap-2">{cardOk ? <button type="button" data-pay="hozir" aria-pressed={payNow} onClick={() => setByCard(true)} className="flex h-[46px] items-center gap-2 rounded-[12px] border border-[#cfd6e4] px-3.5 text-[15px] font-semibold" style={mark(payNow)}><PayIcon id="karta" size={24} />Karta orqali hozir</button> : null}{service ? <button type="button" data-pay="joyida" aria-pressed={!payNow} onClick={() => setByCard(false)} className="h-[44px] rounded-[12px] border border-[#cfd6e4] px-4 text-[15px] font-semibold" style={mark(!payNow)}>Joyida</button> : ways.map((one) => <button key={one} type="button" data-pay={one} aria-pressed={!payNow && payment === one} onClick={() => { setPayment(one); setByCard(false); }} className="flex h-[46px] items-center gap-2 rounded-[12px] border border-[#cfd6e4] px-3.5 text-[15px] font-semibold" style={mark(!payNow && payment === one)}><PayIcon id={one} size={24} />{PAY[one]}</button>)}</div></div> : null}
                {!service && promos ? <div className="flex gap-2"><input name="promokod" aria-label="Promokod" autoComplete="off" placeholder="Promokod" value={code} onChange={(event) => { setCode(event.target.value.toUpperCase()); setPromo(null); setError(""); }} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void apply(); } }} className={input} /><button type="button" data-promo disabled={!code.trim()} onClick={apply} className="h-[48px] shrink-0 rounded-[12px] border border-[#cfd6e4] px-4 text-[15px] font-semibold disabled:opacity-50">{promo ? "Qo'llandi" : "Qo'llash"}</button></div> : null}
              </div>
            </div>
            <footer className="border-t border-[#e6eaf2] px-5 pb-5 pt-4">
              {error ? <p role="alert" className="mb-3 rounded-[11px] bg-[#fdecee] px-4 py-2.5 text-[14.5px] font-medium text-[#a01525]">{error}</p> : null}
              {!service && (bill.extra.length || offer.off) ? <div className="mb-2 space-y-1 text-[14.5px] text-[#4a5468]">{[{ name: "Tanlanganlar", price: total + offer.off, meta: "" }, ...offer.extra, ...bill.extra].map((item) => <div key={item.name} className="flex justify-between gap-3"><span>{item.name}</span><span className="whitespace-nowrap">{item.price ? money(item.price, style.currency) : item.meta}</span></div>)}</div> : null}
              {!service && !pickup && rate.free && rate.price && total < rate.free ? <p className="mb-2 text-[14px] text-[#4a5468]">{money(rate.free, style.currency)} dan yetkazish bepul.</p> : null}
              {total ? <div className="mb-3 flex items-baseline justify-between text-[16px]"><span className="text-[#4a5468]">{service ? "Boshlang'ich narx" : "Jami"}</span><b className="text-[20px]">{money(service ? total : bill.total, style.currency)}</b></div> : null}
              <button type="submit" disabled={busy} className="flex h-[54px] w-full items-center justify-center gap-3 rounded-[14px] text-[17.5px] font-semibold disabled:opacity-60" style={main}>{busy ? "Yuborilmoqda..." : service ? "Yozilish" : payNow ? "To'lovga o'tish" : "Buyurtma berish"} <ArrowRight className="size-5" /></button>
              <p className="mt-2.5 text-center text-[13.5px] text-[#4a5468]">{payNow ? <span className="flex flex-col items-center gap-2"><CardBrands height={14} />Karta raqami keyingi oynada chiqadi.</span> : <>To&apos;lov {service ? "joyida" : "mahsulotni olganda"}.</>}</p>
            </footer>
          </form>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingCart className="size-12 text-[#9aa5ba]" strokeWidth={1.5} />
            <p className="mt-4 text-[18px] font-semibold">{service ? "Xizmat tanlanmagan" : "Savat bo'sh"}</p>
            <button type="button" onClick={onClose} className="mt-5 h-[48px] rounded-[13px] px-7 text-[16px] font-semibold" style={main}>{service ? "Xizmat tanlash" : "Mahsulot tanlash"}</button>
          </div>
        )}
      </section>
    </div>
  );
}

/** Portion, extras and the number of pieces of one dish. */
function DishSheet({ left, product, style, onClose, onAdd }: { left: (choice: Choice) => number; product: Product; style: SiteStyle; onClose: () => void; onAdd: (choice: Choice, qty: number) => void }) {
  const [portion, setPortion] = useState(product.portions?.[0]?.name);
  const [extras, setExtras] = useState<string[]>([]);
  const [color, setColor] = useState("");
  const colors = colorsOf(product);
  const [qty, setQty] = useState(1);
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean);
  const [photo, setPhoto] = useState(0);
  const cost = priceOf(product, { portion, extras, color });
  const wait = colors.length > 0 && !color;
  const can = left({ portion, color: color || undefined });
  const units = unitPrices(product);
  const mark = { borderColor: style.primary, background: `color-mix(in srgb, ${style.primary} 8%, white)` };
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0b1020]/55 sm:items-center sm:p-4" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-label={product.name} onClick={(event) => event.stopPropagation()} className="flex max-h-[92dvh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[22px] bg-white text-[#14161f] shadow-2xl sm:rounded-[22px]">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="relative">
            {photos.length ? <img src={photos[photo]} alt="" className="h-[230px] w-full bg-[#f1f2f4] object-cover" /> : <div className="h-[64px]" />}
            <button type="button" aria-label="Yopish" onClick={onClose} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white shadow"><X className="size-5" /></button>
            {photos.length > 1 ? <div className="absolute bottom-3 left-3 flex gap-2">{photos.map((image, index) => <button key={index} type="button" aria-label={`${index + 1}-rasm`} onClick={() => setPhoto(index)} className="size-[46px] overflow-hidden rounded-[10px] border-2 border-white" style={photo === index ? { borderColor: style.primary } : undefined}><img src={image} alt="" className="size-full object-cover" /></button>)}</div> : null}
          </div>
          <div className="space-y-5 p-5">
            <div><h2 className="text-[22px] font-bold">{product.name}</h2>{product.description ? <p className="mt-1 text-[15px] text-[#4a5468]">{product.description}</p> : null}{product.prep ? <p className="mt-1.5 text-[14px] text-[#4a5468]">Tayyorlash: {product.prep}</p> : null}</div>
            {product.portions?.length ? (
              <fieldset className="space-y-2"><legend className="mb-2 text-[16px] font-bold">Hajmi</legend>
                {product.portions.map((item) => <label key={item.name} className="flex min-h-[50px] cursor-pointer items-center gap-3 rounded-[12px] border border-[#dbe1ec] px-4" style={portion === item.name ? mark : undefined}><input type="radio" name="hajm" checked={portion === item.name} onChange={() => setPortion(item.name)} style={{ accentColor: style.primary }} className="size-5" /><span className="flex-1 py-2 text-[16px]">{item.name}{units.filter((one) => one.name === item.name).map((one) => <span key={one.name} className="block text-[13.5px] text-[#4a5468]">1 ml: {money(one.unit, style.currency)}{one.save ? <b className="ml-2 whitespace-nowrap font-semibold text-[#0a7a38]">{one.save}% foyda</b> : null}</span>)}</span><b className="text-[15px]">{money(portionPrice(product, item), style.currency)}</b></label>)}
              </fieldset>
            ) : null}
            {sizesOf(product).length ? (
              <fieldset><legend className="mb-2 text-[16px] font-bold">O&apos;lchamni tanlang</legend>
                <div className="flex flex-wrap gap-2">{sizesOf(product).map((size) => <label key={size} className="relative grid min-h-[48px] min-w-[52px] cursor-pointer place-items-center rounded-[12px] border border-[#dbe1ec] px-3 text-[16px] font-semibold focus-within:outline focus-within:outline-2" style={portion === size ? mark : undefined}><input type="radio" name="olcham" value={size} checked={portion === size} onChange={() => setPortion(size)} className="absolute inset-0 cursor-pointer opacity-0" />{size}</label>)}</div>
              </fieldset>
            ) : null}
            {colors.length ? (
              <fieldset><legend className="mb-2 text-[16px] font-bold">Rangni tanlang</legend>
                <div className="flex flex-wrap gap-2">{colors.map((one) => <label key={one} className="relative grid min-h-[48px] min-w-[52px] cursor-pointer place-items-center rounded-[12px] border border-[#dbe1ec] px-4 text-[16px] font-semibold focus-within:outline focus-within:outline-2" style={color === one ? mark : undefined}><input type="radio" name="rang" value={one} checked={color === one} onChange={() => setColor(one)} className="absolute inset-0 cursor-pointer opacity-0" />{one}</label>)}</div>
              </fieldset>
            ) : null}
            {product.extras?.length ? (
              <fieldset className="space-y-2"><legend className="mb-2 text-[16px] font-bold">Qo&apos;shimchalar</legend>
                {product.extras.map((item) => { const on = extras.includes(item.name); return <label key={item.name} className="flex min-h-[50px] cursor-pointer items-center gap-3 rounded-[12px] border border-[#dbe1ec] px-4" style={on ? mark : undefined}><input type="checkbox" checked={on} onChange={() => setExtras(on ? extras.filter((name) => name !== item.name) : [...extras, item.name])} style={{ accentColor: style.primary }} className="size-5" /><span className="flex-1 text-[16px]">{item.name}</span><b className="text-[15px]">+{money(item.price, style.currency)}</b></label>; })}
              </fieldset>
            ) : null}
          </div>
        </div>
        <footer className="flex items-center gap-3 border-t border-[#e6eaf2] p-4">
          <span className="flex items-center rounded-full border border-[#dbe1ec]"><button type="button" aria-label="Kamaytirish" onClick={() => setQty(Math.max(1, qty - 1))} className="grid size-11 place-items-center"><Minus className="size-4" /></button><b className="min-w-6 text-center">{qty}</b><button type="button" aria-label="Ko'paytirish" disabled={qty >= can} onClick={() => setQty(Math.min(99, qty + 1))} className="grid size-11 place-items-center"><Plus className="size-4" /></button></span>
          <button type="button" data-dish-add disabled={!cost || wait || can <= 0} onClick={() => onAdd({ portion, extras, color: color || undefined }, Math.min(qty, can))} className="flex h-[52px] min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] px-3 text-[16px] font-semibold" style={{ background: style.primary, color: readable(style.primary) }}>{cost && wait ? "Rangni tanlang" : can <= 0 ? "Bu tugagan" : cost ? <>Savatga {cost.price ? money(cost.price * qty, style.currency) : ""}</> : sizesOf(product).length ? "O'lchamni tanlang" : "Savatga"}</button>
        </footer>
      </section>
    </div>
  );
}

/** Working "call me back" form of the contact section. */
export function CallForm({ shop, note, label, buttonStyle }: { shop: Shop; note: boolean; label: string; buttonStyle: React.CSSProperties }) {
  const [form, setForm] = useState({ customer: "", phone: "", note: "" });
  const [state, setState] = useState<{ good: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const box = "w-full min-w-0 rounded-[8px] border border-line bg-white px-[11px] text-[12px] text-ink outline-none focus:border-[var(--site)]";
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await shop.send({ ...form, call: true });
    setBusy(false);
    setState(result.ok ? { good: true, text: result.local ? "Sinov so'rovi kabinetingizga tushdi." : "Rahmat! Tez orada qo'ng'iroq qilamiz." } : { good: false, text: result.text });
    if (result.ok) setForm({ customer: "", phone: "", note: "" });
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="mt-[8px] flex gap-[10px]">
        <input name="aloqa-ism" aria-label="Ismingiz" autoComplete="name" placeholder="Ismingiz" value={form.customer} onChange={(event) => setForm({ ...form, customer: event.target.value })} className={cn(box, "h-[32px]")} />
        <input name="aloqa-telefon" aria-label="Telefon" autoComplete="tel" {...phoneField(form.phone, (phone) => setForm((old) => ({ ...old, phone })))} className={cn(box, "h-[32px]")} />
      </div>
      {note ? <textarea name="aloqa-izoh" aria-label="Izoh" placeholder="Izoh (ixtiyoriy)" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} className={cn(box, "mt-[9px] block h-[44px] resize-none py-[8px]")} /> : null}
      {state ? <p role="status" className={cn("mt-[8px] text-[12px] font-medium", state.good ? "text-[#0a7a38]" : "text-[#b3142a]")}>{state.text}</p> : null}
      <button type="submit" disabled={busy} className="mt-[10px] flex h-[35px] w-full items-center justify-center gap-[12px] text-[13px] font-medium disabled:opacity-60" style={buttonStyle}>{busy ? "Yuborilmoqda..." : label} <ArrowRight className="size-[16px]" /></button>
    </form>
  );
}
