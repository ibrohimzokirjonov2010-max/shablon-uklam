"use client";

import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowLeft, Heart, House, Search, ShoppingBag } from "lucide-react";
import { useShop } from "./shop";
import { AZIZ_CSS } from "@/lib/aziz-css";
import { AZIZ_LEAD, AZIZ_PHOTO, AZIZ_TITLE, DOORS, PETALS, SCENT_PHOTOS } from "@/lib/aziz";
import { cutout } from "@/lib/cutout";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { portionPrice, unitPrices } from "@/lib/goods";
import { findPlain, SCENTS, scentsOf } from "@/lib/scents";
import { cn } from "@/lib/cn";

/**
 * The "Zumrad" design: the Aziz Parfums site as it is, with the owner's name, contacts and goods.
 * One page with four views (home, catalogue, one perfume, favourites); the basket is the shop's own.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type View = { at: "home" | "katalog" | "atir" | "sevimli"; key: string };
const FONTS = "https://fonts.googleapis.com/css2?family=Cormorant:wght@600&family=Manrope:wght@400..700&display=swap";
const favStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});

/** How far the home page was scrolled when it was left. */
const spot = new Map<"y", number>();
const keepSpot = (y: number) => void spot.set("y", y);

const readView = (hash: string): View => {
  const [, at, key = ""] = /^#(katalog|atir|sevimli)(?:-(.+))?$/.exec(hash) ?? [];
  return at ? { at: at as View["at"], key: decodeURIComponent(key) } : { at: "home", key: "" };
};
const hashOf = ({ at, key }: View) => (at === "home" ? "" : `#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };

const who = (category: string) => (/erkak/i.test(category) ? "Erkaklar uchun" : /ayol/i.test(category) ? "Ayollar uchun" : /unis?eks/i.test(category) ? "Uniseks" : category);
const amount = (product: Product) => {
  const pours = (product.portions ?? []).map((one) => /^(\d+)\s*ml$/i.exec(one.name.trim())?.[1]).filter(Boolean);
  return pours.length ? `Razliv, ${pours.join(" / ")} ml` : product.volume ? `Butun flakon, ${product.volume}` : product.brand ? "Butun flakon" : "";
};
const poured = (product: Product) => (product.portions ?? []).some((one) => /^\d+\s*ml$/i.test(one.name.trim()));
const costOf = (product: Product) => (product.hidePrice ? 0 : product.portions?.length ? Math.min(...product.portions.map((one) => portionPrice(product, one))) : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const notesOf = (product: Product) => { const text = product.description?.trim() ?? ""; const list = text.split(",").map((one) => one.trim()).filter(Boolean); return list.length > 1 && !/[.!?]/.test(text) && list.every((one) => one.length < 40) ? list : []; };
const factsLine = (product: Product) => [who(product.category), product.concentration?.replace(/^.*\((.+)\)$/, "$1"), ...(product.tags ?? []).filter((tag) => !SCENTS.some(([, title]) => title === tag))].filter(Boolean) as string[];

/** A bottle without its background and the colour of its light; a photo that can't be cut out stays a photo. */
const tints = new Map<string, Promise<string>>();
function tintOf(src: string) {
  if (!tints.has(src)) tints.set(src, new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onerror = () => resolve("");
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 24;
        const pen = canvas.getContext("2d")!;
        pen.drawImage(image, 0, 0, 24, 24);
        const { data } = pen.getImageData(0, 0, 24, 24);
        const sum = [0, 0, 0, 0];
        for (let i = 0; i < data.length; i += 4) { const part = data[i + 3] / 255; sum[0] += data[i] * part; sum[1] += data[i + 1] * part; sum[2] += data[i + 2] * part; sum[3] += part; }
        resolve(sum[3] ? sum.slice(0, 3).map((one) => Math.round(one / sum[3])).join(" ") : "");
      } catch { resolve(""); }
    };
    image.src = src;
  }));
  return tints.get(src)!;
}
function useBottle(src: string) {
  const [found, setFound] = useState<{ from: string; src: string; clean: boolean; tint: string } | null>(null);
  useEffect(() => {
    if (!src) return;
    let alive = true;
    void cutout(src).then(async (clean) => { const tint = clean ? await tintOf(clean) : ""; if (alive) setFound({ from: src, src: clean ?? src, clean: Boolean(clean), tint }); });
    return () => { alive = false; };
  }, [src]);
  return found?.from === src ? found : null;
}
function Bottle({ src, alt = "", eager }: { src: string; alt?: string; eager?: boolean }) {
  const bottle = useBottle(src);
  return bottle ? <img src={bottle.src} alt={alt} loading={eager ? undefined : "lazy"} className={bottle.clean ? undefined : "photo"} /> : null;
}
function Frame({ product, src }: { product: Product; src?: string }) {
  const from = src ?? product.image;
  const bottle = useBottle(from);
  return <div className="frame" style={bottle?.tint ? ({ "--c": bottle.tint } as React.CSSProperties) : undefined}>{!from ? <b aria-hidden>{product.name.slice(0, 1).toUpperCase()}</b> : bottle ? <img src={bottle.src} alt="" loading="lazy" className={bottle.clean ? undefined : "photo"} /> : null}</div>;
}

const between = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));
const ease = (t: number) => t * t * (3 - 2 * t);

export function AzizSite({ site, live, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const cash = (sum: number) => money(sum, facts.currency);
  // The order of the shop's own list; factsOf puts the recommended ones first.
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const star = facts.products.find((product) => product.featured && product.image) ?? facts.products.find((product) => product.image);
  const doors = useMemo(() => [...new Set(goods.map((product) => product.category).filter(Boolean))], [goods]);
  const scents = useMemo(() => { const have = new Set(goods.flatMap(scentsOf)); return SCENTS.filter(([id]) => have.has(id)); }, [goods]);
  const pour = facts.products.find((product) => !product.hidePrice && product.id === "aziz-1389") ?? facts.products.find((product) => !product.hidePrice && unitPrices(product).length > 1);

  /* views: on the site itself the address keeps them, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const view = live ? readView(hash) : inner;
  const [query, setQuery] = useState("");
  const open = (at: View["at"], key = "") => {
    if (editing) return;
    if (!live) { setInner({ at, key }); return; }
    if (view.at === "home") keepSpot(window.scrollY);
    const next = hashOf({ at, key });
    if (at === "home") keepSpot(0);
    if (next) window.location.assign(next);
    else { window.history.pushState(null, "", window.location.pathname + window.location.search); window.dispatchEvent(new PopStateEvent("popstate")); }
  };
  const place = `${view.at}-${view.key}`;
  const before = useRef(place);
  useEffect(() => {
    if (!live || before.current === place) return;
    before.current = place;
    window.scrollTo({ top: view.at === "home" ? spot.get("y") ?? 0 : 0, behavior: "instant" });
  }, [live, place, view.at]);
  const product = view.at === "atir" ? goods.find((one) => one.id === view.key) : undefined;

  const all = favStore.use();
  const liked = all[facts.name] ?? [];
  const like = (id: string) => { const read = favStore.read(); const list = read[facts.name] ?? []; favStore.write({ ...read, [facts.name]: list.includes(id) ? list.filter((one) => one !== id) : [...list, id] }); };

  useEffect(() => {
    if (document.head.querySelector("link[data-az-font]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS;
    link.dataset.azFont = "";
    document.head.appendChild(link);
  }, []);

  /** A drawn text; in the editor it can be typed over, an empty one is hidden on the site. */
  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };

  const card = (one: Product) => (
    <article key={one.id} data-good={one.id} className="card">
      <button type="button" onClick={() => open("atir", one.id)} aria-label={[one.brand, one.name].filter(Boolean).join(" ")}>
        <Frame product={one} />
        {one.brand ? <small>{one.brand}</small> : null}
        <h3>{one.name}</h3>
        {amount(one) ? <p>{amount(one)}</p> : null}
        <strong>{costOf(one) ? `${cash(costOf(one))}${one.portions?.length ? "dan" : ""}` : "Narxini so'rang"}{!one.portions?.length && costOf(one) && costOf(one) < one.price ? <s>{cash(one.price)}</s> : null}</strong>
      </button>
      <Fav on={liked.includes(one.id)} set={() => like(one.id)} />
    </article>
  );

  const search = (value: string, set: (value: string) => void, done?: () => void, big?: boolean) => (
    <form role="search" className={cn("find", big && "big")} onSubmit={(event) => { event.preventDefault(); done?.(); }}>
      <Search className="ic" aria-hidden />
      <input type="search" aria-label="Atir, brend yoki nota" placeholder="Atir, brend yoki nota" value={value} onChange={(event) => set(event.target.value)} />
      {done ? <button type="submit">Qidirish</button> : null}
    </form>
  );

  const contacts: [string, string, string][] = ([
    ["Telegram", facts.telegram ? `@${facts.telegram}` : "", `https://t.me/${facts.telegram}`],
    ["Instagram", facts.instagram ? `@${facts.instagram}` : "", `https://www.instagram.com/${facts.instagram}`],
    ["Telefon raqamimiz", facts.phone, `tel:${facts.tel}`],
    ["Do'kon manzili", facts.address, ""],
    ["Ish vaqti", facts.hours, ""],
  ] as [string, string, string][]).filter(([, text]) => text);

  return (
    <>
    <div className={cn("az", live && "live")}>
      <style>{AZIZ_CSS}</style>
      <header className={cn("top", view.at === "home" && "over")}>
        <button type="button" className="logo" onClick={() => open("home")}>{facts.logo ? <img src={facts.logo} alt="" /> : null}{facts.name}</button>
        <nav aria-label="Katalog">
          <button type="button" onClick={() => { setQuery(""); open("katalog"); }}>Katalog</button>
          {[...doors].sort((a, b) => rank(a) - rank(b)).slice(0, 2).map((door) => <button key={door} type="button" onClick={() => { setQuery(""); open("katalog", `k:${door}`); }}>{who(door)}</button>)}
        </nav>
        <div className="tools">
          <button type="button" className="tool" aria-label="Qidirish" onClick={() => open("katalog")}><Search className="ic" /></button>
          <button type="button" className="tool" aria-label={`Sevimlilar (${liked.length})`} onClick={() => open("sevimli")}><Heart className="ic" />{liked.length ? <b>{liked.length}</b> : null}</button>
          <button type="button" className="tool" aria-label={`Savat (${shop?.count ?? 0})`} onClick={() => shop?.openCart()}><ShoppingBag className="ic" />{shop?.count ? <b>{shop.count}</b> : null}</button>
        </div>
      </header>

      <main>
        {view.at === "home" ? (
          <>
            <Hero star={star} live={live && !editing} show={() => star && open("atir", star.id)} price={star ? costOf(star) ? `${cash(costOf(star))}${star.portions?.length ? "dan" : ""}` : "Narxini so'rang" : ""} hint={say("a3", "Pastga suring")} look={say("a4", "Atirni ko'rish")}>
              <h1>{facts.title && facts.title !== facts.name && facts.title !== AZIZ_TITLE ? facts.title : say("a1", AZIZ_TITLE)}</h1>
              <p>{facts.text && facts.text !== AZIZ_LEAD ? facts.text : say("a2", AZIZ_LEAD)}</p>
              {search(query, setQuery, () => open("katalog"))}
            </Hero>
            {doors.length > 1 ? (
              <section className="band">
                <h2>{say("a5", "Kim uchun tanlaysiz?")}</h2>
                <div className="who">{[...doors].sort((a, b) => rank(a) - rank(b)).slice(0, 4).map((door, index) => { const list = goods.filter((one) => one.category === door && one.image); const photo = list.some((one) => one.image === DOORS[door]) ? DOORS[door] : list[0]?.image ?? ""; return <button key={door} type="button" className={`t${index}`} onClick={() => { setQuery(""); open("katalog", `k:${door}`); }}><h3>{who(door)}</h3>{photo ? <Bottle src={photo} /> : null}</button>; })}</div>
              </section>
            ) : null}
            {goods.length ? (
              <section className="band">
                <div className="head"><h2>{say("a6", "Yangi kelganlar")}</h2>{goods.length > 8 ? <button type="button" className="text" onClick={() => { setQuery(""); open("katalog"); }}>Barcha atirlar</button> : null}</div>
                <div className="grid">{goods.slice(0, 8).map(card)}</div>
              </section>
            ) : null}
            {scents.length > 2 ? (
              <section className="band">
                <h2>{say("a7", "Qaysi hid sizga yaqin?")}</h2>
                <div className="dirs">{scents.map(([id, title]) => <button key={id} type="button" onClick={() => { setQuery(""); open("katalog", `h:${id}`); }}><img src={AZIZ_PHOTO(SCENT_PHOTOS[id])} alt="" loading="lazy" /><span>{title}</span></button>)}</div>
              </section>
            ) : null}
            {pour ? (
              <section className="decant">
                <div>
                  <h2>{say("a8", "Avval sinab ko'ring, keyin flakon oling")}</h2>
                  <p>{say("a9", "Razliv: original flakondan quyib beriladigan atir. Hajm kattalashgani sari 1 ml arzonlashadi.")}</p>
                  <h3>{[pour.brand, pour.name].filter(Boolean).join(" ")}</h3>
                  <ul>{unitPrices(pour).map((one, _, list) => <li key={one.name}><b>{one.name}</b><i style={{ width: `${Math.round((one.unit / list[0].unit) * 100)}%` }} /><span>1 ml: {cash(one.unit)}</span></li>)}</ul>
                  <button type="button" className="btn light" onClick={() => { setQuery(""); open("katalog", "t:razliv"); }}>Razliv atirlar</button>
                </div>
                {pour.image ? <Bottle src={pour.image} alt={pour.name} /> : null}
              </section>
            ) : null}
          </>
        ) : view.at === "katalog" ? (
          <Catalogue key={view.key} start={view.key} goods={goods} doors={doors} scents={scents} card={card} query={query} setQuery={setQuery} search={search} />
        ) : view.at === "sevimli" ? (
          <div className="page"><h1 style={{ marginBottom: 28 }}>Sevimlilar</h1>{goods.some((one) => liked.includes(one.id)) ? <div className="grid">{goods.filter((one) => liked.includes(one.id)).map(card)}</div> : <div className="empty"><Heart className="ic" /><p>Hali sevimli atir yo&apos;q. Yoqqan atirdagi yurakchani bosing.</p><button type="button" className="btn" onClick={() => open("katalog")}>Katalogni ochish</button></div>}</div>
        ) : product ? (
          <Perfume key={product.id} product={product} cash={cash} liked={liked.includes(product.id)} like={() => like(product.id)} delivery={facts.delivery} back={() => (window.history.length > 1 && live ? window.history.back() : open("katalog"))} like4={goods.filter((one) => one.id !== product.id).map((one) => ({ one, near: (one.category === product.category ? 3 : 0) + notesOf(one).filter((note) => notesOf(product).includes(note)).length })).sort((a, b) => b.near - a.near).slice(0, 4).map(({ one }) => one)} card={card} />
        ) : (
          <div className="page"><div className="empty"><h2>Bu atir topilmadi</h2><button type="button" className="btn" onClick={() => open("katalog")}>Katalogni ochish</button></div></div>
        )}
      </main>

      <footer data-contact="">
        {contacts.length ? <><h2>{say("a10", "Biz bilan bog'laning")}</h2><div className="links">{contacts.map(([label, text, href]) => (href ? <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener"><small>{label}</small>{text}</a> : <div key={label}><small>{label}</small>{text}</div>))}</div></> : null}
        <p className="end" aria-hidden style={{ fontSize: `clamp(34px,${Math.min(13, 190 / Math.max(8, facts.name.length))}cqw,210px)` }}>{facts.name}</p>
      </footer>
    </div>
    {live && !editing ? <Dock at={view.at} count={shop?.count ?? 0} liked={liked.length} open={open} cart={() => shop?.openCart()} /> : null}
    </>
  );
}
const rank = (door: string) => (/erkak/i.test(door) ? 0 : /ayol/i.test(door) ? 1 : 2);

function Fav({ on, set }: { on: boolean; set: () => void }) {
  return <button type="button" className="fav" aria-pressed={on} aria-label={on ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"} onClick={set}><Heart className="ic" /></button>;
}

/** The first screen: the bottle falls in, then turns over as the page is scrolled and lands beside its name. */
function Hero({ star, live, children, price, hint, look, show }: { star?: Product; live?: boolean; children: ReactNode; price: string; hint: ReactNode; look: ReactNode; show: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bottle = useBottle(star?.image ?? "");
  const [moves, setMoves] = useState(false);
  const can = Boolean(live && bottle?.clean);
  useEffect(() => {
    const box = hero.current;
    const pin = stage.current;
    if (!can || !box || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const at = box.getBoundingClientRect();
      const whole = at.width > window.innerWidth * 0.9;
      setMoves(whole);
      const t = whole ? between(-at.top, 0, at.height - pin.getBoundingClientRect().height) : 0;
      const p = ease(between(t, 0.06, 0.94));
      const set = (name: string, value: number) => pin.style.setProperty(name, value.toFixed(4));
      set("--p", p);
      set("--arc", Math.sin(Math.PI * p));
      set("--out", between(t, 0.02, 0.24));
      set("--fly", ease(between(t, 0.12, 0.66)));
      set("--white", ease(between(t, 0.36, 0.82)));
      set("--in", ease(between(t, 0.74, 0.96)));
      pin.dataset.landed = String(t > 0.6);
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
    ask();
    document.addEventListener("scroll", ask, { capture: true, passive: true });
    const watch = new ResizeObserver(ask);
    watch.observe(box);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("scroll", ask, { capture: true }); watch.disconnect(); };
  }, [can]);
  return (
    <section ref={hero} className={cn("hero", moves && "moves")}>
      <div ref={stage} className="stage">
        <div className="floor" />
        <div className="intro">{children}</div>
        {moves ? PETALS.map((src, index) => <div key={src} className={`petal p${index}`}><img src={src} alt="" /></div>) : null}
        {bottle ? <div className="flacon"><div className="falls"><img src={bottle.src} alt={star!.name} className={bottle.clean ? undefined : "photo"} /></div></div> : null}
        {star ? <div className="landing">{star.brand ? <small>{star.brand}</small> : null}<h2>{star.name}</h2>{star.description ? <p>{notesOf(star).length ? notesOf(star).slice(0, 6).join(", ") : star.description}</p> : null}<strong>{price}</strong><button type="button" className="btn" onClick={show}>{look}</button></div> : null}
        {moves ? <span className="hint">{hint}</span> : null}
      </div>
    </section>
  );
}

const TYPES: [string, string][] = [["flakon", "Butun flakon"], ["razliv", "Razliv"]];
const SEASONS = ["Bahor va yoz", "Kuz va qish"];
const SORTS: [string, string][] = [["yangi", "Avval yangilari"], ["arzon", "Avval arzonlari"], ["qimmat", "Avval qimmatlari"]];

function Catalogue({ start, goods, doors, scents, card, query, setQuery, search }: { start: string; goods: Product[]; doors: string[]; scents: typeof SCENTS; card: (one: Product) => ReactNode; query: string; setQuery: (value: string) => void; search: (value: string, set: (value: string) => void, done?: () => void, big?: boolean) => ReactNode }) {
  const [pick, setPick] = useState<Record<string, string>>(() => { const [, group, key] = /^([khtf]):(.+)$/.exec(start) ?? []; return group ? { [group]: key } : {}; });
  const [sort, setSort] = useState("yangi");
  const words = findPlain(query).split(/\s+/).filter(Boolean);
  const found = goods.filter((one) => (!pick.k || one.category === pick.k) && (!pick.h || scentsOf(one).includes(pick.h)) && (!pick.t || (pick.t === "razliv") === poured(one)) && (!pick.f || one.tags?.includes(pick.f)) && words.every((word) => findPlain([one.name, one.brand, who(one.category), one.volume, one.description, ...(one.tags ?? [])].join(" ")).includes(word)));
  const shown = sort === "yangi" ? found : [...found].sort((a, b) => (sort === "arzon" ? costOf(a) - costOf(b) : costOf(b) - costOf(a)));
  const groups: [string, string, [string, string][]][] = [
    ["k", "Kim uchun", [...doors].sort((a, b) => rank(a) - rank(b)).map((door) => [door, who(door)])],
    ["h", "Yo'nalishi", scents.map(([id, title]) => [id, title])],
    ["t", "Turi", goods.some(poured) && !goods.every(poured) ? TYPES : []],
    ["f", "Fasl", SEASONS.filter((one) => goods.some((item) => item.tags?.includes(one))).map((one) => [one, one])],
  ];
  const title = pick.k ? who(pick.k) : pick.h ? `${SCENTS.find(([id]) => id === pick.h)?.[1]} atirlar` : pick.t === "razliv" ? "Razliv atirlar" : "Barcha atirlar";
  return (
    <div className="page">
      <h1>{title}</h1>
      {search(query, setQuery, undefined, true)}
      <details className="filters" open>
        <summary>Filtrlar</summary>
        <div className="groups">{groups.map(([id, label, list]) => (list.length > 1 ? <fieldset key={id}><legend>{label}</legend>{list.map(([key, text]) => <button key={key} type="button" className="chip" aria-pressed={pick[id] === key} onClick={() => setPick({ ...pick, [id]: pick[id] === key ? "" : key })}>{text}</button>)}</fieldset> : <Fragment key={id} />))}</div>
      </details>
      <div className="count"><span role="status">{shown.length} ta atir</span><select aria-label="Saralash" value={sort} onChange={(event) => setSort(event.target.value)}>{SORTS.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></div>
      {shown.length ? <div className="grid">{shown.map(card)}</div> : <div className="empty"><Search className="ic" /><p>Bunday atir topilmadi. Boshqa so&apos;z yozing yoki filtrlarni olib tashlang.</p><button type="button" className="btn" onClick={() => { setPick({}); setQuery(""); }}>Hammasini ko&apos;rsatish</button></div>}
    </div>
  );
}

function Perfume({ product, cash, liked, like, delivery, back, like4, card }: { product: Product; cash: (sum: number) => string; liked: boolean; like: () => void; delivery: boolean; back: () => void; like4: Product[]; card: (one: Product) => ReactNode }) {
  const shop = useShop();
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean).slice(0, 5);
  const [photo, setPhoto] = useState(0);
  const portions = product.portions ?? [];
  const [portion, setPortion] = useState(portions[0]?.name ?? "");
  const [extras, setExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const units = unitPrices(product);
  const picked = portions.find((one) => one.name === portion);
  const base = picked ? portionPrice(product, picked) : costOf(product);
  const price = base ? base + (product.extras ?? []).filter((one) => extras.includes(one.name)).reduce((sum, one) => sum + one.price, 0) : 0;
  const notes = notesOf(product);
  return (
    <div className="page">
      <button type="button" className="back" onClick={back}><ArrowLeft className="ic" />Orqaga</button>
      <div className="product">
        <div className="gallery">
          <Frame product={product} src={photos[photo]} />
          {photos.length > 1 ? <div className="thumbs">{photos.map((src, index) => <button key={src} type="button" aria-pressed={photo === index} aria-label={`${index + 1}-rasm`} onClick={() => setPhoto(index)}><Bottle src={src} /></button>)}</div> : null}
        </div>
        <div className="info">
          {product.brand ? <p className="brand">{product.brand}</p> : null}
          <h1>{product.name}</h1>
          <ul className="facts">{factsLine(product).map((one) => <li key={one}>{one}</li>)}</ul>
          <div className="buy">
            <p className="price">{price ? cash(price) : "Narxini so'rang"}{!portions.length && price && base < product.price ? <s>{cash(product.price)}</s> : null}</p>
            {portions.length ? (
              <fieldset className="sizes"><legend>Hajmi</legend>{portions.map((one) => { const unit = units.find((item) => item.name === one.name); return <label key={one.name} className={portion === one.name ? "on" : undefined}><input type="radio" name="hajm" checked={portion === one.name} onChange={() => setPortion(one.name)} /><b>{one.name}</b><span>{cash(portionPrice(product, one))}</span>{unit ? <small>1 ml: {cash(unit.unit)}{unit.save ? <em>{unit.save}% foyda</em> : null}</small> : null}</label>; })}</fieldset>
            ) : product.volume ? <fieldset className="sizes"><legend>Hajmi</legend><label className="on"><b>{product.volume}</b><span>Butun flakon</span></label></fieldset> : null}
            {(product.extras ?? []).map((one) => <label key={one.name} className="gift"><span>{one.name}<small>{one.price ? cash(one.price) : "Bepul"}</small></span><input type="checkbox" checked={extras.includes(one.name)} onChange={(event) => setExtras(event.target.checked ? [...extras, one.name] : extras.filter((name) => name !== one.name))} /></label>)}
            <div className="act">
              <div className="qty"><button type="button" aria-label="Kamaytirish" disabled={qty < 2} onClick={() => setQty(qty - 1)}>−</button><output>{qty}</output><button type="button" aria-label="Ko'paytirish" onClick={() => setQty(Math.min(99, qty + 1))}>+</button></div>
              <button type="button" className="btn" onClick={() => shop?.put(product, { ...(portion ? { portion } : {}), ...(extras.length ? { extras } : {}) }, qty)}>Savatga qo&apos;shish</button>
              <Fav on={liked} set={like} />
            </div>
            {delivery ? <p style={{ color: "var(--soft)", fontSize: 14 }}>Yetkazib berish bor: manzilni buyurtma paytida yozasiz.</p> : null}
          </div>
          {notes.length ? <><h2>Notalari</h2><ul className="notes">{notes.map((one) => <li key={one}>{one}</li>)}</ul></> : product.description ? <><h2>Tavsifi</h2><p>{product.description}</p></> : null}
        </div>
      </div>
      {like4.length ? <><h2 className="sim">Shunga o&apos;xshash atirlar</h2><div className="grid">{like4.map(card)}</div></> : null}
    </div>
  );
}

/** The glass menu at the foot of the phone page. */
function Dock({ at, count, liked, open, cart }: { at: View["at"]; count: number; liked: number; open: (at: View["at"]) => void; cart: () => void }) {
  const on = { home: 0, katalog: 1, atir: 1, sevimli: 2 }[at];
  const items = [["Bosh sahifa", House, () => open("home"), 0], ["Katalog", Search, () => open("katalog"), 0], ["Sevimlilar", Heart, () => open("sevimli"), liked], ["Savat", ShoppingBag, cart, count]] as const;
  return <nav className="az-dock" aria-label="Menyu"><div><i style={{ transform: `translateX(${on * 100}%)` }} />{items.map(([label, Icon, run, badge], index) => <button key={label} type="button" aria-current={index === on ? "page" : undefined} onClick={run}><span><Icon className="ic" strokeWidth={1.8} />{badge ? <b>{badge}</b> : null}</span>{label}</button>)}</div></nav>;
}
