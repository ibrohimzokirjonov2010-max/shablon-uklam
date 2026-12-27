import type { Product } from "./data/types";

/** Almaz Silver: the silver shop in Chorsu Gold Centre the "Almaz Silver" design was taken from. Pictures and letters are in public/almaz. */
export const ALMAZ_TITLE = "925 proba kumush uzuklar";
export const ALMAZ_LEAD = "Moissanite toshli, model va ismingiz yozilgan uzuklar. Chorsu Gold Centre, 104-do‘kon.";
export const ALMAZ_ADDRESS = "Chorsu Gold Centre, 104-do‘kon";
export const ALMAZ_OWN_LEAD = "Uzuk, taqinchoq va ismingiz yozilgan sovg‘alar. O‘lchamini tanlang, saytning o‘zida buyurtma bering.";

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type AlmazShop = { chat: string; map: string };
export const ALMAZ_FACTS: AlmazShop = { chat: "almaz.zakaz", map: "https://www.google.com/maps/search/?api=1&query=Chorsu%20Gold%20Center%20Toshkent" };

/** Letters go on a piece with this tag; the panel offers it as a tick. */
export const ENGRAVED = "Ism yoziladi";
export const RING_SIZES = Array.from({ length: 15 }, (_, index) => String(15 + index / 2).replace(".", ","));
export const ALMAZ_PHOTO = (name: string) => `/almaz/${name}.webp`;
const STONES = "Moissanite", MODELS = "Model uzuk", NAMES = "Ism yozilgan", CHAINS = "Zanjir va braslet";
/** Sections with the pictures the shop gave them. */
export const ALMAZ_KINDS: [name: string, photo: string][] = [[STONES, "halo"], [MODELS, "rope"], [NAMES, "named"], [CHAINS, "cubanbr"]];
type Row = [id: string, name: string, kind: string, photo: string, marks: string, text: string];
// Marks: o = has ring sizes, y = letters can be engraved, k = shown large, m = moissanite stone.
const LIST: Row[] = [
  ["bir-toshli", "Bir toshli uzuk", STONES, "solitaire", "okm", "Olti tirnoqli baland o‘rnatma. Tosh yorug‘likni har tomondan oladi."],
  ["halo", "Halo uzuk", STONES, "halo", "om", "Markaziy tosh atrofida mayda toshlar halqasi, yelkasida tosh yo‘lagi."],
  ["arqon", "Arqon uzuk", MODELS, "rope", "o", "Uch tola kumush bir-biriga eshilgan. Har kuni taqish uchun qulay."],
  ["ismli", "Ism yozilgan uzuk", NAMES, "named", "oy", "Tashqi tomoniga ism, sana yoki qisqa so‘z yoziladi."],
  ["uch-toshli", "Uch toshli uzuk", STONES, "three", "om", "Bitta yirik va ikki yon tosh, silliq yumaloq halqada."],
  ["kuba", "Kuba braslet", CHAINS, "cubanbr", "", "Zich kuba to‘qimasi, yuzasi tekis silliqlangan. Uzunligini buyurtmada yozing."],
  ["muhr", "Muhr uzuk", MODELS, "signet", "oy", "Yuzasi keng va silliq. Bosh harf yoki belgi o‘yib yoziladi."],
  ["juftlik", "Juftlik uzuklari", NAMES, "couple", "oyk", "Ikki uzuk, ikki ism. Ikkinchi o‘lchamni izohda yozib qoldiring."],
  ["davra", "Davra toshli uzuk", STONES, "eternity", "om", "Butun aylana bo‘ylab bir xil toshlar. Boshqa uzuk bilan birga ham taqiladi."],
  ["kulon", "Moissanite kulon", CHAINS, "pendant", "m", "Tosh atrofi mayda toshlar bilan o‘ralgan, ingichka zanjiri bilan."],
  ["zanjir-uzuk", "Zanjir uzuk", MODELS, "cuban", "o", "Zanjir bo‘g‘inlaridan yasalgan ochiq to‘qimali uzuk."],
  ["bolgalangan", "Bolg‘alangan uzuk", MODELS, "hammered", "o", "Yuzasidagi har bir qirra yorug‘likni alohida qaytaradi."],
  ["tennis", "Tennis braslet", CHAINS, "tennis", "m", "Bir qatorda uzluksiz moissanite toshlar. Bilak uzunligini buyurtmada yozing."],
  ["silliq", "Silliq halqa", MODELS, "plain", "oy", "Bezaksiz, oynadek silliqlangan. Ichiga yoki tashqarisiga yozuv tushiriladi."],
];
export const ALMAZ_COUNT = LIST.length;
/** The strip on the first page begins with these. */
export const ALMAZ_STRIP = ["bir-toshli", "juftlik", "bolgalangan", "tennis", "davra", "muhr", "kulon"].map((id) => `az-${id}`);

export function almazGoods(): Product[] {
  return LIST.map(([id, name, category, photo, marks, text], index) => ({
    id: `az-${id}`, sku: `AZ-${String(index + 1).padStart(3, "0")}`, name, category, price: 0, hidePrice: true, stock: 10, active: true, image: ALMAZ_PHOTO(photo), images: [], colors: [],
    description: [text, "Materiali: Kumush 925 proba", ...(marks.includes("m") ? ["Toshi: moissanite tosh"] : [])].join("\n"),
    sizes: marks.includes("o") ? RING_SIZES : [], tags: marks.includes("y") ? [ENGRAVED] : [], ...(marks.includes("k") ? { featured: true } : {}),
  }));
}

/* ------------------------------------------------- colour */

const curve = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4), back = (value: number) => { const on = Math.min(1, Math.max(0, value)); return Math.round((on <= 0.0031308 ? on * 12.92 : 1.055 * on ** (1 / 2.4) - 0.055) * 255); };
/** Lightness, strength and hue (OKLCH) of a #rrggbb colour. */
export function lchOf(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => curve(parseInt(hex.slice(at, at + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}
/** The colour with its hue turned and its strength changed; the ring in 3D is lit with it. */
export function turned(hex: string, turn: number, strength: number) {
  const { l: L, c, h } = lchOf(hex), at = ((h + turn) * Math.PI) / 180, A = c * strength * Math.cos(at), B = c * strength * Math.sin(at);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return `#${[4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((one) => back(one).toString(16).padStart(2, "0")).join("")}`;
}
export const GARNET = "#640719";
