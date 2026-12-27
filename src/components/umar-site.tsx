"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { PayByCard, type CardPay } from "./card-pay";
import { useShop } from "./shop";
import { lchOf, turned } from "@/lib/almaz";
import { addDays, bookingOf, clock, lengthOf, mins, readWeek, tashkent, timeProblem, timesOf, type Taken } from "@/lib/booking";
import { cn } from "@/lib/cn";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { useApp } from "@/lib/data/store";
import { factsOf } from "@/lib/design-bind";
import { money } from "@/lib/format";
import { askInstall, inApp, isIos } from "@/lib/install";
import { useSame } from "@/lib/same";
import { UMAR_NAVY, UMAR_OWN_LEAD, type UmarShop } from "@/lib/umar";
import { UMAR_CSS } from "@/lib/umar-css";
import { shell } from "@/lib/umar/page";

/**
 * The "Sartarosh Umar" design: the barber's site as it is, with the owner's name, services, hours, photos and colour.
 * The page is the barber's own code (lib/umar/page.js and app.js); this file gives it the free times of the owner's calendar and sends the bookings.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
/** A booking kept on the visitor's device. */
type Visit = { number: string; key?: string; serviceName: string; date: string; time: string; endTime: string; status: "active" | "cancelled" | "done"; past?: boolean };
type Form = { service: string; date: string; time: string; name: string; phone: string; note: string; card: boolean };

const RED = "#BE1230";
const duration = (minutes: number) => (minutes < 60 ? `${minutes} daqiqa` : minutes % 60 ? `${Math.floor(minutes / 60)} soat ${minutes % 60} daqiqa` : `${minutes / 60} soat`);
const priceOf = (product: Product) => (product.hidePrice ? 0 : product.salePrice && product.salePrice < product.price ? product.salePrice : product.price);
/** A photo of the owner's own, not one that came with a template. */
const ownPhoto = (src: unknown) => (typeof src === "string" && src && !/^\/(design|umar|beauty24|photos)\//.test(src) ? src : "");
const shelf = (keep: boolean, key: string) => {
  const memory = new Map<string, unknown>();
  return {
    get: (name: string, empty: unknown) => { if (memory.has(name)) return memory.get(name); if (keep) try { return JSON.parse(localStorage.getItem(key + name) ?? "null") ?? empty; } catch { /* xotira yopiq */ } return empty; },
    set: (name: string, value: unknown) => { if (keep) try { localStorage.setItem(key + name, JSON.stringify(value)); return; } catch { /* xotira yopiq */ } memory.set(name, value); },
  };
};
const aged = (visit: Visit): Visit => { const { today, at } = tashkent(); return { ...visit, past: visit.date < today || (visit.date === today && mins(visit.endTime) <= at) }; };

/** The navy is turned to the owner's hue; the red stays unless it would quarrel with it. */
function paint(primary: string) {
  const own = lchOf(primary), base = lchOf(UMAR_NAVY);
  if (primary.toUpperCase() === UMAR_NAVY) return null;
  const grey = own.c < 0.02, warm = !grey && (own.h > 325 || own.h < 75), green = !grey && own.h >= 75 && own.h < 195;
  return { dh: grey ? 0 : Math.round((own.h - base.h) * 10) / 10, cs: grey ? 0.08 : Math.round(Math.min(1.2, Math.max(0.35, own.c / base.c)) * 100) / 100, ah: warm ? 247 : green ? 38 : 0, as: warm ? 0.8 : green ? 0.62 : 1 };
}
type Paint = NonNullable<ReturnType<typeof paint>>;

const cloths = new Map<string, Promise<Record<string, string>>>();
/** The two woven cloths redrawn in the owner's colours: every pixel is so much navy and so much red on white. */
function clothOf({ dh, cs, ah, as }: Paint) {
  const key = [dh, cs, ah, as].join(), ready = cloths.get(key);
  if (ready) return ready;
  const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)), white = [246, 243, 238], navy = rgb(UMAR_NAVY), red = rgb(RED);
  const n = navy.map((one, at) => one - white[at]), r = red.map((one, at) => one - white[at]), toNavy = rgb(turned(UMAR_NAVY, dh, cs)).map((one, at) => one - navy[at]), toRed = rgb(turned(RED, ah, as)).map((one, at) => one - red[at]);
  const dot = (a: number[], b: number[]) => a.reduce((sum, one, at) => sum + one * b[at], 0), nn = dot(n, n), rr = dot(r, r), nr = dot(n, r), det = nn * rr - nr * nr;
  const one = (name: string) => new Promise<[string, string]>((done, fail) => {
    const image = new Image();
    image.onerror = fail;
    image.onload = () => {
      const canvas = document.createElement("canvas"), pen = canvas.getContext("2d");
      canvas.width = image.width; canvas.height = image.height;
      if (!pen) { fail(); return; }
      pen.drawImage(image, 0, 0);
      const data = pen.getImageData(0, 0, canvas.width, canvas.height), px = data.data;
      for (let at = 0; at < px.length; at += 4) {
        const x = px[at] - white[0], y = px[at + 1] - white[1], z = px[at + 2] - white[2], pn = x * n[0] + y * n[1] + z * n[2], pr = x * r[0] + y * r[1] + z * r[2];
        const a = Math.max(0, (pn * rr - pr * nr) / det), b = Math.max(0, (pr * nn - pn * nr) / det);
        for (let to = 0; to < 3; to += 1) px[at + to] += a * toNavy[to] + b * toRed[to];
      }
      pen.putImageData(data, 0, 0);
      canvas.toBlob((blob) => (blob ? done([name, URL.createObjectURL(blob)]) : fail()), "image/webp", 0.92);
    };
    image.src = `/umar/${name}.webp`;
  });
  const made = Promise.all(["atlas", "ustun"].map(one)).then((list) => Object.fromEntries(list));
  cloths.set(key, made);
  made.catch(() => cloths.delete(key));
  return made;
}

let count = 0;

export function UmarSite({ site: given, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const site = useSame(given), shop = useShop(), app = useApp();
  const editing = Boolean(onText), withShop = Boolean(shop), live = Boolean(shipped && shop && !editing), slug = shop?.slug ?? "", local = !shop || shop.local, demo = Boolean(shop?.demo), card = Boolean(shop?.card), [no] = useState(() => (count += 1));
  const contact = site.sections.find((section) => section.type === "contact")?.data ?? {};
  const known = useMemo((): UmarShop | null => { try { return typeof contact.salon === "string" ? (JSON.parse(contact.salon) as UmarShop) : null; } catch { return null; } }, [contact.salon]);
  const facts = useMemo(() => factsOf(site), [site]);
  const booking = Boolean(site.style.booking?.on), rules = useMemo(() => bookingOf(site.style, facts.hours), [site.style, facts.hours]);
  const told = useMemo(() => {
    const goods = site.products.filter((one) => one.active && !one.draft), cash = (sum: number) => money(sum, facts.currency).replace(/ so'm$/, " soʻm");
    const row = (one: Product) => {
      const price = priceOf(one), minutes = one.minutes || 60;
      return { id: one.id, nom: one.name, izoh: one.description ?? "", davomi: one.kind === "mahsulot" ? "" : duration(minutes), narx: price ? `${cash(price)}${one.from ? "dan" : ""}` : "", eski: price && price < one.price ? cash(one.price) : "", photo: ownPhoto(one.image), fixed: Boolean(card && price && !one.from) };
    };
    const week = booking ? rules.week : readWeek(facts.hours), span = week?.every((day) => day[0] && day.join() === week[0].join()) ? week[0].join("–") : "", about = site.sections.find((section) => section.type === "about");
    return {
      no, known, booking, card, texts: site.style.texts ?? {}, name: facts.name, logo: facts.logo, icon: known ? "/umar/icon.png" : facts.logo, lead: facts.text || UMAR_OWN_LEAD, photo: ownPhoto(facts.image), shop: about && !about.hidden ? ownPhoto(about.data.image) : "", about: known ? "" : facts.about,
      services: goods.filter((one) => one.kind !== "mahsulot").map(row), goods: goods.filter((one) => one.kind === "mahsulot").map(row), week, span, hours: span ? `Har kuni ${span}` : facts.hours, tel: facts.tel, phone: facts.phone, address: facts.address,
      map: known?.map ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${facts.name}, ${facts.address}`)}`, tg: facts.telegram ? `https://t.me/${facts.telegram}` : "", tgName: facts.telegram, insta: facts.instagram ? `https://www.instagram.com/${facts.instagram}/` : "", instaName: facts.instagram,
    };
  }, [site, facts, known, booking, rules, card, no]);
  const page = useMemo(() => ({ __html: shell(told) as string }), [told]);
  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : UMAR_NAVY, tone = useMemo(() => paint(primary), [primary]);

  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), dirty = useRef(false), keep = useRef<{ view: string }>({ view: "" });
  const [pay, setPay] = useState<{ pay: CardPay; number: string } | null>(null);
  const now = useRef({ shop, app, onText, products: site.products });
  useEffect(() => { now.current = { shop, app, onText, products: site.products }; });
  useEffect(() => {
    const node = root.current, place = box.current;
    if (!node || !place) return;
    if (dirty.current) place.innerHTML = page.__html;
    dirty.current = true;
    let gone = false;
    const offs: (() => void)[] = [], off = (fn: () => void) => { offs.push(fn); }, find = (id: string) => now.current.products.find((one) => one.id === id), store = shelf(live, `saytstudio-navbat-${slug || "namuna"}-`);
    const length = (id: string) => lengthOf([find(id)]), mine = () => (store.get("navbatlar", []) as Visit[]).filter((one) => one.status === "active");
    let span: { at: number; from: string; list: Promise<Record<string, Taken>> } | null = null;
    /** Busy times of the days ahead; every service reads the same answer. */
    const taken = (from: string, days: number, again: boolean) => {
      if (!again && span && span.from === from && Date.now() - span.at < 20_000) return span.list;
      const at = now.current.shop?.book, list = at?.span ? at.span(from, days) : Promise.resolve<Record<string, Taken>>({});
      span = { at: Date.now(), from, list };
      list.catch(() => { span = null; });
      return list;
    };
    const days = async (id: string, again: boolean) => {
      const at = tashkent(), many = Math.min(60, Math.max(1, rules.ahead)), busy = await taken(at.today, many, again), minutes = length(id);
      return Array.from({ length: many }, (_, index) => {
        const date = addDays(at.today, index), own: Taken = demo ? mine().filter((one) => one.date === date).map((one) => [one.time, mins(one.endTime) - mins(one.time)]) : [];
        const slots = timesOf(rules, date).flatMap((time) => { const problem = timeProblem(rules, [...(busy[date] ?? []), ...own], { date, time, minutes, today: at.today, at: at.at + 29 }); return !problem || problem === "Bu vaqt band" ? [{ t: time, free: !problem }] : []; });
        return { date, slots };
      });
    };
    const ask = async (visit: Visit, method: "GET" | "DELETE"): Promise<Visit> => {
      const response = await fetch(method === "GET" ? `/api/navbat?key=${encodeURIComponent(visit.key!)}` : "/api/navbat", method === "GET" ? undefined : { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: visit.key }) }).catch(() => null);
      if (!response) throw Object.assign(new Error("Internet bilan aloqa yoʻq. Ulanishni tekshirib, qayta urinib koʻring."), { code: "offline" });
      const answer = await response.json().catch(() => null);
      if (!response.ok) throw Object.assign(new Error(answer?.text || "Xato yuz berdi. Qayta urinib koʻring."), { code: answer?.error });
      return { ...visit, ...answer };
    };
    const order = (visit: Visit) => now.current.app.orders.find((one) => one.number === visit.number);
    const env = {
      root: node, shop: told, live, editing, active: withShop, keep: keep.current, box: store, off, gone: () => gone, days, aged,
      book: async (form: Form) => {
        const at = now.current.shop, product = find(form.service);
        if (!at || !product) return { ok: false, text: "Bu koʻrinishda yozilib boʻlmaydi." };
        const sent = await at.visit(product, { customer: form.name, phone: form.phone, note: form.note, card: form.card, when: booking ? { date: form.date, time: form.time } : undefined });
        if (!sent.ok) return sent;
        const visit: Visit | null = booking ? { number: sent.number, key: sent.key, serviceName: product.name, date: form.date, time: form.time, endTime: clock(mins(form.time) + length(form.service)), status: "active" } : null;
        const back = "Bekor qilish kerak boʻlsa, “Navbatim” boʻlimiga kiring.";
        const hint = demo ? "Bu namuna: yozilish hech kimga yuborilmadi. Oʻz saytingizda u panelingizga tushadi." : sent.local ? "Bu sinov: saytingiz hali internetga chiqmagan. Chiqqanidan keyin navbatlar panelingizga tushadi."
          : [sent.pay === null ? "Karta orqali toʻlov hozir ochilmadi, navbat esa olindi." : "", booking ? (rules.auto ? back : `Usta qoʻngʻiroq qilib tasdiqlaydi. ${back}`) : "Tez orada qoʻngʻiroq qilib, vaqtni kelishamiz."].filter(Boolean).join(" ");
        return { ok: true, visit, hint, pay: sent.pay, number: sent.number };
      },
      visit: async (visit: Visit) => (visit.key ? ask(visit, "GET") : aged({ ...visit, ...(order(visit)?.status === "bekor" ? { status: "cancelled" as const } : {}) })),
      cancel: async (visit: Visit): Promise<Visit> => {
        if (visit.key) return ask(visit, "DELETE");
        if (!local) throw new Error(facts.phone ? `Bekor qilish uchun ${facts.phone} raqamiga qoʻngʻiroq qiling.` : "Bekor qilish uchun usta bilan bogʻlaning.");
        const own = order(visit);
        if (own) now.current.app.setOrderStatus(own.id, "bekor");
        return { ...visit, status: "cancelled" };
      },
      ics: (visit: Visit) => {
        if (visit.key) return `/api/navbat?key=${encodeURIComponent(visit.key)}&ics=1`;
        const stamp = (time: string) => new Date(`${visit.date}T${time}:00+05:00`).toISOString().replace(/[-:]|\.\d{3}/g, ""), text = (value: string) => value.replace(/([\\;,])/g, "\\$1");
        return `data:text/calendar;charset=utf-8,${encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sayt Studio//Navbat//UZ", "BEGIN:VEVENT", `UID:${visit.number}-${visit.date}@sayt-studio`, `DTSTAMP:${stamp(visit.time)}`, `DTSTART:${stamp(visit.time)}`, `DTEND:${stamp(visit.endTime)}`, `SUMMARY:${text(`${facts.name}: ${visit.serviceName}`)}`, `LOCATION:${text(facts.address)}`, "END:VEVENT", "END:VCALENDAR", ""].join("\r\n"))}`;
      },
      ware: (id: string) => { const product = find(id); if (product) now.current.shop?.add({ ...product, offline: true }); },
      pay: (sent: { pay: CardPay; number: string }) => setPay({ pay: sent.pay, number: sent.number }), install: askInstall, canAsk: () => Boolean(window.ssInstall), installs: () => live && !inApp() && (Boolean(window.ssInstall) || isIos()),
      cloth: tone ? () => clothOf(tone) : null,
    };
    const edits = [...node.querySelectorAll<HTMLElement>("[data-say]")];
    if (editing) edits.forEach((one) => { const was = one.textContent ?? ""; one.contentEditable = "true"; one.spellcheck = false; one.classList.add("edit"); one.onblur = () => { const text = one.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (text !== was.trim()) now.current.onText?.(one.dataset.say!, text); }; });
    const guard = (event: Event) => { event.preventDefault(); };
    if (editing) { node.addEventListener("click", guard); off(() => node.removeEventListener("click", guard)); }
    void import("@/lib/umar/app").then(({ mountUmar }) => { if (!gone) mountUmar(env); });
    return () => { gone = true; while (offs.length) offs.pop()!(); };
  }, [page, told, live, editing, withShop, slug, demo, local, booking, rules, facts, tone]);

  return (
    <div ref={root} className={cn("um-all", live && "live")} data-flat={withShop ? undefined : ""} style={tone ? ({ "--dh": tone.dh, "--cs": tone.cs, "--ah": tone.ah, "--as": tone.as } as CSSProperties) : undefined}>
      <style>{UMAR_CSS}</style>
      {/* The page is drawn here by the barber's own code; React keeps its hands off. */}
      <div ref={box} className="um-in" dangerouslySetInnerHTML={page} />
      {pay ? <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 sm:items-center"><div role="dialog" aria-modal="true" aria-label="Karta orqali toʻlov" className="flex max-h-[92vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[22px] bg-white text-[#14161f] sm:rounded-[22px]"><PayByCard first={pay.pay} number={pay.number} word="Navbat" main={{ background: tone ? turned(UMAR_NAVY, tone.dh, tone.cs) : UMAR_NAVY, color: "#fff" }} close={() => setPay(null)} /></div></div> : null}
    </div>
  );
}
