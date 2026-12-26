import type { Product } from "./data/types";

/** Alibi Store: the shoe shop the "Alibi" design was taken from. Pictures and 3D models are in public/alibi. */
const PHOTO = (name: string) => `/alibi/${name}.webp`;
const VIEW = (model: string, side: string) => `/alibi/3d/${model}-${side}.webp`;
export const ALIBI_ASK = "Bugun oyog'ingizda nima?";
export const ALIBI_LEAD = "Erkaklar va ayollar krossovkalari.";
/** The unbranded shoe of the first screen, used until the shop has a 3D pair of its own. */
export const SAMPLE_SHOE = { model: "/alibi/3d/midnight.glb", poster: "/alibi/3d/poster.webp" };

// model | brand | name | Ayol, Erkak or Uniseks | price | shown first | colour | picture | how many pictures | sizes
const LIST = `
nike-air-force-1|Nike|Air Force 1|U|820000|1|Oq|5742-0|5|36-46
nike-air-force-1|Nike|Air Force 1|U|820000|1|Qora-oq|5631-0|5|36-45
nike-air-force-1|Nike|Air Force 1|U|820000|1|Oq-ko'k|5631-1|5|36-45
travis-scott-jordan-1-low|Air Jordan|1 Low & Travis Scott|U|820000|1|Zaytun|5733-0|5|36-46
travis-scott-jordan-1-low|Air Jordan|1 Low & Travis Scott|U|820000|1|Ko'k-qora|5733-1|5|36-46
travis-scott-jordan-1-low|Air Jordan|1 Low & Travis Scott|U|820000|1|Qora|5733-2|5|36-46
travis-scott-jordan-1-low|Air Jordan|1 Low & Travis Scott|U|820000|1|Pushti|5652-0|5|36-41
puma-speedcat|Puma|Speedcat|A|850000|1|Pushti|5747-1|5|36-41
puma-speedcat|Puma|Speedcat|A|850000|1|Limon|5747-2|5|36-41
on-cloud-form-2|On|Cloudnova Form 2|U|820000|1|To'q ko'k|5693-2|5|36-46
on-cloud-form-2|On|Cloudnova Form 2|U|820000|1|Qora|5693-0|5|36-46
on-cloud-form-2|On|Cloudnova Form 2|U|820000|1|Kulrang|5693-1|5|36-46
air-jordan-4|Air Jordan|4|U|920000|1|Kulrang-yashil|5659-0|5|36-46
new-balance-9060|New Balance|90/60|A|920000|1|Kumush|5640-0|5|36-41
air-jordan-1-low|Air Jordan|1 Low|U|820000||Qora-oq|5628-0|5|36-46
air-jordan-1-low|Air Jordan|1 Low|U|820000||Qora-pushti|5736-0|5|36-41
air-jordan-1-low|Air Jordan|1 Low|U|820000||Oq-pushti|5736-1|5|36-41
nike-dunk-low|Nike|Dunk Low|A|820000||Sutrang-pushti|5740-0|5|36-41
on-cloud-solo-loewe|On|Cloudsolo & Loewe|U|820000||Qora-kulrang|5738-0|5|36-45
on-cloud-solo-loewe|On|Cloudsolo & Loewe|U|820000||Bordo|5633-0|5|36-41
new-balance-530|New Balance|530|U|850000||To'q ko'k|5689-0|5|36-46
on-cloudtilt|On|Cloudtilt|U|820000||Sutrang-yashil|5685-0|5|36-46
on-cloud-6|On|Cloud 6|U|820000||Oq-kulrang|5683-0|5|36-46
on-cloud-6|On|Cloud 6|U|820000||To'q yashil|5683-1|5|36-46
margiela-gat|Maison Margiela|GAT|A|820000||Oq-bej|5664-1|5|36-41
margiela-gat|Maison Margiela|GAT|A|820000||Qora|5664-0|5|36-41
onitsuka-tiger-mexico-66|Onitsuka Tiger|Mexico 66|A|820000||Sutrang-qora|5624-1|5|36-41
onitsuka-tiger-mexico-66|Onitsuka Tiger|Mexico 66|A|820000||Pushti|5624-0|5|36-41
onitsuka-tiger-mexico-66|Onitsuka Tiger|Mexico 66|A|820000||Sutrang-kulrang|5624-2|5|36-41
golden-goose-superstar|Golden Goose|Super-Star|A|850000||To'q ko'k|5636-0|5|36-41
golden-goose-superstar|Golden Goose|Super-Star|A|850000||Qora|5636-1|5|36-41
asics-gel-kayano|Asics|Gel-Kayano|A|820000||Kumush|5648-0|5|36-41
nike-vomero|Nike|Vomero|U|820000||Qora|5661-0|5|36-45
on-cloud|On|Cloud|U|820000||Qora|5657-0|5|36-45
on-cloud|On|Cloud|U|820000||Kulrang|5657-1|5|36-45
alexander-mcqueen-oversized|Alexander McQueen|Oversized|U|920000||Oq|5610-0|5|36-45
numeris-low|Numeris|Low|A|820000||Qora-oq|5667-1|5|36-40
numeris-low|Numeris|Low|A|820000||Oq|5667-0|5|36-40
converse-low|Converse|Low|A|820000||Sutrang|5687-0|5|36-41
alo-sneaker|alo|Sneaker|A|820000||Bej|5584-0|5|36-41
alo-sneaker|alo|Sneaker|A|820000||Qora|5584-1|5|36-41
`.trim().split("\n");
export const ALIBI_COUNT = LIST.length;
export const ALIBI_MODELS = new Set(LIST.map((line) => line.split("|")[0])).size;
const FOR: Record<string, string> = { A: "Ayollar", E: "Erkaklar", U: "Uniseks" };
const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => String(from + index));
const sized = (sizes: string[], color: string, sku: string) => sizes.map((size) => ({ size, color, sku: `${sku}-${size}`, stock: 1 }));

/** Every colour is a product of its own, so its photos, sizes and count are kept in the panel; the page shows the colours of one model together. */
export function alibiGoods(): Product[] {
  return LIST.map((line, index) => {
    const [, brand, name, whom, price, first, color, photo, count, range] = line.split("|");
    const [from, to] = range.split("-").map(Number);
    const sizes = span(from, to), sku = `AL-${String(index + 1).padStart(3, "0")}`;
    const photos = Array.from({ length: Number(count) }, (_, at) => PHOTO(`${photo}-${at}`));
    return { id: `alibi-${photo}`, name: `${brand} ${name}`, brand, sku, category: FOR[whom], price: Number(price), stock: sizes.length, active: true, image: photos[0], images: photos.slice(1), description: "", sizes, colors: [color], variants: sized(sizes, color, sku), ...(first ? { featured: true } : {}) };
  });
}
/** The unbranded pair that can be turned in 3D and tried on: also the sample goods of a site made from the template. */
export function alibi3d(brand: string): Product[] {
  return ([["midnight", "Ko'k"], ["street", "Qora"], ["beach", "Pushti"]] as const).map(([model, color], index) => {
    const sizes = span(36, 45), sku = `AL-3D${index + 1}`, photos = ["side", "q", "pair", "back", "top"].map((side) => VIEW(`mvs-${model}`, side));
    return { id: `alibi-3d-${model}`, name: "Knit Runner", brand, sku, category: "Uniseks", price: 820000, stock: sizes.length, active: true, image: photos[0], images: photos.slice(1), description: "Trikotaj ustki qism oyoqqa moslashadi, taglik yumshoq va yengil. Kun bo'yi yurish uchun.", sizes, colors: [color], variants: sized(sizes, color, sku), model: `/alibi/3d/${model}.glb` };
  });
}

const HEX: [RegExp, string][] = [
  [/^oq$/i, "#f2f2f2"], [/zaytun/i, "#6b6a3e"], [/limon/i, "#e3e79a"], [/kumush/i, "#b9bab8"], [/bordo/i, "#5f1f3a"], [/^sutrang/i, "#e6dfcb"], [/to'q ko'k/i, "#2b3060"], [/to'q yashil/i, "#3b5650"], [/^kulrang/i, "#c5c3c0"], [/^ko'k/i, "#2458b5"],
  [/^qora/i, "#1c1c1e"], [/^oq/i, "#dfe0e2"], [/pushti/i, "#e39bb6"], [/bej/i, "#cbbda2"], [/jigar/i, "#6b4a32"], [/qizil/i, "#c62a17"], [/yashil/i, "#3f7a52"], [/sariq/i, "#e8c53a"], [/moviy|havo/i, "#8fbfe0"], [/binafsha/i, "#7a4fb5"], [/to'q sariq|apelsin/i, "#e88032"], [/oltin/i, "#c9a227"], [/qora/i, "#1c1c1e"], [/ko'k/i, "#2458b5"],
];
export const hexOf = (color: string) => HEX.find(([test]) => test.test(color.replace(/[‘’ʻ`]/g, "'")))?.[1] ?? "#a9a9b0";

/** Foot length in millimetres to an EU size; between two sizes the bigger one is taken. */
export const sizeFromFoot = (mm: number) => Math.min(46, Math.max(36, Math.ceil((mm + 15) / 6.667 - 0.3)));

/** Promises of the real shop, shown on the template's own page and never copied to an owner's site. */
export type ShopFacts = { deliver: [title: string, text: string]; terms: string[]; place: string };
export const ALIBI_FACTS: ShopFacts = {
  deliver: ["Bugun buyurtma, bugun eshigingizda", "Toshkent bo'ylab shu kunning o'zida. Viloyatlarga ham yuboramiz."],
  terms: ["Toshkent bo'ylab shu kunning o'zida. Viloyatlarga ham yuboramiz.", "Yetkazish narxi manzilga qarab, menejer aytadi", "Razmer to'g'ri kelmasa, 3 ish kuni ichida almashtiramiz"], place: "Darxon",
};
