import { codeLine } from "@/lib/checkout";
import type { Cost, Guest, Post } from "@/lib/device";
import type { Booking, Worker } from "@/lib/team";
import type { Order, OrderItem, OrderStatus, PaymentMethod, Product, Promo } from "@/lib/data/types";

/** Made-up orders and people that show how the cabinet looks in a busy month. Always labelled on the screen, never sent anywhere. */

export const SAMPLE = "namuna";
const NAMES = ["Azizbek Karimov", "Dilnoza Saidova", "Sardor Jo'rayev", "Madina Raximova", "Baxtiyor Aliyev", "Nilufar Ibragimova", "Otabek Xasanov", "Zuxra Mirzayeva", "Bekzod Abdullayev", "Sarvinoz Xolmirzayeva", "Javohir Usmonov", "Mohira Saidova", "Zarina Tursunova", "Jasur Normatov", "Kamola Ergasheva", "Ulug'bek Sobirov", "Feruza Qodirova", "Shoxrux Olimov", "Lola Yusupova", "Doniyor Rustamov", "Gulnoza Axmedova", "Islom Nazarov", "Shahnoza Umarova", "Temur Haydarov"];
/** A bigger town of people, made from the same names. */
const CROWD = [...NAMES, ...Array.from({ length: 216 }, (_, index) => `${NAMES[(index * 7) % 24].split(" ")[0]} ${NAMES[(index * 5 + Math.floor(index / 24)) % 24].split(" ")[1]}`)];
const ZONES = ["Chilonzor", "Yunusobod", "Mirzo Ulug'bek", "Yakkasaroy"];
const PAYS: PaymentMethod[] = ["naqd", "click", "naqd", "payme", "naqd", "click", "uzum", "karta"];
const CODE = "NAMUNA10";

/** Minutes since each open order came in. */
const AGO = [1, 2, 4, 7, 9, 11, 16, 22, 30, 38, 47];

/** The same row of "random" numbers every time. */
function dice(seed: number) {
  let value = seed;
  return (limit: number) => { value = (value * 1103515245 + 12345) % 2147483648; return Math.floor((value / 2147483648) * limit); };
}
const phone = (index: number) => `+998 90 000 ${String(Math.floor((index + 1) / 100)).padStart(2, "0")} ${String((index + 1) % 100).padStart(2, "0")}`;
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const back = (now: number, days: number) => { const date = new Date(now); date.setDate(date.getDate() - days); return date; };

export function sampleOrders(products: Product[], now: number): Order[] {
  const menu = products.filter((product) => product.active && product.price);
  if (!menu.length) return [];
  const roll = dice(20261);
  const orders: Order[] = [];
  const make = (at: Date, status: OrderStatus) => {
    // Yangi mijozlar vaqt o'tgan sari qo'shilib boradi.
    const known = Math.max(55, Math.round(CROWD.length - ((now - at.getTime()) / 86_400_000) * 4.6));
    const who = roll(4) ? roll(Math.min(known, 90)) : known - 1 - roll(Math.min(12, known));
    const items: OrderItem[] = Array.from({ length: 1 + roll(3) }, () => menu[Math.min(roll(menu.length), roll(menu.length))]).filter((one, index, list) => list.indexOf(one) === index).map((one) => ({ name: one.name, qty: 1 + (roll(3) ? 0 : 1), price: one.portions?.[0]?.price ?? (one.salePrice || one.price), image: "", meta: one.portions?.[0]?.name ?? "" }));
    const goods = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const ride = roll(5) > 0;
    if (ride) items.push({ name: "Yetkazib berish", qty: 1, price: 15000, image: "", meta: "" });
    if (!roll(6)) items.push({ name: codeLine(CODE), qty: 1, price: -Math.round(goods / 1000) * 100, image: "", meta: "" });
    const number = orders.length;
    orders.push({ id: `${SAMPLE}-${number}`, number: "", customer: CROWD[who], phone: phone(who), items, total: items.reduce((sum, item) => sum + item.price * item.qty, 0), payment: PAYS[roll(PAYS.length)], status, time: "", at: at.toISOString(), address: ride ? `${ZONES[Math.min(roll(4), roll(4))]}, ${1 + roll(20)}-mavze, ${1 + roll(60)}-uy` : "", note: roll(7) ? "" : "Sos alohida bo'lsin" });
  };
  const flow: OrderStatus[] = ["yangi", "yangi", "yangi", "jarayonda", "jarayonda", "jarayonda", "tayyor", "tayyor", "yolda", "yolda", "yolda"];
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const room = Math.max(60_000, now - midnight.getTime());
  const gap = Math.min(19 * 60_000, room / 50);
  for (let index = 0; index < 47; index += 1) make(new Date(now - (index < AGO.length ? Math.min(AGO[index] * 60_000, gap * (index + 0.5)) : 50 * 60_000 * Math.min(1, gap / 1_140_000) + gap * (index - 10))), flow[index] ?? (index === 20 ? "bekor" : "yakunlangan"));
  for (let day = 1; day < 60; day += 1) {
    const count = Math.max(4, Math.round((36 - day * 0.42) * (0.88 + roll(25) / 100)));
    for (let index = 0; index < count; index += 1) {
      const at = back(now, day);
      at.setHours([11, 12, 13, 13, 14, 16, 17, 18, 19, 19, 20, 20, 21, 22][roll(14)], roll(60), 0, 0);
      make(at, roll(28) ? "yakunlangan" : "bekor");
    }
  }
  orders.sort((a, b) => b.at!.localeCompare(a.at!));
  return orders.map((order, index) => ({ ...order, number: String(1000 + orders.length - index) }));
}

export const samplePromos = (now: number): Promo[] => {
  const text = (date: Date) => iso(date).split("-").reverse().join(".");
  const base = { used: 0, from: text(back(now, 25)), to: text(back(now, -20)), active: true, newOnly: false };
  return [
    { ...base, id: `${SAMPLE}-p1`, code: CODE, type: "foiz", value: 10, limit: 300, minOrder: 0 },
    { ...base, id: `${SAMPLE}-p2`, code: "BEPUL", type: "yetkazish", value: 0, limit: 100, minOrder: 100000 },
    { ...base, id: `${SAMPLE}-p3`, code: "YANGI15", type: "summa", value: 15000, limit: 50, minOrder: 80000, newOnly: true },
  ];
};

export const sampleGuests = (now: number): Guest[] => NAMES.slice(0, 24).map((name, index) => ({ name, phone: phone(index), birthday: "", sex: /^(Dil|Mad|Nil|Zux|Sarv|Moh|Zar|Kam|Fer|Lol|Gul|Sha)/.test(name) ? "ayol" : "erkak", address: "", note: "", level: index % 3 ? "oddiy" : "vip", bonus: index % 3 ? 0 : 12000 * ((index % 5) + 1), discount: 0, news: index < 10, added: back(now, 40).toISOString() }));

export const sampleCosts = (now: number): Cost[] => {
  const list: [Cost["kind"], number, string][] = [["xomashyo", 21000, "Go'sht va xom ashyo"], ["xomashyo", 5600, "Ichimlik va qo'shimchalar"], ["ishhaqi", 9800, "Ish haqi"], ["ijara", 5200, "Ijara"], ["reklama", 3900, "Instagram reklama"], ["yetkazish", 2900, "Kuryer yoqilg'isi"], ["boshqa", 2600, "Qadoqlash materiallari"]];
  const from: PaymentMethod[] = ["naqd", "naqd", "click", "payme", "uzum", "karta"];
  return Array.from({ length: 60 }, (_, day) => list.map(([kind, sum, note], index) => ({ id: `${SAMPLE}-x${day}-${index}`, date: iso(back(now, day)), kind, sum: Math.round((sum * (36 - day * 0.42) * (0.94 + ((day * 7 + index * 3) % 11) / 90)) / 1000) * 1000, note, from: from[(day + index) % from.length] }))).flat();
};

export const samplePosts = (now: number): Post[] => ([[0, "Yangi Cheese Burger haqida Reels", "Reels", "Instagram"], [-1, "Kombo aksiyasi (10% chegirma)", "Post", "Telegram"], [-3, "Oshxona ortidagi jarayon", "Reels", "Instagram"]] as const).map(([day, title, kind, place], index) => ({ id: `${SAMPLE}-k${index}`, date: iso(back(now, day)), title, kind, place, done: false }));

export const sampleWorkers = (): Worker[] => ([
  ["Aslonbek Abdullayev", "Oshpaz", "09:00", "18:00", 6000000, true, "Toshkent, Yunusobod"],
  ["Madina Karimova", "Kassir", "08:00", "17:00", 4200000, true, "Toshkent, Chilonzor"],
  ["Bekzod Jo'rayev", "Kuryer", "10:00", "22:00", 5000000, true, "Toshkent, Mirzo Ulug'bek"],
  ["Diyorbek Soliyev", "Oshpaz", "09:00", "18:00", 4800000, true, "Toshkent, Sergeli"],
  ["Sevara Usmonova", "Operator", "09:00", "18:00", 4000000, false, "Toshkent, Olmazor"],
  ["Rustam Aliyev", "Operator", "09:00", "18:00", 4500000, true, "Toshkent, Yakkasaroy"],
  ["Botir To'xtayev", "Menejer", "09:00", "18:00", 7000000, true, "Toshkent, Yunusobod"],
  ["Jasurbek Mirzayev", "Kuryer", "12:00", "23:00", 4800000, true, "Toshkent, Chilonzor"],
  ["Oybek Rahimov", "Oshpaz", "14:00", "23:00", 4500000, true, "Toshkent, Shayxontohur"],
] as const).map(([name, role, from, to, salary, on, address], index) => ({ id: `${SAMPLE}-w${index}`, name, role, phone: phone(900 + index), from, to, on, salary, address }));

export const sampleBookings = (now: number): Booking[] => ([[2, "19:00", 4, 0], [5, "20:00", 2, 3], [7, "18:30", 6, 5], [1, "13:00", 3, 8]] as const).map(([table, time, people, who], index) => ({ id: `${SAMPLE}-b${index}`, date: iso(new Date(now)), time, people, table, name: NAMES[who], phone: phone(who), note: index ? "" : "Deraza yonida", state: index === 3 ? "keldi" : "kutilmoqda" }));

/** Who brings the sample orders that are on the road. */
export const sampleRides = (orders: Order[]): Record<string, string> => Object.fromEntries(orders.filter((order) => order.address && ["yolda", "yakunlangan"].includes(order.status)).slice(0, 60).map((order, index) => [order.id, `${SAMPLE}-w${index % 3 ? 2 : 7}`]));
