import type { Product } from "./data/types";
import { fortimeGoods } from "./fortime";

/** Watches UZB: the watch shop in Chilonzor the "Watches UZB" design was taken from. Its film and pictures are in public/watches; "-toza" has no name on the dial. */
export type Lang = "uz" | "ru";
export type Pair = [uz: string, ru: string];
const MEDIA = (name: string) => `/watches/${name}`;
export const FILM = { shop: { film: MEDIA("hero.mp4"), still: MEDIA("hero.webp"), visit: MEDIA("visit.webp") }, own: { film: MEDIA("hero-toza.mp4"), still: MEDIA("hero-toza.webp"), visit: MEDIA("visit-toza.webp") } };
export const WATCHES_TITLE = "Chilonzordagi qo‘l soatlari do‘koni";
export const WATCHES_LEAD = "Do‘konda taqib ko‘ring yoki yetkazib berishga buyurtma qiling. Alif va Uzum Nasiya orqali bo‘lib to‘lash mumkin.";
export const WATCHES_ADDRESS = "Chilonzor 19-mavze, 24";

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type WatchShop = { channel: string; phone2: string; map: string };
export const WATCHES_FACTS: WatchShop = { channel: "https://t.me/+XtmQS986B3U2MmYy", phone2: "+998200097795", map: "Toshkent, Chilonzor 19-mavze, 24" };

const MEN = "Erkaklar", WOMEN = "Ayollar";
// The shop keeps its watches in its Telegram channel, so the design is shown with sample goods: the ready watch and its name, text and facts in both languages.
type Row = [id: string, category: string, name: Pair, text: Pair, facts: [Pair, Pair][]];
const F = {
  japan: [["Mexanizmi", "Механизм"], ["Yaponiya", "Япония"]], quartz: [["Mexanizmi", "Механизм"], ["Kvarts, elektron", "Кварцевый, электронный"]], sapphire: [["Oynasi", "Стекло"], ["Safir", "Сапфировое"]], mineral: [["Oynasi", "Стекло"], ["Mineral, tiniq", "Минеральное"]],
  steelStrap: [["Tasmasi", "Ремешок"], ["Metall braslet", "Металлический браслет"]], leather: [["Tasmasi", "Ремешок"], ["Charm", "Кожа"]], rubber: [["Tasmasi", "Ремешок"], ["Kauchuk", "Каучук"]], steel: [["Korpusi", "Корпус"], ["Zanglamaydigan metall", "Нержавеющий металл"]],
  digital: [["Displeyi", "Дисплей"], ["Raqamli", "Цифровой"]], both: [["Displeyi", "Дисплей"], ["Strelkali va raqamli", "Стрелки и цифры"]], alarm: [["Funksiyalari", "Функции"], ["Budilnik, sekundomer", "Будильник, секундомер"]], butterfly: [["Qulfi", "Застёжка"], ["Babochka", "Бабочка"]],
} satisfies Record<string, [Pair, Pair]>;
const LIST: Row[] = [
  ["ibso-oval-1", MEN, ["IBSO Oval", "IBSO Oval"], ["Yupqa oval korpus va ikki strelka. Ko‘ylak yengi ostiga ham sig‘adi.", "Тонкий овальный корпус и две стрелки. Легко помещается под рукав рубашки."], [F.japan, F.mineral, F.leather]],
  ["oristar-metall-1", MEN, ["Oristar, metall braslet", "Oristar, металлический браслет"], ["Safir oyna, to‘lqin naqshli yashil siferblat va sana ko‘rsatkichi.", "Сапфировое стекло, зелёный циферблат с волнистым узором и окошко даты."], [F.japan, F.sapphire, F.steelStrap]],
  ["old-money-1", WOMEN, ["Old Money, braslet soat", "Old Money, часы-браслет"], ["Bir qarashda bilaguzuk, yaqinroq qarasangiz soat.", "На первый взгляд браслет, а приглядитесь: часы."], [F.japan, F.steel, F.steelStrap]],
  ["seronis-charm-4", MEN, ["Seronis, charm tasma", "Seronis, кожаный ремешок"], ["Yupqa sakkizqirra korpus, oq siferblat va charm tasma.", "Тонкий восьмигранный корпус, белый циферблат и кожаный ремешок."], [F.japan, F.steel, F.leather, F.butterfly]],
  ["casio-a168-1", MEN, ["Casio A168 Vintage", "Casio A168 Vintage"], ["Yengil, aniq va har qanday kiyimga tushadigan retro soat.", "Лёгкие и точные ретро-часы, подходят к любой одежде."], [F.quartz, F.digital, F.alarm, F.steelStrap]],
  ["al-fajr-premium-2", WOMEN, ["Al Fajr Premium, pushti", "Al Fajr Premium, розовые"], ["Pushti charm tasma, namoz vaqtlari va qibla yo‘nalishi.", "Розовый кожаный ремешок, время намаза и направление киблы."], [[["Namoz vaqtlari", "Время намаза"], ["Azon vaqti bilan", "С сигналом азана"]], F.alarm, F.leather]],
  ["seronis-shashka-3", MEN, ["Seronis Shashka", "Seronis Shashka"], ["Sakkizqirra korpus va yorug‘likda jonlanadigan katakli siferblat.", "Восьмигранный корпус и клетчатый циферблат, который играет на свету."], [F.japan, F.steel, F.rubber, F.butterfly]],
  ["casio-aq240-2", WOMEN, ["Casio AQ-240, oq", "Casio AQ-240, белые"], ["Strelka ham, raqam ham bitta siferblatda. Ixcham va juda retro.", "Стрелки и цифры на одном циферблате. Компактные ретро-часы."], [F.both, F.steelStrap]],
  ["curren-kvadrat-1", MEN, ["Curren Kvadrat", "Curren Kvadrat"], ["Yumshoq kvadrat korpus, naqshli yashil siferblat va yorqin strelkalar.", "Мягкий квадратный корпус, зелёный циферблат с узором и яркие стрелки."], [F.japan, F.steel, F.steelStrap]],
  ["hayat-kvadrat-2", WOMEN, ["Hayat Kvadrat", "Hayat Kvadrat"], ["Burchaklari kesik to‘rtburchak korpus va mayda naqshli siferblat.", "Прямоугольный корпус со срезанными углами и циферблат с мелким узором."], [F.japan, F.steel, F.steelStrap]],
  ["seronis-kvadrat-1", MEN, ["Seronis Kvadrat", "Seronis Kvadrat"], ["Kvadrat korpus, yashil siferblat va yumshoq kauchuk tasma.", "Квадратный корпус, зелёный циферблат и мягкий каучуковый ремешок."], [F.japan, F.rubber]],
  ["casio-b650wb-1", MEN, ["Casio B650WB", "Casio B650WB"], ["Boshdan-oyoq qora: teskari displey va po‘lat braslet.", "Полностью чёрные: инверсный дисплей и стальной браслет."], [F.digital, F.alarm, F.steelStrap]],
  ["casio-a158-1", WOMEN, ["Casio A158", "Casio A158"], ["Birinchi soat uchun ham mos: sodda, ixcham va yengil.", "Подойдут и как первые часы: простые, компактные и лёгкие."], [F.digital, F.alarm, F.steelStrap]],
  ["miger-skelet-1", MEN, ["Miger, ochiq siferblat", "Miger, открытый циферблат"], ["Ichi ko‘rinib turadigan siferblat, katta korpus va oq kauchuk tasma.", "Открытый циферблат, крупный корпус и белый каучуковый ремешок."], [F.japan, F.sapphire, F.rubber]],
  ["oristar-sakkizqirra-1", MEN, ["Oristar Sakkizqirra", "Oristar, восьмигранные"], ["Yupqa sakkizqirra halqa va siferblat rangidagi yashil tasma.", "Тонкий восьмигранный безель и зелёный ремешок в тон циферблату."], [F.japan, F.sapphire, F.rubber]],
  ["casio-f91w-1", MEN, ["Casio F-91W", "Casio F-91W"], ["Yupqa, yengil va ortiqcha hech narsasi yo‘q elektron soat.", "Тонкие и лёгкие электронные часы без лишнего."], [F.digital, F.alarm, F.rubber]],
];
export const WATCHES_COUNT = LIST.length;

export function watchesGoods(): Product[] {
  const from = new Map(fortimeGoods().map((one) => [one.id, one]));
  return LIST.flatMap(([id, category, name, text, facts], index): Product[] => {
    const one = from.get(`soat-${id}`);
    return one ? [{ ...one, id: `wz-${id}`, sku: `WZ-${String(index + 1).padStart(3, "0")}`, name: name[0], category, tags: [], colors: [], images: (one.images ?? []).slice(0, 5), description: [text[0], ...facts.map(([label, value]) => `${label[0]}: ${value[0]}`)].join("\n") }] : [];
  });
}

/* The Russian side: a ready watch the owner has not rewritten is told in Russian too, and so are the usual names of sections and facts. */
const plain = (text: string) => text.toLowerCase().replace(/[‘’ʻʼ`']/g, "").trim();
const NAMES = new Map(LIST.flatMap(([, , name, text]) => [[plain(name[0]), name[1]], [plain(text[0]), text[1]]] as [string, string][]));
const WORDS = new Map<string, string>([
  ...LIST.flatMap(([, , , , facts]) => facts.flatMap(([label, value]) => [[plain(label[0]), label[1]], [plain(value[0]), value[1]]] as [string, string][])),
  ...([["Erkaklar", "Мужские"], ["Ayollar", "Женские"], ["Bolalar", "Детские"], ["Aksessuarlar", "Аксессуары"], ["Aksessuar", "Аксессуары"], ["Klassik", "Классические"], ["Sport", "Спортивные"], ["Raqamli", "Цифровые"], ["Mexanik", "Механические"], ["Aqlli soatlar", "Умные часы"], ["Aqlli soat", "Умные часы"], ["Tasmalar", "Ремешки"], ["Tasma", "Ремешки"], ["Namoz vaqti", "Время намаза"], ["Soatlar", "Часы"], ["Erkaklar soatlari", "Мужские часы"], ["Ayollar soatlari", "Женские часы"], ["Sovg‘a to‘plamlari", "Подарочные наборы"],
    ["Siferblat", "Циферблат"], ["Siferblati", "Циферблат"], ["Tasma", "Ремешок"], ["Oyna", "Стекло"], ["Korpus", "Корпус"], ["Mexanizm", "Механизм"], ["Suvga chidamliligi", "Водозащита"], ["Kafolati", "Гарантия"], ["Kafolat", "Гарантия"], ["Batareyasi", "Батарея"], ["Yoritgichi", "Подсветка"], ["To‘plamda", "В комплекте"], ["Vazni", "Вес"], ["Rangi", "Цвет"], ["O‘lchami", "Размер"], ["Diametri", "Диаметр"], ["Brendi", "Бренд"],
    ["Qora", "Чёрный"], ["Oq", "Белый"], ["Ko‘k", "Синий"], ["Yashil", "Зелёный"], ["Kumush", "Серебристый"], ["Oltin", "Золотой"], ["Oltin rang", "Золотой"], ["Jigarrang", "Коричневый"], ["Pushti", "Розовый"], ["Qizil", "Красный"], ["Kulrang", "Серый"], ["Moviy", "Голубой"], ["Bordo", "Бордовый"]] as [string, string][]).map(([uz, ru]): [string, string] => [plain(uz), ru]),
]);
/** Strap and case as facts, not as sections. */
const FACT_WORDS = new Map([["tasma", "Ремешок"], ["tasmasi", "Ремешок"], ["raqamli", "Цифровой"]]);
export const nameIn = (lang: Lang, text: string) => (lang === "ru" ? NAMES.get(plain(text)) ?? text : text);
export const wordIn = (lang: Lang, text: string, fact = false) => (lang === "ru" ? (fact ? FACT_WORDS.get(plain(text)) : plain(text) === "raqamli" ? "Цифровые" : undefined) ?? WORDS.get(plain(text)) ?? text : text);
