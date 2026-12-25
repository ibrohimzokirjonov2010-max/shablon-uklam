export function som(value: number, withUnit = true) {
  const negative = value < 0;
  const digits = Math.abs(Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const core = `${negative ? "−" : ""}${digits}`;
  return withUnit ? `${core} so'm` : core;
}

export type Currency = "uzs" | "usd";

/** A price in the site's own currency: "1 500 000 so'm" or "$1 500". */
export function money(value: number, currency?: Currency, withUnit = true) {
  if (currency !== "usd") return som(value, withUnit);
  const core = som(value, false);
  if (!withUnit) return core;
  return core.startsWith("−") ? `−$${core.slice(1)}` : `$${core}`;
}

export function pct(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toLocaleString("uz-UZ", { maximumFractionDigits: 1 })}%`;
}

export const DNS = {
  aRecord: "76.76.21.21",
  cnameHost: "www",
  cnameValue: "cname.saytstudio.uz",
} as const;

export const RENEWAL = "10.01.2027";

/**
 * The site is paid for once, by what it can do; the panel is paid for monthly and is the same for everyone.
 * `panel` says whether the site takes orders or visits and so needs the panel at all.
 */
export const PLANS = [
  {
    id: "start" as const, name: "Vizitka", once: 299_000, panel: false, popular: false, goods: "30 tagacha mahsulot yoki xizmat",
    text: "Mijoz sizni topadi, narxni ko'radi va qo'ng'iroq qiladi.",
    list: ["30 tagacha mahsulot yoki xizmat", "Yo'nalishingizga mos dizayn", "Telefon, manzil va ish vaqti", "Instagram va Telegram havolalari"],
  },
  {
    id: "biznes" as const, name: "Onlayn", once: 599_000, panel: true, popular: true, goods: "300 tagacha mahsulot yoki xizmat",
    text: "Vizitkadagi hammasi, ustiga mijoz saytning o'zidan buyurtma beradi yoki qabulga yoziladi.",
    list: ["300 tagacha mahsulot yoki xizmat", "Savat va buyurtma yoki kun va soatga yozilish", "O'lcham, hajm va porsiya tanlash", "Yetkazib berish va olib ketish", "O'z .uz domeningiz, 1 yil sovg'a"],
  },
  {
    id: "pro" as const, name: "Tayyor", once: 1_190_000, panel: true, popular: false, goods: "Cheksiz mahsulot yoki xizmat",
    text: "Onlayndagi hammasi, ustiga saytni siz uchun biz to'ldirib beramiz.",
    list: ["Cheksiz mahsulot yoki xizmat", "100 tagacha mahsulotni biz kiritamiz", "O'z .uz domeningiz, 1 yil sovg'a", "Panelni ishlatishni o'rgatamiz"],
  },
];

export const PANEL = {
  monthly: 99_000,
  /** Per month, when a year is paid at once. */
  yearly: 69_000,
  list: [
    ["Buyurtma va qabullar", "Saytdan kelganini ko'rasiz, bitta tugma bilan qabul qilasiz."],
    ["Mahsulot va narxlar", "Telefoningizdan qo'shasiz, o'zgartirasiz, yashirasiz."],
    ["Mijozlar ro'yxati", "Kim necha marta kelgani va qancha xarid qilgani."],
    ["Hisobot", "Kunlik tushum, eng ko'p sotilgan mahsulot yoki xizmat."],
    ["Yo'nalishingiz ekranlari", "Oshxona ekrani, ustalar kalendari yoki bemor kartasi."],
    ["Server va yordam", "Sayt kechayu kunduz ishlaydi, savolingizga jamoamiz javob beradi."],
  ] as [string, string][],
};

export function yearlyPrice(monthly: number) {
  return Math.round((monthly * 12 * 0.8) / 12);
}
