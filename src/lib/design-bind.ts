import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money, type Currency } from "@/lib/format";
import { portionPrice, unitPrices } from "@/lib/goods";
import { cleanPhone, showPhone } from "@/lib/phone";
import { readJson } from "@/lib/section-presets";
import { honest } from "@/lib/design-honest";

/**
 * Puts the owner's facts into one of the 40 drawn designs (public/designs/<id>.json).
 * The design files are made by design-src/tools/convert.py, which also marks the places used here.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };

export type Facts = {
  name: string; logo: string; phone: string; tel: string; address: string; hours: string;
  telegram: string; instagram: string; title: string; text: string; image: string; about: string; button: string;
  products: Product[]; service: boolean; delivery: boolean; pickup: boolean; currency?: Currency;
};

const handle = (value: string) => value.trim().replace(/^https?:\/\/(www\.)?(t\.me|telegram\.me|instagram\.com)\//i, "").replace(/^@/, "").replace(/\/.*$/, "");

export function factsOf(site: Site): Facts {
  const of = (type: Section["type"]) => site.sections.find((section) => section.type === type);
  const header = of("header")?.data ?? {};
  const hero = of("hero")?.data ?? {};
  const contact = of("contact")?.data ?? {};
  const about = of("about");
  const footer = of("footer")?.data ?? {};
  const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const socials = readJson<{ id: string; url: string; on: boolean }[]>(footer.socials, []);
  const raw = cleanPhone(str(contact.phone) || str(header.phone)) ?? "";
  const telegram = handle(str(contact.telegram)) || handle(socials.find((one) => one.id === "telegram" && one.on)?.url ?? "");
  const instagram = handle(str(contact.instagram)) || handle(socials.find((one) => one.id === "instagram" && one.on)?.url ?? "");
  const products = site.products.filter((product) => product.active && !product.draft).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const service = site.sections.some((section) => section.type === "products" && section.data.cardStyle === "service");
  return {
    name: str(header.logoText) || "Mening saytim",
    logo: str(header.logoImage).startsWith("data:") || /^https?:/.test(str(header.logoImage)) ? str(header.logoImage) : "",
    phone: raw ? showPhone(raw) : "",
    tel: raw,
    address: str(contact.address),
    hours: str(contact.hours),
    telegram,
    instagram,
    title: str(hero.title),
    text: str(hero.text),
    image: str(hero.image),
    about: about && !about.hidden ? str(about.data.text) : "",
    button: str(hero.button) || str(header.button),
    products,
    service,
    delivery: JSON.stringify(of("features")?.data ?? "").includes("truck"),
    pickup: Boolean(site.style.checkout?.pickup),
    currency: site.style.currency,
  };
}

const SEP = /^[\s·|•,/–\-—:;]*$/;
const hasMedia = (el: Element) => /^(IMG|SVG|INPUT|TEXTAREA|SELECT|VIDEO|svg)$/.test(el.tagName) || Boolean(el.querySelector("img,svg,input,textarea,select,video")) || Boolean((el as HTMLElement).style?.backgroundImage);

/** Removes an element and, upwards, every box that has nothing left to show. */
function drop(el: Element | null) {
  if (!el?.parentElement) return;
  let parent: Element | null = el.parentElement;
  el.remove();
  while (parent && parent.parentElement && !parent.hasAttribute("data-dz-root") && !/^(SECTION|HEADER|FOOTER)$/.test(parent.tagName)) {
    const text = (parent.textContent ?? "").trim();
    if (text && !SEP.test(text)) break;
    if (hasMedia(parent) || parent.querySelector("[data-f]")) break;
    const up: Element | null = parent.parentElement;
    parent.remove();
    parent = up;
  }
  if (parent) tidy(parent);
}

/** Separators left alone at the start, the end or twice in a row go. */
function tidy(box: Element) {
  const nodes = Array.from(box.childNodes);
  const visible = (node: ChildNode) => (node.nodeType === 3 ? (node.textContent ?? "").trim() !== "" : node.nodeType === 1);
  const isSep = (node: ChildNode) => (node.nodeType === 3 ? SEP.test(node.textContent ?? "") && (node.textContent ?? "").trim() !== "" : node.nodeType === 1 && !hasMedia(node as Element) && SEP.test(node.textContent ?? "") && (node.textContent ?? "").trim() !== "");
  const shown = nodes.filter(visible);
  shown.forEach((node, index) => {
    if (!isSep(node)) return;
    const before = shown.slice(0, index).reverse().find((one) => one.isConnected);
    const after = shown[index + 1];
    if (!before || !after || isSep(before) || isSep(after)) node.remove();
  });
}

/** The currency of the design being filled; bindDesign sets it before it fills anything. */
let currency: Currency | undefined;
const priceText = (product: Product) => {
  if (product.hidePrice) return "Narxini so'rang";
  // several sizes: the smallest price, "200 000 so'mdan"
  if (product.portions?.length) return `${money(Math.min(...product.portions.map((one) => portionPrice(product, one))), currency)}dan`;
  if (!product.price) return "Narxini so'rang";
  const sale = Boolean(product.salePrice && product.salePrice < product.price);
  return `${money(sale ? product.salePrice! : product.price, currency)}${product.from && !sale ? " dan" : ""}`;
};
/** What the search box of a design looks through. */
const findText = (product: Product) => [product.name, product.brand, product.category, product.volume, ...(product.tags ?? [])].filter(Boolean).join(" ").toLowerCase().replace(/['‘’ʻʼ`]/g, "");

/** Scent families, found in the tags, the description and the name the owner wrote. */
export const SCENTS: [string, string, RegExp][] = [
  ["gulli", "Gulli", /gulli|atirgul|yasmin|pion|iris|lavanda|binafsha|floral/],
  ["sitrus", "Sitrusli", /sitrus|limon|bergamot|apelsin|mandarin|greyp/],
  ["yogoch", "Yog'ochli", /yogoch|sandal|sadr|kedr|oud|pachuli|vetiver/],
  ["shirin", "Shirin va iliq", /shirin|vanil|karamel|shokolad|qahva|amber|tonka|sharqona/],
  ["toza", "Toza va salqin", /toza|salqin|dengiz|yalpiz|mushk|akva|yangi hid/],
];
const scentsOf = (product: Product) => {
  const text = `${findText(product)} ${product.description ?? ""}`.toLowerCase().replace(/['‘’ʻʼ`]/g, "");
  return SCENTS.filter(([, , test]) => test.test(text)).map(([id]) => id);
};
/** "Razliv, 10 / 20 ml" or "Butun flakon, 100 ml". */
const amountText = (product: Product) => {
  const sizes = (product.portions ?? []).map((one) => /^(\d+)\s*ml$/i.exec(one.name.trim())?.[1]).filter(Boolean);
  if (sizes.length) return `Razliv, ${sizes.join(" / ")} ml`;
  return product.volume ? `Butun flakon, ${product.volume}` : product.concentration ?? "";
};

function fillItem(item: Element, product: Product) {
  item.setAttribute("data-pid", product.id);
  item.setAttribute("data-q", findText(product));
  item.setAttribute("data-scents", scentsOf(product).join(" "));
  if (item.hasAttribute("data-act-item")) item.setAttribute("data-a", "add");
  item.querySelectorAll("[data-r]").forEach((el) => {
    const role = el.getAttribute("data-r");
    if (role === "name") el.textContent = product.name;
    else if (role === "price") el.textContent = priceText(product);
    else if (role === "old") {
      if (!product.hidePrice && product.salePrice && product.salePrice < product.price) el.textContent = money(product.price, currency);
      else el.remove();
    } else if (role === "desc") {
      const text = product.description?.trim() || [product.brand, product.portions?.length ? product.portions.map((one) => one.name).join(", ") : product.volume].filter(Boolean).join(" · ");
      if (text) el.textContent = text;
      else el.remove();
    } else if (role === "brand" || role === "amount") {
      const text = role === "brand" ? product.brand?.trim() : amountText(product);
      if (text) el.textContent = text;
      else el.remove();
    } else if (role === "dur") {
      if (product.minutes) el.textContent = `${product.minutes} daqiqa`;
      else el.remove();
    } else if (role === "sizes") {
      const values = product.sizes?.length ? product.sizes : product.volume ? [product.volume] : [];
      const chip = el.querySelector("[data-chip]");
      if (!values.length || !chip) { el.remove(); return; }
      chip.remove();
      for (const value of values.slice(0, 6)) {
        const one = chip.cloneNode(true) as Element;
        one.textContent = value;
        el.appendChild(one);
      }
    } else if (role === "img") {
      const box = el as HTMLElement;
      if (!product.image) {
        // no photo yet: the drawn picture stays, an empty frame shows the first letter of the name
        if (!box.hasAttribute("data-art")) {
          box.innerHTML = "";
          const letter = box.ownerDocument.createElement("span");
          letter.textContent = product.name.trim().charAt(0).toUpperCase();
          letter.setAttribute("aria-hidden", "true");
          letter.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:inherit;font-size:44px;font-weight:700;opacity:.35";
          box.appendChild(letter);
        }
        return;
      }
      // a drawn picture (bottle, garment) makes way for the photo; badges on it stay
      if (box.hasAttribute("data-art")) box.querySelectorAll("svg").forEach((svg) => { const hold = svg.closest("a,button"); if (!hold || !box.contains(hold)) svg.remove(); });
      else box.innerHTML = "";
      box.style.backgroundImage = `url("${product.image.replace(/"/g, "%22")}")`;
      box.style.backgroundSize = "cover";
      box.style.backgroundPosition = "center";
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", product.name);
    } else if (role === "act") {
      el.setAttribute("data-a", "add");
      el.setAttribute("data-pid", product.id);
    }
  });
}

const picture = (el: HTMLElement, src: string, label: string) => {
  el.innerHTML = "";
  el.style.backgroundImage = `url("${src.replace(/"/g, "%22")}")`;
  el.style.backgroundSize = "cover";
  el.style.backgroundPosition = "center";
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", label);
};

const LINKS: [RegExp, string][] = [
  [/telegram|bot\b|botda/i, "tg"],
  [/instagram/i, "ig"],
  [/\+998|qo'ng'iroq|call-markaz|telefon/i, "tel"],
  [/savat/i, "cart"],
  [/kabinet|sevimli|profil|qidir/i, "none"],
  [/^do'kon$|^ish vaqti$|aloqa|manzil|xarita|filial|yo'l|qanday borish/i, "contact"],
];

/** Many drawings have no place for the address or the phone; the owner's contacts then get a plain block of their own. */
function contactBlock(root: Element, facts: Facts) {
  const rows: [string, string, string][] = [];
  if (facts.address) rows.push(["Manzil", facts.address, ""]);
  if (facts.phone) rows.push(["Telefon", facts.phone, `tel:${facts.tel}`]);
  if (facts.hours) rows.push(["Ish vaqti", facts.hours, ""]);
  if (facts.telegram) rows.push(["Telegram", `@${facts.telegram}`, `https://t.me/${facts.telegram}`]);
  if (facts.instagram) rows.push(["Instagram", `@${facts.instagram}`, `https://instagram.com/${facts.instagram}`]);
  if (facts.delivery) rows.push(["Yetkazib berish", "Manzilingizga yetkazamiz", ""]);
  const shown = Array.from(root.querySelectorAll("section, footer")).filter((one) => !one.querySelector("[data-hero]")).map((one) => one.textContent ?? "").join(" ");
  const need = (facts.phone && !shown.includes(facts.phone)) || (facts.address && !shown.includes(facts.address));
  if (!need || !rows.length) return;
  const doc = root.ownerDocument;
  const box = doc.createElement("section");
  box.setAttribute("data-contact", "");
  const title = doc.createElement("h2");
  title.textContent = "Biz bilan bog'laning";
  const list = doc.createElement("div");
  rows.forEach(([label, text, href]) => {
    const row = doc.createElement(href ? "a" : "div");
    if (href) { row.setAttribute("href", href); row.setAttribute("data-a", "link"); if (!href.startsWith("tel")) { row.setAttribute("target", "_blank"); row.setAttribute("rel", "noopener"); } }
    const small = doc.createElement("small");
    small.textContent = label;
    const strong = doc.createElement("b");
    strong.textContent = text;
    row.append(small, strong);
    list.append(row);
  });
  box.append(title, list);
  const foot = Array.from(root.querySelectorAll("footer")).pop();
  if (foot?.parentElement) foot.parentElement.insertBefore(box, foot);
  else { let page: Element = root; while (page.children.length === 1) page = page.children[0]; page.append(box); }
}

/** Puts the owner's facts into a design page. Runs in the browser only. */
export function bindDesign(html: string, given: Facts, texts: Record<string, string>, editing: boolean) {
  const facts = given;
  currency = facts.currency;
  const doc = new DOMParser().parseFromString(`<div data-dz-root>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild as HTMLElement;

  // Texts the owner changed or hid in the editor.
  root.querySelectorAll("[data-t]").forEach((el) => {
    const id = el.getAttribute("data-t")!;
    if (!(id in texts)) return;
    if (texts[id].trim()) el.textContent = texts[id];
    else if (editing) el.setAttribute("data-off", "");
    else drop(el);
  });
  // Blocks shown only when the owner's goods fill them are not a sample shop's promise, so they step aside here.
  const real = Array.from(root.querySelectorAll("[data-scent-box],[data-portions]")).map((el) => { const place = doc.createComment(""); el.replaceWith(place); return [place, el] as const; });
  honest(root, texts, drop);
  real.forEach(([place, el]) => place.replaceWith(el));
  const value: Record<string, string> = { name: facts.name, phone: facts.phone, addr: facts.address, hours: facts.hours, tg: facts.telegram ? `@${facts.telegram}` : "", ig: facts.instagram ? `@${facts.instagram}` : "" };

  root.querySelectorAll("[data-f]").forEach((el) => {
    const field = el.getAttribute("data-f")!;
    const text = value[field];
    if (text) {
      // the drawing already has its own "@" before some of the names
      const before = el.previousSibling;
      el.textContent = before?.nodeType === 3 && /@\s*$/.test(before.textContent ?? "") ? text.replace(/^@/, "") : text;
      return;
    }
    drop(el.closest(`[data-need~="${field}"]`) ?? el);
  });
  root.querySelectorAll("[data-need]").forEach((el) => {
    if (!el.isConnected) return;
    const missing = el.getAttribute("data-need")!.split(" ").some((field) => !value[field]);
    if (missing && !el.querySelector("[data-f]")) drop(el);
  });
  if (facts.logo) {
    const first = root.querySelector("header [data-f='name']") ?? root.querySelector("[data-f='name']");
    if (first) {
      const img = doc.createElement("img");
      img.src = facts.logo;
      img.alt = facts.name;
      img.setAttribute("style", "height:1.5em;width:auto;vertical-align:middle;margin-right:.35em;display:inline-block;border-radius:6px");
      first.parentElement?.insertBefore(img, first);
    }
  }

  // Hero
  // The drawn headline stays unless the owner (or AI with the owner's facts) wrote one.
  const title = root.querySelector("[data-hero='title']");
  if (title && facts.title && facts.title !== facts.name) title.textContent = facts.title;
  const lead = root.querySelector("[data-hero='text']");
  if (lead) {
    if (facts.text) lead.textContent = facts.text;
  }
  // no cover photo yet: the first product photo stands in, so the big frame is never empty
  const cover = facts.image || facts.products.find((product) => product.image)?.image || "";
  root.querySelectorAll<HTMLElement>("[data-hero='img']").forEach((el) => { if (cover) picture(el, cover, facts.name); });

  root.querySelectorAll("[data-about]").forEach((el) => {
    if (facts.about) el.textContent = facts.about;
    else drop(el);
  });

  // "Yetkazib berish | Olib ketish" at the top says only what the owner does
  root.querySelectorAll("[data-t]").forEach((el) => {
    const text = (el.textContent ?? "").trim();
    if (el.closest("section,footer,[data-contact]")) return;
    if ((text === "Yetkazib berish" && !facts.delivery) || (text === "Olib ketish" && !facts.pickup)) el.remove();
  });

  // Search boxes look through the goods
  root.querySelectorAll("input").forEach((input) => {
    if (input.closest("footer") || input.type === "tel" || input.type === "email") return;
    if (input.type === "search" || /yoki|nima kerak|quloqchin|lavash/i.test(input.placeholder)) {
      input.setAttribute("data-search", "");
      input.setAttribute("placeholder", facts.service ? "Xizmatni qidirish" : "Qidirish");
      if (!input.getAttribute("aria-label")) input.setAttribute("aria-label", "Qidirish");
    }
  });
  root.querySelectorAll("a[aria-label='Qidirish']").forEach((el) => { if (!el.querySelector("svg")) el.remove(); });

  // "Bugun | Ertaga", "Men uchun | Bolam uchun": a tap chooses one, the choice goes with the request
  const CHOICE = /^(Bugun|Ertaga|Shanba|Yakshanba|Men( uchun)?|Bolam( uchun)?|(Butun )?[Oo]ila)$|^(Bugun|Dush|Sesh|Chor|Pay|Juma|Shan|Yak) ?\d{1,2}$/;
  root.querySelectorAll<HTMLElement>("button, span[data-t]").forEach((el) => {
    if (el.closest("button") !== (el.tagName === "BUTTON" ? el : null) || !CHOICE.test((el.textContent ?? "").replace(/\s+/g, " ").trim())) return;
    const row = el.parentElement!;
    const mates = Array.from(row.children).filter((one) => CHOICE.test((one.textContent ?? "").replace(/\s+/g, " ").trim()));
    if (mates.length < 2) return;
    // the drawn choice is the one that looks different from the rest
    const looks = mates.map((one) => (one as HTMLElement).style.background || (one as HTMLElement).style.backgroundColor);
    const on = Math.max(0, looks.findIndex((look) => looks.filter((other) => other === look).length === 1));
    row.setAttribute("data-s-on", mates[on].getAttribute("style") ?? "");
    row.setAttribute("data-s-off", mates[on ? 0 : 1].getAttribute("style") ?? "");
    el.setAttribute("data-a", "pick");
    if (mates[on] === el) el.setAttribute("data-on", "1");
    if (el.tagName !== "BUTTON") { el.setAttribute("role", "button"); el.setAttribute("tabindex", "0"); }
  });

  // Goods and services. Lists drawn side by side in one block share the goods (by category when there are
  // several), so nothing is shown twice there; separate blocks each show the goods again.
  const lists = Array.from(root.querySelectorAll("[data-list]"));
  let biggest: Element | null = null;
  lists.forEach((list) => { if (!biggest || Number(list.getAttribute("data-list")) > Number(biggest.getAttribute("data-list"))) biggest = list; });
  const blockOf = (list: Element) => list.closest("section") ?? list.parentElement;
  const groups = new Map<Element | null, Element[]>();
  lists.forEach((list) => groups.set(blockOf(list), [...(groups.get(blockOf(list)) ?? []), list]));
  const categories = [...new Set(facts.products.map((product) => product.category).filter(Boolean))];
  const isHead = (el: Element) => /^H[2-5]$/.test(el.tagName);
  const fill = (list: Element, cats: string[], room: number, from: Product[] = facts.products) => {
    const item = list.querySelector("[data-item]");
    if (!item) return;
    const products = cats.length ? from.filter((product) => cats.includes(product.category)) : from;
    if (!products.length) { drop(list); return; }
    // a list with its own headings inside (a price table) gets one heading per category
    const heads = Array.from(list.querySelectorAll(":scope > [data-head]"));
    const head = heads[0]?.cloneNode(true) as Element | undefined;
    heads.forEach((one) => one.remove());
    const place = item.nextSibling;
    item.remove();
    const groups = head && categories.length >= 2 ? (cats.length ? cats : categories) : [""];
    let shown = 0;
    for (const cat of groups) {
      const share = cat ? products.filter((product) => product.category === cat) : products;
      if (!share.length) continue;
      if (cat && head) {
        const label = head.cloneNode(true) as Element;
        label.textContent = cat;
        list.insertBefore(label, place);
      }
      for (const product of share) {
        if (shown >= room) break;
        const one = item.cloneNode(true) as Element;
        one.removeAttribute("data-item");
        one.setAttribute("data-cat", product.category ?? "");
        fillItem(one, product);
        list.insertBefore(one, place);
        shown += 1;
      }
    }
    list.setAttribute("data-list-ready", "");
  };
  // A few goods fit into one showcase: "Yangi kelganlar" with the same cards once more is left out.
  if (facts.products.length <= 8) {
    const cards = lists.filter((list) => !list.closest("section")?.querySelector("[data-hero]") && list.querySelector("[data-r='img']") && groups.get(blockOf(list))?.length === 1);
    cards.slice(1).forEach((list) => {
      const block = blockOf(list);
      if (!block || block === root || block.querySelectorAll("[data-list]").length > 1 || block.querySelector("[data-hero],[data-f='addr'],[data-f='phone'],[data-about]")) return;
      groups.delete(block);
      block.remove();
    });
  }
  groups.forEach((group) => {
    if (!facts.products.length) { group.forEach((list) => drop(list.closest("section") ?? list)); return; }
    if (group.length === 1) {
      const list = group[0];
      fill(list, [], list.hasAttribute("data-list-all") ? 300 : list === biggest || list.querySelector(":scope > [data-head]") ? 24 : Math.max(Number(list.getAttribute("data-list")) || 4, Math.min(facts.products.length, 8)));
      return;
    }
    // Lists side by side share the goods: categories are dealt out among them, nothing is shown twice.
    const byCat = categories.length >= 2;
    group.forEach((list, index) => {
      const cats = byCat ? categories.filter((_, at) => at % group.length === index) : [];
      if (!byCat) {
        fill(list, [], 24, facts.products.filter((_, at) => at % group.length === index));
        return;
      }
      // the heading drawn right before this list names its category when it has just one
      let before: Element | null = list.previousElementSibling;
      while (before && !isHead(before) && !before.querySelector("h2,h3,h4,h5")) before = before.previousElementSibling;
      const label = before ? (isHead(before) ? before : before.querySelector("h2,h3,h4,h5")) : null;
      const inner = list.querySelector(":scope > h2:not([data-head]), :scope > h3:not([data-head])");
      if (inner && cats.length && !list.querySelector(":scope > [data-head]")) inner.textContent = `${/^\d\d · /.exec(inner.textContent ?? "")?.[0] ?? ""}${cats.join(", ")}`;
      else if (label && cats.length && !list.querySelector(":scope > h2, :scope > h3, :scope > h4, :scope > h5")) label.textContent = `${/^\d\d · /.exec(label.textContent ?? "")?.[0] ?? ""}${cats.join(", ")}`;
      fill(list, cats, 24);
    });
  });

  // Tiles of the owner's categories, each with a photo of its first product; a tap opens that category.
  root.querySelectorAll("[data-tiles]").forEach((box) => {
    const tile = box.querySelector("[data-tile]");
    if (categories.length < 2 || !tile) { box.closest("section")?.remove(); return; }
    box.innerHTML = "";
    categories.slice(0, 4).forEach((name) => {
      const one = tile.cloneNode(true) as Element;
      one.setAttribute("data-a", "tile");
      one.setAttribute("data-cat", name);
      const label = one.querySelector("[data-tile-name]");
      if (label) label.textContent = name;
      const photo = facts.products.find((product) => product.category === name && product.image)?.image;
      const frame = one.querySelector<HTMLElement>("[data-tile-img]");
      if (frame && photo) picture(frame, photo, name);
      else frame?.remove();
      box.appendChild(one);
    });
  });

  // The scene at the top: the first good with a photo turns and is shown by itself. A cover the owner chose stays still.
  root.querySelectorAll("[data-scene]").forEach((scene) => {
    const product = facts.products.find((one) => one.image);
    const show = scene.querySelector("[data-show]");
    const drawn = !facts.image || facts.image.startsWith("/design/") || facts.products.some((one) => one.image === facts.image);
    if (!product || !show || !drawn || facts.service) { show?.remove(); return; }
    scene.setAttribute("data-scene-src", product.image);
    fillItem(show, product);
    // it is not one of the listed goods, so the search never hides it
    show.removeAttribute("data-q");
    show.querySelectorAll("[data-r]").forEach((el) => { if (!(el.textContent ?? "").trim()) el.remove(); });
  });
  // The owner's first categories in the menu
  root.querySelectorAll("[data-nav-cats]").forEach((nav) => {
    if (categories.length < 2) return;
    const before = nav.children[1] ?? null;
    categories.slice(0, 2).forEach((name) => {
      const link = doc.createElement("a");
      link.setAttribute("href", "#");
      link.setAttribute("data-a", "dept");
      link.setAttribute("data-cat", name);
      link.textContent = name;
      nav.insertBefore(link, before);
    });
  });
  // Scent families, only those the owner's goods have
  root.querySelectorAll("[data-scent-box]").forEach((box) => {
    const tile = box.querySelector("[data-scent-tile]");
    const have = new Set(facts.products.flatMap(scentsOf));
    const list = SCENTS.filter(([id]) => have.has(id));
    if (!tile || list.length < 3) { box.remove(); return; }
    list.forEach(([id, name]) => {
      const one = tile.cloneNode(true) as HTMLElement;
      one.setAttribute("data-a", "scent");
      one.setAttribute("data-scent", id);
      one.style.backgroundImage = `linear-gradient(transparent 45%,rgba(4,26,20,.72)),url("/design/art/hid/${id}.svg")`;
      one.textContent = name;
      tile.parentElement!.insertBefore(one, tile);
    });
    tile.remove();
  });

  // A product sold by volume, with the price of 1 ml; without one the block is left out.
  root.querySelectorAll("[data-portions]").forEach((box) => {
    const product = facts.products.find((one) => !one.hidePrice && unitPrices(one).length >= 2);
    if (!product) { box.remove(); return; }
    const units = unitPrices(product);
    const top = Math.max(...units.map((one) => one.unit));
    const label = box.querySelector("[data-por='name']");
    if (label) label.textContent = product.name;
    const row = box.querySelector("[data-por-row]");
    units.forEach((one) => {
      const line = row?.cloneNode(true) as Element | undefined;
      if (!line) return;
      line.querySelector("[data-por='size']")!.textContent = one.name;
      line.querySelector("[data-por='unit']")!.textContent = `1 ml: ${money(one.unit, currency)}`;
      line.querySelector<HTMLElement>("[data-por='bar']")!.style.width = `${Math.round((one.unit / top) * 100)}%`;
      row!.parentElement!.insertBefore(line, row);
    });
    row?.remove();
    const frame = box.querySelector<HTMLElement>("[data-por='img']");
    if (frame && product.image) picture(frame, product.image, product.name);
    else frame?.remove();
    box.querySelector("[data-a='add']")?.setAttribute("data-pid", product.id);
  });

  // Category chips drawn over a list: the owner's categories, a tap shows only that category.
  root.querySelectorAll("[data-cats]").forEach((box) => {
    const on = box.querySelector("[data-chip='on']");
    const off = box.querySelector("[data-chip='']") ?? on;
    if (categories.length < 2 || !on || !off) { drop(box); return; }
    // the chosen chip takes the drawn look of the first one, the others the look of the rest
    box.setAttribute("data-s-on", on.getAttribute("style") ?? "");
    box.setAttribute("data-s-off", off.getAttribute("style") ?? "");
    box.innerHTML = "";
    ["Hammasi", ...categories].slice(0, 8).forEach((name, index) => {
      const chip = (index === 0 ? on : off).cloneNode(true) as Element;
      chip.textContent = name;
      chip.setAttribute("data-a", "cat");
      chip.setAttribute("data-cat", index === 0 ? "" : name);
      box.appendChild(chip);
    });
  });

  // Menu links that name the sample shop's departments name the owner's categories instead.
  {
    root.querySelectorAll("header nav, footer nav").forEach((nav) => {
      const links = Array.from(nav.querySelectorAll("a")).filter((link) => (link.textContent ?? "").trim().length > 0 && !link.querySelector("svg, img"));
      if (links.length < 3 && categories.length >= 2) return;
      const keep = /aloqa|haqida|biz |kontakt|yetkaz|menyu|katalog|narx|xizmat|yozil|savol|blog|aksiya|chegirma|filial|manzil/i;
      const swap = links.filter((link) => !keep.test(link.textContent ?? ""));
      swap.forEach((link, index) => {
        if (categories.length >= 2 && index < categories.length) { link.textContent = categories[index]; link.setAttribute("data-a", "list"); }
        else drop(link);
      });
    });
  }

  // Links with the sample shop's departments outside the menu: at the foot, at the side, "Ayollar uchun" tiles
  const SAMPLE = /^(ayollar|erkaklar|bolalar|uniseks|sovg'alar|sovg'a to'plamlari|elektronika|uy uchun|maishiy texnika|oshxona|yotoqxona|dekor|hammom|smart soatlar|aqlli|sport|mexanik|aksessuar(lar)?|yangi|yangi kelganlar|burgerlar|lavash va donar|hot-dog|garnir|ichimliklar|desertlar|kundalik|yugurish)$/i;
  const names = categories.length >= 2 ? categories : [];
  const columns = new Map<Element, Element[]>();
  root.querySelectorAll("footer a, nav a").forEach((link) => {
    const text = (link.textContent ?? "").trim();
    if (link.querySelector("svg,img,[data-f]") || (!SAMPLE.test(text) && !names.includes(text))) return;
    columns.set(link.parentElement!, [...(columns.get(link.parentElement!) ?? []), link]);
  });
  columns.forEach((links) => links.forEach((link, index) => {
    if (index >= names.length) { drop(link); return; }
    const text = Array.from(link.childNodes).find((node) => node.nodeType === 3 && (node.textContent ?? "").trim());
    if (text) text.textContent = names[index];
    link.setAttribute("data-a", "dept");
    link.setAttribute("data-cat", names[index]);
  }));
  // "Kimga tanlaymiz?": a tile stays when the owner has that department
  const WHO: [RegExp, RegExp][] = [[/^Ayollar uchun/, /ayol/i], [/^Erkaklar uchun/, /erkak/i], [/^Uniseks/, /uniseks/i], [/^Sovg'a to'plamlari/, /sovg/i]];
  root.querySelectorAll("section a").forEach((tile) => {
    const text = (tile.textContent ?? "").replace(/\s+/g, " ").trim();
    const who = /Ko'rish →$/.test(text) ? WHO.find(([test]) => test.test(text)) : undefined;
    if (!who) return;
    const cat = names.find((name) => who[1].test(name));
    const block = tile.closest("section");
    if (cat) { tile.setAttribute("data-a", "dept"); tile.setAttribute("data-cat", cat); }
    else tile.remove();
    if (block && !Array.from(block.querySelectorAll("a")).some((one) => /Ko'rish →\s*$/.test(one.textContent ?? ""))) block.remove();
  });

  // Photo slots left in the page get the owner's pictures, or the hero picture.
  const pool = [...facts.products.map((product) => product.image).filter(Boolean), facts.image].filter(Boolean);
  let next = 0;
  root.querySelectorAll<HTMLElement>("[data-slot]").forEach((el) => {
    if (!pool.length) { el.textContent = ""; return; }
    picture(el, pool[next % pool.length], facts.name);
    next += 1;
  });

  // a service is booked, not put in a basket
  if (facts.service) root.querySelectorAll("button, a, [data-act-item] span, [data-pid] span, [data-pid] div").forEach((el) => {
    if (el.children.length === 0 && /^\+? ?(Savatga|Savatcha)$/.test((el.textContent ?? "").trim())) el.textContent = "Yozilish";
    else el.childNodes.forEach((node) => { if (node.nodeType === 3 && /^\s*\+? ?Savatga\s*$/.test(node.textContent ?? "")) node.textContent = "Yozilish"; });
  });
  contactBlock(root, facts);

  root.querySelectorAll<HTMLElement>("header button, header a").forEach((el) => {
    if (el.getAttribute("aria-label") === "Menyu" || (el.tagName === "BUTTON" && /^(Menyu|=|≡|☰)$/.test((el.textContent ?? "").trim()))) { el.setAttribute("data-a", "menu"); el.setAttribute("aria-label", "Menyu"); }
  });

  // Links and buttons
  root.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
    if (el.hasAttribute("data-a")) return;
    const text = `${el.textContent ?? ""} ${el.getAttribute("aria-label") ?? ""}`.trim();
    // "Qayta qo'ng'iroq so'rash" under a phone field sends the form, it does not dial
    if (el.tagName === "BUTTON" && el.closest("form")?.querySelector("input[type='tel'],input[placeholder*='+998']")) { el.setAttribute("data-a", "list"); return; }
    const kind = LINKS.find(([test]) => test.test(text))?.[1] ?? (el.querySelector("[data-f='phone']") ? "tel" : "");
    if (kind === "tg") {
      if (facts.telegram) { el.setAttribute("href", `https://t.me/${facts.telegram}`); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); el.setAttribute("data-a", "link"); }
      else if (text.length < 40) drop(el);
      return;
    }
    if (kind === "ig") {
      if (facts.instagram) { el.setAttribute("href", `https://instagram.com/${facts.instagram}`); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); el.setAttribute("data-a", "link"); }
      else if (text.length < 40) drop(el);
      return;
    }
    if (kind === "tel") {
      if (facts.tel) { el.setAttribute("href", `tel:${facts.tel}`); el.setAttribute("data-a", "link"); }
      else el.setAttribute("data-a", "contact");
      return;
    }
    el.setAttribute("data-a", kind || "list");
  });

  // Drop-downs of the sample shop's services list the owner's own goods or services; day pickers stay.
  root.querySelectorAll("select").forEach((select) => {
    const options = Array.from(select.querySelectorAll("option"));
    const days = /bugun|ertaga|indin|dushanba|seshanba|chorshanba|payshanba|juma|shanba|yakshanba|kun|vaqt|\d{1,2}:\d{2}/i;
    if (!options.length || options.some((option) => days.test(option.textContent ?? "")) || !facts.products.length) return;
    const pattern = options[0];
    select.innerHTML = "";
    facts.products.slice(0, 12).forEach((product) => {
      const option = pattern.cloneNode(true) as HTMLOptionElement;
      option.textContent = product.name;
      option.removeAttribute("selected");
      option.removeAttribute("data-t");
      option.value = product.name;
      select.appendChild(option);
    });
  });

  // Forms: a name and a phone field send a call-back request.
  root.querySelectorAll("input").forEach((input) => {
    const type = (input.getAttribute("type") ?? "text").toLowerCase();
    if (type === "radio" || type === "checkbox") input.setAttribute("tabindex", "-1");
  });
  return root.innerHTML;
}

