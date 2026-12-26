import type { Product, SitePeople } from "./data/types";

/** The "Sadaf Dental" site: a map of teeth that leads to a service. Its clinic, people and prices are samples. */
export const SADAF_TITLE = "Qaysi tishingiz bezovta qilyapti?";
export const SADAF_LEAD = "Xaritada tishni bosing va nima bo'lganini belgilang. Qaysi xizmat kerak bo'lishi mumkinligini darhol ko'rasiz.";

// id | name | what it is | sample price, "from" | minutes | picture in the panel
const LIST = `
korik|Ko'rik va davolash rejasi|Og'iz bo'shlig'ini tekshirish, rentgen va reja|100000|30|korik
davo|Kariyes va kanal davolash|Zararlangan to'qimani tozalash va plomba|350000|60|plomba
tikla|Tishni tiklash|Singan yoki yeyilgan tishga shakl qaytarish|450000|60|oqartirish
toj|Sirkon toj|Kuchli yemirilgan tishni to'liq qoplash|1400000|60|implant
implant|Implant|Yo'q tish o'rniga ildiz va toj o'rnatish|4500000|90|implant
olish|Tish olish|Aql tishi va saqlab bo'lmaydigan tishlar|250000|60|korik
oq|Tozalash va oqartirish|Tosh va dog'larni olish, rangni ochish|600000|60|gigiyena
breket|Breket|Tish qatorini to'g'rilash|6000000|60|breket
`.trim().split("\n");
export const SADAF_COUNT = LIST.length;
const key = (id: string) => `sadaf-${id}`;

/** `real`: with the sample prices of the template. An owner writes their own. */
export function sadafGoods(real = false): Product[] {
  return LIST.map((line, index) => {
    const [id, name, description, cost, minutes, art] = line.split("|");
    return { id: key(id), name, sku: `S-${String(index + 1).padStart(3, "0")}`, category: "Stomatologiya", price: real ? Number(cost) : 0, ...(real ? { from: true } : { hidePrice: true }), stock: 10, active: true, image: `/design/art/tish-${art}.svg`, description, sizes: [], colors: [], minutes: Number(minutes) };
  });
}

/** Drawn sample doctors; shown on the template's own page and never copied to an owner's site. */
export const SADAF_PEOPLE: SitePeople = {
  doctors: ([["nodira", "Nodira Salimova", "Terapevt. Kariyes, kanal va tozalash", ["korik", "davo", "oq"]], ["bekzod", "Bekzod Rahmonov", "Jarroh-implantolog. Implant va tish olish", ["korik", "implant", "olish"]], ["malika", "Malika Yusupova", "Ortoped. Toj va tishni tiklash", ["korik", "tikla", "toj"]], ["jasur", "Jasur Tohirov", "Ortodont. Breket va tishlam", ["korik", "breket"]]] as const)
    .map(([id, name, job, list]) => ({ id, name, job, years: "", photo: `/sadaf/${id}.svg`, services: list.map(key) })),
  cases: [], reviews: [],
};
export const SADAF_FAQ: [string, string][] = [
  ["Davolash og'riydimi?", "Og'riqli muolajalardan oldin mahalliy og'riqsizlantirish qo'llanadi. Dorilarga allergiyangiz bo'lsa, shifokorga oldindan ayting."],
  ["Birinchi qabulga nima olib kelish kerak?", "Pasport va avvalgi tish rentgeni bo'lsa, o'shani. Doimiy ichadigan dorilaringiz ro'yxati ham foydali."],
  ["Tish tozalashni qancha vaqtda qilish kerak?", "Ko'pchilikka yiliga bir-ikki marta yetadi. Aniq oraliqni shifokor milk holatiga qarab aytadi."],
  ["Vaqtni o'zgartirsam bo'ladimi?", "Ha. Klinikaga qo'ng'iroq qiling yoki yozing, yangi vaqtni birga tanlaymiz."],
];

/* the map */
export const TROUBLES = [
  { name: "Og'riydi", id: "davo", like: /kariyes|kanal|plomba|davola|terapev/i },
  { name: "Sinib ketgan", id: "tikla", like: /tikla|vinir|koronka|toj|restavr|plomba/i },
  { name: "Yo'q, tushgan", id: "implant", like: /implant|protez|koronka/i },
  { name: "Rangi o'zgargan", id: "oq", like: /oqart|tozala|gigiyena/i },
  { name: "Qiyshiq", id: "breket", like: /breket|elayner|ortodon/i },
];
const PULL = { id: "olish", like: /tish(ni)? ?ol|olib tashla|jarroh/i };
const LOOK = { id: "korik", like: /ko'rik|konsult|maslahat|diagnost/i };
/** The service for a tooth and its trouble; with an owner's own list it is found by its name, else the examination. */
export function adviceFor(services: Product[], tooth: number, trouble: number): Product | undefined {
  const wish = trouble === 0 && tooth % 10 === 8 ? PULL : TROUBLES[trouble];
  const find = ({ id, like }: { id: string; like: RegExp }) => services.find((one) => one.id === key(id)) ?? services.find((one) => like.test(one.name));
  return find(wish) ?? find(LOOK) ?? services[0];
}
/** "yuqori o'ng, katta oziq tish": the right side is the patient's own. */
export const toothName = (tooth: number) => {
  const at = tooth % 10, part = Math.floor(tooth / 10);
  return `${part < 3 ? "yuqori" : "pastki"} ${part === 1 || part === 4 ? "o'ng" : "chap"}, ${at < 3 ? "kesuvchi tish" : at === 3 ? "qoziq tish" : at < 6 ? "kichik oziq tish" : at < 8 ? "katta oziq tish" : "aql tishi"}`;
};
const UP = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const sizeOf = (at: number) => (at < 3 ? [at === 1 ? 38 : 32, 34] : at === 3 ? [34, 38] : at < 6 ? [36, 42] : [46, 50]);
export type ToothShape = { id: number; x: number; y: number; turn: string; body: string; line: string };
function arch(list: number[], up: boolean): ToothShape[] {
  const cy = up ? 272 : 328, points: [number, number][] = [], long = [0];
  for (let step = 0; step <= 400; step++) {
    const angle = Math.PI * (1 - step / 400);
    points.push([260 + 186 * Math.cos(angle), cy + (up ? -1 : 1) * 222 * Math.sin(angle)]);
    if (step) long.push(long[step - 1] + Math.hypot(points[step][0] - points[step - 1][0], points[step][1] - points[step - 1][1]));
  }
  const unit = long[400] / list.reduce((sum, id) => sum + sizeOf(id % 10)[0], 0);
  let used = 0;
  return list.map((id) => {
    const at = id % 10, [wide, tall] = sizeOf(at), middle = (used + wide / 2) * unit;
    used += wide;
    const spot = long.findIndex((one) => one >= middle), [x, y] = points[spot], a = points[Math.max(0, spot - 3)], b = points[Math.min(400, spot + 3)];
    const X = (wide * unit - 3) / 2, Y = tall / 2, f = at < 4 ? 0.55 : 0.35, n = (value: number) => value.toFixed(1), top = Y * (1 + f * 0.3);
    return {
      id, x: Number(n(x)), y: Number(n(y)), turn: `translate(${n(x)} ${n(y)}) rotate(${n(Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.296)})`,
      body: `M${n(-X)} 0C${n(-X)} ${n(-top)} ${n(-X * f)} ${n(-Y)} 0 ${n(-Y)}S${n(X)} ${n(-top)} ${n(X)} 0 ${n(X * f)} ${n(Y)} 0 ${n(Y)} ${n(-X)} ${n(top)} ${n(-X)} 0Z`,
      line: at < 4 ? `M${n(-X / 2)} 0H${n(X / 2)}` : at < 6 ? `M0 ${n(-Y * 0.45)}V${n(Y * 0.45)}` : `M${n(-X / 2)} 0H${n(X / 2)}M0 ${n(-Y / 2)}V${n(Y / 2)}`,
    };
  });
}
export const TEETH = [...arch(UP, true), ...arch(UP.map((id) => id + (id < 20 ? 30 : 10)), false)];

/* the drawn smile, before and after */
export const SMILES = [["Dog' va tosh", "stain"], ["Singan tish", "chip"], ["Yo'q tish", "gap"]] as const;
export function smile(kind: (typeof SMILES)[number][1], after: boolean) {
  let out = '<path fill="var(--gum)" d="M0 0h640v380H0z"/><path d="M40 150C150 60 260 90 320 112 380 90 490 60 600 150 540 300 430 344 320 344S100 300 40 150Z" fill="var(--red)"/><path d="M84 160C210 122 430 122 556 160 500 270 420 304 320 304S140 270 84 160Z" fill="#4b0a22"/>';
  let x = 110;
  [44, 50, 54, 62, 62, 54, 50, 44].forEach((wide, index) => {
    const tall = [62, 82, 96, 108, 108, 96, 82, 62][index], y = [150, 143, 138, 135, 135, 138, 143, 150][index];
    const fill = after || kind !== "stain" ? "#fff" : ["#ecd08e", "#f0d89f", "#e6c57c", "#f2deac"][index % 4];
    if (kind === "gap" && !after && index === 2) { x += wide; return; }
    out += kind === "chip" && !after && index === 3 ? `<path d="M${x + 2} ${y + 8}q0-8 8-8h${wide - 20}q8 0 8 8v44l-20 14-8 26-22 6q-14 2-14-14Z" fill="#fff"/>` : `<rect x="${x + 2}" y="${y}" width="${wide - 4}" height="${tall}" rx="15" fill="${fill}"/>`;
    if (kind === "stain" && !after) out += `<path d="M${x + 4} ${y + 16}q${wide / 2 - 4} 16 ${wide - 8} 0v-8q0-8-10-8h${28 - wide}q-10 0-10 8Z" fill="#a8742e"/>`;
    x += wide;
  });
  return out;
}
