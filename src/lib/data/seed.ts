import type { AdminClient, AppState, Customer, Order, Product, Promo, Section, Ticket } from "./types";

export const photos = {
  rack: "/photos/rack.jpg",
  perfume: "/photos/perfume.jpg",
  coffee: "/photos/coffee.jpg",
  doctor: "/photos/doctor.jpg",
  spa: "/photos/spa.jpg",
  burger: "/photos/burger.jpg",
  woman: "/photos/woman.jpg",
  man: "/photos/man.jpg",
  hoodie: "/photos/hoodie.jpg",
  dress: "/photos/dress.jpg",
  sunglasses: "/photos/sunglasses.jpg",
  bag: "/photos/bag.jpg",
};

export const palettes = [
  { id: "kok", name: "Ko'k biznes", colors: ["#0060FF", "#0F172A", "#F8FAFC", "#FFFFFF"] },
  { id: "bordo", name: "Bordo moda", colors: ["#7A1F3D", "#1A0A10", "#FFF7F8", "#FFFFFF"] },
  { id: "oltin", name: "Qora va oltin", colors: ["#C6A15B", "#111111", "#F7F4EE", "#FFFFFF"] },
  { id: "yashil", name: "Yashil tabiiy", colors: ["#1F7A4D", "#10281C", "#F4FBF7", "#FFFFFF"] },
  { id: "olov", name: "Olovrang fast-food", colors: ["#E85D04", "#1C1008", "#FFF8F3", "#FFFFFF"] },
  { id: "binafsha", name: "Binafsha go'zallik", colors: ["#7C3AED", "#1E1033", "#F8F5FF", "#FFFFFF"] },
];

const sections: Section[] = [
  {
    id: "header",
    type: "header",
    label: "Sarlavha (menyu)",
    hidden: false,
    data: {
      logoText: "ModaUZ",
      logoSize: 120,
      items: "Bosh sahifa|Katalog|Biz haqimizda|Aloqa",
      button: "Buyurtma berish",
      buttonLink: "/buyurtma",
      showPhone: true,
      showCart: true,
      showLang: true,
      phone: "+998 90 123 45 67",
    },
  },
  {
    id: "hero",
    type: "hero",
    label: "Asosiy qism (Hero)",
    hidden: false,
    data: {
      eyebrow: "Yangi kolleksiya",
      title: "Zamonaviy kiyimlar to'plami",
      text: "Ayollar va erkaklar uchun sifatli, zamonaviy va qulay kiyimlar bir joyda.",
      button: "Katalogni ko'rish",
      buttonLink: "/katalog",
      image: photos.woman,
      imageName: "hero-moda.jpg",
      imageRight: true,
    },
  },
  {
    id: "categories",
    type: "categories",
    label: "Kategoriyalar",
    hidden: false,
    data: { title: "Kategoriyalar" },
  },
  {
    id: "products",
    type: "products",
    label: "Yangi mahsulotlar",
    hidden: false,
    data: {
      title: "Yangi kolleksiya",
      text: "Eng so'nggi tushgan modellardan tanlang.",
      source: "category",
      category: "Ko'ylaklar",
      count: 8,
      sort: "new",
      showCatalog: true,
      showPrice: true,
      columns: 4,
    },
  },
  {
    id: "promo",
    type: "promo",
    label: "Aksiyalar",
    hidden: false,
    data: {
      title: "Qishki kolleksiyaga −20%",
      text: "Chegirma 15-yanvargacha amal qiladi.",
      button: "Ko'rish",
      link: "Katalog → Qishki",
      start: "2026-12-01",
      end: "2027-01-15",
      autoHide: true,
    },
  },
  {
    id: "about",
    type: "about",
    label: "Biz haqimizda",
    hidden: false,
    data: {
      eyebrow: "Bizning do'kon",
      title: "ModaUZ — Toshkentdagi onlayn butik",
      text: "2019-yildan beri ayollar va erkaklar kiyimini tanlab, sifatini tekshirib yetkazamiz.",
      showStats: true,
      stat1: "6 yil",
      stat1l: "bozorda",
      stat2: "12 000+",
      stat2l: "mijoz",
      stat3: "24 soat",
      stat3l: "ichida yetkazish",
      button: "Batafsil",
      link: "/biz-haqimizda",
    },
  },
  {
    id: "features",
    type: "features",
    label: "Afzalliklar",
    hidden: false,
    data: {
      title: "Nega biz?",
      text: "Xarid qilish oddiy va ishonchli.",
      columns: 4,
      iconStyle: "circle",
    },
  },
  {
    id: "testimonials",
    type: "testimonials",
    label: "Mijozlar fikri",
    hidden: false,
    data: { title: "Mijozlar nima deydi" },
  },
  {
    id: "gallery",
    type: "gallery",
    label: "Galereya",
    hidden: true,
    data: { title: "Do'kondan lavhalar", layout: "masonry", columns: 4, gap: 24, lightbox: true },
  },
  {
    id: "faq",
    type: "faq",
    label: "Savol-javob",
    hidden: false,
    data: { title: "Ko'p so'raladigan savollar" },
  },
  {
    id: "contact",
    type: "contact",
    label: "Aloqa",
    hidden: false,
    data: {
      phone: "+998 90 123 45 67",
      telegram: "@modauz",
      instagram: "@modauz",
      address: "Chilonzor tumani, 9-kvartal, Makro yonida",
      hours: "Har kuni 09:00–21:00",
      formName: true,
      formPhone: true,
      formNote: true,
      destination: "Telegram bot",
      button: "Qayta qo'ng'iroq",
    },
  },
  {
    id: "footer",
    type: "footer",
    label: "Pastki qism (Footer)",
    hidden: false,
    data: {
      showLogo: true,
      text: "Zamonaviy kiyimlar — Toshkent bo'ylab yetkazib beramiz.",
      copyright: "© 2026 ModaUZ. Barcha huquqlar himoyalangan.",
      telegram: true,
      instagram: true,
      facebook: false,
      youtube: false,
    },
  },
];

export const products: Product[] = [
  { id: "p1", name: "Qora kechki ko'ylak", sku: "MD-1042", category: "Ko'ylaklar", price: 350000, salePrice: 297500, stock: 12, active: true, image: photos.dress, description: "Yumshoq mato, klassik siluet. Kechki va ofis uchun.", sizes: ["S", "M", "L"], colors: ["Qora"] },
  { id: "p2", name: "Hoodie Classic", sku: "MD-2201", category: "Ko'ylaklar", price: 280000, stock: 0, active: false, image: photos.hoodie, description: "Paxta, kundalik kiyim.", sizes: ["M", "L", "XL"], colors: ["Qora", "Kulrang"] },
  { id: "p3", name: "Bej palto", sku: "MD-3310", category: "Kostyumlar", price: 890000, stock: 4, active: true, image: photos.woman, description: "Kuz-qish kolleksiyasi, jun aralash.", sizes: ["S", "M"], colors: ["Bej"] },
  { id: "p4", name: "Quyosh ko'zoynagi", sku: "MD-4418", category: "Aksessuar", price: 180000, stock: 20, active: true, image: photos.sunglasses, description: "UV himoya, yengil ramka.", sizes: ["Bitta o'lcham"], colors: ["Qora"] },
  { id: "p5", name: "Charm sumka", sku: "MD-5502", category: "Sumkalar", price: 420000, stock: 7, active: true, image: photos.bag, description: "Kundalik charm sumka.", sizes: ["Bitta o'lcham"], colors: ["Jigarrang"] },
  { id: "p6", name: "Oq futbolka", sku: "MD-1188", category: "Ko'ylaklar", price: 120000, stock: 30, active: true, image: photos.man, description: "Paxta 100%.", sizes: ["S", "M", "L", "XL"], colors: ["Oq"] },
];

export const orders: Order[] = [
  { id: "o1", number: "10456", customer: "Ahmadov Sarvar", phone: "+998 90 123 45 67", items: [{ name: "Hoodie Classic", qty: 1, price: 490000, image: photos.hoodie, meta: "Qora, L" }, { name: "Krossovka Premium", qty: 1, price: 290000, image: photos.bag, meta: "Oq, 42" }], total: 780000, payment: "click", status: "yangi", time: "Bugun, 14:25", address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 15-uy" },
  { id: "o2", number: "10455", customer: "Ergasheva Madina", phone: "+998 93 555 12 34", items: [{ name: "Ko'ylak", qty: 1, price: 350000, image: photos.dress, meta: "M" }], total: 350000, payment: "naqd", status: "yangi", time: "Bugun, 13:47", address: "Yunusobod" },
  { id: "o3", number: "10454", customer: "Karimov Ulug'bek", phone: "+998 90 987 65 43", items: [{ name: "To'plam", qty: 3, price: 430000, image: photos.man, meta: "3 ta" }], total: 1290000, payment: "payme", status: "jarayonda", time: "Bugun, 12:30", address: "Mirzo Ulug'bek" },
  { id: "o4", number: "10453", customer: "Ismoilova Sevara", phone: "+998 91 234 56 78", items: [{ name: "Sumka", qty: 1, price: 560000, image: photos.bag, meta: "1 ta" }], total: 560000, payment: "click", status: "yolda", time: "Bugun, 11:10", address: "Shayxontohur" },
  { id: "o5", number: "10452", customer: "To'xtayev Aziz", phone: "+998 90 765 43 21", items: [{ name: "Palto", qty: 2, price: 390000, image: photos.woman, meta: "2 ta" }], total: 780000, payment: "naqd", status: "yakunlangan", time: "Kecha, 20:14", address: "Sergeli" },
  { id: "o6", number: "10451", customer: "Yusupov Botir", phone: "+998 97 111 22 33", items: [{ name: "Futbolka", qty: 1, price: 350000, image: photos.man, meta: "L" }], total: 350000, payment: "click", status: "yakunlangan", time: "Kecha, 18:02", address: "Chilonzor" },
  { id: "o7", number: "10450", customer: "Sodiqova Nilufar", phone: "+998 93 444 55 66", items: [{ name: "To'plam", qty: 4, price: 440000, image: photos.dress, meta: "4 ta" }], total: 1760000, payment: "payme", status: "bekor", time: "Kecha, 16:40", address: "Yakkasaroy" },
  { id: "o8", number: "10449", customer: "Abdullayev Jamshid", phone: "+998 90 321 65 43", items: [{ name: "Ko'zoynak", qty: 1, price: 390000, image: photos.sunglasses, meta: "1 ta" }], total: 390000, payment: "naqd", status: "yakunlangan", time: "Kecha, 15:11", address: "Uchtepa" },
];

export const customers: Customer[] = [
  { id: "c1", name: "Aziza Rahimova", phone: "+998 90 123 45 67", orders: 5, spent: 2400000, lastOrder: "Bugun", tags: ["VIP", "Doimiy"], note: "Qora rang yoqadi, L o'lcham." },
  { id: "c2", name: "Jasur Aliyev", phone: "+998 93 200 11 22", orders: 2, spent: 560000, lastOrder: "Bugun", tags: ["Yangi"], note: "" },
  { id: "c3", name: "Madina Ismoilova", phone: "+998 97 700 33 10", orders: 8, spent: 4100000, lastOrder: "Kecha", tags: ["Doimiy"], note: "Yetkazish kechqurun qulay." },
  { id: "c4", name: "Sardor Usmonov", phone: "+998 91 555 18 18", orders: 1, spent: 240000, lastOrder: "Kecha", tags: ["Yangi"], note: "" },
  { id: "c5", name: "Nilufar Qodirova", phone: "+998 94 111 22 33", orders: 6, spent: 1980000, lastOrder: "12 dek", tags: ["VIP"], note: "" },
];

export const promos: Promo[] = [
  { id: "pr1", code: "QISH20", type: "foiz", value: 20, used: 34, limit: 100, from: "01.12.2026", to: "15.01.2027", active: true, minOrder: 200000, newOnly: false },
  { id: "pr2", code: "START10", type: "foiz", value: 10, used: 12, limit: 50, from: "01.11.2026", to: "31.12.2026", active: true, minOrder: 100000, newOnly: true },
  { id: "pr3", code: "YETKAZ", type: "yetkazish", value: 0, used: 8, limit: 40, from: "01.12.2026", to: "31.12.2026", active: false, minOrder: 300000, newOnly: false },
];

export const adminClients: AdminClient[] = [
  { id: "a1", name: "ModaUZ", url: "modauz.uz", owner: "Azizbek Rahmonov", phone: "+998 91 123 45 67", niche: "Kiyim", plan: "biznes", status: "faol", mrr: 720000, sites: 1, activity: "2 soat oldin", trialEnds: "—" },
  { id: "a2", name: "ParfumStore", url: "parfumstore.uz", owner: "Dilnoza Qodirova", phone: "+998 90 765 43 21", niche: "Atir", plan: "start", status: "sinov", mrr: 0, sites: 1, activity: "3 soat oldin", trialEnds: "18.12.2026" },
  { id: "a3", name: "CoffeeHub", url: "coffeehub.uz", owner: "Javohir Aliyev", phone: "+998 93 404 11 22", niche: "Kafe", plan: "biznes", status: "faol", mrr: 720000, sites: 1, activity: "5 soat oldin", trialEnds: "—" },
  { id: "a4", name: "EvroDent Clinic", url: "evrodent.uz", owner: "Dr. Shahobiddin", phone: "+998 93 330 22 11", niche: "Klinika", plan: "biznes", status: "faol", mrr: 720000, sites: 1, activity: "12 soat oldin", trialEnds: "—" },
  { id: "a5", name: "BeautySalon", url: "beautysalon.uz", owner: "Sevara Karimova", phone: "+998 94 770 33 70", niche: "Salon", plan: "start", status: "sinov", mrr: 0, sites: 1, activity: "1 kun oldin", trialEnds: "22.12.2026" },
  { id: "a6", name: "TechMarket", url: "techmarket.uz", owner: "Sardor Usmonov", phone: "+998 97 777 44 55", niche: "Elektronika", plan: "biznes", status: "muddati", mrr: 720000, sites: 2, activity: "3 kun oldin", trialEnds: "05.12.2026" },
  { id: "a7", name: "FitZone", url: "fitzone.uz", owner: "Rasul Karimov", phone: "+998 90 222 66 11", niche: "Sport", plan: "start", status: "tolamagan", mrr: 0, sites: 1, activity: "4 kun oldin", trialEnds: "—" },
  { id: "a8", name: "HomeDecor", url: "homedecor.uz", owner: "Madina Ismoilova", phone: "+998 93 888 11 00", niche: "Uy jihozlari", plan: "biznes", status: "blok", mrr: 720000, sites: 1, activity: "6 kun oldin", trialEnds: "—" },
];

export const tickets: Ticket[] = [
  { id: "SUP-7842", client: "ModaUZ", subject: "To'lov o'tmayapti", channel: "telegram", priority: "yuqori", status: "yangi", time: "12 daq", sla: "0:42" },
  { id: "SUP-7840", client: "CoffeeHub", subject: "Domen ulanmayapti", channel: "chat", priority: "orta", status: "jarayonda", time: "1 soat", sla: "3:10" },
  { id: "SUP-7831", client: "EvroDent Clinic", subject: "Shablonni almashtirish", channel: "call", priority: "past", status: "kutilmoqda", time: "Kecha", sla: "—" },
  { id: "SUP-7820", client: "BeautySalon", subject: "Chek kerak", channel: "telegram", priority: "past", status: "yopilgan", time: "2 kun", sla: "—" },
];

export const faqs = [
  { q: "Yetkazib berish qancha vaqt oladi?", a: "Toshkent ichida odatda 24 soat, viloyatlarga 2–4 kun." },
  { q: "Mahsulotni qaytarish mumkinmi?", a: "Ha, 14 kun ichida yorlig'i saqlangan holda qaytarishingiz mumkin." },
  { q: "Qanday to'lov turlari bor?", a: "Click, Payme, Uzum va naqd pul." },
  { q: "O'lchamlari to'g'ri kelmasa-chi?", a: "Almashtiramiz yoki pulni qaytaramiz." },
  { q: "Do'konga borib ko'rsa bo'ladimi?", a: "Ha, Chilonzor 9-kvartalda showroom ishlaydi." },
];

export const features = [
  { icon: "truck", title: "Bepul yetkazish", text: "Butun O'zbekiston bo'ylab" },
  { icon: "badge", title: "Sifat kafolati", text: "Original mahsulotlar" },
  { icon: "card", title: "Qulay to'lov", text: "Click, Payme, Uzum" },
  { icon: "headset", title: "Mijozlar bilan aloqa", text: "Har doim yordamdamiz" },
];

export const templates = [
  { id: "modawear", name: "ModaWear", niche: "Kiyim" as const, nicheId: "kiyim" as const, image: photos.woman, title: "Zamonaviy kiyimlar to'plami", text: "Ayollar va erkaklar uchun sifatli kiyimlar", tone: "light" },
  { id: "aromalux", name: "AromaLux", niche: "Atir" as const, nicheId: "atir" as const, image: photos.perfume, title: "Noyob atirlar olami", text: "Dunyo brendlaridan original atirlar", tone: "dark" },
  { id: "coffeetime", name: "CoffeeTime", niche: "Kafe" as const, nicheId: "kafe" as const, image: photos.coffee, title: "Mazali qahva va yoqimli muhit", text: "Har kuni yangi kavd qilingan", tone: "light" },
  { id: "medcare", name: "MedCare", niche: "Klinika" as const, nicheId: "klinika" as const, image: photos.doctor, title: "Sizning salomatligingiz — bizning ustuvorligimiz", text: "Tajribali shifokorlar va zamonaviy tibbiy xizmat", tone: "light" },
  { id: "beautylab", name: "BeautyLab", niche: "Salon" as const, nicheId: "salon" as const, image: photos.spa, title: "Go'zalligingiz bizning ilhomimiz", text: "Soch, teri, yuz parvarishi", tone: "light" },
  { id: "burgerhouse", name: "BurgerHouse", niche: "Kafe / Fast-food" as const, nicheId: "kafe" as const, image: photos.burger, title: "Mazali burgerlar va tez yetkazib berish", text: "Issiq taomlar 30 daqiqada", tone: "dark" },
  { id: "gentleman", name: "GentleMan", niche: "Kiyim" as const, nicheId: "kiyim" as const, image: photos.man, title: "Erkaklar uchun stil va sifat", text: "Klassik va zamonaviy kiyimlar", tone: "dark" },
  { id: "doriorzu", name: "DoriOrzu", niche: "Klinika" as const, nicheId: "klinika" as const, image: photos.doctor, title: "Sog'lig'ingiz uchun ishonchli dorilar", text: "Keng assortiment va qulay narxlar", tone: "light" },
  { id: "eliteparfum", name: "EliteParfum", niche: "Atir" as const, nicheId: "atir" as const, image: photos.perfume, title: "Elita atirlar kolleksiyasi", text: "Original brendlar va noyob hidlar", tone: "dark" },
];

export const niches = [
  { id: "kiyim" as const, title: "Kiyim do'koni", text: "Onlayn va oflayn savdo uchun sayt", icon: "shirt" },
  { id: "atir" as const, title: "Atir do'koni", text: "Parfyumeriya va kosmetika uchun zamonaviy sayt", icon: "spark" },
  { id: "kafe" as const, title: "Kafe / Fast-food", text: "Menyu, buyurtma va yetkazib berish", icon: "coffee" },
  { id: "klinika" as const, title: "Klinika / Shifokor", text: "Xizmatlar, shifokorlar va qabul yozuvi", icon: "plus" },
  { id: "salon" as const, title: "Go'zallik saloni", text: "Go'zallik xizmatlari va onlayn yozuv", icon: "scissors" },
  { id: "boshqa" as const, title: "Boshqa", text: "Boshqa sohalar uchun universal shablonlar", icon: "grid" },
];

export const voiceSteps = [
  { id: "name", title: "Biznes nomi", done: "ModaUZ" },
  { id: "sell", title: "Nima sotasiz", done: "Ayollar va erkaklar kiyimi" },
  { id: "phone", title: "Telefon", done: "+998 90 123 45 67" },
  { id: "address", title: "Manzil" },
  { id: "hours", title: "Ish vaqti" },
  { id: "logo", title: "Logo" },
  { id: "color", title: "Rang" },
  { id: "delivery", title: "Yetkazish" },
  { id: "pay", title: "To'lov" },
  { id: "products", title: "Mahsulotlar", skipped: true },
];

export function createSeed(): AppState {
  return {
    account: {
      name: "Ibrohim Hasanov",
      phone: "+998 90 123 45 67",
      email: "ibrohim@modauz.uz",
      plan: "biznes",
      language: "uz",
    },
    onboarding: {
      step: 1,
      niche: "atir",
      name: "AromaLux",
      about: "Original atirlar va parfyumeriya",
      phone: "+998 90 123 45 67",
      social: "@aromalux",
      address: "Toshkent, Yunusobod",
      template: "zamonaviy",
      color: "kok",
    },
    auth: { mode: "register", phone: "", codeSent: false, code: "" },
    sites: [
      { id: "moda", name: "ModaUZ", slug: "moda-uz", status: "published", niche: "kiyim", template: "ModaWear" },
      { id: "aroma", name: "AromaLux", slug: "aromalux", status: "published", niche: "atir", template: "AromaLux" },
      { id: "coffee", name: "CoffeeBox", slug: "coffeebox", status: "published", niche: "kafe", template: "CoffeeTime" },
      { id: "med", name: "MedLife Klinika", slug: "medlife", status: "draft", niche: "klinika", template: "MedCare" },
      { id: "beauty", name: "BeautyLab", slug: "beautylab", status: "published", niche: "salon", template: "BeautyLab" },
    ],
    activeSiteId: "moda",
    sections,
    style: {
      primary: "#0060FF",
      secondary: "#0F172A",
      background: "#F8FAFC",
      text: "#0F172A",
      paletteId: "kok",
      font: "Inter",
      headingSize: 48,
      bodySize: 16,
      radius: 12,
      buttonStyle: "solid",
      density: "normal",
      heroLayout: "right",
    },
    selectedSectionId: "hero",
    products,
    orders,
    customers,
    promos,
    published: true,
    slug: "moda-uz",
    slugAvailable: true,
    domain: "modauz.uz",
    domainStatus: "pending",
    support: null,
    toasts: [],
  };
}
