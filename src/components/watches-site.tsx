"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode, type RefObject } from "react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { canRefract, Dock } from "./watches-dock";
import { billOf, PAY, rulesOf } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import type { PaymentMethod, Product, Promo, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import { colorsOf, sizesOf } from "@/lib/goods";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { findPlain } from "@/lib/scents";
import { FILM, nameIn, WATCHES_LEAD, WATCHES_TITLE, wordIn, type Lang, type WatchShop } from "@/lib/watches";
import { WATCHES_CSS } from "@/lib/watches-css";

/**
 * The "Watches UZB" design: the watch shop in Chilonzor as it is, in Uzbek and Russian, with the owner's name, contacts and goods.
 * What only that shop can say (its address, instalments, its channel) stands on the template's own page; an owner's site says what his panel says.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Place = "home" | "katalog" | "soat" | "savat" | "aloqa";
type View = { at: Place; key: string };
type Facts = ReturnType<typeof factsOf>;
type Kit = {
  L: (uz: string, ru: string) => string; lang: Lang; known: WatchShop | null; facts: Facts; rules: ReturnType<typeof rulesOf>; goods: Product[]; cats: string[]; live: boolean; works: boolean;
  open: (at: Place, key?: string) => void; sum: (value: number) => string; price: (one: Product) => string; chat: (text?: string) => string; hearts: string[]; heart: (id: string) => void; tell: (text: string, act?: [string, () => void]) => void;
  say: (id: string, uz: string, ru: string) => ReactNode; media: (typeof FILM)["own"]; map: string; address: string; parts: string; primary: string;
};
const KitCtx = createContext<Kit | null>(null);
const useKit = () => useContext(KitCtx)!;

const heartStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});
const langStore = deviceStore<Record<string, Lang>>("saytstudio-til-v1", {});
const formStore = deviceStore<Record<string, { ism?: string; tel?: string; manzil?: string }>>("saytstudio-soat-forma-v1", {});
const SAVED = "saqlangan";
const PLACES = /^#(katalog|soat|savat|aloqa)(?:-(.+))?$/;
const readView = (hash: string): View => {
  const [, at, key = ""] = PLACES.exec(hash) ?? [];
  let plain = key;
  try { plain = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return at ? { at: at as Place, key: plain } : { at: "home", key: "" };
};
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const never = () => () => {};
const spots = new Map<string, number>();
const REGIONS: [string, string][] = [["Toshkent shahri", "г. Ташкент"], ["Toshkent viloyati", "Ташкентская область"], ["Andijon", "Андижан"], ["Buxoro", "Бухара"], ["Farg‘ona", "Фергана"], ["Jizzax", "Джизак"], ["Namangan", "Наманган"], ["Navoiy", "Навои"], ["Qashqadaryo", "Кашкадарья"], ["Qoraqalpog‘iston", "Каракалпакстан"], ["Samarqand", "Самарканд"], ["Sirdaryo", "Сырдарья"], ["Surxondaryo", "Сурхандарья"], ["Xorazm", "Хорезм"]];
const PAY_RU: Partial<Record<PaymentMethod, string>> = { naqd: "Наличные", karta: "Карта" };

const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const oldOf = (product: Product) => { const cost = costOf(product); return cost && cost < product.price ? product.price : 0; };
const picsOf = (product: Product) => [product.image, ...(product.images ?? [])].filter(Boolean);
/** "Oynasi: Safir" on a line of its own is a fact of the table, the rest is the text. */
const FACT = /^([^:.]{2,30}):\s+(.+)$/;
const storyOf = (product: Product) => {
  const lines = (product.description ?? "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
  return { text: lines.filter((line) => !FACT.test(line)), facts: lines.flatMap((line): [string, string][] => { const hit = FACT.exec(line); return hit ? [[hit[1], hit[2]]] : []; }) };
};
/** One spelling for searching: "касио", "Casio" and "kasio" are the same word. */
const LATIN: Record<string, string> = Object.fromEntries("а a,б b,в v,г g,д d,е e,ё e,ж j,з z,и i,й i,к k,л l,м m,н n,о o,п p,р r,с s,т t,у u,ф f,х h,ц s,ч ch,ш sh,щ sh,ъ ,ы i,ь ,э e,ю yu,я ya,ў o,қ q,ғ g,ҳ h".split(",").map((pair) => pair.split(" ")));
const findKey = (text: string) => findPlain(text).replace(/['‘’-]/g, "").replace(/[а-яёўқғҳ]/g, (letter) => LATIN[letter] ?? letter).replace(/c(?!h)/g, "k").replace(/x/g, "h");
const spaced = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
const tied = (phone: string) => phone.replace(/^(\+998) (\d\d) (\d{3}) (\d\d) (\d\d)$/, "$1\u00a0$2 $3\u00a0$4\u00a0$5");

const S = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden>{children}</svg>;
const ICON = {
  heart: <S><path d="M12 19.6S4.2 15 4.2 9.3A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.8 2.2C19.8 15 12 19.6 12 19.6Z" /></S>, bag: <S><path d="M5.5 8.5h13l1 11.5h-15zM8.7 8.5a3.3 3.3 0 0 1 6.6 0" /></S>,
  home: <S><circle cx="12" cy="12" r="6.4" /><path d="M12 8.6V12l2.2 1.5M9 5.8 9.5 3h5l.5 2.8M9 18.2l.5 2.8h5l.5-2.8" /></S>, grid: <S><rect x="4" y="4" width="7" height="9" rx="2" /><rect x="13" y="4" width="7" height="5" rx="2" /><rect x="4" y="15" width="7" height="5" rx="2" /><rect x="13" y="11" width="7" height="9" rx="2" /></S>,
  pin: <S><path d="M12 20.4s6.6-5.6 6.6-10.6a6.6 6.6 0 0 0-13.2 0c0 5 6.6 10.6 6.6 10.6Z" /><circle cx="12" cy="9.8" r="2.3" /></S>, search: <S><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></S>, back: <S><path d="m14.5 5-7 7 7 7" /></S>,
};
const Mark = () => <svg viewBox="0 0 64 40" aria-hidden><path d="M2 9h11M7 9l9 24L24 13l7 20 4-10M19 9h9" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M36 6.6a15 15 0 1 1-1.5 25.6A18 18 0 1 0 36 6.6Z" fill="currentColor" /><path d="M45 12v9l6 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const Pic = ({ src, alt = "", eager }: { src: string; alt?: string; eager?: boolean }) => (src ? <img src={src} alt={alt} width={960} height={1200} loading={eager ? undefined : "lazy"} decoding="async" /> : <span className="noimg" aria-hidden>{alt.slice(0, 1)}</span>);
const Out = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => <a href={href} className={className} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>;

type Prompt = Event & { prompt: () => Promise<unknown> };
const offered: { now: Prompt | null } = { now: null };
if (typeof window !== "undefined") window.addEventListener("beforeinstallprompt", (event) => { offered.now = event as Prompt; });

export function WatchesSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText), works = Boolean(shop && !editing), live = Boolean(shipped && works);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): WatchShop | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as WatchShop) : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]), rules = useMemo(() => rulesOf(site.style), [site.style]);
  const goods = useMemo(() => site.products.filter((one) => one.active && !one.draft), [site.products]);
  const cats = useMemo(() => [...new Set(goods.map((one) => one.category).filter(Boolean))], [goods]);
  const texts = site.style.texts ?? {}, slug = shop?.slug ?? "";

  const picked = langStore.use()[slug], lang: Lang = editing ? "uz" : picked === "ru" ? "ru" : "uz";
  const L = useCallback((uz: string, ru: string) => (lang === "ru" ? ru : uz), [lang]);
  const sum = useCallback((value: number) => (facts.currency === "usd" ? `$${spaced(value)}` : `${spaced(value)}\u00a0${L("so‘m", "сум")}`), [L, facts.currency]);
  const price = useCallback((one: Product) => (costOf(one) ? sum(costOf(one)) : L("Narxini so‘rang", "Цену уточняйте")), [L, sum]);

  /* views: the address keeps them on the site itself, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const view = live ? readView(hash) : inner, place = `${view.at}-${view.key}`;
  const [note, setNote] = useState<{ text: string; act?: [string, () => void]; on: boolean; turn: number } | null>(null);
  const root = useRef<HTMLDivElement>(null), top = useRef<HTMLElement>(null), search = useRef<HTMLInputElement>(null);
  const open = (at: Place, key = "") => {
    if (editing) return;
    setNote((old) => (old ? { ...old, on: false } : old));
    if (!live) { setInner({ at, key }); return; }
    if (`${at}-${key}` === place) { window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" }); return; }
    spots.set(place, window.scrollY);
    spots.delete(`${at}-${key}`);
    window.history.pushState(null, "", at === "home" ? window.location.pathname + window.location.search : `#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };
  const before = useRef<View>(view);
  useEffect(() => {
    const old = before.current;
    if (old.at === view.at && old.key === view.key) return;
    before.current = { at: view.at, key: view.key };
    if (!live) { const box = root.current; if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" }); return; }
    if (old.at !== "katalog" || view.at !== "katalog") window.scrollTo({ top: spots.get(`${view.at}-${view.key}`) ?? 0, behavior: "instant" });
  }, [live, view.at, view.key]);

  /* the head and the menu take the light or the dark look of what is under them */
  useEffect(() => {
    let busy = 0;
    const look = () => {
      busy = 0;
      const box = root.current, bar = top.current;
      if (!box || !bar) return;
      const parts = [...box.querySelectorAll<HTMLElement>("[data-tone]")];
      const toneAt = (y: number) => { let tone = "light"; for (const part of parts) { const at = part.getBoundingClientRect(); if (at.top <= y && at.bottom > y) tone = part.dataset.tone ?? tone; } return tone === "dark"; };
      const head = bar.getBoundingClientRect().top;
      bar.classList.toggle("on-dark", toneAt(head + 34));
      bar.classList.toggle("stuck", head - box.getBoundingClientRect().top > 40);
      const low = toneAt(window.innerHeight - 48);
      box.querySelectorAll(".dock,.buybar").forEach((one) => one.classList.toggle("on-dark", low));
    };
    const turn = () => { if (!busy) busy = requestAnimationFrame(look); };
    turn();
    document.addEventListener("scroll", turn, { passive: true, capture: true });
    window.addEventListener("resize", turn);
    const grown = new ResizeObserver(turn);
    if (root.current) grown.observe(root.current);
    return () => { cancelAnimationFrame(busy); document.removeEventListener("scroll", turn, { capture: true }); window.removeEventListener("resize", turn); grown.disconnect(); };
  }, [place]);

  const refracts = useSyncExternalStore(never, canRefract, () => false);
  const tell = (text: string, act?: [string, () => void]) => setNote((old) => ({ text, act, on: true, turn: (old?.turn ?? 0) + 1 }));
  const turn = note?.turn;
  useEffect(() => { if (!turn) return; const wait = window.setTimeout(() => setNote((old) => (old ? { ...old, on: false } : old)), 3200); return () => window.clearTimeout(wait); }, [turn]);
  const all = heartStore.use()[slug];
  const hearts = useMemo(() => (all ?? []).filter((id) => goods.some((one) => one.id === id)), [all, goods]);
  const heart = (id: string) => { if (works) heartStore.write({ ...heartStore.read(), [slug]: hearts.includes(id) ? hearts.filter((one) => one !== id) : [id, ...hearts].slice(0, 200) }); };

  const say = (id: string, uz: string, ru: string): ReactNode => {
    const own = texts[id], text = own ?? L(uz, ru);
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const chat = (text = "") => (facts.telegram ? `https://t.me/${facts.telegram}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "");
  // Instalments are counted where the shop offers them: its own page, or an owner who wrote "nasiya" on his site.
  const parts = useMemo(() => { if (known) return "Alif Nasiya, Uzum Nasiya"; const told = `${JSON.stringify(site.style.texts ?? {})} ${facts.about} ${facts.text}`; if (!/nasiya/i.test(told)) return ""; return [/alif/i.test(told) ? "Alif Nasiya" : "", /uzum\s*nasiya/i.test(told) ? "Uzum Nasiya" : ""].filter(Boolean).join(", ") || "Nasiya"; }, [known, site.style.texts, facts.about, facts.text]);
  const address = known ? L(facts.address, "Чиланзар, 19-й квартал, 24") : facts.address, where = known?.map ?? facts.address;
  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : "#4A2413";
  const kit: Kit = { L, lang, known, facts, rules, goods, cats, live, works, open, sum, price, chat, hearts, heart, tell, say, media: known ? FILM.shop : FILM.own, map: where ? `https://yandex.uz/maps/?text=${encodeURIComponent(where)}` : "", address, parts, primary };

  const count = shop?.count ?? 0, current = view.at === "soat" ? goods.find((one) => one.id === view.key) : undefined;
  const find = () => { open("katalog"); requestAnimationFrame(() => search.current?.focus({ preventScroll: true })); };
  const tint = [1, 3, 5].map((at) => parseInt(primary.slice(at, at + 2), 16)), bright = (tint[0] * 0.299 + tint[1] * 0.587 + tint[2] * 0.114) / 255;
  const deep = bright > 0.32 ? `color-mix(in srgb,${primary} ${Math.round(Math.max(26, 100 - (bright - 0.32) * 130))}%,#0b0908)` : primary;
  const paint = primary.toUpperCase() === "#4A2413" ? { "--tab": "#8a1c23" } : { "--tab": deep, "--cognac": deep, "--ink": `color-mix(in srgb,${deep} 22%,#121110)`, "--night": `color-mix(in srgb,${deep} 26%,#0d0b0a)`, "--brass": `color-mix(in srgb,${primary} 26%,#f0d7a4)` };
  const link = (label: string, at: Place, key: string) => <button key={`${at}${key}`} type="button" aria-current={(view.at === at && view.key === key) || (current && at === "katalog" && key === current.category) ? "page" : undefined} onClick={() => open(at, key)}>{label}</button>;
  const shown = cats.length > 1 || known ? cats.slice(0, 3) : [];

  return (
    <KitCtx.Provider value={kit}>
      <div ref={root} className={cn("wz-all", live && "live")} data-at={current ? "soat" : view.at} data-refract={refracts || undefined} lang={lang} style={paint as CSSProperties}>
        <style>{WATCHES_CSS}</style>
        <div className="wz"><div className="wz-in">
          <div className="top-w"><header className="top" ref={top}>
            <button type="button" className={cn("logo", !known && "own")} aria-label={facts.name} onClick={() => open("home")}>{known ? <><Mark /><span>WATCHES UZB</span></> : facts.logo ? <img src={facts.logo} alt="" /> : <span>{facts.name}</span>}</button>
            <nav className="links" aria-label={L("Menyu", "Меню")}>{link(L("Katalog", "Каталог"), "katalog", "")}{shown.map((cat) => link(wordIn(lang, cat), "katalog", cat))}{link(L("Aloqa", "Контакты"), "aloqa", "")}</nav>
            <div className="tools-r">
              <div className="lang" role="group" aria-label="Til / Язык">{(["uz", "ru"] as const).map((one) => <button key={one} type="button" aria-pressed={lang === one} onClick={() => { if (!editing) langStore.write({ ...langStore.read(), [slug]: one }); }}>{one.toUpperCase()}</button>)}</div>
              <button type="button" className="ic wide" aria-label={L("Saqlangan soatlar", "Избранное")} onClick={() => open("katalog", SAVED)}>{ICON.heart}</button>
              <button type="button" className="ic wide" aria-label={L("Savat", "Корзина")} onClick={() => open("savat")}>{ICON.bag}{count ? <b className="badge">{count}</b> : null}</button>
            </div>
          </header></div>
          <main>
            <div className="view" key={view.at === "katalog" ? "katalog" : place}>
              {view.at === "home" ? <Home title={texts.k1 ?? (known ? "" : facts.title || facts.name)} /> : view.at === "katalog" ? <Catalogue cat={view.key} box={search} /> : view.at === "soat" ? <Watch key={view.key} one={current} /> : view.at === "savat" ? <Basket /> : <Contacts />}
            </div>
          </main>
          <footer className="foot" data-tone="dark"><p className="big" style={known || facts.name.length < 12 ? undefined : { fontSize: `clamp(30px,${Math.max(3.4, 108 / facts.name.length)}cqw,150px)` }}>{known ? "WATCHES UZB" : facts.name}</p><div>
            {address ? <p>{known ? L("Toshkent, Chilonzor 19-mavze, 24", "Ташкент, Чиланзар, 19-й квартал, 24") : address}</p> : null}
            {facts.tel ? <p><a href={`tel:${facts.tel}`}>{tied(facts.phone)}</a>{known ? <> <a href={`tel:${known.phone2}`}>{tied(showPhone(known.phone2))}</a></> : null}</p> : null}
            {facts.telegram || facts.instagram ? <p>{known || facts.telegram ? <Out href={known?.channel ?? chat()}>Telegram</Out> : null} {facts.instagram ? <Out href={`https://www.instagram.com/${facts.instagram}`}>Instagram</Out> : null}</p> : null}
          </div></footer>
        </div></div>
        {works ? <div className="wz-out"><div className="wz-in">
          {live ? <Dock at={view.at === "soat" ? "katalog" : view.at} count={count} find={L("Qidirish", "Поиск")} labels={{ home: L("Asosiy", "Главная"), katalog: L("Katalog", "Каталог"), savat: L("Savat", "Корзина"), aloqa: L("Aloqa", "Контакты") }} icons={{ home: ICON.home, katalog: ICON.grid, savat: ICON.bag, aloqa: ICON.pin, search: ICON.search }} pick={(tab) => open(tab)} search={find} /> : null}
          {live && current ? <div className="buybar"><div className="glass bb"><button type="button" className="bb-back" aria-label={L("Orqaga", "Назад")} onClick={() => { if (spots.size && window.history.length > 1) window.history.back(); else open("katalog", current.category); }}>{ICON.back}</button><span><b>{price(current)}</b><em>{nameIn(lang, current.name)}</em></span><Add one={current} short /></div></div> : null}
          <div className={cn("toast", note?.on && "on")} role="status">{note ? <><span>{note.text}</span>{note.act ? <button type="button" onClick={() => { const [, run] = note.act!; setNote({ ...note, on: false }); run(); }}>{note.act[0]}</button> : null}</> : null}</div>
        </div></div> : null}
      </div>
    </KitCtx.Provider>
  );
}

function Heart({ one }: { one: Product }) {
  const { L, hearts, heart } = useKit();
  return <button type="button" className="heart" aria-pressed={hearts.includes(one.id)} aria-label={L("Saqlash", "В избранное")} onClick={() => heart(one.id)}>{ICON.heart}</button>;
}
const Tag = ({ one }: { one: Product }) => { const { L } = useKit(); return one.stock > 0 ? null : <span className="tag">{L("Hozir yo‘q", "Нет в наличии")}</span>; };
const Price = ({ one }: { one: Product }) => { const { price } = useKit(), old = oldOf(one); return <>{price(one)}{old ? <> <s>{spaced(old)}</s></> : null}</>; };
function Card({ one }: { one: Product }) {
  const { lang, open } = useKit(), name = nameIn(lang, one.name);
  return <article className="card" data-soat={one.id}><div className="pic"><Pic src={one.image} alt={name} /><Tag one={one} /><Heart one={one} /></div><h3><button type="button" onClick={() => open("soat", one.id)}>{name}</button></h3><p className="pr"><Price one={one} /></p></article>;
}
/** The colour chosen on the page, by product; the bar under the thumb uses the same one. */
const choice = new Map<string, string>(), heard = new Set<() => void>();
const onChoice = (run: () => void) => { heard.add(run); return () => { heard.delete(run); }; };
const useColor = (id: string, first: string) => useSyncExternalStore(onChoice, () => choice.get(id) ?? first, () => first);

function Add({ one, short }: { one: Product; short?: boolean }) {
  const { L, lang, chat, facts, open, tell } = useKit(), shop = useShop(), color = useColor(one.id, colorsOf(one)[0] ?? "");
  if (one.stock <= 0) { const name = nameIn(lang, one.name), to = chat(L(`Assalomu alaykum! ${name} haqida savolim bor.`, `Здравствуйте! Вопрос про ${name}.`)) || (facts.tel ? `tel:${facts.tel}` : ""); return to ? <Out className="btn ink" href={to}>{short ? L("So‘rash", "Узнать") : L("Qachon kelishini so‘rash", "Узнать о поступлении")}</Out> : null; }
  const take = () => {
    if (!shop) return;
    if (one.offline || sizesOf(one).length || one.portions?.length || one.extras?.length) { shop.add(one); return; }
    if (shop.put(one, color ? { color } : {})) { navigator.vibrate?.(8); tell(L("Savatga qo‘shildi", "Добавлено в корзину"), [L("Savatni ochish", "Открыть корзину"), () => open("savat")]); }
  };
  return <button type="button" className={cn("btn", !short && "ink")} data-add={one.id} onClick={take}>{short ? L("Savatga", "В корзину") : L("Savatga qo‘shish", "В корзину")}</button>;
}

/** The film plays while it is on the screen; it can be stopped, and does not start where the visitor saves traffic or motion. */
function Film() {
  const { L, media, works } = useKit(), video = useRef<HTMLVideoElement>(null), [want, setWant] = useState<boolean | null>(null);
  const calm = useSyncExternalStore(never, () => window.matchMedia("(prefers-reduced-motion:reduce)").matches || Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData), () => true);
  const on = want ?? (works && !calm);
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    let near = true;
    const run = () => { if (on && near && !document.hidden) { if (!film.src) film.src = media.film; void film.play().catch(() => {}); } else film.pause(); };
    const watch = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; run(); });
    watch.observe(film);
    document.addEventListener("visibilitychange", run);
    run();
    return () => { watch.disconnect(); document.removeEventListener("visibilitychange", run); };
  }, [on, media.film]);
  return <><video ref={video} muted loop playsInline preload="none" poster={media.still} aria-hidden tabIndex={-1} /><button type="button" className={cn("pause", !on && "off")} aria-label={on ? L("Videoni to‘xtatish", "Остановить видео") : L("Videoni yurgizish", "Включить видео")} onClick={() => setWant(!on)}><svg viewBox="0 0 24 24" aria-hidden><path className="p" d="M9 6v12M15 6v12" /><path className="g" d="m9 6 9 6-9 6z" /></svg></button></>;
}

function Home({ title }: { title: string }) {
  const { L, lang, known, facts, rules, goods, cats, open, say, chat, media, map, address, sum } = useKit();
  const own = !known && (facts.image.startsWith("data:") || /^https?:/.test(facts.image)) ? facts.image : "";
  const hello = chat(L("Assalomu alaykum! Soat bo‘yicha savolim bor edi.", "Здравствуйте! У меня вопрос по часам."));
  const getting: [string, string] = rules.delivery && (rules.pickup || address) ? ["Do‘konda ko‘rib tanlang yoki yetkazib berishga buyurtma qiling.", "Выберите в магазине или закажите с доставкой."] : rules.delivery ? ["Yoqqan soatni tanlang, yetkazib beramiz.", "Выберите часы, мы доставим."] : ["Yoqqan soatni tanlang va band qiling.", "Выберите часы и забронируйте их."];
  const lead: [string, string] = known ? [WATCHES_LEAD, "Примерьте в магазине или закажите с доставкой. Есть рассрочка через Alif и Uzum Nasiya."] : facts.text ? [facts.text, getting[1]] : getting;
  const pays = rules.pay.map((one) => PAY[one]).join(", "), paysRu = rules.pay.map((one) => PAY_RU[one] ?? PAY[one]).join(", ");
  const steps: [string, string, string, string][] = known ? [
    ["Do‘konda taqib ko‘rish", "Примерка в магазине", "Chilonzor 19-mavzega keling. Soatni qo‘lga olib, taqib ko‘rasiz.", "Приходите на Чиланзар, 19-й квартал. Часы можно взять в руки и примерить."],
    ["Yetkazib berish", "Доставка", "Yetkazib berish bor. Muddati va narxini sotuvchi buyurtmani tasdiqlaganda aytadi.", "Доставка есть. Срок и цену продавец скажет, когда подтвердит заказ."],
    ["Bo‘lib to‘lash", "Рассрочка", "Alif Nasiya va Uzum Nasiya orqali. Xizmat shartlarini sotuvchi xariddan oldin tushuntiradi.", "Оплата частями через Alif Nasiya и Uzum Nasiya. Условия сервиса продавец объяснит до покупки."],
  ] : [
    ...(address ? [["Do‘konimizga keling", "Приходите в магазин", `Manzil: ${address}. Soatni qo‘lga olib ko‘rasiz.`, `Адрес: ${address}. Часы можно взять в руки.`] as [string, string, string, string]] : []),
    ...(rules.delivery ? [["Yetkazib berish", "Доставка", rules.price ? `Yetkazish ${sum(rules.price)}${rules.free ? `, ${sum(rules.free)} dan bepul` : ""}.` : "Yetkazib beramiz. Narxi va vaqtini telefonda aytamiz.", rules.price ? `Доставка ${sum(rules.price)}${rules.free ? `, от ${sum(rules.free)} бесплатно` : ""}.` : "Доставляем. Цену и время скажем по телефону."] as [string, string, string, string]] : []),
    ["To‘lov", "Оплата", pays ? `${pays}.` : "To‘lov turini buyurtmada tanlaysiz.", paysRu ? `${paysRu}.` : "Способ оплаты выберете в заказе."],
  ];
  return (
    <>
      <section className={cn("hero", own && "still")} data-tone="dark">
        {own ? <img src={own} alt="" /> : <Film />}
        <div className="hero-t">
          <h1>{say("k1", title || WATCHES_TITLE, title || "Наручные часы на\u00a0Чиланзаре")}</h1>
          <p>{say("k2", ...lead)}</p>
          <div className="acts"><button type="button" className="btn light" onClick={() => open("katalog")}>{L("Soatlarni ko‘rish", "Смотреть часы")}</button>{hello ? <Out className="btn line" href={hello}>{L("Telegramda so‘rash", "Спросить в Telegram")}</Out> : facts.tel ? <a className="btn line" href={`tel:${facts.tel}`}>{L("Qo‘ng‘iroq qilish", "Позвонить")}</a> : null}</div>
        </div>
      </section>
      {goods.length ? <section className="band" data-tone="light"><div className="head"><h2>{say("k3", "Yangi kelganlar", "Новинки")}</h2><button type="button" className="more" onClick={() => open("katalog")}>{L("Butun katalog", "Весь каталог")}</button></div><div className="row">{goods.slice(0, 4).map((one) => <Card key={one.id} one={one} />)}</div></section>
        : <section className="band soon" data-tone="light"><h2>{L("Soatlar tez orada chiqadi", "Часы скоро появятся")}</h2><div><p>{L("Hozir borlarini bilish uchun bizga yozing yoki qo‘ng‘iroq qiling.", "Напишите или позвоните, расскажем, что есть сейчас.")}</p><div className="acts">{hello ? <Out className="btn ink" href={hello}>{L("Telegramda yozish", "Написать в Telegram")}</Out> : null}{facts.tel ? <a className="btn soft" href={`tel:${facts.tel}`}>{L("Qo‘ng‘iroq qilish", "Позвонить")}</a> : null}</div></div></section>}
      {cats.length > 1 ? <section className="band cats" data-tone="light"><h2>{say("k4", "Bo‘limni tanlang", "Выберите раздел")}</h2><div className="cat-g" style={cats.length > 4 ? { gridAutoFlow: "row", gridTemplateColumns: "repeat(auto-fit,minmax(min(46%,260px),1fr))" } : undefined}>{cats.map((cat) => <button key={cat} type="button" onClick={() => open("katalog", cat)}><Pic src={goods.find((one) => one.category === cat && one.image)?.image ?? ""} /><span>{wordIn(lang, cat)}</span></button>)}</div></section> : null}
      <section className="band serve" data-tone="dark"><h2>{say("k5", "Qanday ishlaymiz", "Как мы работаем")}</h2><ul>{steps.map(([uz, ru, text, textRu], index) => <li key={uz}><h3>{say(`x${index + 1}`, uz, ru)}</h3><p>{say(`x${index + 1}m`, text, textRu)}</p></li>)}</ul></section>
      {address ? <section className="visit" data-tone="dark"><img src={media.visit} alt="" loading="lazy" width={1600} height={900} /><div><h2>{address}</h2><p>{known || !facts.hours ? L("Kelishdan oldin ish vaqtini telefon orqali aniqlab oling.", "Перед визитом уточните время работы по телефону.") : L(`Ish vaqti: ${facts.hours}`, `Время работы: ${facts.hours}`)}</p><div className="acts"><Out className="btn light" href={map}>{L("Yandex xaritada ochish", "Открыть в Яндекс Картах")}</Out>{facts.tel ? <a className="btn line" href={`tel:${facts.tel}`}>{L("Qo‘ng‘iroq qilish", "Позвонить")}</a> : null}</div></div></section> : null}
    </>
  );
}

function Catalogue({ cat, box }: { cat: string; box: RefObject<HTMLInputElement | null> }) {
  const { L, lang, goods, cats, hearts, open, chat, facts } = useKit(), [text, setText] = useState(""), [sort, setSort] = useState<"new" | "up" | "down">("new");
  const title = cat === SAVED ? L("Saqlangan", "Избранное") : cat ? wordIn(lang, cat) : L("Katalog", "Каталог");
  const index = useMemo(() => new Map(goods.map((one) => [one.id, findKey([one.name, nameIn("ru", one.name), one.brand ?? "", one.category, wordIn("ru", one.category), one.description ?? "", ...storyOf(one).facts.map(([, value]) => wordIn("ru", value, true)), ...(one.colors ?? []).flatMap((color) => [color, wordIn("ru", color, true)]), ...(one.tags ?? [])].join(" "))])), [goods]);
  const words = findKey(text.trim()).split(/\s+/).filter(Boolean);
  const list = goods.filter((one) => (!cat || (cat === SAVED ? hearts.includes(one.id) : one.category === cat)) && words.every((word) => index.get(one.id)?.includes(word)));
  if (sort !== "new") list.sort((a, b) => ((costOf(a) || 1e12) - (costOf(b) || 1e12)) * (sort === "up" ? 1 : -1));
  const ask = chat(L("Assalomu alaykum! Shunday soat qidiryapman: ", "Здравствуйте! Ищу такие часы: ") + text) || (facts.tel ? `tel:${facts.tel}` : "");
  return (
    <section className="band page" data-tone="light">
      <h1 className="vh">{title}</h1>
      {goods.length ? <div className="tools">
        <label className="find">{ICON.search}<input ref={box} type="search" autoComplete="off" enterKeyHint="search" value={text} placeholder={L("Nomi yoki rangi", "Название или цвет")} aria-label={L("Katalogdan qidirish", "Поиск по каталогу")} onChange={(event) => setText(event.target.value)} /></label>
        <nav className="chips" aria-label={L("Bo‘limlar", "Разделы")}>{[["", L("Hammasi", "Все")], ...cats.map((one) => [one, wordIn(lang, one)]), [SAVED, L("Saqlangan", "Избранное")]].map(([key, label]) => <button key={key} type="button" aria-current={key === cat ? "page" : undefined} onClick={() => open("katalog", key)}>{label}</button>)}</nav>
        <label className="sort"><span className="sr">{L("Tartib", "Сортировка")}</span><select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}><option value="new">{L("Yangi", "Новые")}</option><option value="up">{L("Avval arzon", "Сначала дешевле")}</option><option value="down">{L("Avval qimmat", "Сначала дороже")}</option></select></label>
      </div> : null}
      <p className="count" aria-live="polite">{list.length ? L(`${list.length} ta tovar`, `Товаров: ${list.length}`) : ""}</p>
      <div className="grid">{list.length ? list.map((one) => <Card key={one.id} one={one} />) : !goods.length ? <Soon /> : cat === SAVED && !words.length ? <div className="empty"><p>{L("Hali hech narsa saqlanmagan. Yoqqan soatdagi yurakchani bosing.", "Пока пусто. Нажмите на сердечко у понравившихся часов.")}</p></div>
        : <div className="empty"><p>{L("Bunday tovar topilmadi. Boshqa so‘z yozing yoki sotuvchidan so‘rang.", "Ничего не нашлось. Измените запрос или спросите продавца.")}</p>{ask ? <Out className="btn ink" href={ask}>{facts.telegram ? L("Telegramda so‘rash", "Спросить в Telegram") : L("Qo‘ng‘iroq qilish", "Позвонить")}</Out> : null}</div>}</div>
    </section>
  );
}
function Soon() {
  const { L, chat, facts, media } = useKit(), to = chat(L("Assalomu alaykum! Hozir qanday soatlar bor?", "Здравствуйте! Какие часы есть сейчас?"));
  return <div className="empty wait"><div><p>{L("Soatlar tez orada chiqadi. Hozir borlarini bizdan so‘rang.", "Часы скоро появятся. Спросите, что есть сейчас.")}</p><div className="acts">{to ? <Out className="btn ink" href={to}>{L("Telegramda yozish", "Написать в Telegram")}</Out> : null}{facts.tel ? <a className="btn soft" href={`tel:${facts.tel}`}>{L("Qo‘ng‘iroq qilish", "Позвонить")}</a> : null}</div></div><img src={media.visit} alt="" width={1600} height={900} /></div>;
}

function Watch({ one }: { one: Product | undefined }) {
  const { L, lang, goods, open, chat, facts, sum, known, rules, address, parts } = useKit();
  const [shot, setShot] = useState(0), [months, setMonths] = useState(6), box = useRef<HTMLDivElement>(null);
  const colors = one ? colorsOf(one) : [], color = useColor(one?.id ?? "", colors[0] ?? "");
  if (!one) return <section className="band page" data-tone="light"><div className="empty"><p>{L("Bu tovar endi yo‘q.", "Этого товара больше нет.")}</p><button type="button" className="btn ink" onClick={() => open("katalog")}>{L("Katalogni ochish", "Открыть каталог")}</button></div></section>;
  const name = nameIn(lang, one.name), pics = picsOf(one), { text, facts: table } = storyOf(one), cost = costOf(one);
  const ask = chat(L(`Assalomu alaykum! ${name} haqida savolim bor.`, `Здравствуйте! Вопрос про ${name}.`)) || (facts.tel ? `tel:${facts.tel}` : "");
  const other = [...goods.filter((x) => x.id !== one.id && x.category === one.category), ...goods.filter((x) => x.id !== one.id && x.category !== one.category)].slice(0, 4);
  const slide = (index: number) => box.current?.scrollTo({ left: box.current.clientWidth * index, behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  const choose = (value: string, index: number) => { choice.set(one.id, value); heard.forEach((run) => run()); if (colors.length === pics.length) slide(index); };
  const ride: [string, string] = known ? ["Yetkazib berish bor. Muddati va narxini sotuvchi buyurtmani tasdiqlaganda aytadi. Do‘kondan o‘zingiz olib ketishingiz ham mumkin: Chilonzor 19-mavze, 24.", "Доставка есть. Срок и цену продавец скажет при подтверждении. Можно забрать самому: Чиланзар, 19-й квартал, 24."]
    : [[rules.delivery ? rules.price ? `Yetkazish ${sum(rules.price)}${rules.free ? `, ${sum(rules.free)} dan bepul` : ""}.` : "Yetkazib beramiz, narxi va vaqtini telefonda aytamiz." : "", (rules.pickup || !rules.delivery) && address ? `O‘zingiz olib ketishingiz mumkin: ${address}.` : ""].filter(Boolean).join(" "), [rules.delivery ? rules.price ? `Доставка ${sum(rules.price)}${rules.free ? `, от ${sum(rules.free)} бесплатно` : ""}.` : "Доставляем, цену и время скажем по телефону." : "", (rules.pickup || !rules.delivery) && address ? `Можно забрать самому: ${address}.` : ""].filter(Boolean).join(" ")];
  return (
    <section className="band page" data-tone="light">
      <nav className="crumb" aria-label={L("Yo‘l", "Путь")}><button type="button" onClick={() => open("katalog")}>{L("Katalog", "Каталог")}</button>{one.category ? <button type="button" onClick={() => open("katalog", one.category)}>{wordIn(lang, one.category)}</button> : null}</nav>
      <div className="pd">
        <div className="gal"><div className="shots" ref={box} tabIndex={0} role="group" aria-label={L("Suratlar", "Фотографии")} onScroll={(event) => { const node = event.currentTarget; setShot(Math.round(node.scrollLeft / node.clientWidth)); }}>{pics.length ? pics.map((src, index) => <img key={src} src={src} width={960} height={1200} alt={`${name}, ${L("surat", "фото")} ${index + 1}`} loading={index ? "lazy" : undefined} />) : <span className="noimg" aria-hidden>{name.slice(0, 1)}</span>}</div>
          {pics.length > 1 ? <div className="thumbs">{pics.map((src, index) => <button key={src} type="button" aria-pressed={shot === index} aria-label={`${L("Surat", "Фото")} ${index + 1}`} onClick={() => slide(index)}><img src={src} alt="" width={960} height={1200} /></button>)}</div> : null}</div>
        <div className="info"><Tag one={one} /><h1>{name}</h1><p className="big-pr"><Price one={one} /></p>{text.length ? <p className="txt">{text.map((line) => nameIn(lang, line)).join(" ")}</p> : null}
          {colors.length ? <div className="opt"><b>{L("Rangi", "Цвет")}</b><div role="group" aria-label={L("Rangi", "Цвет")}>{colors.map((value, index) => <button key={value} type="button" aria-pressed={value === color} onClick={() => choose(value, index)}>{wordIn(lang, value, true)}</button>)}</div></div> : null}
          <div className="buy"><Add one={one} /><Heart one={one} /></div>{ask ? <Out className="ask" href={ask}>{facts.telegram ? L("Sotuvchidan so‘rash", "Спросить продавца") : L("Qo‘ng‘iroq qilib so‘rash", "Спросить по телефону")}</Out> : null}
          {cost && parts && facts.currency !== "usd" ? <div className="nas"><div className="nas-h"><h2>{L("Bo‘lib to‘lash", "Рассрочка")}</h2><div className="seg" role="group" aria-label={L("Muddat", "Срок")}>{[3, 6, 12].map((m) => <button key={m} type="button" aria-pressed={m === months} onClick={() => setMonths(m)}>{m} {L("oy", "мес.")}</button>)}</div></div><p><b>{sum(Math.ceil(cost / months / 1000) * 1000)}</b> {L("oyiga, taxminan", "в месяц, примерно")}</p><p className="note">{L(`${parts.replace(", ", " yoki ")}. Xizmat ustamasi hisobga olinmagan.`, `${parts.replace(", ", " или ")}. Без учёта наценки сервиса.`)}</p></div> : null}
          {table.length ? <><h2>{L("Xususiyatlari", "Характеристики")}</h2><dl>{table.map(([label, value]) => <div key={label}><dt>{wordIn(lang, label, true)}</dt><dd>{wordIn(lang, value, true)}</dd></div>)}</dl></> : null}
          {ride[0] ? <details><summary>{rules.delivery ? L("Yetkazib berish", "Доставка") : L("Olib ketish", "Самовывоз")}</summary><p>{L(...ride)}</p></details> : null}
        </div>
      </div>
      {other.length ? <><div className="head rel"><h2>{L("Yana ko‘ring", "Смотрите также")}</h2></div><div className="row">{other.map((x) => <Card key={x.id} one={x} />)}</div></> : null}
    </section>
  );
}

type Field = "ism" | "tel" | "hudud" | "manzil" | "izoh" | "kod";
function Basket() {
  const { L, lang, known, facts, rules, sum, open, chat, works, tell, address: shopAt, primary } = useKit(), shop = useShop(), lines = shop?.lines ?? [];
  const slug = shop?.slug ?? "", kept = formStore.use()[slug] ?? {}, [typed, setTyped] = useState<Partial<Record<Field, string>>>({}), form = { ism: kept.ism ?? "", tel: kept.tel ?? "", manzil: kept.manzil ?? "", hudud: "", izoh: "", kod: "", ...typed };
  const [wrong, setWrong] = useState<Partial<Record<Field, string>>>({}), [fail, setFail] = useState(""), [busy, setBusy] = useState(false);
  const [self, setSelf] = useState(!rules.delivery), [pay, setPay] = useState(""), [promo, setPromo] = useState<Promo | null>(null);
  const [done, setDone] = useState<{ number: string; local: boolean; text: string; pay?: CardPay | null } | null>(null);
  const box = useRef<HTMLFormElement>(null), ready = useRef<HTMLDivElement>(null);
  useEffect(() => { if (done) { ready.current?.focus({ preventScroll: true }); if ((ready.current?.getBoundingClientRect().top ?? 0) < 0) ready.current?.closest("section")?.scrollIntoView({ block: "start" }); } }, [done]);
  const both = Boolean(known) || (rules.delivery && (rules.pickup)), pickup = !rules.delivery || (both && self);
  const zone = rules.zones.length && !pickup ? form.hudud : "", goods = shop?.total ?? 0, bill = billOf(rules, goods, pickup, promo, zone);
  const asked = lines.some((one) => !one.price), now = Boolean(shop?.card) && goods > 0 && !asked;
  const ways: [string, string][] = known ? [["naqd", L("Birdaniga", "Сразу")], ["alif", "Alif Nasiya"], ["uzum-nasiya", "Uzum Nasiya"]] : [...rules.pay.filter((one) => !(now && one === "karta")).map((one): [string, string] => [one, L(PAY[one], PAY_RU[one] ?? PAY[one])]), ...(now ? [["hozir", L("Hozir karta orqali", "Сейчас картой")] as [string, string]] : [])];
  const way = ways.find(([key]) => key === pay)?.[0] ?? ways[0]?.[0] ?? "naqd";
  const set = (key: Field, value: string) => { setTyped((old) => ({ ...old, [key]: value })); setWrong((old) => ({ ...old, [key]: "" })); setFail(""); };
  const total = goods ? sum(bill.total) : L("Sotuvchi aytadi", "Уточнит продавец");
  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!shop || busy) return;
    const bad: Partial<Record<Field, string>> = { ...(form.ism.trim().length < 2 ? { ism: L("Ismingizni yozing.", "Напишите имя.") } : {}), ...(cleanPhone(form.tel) ? {} : { tel: L("Raqamni to‘liq yozing: +998 90 123 45 67.", "Введите номер полностью: +998 90 123 45 67.") }), ...(!pickup && !known && !form.hudud ? { hudud: L("Hududni tanlang.", "Выберите регион.") } : {}), ...(!pickup && form.manzil.trim().length < 5 ? { manzil: L("Yetkazib berish manzilini yozing.", "Укажите адрес доставки.") } : {}) };
    setWrong(bad);
    const first = Object.keys(bad)[0];
    if (first) { (box.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    if (!pickup && goods < rules.min) { setFail(L(`Yetkazish ${sum(rules.min)} dan boshlanadi.`, `Доставка от ${sum(rules.min)}.`)); return; }
    const where = pickup ? "" : [rules.zones.length ? "" : form.hudud, form.manzil.trim()].filter(Boolean).join(", "), label = ways.find(([key]) => key === way)?.[1] ?? "";
    const text = [L("Yangi buyurtma", "Новый заказ"), "", ...lines.map(({ product, qty, price, meta }, index) => `${index + 1}. ${nameIn(lang, product.name)}${meta ? ` (${meta})` : ""} × ${qty}: ${price ? sum(price * qty) : L("Narxini so‘rang", "Цену уточняйте")}`), ...(goods ? [`${L("Jami", "Итого")}: ${total}`] : []), "", `${L("Ism", "Имя")}: ${form.ism.trim()}`, `${L("Telefon", "Телефон")}: ${showPhone(cleanPhone(form.tel))}`, pickup ? L("Do‘kondan olib ketaman", "Заберу в магазине") : `${L("Yetkazish manzili", "Адрес доставки")}: ${[zone, where].filter(Boolean).join(", ")}`, ...(label ? [`${L("To‘lov", "Оплата")}: ${label}`] : []), ...(form.izoh.trim() ? [`${L("Izoh", "Комментарий")}: ${form.izoh.trim()}`] : [])].join("\n").replace(/\u00a0/g, " ");
    setBusy(true);
    const result = await shop.send({ customer: form.ism, phone: form.tel, address: where, note: form.izoh, pickup, zone, payment: way === "hozir" ? "karta" : known ? "naqd" : (way as PaymentMethod), card: way === "hozir", promo });
    setBusy(false);
    if (!result.ok) { setFail(result.text); return; }
    formStore.write({ ...formStore.read(), [slug]: { ...kept, ism: form.ism.trim(), tel: form.tel, ...(pickup ? {} : { manzil: form.manzil.trim() }) } });
    setDone({ ...result, text });
  };
  const apply = async () => { if (!shop) return; const answer = await shop.check(form.kod, form.tel); if ("problem" in answer) { setPromo(null); setWrong((old) => ({ ...old, kod: answer.problem })); } else { setPromo(answer.promo); setWrong((old) => ({ ...old, kod: "" })); } };
  const copy = async () => { if (!done) return; try { await navigator.clipboard.writeText(done.text); tell(L("Nusxalandi", "Скопировано")); } catch { tell(L("Matnni qo‘lda belgilab nusxalang", "Скопируйте текст вручную")); } };
  const field = (key: Field, label: string, input: ReactNode) => <label className="f"><span>{label}</span>{input}<em role={wrong[key] ? "alert" : undefined}>{wrong[key]}</em></label>;
  const given = (key: Field) => ({ name: key, "aria-invalid": Boolean(wrong[key]), value: form[key] });
  const radios = (name: string, title: string, list: [string, string][], value: string, pick: (key: string) => void) => <fieldset><legend>{title}</legend>{list.map(([key, label]) => <label key={key}><input type="radio" name={name} value={key} checked={value === key} onChange={() => pick(key)} /><span>{label}</span></label>)}</fieldset>;
  if (done) return (
    <section className="band page" data-tone="light"><div className="done" ref={ready} tabIndex={-1}>
      {done.pay ? <PayByCard first={done.pay} number={done.number} word="Buyurtma" main={{ background: primary, color: "#fff" }} close={() => setDone({ ...done, pay: undefined })} /> : <>
        <h1>{L(`Buyurtmangiz №${done.number}`, `Ваш заказ №${done.number}`)}</h1>
        <p>{done.pay === null ? L("Karta orqali to‘lov hozir ochilmadi, buyurtmangiz esa qabul qilindi. ", "Оплата картой сейчас не открылась, но заказ принят. ") : ""}{known ? L("Bu namuna: buyurtma hech kimga yuborilmadi. O‘z saytingizda u panelingizga tushadi.", "Это образец: заказ никому не отправлен. На вашем сайте он придёт в вашу панель.") : done.local ? L("Bu sinov: saytingiz hali internetga chiqmagan. Chiqarganingizdan keyin buyurtmalar panelingizga tushadi.", "Это проверка: сайт ещё не опубликован. После публикации заказы придут в вашу панель.") : L(`Buyurtma do‘konga yetib bordi. Tez orada ${form.tel} raqamiga qo‘ng‘iroq qilamiz.`, `Магазин получил заказ. Скоро позвоним на номер ${form.tel}.`)}</p>
        <pre>{done.text}</pre>
        <div className="acts">{chat() ? <Out className="btn ink" href={chat(done.text)}>{L("Telegramda ham yuborish", "Отправить и в Telegram")}</Out> : null}<button type="button" className="btn soft" onClick={() => void copy()}>{L("Matnni nusxalash", "Скопировать текст")}</button>{facts.tel ? <a className="btn soft" href={`tel:${facts.tel}`}>{L("Qo‘ng‘iroq qilish", "Позвонить")}</a> : null}</div>
        <button type="button" className="ask" onClick={() => open("katalog")}>{L("Soatlarga qaytish", "Вернуться к часам")}</button></>}
    </div></section>
  );
  return (
    <section className="band page" data-tone="light"><h1 className="vh">{L("Savat", "Корзина")}</h1>
      {!lines.length ? <div className="empty"><p>{L("Savat hozircha bo‘sh.", "Корзина пока пуста.")}</p><button type="button" className="btn ink" onClick={() => open("katalog")}>{L("Soat tanlash", "Выбрать часы")}</button></div>
        : <div className="co"><div><ul className="lines">{lines.map(({ key, product, qty, price, meta }) => { const name = nameIn(lang, product.name), go = () => open("soat", product.id); return <li key={key}><button type="button" className="shot-b" tabIndex={-1} aria-hidden onClick={go}><Pic src={product.image} alt={name} /></button><div><h3><button type="button" onClick={go}>{name}</button></h3>{meta ? <p className="note">{meta}</p> : null}<p>{price ? sum(price) : L("Narxini so‘rang", "Цену уточняйте")}</p></div><div className="step"><button type="button" aria-label={`${name}: ${L("kamaytirish", "меньше")}`} onClick={() => { if (qty > 1) shop?.change(key, -1); }}>−</button><output>{qty}</output><button type="button" aria-label={`${name}: ${L("ko‘paytirish", "больше")}`} onClick={() => shop?.change(key, 1)}>+</button></div><button type="button" className="rm" onClick={() => shop?.change(key, -qty)}>{L("O‘chirish", "Удалить")}</button></li>; })}</ul></div>
          <form ref={box} noValidate onSubmit={(event) => void send(event)}><h2>{L("Buyurtma berish", "Оформить заказ")}</h2>
            {field("ism", L("Ismingiz", "Ваше имя"), <input {...given("ism")} autoComplete="name" maxLength={60} onChange={(event) => set("ism", event.target.value)} />)}
            {field("tel", L("Telefon", "Телефон"), <input {...given("tel")} autoComplete="tel" {...phoneField(form.tel, (next) => set("tel", next))} />)}
            {both ? radios("usul", L("Qanday olasiz", "Как получить"), [["yetkazish", L("Yetkazib berish", "Доставка")], ["dokon", L("Do‘kondan olaman", "Заберу в магазине")]], pickup ? "dokon" : "yetkazish", (key) => setSelf(key === "dokon")) : null}
            {pickup ? (shopAt ? <p className="note">{L("Olib ketish manzili", "Адрес магазина")}: {shopAt}</p> : null) : <>
              {known ? null : field("hudud", L("Hudud", "Регион"), <select {...given("hudud")} autoComplete="address-level1" onChange={(event) => set("hudud", event.target.value)}><option value="">{L("Tanlang", "Выберите")}</option>{(rules.zones.length ? rules.zones.map((one): [string, string] => [one, one]) : REGIONS).map(([uz, ru]) => <option key={uz} value={uz}>{L(uz, ru)}</option>)}</select>)}
              {field("manzil", L("Manzil", "Адрес"), <input {...given("manzil")} autoComplete="street-address" maxLength={140} placeholder={known ? L("Shahar, tuman, ko‘cha, uy", "Город, район, улица, дом") : L("Tuman, ko‘cha, uy", "Район, улица, дом")} onChange={(event) => set("manzil", event.target.value)} />)}</>}
            {ways.length > 1 ? radios("tolov", L("To‘lov", "Оплата"), ways, way, setPay) : null}
            {field("izoh", L("Izoh, shart emas", "Комментарий, необязательно"), <textarea {...given("izoh")} rows={2} maxLength={300} onChange={(event) => set("izoh", event.target.value)} />)}
            {shop?.promos ? field("kod", L("Promokod, bo‘lsa", "Промокод, если есть"), <div className="code"><input {...given("kod")} autoComplete="off" onChange={(event) => set("kod", event.target.value)} /><button type="button" className="btn soft" style={{ background: "#fff" }} onClick={() => void apply()}>{L("Qo‘llash", "Применить")}</button></div>) : null}
            {bill.extra.length ? <div className="bill">{bill.extra.map((one) => <div key={one.name}><span>{one.name === "Yetkazib berish" ? L(one.name, "Доставка") : one.name}</span><span>{one.price ? sum(one.price) : one.meta}</span></div>)}</div> : null}
            <div className="tot"><span>{L("Jami", "Итого")}</span><b>{total}</b></div>
            <p className="note">{asked && goods ? L("Narxi ko‘rsatilmagan tovarlar bunga kirmagan.", "Товары без цены сюда не входят.") : pickup || bill.ride ? "" : rules.price ? L("Yetkazish bepul.", "Доставка бесплатная.") : L("Yetkazib berish narxi alohida.", "Доставка оплачивается отдельно.")}</p>
            {fail ? <p className="fail" role="alert">{fail}</p> : null}
            <button className="btn ink" type="submit" disabled={busy || !works}>{busy ? L("Yuborilmoqda", "Отправляем") : L("Buyurtma berish", "Заказать")}</button>
            <p className="note">{L("Ism, telefon va manzilingiz faqat do‘konga ko‘rinadi.", "Имя, телефон и адрес увидит только магазин.")}</p></form></div>}
    </section>
  );
}

function Contacts() {
  const { L, known, facts, chat, map, address, live } = useKit(), [tip, setTip] = useState(false);
  const hello = chat(L("Assalomu alaykum! Soat bo‘yicha savolim bor edi.", "Здравствуйте! У меня вопрос по часам."));
  const row = (label: string, value: string, href: string) => <li key={label}><Out href={href}><span>{label}</span><em>{value}</em></Out></li>;
  const install = () => { if (offered.now) { void offered.now.prompt(); offered.now = null; } else setTip(true); };
  return (
    <section className="band page contact" data-tone="dark"><h1 className="vh">{L("Aloqa", "Контакты")}</h1>
      <div className="cgrid">
        <div className="phones">{facts.tel ? <a href={`tel:${facts.tel}`}><b>{tied(facts.phone)}</b><span>{known ? L("Asosiy raqam", "Основной номер") : L("Qo‘ng‘iroq qilish", "Позвонить")}</span></a> : null}{known ? <a href={`tel:${known.phone2}`}><b>{tied(showPhone(known.phone2))}</b><span>{L("Qo‘shimcha raqam", "Дополнительный номер")}</span></a> : null}</div>
        <ul className="list">{hello ? row(L("Sotuvchiga yozish", "Написать продавцу"), `@${facts.telegram}`, hello) : null}{known ? row(L("Kanalimiz", "Наш канал"), "Telegram", known.channel) : null}{facts.instagram ? row(L("Sahifamiz", "Наша страница"), "Instagram", `https://www.instagram.com/${facts.instagram}`) : null}{address ? row(L("Manzil", "Адрес"), address, map) : null}{!known && facts.hours ? <li><a><span>{L("Ish vaqti", "Время работы")}</span><em>{facts.hours}</em></a></li> : null}
          {live || known ? <li><button type="button" onClick={install}><span>{L("Telefonga ilova qilib o‘rnatish", "Установить на телефон как приложение")}</span><em>{L("Ko‘rsatma", "Инструкция")}</em></button></li> : null}</ul>
      </div>
      {tip ? <p className="note">{/iPhone|iPad/.test(navigator.userAgent) ? L("Safari’da pastdagi “Ulashish” tugmasini bosing, keyin “Bosh ekranga qo‘shish”ni tanlang.", "В Safari нажмите «Поделиться», затем «На экран Домой».") : L("Brauzer menyusini oching va “Ilovani o‘rnatish” yoki “Bosh ekranga qo‘shish”ni tanlang.", "Откройте меню браузера и выберите «Установить приложение» или «Добавить на главный экран».")}</p> : null}
    </section>
  );
}
