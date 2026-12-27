"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, Clock, Heart, House, LayoutGrid, MapPin, Phone, Plus, Search, Send, Share, Shirt, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { Dock } from "./denta-site";
import { useShop } from "./shop";
import { openAt, openNow, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import { money } from "@/lib/format";
import { colorsOf, sizesOf } from "@/lib/goods";
import { hexOf, MEDIUM_LEAD, MEDIUM_LOOKS, MEDIUM_SHOP, MEDIUM_TITLE, MEDIUM_TRIO, type ShopFacts } from "@/lib/medium";
import { MEDIUM_CSS } from "@/lib/medium-css";
import { findPlain } from "@/lib/scents";

/**
 * The "Medium" design: the MEDIUM men's shop as it is, with the owner's name, contacts, goods and looks.
 * A look is worn together and sold together: the visitor keeps what he likes on the receipt and takes it in one go. The basket and the stock are the shop's own.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Place = "home" | "katalog" | "kiyim" | "obrazlar" | "obraz" | "sevimli" | "dokon";
type Tab = "home" | "katalog" | "obrazlar" | "sevimli" | "savat";
type View = { at: Place; key: string };
/** One model with its colours: goods of the same name. */
type Model = { key: string; name: string; items: Product[] };
type Piece = { product: Product; model: Model; x?: number; y?: number };
type Look = { id: string; name: string; image: string; cut: boolean; photo: string; hero: boolean; items: Piece[] };
type Pick = { door: string; size: string; color: string; max: number; sale: boolean; sort: "" | "arzon" | "qimmat" };
type Cash = (sum: number) => string;
type Tell = (text: string, bad?: boolean) => void;
const NONE: Pick = { door: "", size: "", color: "", max: 0, sale: false, sort: "" };

const heartStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});
const sizeStore = deviceStore<Record<string, string>>("saytstudio-kiyim-olcham-v1", {});
const PLACES = /^#(katalog|kiyim|obrazlar|obraz|sevimli|dokon)(?:-(.+))?$/;
const readView = (hash: string): View => {
  const [, at, key = ""] = PLACES.exec(hash) ?? [];
  let plain = key;
  try { plain = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return at ? { at: at as Place, key: plain } : { at: "home", key: "" };
};
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const spots = new Map<string, number>();

const lightOf = (hex: string) => { const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "0f1830"; const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16)); return red * 0.299 + green * 0.587 + blue * 0.114; };
const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const offOf = (product: Product) => { const cost = costOf(product); return cost && cost < product.price ? Math.round((1 - cost / product.price) * 100) : 0; };
const colorName = (product: Product) => (product.colors?.length === 1 ? product.colors[0] : "");
/** "Trikotaj dvoyka, kulrang" and "Trikotaj dvoyka, bej" are one model in two colours. */
const modelName = (product: Product) => { const color = colorName(product), end = `, ${color.toLowerCase()}`; return color && product.name.toLowerCase().endsWith(end) ? product.name.slice(0, -end.length).trim() : product.name; };
const leftOfSize = (product: Product, size: string, color?: string) => {
  if (product.stock <= 0) return 0;
  const rows = (product.variants ?? []).filter((one) => one.size === size && (!color || one.color === color));
  return rows.length ? rows.reduce((sum, one) => sum + one.stock, 0) : product.stock;
};
const sizesIn = (product: Product, color?: string) => (product.sizes ?? []).filter((size) => leftOfSize(product, size, color) > 0);
const inStock = (product: Product) => product.stock > 0;
const isShoe = (product: Product) => { const sizes = product.sizes ?? []; return sizes.length > 0 && sizes.every((size) => /^\d{2}$/.test(size) && Number(size) >= 35 && Number(size) <= 48) && !/shim|kurtka|dvoyka|kostyum|trikotaj|ko'?ylak|palto/i.test(product.category.replace(/[‘’ʻ`]/g, "'")); };
const kindOf = (product: Product) => (isShoe(product) ? "oyoq" : /^\d/.test(product.sizes?.[0] ?? "") ? "raqam" : "tana");
const RANK = ["XS", "S", "M", "L", "XL", "2XL", "XXL", "3XL", "XXXL", "4XL", "5XL"];
const rank = (size: string) => (RANK.includes(size) ? RANK.indexOf(size) : parseFloat(size) ? 20 + parseFloat(size) : 999);
/** The size taken last time, when this thing has it; the only size is chosen by itself. */
const guess = (product: Product, last: Record<string, string>) => { const sizes = sizesIn(product); return sizes.length === 1 ? sizes[0] : sizes.includes(last[kindOf(product)]) ? last[kindOf(product)] : ""; };
const totalOf = (items: Piece[]) => items.reduce((sum, one) => sum + costOf(one.product), 0);

const LOGO = <svg viewBox="-2 -1.5 111 91" aria-hidden><path d="M0 0h17M91 0h16M0 88h21.500M85 88h22M2.8 0v88M6.9 16v72M10.8 20v68M14.7 24v64M18.6 28v60M15.5 1.500l56.7 56.700M10 1.500l59.4 59.400M4.7 1.800l61.9 61.900M2.8 5.300l61 61M2.8 10.800l58.2 58.200M42 57l15.7 15.700M42 57l-1.2 6 13.4 13.400L72.2 58.200M91 1 54.5 37.500M97 1 57.5 40.500M103 1 60.5 43.500M104 6 63.5 46.500M88 24v64M92 20v68M96 16v72M100 12v76M104 0v88" /></svg>;
/** Folded lines, like suit cloth. */
function stripes(w: number, h: number, gap: number, seed: number) {
  const points = Array.from({ length: 6 }, (_, index) => index / 5), amp = h * 0.26;
  let d = "";
  for (let y = -amp * 1.5; y < h + amp * 1.5; y += gap) d += points.map((point, index) => `${index ? "L" : "M"}${(point * w).toFixed(0)} ${(y + ((index + seed) % 2 ? amp : -amp) * (0.55 + 0.45 * Math.sin(index * 1.9 + seed))).toFixed(1)}`).join("");
  return <svg className="stripes" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden><path d={d} /></svg>;
}
const HERO_CLOTH = stripes(1600, 1000, 15, 0), TRIO_CLOTH = stripes(1600, 800, 17, 1);

/* The shop says by itself when a size has run out; only what went into the basket is told here. */
export function MediumSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  // The small previews of the wizard have no shop around them: they are only a picture.
  const works = Boolean(shop && !editing), live = Boolean(shipped && works);
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const cash: Cash = (sum) => money(sum, facts.currency);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): ShopFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as ShopFacts) : null; } catch { return null; } }, [contact.salon]);
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const models = useMemo(() => {
    const found = new Map<string, Model>();
    for (const one of goods) {
      const name = modelName(one), key = colorName(one) ? `${findPlain(name)}|${one.category}` : one.id;
      const model = found.get(key);
      if (model) model.items.push(one); else found.set(key, { key, name, items: [one] });
    }
    return [...found.values()];
  }, [goods]);
  const modelOf = useMemo(() => new Map(models.flatMap((model) => model.items.map((one) => [one.id, model] as const))), [models]);
  const doors = useMemo(() => [...new Set(goods.map((one) => one.category).filter(Boolean))], [goods]);
  const looks = useMemo(() => (site.style.looks ?? MEDIUM_LOOKS).flatMap((look): Look[] => {
    const items = look.items.flatMap((one): Piece[] => { const model = modelOf.get(one.id), product = model?.items.find((item) => item.id === one.id); return model && product ? [{ product, model, x: one.x, y: one.y }] : []; });
    return items.length > 1 && (look.image || look.photo) ? [{ id: look.id, name: look.name, image: look.image || look.photo, cut: Boolean(look.image), photo: look.photo || look.image || "", hero: Boolean(look.hero), items }] : [];
  }), [site.style.looks, modelOf]);
  const ownHero = facts.image.startsWith("data:") || /^https?:/.test(facts.image) ? facts.image : "";
  /** What stands on the first screen: looks; without them the owner's own photo and single things. */
  const slides = useMemo((): Look[] => {
    if (looks.length) { const first = looks.filter((one) => one.hero); return (first.length ? first : looks).slice(0, 6); }
    const alone = [...models].filter((one) => one.items[0].image).sort((a, b) => Number(Boolean(b.items[0].featured)) - Number(Boolean(a.items[0].featured))).slice(0, ownHero ? 5 : 6);
    return [
      ...(ownHero ? [{ id: "rasm", name: facts.name, image: ownHero, cut: false, photo: ownHero, hero: true, items: [] }] : []),
      ...alone.map((model) => ({ id: model.key, name: model.name, image: model.items[0].image, cut: false, photo: model.items[0].image, hero: true, items: [{ product: model.items[0], model }] })),
    ];
  }, [looks, models, ownHero, facts.name]);

  /* views: on the site itself the address keeps them, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const view = live ? readView(hash) : inner;
  const place = `${view.at}-${view.key}`;
  const [pick, setPick] = useState<Pick>(NONE);
  const open = (at: Place, key = "") => {
    if (editing) return;
    if (!live) { setInner({ at, key }); return; }
    if (`${at}-${key}` === place) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    spots.set(place, window.scrollY);
    spots.delete(`${at}-${key}`);
    if (at === "home") { window.history.pushState(null, "", window.location.pathname + window.location.search); window.dispatchEvent(new PopStateEvent("popstate")); }
    else window.location.assign(`#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
  };
  /** Another colour of the open thing: the address changes, "back" still leads to where the visitor came from. */
  const before = useRef(place);
  const swap = (id: string) => {
    before.current = `kiyim-${id}`;
    if (!live) { setInner({ at: "kiyim", key: id }); return; }
    window.history.replaceState(null, "", `#kiyim-${encodeURIComponent(id)}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };
  const catalogue = (next: Partial<Pick> = {}) => { setPick({ ...NONE, ...next }); open("katalog"); };
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (before.current === place) return;
    before.current = place;
    // In a preview the site is a part of the page: only its own top is brought back.
    if (!live) { const root = page.current; if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start" }); return; }
    window.scrollTo({ top: spots.get(place) ?? 0, behavior: "instant" });
  }, [live, place]);

  const [note, setNote] = useState<{ text: string; bad: boolean; turn: number } | null>(null);
  const tell: Tell = useCallback((text, bad = false) => setNote((old) => ({ text, bad, turn: (old?.turn ?? 0) + 1 })), []);
  useEffect(() => { if (!note) return; const wait = window.setTimeout(() => setNote(null), 4200); return () => window.clearTimeout(wait); }, [note]);
  const last = sizeStore.use();
  const slug = shop?.slug ?? "";
  const hearts = heartStore.use()[slug] ?? [];
  const heart = (key: string) => { if (works) heartStore.write({ ...heartStore.read(), [slug]: hearts.includes(key) ? hearts.filter((one) => one !== key) : [key, ...hearts].slice(0, 200) }); };
  const take = (picks: { product: Product; size: string; color?: string }[]) => {
    if (!shop) return;
    const got = picks.filter(({ product, size, color }) => shop.put(product, { ...(sizesOf(product).length ? { portion: size } : {}), ...(color ? { color } : {}) }));
    sizeStore.write({ ...sizeStore.read(), ...Object.fromEntries(picks.filter((one) => one.size).map((one) => [kindOf(one.product), one.size])) });
    if (got.length) tell(got.length > 1 ? "Obraz savatga qo'shildi" : "Savatga qo'shildi");
  };
  const [quick, setQuick] = useState<{ model: Model; product: Product } | null>(null);
  const [dressing, setDressing] = useState<Piece[] | null>(null);
  const [finding, setFinding] = useState(false);

  /** A drawn text; in the editor it can be typed over, an empty one is hidden on the site. */
  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const chat = (text = "") => (facts.telegram ? `https://t.me/${facts.telegram}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "");
  const share = async (title: string) => {
    if (!works) return;
    const url = window.location.href;
    if (navigator.share) { await navigator.share({ title, url }).catch(() => undefined); return; }
    try { await navigator.clipboard.writeText(url); tell("Havola nusxalandi"); } catch { window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}`, "_blank", "noopener"); }
  };
  const card = (model: Model, item?: Product) => <Card key={`${model.key}${item?.id ?? ""}`} model={model} item={item} cash={cash} loved={hearts.includes(model.key)} heart={() => heart(model.key)} open={(id) => open("kiyim", id)} add={(product) => { if (!works) return; if (product.offline) { shop?.add(product); return; } if (model.items.length < 2 && !colorsOf(product).length && (product.sizes?.length ?? 0) < 2) take([{ product, size: product.sizes?.[0] ?? "" }]); else setQuick({ model, product }); }} />;
  const lookCard = (look: Look) => <button key={look.id} type="button" className="lk" onClick={() => open("obraz", look.id)}><img src={look.photo} alt="" loading="lazy" /><span>{look.name}<small className="num">{totalOf(look.items) ? cash(totalOf(look.items)) : ""}</small></span></button>;

  const shoes = useMemo(() => goods.filter((one) => isShoe(one) && inStock(one)), [goods]);
  const numbers = useMemo(() => [...new Set(shoes.flatMap((one) => sizesIn(one)))].sort((a, b) => Number(a) - Number(b)).slice(0, 6), [shoes]);
  const trio = useMemo(() => { const items = MEDIUM_TRIO.map((one) => ({ ...one, product: goods.find((item) => item.id === one.id && inStock(item)) })); return items.every((one) => one.product) ? (items as { id: string; image: string; product: Product }[]) : null; }, [goods]);
  const fresh = useMemo(() => models.filter((model) => model.items.some(inStock)).sort((a, b) => Number(b.items.some((one) => one.featured)) - Number(a.items.some((one) => one.featured))).slice(0, 8), [models]);

  const current = view.at === "kiyim" ? goods.find((one) => one.id === view.key) : undefined;
  const model = current && modelOf.get(current.id);
  const look = view.at === "obraz" ? looks.find((one) => one.id === view.key) : undefined;
  const bare = Boolean((current && model) || look);
  const count = shop?.count ?? 0;
  const navy = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : "#0F1830";
  const wine = lightOf(navy) < 70 ? "#84203a" : `color-mix(in srgb,${navy} 78%,#000)`;
  const title = texts.k1 ?? (looks.length ? MEDIUM_TITLE : facts.title || facts.name);
  const where = facts.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}` : "";
  const dock: Tab[] = ["home", "katalog", ...(looks.length ? ["obrazlar" as const] : []), "sevimli", "savat"];
  const seat = (dock as string[]).indexOf(view.at === "kiyim" ? "katalog" : view.at === "obraz" ? "obrazlar" : view.at === "dokon" ? "home" : view.at);
  const ICONS = { home: ["Asosiy", House], katalog: ["Katalog", LayoutGrid], obrazlar: ["Obrazlar", Shirt], sevimli: ["Sevimli", Heart], savat: ["Savat", ShoppingBag] } as const;
  const shopBlock = <ShopBlock facts={facts} rules={rulesOf(site.style)} known={known} where={where} chat={chat()} live={works} title={say("k6", facts.address ? "Kelib kiyib ko'ring" : "Bog'laning")} photo={known ? MEDIUM_SHOP : ownHero} />;
  const void_ = (icon: ReactNode, head: string, text: string, acts: ReactNode) => <div className="empty">{icon}<h2>{head}</h2><p>{text}</p>{acts}</div>;

  return (
    <div ref={page} className="md-all" style={{ "--ink": lightOf(navy) < 90 ? navy : "#0f1830", "--navy": navy, "--on": lightOf(navy) > 165 ? "#0f1830" : "#fff", "--wine": wine, "--ground": site.style.page || "#E4E8EC" } as CSSProperties}>
      <style>{MEDIUM_CSS}</style>
      <div className={cn("md", live && "live", live && !bare && "docked")}>
        <div className={cn("md-in", bare && "bare")}>
          <header className="top"><div className="wrap top-in">
            <button type="button" className={cn("brand glass", !known && "own", facts.logo && "pic", facts.name.length > 13 && "long")} aria-label={facts.name} onClick={() => open("home")}>{known ? LOGO : facts.logo ? <img src={facts.logo} alt="" /> : null}<b>{facts.name}</b></button>
            <nav className="nav glass" aria-label="Bo'limlar">
              <button type="button" aria-current={view.at === "katalog" || view.at === "kiyim" ? "page" : undefined} onClick={() => catalogue()}>Katalog</button>
              {looks.length ? <button type="button" aria-current={view.at === "obrazlar" || view.at === "obraz" ? "page" : undefined} onClick={() => open("obrazlar")}>Obrazlar</button> : null}
              <button type="button" aria-current={view.at === "dokon" ? "page" : undefined} onClick={() => open("dokon")}>Do&apos;kon</button>
            </nav>
            <div className="tools glass">
              <button type="button" className="round" aria-label="Qidirish" onClick={() => { if (works) setFinding(true); }}><Search className="i" strokeWidth={1.7} /></button>
              <button type="button" className="round only-wide" aria-label="Sevimlilar" onClick={() => open("sevimli")}><Heart className="i" strokeWidth={1.7} /></button>
              <button type="button" className={cn("round", live && "only-wide")} aria-label="Savat" onClick={() => shop?.openCart()}><ShoppingBag className="i" strokeWidth={1.7} />{count ? <span className="badge num">{count}</span> : null}</button>
              {facts.tel ? <a className={cn("round", !live && "only-wide")} href={`tel:${facts.tel}`} aria-label="Qo'ng'iroq qilish"><Phone className="i" strokeWidth={1.7} /></a> : null}
            </div>
          </div></header>

          <main>
            {view.at === "home" ? (
              <>
                {slides.length ? <Hero slides={slides} title={editing ? say("k1", title) : title} lead={say("k2", facts.text || (looks.length ? MEDIUM_LEAD : ""))} cash={cash} open={(id) => open("kiyim", id)} catalogue={() => catalogue()} dress={(items) => { if (!works) return; if (!items.length) tell("Kamida bitta narsani tanlang", true); else if (items.length === 1 && !looks.length) setQuick({ model: items[0].model, product: items[0].product }); else setDressing(items); }} />
                  : <section className="hero"><div className="wrap" style={{ paddingBlock: "40px" }}><h1>{editing ? say("k1", title) : title}</h1><p className="count" style={{ marginTop: 16 }}>Katalog tayyorlanmoqda. Kiyimlar tez orada shu yerda chiqadi.</p></div></section>}
                {doors.length > 1 ? (
                  <section className="sec wrap"><div className="sec-h"><h2>{say("k3", "Nima qidiryapsiz?")}</h2><button type="button" className="more" onClick={() => catalogue()}>Hammasi<ChevronRight className="i" /></button></div>
                    <div className="cats" style={{ "--n": Math.min(6, Math.max(4, doors.length)) } as CSSProperties}>{doors.map((door) => { const inside = models.filter((one) => one.items[0].category === door), face = inside.find((one) => one.items[0].featured && one.items[0].image) ?? inside.find((one) => one.items[0].image) ?? inside[0]; return inside.length ? <button key={door} type="button" className="cat" onClick={() => catalogue({ door })}><Shot product={face.items[0]} /><span>{door}<small>{inside.length} ta</small></span></button> : null; })}</div>
                  </section>
                ) : null}
                {fresh.length ? <section className="sec wrap"><div className="sec-h"><h2>{say("k4", "Yangi kelganlar")}</h2>{models.length > fresh.length ? <button type="button" className="more" onClick={() => catalogue()}>Hammasi<ChevronRight className="i" /></button> : null}</div><div className="grid">{fresh.map((one) => card(one))}</div></section> : null}
                {trio ? <Trio items={trio} cash={cash} open={(id) => open("kiyim", id)} title={say("k7", "Bitta dvoyka, uch rang")} /> : null}
                {numbers.length > 2 && shoes.length > 3 ? <Shoes shoes={shoes} numbers={numbers} first={last.oyoq} title={say("k5", "Oyoq o'lchamingiz nechchi?")} card={(one) => card(modelOf.get(one.id)!, one)} all={(size) => catalogue({ size, door: shoes.every((one) => one.category === shoes[0].category) ? shoes[0].category : "" })} /> : null}
                <section className="sec wrap" data-contact="">{shopBlock}</section>
              </>
            ) : view.at === "katalog" ? (
              <Catalogue models={models} doors={doors} pick={pick} setPick={setPick} card={card} live={works} cash={cash} chat={chat()} />
            ) : current && model ? (
              <Thing key={model.key} product={current} model={model} cash={cash} last={last} swap={swap} back={() => { if (live && window.history.length > 1 && spots.size) window.history.back(); else open("katalog"); }} count={count} cart={() => shop?.openCart()} call={() => shop?.add(current)}
                loved={hearts.includes(model.key)} heart={() => heart(model.key)} share={() => void share(model.name)} take={(size, color) => take([{ product: current, size, color }])} tell={tell} chat={chat} tel={facts.tel} phone={facts.phone} visit={facts.address ? () => open("dokon") : undefined}>
                {looks.some((one) => one.items.some((item) => item.model === model)) ? <section className="sec wrap"><div className="sec-h"><h2>Shu kiyim bor obrazlar</h2></div><div className="lookgrid">{looks.filter((one) => one.items.some((item) => item.model === model)).slice(0, 4).map(lookCard)}</div></section> : null}
                <Near models={models} model={model} card={card} all={() => catalogue({ door: current.category })} />
              </Thing>
            ) : view.at === "obrazlar" && looks.length ? (
              <div className="wrap page"><h1 className="title">Tayyor obrazlar</h1><p className="count" style={{ marginTop: 12, maxWidth: "46ch" }}>{say("k8", "Bir-biriga mos kiyimlarni birdan savatga soling yoki keraklisini qoldiring.")}</p><div className="lookgrid">{looks.map(lookCard)}</div></div>
            ) : look ? (
              <LookPage key={look.id} look={look} cash={cash} last={last} take={take} tell={tell} back={() => { if (live && window.history.length > 1 && spots.size) window.history.back(); else open("obrazlar"); }} share={() => void share(look.name)} count={count} cart={() => shop?.openCart()} open={(id) => open("kiyim", id)} />
            ) : view.at === "sevimli" ? (
              <div className="wrap page"><h1 className="title" style={{ marginBottom: 24 }}>Sevimlilar</h1>{models.some((one) => hearts.includes(one.key)) ? <div className="grid">{hearts.flatMap((key) => models.filter((one) => one.key === key)).map((one) => card(one))}</div> : void_(<Heart className="i" strokeWidth={1.2} />, "Sevimlilar bo'sh", "Yoqqan kiyimdagi yurakchani bosing, shu yerda saqlanadi.", <button type="button" className="btn" onClick={() => catalogue()}>Katalogga o&apos;tish</button>)}</div>
            ) : view.at === "dokon" ? (
              <div className="wrap page">{shopBlock}</div>
            ) : (
              <div className="wrap page">{void_(<Search className="i" strokeWidth={1.2} />, "Bu sahifa yo'q", "Mahsulot sotilib ketgan yoki havola eskirgan bo'lishi mumkin.", <button type="button" className="btn" onClick={() => catalogue()}>Katalogga o&apos;tish</button>)}</div>
            )}
          </main>

          <footer className="wrap"><div className="foot"><nav aria-label="Havolalar"><button type="button" onClick={() => open("dokon")}>Do&apos;kon</button>{known?.channel ? <a href={`https://t.me/${known.channel}`} target="_blank" rel="noopener">Telegram kanal</a> : facts.telegram ? <a href={chat()} target="_blank" rel="noopener">Telegram</a> : null}{facts.instagram ? <a href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener">Instagram</a> : null}</nav><span>{[facts.name, facts.address].filter(Boolean).join(", ")}</span></div></footer>
        </div>
      </div>
      {live && !bare ? <Dock at={seat} items={dock.map((id) => [id, ICONS[id][0], ICONS[id][1], false, id === "savat" ? count : 0])} go={(index) => { const id = dock[index]; if (id === "savat") shop?.openCart(); else if (id === "katalog") catalogue(); else open(id); }} /> : null}
      {quick ? <Quick {...quick} cash={cash} last={last} close={() => setQuick(null)} take={(product, size, color) => { take([{ product, size, color }]); setQuick(null); }} /> : null}
      {dressing ? <Dress items={dressing} cash={cash} last={last} close={() => setDressing(null)} take={(picks) => { take(picks); setDressing(null); }} /> : null}
      {finding ? <Find models={models} cash={cash} close={() => setFinding(false)} open={(id) => { setFinding(false); open("kiyim", id); }} chat={chat} /> : null}
      {note ? <div className={cn("toast", note.bad && "bad")} role="status" key={note.turn}>{note.bad ? <X className="i" /> : <Check className="i" />}<span>{note.text}</span>{!note.bad && count ? <button type="button" onClick={() => { setNote(null); shop?.openCart(); }}>Ochish</button> : null}</div> : null}
    </div>
  );
}

function Shot({ product, alt = "" }: { product: Product; alt?: string }) {
  return product.image ? <img src={product.image} alt={alt} loading="lazy" decoding="async" /> : <span className="noimg" aria-hidden>{product.name.slice(0, 1)}</span>;
}
function Price({ product, cash }: { product: Product; cash: Cash }) {
  const cost = costOf(product);
  return <div className="price num">{!cost ? <span>Narxini so&apos;rang</span> : cost < product.price ? <><span className="now">{cash(cost)}</span><s>{cash(product.price)}</s></> : <span>{cash(cost)}</span>}</div>;
}

function Card({ model, item, cash, loved, heart, open, add }: { model: Model; item?: Product; cash: Cash; loved: boolean; heart: () => void; open: (id: string) => void; add: (product: Product) => void }) {
  const one = item ?? model.items.find(inStock) ?? model.items[0], other = one.images?.[0], off = offOf(one), full = item && model.items.length > 1 ? `${model.name}, ${colorName(one).toLowerCase()}` : model.name;
  const colors = model.items.length > 1 ? model.items.map(colorName) : colorsOf(one);
  return (
    <article className="card" data-kiyim={one.id}>
      <div className="pic"><Shot product={one} />{other ? <img className="alt" src={other} alt="" loading="lazy" decoding="async" /> : null}
        {off ? <span className="off num">−{off}%</span> : null}
        <button type="button" className="round glass fav" aria-pressed={loved} aria-label={`Sevimlilarga qo'shish: ${full}`} onClick={heart}><Heart className="i" strokeWidth={1.7} /></button>
        {inStock(one) ? <button type="button" className="round glass add" aria-label={`Savatga: ${full}`} onClick={() => add(one)}><Plus className="i" strokeWidth={1.7} /></button> : null}
      </div>
      <div className="info"><h3><button type="button" onClick={() => open(one.id)}>{full}</button></h3><Price product={one} cash={cash} />{inStock(one) ? null : <span className="err">Tugagan</span>}
        {!item && colors.length > 1 ? <div className="dots" aria-hidden>{colors.slice(0, 8).map((color, index) => <i key={color + index} style={{ background: hexOf(color) }} />)}</div> : null}</div>
    </article>
  );
}

/** The first screen: a dressed figure, a dot on each thing and the receipt beside it. */
function Hero({ slides, title, lead, cash, open, dress, catalogue }: { slides: Look[]; title: ReactNode; lead: ReactNode; cash: Cash; open: (id: string) => void; dress: (items: Piece[]) => void; catalogue: () => void }) {
  const [at, setAt] = useState(0);
  const [way, setWay] = useState(1);
  const [without, setWithout] = useState<string[]>([]);
  const [hot, setHot] = useState("");
  const from = useRef<number | null>(null);
  const look = slides[Math.min(at, slides.length - 1)];
  const kept = look.items.filter((one) => !without.includes(one.product.id));
  const show = (next: number) => { if (next === at || next < 0 || next >= slides.length) return; setWay(next > at ? 1 : -1); setAt(next); setWithout([]); setHot(""); };
  const single = look.items.length === 1;
  return (
    <section className="hero">{HERO_CLOTH}
      <div className="wrap hero-grid">
        <div className="hero-copy"><h1>{title}</h1><p>{lead}</p></div>
        <div className={cn("fig", !look.cut && "framed", /-kesik/.test(look.image) && "cut")} onPointerDown={(event) => { from.current = event.clientX; }} onPointerUp={(event) => { const gone = from.current === null ? 0 : event.clientX - from.current; from.current = null; if (Math.abs(gone) > 44) show(at + (gone < 0 ? 1 : -1)); }}>
          <div className="fig-in" key={look.id} data-dir={way}>
            <img src={look.image} alt={look.name} draggable={false} fetchPriority="high" />
            {look.items.map(({ product, x, y }) => (x === undefined || y === undefined ? null : <button key={product.id} type="button" className="dot" data-hot={hot === product.id} data-off={without.includes(product.id)} style={{ left: `${x}%`, top: `${y}%` }} aria-label={`${product.name}, ${cash(costOf(product))}`} onClick={() => open(product.id)} />))}
          </div>
        </div>
        <aside className="receipt glass">
          <h2>{look.name}</h2>
          {look.items.length > 1 ? (
            <>
              <ul>{look.items.map(({ product, model }) => <li key={product.id}><label className="pick" onPointerEnter={() => setHot(product.id)} onPointerLeave={() => setHot("")}><input type="checkbox" checked={!without.includes(product.id)} onChange={() => setWithout((old) => (old.includes(product.id) ? old.filter((one) => one !== product.id) : [...old, product.id]))} /><span>{model.name}</span><b className="num">{costOf(product) ? cash(costOf(product)).replace(/ so'm$/, "") : "so'rang"}</b></label></li>)}</ul>
              <div className="sum"><span>Jami</span><strong className="num">{cash(totalOf(kept))}</strong></div>
              <button type="button" className="btn wide" onClick={() => dress(kept)}>Obrazni savatga</button>
            </>
          ) : single ? (
            <>
              {look.items[0].product.description ? <p className="lead">{look.items[0].product.description}</p> : null}
              <div className="sum"><span>Narxi</span><strong className="num">{costOf(look.items[0].product) ? cash(costOf(look.items[0].product)) : "So'rang"}</strong></div>
              <button type="button" className="btn wide" onClick={() => (inStock(look.items[0].product) && !look.items[0].product.offline ? dress(look.items) : open(look.items[0].product.id))}>{inStock(look.items[0].product) ? "Savatga" : "Ko'rish"}</button>
            </>
          ) : <><p className="lead">{lead}</p><button type="button" className="btn wide" onClick={catalogue}>Katalogga o&apos;tish</button></>}
        </aside>
        {slides.length > 1 ? <div className="looks-nav" role="group" aria-label="Obraz tanlash">{slides.map((one, index) => <button key={one.id} type="button" data-photo={!one.cut} aria-pressed={index === at} aria-label={one.name} onClick={() => show(index)}><img src={one.image} alt="" /></button>)}</div> : null}
      </div>
    </section>
  );
}

function Trio({ items, cash, open, title }: { items: { id: string; image: string; product: Product }[]; cash: Cash; open: (id: string) => void; title: ReactNode }) {
  const [at, setAt] = useState(1);
  const { product } = items[at], cost = costOf(product);
  return (
    <section className="trio">{TRIO_CLOTH}<div className="wrap trio-in">
      <div className="trio-copy"><h2>{title}</h2><p>{product.description}</p><div className="cost num"><b>{cost ? cash(cost) : "Narxini so'rang"}</b>{offOf(product) ? <s>{cash(product.price)}</s> : null}</div><button type="button" className="btn" onClick={() => open(product.id)}>Ko&apos;rish</button></div>
      <div className="men">{items.map((one, index) => <button key={one.id} type="button" aria-pressed={index === at} aria-label={colorName(one.product)} onClick={() => setAt(index)}><img src={one.image} alt="" loading="lazy" /></button>)}</div>
    </div></section>
  );
}

function Shoes({ shoes, numbers, first, title, card, all }: { shoes: Product[]; numbers: string[]; first?: string; title: ReactNode; card: (one: Product) => ReactNode; all: (size: string) => void }) {
  const [mine, setMine] = useState("");
  const size = mine || (first && numbers.includes(first) ? first : numbers.includes("42") ? "42" : numbers[0]);
  const found = shoes.filter((one) => sizesIn(one).includes(size)).sort((a, b) => offOf(b) - offOf(a));
  return (
    <section className="sec wrap"><div className="sec-h"><h2>{title}</h2></div>
      <div className="sizes-big" role="group" aria-label="O'lcham">{numbers.map((one) => <button key={one} type="button" className="num" aria-pressed={one === size} onClick={() => setMine(one)}>{one}</button>)}</div>
      <p className="count" aria-live="polite">{found.length} juft shu o&apos;lchamda bor</p>
      <div className="rail" key={size}>{found.slice(0, 14).map(card)}</div>
      {found.length > 4 ? <p style={{ marginTop: 16 }}><button type="button" className="more" onClick={() => all(size)}>Hammasi<ChevronRight className="i" /></button></p> : null}
    </section>
  );
}

function ShopBlock({ facts, rules, known, where, chat, live, title, photo }: { facts: ReturnType<typeof factsOf>; rules: ReturnType<typeof rulesOf>; known: ShopFacts | null; where: string; chat: string; live: boolean; title: ReactNode; photo: string }) {
  // The hour is known only in the visitor's browser.
  const [now, setNow] = useState<boolean | null>(null);
  useEffect(() => { if (!live) return; const look = () => setNow(openAt(rules.hours) ?? openNow(facts.hours) ?? null); const frame = requestAnimationFrame(look), timer = window.setInterval(look, 60_000); return () => { cancelAnimationFrame(frame); window.clearInterval(timer); }; }, [live, rules.hours, facts.hours]);
  return (
    <div className={cn("shop", !photo && "solo")}>
      {photo ? <div className="shop-pic"><img src={photo} alt={facts.name} loading="lazy" /></div> : null}
      <div><h2 className="title">{title}</h2>
        <div className="facts">
          {facts.hours ? <div><Clock className="i" strokeWidth={1.7} /><div>{now === null ? null : <span className={cn("open", !now && "shut")}>{now ? "Hozir ochiq" : "Hozir yopiq"}</span>}<span>{facts.hours}</span></div></div> : null}
          {facts.address ? <a href={where} target="_blank" rel="noopener"><MapPin className="i" strokeWidth={1.7} /><div><b>{facts.address}</b><span>Yo&apos;lni ko&apos;rsatish</span></div></a> : null}
          {rules.pay.length ? <div><ShoppingBag className="i" strokeWidth={1.7} /><div><b>{known ? "Naqd yoki karta" : `To'lov: ${rules.pay.map((one) => PAY[one].toLowerCase()).join(", ")}`}</b>{known ? <span>{known.pay}</span> : null}</div></div> : null}
          {facts.delivery ? <div><Send className="i" strokeWidth={1.7} /><div><b>Yetkazib berish bor</b><span>{known ? known.ship : "Manzilni buyurtma paytida yozasiz"}</span></div></div> : null}
        </div>
        <div className="acts">{facts.tel ? <a className="btn" href={`tel:${facts.tel}`}><Phone className="i" strokeWidth={1.7} />{facts.phone}</a> : null}{chat ? <a className="btn quiet" href={chat} target="_blank" rel="noopener"><Send className="i" strokeWidth={1.7} />Telegramda yozish</a> : null}</div>
      </div>
    </div>
  );
}

const filled = (pick: Pick) => [pick.size, pick.color, pick.max, pick.sale, pick.sort].filter(Boolean).length;
/** The things that fit, each with the colour that fits. */
function sift(models: Model[], pick: Pick) {
  const list = models.flatMap((model) => {
    const item = model.items.find((one) => (!pick.door || one.category === pick.door) && (!pick.sale || offOf(one)) && (!pick.max || (costOf(one) && costOf(one) <= pick.max)) && (!pick.color || (one.colors ?? []).includes(pick.color)) && (!pick.size || sizesIn(one).includes(pick.size)));
    return item ? [{ model, item: pick.size || pick.color ? item : undefined, cost: costOf(item), here: model.items.some(inStock) }] : [];
  });
  if (pick.sort) list.sort((a, b) => (pick.sort === "arzon" ? (a.cost || Infinity) - (b.cost || Infinity) : b.cost - a.cost));
  return list.sort((a, b) => Number(b.here) - Number(a.here));
}
function Catalogue({ models, doors, pick, setPick, card, live, cash, chat }: { models: Model[]; doors: string[]; pick: Pick; setPick: (pick: Pick) => void; card: (model: Model, item?: Product) => ReactNode; live: boolean; cash: Cash; chat: string }) {
  const [sheet, setSheet] = useState(false);
  const list = sift(models, pick), count = filled(pick);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => { const row = bar.current, chip = row?.querySelector<HTMLElement>(".door[aria-pressed=true]"); if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" }); }, [pick.door]);
  return (
    <div className="wrap page"><h1 className="title">{pick.door || "Katalog"}</h1>
      <div className="bar" ref={bar}><button type="button" className="chip" aria-pressed={count > 0} onClick={() => { if (live) setSheet(true); }}><SlidersHorizontal className="i" strokeWidth={1.7} />Filtr{count ? ` ${count}` : ""}</button>
        {doors.length > 1 ? ["", ...doors].map((door) => <button key={door} type="button" className="chip door" aria-pressed={pick.door === door} onClick={() => setPick({ ...pick, door, size: "" })}>{door || "Hammasi"}</button>) : null}</div>
      <p className="count" aria-live="polite">{list.length} ta mahsulot</p>
      {list.length ? <div className="grid">{list.map(({ model, item }) => card(model, item))}</div> : <div className="empty"><Search className="i" strokeWidth={1.2} /><h2>Bunday kiyim topilmadi</h2><p>Filtrni kamaytiring{chat ? " yoki bizga yozing, do'kondan qarab beramiz" : ""}.</p><button type="button" className="btn" onClick={() => setPick(NONE)}>Tozalash</button>{chat ? <a className="btn quiet" href={chat} target="_blank" rel="noopener">Telegramda yozish</a> : null}</div>}
      {sheet ? <Filter models={models} pick={pick} cash={cash} close={() => setSheet(false)} set={(next) => { setPick(next); setSheet(false); window.scrollTo({ top: 0 }); }} /> : null}
    </div>
  );
}
function Filter({ models, pick, cash, close, set }: { models: Model[]; pick: Pick; cash: Cash; close: () => void; set: (pick: Pick) => void }) {
  const [want, setWant] = useState(pick);
  const base = models.flatMap((model) => model.items).filter((one) => !want.door || one.category === want.door);
  const sizes = [...new Set(base.flatMap((one) => sizesIn(one)))].sort((a, b) => rank(a) - rank(b));
  const colors = [...new Set(base.flatMap((one) => one.colors ?? []))];
  const costs = base.map(costOf).filter(Boolean).sort((a, b) => a - b);
  const caps = [...new Set([0.25, 0.5, 0.75].map((part) => Math.ceil((costs[Math.floor(costs.length * part)] ?? 0) / 50000) * 50000))].filter((cap) => cap && costs.some((cost) => cost <= cap) && costs.some((cost) => cost > cap));
  const chip = <K extends keyof Pick>(key: K, value: Pick[K], label: ReactNode, off: Pick[K]) => <button key={String(value)} type="button" className="chip" aria-pressed={want[key] === value} onClick={() => setWant({ ...want, [key]: want[key] === value ? off : value })}>{label}</button>;
  return (
    <Sheet title="Filtr" close={close}>
      <div className="fgroup"><b>Tartib</b><div className="opts">{chip("sort", "", "Yangilari oldin", "")}{chip("sort", "arzon", "Arzonidan", "")}{chip("sort", "qimmat", "Qimmatidan", "")}</div></div>
      {sizes.length > 1 ? <div className="fgroup"><b>O&apos;lcham</b><div className="opts num">{sizes.map((size) => chip("size", size, size, ""))}</div></div> : null}
      {colors.length > 1 ? <div className="fgroup"><b>Rang</b><div className="opts">{colors.map((color) => chip("color", color, <><i style={{ background: hexOf(color) }} />{color}</>, ""))}</div></div> : null}
      {caps.length || base.some(offOf) ? <div className="fgroup"><b>Narx</b><div className="opts num">{caps.map((cap) => chip("max", cap, `${cash(cap)} gacha`, 0))}{base.some(offOf) ? chip("sale", true, "Chegirma", false) : null}</div></div> : null}
      <div className="sheet-foot"><button type="button" className="btn quiet" onClick={() => setWant({ ...NONE, door: want.door })}>Tozalash</button><button type="button" className="btn" onClick={() => set(want)}>Ko&apos;rsatish ({sift(models, want).length})</button></div>
    </Sheet>
  );
}

function Sizes({ product, color, value, set, shake }: { product: Product; color?: string; value: string; set: (size: string) => void; shake: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { const node = box.current; if (!shake || !node) return; node.classList.remove("nudge"); void node.offsetWidth; node.classList.add("nudge"); node.scrollIntoView({ block: "center", behavior: "smooth" }); }, [shake]);
  return <div className="sizes" ref={box}>{(product.sizes ?? []).map((size) => { const left = leftOfSize(product, size, color), few = Boolean(product.variants?.length) && left > 0 && left < 3; return <button key={size} type="button" className={cn("sz num", size.length > 4 && "long")} data-size={size} aria-pressed={value === size} disabled={left <= 0} onClick={() => set(size)}>{size}{few ? <small>{left} ta qoldi</small> : null}</button>; })}</div>;
}
/** Colour, then size: the same on the page of a thing and in the quick window. */
function useChoice(first: Product, last: Record<string, string>) {
  const [size, setSize] = useState(() => guess(first, last));
  const [color, setColor] = useState("");
  const [shake, setShake] = useState(0);
  const [miss, setMiss] = useState("");
  const check = (product: Product) => {
    if (colorsOf(product).length && !color) { setMiss("Rangni tanlang"); return "Rangni tanlang"; }
    if ((product.sizes?.length ?? 0) && !(size && leftOfSize(product, size, color || undefined) > 0)) { setMiss("O'lchamni tanlang"); setShake((old) => old + 1); return "O'lchamni tanlang"; }
    return "";
  };
  return { size, color, shake, miss, check, setSize: (next: string) => { setSize(next); setMiss(""); }, setColor: (next: string) => { setColor(next); setMiss(""); }, move: (product: Product) => { setSize((old) => (sizesIn(product).includes(old) ? old : guess(product, last))); setMiss(""); } };
}
function Options({ product, model, swap, choice }: { product: Product; model: Model; swap: (one: Product) => void; choice: ReturnType<typeof useChoice> }) {
  const colors = colorsOf(product);
  return (
    <>
      {model.items.length > 1 ? <div className="opt"><div className="opt-h"><b>Rang</b><span>{colorName(product)}</span></div><div className="sw">{model.items.map((one) => <button key={one.id} type="button" aria-pressed={one.id === product.id} aria-label={colorName(one)} onClick={() => { swap(one); choice.move(one); }}><Shot product={one} /></button>)}</div></div>
        : colors.length ? <div className="opt"><div className="opt-h"><b>Rang</b><span>{choice.color}</span></div><div className="opts">{colors.map((one) => <button key={one} type="button" className="chip" aria-pressed={choice.color === one} onClick={() => choice.setColor(one)}><i style={{ background: hexOf(one) }} />{one}</button>)}</div></div> : null}
      {product.sizes?.length ? <div className="opt"><div className="opt-h"><b>O&apos;lcham</b></div><Sizes product={product} color={choice.color || undefined} value={choice.size} set={choice.setSize} shake={choice.shake} /></div> : null}
    </>
  );
}

function PageTop({ back, share, count, cart, heart, loved }: { back: () => void; share: () => void; count: number; cart: () => void; heart?: () => void; loved?: boolean }) {
  return <div className="pp-top"><div><button type="button" className="round glass" aria-label="Orqaga" onClick={back}><ChevronLeft className="i" strokeWidth={1.8} /></button><button type="button" className="round glass" aria-label="Ulashish" onClick={share}><Share className="i" strokeWidth={1.7} /></button>{heart ? <button type="button" className="round glass fav" aria-pressed={loved} aria-label="Sevimlilarga qo'shish" onClick={heart}><Heart className="i" strokeWidth={1.7} /></button> : null}<button type="button" className="round glass" aria-label="Savat" onClick={cart}><ShoppingBag className="i" strokeWidth={1.7} />{count ? <span className="badge num">{count}</span> : null}</button></div></div>;
}

function Thing({ product, model, cash, last, swap, back, count, cart, call, loved, heart, share, take, tell, chat, tel, phone, visit, children }: { product: Product; model: Model; cash: Cash; last: Record<string, string>; swap: (id: string) => void; back: () => void; count: number; cart: () => void; call: () => void; loved: boolean; heart: () => void; share: () => void; take: (size: string, color: string) => void; tell: Tell; chat: (text?: string) => string; tel: string; phone: string; visit?: () => void; children: ReactNode }) {
  const choice = useChoice(product, last);
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean).slice(0, 8);
  const [photo, setPhoto] = useState(0);
  const reel = useRef<HTMLDivElement>(null);
  const buy = () => { if (product.offline) { call(); return; } const wrong = choice.check(product); if (wrong) tell(wrong, true); else take(choice.size, choice.color); };
  const button = inStock(product) ? <button type="button" className="btn" onClick={buy}>{product.offline ? "Qo'ng'iroq qilish" : "Savatga"}</button> : <button type="button" className="btn" disabled>Tugagan</button>;
  const line = [model.name, choice.color || colorName(product), choice.size ? `${choice.size} o'lcham` : ""].filter(Boolean).join(", ");
  return (
    <>
      <PageTop back={back} share={share} count={count} cart={cart} heart={heart} loved={loved} />
      <div className="pp">
        <div className="gal"><div className="gal-in" ref={reel} onScroll={(event) => setPhoto(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}>{photos.length ? photos.map((src, index) => <img key={src + index} src={src} alt={`${line}, ${index + 1}-rasm`} loading={index ? "lazy" : "eager"} />) : <span className="noimg">{product.name.slice(0, 1)}</span>}</div>{photos.length > 1 ? <span className="gal-n glass num">{Math.min(photo + 1, photos.length)} / {photos.length}</span> : null}</div>
        <div className="pp-info"><h1>{model.name}</h1><Price product={product} cash={cash} />{product.description ? <p className="desc">{product.description}</p> : null}
          <Options product={product} model={model} swap={(one) => { swap(one.id); setPhoto(0); reel.current?.scrollTo({ left: 0 }); }} choice={choice} />
          <div className="pp-acts">{button}<button type="button" className="round fav" aria-pressed={loved} aria-label="Sevimlilarga qo'shish" onClick={heart}><Heart className="i" strokeWidth={1.7} /></button><button type="button" className="round" aria-label="Ulashish" onClick={share}><Share className="i" strokeWidth={1.7} /></button></div>
          <div className="links">{chat() ? <a href={chat(line)} target="_blank" rel="noopener"><Send className="i" strokeWidth={1.7} />O&apos;lchamni Telegramda so&apos;rash<ChevronRight className="i" /></a> : null}{tel ? <a href={`tel:${tel}`}><Phone className="i" strokeWidth={1.7} />{phone}<ChevronRight className="i" /></a> : null}{visit ? <button type="button" onClick={visit}><MapPin className="i" strokeWidth={1.7} />Kelib kiyib ko&apos;ring<ChevronRight className="i" /></button> : null}</div>
        </div>
      </div>
      {children}
      <div className="buybar glass"><Price product={product} cash={cash} />{button}</div>
    </>
  );
}
function Near({ models, model, card, all }: { models: Model[]; model: Model; card: (model: Model) => ReactNode; all: () => void }) {
  const cost = costOf(model.items[0]);
  const near = models.filter((one) => one !== model && one.items[0].category === model.items[0].category && one.items.some(inStock)).sort((a, b) => Math.abs(costOf(a.items[0]) - cost) - Math.abs(costOf(b.items[0]) - cost)).slice(0, 8);
  return near.length ? <section className="sec wrap"><div className="sec-h"><h2>Yonida turganlar</h2><button type="button" className="more" onClick={all}>Hammasi<ChevronRight className="i" /></button></div><div className="rail">{near.map((one) => card(one))}</div></section> : null;
}

/** The things of a look with a size for each; `picks` tells what is still missing. */
function useDress(items: Piece[], last: Record<string, string>) {
  const [sizes, setSizes] = useState<Record<string, string>>(() => Object.fromEntries(items.map(({ product }) => [product.id, guess(product, last)])));
  const [colors, setColors] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<[id: string, turn: number]>(["", 0]);
  const check = (kept: Piece[]) => {
    const miss = kept.find(({ product }) => (product.sizes?.length && !sizes[product.id]) || (colorsOf(product).length && !colors[product.id]));
    if (miss) setShake(([, turn]) => [miss.product.id, turn + 1]);
    return miss ? null : kept.map(({ product }) => ({ product, size: sizes[product.id] ?? "", color: colors[product.id] }));
  };
  const row = ({ product, model }: Piece, cash: Cash, side?: ReactNode, open?: (id: string) => void) => (
    <><button type="button" aria-label={product.name} tabIndex={open ? 0 : -1} onClick={() => open?.(product.id)}><Shot product={product} /></button>
      <div><div className="litem-h"><div><h3>{model.name}</h3><Price product={product} cash={cash} /></div>{side}</div>
        {colorsOf(product).length ? <div className="opts" style={{ marginTop: 10 }}>{colorsOf(product).map((one) => <button key={one} type="button" className="chip" aria-pressed={colors[product.id] === one} onClick={() => setColors((old) => ({ ...old, [product.id]: one }))}><i style={{ background: hexOf(one) }} />{one}</button>)}</div> : null}
        {inStock(product) ? <Sizes product={product} color={colors[product.id]} value={sizes[product.id] ?? ""} set={(size) => setSizes((old) => ({ ...old, [product.id]: size }))} shake={shake[0] === product.id ? shake[1] : 0} /> : <span className="err">Tugagan</span>}</div></>
  );
  return { check, row };
}
type Picks = { product: Product; size: string; color?: string }[];
function LookPage({ look, cash, last, take, tell, back, share, count, cart, open }: { look: Look; cash: Cash; last: Record<string, string>; take: (picks: Picks) => void; tell: Tell; back: () => void; share: () => void; count: number; cart: () => void; open: (id: string) => void }) {
  const [off, setOff] = useState<string[]>(() => look.items.filter((one) => !inStock(one.product)).map((one) => one.product.id));
  const dress = useDress(look.items, last);
  const kept = look.items.filter((one) => !off.includes(one.product.id));
  const go = () => { if (!kept.length) { tell("Kamida bitta narsani tanlang", true); return; } const picks = dress.check(kept); if (picks) take(picks); else tell("O'lchamni tanlang", true); };
  return (
    <>
      <PageTop back={back} share={share} count={count} cart={cart} />
      <div className="wrap page lp"><div className="lp-pic"><img src={look.photo} alt={look.name} /></div><div><h1 className="title">{look.name}</h1>
        {look.items.map((one) => { const id = one.product.id, on = !off.includes(id); return <div key={id} className={cn("litem", !on && "no")}>{dress.row(one, cash, inStock(one.product) ? <input className="switch" type="checkbox" checked={on} aria-label={`Olaman: ${one.model.name}`} onChange={() => setOff((old) => (on ? [...old, id] : old.filter((item) => item !== id)))} /> : null, open)}</div>; })}
        <div className="pp-acts"><button type="button" className="btn" onClick={go}>Obrazni savatga, <span className="num">{cash(totalOf(kept))}</span></button><button type="button" className="round" aria-label="Ulashish" onClick={share}><Share className="i" strokeWidth={1.7} /></button></div></div></div>
      <div className="buybar glass"><div className="price num"><span>{cash(totalOf(kept))}</span></div><button type="button" className="btn" onClick={go}>Savatga</button></div>
    </>
  );
}
function Dress({ items, cash, last, close, take }: { items: Piece[]; cash: Cash; last: Record<string, string>; close: () => void; take: (picks: Picks) => void }) {
  const here = items.filter((one) => inStock(one.product));
  const dress = useDress(here, last);
  const [miss, setMiss] = useState(false);
  return (
    <Sheet title="O'lchamni tanlang" close={close}>
      {here.map((one) => <div key={one.product.id} className="litem">{dress.row(one, cash)}</div>)}
      {here.length < items.length ? <p className="count" style={{ margin: "14px 0 0" }}>Tugagan kiyimlar qo&apos;shilmaydi.</p> : null}
      {miss ? <p className="say" role="alert">Har bir kiyimga o&apos;lcham tanlang</p> : null}
      <div className="sheet-foot"><button type="button" className="btn" disabled={!here.length} onClick={() => { const picks = dress.check(here); if (picks) take(picks); else setMiss(true); }}>Savatga{totalOf(here) ? `, ${cash(totalOf(here))}` : ""}</button></div>
    </Sheet>
  );
}
function Quick({ model, product: first, cash, last, close, take }: { model: Model; product: Product; cash: Cash; last: Record<string, string>; close: () => void; take: (product: Product, size: string, color: string) => void }) {
  const [product, setProduct] = useState(first);
  const choice = useChoice(first, last);
  return (
    <Sheet title={model.name} close={close}>
      <Price product={product} cash={cash} />
      <Options product={product} model={model} swap={setProduct} choice={choice} />
      {choice.miss ? <p className="say" role="alert">{choice.miss}</p> : null}
      <div className="sheet-foot"><button type="button" className="btn" disabled={!inStock(product)} onClick={() => { if (!choice.check(product)) take(product, choice.size, choice.color); }}>{inStock(product) ? "Savatga" : "Tugagan"}</button></div>
    </Sheet>
  );
}
function Find({ models, cash, close, open, chat }: { models: Model[]; cash: Cash; close: () => void; open: (id: string) => void; chat: (text?: string) => string }) {
  const [text, setText] = useState("");
  const words = findPlain(text).split(/\s+/).filter(Boolean);
  const found = words.length ? models.filter((model) => { const all = findPlain([model.name, ...model.items.flatMap((one) => [one.category, ...(one.colors ?? []), ...sizesIn(one)])].join(" ")); return words.every((word) => all.includes(word)); }) : models.filter((model) => model.items[0].featured).slice(0, 6);
  return (
    <Sheet title="Qidirish" close={close}>
      <input className="input" type="search" enterKeyHint="search" autoFocus placeholder="Kurtka, lofer, 41" aria-label="Qidirish" value={text} onChange={(event) => setText(event.target.value)} />
      <div style={{ minHeight: "46vh", paddingTop: 10 }}>{found.length ? found.slice(0, 30).map((model) => <button key={model.key} type="button" className="sres" onClick={() => open(model.items[0].id)}><Shot product={model.items[0]} /><div>{model.name}<Price product={model.items[0]} cash={cash} /></div></button>) : words.length ? <div className="empty"><h2>Bunday kiyim topilmadi</h2>{chat() ? <a className="btn quiet" href={chat(text)} target="_blank" rel="noopener">Telegramda yozish</a> : null}</div> : null}</div>
    </Sheet>
  );
}

/** A window from the bottom of a phone, in the middle of a computer. Closes with Esc, the cross, a tap beside it or a pull down. */
function Sheet({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pull = useRef<number | null>(null);
  useEffect(() => { const node = box.current; if (node && !node.open) node.showModal(); }, []);
  const move = (event: React.PointerEvent) => { if (pull.current !== null && panel.current) panel.current.style.transform = `translateY(${Math.max(0, event.clientY - pull.current)}px)`; };
  const drop = (event: React.PointerEvent) => { if (pull.current === null || !panel.current) return; const gone = event.clientY - pull.current; pull.current = null; if (gone > 90) close(); else panel.current.style.transform = ""; };
  return (
    <dialog ref={box} aria-label={title} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }} onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="sheet-in" ref={panel}>
        <div className="grab" onPointerDown={(event) => { pull.current = event.clientY; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}><i /></div>
        <div className="sheet-head"><h2>{title}</h2><button type="button" className="round" aria-label="Yopish" onClick={close}><X className="i" strokeWidth={1.7} /></button></div>
        {children}
      </div>
    </dialog>
  );
}
