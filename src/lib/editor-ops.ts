import type { Product, Section, SiteStyle } from "@/lib/data/types";

/**
 * The AI Editor's change format. The AI proposes operations, the page applies them to a copy for the preview,
 * and only the owner's "Qo'llash" puts the copy into the site. The same format serves the rules used without AI.
 */

export type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
export type Op = { path: string; value: string | number | boolean | string[] };
export type Proposal = { status: "ready" | "needs_clarification" | "not_possible"; operations: Op[]; question_uz: string; options_uz: string[]; summary_uz: string[] };

const TEXT_FIELDS = ["logoText", "button", "eyebrow", "title", "text", "button2", "copyright", "hours"];
const SECTIONS = ["header", "hero", "products", "about", "contact", "footer", "features", "categories", "faq"];
const FONTS = ["Inter", "Montserrat", "Playfair", "Manrope"];
const HEX = /^#[0-9a-f]{6}$/i;

/** What the AI sees: texts, colours, order and products, without pictures or long data. */
export function snapshotOf(site: Site) {
  return {
    sections: site.sections.map((section) => ({
      id: section.id, type: section.type, hidden: section.hidden,
      texts: Object.fromEntries(Object.entries(section.data).filter(([key, value]) => TEXT_FIELDS.includes(key) && typeof value === "string" && value.length < 400)),
    })),
    style: { primary: site.style.primary, heroColor: site.style.heroColor, page: site.style.page ?? "#FFFFFF", font: site.style.font, radius: site.style.radius, buttonStyle: site.style.buttonStyle },
    products: site.products.map((product) => ({ name: product.name, category: product.category, price: product.hidePrice ? null : product.price })),
  };
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Applies the operations it understands; the rest are listed as skipped. */
export function applyOps(site: Site, ops: Op[]): { site: Site; skipped: string[] } {
  let sections = site.sections.map((section) => ({ ...section, data: { ...section.data } }));
  let style: SiteStyle = { ...site.style };
  let products = site.products.map((product) => ({ ...product }));
  const skipped: string[] = [];
  for (const op of ops) {
    const parts = op.path.split(".");
    if (parts[0] === "text" && parts.length === 3 && SECTIONS.includes(parts[1]) && TEXT_FIELDS.includes(parts[2]) && typeof op.value === "string") {
      const section = sections.find((one) => one.type === parts[1]);
      if (section) { section.data[parts[2]] = op.value.slice(0, 400); continue; }
    }
    if (parts[0] === "style" && parts.length === 2) {
      const key = parts[1];
      if ((key === "primary" || key === "heroColor" || key === "page") && typeof op.value === "string" && HEX.test(op.value)) { style = { ...style, [key]: op.value }; continue; }
      if (key === "font" && typeof op.value === "string" && FONTS.includes(op.value)) { style = { ...style, font: op.value as SiteStyle["font"] }; continue; }
      if (key === "radius" && typeof op.value === "number") { style = { ...style, radius: Math.max(0, Math.min(28, Math.round(op.value))) }; continue; }
      if (key === "buttonStyle" && (op.value === "solid" || op.value === "outline" || op.value === "pill")) { style = { ...style, buttonStyle: op.value }; continue; }
    }
    if (parts[0] === "section" && parts[1] === "order" && Array.isArray(op.value)) {
      const ids = op.value.filter((id) => sections.some((section) => section.id === id));
      const rest = sections.filter((section) => !ids.includes(section.id));
      const ordered = [...ids.map((id) => sections.find((section) => section.id === id)!), ...rest];
      const header = ordered.filter((section) => section.type === "header");
      const footer = ordered.filter((section) => section.type === "footer");
      sections = [...header, ...ordered.filter((section) => section.type !== "header" && section.type !== "footer"), ...footer];
      continue;
    }
    if (parts[0] === "section" && parts.length === 3 && parts[2] === "hidden" && typeof op.value === "boolean") {
      const section = sections.find((one) => one.id === parts[1]);
      // Aloqa va pastki qism faqat egasining aniq so'rovi bilan yashiriladi: AI buni o'zi qilmaydi.
      if (section && !(op.value && (section.type === "contact" || section.type === "footer" || section.type === "header"))) { section.hidden = op.value; continue; }
    }
    if (parts[0] === "product" && parts.length >= 3) {
      const field = parts[parts.length - 1];
      const name = parts.slice(1, -1).join(".");
      const matches = products.filter((product) => same(product.name, name) || same(product.category, name) || product.name.toLowerCase().includes(name.toLowerCase()));
      if (matches.length && field === "order" && typeof op.value === "number") {
        const rest = products.filter((product) => !matches.includes(product));
        const at = Math.max(0, Math.min(rest.length, Math.round(op.value) - 1));
        products = [...rest.slice(0, at), ...matches, ...rest.slice(at)];
        continue;
      }
      if (matches.length === 1 && field === "price" && typeof op.value === "number" && op.value > 0) {
        matches[0].price = Math.round(op.value);
        matches[0].hidePrice = false;
        continue;
      }
    }
    skipped.push(op.path);
  }
  // Kategoriyalar ham mahsulotlar tartibida turadi.
  const categories = sections.find((section) => section.type === "categories");
  if (categories && typeof categories.data.items === "string") {
    try {
      const items = JSON.parse(categories.data.items) as { title: string; image: string }[];
      const order = [...new Set(products.map((product) => product.category))];
      categories.data.items = JSON.stringify([...items].sort((a, b) => (order.indexOf(a.title) + 1 || 99) - (order.indexOf(b.title) + 1 || 99)));
    } catch { /* leave as is */ }
  }
  return { site: { sections, style, products }, skipped };
}

const COLORS: [RegExp, string, string][] = [
  [/qora|чёрн|черн|black/i, "#111111", "qora"], [/to'?q sariq|apelsin|orange|оранж/i, "#F97316", "to'q sariq"], [/sariq|yellow|жёлт|желт/i, "#F5B301", "sariq"], [/qizil|red|красн/i, "#E11D2A", "qizil"],
  [/yashil|green|зелён|зелен/i, "#16A34A", "yashil"], [/havorang|moviy|ko'?k|blue|син/i, "#2563EB", "ko'k"], [/binafsha|siyohrang|purple|фиолет/i, "#7C3AED", "binafsha"], [/pushti|pink|розов/i, "#EC4899", "pushti"],
  [/jigarrang|qahvarang|brown|коричн/i, "#7A4420", "jigarrang"], [/oq|white|бел/i, "#FFFFFF", "oq"],
];

/** Without AI: a few clear requests are understood by rules; everything else gets an honest answer. */
export function ruleEdit(request: string, site: Site): Proposal {
  const text = request.toLowerCase();
  const operations: Op[] = [];
  const summary: string[] = [];
  if (/rang/i.test(text)) {
    const found = COLORS.map(([test, hex, name]) => ({ at: text.search(test), hex, name })).filter((one) => one.at >= 0).sort((a, b) => a.at - b.at);
    if (found.length >= 2) {
      operations.push({ path: "style.heroColor", value: found[0].hex }, { path: "style.primary", value: found[1].hex });
      summary.push(`Asosiy fon ${found[0].name}, tugmalar ${found[1].name} bo'ldi`);
    } else if (found.length === 1) {
      operations.push({ path: "style.primary", value: found[0].hex });
      summary.push(`Asosiy rang ${found[0].name} bo'ldi`);
    }
  }
  const first = /(.+?)(?:ni|larni)?\s+(?:birinchi|eng yuqori|boshiga|tepaga|1-)\s*(?:o'?ringa|o'rin|qatorga)?/i.exec(request);
  if (first) {
    const target = first[1].replace(/^.*\s(?=\S+$)/, "").replace(/(lar)?(ni)?$/i, "");
    const hit = site.products.find((product) => product.name.toLowerCase().includes(target.toLowerCase()) || product.category.toLowerCase().includes(target.toLowerCase()));
    if (target.length > 2 && hit) {
      const name = site.products.filter((product) => product.category === hit.category).length > 1 && hit.category.toLowerCase().includes(target.toLowerCase()) ? hit.category : hit.name;
      operations.push({ path: `product.${name}.order`, value: 1 });
      summary.push(`${name} birinchi o'ringa chiqdi`);
    }
  }
  const quoted = /["“«']([^"”»']{3,60})["”»']/.exec(request);
  if (quoted && /sarlavha|nom|matn/i.test(text)) {
    operations.push({ path: /matn/i.test(text) && !/sarlavha/i.test(text) ? "text.hero.text" : "text.hero.title", value: quoted[1] });
    summary.push(`Bosh sahifa ${/matn/i.test(text) && !/sarlavha/i.test(text) ? "matni" : "sarlavhasi"}: "${quoted[1]}"`);
  }
  if (operations.length) return { status: "ready", operations, question_uz: "", options_uz: [], summary_uz: summary };
  return {
    status: "not_possible", operations: [], options_uz: [], summary_uz: [],
    question_uz: "AI hozir ulanmagan. Hozircha shu buyruqlarni tushunaman: \"ranglarni qora va sariq qil\", \"burgerlarni birinchi o'ringa chiqar\", \"sarlavhani \\\"Yangi nom\\\" qil\". Boshqa o'zgarishni muharrirda qo'lda qilasiz.",
  };
}
