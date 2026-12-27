"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, List, MapPin, Phone, Users } from "lucide-react";
import type { CardPay } from "./card-pay";
import { Dock, PayWindow, Tooth, costOf, doing, freeTimes, full, light, visitFile, type Book } from "./denta-site";
import { useShop } from "./shop";
import { addDays, tashkent, weekday, type Taken } from "@/lib/booking";
import { cn } from "@/lib/cn";
import type { Product, Section, SitePeople, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { money } from "@/lib/format";
import { cleanPhone, phoneField, showPhone } from "@/lib/phone";
import { SADAF_LEAD, SADAF_TITLE, SMILES, TEETH, TROUBLES, adviceFor, smile, toothName } from "@/lib/sadaf";
import { SADAF_CSS } from "@/lib/sadaf-css";
import { readJson } from "@/lib/section-presets";

/**
 * The "Sadaf" design: the Sadaf Dental page as it is, with the owner's name, contacts, services and people.
 * The visitor points at a tooth on the map, sees which service may be needed and is booked into the clinic's own calendar.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Doctor = SitePeople["doctors"][number];
const ANY = "any";
const SHORT = ["Du", "Se", "Chor", "Pay", "Ju", "Sha", "Yak"], MONTH = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const dayName = (iso: string) => `${SHORT[weekday(iso)]}, ${Number(iso.slice(8))}-${MONTH[Number(iso.slice(5, 7)) - 1]}`;

function Shell() {
  return <svg viewBox="0 0 40 40" aria-hidden><path d="M20 36C8 32 2 23 3 13 9 5 31 5 37 13c1 10-5 19-17 23Z" fill="var(--red)" /><path d="M20 33V9M20 33 11 11M20 33l9-22" stroke="var(--pink)" strokeWidth="2.4" strokeLinecap="round" /></svg>;
}

type Wish = { service?: string; doctor?: string; turn: number };
type Person = { customer: string; phone: string; note: string };

export function SadafSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText);
  const live = Boolean(shipped && shop && !editing);
  const facts = useMemo(() => factsOf(site), [site]);
  const texts = site.style.texts ?? {};
  const cash = (sum: number) => money(sum, facts.currency);
  const people = site.style.people;
  const doctors = useMemo(() => people?.doctors ?? [], [people]);
  const cases = people?.cases ?? [];
  const services = useMemo(() => site.products.filter((product) => product.active && !product.draft && product.kind !== "mahsulot"), [site.products]);
  const cost = (one: Product) => (costOf(one) ? `${cash(costOf(one))}${one.from ? "dan" : ""}` : "Narxi ko'rikda");
  const faqSection = site.sections.find((section) => section.type === "faq");
  const faq = faqSection && !faqSection.hidden ? readJson<{ q: string; a: string }[]>(faqSection.data.items, []) : [];
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  const [tooth, setTooth] = useState(16);
  const [trouble, setTrouble] = useState(0);
  const advice = adviceFor(services, tooth, trouble);
  const [wish, setWish] = useState<Wish>({ turn: 0 });
  // What the visitor has typed stays when another service or doctor sends them to the form again.
  const [person, setPerson] = useState<Person>({ customer: "", phone: "", note: "" });

  const [at, setAt] = useState("xarita");
  const locked = useRef(0);
  const show = useCallback((id: string) => {
    setMenu(false);
    const target = live ? root.current?.querySelector<HTMLElement>(`[data-part="${id}"]`) : null;
    if (!target) return;
    locked.current = performance.now() + 900;
    setAt(id);
    window.scrollTo({ top: id === "xarita" ? 0 : target.getBoundingClientRect().top + window.scrollY - (window.innerWidth <= 760 ? 62 : 70), behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  }, [live]);
  useEffect(() => {
    if (!live) return;
    const look = () => {
      if (performance.now() < locked.current) return;
      const parts = [...(root.current?.querySelectorAll<HTMLElement>("[data-part]") ?? [])];
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const now = end ? parts.at(-1) : parts.filter((one) => one.getBoundingClientRect().top < window.innerHeight * 0.45).at(-1);
      if (now?.dataset.part) setAt(now.dataset.part);
    };
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, [live]);
  const book = ({ note, ...next }: Omit<Wish, "turn"> & { note?: string }) => { if (editing) return; if (note) setPerson((old) => ({ ...old, note })); setWish((old) => ({ ...next, turn: old.turn + 1 })); show("qabul"); };

  const say = (id: string, drawn: string): ReactNode => {
    const text = texts[id] ?? drawn;
    if (!editing) return text.trim() ? text : null;
    return <span key={text} className="edit" contentEditable suppressContentEditableWarning spellCheck={false} onClick={(event) => event.stopPropagation()} onBlur={(event) => { const next = event.currentTarget.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (next !== text) onText?.(id, next); }}>{text}</span>;
  };
  const title = facts.title && facts.title !== facts.name ? facts.title : SADAF_TITLE;
  const button = facts.button || "Qabulga yozilish";
  const logo = <>{facts.logo ? <img src={facts.logo} alt="" /> : <Shell />}<span>{facts.name}</span></>;
  const links = ([["Telegram", facts.telegram ? `https://t.me/${facts.telegram}` : ""], ["Instagram", facts.instagram ? `https://www.instagram.com/${facts.instagram}` : ""]] as const).filter(([, href]) => href);
  const nav = ([["xizmatlar", "Xizmatlar", services.length], ["natija", "Natija", 1], ["shifokorlar", "Shifokorlar", doctors.length], ["savollar", "Savollar", faq.length], ["aloqa", "Aloqa", 1]] as const).filter((one) => one[2]);
  const tabs: Parameters<typeof Dock>[0]["items"] = [["xarita", "Tishlar", Tooth, true], ["xizmatlar", "Xizmatlar", List, true], ["qabul", "Yozilish", CalendarDays, true], ["shifokorlar", "Shifokor", Users, true], ["aloqa", "Aloqa", MapPin, true]];
  const items = tabs.filter(([id]) => (id === "shifokorlar" ? doctors.length : id === "xizmatlar" || id === "qabul" ? services.length : true));
  // Parts without a place of their own in the glass menu light up the nearest one above.
  const lit = items.findIndex(([id]) => id === (at === "natija" ? "xizmatlar" : at === "savollar" ? "qabul" : at));

  const red = site.style.primary, own = red.toUpperCase() !== "#C9184A";
  const colors = own
    ? { "--red": red, "--ink": `color-mix(in srgb,${red} 24%,#14060c)`, "--pink": `color-mix(in srgb,${red} 30%,#fff)`, "--soft": `color-mix(in srgb,${red} 11%,#fff)`, "--gum": `color-mix(in srgb,${red} 54%,#fff)` }
    : { "--red": "#c9184a", "--ink": "#3a0b20", "--pink": "#ffb5bf", "--soft": "#ffe6e9", "--gum": "#ef7f91" };

  return (
    <div ref={root} className="sd-all" style={{ ...colors, "--bg": site.style.page || "#fff", "--on": light(red) > 165 ? "#14161f" : "#fff" } as CSSProperties}>
      <style>{SADAF_CSS}</style>
      <div className={cn("sd", live && "live")}>
        <header className="top"><div className="w">
          <button type="button" className="logo" onClick={() => show("xarita")}>{logo}</button>
          <nav aria-label="Bo'limlar" className={menu ? "on" : undefined}>{nav.map(([id, label]) => <button key={id} type="button" onClick={() => show(id)}>{label}</button>)}</nav>
          {services.length ? <button type="button" className="b" onClick={() => show("qabul")}>{button}</button> : null}
          <button type="button" className="b o menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menyu</button>
          {facts.tel ? <a className="ring" href={`tel:${facts.tel}`} aria-label={`Qo'ng'iroq qilish: ${facts.phone}`}><Phone className="ic" /></a> : null}
        </div></header>
        <main>
          <div className="hero" data-part="xarita"><div className="w">
            <div>
              <h1>{say("e1", title)}</h1>
              <p className="lead">{facts.text || SADAF_LEAD}</p>
            </div>
            <TeethMap tooth={tooth} set={setTooth} />
            <div className="say">
              <div className="chips" role="group" aria-label="Nima bo'ldi">{TROUBLES.map((one, index) => <button key={one.id} type="button" data-trouble={one.id} aria-pressed={index === trouble} onClick={() => setTrouble(index)}>{one.name}</button>)}</div>
              {advice ? (
                <div className="res" aria-live="polite">
                  <h3>{advice.name}</h3>
                  <p>{tooth}-tish: {toothName(tooth)}. {advice.description ? `${advice.description.replace(/\.\s*$/, "")}, ` : ""}{advice.description ? cost(advice).replace(/^N/, "n") : cost(advice)}.</p>
                  <button type="button" className="b" data-go="" onClick={() => book({ service: advice.id, note: `${tooth}-tish: ${TROUBLES[trouble].name.toLowerCase()}` })}>Shu xizmatga yozilish</button>
                  <small>Bu tashxis emas, aniq xulosani shifokor beradi.</small>
                </div>
              ) : null}
            </div>
          </div></div>

          {services.length ? (
            <section className="s" data-part="xizmatlar"><div className="w">
              <div className="head"><h2>{say("e2", "Xizmatlar va narxlar")}</h2><p>Xizmatni bosing, u qabul arizasiga o&apos;zi yoziladi.</p></div>
              <div className="price">{services.map((one) => <button key={one.id} type="button" data-good={one.id} onClick={() => book({ service: one.id })}><b>{one.name}</b><span>{one.description}</span><i>{cost(one)}{costOf(one) && costOf(one) < one.price ? <s>{cash(one.price)}</s> : null}</i></button>)}</div>
              <p className="note">Yakuniy narx ko&apos;rikdan keyin aytiladi.</p>
            </div></section>
          ) : null}

          <section className="s cmp" data-part="natija"><div className="w"><Compare cases={cases} title={say("e3", "Davolashdan oldin va keyin")} /></div></section>

          {doctors.length ? (
            <section className="s" data-part="shifokorlar"><div className="w">
              <div className="head"><h2>{say("e4", "Kim davolaydi")}</h2><p>{doctors.length > 1 ? "Shifokorni tanlang va uning bo'sh vaqtiga yoziling." : "Shifokorning bo'sh vaqtiga yoziling."}</p></div>
              <ul className={cn("docs", doctors.length < 3 && "few")}>{doctors.map((one) => <li key={one.id}><div className="face">{one.photo ? <img src={one.photo} alt={one.name} loading="lazy" /> : <span aria-hidden>{one.name.replace(/^dr\.?\s*/i, "").trim().charAt(0).toUpperCase()}</span>}</div><h3>{one.name}</h3><p>{[one.job, one.years ? `${one.years} yil tajriba` : ""].filter(Boolean).join(". ")}</p>{services.length ? <button type="button" className="b o" onClick={() => { const list = services.filter((item) => doing([one], item).length); book({ service: (list.find((item) => doing(doctors, item).length === 1) ?? list[0])?.id, doctor: one.id }); }}>Yozilish</button> : null}</li>)}</ul>
            </div></section>
          ) : null}

          {services.length ? (
            <section className="s book" data-part="qabul"><div className="w">
              <div><h2>{say("e5", "Qabulga yozilish")}</h2><ol><li>{doctors.length > 1 ? "Xizmat va shifokorni tanlang" : "Xizmatni tanlang"}</li><li>{shop && !shop.book ? "Ism va telefoningizni yozing" : "Kun va bo'sh vaqtni belgilang"}</li><li>Klinika qo&apos;ng&apos;iroq qilib tasdiqlaydi</li></ol>{facts.hours ? <p>Ish vaqti: {facts.hours}</p> : null}</div>
              <BookForm key={wish.turn} wish={wish} form={person} setForm={setPerson} services={services} doctors={doctors} cash={cash} color={red} name={facts.name} place={facts.address} />
            </div></section>
          ) : null}

          {faq.length ? (
            <section className="s faq" data-part="savollar"><div className="w"><h2>{say("e6", "Ko'p so'raladigan savollar")}</h2><div>{faq.map((one, index) => <details key={one.q} open={index === 0}><summary>{one.q}<ChevronDown className="ic" /></summary><p>{one.a}</p></details>)}</div></div></section>
          ) : null}
        </main>
        <footer className="foot" data-part="aloqa" data-contact=""><div className="w">
          <div><h3>{facts.name}</h3>{facts.address ? <><p>{facts.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}`} target="_blank" rel="noopener">Xaritada ochish</a></> : null}</div>
          <div>{facts.tel || links.length ? <h3>Aloqa</h3> : null}{facts.tel ? <a href={`tel:${facts.tel}`}>{facts.phone}</a> : null}{links.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener">{label}</a>)}</div>
          <div>{facts.hours ? <><h3>Ish vaqti</h3><p>{facts.hours}</p></> : null}</div>
          <p className="note">Tish xaritasi tashxis qo&apos;ymaydi, aniq xulosani shifokor beradi.</p>
        </div></footer>
      </div>
      {live ? <Dock items={items} at={Math.max(0, lit)} go={(index) => show(items[index][0])} /> : null}
    </div>
  );
}

/** Both jaws from above: a tap anywhere on the gum takes the nearest tooth, since a tooth is smaller than a finger. */
function TeethMap({ tooth, set }: { tooth: number; set: (tooth: number) => void }) {
  const box = useRef<SVGSVGElement>(null);
  const tap = (event: React.MouseEvent) => {
    const matrix = box.current?.getScreenCTM();
    if (!matrix) return;
    const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const far = (one: (typeof TEETH)[number]) => Math.hypot(one.x - spot.x, one.y - spot.y);
    const near = TEETH.reduce((best, one) => (far(one) < far(best) ? one : best));
    if (far(near) < 52) set(near.id);
  };
  const keys = (event: React.KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = TEETH[(TEETH.findIndex((one) => one.id === tooth) + by + TEETH.length) % TEETH.length].id;
    set(next);
    box.current?.querySelector<SVGGElement>(`[data-n="${next}"]`)?.focus();
  };
  return (
    <div className="teeth"><svg ref={box} viewBox="0 0 520 600" role="radiogroup" aria-label="Tish xaritasi" onClick={tap} onKeyDown={keys}>
      <path d="M74 272A186 222 0 0 1 446 272" fill="none" stroke="var(--gum)" strokeWidth="72" strokeLinecap="round" /><path d="M74 328A186 222 0 0 0 446 328" fill="none" stroke="var(--gum)" strokeWidth="72" strokeLinecap="round" />
      {TEETH.map((one) => <g key={one.id} className="t" role="radio" data-n={one.id} aria-checked={one.id === tooth} aria-label={`${one.id}, ${toothName(one.id)}`} tabIndex={one.id === tooth ? 0 : -1} transform={one.turn}><path d={one.body} /><path className="g" d={one.line} /></g>)}
      <text x="260" y="190">Yuqori jag&apos;</text><text x="260" y="420">Pastki jag&apos;</text><text x="152" y="305">O&apos;ng</text><text x="368" y="305">Chap</text><text className="num" x="260" y="318">{tooth}</text>
    </svg></div>
  );
}

/** Before and after under a line that is dragged along: the owner's own works, or a drawing while there are none. */
function Compare({ cases, title }: { cases: SitePeople["cases"]; title: ReactNode }) {
  const [at, setAt] = useState(0);
  const [cut, setCut] = useState(50);
  const names = cases.length ? cases.map((one, index) => one.title || `${index + 1}-ish`) : SMILES.map(([name]) => name);
  const one = cases[at] ?? cases[0], kind = (SMILES[at] ?? SMILES[0])[1];
  return (
    <>
      <div><h2>{title}</h2><p>{cases.length ? "Chiziqni suring va farqni solishtiring." : "Chiziqni suring va farqni solishtiring. Bu chizma tushuntirish uchun, bemor surati emas."}</p>{names.length > 1 ? <div className="chips" role="group" aria-label="Holat">{names.map((name, index) => <button key={`${name}${index}`} type="button" aria-pressed={index === at} onClick={() => { setAt(index); setCut(50); }}>{name}</button>)}</div> : null}</div>
      <div className="ba" style={{ "--x": `${cut}%` } as CSSProperties}>
        {one ? <><img src={one.before} alt="Oldin" loading="lazy" /><img className="z" src={one.after} alt="Keyin" loading="lazy" /></> : <><svg viewBox="0 0 640 380" aria-hidden dangerouslySetInnerHTML={{ __html: smile(kind, false) }} /><svg className="z" viewBox="0 0 640 380" aria-hidden dangerouslySetInnerHTML={{ __html: smile(kind, true) }} /></>}
        <span className="bar"><i><ChevronLeft className="ic" /><ChevronRight className="ic" /></i></span><span style={{ left: 14, opacity: cut < 16 ? 0 : 1 }}>Oldin</span><span style={{ right: 14, opacity: cut > 84 ? 0 : 1 }}>Keyin</span>
        <input type="range" min={0} max={100} step={0.5} value={cut} aria-label="Oldin va keyin chegarasi" onChange={(event) => setCut(Number(event.target.value))} />
      </div>
    </>
  );
}

function BookForm({ wish, form, setForm, services, doctors, cash, color, name, place }: { wish: Wish; form: Person; setForm: React.Dispatch<React.SetStateAction<Person>>; services: Product[]; doctors: Doctor[]; cash: (sum: number) => string; color: string; name: string; place: string }) {
  const shop = useShop();
  const rules = shop?.book ?? null;
  const [serviceId, setService] = useState(wish.service ?? services[0]?.id ?? "");
  const service = services.find((one) => one.id === serviceId) ?? services[0];
  const able = doing(doctors, service);
  const [wanted, setWanted] = useState(wish.doctor ?? ANY);
  const doctor = able.length === 1 ? able[0].id : able.some((one) => one.id === wanted) ? wanted : ANY;
  const [when, setWhen] = useState<{ date: string; time: string; who?: string }>({ date: "", time: "" });
  const [again, setAgain] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [byCard, setByCard] = useState(false);
  const [done, setDone] = useState<{ number: string; local: boolean; who?: string } | null>(null);
  const [pay, setPay] = useState<{ pay: CardPay; number: string } | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const type = (part: Partial<Person>) => { setForm((old) => ({ ...old, ...part })); setError(""); };
  const cost = service && !service.from ? costOf(service) : 0;
  const cardOk = Boolean(shop?.card && cost);

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!shop || !service || busy) return;
    const stop = (text: string, field: string) => { setError(text); document.querySelector<HTMLElement>(`.sd-all form ${field}`)?.focus(); };
    if (!form.customer.trim()) { stop("Ismingizni yozing.", "[name=ism]"); return; }
    if (!cleanPhone(form.phone)) { stop("Telefon raqamini to'liq yozing, masalan +998 90 123 45 67.", "[name=telefon]"); return; }
    if (rules && !when.time) { stop("Qulay vaqtni tanlang.", ".slots button:enabled"); return; }
    setBusy(true);
    const who = doctors.find((one) => one.id === (when.who ?? doctor)) ?? (able.length === 1 ? able[0] : undefined);
    const result = await shop.visit(service, { ...form, card: cardOk && byCard, when: rules ? { date: when.date, time: when.time } : undefined, doctor: who });
    setBusy(false);
    if (!result.ok) { if (rules && /vaqt|kun/i.test(result.text)) { setWhen({ ...when, time: "" }); setAgain((old) => old + 1); } setError(result.text); return; }
    setDone({ number: result.number, local: result.local, who: who?.name });
    if (result.pay) setPay({ pay: result.pay, number: result.number });
    requestAnimationFrame(() => { const box = card.current; box?.focus({ preventScroll: true }); if (box && box.getBoundingClientRect().top < 70) window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" }); });
  };

  if (done && service) {
    const rows = ([["Xizmat", service.name], ["Shifokor", done.who], ["Vaqt", when.time ? `${full(when.date)}, soat ${when.time}` : ""], ["Ism", form.customer], ["Telefon", showPhone(cleanPhone(form.phone) ?? "")], ["Izoh", form.note]] as const).filter(([, text]) => text);
    return (
      <div className="card done" ref={card} tabIndex={-1}>
        <h3>{when.time ? "Qabulga yozildingiz" : "Arizangiz qabul qilindi"}</h3>
        <p>№{done.number}. {done.local ? "Bu sinov: sayt hali internetga chiqmagan. Chiqqanidan keyin yozilishlar panelingizga keladi." : rules?.rules.auto ? "Yozuvingiz tasdiqlandi." : "Tasdiqlash uchun sizga qo'ng'iroq qilamiz."}</p>
        <dl className="sum">{rows.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
        <div className="chips">{when.time ? <a className="b" download="qabul.ics" href={visitFile({ name, place, number: done.number, service, date: when.date, time: when.time })}>Kalendarga qo&apos;shish</a> : null}<button type="button" className="b o" onClick={() => { setDone(null); setWhen({ date: "", time: "" }); type({ note: "" }); }}>Yana yozilish</button></div>
        {pay ? <PayWindow pay={pay.pay} number={pay.number} color={color} close={() => setPay(null)} /> : null}
      </div>
    );
  }
  return (
    <form className="card" noValidate onSubmit={send}>
      <label className="h">Ismingiz<input name="ism" autoComplete="name" maxLength={80} value={form.customer} onChange={(event) => type({ customer: event.target.value })} /></label>
      <label className="h">Telefon<input name="telefon" autoComplete="tel" {...phoneField(form.phone, (phone) => type({ phone }))} /></label>
      <label className={able.length ? "h" : undefined}>Xizmat<select name="xizmat" value={service?.id} onChange={(event) => { setService(event.target.value); setWhen((old) => ({ ...old, time: "" })); }}>{services.map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}</select></label>
      {able.length ? <label className="h">Shifokor<select name="shifokor" value={doctor} onChange={(event) => { setWanted(event.target.value); setWhen((old) => ({ ...old, time: "" })); }}>{able.length > 1 ? <option value={ANY}>Farqi yo&apos;q, bo&apos;sh shifokor</option> : null}{able.map((one) => <option key={one.id} value={one.id}>{one.name}</option>)}</select></label> : null}
      {rules && service ? <Days key={`${service.id}/${doctor}/${again}`} book={rules} service={service} doctors={doctors} doctor={doctors.length ? doctor : undefined} when={when} set={(next) => { setWhen(next); setError(""); }} /> : !shop ? <Sample /> : null}
      <label><span>{rules || !shop ? "Izoh" : "Qulay kun va vaqt"} <small>(ixtiyoriy)</small></span><textarea name="izoh" rows={2} maxLength={300} value={form.note} onChange={(event) => type({ note: event.target.value })} /></label>
      {cardOk ? <fieldset><legend>To&apos;lov</legend><div className="chips">{([[false, "Klinikada to'layman"], [true, `Karta orqali hozir, ${cash(cost)}`]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={byCard === value} onClick={() => setByCard(value)}>{label}</button>)}</div></fieldset> : null}
      <p className="err" role="alert">{error}</p>
      <button type="submit" className="b" disabled={busy}>{busy ? "Yuborilmoqda..." : cardOk && byCard ? "To'lovga o'tish" : "Qabulga yozilish"}</button>
    </form>
  );
}

/** The next eight open days and the free times of the chosen one. */
function Days({ book, service, doctors, doctor, when, set }: { book: Book; service: Product; doctors: Doctor[]; doctor?: string; when: { date: string; time: string }; set: (when: { date: string; time: string; who?: string }) => void }) {
  const [clock] = useState(() => tashkent());
  const days = useMemo(() => {
    const list: string[] = [];
    for (let step = 0; step <= book.rules.ahead && list.length < 8; step += 1) { const date = addDays(clock.today, step); if (freeTimes(book, clock, date, [], service, doctors, doctor).length) list.push(date); }
    return list;
  }, [book, clock, service, doctors, doctor]);
  const date = days.includes(when.date) ? when.date : days[0] ?? "";
  const [taken, setTaken] = useState<{ date: string; list: Taken }>({ date: "", list: [] });
  useEffect(() => {
    if (!date) return;
    let alive = true;
    void book.taken(date).then((list) => { if (alive) setTaken({ date, list }); });
    return () => { alive = false; };
    // The book is new on every drawing; only the day matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);
  const ready = taken.date === date;
  const times = ready ? freeTimes(book, clock, date, taken.list, service, doctors, doctor) : [];
  if (!date) return <p className="none">Yaqin kunlarda bo&apos;sh vaqt yo&apos;q. Telefon orqali yoziling.</p>;
  return (
    <>
      <fieldset><legend>Kun</legend><div className="chips days">{days.map((one) => <button key={one} type="button" data-day={one} aria-pressed={one === date} onClick={() => set({ date: one, time: "" })}>{dayName(one)}</button>)}</div></fieldset>
      <fieldset><legend>Vaqt</legend>{!ready ? <p className="none">Bo&apos;sh vaqtlar yuklanmoqda…</p> : times.some((one) => !one.busy) ? <div className="chips slots">{times.map((one) => <button key={one.time} type="button" data-time={one.time} disabled={one.busy} aria-label={one.busy ? `${one.time}, band` : one.time} aria-pressed={when.date === date && one.time === when.time} onClick={() => set({ date, time: one.time, who: one.who })}>{one.time}</button>)}</div> : <p className="none">Bu kunga bo&apos;sh vaqt qolmadi. Boshqa kunni tanlang.</p>}</fieldset>
    </>
  );
}

/** Days and times as a picture, where there is no real calendar behind the page (the template's own page, the editor). */
function Sample() {
  return (
    <>
      <fieldset><legend>Kun</legend><div className="chips days">{["Bugun", "Ertaga", "Chor", "Pay", "Ju", "Sha"].map((one, index) => <button key={one} type="button" aria-pressed={index === 1}>{one}</button>)}</div></fieldset>
      <fieldset><legend>Vaqt</legend><div className="chips slots">{["9:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"].map((one, index) => <button key={one} type="button" disabled={index === 2} aria-pressed={index === 1}>{one}</button>)}</div></fieldset>
    </>
  );
}
