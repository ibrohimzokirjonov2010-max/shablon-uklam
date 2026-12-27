"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type MouseEvent as Press, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Beside, BoxIcon, depart, Dock, flyToCart, Glass, Icon, land, Logo, useBoxOpen, useRefracts, useSheen, type Tab } from "./applebox-kit";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { BOX_CATS, BOX_HERO, BOX_LEAD, BOX_MORE, BOX_TITLE, FRESH, ROBOT, SHOT, type BoxCategory, type BoxFacts } from "@/lib/applebox";
import { APPLEBOX_CSS } from "@/lib/applebox-css";
import { billOf, dayNumber, PAY, rulesOf, todayNumber } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { PaymentMethod, Product, Promo as Code, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import { money } from "@/lib/format";
import { paintOf } from "@/lib/fortime";
import { colorsOf, sizesOf } from "@/lib/goods";
import { cleanPhone } from "@/lib/phone";

/**
 * The "Apple Box" design: the Apple Box gadget shop as it is, with the owner's name, contacts and goods.
 * What only that shop can promise (its three shops, its gift, its videos) stands on the template's own page; an owner's site says what his panel says.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Place = "home" | "katalog" | "mahsulot" | "qidiruv" | "savat" | "buyurtma" | "kabinet" | "saralangan" | "dokonlar";
type View = { at: Place; key: string };
type Item = { id: string; product: Product; name: string; cat: string; price: number | null; was: number; shots: string[]; colors: { name: string; hex: string; shot: string }[]; sizes: string[]; label: string; short: string; points: string[]; kit: string[]; post: number; fresh: boolean; here: boolean; words: string[] };
type Cat = BoxCategory & { count: number };
/** A thing at a special price until a day; on the shop's own page it brings a gift. */
type Offer = { item: Item; ends: number; was: number; gift: Item | null; percent: number };
type Line = { key: string; item: Item; size: string; color: string; qty: number; sum: number; note: string };
type Saved = { key: string; number: string; at: number; text: string; total: number; ride: number; gifts: number; name: string; phone: string; demo: boolean; trial: boolean; rows: { id: string; name: string; image: string; qty: number; sum: number; note: string }[] };
type Who = { name: string; phone: string; pickup: boolean; region: string; address: string; branch: string; pay: string };
type Branch = { id: string; name: string; area: string; hint: string; yandex: string; google: string };
type Facts = ReturnType<typeof factsOf>;
type Way = "fwd" | "back" | "tab";
const NOBODY: Who = { name: "", phone: "", pickup: false, region: "Toshkent shahri", address: "", branch: "", pay: "" };

const heartStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});
const orderStore = deviceStore<Record<string, Saved[]>>("saytstudio-buyurtmalarim-v1", {});
const whoStore = deviceStore<Record<string, Who>>("saytstudio-xaridor-v1", {});
const REGIONS = ["Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", "Farg‘ona", "Jizzax", "Xorazm", "Namangan", "Navoiy", "Qashqadaryo", "Qoraqalpog‘iston", "Samarqand", "Sirdaryo", "Surxondaryo"];

const PLACES = /^#(katalog|mahsulot|qidiruv|savat|buyurtma|kabinet|saralangan|dokonlar)(?:-(.+))?$/;
const readView = (hash: string): View => {
  const [, at, key = ""] = PLACES.exec(hash) ?? [];
  let plain = key;
  try { plain = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return at ? { at: at as Place, key: plain } : { at: "home", key: "" };
};
/** Which way the next page comes in; the browser's own "back" brings it from the left. */
const turn: { way: Way } = { way: "tab" };
const onHash = (run: () => void) => {
  const back = (event: Event) => { if (event.isTrusted) turn.way = "back"; run(); };
  window.addEventListener("hashchange", run); window.addEventListener("popstate", back);
  return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", back); };
};
const spots = new Map<string, number>();
let clock = 0;
/** The seconds are counted only in the visitor's browser. */
const onSecond = (run: () => void) => { clock = Date.now(); const timer = window.setInterval(() => { clock = Date.now(); run(); }, 1000); run(); return () => window.clearInterval(timer); };
const useNow = () => useSyncExternalStore(onSecond, () => clock, () => 0);
/** Only whether the hour has come: the page is not drawn again every second for it. */
const useBefore = (ends: number) => useSyncExternalStore(onSecond, () => clock > 0 && clock < ends, () => false);

const lightOf = (hex: string) => { const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "f4af3e"; const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16)); return red * 0.299 + green * 0.587 + blue * 0.114; };
const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const leftOf = (product: Product, size = "", color = "") => { const rows = (product.variants ?? []).filter((one) => (!size || one.size === size) && (!color || one.color === color)); return product.stock <= 0 ? 0 : rows.length ? rows.reduce((sum, one) => sum + one.stock, 0) : product.stock; };

/* Kirill va lotin, oʻ/o', x/h farqlarini tenglashtiradi: "чехол", "chexol" va "chehol" bir xil topiladi. */
const CYR: Record<string, string> = { а: "a", б: "b", в: "v", г: "g", ғ: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", қ: "q", л: "l", м: "m", н: "n", о: "o", ў: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ҳ: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya" };
const norm = (text: string) => text.toLowerCase().replace(/[а-яёўқғҳ]/g, (one) => CYR[one] ?? one).replace(/[ʻʼ‘’'`´]/g, "").replace(/x/g, "h").replace(/w/g, "v").replace(/[^a-z0-9]+/g, " ").trim();
const near = (a: string, b: string) => { if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false; let i = 0; while (i < a.length && a[i] === b[i]) i += 1; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); };
function search(items: Item[], text: string) {
  const words = norm(text).split(" ").filter(Boolean);
  if (!words.length) return [];
  return items.map((item) => {
    const name = norm(item.name).split(" ");
    let points = 0;
    for (const word of words) {
      const hit = name.some((one) => one.startsWith(word)) ? 5 : item.words.some((one) => one.startsWith(word)) ? 3 : word.length > 2 && item.words.some((one) => one.includes(word)) ? 2 : item.words.some((one) => near(word, one)) ? 1 : 0;
      if (!hit) return { item, points: 0 };
      points += hit;
    }
    return { item, points };
  }).filter((one) => one.points).sort((a, b) => b.points - a.points).map((one) => one.item);
}
function itemOf(product: Product): Item {
  const more = BOX_MORE.get(product.id), shots = [product.image, ...(product.images ?? [])].filter(Boolean), names = colorsOf(product), cost = costOf(product);
  const [short = "", ...rest] = (product.description ?? "").split(/\n+/).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter(Boolean);
  const kit = rest.find((line) => /^qutida:/i.test(line));
  const sizes = sizesOf(product), label = more?.label || (sizes.some((one) => /iphone|pro|max|plus|mini/i.test(one)) ? "Modeli" : "O‘lcham"), tags = product.tags ?? [], points = rest.filter((line) => line !== kit);
  return {
    id: product.id, product, name: product.name, cat: product.category, price: cost || null, was: cost && cost < product.price ? product.price : 0, shots, sizes, label, short, points, kit: kit ? kit.slice(kit.indexOf(":") + 1).split(/[;,]/).map((one) => one.trim()).filter(Boolean) : [], post: more?.post ?? 0,
    colors: names.map((name, index) => ({ name, hex: more?.paint[name] ?? paintOf(name), shot: shots.length === names.length ? shots[index] : shots[0] ?? "" })),
    fresh: tags.some((tag) => norm(tag) === norm(FRESH)), here: product.stock > 0, words: norm([product.name, more?.words ?? "", ...tags, product.brand ?? "", short, ...points, product.category].join(" ")).split(" "),
  };
}

type Kit = {
  site: Site; known: BoxFacts | null; facts: Facts; rules: ReturnType<typeof rulesOf>; items: Item[]; byId: Map<string, Item>; cats: Cat[]; branches: Branch[]; offer: Offer | null; slug: string; live: boolean; works: boolean; editing: boolean; primary: string;
  lines: Line[]; count: number; total: number; gifts: number; hearts: string[]; heart: (id: string) => void; sum: (value: number) => string; bare: (value: number) => string;
  open: (at: Place, key?: string, way?: Way) => void; back: (at: Place) => void; pick: { cat: string; sort: string; text: string }; setPick: (next: { cat: string; sort: string; text: string }) => void; tell: (text: string, act?: [string, () => void]) => void; say: (id: string, drawn: string) => ReactNode;
  chat: (text?: string) => string; ask: (item: Item) => string; put: (item: Item, choice: { size?: string; color?: string; qty?: number }, from: Element | null) => boolean; drop: (line: Line) => void;
};
const Ctx = createContext<Kit | null>(null);
const useKit = () => useContext(Ctx)!;

export function AppleboxSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText), works = Boolean(shop && !editing), live = Boolean(shipped && works);
  const texts = site.style.texts ?? {};
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): BoxFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as BoxFacts) : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]);
  const rules = useMemo(() => { const own = rulesOf(site.style); return known ? { ...own, pickup: true, pay: ["naqd", "karta"] as PaymentMethod[] } : own; }, [site.style, known]);
  const items = useMemo(() => site.products.filter((one) => one.active && !one.draft).map(itemOf), [site.products]);
  const byId = useMemo(() => new Map(items.map((one) => [one.id, one])), [items]);
  const cats = useMemo((): Cat[] => {
    const names = [...new Set(items.map((one) => one.cat).filter(Boolean))], ready = BOX_CATS.filter((one) => names.includes(one.name)), papers = BOX_CATS.filter((one) => !ready.includes(one) && !one.dark);
    const all = [...ready.map((one) => one.name), ...names.filter((name) => !ready.some((one) => one.name === name))];
    return all.map((name, index) => { const inside = items.filter((one) => one.cat === name), own = ready.find((one) => one.name === name); return own ? { ...own, count: inside.length } : { id: name, name, note: `${inside.length} ta mahsulot`, img: inside.find((one) => one.shots.length)?.shots[0] ?? "", bg: (papers.length ? papers : BOX_CATS.filter((one) => !one.dark))[(index - ready.length + (papers.length > 1 && !ready.length ? 0 : 1)) % Math.max(1, papers.length)]?.bg ?? "#dfe3ea", count: inside.length }; });
  }, [items]);
  const branches = useMemo((): Branch[] => {
    if (known) return known.branches.map((one) => ({ ...one, yandex: `https://yandex.uz/maps/?pt=${one.lng},${one.lat}&z=17&l=map`, google: `https://maps.google.com/maps?q=${one.lat},${one.lng}` }));
    const list = rules.points?.length ? rules.points.map((one) => ({ name: one.name, area: one.address })) : facts.address ? [{ name: facts.name, area: facts.address }] : [];
    return list.map((one) => { const q = encodeURIComponent(`${one.area}`); return { id: one.name + one.area, name: one.name, area: one.area, hint: facts.hours, yandex: `https://yandex.uz/maps/?text=${q}`, google: `https://www.google.com/maps/search/?api=1&query=${q}` }; });
  }, [known, rules.points, facts.address, facts.name, facts.hours]);

  const ends = useMemo(() => {
    if (known) return Date.parse(known.promo.ends);
    const deal = (site.style.deals ?? []).filter((one) => one.active && one.percent > 0 && dayNumber(one.from) <= todayNumber() && dayNumber(one.to) >= todayNumber()).sort((a, b) => b.percent - a.percent)[0];
    return deal ? Date.parse(`${deal.to.split(".").reverse().join("-")}T23:59:59+05:00`) : 0;
  }, [known, site.style.deals]);
  const running = useBefore(ends);
  const offer = useMemo((): Offer | null => {
    if (!running) return null;
    if (known) { const item = byId.get(known.promo.product); return item ? { item, ends, was: known.promo.was, gift: byId.get(known.promo.gift) ?? null, percent: 0 } : null; }
    const item = items.filter((one) => one.was && one.price && one.here && one.shots.length).sort((a, b) => a.price! / a.was - b.price! / b.was)[0];
    return item ? { item, ends, was: item.was, gift: null, percent: Math.round((1 - item.price! / item.was) * 100) } : null;
  }, [running, known, byId, items, ends]);

  const sum = useCallback((value: number) => money(value, facts.currency).replace("'", "‘").replace(/ /g, "\u00a0"), [facts.currency]);
  const bare = useCallback((value: number) => money(value, facts.currency).replace(/\s*so'm$/, "").replace(/ /g, "\u00a0"), [facts.currency]);

  const lines = useMemo((): Line[] => [...(shop?.lines ?? [])].reverse().flatMap((one) => {
    const item = byId.get(one.product.id), [, size = "", color = ""] = one.key.split("|");
    return item ? [{ key: one.key, item, size, color, qty: one.qty, sum: one.price * one.qty, note: [color, size].filter(Boolean).join(", ") }] : [];
  }), [shop?.lines, byId]);
  const count = lines.reduce((all, one) => all + one.qty, 0), gifts = offer?.gift ? lines.reduce((all, one) => all + (one.item.id === offer.item.id ? one.qty : 0), 0) : 0;

  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const [way, setWay] = useState<Way>("tab");
  const view = live ? readView(hash) : inner, place = `${view.at}-${view.key}`;
  const [pick, setPick] = useState({ cat: "", sort: "", text: "" });
  const page = useRef<HTMLDivElement>(null);
  const open = (at: Place, key = "", going: Way = "fwd") => {
    if (editing) return;
    turn.way = going;
    if (!live) { setWay(going); setInner({ at, key }); return; }
    if (`${at}-${key}` === place) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    spots.set(place, window.scrollY);
    spots.delete(`${at}-${key}`);
    flushSync(() => {
      setWay(going);
      window.history.pushState(null, "", at === "home" ? window.location.pathname + window.location.search : `#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
  };
  useEffect(() => { if (!live) return; const come = (event: Event) => { if (event.isTrusted) setWay("back"); }; window.addEventListener("popstate", come); return () => window.removeEventListener("popstate", come); }, [live]);
  const before = useRef(place);
  useLayoutEffect(() => {
    if (before.current === place) return;
    before.current = place;
    if (!live) { const root = page.current; if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start" }); return; }
    window.scrollTo({ top: spots.get(place) ?? 0, behavior: "instant" });
  }, [live, place]);
  const back = (at: Place) => { if (live && spots.size && window.history.length > 1) window.history.back(); else open(at, "", "back"); };
  useSheen(live);

  const [note, setNote] = useState<{ text: string; act?: [string, () => void]; turn: number } | null>(null);
  const tell = (text: string, act?: [string, () => void]) => setNote((old) => ({ text, act, turn: (old?.turn ?? 0) + 1 }));
  useEffect(() => { if (!note) return; const wait = window.setTimeout(() => setNote(null), 4200); return () => window.clearTimeout(wait); }, [note]);
  const slug = shop?.slug ?? "", all = heartStore.use()[slug];
  const hearts = useMemo(() => (all ?? []).filter((id) => byId.has(id)), [all, byId]);
  const heart = (id: string) => { if (works) heartStore.write({ ...heartStore.read(), [slug]: hearts.includes(id) ? hearts.filter((one) => one !== id) : [id, ...hearts].slice(0, 200) }); };
  const toCart: [string, () => void] = ["Savatni ochish", () => open("savat")];
  const put: Kit["put"] = (item, { size = "", color = "", qty = 1 }, from) => {
    if (!shop) return false;
    if (item.product.offline || item.product.portions?.length || item.product.extras?.length) { shop.add(item.product); return false; }
    if (!shop.put(item.product, { ...(size ? { portion: size } : {}), ...(color ? { color } : {}) }, qty)) return false;
    flyToCart(from);
    tell(offer?.gift && offer.item.id === item.id ? "Braslet va sovg‘asi qutida" : "Qutiga tushdi", toCart);
    return true;
  };
  const drop = (line: Line) => { shop?.change(line.key, -line.qty); tell(`${line.item.name} olib tashlandi`, ["Qaytarish", () => shop?.put(line.item.product, { ...(line.size ? { portion: line.size } : {}), ...(line.color ? { color: line.color } : {}) }, line.qty)]); };
  const chat = (text = "") => (facts.telegram ? `https://t.me/${facts.telegram}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "");
  const ask = (item: Item) => chat(`Assalomu alaykum! «${item.name}» narxi qancha va hozir bormi?${known && item.post ? `\nhttps://t.me/${known.channel}/${item.post}` : ""}`);
  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : "#F4AF3E", sun = primary.toUpperCase() === "#F4AF3E", night = lightOf(primary) < 135;
  const mix = (part: number, other: string) => `color-mix(in srgb,${primary} ${part}%,${other})`;
  const paint = sun ? {} : { "--amber": primary, "--amber-d": mix(84, "#000"), "--amber-l": mix(86, "#fff"), "--amber-2": mix(82, "#fff"), "--amber-3": mix(94, "#fff"), "--amber-p": mix(17, "#fff"), "--hero-p": night ? "#ffffffd9" : mix(24, "#17171c"), "--on": night ? "#fff" : "#17171c", "--foot": night ? mix(45, "#fff") : primary };
  const kit: Kit = { site, known, facts, rules, items, byId, cats, branches, offer, slug, live, works, editing, primary, lines, count, total: shop?.total ?? 0, gifts, hearts, heart, sum, bare, open, back, pick, setPick, tell, say, chat, ask, put, drop };
  const item = view.at === "mahsulot" ? byId.get(view.key) : undefined;
  const tab: Tab = view.at === "home" ? "home" : view.at === "katalog" || view.at === "mahsulot" ? "katalog" : view.at === "qidiruv" ? "qidiruv" : view.at === "savat" || view.at === "buyurtma" ? "savat" : "kabinet";
  const beside = Boolean(item) || (count > 0 && (view.at === "savat" || (view.at === "buyurtma" && !view.key)));
  const refracts = useRefracts();
  return (
    <Ctx.Provider value={kit}>
      <div ref={page} className={cn("ab-all", sun && "sun", night && "night", live && "live")} data-lens={refracts ? "on" : "off"} style={paint as CSSProperties}>
        <style>{APPLEBOX_CSS}</style>
        <div className="ab"><div className="ab-in">
          <DeskNav at={view.at} />
          <main key={place} className={cn("page", live && way)}>
            {view.at === "home" ? <Home /> : view.at === "katalog" ? <Catalog /> : view.at === "qidiruv" ? <Search /> : item ? <Thing item={item} /> : view.at === "savat" ? <Cart /> : view.at === "buyurtma" ? (view.key ? <Done id={view.key} /> : <Checkout />)
              : view.at === "kabinet" ? <Cabinet /> : view.at === "saralangan" ? <Favs /> : view.at === "dokonlar" ? <Shops />
              : <><TopBar title="Topilmadi" back="home" /><div className="wrap pg empty"><h1>Bu sahifa yo‘q</h1><p>Mahsulot sotilib ketgan yoki havola eskirgan bo‘lishi mumkin.</p><button type="button" className="btn ink" onClick={() => open("home")}>Bosh sahifaga</button></div></>}
          </main>
        </div></div>
        {works ? <div className="ab-out"><div className="ab-in">
          {note ? <div className="toast" key={note.turn} role="status"><Glass bezel={14} scale={28} blur={6} /><span>{note.text}</span>{note.act ? <button type="button" onClick={() => { const [, run] = note.act!; setNote(null); run(); }}>{note.act[0]}</button> : null}</div> : null}
          {live ? <Dock at={tab} beside={beside} count={count} place={place} go={(to) => { if (to === "katalog" && view.at !== "katalog") setPick({ cat: "", sort: "", text: "" }); open(to, "", "tab"); }} /> : null}
        </div></div> : null}
      </div>
    </Ctx.Provider>
  );
}

/* ------------------------------------------------- small parts */

const Brand = () => { const { known, facts } = useKit(); return known ? <Logo /> : <span className="logo name">{facts.logo ? <img src={facts.logo} alt="" /> : null}<span>{facts.name}</span></span>; };
const twin = (src: string) => (src.startsWith("/applebox/p/") ? src.replace(/\.webp$/, "-s.webp") : src);
function Pic({ src, alt = "", eager, sizes = "(min-width:960px) 280px, 46vw" }: { src: string; alt?: string; eager?: boolean; sizes?: string }) {
  if (!src) return <span className="noimg" aria-hidden>{alt.slice(0, 1)}</span>;
  const own = !src.startsWith("/applebox/p/") && !src.endsWith(".svg");
  return <img src={twin(src)} srcSet={own || twin(src) === src ? undefined : `${twin(src)} 480w, ${src} 960w`} sizes={own ? undefined : sizes} className={own ? "photo" : undefined} width={480} height={480} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}
function Price({ item }: { item: Item }) {
  const { bare, sum, offer, facts } = useKit();
  if (item.price === null) return <span className="ask">Narxini so‘rang</span>;
  const was = offer?.item.id === item.id ? offer.was : item.was;
  return <span className="price"><b>{bare(item.price)}</b>{facts.currency === "usd" ? null : " so‘m"}{was ? <s>{sum(was)}</s> : null}</span>;
}
function Heart({ item }: { item: Item }) {
  const { hearts, heart } = useKit(), on = hearts.includes(item.id);
  return <button type="button" className={cn("heart", on && "on")} aria-pressed={on} aria-label={on ? "Saralangandan olib tashlash" : "Saralanganga qo‘shish"} onClick={() => heart(item.id)}>{on ? Icon.heartF : Icon.heart}</button>;
}
function Card({ item, eager }: { item: Item; eager?: boolean }) {
  const { open, put, ask, sum, offer, facts } = useKit(), ref = useRef<HTMLElement>(null), choose = item.sizes.length > 0;
  const go = () => { depart(item.id, ref.current); open("mahsulot", item.id); };
  const add = (event: Press) => {
    event.preventDefault();
    if (item.price === null) { const to = ask(item); if (to) window.open(to, "_blank", "noopener"); else if (facts.tel) window.location.assign(`tel:${facts.tel}`); else go(); return; }
    if (choose || !item.here) { go(); return; }
    put(item, { color: item.colors[0]?.name }, ref.current);
  };
  return (
    <article className="card" ref={ref} data-mahsulot={item.id}>
      <button type="button" className="go" onClick={go} aria-label={`${item.name}, ${item.price ? sum(item.price) : "narxi so‘rov bo‘yicha"}`}>
        <div className="tile"><Pic src={item.colors[0]?.shot ?? item.shots[0] ?? ""} alt={item.name} eager={eager} />
          {!item.here ? <span className="tag gone">Tugagan</span> : offer?.gift && offer.item.id === item.id ? <span className="tag hot">+ sovg‘a</span> : item.was ? <span className="tag hot">−{Math.round((1 - item.price! / item.was) * 100)}%</span> : item.fresh ? <span className="tag">Yangi</span> : null}
          {item.colors.length ? <span className="dots" aria-label={`${item.colors.length} xil rang`}>{item.colors.slice(0, 6).map((one) => <i key={one.name} style={{ background: one.hex }} />)}</span> : null}
        </div>
        <h3>{item.name}</h3>
        <Price item={item} />
      </button>
      <Heart item={item} />
      <button type="button" className="add" onClick={add} aria-label={item.price === null ? `${item.name}: narxini so‘rash` : choose ? `${item.name}: ${item.label.toLowerCase()} tanlash` : `${item.name}: savatga qo‘shish`}>{item.price === null ? (ask(item) ? Icon.send : Icon.phone) : Icon.plus}</button>
    </article>
  );
}
function Stepper({ qty, set, label, min = 0, max = 20 }: { qty: number; set: (qty: number) => void; label: string; min?: number; max?: number }) {
  return <div className="step" role="group" aria-label={`${label} soni`}><button type="button" onClick={() => set(qty - 1)} disabled={qty <= min} aria-label={qty > 1 || min ? "Kamaytirish" : "Olib tashlash"}>{qty > 1 || min ? Icon.minus : Icon.trash}</button><output aria-live="polite">{qty}</output><button type="button" onClick={() => set(qty + 1)} disabled={qty >= max} aria-label="Ko‘paytirish">{Icon.plus}</button></div>;
}
function TopBar({ title, back, home, item }: { title?: string; back?: Place; home?: boolean; item?: Item }) {
  const { live, works, facts, hearts, heart, open, back: goBack, tell, count } = useKit(), [stuck, set] = useState(false), on = Boolean(item && hearts.includes(item.id));
  useEffect(() => { if (!live) return; const look = () => set(window.scrollY > (home ? 12 : 44)); const frame = requestAnimationFrame(look); window.addEventListener("scroll", look, { passive: true }); return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", look); }; }, [home, live]);
  const share = async () => { if (!item || !works) return; const url = window.location.href; try { if (navigator.share) await navigator.share({ title: item.name, url }); else { await navigator.clipboard.writeText(url); tell("Havola nusxalandi"); } } catch { /* bekor qilindi */ } };
  return (
    <header className={cn("top", stuck && "stuck", home && "home")}>
      <div className="edge" />
      {back ? <button type="button" className="gbtn" onClick={() => goBack(back)} aria-label="Orqaga"><Glass bezel={13} scale={26} blur={2.5} />{Icon.back}</button> : home ? <button type="button" className="brand" aria-label={facts.name} onClick={() => open("home")}><Brand /></button> : <span className="gap" />}
      {title ? <span className="ttl" aria-hidden>{title}</span> : null}
      <div className="gbtn pair"><Glass bezel={13} scale={26} blur={2.5} />
        {item ? <><button type="button" onClick={() => void share()} aria-label="Ulashish">{Icon.share}</button><button type="button" className={on ? "on" : ""} aria-pressed={on} aria-label={on ? "Saralangandan olib tashlash" : "Saralanganga qo‘shish"} onClick={() => heart(item.id)}>{on ? Icon.heartF : Icon.heart}</button></>
          : <>{facts.tel ? <a href={`tel:${facts.tel}`} aria-label="Qo‘ng‘iroq qilish">{Icon.phone}</a> : null}<button type="button" onClick={() => open("saralangan")} aria-label={`Saralanganlar, ${hearts.length} ta`}>{hearts.length ? Icon.heartF : Icon.heart}</button></>}
        {live ? null : <button type="button" aria-label={`Savat, ${count} ta`} onClick={() => open("savat")}><BoxIcon solid={count > 0} /></button>}
      </div>
    </header>
  );
}
function DeskNav({ at }: { at: Place }) {
  const { known, facts, open, setPick, count, total, bare, hearts, branches } = useKit(), boxOpen = useBoxOpen();
  return (
    <header className="desk"><div className="desk-in"><Glass bezel={24} scale={54} blur={4} />
      <button type="button" className="brand" aria-label={facts.name} onClick={() => open("home")}><Brand /></button>
      <nav aria-label="Asosiy menyu">
        <button type="button" aria-current={at === "katalog" ? "page" : undefined} onClick={() => { setPick({ cat: "", sort: "", text: "" }); open("katalog"); }}>Katalog</button>
        {branches.length || facts.tel ? <button type="button" aria-current={at === "dokonlar" ? "page" : undefined} onClick={() => open("dokonlar")}>{branches.length > 1 ? "Do‘konlar" : branches.length ? "Do‘kon" : "Aloqa"}</button> : null}
        <button type="button" aria-current={at === "kabinet" ? "page" : undefined} onClick={() => open("kabinet")}>Buyurtmalarim</button>
      </nav>
      <button type="button" className="desk-search" onClick={() => open("qidiruv")}>{Icon.search}<span>{known ? "Powerbank, soat, chexol…" : "Mahsulot qidirish"}</span></button>
      {facts.tel ? <a className="desk-tel" href={`tel:${facts.tel}`}>{facts.phone.replace(/^\+998\s*/, "")}</a> : null}
      <button type="button" className="ico" onClick={() => open("saralangan")} aria-label={`Saralanganlar, ${hearts.length} ta`}>{hearts.length ? Icon.heartF : Icon.heart}</button>
      <button type="button" className="desk-cart" onClick={() => open("savat")} data-cart-target="" aria-label={`Savat, ${count} ta mahsulot`}><BoxIcon open={boxOpen} />{count ? <><b>{count}</b><span>{bare(total)}</span></> : <span>Savat</span>}</button>
    </div></header>
  );
}

/* ------------------------------------------------- the first page */

/** The open box with gadgets coming out of it; the shop's name is printed on its side. */
function HeroBox() {
  const { known, facts, live } = useKit(), ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, x = 0, y = 0;
    const draw = () => { frame = 0; el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3)); }, soon = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const move = (event: PointerEvent) => { if (event.pointerType !== "mouse") return; x = event.clientX / window.innerWidth - 0.5; soon(); }, roll = () => { if (window.scrollY < 900) { y = window.scrollY / 900; soon(); } };
    window.addEventListener("pointermove", move, { passive: true }); window.addEventListener("scroll", roll, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", roll); cancelAnimationFrame(frame); };
  }, [live]);
  const own = facts.image.startsWith("data:") || /^https?:/.test(facts.image) ? facts.image : "";
  if (own) return <div className="hbox shot"><img src={own} alt={facts.name} /></div>;
  const [, left, top, width, w, h] = BOX_HERO[7], name = facts.name.toUpperCase();
  return (
    <div className="hbox" ref={ref} role="img" aria-label={`Ochiq ${facts.name} qutisi: ichida chexol, robot zaryadlovchi, powerbank, smart soat, uzuk va quloqchin`}>
      {BOX_HERO.map(([layer, l, t, size, pw, ph, far], index) => <img key={layer} className={far ? "rise" : layer} style={{ left: `${l}%`, top: `${t}%`, width: `${size}%`, "--i": index, "--d": far } as CSSProperties} src={`/applebox/hero/${layer === "front" && !known ? "front-toza" : layer}.webp`} width={pw} height={ph} alt="" fetchPriority={layer === "front" ? "high" : undefined} draggable={false} />)}
      {known ? null : <svg className="box-name" viewBox={`0 0 ${w} ${h}`} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }} aria-hidden><text transform="matrix(1,.219,.02,1,458,412)" textAnchor="middle" fill="#0b0b10" style={{ fontSize: Math.min(86, 560 / (Math.max(5, name.length) * 0.68)) }}>{name.length > 26 ? `${name.slice(0, 25)}…` : name}</text></svg>}
    </div>
  );
}
function Countdown({ ends }: { ends: number }) {
  const now = useNow(), s = Math.max(0, Math.floor((ends - (now || ends)) / 1000));
  const parts: [number, string][] = [[Math.floor(s / 86400), "kun"], [Math.floor(s / 3600) % 24, "soat"], [Math.floor(s / 60) % 60, "daqiqa"], [s % 60, "soniya"]];
  return <div className="count" role="timer" aria-label={`Aksiya tugashiga ${parts[0][0]} kun ${parts[1][0]} soat qoldi`}>{parts.map(([value, label]) => <span key={label} aria-hidden><b>{String(value).padStart(2, "0")}</b>{label}</span>)}</div>;
}
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const dayText = (time: number) => { const at = new Date(time + 5 * 3_600_000); return `${at.getUTCDate()}-${MONTHS[at.getUTCMonth()]}`; };
function Promo({ offer }: { offer: Offer }) {
  const { put, open, bare, sum, facts } = useKit(), art = useRef<HTMLDivElement>(null), { item, gift } = offer;
  return (
    <section className="promo" id="ab-aksiya" data-dark="">
      <div className="promo-art" ref={art}><Pic src={item.shots[0]} sizes="(min-width:960px) 420px, 70vw" />{gift ? <Pic src={gift.shots[0]} sizes="(min-width:960px) 260px, 40vw" /> : null}</div>
      <div className="promo-tx">
        <h2>{gift ? "Braslet oling, quloqchin sovg‘aga" : `${item.name}: ${offer.percent}% arzon`}</h2>
        <p>{gift ? "VUP smart braslet bilan simsiz quloqchin bepul. " : item.short ? `${item.short} ` : ""}Aksiya <span className="nw">{dayText(offer.ends)}gacha.</span></p>
        <Countdown ends={offer.ends} />
        <div className="promo-buy"><span className="price"><b>{bare(item.price!)}</b>{facts.currency === "usd" ? null : " so‘m"}<s>{sum(offer.was)}</s></span>
          <button type="button" className="btn amber" onClick={() => { if (item.sizes.length) open("mahsulot", item.id); else put(item, { color: item.colors[0]?.name }, art.current); }}>Savatga qo‘shish</button></div>
      </div>
    </section>
  );
}
function Robot({ item }: { item: Item }) {
  const { open, ask, live } = useKit(), [face, set] = useState<"open" | "closed" | "happy">("open");
  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wait = 0, wink = 0;
    const loop = () => { wait = window.setTimeout(() => { set((old) => (old === "happy" ? old : "closed")); wink = window.setTimeout(() => set((old) => (old === "closed" ? "open" : old)), 140); loop(); }, 2200 + Math.random() * 2600); };
    loop();
    return () => { window.clearTimeout(wait); window.clearTimeout(wink); };
  }, [live]);
  const smile = () => { set("happy"); navigator.vibrate?.(10); window.setTimeout(() => set("open"), 1500); }, to = ask(item);
  return (
    <section className="robot">
      <button type="button" className="robot-art" onClick={smile} aria-label="Robotga teging, jilmayadi">{(["open", "closed", "happy"] as const).map((one) => <img key={one} src={SHOT(`robot--${one}`)} width={960} height={960} alt="" loading="lazy" style={{ opacity: face === one ? 1 : 0 }} draggable={false} />)}</button>
      <div className="robot-tx"><h2>Bu zaryadlovchi sizga qarab turadi</h2><p>Remax robotining ekranida jonli yuz bor. Unga teging, jilmayadi. Tepasidagi magnitli panel esa telefonni quvvatlaydi.</p>
        <div className="acts"><button type="button" className="btn ink" onClick={() => open("mahsulot", item.id)}>Batafsil</button>{item.price === null && to ? <a className="btn line" href={to} target="_blank" rel="noopener">Narxini so‘rash</a> : null}</div></div>
    </section>
  );
}
const STEPS = [150000, 200000, 300000, 400000, 500000, 600000, 900000, 1250000, 1600000];
/** Round sums that part the goods of any shop evenly. */
function stepsOf(items: Item[], fixed: boolean) {
  if (fixed) return STEPS;
  const costs = items.flatMap((one) => (one.price ? [one.price] : [])).sort((a, b) => a - b), top = costs.at(-1) ?? 0;
  const round = (value: number) => { const step = 10 ** Math.max(0, String(Math.round(value)).length - 2) * 5; return Math.ceil(value / step) * step; };
  return [...new Set(Array.from({ length: 9 }, (_, index) => round(costs[Math.min(costs.length - 1, Math.floor(((index + 1) / 9) * costs.length))] ?? top)))];
}
function Budget() {
  const { items, known, bare, sum, facts } = useKit(), steps = useMemo(() => stepsOf(items, Boolean(known)), [items, known]);
  const [at, set] = useState(() => Math.floor(steps.length / 2)), index = Math.min(at, steps.length - 1), max = steps[index];
  const list = useMemo(() => items.filter((one) => one.price !== null && one.price <= max).sort((a, b) => b.price! - a.price!), [items, max]);
  return (
    <section className="budget wrap">
      <h2 id="ab-bq">Sovg‘aga qancha ajratdingiz?</h2>
      <output className="big" htmlFor="ab-budget">{bare(max)}<small>{facts.currency === "usd" ? " gacha" : " so‘mgacha"}</small></output>
      <div className="slider" style={{ "--v": index / (steps.length - 1) } as CSSProperties}>
        <input id="ab-budget" type="range" min={0} max={steps.length - 1} value={index} aria-labelledby="ab-bq" aria-valuetext={`${sum(max)}gacha`} onChange={(event) => { set(Number(event.target.value)); navigator.vibrate?.(4); }} />
        <div className="track"><i /></div><div className="knob"><Glass bezel={10} scale={20} blur={0.5} /></div>
      </div>
      <p className="found">{list.length} ta sovg‘a shu byudjetga sig‘adi</p>
      <div className="rail">{list.slice(0, 8).map((one) => <Card key={one.id} item={one} />)}</div>
    </section>
  );
}
function Branches() {
  const { branches } = useKit();
  return <div className="branches">{branches.map((one) => <article key={one.id}><h3>{one.name}</h3><p>{one.area}{one.hint ? <><br />{one.hint}</> : null}</p><div><a className="btn ink sm" href={one.yandex} target="_blank" rel="noopener">{Icon.pin}Yandex xarita</a><a className="btn line sm" href={one.google} target="_blank" rel="noopener">Google</a></div></article>)}</div>;
}
const pretty = (phone: string) => phone.replace(/(\+998)(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4 $5");
function Footer() {
  const { known, facts, chat, open, setPick, branches } = useKit(), to = chat();
  return (
    <footer className="foot" data-dark=""><div className="wrap foot-in">
      <div><h2>{to && facts.tel ? "Savolingiz bormi? Yozing yoki qo‘ng‘iroq qiling" : to ? "Savolingiz bormi? Yozing" : facts.tel ? "Savolingiz bormi? Qo‘ng‘iroq qiling" : facts.name}</h2>
        {facts.tel ? <a className="tel" href={`tel:${facts.tel}`}>{facts.phone}</a> : null}{known ? <a className="tel" href={`tel:${known.phone2}`}>{pretty(known.phone2)}</a> : null}</div>
      <ul>{to ? <li><a href={to} target="_blank" rel="noopener">Telegramda yozish</a></li> : null}{known ? <li><a href={`https://t.me/${known.channel}`} target="_blank" rel="noopener">Telegram kanal</a></li> : null}{facts.instagram ? <li><a href={`https://instagram.com/${facts.instagram}`} target="_blank" rel="noopener">Instagram</a></li> : null}</ul>
      <ul><li><button type="button" onClick={() => { setPick({ cat: "", sort: "", text: "" }); open("katalog"); }}>Katalog</button></li>{branches.length || facts.tel ? <li><button type="button" onClick={() => open("dokonlar")}>{branches.length > 1 ? "Do‘konlar" : branches.length ? "Do‘kon" : "Aloqa"}</button></li> : null}<li><button type="button" onClick={() => open("kabinet")}>Buyurtmalarim</button></li></ul>
      <p>{known ? "Mahsulot rasmlari illyustrativ. Haqiqiy ko‘rinishini mahsulot sahifasidagi videodan ko‘ring." : [facts.name, facts.address].filter(Boolean).join(", ")}</p>
    </div></footer>
  );
}
function Home() {
  const { site, known, facts, items, cats, offer, byId, open, setPick, say, branches } = useKit(), texts = site.style.texts ?? {};
  const marked = items.filter((one) => one.fresh && one.id !== offer?.item.id), fresh = marked.length > 2 ? marked : items.filter((one) => one.id !== offer?.item.id).slice(0, 10);
  const car = cats.find((one) => /avto|mashina/i.test(one.name)), second = car && car.count > 1 ? car : cats.length > 1 ? [...cats].sort((a, b) => b.count - a.count).find((one) => one.count > 2) : undefined;
  const rail = second ? items.filter((one) => one.cat === second.name || (second === car && one.id === "ab-torima-changyutgich")) : [];
  const robot = byId.get(ROBOT), priced = new Set(items.flatMap((one) => (one.price ? [one.price] : []))).size;
  const tiles = cats.slice(0, 8), odd = tiles.length % 2 === 1 && tiles.length > 1, cols = { 1: 1, 2: 2, 3: 2, 4: 4, 5: 3, 6: 3 }[tiles.length] ?? 4, classic = tiles.length === 7 && tiles.every((one, index) => one.id === BOX_CATS[index].id);
  const to = (cat: string, sort = "") => { setPick({ cat, sort, text: "" }); open("katalog"); };
  return (
    <>
      <TopBar home />
      <section className="hero"><div className="hero-in">
        <div className="hero-tx"><h1>{say("k1", texts.k1 ?? (known ? BOX_TITLE : facts.title || facts.name))}</h1>
          <p>{say("k2", known ? BOX_LEAD : facts.text)}</p>
          <div className="acts"><button type="button" className="btn ink" onClick={() => to("")}>Katalogni ochish</button>{offer ? <button type="button" className="btn ghost" onClick={() => document.getElementById("ab-aksiya")?.scrollIntoView({ behavior: "smooth", block: "center" })}>{Icon.gift}Aksiya</button> : null}</div></div>
        <HeroBox />
      </div></section>
      <div className="sheet">
        {tiles.length > 1 ? <section className="wrap"><h2>{say("k3", "Nima kerak?")}</h2>
          <div className={cn("bento", classic && "seven")} style={{ "--cols": cols } as CSSProperties}>{tiles.map((one, index) => <button key={one.id} type="button" onClick={() => to(one.name)} className={cn("bt", classic || BOX_CATS.some((cat) => cat.id === one.id && index) ? `b-${one.id}` : "", !classic && odd && !index && "first", one.dark && "dk")} style={classic ? { background: one.bg } : { background: index ? one.bg : "var(--amber)", color: index ? undefined : "var(--on)", gridArea: "auto", ...(odd && !index ? { gridRow: "span 2" } : {}) }}><span><b>{one.name}</b><small>{one.note}</small></span><Pic src={one.img} sizes="(min-width:960px) 380px, 60vw" /></button>)}</div></section> : null}
        {offer ? <div className="wrap"><Promo offer={offer} /></div> : null}
        {fresh.length ? <section><div className="wrap hd"><h2>{say("k4", known ? "Dekabr yangiliklari" : "Yangi kelganlar")}</h2><button type="button" onClick={() => to("", "yangi")}>Hammasi</button></div><div className="rail">{fresh.map((one) => <Card key={one.id} item={one} />)}</div></section>
          : <section className="wrap"><h2>Katalog tayyorlanmoqda</h2><p>Mahsulotlar tez orada shu yerda chiqadi.</p></section>}
        {robot ? <Robot item={robot} /> : null}
        {priced > 4 ? <Budget /> : null}
        {second && rail.length ? <section><div className="wrap hd"><h2>{say("k5", second === car ? "Mashina uchun" : second.name)}</h2><button type="button" onClick={() => to(second.name)}>Hammasi</button></div><div className="rail">{rail.slice(0, 12).map((one) => <Card key={one.id} item={one} />)}</div></section> : null}
        {branches.length ? <section className="wrap"><h2>{say("k6", "Kelib, qo‘lda ushlab ko‘ring")}</h2><Branches /></section> : null}
        <Footer />
      </div>
    </>
  );
}

/* ------------------------------------------------- catalogue and search */

const SORTS = [["", "Mashhur tartib"], ["yangi", "Avval yangilari"], ["arzon", "Avval arzonlari"], ["qimmat", "Avval qimmatlari"]];
function Catalog() {
  const { items, cats, pick, setPick, live } = useKit(), { cat, sort } = pick, chips = useRef<HTMLDivElement>(null), title = cat || "Katalog";
  const list = useMemo(() => {
    const some = items.filter((one) => !cat || one.cat === cat), big = 1e12;
    if (sort === "yangi") return some.map((one, index) => ({ one, rank: one.post || 1e9 - index })).sort((a, b) => b.rank - a.rank).map(({ one }) => one);
    if (sort === "arzon") return [...some].sort((a, b) => (a.price ?? big) - (b.price ?? big));
    if (sort === "qimmat") return [...some].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return some;
  }, [items, cat, sort]);
  useEffect(() => { const row = chips.current, one = row?.querySelector<HTMLElement>(".on"); if (row && one) row.scrollTo({ left: one.offsetLeft - 60, behavior: "smooth" }); }, [cat]);
  const chip = (name: string, label: string) => <button key={name} type="button" className={cat === name ? "on" : ""} aria-pressed={cat === name} onClick={() => { setPick({ ...pick, cat: name }); if (live && window.scrollY > 200) window.scrollTo({ top: 0 }); }}>{label}</button>;
  return (
    <>
      <TopBar title={title} />
      <div className="wrap pg">
        <div className="hd"><h1>{title}</h1><label className="sort"><span className="vh">Saralash</span><select value={sort} onChange={(event) => setPick({ ...pick, sort: event.target.value })}>{SORTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
        {cats.length > 1 ? <div className="chips-w"><div className="chips" ref={chips} role="group" aria-label="Turkumlar">{chip("", "Hammasi")}{cats.map((one) => chip(one.name, one.name))}</div></div> : null}
        <p className="found" aria-live="polite">{list.length} ta mahsulot</p>
        <div className="grid">{list.map((one, index) => <Card key={one.id} item={one} eager={index < 4} />)}</div>
      </div>
    </>
  );
}
const IDEAS = ["Powerbank", "iPhone 17 chexol", "Smart soat", "Avtoholder", "Uzuk", "Naushnik", "Klaviatura", "Kamera"];
function Search() {
  const { items, cats, pick, setPick, chat, facts, live, known } = useKit(), q = pick.text, list = useMemo(() => search(items, q), [items, q]), input = useRef<HTMLInputElement>(null), set = (text: string) => setPick({ ...pick, text });
  useEffect(() => { if (live && window.matchMedia("(min-width:960px)").matches) input.current?.focus(); }, [live]);
  const ideas = known ? IDEAS : [...IDEAS.filter((one) => search(items, one).length), ...cats.map((one) => one.name)].slice(0, 8), marked = items.filter((one) => one.fresh), to = chat(`Assalomu alaykum! Sizlarda «${q}» bormi?`);
  return (
    <>
      <TopBar title="Qidiruv" />
      <div className="wrap pg">
        <h1>Qidiruv</h1>
        <form className="find" role="search" onSubmit={(event) => { event.preventDefault(); input.current?.blur(); }}><Glass bezel={16} scale={30} blur={3} />{Icon.search}
          <input ref={input} type="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder={known ? "Masalan: чехол, powerbank" : "Mahsulot nomi"} aria-label="Mahsulot qidirish" value={q} onChange={(event) => set(event.target.value)} />
          {q ? <button type="button" onClick={() => { set(""); input.current?.focus(); }} aria-label="Tozalash">{Icon.close}</button> : null}</form>
        {!q ? <>{ideas.length ? <><h2 className="sm">{known ? "Ko‘p so‘raladi" : "Bo‘limlar"}</h2><div className="ideas">{ideas.map((one) => <button key={one} type="button" onClick={() => set(one)}>{one}</button>)}</div></> : null}
          <h2 className="sm">Yangi kelganlar</h2><div className="grid">{(marked.length ? marked : items).slice(0, 8).map((one) => <Card key={one.id} item={one} />)}</div></>
          : list.length ? <><p className="found" aria-live="polite">{list.length} ta topildi</p><div className="grid">{list.map((one) => <Card key={one.id} item={one} eager />)}</div></>
          : <div className="none"><h2>«{q}» saytda topilmadi</h2><p>{known ? "Do‘konda bor bo‘lishi mumkin: assortiment saytdagidan kengroq. Telegramda so‘rang." : "Do‘konda bor bo‘lishi mumkin, bizdan so‘rang."}</p>{to ? <a className="btn ink" href={to} target="_blank" rel="noopener">{Icon.send}Telegramda so‘rash</a> : facts.tel ? <a className="btn ink" href={`tel:${facts.tel}`}>{Icon.phone}{facts.phone}</a> : null}</div>}
      </div>
    </>
  );
}

/* ------------------------------------------------- one thing */

function Thing({ item }: { item: Item }) {
  const { items, cats, offer, known, put, open, ask, sum, facts, rules, branches, setPick } = useKit();
  const [color, setColor] = useState(item.colors[0]?.name ?? ""), [size, setSize] = useState(""), [qty, setQty] = useState(1), [need, setNeed] = useState(false);
  const pic = useRef<HTMLDivElement>(null), sizes = useRef<HTMLFieldSetElement>(null), gift = offer?.item.id === item.id ? offer.gift : null, cat = cats.find((one) => one.name === item.cat);
  useLayoutEffect(() => land(item.id, pic.current), [item.id]);
  const [photo, setPhoto] = useState(0);
  const shot = item.colors.find((one) => one.name === color)?.shot ?? item.shots[photo] ?? item.shots[0] ?? "", free = item.colors.length !== item.shots.length && item.shots.length > 1;
  const shown = free ? item.shots[photo] : shot, max = Math.max(1, Math.min(20, item.product.variants?.length ? leftOf(item.product, size, color) : item.product.stock)), to = ask(item), here = item.here && leftOf(item.product, size, color) > 0;
  const ready = () => { if (item.sizes.length && !size) { setNeed(true); sizes.current?.scrollIntoView({ behavior: "smooth", block: "center" }); navigator.vibrate?.(20); return false; } return true; };
  const add = () => { if (ready()) put(item, { size, color, qty }, pic.current); };
  const buy = () => { if (ready() && put(item, { size, color, qty }, null)) open("buyurtma"); };
  const more = [...items.filter((one) => one.cat === item.cat && one !== item), ...items.filter((one) => one.cat !== item.cat && one.fresh)].slice(0, 8);
  const phoned = facts.tel ? <a className="btn amber" href={`tel:${facts.tel}`}>{Icon.phone}Qo‘ng‘iroq</a> : null;
  const label = here ? "Savatga" : "Tugagan";
  return (
    <>
      <TopBar title={item.name} back="katalog" item={item} />
      <div className="pd">
        <div className="pd-pic" style={{ "--pbg": !cat ? "#f2f2f3" : cat.dark ? "#e9e9eb" : cat.bg } as CSSProperties}><div ref={pic}><Pic key={shown} src={shown} alt={item.name} eager sizes="(min-width:960px) 560px, 92vw" /></div><div className="desk-only"><Heart item={item} /></div></div>
        <div className="pd-tx">
          <h1>{item.name}</h1>{item.short ? <p className="lead">{item.short}</p> : null}
          <div className="desk-only"><Price item={item} /></div>
          {free ? <div className="sw" role="group" aria-label="Rasmlar">{item.shots.slice(0, 8).map((one, index) => <button key={one + index} type="button" aria-label={`${index + 1}-rasm`} aria-current={index === photo} onClick={() => setPhoto(index)} style={{ width: 60, margin: 4, borderRadius: 14, overflow: "clip", outline: index === photo ? "2.5px solid var(--ink)" : "none", outlineOffset: 2 }}><Pic src={one} sizes="60px" /></button>)}</div> : null}
          {gift ? <p className="giftline">{Icon.gift}<span>{dayText(offer!.ends)}gacha simsiz quloqchin sovg‘aga qo‘shiladi</span></p> : null}
          {item.colors.length ? <fieldset className="opt"><legend>Rangi: <b>{color}</b></legend><div className="sw">{item.colors.map((one) => <label key={one.name}><input type="radio" name="rang" checked={color === one.name} onChange={() => { setColor(one.name); setQty(1); }} /><i style={{ background: one.hex }} /><span className="vh">{one.name}</span></label>)}</div></fieldset> : null}
          {item.sizes.length ? <fieldset className={cn("opt", need && !size && "bad")} ref={sizes}><legend>{item.label}{need && !size ? <em role="alert">: avval tanlang</em> : null}</legend><div className="sz">{item.sizes.map((one) => <label key={one}><input type="radio" name="olcham" disabled={!leftOf(item.product, one, color)} checked={size === one} onChange={() => { setSize(one); setQty(1); }} /><span>{one}</span></label>)}</div></fieldset> : null}
          {item.price !== null ? <div className="buyrow"><Stepper qty={qty} min={1} max={max} set={setQty} label={item.name} /><button type="button" className="btn line" disabled={!here} onClick={buy}>Hoziroq buyurtma berish</button><button type="button" className="btn amber desk-only" disabled={!here} onClick={add}>{here ? "Savatga qo‘shish" : "Tugagan"}</button></div>
            : <div className="buyrow desk-only">{to ? <a className="btn amber" href={to} target="_blank" rel="noopener">{Icon.send}Narxini Telegramda so‘rash</a> : phoned}</div>}
          {item.points.length ? <ul className="pts">{item.points.map((one) => <li key={one}>{Icon.check}{one}</li>)}</ul> : null}
          {item.kit.length ? <><h2>Qutida nima bor</h2><ul className="kit">{item.kit.map((one) => <li key={one}>{one}</li>)}</ul></> : null}
          {known && item.post ? <a className="video" data-dark="" href={`https://t.me/${known.channel}/${item.post}`} target="_blank" rel="noopener"><i>{Icon.play}</i><span><b>Do‘kondagi videosini ko‘ring</b><small>Rasm illyustrativ, videoda mahsulotning o‘zi</small></span>{Icon.next}</a> : null}
          {known || rules.delivery || branches.length ? <ul className="svc">{known ? <li>{Icon.truck}<span>O‘zbekiston bo‘ylab yetkazib beramiz</span></li> : rules.delivery ? <li>{Icon.truck}<span>Yetkazib beramiz, manzilni buyurtmada yozasiz</span></li> : null}{known ? <li>{Icon.pin}<span><button type="button" onClick={() => open("dokonlar")}>3 ta do‘kondan</button> olib ketish mumkin</span></li> : branches.length && (rules.pickup || !rules.delivery) ? <li>{Icon.pin}<span><button type="button" onClick={() => open("dokonlar")}>Do‘kondan</button> olib ketish mumkin</span></li> : null}</ul> : null}
        </div>
      </div>
      {more.length ? <section className="more"><div className="wrap hd"><h2>Yonida yarashadi</h2>{known ? null : <button type="button" onClick={() => { setPick({ cat: item.cat, sort: "", text: "" }); open("katalog"); }}>Hammasi</button>}</div><div className="rail">{more.map((one) => <Card key={one.id} item={one} />)}</div></section> : null}
      <Beside>{item.price === null ? <><span><small>Narxi</small><b>So‘rov bo‘yicha</b></span>{to ? <a className="btn amber" href={to} target="_blank" rel="noopener">{Icon.send}So‘rash</a> : phoned}</> : <><span><small>{qty > 1 ? `${qty} ta` : gift ? "Sovg‘asi bilan" : "Narxi"}</small><b>{sum(item.price * qty)}</b></span><button type="button" className="btn amber" disabled={!here} onClick={add}>{label}</button></>}</Beside>
    </>
  );
}

/* ------------------------------------------------- basket and order */

function Row({ line }: { line: Line }) {
  const { drop, open, sum } = useKit(), shop = useShop(), ref = useRef<HTMLLIElement>(null), g = useRef({ x: 0, y: 0, dx: 0, on: false, lock: false }), [gone, setGone] = useState(false), { item } = line;
  const remove = () => { setGone(true); window.setTimeout(() => drop(line), 220); };
  const shift = (x: number, move = "") => { const el = ref.current?.querySelector<HTMLElement>(".ln-in"); if (!el) return; el.style.transition = move; el.style.transform = x ? `translateX(${x}px)` : ""; ref.current!.style.setProperty("--r", String(Math.min(1, -x / 110))); };
  const go = () => open("mahsulot", item.id);
  return (
    <li ref={ref} className={cn("ln", gone && "gone")}
      onTouchStart={(event) => { g.current = { x: event.touches[0].clientX, y: event.touches[0].clientY, dx: 0, on: true, lock: false }; }}
      onTouchMove={(event) => { const c = g.current; if (!c.on) return; const dx = event.touches[0].clientX - c.x, dy = event.touches[0].clientY - c.y; if (!c.lock) { if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { c.on = false; return; } if (Math.abs(dx) < 10) return; c.lock = true; } c.dx = Math.min(0, dx + 10); shift(c.dx); }}
      onTouchEnd={() => { const c = g.current; if (!c.lock) return; if (c.dx < -120) { shift(-500, "transform .22s ease-in"); remove(); } else shift(0, "transform .35s cubic-bezier(.2,1.3,.4,1)"); }}>
      <span className="bin" aria-hidden>{Icon.trash}</span>
      <div className="ln-in">
        <button type="button" className="ln-pic" tabIndex={-1} aria-hidden onClick={go}><Pic src={item.colors.find((one) => one.name === line.color)?.shot ?? item.shots[0] ?? ""} alt={item.name} sizes="110px" eager /></button>
        <div className="ln-tx"><h3><button type="button" onClick={go}>{item.name}</button></h3>{line.note ? <small>{line.note}</small> : null}
          <div><Stepper qty={line.qty} set={(next) => { if (next < 1) remove(); else shop?.change(line.key, next - line.qty); }} label={item.name} /><b>{line.sum ? sum(line.sum) : "So‘rang"}</b></div></div>
      </div>
    </li>
  );
}
function Totals({ goods, count, gifts, pickup, extra = [], total, ride }: { goods: number; count: number; gifts: number; pickup?: boolean; extra?: { name: string; price: number }[]; total: number; /** null = told by phone. */ ride: number | null }) {
  const { sum } = useKit();
  return <dl className="tot"><div><dt>Mahsulotlar, {count}{"\u00a0"}ta</dt><dd>{sum(goods)}</dd></div>{gifts ? <div><dt>Sovg‘a: simsiz quloqchin{gifts > 1 ? `, ${gifts} ta` : ""}</dt><dd>0 so‘m</dd></div> : null}{extra.map((one) => <div key={one.name}><dt>{one.name}</dt><dd>{sum(one.price)}</dd></div>)}<div><dt>{pickup ? "Do‘kondan olib ketish" : "Yetkazib berish"}</dt><dd>{pickup || ride === 0 ? "Bepul" : ride ? sum(ride) : "Telefonda aytamiz"}</dd></div><div className="sumr"><dt>Jami</dt><dd>{sum(total)}</dd></div></dl>;
}
/** The price of the way: null when the owner has not set one. */
function rideOf(kit: Kit, pickup: boolean, zone: string, promo: Code | null = null) {
  const { rules, total, known } = kit, bill = billOf(rules, total, pickup, promo, zone), rate = rules.rates?.find((one) => one.on && one.name === zone) ?? rules;
  return { bill, ride: known || pickup ? 0 : bill.ride || (rate.price || promo?.type === "yetkazish" ? 0 : null) };
}
const Bare = ({ title, text, act }: { title: string; text: string; act: ReactNode }) => <><div className="ebox"><BoxIcon open solid /></div><h1>{title}</h1><p>{text}</p>{act}</>;
function Cart() {
  const kit = useKit(), { lines, total, count, gifts, items, known, offer, open, sum } = kit, has = new Set(lines.map((one) => one.item.id)), near = new Set(lines.map((one) => one.item.cat)), { ride } = rideOf(kit, !kit.rules.delivery, "");
  const buy = () => open("buyurtma");
  if (!count) { const first = items.filter((one) => one.fresh && one.price !== null), start = first.length ? first : items.filter((one) => one.price !== null).slice(0, 8);
    return <><TopBar title="Savat" /><div className="wrap pg empty"><Bare title="Quti hali bo‘sh" text="Yoqqan narsani qo‘shing, shu yerda yig‘ilib turadi." act={<button type="button" className="btn ink" onClick={() => open("katalog", "", "tab")}>Katalogni ochish</button>} /></div>
      {start.length ? <section className="more"><div className="wrap hd"><h2>Bundan boshlang</h2></div><div className="rail">{start.map((one) => <Card key={one.id} item={one} />)}</div></section> : null}</>; }
  const extra = items.filter((one) => one.price !== null && !has.has(one.id) && one.id !== (known?.promo.gift ?? "")).sort((a, b) => Number(near.has(b.cat)) - Number(near.has(a.cat)) || a.price! - b.price!).slice(0, 8);
  return (
    <>
      <TopBar title="Savat" />
      <div className="wrap pg two">
        <div><h1>Qutingiz</h1>
          <ul className="lines">{lines.map((one) => <Row key={one.key} line={one} />)}
            {gifts ? <li className="ln giftrow"><div className="ln-in"><span className="ln-pic"><Pic src={offer!.gift!.shots[0]} sizes="110px" /></span><div className="ln-tx"><h3>Simsiz quloqchin</h3><small>VUP braslet bilan sovg‘a{gifts > 1 ? `, ${gifts} ta` : ""}</small><div><span className="tag hot">{Icon.gift}Sovg‘a</span><b>0 so‘m</b></div></div></div></li> : null}</ul></div>
        <aside><div className="sumcard"><h2>Hisob</h2><Totals goods={total} count={count} gifts={gifts} pickup={!kit.rules.delivery} total={total + (ride ?? 0)} ride={ride} /><button type="button" className="btn amber wide desk-only" onClick={buy}>Rasmiylashtirish</button><p>{known ? "Buyurtmani operator telefon orqali tasdiqlaydi." : "Buyurtmani telefon orqali tasdiqlaymiz."} Hozir to‘lov olinmaydi.</p></div></aside>
      </div>
      {extra.length ? <section className="more"><div className="wrap hd"><h2>Qutida yana joy bor</h2></div><div className="rail">{extra.map((one) => <Card key={one.id} item={one} />)}</div></section> : null}
      <Beside><span><small>Jami, {count} ta</small><b>{sum(total + (ride ?? 0))}</b></span><button type="button" className="btn amber" onClick={buy}>Rasmiylashtirish</button></Beside>
    </>
  );
}
const digitsOf = (value: string) => { let all = value.replace(/\D/g, ""); if (all.startsWith("998") && all.length > 9) all = all.slice(3); return all.slice(0, 9); };
const mask = (all: string) => [all.slice(0, 2), all.slice(2, 5), all.slice(5, 7), all.slice(7, 9)].filter(Boolean).join(" ");
/** The card payment of the order just sent, and the hour it was sent at. */
const paying: { now: { key: string; pay: CardPay } | null } = { now: null };
const hour = () => Date.now();
const payOf = (key: string) => (paying.now?.key === key ? paying.now.pay : null);
const keepPay = (now: { key: string; pay: CardPay } | null) => { paying.now = now; };
function Checkout() {
  const kit = useKit(), shop = useShop(), { known, rules, lines, count, total, gifts, branches, slug, open, sum, works } = kit;
  const [form, setForm] = useState(() => { const last = works ? whoStore.read()[slug] ?? NOBODY : NOBODY; return { ...last, branch: branches.some((one) => one.id === last.branch) ? last.branch : branches[0]?.id ?? "", region: (rules.zones.length ? rules.zones : REGIONS).includes(last.region) ? last.region : rules.zones[0] ?? REGIONS[0], note: "", geo: "" }; });
  const [err, setErr] = useState<Record<string, string>>({}), [fail, setFail] = useState(""), [busy, setBusy] = useState(false), [geo, setGeo] = useState<"" | "wait" | "no">(""), [code, setCode] = useState(""), [promo, setPromo] = useState<Code | null>(null), box = useRef<HTMLFormElement>(null);
  const pickup = !rules.delivery || (rules.pickup && form.pickup), zone = rules.zones.length && !pickup ? form.region : "", { bill, ride } = rideOf(kit, pickup, zone, promo);
  const now = Boolean(shop?.card) && total > 0 && lines.every((one) => one.sum), ways: [string, string][] = [...rules.pay.filter((one) => !(now && one === "karta")).map((one): [string, string] => [one, known && one === "karta" ? "Karta orqali" : PAY[one]]), ...(now ? [["hozir", "Hozir karta orqali to‘lash"] as [string, string]] : [])], way = ways.some(([id]) => id === form.pay) ? form.pay : ways[0]?.[0] ?? "naqd";
  const up = (next: Partial<typeof form>) => { setForm((old) => ({ ...old, ...next })); setFail(""); setErr((old) => Object.fromEntries(Object.entries(old).filter(([key]) => !(key in next)))); };
  const send = async (event?: FormEvent) => {
    event?.preventDefault();
    if (busy || !shop) return;
    const bad: Record<string, string> = {};
    if (!pickup && form.address.trim().length < 5 && !form.geo) bad.address = "Tuman, ko‘cha va uyni yozing yoki joylashuvni qo‘shing";
    if (form.name.trim().length < 2) bad.name = "Ismingizni yozing";
    if (!cleanPhone(`+998${form.phone}`)) bad.phone = "Raqam 9 ta: 90 123 45 67";
    setErr(bad);
    const first = Object.keys(bad)[0];
    if (first) { const el = box.current?.querySelector<HTMLElement>(`#ab-${first}`); el?.focus({ preventScroll: true }); el?.scrollIntoView({ behavior: "smooth", block: "center" }); navigator.vibrate?.(20); return; }
    if (!pickup && total < rules.min) { setFail(`Yetkazish ${sum(rules.min)} dan boshlanadi. Yana ${sum(rules.min - total)}lik mahsulot qo‘shing.`); return; }
    const branch = branches.find((one) => one.id === form.branch), from = pickup && branch ? `Olib ketish: ${[branch.name, branch.area].filter(Boolean).join(", ")}` : "";
    const address = [rules.zones.length ? "" : form.region, form.address.trim(), form.geo].filter(Boolean).join(", ");
    setBusy(true);
    const result = await shop.send({ customer: form.name, phone: `+998${form.phone}`, address: pickup ? "" : address, note: [branches.length > 1 ? from : "", form.note.trim()].filter(Boolean).join(". "), pickup, zone, payment: way === "hozir" ? "karta" : (way as PaymentMethod), card: way === "hozir", promo });
    setBusy(false);
    if (!result.ok) { setFail(result.text); return; }
    const plain = (value: number) => sum(value).replace(/\u00a0/g, " "), at = hour(), key = `${result.number}-${at.toString(36).slice(-4)}`;
    const text = [`Yangi buyurtma №${result.number}`, "", ...lines.map((one, index) => `${index + 1}. ${one.item.name}${one.note ? ` (${one.note})` : ""} × ${one.qty} = ${plain(one.sum)}`), ...(gifts ? [`Sovg‘a: Simsiz quloqchin × ${gifts}`] : []), "", `Jami: ${plain(bill.total)}`, "", `Ism: ${form.name.trim()}`, `Telefon: +998 ${mask(form.phone)}`, pickup ? from || "Olib ketish" : `Manzil: ${[zone, address].filter(Boolean).join(", ")}`, `To‘lov: ${ways.find(([id]) => id === way)?.[1]}`, ...(form.note.trim() ? [`Izoh: ${form.note.trim()}`] : [])].join("\n");
    const saved: Saved = { key, number: result.number, at, text, total: bill.total, ride: ride ?? -1, gifts, name: form.name.trim(), phone: form.phone, demo: Boolean(known), trial: result.local, rows: lines.map((one) => ({ id: one.item.id, name: one.item.name, image: one.item.colors.find((shade) => shade.name === one.color)?.shot ?? one.item.shots[0] ?? "", qty: one.qty, sum: one.sum, note: one.note })) };
    whoStore.write({ ...whoStore.read(), [slug]: { name: form.name, phone: form.phone, pickup: form.pickup, region: form.region, address: form.address, branch: form.branch, pay: way } });
    // Pictures the owner uploaded are kept in the shop, not in the visitor's browser.
    orderStore.write({ ...orderStore.read(), [slug]: [{ ...saved, rows: saved.rows.map((row) => ({ ...row, image: row.image.startsWith("data:") ? "" : row.image })) }, ...(orderStore.read()[slug] ?? [])].slice(0, 30) });
    keepPay(result.pay ? { key, pay: result.pay } : null);
    open("buyurtma", key);
  };
  const locate = () => { if (!navigator.geolocation) { setGeo("no"); return; } setGeo("wait"); navigator.geolocation.getCurrentPosition((at) => { setGeo(""); up({ geo: `https://maps.google.com/maps?q=${at.coords.latitude.toFixed(6)},${at.coords.longitude.toFixed(6)}`, address: form.address }); }, () => setGeo("no"), { enableHighAccuracy: true, timeout: 12000 }); };
  const apply = async () => { if (!shop) return; const answer = await shop.check(code, `+998${form.phone}`); if ("problem" in answer) { setPromo(null); setErr((old) => ({ ...old, code: answer.problem })); } else { setPromo(answer.promo); setErr((old) => ({ ...old, code: "" })); } };
  if (!count) return <><TopBar title="Buyurtma" back="savat" /><div className="wrap pg empty"><Bare title="Quti bo‘sh" text="Buyurtma berish uchun avval mahsulot qo‘shing." act={<button type="button" className="btn ink" onClick={() => open("katalog", "", "tab")}>Katalogni ochish</button>} /></div></>;
  const bad = (key: string) => (err[key] ? { "aria-invalid": true, "aria-describedby": `ab-${key}-e` } : {}), say = (key: string) => (err[key] ? <em id={`ab-${key}-e`} role="alert">{err[key]}</em> : null);
  const button = busy ? "Yuborilmoqda" : "Buyurtma berish";
  return (
    <>
      <TopBar title="Buyurtma" back="savat" />
      <form className="wrap pg two co" ref={box} onSubmit={(event) => void send(event)} noValidate>
        <div>
          <h1>Buyurtma berish</h1>
          <fieldset><legend>Qanday olasiz?</legend>
            {rules.delivery && rules.pickup ? <div className="seg">{([[false, "Yetkazib berish"], [true, "Do‘kondan olish"]] as const).map(([value, label]) => <label key={label}><input type="radio" name="method" checked={pickup === value} onChange={() => up({ pickup: value })} /><span>{label}</span></label>)}</div> : null}
            {!pickup ? <div className="box">
              <label className="fld"><span>{rules.zones.length ? "Hudud" : "Viloyat"}</span><select value={form.region} onChange={(event) => up({ region: event.target.value })} autoComplete="address-level1" name="hudud">{(rules.zones.length ? rules.zones : REGIONS).map((one) => <option key={one}>{one}</option>)}</select></label>
              <label className="fld"><span>Manzil</span><textarea id="ab-address" name="manzil" rows={2} maxLength={160} value={form.address} onChange={(event) => up({ address: event.target.value })} placeholder="Tuman, ko‘cha, uy, xonadon" autoComplete="street-address" {...bad("address")} />{say("address")}</label>
              <button type="button" className={cn("geo", form.geo && "ok")} onClick={form.geo ? () => up({ geo: "" }) : locate}>{form.geo ? Icon.check : Icon.locate}<span>{form.geo ? "Joylashuv qo‘shildi. Olib tashlash uchun bosing" : geo === "wait" ? "Joylashuv aniqlanmoqda…" : geo === "no" ? "Aniqlab bo‘lmadi. Manzilni yozing yoki qayta bosing" : "Joylashuvimni qo‘shish"}</span></button>
            </div> : <div className="box picks">{branches.length ? branches.map((one) => <label key={one.id}><input type="radio" name="branch" checked={form.branch === one.id} onChange={() => up({ branch: one.id })} /><i /><span><b>{one.name}</b><small>{[one.area, one.hint].filter(Boolean).join(", ")}</small></span></label>) : <p className="fld">Do‘kondan olib ketasiz. Manzilni telefonda aytamiz.</p>}</div>}
          </fieldset>
          <fieldset><legend>Kim bilan bog‘lanamiz?</legend><div className="box">
            <label className="fld"><span>Ism</span><input id="ab-name" name="ism" maxLength={60} value={form.name} onChange={(event) => up({ name: event.target.value })} autoComplete="given-name" autoCapitalize="words" placeholder="Ismingiz" {...bad("name")} />{say("name")}</label>
            <label className="fld"><span>Telefon</span><span className="tel-in"><b>+998</b><input id="ab-phone" name="telefon" type="tel" inputMode="numeric" value={mask(form.phone)} onChange={(event) => up({ phone: digitsOf(event.target.value) })} autoComplete="tel-national" placeholder="90 123 45 67" {...bad("phone")} /></span>{say("phone")}</label></div></fieldset>
          {ways.length > 1 ? <fieldset><legend>To‘lov</legend><div className="box picks">{ways.map(([id, label]) => <label key={id}><input type="radio" name="pay" checked={way === id} onChange={() => up({ pay: id })} /><i /><span><b>{label}</b></span></label>)}</div>{way === "hozir" ? null : <p className="hint">Hozir pul yechilmaydi. To‘lov tafsilotini {known ? "operator qo‘ng‘iroqda kelishib oladi" : "qo‘ng‘iroqda kelishamiz"}.</p>}</fieldset> : null}
          {shop?.promos ? <fieldset><legend>Promokod</legend><div className="box promo-row"><input aria-label="Promokod" value={code} autoComplete="off" onChange={(event) => setCode(event.target.value)} /><button type="button" className="btn ink sm" onClick={() => void apply()}>Qo‘llash</button></div>{err.code ? <p className="say" role="alert">{err.code}</p> : promo ? <p className="hint">{promo.code} ishladi</p> : null}</fieldset> : null}
          <fieldset><legend>Izoh</legend><div className="box"><label className="fld"><span className="vh">Izoh</span><textarea name="izoh" rows={2} maxLength={300} value={form.note} onChange={(event) => up({ note: event.target.value })} placeholder="Masalan: soat 18:00 dan keyin qo‘ng‘iroq qiling" /></label></div></fieldset>
        </div>
        <aside><div className="sumcard"><h2>Qutida</h2><ul className="mini">{lines.map((one) => <li key={one.key}><Pic src={one.item.colors.find((shade) => shade.name === one.color)?.shot ?? one.item.shots[0] ?? ""} alt={one.item.name} sizes="52px" eager /><span>{one.item.name}<small>{[one.note, `${one.qty}\u00a0ta`].filter(Boolean).join(", ")}</small></span><b>{sum(one.sum)}</b></li>)}</ul>
          <Totals goods={total} count={count} gifts={gifts} pickup={pickup} extra={bill.extra.filter((one) => one.price < 0).map((one) => ({ name: one.name, price: one.price }))} total={bill.total} ride={ride} />{fail ? <p className="say" role="alert">{fail}</p> : null}<button type="submit" className="btn amber wide desk-only" disabled={busy}>{button}</button></div></aside>
      </form>
      <Beside><span><small>{fail ? "Yuborilmadi" : `Jami, ${count} ta`}</small><b>{sum(bill.total)}</b></span><button type="button" className="btn amber" disabled={busy} onClick={() => void send()}>{button}</button></Beside>
    </>
  );
}
const timeText = (time: number) => { const at = new Date(time + 5 * 3_600_000), two = (value: number) => String(value).padStart(2, "0"); return `${dayText(time)}, ${two(at.getUTCHours())}:${two(at.getUTCMinutes())}`; };
function Done({ id }: { id: string }) {
  const { slug, facts, open, tell, sum, chat, primary } = useKit(), one = orderStore.use()[slug]?.find((order) => order.key === id), [pay, setPay] = useState(() => payOf(id));
  if (!one) return <><TopBar title="Buyurtma" back="kabinet" /><div className="wrap pg empty"><h1>Bu buyurtma topilmadi</h1><p>Buyurtmalar faqat ular berilgan telefonda saqlanadi.</p>{facts.tel ? <a className="btn ink" href={`tel:${facts.tel}`}>Qo‘ng‘iroq qilish</a> : null}</div></>;
  const copy = async () => { try { await navigator.clipboard.writeText(one.text); tell("Buyurtma matni nusxalandi"); } catch { tell("Nusxalab bo‘lmadi, matnni qo‘lda belgilang"); } }, goods = one.rows.reduce((all, row) => all + row.sum, 0);
  return (
    <>
      <TopBar title={`№${one.number}`} back="kabinet" />
      <div className="wrap pg done">
        <div className="parcel closed"><BoxIcon solid /></div>
        <h1>Rahmat, {one.name}!</h1>
        <p>{one.demo ? "Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi." : one.trial ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin mijozlar buyurtmasi panelingizga tushadi." : `Buyurtmangiz do‘konga ketdi. +998 ${mask(one.phone)} raqamiga qo‘ng‘iroq qilib tasdiqlaymiz.`}</p>
        {pay ? <div className="sumcard rcpt"><PayByCard first={pay} number={one.number} word="Buyurtma" main={{ background: primary, color: lightOf(primary) < 135 ? "#fff" : "#17171c" }} close={() => { keepPay(null); setPay(null); }} /></div> : null}
        <div className="acts">{facts.tel ? <a className="btn ink" href={`tel:${facts.tel}`}>{Icon.phone}Qo‘ng‘iroq qilish</a> : null}{chat() ? <a className="btn line" href={chat(one.text)} target="_blank" rel="noopener">{Icon.send}Telegramda ham yuborish</a> : null}<button type="button" className="btn line" onClick={() => open("katalog", "", "tab")}>Xaridni davom ettirish</button></div>
        <div className="sumcard rcpt"><div className="hd"><h2>№{one.number}</h2><button type="button" onClick={() => void copy()} aria-label="Buyurtma matnini nusxalash">{Icon.copy}Nusxalash</button></div><small>{timeText(one.at)}</small>
          <ul className="mini">{one.rows.map((row, index) => <li key={index}><Pic src={row.image} alt={row.name} sizes="52px" /><span>{row.name}<small>{[row.note, `${row.qty}\u00a0ta`].filter(Boolean).join(", ")}</small></span><b>{sum(row.sum)}</b></li>)}</ul>
          <Totals goods={goods} count={one.rows.reduce((all, row) => all + row.qty, 0)} gifts={one.gifts} total={one.total} ride={one.ride < 0 ? null : one.ride} pickup={/\nOlib ketish/.test(one.text)} /></div>
      </div>
    </>
  );
}

/* ------------------------------------------------- the visitor's corner */

type Prompt = Event & { prompt: () => Promise<void> };
const offered: { now: Prompt | null } = { now: null }, heard = new Set<() => void>();
const onOffer = (run: () => void) => { heard.add(run); return () => { heard.delete(run); }; };
if (typeof window !== "undefined") window.addEventListener("beforeinstallprompt", (event) => { if (!window.location.pathname.startsWith("/s/")) return; offered.now = event as Prompt; heard.forEach((run) => run()); });
/** The visitor keeps the shop on the phone like an app, with the shop's own name and picture. */
function Install() {
  const { slug, live } = useKit(), offer = useSyncExternalStore(onOffer, () => offered.now, () => null);
  const kind = useSyncExternalStore(onOffer, () => (window.matchMedia("(display-mode: standalone)").matches ? "app" : /iPhone|iPad/.test(navigator.userAgent) ? "ios" : ""), () => "");
  if (!live || kind === "app" || (kind !== "ios" && !offer)) return null;
  const add = async () => { await offer?.prompt(); offered.now = null; heard.forEach((run) => run()); };
  return <div className="install"><img src={`/s/${slug}/belgi?o=192`} width={56} height={56} alt="" /><div><b>Ilova qilib o‘rnating</b><small>{kind === "ios" ? <>Safari’da {Icon.share} tugmasini, keyin «Bosh ekranga» bandini bosing</> : "Bosh ekrandan to‘liq ekranda ochiladi"}</small></div>{offer ? <button type="button" className="btn ink sm" onClick={() => void add()}>O‘rnatish</button> : null}</div>;
}
function Cabinet() {
  const { slug, hearts, byId, open, sum, known, facts, chat, branches } = useKit(), orders = orderStore.use()[slug] ?? [], to = chat();
  const row = (href: string, icon: ReactNode, text: string) => <li key={href}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{icon}<span>{text}</span>{Icon.next}</a></li>;
  return (
    <><TopBar title="Kabinet" /><div className="wrap pg cab"><h1>Kabinet</h1><Install />
      <section><h2>Buyurtmalarim</h2>{orders.length ? <ul className="ords">{orders.map((one) => <li key={one.key}><button type="button" onClick={() => open("buyurtma", one.key)}><span className="stack">{one.rows.filter((item) => item.image).slice(0, 3).map((item, index) => <img key={index} src={twin(item.image)} width={48} height={48} alt="" />)}</span><span><b>№{one.number}</b><small>{timeText(one.at)}</small></span><span className="r"><b>{sum(one.total)}</b><small className="sent">{one.demo || one.trial ? "Namuna" : "Yuborilgan"}</small></span></button></li>)}</ul> : <p className="mut">Hali buyurtma yo‘q. Birinchisi shu yerda ko‘rinadi.</p>}</section>
      <section><div className="hd"><h2>Saralanganlar</h2>{hearts.length ? <button type="button" onClick={() => open("saralangan")}>Hammasi, {hearts.length} ta</button> : null}</div>{hearts.length ? <div className="grid">{hearts.slice(0, 4).flatMap((id) => byId.get(id) ?? []).map((one) => <Card key={one.id} item={one} />)}</div> : <p className="mut">Yurakchani bosing, mahsulot shu yerga tushadi.</p>}</section>
      {facts.tel || to || facts.instagram ? <section><h2>Aloqa</h2><ul className="list">{facts.tel ? row(`tel:${facts.tel}`, Icon.phone, facts.phone) : null}{known ? row(`tel:${known.phone2}`, Icon.phone, pretty(known.phone2)) : null}{to ? row(to, Icon.send, "Telegramda yozish") : null}{facts.instagram ? row(`https://instagram.com/${facts.instagram}`, Icon.heart, `Instagram: ${facts.instagram}`) : null}</ul></section> : null}
      {branches.length ? <section><h2>{branches.length > 1 ? "Do‘konlar" : "Do‘kon"}</h2><Branches /></section> : null}</div></>
  );
}
function Favs() {
  const { hearts, byId, open } = useKit();
  return <><TopBar title="Saralanganlar" back="kabinet" /><div className="wrap pg"><h1>Saralanganlar</h1>{hearts.length ? <div className="grid">{hearts.flatMap((id) => byId.get(id) ?? []).map((one) => <Card key={one.id} item={one} eager />)}</div> : <div className="none"><p>Hali bo‘sh. Mahsulotdagi yurakchani bosing.</p><button type="button" className="btn ink" onClick={() => open("katalog", "", "tab")}>Katalogni ochish</button></div>}</div></>;
}
function Shops() {
  const { facts, known, branches } = useKit(), title = branches.length > 1 ? "Do‘konlar" : branches.length ? "Do‘kon" : "Aloqa", phone = facts.tel ? <a href={`tel:${facts.tel}`}>{facts.phone}</a> : null;
  return <><TopBar title={title} back="home" /><div className="wrap pg cab"><h1>{title}</h1>{known ? <p className="lead">Toshkentda uchta manzil. Kelishdan oldin mahsulot borligini {phone} raqamidan so‘rang.</p> : phone ? <p className="lead">{branches.length ? <>Kelishdan oldin mahsulot borligini {phone} raqamidan so‘rang.</> : <>Savollar uchun: {phone}</>}</p> : null}<Branches /></div></>;
}
