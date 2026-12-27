"use client";

import { useMemo } from "react";
import { isDish } from "@/lib/checkout";
import { useApp } from "@/lib/data/store";
import { MAIN_HOST, SITES_ROOT } from "@/lib/shop-host";
import type { NicheId, Order, OrderStatus } from "@/lib/data/types";
import { isTrial } from "@/lib/data/types";

export const SITE_HOST = MAIN_HOST;
/** The free address every shop has. */
export const addressOf = (slug: string) => (SITES_ROOT ? `${slug}.${SITES_ROOT}` : `${SITE_HOST}/s/${slug}`);

/** Name and contacts of the open site, taken from its own sections. */
export function useSite() {
  const { own, sections, slug, sites, activeSiteId, style, domain, domainStatus } = useApp();
  return useMemo(() => {
    const header = sections.find((section) => section.type === "header")?.data ?? {};
    const hero = sections.find((section) => section.type === "hero")?.data ?? {};
    const contact = sections.find((section) => section.type === "contact")?.data ?? {};
    const text = (value: unknown) => (typeof value === "string" ? value : "");
    const name = text(header.logoText) || sites.find((site) => site.id === activeSiteId)?.name || "Sayt";
    return {
      own, name, slug, style,
      image: text(hero.image),
      about: text(hero.text),
      phone: text(contact.phone) || text(header.phone),
      telegram: text(contact.telegram), instagram: text(contact.instagram), address: text(contact.address), hours: text(contact.hours),
      service: sections.some((section) => section.type === "products" && section.data.cardStyle === "service"),
      link: own ? (domain && domainStatus === "ok" ? domain : addressOf(slug)) : `${slug || "moda-uz"}.saytstudio.uz`,
      initials: name.split(/\s+/).slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "").join(""),
    };
  }, [own, sections, slug, sites, activeSiteId, style, domain, domainStatus]);
}

const two = (value: number) => String(value).padStart(2, "0");
export const dayOf = (date: Date) => `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()}`;

/** "Bugun, 14:25" for a real order; the sample orders keep their own text. */
export function timeOf(order: Order) {
  if (!order.at) return order.time;
  const date = new Date(order.at);
  return `${dayOf(date) === dayOf(new Date()) ? "Bugun" : dayOf(date)}, ${two(date.getHours())}:${two(date.getMinutes())}`;
}

export type Buyer = { id: string; initials: string; name: string; phone: string; orders: number; spent: number; last: string; tags: string[]; tg: string; address: string; note: string; best?: string; image?: string; cancelled?: number };

/** The customer list is simply who has ordered, joined by phone number. */
export function buyersOf(orders: Order[]): Buyer[] {
  const map = new Map<string, Buyer>();
  for (const order of orders) {
    if (isTrial(order)) continue;
    const paid = order.status === "bekor" ? 0 : order.total;
    const old = map.get(order.phone);
    if (old) { old.orders += 1; old.spent += paid; continue; }
    map.set(order.phone, { id: order.phone, initials: order.customer.split(/\s+/).slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "").join(""), name: order.customer, phone: order.phone, orders: 1, spent: paid, last: order.at ? dayOf(new Date(order.at)) : order.time, tags: [], tg: "", address: order.address, note: "" });
  }
  return [...map.values()].map((buyer) => {
    const own = orders.filter((order) => order.phone === buyer.phone);
    const goods = new Map<string, { qty: number; image: string }>();
    for (const order of own) for (const item of order.items.filter(isDish)) if (item.price || !/^Qayta qo'ng'iroq/.test(item.name)) goods.set(item.name, { qty: (goods.get(item.name)?.qty ?? 0) + item.qty, image: item.image });
    const best = [...goods].sort((a, b) => b[1].qty - a[1].qty)[0];
    // The newest order may be a call request without an address, so take the last address given.
    const address = own.find((order) => order.address)?.address ?? "";
    return { ...buyer, address, best: best?.[0], image: best?.[1].image, cancelled: own.filter((order) => order.status === "bekor").length, tags: [buyer.orders > 1 ? "Doimiy" : "Yangi"] };
  });
}

/** How the order screens speak: a clinic has visits, a salon has bookings, a cafe cooks, a shop delivers. */
export type Words = {
  list: string; one: string; people: string; person: string; goods: string; accept: string; note: string; empty: string;
  status: Record<OrderStatus, string>;
  /** The button that moves the order on, by its current status. */
  next: Partial<Record<OrderStatus, [OrderStatus, string]>>;
  service: boolean;
  /** The goods screens: one item, whether stock is counted, and the two kinds of variants ("" = none). */
  item: string; stock: boolean; variants: [string, string]; ask: string;
  /** The customer list: sub-title, columns, the favourite line and the hint of the note box. */
  crm: { about: string; count: string; spent: string; last: string; best: string; hint: string; empty: string };
};

const shop: Words = {
  item: "Mahsulot", stock: true, variants: ["O'lcham", "Rang"], ask: "Masalan: Ko'ylaklar",
  list: "Buyurtmalar", one: "Buyurtma", people: "Mijozlar", person: "Mijoz", goods: "Mahsulotlar", accept: "Qabul qilish", note: "Izoh",
  empty: "Hali buyurtma yo'q. Mijoz saytda buyurtma bersa, shu yerda chiqadi.", service: false,
  status: { yangi: "Yangi", jarayonda: "Tasdiqlangan", tayyor: "Tayyor", yolda: "Yo'lda", yakunlangan: "Yetkazildi", bekor: "Bekor qilingan" },
  next: { yangi: ["jarayonda", "Tasdiqlash"], jarayonda: ["yolda", "Kuryerga berish"], tayyor: ["yolda", "Kuryerga berish"], yolda: ["yakunlangan", "Yetkazildi"] },
  crm: { about: "Kim nima sotib olgani va qancha xarid qilgani.", count: "Buyurtmalar", spent: "Jami xarid", last: "Oxirgi buyurtma", best: "Ko'p oladi", hint: "Masalan: o'lchami, yoqtirgan rangi...", empty: "Hali mijoz yo'q. Birinchi buyurtmadan keyin shu yerda paydo bo'ladi." },
};
const cafe: Words = {
  ...shop, goods: "Taomlar", item: "Taom", stock: false, variants: ["Porsiya", ""], ask: "Masalan: Ichimliklar", empty: "Hali buyurtma yo'q. Mijoz menyudan taom tanlasa, shu yerda chiqadi.",
  status: { ...shop.status, jarayonda: "Tayyorlanmoqda", yolda: "Kuryerda", yakunlangan: "Yetkazildi" },
  next: { yangi: ["jarayonda", "Oshxonaga berish"], jarayonda: ["tayyor", "Tayyor bo'ldi"], tayyor: ["yolda", "Kuryerga berish"], yolda: ["yakunlangan", "Yetkazildi"] },
  crm: { ...shop.crm, about: "Kim qaysi taomni yoqtirishi va qancha buyurtma qilgani.", best: "Sevimli taomi", hint: "Masalan: achchiqsiz, piyozsiz, qaysi eshikdan kirish..." },
};
const booking: Words = {
  item: "Xizmat", stock: false, variants: ["", ""], ask: "Masalan: Soch",
  list: "Yozilishlar", one: "Yozilish", people: "Mijozlar", person: "Mijoz", goods: "Xizmatlar", accept: "Tasdiqlash", note: "Qulay vaqt",
  empty: "Hali hech kim yozilmagan. Mijoz saytda xizmat tanlab yozilsa, shu yerda chiqadi.", service: true,
  status: { yangi: "Yangi", jarayonda: "Tasdiqlangan", tayyor: "Tayyor", yolda: "Kelgan", yakunlangan: "Yakunlangan", bekor: "Bekor qilingan" },
  next: { yangi: ["jarayonda", "Tasdiqlash"], jarayonda: ["yolda", "Keldi"], yolda: ["yakunlangan", "Yakunlash"] },
  crm: { about: "Kim qaysi xizmatga yozilgani va necha marta kelgani.", count: "Yozilishlar", spent: "Jami summa", last: "Oxirgi yozilish", best: "Ko'p tanlaydi", hint: "Masalan: qaysi ustani so'raydi, qulay vaqti...", empty: "Hali mijoz yo'q. Birinchi yozilishdan keyin shu yerda paydo bo'ladi." },
};
const clinic: Words = { ...booking, list: "Qabullar", one: "Qabul", people: "Bemorlar", ask: "Masalan: Terapiya", person: "Bemor", empty: "Hali qabulga yozilgan bemor yo'q. Saytdan yozilganlar shu yerda chiqadi.",
  crm: { about: "Qabulga yozilgan bemorlar va ular tanlagan xizmatlar.", count: "Qabullar", spent: "Jami summa", last: "Oxirgi qabul", best: "Ko'p tanlaydi", hint: "Masalan: qaysi shifokorni so'raydi, qulay vaqti...", empty: "Hali bemor yo'q. Birinchi qabuldan keyin shu yerda paydo bo'ladi." } };
const request: Words = {
  ...booking, ask: "Masalan: Asosiy xizmatlar", list: "Arizalar", one: "Ariza", note: "Izoh", empty: "Hali ariza yo'q. Saytdan yuborilgan arizalar shu yerda chiqadi.",
  status: { ...booking.status, jarayonda: "Ishlanmoqda", yolda: "Kelishildi" },
  next: { yangi: ["jarayonda", "Ishga olish"], jarayonda: ["yolda", "Kelishib oldim"], yolda: ["yakunlangan", "Yakunlash"] },
  crm: { about: "Ariza qoldirganlar va ular so'ragan xizmatlar.", count: "Arizalar", spent: "Jami summa", last: "Oxirgi ariza", best: "Ko'p so'raydi", hint: "Masalan: nimaga qiziqdi, qachon qo'ng'iroq qilish kerak...", empty: "Hali mijoz yo'q. Birinchi arizadan keyin shu yerda paydo bo'ladi." },
};

const club: Words = { ...booking, list: "Bronlar", one: "Bron", goods: "Zallar", item: "Zal", note: "Izoh", ask: "Masalan: VIP zal", empty: "Hali bron yo'q. Mijoz saytda joy band qilsa, shu yerda chiqadi.",
  crm: { ...booking.crm, about: "Klubga kelganlar va ularning bronlari.", count: "Bronlar", hint: "Masalan: qaysi joyni yoqtiradi", empty: "Hali mijoz yo'q. Birinchi brondan keyin shu yerda paydo bo'ladi." } };

export function wordsFor(niche: NicheId | undefined, service: boolean): Words {
  if (niche === "klub") return club;
  if (service) return niche === "klinika" ? clinic : niche === "salon" ? booking : request;
  if (niche === "kafe") return cafe;
  return niche === "klinika" ? { ...shop, goods: "Dorilar", item: "Dori", variants: ["Qadoq", ""], ask: "Masalan: Vitaminlar", crm: { ...shop.crm, hint: "Masalan: qaysi dorini so'rab turadi..." } } : niche === "atir" ? { ...shop, goods: "Atirlar", item: "Atir", variants: ["Hajm", ""], ask: "Masalan: Ayollar uchun", crm: { ...shop.crm, best: "Sevimli atiri", hint: "Masalan: yoqtirgan hidi, sovg'a uchun oladi..." } } : shop;
}

export function useWords() {
  const { own, sites, activeSiteId, sections } = useApp();
  if (!own) return shop;
  return wordsFor(sites.find((site) => site.id === activeSiteId)?.niche, sections.some((section) => section.type === "products" && section.data.cardStyle === "service"));
}
