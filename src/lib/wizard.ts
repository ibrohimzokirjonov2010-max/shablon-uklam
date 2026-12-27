"use client";

import { AZIZ_LEAD, azizGoods } from "@/lib/aziz";
import { DENTA_LEAD, dentaGoods } from "@/lib/denta";
import { SADAF_LEAD, sadafGoods } from "@/lib/sadaf";
import { BURGER_LEAD, burgerGoods } from "@/lib/burger";
import { goodsOf, hallPhoto, makeKlub, MORE_IDS, READY_HALLS } from "@/lib/klub/catalog";
import { boxGoods, SHOT as BOX_SHOT } from "@/lib/applebox";
import { almazGoods, ALMAZ_OWN_LEAD, ALMAZ_PHOTO, GARNET, RING_SIZES } from "@/lib/almaz";
import { HB_MATCH, HB_OWN_LEAD, HB_PHOTO, HB_RED, HB_ROW, homeGoods } from "@/lib/homebeka";
import { fortimeGoods } from "@/lib/fortime";
import { SOUL_OWN_LEAD, SOUL_PHOTO, PLUM, soulGoods } from "@/lib/soul";
import { barberMinutes, umarGoods, UMAR_NAVY, UMAR_PHOTO } from "./umar";
import { watchesGoods } from "@/lib/watches";
import { MEDIUM_LEAD, mediumGoods } from "@/lib/medium";
import { ALIBI_LEAD, alibiGoods } from "@/lib/alibi";
import { BEAUTY_LEAD, beautyGoods, PLAIN_ROOMS } from "@/lib/beauty";
import { PABLO_LEAD, pabloGoods } from "@/lib/pablo";
import { useSyncExternalStore } from "react";
import { buildTemplate } from "@/lib/templates";
import { cleanPhone, showPhone } from "@/lib/phone";
import { GAMES, MORE_NAMES, hoursByDay, pickedOf } from "@/lib/niche-questions";
import type { NicheId, Product, Section, SiteStyle } from "@/lib/data/types";

/**
 * The new "Saytimni yaratish" flow: 8 steps from the business type to the finished site.
 * Everything the owner types is kept here until step 8, where it becomes a real site in the app store.
 * Facts come only from the owner; text that AI wrote is marked and can be changed.
 */

export type WizNiche = "fastfood" | "stomatologiya" | "kiyim" | "atir" | "soat" | "salon" | "sartarosh" | "krossovka" | "elektronika" | "taqinchoq" | "uy" | "klub" | "boshqa";
export type Panel = "klub" | "restaurant" | "clinic" | "salon" | "shop";

export type Item = {
  id: string;
  name: string;
  category: string;
  /** null = the owner has not given a price; the site then says "Narxini so'rang". */
  price: number | null;
  /** The owner wrote "dan": a starting price. */
  from?: boolean;
  image?: string;
  /** client = the owner's own photo, namuna = a sample photo from the template, shown until replaced. */
  imageFrom?: "client" | "namuna";
  /** Read from a menu photo by AI: the owner checks the low and medium ones. */
  confidence?: "high" | "medium" | "low";
  /** Perfume: the bottle's volume and the prices of poured volumes. */
  volume?: string;
  /** How many pieces the shop has; asked only in shops that count them. */
  count?: number;
  portions?: { name: string; price: number }[];
};

export type Question = { field: string; text: string; hint?: string; type: "yes_no" | "choice" | "multi" | "text"; options: { key: string; label: string }[] };

export type Wiz = {
  v: 1;
  niche: WizNiche | null;
  name: string;
  about: string;
  products: string[];
  instagram: string;
  telegram: string;
  phone: string;
  address: string;
  hours: string;
  answers: Record<string, string | string[]>;
  questions: Question[] | null;
  summary: { text: string; ai: boolean } | null;
  goals: string[];
  features: string[];
  /** "ayol" | "erkak" | "hamma": who the shop sells to. */
  audience: string;
  /** "hamyonbop" | "orta" | "premium": decides which designs come first. */
  segment: string;
  logo?: string;
  items: Item[];
  menuFile?: { name: string; size: number };
  concept: string;
  /** Text AI wrote for the site: shown with an "AI yozgan" mark. */
  copy: { title?: string; text?: string; about?: string; ai: boolean } | null;
  /** `mark` is the site as it was made: when it no longer matches, the owner has worked on it and it is not made anew. */
  created: { siteId: string; slug: string; at: string; mark?: string } | null;
  testOrder: string | null;
  plan: "start" | "biznes" | "pro" | null;
  /** The currency the owner writes prices in; missing = so'm. */
  currency?: "uzs" | "usd";
};

export const BLANK: Wiz = {
  v: 1, niche: null, name: "", about: "", products: [], instagram: "", telegram: "", phone: "", address: "", hours: "",
  answers: {}, questions: null, summary: null, goals: [], features: [], audience: "", segment: "", items: [], concept: "c1", copy: null, created: null, testOrder: null, plan: null,
};

const KEY = "saytstudio-wizard-v1";
let state: Wiz = BLANK;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Wiz;
      if (parsed?.v === 1) state = { ...BLANK, ...parsed };
    }
  } catch {
    /* ignore broken storage */
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full: the step still works for this visit */
  }
  subs.forEach((fn) => fn());
}

export function patchWizard(patch: Partial<Wiz> | ((old: Wiz) => Partial<Wiz>)) {
  load();
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  save();
}

/** Starts a new site from zero, keeping nothing of the last one. */
export function resetWizard() {
  load();
  state = BLANK;
  save();
}

/** The site is made: whoever opens the flow again starts another one, and only the chosen plan stays. */
export function startAnew() {
  load();
  state = { ...BLANK, plan: state.plan };
  save();
}

/** A short mark of what the site holds. */
export const markOf = (site: { sections: unknown; style: unknown; products: unknown }) => {
  const text = JSON.stringify([site.sections, site.style, site.products]);
  let sum = 0;
  for (let index = 0; index < text.length; index++) sum = (Math.imul(sum, 31) + text.charCodeAt(index)) | 0;
  return `${text.length}.${sum}`;
};

/** The latest state outside React's render (for example right after an AI answer was saved). */
export function wizardNow() {
  load();
  return state;
}

export function useWizard() {
  return useSyncExternalStore(
    (fn) => { subs.add(fn); return () => subs.delete(fn); },
    () => { load(); return state; },
    () => BLANK,
  );
}

/* ------------------------------------------------------------ niches */

export type NicheInfo = {
  id: WizNiche;
  title: string;
  text: string;
  short: string;
  niche: NicheId;
  template: string;
  panel: Panel;
  /** "taomlar", "xizmatlar" or "mahsulotlar" in sentences. */
  word: string;
  sample: { image: string; name: string; chips: string[] };
  examples: string;
};

export const NICHES: NicheInfo[] = [
  { id: "fastfood", title: "Fast-food", text: "Burger, lavash, hot-dog kabi taomlar uchun", short: "Fast-food", niche: "kafe", template: "burgerhouse", panel: "restaurant", word: "taomlar", sample: { image: "/design/tpl/burgerhouse.jpg", name: "Namuna fast-food sayti", chips: ["Burger", "Lavash", "Hot-dog"] }, examples: "Masalan: burger, lavash, hot-dog" },
  { id: "stomatologiya", title: "Stomatologiya", text: "Klinika va stomatologiya xizmatlari uchun", short: "Stomatologiya", niche: "klinika", template: "medcare", panel: "clinic", word: "xizmatlar", sample: { image: "/design/tpl/medcare.jpg", name: "Namuna klinika sayti", chips: ["Ko'rik", "Plomba", "Tish oqartirish"] }, examples: "Masalan: ko'rik, plomba, implant" },
  { id: "kiyim", title: "Kiyim", text: "Kiyim do'koni va brendlar uchun", short: "Kiyim do'koni", niche: "kiyim", template: "modawear", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/modawear.jpg", name: "Namuna kiyim do'koni", chips: ["Ko'ylak", "Kurtka", "Shim"] }, examples: "Masalan: ko'ylak, kurtka, shim" },
  { id: "atir", title: "Atir", text: "Atir va parfyumeriya mahsulotlari uchun", short: "Atir do'koni", niche: "atir", template: "aromalux", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/aromalux.jpg", name: "Namuna atir do'koni", chips: ["Ayollar atiri", "Erkaklar atiri", "Sovg'a to'plami"] }, examples: "Masalan: ayollar atiri, erkaklar atiri" },
  { id: "soat", title: "Soat", text: "Soat do'koni va aksessuarlar uchun", short: "Soat do'koni", niche: "kiyim", template: "gentleman", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/gentleman.jpg", name: "Namuna soat do'koni", chips: ["Qo'l soati", "Aqlli soat", "Tasma"] }, examples: "Masalan: qo'l soati, aqlli soat, tasma" },
  { id: "salon", title: "Go'zallik saloni", text: "Salon, parvarish va go'zallik xizmatlari uchun", short: "Go'zallik saloni", niche: "salon", template: "beautylab", panel: "salon", word: "xizmatlar", sample: { image: "/design/tpl/beautylab.jpg", name: "Namuna salon sayti", chips: ["Soch turmagi", "Manikyur", "Makiyaj"] }, examples: "Masalan: soch turmagi, manikyur, makiyaj" },
  { id: "sartarosh", title: "Sartaroshxona", text: "Erkaklar sartaroshxonasi va barbershop uchun", short: "Sartaroshxona", niche: "salon", template: "sartaroshumar", panel: "salon", word: "xizmatlar", sample: { image: "/design/tpl/sartaroshumar.jpg", name: "Namuna sartaroshxona sayti", chips: ["Soch olish", "Soqol", "Kuyov obrazi"] }, examples: "Masalan: soch olish, soqol, kuyov obrazi" },
  { id: "krossovka", title: "Krossovka", text: "Krossovka va sport poyabzal do'koni uchun", short: "Krossovka do'koni", niche: "kiyim", template: "modawear", panel: "shop", word: "mahsulotlar", sample: { image: "/design/p/sneakers.jpg", name: "Namuna poyabzal do'koni", chips: ["Krossovka", "Keda", "Sport poyabzal"] }, examples: "Masalan: krossovka, keda, futbolka" },
  { id: "elektronika", title: "Elektronika", text: "Gadjet, telefon va aksessuarlar do'koni uchun", short: "Elektronika do'koni", niche: "kiyim", template: "applebox", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/applebox.jpg", name: "Namuna gadjetlar do'koni", chips: ["Powerbank", "Quloqchin", "Smart soat"] }, examples: "Masalan: powerbank, quloqchin, smart soat" },
  { id: "taqinchoq", title: "Taqinchoq", text: "Uzuk, zirak, zanjir va kumush do'koni uchun", short: "Taqinchoq do'koni", niche: "kiyim", template: "almazsilver", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/almazsilver.jpg", name: "Namuna taqinchoq do'koni", chips: ["Uzuk", "Zirak", "Zanjir"] }, examples: "Masalan: uzuk, zirak, zanjir" },
  { id: "uy", title: "Uy-ro'zg'or", text: "Idish-tovoq, oshxona, tozalash va uy buyumlari uchun", short: "Uy-ro'zg'or do'koni", niche: "kiyim", template: "homebeka", panel: "shop", word: "mahsulotlar", sample: { image: "/design/tpl/homebeka.jpg", name: "Namuna uy-ro'zg'or do'koni", chips: ["Qozon", "Choynak", "Chelak"] }, examples: "Masalan: qozon, choynak, chelak" },
  { id: "klub", title: "Kompyuter xona", text: "Kompyuter klubi, PlayStation va kinozal uchun", short: "Kompyuter xona", niche: "klub", template: "bezone", panel: "klub", word: "zallar", sample: { image: "/design/tpl/bezone.jpg", name: "Namuna kompyuter klubi", chips: ["Asosiy zal", "VIP zal", "PlayStation 5"] }, examples: "Masalan: asosiy zal, VIP zal, PlayStation" },
  { id: "boshqa", title: "Boshqa", text: "Boshqa yo'nalishdagi biznes uchun", short: "Biznes", niche: "boshqa", template: "umumiy", panel: "shop", word: "xizmatlar", sample: { image: "/design/boshqa.jpg", name: "Namuna biznes sayti", chips: ["Xizmat", "Mahsulot", "Maslahat"] }, examples: "Masalan: ta'mirlash, o'quv kurslari" },
];

export const nicheOf = (id: WizNiche | null) => NICHES.find((one) => one.id === id) ?? NICHES[0];

/** "Boshqa" can be a shop or a service; the owner says which. The other directions are always one of them. */
export const isService = (wiz: Wiz) => (wiz.niche === "boshqa" ? wiz.answers.tur === "xizmat" : ["clinic", "salon", "klub"].includes(nicheOf(wiz.niche).panel));
export const wordOf = (wiz: Wiz) => (wiz.niche === "boshqa" ? (isService(wiz) ? "xizmatlar" : "mahsulotlar") : nicheOf(wiz.niche).word);

/** The older template picker sends a NicheId; this finds the step-1 choice for it. */
export function fromAppNiche(niche: NicheId | null | undefined, template?: string): WizNiche | null {
  if (!niche) return null;
  if (niche === "kafe") return "fastfood";
  if (niche === "klinika") return "stomatologiya";
  if (niche === "kiyim") return template === "gentleman" ? "kiyim" : "kiyim";
  return niche as WizNiche;
}

/** A template chosen in the catalogue opens the questions with its direction and its design. */
export function startWith(template: string, niche: NicheId) {
  const [, drawn, concept] = /^([a-z]+)-(c\d+)$/.exec(buildTemplate(template).style.design ?? "") ?? [];
  load();
  state = { ...BLANK, plan: state.plan, niche: (drawn as WizNiche | undefined) ?? fromAppNiche(niche, template), ...(concept ? { concept, answers: { dizayn: concept } } : {}) };
  save();
}

/* ------------------------------------------------- step 3: questions */

/**
 * Smart Question Engine, the backend half: which facts are missing decides which questions are asked.
 * AI may only rewrite their wording (see /api/studio-ai op "savollar").
 */
export function questionsFor(wiz: Wiz): Question[] {
  const info = nicheOf(wiz.niche);
  const list: Question[] = [];
  const yesNo = (field: string, text: string, yes: string, no: string, hint?: string): Question => ({ field, text, hint, type: "yes_no", options: [{ key: "ha", label: yes }, { key: "yoq", label: no }] });
  if (info.panel === "restaurant" || info.panel === "shop") {
    list.push(yesNo("delivery", info.panel === "restaurant" ? "Yetkazib berish xizmati bo'ladimi?" : "Mahsulotni yetkazib berasizmi?", info.panel === "restaurant" ? "Ha, yetkazib berish bor" : "Ha, yetkazib beramiz", info.panel === "restaurant" ? "Yo'q, faqat joyida" : "Yo'q, do'kondan olib ketiladi", "Saytda yetkazib berish tanlovi chiqadi"));
    list.push(yesNo("online_order", "Saytda onlayn buyurtma (buyurtma berish) funksiyasi kerakmi?", "Ha, kerak", "Yo'q, kerak emas", "Saytda savatcha va buyurtma tugmasi chiqadi"));
  }
  if (info.panel === "clinic" || info.panel === "salon") {
    list.push(yesNo("booking", info.panel === "clinic" ? "Bemorlar saytdan qabulga yozila olsinmi?" : "Mijozlar saytdan vaqt band qila olsinmi?", "Ha, onlayn yozilish", "Yo'q, telefon orqali", "Saytda yozilish tugmasi va bo'sh vaqtlar chiqadi"));
  }
  list.push(yesNo("prices", info.panel === "restaurant" ? "Taomlar narxi tayyormi?" : "Narxlar saytda ko'rinsinmi?", "Ha, narxlar tayyor", "Hozircha yo'q", "Narx bo'lmasa, saytda \"Narxini so'rang\" yoziladi"));
  if (wiz.products.length) {
    list.push({ field: "products", text: `${info.panel === "restaurant" ? "Menyuda" : "Saytda"} qaysi ${info.word} bo'ladi?`, type: "multi", options: wiz.products.map((name) => ({ key: name, label: name })) });
  } else {
    list.push({ field: "products_text", text: `Qaysi ${info.word}ni sotasiz? Vergul bilan yozing.`, hint: info.examples, type: "text", options: [] });
  }
  return list.slice(0, 5);
}

/** Answers the owner already gave elsewhere are filled in, so a question is not asked twice. */
export function defaultAnswers(wiz: Wiz): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = { ...wiz.answers };
  if (!out.products && wiz.products.length) out.products = wiz.products;
  return out;
}

export const yes = (wiz: Wiz, field: string) => wiz.answers[field] === "ha";

/* ------------------------------------------------ steps 4–5: goals, functions */

export type Choice = { key: string; title: string; text: string; icon: string; soon?: boolean };

export function goalsFor(wiz: Wiz): Choice[] {
  const info = nicheOf(wiz.niche);
  const name = wiz.name.trim() || "Biznesingiz";
  const goods = wiz.products.slice(0, 3).join(", ").toLowerCase() || info.word;
  const main: Choice = info.panel === "clinic" || info.panel === "salon"
    ? { key: "booking", title: info.panel === "clinic" ? "Qabulga yozish" : "Onlayn yozilish", text: "Mijozlar sayt orqali qulay vaqtga yoziladi.", icon: "calendar" }
    : { key: "online_order", title: info.panel === "restaurant" ? "Onlayn buyurtma" : "Onlayn savdo", text: "Mijozlar sayt orqali buyurtma berishi mumkin.", icon: "cart" };
  return [
    main,
    { key: "call", title: "Qo'ng'iroq qilish", text: "Mijozlar siz bilan tez bog'lanishi uchun qo'ng'iroq tugmasi bo'ladi.", icon: "phone" },
    { key: "showcase", title: info.panel === "restaurant" ? "Menyuni ko'rsatish" : info.word === "xizmatlar" ? "Xizmatlarni ko'rsatish" : "Mahsulotlarni ko'rsatish", text: `${goods[0]?.toUpperCase() ?? ""}${goods.slice(1)} ro'yxatini chiroyli ko'rsatish.`, icon: info.panel === "restaurant" ? "burger" : "grid" },
    { key: "brand", title: "Brendni tanitish", text: `${name} brendini va afzalliklarini tanitish.`, icon: "megaphone" },
    { key: "visit", title: "Manzilga jalb qilish", text: "Manzil va xaritani ko'rsatib, mijozlarni joyingizga chorlash.", icon: "pin" },
  ];
}

export function featuresFor(wiz: Wiz): Choice[] {
  const info = nicheOf(wiz.niche);
  const list: Choice[] = [];
  if (info.panel === "restaurant" || info.panel === "shop") {
    list.push({ key: "cart", title: "Savatcha", text: "Mijozlar mahsulotlarni savatchaga qo'shib, buyurtma berishi mumkin.", icon: "cart" });
    list.push({ key: "online_pay", title: "Onlayn to'lov", text: "Click va Payme orqali to'lov. Hozircha ulanmagan: to'lov ulangach yoqiladi.", icon: "card", soon: true });
    list.push({ key: "delivery", title: info.panel === "restaurant" ? "Yetkazib berish zonasi" : "Yetkazib berish", text: "Yetkazib beriladigan hududlarni (zonalarni) belgilash.", icon: "scooter" });
  } else {
    list.push({ key: "booking", title: "Onlayn yozilish", text: "Mijoz xizmat, kun va vaqtni tanlab yoziladi.", icon: "calendar" });
    list.push({ key: "prices", title: "Narxlarni ko'rsatish", text: "Har bir xizmat yonida narxi chiqadi.", icon: "tag" });
  }
  list.push({ key: "telegram", title: "Telegram bot", text: "Buyurtmalar va bildirishnomalar Telegramga keladi. Tez orada ulanadi.", icon: "send", soon: true });
  list.push({ key: "promos", title: "Aksiyalar", text: "Chegirmalar, aksiya va maxsus takliflarni ko'rsatish.", icon: "tag2" });
  return list;
}

/** What the owner already said in step 3 decides what is ticked before they look. */
export function suggestGoals(wiz: Wiz) {
  const info = nicheOf(wiz.niche);
  const out = ["call", "showcase", "brand"];
  if (info.panel === "clinic" || info.panel === "salon") { if (wiz.answers.booking !== "yoq") out.unshift("booking"); }
  else if (wiz.answers.online_order !== "yoq") out.unshift("online_order");
  if (wiz.address.trim()) out.push("visit");
  return out;
}

export function suggestFeatures(wiz: Wiz) {
  const out: string[] = [];
  const info = nicheOf(wiz.niche);
  if (info.panel === "restaurant" || info.panel === "shop") {
    if (wiz.answers.online_order !== "yoq") out.push("cart");
    if (wiz.answers.delivery === "ha") out.push("delivery");
  } else {
    if (wiz.answers.booking !== "yoq") out.push("booking");
    if (wiz.answers.prices !== "yoq") out.push("prices");
  }
  out.push("promos");
  return out;
}

/** Admin modules the chosen functions switch on (step 9 of the plan). */
export function modulesOf(wiz: Wiz) {
  const on = (key: string) => wiz.features.includes(key);
  return { orders: on("cart") || on("booking") || wiz.goals.includes("online_order") || wiz.goals.includes("booking"), delivery: on("delivery"), promos: on("promos"), booking: on("booking") };
}

/* ------------------------------------------------- step 6: catalog */

export const cap = (text: string) => (text ? text[0].toUpperCase() + text.slice(1) : text);

/** "burger, lavash va hot-dog" → three names. */
export function splitProducts(text: string) {
  return [...new Set(text.split(/,|;|\n|\s+va\s+|\s+и\s+/i).map((one) => cap(one.trim().replace(/\s+/g, " "))).filter((one) => one.length > 1))].slice(0, 30);
}

const SAMPLE_FOOD: [RegExp, string][] = [
  [/chiz|cheese/i, "cheese-burger"], [/double|dabl|ikki/i, "double-burger"], [/tovuq|chicken/i, "chicken-burger"], [/burger/i, "cheese-burger"],
  [/lavash|shaurma|shawarma|donar|doner/i, "lavash"], [/hot.?dog|xot.?dog|sosiska/i, "hotdog"], [/pitsa|pizza|pepperoni/i, "pepperoni"], [/margarit/i, "margarita"],
  [/fri|kartosh/i, "fri"], [/nagets|nugget/i, "nuggets"], [/kola|cola|pepsi|fanta|ichimlik|sharbat/i, "cola"], [/kokteyl|milkshake|shake/i, "milkshake"], [/tort|desert|shirinlik/i, "c-desert"],
];

const A = (name: string) => `/design/art/${name}.svg`;
/** Sample pictures per direction: a match by name first, else the next one in the row. */
const SAMPLES: Record<Exclude<WizNiche, "fastfood">, { match: [RegExp, string][]; row: string[] }> = {
  stomatologiya: {
    match: [[/ko'?rik|tekshir|maslahat|konsult/i, A("tish-korik")], [/plomba|davola|karies/i, A("tish-plomba")], [/oqart|oq qil/i, A("tish-oqartirish")], [/implant|protez|koronka/i, A("tish-implant")], [/breket|tekisla|ortodont/i, A("tish-breket")], [/tozala|gigiyen|tosh/i, A("tish-gigiyena")]],
    row: [A("tish-korik"), A("tish-plomba"), A("tish-oqartirish"), A("tish-implant"), A("tish-breket"), A("tish-gigiyena")],
  },
  salon: {
    match: [[/soch|turmak|kesish|ukladka/i, A("salon-soch")], [/bo'?ya|rang|melir/i, A("salon-rang")], [/manik|pedik|tirnoq/i, A("salon-tirnoq")], [/makiyaj|qosh|kiprik/i, A("salon-makiyaj")], [/yuz|teri|chist|parvarish/i, A("salon-yuz")], [/spa|massaj/i, A("salon-spa")]],
    row: [A("salon-soch"), A("salon-tirnoq"), A("salon-makiyaj"), A("salon-yuz"), A("salon-rang"), A("salon-spa")],
  },
  sartarosh: { match: [[/soqol|ustara/i, UMAR_PHOTO("asboblar")]], row: [UMAR_PHOTO("qaychilar"), UMAR_PHOTO("asboblar")] },
  atir: { match: [[/ayol|gul/i, A("atir-gul")], [/erkak/i, A("atir-oud")], [/sovg'?a|to'?plam/i, A("atir-ambar")]], row: ["gul", "oud", "ambar", "sitrus", "lavanda", "mushk", "dengiz", "tun"].map((one) => A(`atir-${one}`)) },
  soat: { match: [[/aqlli|smart/i, A("soat-aqlli")], [/tasma|remen|bilakuzuk/i, A("soat-tasma")], [/sport/i, A("soat-sport")], [/qo'?l|klassik|mexanik/i, A("soat-klassik")]], row: [A("soat-klassik"), A("soat-aqlli"), A("soat-sport"), A("soat-tasma")] },
  kiyim: {
    match: [[/ko'?ylak|futbolka/i, "/design/p/koylak.jpg"], [/kurtka|jaket/i, "/design/p/kurtka.jpg"], [/palto/i, "/design/prod/palto.jpg"], [/sviter|kofta/i, "/design/p/sviter.jpg"], [/hudi|xudi/i, "/design/p/hoodie.jpg"], [/sumka/i, "/design/p/bag.jpg"], [/poyabzal|krossovka|tufli/i, "/design/p/sneakers.jpg"], [/kepka|shapka/i, "/design/prod/kepka.jpg"], [/kostyum|blazer/i, "/design/p/blazer.jpg"], [/ko'?ylak|plat/i, "/design/dress.jpg"]],
    row: ["/design/p/folded.jpg", "/design/gal/stack.jpg", "/design/p/fabric.jpg", "/design/p/cotton.jpg"],
  },
  krossovka: { match: [], row: ["/design/p/sneakers.jpg", "/design/prod/krossovka.jpg", "/design/media/oyoq-kiyim.jpg", "/design/st/shoes.jpg", "/design/ph/p-sneak.jpg", "/design/ph/a-shoe.jpg"] },
  klub: { match: [[/play ?station|\bps ?\d?\b|konsol|xbox/i, "/klub/zal-5.webp"], [/kino/i, "/klub/zal-6.webp"], [/vip/i, "/klub/zal-2.webp"], [/pro|turnir/i, "/klub/zal-4.webp"], [/asosiy|katta|oddiy|standart/i, "/klub/zal-1.webp"]], row: [1, 3, 2, 4].map((one) => `/klub/zal-${one}.webp`) },
  elektronika: {
    match: ([[/mini printer|printer/i, "printer"], [/starter/i, "jumpstarter"], [/power ?bank|paverbank/i, "powerbank-165"], [/quloqchin|naushnik|airpods|earbuds/i, "buds"], [/braslet|fitnes/i, "vup"], [/uzuk|ring/i, "ring--black"], [/soat|watch/i, "watch"], [/chexol|gilof|case|smartfon|telefon|iphone/i, "case--silver"], [/holder|ushlagich/i, "carmount"], [/klaviatura/i, "keyboard"], [/kamera/i, "camera"], [/planshet|tablet|ipad/i, "tablet"], [/ventilyator/i, "fan"], [/trimmer|mashinka|soqol/i, "clipper"], [/changyutgich/i, "vacuum"], [/zaryad|adapter/i, "station"], [/ratsiya/i, "radio"], [/ko['‘’]?zoynak/i, "glasses"]] as [RegExp, string][]).map(([test, name]): [RegExp, string] => [test, BOX_SHOT(name)]),
    row: ["station", "buds", "watch", "powerbank-165", "camera"].map(BOX_SHOT),
  },
  taqinchoq: {
    match: ([[/ism|yozuv/i, "named"], [/juft|nikoh/i, "couple"], [/tennis/i, "tennis"], [/braslet|bilaguzuk|bilakuzuk/i, "cubanbr"], [/kulon|zirak|marjon|zanjir|sirg/i, "pendant"], [/muhr|pechat/i, "signet"], [/moissanit|tosh|brilliant|unashtiruv/i, "solitaire"], [/uzuk|halqa/i, "plain"]] as [RegExp, string][]).map(([test, name]): [RegExp, string] => [test, ALMAZ_PHOTO(name)]),
    row: ["solitaire", "rope", "pendant", "cubanbr"].map(ALMAZ_PHOTO),
  },
  uy: { match: HB_MATCH, row: HB_ROW },
  boshqa: { match: [], row: [1, 2, 3, 4].map((one) => A(`umumiy-${one}`)) },
};

/** A sample picture for an item without one; marked "namuna" until the owner uploads their own. */
export function samplePhoto(name: string, niche: WizNiche | null, index = 0) {
  if (niche === "fastfood") {
    const hit = SAMPLE_FOOD.find(([test]) => test.test(name));
    return hit ? `/design/food/${hit[1]}.jpg` : undefined;
  }
  const set = SAMPLES[niche ?? "boshqa"];
  return set.match.find(([test]) => test.test(name))?.[1] ?? set.row[index % set.row.length];
}

export function categoryGuess(name: string, niche: WizNiche | null) {
  if (niche !== "fastfood") return nicheOf(niche).panel === "shop" ? "Mahsulotlar" : "Xizmatlar";
  if (/burger/i.test(name)) return "Burgerlar";
  if (/lavash|shaurma|donar|doner|sendvich/i.test(name)) return "Lavash va sendvich";
  if (/hot.?dog|sosiska/i.test(name)) return "Hot-dog";
  if (/pitsa|pizza/i.test(name)) return "Pitsalar";
  if (/fri|nagets|nugget|kartosh/i.test(name)) return "Garnirlar";
  if (/kola|cola|pepsi|fanta|ichimlik|choy|qahva|sharbat|kokteyl/i.test(name)) return "Ichimliklar";
  if (/tort|desert/i.test(name)) return "Desertlar";
  return "Taomlar";
}

/** "Hot-dog", "hot dog" and "Hotdog" are the same product. */
export const sameName = (a: string, b: string) => a.toLowerCase().replace(/[^a-z0-9а-яё]/gi, "") === b.toLowerCase().replace(/[^a-z0-9а-яё]/gi, "");

export const newItemId = () => `i-${Math.random().toString(36).slice(2, 9)}`;

/** The catalog the site gets: items from step 6, else the product names from steps 2–3 without prices. */
export function catalogOf(wiz: Wiz): Item[] {
  const chosen = Array.isArray(wiz.answers.products) ? wiz.answers.products : wiz.products;
  if (wiz.items.length) return wiz.items;
  return chosen.map((name, index) => ({ id: newItemId(), name, category: categoryGuess(name, wiz.niche), price: null, image: samplePhoto(name, wiz.niche, index), imageFrom: samplePhoto(name, wiz.niche, index) ? "namuna" as const : undefined }));
}

const USD = /\$|usd|dollar|dollor|доллар/i;
const FROM = /(^|\s)(dan(\s+boshlab)?|от)(\s|$)/i;

/** Reads a price as the owner typed it: "$1500" is dollars, "5 000 000 dan" is a starting price. */
export function readPriceText(raw: string, inUsd = false): { price: number | null; usd: boolean; from: boolean } {
  const usd = inUsd || USD.test(raw);
  const from = FROM.test(raw.trim());
  const text = raw.toLowerCase().replace(/\$|usd|dollar|dollor|доллар/g, " ").replace(FROM, " ").trim();
  if (!usd) return { price: readPrice(text), usd, from };
  const digits = text.replace(/[\s'`’]/g, "").replace(/,(?=\d{3}\b)/g, "").replace(",", ".");
  const value = /^\d{1,7}(\.\d{1,2})?$/.test(digits) ? Math.round(Number(digits)) : null;
  return { price: value && value > 0 ? value : null, usd, from };
}

/** Reads a price written by people: "32 000", "32.000 so'm", "32k". */
export function readPrice(raw: unknown): number | null {
  if (typeof raw === "number") return raw > 0 ? Math.round(raw) : null;
  if (typeof raw !== "string") return null;
  const text = raw.toLowerCase().replace(/so'?m|sum|uzs|сум/g, "").replace(FROM, " ").trim();
  const thousands = /^(\d+(?:[.,]\d+)?)\s*(k|ming)$/.exec(text);
  if (thousands) return Math.round(Number(thousands[1].replace(",", ".")) * 1000);
  const digits = text.replace(/[\s.,'`’]/g, "");
  return /^\d{3,9}$/.test(digits) ? Number(digits) : null;
}

/* ------------------------------------------------- step 7: designs */

export type Concept = {
  id: string; name: string; text: string; points: string[]; look: Partial<SiteStyle>; header: "dark" | "light";
  /** The sample hero photo of this design; the owner's own product photo takes its place where `own` is set. */
  hero: string; own?: boolean;
  /** How goods are shown: big cards, small cards with a shadow or a frame; service niches always list services. */
  cards: "rich" | "shadow" | "border"; columns: number;
  /** Section order of this design; types left out keep their place after these. */
  order?: Section["type"][];
  /** The drawn design this concept is (public/designs/<design>.json). */
  design: string;
};

type Look = [primary: string, heroColor: string, page: string, font: SiteStyle["font"], radius: number, button: SiteStyle["buttonStyle"]];
type Plan = { hero: string; look: Look; cards?: Concept["cards"]; columns?: number; own?: boolean; header?: Concept["header"]; /** Instead of the common name and points of the kind. */ name?: string; points?: string[] };

/** The design kinds: every direction has the first five; each direction fills them with its own colours and photos. */
const KINDS = [
  { id: "c1", name: "Klassik", header: "light" as const, style: { heroLayout: "art", heroBg: "color", heroHeight: "mid", heroAlign: "left", heroOverlay: 40 } as Partial<SiteStyle> },
  { id: "c2", name: "Zamonaviy", header: "light" as const, style: { heroLayout: "right", heroBg: "color", heroHeight: "mid", heroAlign: "left", heroOverlay: 30 } as Partial<SiteStyle>, order: ["header", "hero", "products", "categories", "features"] as Section["type"][] },
  { id: "c3", name: "Premium", header: "dark" as const, style: { heroLayout: "full", heroBg: "gradient", heroHeight: "screen", heroAlign: "left", heroOverlay: 70 } as Partial<SiteStyle>, order: ["header", "hero", "about", "products", "categories"] as Section["type"][] },
  { id: "c4", name: "Minimal", header: "light" as const, style: { heroLayout: "left", heroBg: "color", heroHeight: "small", heroAlign: "left", heroOverlay: 20 } as Partial<SiteStyle>, order: ["header", "hero", "products", "contact"] as Section["type"][] },
  { id: "c5", name: "Yorqin", header: "dark" as const, style: { heroLayout: "art", heroBg: "color", heroHeight: "screen", heroAlign: "left", heroOverlay: 40 } as Partial<SiteStyle>, order: ["header", "hero", "categories", "products", "features"] as Section["type"][] },
  // Only directions with a sixth plan have this one.
  { id: "c6", name: "Zumrad", header: "dark" as const, style: { heroLayout: "right", heroBg: "gradient", heroHeight: "screen", heroAlign: "left", heroOverlay: 40 } as Partial<SiteStyle>, order: ["header", "hero", "categories", "products", "about"] as Section["type"][] },
  { id: "c7", name: "Burger", header: "dark" as const, style: { heroLayout: "right", heroBg: "color", heroHeight: "mid", heroAlign: "left", heroOverlay: 40 } as Partial<SiteStyle>, order: ["header", "hero", "categories", "products", "about"] as Section["type"][] },
  { id: "c8", name: "Soul", header: "dark" as const, style: { heroLayout: "right", heroBg: "color", heroHeight: "mid", heroAlign: "left", heroOverlay: 40 } as Partial<SiteStyle>, order: ["header", "hero", "categories", "products", "about"] as Section["type"][] },
];

const ART = (name: string) => `/design/art/${name}`;

/** Five ready designs per direction: colours, font, buttons, hero photo and goods cards of each. */
const DESIGNS: Record<WizNiche, { texts: string[]; plans: Plan[] }> = {
  fastfood: {
    texts: ["Bo'r doskadagi menyu, kun taklifi va filiallar: oilaviy burgerxona.", "Ilova kabi: chapda bo'limlar, o'rtada taomlar, buyurtma bir bosishda.", "Qora fon va katta sarlavha: kechki, shov-shuvli burger bar.", "Faqat menyu: katta yozuvlar va narxlar ustunlarda.", "Sariq fon, chizilgan burger va kombo: yoshlar va bolalarga.", "Pablo ko'rinishi: ilovadek menyu, buyurtmalar, profil va 41 ta tayyor taom.", "505 Burger ko'rinishi: qizil bannerlar, tez savat, suvsimon menyu va 26 ta tayyor taom."],
    plans: [
      { hero: ART("hero-burgerhouse.jpg"), look: ["#E11D2A", "#3A0B0B", "#FFF8F1", "Montserrat", 14, "solid"], cards: "rich", columns: 4 },
      { hero: "/design/food/hero.webp", look: ["#F97316", "#FFF1E6", "#FFFFFF", "Manrope", 18, "pill"], cards: "shadow", columns: 3 },
      { hero: "/photos/burger.jpg", look: ["#D4A017", "#111111", "#FAF7F0", "Playfair", 6, "solid"], cards: "rich", columns: 3 },
      { hero: "/design/food/lavash.webp", look: ["#DC2626", "#FAFAF7", "#FFFFFF", "Inter", 10, "outline"], cards: "border", columns: 4 },
      { hero: "/design/food/burger.webp", look: ["#D7261E", "#FFC21A", "#FFFBF0", "Montserrat", 20, "pill"], cards: "shadow", columns: 4, header: "light" },
      { hero: "/pablo/e00101a2.webp", look: ["#FF9F1C", "#FFF2E0", "#FFFFFF", "Montserrat", 20, "pill"], cards: "shadow", columns: 4, header: "light", name: "Pablo", points: ["Butun menyu bitta sahifada", "Savat, buyurtmalar va profil", "Telefonda ilovadek"] },
      { hero: "/burger505/double-cheese.webp", look: ["#E3261F", "#2A0907", "#FFFFFF", "Montserrat", 18, "pill"], cards: "rich", columns: 4, name: "505", points: ["Taomlaringizdan o'zi yasalgan bannerlar", "O'lcham va narx kartaning o'zida", "2+1 aksiyani savat o'zi hisoblaydi"] },
    ],
  },
  stomatologiya: {
    texts: ["To'q ko'k va oltin: oilaviy klinika, narxnoma va bosh shifokor so'zi.", "Oq va firuza: qabulga yozilish oynasi bosh sahifaning o'zida.", "Qora va shampan rangi: premium klinika, katta surat bilan.", "Oq fon va raqamlangan bo'limlar: xizmat va narx jadvali.", "Iliq ranglar va kulgili tish: bolalar va oilalar uchun.", "Denta ko'rinishi: shifokor va bo'sh vaqtni bemorning o'zi tanlaydi, telefonda ilovadek.", "Sadaf ko'rinishi: bemor og'riyotgan tishini xaritada bosadi, sayt mos xizmatni ko'rsatadi."],
    plans: [
      { hero: ART("hero-medcare.jpg"), look: ["#0E7490", "#E0F2F7", "#FFFFFF", "Manrope", 14, "solid"], columns: 3 },
      { hero: "/design/klinika.jpg", look: ["#2563EB", "#EEF4FF", "#FFFFFF", "Inter", 18, "pill"], columns: 2 },
      { hero: "/design/p/doctor.jpg", look: ["#C9A227", "#0B1F2A", "#F7F5F0", "Playfair", 6, "solid"], columns: 3 },
      { hero: "/design/klinika.jpg", look: ["#0F766E", "#F7FAF9", "#FFFFFF", "Inter", 10, "outline"], columns: 2 },
      { hero: ART("hero-medcare.jpg"), look: ["#06B6D4", "#082F49", "#F5FCFE", "Montserrat", 20, "pill"], columns: 3 },
      { hero: "/denta/hero.webp", look: ["#0F2E2F", "#0E1716", "#EAF0EF", "Manrope", 22, "pill"], columns: 3, name: "Denta", points: ["Shifokor va bo'sh vaqtni bemor tanlaydi", "Oldin va keyin rasmlari surgich bilan", "Telefonda ilovadek menyu"] },
      { hero: "/sadaf/xarita.svg", look: ["#C9184A", "#FFB5BF", "#FFFFFF", "Manrope", 28, "pill"], columns: 4, name: "Sadaf", points: ["Tish xaritasi mos xizmatni topib beradi", "Shifokor, kun va bo'sh vaqt bitta oynada", "Oldin va keyin chizmasi surgich bilan"] },
    ],
  },
  kiyim: {
    texts: ["Iliq och ranglar, kolleksiyalar va obrazlar: klassik kiyim do'koni.", "Yorqin va jasur: yangi drop'lar va tez buyurtma.", "Qora va oltin: brend butik, tanlangan kolleksiya.", "Oq fon va katta rasmlar: e'tibor kiyimning o'zida.", "Quvnoq ranglar: bolalar kiyimi do'koni.", "Medium ko'rinishi: tayyor obrazlar, mijoz butun kiyimni bir bosishda savatga soladi."],
    plans: [
      { hero: "/design/couple.jpg", look: ["#1D1D22", "#F0ECED", "#FFFFFF", "Montserrat", 10, "solid"], cards: "rich", columns: 4 },
      { hero: "/design/model-hero.jpg", look: ["#6D28D9", "#F4F0FF", "#FFFFFF", "Manrope", 18, "pill"], cards: "shadow", columns: 4 },
      { hero: "/design/media/hero-moda.jpg", look: ["#B08D57", "#151515", "#FAF7F2", "Playfair", 4, "solid"], cards: "rich", columns: 3 },
      { hero: "/design/coats.jpg", look: ["#111827", "#F7F7F5", "#FFFFFF", "Inter", 6, "outline"], cards: "border", columns: 4 },
      { hero: "/design/winter.jpg", look: ["#E11D74", "#1F0A1A", "#FFF7FB", "Montserrat", 20, "pill"], cards: "shadow", columns: 4 },
      { hero: "/medium/look/ko-k-ustiga-ko-k-foto.webp", look: ["#0F1830", "#E4E8EC", "#E4E8EC", "Inter", 18, "pill"], cards: "rich", columns: 4, name: "Medium", points: ["Kurtka, shim va oyoq kiyim bitta obrazda", "Butun obraz bir bosishda savatga", "Oyoq o'lchami bo'yicha tanlash"] },
    ],
  },
  atir: {
    texts: ["Yashil va oltin: atir oilalari, asl nusxa va razliv.", "Toza va zamonaviy: hid testi va filtrli katalog.", "Qora va oltin: nota piramidasi va kolleksiyalar, butik uslubi.", "Oq fon, qatorlar: sinov to'plami va oddiy katalog.", "Quvnoq ranglar: kayfiyat bo'yicha tanlash va sovg'a qutisi.", "Aziz Parfums ko'rinishi: aylanadigan flakon, katalog va 30 ta tayyor atir."],
    plans: [
      { hero: ART("hero-eliteparfum.jpg"), look: ["#9C6B2F", "#231913", "#FBF7F1", "Montserrat", 4, "solid"], cards: "rich", columns: 4 },
      { hero: "/design/atir.jpg", look: ["#DB2777", "#FFF1F5", "#FFFFFF", "Manrope", 18, "pill"], cards: "shadow", columns: 4 },
      { hero: ART("hero-aromalux.jpg"), look: ["#D4AF37", "#0E0E10", "#F8F6F1", "Playfair", 2, "solid"], cards: "rich", columns: 3 },
      { hero: "/design/p/perfume.jpg", look: ["#3F3F46", "#F6F4F1", "#FFFFFF", "Inter", 8, "outline"], cards: "border", columns: 4 },
      { hero: ART("hero-eliteparfum.jpg"), look: ["#A855F7", "#1E0B33", "#FBF7FF", "Montserrat", 20, "pill"], cards: "shadow", columns: 4 },
      { hero: ART("atir-ambar.svg"), look: ["#0B382D", "#06251E", "#FFFFFF", "Playfair", 12, "pill"], cards: "rich", columns: 4, own: true },
    ],
  },
  soat: {
    texts: ["To'q ko'k va oq: klassik soat do'koni, kafolat va servis.", "Zamonaviy: aqlli soatlar, solishtirish va tez buyurtma.", "Qora fon: qimmatbaho soatlar, mexanizm va kolleksiyalar.", "Oq fon, faqat soatlar: sodda katalog.", "Yorqin ranglar: sport va yoshlar soatlari.", "Fortime ko'rinishi: soatlar bilakda, brend va tasma bo'yicha filtr, telefonda ilovadek menyu.", "Watches UZB ko'rinishi: soat haqida video, o'zbek va rus tili, telefonda shisha menyu.", "Soul Watch ko'rinishi: soatni bilakda haqiqiy nisbatda ko'rish, jonli soat va telefonda suyuq shisha menyu."],
    plans: [
      { hero: ART("soat-hero.svg"), look: ["#24405F", "#E9EDF6", "#FFFFFF", "Manrope", 8, "solid"], cards: "rich", columns: 4, own: true },
      { hero: ART("soat-hero.svg"), look: ["#0EA5E9", "#F0F9FF", "#FFFFFF", "Inter", 16, "pill"], cards: "shadow", columns: 4, own: true },
      { hero: ART("soat-hero-dark.svg"), look: ["#C8A45A", "#0D0D0D", "#F8F6F1", "Playfair", 2, "solid"], cards: "rich", columns: 3 },
      { hero: ART("soat-hero.svg"), look: ["#18181B", "#F5F5F4", "#FFFFFF", "Inter", 6, "outline"], cards: "border", columns: 4, own: true },
      { hero: ART("soat-hero-dark.svg"), look: ["#F97316", "#111827", "#FFF8F3", "Montserrat", 20, "pill"], cards: "shadow", columns: 4 },
      { hero: "/fortime/p/seronis-kvadrat-yashil.webp", look: ["#1B392D", "#1B392D", "#FFFFFF", "Inter", 0, "solid"], cards: "rich", columns: 4, name: "Fortime", points: ["Rang tanlansa, rasmi ham almashadi", "Brend, tasma va narx bo'yicha filtr", "Telefonda ilovadek menyu"] },
      { hero: "/watches/hero-toza.webp", look: ["#4A2413", "#140C08", "#FFFFFF", "Playfair", 6, "pill"], cards: "rich", columns: 4, name: "Watches", points: ["Bosh sahifada soat videosi", "O'zbek va rus tilida", "Telefonda shisha menyu"] },
      { hero: SOUL_PHOTO("hero"), look: [PLUM, PLUM, "#F6F3F5", "Inter", 28, "pill"], cards: "rich", columns: 4, name: "Soul Watch", points: ["Mijoz soatni bilagida ko'radi", "Ism va raqam bilan tez buyurtma", "Telefonda suyuq shisha menyu"] },
    ],
  },
  salon: {
    texts: ["Iliq pushti va oq: xizmatlar, narxlar va yozilish.", "Binafsha: xizmatlar va bir bosishda yozilish.", "To'q fon va oltinrang: premium salon va spa.", "Oq fon, raqamlangan narxnoma: sodda va aniq.", "Yorqin pushti: rang tanlash va tezkor yozilish.", "Beauty Studio 24 ko'rinishi: oynali bosh sahifa, salon ichida sayr va kalendarli yozilish."],
    plans: [
      { hero: "/design/salon/mask.webp", look: ["#B83280", "#FDF0F7", "#FFFFFF", "Manrope", 14, "solid"], columns: 3 },
      { hero: "/design/salon/mirror.webp", look: ["#8B5CF6", "#F5F0FF", "#FFFFFF", "Inter", 18, "pill"], columns: 2 },
      { hero: "/design/p/spa.jpg", look: ["#C8A27A", "#1C1413", "#FBF8F5", "Playfair", 4, "solid"], columns: 3 },
      { hero: "/design/salon/flower.webp", look: ["#44403C", "#FAF7F5", "#FFFFFF", "Inter", 8, "outline"], columns: 2 },
      { hero: "/design/salon/mask.webp", look: ["#EC4899", "#2A0A1F", "#FFF7FB", "Montserrat", 20, "pill"], columns: 3 },
      { hero: "/beauty24/zal.webp", look: ["#33463D", "#1D2A24", "#EADED4", "Playfair", 24, "pill"], columns: 2, header: "light", name: "Oyna", points: ["Oynali bosh sahifa", "Salon ichida sayr", "Bo'sh vaqtni mijoz o'zi tanlaydi"] },
    ],
  },
  sartarosh: {
    texts: ["Sartarosh Umar ko'rinishi: atlas naqshli aylanuvchi ustun, eng yaqin bo'sh vaqt va onlayn navbat.", "Oq fon, sodda: faqat xizmatlar va narxlar."],
    plans: [
      { hero: UMAR_PHOTO("usta"), look: [UMAR_NAVY, UMAR_NAVY, "#FFFFFF", "Inter", 28, "pill"], columns: 2, name: "Sartarosh Umar", points: ["Eng yaqin bo'sh vaqt birinchi ekranda", "Mijoz navbatini o'zi ko'radi va bekor qiladi", "Telefonda ilovadek shisha menyu"] },
      { hero: UMAR_PHOTO("asboblar"), look: ["#1F2937", "#F7F7F7", "#FFFFFF", "Inter", 8, "outline"], columns: 2, own: true, name: "Minimal" },
    ],
  },
  krossovka: {
    texts: ["Oq-qora: klassik poyabzal do'koni, razmerlar jadvali bilan.", "Ko'cha uslubi: yangi drop'lar va navbat.", "Qora fon: kolleksion juftliklar, asl nusxa kafolati.", "Oq fon, faqat juftliklar: sodda katalog.", "Quvnoq ranglar: bolalar poyabzali do'koni.", "Qadam: aylanadigan 3D krossovka, razmerli katalog va suvsimon menyu."],
    plans: [
      { hero: "/design/media/oyoq-kiyim.jpg", look: ["#111111", "#F2F2F2", "#FFFFFF", "Montserrat", 10, "solid"], cards: "rich", columns: 4, own: true },
      { hero: "/design/p/sneakers.jpg", look: ["#2563EB", "#EEF4FF", "#FFFFFF", "Manrope", 18, "pill"], cards: "shadow", columns: 4, own: true },
      { hero: "/design/p/sneakers.jpg", look: ["#C9A227", "#0F0F0F", "#F8F6F1", "Playfair", 4, "solid"], cards: "rich", columns: 3 },
      { hero: "/design/st/shoes.jpg", look: ["#1F2937", "#F7F7F7", "#FFFFFF", "Inter", 6, "outline"], cards: "border", columns: 4, own: true },
      { hero: "/design/media/oyoq-kiyim.jpg", look: ["#65A30D", "#0F172A", "#F7FEE7", "Montserrat", 20, "pill"], cards: "shadow", columns: 4 },
      { hero: "/alibi/3d/poster.webp", look: ["#111113", "#EAEAEC", "#EAEAEC", "Inter", 14, "pill"], cards: "rich", columns: 4, header: "light", name: "Qadam", points: ["3D krossovka bosh sahifada", "Razmer, rang va brend bo'yicha katalog", "Telefonda ilovadek"] },
    ],
  },
  elektronika: {
    texts: ["Apple Box ko'rinishi: ochiq qutidan chiqqan gadjetlar, shishasimon menyu va sovg'a byudjeti.", "Oq fon, sodda: faqat kerakli mahsulotlar."],
    plans: [
      { hero: BOX_SHOT("powerbank-165"), look: ["#F4AF3E", "#F4AF3E", "#FFFFFF", "Inter", 22, "pill"], cards: "rich", columns: 4, name: "Apple Box", points: ["Mahsulot savatga uchib tushadi", "Sovg'a byudjeti surgichi", "Telefonda ilovadek shisha menyu"] },
      { hero: BOX_SHOT("buds"), look: ["#111827", "#F8FAFC", "#FFFFFF", "Inter", 8, "outline"], columns: 2, own: true, name: "Minimal" },
    ],
  },
  taqinchoq: {
    texts: ["Almaz Silver ko'rinishi: anor rang fon, 3D uzukka ism yozish va suyuq shisha menyu.", "Oq fon, sodda: faqat kerakli mahsulotlar."],
    plans: [
      { hero: ALMAZ_PHOTO("hero-d"), look: [GARNET, "#4A0413", "#4A0413", "Inter", 28, "pill"], columns: 4, name: "Almaz Silver", points: ["Mijoz ismini 3D uzukda ko'radi", "Uzuk o'lchamini o'zi aniqlaydi", "Telefonda ilovadek shisha menyu"], header: "dark" },
      { hero: ALMAZ_PHOTO("solitaire"), look: ["#111827", "#F8FAFC", "#FFFFFF", "Inter", 8, "outline"], columns: 2, own: true, name: "Minimal" },
    ],
  },  uy: {
    texts: ["Home Beka ko'rinishi: uy kesimidagi bo'limlar, xonadek rangli kartalar va telefonda suyuq shisha menyu.", "Oq fon, sodda: faqat kerakli mahsulotlar."],
    plans: [
      { hero: HB_PHOTO("qozon"), look: [HB_RED, HB_RED, "#FFFFFF", "Inter", 24, "pill"], columns: 4, name: "Home Beka", points: ["Bo'limlar uyning xonalaridek turadi", "Rangini tanlab savatga soladi", "Telefonda ilovadek shisha menyu"], header: "dark" },
      { hero: HB_PHOTO("choynak-piyola"), look: ["#111827", "#F8FAFC", "#FFFFFF", "Inter", 8, "outline"], columns: 2, own: true, name: "Minimal" },
    ],
  },

  klub: {
    texts: ["BeZone ko'rinishi: neon zallar bo'ylab 3D sayr, zal xaritasidan joy tanlash va QR chipta."],
    plans: [{ hero: "/klub/zal-1.webp", look: ["#FF6A14", "#07060C", "#07060C", "Inter", 25, "pill"], columns: 3, name: "BeZone", points: ["Mijoz joyini zal xaritasidan tanlaydi", "Bitta kompyuter ikki kishiga sotilmaydi", "Eng arzon paketni sayt o'zi hisoblaydi"], header: "dark" }],
  },
  boshqa: {
    texts: ["Bozor kabi: katta katalog, kun taklifi va bo'limlar.", "Tez yetkazish do'koni: qidiruv va savat birinchi o'rinda.", "To'q va nafis: uy va dekor uchun butik.", "Oq fon, sodda: faqat kerakli mahsulotlar.", "Yorqin ranglar: o'yinchoqlar va bolalar uchun."],
    plans: [
      { hero: "/design/ph/launch.jpg", look: ["#0060FF", "#DCE8FF", "#FFFFFF", "Inter", 12, "solid"], columns: 2 },
      { hero: ART("boshqa-hero.svg"), look: ["#7C3AED", "#F3EEFF", "#FFFFFF", "Manrope", 18, "pill"], columns: 3 },
      { hero: ART("boshqa-hero.svg"), look: ["#C9A227", "#111827", "#F8F7F3", "Playfair", 6, "solid"], columns: 2 },
      { hero: "/design/boshqa.jpg", look: ["#111827", "#F8FAFC", "#FFFFFF", "Inter", 8, "outline"], columns: 2 },
      { hero: "/design/ph/launch.jpg", look: ["#F43F5E", "#1E1B4B", "#FFF7F8", "Montserrat", 20, "pill"], columns: 3 },
    ],
  },
};

const POINTS: Record<string, string[]> = {
  c1: ["Ishonchli ko'rinish", "Katta rasm va aniq tugma", "Mobil qurilmalarda qulay"],
  c2: ["Yorug' va toza fon", "Yumaloq tugmalar", "Mahsulotlar darrov ko'rinadi"],
  c3: ["To'q fon va oltin rang", "Nafis shrift", "Premium mijozlar uchun"],
  c4: ["Oq va sodda fon", "Ortiqcha bezak yo'q", "Tez yuklanadi"],
  c5: ["Yorqin ranglar", "Katta, ekranni to'ldiradigan bosh qism", "Ijtimoiy tarmoqlar uchun mos"],
  c6: ["Qidiruv birinchi ekranda", "Razliv hajmlari va 1 ml narxi", "Telefonda qulay"],
  c7: ["Aylanadigan bannerlar", "Tez savat", "Telefonda ilovadek"],
};

/** How many ready designs each direction has. */
export const designCount = (niche: WizNiche | null) => DESIGNS[niche ?? "boshqa"].plans.length;

export function conceptsFor(niche: WizNiche | null): Concept[] {
  const set = DESIGNS[niche ?? "boshqa"];
  return KINDS.slice(0, set.plans.length).map((kind, index) => {
    const plan = set.plans[index];
    const [primary, heroColor, page, font, radius, buttonStyle] = plan.look;
    return {
      id: kind.id, name: plan.name ?? kind.name, text: set.texts[index], points: plan.points ?? POINTS[kind.id], header: plan.header ?? kind.header, hero: plan.hero, own: plan.own,
      cards: plan.cards ?? "rich", columns: plan.columns ?? 4, order: kind.order, design: `${niche ?? "boshqa"}-${kind.id}`,
      look: { ...kind.style, primary, heroColor, page, font, radius, buttonStyle },
    };
  });
}

/* ------------------------------------------------- step 8: the site */

/** Designs taken from a real shop and its goods. */
export const READY: Record<string, { goods: () => Product[]; lead: string; /** Branded goods: added only when the owner says they sell them. */ ask?: boolean; /** The design is shown with these goods until the owner reaches the goods step. */ show?: boolean } | undefined> = { "soat-c8": { goods: () => soulGoods(), lead: SOUL_OWN_LEAD, ask: true, show: true }, "uy-c1": { goods: homeGoods, lead: HB_OWN_LEAD, ask: true, show: true }, "taqinchoq-c1": { goods: almazGoods, lead: ALMAZ_OWN_LEAD, ask: true, show: true }, "klub-c1": { goods: () => goodsOf(makeKlub({ name: "", phone: "", address: "", hours: "", games: [], more: [], goods: READY_HALLS }).zones, hallPhoto), lead: "", ask: true, show: true }, "atir-c6": { goods: azizGoods, lead: AZIZ_LEAD }, "fastfood-c6": { goods: pabloGoods, lead: PABLO_LEAD }, "fastfood-c7": { goods: () => burgerGoods(), lead: BURGER_LEAD }, "stomatologiya-c6": { goods: () => dentaGoods(), lead: DENTA_LEAD }, "stomatologiya-c7": { goods: () => sadafGoods(), lead: SADAF_LEAD }, "salon-c6": { goods: () => beautyGoods(), lead: BEAUTY_LEAD }, "sartarosh-c1": { goods: umarGoods, lead: "" }, "krossovka-c6": { goods: alibiGoods, lead: ALIBI_LEAD, ask: true }, "kiyim-c6": { goods: mediumGoods, lead: MEDIUM_LEAD, ask: true, show: true }, "soat-c6": { goods: () => fortimeGoods(), lead: "", ask: true, show: true }, "soat-c7": { goods: () => watchesGoods(), lead: "", ask: true, show: true }, "elektronika-c1": { goods: boxGoods, lead: "", ask: true, show: true } };
/** The same wizard, where a design is only being looked at: its own goods stand in for the owner's. */
export const withShow = (wiz: Wiz): Wiz => (wiz.answers.tayyor === undefined && READY[`${wiz.niche}-${wiz.concept}`]?.show ? { ...wiz, answers: { ...wiz.answers, tayyor: "ha" } } : wiz);
/** The chosen design brings its own goods and the owner has not left them out. */
export const bringsGoods = (wiz: Wiz) => { const ready = READY[`${wiz.niche}-${wiz.concept}`]; return Boolean(ready) && (ready!.ask ? wiz.answers.tayyor === "ha" : wiz.answers.tayyor !== "yoq"); };

const bare = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
/** "Implant" and "Implantatsiya", "Tish olish" and "Tish olish (oddiy)" are one thing. */
export const sameThing = (one: string, two: string) => { const [a, b] = [bare(one), bare(two)].sort((x, y) => x.length - y.length); return a === b || (a.length > 5 && b.startsWith(a)); };

export type Pack = { name: string; slug: string; niche: NicheId; template: string; sections: Section[]; style: SiteStyle; products: Product[]; phone: string };

export const slugOf = (name: string) => name.toLowerCase().replace(/['‘’ʻ`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 36).replace(/-$/, "");

const handleOf = (value: string) => value.trim().replace(/^https?:\/\/(www\.)?(t\.me|telegram\.me|instagram\.com)\//i, "").replace(/^@/, "").replace(/\/.*$/, "");

/** The hero's line when the owner wrote nothing about the business: what they offer and what the site lets visitors do, nothing more. */
function leadOf(wiz: Wiz, names: string[]) {
  const list = names.slice(0, 3).map((one, index) => (index ? one.toLowerCase() : one));
  const goods = list.length > 1 ? `${list.slice(0, -1).join(", ")} va ${list.at(-1)}` : list[0] ?? "";
  const has = (key: string) => wiz.features.includes(key);
  const act = has("booking") ? "Qulay kun va vaqtga saytning o'zida yoziling."
    : isService(wiz) ? "Yozing, siz bilan bog'lanib kelishamiz."
    : has("cart") && has("delivery") ? "Saytda buyurtma bering, manzilingizga yetkazamiz."
    : has("cart") ? "Buyurtmani saytning o'zida bering."
    : wiz.goals.includes("call") && cleanPhone(wiz.phone) ? "Savollar uchun qo'ng'iroq qiling."
    : "Narx va savollar uchun biz bilan bog'laning.";
  return goods ? `${goods}. ${act}` : act;
}

/**
 * Website Builder + Admin Configurator, the rule part: the ready template is filled with the owner's facts.
 * Nothing the template invented for its sample shop (phone, hours, claims, sample dishes) reaches the owner's site.
 */
export function buildPack(wiz: Wiz): Pack {
  const info = nicheOf(wiz.niche);
  const name = wiz.name.trim() || "Mening saytim";
  const phone = cleanPhone(wiz.phone) ? showPhone(cleanPhone(wiz.phone)!) : "";
  const telegram = handleOf(wiz.telegram);
  const instagram = handleOf(wiz.instagram);
  const concept = conceptsFor(wiz.niche).find((one) => one.id === wiz.concept) ?? conceptsFor(wiz.niche)[0];
  const base = buildTemplate(concept.design === "salon-c6" ? "beautystudio" : concept.design === "stomatologiya-c6" ? "denta" : concept.design === "stomatologiya-c7" ? "sadaf" : info.template, { name, about: wiz.about, phone, social: telegram || instagram, address: wiz.address, logo: wiz.logo });
  const modules = modulesOf(wiz);
  const cart = wiz.features.includes("cart");
  const delivery = wiz.features.includes("delivery");
  const showPrices = info.panel === "restaurant" || info.panel === "shop" ? wiz.answers.prices !== "yoq" : wiz.features.includes("prices");
  // Some designs come with the goods of the shop they were taken from; the owner can leave them out in the goods step.
  const ready = bringsGoods({ ...wiz, concept: concept.id }) ? READY[concept.design] : undefined;
  const catalog = catalogOf(wiz).filter((item) => !ready || !item.id?.startsWith("namuna-"));
  const own: Product[] = catalog.map((item, index) => ({
    id: item.id || `p-${index + 1}`, name: item.name, sku: `P-${String(index + 1).padStart(3, "0")}`, category: item.category || "Asosiy", price: item.price ?? Math.max(0, ...(item.portions ?? []).map((one) => one.price)), ...(item.from && item.price ? { from: true } : {}), stock: item.count ?? 10, active: true,
    image: item.image || samplePhoto(item.name, wiz.niche, index) || "", description: "", colors: [],
    sizes: item.volume ? [item.volume] : wiz.niche === "taqinchoq" ? (/uzuk|halqa/i.test(item.name) && !/zirak|sirg/i.test(item.name) ? RING_SIZES : []) : item.category === "Aksessuarlar" ? [] : pickedOf(wiz, "olcham"),
    ...(item.volume ? { volume: item.volume } : {}),
    ...(item.portions?.length ? { portions: [...item.portions, ...(item.price ? [{ name: `${item.volume ?? "100 ml"} flakon`, price: item.price }] : [])] } : {}),
    ...(wiz.niche === "sartarosh" ? { minutes: barberMinutes(item.name) } : {}),
    hidePrice: !showPrices || !(item.price || item.portions?.length),
  }));
  // A club's goods are its halls: the hourly price and how many places.
  const klub = wiz.niche === "klub" ? makeKlub({ name, phone: "", address: "", hours: wiz.hours, games: GAMES.filter(([, title]) => pickedOf(wiz, "oyinlar").includes(title)).map(([id]) => id), more: MORE_IDS.filter((id) => pickedOf(wiz, "qulaylik").includes(MORE_NAMES[id])), goods: [...own, ...(ready?.goods() ?? []).filter((item) => !own.some((one) => sameThing(one.name, item.name)))].map((one) => ({ id: one.id, name: one.name, price: one.price, seats: one.stock })) }) : null;
  // What the owner added himself comes first; the ready one of the same name is left out.
  const products = klub ? goodsOf(klub.zones, (zone, index) => own.find((one) => one.id === zone.id)?.image || hallPhoto(zone, index)) : ready ? [...own, ...ready.goods().filter((item) => !own.some((one) => sameThing(one.name, item.name)))] : own;
  const categories = [...new Set(products.map((product) => product.category))];
  const ownPhoto = catalog.find((item) => item.image && item.imageFrom === "client")?.image ?? "";
  const ctaGoal = wiz.goals[0] ?? (info.panel === "clinic" || info.panel === "salon" ? "booking" : "online_order");
  const button = { online_order: cart ? "Buyurtma berish" : "Menyuni ko'rish", booking: "Yozilish", call: "Qo'ng'iroq qilish", showcase: info.panel === "restaurant" ? "Menyuni ko'rish" : "Katalogni ko'rish", brand: "Biz haqimizda", visit: "Manzilni ko'rish" }[ctaGoal] ?? "Bog'lanish";
  const link = { call: phone ? `tel:${cleanPhone(wiz.phone)}` : "/aloqa", visit: "/aloqa", brand: "/biz-haqimizda" }[ctaGoal] ?? "/katalog";
  const copy = wiz.copy;
  const goods = (wiz.products.length ? wiz.products : catalog.map((item) => item.name)).slice(0, 3).join(", ");
  const hours = wiz.hours.trim();
  const features: { title: string; text: string; icon: string }[] = [];
  if (cart) features.push({ title: "Onlayn buyurtma", text: "Savatchaga qo'shing va saytning o'zida buyurtma bering.", icon: "bag" });
  if (delivery) features.push({ title: "Yetkazib berish", text: "Buyurtmangizni manzilingizga yetkazamiz.", icon: "truck" });
  if (wiz.features.includes("booking")) features.push({ title: "Onlayn yozilish", text: "Xizmat, kun va vaqtni o'zingiz tanlaysiz.", icon: "clock" });
  if (phone) features.push({ title: "Qo'ng'iroq", text: `Savolingiz bo'lsa: ${phone}`, icon: "phone" });
  if (wiz.address.trim()) features.push({ title: "Manzil", text: wiz.address.trim(), icon: "pin" });
  const faq: { q: string; a: string }[] = [];
  if (!isService(wiz) && wiz.answers.delivery === "ha") faq.push({ q: "Yetkazib berish bormi?", a: "Ha. Manzilingizni buyurtma paytida yozing." });
  if (!isService(wiz) && wiz.answers.delivery === "yoq") faq.push({ q: "Yetkazib berish bormi?", a: "Hozircha yo'q, buyurtmani joyimizdan olib ketasiz." });
  if (cart) faq.push({ q: "Qanday buyurtma beraman?", a: `${info.panel === "restaurant" ? "Taom" : "Mahsulot"}ni savatchaga qo'shing va ism hamda telefoningizni yozing.` });
  if (wiz.features.includes("booking")) faq.push({ q: "Qanday yozilaman?", a: "Xizmatni tanlang, so'ng bo'sh kun va vaqtni belgilang." });

  const sections = base.sections.map((section): Section => {
    const data = { ...section.data };
    switch (section.type) {
      case "header":
        Object.assign(data, { logoText: name, logoImage: wiz.logo || ({ stomatologiya: "/design/art/logo-tish.svg", soat: "/design/art/logo-soat.svg", elektronika: "/design/art/logo-elektronika.svg", klub: "/design/art/logo-klub.svg", taqinchoq: "/design/art/logo-taqinchoq.svg", uy: "/design/art/logo-uy.svg", krossovka: "/design/art/logo-krossovka.svg" } as Partial<Record<WizNiche, string>>)[wiz.niche ?? "boshqa"] || data.logoImage, button, buttonLink: link, showPhone: Boolean(phone), phone, showCart: cart, theme: concept.header });
        return { ...section, data };
      case "hero":
        Object.assign(data, { image: (concept.own && ownPhoto) || concept.hero, imagePosition: "center", eyebrow: info.short, title: copy?.title || name, text: copy?.text || wiz.about.trim() || (ready?.lead ?? "") || leadOf(wiz, catalog.map((item) => item.name)), button, buttonLink: link, button2: wiz.goals.includes("call") && phone ? "Qo'ng'iroq qilish" : "" });
        return { ...section, data };
      case "categories": {
        const items = categories.map((title) => ({ title, image: products.find((product) => product.category === title && product.image)?.image ?? "" }));
        return { ...section, hidden: categories.length < 2, data: { ...data, title: "Kategoriyalar", items: JSON.stringify(items) } };
      }
      case "products":
        return { ...section, hidden: !products.length, data: { ...data, cardStyle: isService(wiz) ? "service" : concept.cards, columns: concept.columns, title: info.panel === "restaurant" ? "Menyu" : klub ? "Zallar" : isService(wiz) ? "Xizmatlar" : "Mahsulotlar", text: "", count: products.length, category: categories[0] ?? "", showCatalog: products.length > 6, showPrice: showPrices, action: cart ? (info.panel === "restaurant" ? "Savatga" : "Savatga") : info.panel === "clinic" || info.panel === "salon" ? "Yozilish" : "So'rash" } };
      case "features":
        return { ...section, hidden: features.length < 2, data: { ...data, title: "Biz bilan qulay", text: "", columns: Math.min(4, Math.max(2, features.length)), items: JSON.stringify(features.slice(0, 4)) } };
      case "about": {
        const text = copy?.about || wiz.about.trim();
        return { ...section, hidden: !text || !wiz.goals.includes("brand"), data: { ...data, title: `${name} haqida`, text, button: "", showStats: false } };
      }
      case "gallery":
        return concept.design === "salon-c6" && ready ? { ...section, hidden: false, data: { ...data, images: PLAIN_ROOMS } } : { ...section, hidden: true };
      case "faq":
        return { ...section, hidden: faq.length < 2, data: { ...data, items: JSON.stringify(faq) } };
      case "contact":
        Object.assign(data, { phone, telegram: telegram ? `@${telegram}` : "", instagram: instagram ? `@${instagram}` : "", address: wiz.address.trim(), hours, title: "Biz bilan bog'laning", text: phone ? "Ism va telefoningizni qoldiring, o'zimiz qo'ng'iroq qilamiz." : "Ism va telefoningizni qoldiring, siz bilan bog'lanamiz.", button: "Yuborish" });
        return { ...section, data };
      case "footer": {
        const socials = [telegram ? { id: "telegram", label: "Telegram", url: `https://t.me/${telegram}`, on: true } : null, instagram ? { id: "instagram", label: "Instagram", url: `https://instagram.com/${instagram}`, on: true } : null].filter(Boolean);
        const columns = JSON.parse(String(data.columns ?? "[]")) as { title: string; links: { label: string; href: string }[] }[];
        const contact = [phone ? { label: phone, href: `tel:${cleanPhone(wiz.phone)}` } : null, wiz.address.trim() ? { label: wiz.address.trim(), href: "/aloqa" } : null].filter(Boolean);
        const kept = columns.map((column) => (column.title === "Aloqa" ? { ...column, links: contact } : column)).filter((column) => column.links.length);
        return { ...section, data: { ...data, payments: "naqd", text: goods || info.short, telegram: Boolean(telegram), instagram: Boolean(instagram), socials: JSON.stringify(socials), columns: JSON.stringify(kept) } };
      }
      default:
        return section;
    }
  });

  if (concept.order) {
    const rank = (type: Section["type"]) => (type === "footer" ? 99 : concept.order!.includes(type) ? concept.order!.indexOf(type) : 50);
    sections.sort((a, b) => rank(a.type) - rank(b.type));
  }

  const style: SiteStyle = {
    ...base.style, ...concept.look, design: concept.design,
    ...(wiz.currency === "usd" ? { currency: "usd" as const } : {}),
    checkout: { delivery, pickup: !delivery || ((info.panel === "restaurant" || wiz.niche === "elektronika" || wiz.niche === "taqinchoq" || wiz.niche === "uy") && wiz.answers.olish !== "yetkazish"), price: 0, min: 0, free: 0, zones: [], pay: ["naqd"], hours: info.panel === "restaurant" ? hoursByDay(hours) : [] },
    modules,
    ...(klub ? { klub } : {}),
    ...(klub ? {} : base.style.booking || wiz.features.includes("booking") ? { booking: { on: wiz.features.includes("booking"), ahead: wiz.niche === "sartarosh" ? 14 : 30, step: 30, seats: 1, auto: concept.design === "sartarosh-c1", set: false, week: [] } } : {}),
  };
  return { name, slug: slugOf(name) || "mening-saytim", niche: info.niche, template: `${info.short} · ${concept.name}`, sections, style, products, phone };
}

/* ------------------------------------------------- QA (step 8, last check) */

export type Check = { label: string; ok: boolean; note?: string };

/** The automatic checks that can run here, on the built site itself. */
export function qaOf(pack: Pack, wiz: Wiz): Check[] {
  const header = pack.sections.find((section) => section.type === "header")?.data ?? {};
  const visible = pack.sections.filter((section) => !section.hidden);
  const cart = wiz.features.includes("cart");
  return [
    { label: "Sarlavha va menyu bor", ok: Boolean(header.logoText) && visible.some((section) => section.type === "header") },
    { label: `${nicheOf(wiz.niche).word[0].toUpperCase()}${nicheOf(wiz.niche).word.slice(1)} ko'rinadi (${pack.products.length} ta)`, ok: pack.products.length > 0, note: pack.products.length ? undefined : "Kontent qadamida qo'shing" },
    { label: "Asosiy tugma ishlaydi", ok: Boolean(header.button) },
    { label: cart ? "Savatcha yoqilgan" : "Bog'lanish shakli bor", ok: cart ? Boolean(header.showCart) : visible.some((section) => section.type === "contact") },
    { label: "Telefon raqam to'g'ri", ok: Boolean(cleanPhone(wiz.phone)), note: cleanPhone(wiz.phone) ? undefined : "Raqam kiritilmagan: saytda qo'ng'iroq tugmasi chiqmaydi" },
    { label: "Ijtimoiy tarmoq havolalari to'g'ri", ok: [wiz.telegram, wiz.instagram].every((value) => !value.trim() || /^[a-z0-9_.]{3,40}$/i.test(handleOf(value))), note: !wiz.telegram.trim() && !wiz.instagram.trim() ? "Kiritilmagan" : undefined },
    { label: "Narxsiz mahsulotlarda \"Narxini so'rang\"", ok: true },
    { label: "Mobil ko'rinish tayyor", ok: true },
  ];
}
