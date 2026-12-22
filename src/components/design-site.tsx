"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useShop } from "./shop";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { som } from "@/lib/format";
import { cleanPhone, showPhone } from "@/lib/phone";
import { readJson } from "@/lib/section-presets";

/**
 * The 40 ready designs (8 directions x 5): each is a drawn page for a computer and one for a phone,
 * kept in /public/designs/<id>.json. The owner's facts are put into the marked places; everything
 * the sample business made up (names, prices, ratings, reviews) was taken out when the files were made.
 */

type Design = { id: string; fonts: string[]; css: string; bg: string; d: string; m: string };
type Site = { sections: Section[]; style: SiteStyle; products: Product[] };

const cache = new Map<string, Promise<Design | null>>();
export function loadDesign(id: string) {
  if (!cache.has(id)) {
    cache.set(id, fetch(`/designs/${id}.json`).then((answer) => (answer.ok ? answer.json() : null), () => null));
  }
  return cache.get(id)!;
}

/** Fonts of a design go into the page head once. */
function useFonts(urls: string[]) {
  useEffect(() => {
    for (const url of urls) {
      if (document.head.querySelector(`link[data-dz-font="${CSS.escape(url)}"]`)) continue;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.dataset.dzFont = url;
      document.head.appendChild(link);
    }
  }, [urls]);
}

export type Facts = {
  name: string; logo: string; phone: string; tel: string; address: string; hours: string;
  telegram: string; instagram: string; title: string; text: string; image: string; about: string; button: string;
  products: Product[]; service: boolean;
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
    if (hasMedia(parent)) break;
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

const priceText = (product: Product) => (product.hidePrice || !product.price ? "Narxini so'rang" : som(product.salePrice && product.salePrice < product.price ? product.salePrice : product.price));

function fillItem(item: Element, product: Product) {
  item.setAttribute("data-pid", product.id);
  if (item.hasAttribute("data-act-item")) item.setAttribute("data-a", "add");
  item.querySelectorAll("[data-r]").forEach((el) => {
    const role = el.getAttribute("data-r");
    if (role === "name") el.textContent = product.name;
    else if (role === "price") el.textContent = priceText(product);
    else if (role === "old") {
      if (!product.hidePrice && product.salePrice && product.salePrice < product.price) el.textContent = som(product.price);
      else el.remove();
    } else if (role === "desc") {
      const text = product.description?.trim() || [product.brand, product.volume].filter(Boolean).join(" · ");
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
      if (!product.image) return;
      const box = el as HTMLElement;
      box.innerHTML = "";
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
  [/aloqa|manzil|xarita|filial|yo'l|qanday borish/i, "contact"],
];

/** Puts the owner's facts into a design page. Runs in the browser only. */
export function bindDesign(html: string, given: Facts, texts: Record<string, string>, editing: boolean) {
  const facts = given;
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
  const value: Record<string, string> = { name: facts.name, phone: facts.phone, addr: facts.address, hours: facts.hours, tg: facts.telegram ? `@${facts.telegram}` : "", ig: facts.instagram ? `@${facts.instagram}` : "" };

  root.querySelectorAll("[data-f]").forEach((el) => {
    const field = el.getAttribute("data-f")!;
    const text = value[field];
    if (text) { el.textContent = text; return; }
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
  root.querySelectorAll<HTMLElement>("[data-hero='img']").forEach((el) => { if (facts.image) picture(el, facts.image, facts.name); });

  root.querySelectorAll("[data-about]").forEach((el) => {
    if (facts.about) el.textContent = facts.about;
    else drop(el);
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
    const heads = Array.from(list.children).filter(isHead);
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
  groups.forEach((group) => {
    if (!facts.products.length) { group.forEach((list) => drop(list.closest("section") ?? list)); return; }
    if (group.length === 1) {
      const list = group[0];
      fill(list, [], list === biggest || list.querySelector(":scope > h2, :scope > h3, :scope > h4") ? 24 : Math.max(Number(list.getAttribute("data-list")) || 4, Math.min(facts.products.length, 8)));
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
      if (label && cats.length === 1 && !list.querySelector(":scope > h2, :scope > h3, :scope > h4, :scope > h5")) label.textContent = cats[0];
      fill(list, cats, 24);
    });
  });

  // Category chips drawn over a list: the owner's categories, a tap shows only that category.
  root.querySelectorAll("[data-cats]").forEach((box) => {
    const on = box.querySelector("[data-chip='on']");
    const off = box.querySelector("[data-chip='']") ?? on;
    if (categories.length < 2 || !on || !off) { drop(box); return; }
    box.innerHTML = "";
    ["Hammasi", ...categories].slice(0, 8).forEach((name, index) => {
      const chip = (index === 0 ? on : off).cloneNode(true) as Element;
      chip.textContent = name;
      chip.setAttribute("data-a", "cat");
      chip.setAttribute("data-cat", index === 0 ? "" : name);
      box.appendChild(chip);
    });
  });

  // Photo slots left in the page get the owner's pictures, or the hero picture.
  const pool = [...facts.products.map((product) => product.image).filter(Boolean), facts.image].filter(Boolean);
  let next = 0;
  root.querySelectorAll<HTMLElement>("[data-slot]").forEach((el) => {
    if (!pool.length) { el.textContent = ""; return; }
    picture(el, pool[next % pool.length], facts.name);
    next += 1;
  });

  // Links and buttons
  root.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
    if (el.hasAttribute("data-a")) return;
    const text = (el.textContent ?? "").trim();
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

  // Forms: a name and a phone field send a call-back request.
  root.querySelectorAll("input").forEach((input) => {
    const type = (input.getAttribute("type") ?? "text").toLowerCase();
    if (type === "radio" || type === "checkbox") input.setAttribute("tabindex", "-1");
  });
  return root.innerHTML;
}

const RESET = `
.dz-root{container-type:inline-size;width:100%;letter-spacing:normal;font-feature-settings:normal;line-height:normal;text-align:left;color:#111}
.dz-root :where(*:not(svg):not(svg *)){all:revert}
.dz-root :where(svg){display:inline;vertical-align:baseline;max-width:none}
.dz-root :where(img){max-width:100%}
.dz-root [data-a]{cursor:pointer}
.dz-root [data-a="cat"][data-on="1"]{outline:2px solid currentColor;outline-offset:2px}
.dz-edit [data-t]{cursor:text;outline-offset:3px}
.dz-edit [data-t]:hover{outline:1.5px dashed rgba(0,96,255,.7)}
.dz-edit [data-t]:focus{outline:2px solid #0060ff}
.dz-edit [data-off]{opacity:.28;text-decoration:line-through}
.dz-root [data-r="img"],.dz-root [data-hero="img"],.dz-root [data-slot]{background-color:rgba(0,0,0,.06)}
.dz-m{display:none}
@container (max-width: 860px){.dz-d{display:none}.dz-m{display:block}}
`;

/** One of the 40 designs filled with the site's own data. */
export function DesignSite({ design, site, live, onText }: { design: string; site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const texts = site.style.texts;
  const [data, setData] = useState<Design | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadDesign(design).then((found) => {
      if (!alive) return;
      if (found) setData(found);
      else setFailed(true);
    });
    return () => { alive = false; };
  }, [design]);
  useFonts(useMemo(() => data?.fonts ?? [], [data]));
  const facts = useMemo(() => factsOf(site), [site]);
  const html = useMemo(() => (data && typeof window !== "undefined" ? { d: bindDesign(data.d, facts, texts ?? {}, editing), m: bindDesign(data.m, facts, texts ?? {}, editing) } : null), [data, facts, texts, editing]);
  const box = useRef<HTMLDivElement>(null);

  // In the editor every drawn text can be typed over; an empty text hides it on the site.
  useEffect(() => {
    const root = box.current;
    if (!root || !editing || !html) return;
    root.querySelectorAll<HTMLElement>("[data-t]").forEach((el) => {
      el.contentEditable = "true";
      el.spellcheck = false;
    });
    const done = (event: FocusEvent) => {
      const el = (event.target as Element).closest?.("[data-t]");
      if (!el) return;
      onText?.(el.getAttribute("data-t")!, (el.textContent ?? "").replace(/\s+/g, " ").trim());
    };
    root.addEventListener("focusout", done);
    return () => root.removeEventListener("focusout", done);
  }, [editing, html, onText]);

  const onClick = (event: React.MouseEvent) => {
    if (editing) { if ((event.target as Element).closest("[data-t]")) event.stopPropagation(); event.preventDefault(); return; }
    const target = (event.target as Element).closest("[data-a]") as HTMLElement | null;
    if (!target) return;
    const act = target.getAttribute("data-a");
    if (act === "link") return;
    event.preventDefault();
    if (!live || !shop) return;
    const page = target.closest(".dz-d, .dz-m");
    if (act === "add") {
      const id = target.getAttribute("data-pid") ?? target.closest("[data-pid]")?.getAttribute("data-pid");
      const product = facts.products.find((one) => one.id === id);
      if (product) shop.add(product);
      return;
    }
    if (act === "cart") { shop.openCart(); return; }
    if (act === "cat") {
      const cat = target.getAttribute("data-cat") ?? "";
      const block = target.closest("section") ?? page;
      block?.querySelectorAll<HTMLElement>("[data-pid][data-cat]").forEach((item) => { item.style.display = !cat || item.getAttribute("data-cat") === cat ? "" : "none"; });
      target.parentElement?.querySelectorAll("[data-a='cat']").forEach((chip) => chip.setAttribute("data-on", chip === target ? "1" : ""));
      return;
    }
    if (act === "contact") { page?.querySelector("footer")?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (act === "list") {
      const form = target.closest("form, section");
      const inputs = form ? Array.from(form.querySelectorAll<HTMLInputElement>("input[type='tel'], input[type='text'], input:not([type])")) : [];
      const phoneInput = inputs.find((input) => input.type === "tel" || /tel|raqam|\+998/i.test(input.placeholder + input.name));
      if (phoneInput && phoneInput.value.trim()) {
        const nameInput = inputs.find((input) => input !== phoneInput);
        void shop.send({ customer: nameInput?.value.trim() || "Mijoz", phone: phoneInput.value, call: true }).then((result) => {
          if (result.ok) { target.textContent = "Yuborildi ✓"; phoneInput.value = ""; if (nameInput) nameInput.value = ""; }
          else window.alert(result.text);
        });
        return;
      }
      const list = page?.querySelector("[data-list-ready]");
      if (list) list.scrollIntoView({ behavior: "smooth", block: "center" });
      else page?.querySelector("footer")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (failed) return null;
  if (!data || !html) return <div className="grid min-h-[60vh] place-items-center text-[15px] text-body">Sayt ochilmoqda...</div>;
  return (
    <div ref={box} className={`dz-root dz-${data.id}${editing ? " dz-edit" : ""}`} style={{ background: data.bg }} onClick={onClick} onSubmit={(event) => event.preventDefault()}>
      <style>{RESET + data.css}</style>
      <div className={`dz-d dz-${data.id}-d`} dangerouslySetInnerHTML={{ __html: html.d }} />
      <div className={`dz-m dz-${data.id}-m`} dangerouslySetInnerHTML={{ __html: html.m }} />
    </div>
  );
}
