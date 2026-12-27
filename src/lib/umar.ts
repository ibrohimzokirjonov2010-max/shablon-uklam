import type { Product } from "./data/types";

/** Sartarosh Umar: the barber in Margʻilon the "Sartarosh Umar" design was taken from. Pictures are in public/umar (photos: StockSnap, CC0). */
export const UMAR_NAVY = "#162468";
export const UMAR_LEAD = "Margʻilonda klassik soch turmaklari ustasi. 20\u00a0yillik tajriba.";
export const UMAR_OWN_LEAD = "Erkaklar sartaroshxonasi. Xizmat va boʻsh vaqtni tanlab, onlayn yoziling.";
export const UMAR_ADDRESS = "Margʻilon shahri, Lazzat chorrahasi, PARIS savdo doʻkoni, 2-qavat";
export const UMAR_PHOTO = (name: string) => `/umar/${name}.webp`;

/** True only of the barber himself. Shown on the template's own page and never copied to an owner's site. */
export type UmarShop = { quote: string; about: string; years: string; map: string };
export const UMAR_FACTS: UmarShop = {
  quote: "Sochni chiroyli olish\u00a0– bu sanʼat, ammo odamga oʻziga ishonch bagʻishlash sartaroshning haqiqiy kuchi.",
  years: "20 yil qoʻlida qaychi",
  about: "Muhammadumar Husanov Margʻilonda erkaklar sochini oladi. Asosiy yoʻnalishi\u00a0– klassik soch turmaklari. Uni tadbirkorlar va koʻrinishiga talabchan mijozlar tanlaydi.",
  map: "https://www.google.com/maps/search/?api=1&query=Lazzat+PARIS+Marg%27ilon",
};

const LIST: [id: string, name: string, kind: string, text: string, minutes: number][] = [
  ["klassik", "Klassik soch turmagi", "Soch", "Qaychi va taroqda, yuz shakliga moslab", 60],
  ["zamonaviy", "Zamonaviy soch turmagi", "Soch", "Silliq oʻtish, aniq chiziq, yengil parvarish", 60],
  ["soch-soqol", "Soch va soqol", "Soch", "Ikkalasi bitta tashrifda, bir uslubda", 90],
  ["soqol", "Soqol", "Soqol", "Shakl berish va chetlarini tekislash", 30],
  ["chistka", "Yuz tozalash (chistka)", "Yuz", "Yuz terisini tozalash", 30],
  ["kuyov", "Kuyov obrazi", "Soch", "Toʻy kuni uchun soch, soqol va yuz", 120],
];
export const UMAR_COUNT = LIST.length;
export const umarGoods = (): Product[] => LIST.map(([id, name, category, description, minutes], index) => ({
  id: `umar-${id}`, sku: `XIZ-${String(index + 1).padStart(3, "0")}`, name, category, price: 0, hidePrice: true, minutes, stock: 10, active: true, image: "", description, sizes: [], colors: [],
}));

/** How long a barber's service usually takes, by its name; the owner changes it in the panel. */
export function barberMinutes(name: string) {
  if (/kuyov|to['ʻ‘’`]?y/i.test(name)) return 120;
  if (/soqol/i.test(name)) return /soch/i.test(name) ? 90 : 30;
  return /yuz|tozala|chistka|qosh|yuvish|bola/i.test(name) ? 30 : 60;
}
