"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { ALMAZ_KINDS, ALMAZ_OWN_LEAD, ALMAZ_PHOTO, ALMAZ_STRIP, ENGRAVED, GARNET, lchOf, turned, type AlmazShop } from "@/lib/almaz";
import { ALMAZ_CSS } from "@/lib/almaz-css";
import { almazPage } from "@/lib/almaz/page";
import { billOf, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { PaymentMethod, Product, Promo, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { colorsOf, priceOf, sizesOf, type Choice } from "@/lib/goods";
import { askInstall } from "@/lib/install";
import { useSame } from "@/lib/same";
import { leftOf, soldOut } from "@/lib/stock";

/**
 * The "Almaz Silver" design: the silver shop in Chorsu Gold Centre as it is, with the owner's name, goods, sizes and contacts.
 * The pages are the shop's own code (lib/almaz/app.js); this file gives it a place to live, the owner's facts and the orders.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Drawn = { again: () => void };
type Line = Choice & { id: string; qty: number };
const html = (text: string) => text.replace(/[&<>"']/g, (one) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[one]!);
const spaced = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, " ");
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const shelf = (keep: boolean) => { const memory = new Map<string, string>(); return { getItem: (key: string) => memory.get(key) ?? (keep ? read(key) : null), setItem: (key: string, value: string) => { memory.set(key, value); if (keep) try { localStorage.setItem(key, value); } catch { /* xotira yopiq */ } } }; };

/** "Toshi: moissanite" on a line of its own is a fact, the rest is the text. */
const FACT = /^([^:.]{2,30}):\s+(.+)$/;
const RING = /^(1[3-9]|2[0-6])([.,]\d{1,2})?$/;
const engraves = (product: Product) => (product.tags ?? []).some((tag) => tag.toLowerCase() === ENGRAVED.toLowerCase() || /yozuv|gravir/i.test(tag)) || /ism|yozuv|gravir/i.test(product.category);
/** A product of the panel in the shape the shop's own pages read. */
function pieceOf(product: Product) {
  const lines = (product.description ?? "").split(/\n+/).map((line) => line.trim()).filter(Boolean), sizes = sizesOf(product), portions = (product.portions ?? []).map((one) => one.name);
  const cost = product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price, least = portions.length && !product.hidePrice ? Math.min(...portions.map((portion) => priceOf(product, { portion })?.price ?? Infinity)) : cost;
  const photos = [...new Set([product.image, ...(product.images ?? [])].filter(Boolean))];
  return {
    id: product.id, nom: product.name, turkum: product.category, narx: Number.isFinite(least) ? least : 0, eski: !portions.length && cost && cost < product.price ? product.price : 0, dan: Boolean(product.from || portions.length > 1), rasm: photos[0] ?? "", rasmlar: photos,
    matn: lines.filter((line) => !FACT.test(line)).join(" "), faktlar: lines.flatMap((line) => FACT.exec(line)?.[2] ?? []).join(", "), olcham: Boolean(sizes.length || portions.length), olchamlar: portions.length ? portions : sizes, portsiya: portions.length > 0,
    uzuk: sizes.length > 0 && !portions.length && sizes.every((size) => RING.test(size)), ranglar: colorsOf(product), yozuv: engraves(product), katta: Boolean(product.featured),
  };
}
/** The owner's colour: the garnet of the page is turned to his hue. */
function paintOf(primary: string) {
  if (primary.toUpperCase() === GARNET.toUpperCase()) return { turn: 0, strength: 1 };
  const own = lchOf(primary), base = lchOf(GARNET);
  return { turn: own.c < 0.02 ? 0 : Math.round((own.h - base.h) * 10) / 10, strength: own.c < 0.02 ? 0.06 : Math.round(Math.min(1.05, Math.max(0.35, own.c / base.c)) * 100) / 100 };
}
const same = (one: string) => one.toLowerCase().replace(/[‘’ʻʼ`']/g, "").trim();
let count = 0;
const onSale = (products: Product[]) => { const goods = products.filter((one) => one.active && !one.draft && !one.offline); return { goods, pieces: goods.map(pieceOf) }; };

export function AlmazSite({ site: given, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const site = useSame(given), shop = useShop();
  const editing = Boolean(onText), withShop = Boolean(shop), live = Boolean(shipped && shop && !editing), slug = shop?.slug ?? "", local = !shop || shop.local;
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): AlmazShop | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as AlmazShop) : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]), rules = useMemo(() => rulesOf(site.style), [site.style]);
  const { goods, pieces } = useMemo(() => onSale(site.products), [site.products]);
  const kinds = useMemo(() => {
    const tiles = site.sections.filter((section) => section.type === "categories" && !section.hidden).flatMap((section) => { try { const list = section.data.items ?? section.data.list; return (typeof list === "string" ? JSON.parse(list) : Array.isArray(list) ? list : []) as { title?: string; image?: string }[]; } catch { return []; } });
    return [...new Set(pieces.map((one) => one.turkum).filter(Boolean))].map((name) => {
      const mine = pieces.filter((one) => one.turkum === name), ready = ALMAZ_KINDS.find(([title]) => same(title) === same(name)), photo = tiles.find((one) => one.title && same(one.title) === same(name))?.image;
      return { id: name, nom: name, rasm: (ready && mine.some((one) => one.rasm === ALMAZ_PHOTO(ready[1])) ? ALMAZ_PHOTO(ready[1]) : "") || (photo?.startsWith("data:") || photo?.startsWith("http") ? photo : "") || mine[0]?.rasm || "" };
    });
  }, [site.sections, pieces]);

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : GARNET, { turn, strength } = paintOf(primary), texts = site.style.texts;
  const lettered = pieces.some((one) => one.yozuv), stones = pieces.filter((one) => /moissanit|muassanit/i.test(`${one.nom} ${one.turkum} ${one.matn} ${one.faktlar}`)), stoneKind = kinds.find((one) => /moissanit|muassanit/i.test(one.nom))?.id;
  const stoned = stones.length > 0;
  const shell = useMemo(() => {
    const say = (id: string, text: string) => html(texts?.[id] ?? text), zones = rules.zones.length ? rules.zones.join(", ") : "", list = known
      ? [["Toshkent shahri", "Yandex orqali"], ["Viloyatlar", "BTS pochta orqali"], ["O‘zingiz olib ketish", facts.address]]
      : [...(rules.delivery ? [["Yetkazib berish", [zones, rules.price ? `${spaced(rules.price)} so‘mdan` : "", rules.free ? `${spaced(rules.free)} so‘mdan bepul` : ""].filter(Boolean).join(", ") || "Manzilingizni buyurtmada yozasiz"]] : []), ...(rules.pickup || !rules.delivery ? [["O‘zingiz olib ketish", facts.address || "Manzilni telefonda aytamiz"]] : [])];
    const page = almazPage({
      asl: Boolean(known), jonli: live, nom: html(facts.name), belgi: facts.logo ? `<img src="${html(facts.logo)}" alt="${html(facts.name)}">` : html(facts.name), tel: facts.tel, manzil: facts.address, insta: facts.instagram, kanal: html(facts.instagram), tg: known ? "" : html(facts.telegram),
      k1: say("k1", facts.title || facts.name), k2: say("k2", facts.text || ALMAZ_OWN_LEAD), yozuv: lettered, turkum: kinds.length > 1, moissanite: stoned ? encodeURIComponent(stoneKind ?? "") : null,
      yetkazish: list.map(([title, text]) => `<li><b>${html(title)}</b><span>${html(text)}</span></li>`).join(""), yetSarlavha: rules.delivery || known ? "Yetkazib berish" : "Olib ketish",
      qidir: known ? "Uzuk, braslet, moissanite" : html(kinds.slice(0, 2).map((one, index) => (index ? one.nom.toLowerCase() : one.nom)).join(", ") || "Nomini yozing"), uzuk: lettered || pieces.some((one) => one.uzuk), kumush: Boolean(known) || pieces.some((one) => /kumush|925/i.test(`${one.nom} ${one.matn} ${one.faktlar}`)),
    }) as string;
    // The owner's own picture stands in place of the ring.
    const own = facts.image && !facts.image.startsWith("/almaz/") && !facts.image.startsWith("/design/") ? html(facts.image) : "";
    return own ? page.replace('srcset="/almaz/hero-d.webp"', `srcset="${own}"`).replace(/src="\/almaz\/hero-m\.webp"([^>]*?)alt="[^"]*"/, `src="${own}"$1alt=""`) : page;
  }, [texts, rules, known, facts, live, lettered, kinds, pieces, stoned, stoneKind]);

  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), drawn = useRef<Drawn | null>(null), dirty = useRef(false);
  const [pay, setPay] = useState<{ pay: CardPay; number: string; after: () => void } | null>(null);
  const now = useRef({ site, goods, pieces, kinds, rules, shop, onText });
  useEffect(() => {
    const old = now.current;
    now.current = { site, goods, pieces, kinds, rules, shop, onText };
    if (drawn.current && (old.pieces !== pieces || old.kinds !== kinds)) drawn.current.again();
  });
  const usd = facts.currency === "usd", cards = Boolean(shop?.card), promos = Boolean(shop?.promos), demo = Boolean(shop?.demo);
  useEffect(() => {
    const node = root.current, place = box.current;
    if (!node || !place) return;
    // Typing on the page itself: the words are already there, a redraw would only take the cursor away.
    if (dirty.current) place.innerHTML = shell;
    dirty.current = true;
    let gone = false;
    const offs: (() => void)[] = [], off = (fn: () => void) => { offs.push(fn); };
    const inner = ["#bosh"], heard = new Set<() => void>(), calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toTop = () => { if (node.getBoundingClientRect().top < 0) node.scrollIntoView({ block: "start" }); };
    const nav = live
      ? { now: () => window.location.hash || "#bosh", go: (to: string) => { window.location.hash = to; }, up: () => window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" }), at: () => window.scrollY, to: (y: number) => window.scrollTo(0, y), on: (fn: () => void) => { window.addEventListener("hashchange", fn); const old = window.history.scrollRestoration; window.history.scrollRestoration = "manual"; off(() => { window.removeEventListener("hashchange", fn); window.history.scrollRestoration = old; }); } }
      : { now: () => inner[inner.length - 1], go: (to: string) => { if (editing) return; inner.push(to); heard.forEach((fn) => fn()); }, up: toTop, at: () => 0, to: toTop, on: (fn: () => void) => { heard.add(fn); off(() => heard.delete(fn)); } };
    const guard = (event: Event) => {
      const link = (event.target as Element).closest?.("a"), to = link?.getAttribute("href") ?? "";
      if (editing) { event.preventDefault(); event.stopPropagation(); return; }
      if (!link || live || !to.startsWith("#")) return;
      const stopped = event.defaultPrevented;
      event.preventDefault();
      if (!stopped && to.length > 1) nav.go(to);
    };
    node.addEventListener("click", guard, editing); off(() => node.removeEventListener("click", guard, editing));
    // In a preview the picture follows the width of the preview, not of the window.
    const wide = place.querySelector<HTMLSourceElement>(".kirish-rasm source");
    if (wide && !live) { const watch = new ResizeObserver(() => { const media = node.offsetWidth >= 700 ? "all" : "not all"; if (wide.media !== media) wide.media = media; }); watch.observe(node); off(() => watch.disconnect()); }
    const find = (id: string) => now.current.goods.find((one) => one.id === id), choice = (line: { olcham?: string | null; rang?: string }): Choice => ({ ...(line.olcham ? { portion: line.olcham } : {}), ...(line.rang ? { color: line.rang } : {}) });
    const store = () => ({ niche: "kiyim", sections: now.current.site.sections });
    const pickup = rules.pickup || !rules.delivery, sizes = pieces.find((one) => one.yozuv && one.uzuk)?.olchamlar.map((one) => Number(one.replace(",", ".")));
    const env = {
      root: node, no: (count += 1), live, known: Boolean(known), nav, off, gone: () => gone, key: `saytstudio-taqinchoq-${slug || "namuna"}-`, box: shelf(live), lenta: ALMAZ_STRIP,
      pul: (value: number) => (usd ? `$${spaced(value)}` : `${spaced(value)} so‘m`), rang: (hex: string) => (turn || strength !== 1 ? turned(hex, turn, strength) : hex),
      dokon: () => ({ nom: facts.name, tel: facts.tel, telefon: facts.phone, manzil: facts.address, instagram: known ? known.chat : facts.instagram, telegram: known ? "" : facts.telegram, ishVaqti: known ? "" : facts.hours, xarita: known ? known.map : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(facts.address)}` }),
      yozuv: { engKopHarf: 14, kenglik: [4, 5, 6], olchamlar: [15, 22] }, turkumlar: () => now.current.kinds, mahsulotlar: () => now.current.pieces, yozadi: () => now.current.pieces.some((one) => one.yozuv),
      ismli: () => { const list = now.current.pieces.filter((one) => one.yozuv && !env.tugadi(one.id)); return list.find((one) => one.uzuk && /ism/i.test(one.nom)) ?? list.find((one) => one.uzuk) ?? list.find((one) => !one.olcham) ?? now.current.pieces.find((one) => one.yozuv)!; },
      ismOlcham: (all: number[]) => (sizes?.length ? sizes : all),
      tugadi: (id: string) => { const one = find(id); return Boolean(one && !local && soldOut(store(), one)); }, qoldi: (line: { id: string; olcham?: string | null; rang?: string }) => { const one = find(line.id); return !one ? 0 : local ? 99 : Math.min(99, leftOf(store(), one, choice(line))); },
      narx: (line: { id: string; olcham?: string | null; rang?: string }) => { const one = find(line.id); return !one || one.hidePrice ? 0 : priceOf(one, choice(line))?.price ?? 0; },
      qoida: rules, usullar: () => (known ? [["yandex", "Toshkent shahri", "Yandex"], ["bts", "Viloyatga", "BTS pochta"], ["ozi", "O‘zim olib ketaman", "104-do‘kon"]] : [...(rules.delivery ? [["yetkazish", "Yetkazib berish", ""]] : []), ...(pickup ? [["ozi", "O‘zim olib ketaman", ""]] : [])]),
      tolovlar: () => (known ? [["naqd", "Naqd", ""]] : [...rules.pay.filter((one) => !(cards && one === "karta")).map((one) => [one, PAY[one], ""]), ...(cards && pieces.every((one) => one.narx && !one.dan) ? [["hozir", "Hozir karta orqali", ""]] : [])]),
      hisob: (sum: number, self: boolean, promo: Promo | null, zone: string) => billOf(rules, sum, self, promo, zone), promoBor: () => promos, promo: (code: string, phone: string, sum: number) => now.current.shop!.check(code, phone, sum),
      yubor: async (form: { payment: string } & Record<string, unknown>, lines: Line[]) => (now.current.shop ? now.current.shop.send({ ...(form as unknown as Parameters<NonNullable<typeof shop>["send"]>[0]), payment: form.payment as PaymentMethod }, lines) : { ok: false, text: "Bu ko‘rinishda buyurtma yuborilmaydi." }),
      xulosa: (result: { local?: boolean; pay?: unknown }, phone: string) => (demo ? "Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi." : result.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin buyurtmalar panelingizga tushadi." : `${result.pay === null ? "Karta orqali to‘lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. " : ""}Buyurtma do‘konga yetib bordi. Tez orada ${phone} raqamiga qo‘ng‘iroq qilamiz.`),
      karta: (result: { pay: CardPay; number: string }, after: () => void) => setPay({ pay: result.pay, number: result.number, after }), install: askInstall,
    };
    if (editing) place.querySelectorAll<HTMLElement>("[data-say]").forEach((one) => { const was = one.textContent ?? ""; one.contentEditable = "true"; one.spellcheck = false; one.classList.add("edit"); one.onblur = () => { const text = one.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (text !== was.trim()) now.current.onText?.(one.dataset.say!, text); }; });
    void import("@/lib/almaz/app").then(({ mountAlmaz }) => { if (!gone) drawn.current = mountAlmaz(env) as Drawn; });
    return () => { gone = true; drawn.current = null; while (offs.length) offs.pop()!(); };
    // `pieces` are read through `now`: a new price redraws the lists, not the whole page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shell, live, editing, withShop, slug, local, known, facts, rules, usd, turn, strength, cards, promos, demo]);

  const page = useMemo(() => ({ __html: shell }), [shell]);
  return (
    <div ref={root} className={cn("az-all", live && "live")} data-flat={withShop ? undefined : ""} data-hue={turn || strength !== 1 ? primary : undefined} style={turn || strength !== 1 ? ({ "--dh": turn, "--cs": strength } as CSSProperties) : undefined}>
      <style>{ALMAZ_CSS}</style>
      {/* The pages are drawn here by the shop's own code; React keeps its hands off. */}
      <div ref={box} className="az-in" dangerouslySetInnerHTML={page} />
      {pay ? <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 sm:items-center"><div role="dialog" aria-modal="true" aria-label="Karta orqali to‘lov" className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[22px] bg-white text-[#14161f] sm:rounded-[22px]"><PayByCard first={pay.pay} number={pay.number} word="Buyurtma" main={{ background: primary, color: "#fff" }} close={() => { pay.after(); setPay(null); }} /></div></div> : null}
    </div>
  );
}
