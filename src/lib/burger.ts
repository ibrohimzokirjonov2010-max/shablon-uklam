import type { Product } from "./data/types";

/** Menu of 505 Burger: the goods the "505" design comes with. Pictures are in public/burger505. */

export const BURGER_PHOTO = (name: string) => `/burger505/${name}.webp`;
export const BURGER_LEAD = "Issiq burger va hot-doglar eshigingizgacha.";
export const BURGER_ASK = "Qorningiz ochdimi?";
const CATS = ["Aksiya 2+1", "Burgerlar", "Hot doglar", "Gazaklar", "Ichimliklar", "Souslar"];

// id | category | name | sizes and prices | picture | what it is made of
const LIST = `
lavash|0|Lavash|=40000|lavash|Go'shtli lavash: fri, bodring va pomidor bilan.
haggi|0|Haggi|=40000|haggi|Qarsildoq nonda donar go'sht, bodring va sous.
doner|0|Doner|=40000|doner|Grilda qizartirilgan nonda donar go'sht va pomidor.
burger-classic|1|Classic burger|=32000|burger-classic|Suvli kotlet, yangi salat bargi va maxsus sous
cheeseburger|1|Cheeseburger|=36000|cheeseburger|Kotlet, cheddar pishlog'i, bodring va salat
double-classic|1|Double Classic|=44000|double-classic|Ikki qavat kotlet, pomidor, bodring va salat
double-cheese|1|Double Cheese|=48000|double-cheese|Ikki kotlet, ikki qavat cheddar, pomidor
chicken-burger|1|Chicken Burger|=27000|chicken-burger|Qarsildoq tovuq filesi, salat va mayonez sousi
hotlet-mix|2|Hotlet Mix|L=25000; XL=40000|hotlet-mix|Ikki kotlet, sosiska, salat va souslar
hotlet|2|Hotlet|L=25000; XL=40000|hotlet|Kotletli hot-dog, pomidor va salat bilan
hotdog-classic|2|Hot-dog Classic|L=13000; XL=20000; XXL=25000|hotdog-classic|Koreyscha sabzi va sous bilan klassik hot-dog
hotdog-goshtli|2|Go'shtli|L=18000; XL=26000; XXL=35000|hotdog-goshtli|Bo'lak go'sht, pishloq va piyoz bilan
club-sandwich|3|Club Sandwich|=36000|club-sandwich|Uch qavatli sendvich, fri kartoshka bilan
fri|3|Fri kartoshka|=15000|fri|Oltin rang, qarsildoq fri
derevenski|3|Derevenski|=17000|derevenski|Ziravorli qishloqcha kartoshka
shariki|3|Shariki|=18000|shariki|Kartoshkali pishloqli sharchalar
naggets|3|Naggets|6 ta=15000; 8 ta=21000|naggets|Tovuq naggetslari
strips|3|Strips|3 ta=22000; 5 ta=32000|strips|Achchiq qarsildoq tovuq stripslari
coca-cola|4|Coca-Cola|0,5 L=10000; 1 L=16000; 1,5 L=20000|cola|Muzdek klassik Coca-Cola
fanta|4|Fanta|0,5 L=10000; 1 L=16000; 1,5 L=20000|fanta|Apelsinli muzdek Fanta
fusetea|4|FuseTea|0,5 L=10000; 1 L=16000; 1,5 L=20000|fusetea|Sovuq choy, shaftoli ta'mi bilan
chortoq|4|Chortoq|0,33 L=15000|chortoq|Chortoq gazlangan mineral suvi
mayonez|5|Mayonez|=4000|mayonez|Kichik idishda qaymoqsimon mayonez
ketchup|5|Ketchup|=4000|ketchup|Kichik idishda pomidorli ketchup
sirli-sous|5|Sirli sous|=4000|sirli-sous|Kichik idishda cheddar pishloqli sous
sous-505|5|505 maxsus sous|=4000|sous-505|Bizning firmaviy sousimiz, kichik idishda
`.trim().split("\n");
export const BURGER_COUNT = LIST.length;

/** `real`: the menu of 505 Burger itself, with its 2+1 offer. An owner gets the dishes without that offer: a free third piece is theirs to decide on. */
export function burgerGoods(real = false): Product[] {
  return LIST.map((line, index) => {
    const [id, category, name, sizes, image, description] = line.split("|");
    const list = sizes.split("; ").map((one) => { const at = one.lastIndexOf("="); return { name: one.slice(0, at), price: Number(one.slice(at + 1)) }; });
    const offer = category === "0";
    return {
      id: `b505-${id}`, name: !real && id === "sous-505" ? "Maxsus sous" : name, sku: `B-${String(index + 1).padStart(3, "0")}`, category: offer && !real ? "Lavash va doner" : CATS[Number(category)], price: Math.min(...list.map((one) => one.price)), stock: 50, active: true,
      image: BURGER_PHOTO(image), description, sizes: [], colors: [], ...(list.length > 1 ? { portions: list } : list[0].name ? { volume: list[0].name } : {}), ...(offer && real ? { gift: true } : {}),
      ...(["burger-classic", "hotlet-mix", "lavash", "double-cheese"].includes(id) ? { featured: true } : {}),
    };
  });
}

/** What only the real shop may say; shown on the template's own page and never copied to an owner's site. */
export type BurgerFacts = { zone: string; banners: [image: string, alt: string, to: string][]; perks: string[]; foot: string[] };
export const BURGER_FACTS: BurgerFacts = {
  zone: "1 km gacha bepul",
  banners: [
    ["b-aksiya", "2+1 aksiya: 2 ta oling, 3-chisi sovg'a. Lavash, Haggi va Doner", "Aksiya 2+1"],
    ["b-birinchi-buyurtma-10", "Birinchi buyurtmaga 10% chegirma, Telegram bot orqali", "https://t.me/burger505_bot?start=promo"],
    ["b-qorningiz-ochdimi-1km", "Qorningiz ochdimi? 1 km gacha yetkazib berish bepul", "Burgerlar"],
    ["b-classic-burger", "Classic burger, 32 000 so'm", "b505-burger-classic"],
    ["b-hotlet-mix", "Hotlet Mix: L 25 000, XL 40 000 so'm", "b505-hotlet-mix"],
    ["b-lavash", "Lavash, 40 000 so'm", "b505-lavash"],
    ["b-haggi", "Haggi, 40 000 so'm", "b505-haggi"],
    ["b-doner", "Doner, 40 000 so'm", "b505-doner"],
    ["b-yetkazib-berish-1km", "1 km gacha bepul, 4,5 km gacha Yandex orqali yetkazamiz", "Burgerlar"],
  ],
  perks: ["1 km gacha bepul, 4,5 km gacha Yandex orqali", "Naqd yoki karta bilan kuryerga to'lov"],
  foot: ["1 km gacha yetkazib berish bepul", "4,5 km gacha Yandex orqali"],
};
