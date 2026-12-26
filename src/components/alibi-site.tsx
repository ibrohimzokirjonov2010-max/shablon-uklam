"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowLeft, Box, Footprints, House, ImageIcon, Phone, Ruler, Send, Shirt, ShoppingBag, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { useShop } from "./shop";
import { createPortal } from "react-dom";
import { InstagramIcon } from "./brand-icons";
import { ALIBI_CSS } from "@/lib/alibi-css";
import { ALIBI_ASK, hexOf, SAMPLE_SHOE, sizeFromFoot, type ShopFacts } from "@/lib/alibi";
import { PAY, rulesOf } from "@/lib/checkout";
import { factsOf } from "@/lib/design-bind";
import { deviceStore } from "@/lib/device";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { colorsOf, sizesOf } from "@/lib/goods";
import { cleanPhone, phoneField } from "@/lib/phone";
import { findPlain } from "@/lib/scents";
import type { Fitting, Handle, Side, Who } from "@/lib/shoe3d";
import { cn } from "@/lib/cn";

/**
 * The "Alibi" design: the Alibi Store site as it is, with the owner's name, contacts and goods.
 * Four views (home, catalogue, one pair, fitting); the basket and the stock are the shop's own. 3D is loaded only when it is seen.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type View = { at: "home" | "katalog" | "juftlik" | "kiydirish"; key: string };
/** One model with its colours: products of the same brand and name. */
type Model = { key: string; brand: string; name: string; items: Product[] };
type Pick = { q: string; kim: string; brend: string; razmer: string; sort: string };
const NONE: Pick = { q: "", kim: "", brend: "", razmer: "", sort: "" };

const footStore = deviceStore<{ mm: number }>("saytstudio-oyoq-v1", { mm: 255 });
const readView = (hash: string): View => {
  const [, at, key = ""] = /^#(katalog|juftlik|kiydirish)(?:-(.+))?$/.exec(hash) ?? [];
  let plain = key;
  try { plain = decodeURIComponent(key); } catch { /* buzilgan manzil */ }
  return at ? { at: at as View["at"], key: plain } : { at: "home", key: "" };
};
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const spot = new Map<"y", number>();
const readable = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "111113";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 165 ? "#14161f" : "#fff";
};
const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
/** The brand is said once, also when the owner wrote it into the name. */
const shortOf = (one: { brand?: string; name: string }) => (one.brand && one.name.toLowerCase().startsWith(`${one.brand.toLowerCase()} `) ? one.name.slice(one.brand.length + 1) : one.name);
const nameOf = (one: { brand?: string; name: string }) => [one.brand, shortOf(one)].filter(Boolean).join(" ");
const colorName = (product: Product) => product.colors?.[0] ?? "";
/** Pieces left of one size: the count of the size where it is kept, else of the whole product. */
const leftOfSize = (product: Product, size: string, color?: string) => {
  if (product.stock <= 0) return 0;
  const rows = (product.variants ?? []).filter((one) => one.size === size && (!color || one.color === color));
  return rows.length ? rows.reduce((sum, one) => sum + one.stock, 0) : product.stock;
};
const sizesIn = (product: Product) => (product.sizes ?? []).filter((size) => leftOfSize(product, size) > 0);
const bySize = (a: string, b: string) => (parseFloat(a) || 999) - (parseFloat(b) || 999) || a.localeCompare(b);

function useGl() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => { const frame = requestAnimationFrame(() => { try { const gl = document.createElement("canvas").getContext("webgl2"); setOk(Boolean(gl)); gl?.getExtension("WEBGL_lose_context")?.loseContext(); } catch { setOk(false); } }); return () => cancelAnimationFrame(frame); }, []);
  return ok;
}

/** `rich`: a big preview, where the shoe may turn; small ones only show its picture. */
export function AlibiSite({ site, live: shipped, rich, onText }: { site: Site; live?: boolean; rich?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  // The small previews of the wizard have no shop around them: they are only a picture.
  const alive = Boolean(shipped && shop && !editing), live = alive;
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const rules = rulesOf(site.style);
  const cash = (sum: number) => money(sum, facts.currency);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): ShopFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as ShopFacts) : null; } catch { return null; } }, [contact.salon]);
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const models = useMemo(() => {
    const found = new Map<string, Model>();
    for (const one of goods) {
      // Only pairs with one named colour are gathered; the rest stand by themselves.
      const key = one.colors?.length === 1 ? findPlain(nameOf(one)) : one.id;
      const model = found.get(key);
      if (model) model.items.push(one); else found.set(key, { key, brand: one.brand ?? "", name: one.name, items: [one] });
    }
    return [...found.values()];
  }, [goods]);
  const brands = useMemo(() => { const count = new Map<string, number>(); for (const one of models) if (one.brand) count.set(one.brand, (count.get(one.brand) ?? 0) + 1); return [...count].sort((a, b) => b[1] - a[1]); }, [models]);
  const doors = useMemo(() => [...new Set(goods.map((one) => one.category).filter(Boolean))], [goods]);
  const turned = useMemo(() => goods.filter((one) => one.model), [goods]);
  const star = turned.find((one) => one.featured) ?? turned[0];

  /* views: on the site itself the address keeps them, so "back" works; in a preview they are only remembered */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const [inner, setInner] = useState<View>({ at: "home", key: "" });
  const view = live ? readView(hash) : inner;
  const [pick, setPick] = useState<Pick>(NONE);
  const open = (at: View["at"], key = "") => {
    if (editing) return;
    if (!live) { setInner({ at, key }); return; }
    if (view.at === "home") spot.set("y", window.scrollY);
    if (at === "home") {
      spot.set("y", 0);
      if (view.at === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      window.history.pushState(null, "", window.location.pathname + window.location.search);
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else window.location.assign(`#${at}${key ? `-${encodeURIComponent(key)}` : ""}`);
  };
  const catalogue = (next: Partial<Pick> = {}) => { setPick({ ...NONE, ...next }); open("katalog"); };
  const place = `${view.at}-${view.key}`;
  const before = useRef(place);
  useEffect(() => {
    if (!live || before.current === place) return;
    before.current = place;
    window.scrollTo({ top: view.at === "home" ? spot.get("y") ?? 0 : 0, behavior: "instant" });
  }, [live, place, view.at]);

  /** A drawn text; in the editor it can be typed over, an empty one is hidden on the site. */
  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const terms = known?.terms ?? [
    facts.delivery ? "Yetkazib beramiz: manzilni buyurtma paytida yozasiz" : "",
    rules.pickup ? "Do'kondan o'zingiz olib ketsangiz ham bo'ladi" : "",
    rules.pay.length ? `To'lov: ${rules.pay.map((one) => PAY[one].toLowerCase()).join(", ")}` : "",
  ].filter(Boolean);
  const map = facts.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}` : "";
  const card = (model: Model, size?: string) => <Card key={model.key} model={model} size={size} cash={cash} open={(id) => open("juftlik", id)} />;
  const current = view.at === "juftlik" ? goods.find((one) => one.id === view.key) : undefined;
  const model = current && models.find((one) => one.items.includes(current));
  const fitted = view.at === "kiydirish" ? turned.find((one) => one.id === view.key) ?? turned[0] : undefined;
  const ownHero = facts.image.startsWith("data:") || /^https?:/.test(facts.image) ? facts.image : "";
  const title = texts.k1?.trim() || (facts.title && facts.title !== facts.name ? facts.title : ALIBI_ASK);

  return (
    <div className="al-all" style={{ "--ink": site.style.primary, "--floor": site.style.page || "#EAEAEC", "--on": readable(site.style.primary) } as React.CSSProperties}>
      <style>{ALIBI_CSS}</style>
      <div className={cn("al", alive && "live")}>
        <div className={cn("al-in", alive && "live")}>
          <header className="top">
            <button type="button" className="logo" onClick={() => open("home")}>{facts.logo ? <img src={facts.logo} alt="" /> : null}{facts.name}</button>
            <nav className="deskNav" aria-label="Bo'limlar">
              <button type="button" data-on={view.at === "katalog" || view.at === "juftlik"} onClick={() => catalogue()}>Katalog</button>
              {turned.length ? <button type="button" data-on={view.at === "kiydirish"} onClick={() => open("kiydirish")}>Kiydirish</button> : null}
            </nav>
            <div className="topR">
              {facts.tel ? <a className="icon" href={`tel:${facts.tel}`} aria-label="Qo'ng'iroq qilish"><Phone size={21} strokeWidth={1.8} /></a> : null}
              <button type="button" className="deskCart" onClick={() => shop?.openCart()}><ShoppingBag size={21} strokeWidth={1.8} />Savat{shop?.count ? <b>{shop.count}</b> : null}</button>
            </div>
          </header>

          <main>
            {view.at === "home" ? (
              <>
                <Hero alive={alive} rich={rich} url={star?.model ?? SAMPLE_SHOE.model} poster={star && star.model !== SAMPLE_SHOE.model ? star.image : SAMPLE_SHOE.poster} own={ownHero}
                  title={editing ? say("k1", title) : title}
                  tag={star ? <button type="button" onClick={() => open("juftlik", star.id)}><b>{nameOf(star)}</b><span>{costOf(star) ? cash(costOf(star)) : "Narxini so'rang"}</span></button> : <span />}
                  steps={[
                    star ? { head: "Har tomondan ko'ring", text: "Juftlikni barmog'ingiz bilan aylantiring: tikuv, taglik, tovon.", button: "Juftlikni ko'rish", run: () => open("juftlik", star.id) } : { head: "Har juftlik yaqindan", text: "Rasmlari, ranglari va bor razmerlari o'z sahifasida.", button: "Katalogga o'tish", run: () => catalogue() },
                    star ? { head: "Modelga kiydirib ko'ring", text: "Oyoqda qanday turishini sotib olishdan oldin bilasiz.", button: "Kiydirib ko'rish", run: () => open("kiydirish", star.id) } : { head: "Razmeringizni toping", text: "Oyoq uzunligini belgilang, mos razmer darrov chiqadi.", button: "Razmerni topish", run: () => document.querySelector(".al [data-part=razmer]")?.scrollIntoView({ behavior: "smooth" }) },
                    { head: known?.deliver[0] ?? "Buyurtma bir daqiqada", text: known?.deliver[1] ?? (facts.delivery ? "Razmerni tanlang, savatga soling. Manzilingizga yetkazamiz." : "Razmerni tanlang, savatga soling va telefoningizni yozing."), button: "Katalogga o'tish", run: () => catalogue() },
                  ]} />
                {models.length ? (
                  <section className="wrap sec">
                    <div className="secH"><h2>{say("k2", "Yangi kelganlar")}</h2>{models.length > 8 ? <button type="button" onClick={() => catalogue()}>Hammasini ko&apos;rish</button> : null}</div>
                    <div className="grid">{[...models].sort((a, b) => Number(b.items.some((one) => one.featured && !one.model)) - Number(a.items.some((one) => one.featured && !one.model))).slice(0, 8).map((one) => card(one))}</div>
                  </section>
                ) : <section className="wrap sec"><div className="void"><h2>Katalog tayyorlanmoqda</h2><p>Juftliklar tez orada shu yerda chiqadi.</p></div></section>}
                {brands.length > 2 ? <section className="brands" aria-label="Brendlar"><div className="wrap">{brands.map(([brand, count]) => <button key={brand} type="button" onClick={() => catalogue({ brend: brand })}>{brand}<sup>{count}</sup></button>)}</div></section> : null}
                <section className="wrap sec two" data-part="razmer">
                  <div><h2>{say("k3", "Razmeringizni bilmaysizmi?")}</h2><p className="lead">{say("k4", "Qog'ozga oyog'ingizni qo'yib, tovondan eng uzun barmoqqacha o'lchang.")}</p></div>
                  <Finder action={(size) => <button type="button" className="btn" onClick={() => catalogue({ razmer: String(size) })}>Shu razmerdagilar</button>} />
                </section>
                <section className="store" data-contact=""><div className="wrap two">
                  <div>
                    <h2>{say("k5", facts.address ? "Do'konga keling" : "Bog'laning")}</h2>
                    {facts.address ? <p className="addr"><a href={map} target="_blank" rel="noopener">{facts.address}</a></p> : null}
                    {facts.hours ? <p>{facts.hours}</p> : null}
                    <div className="row">{facts.tel ? <a className="btn inv" href={`tel:${facts.tel}`}><Phone size={19} />Qo&apos;ng&apos;iroq</a> : null}{facts.telegram ? <a className="btn ghost" href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener"><Send size={19} />Telegramda yozish</a> : null}</div>
                  </div>
                  <ul>{terms.map((one) => <li key={one}>{one}</li>)}</ul>
                </div></section>
              </>
            ) : view.at === "katalog" ? (
              <Catalogue models={models} brands={brands.map(([brand]) => brand)} doors={doors} pick={pick} setPick={setPick} card={card} alive={alive} telegram={facts.telegram} />
            ) : view.at === "kiydirish" && fitted ? (
              <TryOn key="kiydirish" pairs={turned} current={fitted} cash={cash} alive={alive} show={(id) => { if (live) { window.history.replaceState(null, "", `#kiydirish-${encodeURIComponent(id)}`); window.dispatchEvent(new PopStateEvent("popstate")); } else setInner({ at: "kiydirish", key: id }); }} choose={(id) => open("juftlik", id)} />
            ) : current && model ? (
              <Pair key={current.id} product={current} model={model} cash={cash} terms={terms} size={pick.razmer} more={models.filter((one) => one !== model).map((one) => ({ one, near: (one.brand === model.brand ? 2 : 0) + (one.items[0].category === current.category ? 1 : 0) })).sort((a, b) => b.near - a.near).slice(0, 4).map(({ one }) => card(one))}
                swap={(id) => { if (live) { before.current = `juftlik-${id}`; window.history.replaceState(null, "", `#juftlik-${encodeURIComponent(id)}`); window.dispatchEvent(new PopStateEvent("popstate")); } else setInner({ at: "juftlik", key: id }); }} wear={() => open("kiydirish", current.id)} back={() => open("katalog")} />
            ) : (
              <div className="void wrap"><h2>Bu juftlik topilmadi</h2><button type="button" className="btn" onClick={() => catalogue()}>Katalogga o&apos;tish</button></div>
            )}
          </main>

          {view.at === "kiydirish" && fitted ? null : (
            <footer className="foot">
              <div><b className="logo">{facts.name}</b><p>{[facts.address, facts.hours].filter(Boolean).map((one) => <span key={one}>{one}<br /></span>)}</p></div>
              <div className="footLinks">{facts.phone ? <a href={`tel:${facts.tel}`}><Phone size={19} />{facts.phone}</a> : null}{facts.telegram ? <a href={`https://t.me/${facts.telegram}`} target="_blank" rel="noopener"><Send size={19} />@{facts.telegram}</a> : null}</div>
              <div className="footLinks">{facts.instagram ? <a href={`https://www.instagram.com/${facts.instagram}`} target="_blank" rel="noopener"><InstagramIcon className="size-[19px]" />Instagram</a> : null}</div>
              {ownHero && !turned.length ? null : <small>3D model: Shopify, CC BY 4.0</small>}
            </footer>
          )}
        </div>
      </div>
      {alive ? <TabBar at={view.at} count={shop?.count ?? 0} wear={turned.length > 0} go={(at) => (at === "katalog" ? catalogue() : open(at))} cart={() => shop?.openCart()} /> : null}
    </div>
  );
}

type Say = { head: string; text: string; button: string; run: () => void };
/** The first screen: the shoe falls in, then turns while the page is scrolled and the words change beside it. */
function Hero({ alive, rich, url, poster, own, title, tag, steps }: { alive: boolean; rich?: boolean; url: string; poster: string; own: string; title: ReactNode; tag: ReactNode; steps: Say[] }) {
  const gl = useGl();
  const box = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [ok, setOk] = useState(false);
  const moves = alive && !own;
  const turns = (alive || rich) && !own && gl === true;
  useEffect(() => {
    const node = host.current, frame = box.current;
    if (!turns || !node || !frame) return;
    let handle: Handle | null = null, gone = false, seen = true;
    const scroll = () => {
      if (!moves) return;
      const at = frame.getBoundingClientRect(), value = clamp(-at.top / Math.max(1, at.height - window.innerHeight));
      progress.current = value;
      setStage(value < 0.16 ? 0 : value < 0.48 ? 1 : value < 0.82 ? 2 : 3);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    const watch = new IntersectionObserver(([one]) => { seen = one.isIntersecting; handle?.play(seen); });
    watch.observe(frame);
    void import("@/lib/shoe3d").then(({ heroShoe }) => { if (gone) return; handle = heroShoe(node, url, { progress: () => progress.current, spin: !moves, ready: () => setOk(true), fail: () => setOk(false) }); handle.play(seen); }).catch(() => undefined);
    return () => { gone = true; watch.disconnect(); window.removeEventListener("scroll", scroll); window.removeEventListener("resize", scroll); handle?.stop(); setOk(false); };
  }, [turns, moves, url]);
  const still = !moves || gl === false;
  return (
    <section ref={box} className={cn("hero", still && "calm")}>
      <div className="stage">
        <h1 data-on={still || stage === 0}>{title}</h1>
        <div ref={host} className="heroGl" data-ok={ok}>{own ? <img className="poster own" src={own} alt="" /> : gl === true && (alive || rich) ? null : <img className="poster fit" src={poster} alt="" />}</div>
        <div className="heroTag" data-on={still || stage === 0}>{own ? <span /> : tag}{still ? null : <span className="cue">Pastga suring</span>}</div>
        {still ? null : steps.map((one, index) => <div key={one.head} className={cn("say", index % 2 ? "r" : "l")} data-on={stage === index + 1} aria-hidden={stage !== index + 1}><h2>{one.head}</h2><p>{one.text}</p><button type="button" className="btn" tabIndex={stage === index + 1 ? undefined : -1} onClick={one.run}>{one.button}</button></div>)}
      </div>
    </section>
  );
}
const clamp = (value: number, from = 0, to = 1) => Math.min(to, Math.max(from, value));

function Price({ product, cash, big }: { product: Product; cash: (sum: number) => string; big?: boolean }) {
  const cost = costOf(product), sale = cost && cost < product.price;
  return <p className={cn("price", big && "big")}>{cost ? <b className={sale ? "sale" : undefined}>{cash(cost)}</b> : <b>Narxini so&apos;rang</b>}{sale ? <> <s>{cash(product.price)}</s></> : null}</p>;
}

function Card({ model, size, cash, open }: { model: Model; size?: string; cash: (sum: number) => string; open: (id: string) => void }) {
  const first = size ? Math.max(0, model.items.findIndex((one) => sizesIn(one).includes(size))) : 0;
  const [at, setAt] = useState<number | null>(null);
  const one = model.items[at ?? first] ?? model.items[0];
  const left = sizesIn(one);
  return (
    <article className="card" data-good={model.items.length === 1 ? one.id : undefined}>
      <button type="button" onClick={() => open(one.id)}>
        <div className="shot">{one.image ? <img src={one.image} alt={[nameOf(one), colorName(one)].filter(Boolean).join(", ")} loading="lazy" /> : <span className="noimg">{one.brand || one.name.slice(0, 1)}</span>}{one.images?.[0] ? <img className="alt" src={one.images[0]} alt="" loading="lazy" /> : null}</div>
        <h3>{nameOf(one)}</h3>
        <Price product={one} cash={cash} />
        {one.sizes?.length ? <p className="muted szs">{left.length ? left.join(" ") : "Tugagan"}</p> : null}
      </button>
      {model.items.length > 1 ? <div className="dots">{model.items.map((item, index) => <button key={item.id} type="button" style={{ background: hexOf(colorName(item)) }} aria-pressed={item === one} aria-label={colorName(item)} onClick={() => setAt(index)} />)}</div> : null}
    </article>
  );
}

function Catalogue({ models, brands, doors, pick, setPick, card, alive, telegram }: { models: Model[]; brands: string[]; doors: string[]; pick: Pick; setPick: (pick: Pick) => void; card: (model: Model, size?: string) => ReactNode; alive: boolean; telegram: string }) {
  const [sheet, setSheet] = useState(false);
  const up = (key: keyof Pick, value: string) => setPick({ ...pick, [key]: key !== "q" && key !== "sort" && pick[key] === value ? "" : value });
  const words = findPlain(pick.q).split(/\s+/).filter(Boolean);
  const mixed = doors.find((door) => /unis?eks/i.test(door));
  const found = models.filter((model) => (!pick.brend || model.brand === pick.brend) && model.items.some((one) => (!pick.kim || one.category === pick.kim || (one.category === mixed && /erkak|ayol/i.test(pick.kim))) && (!pick.razmer || sizesIn(one).includes(pick.razmer))) && words.every((word) => findPlain([nameOf(model), ...model.items.flatMap((one) => [one.category, ...(one.colors ?? [])])].join(" ")).includes(word)));
  const cost = (model: Model) => Math.min(...model.items.map((one) => costOf(one) || Infinity));
  const list = pick.sort ? [...found].sort((a, b) => (pick.sort === "arzon" ? cost(a) - cost(b) : cost(b) - cost(a))) : found;
  const sizes = [...new Set(models.flatMap((model) => model.items.flatMap((one) => one.sizes ?? [])))].sort(bySize);
  const count = [pick.kim, pick.brend, pick.razmer].filter(Boolean).length;
  const chip = (key: "kim" | "brend", value: string) => <button key={value} type="button" className="chip" aria-pressed={pick[key] === value} onClick={() => up(key, value)}>{value}</button>;
  const filters = (over: boolean) => (
    <aside className="filters" data-open={sheet} aria-label="Filtr">
      {sizes.length > 1 ? <fieldset><legend>Razmer</legend><div className="sizes sm">{sizes.map((size) => <button key={size} type="button" aria-pressed={pick.razmer === size} onClick={() => up("razmer", size)}>{size}</button>)}</div></fieldset> : null}
      {doors.length > 1 ? <fieldset><legend>Bo&apos;lim</legend>{doors.map((door) => chip("kim", door))}</fieldset> : null}
      {brands.length > 1 ? <fieldset><legend>Brend</legend>{[...brands].sort().map((brand) => chip("brend", brand))}</fieldset> : null}
      <fieldset><legend>Saralash</legend><select value={pick.sort} aria-label="Saralash" onChange={(event) => up("sort", event.target.value)}><option value="">Avval yangilari</option><option value="arzon">Avval arzonlari</option><option value="qimmat">Avval qimmatlari</option></select></fieldset>
      {count || over ? <div className="row">{count ? <button type="button" className="btn ghost" onClick={() => setPick({ ...pick, kim: "", brend: "", razmer: "" })}>Tozalash</button> : null}{over ? <button type="button" className="btn" onClick={() => setSheet(false)}>Ko&apos;rsatish ({list.length})</button> : null}</div> : null}
    </aside>
  );
  return (
    <>
      <div className="wrap cat">
        <div className="catTop">
          <h1>Katalog</h1>
          <input type="search" value={pick.q} onChange={(event) => up("q", event.target.value)} placeholder="Model yoki brend" aria-label="Model yoki brend" />
          <button type="button" className="chip onlyM" aria-expanded={sheet} onClick={() => setSheet(true)}><SlidersHorizontal size={19} />Filtr{count ? ` (${count})` : ""}</button>
        </div>
        <div className="catBody">
          {filters(false)}
          <div>
            <p className="muted cnt" aria-live="polite">{list.length} ta model</p>
            {list.length ? <div className="grid g3">{list.map((model) => card(model, pick.razmer || undefined))}</div> : <div className="void"><h2>Bunday juftlik hozir yo&apos;q</h2><p>Filtrni o&apos;zgartiring{telegram ? " yoki Telegramda so'rang" : ""}.</p>{telegram ? <a className="btn" href={`https://t.me/${telegram}`} target="_blank" rel="noopener">Telegramda yozish</a> : <button type="button" className="btn" onClick={() => setPick(NONE)}>Hammasini ko&apos;rsatish</button>}</div>}
          </div>
        </div>
      </div>
      {alive ? <Over><div className="scrim" data-open={sheet} onClick={() => setSheet(false)} />{filters(true)}</Over> : null}
    </>
  );
}

/** Puts a sheet beside the page box, so it is fixed to the window and not to the box. */
function Over({ children }: { children: ReactNode }) {
  const mark = useRef<HTMLSpanElement>(null);
  const [root, setRoot] = useState<Element | null>(null);
  useEffect(() => { const frame = requestAnimationFrame(() => setRoot(mark.current?.closest(".al-all") ?? null)); return () => cancelAnimationFrame(frame); }, []);
  return <><span ref={mark} hidden />{root ? createPortal(children, root) : null}</>;
}

/** Foot length to a size; the length is remembered on this device. */
function Finder({ action }: { action: (size: number) => ReactNode }) {
  const { mm } = footStore.use();
  const size = sizeFromFoot(mm);
  return (
    <div className="finder">
      <label><span>Oyoq uzunligi</span><output>{(mm / 10).toFixed(1).replace(".", ",")} sm</output><input type="range" min={215} max={300} step={1} value={mm} onChange={(event) => footStore.write({ mm: Number(event.target.value) })} style={{ "--p": `${((mm - 215) / 85) * 100}%` } as React.CSSProperties} /></label>
      <div className="ruler" aria-hidden>{Array.from({ length: 18 }, (_, index) => <i key={index} data-l={index % 2 === 1} />)}</div>
      <div className="found"><span>Sizning razmeringiz</span><strong>{size}</strong>{action(size)}</div>
      <p className="muted">Tavsiya taxminiy: ayrim modellar kichikroq yoki kattaroq keladi.</p>
    </div>
  );
}

function Turning({ url }: { url: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"" | "ok" | "bad">("");
  const gl = useGl();
  useEffect(() => {
    const node = host.current;
    if (!gl || !node) return;
    let handle: Handle | null = null, gone = false;
    void import("@/lib/shoe3d").then(({ turnShoe }) => { if (!gone) handle = turnShoe(node, url, { ready: () => setState("ok"), fail: () => setState("bad") }); }).catch(() => setState("bad"));
    return () => { gone = true; handle?.stop(); };
  }, [gl, url]);
  if (gl === false || state === "bad") return <div className="gl3"><p className="void">Qurilmangiz 3D ko&apos;rinishni ochmadi. Rasmlarga qarang.</p></div>;
  return <div className="gl3"><div ref={host} /><span className="hint">{state ? "Aylantirish uchun suring" : "Yuklanmoqda…"}</span></div>;
}

function Pair({ product, model, cash, terms, size: asked, more, swap, wear, back }: { product: Product; model: Model; cash: (sum: number) => string; terms: string[]; size: string; more: ReactNode[]; swap: (id: string) => void; wear: () => void; back: () => void }) {
  const shop = useShop();
  const photos = [product.image, ...(product.images ?? [])].filter(Boolean).slice(0, 8);
  const sizes = [...(product.sizes ?? [])].sort(bySize);
  const colors = colorsOf(product);
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : sizes.includes(asked) ? asked : "");
  const [color, setColor] = useState("");
  const [solid, setSolid] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [help, setHelp] = useState(false);
  const [note, setNote] = useState<"" | "added" | "size" | "color">("");
  const [phone, setPhone] = useState("");
  const [wait, setWait] = useState("");
  const reel = useRef<HTMLDivElement>(null);
  const left = sizes.length ? (size ? leftOfSize(product, size, color || undefined) : 1) : product.stock;
  const choose = (value: string) => { setSize(value); setNote(""); setWait(""); };
  const add = () => {
    if (sizes.length && !size) { setNote("size"); document.querySelector(".al .pp .sizes")?.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    if (colors.length && !color) { setNote("color"); return; }
    if (product.offline) { shop?.add(product); return; }
    shop?.put(product, { ...(sizesOf(product).length ? { portion: size } : {}), ...(colors.length ? { color } : {}) });
    setNote("added");
  };
  const tell = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!shop) return;
    if (!cleanPhone(phone)) { setWait("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    const answer = await shop.send({ customer: "Razmer kutayotgan mijoz", phone, call: true, note: `${[nameOf(product), color || colorName(product), size ? `${size} razmer` : ""].filter(Boolean).join(", ")}: kelsa xabar bering` });
    setWait(answer.ok ? "ok" : answer.text);
  };
  return (
    <div className="wrap pp">
      <button type="button" className="backto" onClick={back}><ArrowLeft size={19} />Katalog</button>
      <div className="gal">
        <div className="view">
          {solid && product.model ? <Turning url={product.model} /> : (
            <div className="reel" ref={reel} onScroll={(event) => setPhoto(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}>{photos.length ? photos.map((src, index) => <img key={src + index} src={src} alt={index ? "" : nameOf(product)} loading={index ? "lazy" : "eager"} />) : <span className="noimg">{product.brand || product.name.slice(0, 1)}</span>}</div>
          )}
          {product.model ? <div className="seg"><button type="button" aria-pressed={!solid} onClick={() => setSolid(false)}><ImageIcon size={18} />Rasm</button><button type="button" aria-pressed={solid} onClick={() => setSolid(true)}><Box size={18} />3D</button></div> : null}
        </div>
        {!solid && photos.length > 1 ? <div className="thumbs">{photos.map((src, index) => <button key={src + index} type="button" aria-pressed={photo === index} aria-label={`${index + 1}-rasm`} onClick={() => reel.current?.scrollTo({ left: index * reel.current.clientWidth, behavior: "smooth" })}><img src={src} alt="" /></button>)}</div> : null}
      </div>
      <div className="label" data-good={product.stock <= 0 ? undefined : product.id}>
        {product.brand ? <p className="lb">{product.brand}</p> : null}
        <h1>{shortOf(product)}</h1>
        <Price product={product} cash={cash} big />
        {model.items.length > 1 || colorName(product) ? (
          <div className="field"><span className="cap">Rang<b>{colors.length ? color : colorName(product)}</b></span>
            {model.items.length > 1 ? <div className="swatches">{model.items.map((one) => <button key={one.id} type="button" aria-pressed={one === product} aria-label={colorName(one)} onClick={() => swap(one.id)}>{one.image ? <img src={one.image} alt="" /> : <i style={{ background: hexOf(colorName(one)) }} />}</button>)}</div> : null}
            {colors.length ? <div className="colors">{colors.map((one) => <button key={one} type="button" className="chip" aria-pressed={color === one} onClick={() => { setColor(one); setNote(""); }}>{one}</button>)}</div> : null}
          </div>
        ) : null}
        {sizes.length ? (
          <div className="field"><span className="cap">Razmer<button type="button" className="link" aria-expanded={help} onClick={() => setHelp(!help)}><Ruler size={18} />Razmerni topish</button></span>
            {help ? <Finder action={(value) => (sizes.includes(String(value)) ? <button type="button" className="btn" onClick={() => { choose(String(value)); setHelp(false); }}>Shu razmerni tanlash</button> : <span className="muted">Bu juftlikda bunday razmer yo&apos;q</span>)} /> : null}
            <div className="sizes">{sizes.map((one) => { const out = leftOfSize(product, one, color || undefined) <= 0; return <button key={one} type="button" data-size={one} aria-pressed={one === size} data-out={out} aria-label={out ? `${one}, tugagan` : one} onClick={() => choose(one)}>{one}</button>; })}</div>
            {size && left > 0 && left < 3 ? <p className="low">Oxirgi {left} ta qoldi</p> : null}
          </div>
        ) : null}
        {left <= 0 ? (
          <form className="wait" onSubmit={tell}><b>{size ? "Bu razmer tugagan" : "Bu juftlik tugagan"}</b>{wait === "ok" ? <p className="okk">Yozib qo&apos;ydik. Kelsa, qo&apos;ng&apos;iroq qilamiz.</p> : <><input name="kutish" aria-label="Telefon" autoComplete="tel" {...phoneField(phone, (value) => { setPhone(value); setWait(""); })} /><button type="submit" className="btn">Kelganda xabar bering</button>{wait ? <p className="err" role="alert">{wait}</p> : null}</>}</form>
        ) : (
          <div className="buy">
            {note === "added" ? <button type="button" className="btn wide" onClick={() => shop?.openCart()}>Savatga o&apos;tish</button> : <button type="button" className="btn wide" onClick={add}><ShoppingBag size={20} />{product.offline ? "Qo'ng'iroq qilish" : "Savatga qo'shish"}</button>}
            {product.model ? <button type="button" className="btn line" onClick={wear}><Shirt size={20} />Kiydirib ko&apos;rish</button> : null}
            <p role="status" className={note === "added" ? "okk" : "err"}>{{ "": "", added: "Savatga qo'shildi", size: "Razmerni tanlang", color: "Rangni tanlang" }[note]}</p>
          </div>
        )}
        {product.description ? <p className="desc">{product.description}</p> : null}
        {terms.length ? <ul className="terms">{terms.map((one) => <li key={one}>{one}</li>)}</ul> : null}
      </div>
      {more.length ? <section className="more"><h2>Yana ko&apos;ring</h2><div className="grid">{more}</div></section> : null}
    </div>
  );
}

const SIDES: [Side, string][] = [["front", "Old"], ["side", "Yon"], ["back", "Orqa"]];
const whoFor = (product: Product): Who | null => (/erkak/i.test(product.category) ? "m" : /ayol/i.test(product.category) ? "w" : null);
/** The fitting: the chosen pair stands on the feet of a woman or a man. Both people were drawn by a computer. */
function TryOn({ pairs, current, cash, alive, show, choose }: { pairs: Product[]; current: Product; cash: (sum: number) => string; alive: boolean; show: (id: string) => void; choose: (id: string) => void }) {
  const gl = useGl();
  const [who, setWho] = useState<Who>(whoFor(current) ?? "w");
  const [side, setSide] = useState<Side>("front");
  const [close, setClose] = useState(true);
  const [state, setState] = useState<"" | "ok" | "bad">("");
  const host = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const scene = useRef<(Handle & { set: (next: Fitting) => void }) | null>(null);
  const from = useRef<number | null>(null);
  const want = useMemo((): Fitting => ({ who, side, close, model: current.model ?? "" }), [who, side, close, current.model]);
  const latest = useRef(want);
  useEffect(() => { latest.current = want; scene.current?.set(want); }, [want]);
  useEffect(() => {
    const node = host.current, photo = image.current;
    if (!gl || !node || !photo) return;
    let gone = false;
    for (const one of ["w", "m"]) for (const [view] of SIDES) new Image().src = `/alibi/3d/${one}-${view}.webp`;
    void import("@/lib/shoe3d").then(({ wearShoe }) => { if (!gone) scene.current = wearShoe(node, photo, latest.current, { ready: () => setState("ok"), fail: () => setState("bad") }); }).catch(() => setState("bad"));
    return () => { gone = true; scene.current?.stop(); scene.current = null; };
  }, [gl]);
  const turn = (by: number) => setSide(SIDES[(SIDES.findIndex(([one]) => one === side) + by + 3) % 3][0]);
  const bad = gl === false || state === "bad";
  return (
    <div className="try" data-live={alive}>
      <h1 className="sr">Kiydirib ko&apos;rish</h1>
      <div className="tryGl" onPointerDown={(event) => { if (!(event.target as Element).closest("button")) from.current = event.clientX; }} onPointerUp={(event) => { const gone = from.current === null ? 0 : event.clientX - from.current; from.current = null; if (Math.abs(gone) > 40) turn(gone < 0 ? 1 : -1); }}>
        <div className="person"><img ref={image} src={`/alibi/3d/${who}-${side}.webp`} alt={who === "w" ? "Ayol model" : "Erkak model"} draggable={false} style={{ opacity: 0 }} /></div>
        <div ref={host} className="scene" />
        {bad ? <p className="void">Qurilmangiz 3D ko&apos;rinishni ochmadi. Rasmlar juftlik sahifasida.</p> : state ? null : <span className="hint" style={{ bottom: 70 }}>Yuklanmoqda…</span>}
        <div className="tryTop">
          <div className="seg"><button type="button" aria-pressed={who === "w"} onClick={() => setWho("w")}>Ayol</button><button type="button" aria-pressed={who === "m"} onClick={() => setWho("m")}>Erkak</button></div>
          <div className="seg"><button type="button" aria-pressed={close} onClick={() => setClose(true)}>Yaqindan</button><button type="button" aria-pressed={!close} onClick={() => setClose(false)}>To&apos;liq</button></div>
        </div>
        <div className="seg sides">{SIDES.map(([one, label]) => <button key={one} type="button" aria-pressed={side === one} onClick={() => setSide(one)}>{label}</button>)}</div>
      </div>
      <div className="tryBar">
        <div className="tryNow"><div><b>{nameOf(current)}</b><span>{[colorName(current), costOf(current) ? cash(costOf(current)) : ""].filter(Boolean).join(" · ")}</span></div><button type="button" className="btn" onClick={() => choose(current.id)}>Razmer tanlash</button></div>
        <p className="cap">Nimani kiydiramiz?</p>
        <div className="rail">{pairs.map((one) => <button key={one.id} type="button" aria-pressed={one === current} aria-label={[nameOf(one), colorName(one)].filter(Boolean).join(", ")} onClick={() => { show(one.id); setWho(whoFor(one) ?? who); }}><img src={one.image} alt="" loading="lazy" /></button>)}</div>
      </div>
    </div>
  );
}

const GLASS = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="64"><defs><linearGradient id="a"><stop offset="0" stop-color="#f00"/><stop offset=".12" stop-color="#800000"/><stop offset=".88" stop-color="#800000"/><stop offset="1"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop offset="0" stop-color="#0f0"/><stop offset=".35" stop-color="#008000"/><stop offset=".65" stop-color="#008000"/><stop offset="1"/></linearGradient></defs><rect width="360" height="64" fill="url(#a)"/><rect width="360" height="64" fill="url(#b)" style="mix-blend-mode:screen"/></svg>')}`;
/** The liquid menu of a phone: the lens follows the finger, stretches with its speed and settles on the nearest place. */
function TabBar({ at, count, wear, go, cart }: { at: View["at"]; count: number; wear: boolean; go: (at: View["at"]) => void; cart: () => void }) {
  const items: [string, LucideIcon, () => void][] = [["Bosh", House, () => go("home")], ["Katalog", Footprints, () => go("katalog")], ...(wear ? [["Kiydirish", Shirt, () => go("kiydirish")] as [string, LucideIcon, () => void]] : []), ["Savat", ShoppingBag, cart]];
  const total = items.length;
  const on = { home: 0, katalog: 1, juftlik: 1, kiydirish: 2 }[at];
  const bar = useRef<HTMLElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const s = useRef({ x: 0, v: 0, to: 0, lift: 0, down: false, moved: false, from: 0, frame: 0 });
  const [hot, setHot] = useState<number | null>(null);
  const [bends, setBends] = useState(false);
  const cell = useCallback(() => ((bar.current?.clientWidth ?? 12) - 12) / total, [total]);
  const run = useCallback(() => {
    const o = s.current;
    cancelAnimationFrame(o.frame);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();
    const step = (now: number) => {
      if (!lens.current) return;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (still) { o.x = o.to; o.v = 0; o.lift = 0; } else {
        o.v += ((o.to - o.x) * (o.down ? 900 : 260) - o.v * (o.down ? 48 : 21)) * dt;
        o.x += o.v * dt;
        o.lift += ((o.down ? 1 : 0) - o.lift) * Math.min(1, dt * 14);
      }
      const stretch = Math.min(0.34, Math.abs(o.v) / 2600);
      lens.current.style.transform = `translate3d(${o.x}px,0,0) scale(${1 + stretch + o.lift * 0.1},${1 - stretch * 0.45 + o.lift * 0.16})`;
      if (o.down || Math.abs(o.v) > 1 || Math.abs(o.to - o.x) > 0.2 || o.lift > 0.01) o.frame = requestAnimationFrame(step);
    };
    o.frame = requestAnimationFrame(step);
  }, []);
  useEffect(() => {
    const o = s.current;
    const place = () => { o.to = on * cell(); run(); };
    place();
    window.addEventListener("resize", place);
    return () => { window.removeEventListener("resize", place); cancelAnimationFrame(o.frame); };
  }, [on, cell, run]);
  useEffect(() => { const frame = requestAnimationFrame(() => setBends(Boolean((navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((one) => one.brand === "Chromium")))); return () => cancelAnimationFrame(frame); }, []);
  const up = (event: React.PointerEvent) => {
    const o = s.current;
    if (!o.down) return;
    o.down = false;
    setHot(null);
    if (o.moved) {
      const index = clamp(Math.round(o.to / cell()), 0, total - 1);
      o.to = on * cell();
      if (event.type !== "pointercancel") { if (index < total - 1) o.to = index * cell(); if (index !== on) items[index][2](); }
    }
    run();
  };
  return (
    <nav
      ref={bar} aria-label="Menyu" className={cn("tabs", bends && "refract")} style={{ gridTemplateColumns: `repeat(${total},1fr)` }}
      onPointerDown={(event) => { const o = s.current; o.down = true; o.moved = false; o.from = event.clientX; run(); }}
      onPointerMove={(event) => {
        const o = s.current;
        if (!o.down) return;
        if (!o.moved && Math.abs(event.clientX - o.from) > 6) { o.moved = true; event.currentTarget.setPointerCapture(event.pointerId); }
        if (!o.moved) return;
        const box = event.currentTarget.getBoundingClientRect(), width = cell();
        o.to = clamp(event.clientX - box.left - 6 - width / 2, -6, box.width - 12 - width + 6);
        setHot(clamp(Math.round(o.to / width), 0, total - 1));
      }}
      onPointerUp={up} onPointerCancel={up} onPointerLeave={(event) => { if (!s.current.moved) up(event); }}
      onClickCapture={(event) => { if (s.current.moved) { event.preventDefault(); event.stopPropagation(); s.current.moved = false; } }}
    >
      <svg width="0" height="0" aria-hidden><filter id="al-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feImage preserveAspectRatio="none" result="m" href={GLASS} /><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="s" /><feDisplacementMap in="s" in2="m" scale="38" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      <div className="lens" ref={lens} style={{ width: `calc((100% - 12px)/${total})` }} />
      {items.map(([label, Icon, run], index) => <button key={label} type="button" data-on={(hot ?? on) === index} aria-current={on === index ? "page" : undefined} onClick={run}><span className="ic"><Icon size={24} strokeWidth={(hot ?? on) === index ? 2.3 : 1.8} />{label === "Savat" && count ? <b>{count}</b> : null}</span>{label}</button>)}
    </nav>
  );
}
