"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Banknote, Bike, ClipboardList, Clock, Flame, Hamburger, Headset, MapPin, MessageCircle, Minus, Phone, Plus, Send, ShoppingBag, X, type LucideIcon } from "lucide-react";
import { useShop } from "./shop";
import { InstagramIcon } from "./brand-icons";
import { BURGER_ASK, BURGER_PHOTO, type BurgerFacts } from "@/lib/burger";
import { BURGER_CSS } from "@/lib/burger-css";
import { PAY, rulesOf } from "@/lib/checkout";
import { factsOf } from "@/lib/design-bind";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { colorsOf, lineKey, portionPrice, priceOf, sizesOf } from "@/lib/goods";
import { clientStore, NO_CLIENT } from "@/lib/xaridor";
import { cn } from "@/lib/cn";

/**
 * The "505" design: the 505 Burger site as it is, with the owner's name, contacts and dishes.
 * Banners, the whole menu on one page and a page for each dish. The basket, the orders and the 2+1 offer are the shop's own.
 * The owner's banners are drawn from their own dishes; the ready pictures belong to 505 Burger and stay on the template's page.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Sheet = "" | "orders" | "contact";
type Tone = "ink" | "red" | "yel";
type Banner = { key: string; alt: string; to: string; image?: string; tone?: Tone; title?: string; text?: string; hot?: string; photo?: string; burst?: string };

const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const dishIn = (hash: string) => { const id = /^#p-(.+)$/.exec(hash)?.[1] ?? ""; try { return decodeURIComponent(id); } catch { return id; } };
const light = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "e3261f";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114;
};
const scrolled = new Map<"y", number>();

const glyph = (paths: string[]) => function Glyph({ size = 18 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths.map((path) => <path key={path} d={path} />)}</svg>; };
const HotDog = glyph(["M3.5 13.5c0 3 3.6 5 8.5 5s8.5-2 8.5-5", "M4.2 12.6C2.5 11.4 3.6 9 5.6 9.6c2 .6 4 .9 6.4.9s4.4-.3 6.4-.9c2-.6 3.1 1.8 1.4 3-2 1.4-4.8 2-7.8 2s-5.8-.6-7.8-2Z", "M7 7.2c1.2-.9 2.3.9 3.5 0s2.3.9 3.5 0 2.3.9 3.5 0"]);
const Fries = glyph(["M5.5 10.5 7.4 21h9.2l1.9-10.5", "M5 10.5h14", "M8 10.5V5M11 10.5V3.5M14 10.5V4.5M16.6 10.5V6"]);
const Drink = glyph(["M6 8h12l-1.4 12.2a1 1 0 0 1-1 .8H8.4a1 1 0 0 1-1-.8L6 8Z", "M5 8h14", "M12 8l1.5-5H17"]);
const Sauce = glyph(["M4 11h16l-1.6 8.2a1 1 0 0 1-1 .8H6.6a1 1 0 0 1-1-.8L4 11Z", "M7 11c0-2.5 2.2-4 5-4s5 1.5 5 4", "M12 7c0-1.4.8-2.4 2-3"]);
const GLYPHS: [RegExp, (props: { size?: number }) => ReactNode][] = [[/aksiya|2\+1|kombo|set\b|lavash|shaurma|doner|haggi/i, ({ size }) => <Flame size={size} />], [/hot.?dog/i, HotDog], [/gazak|garnir|fri|kartosh|snek/i, Fries], [/ichimlik|choy|qahva|kofe|sharbat|kola/i, Drink], [/sous/i, Sauce]];
function DoorIcon({ door, size = 18 }: { door: string; size?: number }) { const Icon = GLYPHS.find(([test]) => test.test(door))?.[1]; return Icon ? <Icon size={size} /> : <Hamburger size={size} />; }

const BURST = Array.from({ length: 40 }, (_, index) => { const turn = (index / 40) * Math.PI * 2, far = index % 2 ? 42 : 49; return `${(50 + Math.cos(turn) * far).toFixed(1)},${(50 + Math.sin(turn) * far).toFixed(1)}`; }).join(" ");

function Step({ qty, less, more, big, name }: { qty: number; less: () => void; more: () => void; big?: boolean; name: string }) {
  const size = big ? 20 : 17;
  return <div className={cn("stepper", big && "stepper--big")}><button type="button" onClick={less} aria-label={`${name}: kamaytirish`}><Minus size={size} strokeWidth={2.6} /></button><span key={qty} className="stepper__n">{qty}</span><button type="button" onClick={more} aria-label={`${name}: ko'paytirish`}><Plus size={size} strokeWidth={2.6} /></button></div>;
}

export function BurgerSite({ site, live: shipped, editing }: { site: Site; live?: boolean; editing?: boolean }) {
  const shop = useShop();
  // The small previews of the wizard have no shop around them: they are only a picture.
  const live = Boolean(shipped && shop && !editing);
  const facts = useMemo(() => factsOf(site), [site]);
  const rules = rulesOf(site.style);
  const cash = useCallback((sum: number) => money(sum, facts.currency), [facts.currency]);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): BurgerFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as BurgerFacts) : null; } catch { return null; } }, [contact.salon]);
  const header = site.sections.find((section) => section.type === "header")?.data.logoImage;
  const logo = facts.logo || (typeof header === "string" && header.startsWith("/burger505/") ? header : "");
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const doorOf = (product: Product) => product.category || "Boshqa";
  const doors = useMemo(() => [...new Set(goods.map((product) => product.category || "Boshqa"))], [goods]);
  const zone = known?.zone ?? (!rules.delivery ? (rules.pickup ? "Olib ketish" : "") : rules.free ? `${cash(rules.free)} dan bepul` : "Yetkazib beramiz");
  const brand = site.style.primary;

  /* views: on the site itself the address keeps the dish, so "back" works; in a preview it is only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState("");
  const wanted = live ? dishIn(hash) : inner;
  const dish = goods.find((one) => one.id === wanted);
  const place = dish?.id ?? "";
  const root = useRef<HTMLDivElement>(null);
  const jump = useCallback((door: string) => {
    const target = [...(root.current?.querySelectorAll<HTMLElement>("[data-door]") ?? [])].find((one) => one.dataset.door === door);
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 124, behavior: "smooth" });
  }, []);
  const home = (door = "") => {
    if (editing) return;
    if (!place) { if (live) { if (door) jump(door); else window.scrollTo({ top: 0, behavior: "smooth" }); } return; }
    if (!live) { setInner(""); return; }
    scrolled.set("y", 0);
    window.history.pushState(null, "", window.location.pathname + window.location.search);
    window.dispatchEvent(new PopStateEvent("popstate"));
    if (door) requestAnimationFrame(() => requestAnimationFrame(() => jump(door)));
  };
  const show = (product: Product) => {
    if (editing) return;
    if (!live) { setInner(product.id); return; }
    if (!place) scrolled.set("y", window.scrollY);
    window.location.assign(`#p-${encodeURIComponent(product.id)}`);
  };
  const before = useRef(place);
  useEffect(() => {
    if (!live || before.current === place) return;
    before.current = place;
    window.scrollTo({ top: place ? 0 : scrolled.get("y") ?? 0, behavior: "instant" });
  }, [live, place]);

  const [sheet, setSheet] = useState<Sheet>("");
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [extras, setExtras] = useState<string[]>([]);
  const sizeOf = (product: Product) => product.portions?.find((one) => one.name === sizes[product.id])?.name ?? product.portions?.[0]?.name;
  const client = clientStore.use()[shop?.slug ?? ""] ?? NO_CLIENT;

  /** The photo flies into the basket. */
  const fly = (from: Element | null | undefined) => {
    const box = root.current;
    const to = box && [...box.querySelectorAll<HTMLElement>("[data-cart]")].find((one) => one.offsetWidth);
    const image = from?.querySelector("img")?.src;
    if (!live || !from || !to || !image || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), size = Math.min(a.width, a.height, 140), ghost = document.createElement("div");
    ghost.className = "fly-ghost";
    ghost.style.cssText = `width:${size}px;height:${size}px;left:${a.left + a.width / 2 - size / 2}px;top:${a.top + a.height / 2 - size / 2}px`;
    ghost.style.backgroundImage = `url("${image.replace(/"/g, "%22")}")`;
    box.append(ghost);
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    ghost.animate([{ transform: "none" }, { transform: `translate(${x * 0.5}px,${y * 0.5 - 60}px) scale(.6)`, offset: 0.5 }, { transform: `translate(${x}px,${y}px) scale(.15)`, opacity: 0.6 }], { duration: 620, easing: "cubic-bezier(.4,0,.6,1)" }).onfinish = () => ghost.remove();
  };
  const plus = (product: Product, from: Element | null | undefined, more: string[] = []) => {
    if (!shop) return;
    if (product.offline || sizesOf(product).length || colorsOf(product).length) { shop.add(product); return; }
    fly(from);
    const portion = sizeOf(product);
    shop.put(product, { ...(portion ? { portion } : {}), ...(more.length ? { extras: more } : {}) });
  };
  const costOf = (product: Product, more: string[] = []) => (product.hidePrice ? 0 : priceOf(product, { portion: sizeOf(product), extras: more })?.price ?? product.salePrice ?? product.price);
  const oldOf = (product: Product) => (!product.portions?.length && product.salePrice && product.salePrice < product.price && !product.hidePrice ? product.price : 0);
  const photo = (product: Product, lazy?: boolean) => (product.image ? <img src={product.image} alt={product.name} loading={lazy ? "lazy" : undefined} decoding="async" /> : <span className="noimg"><DoorIcon door={doorOf(product)} size={54} /></span>);
  const badge = (product: Product) => (product.gift ? <span className="card__promo"><Flame size={12} strokeWidth={2.6} /> 2+1</span> : product.promo || oldOf(product) ? <span className="card__promo"><Flame size={12} strokeWidth={2.6} /> Aksiya</span> : null);
  const note = (product: Product) => [product.description, product.gift ? "2 ta oling, 3-chisi sovg'a!" : ""].filter(Boolean).join(". ").replace("..", ".");

  const card = (product: Product) => {
    const portion = sizeOf(product), key = lineKey({ id: product.id, portion }), qty = shop?.lines.find((line) => line.key === key)?.qty ?? 0, cost = costOf(product);
    return (
      <article key={product.id} className="card" data-good={product.id}>
        <button type="button" className="card__img" aria-label={product.name} onClick={() => show(product)}>{photo(product, true)}{badge(product)}</button>
        <div className="card__body">
          <h3 className="card__name"><button type="button" onClick={() => show(product)}>{product.name}</button></h3>
          <p className="card__desc">{note(product)}</p>
          {(product.portions?.length ?? 0) > 1 ? <div className="sizes" role="radiogroup" aria-label={`${product.name}: o'lcham`}>{product.portions!.map((one) => <button key={one.name} type="button" role="radio" aria-checked={one.name === portion} className={cn("size", one.name === portion && "size--on")} onClick={() => setSizes({ ...sizes, [product.id]: one.name })}>{one.name}</button>)}</div> : null}
          <div className="card__foot">
            <span className="price">{cost ? `${cash(cost)}${product.from ? "dan" : ""}` : "Narxini so'rang"}{oldOf(product) ? <s>{cash(oldOf(product))}</s> : null}</span>
            {qty && !product.offline ? <Step name={product.name} qty={qty} less={() => shop?.change(key, -1)} more={() => shop?.change(key, 1)} /> : <button type="button" className="add" aria-label={`Savatga qo'shish: ${product.name}`} onClick={(event) => (product.extras?.length ? show(product) : plus(product, event.currentTarget.closest(".card")?.querySelector(".card__img")))}><Plus size={20} strokeWidth={2.6} /></button>}
          </div>
        </div>
      </article>
    );
  };

  const banners = useMemo((): Banner[] => {
    if (known?.banners) return known.banners.map(([image, alt, to]) => ({ key: image, alt, to, image: BURGER_PHOTO(image) }));
    const priced = (product: Product) => (product.hidePrice || !product.price ? "" : cash(product.portions?.length ? Math.min(...product.portions.map((one) => portionPrice(product, one))) : product.salePrice || product.price));
    const best = facts.products.filter((product) => product.image);
    const pair = best.filter((product) => product.gift);
    const main = best.find((product) => /burger|cheese/i.test(product.name) && !pair.includes(product)) ?? best[0];
    const mine = facts.image.startsWith("data:") || /^https?:/.test(facts.image) ? facts.image : "";
    const list: Banner[] = [];
    if (pair.length) list.push({ key: "2+1", alt: "2+1 aksiya", to: pair[0].category, tone: "ink", title: "2+1", text: pair.slice(0, 3).map((one) => one.name).join(", "), hot: "2 ta oling, 3-chisi sovg'a!", photo: pair[0].image, burst: "2+1" });
    list.push({ key: "bosh", alt: facts.title || BURGER_ASK, to: main?.category ?? "", tone: "red", title: facts.title && facts.title !== facts.name ? facts.title : BURGER_ASK, text: facts.text, photo: mine || main?.image, burst: rules.delivery ? "Yetkazib beramiz" : "" });
    best.filter((product) => product !== pair[0]).slice(0, 4).forEach((product, index) => list.push({ key: product.id, alt: product.name, to: product.id, tone: (["ink", "yel", "ink", "red"] as const)[index], title: product.name, text: product.description, photo: product.image, burst: priced(product) }));
    return list;
  }, [known, facts, rules.delivery, cash]);
  const follow = (to: string) => {
    if (/^https?:/.test(to)) { if (!editing) window.open(to, "_blank", "noopener"); return; }
    const product = goods.find((one) => one.id === to);
    if (product) show(product); else if (live) jump(to);
  };

  const mark = logo ? <img src={logo} alt={facts.name} className={logo.startsWith("/burger505/") ? "topbar__logo" : "own"} /> : null;
  const named = !logo || !logo.startsWith("/burger505/") ? <span className="mark">{facts.name}</span> : null;
  const map = facts.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}` : "";
  const perks: [LucideIcon, string][] = [[Flame, "Buyurtmadan keyin tayyorlanadi"], ...(known ? ([[Bike, known.perks[0]], [Banknote, known.perks[1]]] as [LucideIcon, string][]) : ([rules.delivery ? [Bike, "Manzilingizga yetkazamiz"] : null, rules.pickup ? [MapPin, "O'zingiz olib ketsangiz ham bo'ladi"] : null, rules.pay.length ? [Banknote, `To'lov: ${rules.pay.map((one) => PAY[one].toLowerCase()).join(", ")}`] : null].filter(Boolean) as [LucideIcon, string][]))];
  const total = shop?.total ?? 0, count = (shop?.count ?? 0) + (shop?.free ?? 0);

  return (
    <div ref={root} className="b5-all" style={{ "--ketchup": brand, "--on": light(brand) > 165 ? "#2a0907" : "#fff", "--ketchup-text": light(brand) > 150 ? `color-mix(in srgb, ${brand} 55%, #000)` : brand } as CSSProperties}>
      <style>{BURGER_CSS}</style>
      <div className={cn("b5", live && "live")}>
        <div className="b5-in">
          <header className="topbar"><div className="topbar__inner">
            <button type="button" className="home-link" aria-label="Bosh sahifa" onClick={() => home()}>{mark}{named}</button>
            <div className="topbar__zone">{zone ? <><Bike size={16} /> {zone}</> : null}</div>
            <button type="button" className="cartbtn cartbtn--help" aria-label="Biz bilan bog'lanish" onClick={() => shop && setSheet("contact")}><Headset size={22} /></button>
            <button type="button" className="cartbtn cartbtn--help" aria-label="Buyurtmalarim" onClick={() => shop && setSheet("orders")}><ClipboardList size={22} /></button>
            <button type="button" className="cartbtn" data-cart="" aria-label="Savat" onClick={() => shop?.openCart()}><ShoppingBag size={22} />{count ? <span key={count} className="cartbtn__badge">{count}</span> : null}</button>
          </div></header>

          {dish ? (
            <main className="pd">
              <nav className="crumbs" aria-label="Yo'l"><button type="button" onClick={() => home()}>Menyu</button><span aria-hidden>/</span><button type="button" onClick={() => home(doorOf(dish))}>{doorOf(dish)}</button></nav>
              <Dish key={dish.id} product={dish} cash={cash} cost={costOf(dish, extras)} old={oldOf(dish)} portion={sizeOf(dish)} pick={(name) => setSizes({ ...sizes, [dish.id]: name })} extras={extras} setExtras={setExtras} note={note(dish)} photo={photo(dish)} badge={badge(dish)} door={doorOf(dish)} perks={perks}
                qty={(key) => shop?.lines.find((line) => line.key === key)?.qty ?? 0} change={(key, by) => shop?.change(key, by)} add={(from) => plus(dish, from, extras)} cart={() => shop?.openCart()} />
              {goods.some((one) => doorOf(one) === doorOf(dish) && one !== dish) ? <section className="menu__section"><h2 className="menu__title">Yana {doorOf(dish).toLowerCase()}</h2><div className="grid">{goods.filter((one) => doorOf(one) === doorOf(dish) && one !== dish).slice(0, 8).map(card)}</div></section> : null}
            </main>
          ) : (
            <div className="home">
              <h1 className="sr-only">{facts.name}</h1>
              <Carousel banners={banners} live={live} name={facts.name} follow={follow} button={facts.button || "Buyurtma berish"} paused={Boolean(sheet)} />
              {doors.length > 1 ? <Tabs doors={doors} live={live} jump={(door) => live && jump(door)} root={root} /> : null}
              <main className="menu">
                {doors.map((door) => { const row = goods.filter((one) => doorOf(one) === door); return <section key={door} data-door={door} className="menu__section"><h2 className="menu__title">{door}<span className="menu__count">{row.length}</span></h2><div className="grid">{row.map(card)}</div></section>; })}
                {goods.length ? null : <div className="empty menu__none"><div className="empty__icon"><Hamburger size={34} /></div><p>Menyu tayyorlanmoqda. Taomlar tez orada shu yerda chiqadi.</p></div>}
              </main>
            </div>
          )}

          <footer className="foot" data-contact="">
            <span className="home-link">{logo.startsWith("/burger505/") ? <img src={logo} alt={facts.name} className="foot__logo" /> : <>{mark}{named}</>}</span>
            <ul className="foot__list">
              {facts.address ? <li><MapPin size={18} /><a href={map} target="_blank" rel="noopener">{facts.address}</a></li> : null}
              {known ? known.foot.map((line) => <li key={line}><Bike size={18} />{line}</li>) : null}
              {facts.phone ? <li><Phone size={18} /><a href={`tel:${facts.tel}`}>{facts.phone}</a></li> : null}
              {facts.telegram ? <li><Send size={18} /><a href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener">@{facts.telegram}</a></li> : null}
              {facts.instagram ? <li><InstagramIcon className="size-[18px]" /><a href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener">@{facts.instagram}</a></li> : null}
              {facts.hours ? <li><Clock size={18} />{facts.hours}</li> : null}
            </ul>
          </footer>
        </div>
      </div>

      {live && count ? <button type="button" className="cartbar" onClick={() => shop?.openCart()}><span key={count} className="cartbar__count">{count}</span><span>Savatni ko&apos;rish</span><b>{total ? cash(total) : ""}</b></button> : null}
      {live ? <Dock at={sheet === "orders" ? 1 : sheet === "contact" ? 3 : 0} count={count} go={[() => home(), () => setSheet("orders"), () => shop?.openCart(), () => setSheet("contact")]} /> : null}

      {sheet ? (
        <SheetBox label={sheet === "orders" ? "Buyurtmalarim" : "Biz bilan bog'lanish"} close={() => setSheet("")}>
          {sheet === "orders" ? (client.orders.length ? (
            <div className="hist">{client.orders.map((order) => (
              <article key={order.number + order.at}>
                <div><b>№{order.number}</b><small>{new Date(order.at).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}, {order.pickup ? "olib ketish" : "yetkazib berish"}</small></div>
                {order.items.map((item, index) => <div key={index}><span>{item.name}{item.meta ? ` (${item.meta})` : ""}</span><span>× {item.qty}</span></div>)}
                <div className="sum"><span>Jami</span><span>{cash(order.total)}</span></div>
                <button type="button" className="btn btn--ghost" onClick={() => { setSheet(""); shop?.refill(order.items); }}>Yana buyurtma berish</button>
              </article>
            ))}</div>
          ) : <div className="empty"><div className="empty__icon"><ClipboardList size={34} /></div><p>Hozircha buyurtmalar yo&apos;q. Birinchi buyurtmangiz shu yerda ko&apos;rinadi.</p><button type="button" className="btn" onClick={() => setSheet("")}>Menyuga qaytish</button></div>) : (
            <div className="contact__body">
              {facts.phone ? <a className="contact__row contact__row--main" href={`tel:${facts.tel}`}><span className="contact__icon"><Phone size={22} /></span><span><b>Qo&apos;ng&apos;iroq qilish</b><small>{facts.phone}</small></span></a> : null}
              {facts.telegram ? <a className="contact__row" href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener"><span className="contact__icon"><MessageCircle size={22} /></span><span><b>Telegramda yozish</b><small>@{facts.telegram}</small></span></a> : null}
              {facts.instagram ? <a className="contact__row" href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener"><span className="contact__icon"><InstagramIcon className="size-[22px]" /></span><span><b>Instagram</b><small>@{facts.instagram}</small></span></a> : null}
              {map ? <a className="contact__row" href={map} target="_blank" rel="noopener"><span className="contact__icon"><MapPin size={22} /></span><span><b>Manzilimiz</b><small>{facts.address}</small></span></a> : null}
              {facts.hours ? <p className="contact__hours"><Clock size={16} /> {facts.hours}</p> : null}
            </div>
          )}
        </SheetBox>
      ) : null}
    </div>
  );
}

/** Banners turn by themselves; they wait while touched, looked at with the keyboard or covered by a sheet. */
function Carousel({ banners, live, name, follow, button, paused }: { banners: Banner[]; live: boolean; name: string; follow: (to: string) => void; button: string; paused: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const hold = useRef(false);
  const [at, setAt] = useState(0);
  const slide = useCallback((index: number) => { const box = track.current; box?.scrollTo({ left: ((index + banners.length) % banners.length) * box.clientWidth, behavior: "smooth" }); }, [banners.length]);
  useEffect(() => {
    if (!live || paused || banners.length < 2 || window.matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const timer = setInterval(() => { const box = track.current; if (box && !hold.current && !document.hidden) slide(Math.round(box.scrollLeft / box.clientWidth) + 1); }, 5500);
    return () => clearInterval(timer);
  }, [live, paused, banners.length, slide]);
  if (!banners.length) return null;
  const long = (text: string) => Math.max(...text.split(/\s+/).map((word) => word.length));
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Bannerlar" onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; }} onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}>
      <div className="hero__track" ref={track} onScroll={(event) => setAt(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}>
        {banners.map((one, index) => (
          <button key={one.key} type="button" className="slide" aria-label={one.alt} tabIndex={index === at ? undefined : -1} onClick={() => follow(one.to)}>
            {one.image ? <img src={one.image} alt="" loading={index ? "lazy" : undefined} /> : (
              <span className={cn("bn", one.tone)} data-mark={name.slice(0, 3).toUpperCase()}>
                <span className="bn__t" style={{ background: "none", padding: 0, boxShadow: "none", borderRadius: 0, "--size": `${one.title === "2+1" ? 14 : Math.min(6.6, 52 / Math.max(7, long(one.title ?? "")), 96 / Math.max(14, (one.title ?? "").length))}cqw` } as CSSProperties}>
                  <b>{one.title}</b>{one.text ? <p>{one.text}</p> : null}{one.hot ? <em>{one.hot}</em> : null}<span>{button}</span>
                </span>
                {one.photo ? <span className="bn__p"><img src={one.photo} alt="" loading={index ? "lazy" : undefined} /></span> : null}
                {one.burst ? <span className="bn__b" style={{ "--bfg": one.tone === "ink" ? "var(--on)" : "var(--ink)" } as CSSProperties}><svg viewBox="0 0 100 100" aria-hidden><polygon points={BURST} fill={one.tone === "ink" ? "var(--ketchup)" : one.tone === "yel" ? "#fff" : "var(--cheddar)"} stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" /></svg><i>{one.burst}</i></span> : null}
              </span>
            )}
          </button>
        ))}
      </div>
      {banners.length > 1 ? <div className="hero__dots">{banners.map((one, index) => <button key={one.key} type="button" className={index === at ? "on" : undefined} aria-label={`${index + 1}-banner`} onClick={() => slide(index)}><span /></button>)}</div> : null}
    </section>
  );
}

function Tabs({ doors, live, jump, root }: { doors: string[]; live: boolean; jump: (door: string) => void; root: React.RefObject<HTMLDivElement | null> }) {
  const [on, setOn] = useState(doors[0]);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!live) return;
    let last = "";
    const spy = () => {
      let now = "";
      root.current?.querySelectorAll<HTMLElement>("[data-door]").forEach((one) => { if (!now || one.getBoundingClientRect().top < 200) now = one.dataset.door ?? ""; });
      if (!now || now === last) return;
      last = now;
      setOn(now);
      const box = row.current, button = box && [...box.children].find((one) => (one as HTMLElement).dataset.to === now) as HTMLElement | undefined;
      if (box && button) box.scrollTo({ left: button.offsetLeft - box.offsetLeft - box.clientWidth / 2 + button.offsetWidth / 2, behavior: "smooth" });
    };
    window.addEventListener("scroll", spy, { passive: true });
    return () => window.removeEventListener("scroll", spy);
  }, [live, root]);
  return <nav className="tabs" aria-label="Kategoriyalar"><div className="tabs__inner" ref={row}>{doors.map((door) => <button key={door} type="button" data-to={door} aria-current={door === on || undefined} className={cn("tab", door === on && "tab--active")} onClick={() => jump(door)}><DoorIcon door={door} />{door}</button>)}</div></nav>;
}

function Dish({ product, cash, cost, old, portion, pick, extras, setExtras, note, photo, badge, door, perks, qty, change, add, cart }: { product: Product; cash: (sum: number) => string; cost: number; old: number; portion?: string; pick: (name: string) => void; extras: string[]; setExtras: (list: string[]) => void; note: string; photo: ReactNode; badge: ReactNode; door: string; perks: [LucideIcon, string][]; qty: (key: string) => number; change: (key: string, by: number) => void; add: (from: Element | null) => void; cart: () => void }) {
  const frame = useRef<HTMLDivElement>(null);
  // The extras of the dish seen before are not carried over.
  useEffect(() => { const drop = requestAnimationFrame(() => setExtras([])); return () => cancelAnimationFrame(drop); }, [setExtras]);
  const key = lineKey({ id: product.id, portion, ...(extras.length ? { extras } : {}) }), inCart = qty(key);
  return (
    <div className="pd__grid">
      <div className="pd__img" ref={frame}>{photo}{badge}</div>
      <div className="pd__info">
        <p className="pd__cat"><DoorIcon door={door} /> {door}</p>
        <h1 className="pd__title">{product.name}</h1>
        {note ? <p className="pd__desc">{note}</p> : null}
        {product.volume ? <p className="pd__desc">{product.volume}</p> : null}
        {(product.portions?.length ?? 0) > 1 ? <fieldset className="pd__sizes"><legend>O&apos;lchamni tanlang</legend>{product.portions!.map((one) => <button key={one.name} type="button" className={cn("pd__size", one.name === portion && "on")} aria-pressed={one.name === portion} onClick={() => pick(one.name)}><b>{one.name}</b><span>{cash(portionPrice(product, one))}</span></button>)}</fieldset> : null}
        {product.extras?.length ? <fieldset className="extras"><legend>Qo&apos;shimchalar</legend>{product.extras.map((one) => <label key={one.name}><input type="checkbox" checked={extras.includes(one.name)} onChange={(event) => setExtras(event.target.checked ? [...extras, one.name] : extras.filter((name) => name !== one.name))} />{one.name}<b>{one.price ? `+${cash(one.price)}` : "Bepul"}</b></label>)}</fieldset> : null}
        <div className="pd__buy" data-good={product.stock <= 0 ? product.id : undefined}>
          <span key={cost} className="pd__price">{cost ? cash(cost) : "Narxini so'rang"}{old ? <> <s style={{ fontSize: 16, opacity: 0.6 }}>{cash(old)}</s></> : null}</span>
          {inCart ? <div className="pd__incart"><Step big name={product.name} qty={inCart} less={() => change(key, -1)} more={() => change(key, 1)} /><button type="button" className="btn btn--ghost" onClick={cart}>Savatni ochish</button></div> : <button type="button" className="btn" onClick={() => add(frame.current)}><ShoppingBag size={20} /> {product.offline ? "Qo'ng'iroq qilish" : "Savatga qo'shish"}</button>}
        </div>
        <ul className="pd__perks">{perks.map(([Icon, text]) => <li key={text}><Icon size={18} /> {text}</li>)}</ul>
      </div>
    </div>
  );
}

function SheetBox({ label, close, children }: { label: string; close: () => void; children: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = box.current;
    node?.showModal();
    const page = document.documentElement, was = page.style.overflow;
    page.style.overflow = "hidden";
    return () => { page.style.overflow = was; node?.close(); };
  }, []);
  return <dialog ref={box} className="sheet" aria-label={label} onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}><div className="sheet__head"><h2>{label}</h2><button type="button" className="x" aria-label="Yopish" onClick={close}><X size={20} /></button></div>{children}</dialog>;
}

const NAV: [string, LucideIcon][] = [["Menyu", Hamburger], ["Buyurtmalar", ClipboardList], ["Savat", ShoppingBag], ["Aloqa", Headset]];
/** The glass menu of a phone: tapped or slid along; it draws in while the page goes down. */
function Dock({ at, count, go }: { at: number; count: number; go: (() => void)[] }) {
  const bar = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [drag, setDrag] = useState<number | null>(null);
  const [mini, setMini] = useState(false);
  const [lens, setLens] = useState<{ src: string; w: number; h: number } | null>(null);
  useEffect(() => {
    let last = window.scrollY;
    const run = () => { const y = window.scrollY; if (Math.abs(y - last) > 8) setMini(y > last && y > 100); last = y; };
    window.addEventListener("scroll", run, { passive: true });
    return () => window.removeEventListener("scroll", run);
  }, []);
  // The edge bends what lies behind it where the browser can do that (Chromium); elsewhere the glass is only blurred.
  useEffect(() => {
    const node = bar.current;
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    if (!node || !brands?.some((one) => one.brand === "Chromium")) return;
    const watch = new ResizeObserver(() => {
      const w = node.offsetWidth, h = node.offsetHeight, canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), pen = w && h ? canvas.getContext("2d") : null;
      if (!pen) return;
      const map = pen.createImageData(w, h), radius = h / 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const dx = x + 0.5 - Math.max(radius, Math.min(w - radius, x + 0.5)), dy = y + 0.5 - radius, far = Math.hypot(dx, dy) || 1, bend = Math.max(0, 1 - Math.max(0, radius - far) / 20) ** 2;
        map.data.set([128 - (dx / far) * bend * 127, 128 - (dy / far) * bend * 127, 128, 255], (y * w + x) * 4);
      }
      pen.putImageData(map, 0, 0);
      setLens({ src: canvas.toDataURL(), w, h });
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, []);
  const place = (x: number) => { const box = bar.current!.getBoundingClientRect(); return Math.max(0, Math.min(3, (x - box.left - 4) / ((box.width - 8) / 4) - 0.5)); };
  const end = (event: React.PointerEvent) => {
    if (start.current === null) return;
    start.current = null;
    setDrag(null);
    if (moved.current && event.type === "pointerup") go[Math.round(place(event.clientX))]();
  };
  const now = drag ?? at;
  return (
    <div className={cn("dock", mini && drag === null && "dock--mini")}>
      {lens ? <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}><filter id="b5-lens" x="0" y="0" width={lens.w} height={lens.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feImage href={lens.src} x="0" y="0" width={lens.w} height={lens.h} result="m" preserveAspectRatio="none" /><feDisplacementMap in="SourceGraphic" in2="m" scale="46" xChannelSelector="R" yChannelSelector="G" /></filter></svg> : null}
      <nav ref={bar} aria-label="Pastki panel" className={cn("glass", drag !== null && "glass--drag")} style={lens ? { backdropFilter: "blur(5px) url(#b5-lens) saturate(180%) brightness(1.08)" } : undefined}
        onPointerDown={(event) => { start.current = event.clientX; moved.current = false; setMini(false); }}
        onPointerMove={(event) => { if (start.current === null) return; if (!moved.current && Math.abs(event.clientX - start.current) > 7) { moved.current = true; event.currentTarget.setPointerCapture(event.pointerId); } if (moved.current) setDrag(place(event.clientX)); }}
        onPointerUp={end} onPointerCancel={end} onClickCapture={(event) => { if (moved.current) { event.stopPropagation(); moved.current = false; } }}>
        <span className="glass__lens" style={{ transform: `translateX(${now * 100}%)` }} />
        {NAV.map(([label, Icon], index) => <button key={label} type="button" data-cart={index === 2 ? "" : undefined} className={Math.round(now) === index ? "on" : undefined} onClick={go[index]}><Icon size={24} /><span>{label}</span>{index === 2 && count ? <span key={count} className="glass__badge">{count}</span> : null}</button>)}
      </nav>
    </div>
  );
}
