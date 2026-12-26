import type { Product, SitePeople } from "./data/types";

/** The Denta dental clinic: what the "Denta" design was taken from. Pictures are in public/denta. */
export const DENTA_PHOTO = (name: string) => `/denta/${name}.webp`;
export const DENTA_TITLE = "Tabassumingizni yashirmang";
export const DENTA_LEAD = "Shifokor va bo'sh vaqtni o'zingiz tanlang.";

// id | name | what it is | price of the real clinic: 0 = free, empty = told at the examination | minutes | picture in the panel
const LIST = `
konsultatsiya|Konsultatsiya|Ko'rik, davolash rejasi va narxlar bo'yicha tushuntirish.|0|30|korik
plomba|Davolash va plombalash|Kariyesni davolash, tish shaklini va rangini tiklash.|400000|60|plomba
kanal|Kanal davolash|Ildiz kanallarini tozalash va zich to'ldirish.||90|plomba
gigiyena|Professional gigiyena|Tosh va karashni tozalash, milk parvarishi.||60|gigiyena
oqartirish|Tish oqartirish|Emal rangini bir necha tonga ochish.||60|oqartirish
breket|Breket va elaynerlar|Tishlov va qiyshiq tishlarni to'g'rilash.|5200000|60|breket
implant|Implantatsiya|Yo'qotilgan tish o'rniga implant o'rnatish.|3250000|90|implant
vinir|E-max vinirlar|Yupqa keramik qoplama bilan tabassumni yangilash.|2600000|90|oqartirish
koronka|Koronka va protezlash|Buzilgan yoki yo'q tishlarni qayta tiklash.||60|implant
olish|Tish olib tashlash|Oddiy va aql tishlarini jarrohlik yo'li bilan olish.||60|implant
bolalar|Bolalar stomatologiyasi|Shoshilmasdan, bola bilan kelishib olib boriladigan qabul.||30|korik
`.trim().split("\n");
export const DENTA_COUNT = LIST.length;
const key = (id: string) => `denta-${id}`;

/** `real`: with the prices of Denta itself. An owner gets the names, words and lengths; the prices are theirs to write. */
export function dentaGoods(real = false): Product[] {
  return LIST.map((line, index) => {
    const [id, name, description, cost, minutes, art] = line.split("|");
    const price = real ? Number(cost) || 0 : 0;
    return { id: key(id), name, sku: `D-${String(index + 1).padStart(3, "0")}`, category: "Stomatologiya", price, ...(price ? {} : { hidePrice: true }), ...(real && cost === "0" ? { badge: "Bepul" } : {}), stock: 10, active: true, image: `/design/art/tish-${art}.svg`, description, sizes: [], colors: [], minutes: Number(minutes) };
  });
}

const doctor = (id: string, name: string, job: string, list: string[]) => ({ id, name, job, years: "", photo: "", services: ["konsultatsiya", ...list].map(key) });
const shot = (id: string, title: string) => ({ id, title, before: DENTA_PHOTO(`${id}-oldin`), after: DENTA_PHOTO(`${id}-keyin`) });
/** Doctors, works and reviews of the real clinic; shown on the template's own page and never copied to an owner's site. */
export const DENTA_PEOPLE: SitePeople = {
  doctors: [
    doctor("maftuna", "Maftuna Daniyarovna", "Ortodont", ["breket"]), doctor("saida", "Saida", "Ortodont", ["breket"]), doctor("dmitriy", "Dmitriy", "Stomatolog-jarroh", ["implant", "olish"]),
    doctor("abror", "Abror", "Stomatolog", ["plomba", "kanal", "gigiyena", "oqartirish", "vinir", "koronka"]), doctor("laziz", "Laziz", "Stomatolog, bolalar stomatologi", ["plomba", "kanal", "gigiyena", "bolalar"]),
  ],
  cases: [shot("breket", "Breket bilan davolash"), shot("rang", "Tish rangini yangilash"), shot("plomba", "Kariyesni davolash")],
  reviews: [
    { id: "r1", name: "Risolat Boboyeva", text: "Shu klinikada tishlarimni davolatim, aql tishlarimni oldirdim va breket qoydirdim. Hammasi juda zor. Klinika atmosferasi va vrachlari juda e'tiborli va shirinso'z.", date: "Oktabr 2025" },
    { id: "r2", name: "Zafar Soipov", text: "Biz ancha qidirib yaxshi mutaxassislarni ahiri Dentaga murojaat qildik juda a'lo darajada meni va oyila a'zolarimni tishlarini davolashdi.", date: "Noyabr 2025" },
    { id: "r3", name: "Diyorbek n", text: "Service judayam ham sifatli, Laziz aka gap bo'lishi mumkin emas, narxlani ham zo'r qilib berishdi.", date: "Iyun 2025" },
    { id: "r4", name: "SANJAR OLIMOV", text: "Konsultatsiya bepul ekan qulay sharoitlarga ega jarohhlari yaxshi xushmomila.", date: "Oktabr 2025" },
    { id: "r5", name: "Олег Фролов", text: "Отличный врач хирург Дмитрий, удали 2 зуба за 15 минут, никакой боли, все на высшем профессиональном уровне!!!", date: "Iyul 2026" },
    { id: "r6", name: "Diyor Burkhanov", text: "Нужно было переделать пломбу, которую ранее неудачно поставили в другой клинике. Специалист Аброр отлично справился с задачей и всё исправил.", date: "Sentabr 2026" },
    { id: "r7", name: "khesea", text: "Отдельно понравилось, что заранее озвучили стоимость и никаких неожиданных доплат не было.", date: "Iyun 2026" },
    { id: "r8", name: "Uma Hal", text: "Большое спасибо стоматологу Саиде! Замечательный специалист с очень лёгкой рукой и внимательным отношением к пациентам, особенно детям.", date: "Mart 2026" },
  ],
};
export type DentaFacts = { rating: string; marks: string; said: string; followers: string; metro: string; map: string; photo: string; mark: string; whatsapp: string; rooms: [src: string, alt: string][]; perks: [string, string][]; faq: [string, string][]; numbers: [string, string][] };
export const DENTA_FACTS: DentaFacts = {
  rating: "5,0", marks: "473", said: "310", followers: "25K", metro: "Minor metrosi ro'parasida, bekat ortida, birinchi qatorda", map: "https://yandex.uz/maps/org/stomatologiya_denta/5867957547/",
  photo: DENTA_PHOTO("bino"), mark: DENTA_PHOTO("logo"), whatsapp: "https://wa.me/998900240420",
  rooms: [[DENTA_PHOTO("xona-1"), "Marmar devorli davolash xonasi, ikkita stomatologik kreslo"], [DENTA_PHOTO("xona-2"), "Deraza yonidagi stomatologik kreslo"], [DENTA_PHOTO("qabulxona"), "Qabulxona"]],
  perks: [["Bolalar xonasi", "Kichkintoylar kutish vaqtida o'ynaydi"], ["Bo'lib to'lash", "Bank orqali rasmiylashtiriladi"], ["Karta va naqd", "Naqdsiz to'lov ham qabul qilinadi"], ["Avtoturargoh", "Mashinada kelish qulay"]],
  faq: [
    ["Birinchi ko'rik pullikmi?", "Yo'q, ko'rik va konsultatsiya bepul. Shifokor holatni ko'radi, davolash rejasi va narxini tushuntiradi."],
    ["Qaysi xizmatni tanlashni bilmasam-chi?", "\"Konsultatsiya\"ni tanlang. Kerakli yo'nalish va shifokorni ko'rikdan keyin aniqlaymiz."],
    ["Yozuvni o'zgartirish yoki bekor qilish mumkinmi?", "Ha. Klinikaga qo'ng'iroq qiling yoki Telegram orqali yozing, administrator vaqtni almashtiradi."],
    ["Bolalarni qabul qilasizmi?", "Ha, bolalar stomatologi va bolalar xonasi bor. Yozilishda \"Bolalar stomatologiyasi\"ni tanlang."],
    ["Bo'lib to'lasa bo'ladimi?", "Ha, bank orqali bo'lib to'lash mavjud. Shartlarini administrator tushuntiradi."],
  ],
  numbers: [["5,0", "Yandex reytingi"], ["473", "bemor bahosi"], ["5", "shifokor"]],
};
