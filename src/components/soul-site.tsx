"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { lchOf } from "@/lib/almaz";
import { billOf, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { Checkout, PaymentMethod, Product, Promo, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { paintOf } from "@/lib/fortime";
import { colorsOf, priceOf, sizesOf, type Choice } from "@/lib/goods";
import { askInstall, inApp, isIos } from "@/lib/install";
import { PLUM, SOUL_COVERS, SOUL_HUES, SOUL_NEW, SOUL_OWN_LEAD, SOUL_SHOTS, SOUL_WRIST, type SoulShop } from "@/lib/soul";
import { SOUL_CSS } from "@/lib/soul-css";
import { shell } from "@/lib/soul/pages";
import { useSame } from "@/lib/same";
import { leftOf } from "@/lib/stock";

/**
 * The "Soul Watch" design: the Soul Watch shop as it is, with the owner's name, watches, colours and contacts.
 * The pages are the shop's own code (lib/soul/pages.js and app.js); this file turns the panel's goods into the shape they read and sends the orders.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Drawn = { again: () => void };
type Pick = { id: string; color: string; size?: string };
type Wear = { id: string; name: string; mm: number; src: string; thumb: string; unit: number; r: number; sw: number; taper: number };
type Shade = { name: string; stock: boolean; swatch: string; group: string; tone: string; deep: string; shots: string[]; thumb: string; cut: boolean; shape: readonly number[] | null };
type Piece = { id: string; name: string; kind: string; brand: string; price: number; old: number; fresh: boolean; featured: boolean; here: boolean; short: string; mm: number; size: string; strap: string; specs: [string, string][]; sizes: string[]; variants: Shade[] };

const same = (text: string) => text.toLowerCase().replace(/[‘’ʻʼ`']/g, "").trim();
const spaced = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const mix = (a: string, b: string, part: number) => { const to = rgb(b); return `#${rgb(a).map((value, index) => Math.round(value + (to[index] - value) * part).toString(16).padStart(2, "0")).join("")}`; };
const hexOf = (color: string) => { const hex = paintOf(color); return /^#[0-9a-f]{6}$/i.test(hex) ? hex : /^#[0-9a-f]{3}$/i.test(hex) ? `#${[...hex.slice(1)].map((one) => one + one).join("")}` : "#cfc4cc"; };
/** The colour group of the filter that stands nearest. */
function groupOf(hex: string) {
  const own = rgb(hex);
  const far = (other: string) => rgb(other).reduce((sum, value, index) => sum + (value - own[index]) ** 2, 0);
  return Object.entries(SOUL_HUES).sort((a, b) => far(a[1][1]) - far(b[1][1]))[0][0];
}
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const shelf = (keep: boolean) => { const memory = new Map<string, string>(); return { getItem: (key: string) => (keep ? read(key) : null) ?? memory.get(key) ?? null, setItem: (key: string, value: string) => { memory.set(key, value); if (keep) try { localStorage.setItem(key, value); } catch { /* xotira yopiq */ } } }; };

/** "Tasmasi: Charm" on a line of its own is a fact of the table, the rest is the text. */
const FACT = /^([^:.]{2,30}):\s+(.*[^.])$/;
const READY = /^\/soul\/(?:t\/)?(.+?)\.webp$/;
const stock = (sections: Section[], product: Product, choice: Choice) => leftOf({ niche: "kiyim", sections }, product, choice);
const LABEL: Record<string, string> = { diametri: "Diametr", olchami: "Diametr", tasmasi: "Tasma", mexanizmi: "Mexanizm", oynasi: "Shisha" };

function pieceOf(product: Product, sections: Section[]): Piece {
  const lines = (product.description ?? "").split(/\n+/).map((line) => line.trim()).filter(Boolean), facts = lines.flatMap((line): [string, string][] => { const hit = FACT.exec(line); return hit ? [[LABEL[same(hit[1])] ?? hit[1], hit[2]]] : []; });
  const of = (test: RegExp) => facts.find(([label]) => test.test(same(label)))?.[1] ?? "", size = of(/^(diametr|korpus|razmer)/), names = colorsOf(product), shades = names.length ? names : [product.colors[0] ?? ""], sizes = sizesOf(product);
  const photos = [...new Set([product.image, ...(product.images ?? [])].filter(Boolean))], each = shades.length > 1 && photos.length >= shades.length && photos.length % shades.length === 0 ? photos.length / shades.length : 0;
  const variants = shades.map((name, index): Shade => {
    const shots = each ? photos.slice(index * each, (index + 1) * each) : photos, file = READY.exec(shots[0] ?? "")?.[1] ?? "", ready = SOUL_SHOTS.get(file), swatch = ready?.swatch ?? (name ? hexOf(name) : "#cfc4cc");
    return { name, stock: (sizes.length ? sizes : [""]).some((portion) => stock(sections, product, { ...(name && names.length ? { color: name } : {}), ...(portion ? { portion } : {}) }) > 0), swatch, group: ready?.group ?? (name ? groupOf(swatch) : ""), tone: mix(swatch, "#efe9ed", 0.74), deep: mix(swatch, "#d9cdd5", 0.58), shots: shots.length ? shots : ["/design/art/logo-soat.svg"], thumb: ready ? shots[0].replace(".webp", "-s.webp") : shots[0] ?? "/design/art/logo-soat.svg", cut: Boolean(ready), shape: ready?.shape ?? null };
  });
  const price = product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price;
  return {
    id: product.id, name: product.name, kind: product.category, brand: product.brand ?? "", price, old: price && price < product.price ? product.price : 0, fresh: (product.tags ?? []).some((tag) => same(tag) === same(SOUL_NEW)), featured: Boolean(product.featured), here: variants.some((one) => one.stock),
    short: lines.filter((line) => !FACT.test(line)).join(" "), mm: Number(/\d+(?:[.,]\d+)?/.exec(size)?.[0].replace(",", ".")) || 0, size, strap: of(/^(tasma|remen|bilaguzuk)/), specs: [...facts, ...(product.category ? [["Kim uchun", product.category] as [string, string]] : [])], sizes, variants,
  };
}
/** The watch on the wrist needs its true size and a picture cut out of its background, so it works with the drawn watches. */
function wornOf(piece: Piece, shade: Shade): Wear | null {
  if (!shade.shape || !piece.mm || / va /.test(piece.size)) return null;
  const [unit, r, sw, taper] = shade.shape;
  return { id: piece.id, name: piece.name, mm: piece.mm, src: shade.shots[0], thumb: shade.thumb, unit: Number((piece.mm * unit).toFixed(5)), r, sw, taper };
}
const onSale = (products: Product[], sections: Section[]) => { const goods = products.filter((one) => one.active && !one.draft && !one.offline); return { goods, items: goods.map((one) => pieceOf(one, sections)) }; };
/** The plum of the page is turned to the owner's hue. */
function hueOf(primary: string) {
  if (primary.toUpperCase() === PLUM) return { turn: 0, strength: 1 };
  const own = lchOf(primary), base = lchOf(PLUM);
  return own.c < 0.02 ? { turn: 0, strength: 0.05 } : { turn: Math.round((own.h - base.h) * 10) / 10, strength: Math.round(Math.min(2.6, Math.max(0.6, own.c / base.c)) * 100) / 100 };
}

const REGIONS = ["Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", "Farg‘ona", "Jizzax", "Namangan", "Navoiy", "Qashqadaryo", "Qoraqalpog‘iston", "Samarqand", "Sirdaryo", "Surxondaryo", "Xorazm"];
type Told = { facts: ReturnType<typeof factsOf>; rules: Checkout; texts: Record<string, string>; known: SoulShop | null; live: boolean; no: number; card: boolean; promos: boolean };
/** Everything the pages say about the shop. */
function shopOf(items: Piece[], { facts, rules, texts, known, live, no, card, promos }: Told) {
  const usd = facts.currency === "usd", money = (value: number) => (usd ? `$${spaced(value)}` : `${spaced(value)}\u00a0so‘m`), uniq = (list: string[]) => [...new Set(list.filter(Boolean))], kinds = uniq(items.map((one) => one.kind));
  const prices = items.map((one) => one.price).filter(Boolean), step = usd ? 5 : 50_000, top = prices.length ? Math.ceil(Math.max(...prices) / step) * step : 0, low = prices.length ? Math.floor(Math.min(...prices) / step) * step : 0;
  const worn = items.flatMap((one) => wornOf(one, one.variants[0]) ?? []), chosen = SOUL_WRIST.flatMap((id) => worn.find((one) => one.id === id) ?? []), picked = items.filter((one) => one.featured), sorted = [...prices].sort((a, b) => a - b);
  const pickup = !known && (rules.pickup || !rules.delivery), delivery = Boolean(known) || rules.delivery, address = known ? "" : facts.address;
  const cost = known ? "" : [rules.price ? `Yetkazib berish ${money(rules.price)}.` : "Yetkazib berish bepul.", rules.price && rules.free ? `${money(rules.free)}dan oshsa, bepul.` : "", rules.min ? `Eng kam buyurtma ${money(rules.min)}.` : "", rules.zones.length ? `Hududlar: ${rules.zones.join(", ")}.` : ""].filter(Boolean).join(" ");
  const own = facts.image && !/^\/(soul|design|watches|fortime)\//.test(facts.image) ? facts.image : "";
  return {
    no, known, live, name: facts.name, logo: facts.logo, texts, title: facts.title || facts.name, lead: facts.text || SOUL_OWN_LEAD, hero: own, items, kinds, money, tel: known ? "" : facts.tel, phone: known ? "" : facts.phone, address, hours: known ? "" : facts.hours, map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(facts.address)}`,
    insta: facts.instagram ? `https://www.instagram.com/${facts.instagram}/` : "", instaName: facts.instagram, direct: facts.instagram ? `https://ig.me/m/${facts.instagram}` : "", tg: facts.telegram ? `https://t.me/${facts.telegram}` : "", tgName: facts.telegram,
    groups: kinds.slice(0, 3).map((name) => { const mine = items.filter((one) => one.kind === name), cover = mine.find((one) => SOUL_COVERS.includes(one.id)) ?? mine[0], known = mine.map((one) => one.price).filter(Boolean); return { name, count: mine.length, min: known.length ? Math.min(...known) : 0, v: cover.variants[0] }; }),
    picked: (picked.length >= 4 ? picked : [...picked, ...items.filter((one) => !one.featured)]).slice(0, 8), wrist: chosen.length ? chosen : worn.slice(0, 4), worn: wornOf,
    colors: Object.entries(SOUL_HUES).filter(([id]) => items.some((one) => one.variants.some((shade) => shade.group === id))).map(([id, [label, hex]]) => [id, label, hex]), straps: uniq(items.map((one) => one.strap)).sort((a, b) => ORDER.indexOf(same(a)) - ORDER.indexOf(same(b))),
    range: { low, top, step: usd ? 1 : 10_000 }, middle: known ? 450_000 : sorted.length > 3 ? Math.ceil(sorted[sorted.length >> 1] / step) * step : 0,
    delivery, pickup, zoned: !known && rules.zones.length > 0, regions: !known && rules.zones.length ? rules.zones : REGIONS, ways: delivery && pickup ? [["yetkazish", "Yetkazib berish"], ["olib", "O‘zim olib ketaman"]] : [], min: known ? 0 : rules.min, card, promos,
    payments: known ? [["naqd", "Naqd pul"], ["karta", "Karta orqali"]] : [...rules.pay.filter((one) => !(card && one === "karta")).map((one) => [one, PAY[one]]), ...(card ? [["hozir", "Hozir karta orqali"]] : [])],
    ride: rules.price ? `${money(rules.price)}${rules.free ? `, ${money(rules.free)}dan bepul` : ""}` : "Bepul", rideLong: known ? "Narxi va vaqti manzilga bog‘liq. Buyurtma berganingizdan keyin bog‘lanib, oldindan aytamiz." : `${cost} Vaqtini buyurtma berganingizdan keyin kelishamiz.`,
    app: live || Boolean(known), appIcon: known ? "/soul/icon.png" : facts.logo,
  };
}
const ORDER = ["charm", "polat bilaguzuk", "torsimon polat", "silikon"];
let count = 0;

export function SoulSite({ site: given, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const site = useSame(given), shop = useShop();
  const editing = Boolean(onText), withShop = Boolean(shop), live = Boolean(shipped && shop && !editing), slug = shop?.slug ?? "", local = !shop || shop.local, demo = Boolean(shop?.demo), card = Boolean(shop?.card), promos = Boolean(shop?.promos);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {}, [no] = useState(() => (count += 1));
  const known = useMemo((): SoulShop | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as SoulShop) : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]), rules = useMemo(() => rulesOf(site.style), [site.style]);
  const { goods, items } = useMemo(() => onSale(site.products, site.sections), [site.products, site.sections]);
  const told = useMemo(() => shopOf(items, { facts, rules, texts: site.style.texts ?? {}, known, live, no, card, promos }), [items, facts, rules, site.style.texts, known, live, no, card, promos]);
  const page = useMemo(() => ({ __html: shell(told) as string }), [told]);

  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), dirty = useRef(false), at = useRef("#/");
  const [pay, setPay] = useState<{ pay: CardPay; number: string; after: () => void } | null>(null);
  const now = useRef({ goods, sections: site.sections, shop, onText });
  useEffect(() => { now.current = { goods, sections: site.sections, shop, onText }; });
  useEffect(() => {
    const node = root.current, place = box.current;
    if (!node || !place) return;
    if (dirty.current) place.innerHTML = page.__html;
    dirty.current = true;
    let gone = false, forward = false, deep = 0;
    const offs: (() => void)[] = [], off = (fn: () => void) => { offs.push(fn); }, heard = new Set<() => void>(), inner = [at.current], tell = () => { at.current = inner[inner.length - 1]; heard.forEach((fn) => fn()); };
    const toTop = () => { if (node.getBoundingClientRect().top < 0) node.scrollIntoView({ block: "start" }); }, went = () => { const back = !forward; forward = false; if (!back) deep += 1; else deep = Math.max(0, deep - 1); return back; };
    // The address keeps the pages on the site itself, so "back" works; in a preview they are only remembered.
    const nav = live
      ? { now: () => window.location.hash || "#/", go: (to: string) => { forward = true; window.location.hash = to; }, swap: (to: string) => { forward = true; window.location.replace(to); }, set: (to: string) => window.history.replaceState(window.history.state, "", to), back: () => window.history.back(), deep: () => deep > 0, wentBack: went, at: () => window.scrollY, to: (y: number) => window.scrollTo({ top: y, behavior: "instant" }), on: (fn: () => void) => { window.addEventListener("hashchange", fn); const old = window.history.scrollRestoration; window.history.scrollRestoration = "manual"; off(() => { window.removeEventListener("hashchange", fn); window.history.scrollRestoration = old; }); } }
      : { now: () => inner[inner.length - 1], go: (to: string) => { if (editing) return; forward = true; inner.push(to); tell(); }, swap: (to: string) => { inner[inner.length - 1] = to; forward = true; tell(); }, set: (to: string) => { inner[inner.length - 1] = to; at.current = to; }, back: () => { if (inner.length > 1) inner.pop(); tell(); }, deep: () => inner.length > 1, wentBack: went, at: () => 0, to: toTop, on: (fn: () => void) => { heard.add(fn); off(() => heard.delete(fn)); } };
    const guard = (event: Event) => {
      const link = (event.target as Element).closest?.("a"), to = link?.getAttribute("href") ?? "";
      if (editing) { event.preventDefault(); event.stopPropagation(); return; }
      if (!link || !to.startsWith("#/") || event.defaultPrevented || (event as MouseEvent).metaKey || (event as MouseEvent).ctrlKey) return;
      event.preventDefault();
      if (to === nav.now()) nav.to(0); else nav.go(to);
    };
    const find = (id: string) => now.current.goods.find((one) => one.id === id), choice = (pick: Pick): Choice => ({ ...(pick.size ? { portion: pick.size } : {}), ...(pick.color && colorsOf(find(pick.id)!).length ? { color: pick.color } : {}) });
    const price = (pick: Pick) => { const one = find(pick.id); return !one || one.hidePrice ? 0 : priceOf(one, choice(pick))?.price ?? 0; };
    const env = {
      root: node, no, live, editing, flat: !withShop, key: `saytstudio-soul-${slug || "namuna"}-`, box: shelf(live), nav, off, gone: () => gone, shop: () => told, price,
      left: (pick: Pick) => { const one = find(pick.id); return one ? stock(now.current.sections, one, choice(pick)) : 0; },
      bill: (sum: number, self: boolean, promo: Promo | null, zone: string) => (known ? { extra: [], total: sum } : billOf(rules, sum, self, promo, zone)), promo: (code: string, phone: string, sum: number) => now.current.shop!.check(code, phone, sum),
      send: async (form: { quick: boolean; customer: string; phone: string; self: boolean; zone: string; address: string; note: string; payment: string; promo: Promo | null }, picks: (Pick & { qty: number })[]) => {
        const at = now.current.shop;
        if (!at) return { ok: false, text: "Bu ko‘rinishda buyurtma yuborilmaydi." };
        const base = { customer: form.customer, phone: form.phone, address: form.address, zone: form.zone, pickup: form.self, promo: form.promo }, lines = picks.map((one) => ({ id: one.id, qty: one.qty, ...choice(one) })), sum = picks.reduce((all, one) => all + price(one) * one.qty, 0);
        if (!form.quick) return at.send({ ...base, note: form.note, payment: (form.payment === "hozir" ? "karta" : form.payment) as PaymentMethod, card: form.payment === "hozir" }, lines);
        // A quick order has no address yet. Where the rules ask for one, it goes to the panel as a request to call.
        const asks = !known && rules.delivery && (rules.zones.length > 0 || sum < rules.min || rules.price > 0), what = `${find(picks[0].id)?.name ?? ""}${picks[0].color ? `, ${picks[0].color.toLowerCase()}` : ""}${picks[0].size ? `, ${picks[0].size}` : ""}${sum ? `, ${told.money(sum)}` : ""}`.replace(/\u00a0/g, " ");
        return asks ? at.send({ ...base, call: true, note: `Tez buyurtma: ${what}. Manzilini telefonda so‘rang.` }) : at.send({ ...base, note: "Tez buyurtma. Manzilini telefonda so‘rang." }, lines);
      },
      said: (result: { local?: boolean; pay?: unknown }, phone: string) => (demo ? "Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi." : result.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin buyurtmalar panelingizga tushadi." : `${result.pay === null ? "Karta orqali to‘lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. " : ""}${phone} raqamiga bog‘lanamiz.`),
      card: (result: { pay: CardPay; number: string }, after: () => void) => setPay({ pay: result.pay, number: result.number, after }), install: askInstall, canAsk: () => Boolean(window.ssInstall), installs: () => live && !inApp() && (Boolean(window.ssInstall) || isIos()),
      edit: (view: HTMLElement) => view.querySelectorAll<HTMLElement>("[data-say]").forEach((one) => { const was = one.textContent ?? ""; one.contentEditable = "true"; one.spellcheck = false; one.classList.add("edit"); one.onblur = () => { const text = one.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (text !== was.trim()) now.current.onText?.(one.dataset.say!, text); }; }),
    };
    void import("@/lib/soul/app").then(({ mountSoul }) => { if (gone) return; mountSoul(env) as Drawn; node.addEventListener("click", guard, editing); off(() => node.removeEventListener("click", guard, editing)); });
    return () => { gone = true; while (offs.length) offs.pop()!(); };
  }, [page, told, live, editing, withShop, slug, demo, local, known, rules, no]);

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : PLUM, { turn, strength } = hueOf(primary), other = turn !== 0 || strength !== 1;
  return (
    <div ref={root} className={cn("sw-all", live && "live")} data-flat={withShop ? undefined : ""} data-hue={other ? primary : undefined} style={other ? ({ "--dh": turn, "--cs": strength } as CSSProperties) : undefined}>
      <style>{SOUL_CSS}</style>
      {/* The pages are drawn here by the shop's own code; React keeps its hands off. */}
      <div ref={box} className="sw-in" dangerouslySetInnerHTML={page} />
      {pay ? <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 sm:items-center"><div role="dialog" aria-modal="true" aria-label="Karta orqali to‘lov" className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[22px] bg-white text-[#14161f] sm:rounded-[22px]"><PayByCard first={pay.pay} number={pay.number} word="Buyurtma" main={{ background: primary, color: "#fff" }} close={() => { pay.after(); setPay(null); }} /></div></div> : null}
    </div>
  );
}
