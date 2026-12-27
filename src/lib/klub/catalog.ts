import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { seatIds, type Open } from "./pricing";

/** A computer club: its branches, halls, prices and games. The owner's copy lives in `style.klub`. */
export type Two = { uz: string; ru: string };
export type Branch = { id: string; name: Two; address: Two; hint: Two; phone: string; map: string };
export type Zone = {
  id: string; branch: string; name: string; title?: Two; kind: "pc" | "ps" | "kino"; /** seat = the price is for one place, room = for the whole room or console. */ unit: "seat" | "room";
  /** Number of the first place, how many places and how many stand round one table. */
  from: number; seats: number; island: number;
  hour: number; day: { from: number; to: number; price: number } | null; packs: Record<string, number>; night: number;
  cpu: string; gpu: string; mon: string; hz: number;
};
export type News = { title: Two; text: Two; when: string };
export type Klub = {
  branches: Branch[]; zones: Zone[]; news: News[]; games: string[]; rules: { adult: boolean };
  /** What else the club has: ids of MORE. */
  more: string[];
  /** Working hours, 26 = 02:00 of the next day; missing = day and night. */
  open?: Open;
  /** The template's own page: the club the design was taken from. */
  known?: true;
};
export const GAME_IDS = ["cs2", "dota2", "pubg", "valorant", "fortnite", "gta", "fc", "lol", "mc", "apex", "tekken"];
export const MORE_IDS = ["cup", "mic", "dice", "cake", "keyboard", "hanger"];
const same = (text: string): Two => ({ uz: text, ru: text });

/** BeZone Gaming in Tashkent, the club the design was taken from. */
export const BEZONE: Klub = {
  known: true, news: [], games: GAME_IDS, rules: { adult: true }, more: MORE_IDS,
  branches: [
    { id: "markaz", name: { uz: "Markaz", ru: "Центр" }, address: { uz: "Buyuk Ipak Yo‘li massivi, 1", ru: "Массив Буюк Ипак Йули, 1" }, hint: { uz: "Mo‘ljal: Detskiy mir, Kanstik. Kirish yerto‘la qavatidan.", ru: "Ориентир: Детский мир, Kanstik. Вход на цокольный этаж." }, phone: "+998955150500", map: "https://2gis.uz/tashkent/firm/70000001055580139" },
    { id: "beruniy", name: { uz: "Beruniy", ru: "Беруни" }, address: { uz: "Beruniy ko‘chasi, 41", ru: "Улица Беруни, 41" }, hint: { uz: "Mo‘ljal: Alpomish muz saroyi.", ru: "Ориентир: ледовый дворец Alpomish." }, phone: "+998770950500", map: "https://2gis.uz/tashkent/firm/70000001089683209" },
  ],
  zones: [
    { id: "middle", branch: "markaz", name: "Middle", kind: "pc", unit: "seat", from: 1, seats: 40, island: 10, hour: 19000, day: { from: 10, to: 16, price: 14000 }, packs: { 3: 45000, 5: 75000 }, night: 120000, cpu: "Core i5-10400F", gpu: "GTX 1660 Super", mon: "ASUS 27″", hz: 144 },
    { id: "top", branch: "markaz", name: "Top", kind: "pc", unit: "seat", from: 41, seats: 20, island: 10, hour: 29000, day: null, packs: { 3: 70000, 7: 140000 }, night: 140000, cpu: "", gpu: "", mon: "", hz: 0 },
    { id: "vip1", branch: "markaz", name: "VIP 1", kind: "pc", unit: "seat", from: 61, seats: 10, island: 5, hour: 24000, day: null, packs: { 3: 60000, 5: 100000 }, night: 120000, cpu: "Core i5-10400F", gpu: "RTX 3060 12 GB", mon: "Zowie 27″", hz: 240 },
    { id: "vip2", branch: "markaz", name: "VIP 2", kind: "pc", unit: "seat", from: 71, seats: 10, island: 5, hour: 24000, day: null, packs: { 3: 60000, 5: 100000 }, night: 120000, cpu: "Core i5-10400F", gpu: "RTX 3060 12 GB", mon: "Zowie 27″", hz: 240 },
    { id: "pro", branch: "markaz", name: "Pro", kind: "pc", unit: "seat", from: 81, seats: 20, island: 5, hour: 29000, day: null, packs: { 3: 75000, 5: 120000 }, night: 0, cpu: "Core i7-10700", gpu: "RTX 3060 12 GB", mon: "Zowie 27″", hz: 240 },
    { id: "ps5", branch: "markaz", name: "PlayStation 5", kind: "ps", unit: "room", from: 201, seats: 2, island: 2, hour: 100000, day: null, packs: {}, night: 0, cpu: "", gpu: "PlayStation 5", mon: "", hz: 0 },
    { id: "kino", branch: "markaz", name: "Cinema", title: { uz: "Kinozal", ru: "Кинозал" }, kind: "kino", unit: "room", from: 301, seats: 1, island: 1, hour: 150000, day: null, packs: {}, night: 0, cpu: "", gpu: "", mon: "", hz: 0 },
    { id: "zal", branch: "beruniy", name: "Asosiy zal", title: { uz: "Asosiy zal", ru: "Основной зал" }, kind: "pc", unit: "seat", from: 1, seats: 46, island: 10, hour: 9000, day: null, packs: {}, night: 0, cpu: "Core i3-10100", gpu: "GTX 1070 Ti", mon: "24″", hz: 144 },
  ],
};

/** "PlayStation xonasi" is a console, "Kinozal" a room, everything else computers. */
export const kindOf = (name: string): Zone["kind"] => (/play ?station|\bps ?\d?\b|pristavka|konsol|xbox/i.test(name) ? "ps" : /kino|cinema|film/i.test(name) ? "kino" : "pc");
/** The first number of the places that is free in the branch. */
export const nextFrom = (zones: Zone[], branch: string) => Math.max(0, ...zones.filter((one) => one.branch === branch).map((one) => one.from + one.seats - 1)) + 1;
export function zoneOfGoods(item: { id: string; name: string; price: number; seats: number }, branch: string, zones: Zone[]): Zone {
  const kind = kindOf(item.name), seats = kind === "kino" ? 1 : Math.min(300, Math.max(1, item.seats));
  return { id: item.id, branch, name: item.name, kind, unit: kind === "pc" ? "seat" : "room", from: nextFrom(zones, branch), seats, island: kind === "pc" ? (seats > 12 ? 10 : 5) : Math.min(seats, 3), hour: item.price, day: null, packs: {}, night: 0, cpu: "", gpu: "", mon: "", hz: 0 };
}
/** "Har kuni, 10:00 – 02:00" as hours; day and night when it says so or says nothing. */
export function openOf(hours: string): Open | undefined {
  const time = /(\d\d):(\d\d) – (\d\d):(\d\d)/.exec(hours);
  if (!time) return undefined;
  const from = Number(time[1]) + Number(time[2]) / 60, to = Number(time[3]) + Number(time[4]) / 60;
  return from === to ? undefined : { from, to: to <= from ? to + 24 : to };
}
/** The club made in the wizard: one branch, a hall for every line of the goods step. */
export function makeKlub(made: { name: string; phone: string; address: string; hours: string; games: string[]; more: string[]; goods: { id: string; name: string; price: number; seats: number }[] }): Klub {
  const open = openOf(made.hours), zones: Zone[] = [];
  for (const item of made.goods) zones.push(zoneOfGoods(item, "asosiy", zones));
  return { branches: [{ id: "asosiy", name: same(made.name), address: same(made.address), hint: same(""), phone: made.phone, map: "" }], zones, news: [], games: made.games, more: made.more, rules: { adult: true }, ...(open ? { open } : {}) };
}
/** Halls to start from: names, places and usual prices of a mid-sized club. */
export const READY_HALLS: { id: string; name: string; price: number; seats: number }[] = [{ id: "klub-asosiy", name: "Asosiy zal", price: 12000, seats: 20 }, { id: "klub-vip", name: "VIP zal", price: 20000, seats: 10 }, { id: "klub-ps", name: "PlayStation 5", price: 60000, seats: 2 }];
export const clubSeats = (klub: Klub) => klub.zones.filter((one) => one.kind === "pc").reduce((sum, one) => sum + seatIds(one).length, 0);

const text = (value: unknown, max: number) => String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
/** The owner's catalogue as it is safe to count with: whatever the site holds is brought to shape. */
export function safeKlub(value: unknown): Klub | null {
  const one = value as Klub | null | undefined;
  if (!one || !Array.isArray(one.branches) || !Array.isArray(one.zones) || !one.branches.length) return null;
  const num = (value: unknown, max: number) => Math.min(max, Math.max(0, Math.floor(Number(value)) || 0));
  return {
    ...one, news: Array.isArray(one.news) ? one.news : [], games: Array.isArray(one.games) ? one.games : [], more: Array.isArray(one.more) ? one.more : [], rules: { adult: one.rules?.adult !== false },
    zones: one.zones.slice(0, 60).map((zone) => ({ ...zone, name: text(zone.name, 60), from: Math.max(1, num(zone.from, 9999)), seats: Math.max(1, num(zone.seats, 300)), island: Math.max(1, num(zone.island, 20)), hour: num(zone.hour, 1e7), night: num(zone.night, 1e7), packs: zone.packs ?? {}, day: zone.day ?? null })),
  };
}

/** The club of a site: `style.klub` knows its halls, the goods know their names and hourly prices, so a price changed anywhere is one price. */
export function klubOf(style: Pick<SiteStyle, "klub"> | undefined, products: Product[], place?: { name: string; phone: string; address: string }): Klub | null {
  const cat = safeKlub(style?.klub);
  if (!cat) return null;
  const goods = products.filter((one) => one.active && !one.draft), zones = cat.zones.flatMap((zone) => { const one = goods.find((item) => item.id === zone.id); return one ? [{ ...zone, hour: Math.round(one.price), ...(one.name === zone.name ? {} : { name: one.name, title: undefined }) }] : []; });
  for (const one of goods) if (!zones.some((zone) => zone.id === one.id)) zones.push(zoneOfGoods({ id: one.id, name: one.name, price: Math.round(one.price), seats: one.stock ?? 10 }, cat.branches[0].id, zones));
  // A club with one branch keeps its name and contacts where every site keeps them, so they are never written in two places.
  const [only] = cat.branches, branches = place && !cat.known && cat.branches.length === 1 ? [{ ...only, name: same(place.name), phone: place.phone, address: { uz: place.address, ru: only.address.uz === place.address ? only.address.ru : place.address } }] : cat.branches;
  return { ...cat, branches, zones };
}
export const placeOf = (sections: Section[]) => {
  const data = (type: string) => sections.find((one) => one.type === type)?.data ?? {}, head = data("header"), contact = data("contact"), digits = String(contact.phone || head.phone || "").replace(/\D/g, "");
  return { name: String(head.logoText ?? "").trim(), phone: /^998\d{9}$/.test(digits) ? `+${digits}` : "", address: String(contact.address ?? "").trim() };
};
/** A picture of the hall: the rooms of the 3D walk. */
export const hallPhoto = (zone: Pick<Zone, "kind" | "id">, index = 0) => `/klub/zal-${zone.kind === "ps" ? 5 : zone.kind === "kino" ? 6 : ({ middle: 1, vip1: 2, vip2: 2, top: 3, pro: 4, zal: 1 } as Record<string, number>)[zone.id] ?? (index % 4) + 1}.webp`;
/** A hall as the goods lists of Sayt Studio see it. */
export const goodsOf = (zones: Zone[], image: (zone: Zone, index: number) => string): Product[] => zones.map((zone, index) => ({ id: zone.id, name: zone.name, category: { pc: "Kompyuter zallari", ps: "PlayStation", kino: "Kinozal" }[zone.kind], price: zone.hour, stock: zone.seats, active: true, featured: index < 4, image: image(zone, index), images: [], description: "", sku: "", sizes: [], colors: [] }));
