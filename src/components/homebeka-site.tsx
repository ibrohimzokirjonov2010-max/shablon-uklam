"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { HB_FACTS, HB_HUES, HB_RED, HB_ROOMS, HB_THUMB, HB_TITLE, type HomeBekaShop } from "@/lib/homebeka";
import { HOMEBEKA_CSS } from "@/lib/homebeka-css";
import { billOf, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { PaymentMethod, Product, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { colorsOf, priceOf, sizesOf, type Choice } from "@/lib/goods";
import { askInstall } from "@/lib/install";
import { useSame } from "@/lib/same";
import { leftOf, soldOut } from "@/lib/stock";

/**
 * The "Home Beka" design: the household goods shop in Tashkent as it is, with the owner's name, goods, colours and contacts.
 * The pages are the shop's own code (lib/homebeka/app.js); this file gives it a place to live, the owner's facts and the orders.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Drawn = { again: () => void };
type Line = Choice & { id: string; qty: number };
const spaced = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, " ");
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const shelf = (keep: boolean) => { const memory = new Map<string, string>(); return { getItem: (key: string) => memory.get(key) ?? (keep ? read(key) : null), setItem: (key: string, value: string) => { memory.set(key, value); if (keep) try { localStorage.setItem(key, value); } catch { /* xotira yopiq */ } } }; };
const same = (one: string) => one.toLowerCase().replace(/[‘’ʻʼ`']/g, "'").replace(/\s+/g, " ").trim();
const slugOf = (name: string) => same(name).replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bolim";

/** "Hajmi: 8 litr" on a line of its own is a fact for the table, the rest is the text. */
const FACT = /^([^:.]{2,30}):\s+(.+)$/;
/** A colour's swatch: the known names, else a calm grey. */
const hexOf = (name: string) => HB_HUES[same(name)] ?? HB_HUES[same(name).split(" ").pop() ?? ""] ?? "#c9c2c3";
type Pic = { src: string; thumb: string; cover: boolean };
const picOf = (src: string): Pic => ({ src, thumb: HB_THUMB(src), cover: !src.startsWith("/homebeka/") });

/** A product of the panel in the shape the shop's own pages read. With colours, the first pictures go one to a colour. */
function pieceOf(product: Product, gone: boolean) {
  const lines = (product.description ?? "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const photos = [...new Set([product.image, ...(product.images ?? [])].filter(Boolean))], sizes = sizesOf(product), colors = sizes.length ? [] : colorsOf(product);
  const shaded = colors.length > 1 && photos.length >= colors.length, extra = (shaded ? photos.slice(colors.length) : photos.slice(1)).map(picOf);
  const cost = product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price;
  return {
    id: product.id, slug: encodeURIComponent(product.id), name: product.name, category: slugOf(product.category || "Boshqa"), price: cost || 0, oldPrice: !product.hidePrice && cost && cost < product.price ? product.price : 0, from: Boolean(product.from),
    featured: Boolean(product.featured), inStock: !gone, images: shaded ? [picOf(photos[0]), ...extra] : photos.map(picOf), extra,
    variants: sizes.length ? sizes.map((name) => ({ id: name, name, kind: "size", hex: "", image: null })) : colors.map((name, index) => ({ id: name, name, kind: "color", hex: hexOf(name), image: shaded ? picOf(photos[index]) : null })),
    descr: lines.filter((line) => !FACT.test(line)).join(" "), specs: lines.flatMap((line) => { const hit = FACT.exec(line); return hit ? [[hit[1], hit[2]]] : []; }),
  };
}
/** Sections of the shop in the order of the house, each with the colours of its room. */
function roomsOf(products: Product[]) {
  const names: string[] = [];
  for (const product of products) { const name = (product.category || "Boshqa").trim(); if (!names.some((one) => same(one) === same(name))) names.push(name); }
  const order = (name: string) => { const at = HB_ROOMS.findIndex(([room]) => same(room) === same(name)); return at < 0 ? HB_ROOMS.length : at; };
  return names.sort((a, b) => order(a) - order(b)).map((name, index) => { const room = HB_ROOMS.find(([one]) => same(one) === same(name)) ?? HB_ROOMS[index % HB_ROOMS.length]; return { id: slugOf(name), name, wall: room[1], floor: room[2] }; });
}
/** The owner's colour in place of the shop's red: a deeper one for pressed buttons and the attic, a pale one for washes. */
function paintOf(primary: string): CSSProperties | undefined {
  if (!/^#[0-9a-f]{6}$/i.test(primary) || primary.toUpperCase() === HB_RED) return undefined;
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(primary.slice(at, at + 2), 16));
  const mix = (to: number, part: number) => `#${[r, g, b].map((one) => Math.round(one + (to - one) * part).toString(16).padStart(2, "0")).join("")}`;
  return { "--red": primary, "--red-ink": mix(0, 0.12), "--red-deep": mix(0, 0.18), "--attic": mix(0, 0.2), "--red-wash": mix(255, 0.9) } as CSSProperties;
}
let count = 0;

export function HomeBekaSite({ site: given, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const site = useSame(given), shop = useShop();
  const editing = Boolean(onText), withShop = Boolean(shop), live = Boolean(shipped && shop && !editing), slug = shop?.slug ?? "", local = !shop || shop.local;
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): HomeBekaShop | null => { try { const facts = typeof contact.salon === "string" ? (JSON.parse(contact.salon) as HomeBekaShop) : null; return facts && Array.isArray(facts.branches) ? facts : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]), rules = useMemo(() => rulesOf(site.style), [site.style]);
  const store = useMemo(() => ({ niche: "kiyim", sections: site.sections }), [site.sections]);
  const goods = useMemo(() => site.products.filter((one) => one.active && !one.draft && !one.offline), [site.products]);
  const pieces = useMemo(() => goods.map((one) => pieceOf(one, !local && soldOut(store, one))), [goods, local, store]);
  const rooms = useMemo(() => roomsOf(goods), [goods]);
  const settings = useMemo(() => {
    if (known) return { shop: { name: facts.name, hours: known.hours, telegram: facts.telegram, instagram: facts.instagram }, branches: known.branches, delivery: { enabled: true, area: "Toshkent shahri", fee: null, freeFrom: null, min: 0, zones: [], pickup: true }, pays: [["naqd", "Naqd pul"], ["karta", "Karta"]] };
    const points = (rules.points ?? []).filter((one) => one.name || one.address);
    const branches = points.length ? points.map((one, index) => ({ id: `b${index}`, name: one.name || facts.name, address: one.address, phone: index ? "" : facts.tel, telegram: "" })) : facts.address || facts.tel ? [{ id: "asosiy", name: facts.name, address: facts.address, phone: facts.tel, telegram: facts.telegram, hours: "" }] : [];
    return {
      shop: { name: facts.name, hours: facts.hours, telegram: facts.telegram, instagram: facts.instagram }, branches,
      delivery: { enabled: rules.delivery, area: rules.zones.length === 1 ? rules.zones[0] : "", fee: rules.price || null, freeFrom: rules.free || null, min: rules.min, zones: rules.zones.length > 1 ? rules.zones : [], pickup: rules.pickup || !rules.delivery },
      pays: rules.pay.filter((one) => one !== "karta" || !shop?.card).map((one) => [one, PAY[one]]),
    };
  }, [known, facts, rules, shop?.card]);

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : HB_RED, paint = paintOf(primary), texts = site.style.texts;
  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), drawn = useRef<Drawn | null>(null);
  const [pay, setPay] = useState<{ pay: CardPay; number: string; after: () => void } | null>(null);
  const [no] = useState(() => (count += 1));
  const now = useRef({ goods, pieces, rooms, settings, shop, onText, texts });
  useEffect(() => {
    const old = now.current;
    now.current = { goods, pieces, rooms, settings, shop, onText, texts };
    if (drawn.current && (old.pieces !== pieces || old.rooms !== rooms || old.settings !== settings)) drawn.current.again();
  });
  const usd = facts.currency === "usd", demo = Boolean(shop?.demo);
  useEffect(() => {
    const node = root.current, place = box.current;
    if (!node || !place) return;
    let gone = false;
    const offs: (() => void)[] = [], off = (fn: () => void) => { offs.push(fn); };
    // Typing on the page: links do nothing, only the words change.
    const guard = (event: Event) => { if (editing && (event.target as Element).closest?.("a,button")) { event.preventDefault(); event.stopPropagation(); } };
    node.addEventListener("click", guard, true); off(() => node.removeEventListener("click", guard, true));
    const find = (id: string) => now.current.goods.find((one) => one.id === id);
    const choiceOf = (product: Product, variant: string): Choice => (!variant ? {} : sizesOf(product).length ? { portion: variant } : colorsOf(product).length ? { color: variant } : {});
    const env = {
      root: node, no, live, known: Boolean(known), edit: editing, off, gone: () => gone, key: `saytstudio-uy-${slug || "namuna"}-`, box: shelf(live),
      pul: (value: number) => (usd ? `$${spaced(value)}` : `${spaced(value)}\u00a0so‘m`),
      dokon: () => ({ nom: facts.name, tel: facts.tel, belgi: known ? "" : facts.logo }),
      katalog: () => ({ products: now.current.pieces, categories: now.current.rooms }), sozlama: () => now.current.settings,
      matn: (id: string, text: string) => now.current.texts?.[id] ?? text, yozildi: (id: string, text: string) => now.current.onText?.(id, text),
      sarlavha: HB_TITLE, tolovMatn: "To‘lov qabul qilganda.",
      qidiruv: known ? "Tova, lagan, chelak..." : `${[...new Set(pieces.map((one) => one.name.split(/[\s,]+/)[0]))].slice(0, 3).map((word, index) => (index ? word.toLowerCase() : word)).join(", ") || "Nomini yozing"}...`,
      qoldi: (id: string, variant: string) => { const one = find(id); return !one ? 0 : local ? 99 : Math.min(99, leftOf(store, one, choiceOf(one, variant))); },
      yetkazish: (sum: number, zone: string) => (known || !rules.delivery || !rules.price ? null : billOf(rules, sum, false, null, zone || rules.zones[0] || "").ride),
      yubor: async (form: { payment: string } & Record<string, unknown>, lines: Line[]) => (now.current.shop ? now.current.shop.send({ ...(form as unknown as Parameters<NonNullable<typeof shop>["send"]>[0]), payment: form.payment as PaymentMethod }, lines.map((line) => { const one = find(line.id); return one && line.color && sizesOf(one).length ? { id: line.id, qty: line.qty, portion: line.color } : line; })) : { ok: false, text: "Bu ko‘rinishda buyurtma yuborilmaydi." }),
      xulosa: (result: { local?: boolean; pay?: unknown }, phone: string) => (demo ? "Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi." : result.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin buyurtmalar panelingizga tushadi." : `${result.pay === null ? "Karta orqali to‘lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. " : ""}${phone} raqamiga qo‘ng‘iroq qilamiz.`),
      karta: (result: { pay: CardPay; number: string }, after: () => void) => setPay({ pay: result.pay, number: result.number, after }), install: askInstall,
      tepaga: () => { if (node.getBoundingClientRect().top < 0) node.scrollIntoView({ block: "start" }); },
    };
    place.innerHTML = '<div class="navh"></div><main class="app" tabindex="-1"></main><footer class="foot-h"></footer><div class="bar"><div class="toasts" role="status" aria-live="polite"></div><div class="buyhost"></div><div class="tabhost"></div></div>';
    void import("@/lib/homebeka/app").then(({ mountHome }) => { if (!gone) drawn.current = mountHome(env) as Drawn; });
    return () => { gone = true; drawn.current = null; while (offs.length) offs.pop()!(); place.innerHTML = ""; };
    // Goods, rooms and texts are read through `now`: a new price redraws the page, not the whole shop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, editing, withShop, slug, local, known, facts, rules, usd, demo, no, store]);

  return (
    <div ref={root} className={cn("hb-all", live && "live")} data-hb={no}>
      <style>{HOMEBEKA_CSS}</style>
      {/* The pages are drawn here by the shop's own code; React keeps its hands off. */}
      <div ref={box} className="hb-in" style={paint} />
      {pay ? <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 sm:items-center"><div role="dialog" aria-modal="true" aria-label="Karta orqali to‘lov" className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[22px] bg-white text-[#14161f] sm:rounded-[22px]"><PayByCard first={pay.pay} number={pay.number} word="Buyurtma" main={{ background: primary, color: "#fff" }} close={() => { pay.after(); setPay(null); }} /></div></div> : null}
    </div>
  );
}
