import type { Product } from "./data/types";

/** Fortime: the watch shop the "Fortime" design was taken from. Pictures are in public/fortime. */
const SHOT = (name: string) => `/fortime/p/${name}.webp`;
export const FORTIME_TITLE = "Oldin tekshiring, keyin to‘lang";
export const FORTIME_LEAD = "Soatni ko‘rasiz, ushlab ko‘rasiz, ishonch hosil qilasiz. To‘lov shundan keyin. O‘zbekiston bo‘ylab yetkazib beramiz.";
export const FORTIME_CASE = SHOT("royal-schmied-keys");
export const FORTIME_ABOUT = [SHOT("seronis-charm-qora"), SHOT("seronis-kvadrat-moviy")];
/** What stands on the first screen: the model and the picture of it. */
export const FORTIME_BARS: [slug: string, image: string][] = [["seronis-kvadrat", SHOT("seronis-kvadrat-yashil")], ["ibso-oval", SHOT("ibso-qora")], ["casio-a168", SHOT("casio-a168-1")]];
export const FORTIME_PRAYER = [SHOT("al-fajr-duo-charm"), SHOT("al-fajr-kvadrat-kumush")];

export const ASK_FIRST = "Borligini so‘rang", FEW = "Soni cheklangan";
const RATE = 12000;
// model | brand | name | category | straps | price ($ = in dollars) | post in the channel, newest first | s = ask first, c = few left | colours: name/hex/pictures | pictures of the whole set | text | facts
const LIST = `
ibso-oval|IBSO|Oval, charm tasma|Klassik|Charm|400000|4173||Qora/15181b/ibso-qora,ibso-qora-3,ibso-qora-2 ~ Yashil/4a5138/ibso-yashil ~ Oq/e9e4d8/ibso-oq ~ Ko‘k/2b456e/ibso-kok||Yupqa oval korpus va ikki strelka. Ko‘ylak yengi ostiga ham bemalol sig‘adigan sokin klassika.|Mexanizmi=Yaponiya ~ Oynasi=Mineral, tiniq ~ Korpusi=Kumush rang, oval ~ Tasmasi=Eko charm ~ Siferblati=Ikki strelka, chiziqli indekslar
casio-a168|Casio|A168 Vintage|Raqamli|Metall|320000|4158||Kumush/b9bcb8/casio-a168-1,casio-a168-2,casio-a168-3,casio-a168-4||1995-yildan beri deyarli o‘zgarmagan retro. Yengil, aniq va har qanday kiyimga tushadi.|Mexanizmi=Kvarts, elektron ~ Displeyi=Raqamli LCD ~ Yoritgichi=Illuminator ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati, avtomatik kalendar ~ Tasmasi=Zanglamaydigan po‘lat ~ Batareyasi=Taxminan 7 yilgacha ~ Vazni=50 gramm ~ Suvga chidamliligi=Kundalik sachrashlar uchun, suzish uchun emas
seronis-shashka|Seronis|Shashka siferblat|Klassik|Kauchuk|500000|4154||Ko‘k/27376b/seronis-katak-kok ~ Yashil/41583a/seronis-katak-yashil ~ Qora/17191c/seronis-katak-qora ~ Kulrang/7b7a73/seronis-katak-kulrang||Sakkizqirra korpus va yorug‘likda jonlanadigan katakli siferblat. Sport va klassikaning o‘rtasida.|Mexanizmi=Yaponiya ~ Oynasi=Qirilishga chidamli ~ Korpusi=Zanglamaydigan metall ~ Qulfi=Babochka (ikki tomonga ochiladi) ~ Kafolati=1 yil ~ To‘plamda=Original quti va hujjatlar
seronis-charm|Seronis|Sakkizqirra, charm tasma|Klassik|Charm|500000|4146||Qora/17191c/seronis-charm-qora ~ Kulrang/6d675a/seronis-charm-kulrang ~ Yashil/24482f/seronis-charm-yashil ~ Oq/ece4db/seronis-charm-oq ~ Ko‘k/23406a/seronis-charm-kok||Yupqa sakkizqirra korpus, toza siferblat va timsoh naqshli charm. Kostyumga ham, kundalikka ham.|Mexanizmi=Yaponiya ~ Oynasi=Qirilishga chidamli ~ Korpusi=Zanglamaydigan metall ~ Tasmasi=Tabiiy ko‘rinishdagi charm ~ Qulfi=Babochka (ikki tomonga ochiladi) ~ Kafolati=1 yil ~ To‘plamda=Original quti va hujjatlar
casio-aq240|Casio|AQ-240|Raqamli|Metall|220000|4123||Qora/2b2e31/casio-aq240-qora,casio-aq240-qora-2 ~ Oq/efe9d6/casio-aq240-oq,casio-aq240-oq-2||Strelka ham, raqam ham bitta siferblatda. Ixcham, kumush rang va juda retro.|Displeyi=Strelkali va raqamli ~ Ko‘rsatkichlari=Kun va sana ~ Korpusi=Kumush rangli metall ~ Tasmasi=Zanglamaydigan po‘lat
al-fajr-duo|Al Fajr|Duo, strelkali va raqamli|Namoz vaqti|Metall,Charm|299000|4093||Qora, metall/39444c/al-fajr-duo-qora ~ Qora, charm/2a211d/al-fajr-duo-charm ~ Oq, metall/d9e6ea/al-fajr-duo-oq ~ Oq, charm/b9d6dd/al-fajr-duo-charm-oq|al-fajr-quti|Oddiy klassik soatdek ko‘rinadi, ichida esa namoz vaqtlari, azon va qibla bor.|Namoz vaqtlari=Turli shaharlar uchun ~ Azon=Eslatma bilan ~ Qibla=Yo‘nalishni ko‘rsatadi ~ Taqvimi=Hijriy va milodiy ~ Ramazon=Maxsus funksiyalar ~ To‘plamda=Quti va qo‘llanma
royal-schmied-titan|Royal Schmied|Titan, mexanik|Mexanik|Metall,Kauchuk|$600|4083|c|Kumush va qora/8d9499/royal-schmied-kumush ~ Qora/1a1b1d/royal-schmied-qora ~ Sakkizqirra/31353a/royal-schmied-oktagon,royal-schmied-orqa ~ Qora, kauchuk/0f1012/royal-schmied-kauchuk ~ Kulrang, kauchuk/b8bcc0/royal-schmied-kauchuk-oq|royal-schmied-keys|Titan korpus, ochiq mexanizm va safir oyna. Do‘kondagi eng jiddiy soat, 3 yil kafolat bilan.|Brendi=Germaniya ~ Mexanizmi=Shveysariya mexanikasi ~ Oynasi=Safir ~ Korpusi=To‘liq titan ~ Tasmasi=Titan ~ Kafolati=3 yil
al-fajr-yumaloq|Al Fajr|Yumaloq|Namoz vaqti|Metall,Charm|299000|4010||Kumush/a9acad/al-fajr-yumaloq-kumush ~ Oltin rang/c9a24b/al-fajr-yumaloq-oltin ~ Oltin rang, charm/2b2320/al-fajr-yumaloq-charm|al-fajr-quti|Yumaloq korpus, yirik raqamlar. Ota-onaga yoki yaqin insonga sovg‘a uchun qulay tanlov.|Namoz vaqtlari=Turli shaharlar uchun ~ Azon=Eslatma bilan ~ Qibla=Yo‘nalishni ko‘rsatadi ~ Taqvimi=Hijriy va milodiy ~ Ramazon=Maxsus funksiyalar ~ To‘plamda=Quti va qo‘llanma
al-fajr-kvadrat|Al Fajr|To‘rtburchak|Namoz vaqti|Metall,Charm|299000|4001||Kumush/b8bfc0/al-fajr-kvadrat-kumush,al-fajr-kvadrat-kumush-2 ~ Qora displey/3b4a52/al-fajr-kvadrat-qora ~ Oltin rang, charm/c9a24b/al-fajr-kvadrat-oltin|al-fajr-quti|Katta va aniq raqamlar. Namoz vaqtini bir qarashda ko‘rasiz.|Namoz vaqtlari=Turli shaharlar uchun ~ Azon=Eslatma bilan ~ Qibla=Yo‘nalishni ko‘rsatadi ~ Taqvimi=Hijriy va milodiy ~ Ramazon=Maxsus funksiyalar ~ To‘plamda=Quti va qo‘llanma
fortime-571|Fortime|571|Raqamli|Kauchuk|$13.5|3958|c|Ko‘k/40688f/fortime-571-kok ~ Yalpiz/9cc7b2/fortime-571-yalpiz ~ Olov rang/c9622c/fortime-571-olov ~ Bordo/8e1a3c/fortime-571-bordo||O‘z nomimiz ostidagi yengil elektron soat. To‘rt xil rang, bitta oddiy vazifa: vaqtni ko‘rsatish.|Displeyi=Raqamli ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati ~ Yoritgichi=LED ~ Kafolati=1 yil
bnmi-sport|BNMI|Raqamli, charm tasma|Raqamli|Charm|260000|3954||Kulrang/8e8f8c/bnmi-kulrang ~ Qora/26262a/bnmi-qora ~ Ko‘k/2c3666/bnmi-kok||Metall korpus, qora displey va teshikli charm tasma. 70-yillar ruhidagi elektron soat.|Displeyi=Raqamli, qora fonli ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati ~ Ko‘rsatkichlari=Sana, kun va oy ~ Yoritgichi=LED ~ Suvga chidamliligi=30M (korpusda yozilgan) ~ Kafolati=1 yil
casio-a158|Casio|A158|Raqamli|Metall|220000|3946||Kumush/b9bcb8/casio-a158-1,casio-a158-2||Birinchi soat uchun ham, o‘ninchisi uchun ham. Sodda, ixcham va yengil.|Mexanizmi=Raqamli elektron ~ Ko‘rsatkichlari=Sana, kun va vaqt ~ Funksiyalari=Budilnik, sekundomer ~ Yoritgichi=LED ~ Tasmasi=Metall ~ Suvga chidamliligi=Suv sachrashiga chidamli
casio-a168-qora|Casio|A168, qora displey|Raqamli|Metall|280000|3928||Qora displey/1c1b2b/casio-a168-negativ-1,casio-a168-negativ-2,casio-a168-negativ-3 ~ Och displey/c3c8c2/casio-a168-negativ-4||O‘sha mashhur A168, faqat displeyi teskari: qora fonda och raqamlar.|Displeyi=Raqamli elektron ~ Yoritgichi=LED ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati, avtomatik kalendar ~ Korpusi=Xrom qoplamali resin ~ Tasmasi=Zanglamas po‘lat ~ Suvga chidamliligi=Kundalik sachrashlar uchun, suzish uchun emas
casio-b650wb|Casio|B650WB-1B|Raqamli|Metall|$55|3894||Qora/17181a/casio-b650wb-1,casio-b650wb-2,casio-b650wb-3||Boshdan-oyoq qora. Teskari displey, po‘lat braslet va 50 metr suvga chidamlilik.|Displeyi=Raqamli, qora fonli ~ Suvga chidamliligi=50 metr ~ Funksiyalari=Sekundomer, budilnik, sana va hafta kuni ~ Yoritgichi=LED ~ Tasmasi=Zanglamaydigan po‘lat ~ Batareyasi=7 yilgacha
sabr-duo|Sabr|Strelkali va raqamli|Raqamli|Kauchuk|199000|3838||Qora/25282a/sabr-qora,sabr-qora-2 ~ Oq/e8eaea/sabr-oq,sabr-oq-2||Yengil qora korpus, bitta siferblatda strelka ham, raqam ham. Qora modelida raqamlar arabcha yozuvda.|Displeyi=Strelkali va raqamli ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati ~ Ikki vaqt=Dual Time
cockpit-sport|Cockpit|Sport|Sport|Kauchuk|$33|3781||Ko‘k/27435c/cockpit-kok ~ Och kulrang/c9c4b4/cockpit-kulrang||Qorong‘ida ham aniq ko‘rinadigan yorug‘ raqamlar. Mashg‘ulot va har kungi yurish uchun yengil soat.|Displeyi=Raqamli, yoritgichli ~ Funksiyalari=Budilnik, sekundomer, 12/24 soat formati ~ Ko‘rsatkichlari=Hafta kuni va sana ~ Kafolati=1 yil
casio-f91w|Casio|F-91W|Raqamli|Kauchuk|$37|3771||Qora/17191c/casio-f91w-1,casio-f91w-2,casio-f91w-3||Dunyodagi eng taniqli elektron soatlardan biri. Yupqa, yengil va ortiqcha hech narsasi yo‘q.|Displeyi=Raqamli ~ Tasmasi=Kauchuk ~ Kafolati=2 yil
casio-w90|Casio|W-90|Raqamli|Kauchuk|$87|3744|s|Oq siferblat/e9e8e2/casio-w90-1,casio-w90-2||Oq siferblat, qora korpus va pastida kichkina raqamli oyna. Sokin ko‘rinish, ko‘p funksiya.|Displeyi=Strelkali va raqamli ~ Mexanizmi=Yaponiya, kvarts ~ Funksiyalari=Budilnik, sekundomer ~ Ikki vaqt=Dual Time ~ Suvga chidamliligi=50M (korpusda yozilgan) ~ Kafolati=2 yil ~ To‘plamda=Quti va hujjatlar
hayat-kvadrat|Hayat|Kvadrat, metall braslet|Klassik|Metall|299000|3669|s|Ko‘k/22355c/hayat-kok ~ Oq/e3e8ee/hayat-oq|hayat-uchtasi,hayat-orqa|Burchaklari kesik to‘rtburchak korpus va mayda naqshli siferblat. Ko‘ylak ostiga ham, ustiga ham yarashadi.|Mexanizmi=Yaponiya ~ Korpusi=Zanglamaydigan metall ~ Tasmasi=Metall braslet ~ Kafolati=1 yil
curren-kvadrat|Curren|Kvadrat, metall braslet|Klassik|Metall|480000|3446|s|Yashil/1f4a33/curren-yashil ~ Qora/26211f/curren-qora ~ Oq/d8d6cd/curren-oq ~ Ko‘k/1f4684/curren-kok ~ Qora va moviy/43b7ad/curren-moviy||Yumshoq kvadrat korpus, naqshli siferblat va yorqin strelkalar. Bilakda darrov ko‘zga tashlanadi.|Mexanizmi=Yaponiya ~ Korpusi=Zanglamaydigan metall ~ Suvga chidamliligi=Suvga chidamli ~ Kafolati=1 yil
bnmi-yumaloq|BNMI|Yumaloq, sport|Sport|Charm|260000|3429|s|Qora/1d1f22/bnmi-yumaloq-qora ~ Ko‘k/2b3a5e/bnmi-yumaloq-kok||Yirik raqamlar va yaltiroq qora halqa. Sport soatining qulayligi, klassik soatning ko‘rinishi.|Displeyi=Raqamli ~ Mexanizmi=Yaponiya ~ Korpusi=Metall ~ Suvga chidamliligi=Suvga chidamli ~ Kafolati=1 yil
oristar-metall|Oristar|Metall braslet|Klassik|Metall|$55|3394|s|Yashil/1f4334/oristar-metall-yashil ~ To‘q ko‘k/232b38/oristar-metall-kok ~ Kulrang/a3a39c/oristar-metall-kulrang ~ Oq/ecebe7/oristar-metall-oq ~ Qora/141516/oristar-metall-qora||Safir oyna, to‘lqin naqshli siferblat va sana ko‘rsatkichi. Besh xil rangda.|Mexanizmi=Yaponiya ~ Oynasi=Safir ~ Tasmasi=Metall braslet ~ Kafolati=1 yil
seronis-kvadrat|Seronis|Kvadrat, kauchuk tasma|Klassik|Kauchuk|350000|3383|s|Yashil/23503d/seronis-kvadrat-yashil,seronis-kvadrat-yashil-2 ~ Moviy korpus/1f4f8a/seronis-kvadrat-moviy ~ Qora korpus/26282c/seronis-kvadrat-qora ~ Ko‘k/30486b/seronis-kvadrat-kok ~ Oq/dfe5ea/seronis-kvadrat-oq,seronis-kvadrat-kumush ~ Qora/121314/seronis-kvadrat-qora-2||Mat korpus, bir rangdagi siferblat va qovurg‘ali kauchuk tasma. Yengil va juda zamonaviy.|Mexanizmi=Yaponiya ~ Oynasi=Safir ~ Tasmasi=Kauchuk ~ Kafolati=1 yil
miger-skelet|Miger|Ochiq siferblat|Sport|Kauchuk|$175|3327|s|Oq/eef0f0/miger-oq ~ Qora/1c2026/miger-qora||Ichi ko‘rinib turadigan siferblat va katta korpus. Safir oyna, 3 yil kafolat.|Mexanizmi=Yaponiya ~ Oynasi=Safir ~ Tasmasi=Kauchuk ~ Kafolati=3 yil ~ To‘plamda=Quti va hujjatlar
seronis-sport|Seronis|Sakkizqirra, kauchuk tasma|Klassik|Kauchuk|449000|3318|s|Ko‘k/2b4a78/seronis-sport-kok ~ Qora/1a1e24/seronis-sport-qora ~ Yashil/25402a/seronis-sport-yashil ~ Ko‘k, qora tasma/4a6480/seronis-sport-kumush||Sakkizqirra korpusning sportcha ko‘rinishi. Yumshoq kauchuk tasma issiq kunlarda ham qulay.|Mexanizmi=Yaponiya ~ Oynasi=Safir ~ Tasmasi=Kauchuk ~ Kafolati=1 yil
oristar-sakkizqirra|Oristar|Sakkizqirra, kauchuk tasma|Klassik|Kauchuk|$62|3288|s|Yashil/3f5638/oristar-yashil ~ Kulrang/6e767d/oristar-kulrang ~ Qora/17191b/oristar-qora ~ Oq/dedcd8/oristar-oq ~ Ko‘k/22355f/oristar-kok||Yupqa sakkizqirra halqa, toza siferblat va siferblat rangidagi tasma. Safir oynasi tirnalishdan asraydi.|Mexanizmi=Yaponiya ~ Oynasi=Safir ~ Tasmasi=Kauchuk ~ Kafolati=1 yil
old-money|Old Money|Braslet soat|Klassik|Metall|$70|3284|s|Kumush/b7b5ae/old-money-2,old-money-1,old-money-3||Bir qarashda bilaguzuk, yaqinroq qarasangiz soat. Vaqt kichkina darchada ko‘rinadi.|Mexanizmi=Yaponiya ~ Korpusi=Zanglamaydigan metall ~ Tasmasi=Metall braslet ~ Kafolati=1 yil
al-fajr-premium|Al Fajr|Premium, ism yoziladigan|Namoz vaqti|Charm,Metall|$65|3203|s|Qora charm/1a1a1c/al-fajr-premium-qora ~ Pushti charm/c98f7d/al-fajr-premium-pushti ~ Oltin rang/c9a24b/al-fajr-premium-oltin||Ekranga 6 harfgacha ism yozsa bo‘ladi. Qutisi ham o‘ziga yarasha, sovg‘aga tayyor.|Namoz vaqtlari=Azon vaqti bilan, 6 dan ortiq hisoblash usuli ~ Qibla=Yo‘nalishni avtomatik ko‘rsatadi ~ Taqvimi=Hijriy va milodiy ~ Funksiyalari=Budilnik, sekundomer, ovoz balandligini sozlash ~ Yoritgichi=Moviy ~ Korpusi=Metall
casio-10-yil|Casio|10 yillik batareya|Sport|Metall|$160|3075|s|Yashil/4d6b3c/casio-10yil-yashil-1,casio-10yil-yashil-2 ~ Ko‘k/1f5c8c/casio-10yil-kok-1,casio-10yil-kok-2||Bir batareya bilan 10 yil. Katta siferblat, raqamli oyna va og‘ir metall braslet.|Displeyi=Strelkali va raqamli ~ Batareyasi=10 yil (siferblatda yozilgan) ~ Yoritgichi=Illuminator ~ Suvga chidamliligi=50M (siferblatda yozilgan) ~ Tasmasi=Metall braslet ~ Kafolati=3 yil ~ To‘plamda=Quti va hujjatlar
casio-moviy|Casio|Moviy siferblat, metall|Klassik|Metall|$80|3065|s|Moviy/0f6470/casio-moviy-1,casio-moviy-2,casio-moviy-3||Nurda ko‘kdan yashilga tovlanadigan siferblat. Rasmiy hujjat va 3 yil kafolat bilan.|Ko‘rsatkichlari=Sana ~ Suvga chidamliligi=50M (siferblatda yozilgan) ~ Tasmasi=Metall braslet ~ Kafolati=3 yil ~ To‘plamda=Quti va hujjatlar
fortime-571-metall|Fortime|571 Metall|Klassik|Metall|199000|3056|s|Qora/1c222d/fortime-metall-qora ~ Oq/e6ebef/fortime-metall-oq ~ Yashil/2f5347/fortime-metall-yashil||O‘z nomimizdagi metall soat: kvadrat korpus, qo‘shimcha ko‘rsatkichlar va babochka qulfli braslet.|Mexanizmi=Yaponiya ~ Korpusi=Metall ~ Qulfi=Babochka (ikki tomonga ochiladi) ~ Kafolati=1 yil
`.trim().split("\n").map((line) => line.split("|"));

/** Models an owner can take: the shop's own-name watches stay its own. */
export const FORTIME_READY = LIST.filter((line) => line[1] !== "Fortime").length;
const colorsIn = (line: string[]) => line[8].split(" ~ ").map((one) => one.split("/"));
const HEX = new Map<string, readonly [string, string]>(LIST.flatMap((line) => colorsIn(line).map(([name, hex], index) => [`soat-${line[0]}-${index + 1}`, [name, `#${hex}`] as const] as const)));
/** Pictures that show a whole set, not one colour. */
const SETS = new Set(LIST.flatMap((line) => line[9].split(",").filter(Boolean).map(SHOT)));
export const isSet = (image: string) => SETS.has(image);
export const slugOfWatch = (id: string) => /^soat-(.+)-\d+$/.exec(id)?.[1] ?? "";
/** The shop's own dollar prices and posts, shown on the template's own page only. */
export const FORTIME_USD: Record<string, number> = Object.fromEntries(LIST.filter((line) => line[5].startsWith("$")).map((line) => [line[0], Number(line[5].slice(1))]));
export const FORTIME_POST: Record<string, string> = Object.fromEntries(LIST.map((line) => [line[0], line[6]]));

/**
 * Every colour is a product of its own, so its photos, price and count are kept in the panel; the page shows the colours of one model together.
 * `real` = the shop's own page. An owner gets the goods without what only this shop can promise: its warranty, its own-name watches and its marks.
 */
export function fortimeGoods(real = false): Product[] {
  const lines = LIST.filter((line) => real || line[1] !== "Fortime");
  let number = 0;
  return lines.flatMap((line) => {
    const [slug, brand, name, category, straps, cost, , mark, , sets, lead, facts] = line, colors = colorsIn(line);
    const price = cost.startsWith("$") ? Math.round(Number(cost.slice(1)) * RATE) : Number(cost);
    const text = real ? lead : lead.replace(/,? (?:Rasmiy hujjat va )?\d yil kafolat(?: bilan)?\./, ".").replace(/\.\.$/, ".");
    const description = [text, ...facts.split(" ~ ").map((one) => one.split("=").join(": ")).filter((one) => real || !one.startsWith("Kafolati"))].join("\n");
    return colors.map(([color, , shots], index): Product => {
      const [image, ...images] = [...shots.split(",").map(SHOT), ...(index === colors.length - 1 ? sets.split(",").filter(Boolean).map(SHOT) : [])];
      const sku = `FT-${String((number += 1)).padStart(3, "0")}`;
      return {
        id: `soat-${slug}-${index + 1}`, name: colors.length > 1 ? `${brand} ${name}, ${color.toLowerCase()}` : `${brand} ${name}`, sku, category, brand, price, stock: 10, active: true, image, images, description, sizes: [], colors: [color],
        tags: [...straps.split(","), ...(real && mark ? [mark === "s" ? ASK_FIRST : FEW] : [])],
      };
    });
  });
}

const PAINT: [RegExp, string][] = [
  [/kumush/, "#b9bcb8"], [/oltin/, "#c3a15c"], [/bronza|mis/, "#8f6b45"], [/to'q ko'k/, "#22355c"], [/moviy|havo/, "#7fa3c0"], [/^qora/, "#17191c"], [/^oq/, "#efece4"], [/ko'k/, "#27437b"], [/yalpiz/, "#a9cdbf"], [/yashil|zaytun/, "#24482f"], [/kul/, "#7b7a73"], [/jigar/, "#5a4030"], [/bej|krem/, "#d9c9ae"],
  [/bordo|vishnya/, "#5e1f2c"], [/pushti/, "#dba5b3"], [/qizil/, "#a92a2a"], [/olov|apelsin|to'q sariq/, "#c96a2b"], [/sariq/, "#dcb93b"], [/binafsha/, "#6a4a9b"],
];
export const paintOf = (color: string, id = "") => { const own = HEX.get(id); return own?.[0] === color ? own[1] : PAINT.find(([test]) => test.test(color.toLowerCase().replace(/[‘’ʻ`]/g, "'")))?.[1] ?? "#a9acad"; };

/** The order the shop's own list of brands goes by. */
export const FORTIME_ORDER = "ibso-oval casio-a168 seronis-shashka seronis-charm casio-aq240 al-fajr-duo al-fajr-kvadrat al-fajr-yumaloq fortime-571 bnmi-sport casio-a158 casio-b650wb casio-a168-qora royal-schmied-titan curren-kvadrat seronis-kvadrat seronis-sport sabr-duo cockpit-sport casio-f91w casio-w90 hayat-kvadrat bnmi-yumaloq oristar-metall miger-skelet oristar-sakkizqirra old-money al-fajr-premium casio-10-yil casio-moviy fortime-571-metall".split(" ");

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type WatchFacts = { channel: string; reviews: string; women: string; people: string; slogan: string };
export const FORTIME_FACTS: WatchFacts = { channel: "fortimeuz", reviews: "oldintekshiring", women: "fortime.women", people: "5 500+", slogan: "Vaqtni qadrlaydiganlar tanlovi" };
