import type { Extra, Product, Section } from "@/lib/data/types";

/** What a guest picked for one dish. */
export type Choice = { portion?: string; extras?: string[]; color?: string };

/** The dish has something to pick before it goes to the cart. */
export const needsChoice = (product: Product) => Boolean(product.portions?.length || product.extras?.length || sizesOf(product).length || colorsOf(product).length);

/** Sizes a guest has to choose from: clothes and shoes with two or more of them. */
export const sizesOf = (product: Product) => (!product.portions?.length && (product.sizes?.length ?? 0) > 1 ? product.sizes : []);

/** Colours to choose from: two or more of them. */
export const colorsOf = (product: Product) => ((product.colors?.length ?? 0) > 1 ? product.colors : []);

/** Price of one portion with the discount of the dish. */
export function portionPrice(product: Product, portion: Extra) {
  if (!product.salePrice || !product.price || product.salePrice >= product.price) return portion.price;
  return Math.round((portion.price * product.salePrice) / product.price / 100) * 100;
}

/** Sizes in ml with the price of 1 ml and what a bigger size saves against the smallest one, in whole percent. */
export function unitPrices(product: Product) {
  const list = (product.portions ?? []).flatMap((portion) => {
    const ml = Number(/^(\d+(?:[.,]\d+)?)\s*ml(?: flakon)?$/i.exec(portion.name.trim())?.[1].replace(",", "."));
    return ml > 0 && portion.price > 0 ? [{ name: portion.name, ml, unit: portionPrice(product, portion) / ml }] : [];
  }).sort((a, b) => a.ml - b.ml);
  return list.map((one) => ({ ...one, unit: Math.round(one.unit), save: Math.max(0, Math.round((1 - one.unit / list[0].unit) * 100)) }));
}

/** Price of one piece with its portion and extras; null when the dish has no such choice. Used by the site and by the server. */
export function priceOf(product: Product, choice: Choice = {}): { price: number; meta: string } | null {
  const portions = product.portions ?? [];
  const portion = portions.length ? portions.find((item) => item.name === choice.portion) : undefined;
  const sizes = sizesOf(product);
  if (portions.length ? !portion : sizes.length ? !sizes.includes(choice.portion ?? "") : choice.portion) return null;
  // An older open page does not send the colour yet: the order still goes through, only without it.
  if (choice.color && !colorsOf(product).includes(choice.color)) return null;
  const names = [...new Set(choice.extras ?? [])];
  const extras = names.map((name) => product.extras?.find((item) => item.name === name));
  if (extras.some((item) => !item)) return null;
  const base = portion ? portionPrice(product, portion) : product.salePrice || product.price || 0;
  return { price: base + extras.reduce((sum, item) => sum + item!.price, 0), meta: [portion?.name ?? (sizes.length ? `O'lcham: ${choice.portion}` : ""), choice.color ? `Rang: ${choice.color}` : "", ...names.map((name) => `+ ${name}`)].filter(Boolean).join(", ") };
}

export const lineKey = (line: { id: string } & Choice) => [line.id, line.portion ?? "", line.color ?? "", ...(line.extras ?? []).slice().sort()].join("|");

/** One tile of the categories section. */
export type Category = { title: string; image: string; text?: string; hidden?: boolean; home?: boolean; sale?: boolean; /** The group the owner keeps it in, e.g. "Erkaklar"; seen only in the cabinet. */ parent?: string; /** A small picture the cabinet shows beside the name. */ icon?: string };

/** A table saved from Excel as CSV: name; category; price. */
export function readTable(text: string) {
  const rows = text.replace(/^\uFEFF/, "").split(/\r?\n/).map((line) => line.split(/[;\t]|,(?=\S)/).map((cell) => cell.trim().replace(/^"|"$/g, "")));
  return rows.flatMap(([name, category, price]) => {
    const cost = Number(String(price ?? "").replace(/[^\d]/g, ""));
    return name && cost ? [{ name, category: category || "Boshqa", price: cost }] : [];
  }).slice(0, 300);
}

export function readCategories(sections: Section[]): Category[] {
  const raw = sections.find((section) => section.type === "categories")?.data.items;
  if (typeof raw !== "string") return [];
  try {
    const list: unknown = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((item): item is Category => typeof item?.title === "string") : [];
  } catch {
    return [];
  }
}

/** Tiles of the section, then the categories that only dishes mention. */
export function allCategories(sections: Section[], products: Product[]): Category[] {
  const list = readCategories(sections);
  const known = new Set(list.map((item) => item.title));
  for (const product of products) {
    const title = product.category.trim() || "Boshqa";
    if (known.has(title)) continue;
    known.add(title);
    list.push({ title, image: product.image });
  }
  return list;
}

export const ICONS = ["🍔", "🍕", "🌯", "🌭", "🍟", "🍗", "🥤", "🍋", "☕", "🍵", "🍰", "🍦", "🥗", "🍲", "🍢", "🥟", "🐟", "🥐", "🍠", "🔥", "🍖", "🥪", "🥫", "🍽️"];
const GUESS: [RegExp, string][] = [[/issiq ichimlik/i, "☕"], [/bbq|barbek/i, "🍖"], [/sendvich|sandvich|toster/i, "🥪"], [/fast.?food/i, "🍔"], [/sous|sos\b/i, "🥫"], [/burger/i, "🍔"], [/pit+s|pizza/i, "🍕"], [/lavash|sendvich|shaurma|donar/i, "🌯"], [/hot.?dog/i, "🌭"], [/batat/i, "🍠"], [/fri|garnir|kartosh/i, "🍟"], [/tovuq|nagget|qanot/i, "🍗"], [/limon/i, "🍋"], [/qahva|coffee|kofe/i, "☕"], [/choy|matcha/i, "🍵"], [/ichimlik|kola|sharbat|shirin suv|muzli/i, "🥤"], [/muzqaymoq/i, "🍦"], [/desert|shirin|tort/i, "🍰"], [/salat/i, "🥗"], [/shash|kabob/i, "🍢"], [/manti|somsa/i, "🥟"], [/baliq|sushi/i, "🐟"], [/osh|sho.rva|taom/i, "🍲"], [/non|pishiriq/i, "🥐"], [/aksiya|kombo|set/i, "🔥"]];
/** The owner's choice, or the one the name suggests. */
export const iconOf = (category: Pick<Category, "title" | "icon">) => category.icon || GUESS.find(([test]) => test.test(category.title))?.[1] || "🍽️";
