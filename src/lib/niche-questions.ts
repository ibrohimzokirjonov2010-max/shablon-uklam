import type { Wiz, WizNiche } from "./wizard";

/**
 * What each direction is asked besides the name, logo and design. Every answer changes something on the site:
 * the goods' departments, sizes, volumes, how an order is received, opening hours or booking.
 */

export type NicheScreen = "tur" | "kimga" | "olish" | "razliv" | "olcham" | "turlar" | "yozilish" | "vaqt" | "oyinlar" | "qulaylik";

const SCREENS: Record<WizNiche, NicheScreen[]> = {
  fastfood: ["olish", "vaqt"],
  stomatologiya: ["yozilish", "vaqt"],
  salon: ["kimga", "yozilish", "vaqt"],
  sartarosh: ["yozilish", "vaqt"],
  atir: ["kimga", "razliv"],
  kiyim: ["kimga", "olcham"],
  krossovka: ["kimga", "olcham"],
  soat: ["kimga", "turlar"],
  elektronika: ["turlar", "olish"],
  taqinchoq: ["turlar", "olish"],
  uy: ["turlar", "olish"],
  klub: ["vaqt", "oyinlar", "qulaylik"],
  boshqa: ["tur", "vaqt"],
};
export const nicheScreens = (niche: WizNiche | null) => (niche ? SCREENS[niche] : []);

export type Tile = [id: string, title: string, text?: string];
export type Ask = { title: string; text: string; tiles?: Tile[] };

const KIDS: WizNiche[] = ["kiyim", "krossovka"];

export function askOf(screen: NicheScreen, niche: WizNiche | null): Ask {
  switch (screen) {
    case "tur": return { title: "Nima taklif qilasiz?", text: "Saytdagi tugmalar shunga moslashadi.", tiles: [["mahsulot", "Mahsulot sotaman", "Savat, buyurtma va yetkazish"], ["xizmat", "Xizmat ko'rsataman", "Mijoz ariza qoldiradi, siz qo'ng'iroq qilasiz"]] };
    case "kimga": return niche === "salon"
      ? { title: "Salonga kimlar keladi?", text: "Tayyor xizmatlar ro'yxati shunga qarab chiqadi.", tiles: [["ayol", "Ayollar"], ["erkak", "Erkaklar"], ["hamma", "Hamma"]] }
      : { title: { atir: "Atirlaringiz asosan kimga?", soat: "Soatlaringiz asosan kimga?", kiyim: "Kiyimlaringiz asosan kimga?", krossovka: "Poyabzalingiz asosan kimga?" }[niche as string] ?? "Asosan kimga sotasiz?", text: "Mahsulotlar bo'limi shunga qarab ochiladi.", tiles: [["ayol", "Ayollarga"], ["erkak", "Erkaklarga"], ...(niche && KIDS.includes(niche) ? [["bola", "Bolalarga"] as Tile] : []), ["hamma", "Hammaga"]] };
    case "olish": return { title: niche === "elektronika" || niche === "taqinchoq" || niche === "uy" ? "Mijoz mahsulotni qanday oladi?" : "Mijoz taomni qanday oladi?", text: "Buyurtma paytida shu tanlov chiqadi.", tiles: [["ikkalasi", "Yetkazamiz va olib ketadi", "Mijoz o'zi tanlaydi"], ["yetkazish", "Faqat yetkazib beramiz", "Buyurtmada manzil so'raladi"], ["olib", "Faqat olib ketadi", "Manzil so'ralmaydi"]] };
    case "razliv": return { title: "Atirni quyib ham sotasizmi?", text: "Razliv bo'lsa, mijoz hajmni o'zi tanlaydi.", tiles: [["ha", "Ha, razliv bor", "10, 20, 30 ml narxini yozasiz"], ["yoq", "Yo'q, faqat flakon"]] };
    case "yozilish": return { title: niche === "salon" || niche === "sartarosh" ? "Mijoz qanday yoziladi?" : "Bemor qabulga qanday yoziladi?", text: "Yozilish tugmasi shunga qarab ishlaydi.", tiles: [["ha", "Saytda vaqtni o'zi tanlaydi", "Bo'sh soatlar ko'rinadi, band soat yopiladi"], ["yoq", "Raqam qoldiradi", "Siz qo'ng'iroq qilib vaqtni kelishasiz"]] };
    case "olcham": return { title: niche === "krossovka" ? "Qaysi razmerlar bor?" : "Qaysi o'lchamlar bor?", text: "Bir nechtasini bosing. Mijoz buyurtmada shulardan tanlaydi." };
    case "turlar": return { title: niche === "taqinchoq" ? "Qanday taqinchoqlar sotasiz?" : niche === "uy" ? "Qaysi bo'limlar bor?" : niche === "elektronika" ? "Nimalar sotasiz?" : "Qanday soatlar sotasiz?", text: "Bir nechtasini bosing. Saytda shu bo'limlar ochiladi." };
    case "oyinlar": return { title: "Qaysi o'yinlar bor?", text: "Bir nechtasini bosing. Saytda logotipi bilan chiqadi." };
    case "qulaylik": return { title: "Klubda yana nimalar bor?", text: "Faqat borini bosing, saytda shular yoziladi." };
    case "vaqt": return { title: "Qachon ochiqsiz?", text: niche === "fastfood" ? "Yopiq paytda mijozga ogohlantirish chiqadi." : niche === "boshqa" ? "Aloqa bo'limida ko'rinadi." : niche === "klub" ? "Yopiq paytga joy band qilib bo'lmaydi." : "Mijoz faqat shu soatlarga yozila oladi." };
  }
}

/** Kinds of electronics with the ready names of each. */
const GADGETS: [kind: string, names: string[]][] = [["Quvvat", ["Powerbank", "Tez zaryadlovchi"]], ["Soat va uzuk", ["Smart soat", "Fitnes braslet"]], ["Audio", ["Simsiz quloqchin", "Bluetooth kolonka"]], ["Chexol", ["iPhone chexoli"]], ["Telefonlar", ["Smartfon"]], ["Avto", ["Avtoholder"]], ["Uy va parvarish", ["Mini ventilyator", "Trimmer"]], ["Qurilmalar", ["Simsiz klaviatura", "Kuzatuv kamerasi"]]];

/** Kinds of jewelry with the ready names of each. */
const JEWELS: [kind: string, names: string[]][] = [["Uzuk", ["Silliq uzuk", "Toshli uzuk"]], ["Ism yozilgan", ["Ism yozilgan uzuk"]], ["Nikoh uzuklari", ["Juftlik uzuklari"]], ["Zirak", ["Toshli zirak"]], ["Zanjir va kulon", ["Zanjir", "Kulon"]], ["Braslet", ["Braslet"]], ["To'plam", ["Zirak va kulon to'plami"]], ["Bolalar uchun", ["Bolalar zirak"]]];

/** Rooms of a household goods shop with the ready names of each; the names follow the "Home Beka" pictures. */
const HOUSE: [kind: string, names: string[]][] = [["Oshxona", ["Qozon", "Tova", "Kostryulka", "Choynak"]], ["Dasturxon", ["Choynak va piyolalar", "Lagan", "Kosalar", "Termos"]], ["Saqlash", ["Shisha idishlar", "Konteynerlar", "Non qutisi", "Savat"]], ["Tozalash", ["Chelak", "Cho'tka va xokandoz", "Purkagich"]], ["Hammom", ["Sochiqlar", "Hammom to'plami", "Tog'ora"]], ["Bolalar", ["Yog'och kubiklar", "Piramida"]]];

/** A club's games (their logos are in public/klub/games) and what else it may have. */
export const GAMES: [id: string, title: string][] = [["cs2", "Counter-Strike 2"], ["dota2", "Dota 2"], ["pubg", "PUBG"], ["valorant", "Valorant"], ["fortnite", "Fortnite"], ["gta", "GTA V"], ["fc", "EA Sports FC"], ["lol", "League of Legends"], ["mc", "Minecraft"], ["apex", "Apex Legends"], ["tekken", "Tekken 8"]];
export const MORE_NAMES: Record<string, string> = { cup: "Bar", mic: "Striming xonasi", dice: "Stol o'yinlari", cake: "Tug'ilgan kun", keyboard: "O'z qurilmasi bilan kelish", hanger: "Garderob" };

/** Many-of-one answers: sizes and kinds of goods. */
export function choicesOf(screen: NicheScreen, wiz: Wiz): string[] {
  if (screen === "oyinlar") return GAMES.map(([, title]) => title);
  if (screen === "qulaylik") return Object.values(MORE_NAMES);
  if (screen === "turlar" && wiz.niche === "elektronika") return GADGETS.map(([kind]) => kind);
  if (screen === "turlar" && wiz.niche === "taqinchoq") return JEWELS.map(([kind]) => kind);
  if (screen === "turlar" && wiz.niche === "uy") return HOUSE.map(([kind]) => kind);
  if (screen === "turlar") return ["Klassik", "Sport", "Aqlli", "Mexanik", "Bolalar", "Devor soati", "Tasma va aksessuar"];
  const kid = wiz.audience === "bola";
  if (wiz.niche === "krossovka") return kid ? range(24, 36) : wiz.audience === "ayol" ? range(35, 41) : wiz.audience === "erkak" ? range(39, 46) : range(35, 46);
  return kid ? ["86", "92", "98", "104", "110", "116", "122", "128", "134", "140", "146"] : ["XS", "S", "M", "L", "XL", "XXL", "3XL", "Standart"];
}
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => String(from + index));

export const pickedOf = (wiz: Wiz, screen: NicheScreen) => (Array.isArray(wiz.answers[screen]) ? (wiz.answers[screen] as string[]) : []);

/** Opening hours: which days, from, to. */
export const DAY_SETS: [id: string, title: string, last: number][] = [["7", "Har kuni", 6], ["6", "Dush–Shan", 5], ["5", "Dush–Jum", 4]];
/** A club works every day: round the clock or by hours. */
export const daySets = (niche: WizNiche | null): readonly (readonly [string, string, number])[] => (niche === "klub" ? [["24", "Kecha-yu kunduz", 6], ["7", "Soat bo'yicha", 6]] : DAY_SETS);
/** The latest closing time after midnight. */
export const lastEnd = (niche: WizNiche | null) => (niche === "klub" ? "06:30" : "04:00");
export const TIMES = (niche: WizNiche | null, end: boolean) => {
  const list = Array.from({ length: 37 }, (_, index) => `${String(6 + Math.floor(index / 2)).padStart(2, "0")}:${index % 2 ? "30" : "00"}`).filter((one) => one < "24:00");
  if (end && niche === "klub") return [...list, "00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00"];
  return end && niche === "fastfood" ? [...list, "00:00", "01:00", "02:00", "03:00"] : list;
};
export const hoursStart = (niche: WizNiche | null): [string, string, string] => (niche === "klub" ? ["24", "10:00", "02:00"] : niche === "fastfood" ? ["7", "10:00", "23:00"] : niche === "sartarosh" ? ["7", "08:00", "21:00"] : niche === "salon" ? ["7", "09:00", "20:00"] : ["6", "09:00", "18:00"]);
export function hoursLine(days: string, from: string, to: string) {
  if (days === "24") return "Har kuni, 24 soat";
  const time = `${from} – ${to}`;
  return days === "7" ? `Har kuni, ${time}` : days === "6" ? `Dush–Shan ${time}, Yak yopiq` : `Dush–Jum ${time}, Shan–Yak yopiq`;
}
/** The same for the checkout: working days, Saturday, Sunday. */
export function hoursByDay(line: string): [string, string][] {
  const time = /(\d\d:\d\d) – (\d\d:\d\d)/.exec(line);
  if (!time) return [];
  const open: [string, string] = [time[1], time[2]];
  return [open, /Dush–Jum/.test(line) ? ["", ""] : open, /^Har kuni/.test(line) ? open : ["", ""]];
}

/** Ready names for one-tap adding, with the department each goes to. */
export function readyGoods(wiz: Wiz): [name: string, category: string][] {
  const { audience } = wiz;
  switch (wiz.niche) {
    case "fastfood": return [["Klassik burger", "Burgerlar"], ["Chizburger", "Burgerlar"], ["Tovuqli lavash", "Lavash va sendvich"], ["Mol go'shtli lavash", "Lavash va sendvich"], ["Hot-dog", "Hot-dog"], ["Kartoshka fri", "Garnirlar"], ["Kola", "Ichimliklar"]];
    case "stomatologiya": return [["Ko'rik va maslahat", "Terapiya"], ["Plomba", "Terapiya"], ["Professional tozalash", "Gigiyena"], ["Tish oqartirish", "Estetika"], ["Implant", "Jarrohlik"], ["Tish olish", "Jarrohlik"], ["Breket", "Ortodontiya"], ["Bolalar tishini davolash", "Bolalar"]];
    case "salon": {
      const women: [string, string][] = [["Soch turmagi", "Soch"], ["Soch bo'yash", "Soch"], ["Manikyur", "Tirnoq"], ["Pedikyur", "Tirnoq"], ["Qosh terish", "Yuz"], ["Makiyaj", "Yuz"], ["Kiprik uzaytirish", "Yuz"]];
      const men: [string, string][] = [["Erkaklar soch olish", "Soch"], ["Soqol olish", "Soqol"], ["Soqolga shakl berish", "Soqol"], ["Bolalar soch olish", "Soch"], ["Yuz tozalash", "Yuz"]];
      return audience === "erkak" ? men : audience === "ayol" ? women : [...women.slice(0, 5), ...men.slice(0, 3)];
    }
    case "sartarosh": return [["Soch olish", "Soch"], ["Soch va soqol", "Soch"], ["Soqol", "Soqol"], ["Bolalar soch olish", "Soch"], ["Yuz tozalash", "Yuz"], ["Kuyov obrazi", "Soch"]];
    case "atir": return audience === "erkak" ? [["Sauvage", "Erkak atirlari"], ["Bleu de Chanel", "Erkak atirlari"], ["Creed Aventus", "Erkak atirlari"], ["Sovg'a to'plami", "Sovg'a to'plamlari"]]
      : audience === "ayol" ? [["Coco Mademoiselle", "Ayol atirlari"], ["Miss Dior", "Ayol atirlari"], ["Black Opium", "Ayol atirlari"], ["Sovg'a to'plami", "Sovg'a to'plamlari"]]
      : [["Sauvage", "Erkak atirlari"], ["Miss Dior", "Ayol atirlari"], ["Baccarat Rouge 540", "Uniseks atirlar"], ["Tobacco Vanille", "Uniseks atirlar"], ["Sovg'a to'plami", "Sovg'a to'plamlari"]];
    case "kiyim": return audience === "bola" ? [["Maktab formasi", "Maktab"], ["Futbolka", "Futbolkalar"], ["Kombinezon", "Kombinezonlar"], ["Kurtka", "Ustki kiyim"], ["Shim", "Shimlar"]]
      : audience === "erkak" ? [["Ko'ylak", "Ko'ylaklar"], ["Futbolka", "Futbolkalar"], ["Jinsi shim", "Shimlar"], ["Kostyum", "Kostyumlar"], ["Kurtka", "Ustki kiyim"]]
      : audience === "hamma" ? [["Ko'ylak", "Ko'ylaklar"], ["Kurtka", "Ustki kiyim"], ["Jinsi shim", "Shimlar"], ["Futbolka", "Futbolkalar"], ["Palto", "Ustki kiyim"], ["Ro'mol", "Aksessuarlar"]]
      : [["Ko'ylak", "Ko'ylaklar"], ["Bluzka", "Bluzkalar"], ["Yubka", "Yubkalar"], ["Jinsi shim", "Shimlar"], ["Palto", "Ustki kiyim"], ["Ro'mol", "Aksessuarlar"]];
    case "krossovka": return audience === "bola" ? [["Bolalar krossovkasi", "Krossovkalar"], ["Maktab poyabzali", "Maktab"], ["Sandal", "Sandallar"], ["Sport paypoq", "Aksessuarlar"]]
      : [["Yugurish krossovkasi", "Yugurish"], ["Kundalik krossovka", "Kundalik"], ["Oq keda", "Kedalar"], ["Basketbol krossovkasi", "Basketbol"], ["Sport paypoq", "Aksessuarlar"]];
    case "klub": return [["Asosiy zal", "Kompyuter zallari"], ["VIP zal", "Kompyuter zallari"], ["Pro zal", "Kompyuter zallari"], ["PlayStation 5", "PlayStation"], ["Kinozal", "Kinozal"]];
    case "elektronika": { const kinds = pickedOf(wiz, "turlar"); return GADGETS.filter(([kind]) => (kinds.length ? kinds.includes(kind) : ["Quvvat", "Audio", "Soat va uzuk"].includes(kind))).flatMap(([kind, names]) => names.map((name): [string, string] => [name, kind])); }
    case "taqinchoq": { const kinds = pickedOf(wiz, "turlar"); return JEWELS.filter(([kind]) => (kinds.length ? kinds.includes(kind) : ["Uzuk", "Zirak", "Zanjir va kulon"].includes(kind))).flatMap(([kind, names]) => names.map((name): [string, string] => [name, kind])); }
    case "uy": { const kinds = pickedOf(wiz, "turlar"); return HOUSE.filter(([kind]) => (kinds.length ? kinds.includes(kind) : ["Oshxona", "Dasturxon", "Tozalash"].includes(kind))).flatMap(([kind, names]) => names.map((name): [string, string] => [name, kind])); }
    case "soat": {
      const names: Record<string, string> = { Klassik: "Klassik qo'l soati", Sport: "Sport soati", Aqlli: "Aqlli soat", Mexanik: "Mexanik soat", Bolalar: "Bolalar soati", "Devor soati": "Devor soati", "Tasma va aksessuar": "Charm tasma" };
      const kinds = pickedOf(wiz, "turlar");
      return (kinds.length ? kinds : ["Klassik", "Sport", "Aqlli"]).map((kind) => [names[kind] ?? kind, kind]);
    }
    default: return [];
  }
}

const same = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
/** The department of something the owner typed: a ready name inside it decides. */
export function departmentOf(wiz: Wiz, name: string): string | null {
  const typed = same(name);
  const hit = readyGoods(wiz).find(([ready]) => same(ready) === typed) ?? readyGoods(wiz).find(([ready]) => typed.includes(same(ready)) || (same(ready).length > 4 && same(ready).includes(typed) && typed.length > 4));
  return hit?.[1] ?? null;
}
