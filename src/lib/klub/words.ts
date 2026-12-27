import type { Klub, Zone } from "./catalog";
import type { Open } from "./pricing";

/** What an owner's site says instead of BeZone's own words: only what his catalogue really holds. */
const pad = (hour: number) => `${String(Math.floor(hour) % 24).padStart(2, "0")}:${hour % 1 ? "30" : "00"}`;
const span = (open: Open) => `${pad(open.from)}–${pad(open.to)}`;
const has = (cat: Klub, kind: Zone["kind"]) => cat.zones.some((one) => one.kind === kind);
type Lang = "uz" | "ru";

export function ownerWords(cat: Klub, title: string) {
  const many = cat.branches.length > 1, open = cat.open, cheaper = cat.zones.some((one) => one.night || one.day || Object.values(one.packs).some(Boolean)), bar = cat.more.includes("cup"), pc = has(cat, "pc");
  const uz = {
    h1: title || "Joyingizni oldindan band qiling",
    lead: `${pc ? "Zaldan o‘zingizga yoqqan kompyuterni tanlang, vaqtini belgilang va kelib o‘ynang." : "Joyni tanlang, vaqtini belgilang va kelib o‘ynang."} ${many ? `${cat.branches.length} ta filial, ` : ""}${open ? `${many ? "h" : "H"}ar kuni ${span(open)} ochiq` : `${many ? "k" : "K"}echa-yu kunduz ochiq`}.`,
    brT: many ? `${cat.branches.length} ta filial` : "Manzilimiz", br24: open ? `Har kuni ${span(open)}` : "Har kuni 24 soat ochiq", brbook: many ? "Shu filialda band qilish" : "Joy band qilish",
    openN: (name: string, count: number) => (many ? `${name} ${count} ta` : `${count} ta kompyuter`),
    per1: ["Narxlar bir kishi uchun.", has(cat, "ps") && has(cat, "kino") ? "Konsol va kinozal narxi butun konsol yoki xona uchun." : has(cat, "ps") ? "Konsol narxi butun konsol uchun." : has(cat, "kino") ? "Kinozal narxi butun xona uchun." : ""].filter(Boolean).join(" "),
    askspec: "", payat: "To‘lov klubning o‘zida. Hozir pul olinmaydi.",
    faq: [
      ["Qanday to‘layman?", "Klubning o‘zida to‘laysiz. Joy band qilayotganda pul olinmaydi."],
      ["Bronni bekor qilish mumkinmi?", "Ha. «Chiptalar» bo‘limida «Bekor qilish» tugmasini bosing, joy shu zahoti bo‘shaydi."],
      ["Naushnik yoki kompyuter ishlamasa-chi?", "Joyingizdan turmang. Chiptangizdagi «Adminni chaqirish» bo‘limida muammoni tanlang: admin joy raqamingizni ko‘radi va oldingizga keladi."],
      ...(cheaper ? [["Qanday qilib arzonroq o‘ynayman?", "«Narxlar» bo‘limida kelish vaqti va soatni belgilang. Sayt paketlarni o‘zi hisoblab, eng arzon zonani ko‘rsatadi."]] : []),
    ],
    ...(cheaper ? {} : { prP: "Vaqtni belgilang, sayt hamma zallarning narxini hisoblaydi." }),
    ...(bar ? {} : { svcT: "Adminni chaqirish" }),
  };
  const ru = {
    h1: title || "Займите своё место заранее",
    lead: `${pc ? "Выберите компьютер на схеме зала, укажите время и приходите играть." : "Выберите место, укажите время и приходите играть."} ${many ? `Филиалов: ${cat.branches.length}. ` : ""}${open ? `Открыто каждый день, ${span(open)}` : "Открыто круглосуточно"}.`,
    brT: many ? `Наши филиалы: ${cat.branches.length}` : "Наш адрес", br24: open ? `Каждый день, ${span(open)}` : "Открыто каждый день, 24 часа", brbook: many ? "Забронировать в этом филиале" : "Забронировать место",
    openN: (name: string, count: number) => (many ? `${name} ${count}` : `${count} компьютеров`),
    per1: ["Цены за одного человека.", has(cat, "ps") && has(cat, "kino") ? "Консоль и кинозал: за консоль или комнату целиком." : has(cat, "ps") ? "Консоль: за всю консоль." : has(cat, "kino") ? "Кинозал: за всю комнату." : ""].filter(Boolean).join(" "),
    askspec: "", payat: "Оплата в клубе. Сейчас деньги не списываются.",
    faq: [
      ["Как оплатить?", "Оплата в самом клубе. При бронировании деньги не списываются."],
      ["Можно ли отменить бронь?", "Да. В разделе «Билеты» нажмите «Отменить», и место сразу освободится."],
      ["Что делать, если не работает гарнитура или компьютер?", "Не вставайте с места. В билете, в разделе «Позвать админа», выберите проблему: админ увидит номер вашего места и подойдёт."],
      ...(cheaper ? [["Как играть дешевле?", "В разделе «Цены» укажите время прихода и число часов. Сайт сам посчитает пакеты и покажет самую дешёвую зону."]] : []),
    ],
    ...(cheaper ? {} : { prP: "Укажите время, и сайт посчитает цену каждого зала." }),
  };
  return { uz, ru };
}

/** The line under a hall's name on the walk through the club. */
export function hallLine(zone: Zone, lang: Lang) {
  const packs = Object.entries(zone.packs).filter(([, price]) => price).map(([hours]) => hours), ru = lang === "ru";
  if (zone.kind === "ps") return ru ? `Большой экран и консоли: ${zone.seats}. Для футбола и файтингов с друзьями.` : `Katta ekran va ${zone.seats} ta konsol. Do‘stlar bilan futbol va jang o‘yinlari uchun.`;
  if (zone.kind === "kino") return ru ? "Отдельная комната с большим экраном." : "Katta ekranli alohida xona.";
  return ru
    ? [`Мест: ${zone.seats}.`, zone.hz ? `Мониторы ${zone.hz} Гц.` : "", zone.day ? `С ${zone.day.from}:00 до ${zone.day.to}:00 дешевле.` : "", packs.length ? `Есть пакеты на ${packs.join(" и ")} ч${zone.night ? " и ночной пакет" : ""}.` : zone.night ? "Есть ночной пакет." : ""].filter(Boolean).join(" ")
    : [`${zone.seats} ta joy.`, zone.hz ? `Monitorlari ${zone.hz} Hz.` : "", zone.day ? `Soat ${zone.day.from}:00 dan ${zone.day.to}:00 gacha arzonroq.` : "", packs.length ? `${packs.join(" va ")} soatlik paketlar${zone.night ? " hamda tungi paket" : ""} bor.` : zone.night ? "Tungi paket bor." : ""].filter(Boolean).join(" ");
}
