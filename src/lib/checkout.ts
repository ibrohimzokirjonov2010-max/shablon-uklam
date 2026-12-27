import { som } from "@/lib/format";
import type { Checkout, Order, OrderItem, PaymentMethod, Promo } from "@/lib/data/types";

/** How a site takes orders: delivery, payment, hours and promo codes. The site and the server count with the same code. */

export const PAY: Record<PaymentMethod, string> = { naqd: "Naqd pul", click: "Click", payme: "Payme", uzum: "Uzum Pay", karta: "Karta" };
export const PAYS = Object.keys(PAY) as PaymentMethod[];

export const plainRules: Checkout = { delivery: true, pickup: false, price: 0, min: 0, free: 0, zones: [], pay: ["naqd"], hours: [] };
export const rulesOf = (style: { checkout?: Checkout } | undefined): Checkout => ({ ...plainRules, ...style?.checkout });

const FEE = "Yetkazib berish";
const CODE = "Promokod: ";
const GIFT = "2+1 aksiya";
/** False for the delivery, promo-code and offer lines of an order. */
export const isDish = (item: Pick<OrderItem, "name">) => item.name !== FEE && item.name !== GIFT && !item.name.startsWith(CODE);
export const dishesOf = (order: Order) => order.items.filter(isDish);
export const codeOf = (order: Order) => order.items.find((item) => item.name.startsWith(CODE))?.name.slice(CODE.length) ?? "";
export const codeLine = (code: string) => CODE + code;

export const cleanCode = (value: unknown) => (typeof value === "string" ? value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24) : "");

export const dayNumber = (text: string) => Number(text.split(".").reverse().join("")) || 0;
/** Today in Tashkent as 20261218, whatever clock the server has. */
export const todayNumber = (now = new Date()) => Number(new Date(now.getTime() + 5 * 3_600_000).toISOString().slice(0, 10).replace(/-/g, ""));

/** Why the code cannot be used now; "" when it can. */
export function promoProblem(promo: Promo | undefined, { goods, used, orders, today }: { goods: number; used: number; orders: number; today: number }) {
  if (!promo || !promo.active) return "Bunday promokod yo'q";
  if (dayNumber(promo.from) > today) return `Promokod ${promo.from} dan ishlaydi`;
  if (dayNumber(promo.to) < today) return "Promokod muddati tugagan";
  if (promo.limit > 0 && used >= promo.limit) return "Promokod tugagan";
  if (goods < promo.minOrder) return `Promokod ${som(promo.minOrder)} dan ishlaydi`;
  if (promo.newOnly && orders > 0) return "Promokod faqat birinchi buyurtma uchun";
  return "";
}

/**
 * The 2+1 offer: two pieces of one dish bring a third one as a gift; pieces left without a pair are gathered in threes, the cheapest of three is free.
 * `items` are the free pieces for the kitchen, `off` is what the threes take off the sum. The site and the server count with this same code.
 */
export function giftsOf(lines: { name: string; qty: number; price: number; meta: string; gift?: boolean }[]) {
  const items: { name: string; qty: number; price: number; meta: string }[] = [], single: number[] = [];
  for (const line of lines) {
    if (!line.gift || !line.price) continue;
    const free = Math.floor(line.qty / 2);
    if (free) items.push({ name: line.name, qty: free, price: 0, meta: [line.meta, "2+1 sovg'a"].filter(Boolean).join(", ") });
    if (line.qty % 2) single.push(line.price);
  }
  const off = single.sort((a, b) => b - a).reduce((sum, price, index) => (index % 3 === 2 ? sum + price : sum), 0);
  return { items, off, extra: off ? [{ name: GIFT, qty: 1, price: -off, image: "", meta: "" }] : [] };
}

/** Delivery price and free limit of one zone. */
export function rateOf(rules: Checkout, zone = "") {
  const own = rules.rates?.find((one) => one.on && one.name === zone);
  return own ? { price: own.price, free: own.free } : { price: rules.price, free: rules.free };
}

/** The delivery and discount lines that follow the dishes, and the sum to pay. */
export function billOf(rules: Checkout, goods: number, pickup: boolean, promo?: Promo | null, zone = "") {
  const rate = rateOf(rules, zone);
  const off = !promo || promo.type === "yetkazish" ? 0 : promo.type === "foiz" ? Math.min(goods, Math.round((goods * promo.value) / 10_000) * 100) : Math.min(goods, promo.value);
  const ride = pickup || !goods || (rate.free > 0 && goods >= rate.free) || promo?.type === "yetkazish" ? 0 : rate.price;
  const extra: OrderItem[] = [];
  if (ride) extra.push({ name: FEE, qty: 1, price: ride, image: "", meta: "" });
  if (promo) extra.push({ name: codeLine(promo.code), qty: 1, price: -off, image: "", meta: promo.type === "yetkazish" ? "Bepul yetkazish" : "" });
  return { off, ride, extra, total: goods - off + ride };
}

export const DAYS = ["Dushanba – Juma", "Shanba", "Yakshanba"] as const;
/** "Dush–Jum 09:00 – 23:00, Shan 09:00 – 24:00, Yak yopiq" for the contact section. */
export function hoursText(hours: [string, string][]) {
  if (hours.length !== 3) return "";
  const text = ([from, to]: [string, string]) => (from && to ? `${from} – ${to}` : "yopiq");
  const [work, sat, sun] = hours.map(text);
  if (work === sat && sat === sun) return `Har kuni, ${work}`;
  if (work === sat) return `Dush–Shan ${work}, Yak ${sun}`;
  if (sat === sun) return `Dush–Jum ${work}, Shan–Yak ${sat}`;
  return `Dush–Jum ${work}, Shan ${sat}, Yak ${sun}`;
}

/** Null when the hours are not set by day. */
/** The shop's clock, whatever clock the visitor has. */
const here = (now: Date) => { const there = new Date(now.getTime() + 5 * 3_600_000); return { day: there.getUTCDay(), at: there.getUTCHours() * 60 + there.getUTCMinutes() }; };
export function openAt(hours: [string, string][], now = new Date()) {
  if (hours.length !== 3) return null;
  const minutes = (text: string) => Number(text.slice(0, 2)) * 60 + Number(text.slice(3, 5));
  const of = (day: number) => hours[day === 6 ? 1 : day === 0 ? 2 : 0];
  const { day, at } = here(now);
  const [from, to] = of(day);
  if (from && to && at >= minutes(from) && (minutes(to) <= minutes(from) || at < minutes(to))) return true;
  // Kechagi ish kuni yarim tundan oshgan bo'lishi mumkin.
  const [late, end] = of((day + 6) % 7);
  return Boolean(late && end && minutes(end) < minutes(late) && at < minutes(end));
}

/** "10:00 – 23:00" against the clock: null when the hours cannot be read. */
export function openNow(hours: string) {
  const match = /(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})/.exec(hours);
  if (!match) return null;
  const [from, to] = [Number(match[1]) * 60 + Number(match[2]), Number(match[3]) * 60 + Number(match[4])];
  const { at } = here(new Date());
  return to > from ? at >= from && at < to : at >= from || at < to;
}
