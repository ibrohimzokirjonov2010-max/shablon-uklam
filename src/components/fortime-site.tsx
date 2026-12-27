"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type MouseEvent as Press, type ReactNode } from "react";
import { createPortal, flushSync } from "react-dom";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { billOf, openAt, openNow, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { PaymentMethod, Product, Promo, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import { money } from "@/lib/format";
import { ASK_FIRST, FEW, FORTIME_ABOUT, FORTIME_BARS, FORTIME_CASE, FORTIME_LEAD, FORTIME_ORDER, FORTIME_POST, FORTIME_PRAYER, FORTIME_TITLE, FORTIME_USD, isSet, paintOf, slugOfWatch, type WatchFacts } from "@/lib/fortime";
import { FORTIME_CSS } from "@/lib/fortime-css";
import { colorsOf, sizesOf } from "@/lib/goods";
import { cleanPhone, phoneField } from "@/lib/phone";
import { findPlain } from "@/lib/scents";

/**
 * The "Fortime" design: the Fortime watch shop as it is, with the owner's name, contacts and goods.
 * What only that shop can promise (its warranty, its followers, "check first, then pay") stands on the template's own page; an owner's site says what his panel says.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Place = "home" | "katalog" | "soat" | "savat" | "yetkazish" | "haqida" | "aloqa";
type View = { at: Place; key: string };
type Shot = { src: string; color: string; id: string };
/** One watch with its colours: goods of the same name, or one with several colours of its own. */
type Model = { key: string; slug: string; brand: string; name: string; kind: string; items: Product[]; colors: { name: string; id: string; hex: string }[]; shots: Shot[]; straps: string[]; lead: string; facts: [string, string][]; sign: string; find: string };
type Pick = { tur: string[]; narx: string[]; brend: string[]; tasma: string[]; loved: boolean; text: string; sort: "yangi" | "arzon" | "qimmat" };
const NONE: Pick = { tur: [], narx: [], brend: [], tasma: [], loved: false, text: "", sort: "yangi" };

const heartStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});
const PLACES = /^#(katalog|soat|savat|yetkazish|haqida|aloqa)(?:-(.+))?$/;
const readView = (hash: string): View => {
  const [, at, key = ""] = PLACES.exec(hash) ?? [];
  let plain = key;
  try { plain = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return at ? { at: at as Place, key: plain } : { at: "home", key: "" };
};
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const onPhone = (run: () => void) => { const media = window.matchMedia("(max-width:800px)"); media.addEventListener("change", run); return () => media.removeEventListener("change", run); };
const spots = new Map<string, number>();
const REGIONS = ["Toshkent shahri", "Toshkent viloyati", "Andijon", "Buxoro", "Farg‘ona", "Jizzax", "Namangan", "Navoiy", "Qashqadaryo", "Qoraqalpog‘iston", "Samarqand", "Sirdaryo", "Surxondaryo", "Xorazm"];

const lightOf = (hex: string) => { const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "1b392d"; const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16)); return red * 0.299 + green * 0.587 + blue * 0.114; };
const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const inStock = (product: Product) => product.stock > 0;
const cut = (text: string, end: string) => (end && text.toLowerCase().endsWith(end.toLowerCase()) ? text.slice(0, -end.length).trim() : text);
/** "Mexanizmi: Yaponiya" on a line of its own is a fact of the table, the rest is the text. */
const FACT = /^([^:.]{2,30}):\s+(.+)$/;
const STRAPS: [string, RegExp][] = [["Charm", /charm|teri/], ["Metall", /metall|po'lat|braslet/], ["Kauchuk", /kauchuk|silikon|rezin/]];

function modelsOf(goods: Product[]): Model[] {
  const found = new Map<string, Product[]>();
  for (const one of goods) {
    const color = one.colors?.length === 1 ? one.colors[0] : "", name = cut(one.name, `, ${color}`);
    const key = name === one.name ? one.id : `${findPlain(name)}|${one.category}`;
    found.set(key, [...(found.get(key) ?? []), one]);
  }
  return [...found].map(([key, items]) => {
    const first = items[0], own = colorsOf(first), brand = first.brand?.trim() ?? "", many = items.length > 1;
    const full = many || first.colors?.length === 1 ? cut(first.name, `, ${first.colors?.[0] ?? ""}`) : first.name;
    const name = brand && full.toLowerCase().startsWith(`${brand.toLowerCase()} `) ? full.slice(brand.length + 1).trim() : full;
    const photos = (one: Product) => [one.image, ...(one.images ?? [])].filter(Boolean);
    const mapped = !many && own.length > 0 && own.length === photos(first).length;
    const lines = (first.description ?? "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
    const facts = lines.flatMap((line): [string, string][] => { const hit = FACT.exec(line); return hit ? [[hit[1], hit[2]]] : []; });
    const colors = many || !own.length ? items.map((one) => ({ name: one.colors?.[0] ?? "", id: one.id, hex: paintOf(one.colors?.[0] ?? "", one.id) })) : own.map((color) => ({ name: color, id: first.id, hex: paintOf(color) }));
    const tags = first.tags ?? [], words = findPlain(`${first.name} ${facts.filter(([label]) => /tasma/i.test(label)).map((one) => one[1]).join(" ")}`), left = items.reduce((sum, one) => sum + Math.max(0, one.stock), 0);
    const tagged = STRAPS.map(([label]) => label).filter((label) => tags.some((tag) => findPlain(tag) === findPlain(label)));
    const straps = tagged.length ? tagged : STRAPS.filter(([, test]) => test.test(words)).map(([label]) => label);
    const sign = !left ? "Tugagan" : [ASK_FIRST, FEW].find((one) => tags.some((tag) => findPlain(tag) === findPlain(one))) ?? (left < 3 ? FEW : "");
    return {
      key, slug: slugOfWatch(first.id), brand, name, kind: first.category, items, colors, straps, facts, sign, lead: lines.filter((line) => !FACT.test(line)).join(" "),
      shots: items.flatMap((one) => photos(one).map((src, index) => ({ src, id: one.id, color: isSet(src) ? "" : mapped ? own[index] : many ? one.colors?.[0] ?? "" : "" }))),
      find: findPlain([brand, name, first.category, ...straps, ...colors.map((one) => one.name), ...tags].join(" ")).replace(/[-']/g, ""),
    };
  });
}
const titleOf = (model: Model) => [model.brand, model.name].filter(Boolean).join(" ");
const factOf = (model: Model, label: string) => model.facts.find(([name]) => findPlain(name).replace(/'/g, "") === label)?.[1] ?? "";
const count = <T extends string>(list: T[]) => { const all = new Map<T, number>(); for (const one of list) if (one) all.set(one, (all.get(one) ?? 0) + 1); return all; };

const PATHS = {
  heart: "M12 20 3.5 11.5V6.8L6.8 4h2.7L12 6.6 14.5 4h2.7l3.3 2.8v4.7z", bag: "M4 8h16l-1 12H5zM8.5 8V6.5L10.5 4h3l2 2.5V8", search: "M10.5 4 15 5.9 17 10.5 15 15.1 10.5 17 5.9 15.1 4 10.5 5.9 5.9zM15.2 15.2 20.5 20.5",
  menu: "M3 7h18M3 12h18M3 17h12", close: "m5 5 14 14M19 5 5 19", arrow: "M4 12h15M13 6l6 6-6 6", left: "M20 12H5M11 6l-6 6 6 6", send: "M21 4 3 11l6 2.5L11.5 20 21 4zM9 13.5 21 4",
  insta: "M7 4h10l3 3v10l-3 3H7l-3-3V7zM12 8.5l3.5 3.5-3.5 3.5L8.5 12zM16.7 7.2h.1", home: "M4 11 12 4l8 7v9h-5.5v-5.500h-5V20H4z", watch: "M8.5 6.5 9 3h6l.5 3.500M8.5 17.500 9 21h6l.5-3.500M12 6l6 6-6 6-6-6zM12 9.500V12h2",
  check: "m4 12.500 5 5L20 6.500", zoom: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
} as const;
const Icon = ({ n, s = 22 }: { n: keyof typeof PATHS; s?: number }) => <svg className="i" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="miter" strokeLinecap="square" aria-hidden><path d={PATHS[n]} /></svg>;
const Mark = ({ s }: { s: number }) => <svg className="mark" width={s * 0.73} height={s} viewBox="90 74 130 177" fill="currentColor" aria-hidden><path d="M120 75h67l13 13h-66v30h55l-14 14h-41v75l-14 14zM104 148h11v14H90zM138 148h81l-14 14h-28v88l-13-13v-75h-26z" /></svg>;
const Pic = ({ src, alt = "", eager, className }: { src: string; alt?: string; eager?: boolean; className?: string }) => (src ? <img src={src} alt={alt} className={className} width={480} height={600} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" /> : <span className="noimg" aria-hidden>{alt.slice(0, 1)}</span>);

/** The picture of the card grows into the picture of the page, where the browser can do it. */
function grow(shot: HTMLElement | null | undefined, turn: () => void) {
  if (!shot || !("startViewTransition" in document) || window.matchMedia("(prefers-reduced-motion:reduce)").matches) { flushSync(turn); return; }
  const root = document.documentElement, track = document.querySelector<HTMLElement>(".ft-all .id-track");
  if (track) track.style.viewTransitionName = "none";
  shot.style.viewTransitionName = "shot";
  root.style.viewTransitionName = "none";
  void document.startViewTransition(() => { shot.style.viewTransitionName = ""; if (track) track.style.viewTransitionName = ""; flushSync(turn); }).finished.finally(() => { root.style.viewTransitionName = ""; });
}

export function FortimeSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const works = Boolean(shop && !editing), live = Boolean(shipped && works);
  const texts = site.style.texts ?? {};
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): WatchFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as WatchFacts) : null; } catch { return null; } }, [contact.salon]);
  // The shop itself is reached by Telegram only.
  const facts = useMemo(() => { const all = factsOf(site); return known ? { ...all, tel: "", phone: "", address: "", hours: "" } : all; }, [site, known]);
  const rules = useMemo(() => rulesOf(site.style), [site.style]);
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const models = useMemo(() => modelsOf(goods), [goods]);
  const modelOf = useMemo(() => new Map(models.flatMap((model) => model.items.map((one) => [one.id, model] as const))), [models]);
  const cash = useCallback((sum: number) => money(sum, facts.currency).replace("'", "‘").replace(/ /g, "\u00a0"), [facts.currency]);
  const usd = useCallback((id: string) => (known ? FORTIME_USD[slugOfWatch(id)] ?? 0 : 0), [known]);
  const price = useCallback((one: Product, qty = 1) => { const dollars = usd(one.id), cost = costOf(one); return dollars ? `$${+(dollars * qty).toFixed(2)}` : cost ? cash(cost * qty) : "Narxini so‘rang"; }, [cash, usd]);

  /* views: the address keeps them on the site itself, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const phone = useSyncExternalStore(onPhone, () => window.matchMedia("(max-width:800px)").matches, () => false);
  const [note, setNote] = useState<{ text: string; act?: [string, () => void]; turn: number } | null>(null);
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const view = live ? readView(hash) : inner;
  const place = `${view.at}-${view.key}`;
  const [pick, setPick] = useState<Pick>(NONE);
  const [colour, setColour] = useState("");
  const page = useRef<HTMLDivElement>(null);
  const open = (at: Place, key = "", more?: { pick?: Partial<Pick>; color?: string; from?: Element | null }) => {
    if (editing) return;
    setNote(null);
    const turn = () => {
      if (more?.pick) setPick({ ...NONE, ...more.pick });
      setColour(more?.color ?? "");
      if (!live) { setInner({ at, key }); return; }
      if (`${at}-${key}` === place) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      spots.set(place, window.scrollY);
      spots.delete(`${at}-${key}`);
      window.history.pushState(null, "", at === "home" ? window.location.pathname + window.location.search : `#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    };
    grow(live ? (more?.from as HTMLElement | null | undefined) : null, turn);
  };
  const before = useRef(place);
  useEffect(() => {
    if (before.current === place) return;
    before.current = place;
    if (!live) { const root = page.current; if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start" }); return; }
    const part = view.at === "yetkazish" && view.key ? document.getElementById(view.key) : null;
    if (part) part.scrollIntoView({ block: "start" }); else window.scrollTo({ top: spots.get(place) ?? 0, behavior: "instant" });
  }, [live, place, view.at, view.key]);
  const back = (at: Place) => { if (live && spots.size && window.history.length > 1) window.history.back(); else open(at); };

  /* the head: a large title that has gone up comes back small */
  const head = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState("");
  useEffect(() => {
    if (!live) return;
    const look = () => { const title = page.current?.querySelector("main h1"), bar = head.current; setScrolled(cn(window.scrollY > 10 && "on", title && bar && title.getBoundingClientRect().bottom < bar.getBoundingClientRect().bottom && "title")); };
    const frame = requestAnimationFrame(look);
    window.addEventListener("scroll", look, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", look); };
  }, [live, place]);

  const tell = (text: string, act?: [string, () => void]) => setNote((old) => ({ text, act, turn: (old?.turn ?? 0) + 1 }));
  useEffect(() => { if (!note) return; const wait = window.setTimeout(() => setNote(null), 4500); return () => window.clearTimeout(wait); }, [note]);
  const slug = shop?.slug ?? "";
  const all = heartStore.use()[slug];
  const hearts = useMemo(() => (all ?? []).filter((key) => models.some((one) => one.key === key)), [all, models]);
  const heart = (key: string) => {
    if (!works) return;
    const on = !hearts.includes(key);
    heartStore.write({ ...heartStore.read(), [slug]: on ? [key, ...hearts].slice(0, 200) : hearts.filter((one) => one !== key) });
    if (on) tell("Sevimlilarga qo‘shildi", ["Ko‘rish", () => open("katalog", "", { pick: { loved: true } })]);
  };
  const [menu, setMenu] = useState(false);
  const [sheet, setSheet] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const find = () => { if (view.at !== "katalog") open("katalog", "", { pick: {} }); else window.scrollTo({ top: 0 }); search.current?.focus({ preventScroll: true }); };

  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const chat = (text = "") => (facts.telegram ? `https://t.me/${facts.telegram}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "");
  const card = (model: Model, eager = false) => <Card key={model.key} model={model} price={price} cash={cash} eager={eager} usd={Boolean(usd(model.items[0].id))} loved={hearts.includes(model.key)} heart={() => heart(model.key)} open={(event) => open("soat", model.items[0].id, { from: event.currentTarget.querySelector(".shot") })} />;

  const kinds = useMemo(() => [...new Set(models.map((one) => one.kind).filter(Boolean))], [models]);
  const prayer = kinds.find((kind) => /namoz/i.test(kind)) ?? "";
  const warranty = useMemo(() => Math.max(0, ...models.map((one) => parseInt(factOf(one, "kafolati")) || 0)), [models]);
  const current = view.at === "soat" ? modelOf.get(view.key) : undefined;
  const total = shop?.count ?? 0;
  const root = view.at === "home" || view.at === "katalog" || view.at === "savat";
  const about = known ? "yes" : facts.about;
  const nav: [string, Place, Partial<Pick>?][] = [["Katalog", "katalog", {}], ...(prayer ? [["Namoz soatlari", "katalog", { tur: [prayer] }] as [string, Place, Partial<Pick>]] : []), [known || warranty ? "Yetkazish va kafolat" : "Yetkazish va to‘lov", "yetkazish"], ...(about ? [["Biz haqimizda", "haqida"] as [string, Place]] : []), ["Aloqa", "aloqa"]];
  const heading = current?.name ?? { home: "", katalog: "Soatlar", soat: "", savat: "Savat", yetkazish: known ? "Yetkazish, to‘lov va kafolat" : "Yetkazish va to‘lov", haqida: "Biz haqimizda", aloqa: "Aloqa" }[view.at];
  const links = (inside?: () => void) => nav.map(([label, at, want]) => <button key={label} type="button" aria-current={view.at === at && (at !== "katalog" || !want?.tur) ? "page" : undefined} onClick={() => { inside?.(); open(at, "", want ? { pick: want } : undefined); }}>{label}</button>);
  const name = known ? <><Mark s={38} /><span>{facts.name}</span></> : <>{facts.logo ? <img src={facts.logo} alt="" /> : null}<span>{facts.name}</span></>;
  const write = chat() ? <a className="btn" href={chat()} target="_blank" rel="noopener"><Icon n="send" />Telegramda yozish</a> : facts.tel ? <a className="btn" href={`tel:${facts.tel}`}>{facts.phone}</a> : null;
  const filters = (close?: () => void) => <Filters models={models} pick={pick} set={setPick} fixed={Boolean(known)} cash={cash} close={close} found={close ? sift(models, pick, hearts).length : 0} />;

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : "#1B392D", stock = primary.toUpperCase() === "#1B392D";
  const green = lightOf(primary) > 135 ? `color-mix(in srgb,${primary} 45%,#0c1210)` : primary;
  const paint = stock ? { "--green": "#1b392d", "--deep": "#122820", "--ink": "#14201a", "--mute": "#56655d", "--line": "#d5ddd8", "--mist": "#edf2ee", "--mist2": "#dde6e0", "--tint": "#dfe8e2", "--soft": "#d5e1da", "--soft2": "#b5c7bc" }
    : { "--green": green, "--deep": `color-mix(in srgb,${green} 70%,#000)`, "--ink": `color-mix(in srgb,${green} 18%,#121614)`, "--mute": `color-mix(in srgb,${green} 24%,#5c625f)`, "--line": `color-mix(in srgb,${green} 16%,#fff)`, "--mist": `color-mix(in srgb,${green} 7%,#fff)`, "--mist2": `color-mix(in srgb,${green} 13%,#fff)`, "--tint": `color-mix(in srgb,${green} 12%,#fff)`, "--soft": `color-mix(in srgb,${green} 16%,#fff)`, "--soft2": `color-mix(in srgb,${green} 30%,#fff)` };
  const inside = cn("ft-in", root && "is-root", view.at === "home" && "is-home", current && "is-pdp");

  return (
    <div ref={page} className={cn("ft-all", live && "live")} style={{ ...paint, "--on": "#fff", "--hot": "#c93f14", "--hot-d": "#ab330e" } as CSSProperties}>
      <style>{FORTIME_CSS}</style>
      <div className="ft"><div className={inside}>
        <header className={cn("head", scrolled)} ref={head}><div className="wrap head-in">
          {root ? null : <button type="button" className="act back" aria-label="Orqaga" onClick={() => back(current ? "katalog" : "home")}><Icon n="left" s={24} /></button>}
          <button type="button" className="logo" aria-label={`${facts.name}, bosh sahifa`} onClick={() => open("home")}>{name}</button>
          <span className="head-t" aria-hidden>{heading}</span>
          <nav className="nav" aria-label="Asosiy menyu">{links()}</nav>
          <div className="acts">
            <button type="button" className="act act-find" aria-label="Qidirish" onClick={find}><Icon n="search" /></button>
            <button type="button" className="act act-fav" aria-label="Sevimlilar" onClick={() => open("katalog", "", { pick: { loved: true } })}><Icon n="heart" />{hearts.length ? <span className="n">{hearts.length}</span> : null}</button>
            <button type="button" className="act act-cart" aria-label="Savat" onClick={() => open("savat")}><Icon n="bag" />{total ? <span className="n">{total}</span> : null}</button>
            <button type="button" className="act burger" aria-label="Menyu" aria-expanded={menu} onClick={() => { if (!editing) setMenu(true); }}><Icon n="menu" /></button>
          </div>
        </div></header>
        <main>
          {view.at === "home" ? <Home site={site} known={known} facts={facts} models={models} card={card} price={price} say={say} write={chat()} open={open} prayer={prayer} warranty={warranty} title={texts.k1 ?? (known ? FORTIME_TITLE : facts.title || facts.name)} />
            : view.at === "katalog" ? <Catalogue models={models} pick={pick} set={setPick} card={card} filters={filters()} hearts={hearts} search={search} sheet={() => { if (live) setSheet(true); }} write={chat()} />
            : current ? <Watch key={current.key} model={current} first={view.key} want={colour} known={known} price={price} cash={cash} usd={Boolean(usd(current.items[0].id))} live={live} chat={chat} tel={facts.tel} phone={facts.phone} delivery={facts.delivery} loved={hearts.includes(current.key)} heart={() => heart(current.key)} open={open}
                take={(product, color) => { if (!shop) return; if (product.offline || sizesOf(product).length || product.portions?.length || product.extras?.length) { shop.add(product); return; } if (shop.put(product, color && colorsOf(product).length ? { color } : {})) { navigator.vibrate?.(12); tell(`Savatga qo‘shildi${color ? `: ${color.toLowerCase()}` : ""}`, ["Savatni ochish", () => open("savat")]); } }}
                near={<section className="sec"><div className="sec-head"><h2>Yana ko‘ring</h2>{current.kind ? <button type="button" className="more" onClick={() => open("katalog", "", { pick: { tur: [current.kind] } })}>{/soat/i.test(current.kind) ? current.kind : `${current.kind} soatlar`} <Icon n="arrow" s={20} /></button> : null}</div><div className="grid">{near(models, current).map((one) => card(one))}</div></section>} />
            : view.at === "savat" ? <Basket known={known} facts={facts} rules={rules} price={price} usd={usd} cash={cash} modelOf={modelOf} open={open} chat={chat} works={works} tell={tell} primary={primary} />
            : view.at === "yetkazish" ? <Delivery site={site} known={known} facts={facts} rules={rules} models={models} cash={cash} chat={chat()} />
            : view.at === "haqida" ? <About known={known} facts={facts} models={models} open={open} />
            : view.at === "aloqa" ? <Contacts known={known} facts={facts} rules={rules} live={live} chat={chat()} />
            : <div className="wrap empty"><h1>Bu sahifa topilmadi</h1><p>Havola eskirgan yoki soat sotilgan bo‘lishi mumkin.</p><div className="btns"><button type="button" className="btn hot" onClick={() => open("katalog", "", { pick: {} })}>Soatlarni ko‘rish</button><button type="button" className="btn ghost" onClick={() => open("home")}>Bosh sahifa</button></div></div>}
        </main>
        <footer className="foot">
          <div className="wrap foot-in">
            <div className="foot-brand">{known ? <Mark s={84} /> : facts.logo ? <img src={facts.logo} alt={facts.name} /> : <b>{facts.name}</b>}{known ? <p>{known.slogan}</p> : facts.address ? <p>{facts.address}</p> : null}</div>
            <nav aria-label="Do‘kon"><h2>Do‘kon</h2><button type="button" onClick={() => open("katalog", "", { pick: {} })}>Barcha soatlar</button>{(known ? ["Klassik", "Raqamli", "Namoz vaqti"] : kinds.slice(0, 4)).map((kind) => <button key={kind} type="button" onClick={() => open("katalog", "", { pick: { tur: [kind] } })}>{kind}</button>)}</nav>
            <nav aria-label="Yordam"><h2>Yordam</h2><button type="button" onClick={() => open("yetkazish")}>Yetkazish va to‘lov</button>{known || warranty ? <button type="button" onClick={() => open("yetkazish", "kafolat")}>Kafolat</button> : null}{known ? <button type="button" onClick={() => open("yetkazish", "savollar")}>Savol-javob</button> : null}{about ? <button type="button" onClick={() => open("haqida")}>Biz haqimizda</button> : null}</nav>
            <nav aria-label="Aloqa"><h2>Aloqa</h2>{facts.tel ? <a href={`tel:${facts.tel}`}>{facts.phone}</a> : null}{facts.telegram ? <a href={chat()} target="_blank" rel="noopener">{known ? "Admin" : "Telegram"}: @{facts.telegram}</a> : null}{known ? <a href={`https://t.me/${known.channel}`} target="_blank" rel="noopener">Kanal: @{known.channel}</a> : null}{facts.instagram ? <a href={`https://www.instagram.com/${facts.instagram}/`} target="_blank" rel="noopener">Instagram: {facts.instagram}</a> : null}</nav>
          </div>
          <p className="wrap copy">© {known ? 2026 : ""} {facts.name}. Brend nomlari o‘z egalariga tegishli.</p>
        </footer>
      </div></div>
      {works ? <div className="ft-out"><div className={inside}>
        {menu ? <Sheet className="drawer" label="Menyu" close={() => setMenu(false)}>{<><button type="button" className="act" aria-label="Yopish" onClick={shut}><Icon n="close" /></button><nav aria-label="Mobil menyu">{links(shut)}<button type="button" onClick={() => { shut(); open("katalog", "", { pick: { loved: true } }); }}>Sevimlilar</button></nav>{write}</>}</Sheet> : null}
        {sheet && phone ? <Sheet className="filters on" label="Filtrlar" close={() => setSheet(false)}>{filters(shut)}</Sheet> : null}
        {live && !current ? <Tabs at={view.at === "katalog" ? (pick.loved ? "heart" : "watch") : view.at === "home" ? "home" : ""} cart={view.at === "savat"} hearts={hearts.length} total={total} go={(tab) => { if (tab === "search") find(); else if (tab === "home") open("home"); else if (tab === "bag") open("savat"); else open("katalog", "", { pick: { loved: tab === "heart" } }); }} /> : null}
        <div id="ft-bar" className="ft-slot" />
        {note ? <div className="toast" role="status" key={note.turn}><span>{note.text}</span>{note.act ? <button type="button" style={{ fontWeight: 640, textDecoration: "underline", textUnderlineOffset: 4, whiteSpace: "nowrap" }} onClick={() => { const [, run] = note.act!; setNote(null); run(); }}>{note.act[0]}</button> : null}</div> : null}
      </div></div> : null}
    </div>
  );
}
type Open = (at: Place, key?: string, more?: { pick?: Partial<Pick>; color?: string; from?: Element | null }) => void;
type Facts = ReturnType<typeof factsOf>;
type Price = (one: Product, qty?: number) => string;

function Card({ model, price, cash, usd, loved, heart, open, eager }: { model: Model; price: Price; cash: (sum: number) => string; usd: boolean; loved: boolean; heart: () => void; open: (event: Press<HTMLButtonElement>) => void; eager: boolean }) {
  const first = model.items[0], cost = costOf(first), second = model.shots.find((one) => one.color && one.color !== model.shots[0]?.color)?.src ?? model.shots[1]?.src;
  return (
    <article className="card" data-soat={first.id}>
      <button type="button" className="card-link" onClick={open}>
        <span className="shot"><Pic src={model.shots[0]?.src ?? ""} alt={titleOf(model)} eager={eager} />{second ? <Pic src={second} className="alt" /> : null}</span>
        {model.brand ? <span className="card-brand">{model.brand}</span> : null}
        <span className="card-name">{model.name}</span>
        <span className="card-row"><b>{price(first)}{!usd && cost && cost < first.price ? <> <s>{cash(first.price)}</s></> : null}</b>{model.colors.length > 1 ? <span className="dots" aria-label={`${model.colors.length} xil rang`}>{model.colors.slice(0, 5).map((one) => <i key={one.name} style={{ background: one.hex }} />)}</span> : null}</span>
        {model.sign ? <span className="tag">{model.sign}</span> : null}
      </button>
      <button type="button" className="fav" aria-pressed={loved} aria-label={`${titleOf(model)}: sevimlilarga qo‘shish`} onClick={heart}><Icon n="heart" /></button>
    </article>
  );
}

function Home({ site, known, facts, models, card, price, say, write, open, prayer, warranty, title }: { site: Site; known: WatchFacts | null; facts: Facts; models: Model[]; card: (model: Model) => ReactNode; price: Price; say: (id: string, drawn: string) => ReactNode; write: string; open: Open; prayer: string; warranty: number; title: string }) {
  const go = (model: Model, color = "") => open("soat", model.colors.find((one) => one.name === color)?.id ?? model.items[0].id, { color });
  const pictured = models.filter((one) => one.shots.length);
  const ownHero = facts.image.startsWith("data:") || /^https?:/.test(facts.image) ? facts.image : "";
  const liked = [...pictured].sort((a, b) => Number(b.items.some((one) => one.featured)) - Number(a.items.some((one) => one.featured)));
  const drawn = FORTIME_BARS.flatMap(([slug, image]) => { const model = models.find((one) => one.slug === slug && one.shots.some((shot) => shot.src === image)); return model ? [{ image, model }] : []; });
  // The owner's own watches come before the ready ones on the first screen.
  const mine = liked.filter((one) => !one.slug).slice(0, 3).map((model) => ({ image: model.shots[0].src, model }));
  const bars: { image: string; model?: Model }[] = [...(ownHero ? [{ image: ownHero }] : []), ...mine, ...drawn, ...liked.filter((one) => one.slug).map((model) => ({ image: model.shots[0].src, model }))].filter((one, index, all) => all.findIndex((other) => other.image === one.image) === index).slice(0, 3);
  const fresh = models.filter((one) => one.kind !== prayer || !prayer || models.length < 6).slice(0, 4);
  const praying = models.filter((one) => prayer && one.kind === prayer), prayed = FORTIME_PRAYER.every((image) => praying.some((one) => one.shots.some((shot) => shot.src === image))) ? FORTIME_PRAYER : praying.flatMap((one) => one.shots.slice(0, 1).map((shot) => shot.src)).slice(0, 2);
  const best = known ? models.find((one) => one.slug === "royal-schmied-titan") : pictured.length > 5 ? [...pictured].sort((a, b) => costOf(b.items[0]) - costOf(a.items[0]))[0] : undefined;
  const own = known ? models.find((one) => one.slug === "fortime-571") : pictured.filter((one) => new Set(one.shots.map((shot) => shot.color).filter(Boolean)).size > 3 && one.kind !== prayer && one !== best && !fresh.includes(one))[0];
  const listed = known ? [...models].sort((a, b) => FORTIME_ORDER.indexOf(a.slug) - FORTIME_ORDER.indexOf(b.slug)) : models;
  const brands = [...count(listed.map((one) => one.brand))].sort((a, b) => b[1] - a[1]), byBrand = brands.length > 1;
  const groups = byBrand ? brands : [...count(models.map((one) => one.kind))].sort((a, b) => b[1] - a[1]);
  const rules = rulesOf(site.style), wide = groups.filter((one) => !byBrand || one[1] > 1), rest = byBrand ? groups.filter((one) => one[1] === 1) : [];
  const rows = wide.length ? wide : groups.slice(0, 6), more = wide.length ? rest : groups.slice(6);
  const word = byBrand ? "brend" : "tur";
  const why: [string, string][] = known
    ? [["3 yilgacha kafolat", "Kafolat muddati har bir soatning sahifasida yozilgan."], ["Butun O‘zbekiston", "Toshkentga ham, viloyatlarga ham jo‘natamiz."], [`${known.people} obunachi`, "Yangi soatlar va videolar avval Telegram kanalimizga chiqadi."]]
    : [...(warranty ? [[`${warranty} yilgacha kafolat`, "Kafolat muddati har bir soatning sahifasida yozilgan."] as [string, string]] : []), ...(facts.delivery && rules.delivery ? [["Yetkazib beramiz", "Buyurtmada manzilingizni yozasiz."] as [string, string]] : []), ...(facts.address ? [["Do‘konimiz bor", facts.address] as [string, string]] : []), ...(models.length > 3 ? [[`${models.length} ta model`, "Narxi va ranglari saytda ko‘rinib turadi."] as [string, string]] : [])].slice(0, 3);
  const steps: [string, string][] = known
    ? [["Soat va rangni tanlaysiz", "Savatga qo‘shib, ism va telefoningizni yozasiz."], ["Admin bilan tasdiqlaysiz", "Buyurtmangizni admin ko‘radi va siz bilan bog‘lanadi."], ["Tekshirib, keyin to‘laysiz", "Soat qo‘lingizga tegadi, ko‘rib chiqasiz va shundan so‘ng to‘laysiz."]]
    : [["Soat va rangni tanlaysiz", "Savatga qo‘shib, ism va telefoningizni yozasiz."], ["Biz siz bilan bog‘lanamiz", "Soat borligini va buyurtmani telefonda tasdiqlaymiz."], [facts.delivery && rules.delivery ? "Soat manzilingizga boradi" : "Do‘kondan olib ketasiz", `To‘lov: ${rules.pay.map((one) => PAY[one].toLowerCase()).join(", ")}.`]];
  return (
    <>
      <section className="hero"><div className="wrap hero-in">
        <div className="hero-text"><h1>{say("k1", title)}</h1><p>{say("k2", known ? FORTIME_LEAD : facts.text)}</p>
          <div className="btns"><button type="button" className="btn hot" onClick={() => open("katalog", "", { pick: {} })}>Soatlarni ko‘rish</button>{write ? <a className="btn line" href={write} target="_blank" rel="noopener"><Icon n="send" />Telegramda yozish</a> : facts.tel ? <a className="btn line" href={`tel:${facts.tel}`}>Qo‘ng‘iroq qilish</a> : null}</div></div>
        {bars.length ? <div className="bars" data-n={bars.length}>{bars.map(({ image, model }, index) => (model ? <button key={image} type="button" className={`bar b${index + 1}`} aria-label={`${titleOf(model)}, ${price(model.items[0])}`} onClick={() => go(model, model.shots.find((shot) => shot.src === image)?.color)}><Pic src={image} eager /></button> : <span key={image} className={`bar b${index + 1}`}><Pic src={image} eager /></span>))}</div> : null}
      </div></section>

      {why.length > 1 ? <section className="wrap facts" aria-label={`Nega ${facts.name}`}>{why.map(([head, text], index) => <div key={head}><h2>{say(`w${index + 1}`, head)}</h2><p>{say(`w${index + 1}t`, text)}</p></div>)}</section> : null}

      {fresh.length ? <section className="wrap sec"><div className="sec-head"><h2>{say("k3", "Yangi kelganlar")}</h2>{models.length > 4 ? <button type="button" className="more" onClick={() => open("katalog", "", { pick: {} })}>Barcha soatlar <Icon n="arrow" s={20} /></button> : null}</div><div className="grid">{fresh.map(card)}</div></section>
        : <section className="wrap sec"><div className="empty"><h2>Katalog tayyorlanmoqda</h2><p>Soatlar tez orada shu yerda chiqadi.</p></div></section>}

      {praying.length && prayed.length > 1 ? <section className="namoz"><div className="wrap namoz-in">
        <div className="namoz-pic">{prayed.map((image) => <Pic key={image} src={image} alt="Namoz vaqtini ko‘rsatadigan soat" />)}</div>
        <div><h2>{say("k4", "Namoz vaqti bilagingizda")}</h2><p>{say("k5", `${praying[0].brand || "Bu soatlar"} telefonsiz ham eslatadi: keyingi namoz qachon, qibla qayerda, bugun hijriy taqvimda qaysi kun.`)}</p>
          <ul className="ticks">{["Namoz vaqtlari, turli shaharlar uchun", "Azon eslatmasi", "Qibla yo‘nalishi", "Hijriy taqvim va Ramazon funksiyalari"].map((one) => <li key={one}><Icon n="check" s={20} />{one}</li>)}</ul>
          <p className="big-price">{price(praying[0].items[0])}</p><button type="button" className="btn" onClick={() => open("katalog", "", { pick: { tur: [prayer] } })}>{praying[0].brand ? `${praying[0].brand} modellari` : "Modellarni ko‘rish"}</button></div>
      </div></section> : null}

      {own ? <section className="own"><div className="wrap sec-head"><div><h2>{say("k6", known ? "Fortime 571, o‘z soatimiz" : `${titleOf(own)}: ${own.colors.length} xil rang`)}</h2><p>{known ? `Budilnik, sekundomer, LED chiroq va 1 yil kafolat. ${price(own.items[0])}` : [own.lead, price(own.items[0])].filter(Boolean).join(" ")}</p></div><button type="button" className="btn" onClick={() => go(own)}>Rangini tanlash</button></div>
        <div className="own-row">{own.colors.slice(0, 4).map((one) => <button key={one.name} type="button" onClick={() => go(own, one.name)}><Pic src={own.shots.find((shot) => shot.color === one.name)?.src ?? own.shots[0].src} alt={`${titleOf(own)}, ${one.name.toLowerCase()}`} /><span>{one.name}</span></button>)}</div></section> : null}

      {groups.length > 1 ? <section className="wrap sec"><h2>{byBrand ? "Brendlar" : "Qanday soat qidiryapsiz?"}</h2>
        <ul className="brands">{rows.map(([label, size]) => <li key={label}><button type="button" onClick={() => open("katalog", "", { pick: word === "brend" ? { brend: [label] } : { tur: [label] } })}><span className="brand-name">{label}</span><span className="brand-n">{size} model</span><span className="brand-pics" aria-hidden>{listed.filter((one) => (byBrand ? one.brand : one.kind) === label && one.shots.length).slice(0, 3).map((one) => <Pic key={one.key} src={one.shots[0].src} />)}</span></button></li>)}</ul>
        {more.length ? <p className="brands-more">Yana: {more.map(([label]) => <button key={label} type="button" onClick={() => open("katalog", "", { pick: word === "brend" ? { brend: [label] } : { tur: [label] } })}>{label}</button>)}</p> : null}</section> : null}

      {best ? <section className="titan"><div className="wrap titan-in"><div><h2>{say("k7", known ? "Titan korpus, ochiq mexanizm" : titleOf(best))}</h2><p>{say("k8", known ? "Royal Schmied: Germaniya brendi, Shveysariya mexanikasi, safir oyna. Maxsus keysda, 3 yil kafolat bilan keladi." : best.lead)}</p><p className="big-price">{price(best.items[0])}</p><button type="button" className="btn hot" onClick={() => go(best)}>Batafsil ko‘rish</button></div><Pic src={best.slug === "royal-schmied-titan" ? FORTIME_CASE : best.shots[0].src} alt={titleOf(best)} /></div></section> : null}

      <section className="wrap sec"><h2>Qanday buyurtma beriladi</h2><ol className="steps">{steps.map(([head, text], index) => <li key={head}><h3>{say(`s${index + 1}`, head)}</h3><p>{say(`s${index + 1}t`, text)}</p></li>)}</ol></section>

      {known ? <section className="wrap proof"><div><h2>Mijozlar nima deydi?</h2><p>Haqiqiy xaridorlar yuborgan rasm, video va xabarlarni alohida kanalda yig‘ib boramiz. Buyurtmadan oldin bir ko‘ring.</p></div><a className="btn" href={`https://t.me/${known.reviews}`} target="_blank" rel="noopener"><Icon n="send" />@{known.reviews}</a></section>
        : write || facts.tel ? <section className="wrap proof"><div><h2>Savolingiz bormi?</h2><p>{write ? "Yoqqan soatning rasmini yuboring, borligini aytamiz." : "Qo‘ng‘iroq qiling, soat borligini aytamiz."}</p></div>{write ? <a className="btn" href={write} target="_blank" rel="noopener"><Icon n="send" />Telegramda yozish</a> : <a className="btn" href={`tel:${facts.tel}`}>{facts.phone}</a>}</section> : null}
    </>
  );
}

/** Price steps: the shop's own on its page, thirds of the owner's prices elsewhere. */
function stepsOf(models: Model[], fixed: boolean, cash: (sum: number) => string): [string, string][] {
  const costs = models.map((one) => costOf(one.items[0])).filter(Boolean).sort((a, b) => a - b);
  if (!fixed && new Set(costs).size < 4) return [];
  const round = (sum: number) => { const step = 10 ** Math.max(0, String(Math.round(sum)).length - 2) * 5; return Math.max(step, Math.round(sum / step) * step); };
  const [low, high] = fixed ? [300000, 450000] : [round(costs[Math.floor(costs.length / 3)]), round(costs[Math.floor((costs.length * 2) / 3)])];
  if (low >= high) return [];
  return fixed ? [["0-300000", "300 minggacha"], ["300000-450000", "300–450 ming"], ["450000-99999999999", "450 mingdan yuqori"]] : [[`0-${low}`, `${cash(low)}gacha`], [`${low}-${high}`, `${cash(low).replace(/\u00a0so‘m$/, "")} – ${cash(high)}`], [`${high}-99999999999`, `${cash(high)}dan yuqori`]];
}
function sift(models: Model[], pick: Pick, hearts: string[]) {
  const words = findPlain(pick.text).replace(/[-']/g, "").split(/\s+/).filter(Boolean), ranges = pick.narx.map((one) => one.split("-").map(Number));
  const list = models.filter((one) => { const cost = costOf(one.items[0]); return (!pick.tur.length || pick.tur.includes(one.kind)) && (!pick.brend.length || pick.brend.includes(one.brand)) && (!pick.tasma.length || pick.tasma.some((strap) => one.straps.includes(strap))) && (!ranges.length || (cost > 0 && ranges.some(([from, to]) => cost >= from && cost < to))) && (!pick.loved || hearts.includes(one.key)) && words.every((word) => one.find.includes(word)); });
  if (pick.sort !== "yangi") list.sort((a, b) => (pick.sort === "arzon" ? (costOf(a.items[0]) || Infinity) - (costOf(b.items[0]) || Infinity) : costOf(b.items[0]) - costOf(a.items[0])));
  return list;
}
/** Only one window is open at a time. */
const shut = () => document.querySelector<HTMLDialogElement>(".ft-all dialog[open]")?.close();
const chosen = (pick: Pick) => pick.tur.length + pick.narx.length + pick.brend.length + pick.tasma.length + Number(pick.loved);

function Filters({ models, pick, set, fixed, cash, close, found }: { models: Model[]; pick: Pick; set: (pick: Pick) => void; fixed: boolean; cash: (sum: number) => string; close?: () => void; found: number }) {
  const group = (key: "tur" | "narx" | "brend" | "tasma", label: string, list: [string, string, number?][]) => (list.length > 1 ? <fieldset><legend>{label}</legend>{list.map(([value, text, size]) => <label key={value} className="chk"><input type="checkbox" checked={pick[key].includes(value)} onChange={() => set({ ...pick, [key]: pick[key].includes(value) ? pick[key].filter((one) => one !== value) : [...pick[key], value] })} /><span>{text}</span>{size === undefined ? null : <small>{size}</small>}</label>)}</fieldset> : null);
  const rows = (list: string[], sorted = false): [string, string, number][] => { const all = [...count(list)]; if (sorted) all.sort((a, b) => a[0].localeCompare(b[0])); return all.map(([value, size]) => [value, value, size]); };
  const inside = (
    <>
      <label className="chk fav-only"><input type="checkbox" checked={pick.loved} onChange={() => set({ ...pick, loved: !pick.loved })} /><span>Faqat sevimlilarim</span></label>
      {group("tur", "Turi", rows(models.map((one) => one.kind)))}
      {group("narx", "Narx", stepsOf(models, fixed, cash))}
      {group("brend", "Brend", rows(models.map((one) => one.brand), true))}
      {group("tasma", "Tasma", STRAPS.map(([label]) => label).flatMap((label): [string, string, number][] => { const size = models.filter((one) => one.straps.includes(label)).length; return size ? [[label, label, size]] : []; }))}
      <button type="button" className="btn small ghost" onClick={() => set({ ...NONE, sort: pick.sort })}>Filtrlarni tozalash</button>
    </>
  );
  return close ? <>{inside}<div className="show"><button type="button" className="btn small" onClick={() => { close(); window.scrollTo(0, 0); }}>{found ? `${found} ta soatni ko‘rish` : "Natija yo‘q"}</button></div></> : <form className="filters" aria-label="Filtrlar" onSubmit={(event) => event.preventDefault()}>{inside}</form>;
}
function Catalogue({ models, pick, set, card, filters, hearts, search, sheet, write }: { models: Model[]; pick: Pick; set: (pick: Pick) => void; card: (model: Model, eager?: boolean) => ReactNode; filters: ReactNode; hearts: string[]; search: React.RefObject<HTMLInputElement | null>; sheet: () => void; write: string }) {
  const list = sift(models, pick, hearts), kinds = [...new Set(models.map((one) => one.kind).filter(Boolean))], size = chosen(pick);
  return (
    <div className="wrap cat">
      <div className="cat-top"><h1>Soatlar</h1><label className="search"><Icon n="search" /><span className="vh">Qidirish</span><input ref={search} type="search" enterKeyHint="search" placeholder="Masalan: Casio, yashil, charm" autoComplete="off" value={pick.text} onChange={(event) => set({ ...pick, text: event.target.value })} /></label></div>
      {kinds.length > 1 ? <div className="chips" role="group" aria-label="Turi bo‘yicha tez tanlash"><button type="button" aria-pressed={!pick.tur.length} onClick={() => set({ ...pick, tur: [] })}>Hammasi</button>{kinds.map((kind) => <button key={kind} type="button" aria-pressed={pick.tur.includes(kind)} onClick={() => set({ ...pick, tur: [kind] })}>{kind}</button>)}</div> : null}
      <div className="cat-bar"><button type="button" className="btn small ghost id-open-filters" onClick={sheet}>Filtrlar<span>{size ? ` (${size})` : ""}</span></button><p className="id-count" aria-live="polite">{list.length} ta soat</p>
        <label className="sort">Tartib<select value={pick.sort} aria-label="Tartib" onChange={(event) => set({ ...pick, sort: event.target.value as Pick["sort"] })}><option value="yangi">Avval yangilari</option><option value="arzon">Avval arzoni</option><option value="qimmat">Avval qimmati</option></select></label></div>
      <div className="cat-body">{filters}<div>
        {list.length ? <div className="grid three">{list.map((one, index) => card(one, index < 3))}</div>
          : <div className="empty"><h2>{pick.loved && !hearts.length ? "Sevimlilar bo‘sh" : "Bunday soat topilmadi"}</h2><p>{pick.loved && !hearts.length ? "Yoqqan soatdagi yurakchani bosing, shu yerda saqlanadi." : write ? "Filtrlarni kamaytirib ko‘ring yoki kerakli modelni bizga yozing." : "Filtrlarni kamaytirib ko‘ring."}</p><div className="btns"><button type="button" className="btn" onClick={() => set(NONE)}>Filtrlarni tozalash</button>{write ? <a className="btn ghost" href={write} target="_blank" rel="noopener">Telegramda yozish</a> : null}</div></div>}
      </div></div>
    </div>
  );
}

const near = (models: Model[], model: Model) => models.filter((one) => one !== model).map((one, index) => ({ one, points: Number(one.kind === model.kind) * 2 + Number(Boolean(one.brand) && one.brand === model.brand) + Number(one.straps.some((strap) => model.straps.includes(strap))) * 0.5 - index / 1e4 })).sort((a, b) => b.points - a.points).slice(0, 4).map(({ one }) => one);

function Watch({ model, first, want, known, price, cash, usd, live, chat, tel, phone, delivery, loved, heart, open, take, near: others }: { model: Model; first: string; want: string; known: WatchFacts | null; price: Price; cash: (sum: number) => string; usd: boolean; live: boolean; chat: (text?: string) => string; tel: string; phone: string; delivery: boolean; loved: boolean; heart: () => void; open: Open; take: (product: Product, color: string) => void; near: ReactNode }) {
  const begin = model.colors.find((one) => one.id === first && (!want || one.name === want)) ?? model.colors[0];
  const [color, setColor] = useState(begin.name);
  const chosenColor = model.colors.find((one) => one.name === color) ?? model.colors[0], product = model.items.find((one) => one.id === chosenColor.id) ?? model.items[0];
  const [at, setAt] = useState(() => Math.max(0, model.shots.findIndex((shot) => shot.color && shot.color === begin.name)));
  const [big, setBig] = useState(false);
  const track = useRef<HTMLDivElement>(null), thumbs = useRef<HTMLDivElement>(null), aim = useRef<number | null>(null), start = useRef(at);
  const { shots } = model;
  const go = (next: number, smooth = true) => { const row = track.current; aim.current = next; setAt(next); row?.scrollTo({ left: next * row.clientWidth, behavior: smooth && !window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "smooth" : "instant" }); };
  const choose = (next: number, smooth = true) => { go(next, smooth); if (shots[next].color) setColor(shots[next].color); };
  useEffect(() => { const row = track.current; if (!row) return; const place = () => row.scrollTo({ left: start.current * row.clientWidth, behavior: "instant" }); place(); window.addEventListener("resize", place); return () => window.removeEventListener("resize", place); }, []);
  useEffect(() => { start.current = at; const box = thumbs.current, one = box?.children[at] as HTMLElement | undefined; if (box && one) box.scrollTo({ top: one.offsetTop - box.offsetTop - 80, left: one.offsetLeft - box.offsetLeft - 80 }); }, [at]);
  const scroll = () => {
    const row = track.current; if (!row) return;
    if (aim.current !== null) { if (Math.abs(row.scrollLeft - aim.current * row.clientWidth) < 4) aim.current = null; return; }
    const next = Math.min(shots.length - 1, Math.round(row.scrollLeft / row.clientWidth));
    if (next !== at) { setAt(next); if (shots[next].color) setColor(shots[next].color); }
  };
  const free = () => { aim.current = null; };
  const full = titleOf(model), cost = costOf(product), warranty = factOf(model, "kafolati"), pack = factOf(model, "toplamda"), here = inStock(product);
  const ask = chat(`Assalomu alaykum! ${full} (${[color, price(product).replace(/\u00a0/g, " ")].filter(Boolean).join(", ")}) bormi?`);
  const post = known && FORTIME_POST[model.slug];
  const sum = <>{price(product)}{!usd && cost && cost < product.price ? <> <s>{cash(product.price)}</s></> : null}</>;
  const label = !here ? "Tugagan" : product.offline ? "Qo‘ng‘iroq qilish" : "Savatga qo‘shish";
  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Yo‘l"><button type="button" onClick={() => open("home")}>Bosh sahifa</button><button type="button" onClick={() => open("katalog", "", { pick: {} })}>Soatlar</button>{model.brand ? <button type="button" onClick={() => open("katalog", "", { pick: { brend: [model.brand] } })}>{model.brand}</button> : null}</nav>
        <article className="pdp">
          <div className="gal">
            <div className="gal-main">
              <div className="track id-track" ref={track} tabIndex={0} role="group" aria-label={`${full} rasmlari`} onScroll={scroll} onPointerDown={free} onWheel={free} onTouchStart={free} onKeyDown={(event) => { const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (!step) return; event.preventDefault(); choose(Math.max(0, Math.min(shots.length - 1, at + step))); }}>{shots.length ? shots.map((shot, index) => <figure key={shot.src + index}><Pic src={shot.src} alt={`${full}${shot.color ? `, ${shot.color.toLowerCase()}` : ""}`} eager={index === at} /></figure>) : <figure><Pic src="" alt={full} /></figure>}</div>
              {shots.length ? <button type="button" className="act zoom" aria-label="Rasmni kattalashtirish" onClick={() => setBig(true)}><Icon n="zoom" /></button> : null}
              {shots.length > 1 ? <p className="gal-n" aria-hidden>{at + 1}/{shots.length}</p> : null}
            </div>
            {shots.length > 1 ? <div className="thumbs" ref={thumbs}>{shots.map((shot, index) => <button key={shot.src + index} type="button" aria-label={`${index + 1}-rasm${shot.color ? `, ${shot.color.toLowerCase()}` : ""}`} aria-current={index === at ? "true" : undefined} onClick={() => choose(index)}><Pic src={shot.src} /></button>)}</div> : null}
          </div>
          <div className="buy">
            {model.brand ? <button type="button" className="buy-brand" onClick={() => open("katalog", "", { pick: { brend: [model.brand] } })}>{model.brand}</button> : null}
            <h1>{model.name}</h1>
            <p className="price">{sum}{model.sign ? <span className="tag">{model.sign}</span> : null}</p>
            {model.lead ? <p className="lead">{model.lead}</p> : null}
            {model.colors.some((one) => one.name) ? <fieldset className="colors"><legend>Rang: <b>{color}</b></legend>{model.colors.map((one) => <label key={one.name} title={one.name}><input type="radio" name="rang" value={one.name} checked={one.name === color} onChange={() => { setColor(one.name); const index = shots.findIndex((shot) => shot.color === one.name); if (index >= 0) go(index); }} /><i style={{ background: one.hex }} /><span className="vh">{one.name}</span></label>)}</fieldset> : null}
            <div className="buy-btns">
              <button type="button" className="btn hot wide" data-add="" disabled={!here} onClick={() => take(product, color)}><Icon n="bag" />{label}</button>
              {ask ? <a className="btn ghost wide" href={ask} target="_blank" rel="noopener"><Icon n="send" />Telegramda so‘rash</a> : tel ? <a className="btn ghost wide" href={`tel:${tel}`}>{phone}</a> : <button type="button" className="btn ghost wide" onClick={() => open("aloqa")}>Bog‘lanish</button>}
              <button type="button" className="fav big" aria-pressed={loved} aria-label="Sevimlilarga qo‘shish" onClick={heart}><Icon n="heart" /></button>
            </div>
            {known || delivery || warranty ? <ul className="ticks">
              {known ? <li><Icon n="check" s={20} /><span><b>Oldin tekshirasiz.</b> Soatni ko‘rib, ishonch hosil qilgach to‘laysiz.</span></li> : null}
              {known ? <li><Icon n="check" s={20} /><span><b>O‘zbekiston bo‘ylab yetkazamiz.</b> Narxi va muddatini admin aytadi.</span></li> : delivery ? <li><Icon n="check" s={20} /><span><b>Yetkazib beramiz.</b> Manzilni buyurtmada yozasiz.</span></li> : null}
              {warranty ? <li><Icon n="check" s={20} /><span><b>{warranty} kafolat</b> beriladi.</span></li> : null}
            </ul> : null}
          </div>
          <section className="specs"><h2>Xususiyatlari</h2><dl>{[...(model.kind ? [["Turi", model.kind]] : []), ...model.facts, ...(model.colors.some((one) => one.name) ? [["Ranglari", model.colors.map((one) => one.name).join("; ")]] : [])].map(([head, text]) => <div key={head}><dt>{head}</dt><dd>{text}</dd></div>)}</dl></section>
          <section className="live"><h2>{post ? "Jonli ko‘rinishi" : "Savolingiz bormi?"}</h2>
            {post ? <><p>Shu soat haqidagi postni kanalimizda ochib, boshqa rasm va videolarini ham ko‘rishingiz mumkin.</p><a className="more" href={`https://t.me/${known.channel}/${post}`} target="_blank" rel="noopener">Telegramdagi postni ochish <Icon n="arrow" s={20} /></a></>
              : ask ? <><p>Shu soat bo‘yicha Telegramda yozing.</p><a className="more" href={ask} target="_blank" rel="noopener">Telegramda so‘rash <Icon n="arrow" s={20} /></a></> : tel ? <p><a className="more" href={`tel:${tel}`}>{phone}</a></p> : null}
            <details><summary>Tasma uzunligi mos kelmasa-chi?</summary><p>{known ? "Adminga" : "Bizga"} bilak o‘lchamingizni yozing, tasmani moslash bo‘yicha maslahat {known ? "beradi" : "beramiz"}.</p></details>
            <details><summary>Sovg‘aga olsam, qutisi bormi?</summary><p>{pack ? `Ha. To‘plamda: ${pack.toLowerCase()}.` : `Quti modelga qarab farq qiladi. Buyurtma izohida “sovg‘aga” deb yozing, ${known ? "admin aniqlab beradi" : "aniqlab beramiz"}.`}</p></details>
          </section>
        </article>
        {others}
      </div>
      {live ? <Bar><Buy><div><b>{price(product)}</b><span>{color || model.name}</span></div><button type="button" className="btn hot" data-add="" disabled={!here} onClick={() => take(product, color)}>{label}</button></Buy></Bar> : null}
      {big && shots[at] ? <Bar><Sheet className="light" label="Kattalashtirilgan rasm" close={() => setBig(false)} plain>{<><button type="button" className="act" aria-label="Yopish" onClick={shut}><Icon n="close" /></button><img src={shots[at].src} alt={full} /></>}</Sheet></Bar> : null}
    </>
  );
}

function Basket({ known, facts, rules, price, usd, cash, modelOf, open, chat, works, tell, primary }: { known: WatchFacts | null; facts: Facts; rules: ReturnType<typeof rulesOf>; price: Price; usd: (id: string) => number; cash: (sum: number) => string; modelOf: Map<string, Model>; open: Open; chat: (text?: string) => string; works: boolean; tell: (text: string) => void; primary: string }) {
  const shop = useShop(), lines = shop?.lines ?? [];
  const [form, setForm] = useState({ ism: "", tel: "", hudud: "", manzil: "", izoh: "" });
  const [wrong, setWrong] = useState<Partial<Record<keyof typeof form | "kod", string>>>({});
  const [fail, setFail] = useState("");
  const [busy, setBusy] = useState(false);
  const [self, setSelf] = useState(!rules.delivery);
  const [pay, setPay] = useState<PaymentMethod | "hozir">(rules.pay[0] ?? "naqd");
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState<Promo | null>(null);
  const [done, setDone] = useState<{ number: string; local: boolean; text: string; pay?: CardPay | null } | null>(null);
  const box = useRef<HTMLFormElement>(null), ready = useRef<HTMLElement>(null);
  useEffect(() => { if (done) { ready.current?.focus({ preventScroll: true }); ready.current?.scrollIntoView({ block: "start" }); } }, [done]);
  const pickup = !rules.delivery || (rules.pickup && self);
  const regions = rules.zones.length ? rules.zones : REGIONS, zone = rules.zones.length && !pickup ? form.hudud : "";
  const goods = shop?.total ?? 0, bill = billOf(rules, goods, pickup, promo, zone);
  const dollars = lines.reduce((sum, one) => sum + usd(one.product.id) * one.qty, 0), sums = lines.reduce((sum, one) => sum + (usd(one.product.id) ? 0 : one.price * one.qty), 0);
  /** The shop's own page counts dollars and so'm apart, as it does itself. */
  const total = dollars ? [sums ? cash(sums) : "", `$${+dollars.toFixed(2)}`].filter(Boolean).join(" + ") : cash(goods);
  const asked = lines.some((one) => !one.price);
  const now = Boolean(shop?.card) && goods > 0 && !asked;
  const ways = [...rules.pay.filter((one) => !(now && one === "karta")), ...(now ? ["hozir" as const] : [])], way = ways.includes(pay) ? pay : ways[0] ?? "naqd";
  const nameOf = (product: Product) => { const model = modelOf.get(product.id); return model ? titleOf(model) : product.name; };
  const rows = lines.map(({ key, product, qty, meta }) => ({ key, product, qty, name: nameOf(product), color: [/Rang: /.test(meta) ? "" : product.colors?.length === 1 ? product.colors[0] : "", meta.replace("Rang: ", "")].filter(Boolean).join(", ") }));
  const set = (key: keyof typeof form, value: string) => { setForm((old) => ({ ...old, [key]: value })); setWrong((old) => ({ ...old, [key]: "" })); setFail(""); };
  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!shop || busy) return;
    const bad = { ...(form.ism.trim().length < 2 ? { ism: "Ismingizni yozing" } : {}), ...(cleanPhone(form.tel) ? {} : { tel: "Raqamni to‘liq yozing, masalan +998 90 123 45 67" }), ...(pickup || form.hudud ? {} : { hudud: "Hududni tanlang" }) };
    setWrong(bad);
    const first = Object.keys(bad)[0];
    if (first) { (box.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    if (!pickup && goods < rules.min) { setFail(`Yetkazish ${cash(rules.min)} dan boshlanadi. Yana ${cash(rules.min - goods)}lik soat qo‘shing.`); return; }
    const address = pickup ? "" : rules.zones.length ? form.manzil : [form.hudud, form.manzil.trim()].filter(Boolean).join(", ");
    const text = ["Assalomu alaykum! Saytdan buyurtma:", "", ...rows.map((one, index) => `${index + 1}. ${[one.name, one.color].filter(Boolean).join(", ")}, ${one.qty} dona: ${price(one.product, one.qty)}`), `Jami: ${dollars ? total : cash(bill.total)}`, "", `Ism: ${form.ism.trim()}`, `Telefon: ${form.tel}`, ...(pickup ? ["Olib ketaman"] : [`Hudud: ${[form.hudud, form.manzil.trim()].filter(Boolean).join(", ")}`]), ...(form.izoh.trim() ? [`Izoh: ${form.izoh.trim()}`] : [])].join("\n").replace(/\u00a0/g, " ");
    setBusy(true);
    const result = await shop.send({ customer: form.ism, phone: form.tel, address, note: form.izoh, pickup, zone, payment: way === "hozir" ? "karta" : way, card: way === "hozir", promo });
    setBusy(false);
    if (result.ok) setDone({ ...result, text }); else setFail(result.text);
  };
  const apply = async () => { if (!shop) return; const answer = await shop.check(code, form.tel); if ("problem" in answer) { setPromo(null); setWrong((old) => ({ ...old, kod: answer.problem })); } else { setPromo(answer.promo); setWrong((old) => ({ ...old, kod: "" })); } };
  const copy = async () => { if (!done) return; try { await navigator.clipboard.writeText(done.text); tell("Buyurtma matni nusxalandi"); } catch { tell("Matnni belgilab, o‘zingiz nusxa oling"); } };
  const field = (key: keyof typeof form, label: ReactNode, input: ReactNode) => <div className="f"><label htmlFor={`ft-${key}`}>{label}</label>{input}{wrong[key] ? <p className="err" role="alert">{wrong[key]}</p> : null}</div>;
  const given = (key: keyof typeof form) => ({ id: `ft-${key}`, name: key, "aria-invalid": Boolean(wrong[key]), value: form[key] });
  if (done) return (
    <div className="wrap cart-page"><h1>Savat</h1><div className="cart"><section className="done" ref={ready} tabIndex={-1}>
      {done.pay ? <PayByCard first={done.pay} number={done.number} word="Buyurtma" main={{ background: primary, color: "#fff" }} close={() => setDone({ ...done, pay: undefined })} /> : <>
        <h2>Buyurtmangiz №{done.number}</h2>
        <p>{done.pay === null ? "Karta orqali to‘lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. " : ""}{known ? "Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi." : done.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin mijozlar buyurtmasi panelingizga tushadi." : `Buyurtma do‘konga yetib bordi. Tez orada ${form.tel} raqamiga qo‘ng‘iroq qilamiz.`}</p>
        <textarea rows={Math.min(16, done.text.split("\n").length + 1)} readOnly aria-label="Buyurtma matni" value={done.text} />
        <div className="btns">{chat() ? <a className="btn hot" href={chat(done.text)} target="_blank" rel="noopener"><Icon n="send" />Telegramda ham yuborish</a> : null}<button type="button" className="btn ghost" onClick={() => void copy()}>Nusxa olish</button></div>
        <div className="btns"><button type="button" className="link" onClick={() => open("katalog", "", { pick: {} })}>Soatlarga qaytish</button></div></>}
    </section></div></div>
  );
  return (
    <div className="wrap cart-page"><h1>Savat</h1>
      {lines.length ? <div className="cart">
        <div><ul className="lines">{rows.map(({ key, product, qty, name, color }) => { const image = modelOf.get(product.id)?.shots.find((shot) => shot.id === product.id && (!color || !shot.color || shot.color === color))?.src ?? product.image, turn = () => open("soat", product.id, { color }); return <li key={key}><button type="button" tabIndex={-1} aria-hidden onClick={turn}><Pic src={image} alt={name} /></button><div><button type="button" className="t" onClick={turn}>{name}</button>{color ? <p className="c">{color}</p> : null}<div className="qty"><button type="button" aria-label={`${name}: kamaytirish`} onClick={() => shop?.change(key, -1)}>−</button><output>{qty}</output><button type="button" aria-label={`${name}: ko‘paytirish`} onClick={() => shop?.change(key, 1)}>+</button><button type="button" className="link" aria-label={`${name}: savatdan o‘chirish`} onClick={() => shop?.change(key, -qty)}>O‘chirish</button></div></div><p className="p">{price(product, qty)}</p></li>; })}</ul>
          {!dollars && bill.extra.length ? <div className="bill">{bill.extra.map((one) => <div key={one.name}><span>{one.name}</span><span>{one.price ? cash(one.price) : one.meta}</span></div>)}</div> : null}
          <p className="sum">Jami: <b>{dollars ? total : cash(bill.total)}</b></p>
          <p className="note">{known ? "Yetkazish narxi bunga kirmaydi, uni admin manzilingizga qarab aytadi." : asked ? "Narxi yozilmagan soatlar bunga kirmaydi, ularni telefonda aytamiz." : pickup || bill.ride ? "" : rateNote(rules, zone)}</p></div>
        <form className="order" ref={box} onSubmit={(event) => void send(event)} noValidate>
          <h2>Buyurtma berish</h2>
          {rules.delivery && rules.pickup ? <div className="pay" role="group" aria-label="Olish usuli">{([[false, "Yetkazib berish"], [true, "Olib ketish"]] as const).map(([value, label]) => <label key={label}><input type="radio" name="usul" checked={pickup === value} onChange={() => setSelf(value)} />{label}</label>)}</div> : null}
          {field("ism", "Ismingiz", <input {...given("ism")} autoComplete="name" maxLength={60} onChange={(event) => set("ism", event.target.value)} />)}
          {field("tel", "Telefon raqamingiz", <input {...given("tel")} autoComplete="tel" {...phoneField(form.tel, (next) => set("tel", next))} placeholder="+998 90 123 45 67" />)}
          {pickup ? facts.address ? <p className="note">Olib ketish manzili: {facts.address}</p> : null : <>
            {field("hudud", "Hudud", <select {...given("hudud")} autoComplete="address-level1" onChange={(event) => set("hudud", event.target.value)}><option value="">Tanlang</option>{regions.map((one) => <option key={one}>{one}</option>)}</select>)}
            {field("manzil", <>Tuman va manzil <small>(ixtiyoriy)</small></>, <input {...given("manzil")} autoComplete="street-address" maxLength={140} onChange={(event) => set("manzil", event.target.value)} />)}</>}
          {field("izoh", <>Izoh <small>(ixtiyoriy)</small></>, <textarea {...given("izoh")} rows={2} maxLength={300} placeholder="Masalan: sovg‘aga olyapman" onChange={(event) => set("izoh", event.target.value)} />)}
          {!known && ways.length > 1 ? <div className="f"><b>To‘lov</b><div className="pay" role="group" aria-label="To‘lov usuli">{ways.map((one) => <label key={one}><input type="radio" name="tolov" checked={way === one} onChange={() => setPay(one)} />{one === "hozir" ? "Hozir karta orqali" : PAY[one]}</label>)}</div></div> : null}
          {shop?.promos ? <div className="f"><label htmlFor="ft-kod">Promokod <small>(bo‘lsa)</small></label><div className="promo"><input id="ft-kod" value={code} autoComplete="off" onChange={(event) => setCode(event.target.value)} /><button type="button" className="btn small" onClick={() => void apply()}>Qo‘llash</button></div>{wrong.kod ? <p className="err" role="alert">{wrong.kod}</p> : promo ? <p className="note">{promo.code} ishladi</p> : null}</div> : null}
          {fail ? <p className="err" role="alert">{fail}</p> : null}
          <button type="submit" className="btn hot wide" disabled={busy || !works}><Icon n="send" />{busy ? "Yuborilmoqda" : "Buyurtma berish"}</button>
          <p className="note">Ism, telefon va manzilingiz faqat do‘konga ko‘rinadi.</p>
        </form>
      </div> : <div className="empty"><h2>Savat hozircha bo‘sh</h2><p>Yoqqan soatni oching, rangini tanlang va savatga qo‘shing.</p><button type="button" className="btn hot" onClick={() => open("katalog", "", { pick: {} })}>Soatlarni ko‘rish</button></div>}
    </div>
  );
}
const rateNote = (rules: ReturnType<typeof rulesOf>, zone: string) => { const one = rules.rates?.find((rate) => rate.on && rate.name === zone) ?? rules; return one.price ? "" : one.free ? "" : "Yetkazish narxini telefonda aytamiz."; };

const FAQ: [string, string][] = [
  ["To‘lovni qachon qilaman?", "Soatni ko‘rib, tekshirib, ishonch hosil qilganingizdan keyin."],
  ["Yetkazish qancha turadi va necha kun?", "Bu manzilingizga bog‘liq. Buyurtmangizni ko‘rgach, admin narxi va muddatini aniq aytadi."],
  ["Saytdagi soat aniq bormi?", "Soatlar tez sotiladi, shuning uchun admin har bir buyurtmada borligini tasdiqlaydi. “Borligini so‘rang” belgisi turgan modellarni oldindan so‘rab oling."],
  ["Soat suvga chidamlimi?", "Modelga qarab farq qiladi. Masalan, Casio A168 faqat sachrashlarga chidaydi, B650WB esa 50 metrgacha mo‘ljallangan. Aniq ma’lumot har bir soatning sahifasida yozilgan."],
  ["Sovg‘aga olsam bo‘ladimi?", "Albatta. Izohga “sovg‘aga” deb yozing, admin quti va hujjatlarini aniqlab beradi."],
];
/** Warranties are gathered from the goods: a brand stands alone when all its watches have the same one. */
function warranties(models: Model[]): [string, string][] {
  const of = (one: Model) => factOf(one, "kafolati"), groups = new Map<string, Set<string>>();
  for (const one of models) if (of(one)) { const same = one.brand && models.filter((other) => other.brand === one.brand).every((other) => of(other) === of(one)); groups.set(of(one), (groups.get(of(one)) ?? new Set()).add(same ? one.brand : titleOf(one))); }
  return [...groups].sort(([a], [b]) => parseInt(b) - parseInt(a)).map(([years, names]) => [years, [...names].join("; ")]);
}
function Delivery({ site, known, facts, rules, models, cash, chat }: { site: Site; known: WatchFacts | null; facts: Facts; rules: ReturnType<typeof rulesOf>; models: Model[]; cash: (sum: number) => string; chat: string }) {
  const years = warranties(models), faq = site.sections.find((section) => section.type === "faq" && !section.hidden)?.data.items;
  const asked = useMemo((): [string, string][] => { if (known) return FAQ; try { return (JSON.parse(String(faq ?? "[]")) as { q: string; a: string }[]).filter((one) => one.q && one.a).map((one) => [one.q, one.a]); } catch { return []; } }, [known, faq]);
  const rates = (rules.rates ?? []).filter((one) => one.on);
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>{known ? "Yetkazish, to‘lov va kafolat" : years.length ? "Yetkazish, to‘lov va kafolat" : "Yetkazish va to‘lov"}</h1><p>{known ? "Qisqasi: O‘zbekiston bo‘ylab yetkazamiz, oldin tekshirasiz, keyin to‘laysiz." : "Buyurtmani saytning o‘zida berasiz, biz telefon qilib tasdiqlaymiz."}</p></div></div>
      <div className="wrap rows">
        <section id="yetkazish"><h2>{rules.delivery ? "Yetkazish" : "Olib ketish"}</h2><div>{known ? <p>Toshkentga ham, viloyatlarga ham jo‘natamiz. Buyurtma berayotganda hududingizni tanlang, admin yetkazish narxi va muddatini aytadi.</p> : <>
          {rules.delivery ? <p>{rates.length ? "Yetkazish narxi hududga qarab:" : rules.price ? `Yetkazish narxi ${cash(rules.price)}.` : "Buyurtma berayotganda hududingizni tanlang, yetkazish narxi va muddatini telefonda aytamiz."}{!rates.length && rules.free ? ` ${cash(rules.free)} dan yuqori buyurtma bepul yetkaziladi.` : ""}{rules.min ? ` Eng kam buyurtma ${cash(rules.min)}.` : ""}</p> : null}
          {rates.length ? <dl className="warr">{rates.map((one) => <div key={one.name} style={{ gridTemplateColumns: "minmax(0,1fr) auto" }}><dt>{one.name}</dt><dd>{one.price ? cash(one.price) : "Bepul"}</dd></div>)}</dl> : null}
          {rules.pickup || !rules.delivery ? <p>{facts.address ? `Do‘kondan o‘zingiz olib ketishingiz mumkin: ${facts.address}.` : "Do‘kondan o‘zingiz olib ketishingiz mumkin."}</p> : null}</>}</div></section>
        <section id="tolov"><h2>To‘lov</h2><div>{known ? <><p>Qoidamiz oddiy: oldin tekshiring, ishonch hosil qilib to‘lov qiling. To‘lov usulini admin bilan kelishasiz.</p><p>Saytda karta raqami so‘ralmaydi. Kimdir Fortime nomidan karta kodini so‘rasa, bermang va bizga xabar qiling.</p></> : <p>To‘lov turlari: {rules.pay.map((one) => PAY[one].toLowerCase()).join(", ")}.</p>}</div></section>
        {years.length ? <section id="kafolat"><h2>Kafolat</h2><div><dl className="warr">{years.map(([head, text]) => <div key={head}><dt>{head}</dt><dd>{text}</dd></div>)}</dl><p>Ro‘yxatda yo‘q modellarning kafolatini {known ? "admindan" : "bizdan"} so‘rang.</p>{known ? <p>Muammo chiqsa, soatning rasmi yoki videosini @{facts.telegram} ga yuboring.</p> : null}</div></section> : null}
        {asked.length ? <section id="savollar"><h2>Savol-javob</h2><div>{asked.map(([head, text]) => <details key={head}><summary>{head}</summary><p>{text}</p></details>)}</div></section> : null}
      </div>
      {chat || facts.tel ? <section className="wrap proof"><div><h2>Savolingiz qoldimi?</h2><p>{known ? "Adminga yozing, o‘zi javob beradi." : "Yozing yoki qo‘ng‘iroq qiling."}</p></div>{chat ? <a className="btn" href={chat} target="_blank" rel="noopener"><Icon n="send" />@{facts.telegram}</a> : <a className="btn" href={`tel:${facts.tel}`}>{facts.phone}</a>}</section> : null}
    </>
  );
}
function About({ known, facts, models, open }: { known: WatchFacts | null; facts: Facts; models: Model[]; open: Open }) {
  const pictures = known ? FORTIME_ABOUT : models.flatMap((one) => one.shots.slice(0, 1).map((shot) => shot.src)).slice(0, 2);
  const look = <button type="button" className="btn hot" onClick={() => open("katalog", "", { pick: {} })}>Soatlarni ko‘rish</button>;
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>{known ? "Vaqtni qadrlaydiganlar uchun do‘kon" : facts.name}</h1><p>{known ? `Yangi soatlarni Telegram kanalimizda ${known.people} kishi kuzatib boradi.` : facts.address || "Biz haqimizda"}</p></div></div>
      <div className="wrap about">
        <div className="about-pics">{pictures.map((image) => <Pic key={image} src={image} alt="Do‘kondagi soat" />)}</div>
        <div className="prose">{known ? <>
          <h2>Rasmdagi soat, qo‘lingizdagi soat</h2><p>Saytdagi rasmlar kanalimizdan olingan. Ko‘pchiligi qo‘lda yoki bilakda, oddiy yorug‘likda suratga olingan, shuning uchun soat o‘lchamini chamalash oson.</p>
          <h2>Nega “oldin tekshiring” deymiz</h2><p>Onlayn soat olishda eng katta xavotir bitta: kelgani rasmdagidek bo‘ladimi? Shuning uchun avval ko‘rasiz, keyin to‘laysiz. Xaridorlarimizning rasm va xabarlari @{known.reviews} kanalida ochiq turadi.</p>
          <h2>Har cho‘ntakka mos</h2><p>Katalogda hozir {models.length} ta model bor: o‘zimizning Fortime 571 dan tortib titan korpusli Royal Schmiedgacha. Topolmagan soatingiz bo‘lsa, yozing, qidirib ko‘ramiz.</p>
          <div className="btns">{look}<a className="btn ghost" href={`https://t.me/${known.reviews}`} target="_blank" rel="noopener">Mijozlar fikri</a></div></>
          : <><h2>Biz haqimizda</h2><p style={{ whiteSpace: "pre-line" }}>{facts.about}</p><div className="btns">{look}</div></>}</div>
      </div>
    </>
  );
}
function Contacts({ known, facts, rules, live, chat }: { known: WatchFacts | null; facts: Facts; rules: ReturnType<typeof rulesOf>; live: boolean; chat: string }) {
  // The hour is known only in the visitor's browser.
  const [now, setNow] = useState<boolean | null>(null);
  useEffect(() => { if (!live) return; const frame = requestAnimationFrame(() => setNow(openAt(rules.hours) ?? openNow(facts.hours) ?? null)); return () => cancelAnimationFrame(frame); }, [live, rules.hours, facts.hours]);
  const rows: [string, string, string, string, keyof typeof PATHS][] = known ? [
    ["Buyurtma va savollar", `@${facts.telegram}`, chat, "Admin bilan Telegramda to‘g‘ridan-to‘g‘ri yozishasiz.", "send"],
    ["Yangi soatlar", `@${known.channel}`, `https://t.me/${known.channel}`, "Yangi modellar, videolar va chegirmalar shu kanalda chiqadi.", "send"],
    ["Mijozlar fikri", `@${known.reviews}`, `https://t.me/${known.reviews}`, "Xaridorlar yuborgan rasm, video va xabarlar.", "send"],
    ["Ayollar soatlari", `@${known.women}`, `https://www.instagram.com/${known.women}/`, "Ayollar uchun alohida Instagram sahifamiz.", "insta"],
  ] : [
    ...(facts.tel ? [["Telefon", facts.phone, `tel:${facts.tel}`, [facts.hours, now === null ? "" : now ? "hozir ochiq" : "hozir yopiq"].filter(Boolean).join(", "), "arrow"] as [string, string, string, string, "arrow"]] : []),
    ...(chat ? [["Telegram", `@${facts.telegram}`, chat, "Soat rasmini yuborsangiz ham bo‘ladi.", "send"] as [string, string, string, string, "send"]] : []),
    ...(facts.instagram ? [["Instagram", `@${facts.instagram}`, `https://www.instagram.com/${facts.instagram}/`, "", "insta"] as [string, string, string, string, "insta"]] : []),
    ...(facts.address ? [["Manzil", facts.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}`, "Yo‘lni ko‘rsatish", "arrow"] as [string, string, string, string, "arrow"]] : []),
  ];
  return (
    <>
      <div className="page-head"><div className="wrap"><h1>Aloqa</h1><p>{known ? "Eng tez yo‘li Telegram. Soat rasmini yuborsangiz ham bo‘ladi, borligini aytamiz." : rows.length ? "Qaysi yo‘l qulay bo‘lsa, shundan yozing yoki qo‘ng‘iroq qiling." : "Aloqa ma’lumotlari tez orada qo‘shiladi."}</p></div></div>
      <div className="wrap"><ul className="contacts">{rows.map(([label, text, href, small, icon]) => <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}><span>{label}</span><b>{text}</b><small>{small}</small><Icon n={icon} s={28} /></a></li>)}</ul></div>
    </>
  );
}

/** What lies over the window stands outside the measured page. */
function Bar({ children }: { children: ReactNode }) {
  const slot = useSyncExternalStore(() => () => undefined, () => document.getElementById("ft-bar"), () => null);
  return slot ? createPortal(children, slot) : null;
}
/** A window from below on a phone, pulled down to close; `plain` has no handle. */
function Sheet({ className, label, close, plain, children }: { className: string; label: string; close: () => void; plain?: boolean; children: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const pull = useRef<[y: number, time: number] | null>(null);
  useEffect(() => { const node = box.current; if (node && !node.open) node.showModal(); }, []);
  const gone = (event: React.PointerEvent) => (pull.current ? Math.max(0, event.clientY - pull.current[0]) : 0);
  const drop = (event: React.PointerEvent) => {
    const node = box.current; if (!pull.current || !node) return;
    const way = gone(event), fast = way / Math.max(1, event.timeStamp - pull.current[1]) > 0.5;
    pull.current = null; node.style.transition = ""; 
    if (way > 90 || (way > 24 && fast)) shut(); else node.style.translate = "";
  };
  return (
    <dialog ref={box} className={className} aria-label={label} onClose={close} onClick={(event) => { if (event.target === event.currentTarget) shut(); }}>
      {plain ? null : <div className="grab" onPointerDown={(event) => { pull.current = [event.clientY, event.timeStamp]; event.currentTarget.setPointerCapture(event.pointerId); if (box.current) box.current.style.transition = "none"; }} onPointerMove={(event) => { if (pull.current && box.current) box.current.style.translate = `0 ${gone(event)}px`; }} onPointerUp={drop} onPointerCancel={drop} />}
      {children}
    </dialog>
  );
}
/** The edge of the glass bends the light where the browser can do that (Chromium); elsewhere the glass is only blurred. */
function useLens(name: string) {
  const bar = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState<{ src: string; w: number; h: number }[]>([]);
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    if (!brands?.some((one) => one.brand === "Chromium") || window.matchMedia("(prefers-reduced-transparency:reduce)").matches) return;
    const draw = () => setLens([...(bar.current?.querySelectorAll<HTMLElement>(".glass") ?? [])].flatMap((node) => {
      const w = node.offsetWidth, h = node.offsetHeight, canvas = document.createElement("canvas"), x = canvas.getContext("2d");
      if (!w || !h || !x) return [];
      canvas.width = w; canvas.height = h;
      const r = h / 2, edge = Math.min(18, r), data = x.createImageData(w, h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const cx = Math.max(r, Math.min(w - r, i + 0.5)), dx = i + 0.5 - cx, dy = j + 0.5 - r, far = Math.hypot(dx, dy) || 1, k = Math.max(0, Math.min(1, 1 - (r - far) / edge)) ** 2, p = (j * w + i) * 4;
        data.data[p] = 128 - (dx / far) * k * 127; data.data[p + 1] = 128 - (dy / far) * k * 127; data.data[p + 3] = 255;
      }
      x.putImageData(data, 0, 0);
      return [{ src: canvas.toDataURL(), w, h }];
    }));
    const frame = requestAnimationFrame(draw); let wait = 0;
    const again = () => { window.clearTimeout(wait); wait = window.setTimeout(draw, 200); };
    window.addEventListener("resize", again);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(wait); window.removeEventListener("resize", again); };
  }, []);
  const glass = (index: number) => ({ className: cn("glass", lens[index] && "lens"), style: (lens[index] ? { "--lens": `url(#ft-${name}${index})` } : undefined) as CSSProperties | undefined });
  const filters = lens.length ? <svg width={0} height={0} aria-hidden style={{ position: "absolute" }}>{lens.map((one, index) => <filter key={index} id={`ft-${name}${index}`} x={0} y={0} width={one.w} height={one.h} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feImage href={one.src} x={0} y={0} width={one.w} height={one.h} preserveAspectRatio="none" result="m" /><feDisplacementMap in="SourceGraphic" in2="m" scale={34} xChannelSelector="R" yChannelSelector="G" /></filter>)}</svg> : null;
  return [bar, glass, filters] as const;
}
/** The menu of a phone. */
function Tabs({ at, cart, hearts, total, go }: { at: string; cart: boolean; hearts: number; total: number; go: (tab: "home" | "watch" | "search" | "heart" | "bag") => void }) {
  const [bar, glass, filters] = useLens("menyu");
  const tab = (id: "home" | "watch" | "search" | "heart", icon: "home" | "watch" | "search" | "heart", label: string, extra?: ReactNode) => <button type="button" data-tab={id} aria-current={at === id ? "page" : undefined} onClick={() => go(id)}><i className="pill" /><Icon n={icon} s={25} /><span>{label}</span>{extra}</button>;
  return (
    <>
      {filters}
      <nav className="tabs" aria-label="Ilova menyusi"><div ref={bar} style={{ display: "contents" }}>
        <div {...glass(0)} className={cn("tabs-c", glass(0).className)}>{tab("home", "home", "Asosiy")}{tab("watch", "watch", "Katalog")}{tab("search", "search", "Qidiruv")}{tab("heart", "heart", "Sevimli", hearts ? <b className="n">{hearts}</b> : null)}</div>
        <button type="button" {...glass(1)} className={cn("tab-cart", glass(1).className)} aria-label="Savat" aria-current={cart ? "page" : undefined} onClick={() => go("bag")}><Icon n="bag" s={26} />{total ? <b className="n">{total}</b> : null}</button>
      </div></nav>
    </>
  );
}
/** The price and the button that stay under the thumb on the page of a watch. */
function Buy({ children }: { children: ReactNode }) {
  const [bar, glass, filters] = useLens("narx"), look = glass(0);
  return <div ref={bar} style={{ display: "contents" }}>{filters}<div className={cn("sticky", look.className)} style={look.style}>{children}</div></div>;
}
