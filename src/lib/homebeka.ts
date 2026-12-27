import type { Product } from "./data/types";

/** Home Beka: the household goods shop in Tashkent the "Home Beka" design was taken from. Pictures and letters are in public/homebeka. */
export const HB_TITLE = "Uyga kerakli hamma narsa bir tom ostida";
export const HB_LEAD = "Uy-ro‘zg‘or buyumlari do‘koni: oshxona, dasturxon, saqlash, tozalash, hammom va bolalar uchun.";
export const HB_OWN_LEAD = "Oshxona, dasturxon, tozalash va hammom uchun buyumlar. Tanlang, telefon raqamingizni qoldiring, biz qo‘ng‘iroq qilamiz.";
export const HB_RED = "#DA251C";
export const HB_PHOTO = (name: string) => `/homebeka/p/${name}.webp`;
/** A ready picture has a small copy beside it; an owner's own picture is used as it is. */
export const HB_THUMB = (src: string) => (/^\/homebeka\/p\/[\w-]+\.webp$/.test(src) ? src.replace(/\.webp$/, "-s.webp") : src);

/** Facts of the shop itself, shown on the template's own page and never copied to an owner's site. */
export type HomeBekaShop = { hours: string; branches: { id: string; name: string; address: string; phone: string; telegram: string }[] };
export const HB_FACTS: HomeBekaShop = {
  hours: "Har kuni 9:00–21:00",
  branches: [
    { id: "tinchlik", name: "Tinchlik", address: "Beruniy shohko‘chasi, Tinchlik metrosi yaqinida", phone: "+998946078300", telegram: "davron_hojiyev" },
    { id: "guncha", name: "G‘uncha", address: "", phone: "", telegram: "Ismoilxon_Homebeka" },
    { id: "bektemir", name: "Bektemir", address: "", phone: "+998200070738", telegram: "Il7xv" },
  ],
};
export const HB_ADDRESS = HB_FACTS.branches[0].address;

/** The rooms of the house: a section with the colour of its wall and floor. Other sections take these colours in turn. */
export const HB_ROOMS: [name: string, wall: string, floor: string][] = [
  ["Oshxona", "#ffcfc6", "#f6b4a8"], ["Dasturxon", "#c6d9f7", "#a9c3ec"], ["Saqlash", "#ffdf8a", "#f4c95f"],
  ["Tozalash", "#bfe6cd", "#9fd3b2"], ["Hammom", "#b9e2ea", "#97cdd8"], ["Bolalar", "#f9c9dd", "#efabc7"],
];

/** Colours of the ready goods and the common ones an owner writes. */
export const HB_HUES: Record<string, string> = {
  qizil: "#d9251c", krem: "#f3e7cf", "ko'k": "#2c5f9e", "to'q yashil": "#1f5a48", oq: "#f4f2ee", yashil: "#2f9e6b", havorang: "#58b7d6", pushti: "#f29ab4",
  qora: "#1d1d1f", kulrang: "#9a9a9e", sariq: "#f2c230", bej: "#d9c3a0", jigarrang: "#6b4226", "to'q sariq": "#f08a24", binafsha: "#7b4fa8", kumush: "#c9ced4", tilla: "#d4af37", "och ko'k": "#9cc8ee",
};

type Variant = [file: string, name: string];
type Row = [slug: string, name: string, room: string, file: string, marks: string, text: string, facts: [string, string][], variants?: Variant[]];
// Marks: t = on the first page ("Tavsiya etamiz").
const LIST: Row[] = [
  ["choyan-qozon", "Cho‘yan qozon, yog‘och qopqoqli", "Oshxona", "qozon", "t", "Osh, dimlama va qovurdoq uchun qalin devorli qozon. Cho‘yan issiqni uzoq ushlaydi, shuning uchun guruch bir tekis damlanadi.", [["Hajmi", "8 litr"], ["Diametri", "36 sm"], ["Material", "Cho‘yan, qayrag‘och qopqoq"], ["Plita", "Gaz, elektr, o‘choq"]]],
  ["granit-tova-28", "Granit qoplamali tova, 28 sm", "Oshxona", "tova", "t", "Tuxum ham, baliq ham yopishmaydi. Dastasi yog‘ochdan, qizib ketmaydi.", [["Diametri", "28 sm"], ["Qoplama", "Granit, yopishmaydigan"], ["Dastasi", "Yog‘och"], ["Plita", "Gaz, elektr, induksiya"]]],
  ["emal-kostryulka-5l", "Emal kostryulka, 5 litr", "Oshxona", "kostryulka", "t", "Sho‘rva va kompot uchun keng kostryulka. Emal sirt hid va rangni o‘ziga olmaydi.", [["Hajmi", "5 litr"], ["Diametri", "24 sm"], ["Material", "Emallangan po‘lat"], ["Plita", "Gaz, elektr, induksiya"]], [["kostryulka", "Qizil"], ["kostryulka-krem", "Krem"], ["kostryulka-kok", "Ko‘k"]]],
  ["plita-choynagi", "Plita uchun choynak, 2,5 litr", "Oshxona", "choynak-plita", "", "Suv qaynaganda hushtak chaladi. Baland dastasi qo‘lni bug‘dan uzoqroq tutadi.", [["Hajmi", "2,5 litr"], ["Material", "Zanglamaydigan po‘lat"], ["Hushtak", "Bor"]]],
  ["choynak-va-piyolalar", "Choynak va 3 piyola to‘plami", "Dasturxon", "choynak-piyola", "t", "Ko‘k naqshli chinni to‘plam. Kundalik choyga ham, mehmon kutishga ham yarashadi.", [["To‘plamda", "1 choynak, 3 piyola"], ["Choynak hajmi", "1 litr"], ["Material", "Chinni"]]],
  ["naqshli-lagan", "Naqshli lagan, 42 sm", "Dasturxon", "lagan", "t", "Katta davra uchun osh lagani. Bo‘sh paytida taglikka qo‘yib, bezak qilsa ham bo‘ladi.", [["Diametri", "42 sm"], ["Material", "Sirlangan sopol"], ["Taglik", "To‘plamda"]]],
  ["kosalar-toplami", "Kosalar to‘plami, 4 dona", "Dasturxon", "kosalar", "", "Lag‘mon va sho‘rva uchun chuqur kosalar. Biri ichiga biri kirib, javonda kam joy egallaydi.", [["To‘plamda", "4 dona"], ["Hajmi", "700 ml"], ["Material", "Keramika"]]],
  ["grafin-va-stakanlar", "Shisha grafin va 2 stakan", "Dasturxon", "grafin-stakan", "", "Limonad, kompot yoki oddiy suv uchun. Keng og‘zi muz va meva solishga qulay.", [["Grafin", "1,5 litr"], ["Stakan", "300 ml, 2 dona"], ["Material", "Shisha"]]],
  ["termos-1l", "Termos, 1 litr", "Dasturxon", "termos", "", "Qopqog‘i piyola o‘rnini bosadi. Yo‘lga, ishga va dalaga olib chiqish oson.", [["Hajmi", "1 litr"], ["Kolba", "Zanglamaydigan po‘lat"], ["Og‘irligi", "620 g"]], [["termos", "Qizil"], ["termos-yashil", "To‘q yashil"], ["termos-oq", "Oq"]]],
  ["shisha-idishlar", "Don uchun shisha idishlar, 3 dona", "Saqlash", "shisha-idishlar", "t", "No‘xat, mosh, loviya: ichida nima borligi bir qarashda ko‘rinadi. Yog‘och qopqog‘i zich yopiladi.", [["To‘plamda", "3 dona"], ["Hajmi", "1,5 / 1 / 0,6 litr"], ["Material", "Shisha, yog‘och"]]],
  ["toqilgan-savat", "To‘qilgan savat", "Saqlash", "savat", "", "O‘yinchoq, adyol yoki kir uchun. Ikki dastasidan ushlab ko‘chirish oson.", [["O‘lchami", "40 × 32 sm"], ["Material", "Tabiiy tol novdasi"]]],
  ["oziq-ovqat-konteynerlari", "Oziq-ovqat konteynerlari, 3 dona", "Saqlash", "konteynerlar", "", "Ishga tushlik olish va muzlatkichda saqlash uchun. Ustma-ust turadi.", [["To‘plamda", "3 dona"], ["Hajmi", "2,2 / 1,3 / 0,7 litr"], ["Mikroto‘lqin", "Qopqoqsiz mumkin"]]],
  ["non-qutisi", "Non qutisi", "Saqlash", "non-qutisi", "", "Non qotib qolmaydi. Qopqog‘ini ag‘darsangiz, to‘g‘rash taxtasi bo‘ladi.", [["O‘lchami", "34 × 19 × 17 sm"], ["Material", "Metall, yog‘och qopqoq"]]],
  ["chelak-12l", "Chelak, 12 litr", "Tozalash", "chelak", "t", "Qalin plastikdan, to‘la suv bilan ham egilmaydi. Dastasi qo‘lni qirqmaydi.", [["Hajmi", "12 litr"], ["Material", "Plastik, metall dasta"]], [["chelak", "Qizil"], ["chelak-kok", "Ko‘k"], ["chelak-yashil", "Yashil"]]],
  ["chotka-va-xokandoz", "Qo‘l cho‘tkasi va xokandoz", "Tozalash", "supurgi-xokandoz", "", "Ushoq va changni tez yig‘ish uchun. Ilgagidan osib qo‘yiladi.", [["Xokandoz eni", "26 sm"], ["Cho‘tka", "Yog‘och dastali"]]],
  ["purkagich-idish", "Purkagich idish, 500 ml", "Tozalash", "purkagich", "", "Tozalash vositasi yoki gullarga suv sepish uchun. To‘q shisha tarkibni quyoshdan asraydi.", [["Hajmi", "500 ml"], ["Material", "To‘q rangli shisha"]]],
  ["idish-chotkasi", "Idish cho‘tkasi va gubka", "Tozalash", "chotka-gubka", "", "Qozon va tovani tirnamay tozalaydi. Uzun dastasi qo‘lni issiq suvdan uzoq tutadi.", [["To‘plamda", "1 cho‘tka, 1 gubka"], ["Uzunligi", "24 sm"]]],
  ["hammom-toplami", "Hammom to‘plami, 3 buyum", "Hammom", "dispenser-toplam", "t", "Suyuq sovun idishi, cho‘tka stakani va sovundon bir uslubda.", [["To‘plamda", "3 buyum"], ["Dispenser", "350 ml"], ["Material", "Keramika"]]],
  ["paxta-sochiqlar", "Paxta sochiqlar, 4 dona", "Hammom", "sochiqlar", "", "Qalin va yumshoq, suvni tez oladi. Yuvilgandan keyin ham rangini saqlaydi.", [["O‘lchami", "50 × 90 sm"], ["Tarkibi", "100% paxta"], ["Zichligi", "500 g/m²"]]],
  ["togora-15l", "Tog‘ora, 15 litr", "Hammom", "togora", "", "Kir ivitish va yuvish uchun keng tog‘ora. Ikki yonida ushlagichi bor.", [["Hajmi", "15 litr"], ["Diametri", "45 sm"], ["Material", "Plastik"]], [["togora", "Havorang"], ["togora-pushti", "Pushti"]]],
  ["pedalli-idish", "Pedalli axlat idishi, 12 litr", "Hammom", "pedal-idish", "", "Qopqog‘i sekin va ovozsiz yopiladi. Ichki chelagi chiqariladi.", [["Hajmi", "12 litr"], ["Material", "Bo‘yalgan po‘lat"]]],
  ["halqali-piramida", "Halqali piramida", "Bolalar", "piramida", "t", "Rang va o‘lchamni o‘rgatadigan birinchi o‘yinchoq. Qirralari silliq.", [["Yoshi", "1 yoshdan"], ["Balandligi", "22 sm"], ["Material", "Yog‘och"]]],
  ["yogoch-kubiklar", "Yog‘och kubiklar, 10 dona", "Bolalar", "kubiklar", "t", "Uy, ko‘prik, minora: har kuni boshqa narsa quriladi.", [["Yoshi", "2 yoshdan"], ["To‘plamda", "10 dona"], ["Material", "Yog‘och, suvli bo‘yoq"]]],
  ["yogoch-mashina", "Yog‘och mashina", "Bolalar", "yogoch-mashina", "", "Batareyasiz, ovozsiz, mustahkam. G‘ildiraklari erkin aylanadi.", [["Yoshi", "2 yoshdan"], ["Uzunligi", "18 sm"], ["Material", "Yog‘och"]]],
];
export const HB_COUNT = LIST.length;

/**
 * The shop's own catalogue. Names, texts and pictures are the template's; prices are not shown until the owner
 * writes his own in the panel. With colours, the first pictures go one to a colour, in the order of the colours.
 */
export function homeGoods(): Product[] {
  return LIST.map(([slug, name, category, file, marks, text, facts, variants], index) => {
    const shades = variants ?? [];
    return {
      id: `hb-${slug}`, sku: `HB-${String(index + 1).padStart(3, "0")}`, name, category, price: 0, hidePrice: true, stock: 10, active: true,
      image: HB_PHOTO(shades[0]?.[0] ?? file), images: [...shades.slice(1).map(([one]) => HB_PHOTO(one)), HB_PHOTO(`${file}_b`)],
      description: [text, ...facts.map(([label, value]) => `${label}: ${value}`)].join("\n"), sizes: [], colors: shades.map(([, color]) => color), ...(marks.includes("t") ? { featured: true } : {}),
    };
  });
}

/** Ready pictures by what a product is called: for a name the owner typed, before his own photo comes. */
export const HB_MATCH: [RegExp, string][] = [
  [/qozon/i, "qozon"], [/tova|skovorod/i, "tova"], [/kostryul|kastryul/i, "kostryulka"], [/choynak.*piyola|piyola|choy to'?plam/i, "choynak-piyola"], [/choynak|chaynik/i, "choynak-plita"], [/lagan|patnis/i, "lagan"],
  [/kosa|tarelka|likop/i, "kosalar"], [/grafin|stakan|qadah/i, "grafin-stakan"], [/termos/i, "termos"], [/banka|shisha idish|don uchun/i, "shisha-idishlar"], [/savat/i, "savat"], [/konteyner|idishcha/i, "konteynerlar"],
  [/non/i, "non-qutisi"], [/chelak/i, "chelak"], [/supurgi|xokandoz|cho'?tka va/i, "supurgi-xokandoz"], [/purkagich|sprey/i, "purkagich"], [/gubka|cho'?tka/i, "chotka-gubka"], [/dispenser|sovun|hammom to'?plam/i, "dispenser-toplam"],
  [/sochiq/i, "sochiqlar"], [/tog'?ora|tazik/i, "togora"], [/axlat|musor|pedal/i, "pedal-idish"], [/piramida/i, "piramida"], [/kubik|konstruktor/i, "kubiklar"], [/mashina|o'?yinchoq/i, "yogoch-mashina"],
].map(([test, file]) => [test as RegExp, HB_PHOTO(file as string)]);
export const HB_ROW = ["qozon", "choynak-piyola", "shisha-idishlar", "chelak", "dispenser-toplam", "piramida"].map(HB_PHOTO);
