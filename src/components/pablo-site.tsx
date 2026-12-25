"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Banknote, Clock, Heart, House, MapPin, Minus, Phone, Plus, ReceiptText, Search, Send, ShoppingCart, UserRound, Utensils, X, type LucideIcon } from "lucide-react";
import { useShop } from "./shop";
import { InstagramIcon } from "./brand-icons";
import { PAY, rulesOf } from "@/lib/checkout";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { colorsOf, lineKey, needsChoice, portionPrice, priceOf, sizesOf } from "@/lib/goods";
import { PABLO_CATS } from "@/lib/pablo";
import { PABLO_CSS } from "@/lib/pablo-css";
import { phoneField } from "@/lib/phone";
import { findPlain } from "@/lib/scents";
import { clientStore, NO_CLIENT, patchClient } from "@/lib/xaridor";
import { cn } from "@/lib/cn";

/**
 * The "Pablo" design: the Pablo restaurant's site as it is, with the owner's name, contacts and dishes.
 * The whole menu on one page, the visitor's orders and details on two more; the basket is the shop's own.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type View = "home" | "buyurtmalar" | "profil";
const VIEWS: View[] = ["buyurtmalar", "profil"];
const favStore = deviceStore<Record<string, string[]>>("saytstudio-sevimli-v1", {});
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };

const readable = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "ff9f1c";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 140 ? "#000" : "#fff";
};
/** The pictures that came with the design have a white background; the owner's own photos fill the frame. */
const own = (src: string) => (src.startsWith("/pablo/") ? undefined : "own");
const costOf = (product: Product) => (product.hidePrice ? 0 : product.portions?.length ? Math.min(...product.portions.map((one) => portionPrice(product, one))) : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);

function Picture({ product, logo, lazy }: { product: Product; logo: string; lazy?: boolean }) {
  return product.image
    ? <div className="pic"><img src={product.image} alt="" loading={lazy ? "lazy" : undefined} decoding="async" className={own(product.image)} /></div>
    : <div className="pic no">{logo ? <img src={logo} alt="" /> : <Utensils className="ic" aria-hidden />}</div>;
}
function Step({ qty, less, more, className, min = 0 }: { qty: number; less: () => void; more: () => void; className?: string; min?: number }) {
  return <div className={cn("step", className)}><button type="button" aria-label="Kamaytirish" disabled={qty <= min} onClick={less}><Minus className="ic" /></button><b>{qty}</b><button type="button" aria-label="Ko'paytirish" onClick={more}><Plus className="ic" /></button></div>;
}

export function PabloSite({ site, live, editing }: { site: Site; live?: boolean; editing?: boolean }) {
  const shop = useShop();
  const facts = useMemo(() => factsOf(site), [site]);
  const header = site.sections.find((section) => section.type === "header")?.data.logoImage;
  const logo = facts.logo || (typeof header === "string" && header.startsWith("/pablo/") ? header : "");
  const rules = rulesOf(site.style);
  const cash = (sum: number) => money(sum, facts.currency);
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const doors = useMemo(() => [...new Set(goods.map((product) => product.category || "Boshqa"))], [goods]);
  const doorPhoto = (door: string) => PABLO_CATS[door] ?? goods.find((one) => (one.category || "Boshqa") === door && one.image)?.image ?? "";

  /* views: on the site itself the address keeps them, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash.slice(1) : ""), () => "");
  const [inner, setInner] = useState<View>("home");
  const view = live ? VIEWS.find((one) => one === hash) ?? "home" : inner;
  const go = (at: View) => {
    if (editing) return;
    if (!live) { setInner(at); return; }
    if (at === view) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (at === "home") { window.history.pushState(null, "", window.location.pathname + window.location.search); window.dispatchEvent(new PopStateEvent("popstate")); }
    else window.location.assign(`#${at}`);
  };
  const before = useRef(view);
  useEffect(() => {
    if (!live || before.current === view) return;
    before.current = view;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [live, view]);

  /* what this visitor left here before */
  const slug = shop?.slug ?? "";
  const client = clientStore.use()[slug] ?? NO_CLIENT;
  const pickup = rules.pickup && (client.pickup ?? !rules.delivery);
  const likes = favStore.use();
  const liked = likes[facts.name] ?? [];
  const like = (id: string) => { const all = favStore.read(); const list = all[facts.name] ?? []; favStore.write({ ...all, [facts.name]: list.includes(id) ? list.filter((one) => one !== id) : [...list, id] }); };

  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const [onlyLiked, setOnlyLiked] = useState(false);
  const [dish, setDish] = useState<Product | null>(null);
  const [asking, setAsking] = useState(false);
  const words = findPlain(query).split(/\s+/).filter(Boolean);
  const shown = goods.filter((one) => (!onlyLiked || liked.includes(one.id)) && words.every((word) => findPlain([one.name, one.category, one.description].join(" ")).includes(word)));

  /* the category on the screen is marked, its button is kept in sight */
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState("");
  const count = shown.length;
  useEffect(() => {
    const box = list.current;
    if (!live || !box || view !== "home") return;
    const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const door = (entry.target as HTMLElement).dataset.door ?? "";
      setNear(door);
      const row = bar.current;
      const button = row && [...row.querySelectorAll<HTMLElement>("[data-to]")].find((one) => one.dataset.to === door);
      if (row && button) row.scrollTo({ left: button.offsetLeft - row.clientWidth / 2 + button.offsetWidth / 2, behavior: "smooth" });
    }), { rootMargin: "-28% 0px -68% 0px" });
    box.querySelectorAll("section").forEach((one) => watch.observe(one));
    return () => watch.disconnect();
  }, [live, view, count]);
  const jump = (door: string) => {
    if (!live) return;
    setOnlyLiked(false); setQuery(""); setSearching(false);
    requestAnimationFrame(() => requestAnimationFrame(() => [...(list.current?.querySelectorAll<HTMLElement>("section") ?? [])].find((one) => one.dataset.door === door)?.scrollIntoView({ behavior: "smooth" })));
  };

  const qtyOf = (id: string) => (shop?.lines ?? []).filter((line) => line.product.id === id).reduce((sum, line) => sum + line.qty, 0);
  /** Sizes and colours are chosen in the shop's own window. */
  const show = (product: Product) => { if (!shop) return; if (sizesOf(product).length || colorsOf(product).length) shop.add(product); else setDish(product); };
  const plus = (product: Product) => { if (!shop) return; if (product.offline || !needsChoice(product)) shop.add(product); else show(product); };

  const card = (one: Product) => {
    const qty = qtyOf(one.id);
    const cost = costOf(one);
    const key = lineKey({ id: one.id });
    return (
      <article key={one.id} data-good={one.id} className="card">
        <div className="shot">
          <Picture product={one} logo={logo} lazy />
          <button type="button" className="fav" aria-pressed={liked.includes(one.id)} aria-label={`Sevimlilar: ${one.name}`} onClick={() => like(one.id)}><Heart className="ic" /></button>
          {qty && !needsChoice(one)
            ? <Step qty={qty} className="add" less={() => shop?.change(key, -1)} more={() => shop?.change(key, 1)} />
            : <button type="button" className="add" aria-label={`Savatga qo'shish: ${one.name}`} onClick={() => plus(one)}><Plus className="ic" />{qty ? <em>{qty}</em> : null}</button>}
        </div>
        <button type="button" className="open" onClick={() => show(one)}>
          <span className="price">{cost ? `${cash(cost)}${one.portions?.length || one.from ? "dan" : ""}` : "Narxini so'rang"}{cost && !one.portions?.length && cost < one.price ? <s>{cash(one.price)}</s> : null}</span>
          <span className="name">{one.name}</span>
          {one.volume ? <span className="g">{one.volume}</span> : null}
        </button>
      </article>
    );
  };
  const empty = (Icon: LucideIcon, title: string, text: string, menu?: boolean) => <div className="empty"><Icon className="ic" aria-hidden /><h2>{title}</h2><p>{text}</p>{menu ? <button type="button" className="btn" onClick={() => go("home")}>Menyuga o&apos;tish</button> : null}</div>;

  const mode = pickup ? "Olib ketish" : "Yetkazib berish";
  const place = pickup ? facts.address || "Manzilimiz" : client.address || "Manzilni kiriting";
  const both = rules.delivery && rules.pickup;
  const setPickup = (value: boolean) => { if (shop) patchClient(slug, { pickup: value }); };
  const seg = both ? <div className="seg" role="group" aria-label="Olish usuli">{([[true, "Olib ketish"], [false, "Yetkazib berish"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={pickup === value} onClick={() => setPickup(value)}>{label}</button>)}</div> : null;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}`;
  const mark = <>{logo ? <img src={logo} alt="" /> : <i aria-hidden>{facts.name.slice(0, 1).toUpperCase()}</i>}<b>{facts.name}</b></>;
  const branches: ReactNode = (rules.points?.length ? rules.points : facts.address ? [{ name: facts.name, address: facts.address }] : []).map((one) => <a key={one.name + one.address} className="info" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${one.address}`)}`} target="_blank" rel="noopener"><MapPin className="ic" /><span>{one.name}<small>{one.address}</small></span></a>);

  return (
    <div className="pb-all" style={{ "--brand": site.style.primary, "--on": readable(site.style.primary) } as React.CSSProperties}>
      <style>{PABLO_CSS}</style>
      <div className={cn("pb", live && "live")}>
        <div className={cn("in", readable(site.style.primary) === "#fff" && "dark")}>
          <header className="top">
            {searching ? (
              <div className="wrap srch">
                <button type="button" className="logo d" aria-label={facts.name} onClick={() => go("home")}>{mark}</button>
                <input autoFocus className="search" type="search" enterKeyHint="search" placeholder="Taom qidirish" aria-label="Taom qidirish" value={query} onChange={(event) => { setQuery(event.target.value); if (live) window.scrollTo({ top: 0, behavior: "instant" }); }} />
                <button type="button" className="pill sq" aria-label="Qidiruvni yopish" onClick={() => { setSearching(false); setQuery(""); }}><X className="ic" /></button>
              </div>
            ) : (
              <div className="wrap">
                <button type="button" className="logo" aria-label={facts.name} onClick={() => go("home")}>{mark}</button>
                {seg ? <div className="d">{seg}</div> : null}
                <button type="button" className="pill addr d" onClick={() => shop && setAsking(true)}><MapPin className="ic" /><span>{place}</span></button>
                <button type="button" className="where" onClick={() => shop && setAsking(true)}><b>{facts.name}</b><span>{mode}: {place}</span></button>
                <div className="sp d" />
                <button type="button" className="pill sq" aria-label="Qidirish" onClick={() => { if (editing) return; if (view !== "home") go("home"); setSearching(true); }}><Search className="ic" /></button>
                <button type="button" className="pill main d" aria-label="Savat" onClick={() => shop?.openCart()}><ShoppingCart className="ic" />{cash(shop?.total ?? 0)}</button>
                <button type="button" className="pill d2" onClick={() => go("buyurtmalar")}>Buyurtmalar</button>
                <button type="button" className="pill sq d" aria-label="Profil" onClick={() => go("profil")}><UserRound className="ic" /></button>
              </div>
            )}
          </header>

          <main>
            {view === "home" ? (
              <>
                <h1 className="sr-only">{facts.name}</h1>
                {goods.length ? (
                  <div className="cats"><div className="wrap" ref={bar}>
                    <button type="button" className="cat" aria-pressed={onlyLiked} onClick={() => setOnlyLiked(!onlyLiked)}><Heart className="ic" />Sevimlilar</button>
                    {doors.map((door) => <button key={door} type="button" data-to={door} className="cat" aria-current={!onlyLiked && (near && doors.includes(near) ? near : doors[0]) === door} onClick={() => jump(door)}>{doorPhoto(door) ? <img src={doorPhoto(door)} alt="" className={own(doorPhoto(door))} /> : null}{door}</button>)}
                  </div></div>
                ) : null}
                <div ref={list}>
                  {doors.map((door) => { const row = shown.filter((one) => (one.category || "Boshqa") === door); return row.length ? <section key={door} data-door={door} className="c"><div className="wrap"><h2>{door}</h2><div className="grid">{row.map(card)}</div></div></section> : null; })}
                  {!goods.length ? empty(Utensils, "Menyu tayyorlanmoqda", "Taomlar tez orada shu yerda chiqadi.") : shown.length ? null : onlyLiked && !words.length ? empty(Heart, "Sevimlilar hali yo'q", "Yoqqan taomdagi yurakchani bosing.") : empty(Search, "Hech narsa topilmadi", "Boshqa nom bilan qidirib ko'ring.")}
                </div>
              </>
            ) : view === "buyurtmalar" ? (
              <div className="wrap page">
                <h1>Buyurtmalar</h1>
                {client.orders.length ? client.orders.map((order) => (
                  <div key={order.number + order.at} className="box order">
                    <div className="row" style={{ paddingTop: 0 }}><strong>№{order.number}<small>{new Date(order.at).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}</small></strong><span>{order.pickup ? "Olib ketish" : "Yetkazib berish"}</span></div>
                    {order.items.map((item, index) => <div key={index} className="row"><span>{item.name}{item.meta ? <small>{item.meta}</small> : null}</span><span>× {item.qty}</span></div>)}
                    <div className="row t"><span>Jami</span><span>{cash(order.total)}</span></div>
                    <button type="button" className="btn alt" onClick={() => shop?.refill(order.items)}>Yana buyurtma berish</button>
                  </div>
                )) : empty(ReceiptText, "Buyurtmalar hali yo'q", "Birinchi buyurtmangiz shu yerda ko'rinadi.", true)}
              </div>
            ) : (
              <div className="wrap page">
                <h1>Profil</h1>
                <div className="cols">
                  <Details client={client} save={(next) => { if (shop) { patchClient(slug, next); shop.say("Saqlandi"); } }} />
                  <div className="box">
                    <h2>Filial va aloqa</h2>
                    {branches}
                    {facts.phone ? <a className="info" href={`tel:${facts.tel}`}><Phone className="ic" /><span>{facts.phone}</span></a> : null}
                    {facts.telegram ? <a className="info" href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener"><Send className="ic" /><span>@{facts.telegram}</span></a> : null}
                    {facts.instagram ? <a className="info" href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener"><InstagramIcon className="ic" /><span>@{facts.instagram}</span></a> : null}
                    {facts.hours ? <div className="info"><Clock className="ic" /><span>{facts.hours}</span></div> : null}
                    <div className="info"><Banknote className="ic" /><span>To&apos;lov: {rules.pay.map((one) => PAY[one].toLowerCase()).join(", ") || "karta"}</span></div>
                  </div>
                </div>
              </div>
            )}
          </main>

          <footer className="foot" data-contact="">
            <div className="wrap">
              <span className="logo">{mark}</span>
              {facts.phone ? <a href={`tel:${facts.tel}`}>{facts.phone}</a> : null}
              {facts.telegram ? <a href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener">Telegram</a> : null}
              {facts.instagram ? <a href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener">Instagram</a> : null}
              {facts.address ? <a href={map} target="_blank" rel="noopener">{facts.address}</a> : null}
              {facts.hours ? <span>{facts.hours}</span> : null}
              {facts.text ? <p>{facts.text}</p> : null}
            </div>
          </footer>
        </div>
      </div>

      {dish ? <Dialog label={dish.name} close={() => setDish(null)}><Dish key={dish.id} product={dish} logo={logo} cash={cash} close={() => setDish(null)} /></Dialog> : null}
      {asking ? (
        <Dialog small label={mode} close={() => setAsking(false)}>
          <form onSubmit={(event) => { event.preventDefault(); const address = new FormData(event.currentTarget).get("manzil"); if (typeof address === "string") patchClient(slug, { address: address.trim() }); setAsking(false); }}>
            <h2>{mode}</h2>
            {seg}
            {pickup ? <div style={{ marginBottom: 12 }}>{branches}</div> : <label className="f">Yetkazib berish manzili<textarea name="manzil" rows={2} autoComplete="street-address" placeholder="Ko'cha, uy, kirish, qavat, mo'ljal" defaultValue={client.address} /></label>}
            <button type="submit" className="btn">Saqlash</button>
          </form>
        </Dialog>
      ) : null}
      {live && !editing ? (
        <Dock at={{ home: 0, buyurtmalar: 2, profil: 3 }[view]} items={[["Asosiy", House, () => go("home")], ["Savat", ShoppingCart, () => shop?.openCart(), shop?.count], ["Buyurtmalar", ReceiptText, () => go("buyurtmalar")], ["Profil", UserRound, () => go("profil")]]} />
      ) : null}
    </div>
  );
}

/** The glass menu at the foot of the phone page: tapped, or slid along with a finger. */
function Dock({ at, items }: { at: number; items: [label: string, icon: LucideIcon, run: () => void, badge?: number][] }) {
  const nav = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [drag, setDrag] = useState<number | null>(null);
  const [lens, setLens] = useState<{ src: string; w: number; h: number } | null>(null);
  const place = (x: number) => { const box = nav.current!.getBoundingClientRect(); return Math.min(items.length - 1, Math.max(0, (x - box.left - 4) / ((box.width - 8) / items.length) - 0.5)); };
  const end = (event: React.PointerEvent) => {
    if (start.current === null) return;
    start.current = null;
    setDrag(null);
    if (moved.current && event.type === "pointerup") items[Math.round(place(event.clientX))][2]();
  };
  // The edge bends what lies behind it where the browser can do that (Chromium); elsewhere the glass is only blurred.
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    if (!brands?.some((one) => one.brand === "Chromium")) return;
    const build = () => {
      const w = nav.current?.offsetWidth ?? 0, h = nav.current?.offsetHeight ?? 0;
      const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
      const pen = w && h ? canvas.getContext("2d") : null;
      if (!pen) return;
      const map = pen.createImageData(w, h), radius = h / 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const dx = x - Math.min(w - radius, Math.max(radius, x)), dy = y - radius, far = Math.hypot(dx, dy) || 1;
        const bend = Math.min(1, Math.max(0, 1 - (radius - far) / 18)) ** 2;
        map.data.set([128 - (dx / far) * bend * 127, 128 - (dy / far) * bend * 127, 128, 255], (y * w + x) * 4);
      }
      pen.putImageData(map, 0, 0);
      setLens({ src: canvas.toDataURL(), w, h });
    };
    build();
    window.addEventListener("resize", build);
    return () => window.removeEventListener("resize", build);
  }, []);
  return (
    <>
      {lens ? <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}><filter id="pb-lens" x="0" y="0" width={lens.w} height={lens.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feImage href={lens.src} width={lens.w} height={lens.h} result="m" /><feDisplacementMap in="SourceGraphic" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G" /></filter></svg> : null}
      <nav
        ref={nav} aria-label="Menyu" className={cn("pb-dock", lens && "bend", drag !== null && "drag")}
        onPointerDown={(event) => { start.current = event.clientX; moved.current = false; }}
        onPointerMove={(event) => {
          if (start.current === null) return;
          if (!moved.current && Math.abs(event.clientX - start.current) > 8) { moved.current = true; event.currentTarget.setPointerCapture(event.pointerId); }
          if (moved.current) setDrag(place(event.clientX));
        }}
        onPointerUp={end} onPointerCancel={end}
        onClickCapture={(event) => { if (moved.current) { event.stopPropagation(); moved.current = false; } }}
      >
        <i style={{ transform: `translateX(${(drag ?? at) * 100}%)` }} />
        {items.map(([label, Icon, run, badge], index) => <button key={label} type="button" aria-current={index === (drag === null ? at : Math.round(drag)) ? "page" : undefined} onClick={run}><Icon className="ic" />{label}{badge ? <b>{badge}</b> : null}</button>)}
      </nav>
    </>
  );
}

function Dialog({ label, small, close, children }: { label: string; small?: boolean; close: () => void; children: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = box.current;
    node?.showModal();
    const root = document.documentElement;
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = was; node?.close(); };
  }, []);
  return <dialog ref={box} aria-label={label} className={cn("pb-dlg", small && "sm")} onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}><button type="button" className="x" aria-label="Yopish" onClick={close}><X className="ic" /></button>{children}</dialog>;
}

/** One dish: what is in it, its size and extras, how many. */
function Dish({ product, logo, cash, close }: { product: Product; logo: string; cash: (sum: number) => string; close: () => void }) {
  const shop = useShop();
  const [portion, setPortion] = useState(product.portions?.[0]?.name);
  const [extras, setExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const cost = product.hidePrice ? 0 : priceOf(product, { portion, extras })?.price ?? 0;
  const put = () => {
    close();
    if (product.offline) shop?.add(product);
    else shop?.put(product, { ...(portion ? { portion } : {}), ...(extras.length ? { extras } : {}) }, qty);
  };
  return (
    <div className="pd">
      <Picture product={product} logo={logo} />
      <div className="txt">
        <h2>{product.name}</h2>
        {product.volume ? <span className="g">{product.volume}</span> : null}
        {product.description ? <p>{product.description}</p> : null}
        {product.prep ? <span className="g">Tayyorlash: {product.prep}</span> : null}
        {product.portions?.length ? <fieldset><legend>Hajmi</legend>{product.portions.map((one) => <label key={one.name} className="opt"><input type="radio" name="hajm" checked={portion === one.name} onChange={() => setPortion(one.name)} /><span>{one.name}</span>{cash(portionPrice(product, one))}</label>)}</fieldset> : null}
        {product.extras?.length ? <fieldset><legend>Qo&apos;shimchalar</legend>{product.extras.map((one) => <label key={one.name} className="opt"><input type="checkbox" checked={extras.includes(one.name)} onChange={(event) => setExtras(event.target.checked ? [...extras, one.name] : extras.filter((name) => name !== one.name))} /><span>{one.name}</span>{one.price ? `+${cash(one.price)}` : "Bepul"}</label>)}</fieldset> : null}
        <div className="buy">
          {product.offline ? null : <Step qty={qty} min={1} less={() => setQty(qty - 1)} more={() => setQty(Math.min(99, qty + 1))} />}
          <button type="button" className="btn" onClick={put}><span>{product.offline ? "Qo'ng'iroq qilish" : "Savatga qo'shish"}</span>{cost && !product.offline ? <span>{cash(cost * qty)}</span> : null}</button>
        </div>
      </div>
    </div>
  );
}

function Details({ client, save }: { client: { name: string; phone: string; address: string }; save: (next: { name: string; phone: string; address: string }) => void }) {
  const [form, setForm] = useState({ name: client.name, phone: client.phone, address: client.address });
  return (
    <form className="box" onSubmit={(event) => { event.preventDefault(); save({ name: form.name.trim(), phone: form.phone, address: form.address.trim() }); }}>
      <h2>Mening ma&apos;lumotlarim</h2>
      <label className="f">Ism<input autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
      <label className="f">Telefon raqami<input autoComplete="tel" {...phoneField(form.phone, (phone) => setForm((old) => ({ ...old, phone })))} /></label>
      <label className="f">Yetkazib berish manzili<textarea rows={2} autoComplete="street-address" placeholder="Ko'cha, uy, kirish, qavat, mo'ljal" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label>
      <button type="submit" className="btn">Saqlash</button>
    </form>
  );
}
