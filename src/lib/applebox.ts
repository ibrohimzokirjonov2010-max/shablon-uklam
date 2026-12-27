import type { Product } from "./data/types";

/** Apple Box: the gadget shop the "Apple Box" design was taken from. Pictures are in public/applebox; every picture has a small twin "-s". */
export const SHOT = (name: string) => `/applebox/p/${name}.webp`;
export const BOX_TITLE = "Barchasini shu yerdan toping";
export const BOX_LEAD = "Powerbank, aqlli soat, chexol, avto va uy gadjetlari. Toshkentda 3 ta do‘kon, O‘zbekiston bo‘ylab yetkazib berish.";
/** The open box of the first screen, from the back to the front: left, top and width in percent, the picture's own size, how far it moves. */
export const BOX_HERO: [name: string, left: number, top: number, width: number, w: number, h: number, far: number][] = [
  ["back", 2.714, 31.214, 84.571, 1184, 864, 0], ["case", 25.643, 11.857, 26.571, 372, 606, 1], ["bank", 55.857, 20.214, 26.143, 366, 537, 0.8], ["robot", 42.929, 11.714, 17.571, 246, 453, 1.5],
  ["watch", 22.143, 32.643, 15.857, 222, 349, 0.7], ["buds", 48.5, 39.929, 22.214, 311, 332, 0.6], ["ring", 37.571, 43.357, 11.929, 167, 170, 1.2], ["front", 7.143, 49.714, 89.857, 1258, 669, 0],
];
export type BoxCategory = { id: string; name: string; note: string; img: string; bg: string; dark?: boolean };
export const BOX_CATS: BoxCategory[] = [
  { id: "quvvat", name: "Quvvat", note: "Powerbank va zaryadlovchilar", img: SHOT("powerbank-165"), bg: "#f4af3e" },
  { id: "soat", name: "Soat va uzuk", note: "Aqlli soat, braslet, uzuk", img: SHOT("watch"), bg: "#dfe3ea" },
  { id: "audio", name: "Audio", note: "Simsiz quloqchinlar", img: SHOT("buds"), bg: "#17171c", dark: true },
  { id: "chexol", name: "Chexol", note: "iPhone uchun", img: SHOT("case--burgundy"), bg: "#ecd9d3" },
  { id: "avto", name: "Avto", note: "Ushlagich va starter", img: SHOT("jumpstarter"), bg: "#d9dcd2" },
  { id: "uy", name: "Uy va parvarish", note: "Kundalik texnika", img: SHOT("fan"), bg: "#cfe2ea" },
  { id: "qurilma", name: "Qurilmalar", note: "Planshet, kamera, printer", img: SHOT("glasses"), bg: "#e9e6df" },
];
/** The mark of a new thing; the owner writes it among the tags. */
export const FRESH = "Yangi";
export const ROBOT = "ab-remax-robot-zaryadlovchi";

// id | name | category | price, empty = on request | post in the channel | new | picture | colours: key/name/hex | sizes: label ~ items | text | points | in the box | words it is searched by
const LIST = `
vup-smart-braslet|VUP smart braslet|soat|450000|1228|1|vup|||Ekransiz braslet: yurak urishi, uyqu va mashg‘ulotlarni kechayu kunduz kuzatadi.|Yurak urishi va qadamlarni kuzatadi ~ Sport rejimlari ~ Android va iPhone bilan ulanadi ~ Funksiyalardan 12 oy bepul foydalanish||vup whoop vup браслет band braslet fitnes sogliq smart band sovga
magnitli-chexol|Halqali magnit chexol|chexol|199000|1229|1|case|silver/Kumushrang/d3d6da ~ black/Qora/232428 ~ burgundy/Burgundi/6a1429 ~ blue/To‘q ko‘k/1c2c4d|iPhone modeli ~ 17 Pro Max ~ 18 Pro Max|Metall halqasi podstavka bo‘ladi, magniti avtomobil holderiga yopishadi.|Metall halqali podstavka ~ Magnitli avtomobil holderiga mos ~ Zarba va tirnalishdan himoya qiladi ~ Tugmalari yumshoq va oson bosiladi||chexol чехол case gilof iphone 17 18 pro max magsafe magnit
yesido-magnitli-powerbank|Yesido Burgundy magnitli powerbank|quvvat|399000|1227|1|magbank|||Telefon orqasiga yopishadi, kabelsiz quvvatlaydi. Bordo rang, ixcham korpus.|Mos telefonga magnit bilan mahkamlanadi ~ Ixcham korpus, sumkada joy olmaydi ~ 3C (CCC) sertifikati bor ~ Samolyotdan oldin aviakompaniya talablarini tekshiring||powerbank пауэрбанк павербанк power bank magsafe yesido quvvat zaryad batareya bordo
remax-165w|Remax 165W powerbank|quvvat||1223|1|powerbank-165|||MacBook va noutbukni ham quvvatlaydi. Type-C kabeli ichiga o‘rnatilgan.|20 000 mAh sig‘im ~ 165W gacha quvvat ~ O‘rnatilgan Type-C kabel ~ Qo‘shimcha USB va Type-C portlar ~ Quvvatni ko‘rsatadigan raqamli displey||powerbank пауэрбанк power bank remax noutbuk macbook 165 20000
smart-kozoynak|Kamerali smart ko‘zoynak|qurilma|1200000|1213|1|glasses|||Qo‘llaringiz band bo‘lsa ham ko‘z oldingizdagini videoga oladi.|Ichiga o‘rnatilgan kamera ~ Video yozish va suratga olish ~ Sayohat, sport va kontent uchun qulay||kozoynak очки smart glasses kamera video oynak
weslamic-smart-ring|Weslamic Smart Ring|soat|400000|1222|1|ring|black/Black/232428 ~ rose/Rose Gold/d99a83||Oddiy uzukdek ko‘rinadi, uyqu va faollikni kuzatadi.|Sog‘liq ko‘rsatkichlarini kuzatish ~ Uyqu monitoringi ~ Kunlik faollik hisobi ~ Barcha o‘lchamlari bor, o‘lchamni operator aniqlab beradi||uzuk кольцо ring smart ring weslamic aqlli uzuk
simsiz-hdmi|Simsiz HDMI uzatkich|qurilma|499000|1220|1|hdmi|||iPhone, iPad yoki noutbuk ekranini simsiz televizorga chiqaradi.|Type-C orqali ulanadi ~ iPhone va iPad bilan ishlaydi ~ Kechikishi juda past ~ Film, taqdimot va video uchun|Uzatkich (Type-C) ~ Qabul qilgich (HDMI)|hdmi televizor tv transmitter адаптер adapter ekran proyektor type-c
remax-robot-zaryadlovchi|Remax robot zaryadlovchi|quvvat||1224|1|robot--open|||Ekranida jonli yuzi bor magnitli zaryadlovchi. Stolingizga yarashadi.|Ekranida animatsiya ~ Magnitli quvvatlash paneli ~ Ixcham stol dizayni||zaryadlovchi зарядка charger remax robot magsafe stol sovga
zaryad-stansiyasi-210w|210W zaryadlash stansiyasi|quvvat||1221|1|station|||Oltita qurilma, bitta rozetka: ikki kabeli o‘zida.|Umumiy quvvati 210W ~ 2 ta o‘rnatilgan Type-C kabel ~ 3 ta USB Type-C port ~ 1 ta USB-A port||zaryadlovchi stansiya зарядка charger 210 gan type-c usb
ratsiya-toplam|Ratsiya, 2 dona|qurilma||1230|1|radio|||Telefon va internetsiz aloqa: qurilish, qo‘riqlash, sayohat uchun.|Bir tugma bilan muloqot ~ Internet va SIM kerak emas ~ Ixcham va mustahkam korpus|2 ta ratsiya ~ Quvvatlash qurilmalari ~ Antennalar ~ Akkumulyatorlar|ratsiya рация walkie talkie radio aloqa
ccit-tab-18|CCIT Tab 18 Pro Max to‘plami|qurilma||1226|1|tablet|||Planshet, klaviatura, sichqoncha va stilus bitta qutida.|O‘qish, ish va internet uchun ~ Hamma aksessuari komplektda ~ Sovg‘aga tayyor to‘plam|Planshet ~ Klaviatura ~ Simsiz sichqoncha ~ Simsiz quloqchin ~ Zaryadlovchi ~ Stilus|planshet планшет tablet ccit klaviatura stylus sovga
remax-bone|Remax suyak o‘tkazuvchi quloqchin|audio||1214|1|bone|||Quloqni yopmaydi va suvdan qo‘rqmaydi: basseynda ham ishlaydi.|Bone conduction texnologiyasi ~ Suvga chidamli, suzishda taqsa bo‘ladi ~ Sport uchun mahkam turadi||quloqchin naushnik наушники bone conduction remax suzish sport suv
simsiz-quloqchin|Simsiz quloqchin|audio|150000|1216||buds|||Har kunlik musiqa va qo‘ng‘iroqlar uchun yengil TWS quloqchin.|Tiniq ovoz ~ Suhbat uchun mikrofon ~ Quvvatlovchi g‘ilofi bilan||quloqchin naushnik наушники tws airpods аирподс earbuds simsiz
ultra-yupqa-soat|Ultra yupqa smart soat|soat|499000|1203||watch|||Ikki xil tasma bilan: ishga milan metall, kechaga charm.|Ultra yupqa korpus ~ Soatning o‘zidan qo‘ng‘iroq qabul qilish ~ Telefon kontaktlarini ko‘rsatadi ~ Kim qo‘ng‘iroq qilayotgani ekranda chiqadi|Soat ~ Milan metall tasma ~ Charm tasma|soat часы watch smart watch milanese charm yupqa
smart-ring-ekranli|Ekranli Smart Ring|soat|350000|1173||ring-led||O‘lcham ~ Kichik ~ O‘rta ~ Katta|Vaqtni barmog‘ingizda ko‘rsatadi, namoz hisoblagichi ham bor.|Yurak urishi va SpO₂ ~ Uyqu sifati tahlili ~ Qadamlar soni ~ Namoz hisoblagichi||uzuk кольцо ring smart ring namoz tasbeh ekran
ovfle-zonix|Ovfle Zonix aqlli bilaguzuk|soat|650000|1161||ovfle|||EKG va yurak urishini kuzatadigan ekransiz bilaguzuk.|Yurak urishi va EKG ~ Qadamlar va sport rejimlari ~ IP68 suvga chidamli ~ 7–10 kun batareya||bilaguzuk braslet браслет ovfle zonix band ekg
tolqin-chexol|«To‘lqin» chexol|chexol|130000|1152||wave|gold/Qora va oltin/d9a441 ~ blue/Ko‘k/14264a ~ grey/Kulrang/8f959e|iPhone modeli ~ 13 Pro Max ~ 14 Pro Max ~ 15 Pro Max ~ 16 Pro Max ~ 17 Pro Max|Katta to‘lqin naqshli chexol. 13 dan 17 Pro Max gacha.|Yapon to‘lqini naqshi ~ Uch xil rang ~ Kamera atrofi himoyalangan||chexol чехол case gilof tolqin wave iphone 13 14 15 16 17 pro max
zaryad-nazoratchisi|Zaryad nazoratchisi|quvvat|150000|1198||controller|||100% bo‘lganda zaryadni o‘zi uzadi. Kechasi bemalol qoldiring.|100% da avtomatik uziladi ~ Batareyani ortiqcha zaryaddan asraydi ~ Sozlash kerak emas||zaryad контроллер адаптер 100 batareya avtomatik uzgich
type-c-auto-disconnect|Type-C Auto Disconnect|quvvat|200000|1172||autocut|||Kabelga ulanadigan mitti adapter: to‘ldi, demak uzildi.|Telefon, iPad, MacBook va powerbankka mos ~ Zaryad foizi ekranchada ~ Cho‘ntakka sig‘adi||type-c zaryad adapter 100 batareya macbook ipad uzgich
magnitli-avtoholder|Magnitli avtoholder|avto|130000|1142||carmount|||Telefonni bir qo‘l bilan qo‘yasiz, 360° burasiz.|Kuchli magnit ~ 360° aylanadi ~ Navigatsiya va qo‘ng‘iroq uchun qulay||holder держатель avtoholder ushlagich magnit mashina avto
vakuumli-ushlagich|Vakuumli telefon ushlagich|avto|130000|1158||holder|||Sinovda 5 litrlik suv idishini ko‘targan. Telefon unga yuk emas.|Kuchli vakuum asos ~ MagSafe telefonlarga mos ~ Mashina, oyna va stolga yopishadi ~ 360° aylanadi||holder ushlagich держатель vakuum magsafe mashina oyna stol
avto-starter|Avto starter powerbank|avto|1050000|1117||jumpstarter|||Akkumulyator o‘tirib qolsa mashinani yurgizadi, telefonni ham quvvatlaydi.|10 000 mAh sig‘im ~ Mashinani tezda o‘t oldiradi ~ Telefon uchun powerbank vazifasini bajaradi||starter стартер prikurit akkumulyator mashina avto powerbank
torima-changyutgich|Torima changyutgich|uy|399000|1204||vacuum|||Ham tortadi, ham puflaydi. Mashina, uy va kompyuter uchun.|Kuchli tortish quvvati ~ Havo puflash funksiyasi ~ Turli nasadkalar ~ Simsiz|Changyutgich ~ Nasadkalar to‘plami ~ Maxsus sumka|changyutgich pilesos пылесос vacuum torima mashina avto tozalash
simsiz-ventilyator|Simsiz ventilyator|uy|299000|1168||fan|||Bir zaryad bilan 6–8 soat. Svet o‘chsa ham ishlaydi.|6–8 soat uzluksiz ishlaydi ~ 180° gacha buriladi ~ Uy, dala hovli va sayohat uchun||ventilyator вентилятор fan salqin yoz
xiaomi-soch-mashinkasi|Xiaomi soch olish mashinkasi|uy|599000|1169||clipper|||Uzunligi aniq sozlanadi. Nasadka va fartugi komplektda.|Soch uzunligini aniq sozlash ~ O‘tkir va xavfsiz pichoqlar ~ Yengil, ergonomik korpus|Mashinka ~ Nasadka ~ Fartuk|soch mashinka машинка trimmer триммер xiaomi soqol
xiaomi-irigator|Xiaomi irigator|uy|550000|1170||irrigator|||Tish orasini suv bosimi bilan tozalaydi.|IPX8 suvga chidamli, dushda ishlatsa bo‘ladi ~ Qo‘shimcha nasadkalar ~ Oq va qora rangda bor||irigator ирригатор tish xiaomi ogiz
xiaomi-tish-chotkasi|Xiaomi elektr tish cho‘tkasi|uy|499000|1170||toothbrush|||To‘rtta cho‘tka uchi bilan. Oq va qora rangda.|4 ta cho‘tka nasadkasi ~ IPX8 suvga chidamli ~ Tish emaliga ehtiyotkor|Elektr cho‘tka ~ 4 ta nasadka|tish chotka щетка shotka xiaomi toothbrush
muz-apparati|Muz tayyorlagich|uy|1250000|1167||icemaker|||Uyda va ofisda qisqa vaqtda muz tayyorlaydi.|Tez muz tayyorlaydi ~ Oq va qora rangda bor ~ Yozgi ichimliklar uchun||muz лед ice maker apparat yoz
mini-muzlatgich|Mini muzlatgich|uy|1550000|1167||fridge|||Uyda 220V, mashinada 12V. 1,5 litrlik to‘rtta butilka sig‘adi.|220V va 12V dan ishlaydi ~ 1,5 litrlik 4 ta butilka sig‘adi ~ Piknik, sayohat va ofis uchun||muzlatgich xolodilnik холодильник fridge mini mashina
ezviz-sim-kamera|EZVIZ SIM-kartali kamera|qurilma|899000|1200||camera|||Wi-Fi yo‘q joyda ham kuzatadi: SIM-karta soling, telefondan ko‘ring.|SIM-karta uyasi bor ~ Simsiz ishlaydi ~ Telefondan masofaviy kuzatuv ~ Uy, ofis va do‘kon uchun||kamera камера camera ezviz sim kuzatuv videokuzatuv xavfsizlik
yesido-klaviatura|Yesido yig‘ma klaviatura|qurilma|299000|1156||keyboard|||Buklanadi, cho‘ntakka sig‘adi, telefon stendi ham bor.|Bluetooth orqali ulanadi ~ Tugmalari jim ~ Telefon, planshet va kompyuterga mos|Klaviatura ~ Telefon stendi|klaviatura клавиатура keyboard yesido bluetooth
mini-printer|Qo‘l mini-printeri|qurilma|1590000|1159||printer|||Sana, shtrix-kod va QR ni qog‘oz, plastik, shisha va metallga bosadi.|Sensorli ekran ~ Siyohi tez quriydi ~ Akkumulyatorda ishlaydi|Printer ~ Zaryadlovchi ~ Kabel ~ Stilus|printer принтер marka sana shtrix kod qr ishlab chiqarish
`.trim().split("\n").map((line) => line.split("|"));
const cut = (cell: string) => cell.split(" ~ ").filter(Boolean);
export const BOX_COUNT = LIST.length;
/** What only this list knows of a thing: its post, search words, the name of its sizes, the paint of its colours. */
export const BOX_MORE = new Map<string, { post: number; words: string; label: string; paint: Record<string, string> }>(LIST.map((line) => [`ab-${line[0]}`, { post: Number(line[4]) || 0, words: line[12], label: cut(line[8])[0] ?? "", paint: Object.fromEntries(cut(line[7]).map((one) => { const [, name, hex] = one.split("/"); return [name, `#${hex}`]; })) }] as const));

export function boxGoods(): Product[] {
  return LIST.map((line, index): Product => {
    const [id, name, cat, cost, , fresh, img, colours, sizes, short, points, kit] = line;
    const shades = cut(colours).map((one) => one.split("/")), colors = shades.map((one) => one[1]), [, ...items] = cut(sizes), sku = `AB-${String(index + 1).padStart(3, "0")}`;
    const [image, ...images] = shades.length ? shades.map(([key]) => SHOT(`${img}--${key}`)) : [SHOT(img)];
    const variants = colors.length || items.length ? (items.length ? items : [""]).flatMap((size, row) => (colors.length ? colors : [""]).map((color, col) => ({ size, color, sku: `${sku}-${row + 1}${col + 1}`, stock: 10 }))) : undefined;
    return {
      id: `ab-${id}`, name, sku, category: BOX_CATS.find((one) => one.id === cat)!.name, price: Number(cost) || 0, ...(cost ? {} : { hidePrice: true }), stock: variants ? variants.length * 10 : 10, active: true,
      image, images, description: [short, ...cut(points), ...(kit ? [`Qutida: ${cut(kit).join("; ")}`] : [])].join("\n"), sizes: items, colors, ...(variants ? { variants } : {}), tags: fresh ? [FRESH] : [],
    };
  });
}

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type BoxFacts = { channel: string; phone2: string; branches: { id: string; name: string; area: string; hint: string; lat: number; lng: number }[]; promo: { product: string; gift: string; ends: string; was: number } };
export const BOX_FACTS: BoxFacts = {
  channel: "Applebox_sergeli", phone2: "+998977045951",
  branches: [
    { id: "sergeli", name: "Sergeli 8A", area: "Sergeli tumani", hint: "MaxWay yonida", lat: 41.225952, lng: 69.219883 },
    { id: "scopus", name: "Scopus Mall", area: "Uchtepa tumani", hint: "1-qavat, Korzinka yonida", lat: 41.283029, lng: 69.194311 },
    { id: "olmazor", name: "Yangi ToshMI", area: "Olmazor tumani", hint: "Bellissimo Pizza yonida", lat: 41.349455, lng: 69.17917 },
  ],
  promo: { product: "ab-vup-smart-braslet", gift: "ab-simsiz-quloqchin", ends: "2026-12-31T23:59:59+05:00", was: 600000 },
};
