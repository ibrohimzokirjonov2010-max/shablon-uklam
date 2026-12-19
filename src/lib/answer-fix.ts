/** Tidies what the owner said or typed: spelling, phone numbers, opening hours, payment names.
    Works by rules and a word list, without a server. The result is always shown for confirmation. */

const PROPER = ["Toshkent", "Samarqand", "Buxoro", "Andijon", "Namangan", "Farg'ona", "Qo'qon", "Xorazm", "Urganch", "Xiva", "Nukus", "Qarshi", "Termiz", "Jizzax", "Guliston", "Navoiy", "Marg'ilon", "Chirchiq", "Angren", "Olmaliq", "Qashqadaryo", "Surxondaryo", "Sirdaryo", "Qoraqalpog'iston", "O'zbekiston", "Chilonzor", "Yunusobod", "Mirzo", "Ulug'bek", "Yakkasaroy", "Shayxontohur", "Olmazor", "Sergeli", "Uchtepa", "Yashnobod", "Mirobod", "Bektemir", "Yangihayot", "Registon", "Click", "Payme", "Uzum", "Uzcard", "Humo", "Visa", "Mastercard", "Telegram", "Instagram", "Yandex"];
const WORDS = ["bo'ylab", "bo'yicha", "bepul", "pullik", "viloyat", "viloyatlar", "viloyatlarga", "viloyatlarda", "shahar", "shahri", "shahrida", "tuman", "tumani", "ko'cha", "ko'chasi", "kvartal", "mavze", "mavzesi", "dahasi", "mahalla", "mahallasi", "yonida", "yaqinida", "ro'parasida", "orqasida", "bozor", "bozori", "metro", "bekati", "mo'ljal", "yetkazib", "yetkazish", "yetkazamiz", "beramiz", "berish", "kuryer", "pochta", "orqali", "ichida", "kunda", "soatda", "buyurtma", "buyurtmadan", "olib", "ketish", "naqd", "karta", "pul", "to'lov", "bilan", "faqat", "hammasi", "barchasi", "so'm", "ming", "million", "gacha", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba", "har", "kuni", "dam", "olish", "kiyim", "kiyimlar", "kiyimi", "erkaklar", "ayollar", "bolalar", "poyabzal", "oyoq", "aksessuar", "aksessuarlar", "ko'ylak", "ko'ylaklar", "shim", "kurtka", "palto", "sumka", "sumkalar", "atir", "atirlar", "parfyumeriya", "kosmetika", "telefon", "telefonlar", "maishiy", "texnika", "mebel", "oziq", "ovqat", "shirinlik", "shirinliklar", "gullar", "kitob", "kitoblar", "sotamiz", "sotaman", "moviy", "yashil", "qizil", "sariq", "pushti", "binafsha", "jigarrang", "qora", "to'q", "ko'k", "kerak", "bo'lsin", "keyinroq", "hozircha", "logotip"];
/** Everyday words close to a listed one; they must stay as they are. */
const KEEP = new Set(["yonda", "shimi", "kuni", "kunlik", "ikki", "uchun", "olti", "besh", "gilam", "gilamlar", "katta", "kichik", "kitobi", "bolam", "telefoni", "karta", "kartasi", "metr", "juda", "hamma", "barcha", "olish", "sotish", "bepulmi"]);

const plain = (text: string) => text.toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/'/g, "");
const LIST = [...PROPER, ...WORDS].map((word) => [plain(word), word] as const);

/** Edits between two words; swapped neighbours count once. */
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const same = a[i - 1] === b[j - 1] ? 0 : 1;
    rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + same);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
  }
  return rows[a.length][b.length];
}

export function fixSpelling(text: string) {
  const fixed = text.replace(/[‘’ʻʼ`´]/g, "'").replace(/[\p{L}']+/gu, (word) => {
    const key = plain(word);
    if (key.length < 3 || /[а-яё]/i.test(word)) return word;
    const exact = LIST.find(([item]) => item === key);
    if (exact) return exact[1];
    if (key.length < 5 || KEEP.has(key)) return word;
    const limit = key.length >= 7 ? 2 : 1;
    let best: readonly [string, string] | null = null;
    let score = limit + 1;
    for (const item of LIST) {
      if (Math.abs(item[0].length - key.length) > limit || item[0].length < 5) continue;
      const next = distance(key, item[0]);
      if (next < score) { best = item; score = next; }
    }
    return best ? best[1] : word;
  });
  return fixed.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").replace(/,(?=\S)/g, ", ").trim();
}

const SHORT = new Set(["va", "bu", "uy", "ta", "da", "ga"]);

/** True when every word is a listed one, spelled right: nothing for the AI to do. */
export function allKnown(text: string) {
  const words = text.match(/[\p{L}'‘’ʻʼ`´]+/gu) ?? [];
  return words.every((word) => { const key = plain(word); return SHORT.has(key) || KEEP.has(key) || LIST.some(([item]) => item === key); });
}

const ONES: Record<string, number> = { nol: 0, bir: 1, ikki: 2, uch: 3, tort: 4, besh: 5, olti: 6, yetti: 7, sakkiz: 8, toqqiz: 9 };
const TENS: Record<string, number> = { on: 10, yigirma: 20, ottiz: 30, qirq: 40, ellik: 50, oltmish: 60, yetmish: 70, sakson: 80, toqson: 90 };

const NUMBERS = [...Object.keys(ONES), ...Object.keys(TENS)];

/** One slip in a longer number word is forgiven: "sakiz" → "sakkiz". */
function numberWord(key: string) {
  if (key in ONES || key in TENS || key.length < 4) return key;
  return NUMBERS.find((item) => item.length >= 5 && distance(key, item) === 1) ?? key;
}

/** "to'qson uch, besh yuz ellik besh" → "93 555". Digits stay as they are. */
export function wordsToDigits(text: string) {
  const out: string[] = [];
  let value = 0;
  let level = 0; // 3: hundreds said, 2: tens said, 1: ones said, 0: nothing yet
  const flush = () => { if (level) out.push(String(value)); value = 0; level = 0; };
  for (const part of text.split(/[\s,]+/)) {
    const stem = plain(part).replace(/(dan|gacham?|ga)$/, "");
    const tail = plain(part).slice(stem.length);
    const key = numberWord(stem);
    if (key === "yuz") { if (level === 1 && value < 10) value *= 100; else { flush(); value = 100; } level = 3; }
    else if (key in TENS) { if (level !== 3) flush(); value += TENS[key]; level = 2; }
    else if (key in ONES) { if (level === 1) flush(); value += ONES[key]; level = 1; if (!ONES[key]) flush(); }
    else { flush(); out.push(part); continue; }
    if (tail) { flush(); out.push(tail); }
  }
  flush();
  return out.join(" ");
}

/** "90 123 45 67" or "+998901234567" → "+998 90 123 45 67". Empty when the number is incomplete. */
export function readPhone(text: string) {
  const digits = wordsToDigits(text).replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("998") ? digits.slice(3) : digits;
  return local.length === 9 ? `+998 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5, 7)} ${local.slice(7)}` : "";
}

const DAYS: [RegExp, string][] = [[/yakshanba/, "Yakshanba"], [/dushanba|\bdush\b/, "Dushanba"], [/seshanba/, "Seshanba"], [/chorshanba/, "Chorshanba"], [/payshanba/, "Payshanba"], [/\bjuma/, "Juma"], [/\bshanba/, "Shanba"]];

/** "9 dan 10 gacham" → "09:00 – 22:00". Empty when there are no two clear times. */
export function readHours(text: string) {
  const clean = wordsToDigits(fixSpelling(text)).toLowerCase();
  if (/24\s*soat|kecha-?\s*yu\s*-?kunduz|24\s*\/\s*7/.test(clean)) return "24 soat ochiq";
  const times = [...clean.matchAll(/(\d{1,2})(?:\s*[:.]\s*(\d{2}))?/g)].map((item) => [Number(item[1]), Number(item[2] ?? 0)]).filter(([hour, minute]) => hour <= 24 && minute < 60);
  if (times.length !== 2) return "";
  const [from, to] = times;
  // Do'kon ertalab ochilib kechqurun yopiladi: "9 dan 10 gacha" — bu 22:00.
  if (to[0] <= 12 && to[0] - from[0] < 4) to[0] += 12;
  if (to[0] > 24) return "";
  const show = ([hour, minute]: number[]) => `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const days = DAYS.map(([words, name]) => [clean.search(words), name] as const).filter(([at]) => at >= 0).sort((a, b) => a[0] - b[0]).map(([, name]) => name);
  const prefix = /har\s*kuni/.test(clean) ? "Har kuni: " : days.length === 2 ? `${days[0]} – ${days[1]}: ` : days.length === 1 && !/dam/.test(clean) ? `${days[0]}: ` : "";
  const rest = /dam/.test(clean) && days.length === 1 ? `, ${days[0].toLowerCase()} dam olish` : "";
  return `${prefix}${show(from)} – ${show(to)}${rest}`;
}

const PAYMENTS: [RegExp, string][] = [[/click|klik/, "Click"], [/payme|peyme|paymi/, "Payme"], [/uzum/, "Uzum"], [/uzcard/, "Uzcard"], [/humo/, "Humo"], [/visa/, "Visa"], [/mastercard/, "Mastercard"], [/karta|plastik/, "Karta"], [/naqd|naxt|naqt/, "naqd"]];

/** Payment methods named in the answer, in one spelling. */
export function readPayments(text: string) {
  const clean = fixSpelling(text).toLowerCase();
  return PAYMENTS.filter(([words]) => words.test(clean)).map(([, name]) => name);
}

export const joinWords = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} va ${items.at(-1)}`);

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The tidy form of an answer to one question. Empty: the answer can't be used, ask again. */
export function fixAnswer(id: string, raw: string) {
  const text = raw.trim();
  if (id === "name") return capital(text.replace(/\s+/g, " "));
  if (id === "phone") return readPhone(text);
  if (id === "hours") return readHours(text);
  if (id === "pay") return capital(joinWords(readPayments(text)));
  return capital(fixSpelling(text));
}

/** True when the tidy form says something other than what was typed, beyond letter case and spaces. */
export function needsCheck(id: string, raw: string, fixed: string) {
  const bare = (text: string) => text.toLowerCase().replace(/^\+?998/, "").replace(/[\s.,:–-]/g, "");
  return id === "phone" ? raw.replace(/\D/g, "").length < 9 : bare(raw) !== bare(fixed);
}
