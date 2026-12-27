"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock, House, MapPin, Phone, Users, X, type LucideIcon } from "lucide-react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { addDays, lengthOf, mins, tashkent, timeProblem, timesOf, weekday, type Taken } from "@/lib/booking";
import { factsOf } from "@/lib/design-bind";
import { DENTA_CSS } from "@/lib/denta-css";
import { TOOTH_DEFS, toothIcon } from "@/lib/denta-icons";
import { DENTA_TITLE, type DentaFacts } from "@/lib/denta";
import type { Product, Section, SitePeople, SiteStyle } from "@/lib/data/types";
import { money } from "@/lib/format";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { readJson } from "@/lib/section-presets";
import { cn } from "@/lib/cn";

/**
 * The "Denta" design: the Denta clinic's site as it is, with the owner's name, contacts, services and people.
 * On a phone every part is a screen of its own under a glass menu. The free times are those of the clinic's own calendar, each doctor's apart.
 * Doctors, before/after photos and reviews are what the owner wrote in the cabinet; a part without them is not shown.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Doctor = SitePeople["doctors"][number];
type Tab = "home" | "services" | "book" | "doctors" | "contact";
const ANCHOR: Record<Tab, string> = { home: "asosiy", services: "xizmatlar", book: "yozilish", doctors: "shifokorlar", contact: "aloqa" };
const EXTRA: Record<string, Tab> = { natijalar: "home", sharhlar: "home" };
const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const WEEK = ["Du", "Se", "Chor", "Pay", "Ju", "Sha", "Yak"];
const DAYS = ["dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba"];
export const nice = (iso: string) => `${Number(iso.slice(8))}-${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
export const full = (iso: string) => `${nice(iso)}, ${DAYS[weekday(iso)]}`;
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
export const light = (hex: string) => {
  const value = /^#([0-9a-f]{6})$/i.exec(hex)?.[1] ?? "0f2e2f";
  const [red, green, blue] = [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114;
};
export const costOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
const onHash = (run: () => void) => { window.addEventListener("hashchange", run); window.addEventListener("popstate", run); return () => { window.removeEventListener("hashchange", run); window.removeEventListener("popstate", run); }; };
const tabOf = (hash: string): Tab => { const id = hash.slice(1); return (Object.keys(ANCHOR) as Tab[]).find((one) => ANCHOR[one] === id) ?? EXTRA[id] ?? "home"; };
export const small = () => window.matchMedia("(max-width:760px)").matches;
/** Doctors who do this service. */
export const doing = (doctors: Doctor[], service?: Product) => doctors.filter((one) => !service || !one.services?.length || one.services.includes(service.id));

export function Tooth({ className, strokeWidth = 1.8 }: { className?: string; strokeWidth?: number }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M12 5.5C10 3.8 5 3.2 4.3 7.8c-.5 3.5 1.2 5 1.7 7.7.4 2.3.8 5 2.3 5 2 0 1.500-5.500 3.700-5.500s1.700 5.500 3.700 5.500c1.500 0 1.900-2.700 2.300-5 .5-2.700 2.200-4.200 1.700-7.700C19 3.200 14 3.800 12 5.500z" /></svg>;
}
function Icon({ product }: { product: Product }) {
  return product.image && !product.image.startsWith("/design/") ? <i><img src={product.image} alt="" loading="lazy" /></i> : <i><svg className="si" viewBox="0 0 96 96" aria-hidden dangerouslySetInnerHTML={{ __html: toothIcon(product.name) }} /></i>;
}
const Face = ({ doctor }: { doctor: Doctor }) => (doctor.photo ? <img src={doctor.photo} alt={doctor.name} loading="lazy" /> : <>{doctor.name.replace(/^dr\.?\s*/i, "").trim().charAt(0).toUpperCase()}</>);

type Pick = { service?: Product; doctor?: string; date?: string; time?: string; who?: string };
type Stage = "service" | "doctor" | "time" | "form" | "done";

export function DentaSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  // The small previews of the wizard have no shop around them: they are only a picture.
  const live = Boolean(shipped && shop && !editing);
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const cash = (sum: number) => money(sum, facts.currency);
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): DentaFacts | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as DentaFacts) : null; } catch { return null; } }, [contact.salon]);
  const people = site.style.people;
  const doctors = useMemo(() => people?.doctors ?? [], [people]);
  const cases = people?.cases ?? [], reviews = people?.reviews ?? [];
  // Services with a price stand first, as on the clinic's own site.
  const services = useMemo(() => { const list = site.products.filter((product) => product.active && !product.draft && product.kind !== "mahsulot"); return known ? [...list].sort((a, b) => Number(!costOf(a) && !a.badge) - Number(!costOf(b) && !b.badge)) : list; }, [site.products, known]);
  const priceText = (one: Product) => (costOf(one) ? `${cash(costOf(one))}${one.from ? "dan" : ""}` : one.badge === "Bepul" ? "Bepul" : "Narxi ko'rikda");
  const price = (one: Product) => <span className="num">{priceText(one)}{costOf(one) && costOf(one) < one.price ? <s>{cash(one.price)}</s> : null}</span>;
  const rooms: [string, string][] = known?.rooms ?? (() => { const gallery = site.sections.find((section) => section.type === "gallery" && !section.hidden); return Array.isArray(gallery?.data.images) ? (gallery.data.images as unknown[]).filter((one): one is string => typeof one === "string" && Boolean(one)).slice(0, 8).map((src): [string, string] => [src, ""]) : []; })();
  const faqSection = site.sections.find((section) => section.type === "faq");
  const faq: [string, string][] = known?.faq ?? (faqSection && !faqSection.hidden ? readJson<{ q: string; a: string }[]>(faqSection.data.items, []).map((one) => [one.q, one.a]) : []);
  const book = shop?.book ?? null;

  /* screens of the phone */
  const hash = useSyncExternalStore(onHash, () => (live ? window.location.hash : ""), () => "");
  const tab = tabOf(hash);
  const root = useRef<HTMLDivElement>(null);
  const part = useCallback((id: string) => root.current?.querySelector<HTMLElement>(`[data-part="${id}"]`), []);
  const show = useCallback((to: Tab, anchor = ANCHOR[to]) => {
    if (!live) return;
    if (small()) {
      if (tabOf(window.location.hash) !== to) { window.history.pushState(null, "", `#${ANCHOR[to]}`); window.dispatchEvent(new PopStateEvent("popstate")); }
      window.scrollTo({ top: 0, behavior: "instant" });
      if (anchor !== ANCHOR[to]) requestAnimationFrame(() => part(anchor)?.scrollIntoView());
      return;
    }
    const target = part(anchor);
    if (target) window.scrollTo({ top: to === "home" && anchor === ANCHOR.home ? 0 : target.getBoundingClientRect().top + window.scrollY - (to === "book" ? 74 : 40), behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  }, [live, part]);
  const before = useRef(tab);
  useEffect(() => { if (!live || before.current === tab) return; before.current = tab; if (small()) window.scrollTo({ top: 0, behavior: "instant" }); }, [live, tab]);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    if (!live) return;
    const run = () => setSolid(window.scrollY > 40);
    run();
    window.addEventListener("scroll", run, { passive: true });
    return () => window.removeEventListener("scroll", run);
  }, [live]);

  /* booking */
  const [pick, setPick] = useState<Pick>({});
  const [stage, setStage] = useState<Stage>("service");
  const card = useRef<HTMLDivElement>(null);
  const nextOf = (next: Pick): Stage => (!next.service ? "service" : doctors.length > 1 && doing(doctors, next.service).length > 1 && !next.doctor ? "doctor" : book && !next.time ? "time" : "form");
  const go = (next: Pick, to: Stage = nextOf(next)) => {
    if (!shop || editing) return;
    setPick(next); setStage(to);
    requestAnimationFrame(() => { const box = card.current; if (box && box.getBoundingClientRect().top < 0) { if (small()) window.scrollTo({ top: 0, behavior: "instant" }); else box.scrollIntoView(); } });
  };
  const soon = useSoonest(live ? shop?.book ?? null : null, services, doctors);
  const [all, setAll] = useState(false);

  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const title = texts.d1?.trim() || (facts.title && facts.title !== facts.name ? facts.title : DENTA_TITLE);
  const numbers: [string, string][] = known?.numbers ?? ([[services.length > 1 ? String(services.length) : "", "xizmat turi"], [doctors.length ? String(doctors.length) : "", "shifokor"], [facts.hours.length < 26 ? facts.hours.replace(/^Har kuni,?\s*/i, "") : "", /^har kuni/i.test(facts.hours) ? "har kuni" : "ish vaqti"]] as [string, string][]).filter(([value]) => value);
  const mark = facts.logo || known?.mark || "";
  const logo = <>{mark ? <img src={mark} alt="" className={facts.logo ? "pic" : undefined} /> : <Tooth strokeWidth={1.7} />}<span>{known ? facts.name.toUpperCase() : facts.name}</span></>;
  const map = known?.map ?? (facts.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}` : "");
  const instagram = facts.instagram ? `https://www.instagram.com/${facts.instagram}` : "";
  const links = ([["Telegram", facts.telegram ? `https://t.me/${facts.telegram}` : known ? `https://t.me/${facts.tel}` : ""], ["WhatsApp", known?.whatsapp ?? ""], ["Instagram", instagram], ["Yo'l ko'rsatish", map]] as [string, string][]).filter(([, href]) => href);
  const menu = ([["Xizmatlar", "services", "xizmatlar", services.length], ["Natijalar", "home", "natijalar", cases.length], ["Shifokorlar", "doctors", "shifokorlar", doctors.length], ["Sharhlar", "home", "sharhlar", reviews.length], ["Aloqa", "contact", "aloqa", 1]] as [string, Tab, string, number][]).filter((one) => one[3]);
  const tabs = ([["home", "Asosiy", House, true], ["services", "Xizmatlar", Tooth, services.length > 0], ["book", "Yozilish", CalendarDays, services.length > 0], ["doctors", "Shifokor", Users, doctors.length > 0], ["contact", "Aloqa", MapPin, true]] as [Tab, string, LucideIcon | typeof Tooth, boolean][]).filter((one) => one[3]);
  const order = <button type="button" className="btn" onClick={() => show("book")}>{say("d2", facts.button || "Qabulga yozilish")}</button>;
  const color = site.style.primary;

  return (
    <div ref={root} className="dn-all" style={{ "--leaf": color, "--mist": site.style.page || "#EAF0EF", "--on": light(color) > 165 ? "#14161f" : "#fff", "--pale": light(color) > 165 ? "#3a4646" : "#c9d9d7" } as CSSProperties}>
      <style>{DENTA_CSS}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden dangerouslySetInnerHTML={{ __html: TOOTH_DEFS.replace(/^[\s\S]*?<defs>/, "<defs>").replace(/<\/svg>\s*$/, "") }} />
      <div className={cn("dn", live && "live")} data-tab={tab}>
        <header className={cn("top", solid && "solid")}>
          <button type="button" className="logo" aria-label={facts.name} onClick={() => show("home")}>{logo}</button>
          <nav aria-label="Bo'limlar">{menu.map(([label, to, anchor]) => <button key={label} type="button" onClick={() => show(to, anchor)}>{label}</button>)}</nav>
          {facts.tel ? <a className="call" href={`tel:${facts.tel}`} aria-label={`Qo'ng'iroq qilish: ${facts.phone}`}><Phone className="ic" />{facts.phone}</a> : null}
          <button type="button" className="btn small" onClick={() => show("book")}>Qabulga yozilish</button>
        </header>
        <main>
          <section className="hero" data-part="asosiy" data-tab="home">
            {facts.image ? <img className="hero-img" src={facts.image} alt="" fetchPriority="high" /> : null}
            <div className="wrap hero-in">
              <h1>{editing ? say("d1", title) : title}</h1>
              {facts.text ? <p>{facts.text}</p> : null}
              <div className="hero-act">{order}{soon ? <button type="button" className="soon" onClick={() => { go({ service: soon.service, doctor: doctors.length ? "any" : undefined, date: soon.date }, "time"); show("book"); }}><Clock className="ic" /><span className="num">Eng yaqin vaqt: {soon.near}, {soon.time}</span></button> : null}</div>
              {numbers.length > 1 ? <dl className="facts">{numbers.map(([value, text]) => <div key={text}><dt>{text}</dt><dd>{value}</dd></div>)}</dl> : null}
            </div>
          </section>

          {cases.length ? (
            <section className="sec wrap" data-part="natijalar" data-tab="home">
              <div className="sec-head"><h2>{say("d3", "Oldin va keyin")}</h2><p>Klinikamizdagi haqiqiy ishlar. Chiziqni chapga suring, yakuniy natija ochiladi.</p></div>
              <Cases list={cases} />
            </section>
          ) : null}

          {services.length ? (
            <section className="sec wrap" data-part="xizmatlar" data-tab="services">
              <div className="sec-head"><h2>{say("d4", "Xizmatlar va narxlar")}</h2><p>Yakuniy narx davolashdan oldin aytiladi.</p></div>
              <ul className="services">{services.slice(0, all ? undefined : 6).map((one) => <li key={one.id}><button type="button" data-good={one.id} onClick={() => { go({ service: one }); show("book"); }}><Icon product={one} /><b>{one.name}</b>{price(one)}</button></li>)}</ul>
              {services.length > 6 && !all ? <button type="button" className="btn ghost services-more" onClick={() => setAll(true)}>Yana {services.length - 6} ta xizmat</button> : null}
            </section>
          ) : null}

          {doctors.length ? (
            <section className="sec wrap" data-part="shifokorlar" data-tab="doctors">
              <div className="sec-head"><h2>{say("d5", "Shifokorlar")}</h2><p>Shifokorni tanlang, uning bo&apos;sh vaqtlari ko&apos;rinadi.</p></div>
              <ul className="doctors">{doctors.map((one) => <li key={one.id} className={cn("doc", doctors.length === 1 && "solo")}><div className="ph"><Face doctor={one} /></div><div className="in"><div><h3>{one.name}</h3>{one.job ? <p className="sp">{one.job}</p> : null}</div>{one.years ? <dl><div><dt>Tajriba</dt><dd>{one.years} yil</dd></div></dl> : null}<button type="button" className="btn dark small" onClick={() => { go({ doctor: one.id }, "service"); show("book"); }}>Vaqt tanlash</button></div></li>)}</ul>
            </section>
          ) : null}

          {services.length ? (
            <section className={cn("sec book-sec", stage !== "service" && "going")} data-part="yozilish" data-tab="book">
              <div className="wrap book-grid">
                <div className="sec-head"><h2>{say("d6", "Qabulga yozilish")}</h2><p>{book || !shop ? "Faqat haqiqatan bo'sh vaqtlar ko'rinadi." : "Ma'lumotingizni qoldiring, vaqtni kelishamiz."}</p>{facts.tel ? <p className="book-alt">Telefonda yozilish qulaymi?<br /><a href={`tel:${facts.tel}`}>{facts.phone}</a></p> : null}</div>
                <div className="book" ref={card} data-stage={stage}>
                  <Booking pick={pick} stage={stage} go={go} services={services} doctors={doctors} price={price} place={[facts.address, known?.metro].filter(Boolean).join(", ")} name={facts.name} cash={cash} color={color} />
                </div>
              </div>
            </section>
          ) : null}

          {reviews.length ? (
            <section className="sec" data-part="sharhlar" data-tab="home">
              <div className="wrap reviews-head"><div className="sec-head"><h2>{say("d7", "Bemorlar nima deydi")}</h2></div>{known ? <a className="score" href={known.map} target="_blank" rel="noopener"><b>{known.rating}</b><span><u>Yandex Xaritalar</u>{known.marks} ta baho, {known.said} ta sharh</span></a> : null}</div>
              <ul className="reviews" tabIndex={0} aria-label="Sharhlar">{reviews.map((one) => <li key={one.id}><blockquote>{one.text}</blockquote><footer><span><b>{one.name}</b>{one.date}</span>{known ? <span>Yandex</span> : null}</footer></li>)}
                {instagram ? <li className="insta"><div><b>{known ? `Instagramda ${known.followers} obunachi` : "Instagram sahifamiz"}</b><p>Yangi ishlar va natijalar.</p></div><a className="btn ghost small" href={instagram} target="_blank" rel="noopener">Sahifani ochish</a></li> : null}</ul>
            </section>
          ) : null}

          {rooms.length || known ? (
            <section className="sec wrap" data-part="klinika" data-tab="home">
              <div className="sec-head"><h2>{say("d8", "Klinika ichkarisi")}</h2></div>
              <div className="rooms">{rooms.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}</div>
              {known ? <ul className="perks">{known.perks.map(([head, text]) => <li key={head}><b>{head}</b>{text}</li>)}</ul> : null}
            </section>
          ) : null}

          {faq.length ? (
            <section className="sec wrap faq-sec" data-tab="services">
              <div className="sec-head"><h2>Ko&apos;p so&apos;raladigan savollar</h2></div>
              <div className="faq">{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
            </section>
          ) : null}

          <section className="sec wrap" data-part="aloqa" data-tab="contact" data-contact="">
            <div className="sec-head"><h2>{facts.address ? "Manzil va aloqa" : "Aloqa"}</h2></div>
            <div className={cn("contact", !known && "plain")}>
              {known ? <figure><img src={known.photo} alt={`${facts.name} klinikasining ko'chadan ko'rinishi`} loading="lazy" /></figure> : null}
              <div className="contact-info">
                {facts.address ? <div><h3>{facts.address}</h3>{known ? <p className="muted">{known.metro}</p> : null}</div> : null}
                {facts.tel || facts.hours ? <div>{facts.tel ? <a className="tel num" href={`tel:${facts.tel}`}>{facts.phone}</a> : null}{facts.hours ? <p className="muted">{facts.hours}</p> : null}</div> : null}
                {links.length ? <div className="links">{links.map(([label, href]) => <a key={label} className="btn ghost small" href={href} target="_blank" rel="noopener">{label}</a>)}</div> : null}
                {facts.about && !known ? <p className="muted">{facts.about}</p> : null}
              </div>
              {known ? <div className="map"><a href={known.map} target="_blank" rel="noopener" aria-label="Yandex Xaritada ochish"><img src="/denta/xarita.svg" alt="" loading="lazy" /><i><img src={known.mark} alt="" /></i><span>Yo&apos;lni ko&apos;rsatish</span></a><small>© OpenStreetMap</small></div> : null}
            </div>
          </section>
        </main>
        <footer className="foot"><div className="wrap"><span className="logo">{logo}</span><p>Davolashga qarshi ko&apos;rsatmalar bo&apos;lishi mumkin. Shifokor bilan maslahatlashing.</p></div></footer>
      </div>
      {live ? <Dock items={tabs} at={Math.max(0, tabs.findIndex(([id]) => id === tab))} go={(index) => show(tabs[index][0])} /> : null}
    </div>
  );
}

/** Two photos of one work under a line that is dragged along. */
function Cases({ list }: { list: SitePeople["cases"] }) {
  const [at, setAt] = useState(0);
  const [cut, setCut] = useState(50);
  const one = list[at] ?? list[0];
  return (
    <div className={cn("case", list.length < 2 && "one")}>
      <div className="ba" style={{ "--p": `${cut}%` } as CSSProperties}>
        <img src={one.after} alt={`${one.title || "Davolash"}: keyin`} /><img className="b" src={one.before} alt={`${one.title || "Davolash"}: oldin`} />
        <input type="range" min={0} max={100} step={0.5} value={cut} aria-label="Oldingi va keyingi holatni solishtirish" onChange={(event) => setCut(Number(event.target.value))} />
        <span className="bar"><i><ChevronLeft className="ic" /><ChevronRight className="ic" /></i></span><span className="tag tb" style={{ opacity: cut < 16 ? 0 : 1 }}>Oldin</span><span className="tag ta" style={{ opacity: cut > 84 ? 0 : 1 }}>Keyin</span>
      </div>
      {list.length > 1 ? <div className="case-tabs">{list.map((item, index) => <button key={item.id} type="button" aria-pressed={index === at} onClick={() => { setAt(index); setCut(50); }}><b>{item.title || `${index + 1}-ish`}</b></button>)}</div> : null}
    </div>
  );
}

export type Book = NonNullable<NonNullable<ReturnType<typeof useShop>>["book"]>;
export type Clock = { today: string; at: number };
/** Times of one day for a service; with several doctors the free one is found for each time. */
export function freeTimes(book: Book, clock: Clock, date: string, taken: Taken, service: Product, doctors: Doctor[], doctor?: string) {
  const minutes = lengthOf([service]), team = doctors.length;
  const can = doctors.length ? (doctor && doctor !== "any" ? doctors.filter((one) => one.id === doctor) : doing(doctors, service)) : [];
  return timesOf(book.rules, date).flatMap((time): { time: string; busy: boolean; who?: string }[] => {
    if (!can.length) { const problem = timeProblem(book.rules, taken, { date, time, minutes, ...clock }); return problem && problem !== "Bu vaqt band" ? [] : [{ time, busy: Boolean(problem), who: undefined }]; }
    const tries = can.map((one) => ({ who: one.id, problem: timeProblem(book.rules, taken, { date, time, minutes, ...clock, who: one.id, team }) }));
    const free = tries.find((one) => !one.problem);
    return free ? [{ time, busy: false, who: free.who }] : tries.some((one) => one.problem === "Bu vaqt band") ? [{ time, busy: true, who: undefined }] : [];
  });
}

/** "Eng yaqin vaqt: bugun, 15:30" for the first service. */
function useSoonest(book: Book | null, services: Product[], doctors: Doctor[]) {
  const [soon, setSoon] = useState<{ service: Product; date: string; time: string; near: string } | null>(null);
  const latest = useRef({ book, services, doctors });
  useEffect(() => { latest.current = { book, services, doctors }; });
  const on = Boolean(book && services.length);
  useEffect(() => {
    if (!on) return;
    let alive = true;
    void (async () => {
      const { book, services, doctors } = latest.current, service = services[0];
      if (!book || !service) return;
      const clock = tashkent();
      for (let step = 0, asked = 0; step <= book.rules.ahead && asked < 4; step += 1) {
        const date = addDays(clock.today, step);
        if (!freeTimes(book, clock, date, [], service, doctors).length) continue;
        asked += 1;
        const free = freeTimes(book, clock, date, await book.taken(date), service, doctors).find((one) => !one.busy);
        if (!alive) return;
        if (free) { setSoon({ service, date, time: free.time, near: step === 0 ? "bugun" : step === 1 ? "ertaga" : nice(date) }); return; }
      }
    })();
    return () => { alive = false; };
  }, [on]);
  return on ? soon : null;
}

/** The visit as a file for the calendar of the visitor's own phone. */
export function visitFile({ name, place, number, service, date, time }: { name: string; place: string; number: string; service: Product; date: string; time: string }) {
  const start = Date.parse(`${date}T00:00:00Z`) + (mins(time) - 300) * 60_000;
  const stamp = (at: number) => new Date(at).toISOString().replace(/[-:]|\.\d+/g, "");
  const plain = (text: string) => text.replace(/[\\;,]/g, "\\$&");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sayt Studio//UZ", "BEGIN:VEVENT", `UID:qabul-${number}@saytstudio`, `DTSTAMP:${stamp(start)}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(start + lengthOf([service]) * 60_000)}`, `SUMMARY:${plain(`${name}: ${service.name}`)}`, `LOCATION:${plain(place)}`, "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", `DESCRIPTION:${plain(name)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export function PayWindow({ pay, number, color, close }: { pay: CardPay; number: string; color: string; close: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-[#0b1020]/50"><section role="dialog" aria-modal="true" aria-label="To'lov" className="flex h-full w-full max-w-[440px] flex-col bg-white text-[#14161f] shadow-2xl">
      <header className="flex items-center justify-between border-b border-[#e6eaf2] px-5 py-4"><h2 className="text-[21px] font-bold">To&apos;lov</h2><button type="button" aria-label="Yopish" onClick={() => close()} className="grid size-10 place-items-center rounded-full hover:bg-slate-100"><X className="size-5" /></button></header>
      <PayByCard first={pay} number={number} word="Yozilish" main={{ background: color, color: light(color) > 165 ? "#14161f" : "#fff" }} close={close} />
    </section></div>
  );
}

function Booking({ pick, stage, go, services, doctors, price, place, name, cash, color }: { pick: Pick; stage: Stage; go: (next: Pick, to?: Stage) => void; services: Product[]; doctors: Doctor[]; price: (one: Product) => ReactNode; place: string; name: string; cash: (sum: number) => string; color: string }) {
  const shop = useShop();
  const book = shop?.book ?? null;
  const [form, setForm] = useState({ customer: "", phone: "", note: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [byCard, setByCard] = useState(false);
  const [done, setDone] = useState<{ number: string; local: boolean } | null>(null);
  const [pay, setPay] = useState<{ pay: CardPay; number: string } | null>(null);
  const [again, setAgain] = useState(0);
  const able = doing(doctors, pick.service);
  const chosen = doctors.find((one) => one.id === (pick.who ?? pick.doctor)) ?? (able.length === 1 ? able[0] : undefined);
  const many = able.length > 1;
  const rows: [Stage, string, string][] = [];
  if (pick.service && stage !== "service") rows.push(["service", "Xizmat", pick.service.name]);
  if ((pick.doctor || chosen) && stage !== "doctor" && stage !== "done" && doctors.length) rows.push([many ? "doctor" : "service", "Shifokor", chosen?.name ?? "Eng yaqin vaqtdagi"]);
  if (pick.time && stage === "form") rows.push(["time", "Vaqt", `${full(pick.date!)}, ${pick.time}`]);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!shop || !pick.service || busy) return;
    if (!form.customer.trim()) { setError("Ismingizni yozing"); return; }
    if (!cleanPhone(form.phone)) { setError("Telefonni to'liq yozing: +998 90 123 45 67"); return; }
    setBusy(true);
    const result = await shop.visit(pick.service, { ...form, card: cardOk && byCard, when: book ? { date: pick.date!, time: pick.time! } : undefined, doctor: chosen });
    setBusy(false);
    if (result.ok) { setError(""); setDone(result); if (result.pay) setPay({ pay: result.pay, number: result.number }); go(pick, "done"); return; }
    if (book && /vaqt|kun/i.test(result.text)) { setAgain((old) => old + 1); go({ ...pick, time: undefined, who: undefined }, "time"); }
    setError(result.text);
  };
  const cost = pick.service && !pick.service.hidePrice ? pick.service.salePrice || pick.service.price : 0;
  const cardOk = Boolean(shop?.card && cost && !pick.service?.from);
  const payWindow = pay ? <PayWindow pay={pay.pay} number={pay.number} color={color} close={() => setPay(null)} /> : null;

  if (stage === "done" && done) {
    const link = pick.service && pick.time ? visitFile({ name, place, number: done.number, service: pick.service, date: pick.date!, time: pick.time }) : "";
    return (
      <>
        <div className="done"><span className="ok"><Check className="ic" /></span><h3>{pick.time ? `${nice(pick.date!)}, soat ${pick.time} da kutamiz` : "Arizangiz qabul qilindi"}</h3><p>№{done.number}. {pick.service?.name}{chosen ? `, shifokor ${chosen.name}` : ""}.{place ? ` ${place}.` : ""}</p>
          <p className="muted">{done.local ? "Bu sinov: sayt hali internetga chiqmagan. Chiqqanidan keyin yozilishlar panelingizga keladi." : book?.rules.auto ? "Yozuvingiz tasdiqlandi." : `Tasdiqlash uchun ${showPhone(cleanPhone(form.phone) ?? "")} raqamiga qo'ng'iroq qilamiz.`}</p>
          <div className="row">{link ? <a className="btn dark" download="qabul.ics" href={link}>Kalendarga qo&apos;shish</a> : null}<button type="button" className="btn ghost" onClick={() => { setDone(null); go({}, "service"); }}>Yana yozilish</button></div></div>
        {payWindow}
      </>
    );
  }
  const only = doctors.find((one) => one.id === pick.doctor);
  return (
    <>
      {rows.length ? <div className="picked">{rows.map(([to, label, text]) => <button key={label} type="button" onClick={() => { setError(""); go(to === "service" ? { doctor: pick.doctor } : to === "doctor" ? { service: pick.service } : { ...pick, time: undefined, who: undefined }, to); }}><span>{label}</span><b>{text}</b><em>O&apos;zgartirish</em></button>)}</div> : null}
      <div key={stage} className="stage">
        {stage === "service" ? (
          <><h3>Qaysi xizmat kerak?</h3><div className="opts">{services.filter((one) => !only || doing([only], one).length).map((one) => <button key={one.id} type="button" className="sv" data-id={one.id} onClick={() => go({ service: one, doctor: pick.doctor })}><Icon product={one} /><b>{one.name}</b>{price(one)}<ChevronRight className="ic" /></button>)}</div></>
        ) : stage === "doctor" ? (
          <><h3>Shifokorni tanlang</h3><div className="opts">
            {book ? <button type="button" className="dr all" data-id="any" onClick={() => go({ ...pick, doctor: "any" })}><i><Clock className="ic" /></i><b>Farqi yo&apos;q</b><span>Eng yaqin bo&apos;sh vaqtni ko&apos;rsatamiz</span><ChevronRight className="ic" /></button> : null}
            {able.map((one) => <button key={one.id} type="button" className="dr" data-id={one.id} onClick={() => go({ ...pick, doctor: one.id })}><i><Face doctor={one} /></i><b>{one.name}</b><span>{one.job}</span><ChevronRight className="ic" /></button>)}</div></>
        ) : stage === "time" && book && pick.service ? (
          <Times key={`${pick.service.id}/${pick.doctor}/${again}`} book={book} service={pick.service} doctors={doctors} doctor={pick.doctor ?? chosen?.id} date={pick.date} error={error} choose={(date, time, who) => { setError(""); go({ ...pick, date, time, who }, "form"); }} />
        ) : (
          <><h3>Siz bilan qanday bog&apos;lanamiz?</h3>
            <form className="form" noValidate onSubmit={send}>
              <label className="field">Ismingiz<input name="ism" autoComplete="name" maxLength={80} value={form.customer} onChange={(event) => { setForm({ ...form, customer: event.target.value }); setError(""); }} /></label>
              <label className="field">Telefon raqamingiz<input name="telefon" autoComplete="tel" {...phoneField(form.phone, (phone) => { setForm((old) => ({ ...old, phone })); setError(""); })} /></label>
              <label className="field"><span>{book ? "Izoh" : "Qulay kun va vaqt"} <small>(ixtiyoriy)</small></span><input name="izoh" maxLength={300} placeholder={book ? "Masalan, chap tomonda tish og'riyapti" : "Masalan, juma, tushdan keyin"} value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label>
              {cardOk ? <div className="pays" role="group" aria-label="To'lov turi">{([[false, "Klinikada to'layman"], [true, `Karta orqali hozir, ${cash(cost)}`]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={byCard === value} onClick={() => setByCard(value)}>{label}</button>)}</div> : null}
              <p className="err" role="alert">{error}</p>
              <button type="submit" className="btn wide" disabled={busy}>{busy ? "Yuborilmoqda..." : cardOk && byCard ? "To'lovga o'tish" : "Yozilishni tasdiqlash"}</button>
            </form></>
        )}
      </div>
      {payWindow}
    </>
  );
}

/** Whole weeks to choose a day from and the times of that day. */
function Times({ book, service, doctors, doctor, date: wished, error, choose }: { book: Book; service: Product; doctors: Doctor[]; doctor?: string; date?: string; error: string; choose: (date: string, time: string, who?: string) => void }) {
  const hours = useRef<HTMLDivElement>(null);
  const [clock] = useState(() => tashkent());
  const { rules } = book;
  const can = (date: string) => date >= clock.today && freeTimes(book, clock, date, [], service, doctors, doctor).length > 0;
  const last = addDays(clock.today, Math.min(rules.ahead, 34));
  const cells: string[] = [];
  for (let day = addDays(clock.today, -weekday(clock.today)); day <= last || weekday(day); day = addDays(day, 1)) cells.push(day);
  const days = cells.filter((day) => day <= last && can(day));
  const [picked, setPicked] = useState(wished && days.includes(wished) ? wished : days[0] ?? "");
  const [taken, setTaken] = useState<{ date: string; list: Taken }>({ date: "", list: [] });
  useEffect(() => {
    if (!picked) return;
    let alive = true;
    void book.taken(picked).then((list) => { if (alive) setTaken({ date: picked, list }); });
    return () => { alive = false; };
    // The book is new on every drawing; only the day matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked]);
  if (!picked) return <><h3>Kun va vaqtni tanlang</h3><p>Yaqin kunlarda bo&apos;sh vaqt yo&apos;q. Telefon orqali yoziling.</p></>;
  const ready = taken.date === picked;
  const times = ready ? freeTimes(book, clock, picked, taken.list, service, doctors, doctor) : [];
  const free = times.filter((one) => !one.busy).length;
  const near = picked === clock.today ? "Bugun, " : picked === addDays(clock.today, 1) ? "Ertaga, " : "";
  const parts = ([["Ertalab", 0, 720], ["Kunduzi", 720, 1020], ["Kechqurun", 1020, 1440]] as const).map(([label, from, to]) => ({ label, list: times.filter((one) => mins(one.time) >= from && mins(one.time) < to) })).filter((one) => one.list.length);
  return (
    <>
      <h3>Kun va vaqtni tanlang</h3>
      <p className="err" role="alert">{error}</p>
      <div className="month">
        <div className="mh"><b>{cap(MONTHS[Number(picked.slice(5, 7)) - 1])} {picked.slice(0, 4)}</b><span>yashil nuqta: qabul kuni</span></div>
        <div className="wk" aria-hidden>{WEEK.map((one) => <span key={one}>{one}</span>)}</div>
        <div className="grid">{cells.map((day) => { const on = days.includes(day); return <button key={day} type="button" data-day={day} className={cn("num", day === clock.today && "today")} disabled={!on} aria-pressed={day === picked} aria-label={`${full(day)}${on ? "" : ", yozilib bo'lmaydi"}`} onClick={() => { setPicked(day); if (small()) requestAnimationFrame(() => hours.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }}>{day.endsWith("-01") ? <small>{MONTHS[Number(day.slice(5, 7)) - 1].slice(0, 3)}</small> : null}{Number(day.slice(8))}</button>; })}</div>
      </div>
      <div ref={hours} className="day scroll-mt-[84px]" aria-live="polite">
        <div className="dh"><b>{near}{near ? nice(picked) : full(picked)}</b><span>{!ready ? "Yuklanmoqda…" : free ? `${free} ta bo'sh vaqt` : "Bo'sh vaqt qolmadi"}</span></div>
        {parts.map(({ label, list }) => <div key={label} className="part"><span>{label}</span><div className="slots">{list.map((one) => <button key={one.time} type="button" className="num" data-time={one.time} disabled={one.busy} aria-label={one.busy ? `${one.time}, band` : one.time} onClick={() => choose(picked, one.time, one.who)}>{one.time}</button>)}</div></div>)}
      </div>
    </>
  );
}

/** The glass menu of a phone: the drop moves like a spring and can be dragged along. */
export function Dock({ items, at, go }: { items: [id: string, label: string, icon: LucideIcon | typeof Tooth, wide?: boolean, count?: number][]; at: number; go: (index: number) => void }) {
  const bar = useRef<HTMLElement>(null);
  const drop = useRef<HTMLSpanElement>(null);
  const s = useRef({ x: 0, v: 0, to: 0, held: false, dragged: false, from: 0, frame: 0 });
  const [hot, setHot] = useState<number | null>(null);
  const [compact, setCompact] = useState(false);
  const [lens, setLens] = useState<{ src: string; w: number; h: number } | null>(null);
  const count = items.length;
  const cell = useCallback(() => ((bar.current?.offsetWidth ?? 10) - 10) / count, [count]);
  const run = useCallback(() => {
    const o = s.current, calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    cancelAnimationFrame(o.frame);
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      if (calm) { o.x = o.to; o.v = 0; } else { o.v += ((o.to - o.x) * 420 - o.v * 27) * dt; o.x += o.v * dt; }
      const rest = Math.abs(o.to - o.x) < 0.3 && Math.abs(o.v) < 4, pull = Math.min(Math.abs(o.v) / 2600, 0.28);
      if (rest && !o.held) { o.x = o.to; o.v = 0; }
      if (drop.current) drop.current.style.transform = `translateX(${o.x}px) scale(${1 + pull + (o.held ? 0.06 : 0)},${1 - pull * 0.55 + (o.held ? 0.08 : 0)})`;
      if (!rest || o.held) o.frame = requestAnimationFrame(step);
    };
    o.frame = requestAnimationFrame(step);
  }, []);
  useLayoutEffect(() => {
    const o = s.current;
    const place = () => { o.to = at * cell(); run(); };
    place();
    window.addEventListener("resize", place);
    return () => { window.removeEventListener("resize", place); cancelAnimationFrame(o.frame); };
  }, [at, cell, run]);
  useEffect(() => {
    let last = window.scrollY;
    const look = () => { const y = window.scrollY; if (Math.abs(y - last) > 6) { setCompact(y > last && y > 80); last = y; } };
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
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
        const dx = x - Math.min(Math.max(x, radius), w - radius), dy = y - radius, far = Math.hypot(dx, dy) || 1, bend = Math.max(0, 1 - (radius - far) / 18) ** 2;
        map.data.set([128 - (dx / far) * bend * 127, 128 - (dy / far) * bend * 127, 128, 255], (y * w + x) * 4);
      }
      pen.putImageData(map, 0, 0);
      setLens({ src: canvas.toDataURL(), w, h });
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, []);
  const near = (x: number) => { const box = bar.current!.getBoundingClientRect(); return Math.max(0, Math.min(count - 1, ((x - box.left) * (bar.current!.offsetWidth / box.width) - 5) / cell() - 0.5)); };
  const end = (event: React.PointerEvent) => {
    const o = s.current;
    if (!o.held) return;
    o.held = false;
    setHot(null);
    if (o.dragged) { const index = Math.round(near(event.clientX)); o.to = at * cell(); if (event.type === "pointerup" && index !== at) go(index); }
    run();
  };
  return (
    <>
      {lens ? <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}><filter id="dn-lens" x="0" y="0" width={lens.w} height={lens.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feImage href={lens.src} x="0" y="0" width={lens.w} height={lens.h} result="m" /><feDisplacementMap in="SourceGraphic" in2="m" scale="36" xChannelSelector="R" yChannelSelector="G" /></filter></svg> : null}
      <nav ref={bar} aria-label="Asosiy menyu" className={cn("dock", lens && "lens", compact && hot === null && "compact", hot !== null && "held")} style={{ "--n": count } as CSSProperties}
        onPointerDown={(event) => { const o = s.current; o.held = true; o.dragged = false; o.from = event.clientX; run(); }}
        onPointerMove={(event) => { const o = s.current; if (!o.held || (!o.dragged && Math.abs(event.clientX - o.from) < 8)) return; if (!o.dragged) { o.dragged = true; event.currentTarget.setPointerCapture(event.pointerId); } const place = near(event.clientX); o.to = place * cell(); setHot(Math.round(place)); }}
        onPointerUp={end} onPointerCancel={end} onPointerLeave={(event) => { if (!s.current.dragged) end(event); }}
        onClickCapture={(event) => { if (s.current.dragged) { event.preventDefault(); event.stopPropagation(); s.current.dragged = false; } }}>
        <span className="drop" ref={drop} />
        {items.map(([id, label, Icon, , count], index) => <button key={id} type="button" aria-current={(hot ?? at) === index ? "page" : undefined} onClick={() => go(index)}><Icon className="ic" strokeWidth={1.8} /><span>{label}</span>{count ? <b className="badge">{count}</b> : null}</button>)}
      </nav>
    </>
  );
}
