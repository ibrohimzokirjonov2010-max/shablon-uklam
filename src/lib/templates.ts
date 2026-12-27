import { AZIZ_LEAD, AZIZ_PHOTO, AZIZ_TITLE, azizGoods } from "./aziz";
import { DENTA_FACTS, DENTA_LEAD, DENTA_PEOPLE, DENTA_TITLE, dentaGoods } from "./denta";
import { BEZONE, goodsOf, hallPhoto, makeKlub, READY_HALLS } from "./klub/catalog";
import { ALMAZ_ADDRESS, ALMAZ_FACTS, ALMAZ_LEAD, ALMAZ_TITLE, almazGoods, GARNET } from "./almaz";
import { HB_ADDRESS, HB_FACTS, HB_LEAD, HB_PHOTO, HB_RED, HB_TITLE, homeGoods } from "./homebeka";
import { BOX_FACTS, BOX_LEAD, BOX_TITLE, boxGoods, SHOT as BOX_SHOT } from "./applebox";
import { PLUM, SOUL_FACTS, SOUL_LEAD, SOUL_PHOTO, SOUL_TITLE, soulGoods } from "./soul";
import { umarGoods, UMAR_ADDRESS, UMAR_FACTS, UMAR_LEAD, UMAR_NAVY, UMAR_PHOTO } from "./umar";
import { WATCHES_ADDRESS, WATCHES_FACTS, WATCHES_LEAD, WATCHES_TITLE, watchesGoods } from "./watches";
import { FORTIME_BARS, FORTIME_FACTS, FORTIME_LEAD, FORTIME_TITLE, fortimeGoods } from "./fortime";
import { MEDIUM_FACTS, MEDIUM_LEAD, MEDIUM_TITLE, mediumGoods } from "./medium";
import { SADAF_FAQ, SADAF_LEAD, SADAF_PEOPLE, SADAF_TITLE, sadafGoods } from "./sadaf";
import { BURGER_ASK, BURGER_FACTS, BURGER_LEAD, BURGER_PHOTO, burgerGoods } from "./burger";
import { ALIBI_ASK, ALIBI_FACTS, ALIBI_LEAD, alibi3d, alibiGoods, SAMPLE_SHOE } from "./alibi";
import { BEAUTY_FACTS, BEAUTY_LEAD, BEAUTY_PHOTO, BEAUTY_TITLE, beautyGoods, PLAIN_ROOMS, ROOMS } from "./beauty";
import { PABLO_CATS, PABLO_LEAD, PABLO_PHOTO, pabloGoods } from "./pablo";
import { plainRules } from "./checkout";
import { photos, templates } from "./data/seed";
import type { NicheId, Product, Section, SiteStyle } from "./data/types";

/** Ready-made sites, one complete set per template card. Goods and prices are samples the owner replaces. */

export type TemplateInfo = { name?: string; about?: string; phone?: string; social?: string; address?: string; logo?: string };
export type TemplatePack = { id: string; niche: NicheId; sections: Section[]; style: SiteStyle; products: Product[] };

type Good = [name: string, category: string, price: number, image: string, description: string, sizes?: string[]];
type Card = [title: string, text: string, icon: string];
type Spec = {
  niche: NicheId;
  name: string;
  logo: string;
  look: Partial<SiteStyle> & Pick<SiteStyle, "primary" | "heroColor">;
  dark?: boolean;
  /** Footer colour; the design's navy when empty. */
  foot?: string;
  menu: string;
  cart: boolean;
  hero: { eyebrow: string; title: string; text: string; button: string; image: string; second?: string; position?: string };
  categories?: [string, string][];
  goods: { title: string; text: string; card: "rich" | "service"; columns: number; action: string; list: Good[] };
  features: { title: string; text: string; list: Card[] };
  about: { title: string; text: string; image: string; button: string };
  gallery?: { title: string; text: string; images: string[] };
  faq: [string, string][];
  contact: { button: string; title: string; text: string; hours: string };
  footer: string;
  social: string;
  /** Contacts of the real business, shown only on the template's own page: a site made from it never gets them. */
  demo?: { phone: string; address: string; telegram: string; instagram: string; lead?: string; rooms?: string[]; /** What is true only of the real business: a salon's rating and reviews, a shop's promises. */ salon?: string };
};

const art = (name: string) => `/design/art/${name}.svg`;
const food = (name: string) => `/design/food/${name}.jpg`;
const hero = (name: string) => `/design/art/hero-${name}.jpg`;
const SIZES = ["S", "M", "L", "XL"];
const ML = ["30 ml", "50 ml", "100 ml"];

const delivery: Card = ["Yetkazib berish", "Toshkent bo'ylab va viloyatlarga yetkazamiz.", "truck"];
const payment: Card = ["Qulay to'lov", "Naqd yoki karta, buyurtmani olganda.", "card"];
const askPay: [string, string] = ["To'lovning qanday usullari mavjud?", "Naqd yoki karta. Aniq usulni buyurtmada kelishamiz."];
const askDelivery: [string, string] = ["Yetkazib berish qancha vaqt oladi?", "Toshkent bo'ylab odatda 1 kun, viloyatlarga 2–4 kun. Aniq muddatni buyurtma vaqtida aytamiz."];

const wear: Spec = {
  niche: "kiyim", name: "ModaWear", logo: "logo-kiyim", social: "modawear", cart: true, foot: "#1D1D22",
  look: { primary: "#1D1D22", heroColor: "#F0ECED", page: "#FFFFFF", font: "Montserrat", radius: 10 },
  menu: "Bosh sahifa|Katalog|Biz haqimizda|Aloqa",
  hero: { eyebrow: "Yangi mavsum", title: "Zamonaviy kiyimlar to'plami", text: "Ayollar va erkaklar uchun sifatli, qulay va uslubiy kiyimlar.", button: "Katalogni ko'rish", second: "O'lcham tanlash", image: photos.couple },
  categories: [["Ayollar", photos.catWomen], ["Erkaklar", photos.catMen], ["Poyabzal", photos.catShoes], ["Bosh kiyim", photos.catCap], ["Ko'zoynak", photos.sunglasses], ["Sumkalar", photos.catBag]],
  goods: {
    title: "Yangi kolleksiya", text: "Har kuni kiyish uchun tanlangan modellar.", card: "rich", columns: 4, action: "Savatga",
    list: [
      ["Klassik palto", "Ayollar", 890000, photos.blazer, "Issiq jun aralash mato", SIZES],
      ["Bej hudi", "Erkaklar", 390000, photos.hoodie, "Yumshoq paxta, erkin bichim", SIZES],
      ["Oq ko'ylak", "Ayollar", 320000, photos.shirt, "100% paxta, klassik yoqa", SIZES],
      ["Kuzgi kurtka", "Erkaklar", 640000, photos.jacket, "Yengil, shamol o'tkazmaydi", SIZES],
      ["Oq krossovka", "Poyabzal", 450000, photos.sneakers, "Kundalik, yengil taglik", ["38", "39", "40", "41", "42"]],
      ["Charm sumka", "Sumkalar", 520000, photos.bag, "Oltinrang qulf, o'rta hajm"],
      ["To'q ko'k sviter", "Erkaklar", 340000, photos.sweater, "Zich to'qilgan, issiq", SIZES],
      ["Yengil jilet", "Ayollar", 480000, photos.vest, "Kuz va bahor uchun", SIZES],
    ],
  },
  features: { title: "Xarid qilish oson", text: "Tanlashdan yetkazishgacha yordam beramiz.", list: [delivery, ["Kiyib ko'rish", "Olishdan oldin kiyib ko'rishingiz mumkin.", "hanger"], ["Almashtirish", "O'lcham to'g'ri kelmasa, almashtirib beramiz.", "refresh"], payment] },
  about: { title: "{name} — kundalik uslubingiz uchun", text: "Biz kundalik hayotda qulay va chiroyli kiyimlarni tanlab olamiz: mato, bichim va tikuvni o'zimiz tekshiramiz. O'lcham tanlashda yordam kerak bo'lsa, yozing.", image: photos.interior, button: "Biz haqimizda" },
  gallery: { title: "Do'kondan lavhalar", text: "Kolleksiya va muhit", images: [photos.interior, photos.rail, photos.stack, photos.jackets] },
  faq: [["O'lchamni qanday tanlayman?", "Bo'yingiz va vazningizni yozing, mos o'lchamni birga tanlaymiz."], askDelivery, askPay, ["Kiyimni almashtirish mumkinmi?", "Ha, yorlig'i saqlangan bo'lsa, almashtirib beramiz."]],
  contact: { title: "Savolingiz bormi?", text: "O'lcham, rang yoki yetkazish haqida yozing.", button: "Qo'ng'iroq so'rash", hours: "Har kuni, 10:00 – 21:00" },
  footer: "Ayollar va erkaklar uchun zamonaviy kiyimlar.",
};

const scent: Spec = {
  niche: "atir", name: "AromaLux", logo: "logo-atir", social: "aromalux", cart: true, dark: true, foot: "#161412",
  look: { primary: "#B98A3C", heroColor: "#161412", page: "#FCF9F3", font: "Playfair", radius: 6 },
  menu: "Bosh sahifa|Atirlar|Biz haqimizda|Aloqa",
  hero: { eyebrow: "Tanlangan hidlar", title: "Noyob atirlar olami", text: "O'zingizga yarashadigan hidni toping: yengil gullardan to chuqur sharqona ohanglargacha.", button: "Atirlarni ko'rish", second: "Hid tanlashda yordam", image: hero("aromalux") },
  categories: [["Gulli", art("atir-gul")], ["Sharqona", art("atir-oud")], ["Yangi", art("atir-dengiz")], ["Sitrus", art("atir-sitrus")], ["Mushk", art("atir-mushk")], ["Kechki", art("atir-tun")]],
  goods: {
    title: "Mashhur atirlar", text: "Har bir atir uch xil hajmda: 30, 50 va 100 ml.", card: "rich", columns: 4, action: "Savatga",
    list: [
      ["Oltin Oud", "Sharqona", 620000, art("atir-oud"), "Oud, za'faron, amber", ML],
      ["Oq Atirgul", "Gulli", 480000, art("atir-gul"), "Atirgul, pion, oq mushk", ML],
      ["Tungi Sir", "Kechki", 560000, art("atir-tun"), "Vanil, pachuli, qora murch", ML],
      ["Sitrus Bog'i", "Sitrus", 390000, art("atir-sitrus"), "Bergamot, limon, yalpiz", ML],
      ["Yumshoq Mushk", "Mushk", 450000, art("atir-mushk"), "Mushk, paxta, sandal", ML],
      ["Dengiz Shabadasi", "Yangi", 420000, art("atir-dengiz"), "Dengiz tuzi, archa, sitrus", ML],
      ["Issiq Amber", "Sharqona", 590000, art("atir-ambar"), "Amber, dolchin, tonka", ML],
      ["Lavanda", "Gulli", 410000, art("atir-lavanda"), "Lavanda, iris, sadr", ML],
    ],
  },
  features: { title: "Nega biz bilan qulay", text: "Hidni to'g'ri tanlashga yordam beramiz.", list: [["Hid tanlash", "Sizga yoqadigan ohanglarga qarab tavsiya qilamiz.", "spark"], ["Sovg'a qadog'i", "Xohlasangiz, sovg'a uchun chiroyli o'raymiz.", "gift"], delivery, payment] },
  about: { title: "{name} — hid ham uslubning bir qismi", text: "Har bir atir yonida uning ohanglari yozilgan, shuning uchun tanlash oson. Ikkilansangiz, qaysi hidlar yoqishini yozing, biz mosini topamiz.", image: photos.perfume, button: "Hid tanlash" },
  faq: [["Qaysi hajmni olganim ma'qul?", "Birinchi marta sinayotgan bo'lsangiz, 30 ml yetarli. Doimiy hid uchun 50 yoki 100 ml foydaliroq."], askDelivery, askPay, ["Sovg'a uchun o'rab berasizmi?", "Ha, buyurtma izohiga yozib qo'ying."]],
  contact: { title: "Hid tanlashga yordam", text: "Qaysi hidlar yoqishini yozing, mosini topamiz.", button: "Maslahat olish", hours: "Har kuni, 10:00 – 21:00" },
  footer: "Har bir kayfiyat uchun tanlangan atirlar.",
};

const cafe: Spec = {
  niche: "kafe", name: "CoffeeTime", logo: "logo-kafe", social: "coffeetime", cart: true, foot: "#3A2A20",
  look: { primary: "#7A4420", heroColor: "#3A2A20", page: "#FFFBF6", font: "Manrope", radius: 16 },
  menu: "Bosh sahifa|Menyu|Biz haqimizda|Aloqa",
  hero: { eyebrow: "Yangi qovurilgan qahva", title: "Mazali qahva va yoqimli muhit", text: "Do'stlar bilan uchrashuv, ish yoki sokin nonushta uchun joy.", button: "Menyuni ko'rish", second: "Stol band qilish", image: hero("coffeetime") },
  categories: [["Qahva", art("kafe-kapuchino")], ["Muzli", art("kafe-muzli")], ["Choy", art("kafe-choy")], ["Matcha", art("kafe-matcha")], ["Limonad", art("kafe-limonad")], ["Shirinlik", art("kafe-tort")]],
  goods: {
    title: "Menyu", text: "Olib ketish yoki shu yerda ichish uchun buyurtma bering.", card: "rich", columns: 4, action: "Qo'shish",
    list: [
      ["Kapuchino", "Qahva", 28000, art("kafe-kapuchino"), "Espresso va yumshoq sut ko'pigi", ["250 ml", "350 ml"]],
      ["Latte", "Qahva", 30000, art("kafe-latte"), "Ko'proq sut, mayin ta'm", ["250 ml", "350 ml"]],
      ["Espresso", "Qahva", 18000, art("kafe-espresso"), "Quyuq va kuchli", ["40 ml"]],
      ["Muzli latte", "Muzli", 34000, art("kafe-muzli"), "Muz, sut va espresso", ["350 ml"]],
      ["Matcha latte", "Matcha", 36000, art("kafe-matcha"), "Yapon yashil choyi va sut", ["250 ml", "350 ml"]],
      ["Issiq shokolad", "Qahva", 32000, art("kafe-shokolad"), "Marshmellou bilan", ["250 ml"]],
      ["Uy limonadi", "Limonad", 26000, art("kafe-limonad"), "Limon, yalpiz va muz", ["400 ml"]],
      ["Olchali tort", "Shirinlik", 38000, art("kafe-tort"), "Bir bo'lak, yumshoq krem", ["1 bo'lak"]],
    ],
  },
  features: { title: "Bizda qulay", text: "Kelib o'tiring yoki uydan buyurtma bering.", list: [["Yangi qahva", "Har bir finjon buyurtmadan keyin tayyorlanadi.", "coffee"], ["Olib ketish", "Oldindan buyurtma bering, kutmasdan oling.", "bag"], ["Yetkazib berish", "Yaqin manzillarga yetkazamiz.", "truck"], payment] },
  about: { title: "{name} — shoshilmaydigan joy", text: "Ertalab qahva, tushlikda suhbat, kechqurun shirinlik. Muhit sokin, stolni oldindan band qilsa ham bo'ladi.", image: "/photos/coffee.jpg", button: "Stol band qilish" },
  faq: [["Stolni oldindan band qilsa bo'ladimi?", "Ha, telefon qiling yoki pastdagi shaklni to'ldiring."], ["Yetkazib berish bormi?", "Ha, yaqin manzillarga. Narxi masofaga qarab aytiladi."], askPay, ["Shakarsiz yoki o'simlik sutida bo'ladimi?", "Buyurtma izohiga yozing, imkon bo'lsa shunday tayyorlaymiz."]],
  contact: { title: "Stol band qilish", text: "Kun, vaqt va necha kishi kelishini yozing.", button: "Band qilish", hours: "Har kuni, 08:00 – 23:00" },
  footer: "Yangi qahva, shirinlik va yoqimli muhit.",
};

const clinic: Spec = {
  niche: "klinika", name: "MedCare", logo: "logo-klinika", social: "medcare", cart: false, foot: "#0B2E4A",
  look: { primary: "#0B6FB8", heroColor: "#E3F0F8", page: "#FFFFFF", font: "Inter", radius: 14 },
  menu: "Bosh sahifa|Xizmatlar|Biz haqimizda|Aloqa",
  hero: { eyebrow: "Qabulga onlayn yozilish", title: "Salomatligingiz bizning ustuvorligimiz", text: "Kerakli mutaxassisni tanlang va o'zingizga qulay vaqtga yoziling.", button: "Qabulga yozilish", second: "Xizmatlar", image: hero("medcare"), position: "center top" },
  goods: {
    title: "Xizmatlar", text: "Narxlar boshlang'ich, aniq summani qabulda aytamiz.", card: "service", columns: 3, action: "Yozilish",
    list: [
      ["Terapevt qabuli", "Qabul", 150000, art("klinika-terapevt"), "Umumiy ko'rik va davolash rejasi"],
      ["Kardiolog", "Qabul", 200000, art("klinika-kardiolog"), "Yurak ko'rigi va EKG tahlili"],
      ["Laboratoriya", "Tahlil", 60000, art("klinika-tahlil"), "Qon va siydik tahlillari"],
      ["UZI", "Diagnostika", 120000, art("klinika-uzi"), "Ichki a'zolarni tekshirish"],
      ["Pediatr", "Qabul", 150000, art("klinika-pediatr"), "Bolalar ko'rigi va maslahat"],
      ["Ko'z shifokori", "Qabul", 130000, art("klinika-koz"), "Ko'rish o'tkirligini tekshirish"],
    ],
  },
  features: { title: "Qabul qanday o'tadi", text: "Navbatsiz va tushunarli.", list: [["Vaqt tanlaysiz", "Onlayn yoki telefon orqali yozilasiz.", "clock"], ["Eslatma olasiz", "Qabul oldidan qo'ng'iroq qilamiz.", "phone"], ["Ko'rikdan o'tasiz", "Shifokor natijani sodda tilda tushuntiradi.", "health"], ["Reja olasiz", "Davolash rejasi va narxi oldindan aytiladi.", "shield"]] },
  about: { title: "{name} — e'tiborli tibbiy yordam", text: "Har bir bemorga yetarli vaqt ajratamiz, tashxis va davolash rejasini tushunarli qilib aytamiz. Keyingi ko'rik vaqtini ham birga belgilaymiz.", image: "/photos/doctor.jpg", button: "Qabulga yozilish" },
  faq: [["Qabulga qanday yozilaman?", "Pastdagi shaklni to'ldiring yoki telefon qiling. Vaqtni tasdiqlab beramiz."], ["O'zim bilan nima olib kelaman?", "Pasport va avvalgi tahlil natijalari bo'lsa, o'shalarni."], ["Yozilgan vaqtni o'zgartirsa bo'ladimi?", "Ha, oldindan xabar bering, boshqa vaqt topamiz."], ["To'lov qanday qilinadi?", "Karta yoki naqd pul bilan, klinikaning o'zida."]],
  contact: { title: "Qabulga yozilish", text: "Ism va telefon qoldiring, vaqtni kelishamiz.", button: "Yozilish", hours: "Dush–Shan, 08:00 – 18:00" },
  footer: "Ko'rik, tahlil va davolash bir joyda.",
};

const beauty: Spec = {
  niche: "salon", name: "BeautyLab", logo: "logo-salon", social: "beautylab", cart: false, foot: "#3A1E26",
  look: { primary: "#A8485F", heroColor: "#F2E1D7", page: "#FFFAF8", font: "Playfair", radius: 18, buttonStyle: "pill" },
  menu: "Bosh sahifa|Xizmatlar|Biz haqimizda|Aloqa",
  hero: { eyebrow: "Onlayn yozilish ochiq", title: "Go'zalligingiz bizning ilhomimiz", text: "Soch, yuz va tirnoq parvarishi. Usta va vaqtni o'zingiz tanlaysiz.", button: "Yozilish", second: "Xizmatlar", image: photos.spa, position: "center 10%" },
  goods: {
    title: "Xizmatlar va narxlar", text: "Narx soch uzunligi va ish hajmiga qarab aniqlanadi.", card: "service", columns: 3, action: "Yozilish",
    list: [
      ["Soch turmagi", "Soch", 120000, art("salon-soch"), "Kesish, yuvish va quritish"],
      ["Soch bo'yash", "Soch", 350000, art("salon-rang"), "Bir rangli yoki balayaj"],
      ["Yuz parvarishi", "Yuz", 220000, art("salon-yuz"), "Tozalash, niqob va massaj"],
      ["Manikyur", "Tirnoq", 130000, art("salon-tirnoq"), "Gel-lak qoplama bilan"],
      ["Makiyaj", "Yuz", 280000, art("salon-makiyaj"), "Kunduzgi yoki kechki"],
      ["SPA muolaja", "Tana", 300000, art("salon-spa"), "Dam olish uchun 60 daqiqa"],
    ],
  },
  features: { title: "Kelishingiz oldidan", text: "Hammasi tinch va qulay bo'lishi uchun.", list: [["Qulay vaqt", "Navbat kutmaysiz, vaqtingizga kelasiz.", "clock"], ["Toza asboblar", "Asboblar har mijozdan keyin tozalanadi.", "shield"], ["Maslahat", "Usta yuz va soch turingizga mosini aytadi.", "spark"], ["Sovg'a kartasi", "Yaqinlaringizga sovg'a qilishingiz mumkin.", "gift"]] },
  about: { title: "{name} — o'zingizga ajratilgan vaqt", text: "Biz shoshilmaymiz: avval nima istashingizni so'raymiz, keyin ishni boshlaymiz. Natija sizga tabiiy yarashishi muhim.", image: "/photos/spa.jpg", button: "Yozilish" },
  faq: [["Oldindan yozilish shartmi?", "Yozilgan ma'qul, shunda kutib qolmaysiz."], ["Vaqtni o'zgartirsam bo'ladimi?", "Ha, bir kun oldin xabar bersangiz yetarli."], askPay, ["Qaysi usta qabul qiladi?", "Yozilayotganda ustani tanlaysiz yoki biz tavsiya qilamiz."]],
  contact: { title: "Yozilish", text: "Xizmat, kun va vaqtni yozing, tasdiqlab beramiz.", button: "Yozilish", hours: "Har kuni, 09:00 – 20:00" },
  footer: "Soch, yuz va tirnoq parvarishi.",
};

const SPECS: Record<string, Spec> = {
  modawear: wear,
  aromalux: scent,
  coffeetime: cafe,
  medcare: clinic,
  beautylab: beauty,
  burgerhouse: {
    ...cafe, name: "Burger House", logo: "logo-burger", social: "burgerhouse", dark: true, foot: "#1B1A19",
    look: { primary: "#D7261E", heroColor: "#1B1A19", page: "#FFFAF3", font: "Montserrat", radius: 14 },
    hero: { eyebrow: "Fast Food • Burger • Pizza", title: "Eng mazali burgerlar!", text: "Premium ingredientlar, katta porsiyalar va tez yetkazib berish.", button: "Buyurtma berish", second: "Menyu", image: hero("burgerhouse") },
    categories: [["Burgerlar", food("c-burger")], ["Pitsalar", food("c-pizza")], ["Lavash va sendvich", food("c-lavash")], ["Hot-dog", food("c-hotdog")], ["Fri va garnirlar", food("c-fri")], ["Ichimliklar", food("c-cola")], ["Desertlar", food("c-desert")]],
    goods: { ...cafe.goods, list: [
      ["Cheese Burger", "Burgerlar", 95000, food("cheese-burger"), "Mol go'shti kotleti, cheddar pishlog'i, salat bargi, pomidor, piyoz va maxsus sous"],
      ["Double Burger", "Burgerlar", 135000, food("double-burger"), "Ikki kotlet, ikki qavat pishloq va maxsus sous"],
      ["Chicken Burger", "Burgerlar", 89000, food("chicken-burger"), "Qarsildoq tovuq filesi, salat va sous"],
      ["Big Burger", "Burgerlar", 149000, food("big-burger"), "Katta kotlet, bekon, pishloq va yangi sabzavotlar"],
      ["Pepperoni Pizza", "Pitsalar", 145000, food("pepperoni"), "Pepperoni, motsarella va pomidor sousi", ["30 sm", "40 sm"]],
      ["Margarita Pizza", "Pitsalar", 129000, food("margarita"), "Motsarella, pomidor va rayhon", ["30 sm", "40 sm"]],
      ["Lavash Classic", "Lavash va sendvich", 75000, food("lavash"), "Mol go'shti, yangi sabzavotlar va sous"],
      ["Hot-dog Original", "Hot-dog", 49000, food("hotdog"), "Sosiska, xantal va ketchup"],
      ["Fri (Katta porsiya)", "Fri va garnirlar", 45000, food("fri"), "Qarsildoq kartoshka fri, tuz va sous bilan", ["Kichik", "O'rta", "Katta"]],
      ["Chicken Nuggets (6 dona)", "Fri va garnirlar", 72000, food("nuggets"), "6 dona tovuq nuggets va sous"],
      ["Coca-Cola 0.5 l", "Ichimliklar", 15000, food("cola"), "Muzdek, muz bilan"],
      ["Milkshake (Shokolad)", "Ichimliklar", 35000, food("milkshake"), "Shokoladli sut kokteyli"],
      ["Shokoladli tort", "Desertlar", 39000, food("c-desert"), "Bir bo'lak, qulupnay bilan"],
    ] },
    features: { title: "Nega bizdan", text: "Issiq holda yetib borishi muhim.", list: [["Yangi pishiriladi", "Burger buyurtmadan keyin tayyorlanadi.", "spark"], ["Tez yetkazish", "Yaqin manzillarga darhol yo'lga chiqamiz.", "truck"], ["Olib ketish", "Oldindan buyurtma bering, kutmasdan oling.", "bag"], payment] },
    about: { title: "{name} — issiq burger, yangi non", text: "Kotletni o'zimiz tayyorlaymiz. Achchiq, piyozsiz yoki qo'shimcha pishloq bilan bo'lsinmi — izohga yozing.", image: "/photos/burger.jpg", button: "Buyurtma berish" },
    faq: [["Yetkazib berish bormi?", "Ha, yaqin manzillarga. Narxi va vaqti buyurtmada aytiladi."], askPay, ["Tarkibini o'zgartirsa bo'ladimi?", "Ha, izohga yozing: piyozsiz, achchiq yoki qo'shimcha pishloq."], ["Olib ketsam bo'ladimi?", "Ha, oldindan buyurtma bersangiz, kutmaysiz."]],
    contact: { title: "Telefon orqali buyurtma", text: "Raqam qoldiring, o'zimiz qo'ng'iroq qilamiz.", button: "Qo'ng'iroq so'rash", hours: "Har kuni, 10:00 – 23:00" },
    footer: "Burgerlar, fri va ichimliklar.",
  },
  gentleman: {
    ...wear, name: "GentleMan", social: "gentleman", foot: "#16273B",
    look: { primary: "#24405F", heroColor: "#E9EDF6", page: "#FFFFFF", font: "Manrope", radius: 8 },
    hero: { eyebrow: "Erkaklar uchun", title: "Erkaklar uchun stil va sifat", text: "Ish, uchrashuv va dam olish kunlari uchun kiyimlar.", button: "Kolleksiyani ko'rish", second: "O'lcham tanlash", image: hero("gentleman"), position: "center top" },
    categories: [["Ko'ylaklar", photos.office], ["Kurtkalar", photos.catMen], ["Poyabzal", photos.catShoes], ["Bosh kiyim", photos.catCap], ["Ko'zoynak", photos.sunglasses], ["Kamarlar", "/design/prod/kamar.jpg"]],
    goods: { ...wear.goods, title: "Erkaklar kolleksiyasi", list: [
      ["Ofis ko'ylagi", "Ko'ylaklar", 340000, photos.office, "Havorang, dazmoli oson", SIZES],
      ["Oq ko'ylak", "Ko'ylaklar", 320000, photos.shirt, "Klassik yoqa, 100% paxta", SIZES],
      ["Kuzgi kurtka", "Kurtkalar", 640000, photos.jacket, "Yengil, shamol o'tkazmaydi", SIZES],
      ["Qora polo", "Ko'ylaklar", 240000, photos.polo, "Nafas oladigan mato", SIZES],
      ["To'q ko'k sviter", "Ko'ylaklar", 340000, photos.sweater, "Zich to'qilgan, issiq", SIZES],
      ["Zamokli hudi", "Kurtkalar", 420000, photos.hoodieZip, "Ichi yumshoq", SIZES],
      ["Oq krossovka", "Poyabzal", 450000, photos.sneakers, "Kundalik, yengil taglik", ["40", "41", "42", "43", "44"]],
      ["Jilet", "Kurtkalar", 480000, photos.vest, "Kuz va bahor uchun", SIZES],
    ] },
    about: { ...wear.about, title: "{name} — ortiqchasiz uslub", image: photos.mannequin },
    footer: "Erkaklar uchun klassik va kundalik kiyimlar.",
  },
  doriorzu: {
    ...clinic, name: "DoriOrzu", logo: "logo-dori", social: "doriorzu", cart: true, foot: "#0B3A2B",
    look: { primary: "#0F9568", heroColor: "#D9F6EB", page: "#FFFFFF", font: "Manrope", radius: 14 },
    menu: "Bosh sahifa|Mahsulotlar|Biz haqimizda|Aloqa",
    hero: { eyebrow: "Onlayn dorixona", title: "Sog'lig'ingiz uchun ishonchli dorilar", text: "Vitaminlar, parvarish vositalari va uy uchun kerakli buyumlar.", button: "Mahsulotlarni ko'rish", second: "Dori so'rash", image: hero("doriorzu") },
    goods: { title: "Ko'p so'raladiganlar", text: "Dori qabul qilishdan oldin shifokor bilan maslahatlashing.", card: "rich", columns: 4, action: "Savatga", list: [
      ["Vitamin C", "Vitaminlar", 45000, art("dori-vitamin"), "60 tabletka"],
      ["Kalsiy D3", "Vitaminlar", 68000, art("dori-kalsiy"), "90 tabletka"],
      ["Temir kompleksi", "Vitaminlar", 72000, art("dori-temir"), "60 kapsula"],
      ["O'simlik siropi", "Sirop", 38000, art("dori-sirop"), "Tomoq uchun, 150 ml"],
      ["Issiq ichimlik", "Shamollash", 29000, art("dori-shamollash"), "10 paket"],
      ["Tibbiy niqob", "Uy uchun", 25000, art("dori-niqob"), "50 dona"],
      ["Plastir to'plami", "Uy uchun", 12000, art("dori-plastir"), "20 dona"],
      ["Raqamli termometr", "Uy uchun", 49000, art("dori-termometr"), "Tez va aniq o'lchaydi"],
    ] },
    features: { title: "Qulay dorixona", text: "Navbatda turmasdan buyurtma bering.", list: [["Borligini so'rash", "Dori nomini yozing, borligini aytamiz.", "phone"], ["Saqlash sharoiti", "Mahsulotlar talabga mos saqlanadi.", "shield"], delivery, payment] },
    about: { title: "{name} — yaqin dorixonangiz", text: "Kerakli dorini qidirib yurmang: nomini yoki retsept rasmini yuboring, borligini va narxini aytamiz.", image: hero("doriorzu"), button: "Dori so'rash" },
    faq: [["Retsept kerakmi?", "Retsept bilan beriladigan dorilar uchun ha."], askDelivery, askPay, ["Kerakli dorini topolmadim", "Nomini yozing, borligini tekshirib javob beramiz."]],
    contact: { title: "Dori so'rash", text: "Dori nomi va telefoningizni yozing.", button: "So'rash", hours: "Har kuni, 08:00 – 23:00" },
    footer: "Vitaminlar, dorilar va parvarish vositalari.",
  },
  eliteparfum: {
    ...scent, name: "EliteParfum", social: "eliteparfum", foot: "#231913",
    look: { primary: "#9C6B2F", heroColor: "#231913", page: "#FBF7F1", font: "Montserrat", radius: 4 },
    hero: { ...scent.hero, eyebrow: "Elita kolleksiya", title: "Elita atirlar kolleksiyasi", text: "Chuqur, uzoq saqlanadigan va o'ziga xos hidlar.", image: hero("eliteparfum") },
    goods: { ...scent.goods, title: "Kolleksiya", list: [0, 6, 2, 4, 7, 1, 5, 3].map((index) => scent.goods.list[index]) },
    about: { ...scent.about, title: "{name} — kam uchraydigan hidlar" },
  },
  azizparfums: {
    ...scent, name: "Aziz Parfums", social: "atir_dokoni", foot: "#06251E",
    look: { primary: "#0B3A2F", heroColor: "#06251E", page: "#FFFFFF", font: "Playfair", radius: 8, design: "atir-c6" },
    hero: { ...scent.hero, eyebrow: "Atir do'koni", title: AZIZ_TITLE, text: AZIZ_LEAD, image: AZIZ_PHOTO(1388) },
    contact: { ...scent.contact, hours: "Har kuni, 09:00 – 22:00" },
  },
  pablo: {
    ...cafe, name: "Pablo", social: "pablo", foot: "#FFFFFF", demo: { phone: "+998 33 009 44 44", address: "Istiqbol mahallasi, Olmazor tumani, Toshkent", telegram: "", instagram: "" },
    look: { primary: "#FF9F1C", heroColor: "#FFF2E0", page: "#FFFFFF", font: "Montserrat", radius: 20, design: "fastfood-c6", checkout: { ...plainRules, pickup: true, hours: [["10:00", "02:00"], ["10:00", "02:00"], ["10:00", "02:00"]] } },
    hero: { ...cafe.hero, eyebrow: "Fast food", title: "BBQ, klab sendvich, shaurma va fast food", text: PABLO_LEAD, button: "Buyurtma berish", second: "Menyu", image: PABLO_PHOTO("e00101a2") },
    categories: Object.entries(PABLO_CATS),
    contact: { ...cafe.contact, hours: "Har kuni, 10:00 – 02:00" },
    footer: "BBQ qanotlar, sendvich, shaurma va ichimliklar.",
  },
  denta: {
    ...clinic, name: "Denta", logo: "logo-tish", social: "denta", foot: "#0F2E2F",
    demo: { phone: "+998 90 024 04 20", address: "Toshkent, Qiyot dahasi, 51", telegram: "", instagram: "denta_stomatologiya", lead: "Denta stomatologiya klinikasi, Minor metrosi ro'parasida. Shifokor va bo'sh vaqtni o'zingiz tanlang, konsultatsiya bepul.", salon: JSON.stringify(DENTA_FACTS) },
    look: { primary: "#0F2E2F", heroColor: "#0E1716", page: "#EAF0EF", font: "Manrope", radius: 22, buttonStyle: "pill", design: "stomatologiya-c6", booking: { on: true, ahead: 20, step: 30, seats: 1, auto: false, set: false, week: [] } },
    hero: { eyebrow: "Stomatologiya", title: DENTA_TITLE, text: DENTA_LEAD, button: "Qabulga yozilish", second: "Xizmatlar", image: "/denta/hero.webp", position: "60% 30%" },
    contact: { ...clinic.contact, hours: "Har kuni, 10:00 – 20:00" },
    footer: "Davolash, tish oqartirish, breket va implant.",
  },
  sadaf: {
    ...clinic, name: "Sadaf Dental", logo: "logo-sadaf", social: "sadaf_dental", foot: "#FFB5BF",
    demo: { phone: "+998 90 123 45 67", address: "Toshkent shahri, Namuna ko'chasi, 1-uy", telegram: "", instagram: "" },
    look: { primary: "#C9184A", heroColor: "#FFB5BF", page: "#FFFFFF", font: "Manrope", radius: 28, buttonStyle: "pill", design: "stomatologiya-c7", booking: { on: true, ahead: 14, step: 60, seats: 1, auto: false, set: false, week: [] } },
    hero: { eyebrow: "Stomatologiya", title: SADAF_TITLE, text: SADAF_LEAD, button: "Qabulga yozilish", second: "Xizmatlar", image: "/sadaf/xarita.svg", position: "center" },
    faq: SADAF_FAQ,
    contact: { ...clinic.contact, hours: "Dush–Shan 09:00 – 18:00, Yak yopiq" },
    footer: "Ko'rik, davolash, implant va breket.",
  },
  burger505: {
    ...cafe, name: "505 Burger", social: "burger", foot: "#FFFFFF",
    demo: { phone: "+998 99 849 44 24", address: "Toshkent, Katta Xirmontepa ko'chasi", telegram: "burger505_25kv", instagram: "", salon: JSON.stringify(BURGER_FACTS) },
    look: { primary: "#E3261F", heroColor: "#2A0907", page: "#FFFFFF", font: "Montserrat", radius: 18, buttonStyle: "pill", design: "fastfood-c7", checkout: { ...plainRules, pickup: true, pay: ["naqd", "karta"], hours: [["11:00", "00:00"], ["11:00", "00:00"], ["11:00", "00:00"]] } },
    hero: { ...cafe.hero, eyebrow: "Burgerlar", title: BURGER_ASK, text: BURGER_LEAD, button: "Buyurtma berish", second: "Menyu", image: BURGER_PHOTO("double-cheese") },
    categories: [["Burgerlar", BURGER_PHOTO("burger-classic")], ["Hot doglar", BURGER_PHOTO("hotlet-mix")], ["Gazaklar", BURGER_PHOTO("fri")], ["Ichimliklar", BURGER_PHOTO("cola")], ["Souslar", BURGER_PHOTO("ketchup")]],
    contact: { ...cafe.contact, hours: "Har kuni, 11:00 – 24:00" },
    footer: "Burger, hot-dog, lavash, gazak va ichimliklar.",
  },
  beautystudio: {
    ...beauty, name: "Beauty Studio 24", social: "salon", foot: "#1D2A24",
    demo: { phone: "+998 93 868 44 00", address: "Toshkent, Shayxontohur tumani, Labzak dahasi, 15", telegram: "Beautystudio24", instagram: "beautystudio24.uz", lead: "Soch, vizaj, tirnoq va qosh: hammasi Labzakdagi bitta salonda.", rooms: Object.keys(ROOMS), salon: JSON.stringify(BEAUTY_FACTS) },
    look: { primary: "#33463D", heroColor: "#1D2A24", page: "#EADED4", font: "Playfair", radius: 24, buttonStyle: "pill", design: "salon-c6" },
    hero: { ...beauty.hero, eyebrow: "Go'zallik saloni", title: BEAUTY_TITLE, text: BEAUTY_LEAD, image: BEAUTY_PHOTO("zal"), position: "50% 60%" },
    gallery: { title: "Salonga kiring", text: "", images: PLAIN_ROOMS },
    contact: { ...beauty.contact, hours: "Har kuni, 10:00 – 19:00" },
    footer: "Soch, vizaj, tirnoq va qosh.",
  },
  sartaroshumar: {
    ...beauty, name: "Sartarosh Umar", logo: "logo-sartarosh", social: "sartarosh_umar", foot: UMAR_NAVY, dark: true,
    demo: { phone: "+998 88 940 68 68", address: UMAR_ADDRESS, telegram: "sartarosh_umar", instagram: "sartarosh_umar", lead: UMAR_LEAD, salon: JSON.stringify(UMAR_FACTS) },
    look: { primary: UMAR_NAVY, heroColor: UMAR_NAVY, page: "#FFFFFF", font: "Inter", radius: 28, buttonStyle: "pill", design: "sartarosh-c1" },
    hero: { ...beauty.hero, eyebrow: "Sartaroshxona", title: "Sartarosh Umar", text: UMAR_LEAD, button: "Navbatga yozilish", image: UMAR_PHOTO("usta"), position: "30% 22%" },
    contact: { ...beauty.contact, hours: "Har kuni, 08:00 – 21:00" },
    footer: "Erkaklar sartaroshxonasi.",
  },
  alibi: {
    ...wear, name: "Qadam Sport", social: "krossovka", foot: "#111113",
    demo: { phone: "+998 90 123 45 67", address: "Chilonzor, 9-kvartal", telegram: "", instagram: "", salon: JSON.stringify(ALIBI_FACTS) },
    look: { primary: "#111113", heroColor: "#EAEAEC", page: "#EAEAEC", font: "Inter", radius: 14, buttonStyle: "pill", design: "krossovka-c6" },
    hero: { ...wear.hero, eyebrow: "Krossovkalar", title: ALIBI_ASK, text: ALIBI_LEAD, image: SAMPLE_SHOE.poster },
    contact: { ...wear.contact, hours: "Har kuni, 10:00 – 20:30" },
    footer: "Erkaklar va ayollar krossovkalari.",
  },
  medium: {
    ...wear, name: "MEDIUM", logo: "logo-medium", social: "Mediium_uz", foot: "#0F1830",
    demo: { phone: "+998 94 448 71 81", address: "Toshkent, Chilonzor, Qatortol ko'chasi, 11A (Atlas MediaPark)", telegram: "Mediium_uz", instagram: "medium_uz", salon: JSON.stringify(MEDIUM_FACTS) },
    look: { primary: "#0F1830", heroColor: "#E4E8EC", page: "#E4E8EC", font: "Inter", radius: 18, buttonStyle: "pill", design: "kiyim-c6" },
    hero: { ...wear.hero, eyebrow: "Erkaklar kiyimi", title: MEDIUM_TITLE, text: MEDIUM_LEAD, image: "/medium/look/ko-k-ustiga-ko-k-foto.webp" },
    contact: { ...wear.contact, hours: "Har kuni, 09:00 – 23:00" },
    footer: "Erkaklar kiyimi va oyoq kiyimi.",
  },
  applebox: {
    ...wear, name: "Apple Box", logo: "logo-applebox", social: "AppleboxSergeli", foot: "#17171C",
    demo: { phone: "+998 95 309 07 07", address: "Toshkent, Sergeli 8A, MaxWay yonida", telegram: "AppleboxSergeli", instagram: "applebox.uz", salon: JSON.stringify(BOX_FACTS) },
    look: { primary: "#F4AF3E", heroColor: "#F4AF3E", page: "#FFFFFF", font: "Inter", radius: 22, buttonStyle: "pill", design: "elektronika-c1" },
    hero: { ...wear.hero, eyebrow: "Gadjetlar do'koni", title: BOX_TITLE, text: BOX_LEAD, button: "Katalogni ochish", image: BOX_SHOT("powerbank-165") },
    contact: { ...wear.contact, hours: "" },
    footer: "Gadjetlar va aksessuarlar.",
  },
  bezone: {
    ...wear, niche: "klub", name: "BeZone Gaming", logo: "logo-bezone", social: "bezoneGaming_esports", foot: "#07060C", dark: true, cart: false, menu: "Asosiy|Narxlar|O'yinlar|Bron",
    demo: { phone: "+998 95 515 05 00", address: "Toshkent, Buyuk Ipak Yo'li massivi, 1", telegram: "bezoneGaming_esports", instagram: "bezone.gaming" },
    look: { primary: "#FF6A14", heroColor: "#07060C", page: "#07060C", font: "Inter", radius: 25, buttonStyle: "pill", design: "klub-c1" },
    hero: { ...wear.hero, eyebrow: "Kompyuter klubi", title: "Joyingizni oldindan band qiling", text: "Zaldan kompyuterni tanlang, vaqtini belgilang va kelib o'ynang.", button: "Joy band qilish", image: "/klub/zal-1.webp" },
    contact: { ...wear.contact, title: "Joy band qilish", text: "", button: "Joy band qilish", hours: "Har kuni 24 soat" },
    footer: "Kompyuter klubi.",
  },
  almazsilver: {
    ...wear, name: "Almaz Silver", logo: "logo-almazsilver", social: "almaz.silver", foot: "#2C020B", dark: true,
    demo: { phone: "+998 77 444 44 13", address: ALMAZ_ADDRESS, telegram: "", instagram: "almaz.silver", salon: JSON.stringify(ALMAZ_FACTS) },
    look: { primary: GARNET, heroColor: "#4A0413", page: "#4A0413", font: "Inter", radius: 28, buttonStyle: "pill", design: "taqinchoq-c1" },
    hero: { ...wear.hero, eyebrow: "Kumush taqinchoqlar", title: ALMAZ_TITLE, text: ALMAZ_LEAD, button: "Katalogni ko'rish", image: "/almaz/hero-d.webp" },
    contact: { ...wear.contact, hours: "" },
    footer: "Kumush taqinchoqlar do'koni.",
  },
  homebeka: {
    ...wear, name: "Home Beka", logo: "logo-homebeka", social: "home_beka", foot: HB_RED,
    demo: { phone: "+998 94 607 83 00", address: HB_ADDRESS, telegram: "home_beka", instagram: "homebeka", salon: JSON.stringify(HB_FACTS) },
    look: { primary: HB_RED, heroColor: HB_RED, page: "#FFFFFF", font: "Inter", radius: 24, buttonStyle: "pill", design: "uy-c1" },
    hero: { ...wear.hero, eyebrow: "Uy-ro'zg'or buyumlari", title: HB_TITLE, text: HB_LEAD, button: "Katalogni ko'rish", image: HB_PHOTO("qozon") },
    contact: { ...wear.contact, hours: HB_FACTS.hours },
    footer: "Uy-ro'zg'or buyumlari do'koni.",
  },
  soulwatch: {
    ...wear, name: "Soul Watch", logo: "logo-soulwatch", social: "soul_watch", foot: "#432A3E",
    demo: { phone: "", address: "", telegram: "soul_watch", instagram: "soul___watch", salon: JSON.stringify(SOUL_FACTS) },
    look: { primary: PLUM, heroColor: PLUM, page: "#F6F3F5", font: "Inter", radius: 28, buttonStyle: "pill", design: "soat-c8" },
    hero: { ...wear.hero, eyebrow: "Qo'l soatlari", title: SOUL_TITLE, text: SOUL_LEAD, button: "Soatlarni ko'rish", image: SOUL_PHOTO("hero", true) },
    contact: { ...wear.contact, hours: "" },
    footer: "Ayollar, erkaklar va juftlik uchun qo'l soatlari.",
  },
  watchesuzb: {
    ...wear, name: "Watches UZB", logo: "logo-watchesuzb", social: "Watches_uzb_admin", foot: "#140C08",
    demo: { phone: "+998 99 878 68 01", address: WATCHES_ADDRESS, telegram: "Watches_uzb_admin", instagram: "watches___uzb", salon: JSON.stringify(WATCHES_FACTS) },
    look: { primary: "#4A2413", heroColor: "#140C08", page: "#FFFFFF", font: "Playfair", radius: 6, buttonStyle: "pill", design: "soat-c7" },
    hero: { ...wear.hero, eyebrow: "Qo'l soatlari", title: WATCHES_TITLE, text: WATCHES_LEAD, button: "Soatlarni ko'rish", image: "/watches/hero.webp" },
    contact: { ...wear.contact, hours: "" },
    footer: "Erkaklar va ayollar uchun qo'l soatlari.",
  },
  fortime: {
    ...wear, name: "Fortime", logo: "logo-fortime", social: "fortimeadmiin", foot: "#1B392D",
    demo: { phone: "", address: "", telegram: "fortimeadmiin", instagram: "fortime.women", salon: JSON.stringify(FORTIME_FACTS) },
    look: { primary: "#1B392D", heroColor: "#1B392D", page: "#FFFFFF", font: "Inter", radius: 0, design: "soat-c6" },
    hero: { ...wear.hero, eyebrow: "Qo'l soatlari", title: FORTIME_TITLE, text: FORTIME_LEAD, button: "Soatlarni ko'rish", image: FORTIME_BARS[0][1] },
    contact: { ...wear.contact, hours: "" },
    footer: "Qo'l soatlari do'koni.",
  },
  umumiy: {
    ...clinic, niche: "boshqa", name: "Yangi sayt", logo: "logo-umumiy", social: "biznes", foot: "#0B1D3F",
    look: { primary: "#0060FF", heroColor: "#DCE8FF", page: "#FFFFFF", font: "Inter", radius: 12 },
    hero: { eyebrow: "Xush kelibsiz", title: "Biznesingiz uchun tayyor sayt", text: "Bu yerga o'z taklifingizni qisqa va aniq yozing.", button: "Bog'lanish", second: "Xizmatlar", image: "/design/boshqa.jpg" },
    goods: { title: "Nimalar taklif qilamiz", text: "Namunalarni o'z mahsulot yoki xizmatingizga almashtiring.", card: "service", columns: 2, action: "So'rash", list: [
      ["Birinchi taklif", "Asosiy", 0, art("umumiy-1"), "Qisqa tavsif yozing"],
      ["Ikkinchi taklif", "Asosiy", 0, art("umumiy-2"), "Qisqa tavsif yozing"],
      ["Uchinchi taklif", "Asosiy", 0, art("umumiy-3"), "Qisqa tavsif yozing"],
      ["To'rtinchi taklif", "Asosiy", 0, art("umumiy-4"), "Qisqa tavsif yozing"],
    ] },
    features: { title: "Biz bilan qulay", text: "Afzalliklaringizni yozing.", list: [["Tez javob", "Xabaringizga ish vaqtida javob beramiz.", "phone"], ["Aniq narx", "Narxni oldindan aytamiz.", "shield"], delivery, payment] },
    about: { title: "{name} haqida", text: "Bu yerga biznesingiz haqida ikki-uch gap yozing.", image: "/design/boshqa.jpg", button: "Bog'lanish" },
    faq: [["Qanday buyurtma beraman?", "Pastdagi shaklni to'ldiring yoki telefon qiling."], askPay, askDelivery],
    contact: { title: "Biz bilan bog'laning", text: "Savolingizni yozing, javob beramiz.", button: "Qo'ng'iroq so'rash", hours: "Har kuni, 09:00 – 18:00" },
    footer: "Biznesingiz haqida bir gap.",
  },
};

const BASE: SiteStyle = {
  primary: "#0060FF", secondary: "#0F172A", background: "#F8FAFC", text: "#0F172A", paletteId: "shablon", font: "Inter", headingSize: 52, bodySize: 16, radius: 12,
  buttonStyle: "solid", density: "normal", heroLayout: "art", heroOverlay: 40, heroHeight: "mid", heroAlign: "left", heroBg: "color", heroColor: "#0B1220", heroAnim: "fade",
};

export const isTemplate = (id?: string | null): id is string => Boolean(id && Object.hasOwn(SPECS, id));

/** The main template of each kind of business. */
export const templateOf = (niche?: NicheId | null) => templates.find((item) => item.nicheId === niche)?.id ?? "umumiy";

export const templateColor = (id: string) => SPECS[id]?.look.primary ?? "#0060FF";

export function buildTemplate(id: string, given?: TemplateInfo): TemplatePack {
  const spec = SPECS[id] ?? SPECS.umumiy;
  const demo = given ? undefined : spec.demo;
  const info: TemplateInfo = given ?? { phone: demo?.phone, address: demo?.address };
  const name = info.name?.trim() || spec.name;
  const phone = info.phone?.trim() || "+998 90 123 45 67";
  const address = info.address?.trim() || "Toshkent shahri";
  const handle = (info.social?.trim() || spec.social).replace(/^https?:\/\/[^/]+\//, "").replace(/^@/, "");
  const about = info.about?.trim();
  const telegram = demo ? demo.telegram : handle, instagram = demo ? demo.instagram : handle;
  const list = spec.goods.list;
  const products: Product[] = id === "azizparfums" ? azizGoods() : id === "pablo" ? pabloGoods() : id === "burger505" ? burgerGoods(!given) : id === "denta" ? dentaGoods(!given) : id === "sadaf" ? sadafGoods(!given) : id === "beautystudio" ? beautyGoods(!given) : id === "sartaroshumar" ? umarGoods() : id === "medium" ? mediumGoods() : id === "watchesuzb" ? watchesGoods() : id === "soulwatch" ? soulGoods(!given) : id === "fortime" ? fortimeGoods(!given) : id === "almazsilver" ? almazGoods() : id === "homebeka" ? homeGoods() : id === "applebox" ? boxGoods() : id === "bezone" ? goodsOf(given ? makeKlub({ name, phone: "", address: "", hours: "", games: [], more: [], goods: READY_HALLS }).zones : BEZONE.zones, hallPhoto) : id === "alibi" ? (given ? alibi3d("") : [...alibiGoods(), ...alibi3d("Qadam")]) : list.map(([title, category, price, image, description, sizes], index) => ({
    id: `${id}-${index + 1}`, name: title, sku: `${spec.niche.slice(0, 2).toUpperCase()}-${String(index + 1).padStart(3, "0")}`, category, price, stock: 10, active: true, image, description, sizes: sizes ?? [], colors: [],
  }));
  const section = (type: Section["type"], label: string, data: Section["data"]): Section => ({ id: type, type, label, hidden: false, data });
  const pages = ["/", "/katalog", "/biz-haqimizda", "/aloqa"];
  const sections: (Section | null)[] = [
    section("header", "Sarlavha (menyu)", { logoText: name, logoImage: info.logo || (id === "pablo" && !given ? PABLO_PHOTO("logo") : id === "burger505" && !given ? BURGER_PHOTO("logo") : art(spec.logo)), logoSize: 120, items: spec.menu, button: spec.hero.button, buttonLink: "/aloqa", showPhone: true, showCart: spec.cart, showLang: true, phone, theme: spec.dark ? "dark" : "light" }),
    section("hero", "Asosiy qism (Hero)", { eyebrow: spec.hero.eyebrow, title: spec.hero.title, text: about || demo?.lead || spec.hero.text, button: spec.hero.button, buttonLink: "/katalog", button2: spec.hero.second ?? "", image: spec.hero.image, imagePosition: spec.hero.position ?? "center", imageName: "hero.jpg", imageRight: true }),
    spec.categories ? section("categories", "Kategoriyalar", { title: "Kategoriyalar", items: JSON.stringify(spec.categories.map(([title, image]) => ({ title, image }))) }) : null,
    section("products", spec.goods.card === "service" ? "Xizmatlar" : "Mahsulotlar", { title: spec.goods.title, text: spec.goods.text, source: "all", category: list[0][1], count: list.length, sort: "new", showCatalog: list.length > 6, showPrice: true, columns: spec.goods.columns, cardStyle: spec.goods.card, action: spec.goods.action }),
    section("features", "Afzalliklar", { title: spec.features.title, text: spec.features.text, columns: 4, iconStyle: "circle", items: JSON.stringify(spec.features.list.map(([title, text, icon]) => ({ title, text, icon }))) }),
    section("about", "Biz haqimizda", { eyebrow: "Biz haqimizda", title: spec.about.title.replace("{name}", name), text: spec.about.text, image: spec.about.image, imageName: "biz-haqimizda.jpg", showStats: false, button: spec.about.button, link: "/aloqa", imageSide: "right" }),
    spec.gallery ? section("gallery", "Galereya", { title: spec.gallery.title, text: spec.gallery.text, layout: "grid", columns: 4, gap: 36, lightbox: true, images: demo?.rooms ?? spec.gallery.images }) : null,
    section("faq", "Savol-javob", { title: "Ko'p so'raladigan savollar", text: "", open: 0, items: JSON.stringify(spec.faq.map(([q, a]) => ({ q, a }))) }),
    section("contact", "Aloqa", { phone, telegram: telegram && `@${telegram}`, instagram: instagram && `@${instagram}`, address, ...(demo?.salon ? { salon: demo.salon } : {}), hours: spec.contact.hours, formName: true, formPhone: true, formNote: true, destination: "Telegram bot", title: spec.contact.title, text: spec.contact.text, button: spec.contact.button }),
    section("footer", "Pastki qism (Footer)", {
      showLogo: true, logoText: "", text: spec.footer, copyright: `© 2026 ${name}. Barcha huquqlar himoyalangan.`, telegram: Boolean(telegram), instagram: Boolean(instagram), facebook: false, youtube: false, color: spec.foot ?? "",
      socials: JSON.stringify([{ id: "telegram", label: "Telegram", url: `https://t.me/${telegram}`, on: Boolean(telegram) }, { id: "instagram", label: "Instagram", url: `https://instagram.com/${instagram}`, on: Boolean(instagram) }]),
      payments: "naqd|karta",
      columns: JSON.stringify([
        { title: "Sahifalar", links: spec.menu.split("|").map((label, index) => ({ label, href: pages[index] ?? "/" })) },
        { title: "Mijozlarga", links: [{ label: "Savol-javob", href: "/faq" }, { label: "To'lov usullari", href: "/tolov-usullari" }, { label: spec.contact.button, href: "/aloqa" }] },
        { title: "Aloqa", links: [{ label: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` }, { label: address, href: "/manzil" }] },
      ]),
    }),
  ];
  return { id, niche: spec.niche, sections: sections.filter((item): item is Section => Boolean(item)), style: { ...BASE, ...spec.look, ...(id === "bezone" && !given ? { klub: BEZONE } : {}), ...(!given && id === "denta" ? { people: DENTA_PEOPLE } : !given && id === "sadaf" ? { people: SADAF_PEOPLE } : {}), ...(spec.niche === "salon" ? { booking: { on: true, ahead: id === "sartaroshumar" ? 14 : 30, step: 30, seats: 1, auto: id === "sartaroshumar", set: false, week: [] } } : {}) }, products };
}
