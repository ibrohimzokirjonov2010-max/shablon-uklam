import type { Product } from "./data/types";

/** Soul Watch: the watch shop the "Soul Watch" design was taken from. Its drawn watches are in public/soul; those in public/soul/t have no emblem on the dial and are for an owner's site. */
export const SOUL_TITLE = "Qo‘lingizga yarashgan soat";
export const SOUL_LEAD = "Bilagingiz o‘lchamini kiriting, soat qo‘lingizda qanday turishini ko‘ring. Buyurtma uchun ro‘yxatdan o‘tish shart emas.";
export const SOUL_OWN_LEAD = "Soatni tanlang va saytning o‘zida buyurtma bering. Ro‘yxatdan o‘tish shart emas.";
export const PLUM = "#7A5A72";
export const SOUL_PHOTO = (name: string, real = false) => `/soul/${real ? "" : "t/"}${name}.webp`;

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type SoulShop = { instagram: string; telegram: string };
export const SOUL_FACTS: SoulShop = { instagram: "18 ming", telegram: "9,5 ming" };

type Shade = [id: string, name: string, group: string, swatch: string, gone?: 0];
/** The drawn watch: how many mm one unit of the picture is (for a 1 mm case), its radius, half of the strap and how the strap narrows. */
type Case = [unit: number, r: number, strap: number, taper: number];
type Row = [slug: string, name: string, kind: string, price: number, was: number, marks: string, text: string, size: string, thick: number, strap: string, movement: string, shape: Case | null, shades: Shade[]];
// Marks: t = on the first page, y = new.
const LIST: Row[] = [
  ["nafis", "Nafis", "Ayollar", 420000, 0, "ty", "Yupqa korpus, to‘rsimon po‘lat tasma. Ko‘ylak yengi ostida sezilmaydi.", "28 mm", 7, "To‘rsimon po‘lat", "Kvars", [0.003863988, 132, 70, 0.82], [["pushti", "Pushti oltin", "pushti", "#e8b7a4"], ["tilla", "Tilla rang", "oq", "#e2c079"], ["olxori", "Olxo‘ri", "binafsha", "#6b3f60"]]],
  ["sahar", "Sahar", "Ayollar", 380000, 0, "t", "Zumrad siferblat va charm tasma. Kundalik kiyimga ham, bayramga ham mos.", "32 mm", 8, "Charm", "Kvars", [0.003566334, 143, 76, 0.82], [["zumrad", "Zumrad", "yashil", "#1f5c47"], ["sut", "Sut rang", "oq", "#f0e6d6"], ["anor", "Anor", "qizil", "#7c1f33", 0]]],
  ["marvarid", "Marvarid", "Ayollar", 560000, 640000, "t", "Sadaf jiloli siferblat, atrofida toshlar. Sovg‘a uchun eng ko‘rkam modellardan.", "30 mm", 8, "Po‘lat bilaguzuk", "Kvars", [0.003709199, 137, 73, 0.86], [["kumush", "Kumush rang", "oq", "#dfe4ea"], ["pushti", "Pushti oltin", "pushti", "#e8b7a4"]]],
  ["ipak", "Ipak", "Ayollar", 450000, 0, "y", "To‘rtburchak korpus va rim raqamlari. Klassik ko‘rinish, ingichka charm tasma.", "26 × 34 mm", 7, "Charm", "Kvars", [0.005040323, 126, 77, 0.82], [["qora", "Qora charm", "oq", "#26222a"], ["konyak", "Konyak charm", "oq", "#a5623a"]]],
  ["lola", "Lola", "Ayollar", 520000, 0, "", "Sakkiz qirrali korpus, ikki rangli metall. Bilaguzuk o‘rnini ham bosadi.", "29 mm", 8, "Po‘lat bilaguzuk", "Kvars", [0.003922292, 135, 79, 0.86], [["anor", "Anor va tilla", "qizil", "#8a1f3a"], ["moviy", "Moviy va kumush", "kok", "#9fc3dc"]]],
  ["oydin", "Oydin", "Ayollar", 490000, 0, "t", "Siferblatida oy fazasi oynasi bor. Tungi ko‘k rang va oltin rang korpus.", "34 mm", 9, "Charm", "Kvars", [0.003434066, 149, 79, 0.82], [["tun", "Tungi ko‘k", "kok", "#22305f"], ["kul", "Kulrang", "kulrang", "#8d8790"]]],
  ["lochin", "Lochin", "Erkaklar", 690000, 0, "t", "Uch oynali siferblat va po‘lat bilaguzuk. Vazni sezilib turadi.", "42 mm", 12, "Po‘lat bilaguzuk", "Kvars, xronograf", [0.002990431, 171, 90, 0.86], [["qora", "Qora siferblat", "qora", "#1b1b20"], ["kok", "Ko‘k siferblat", "kok", "#1d3f74"]]],
  ["sarkor", "Sarkor", "Erkaklar", 640000, 0, "ty", "Yirik nuqtali belgilar qorong‘ida ham oson o‘qiladi. Sanasi bor.", "41 mm", 12, "Po‘lat bilaguzuk", "Kvars", [0.003039514, 168, 89, 0.86], [["yashil", "Yashil", "yashil", "#14503c"], ["kok", "Ko‘k", "kok", "#17376b"], ["qora", "Qora", "qora", "#1a1a1e"]]],
  ["samo", "Samo", "Erkaklar", 460000, 0, "", "Ortiqcha belgisiz, yupqa va yengil. To‘rsimon tasma bilakka moslab qisqartiriladi.", "40 mm", 7, "To‘rsimon po‘lat", "Kvars", [0.003090235, 165, 87, 0.82], [["qora", "To‘liq qora", "qora", "#1b1b20"], ["kumush", "Kumush va ko‘k", "kok", "#274b7d"]]],
  ["karvon", "Karvon", "Erkaklar", 480000, 0, "t", "Arab raqamlari, kichik soniya oynasi va qalin charm tasma.", "40 mm", 10, "Charm", "Kvars", [0.003090235, 165, 87, 0.82], [["qum", "Qum rang", "oq", "#e3d3b4"], ["qora", "Qora", "qora", "#232024"]]],
  ["tun", "Tun", "Erkaklar", 720000, 790000, "", "Sakkiz qirrali qora korpus va silikon tasma. Sport va shahar uchun.", "43 mm", 13, "Silikon", "Kvars", [0.003049645, 173, 102, 0.82], [["qora", "Qora va pushti oltin", "qora", "#201d22"], ["kok", "Tungi ko‘k", "kok", "#1c2f52"]]],
  ["juft-visol", "Visol", "Juftlik", 890000, 0, "t", "Bir uslubdagi ikki soat: erkaklar uchun 40 mm, ayollar uchun 32 mm.", "40 va 32 mm", 8, "Charm", "Kvars", null, [["ko-k", "Ko‘k va sut rang", "kok", "#2b4470"]]],
];
export const SOUL_COUNT = LIST.length;
export const SOUL_NEW = "Yangi";
/** The watches shown on the wrist on the first page, and the covers of the two big sections. */
export const SOUL_WRIST = ["nafis", "oydin", "karvon", "tun"].map((slug) => `sw-${slug}`);
export const SOUL_COVERS = ["marvarid", "sarkor"].map((slug) => `sw-${slug}`);

export function soulGoods(real = false): Product[] {
  return LIST.map(([slug, name, category, price, was, marks, text, size, thick, strap, movement, , shades], index) => {
    const photos = shades.flatMap(([id]) => [SOUL_PHOTO(`${slug}-${id}`, real), SOUL_PHOTO(`${slug}-${id}-d`, real)]), variants = shades.map(([, color, , , gone], at) => ({ size: "", color, sku: `SW-${index + 1}-${at + 1}`, stock: gone === 0 ? 0 : 10 }));
    return {
      id: `sw-${slug}`, sku: `SW-${String(index + 1).padStart(3, "0")}`, name, category, price: was || price, ...(was ? { salePrice: price } : {}), stock: variants.reduce((sum, one) => sum + one.stock, 0), active: true, image: photos[0], images: photos.slice(1),
      description: [text, `Diametri: ${size}`, `Qalinligi: ${thick} mm`, `Tasmasi: ${strap}`, `Mexanizmi: ${movement}`, "Oynasi: Mineral shisha"].join("\n"),
      sizes: [], colors: shades.map(([, color]) => color), variants, tags: marks.includes("y") ? [SOUL_NEW] : [], ...(marks.includes("t") ? { featured: true } : {}),
    };
  });
}

/** What is known about a ready picture: its shade and, for the wrist, its shape. */
export const SOUL_SHOTS = new Map<string, { group: string; swatch: string; shape: Case | null }>(LIST.flatMap(([slug, , , , , , , , , , , shape, shades]) => shades.map(([id, , group, swatch]) => [`${slug}-${id}`, { group, swatch, shape }] as const)));
export const SOUL_HUES: Record<string, [name: string, hex: string]> = {
  oq: ["Oq", "#f7f1e8"], qora: ["Qora", "#1b1b20"], kok: ["Ko‘k", "#234a85"], yashil: ["Yashil", "#1b5a45"], qizil: ["To‘q qizil", "#7c1f33"], pushti: ["Pushti", "#e9bbaa"], binafsha: ["Binafsha", "#6b3f60"], kulrang: ["Kulrang", "#97909a"],
};
