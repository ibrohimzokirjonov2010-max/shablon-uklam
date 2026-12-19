import type { Product, Section } from "@/lib/data/types";
import { photos } from "@/lib/data/seed";

export type FeatureItem = { icon: string; title: string; text: string };
export type FaqItem = { q: string; a: string };
export type StatItem = { value: string; label: string };
export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };
export type SocialItem = { id: string; label: string; url: string; on: boolean };
export type HourSlot = { d: string; a: string; b: string };

export const defaultFeatures: FeatureItem[] = [
  { icon: "truck", title: "Bepul yetkazish", text: "Toshkent bo'yicha bepul yetkazib berish." },
  { icon: "hanger", title: "Kiyib ko'rish", text: "Buyurtmani qabul qilishdan oldin kiyib ko'rish imkoniyati." },
  { icon: "refresh", title: "Qaytarish 14 kun", text: "Agar mos kelmasa, 14 kun ichida qaytarish mumkin." },
  { icon: "card", title: "Onlayn to'lov", text: "Click, Payme, Uzum orqali xavfsiz to'lov qilish." },
];

export const defaultFaqs: FaqItem[] = [
  { q: "Buyurtmani qanday berish mumkin?", a: "Katalogdan mahsulotni tanlang, savatga qo'shing va buyurtmani rasmiylashtiring. To'lovdan so'ng tasdiq Telegram orqali keladi." },
  { q: "Yetkazib berish qancha vaqt oladi?", a: "Toshkent shahri bo'yicha odatda 1 ish kuni ichida, viloyatlarga esa 2–4 ish kuni davomida yetkazib beriladi. Aniq muddat buyurtma rasmiylashtirilganda ko'rsatiladi." },
  { q: "To'lovning qanday usullari mavjud?", a: "Click, Payme, Uzum va naqd pul. Buyurtma rasmiylashtirishda usulni tanlaysiz." },
  { q: "Mahsulotni qaytarish yoki almashtirish mumkinmi?", a: "Ha, 14 kun ichida yorlig'i saqlangan holda qaytarish yoki almashtirish mumkin." },
  { q: "Kiyim o'lchamini qanday tanlash mumkin?", a: "Mahsulot sahifasidagi o'lcham jadvaliga qarang yoki biz bilan bog'laning — to'g'ri o'lchamni birga tanlaymiz." },
];

export const defaultStats: StatItem[] = [
  { value: "10 000+", label: "Mamnun mijozlar" },
  { value: "500+", label: "Mahsulot turi" },
  { value: "5 yil", label: "Bozorda" },
];

export const defaultColumns: FooterColumn[] = [
  {
    title: "Do'kon",
    links: [
      { label: "Yangi kolleksiya", href: "/yangi" },
      { label: "Erkaklar uchun", href: "/erkaklar" },
      { label: "Ayollar uchun", href: "/ayollar" },
      { label: "Aksiyalar", href: "/aksiyalar" },
      { label: "Chegirmalar", href: "/chegirmalar" },
    ],
  },
  {
    title: "Mijozlarga",
    links: [
      { label: "Buyurtma berish", href: "/buyurtma" },
      { label: "Yetkazib berish", href: "/yetkazib-berish" },
      { label: "Qaytarish va almashtirish", href: "/qaytarish" },
      { label: "To'lov usullari", href: "/tolov-usullari" },
      { label: "Savol-javob", href: "/faq" },
    ],
  },
  {
    title: "Aloqa",
    links: [
      { label: "+998 90 123 45 67", href: "tel:+998901234567" },
      { label: "info@modauz.uz", href: "mailto:info@modauz.uz" },
      { label: "Toshkent sh., Abdulla Qodiriy ko'chasi, 12-uy", href: "/manzil" },
    ],
  },
];

export const defaultSocials: SocialItem[] = [
  { id: "telegram", label: "Telegram", url: "https://t.me/modauz_uz", on: true },
  { id: "instagram", label: "Instagram", url: "https://instagram.com/modauz", on: true },
  { id: "facebook", label: "Facebook", url: "https://facebook.com/modauz", on: true },
  { id: "youtube", label: "YouTube", url: "https://youtube.com/@modauz", on: true },
];

export const defaultHours: HourSlot[] = [
  { d: "Du", a: "09:00", b: "21:00" },
  { d: "Se", a: "09:00", b: "21:00" },
  { d: "Ch", a: "09:00", b: "21:00" },
  { d: "Pa", a: "09:00", b: "21:00" },
  { d: "Ju", a: "09:00", b: "21:00" },
  { d: "Sha", a: "10:00", b: "21:00" },
  { d: "Ya", a: "10:00", b: "21:00" },
];

export const galleryLibrary = [
  photos.rack,
  photos.woman,
  photos.hoodie,
  photos.man,
  photos.dress,
  photos.bag,
  photos.sunglasses,
  photos.perfume,
  photos.coffee,
];

export function readJson<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string" || !value) return fallback;
  try {
    const parsed = JSON.parse(value) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function readImages(value: unknown): string[] {
  if (Array.isArray(value) && value.every((item) => typeof item === "string") && value.length) {
    return value as string[];
  }
  return galleryLibrary.slice(0, 7);
}

export function canvasTitle(section: { type: string; label: string }) {
  const map: Record<string, string> = {
    products: "Mahsulotlar",
    promo: "Aksiya banneri",
    footer: "Pastki qism",
    faq: "Savol-javob",
    hero: "Asosiy qism (Hero)",
    features: "Afzalliklar",
    about: "Biz haqimizda",
    gallery: "Galereya",
    contact: "Aloqa",
    header: "Sarlavha",
  };
  return map[section.type] ?? section.label;
}

export function discountOf(product: Product) {
  if (!product.salePrice || product.salePrice >= product.price) return 0;
  return Math.round((1 - product.salePrice / product.price) * 100);
}

export function productsForSection(products: Product[], data: Section["data"]) {
  const source = String(data.source ?? "all");
  const category = String(data.category ?? "");
  const picked = Array.isArray(data.picked) ? data.picked.map(String) : [];
  let pool = products.slice();
  if (source === "category" && category) {
    const filtered = products.filter((product) => product.category === category);
    pool = filtered.length ? [...filtered, ...products.filter((product) => product.category !== category)] : products.slice();
  } else if (source === "manual" && picked.length) {
    const filtered = products.filter((product) => picked.includes(product.id));
    pool = filtered.length ? filtered : products.slice();
  }
  const sort = String(data.sort ?? "new");
  const sorted = pool.slice().sort((a, b) => {
    if (sort === "cheap") return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
    if (sort === "expensive") return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
    if (sort === "name") return a.name.localeCompare(b.name, "uz");
    return 0;
  });
  // Dishes marked as recommended stand first.
  sorted.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
  const count = Math.max(1, Number(data.count) || 8);
  if (!sorted.length) return [];
  return Array.from({ length: count }, (_, index) => sorted[index % sorted.length]);
}
