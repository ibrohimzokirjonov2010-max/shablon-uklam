"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowLeft, CalendarPlus, ChevronRight, House, ImageIcon, MapPin, Phone, Scissors, X, type LucideIcon } from "lucide-react";
import { useShop } from "./shop";
import { PayByCard, type CardPay } from "./card-pay";
import type { When } from "./booking-times";
import { BEAUTY_CSS } from "@/lib/beauty-css";
import { BEAUTY_TITLE, ROOMS, type SalonFacts } from "@/lib/beauty";
import { addDays, lengthOf, mins, readWeek, tashkent, timeProblem, timesOf, weekday, type Taken } from "@/lib/booking";
import { factsOf } from "@/lib/design-bind";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { cn } from "@/lib/cn";

/**
 * The "Oyna" design: the Beauty Studio 24 site as it is, with the owner's name, contacts, services and photos.
 * One page and a booking window; the free times and the visits are the salon panel's own.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const nice = (iso: string) => `${Number(iso.slice(8))}-${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
const readable = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "33463d";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 165 ? "#14161f" : "#fff";
};
const clamp = (value: number, from = 0, to = 1) => Math.min(to, Math.max(from, value));
const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const photoOf = (src: string) => Boolean(src) && !src.startsWith("/design/art/");
const calmStore = (run: () => void) => { const media = window.matchMedia("(prefers-reduced-motion: reduce)"); media.addEventListener("change", run); return () => media.removeEventListener("change", run); };
const useCalm = () => useSyncExternalStore(calmStore, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
const everyMinute = (run: () => void) => { const timer = window.setInterval(run, 30_000); return () => window.clearInterval(timer); };
/** "YYYY-MM-DD minute" in Tashkent; empty until the page is alive. */
const useClock = () => useSyncExternalStore(everyMinute, () => { const { today, at } = tashkent(); return `${today} ${at}`; }, () => "");

export function BeautySite({ site, live, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const alive = Boolean(live && !editing);
  const calm = useCalm();
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const cash = (sum: number) => money(sum, facts.currency);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): SalonFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as SalonFacts) : null; } catch { return null; } }, [contact.salon]);
  const rooms = useMemo(() => { const gallery = site.sections.find((section) => section.type === "gallery"); const list = gallery && !gallery.hidden && Array.isArray(gallery.data.images) ? (gallery.data.images as unknown[]) : []; return list.filter((one): one is string => typeof one === "string" && Boolean(one)).slice(0, 7); }, [site.sections]);
  const goods = useMemo(() => site.products.filter((product) => product.active && !product.draft), [site.products]);
  const services = useMemo(() => goods.filter((product) => product.kind !== "mahsulot"), [goods]);
  const shelf = useMemo(() => goods.filter((product) => product.kind === "mahsulot"), [goods]);

  /* pictures of the work, taken from the services in turn, so the first rows are not all alike */
  const works = useMemo(() => {
    const rows = services.map((one) => [...(one.images ?? []), one.image].filter(photoOf).map((src) => ({ src, name: one.name })));
    const out: { src: string; name: string }[] = [];
    for (let turn = 0; turn < 6; turn++) for (const row of rows) { const one = row[turn]; if (one && !out.some((other) => other.src === one.src)) out.push(one); }
    return out;
  }, [services]);
  const [kind, setKind] = useState("");
  const kinds = [...new Set(works.map((one) => one.name))];
  const doors = [...new Set(services.map((one) => one.category).filter(Boolean))];
  const [door, setDoor] = useState("");
  const many = services.length > 8 && doors.length > 1;

  /* hours: "open now" and the short form for the first screen */
  const clock = useClock();
  const week = useMemo(() => shop?.book?.rules.week ?? readWeek(facts.hours), [shop?.book?.rules.week, facts.hours]);
  const [day, minute] = clock.split(" ");
  const span = clock && week ? week[weekday(day)] : null;
  const open = span?.[0] ? Number(minute) >= mins(span[0]) && Number(minute) < mins(span[1]) : false;
  const status = !facts.hours ? "" : !clock || !week ? facts.hours : open ? `Hozir ochiq, ${span![1]} gacha` : `Hozir yopiq. ${facts.hours}`;
  const same = week?.every((one) => one[0] && one.join() === week[0].join()) ? week[0] : null;
  const short = (time: string) => time.replace(/^0/, "").replace(/:00$/, "");
  const cheap = Math.min(...services.map(costOf).filter(Boolean));
  const numbers: [string, string][] = known?.facts ?? ([
    [services.length > 1 ? String(services.length) : "", "xizmat turi"],
    [Number.isFinite(cheap) ? cheap >= 1_000_000 ? `${(cheap / 1_000_000).toFixed(1).replace(/\.0$/, "").replace(".", ",")} mln` : cheap >= 1000 ? `${Math.round(cheap / 1000)} ming` : cash(cheap) : "", "so'mdan boshlanadi"],
    [same ? `${short(same[0])}–${short(same[1])}` : "", "har kuni ochiq"],
  ] as [string, string][]).filter(([value]) => value);

  /* booking */
  const [book, setBook] = useState<{ id: string } | null>(null);
  const [pay, setPay] = useState<{ pay: CardPay; number: string } | null>(null);
  const start = (id = "") => { if (editing || !shop) return; setBook({ id }); };
  const closeBook = useCallback(() => setBook(null), []);

  const page = useRef<HTMLDivElement>(null);
  const tour = useRef<HTMLElement>(null);
  const pane = useRef<HTMLImageElement>(null);
  const walks = alive && !calm && rooms.length > 1;
  useWalk(walks, tour, rooms.length);
  useEffect(() => {
    if (!alive || calm) return;
    const draw = () => { const image = pane.current; if (image && window.scrollY < window.innerHeight * 1.3) image.style.transform = `translateY(${window.scrollY * 0.05}px) scale(${1.1 + window.scrollY * 0.00012})`; };
    draw();
    window.addEventListener("scroll", draw, { passive: true });
    return () => window.removeEventListener("scroll", draw);
  }, [alive, calm]);
  // What is below the first screen comes in once, when it is reached.
  useEffect(() => {
    const box = page.current;
    if (!alive || calm || !box) return;
    const ease = "cubic-bezier(.32,.72,0,1)";
    const watch = new IntersectionObserver((list) => list.filter((one) => one.isIntersecting).forEach((one, index) => {
      const node = one.target as HTMLElement;
      watch.unobserve(node);
      node.style.opacity = "";
      node.animate([{ opacity: 0, transform: "translateY(34px)" }, { opacity: 1, transform: "none" }], { duration: 850, delay: index * 80, easing: ease, fill: "backwards" });
      if (node.matches(".services button")) node.querySelector("img")?.animate([{ clipPath: "inset(100% 0 0)" }, { clipPath: "inset(0)" }], { duration: 1100, delay: index * 80, easing: ease, fill: "backwards" });
    }), { rootMargin: "0px 0px -7% 0px" });
    const seen: HTMLElement[] = [];
    box.querySelectorAll<HTMLElement>("[data-in] h2,.services button,.works>*,.quotes figure,.contact>*").forEach((node) => { if (node.getBoundingClientRect().top < window.innerHeight) return; node.style.opacity = "0"; seen.push(node); watch.observe(node); });
    return () => { watch.disconnect(); seen.forEach((node) => { node.style.opacity = ""; }); };
  }, [alive, calm]);

  const jump = (id: string) => { if (alive) page.current?.querySelector(`[data-part="${id}"]`)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" }); };

  /** A drawn text; in the editor it can be typed over, an empty one is hidden on the site. */
  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const title = facts.title && facts.title !== facts.name && facts.title !== BEAUTY_TITLE ? facts.title : texts.b1 ?? BEAUTY_TITLE;
  const row = (one: Product, run: () => void) => (
    <button key={one.id} type="button" data-good={one.id} onClick={run}>
      {one.image ? <img src={one.image} alt="" loading="lazy" /> : <span className="blank"><Scissors className="ic" /></span>}
      <div><strong>{one.name}</strong>{one.description ? <span>{one.description}</span> : null}{costOf(one) ? <em>{cash(costOf(one))}{one.from ? "dan" : ""}{costOf(one) < one.price ? <s>{cash(one.price)}</s> : null}</em> : null}</div>
      <ChevronRight className="ic" aria-hidden />
    </button>
  );
  const instagram = facts.instagram ? `https://www.instagram.com/${facts.instagram}` : "";
  const map = known?.map ?? (facts.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}` : "");
  const links = ([
    ["Yo'l ko'rsatish", known ? "Yandex" : "Xarita", map], ["Qo'ng'iroq", facts.phone, facts.tel ? `tel:${facts.tel}` : ""],
    ["Telegram", `@${facts.telegram}`, facts.telegram ? `https://t.me/${facts.telegram}` : ""], ["Instagram", `@${facts.instagram}`, instagram],
  ] as [string, string, string][]).filter(([, , href]) => href);
  const color = site.style.primary;
  const logo = facts.logo || known?.mark || "";

  return (
    <>
      <div className="bs-all" style={{ "--green": color, "--blush": site.style.page || "#EADED4", "--on": readable(color) } as React.CSSProperties}>
        <style>{BEAUTY_CSS}</style>
        <div ref={page} className={cn("bs", alive && "live")}>
          <header className="top">
            <button type="button" className="name" onClick={() => alive && window.scrollTo({ top: 0, behavior: "smooth" })}>{logo ? <img src={logo} alt={facts.name} className={facts.logo ? "pic" : undefined} /> : null}{logo && !facts.logo ? null : <span>{facts.name}</span>}</button>
            {alive ? null : <div className="still glass" aria-hidden><span>Asosiy</span><span>Xizmatlar</span>{works.length > 2 ? <span>Ishlar</span> : null}<span>Manzil</span></div>}
            {facts.tel ? <a className="call glass" href={`tel:${facts.tel}`} aria-label="Qo'ng'iroq qilish"><Phone className="ic" /></a> : <span />}
          </header>

          <main>
            <section className="hero" data-part="asosiy">
              <div className="hero-text">
                <h1 key={title}>{editing ? say("b1", title) : title.split(" ").map((word, index) => <span key={index}><span className="w"><span style={{ "--i": index } as React.CSSProperties}>{word}</span></span>{" "}</span>)}</h1>
                {facts.text ? <p>{facts.text}</p> : null}
                <button type="button" className="btn" onClick={() => start()}>{say("b2", "Yozilish")}</button>
              </div>
              {facts.image ? <div className="mirror"><div className="pane"><img ref={pane} src={facts.image} alt={facts.name} fetchPriority="high" /></div></div> : null}
              {numbers.length > 1 ? <ul className="facts">{numbers.map(([value, text]) => <li key={text}><b>{value}</b><span>{text}</span></li>)}</ul> : null}
            </section>

            {services.length ? (
              <section className="wrap" data-part="xizmatlar" data-in="">
                <h2>{say("b3", "Xizmatlar")}</h2>
                {many ? <div className="seg" role="group" aria-label="Bo'limlar">{["", ...doors].map((one) => <button key={one} type="button" aria-pressed={door === one} onClick={() => setDoor(one)}>{one || "Hammasi"}</button>)}</div> : null}
                <div className="services">{services.filter((one) => !many || !door || one.category === door).map((one) => row(one, () => start(one.id)))}</div>
              </section>
            ) : null}
            {shelf.length ? <section className="wrap" data-in=""><h2>{say("b4", "Mahsulotlar")}</h2><div className="services">{shelf.map((one) => row(one, () => shop?.add({ ...one, offline: true })))}</div></section> : null}

            {rooms.length ? (
              <section ref={tour} className={cn("tour", walks && "walk")} style={walks ? ({ "--len": 122 + 55 * (rooms.length - 0.4) + 25 } as React.CSSProperties) : undefined}>
                <div className="stage">
                  <h2 className="wrap">{say("b5", "Salonga kiring")}</h2>
                  <div className="rail" tabIndex={walks ? undefined : 0} role="region" aria-label="Salon suratlari">{rooms.map((src, index) => <figure key={src + index}><img src={src} alt={ROOMS[src]?.[0] ?? ""} loading="lazy" style={{ transformOrigin: ROOMS[src]?.[1], objectPosition: ROOMS[src]?.[1] }} /><figcaption>{ROOMS[src]?.[0] ?? ""}</figcaption></figure>)}</div>
                </div>
              </section>
            ) : null}

            {works.length > 2 ? (
              <section className="wrap" data-part="ishlar" data-in="">
                <h2>{say("b6", "Ishlarimiz")}</h2>
                {kinds.length > 1 ? <div className="seg" role="group" aria-label="Ish turlari">{["", ...kinds].map((one) => <button key={one} type="button" aria-pressed={kind === one} onClick={() => setKind(one)}>{one || "Hammasi"}</button>)}</div> : null}
                <div className="works">{works.filter((one) => !kind || one.name === kind).slice(0, 15).map((one) => { const reel = known?.reels[one.src]; const image = <img src={one.src} alt={one.name} loading="lazy" />; return reel ? <a key={one.src} href={reel} target="_blank" rel="noopener" aria-label={`${one.name}: Instagramdagi video`}>{image}</a> : <figure key={one.src}>{image}</figure>; })}</div>
                {instagram ? <a className="btn quiet" href={instagram} target="_blank" rel="noopener">Yana Instagramda</a> : null}
              </section>
            ) : null}

            {known?.reviews.length ? (
              <section className="reviews" data-in="">
                <div className="wrap"><h2>Mehmonlar fikri</h2><div className="quotes">{known.reviews.map(([text, who]) => <figure key={who}><blockquote>{text}</blockquote><figcaption>{who}</figcaption></figure>)}</div><a className="more" href={known.more} target="_blank" rel="noopener">Barcha sharhlar Yandex Xaritada</a></div>
              </section>
            ) : null}

            <section className={cn("wrap contact", !known?.photo && "alone")} data-part="aloqa" data-contact="">
              {known?.photo ? <img src={known.photo} alt={`${facts.name} binosi`} loading="lazy" /> : null}
              <div>
                <h2>{say("b7", facts.address ? "Bizni toping" : "Bog'lanish")}</h2>
                {status ? <p className={cn("status", open && "on")}>{status}</p> : null}
                {facts.address ? <address>{facts.address}</address> : null}
                {known?.metro ? <p className="metro">{known.metro}</p> : null}
                {links.length ? <div className="list">{links.map(([label, text, href]) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener"><span>{label}</span><small>{text}</small></a>)}</div> : null}
                {facts.about && !known ? <p className="end">{facts.about}</p> : null}
              </div>
            </section>
          </main>
        </div>
        {alive ? <Dock page={page} works={works.length > 2} services={services.length > 0} jump={jump} calm={calm} book={() => start()} /> : null}
        {book ? <BookSheet first={services.find((one) => one.id === book.id)} services={services} cash={cash} close={closeBook} calm={calm} payNow={(next, number) => { setBook(null); setPay({ pay: next, number }); }} /> : null}
      </div>
      {pay ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#0b1020]/50">
          <section role="dialog" aria-modal="true" aria-label="To'lov" className="flex h-full w-full max-w-[440px] flex-col bg-white text-[#14161f] shadow-2xl">
            <header className="flex items-center justify-between border-b border-[#e6eaf2] px-5 py-4"><h2 className="text-[21px] font-bold">To&apos;lov</h2><button type="button" aria-label="Yopish" onClick={() => setPay(null)} className="grid size-10 place-items-center rounded-full hover:bg-slate-100"><X className="size-5" /></button></header>
            <PayByCard first={pay.pay} number={pay.number} word="Yozilish" main={{ background: color, color: readable(color) }} close={() => setPay(null)} />
          </section>
        </div>
      ) : null}
    </>
  );
}

/** Scrolling turns into a walk through the rooms: the picture comes closer, then the next room opens. */
function useWalk(on: boolean, tour: React.RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const box = tour.current;
    const stage = box?.querySelector<HTMLElement>(".stage");
    const rail = box?.querySelector<HTMLElement>(".rail");
    const head = box?.querySelector<HTMLElement>("h2");
    if (!on || !box || !stage || !rail || !head) return;
    const figures = [...rail.querySelectorAll<HTMLElement>("figure")];
    let at: number | null = null;
    let frame = 0;
    const draw = (snap?: boolean) => {
      frame = 0;
      const goal = -box.getBoundingClientRect().top / (stage.getBoundingClientRect().height || window.innerHeight);
      at = snap || at === null || Math.abs(goal - at) > 1.5 ? goal : at + (goal - at) * 0.2;
      if (Math.abs(goal - at) < 0.0005) at = goal;
      if (at > -1.2 && at < count) {
        const e = 1 - (1 - clamp((at + 0.12) / 0.55)) ** 2, k = 1 - e;
        rail.style.clipPath = `inset(${k * 23}% ${k * 13}% 0 ${k * 13}% round ${k * 50}vw ${k * 50}vw 0 0)`;
        head.style.opacity = window.innerWidth >= 860 ? "" : String(clamp(1 - e * 1.8));
        const pos = clamp((at - 0.25) / 0.55, 0, count - 0.4);
        figures.forEach((figure, index) => {
          const t = pos - index, show = index ? clamp((t + 0.28) / 0.28) : 1;
          figure.style.opacity = String(show);
          figure.style.visibility = show && t < 1.05 ? "visible" : "hidden";
          const [image, text] = figure.children as unknown as [HTMLElement, HTMLElement];
          image.style.transform = `scale(${1 + Math.max(0, t + 0.28) ** 1.7 * 0.85})`;
          text.style.opacity = String(index ? clamp((t + 0.02) * 6) * (index < count - 1 ? clamp((0.74 - t) * 6) : 1) : clamp(e * 3 - 2) * clamp((0.74 - t) * 6));
        });
      }
      if (at !== goal) frame = requestAnimationFrame(() => draw());
    };
    const stir = () => { if (!frame) frame = requestAnimationFrame(() => draw()); };
    const snap = () => draw(true);
    draw(true);
    window.addEventListener("scroll", stir, { passive: true });
    window.addEventListener("resize", snap);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", stir);
      window.removeEventListener("resize", snap);
      rail.style.clipPath = ""; head.style.opacity = "";
      figures.forEach((figure) => { figure.style.cssText = ""; (figure.firstElementChild as HTMLElement).style.transform = ""; (figure.lastElementChild as HTMLElement).style.opacity = ""; });
    };
  }, [on, tour, count]);
}

/** The glass menu: at the foot of a phone, at the top of a computer. Tapped, or slid along with a finger. */
function Dock({ page, works, services, jump, book, calm }: { page: React.RefObject<HTMLDivElement | null>; works: boolean; services: boolean; jump: (id: string) => void; book: () => void; calm: boolean }) {
  const items = useMemo(() => ([["asosiy", "Asosiy", House, true], ["xizmatlar", "Xizmatlar", Scissors, services], ["ishlar", "Ishlar", ImageIcon, works], ["aloqa", "Manzil", MapPin, true]] as [string, string, LucideIcon, boolean][]).filter((one) => one[3]), [works, services]);
  const nav = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [mini, setMini] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const hold = useRef<number | null>(null);
  useEffect(() => {
    let last = window.scrollY, frame = 0;
    const look = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY), gone = y - last;
      if (Math.abs(gone) > 6) { setMini(gone > 0 && y > 200); last = y; }
      if (hold.current !== null) return;
      let now = 0;
      items.forEach(([id], index) => { const top = page.current?.querySelector(`[data-part="${id}"]`)?.getBoundingClientRect().top; if (top !== undefined && top < window.innerHeight * 0.45) now = index; });
      if (y + window.innerHeight > document.documentElement.scrollHeight - 60) now = items.length - 1;
      setAt(now);
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(look); };
    window.addEventListener("scroll", ask, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", ask); };
  }, [items, page]);
  const go = (index: number) => { setAt(index); if (hold.current !== null) window.clearTimeout(hold.current); hold.current = window.setTimeout(() => { hold.current = null; }, 1500); if (index) jump(items[index][0]); else window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); };
  const place = (x: number) => { const box = nav.current!.getBoundingClientRect(); return clamp((x - box.left - 5) / ((box.width - 10) / items.length) - 0.5, 0, items.length - 1); };
  const end = (event: React.PointerEvent) => { if (start.current === null) return; start.current = null; setDrag(null); if (moved.current && event.type === "pointerup") go(Math.round(place(event.clientX))); };
  return (
    <div className={cn("dock", mini && "mini")}>
      <nav
        ref={nav} aria-label="Menyu" className={cn("tabs glass", drag !== null && "drag")}
        onPointerDown={(event) => { start.current = event.clientX; moved.current = false; }}
        onPointerMove={(event) => { if (start.current === null) return; if (!moved.current && Math.abs(event.clientX - start.current) > 8) { moved.current = true; event.currentTarget.setPointerCapture(event.pointerId); } if (moved.current) setDrag(place(event.clientX)); }}
        onPointerUp={end} onPointerCancel={end}
        onClickCapture={(event) => { if (moved.current) { event.stopPropagation(); moved.current = false; } }}
      >
        <i className="lens" aria-hidden style={{ "--i": drag ?? at, width: `calc((100% - 10px)/${items.length})` } as React.CSSProperties} />
        {items.map(([id, label, Icon], index) => <button key={id} type="button" aria-current={index === at ? "true" : undefined} onClick={() => go(index)}><Icon className="ic" aria-hidden /><span>{label}</span></button>)}
      </nav>
      {services ? <button type="button" className="fab" onClick={book}><CalendarPlus className="ic" aria-hidden /><span>Yozilish</span></button> : null}
    </div>
  );
}

type Step = "xizmat" | "vaqt" | "kim" | "tayyor";
const TITLES: Record<Step, string> = { xizmat: "Nima qilamiz?", vaqt: "Qachon qulay?", kim: "Kimni kutamiz?", tayyor: "Yozildingiz" };

/** Service, day and time, name: then the ticket. Busy times come from the salon's own calendar. */
function BookSheet({ first, services, cash, close, calm, payNow }: { first?: Product; services: Product[]; cash: (sum: number) => string; close: () => void; calm: boolean; payNow: (pay: CardPay, number: string) => void }) {
  const shop = useShop();
  const book = shop?.book ?? null;
  const steps: Step[] = book ? ["xizmat", "vaqt", "kim"] : ["xizmat", "kim"];
  const [step, setStep] = useState<Step>(first ? steps[1] : "xizmat");
  const [back, setBack] = useState(false);
  const [service, setService] = useState<Product | undefined>(first);
  const [when, setWhen] = useState<When>({ date: "", time: "" });
  const [form, setForm] = useState({ customer: "", phone: "", note: "" });
  const [byCard, setByCard] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [again, setAgain] = useState(0);
  const [done, setDone] = useState<{ number: string; local: boolean; pay?: CardPay | null } | null>(null);

  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);
  const [pull, setPull] = useState<number | null>(null);
  const grab = useRef<{ y: number; at: number } | null>(null);
  const [keys, setKeys] = useState(0);
  const leave = useCallback(() => { setShown(false); window.setTimeout(close, calm ? 0 : 400); }, [close, calm]);
  useEffect(() => {
    const node = box.current;
    node?.showModal();
    title.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() => setShown(true));
    const root = document.documentElement;
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    const view = window.visualViewport;
    const fit = () => { if (view) { const gap = window.innerHeight - view.height - view.offsetTop; setKeys(view.scale === 1 && gap > 80 ? gap : 0); } };
    view?.addEventListener("resize", fit);
    return () => { cancelAnimationFrame(frame); view?.removeEventListener("resize", fit); root.style.overflow = was; node?.close(); };
  }, []);
  const go = (next: Step, backward = false) => { setBack(backward); setError(""); setStep(next); title.current?.focus({ preventScroll: true }); title.current?.closest(".view")?.scrollTo({ top: 0 }); };

  /* days and times */
  const [clock] = useState(() => tashkent());
  const minutes = lengthOf([service]);
  const rules = book?.rules;
  const free = (date: string, taken: Taken) => (rules ? timesOf(rules, date).map((time) => ({ time, problem: timeProblem(rules, taken, { date, time, minutes, ...clock }) })) : []);
  const can = (date: string) => date >= clock.today && free(date, []).some((one) => !one.problem);
  const monday = addDays(clock.today, -weekday(clock.today));
  const rows = rules ? Math.min(5, Math.ceil((weekday(clock.today) + rules.ahead + 1) / 7)) : 0;
  const days = Array.from({ length: rows * 7 }, (_, index) => addDays(monday, index));
  const firstFree = days.find(can) ?? "";
  const date = when.date && can(when.date) ? when.date : firstFree;
  const key = `${date}/${again}`;
  const [taken, setTaken] = useState<{ key: string; list: Taken }>({ key: "", list: [] });
  useEffect(() => {
    if (step !== "vaqt" || !date || !book) return;
    let alive = true;
    void book.taken(date).then((list) => { if (alive) setTaken({ key, list }); });
    return () => { alive = false; };
    // The book is new on every drawing; the key changes only with the day.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, key]);
  const ready = taken.key === key;
  const times = free(date, ready ? taken.list : []).filter((one) => one.problem !== "Bu vaqtda ishlamaymiz");
  const from = firstFree || days[0] || clock.today, to = days.at(-1) ?? clock.today;
  const month = (iso: string) => MONTHS[Number(iso.slice(5, 7)) - 1];

  const price = service ? costOf(service) : 0;
  const cardOk = Boolean(shop?.card && price && !service?.from);
  const send = async () => {
    if (!service || !shop || busy) return;
    if (!form.customer.trim()) { setError("Ismingizni yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    setBusy(true);
    const result = await shop.visit(service, { ...form, card: cardOk && byCard, when: book ? { date, time: when.time } : undefined });
    setBusy(false);
    if (result.ok) { if (result.pay) { payNow(result.pay, result.number); return; } setDone(result); go("tayyor"); return; }
    if (book && /vaqt|kun/i.test(result.text)) { setWhen({ date, time: "" }); setAgain((old) => old + 1); go("vaqt", true); }
    setError(result.text);
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (step === "xizmat") { if (service) go(steps[1]); else setError("Xizmatni tanlang"); }
    else if (step === "vaqt") { if (when.time) go("kim"); else setError("Vaqtni tanlang"); }
    else if (step === "kim") void send();
    else leave();
  };
  const sum = step === "vaqt" || step === "kim" ? [service?.name, step === "kim" || when.time ? date && book ? nice(date) : "" : "", when.time, price ? cash(price) : ""].filter(Boolean).join(", ") : "";
  const index = steps.indexOf(step);

  return (
    <dialog
      ref={box} aria-label="Yozilish" className={cn("sheet", shown && "in", pull !== null && "hold")} style={{ "--y": `${pull ?? 0}px`, "--kb": `${keys}px` } as React.CSSProperties}
      onCancel={(event) => { event.preventDefault(); leave(); }} onClick={(event) => { if (event.target === event.currentTarget) leave(); }}
    >
      <div
        className="grab"
        onPointerDown={(event) => { if ((event.target as HTMLElement).closest("button") || window.innerWidth >= 860) return; grab.current = { y: event.clientY, at: event.timeStamp }; event.currentTarget.setPointerCapture(event.pointerId); setPull(0); }}
        onPointerMove={(event) => { if (grab.current) setPull(Math.max(0, event.clientY - grab.current.y)); }}
        onPointerUp={(event) => { if (!grab.current) return; const far = event.clientY - grab.current.y, speed = far / (event.timeStamp - grab.current.at + 1); grab.current = null; setPull(null); if (far > 140 || (far > 30 && speed > 0.6)) leave(); }}
        onPointerCancel={() => { grab.current = null; setPull(null); }}
      >
        <i />
        <button type="button" className="round back" aria-label="Orqaga" disabled={index < 1} onClick={() => go(steps[index - 1], true)}><ArrowLeft className="ic" /></button>
        <div className="bar" aria-hidden>{steps.map((one, at) => <b key={one} className={at <= index || step === "tayyor" ? "on" : undefined} />)}</div>
        <button type="button" className="round" aria-label="Yopish" onClick={leave}><X className="ic" /></button>
      </div>
      <form id="bs-yozilish" className="view" noValidate onSubmit={submit}>
        <h2 ref={title} tabIndex={-1}>{done && !book ? "Arizangiz ketdi" : done && !book?.rules.auto ? "Qabul qilindi" : TITLES[step]}</h2>
        <div key={step} className={cn("step slide", back && "from-left")}>
          {step === "xizmat" ? (
            <div className="cards" role="radiogroup" aria-label="Xizmat">
              {services.map((one) => <label key={one.id} className="pick"><input type="radio" name="xizmat" checked={service?.id === one.id} onChange={() => setService(one)} onClick={(event) => { if (event.detail) { setService(one); go(steps[1]); } }} /><span><span className="arch">{one.image ? <img src={one.image} alt="" /> : <span className="blank"><Scissors className="ic" /></span>}</span><strong>{one.name}</strong><small>{costOf(one) ? `${cash(costOf(one))}${one.from ? "dan" : ""}` : "Narxini so'rang"}</small></span></label>)}
            </div>
          ) : step === "vaqt" ? (
            firstFree ? (
              <>
                <div className="cal">
                  <p className="month">{cap(month(from))}{month(from) !== month(to) ? ` – ${month(to)}` : ""} {to.slice(0, 4)}</p>
                  <div className="week" aria-hidden>{["Du", "Se", "Chor", "Pay", "Jum", "Shan", "Yak"].map((one) => <span key={one}>{one}</span>)}</div>
                  <div className="grid" role="radiogroup" aria-label="Kun">{days.map((one) => <label key={one} className={cn("pick", one === clock.today && "today")}><input type="radio" name="kun" data-day={one} aria-label={nice(one)} disabled={!can(one)} checked={one === date} onChange={() => { setWhen({ date: one, time: "" }); setError(""); }} /><span>{Number(one.slice(8))}</span></label>)}</div>
                </div>
                <p className="label">Qulay vaqt</p>
                <div className="times" role="radiogroup" aria-label="Qulay vaqt" aria-busy={!ready} style={ready ? undefined : { opacity: 0.5 }}>{times.map(({ time, problem }) => <label key={time} className="pick" title={problem || undefined}><input type="radio" name="vaqt" data-time={time} aria-label={problem ? `${time}, ${problem.toLowerCase()}` : time} disabled={Boolean(problem) || !ready} checked={when.time === time} onChange={() => { setWhen({ date, time }); setError(""); }} /><span style={problem === "Bu vaqt band" ? { textDecoration: "line-through" } : undefined}>{time}</span></label>)}</div>
              </>
            ) : <p style={{ paddingBottom: 20 }}>Hozircha bo&apos;sh kun yo&apos;q. Telefon orqali yoziling.</p>
          ) : step === "kim" ? (
            <>
              <label className="field"><span>Ism</span><input name="ism" autoComplete="given-name" maxLength={60} enterKeyHint="next" value={form.customer} onChange={(event) => { setForm({ ...form, customer: event.target.value }); setError(""); }} /></label>
              <label className="field"><span>Telefon</span><input name="telefon" autoComplete="tel" enterKeyHint="done" {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} /></label>
              {book ? null : <label className="field"><span>Qulay kun va vaqt</span><textarea name="izoh" rows={2} value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label>}
              {cardOk ? <div className="pays" role="group" aria-label="To'lov turi">{([[false, "Joyida to'layman"], [true, "Karta orqali hozir"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={byCard === value} onClick={() => setByCard(value)}>{label}</button>)}</div> : null}
            </>
          ) : done ? (
            <>
              <div className="ticket"><div>
                <svg className="tick" viewBox="0 0 48 48" aria-hidden><path pathLength="1" d="m13 25 8 8 15-18" /></svg>
                <strong>{service?.name}</strong>{book ? <p>{nice(date)}, {when.time}</p> : null}<p className="t-who">{form.customer.trim()}, №{done.number}</p>
              </div></div>
              <p className="hint">{done.pay === null ? "Karta orqali to'lov hozir ochilmadi, lekin arizangiz qabul qilindi. " : ""}{done.local ? "Bu sinov: sayt hali internetga chiqmagan. Chiqqanidan keyin yozilishlar panelingizga keladi." : book?.rules.auto ? "Sizni shu vaqtda kutamiz." : `Tez orada ${showPhone(cleanPhone(form.phone) ?? "")} raqamiga qo'ng'iroq qilib tasdiqlaymiz.`}</p>
            </>
          ) : null}
        </div>
        <p className="err" role="alert">{error}</p>
      </form>
      {step === "xizmat" ? null : (
        <div className="foot">
          <p className="sum">{sum}</p>
          <button type="submit" form="bs-yozilish" className="btn" disabled={busy}>{busy ? "Yuborilmoqda..." : step === "vaqt" ? "Davom etish" : step === "kim" ? cardOk && byCard ? "To'lovga o'tish" : "Yozilish" : "Yopish"}</button>
        </div>
      )}
    </dialog>
  );
}
