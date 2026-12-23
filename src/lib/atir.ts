"use client";

import { deviceStore } from "@/lib/device";
import { SAMPLE } from "@/lib/sample";
import { sampleStore } from "@/lib/team";
import type { Order, OrderItem, OrderStatus, PaymentMethod, Product, Promo } from "@/lib/data/types";

/**
 * The perfume shop's own notes. Orders, goods and promo codes live in the site itself;
 * this file keeps what only the owner's panel needs: customer cards, order history, deals and settings.
 */

export const ART = "/design/atir";

/** Who the customer is to the shop, as the owner marks it. */
export type PersonCard = {
  name?: string;
  phone?: string;
  tags?: string[];
  /** Personal discount in percent: a Pro feature (loyalty). */
  discount?: number;
  tg?: string;
  address?: string;
  photo?: string;
  age?: number;
  notes?: { id: string; text: string; at: string }[];
  /** Typed in by the owner, not taken from an order. */
  added?: string;
};
export type OrderCard = { history?: { status: OrderStatus; at: string }[]; note?: string; paid?: boolean; tx?: string };
/** A discount on one perfume for a while; it really changes the price on the site. */
export type Deal = { id: string; productId: string; name: string; percent: number; till: string; active: boolean };
export type Ticket = { id: string; number: number; subject: string; text: string; at: string; state: "yangi" | "korilmoqda" | "javob" | "yopilgan" };
export type Settings = { hours: string; bot: string; botOn: boolean; click: boolean; payme: boolean };
/** One line of a sale at the shop's counter. A decant ("razliv") is sold by the millilitre and takes no bottle from the stock. */
export type SaleLine = { pid: string; name: string; meta: string; image: string; qty: number; price: number; ml?: number };
/** A sale made in the shop itself, at the counter. */
export type Sale = {
  id: string; number: number; at: string; lines: SaleLine[];
  /** Goods before the discount, the discount in so'm and what the customer paid. */
  sum: number; off: number; total: number;
  payment: PaymentMethod; cash?: number; phone?: string; name?: string; seller?: string;
  /** Set when the goods came back; the stock is then given back too. */
  back?: string;
};
/** Why a perfume's stock changed. */
export type MoveKind = "kirim" | "chiqim" | "sotuv" | "onlayn" | "qaytish";
export type Move = { id: string; at: string; pid: string; qty: number; kind: MoveKind; note?: string; cost?: number; who?: string };
export type AtirData = {
  people: Record<string, PersonCard>; orders: Record<string, OrderCard>; deals: Deal[]; tickets: Ticket[]; settings: Settings; bills: { at: string; plan: string; sum: number }[];
  /** Counter sales, stock changes, sellers' names, and online orders whose goods already left the stock. */
  sales: Sale[]; moves: Move[]; sellers: string[]; taken: Record<string, true>;
};

export const EMPTY_DATA: AtirData = { people: {}, orders: {}, deals: [], tickets: [], settings: { hours: "Har kuni, 09:00 – 21:00", bot: "", botOn: false, click: false, payme: false }, bills: [], sales: [], moves: [], sellers: [], taken: {} };
export const MOVE_NAME: Record<MoveKind, string> = { kirim: "Kirim", chiqim: "Hisobdan chiqarildi", sotuv: "Do'konda sotildi", onlayn: "Onlayn buyurtma", qaytish: "Qaytarildi" };
/** The counter's own payment ways; Click and Payme here are the shop's QR or terminal. */
export const COUNTER_PAY: PaymentMethod[] = ["naqd", "karta", "click", "payme"];
export const ML_STEPS = [3, 5, 10, 15, 20, 30];
/** "K-0042": a counter sale number, told apart from online orders. */
export const saleNumber = (sale: Pick<Sale, "number">) => `K-${String(sale.number).padStart(4, "0")}`;
/** The perfume an order line was cut from: its id when the server gave it, or the same name as the card makes. */
export function productOfLine(item: OrderItem, goods: Product[]) {
  if (item.pid) return goods.find((product) => product.id === item.pid);
  const full = (product: Product) => `${product.name} ${short(product.concentration)} ${product.volume}`.replace(/\s+/g, " ").trim();
  const same = goods.filter((product) => full(product) === item.name);
  if (same.length === 1) return same[0];
  const named = goods.filter((product) => product.name === item.name);
  return named.length === 1 ? named[0] : undefined;
}
export const atirStore = deviceStore<Record<string, AtirData>>("saytstudio-atir-v1", {});
export const dataOf = (all: Record<string, AtirData>, key: string): AtirData => ({ ...EMPTY_DATA, ...all[key], settings: { ...EMPTY_DATA.settings, ...all[key]?.settings } });

// ---- So'zlar ----
export const STATUS: Record<OrderStatus, string> = { yangi: "Yangi", jarayonda: "Tasdiqlangan", tayyor: "Jarayonda", yolda: "Yetkazilmoqda", yakunlangan: "Yakunlangan", bekor: "Bekor qilingan" };
/** The order of the steps on the order page. */
export const STEPS: [OrderStatus, string][] = [["yangi", "Yaratildi"], ["jarayonda", "Tasdiqlandi"], ["yolda", "Kuryerga topshirildi"], ["yakunlangan", "Yetkazildi"]];
export const PAY_NAME: Record<PaymentMethod, string> = { click: "Click", payme: "Payme", uzum: "Uzum", naqd: "Naqd", karta: "Karta" };
export const CATEGORIES = ["Erkak atirlari", "Ayol atirlari", "Uniseks atirlar", "Sovg'a to'plamlari"];
export const BRANDS = ["Dior", "Chanel", "Creed", "Tom Ford", "Maison Francis Kurkdjian", "Yves Saint Laurent", "Giorgio Armani", "Versace", "Lancôme", "Gucci", "Kilian", "Xerjoff", "Boshqa"];
export const VOLUMES = ["30 ml", "50 ml", "70 ml", "75 ml", "90 ml", "100 ml", "125 ml", "200 ml"];
export const CONCENTRATIONS = ["EDP (Eau de Parfum)", "EDT (Eau de Toilette)", "Parfum (Extrait)", "EDC (Eau de Cologne)"];
export const BADGES = ["", "Yangi", "Chegirma", "Xit", "Cheklangan"];
export const short = (concentration = "") => concentration.split(" ")[0] || "";

/** "NP-0186": the shop's initials and the order number. */
export const numberOf = (order: Order, initials: string) => `${(initials || "SS").slice(0, 2).toUpperCase()}-${order.number.padStart(4, "0")}`;
/** Discount of a product in whole percent. */
export const offOf = (product: Pick<Product, "price" | "salePrice">) => (product.salePrice && product.salePrice < product.price ? Math.round((1 - product.salePrice / product.price) * 100) : 0);
export const priceOf = (product: Pick<Product, "price" | "salePrice">) => (product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
/** Goods, not delivery or promo lines. */
export const goodsOf = (order: Order) => order.items.filter((item) => item.price > 0 && item.name !== "Yetkazib berish");

/** Paid by card online, paid at the door, or still waiting. */
export function payState(order: Order, card?: OrderCard): ["paid" | "cash" | "wait" | "back", string] {
  if (order.status === "bekor") return ["back", order.payment === "naqd" ? "Bekor" : "Qaytarildi"];
  if (card?.paid) return ["paid", order.payment === "naqd" ? "Qabul qilindi" : "To'langan"];
  if (order.payment === "naqd" || order.payment === "karta") return order.status === "yakunlangan" ? ["cash", "Qabul qilindi"] : ["wait", "Yetkazishda"];
  return ["wait", "Kutilmoqda"];
}

// ---- Namuna (o'ylab topilgan do'kon) ----
const P = (id: string, name: string, brand: string, category: string, volume: string, concentration: string, price: number, off: number, stock: number, image: string, extra: Partial<Product> = {}): Product => ({
  id: `${SAMPLE}-${id}`, name, sku: id.toUpperCase(), category, price, salePrice: off ? Math.round((price * (100 - off)) / 100 / 1000) * 1000 : undefined, stock, active: true, image: image ? `${ART}/${image}` : "", description: `${name} — ${brand} atiri.`,
  sizes: [volume], colors: [], brand, volume, concentration, minStock: 3, autoOut: true, tags: [brand], ...extra,
});
export const sampleGoods = (): Product[] => withDecants([
  P("ds100", "Dior Sauvage", "Dior", "Erkak atirlari", "100 ml", "EDT (Eau de Toilette)", 2390000, 15, 24, "b-sauvage.jpg", { featured: true, badge: "Xit", images: [`${ART}/sauvage-hero.jpg`] }),
  P("cb100", "Chanel Bleu de Chanel", "Chanel", "Erkak atirlari", "100 ml", "EDP (Eau de Parfum)", 3890000, 10, 18, "b-bleu.jpg", { featured: true }),
  P("ca100", "Creed Aventus", "Creed", "Erkak atirlari", "100 ml", "EDP (Eau de Parfum)", 4990000, 12, 9, "b-creed.jpg"),
  P("tf50", "Tom Ford Oud Wood", "Tom Ford", "Uniseks atirlar", "50 ml", "EDP (Eau de Parfum)", 3290000, 10, 14, "b-tomford.jpg"),
  P("br70", "Baccarat Rouge 540", "Maison Francis Kurkdjian", "Uniseks atirlar", "70 ml", "EDP (Eau de Parfum)", 4250000, 8, 7, "b-baccarat.jpg", { badge: "Cheklangan" }),
  P("ds50", "Dior Sauvage", "Dior", "Erkak atirlari", "50 ml", "EDT (Eau de Toilette)", 1290000, 20, 30, "b-sauvage.jpg"),
  P("cb50", "Chanel Bleu de Chanel", "Chanel", "Erkak atirlari", "50 ml", "EDP (Eau de Parfum)", 1590000, 0, 12, "b-bleu.jpg"),
  P("ca50", "Creed Aventus", "Creed", "Erkak atirlari", "50 ml", "EDP (Eau de Parfum)", 3190000, 0, 2, "b-creed.jpg"),
  P("tf100", "Tom Ford Oud Wood", "Tom Ford", "Uniseks atirlar", "100 ml", "EDP (Eau de Parfum)", 4890000, 0, 0, "b-tomford.jpg", { active: false }),
  P("br35", "Baccarat Rouge 540", "Maison Francis Kurkdjian", "Uniseks atirlar", "35 ml", "EDP (Eau de Parfum)", 2690000, 0, 5, "b-baccarat.jpg"),
  P("ysl", "YSL Libre", "Yves Saint Laurent", "Ayol atirlari", "50 ml", "EDP (Eau de Parfum)", 1890000, 0, 11, ""),
  P("lvb", "Lancôme La Vie Est Belle", "Lancôme", "Ayol atirlari", "75 ml", "EDP (Eau de Parfum)", 1650000, 0, 0, "", { active: false }),
  P("gb", "Gucci Bloom", "Gucci", "Ayol atirlari", "100 ml", "EDP (Eau de Parfum)", 1790000, 0, 6, "", { draft: true, active: false }),
  P("adg", "Armani Acqua di Giò", "Giorgio Armani", "Erkak atirlari", "100 ml", "EDT (Eau de Toilette)", 1490000, 0, 8, "", { draft: true, active: false }),
]);
/** The made-up shop also pours its bestsellers by the millilitre. */
const withDecants = (goods: Product[]) => goods.map((product) => (product.active && product.image ? { ...product, mlPrice: Math.round((product.price * 1.4) / 100 / 1000) * 1000 } : product));

const NAMES = ["Ibrohim Aliyev", "Aziza Karimova", "Jahongir Hasanov", "Diyorbek Sodiqov", "Madina Rasulova", "Sardor Nurmatov", "Gulnoza Abdurahmonova", "Bahrom Qo'chqorov", "Dilnoza Karimova", "Azizbek Karimov", "Nodira Yusupova", "Otabek Ergashev", "Shahzoda Umarova", "Jasur Toshmatov", "Malika Nazarova", "Rustam Qodirov", "Sevara Islomova", "Bekzod Rahimov", "Zarina Xolmatova", "Timur Saidov"];
const PHONES = ["+998 90 123 45 67", "+998 93 456 78 90", "+998 97 111 22 33", "+998 90 555 66 77", "+998 93 777 88 99", "+998 91 234 56 78", "+998 90 321 45 67", "+998 97 654 32 10", "+998 90 456 78 90", "+998 94 123 45 67"];
const phoneAt = (index: number) => PHONES[index] ?? `+998 9${index % 10} ${String(100 + index * 7).slice(-3)} ${String(10 + (index * 13) % 90)} ${String(10 + (index * 29) % 90)}`;
const STREETS = ["Toshkent shahri, Chilonzor tumani, Bunyodkor ko'chasi, 45-uy, 12-xonadon", "Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 108-uy", "Toshkent shahri, Mirzo Ulug'bek tumani, Buyuk Ipak Yo'li, 21-uy", "Toshkent shahri, Yakkasaroy tumani, Shota Rustaveli ko'chasi, 7-uy", "Toshkent shahri, Shayxontohur tumani, Navoiy ko'chasi, 30-uy"];

function dice(seed: number) {
  let value = seed;
  return (limit: number) => { value = (value * 1103515245 + 12345) % 2147483648; return Math.floor((value / 2147483648) * limit); };
}
const line = (product: Product, qty = 1): OrderItem => ({ name: `${product.name} ${short(product.concentration)} ${product.volume}`.replace(/\s+/g, " ").trim(), qty, price: priceOf(product), image: product.image, meta: `${short(product.concentration)} • ${product.volume}` });

/** Two months of a busy perfume shop. Always labelled as made up on the screen, never sent anywhere. */
export function sampleShop(now: number) {
  const goods = sampleGoods();
  const sold = goods.filter((product) => product.active && product.image);
  const roll = dice(54012);
  const orders: Order[] = [];
  const cards: Record<string, OrderCard> = {};
  const make = (at: Date, status: OrderStatus, who: number, pick?: number[]) => {
    const items = (pick ?? Array.from({ length: roll(5) ? 1 : 2 }, () => roll(sold.length))).filter((one, index, list) => list.indexOf(one) === index).map((index) => line(sold[index % sold.length]));
    const ride = roll(4) > 0;
    if (ride) items.push({ name: "Yetkazib berish", qty: 1, price: 30000, image: "", meta: "Toshkent shahri ichida" });
    const payment: PaymentMethod = (["click", "payme", "naqd", "click", "naqd", "payme"] as const)[roll(6)];
    const id = `${SAMPLE}-o${orders.length}`;
    orders.push({ id, number: "", customer: NAMES[who % NAMES.length], phone: phoneAt(who), items, total: items.reduce((sum, item) => sum + item.price * item.qty, 0), payment, status, time: "", at: at.toISOString(), address: ride ? STREETS[who % STREETS.length] : "" });
    const steps: OrderCard["history"] = [{ status: "yangi", at: at.toISOString() }];
    const later = (minutes: number) => new Date(at.getTime() + minutes * 60_000).toISOString();
    if (["jarayonda", "tayyor", "yolda", "yakunlangan"].includes(status)) steps.push({ status: "jarayonda", at: later(13) });
    if (["yolda", "yakunlangan"].includes(status)) steps.push({ status: "yolda", at: later(17 * 60 + 48) });
    if (status === "yakunlangan") steps.push({ status: "yakunlangan", at: later(23 * 60 + 10) });
    if (status === "bekor") steps.push({ status: "bekor", at: later(40) });
    cards[id] = { history: steps, paid: payment !== "naqd" && status !== "bekor", tx: payment === "naqd" ? undefined : `${payment === "click" ? "CLK" : "PME"}-${87439216 - orders.length * 37}` };
  };
  const today = (hour: number, minute: number, days = 0) => { const date = new Date(now); date.setDate(date.getDate() - days); date.setHours(hour, minute, 0, 0); return date; };
  // Eng yangi buyurtmalar dizayndagi tartibda.
  make(today(14, 28), "yolda", 0, [0, 3]);
  make(today(12, 11), "tayyor", 1, [1]);
  make(today(11, 2), "jarayonda", 2, [2]);
  make(today(22, 17, 1), "yakunlangan", 3, [3]);
  make(today(19, 40, 1), "yakunlangan", 4, [4]);
  make(today(17, 25, 1), "bekor", 5, [5]);
  make(today(14, 8, 1), "yakunlangan", 6, [6]);
  make(today(10, 30), "yangi", 10, [5]);
  make(today(9, 45), "yangi", 11, [1, 3]);
  for (let day = 1; day < 62; day += 1) {
    const count = Math.max(1, Math.round((4.2 - day * 0.035) * (0.7 + roll(60) / 100)));
    for (let index = 0; index < count; index += 1) {
      const who = roll(4) ? roll(10) : 10 + roll(70);
      make(today([10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21][roll(11)], roll(60), day), day < 3 && !roll(3) ? (roll(2) ? "yolda" : "jarayonda") : roll(26) ? "yakunlangan" : "bekor", who);
    }
  }
  // Dilnozaning buyurtmalari profil sahifasidagidek.
  make(today(15, 27, 1), "yolda", 8, [0, 4]);
  make(today(11, 4, 17), "yakunlangan", 8, [1]);
  make(today(17, 22, 35), "yakunlangan", 8, [3]);
  make(today(14, 18, 51), "yakunlangan", 8, [0]);
  orders.sort((a, b) => b.at!.localeCompare(a.at!));
  const numbered = orders.map((order, index) => ({ ...order, number: String(orders.length - index) }));
  const first = numbered.find((order) => order.customer === "Ibrohim Aliyev");
  if (first) cards[first.id] = { ...cards[first.id], note: "Mijoz doimiy xaridor. Sovg'a qadoqda yuborish. Kuryerga 15:00 gacha topshirish." };
  const back = (days: number) => new Date(now - days * 86_400_000).toISOString();
  // Do'kon peshtaxtasidagi savdo: oxirgi 30 kun, kuniga 1-4 ta.
  const sales: Sale[] = [];
  const moves: Move[] = [];
  const sellers = ["1-sotuvchi", "2-sotuvchi"];
  for (let day = 29; day >= 0; day -= 1) {
    for (let index = 0, count = 1 + roll(4); index < count; index += 1) {
      const at = today(10 + roll(11), roll(60), day).toISOString();
      const product = sold[roll(sold.length)];
      const decant = roll(4) === 0 && Boolean(product.mlPrice);
      const lines: SaleLine[] = [decant
        ? { pid: product.id, name: product.name, meta: `Razliv • ${[5, 10, 15][roll(3)]} ml`, image: product.image, qty: 1, price: 0 }
        : { pid: product.id, name: product.name, meta: `${short(product.concentration)} • ${product.volume}`, image: product.image, qty: 1, price: priceOf(product) }];
      if (decant) { const ml = Number(lines[0].meta.replace(/\D/g, "")); lines[0] = { ...lines[0], ml, price: (product.mlPrice ?? 0) * ml }; }
      const sum = lines.reduce((total, one) => total + one.price * one.qty, 0);
      const off = roll(5) === 0 ? Math.round(sum * 0.05 / 1000) * 1000 : 0;
      const payment = (["naqd", "karta", "naqd", "click", "payme", "karta"] as const)[roll(6)];
      const sale: Sale = { id: `${SAMPLE}-k${sales.length}`, number: sales.length + 1, at, lines, sum, off, total: sum - off, payment, seller: sellers[roll(2)], ...(roll(3) === 0 ? (() => { const who = roll(10); return { phone: phoneAt(who), name: NAMES[who] }; })() : {}) };
      if (payment === "naqd") sale.cash = Math.ceil(sale.total / 50000) * 50000;
      sales.push(sale);
      if (!decant) moves.push({ id: `${SAMPLE}-m${moves.length}`, at, pid: product.id, qty: -1, kind: "sotuv", note: saleNumber(sale), who: sale.seller });
    }
  }
  for (const [index, product] of goods.filter((one) => one.active).entries()) moves.push({ id: `${SAMPLE}-m${moves.length}`, at: back(24 - (index % 5)), pid: product.id, qty: 6 + (index % 4) * 2, kind: "kirim", note: "Yetkazib beruvchidan", cost: Math.round((priceOf(product) * 0.62) / 1000) * 1000, who: "Egasi" });
  moves.push({ id: `${SAMPLE}-m${moves.length}`, at: back(6), pid: goods[0].id, qty: -1, kind: "chiqim", note: "Tester uchun ochildi", who: "Egasi" });
  moves.sort((a, b) => b.at.localeCompare(a.at));
  sales.reverse();
  const data: AtirData = {
    ...EMPTY_DATA,
    sales, moves, sellers,
    orders: cards,
    people: {
      [PHONES[0]]: { tags: ["VIP", "Doimiy"], tg: "ibrohim_aliyev", age: 24, notes: [{ id: "n1", text: "Doimiy mijoz. Asosan erkak atirlarini xarid qiladi. Yangi kolleksiyalar chiqqanda xabar berish.", at: back(1) }] },
      [PHONES[1]]: { tags: ["Doimiy"] },
      [PHONES[2]]: { tags: ["Faol", "Erkak"] },
      [PHONES[4]]: { tags: ["VIP", "Ayol"], discount: 5 },
      [PHONES[5]]: { tags: ["Erkak"] },
      [PHONES[7]]: { tags: ["Doimiy"] },
      [PHONES[8]]: { tags: ["VIP", "Nish atirlar", "Doimiy"], tg: "dilnoza_karimova", photo: `${ART}/face-dilnoza.jpg`, discount: 10, address: "Toshkent", notes: [{ id: "n2", text: "Nish atirlarga qiziqadi (Creed, Tom Ford, Baccarat).\nTug'ilgan kuni: 20 fevral — tabrik va maxsus taklif yuborish.\nKeyingi xarid uchun yangi kolleksiya haqida xabar berish.", at: back(2) }] },
    },
    deals: [
      { id: `${SAMPLE}-d1`, productId: goods[0].id, name: "Dior Sauvage - maxsus chegirma", percent: 20, till: back(-6).slice(0, 10), active: true },
      { id: `${SAMPLE}-d2`, productId: goods[1].id, name: "Chanel Bleu 100 ml aksiyasi", percent: 15, till: back(-16).slice(0, 10), active: true },
      { id: `${SAMPLE}-d3`, productId: goods[4].id, name: "Baccarat Rouge 540 – premium taklif", percent: 10, till: back(-5).slice(0, 10), active: true },
    ],
    tickets: [
      { id: `${SAMPLE}-t1`, number: 4587, subject: "Click to'lovini ulashda muammo", text: "", at: back(1), state: "javob" },
      { id: `${SAMPLE}-t2`, number: 4562, subject: "Domen ulash bo'yicha savol", text: "", at: back(3), state: "korilmoqda" },
      { id: `${SAMPLE}-t3`, number: 4520, subject: "Telegram bot sozlamasi", text: "", at: back(5), state: "yopilgan" },
    ],
    settings: { hours: "Har kuni, 09:00 – 21:00", bot: "NafisParfumBot", botOn: true, click: true, payme: true },
    bills: [{ at: back(0), plan: "biznes", sum: 299000 }, { at: back(30), plan: "biznes", sum: 299000 }, { at: back(61), plan: "start", sum: 149000 }],
  };
  const promos: Promo[] = [
    { id: `${SAMPLE}-p1`, code: "ATIR20", type: "foiz", value: 20, used: 128, limit: 500, from: "", to: "31.12.2026", active: true, minOrder: 500000, newOnly: false },
    { id: `${SAMPLE}-p2`, code: "RAMAZON15", type: "foiz", value: 15, used: 92, limit: 300, from: "", to: "10.04.2027", active: true, minOrder: 300000, newOnly: false },
    { id: `${SAMPLE}-p3`, code: "WELCOME10", type: "foiz", value: 10, used: 46, limit: 0, from: "", to: "31.12.2099", active: true, minOrder: 200000, newOnly: true },
    { id: `${SAMPLE}-p4`, code: "VIP25", type: "foiz", value: 25, used: 24, limit: 100, from: "", to: "31.12.2026", active: false, minOrder: 1000000, newOnly: false },
  ];
  return { goods, orders: numbered, promos, data };
}

/** Turns the made-up shop on or off for one site. */
export function setAtirSample(site: string, on: boolean) {
  const key = `${SAMPLE}-${site}`;
  const all = atirStore.read();
  if (on) atirStore.write({ ...all, [key]: sampleShop(Date.now()).data });
  else atirStore.write(Object.fromEntries(Object.entries(all).filter(([one]) => one !== key)));
  const marks = sampleStore.read();
  sampleStore.write(on ? { ...marks, [site]: true } : Object.fromEntries(Object.entries(marks).filter(([one]) => one !== site)));
}

// ---- Tariflar ----
export const TARIFFS = [
  { id: "start" as const, name: "Start", price: 149000, text: "Kichik do'konlar uchun ideal.", products: 200, orders: 1000, gb: 5, list: ["200 tagacha mahsulot", "1 000 tagacha buyurtma / oy", "5 GB saqlash hajmi", "Asosiy dizayn shablonlari", "Onlayn to'lov (Click, Payme)", "Telegram xabarnoma"] },
  { id: "biznes" as const, name: "Biznes", price: 299000, text: "O'sayotgan brendlar uchun eng maqbul.", products: 500, orders: 5000, gb: 10, list: ["500 tagacha mahsulot", "5 000 tagacha buyurtma / oy", "10 GB saqlash hajmi", "Premium dizayn shablonlari", "Onlayn to'lovlar (Click, Payme, Uzcard/Humo)", "Marketing vositalari (aksiya, promokod, banner)", "Telegram va Instagram integratsiyasi", "Analitika va hisobotlar"] },
  { id: "pro" as const, name: "Pro", price: 599000, text: "Katta do'konlar va tarmoqlar uchun.", products: Infinity, orders: Infinity, gb: 50, list: ["Cheksiz mahsulotlar", "Cheksiz buyurtmalar", "50 GB saqlash hajmi", "Maxsus dizayn va brendlashtirish", "Kengaytirilgan marketing (avtomatlashtirish)", "CRM (mijozlar bazasi va sodiqlik dasturi)", "Ustuvor texnik yordam (24/7)", "API integratsiya (ixtiyoriy)"] },
];
export type TariffId = (typeof TARIFFS)[number]["id"];
const RANK: Record<TariffId, number> = { start: 0, biznes: 1, pro: 2 };

/** What the shop already uses that a smaller plan does not have; it stops the move down. */
export function usedAbove(plan: TariffId, use: { products: number; monthOrders: number; discounts: number; deals: number; promos: number; bot: boolean }) {
  const tariff = TARIFFS.find((one) => one.id === plan)!;
  const found: string[] = [];
  if (use.products > tariff.products) found.push(`${use.products} ta mahsulot (${tariff.name}da ${tariff.products} tagacha)`);
  if (use.monthOrders > tariff.orders) found.push(`shu oy ${use.monthOrders} ta buyurtma (${tariff.name}da ${tariff.orders} tagacha)`);
  if (RANK[plan] < 2 && use.discounts) found.push(`${use.discounts} ta mijozga shaxsiy chegirma (sodiqlik dasturi, faqat Pro)`);
  if (RANK[plan] < 1 && (use.deals || use.promos)) found.push("aksiya va promokodlar (Biznes va Pro)");
  return found;
}
export const rankOf = (plan: string) => RANK[(plan in RANK ? plan : "start") as TariffId];
