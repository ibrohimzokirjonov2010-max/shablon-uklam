"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { useShop } from "./shop";
import { cn } from "@/lib/cn";
import type { Product, Section, SiteStyle } from "@/lib/data/types";
import { factsOf } from "@/lib/design-bind";
import { askInstall } from "@/lib/install";
import { browserApi, localKey, serverApi, type Api } from "@/lib/klub/browser";
import { klubOf, placeOf, type Klub, type Zone } from "@/lib/klub/catalog";
import { hallLine, ownerWords } from "@/lib/klub/words";
import { KLUB_CSS } from "@/lib/klub-css";

/**
 * The "BeZone" design: the site of the BeZone Gaming club as it is, in Uzbek and Russian, with the owner's halls, prices, games and contacts.
 * The pages themselves are the club's own code (lib/klub/visitor.js); this file gives it a place to live, the owner's facts and the bookings.
 */

type Site = { sections: Section[]; style: SiteStyle; products: Product[] };
type Drawn = { again: () => void };
const ORANGE = "#FF6A14";
const html = (text: string) => text.replace(/[&<>"']/g, (one) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[one]!);
const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

/** The owner's colour in every place where the club's orange stands; the lettering on it stays readable. */
function paintOf(primary: string): CSSProperties {
  if (primary.toUpperCase() === ORANGE) return {};
  const [red, green, blue] = rgb(primary), light = (red * 0.299 + green * 0.587 + blue * 0.114) / 255, dark = light > 0.45;
  const main = light < 0.2 ? `color-mix(in oklab,${primary} 70%,white)` : primary, mix = (part: number, other: string) => `color-mix(in oklab,${main} ${part}%,${other})`;
  return { "--or": main, "--am": mix(light < 0.45 ? 55 : 72, "white"), "--dark": dark ? mix(12, "#07060c") : "#ffffff", "--o1": mix(84, "white"), "--o2": mix(76, "white"), "--o3": mix(94, "white"), "--o4": mix(94, "black"), "--o5": `color-mix(in srgb,${main} 25%,transparent)`, "--a1": mix(62, "white"), "--a2": main, "--a3": `color-mix(in srgb,${main} 16%,transparent)`, "--glow": mix(24, "#07060c"), "--dim": dark ? mix(30, "#07060c") : "rgba(255,255,255,.86)", "--shade": `color-mix(in srgb,${main} 55%,#000)` } as CSSProperties;
}

/** The sign over the hall: the owner's logo or his name in neon letters. */
async function boardOf(name: string, logo: string) {
  const sheet = document.createElement("canvas"), pen = sheet.getContext("2d")!;
  if (logo) {
    const image = new Image();
    image.src = logo;
    try {
      await image.decode();
      const scale = 480 / image.naturalHeight || 1;
      sheet.height = 512; sheet.width = Math.min(1300, Math.round(image.naturalWidth * scale) + 32);
      pen.drawImage(image, 16, 16, sheet.width - 32, 480);
      return sheet;
    } catch { /* rasm ochilmadi: nomi yoziladi */ }
  }
  pen.fontStretch = "extra-expanded";
  const font = (size: number) => `800 ${size}px KlFlex, "Arial Black", sans-serif`;
  await document.fonts.load(font(120), name).catch(() => []);
  const words = name.split(/\s+/), half = words.length > 1 && name.length > 12 ? [1, 2, 3, 4].map((at) => [words.slice(0, at).join(" "), words.slice(at).join(" ")]).filter((pair) => pair[1]).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0] : [name];
  sheet.width = 1280; sheet.height = 512;
  let size = 230;
  do { size -= 6; pen.font = font(size); } while (size > 40 && (Math.max(...half.map((one) => pen.measureText(one).width)) > 1160 || size * 1.12 * half.length > 420));
  pen.textAlign = "center"; pen.textBaseline = "middle";
  half.forEach((one, index) => {
    const y = 256 + (index - (half.length - 1) / 2) * size * 1.12;
    pen.shadowColor = "#ff2d8a"; pen.shadowBlur = 46; pen.strokeStyle = "#ff5aa5"; pen.lineWidth = Math.max(8, size / 14); pen.lineJoin = "round";
    pen.strokeText(one, 640, y); pen.strokeText(one, 640, y); pen.shadowBlur = 0; pen.fillStyle = "#fff"; pen.fillText(one, 640, y);
  });
  return sheet;
}

/** Halls of the walk: the 3D rooms are used by kind, at most four computer halls. */
function stopsOf(cat: Klub) {
  if (cat.known) return ([["middle"], ["vip1", "VIP"], ["top"], ["pro"], ["ps5"], ["kino"]] as [string, string?][]).map(([id, name], index) => ({ id, z: cat.zones.find((one) => one.id === id), n: name, key: index + 1 })).filter((one) => one.z);
  const of = (kind: Zone["kind"], most: number, from: number) => cat.zones.filter((one) => one.kind === kind).slice(0, most).map((z, index) => ({ id: z.id, z, n: undefined, key: from + index }));
  return [...of("pc", 4, 1), ...of("ps", 1, 5), ...of("kino", 1, 6)];
}
/** Which hall suits a game: BeZone names its own, elsewhere a fast game takes the best monitor. */
function hallFor(cat: Klub, game: { zone: string; why: string }) {
  const own = cat.known && cat.zones.find((one) => one.id === game.zone);
  if (own) return own;
  const pcs = cat.zones.filter((one) => one.kind === "pc");
  if (game.why === "sofa") return cat.zones.find((one) => one.kind === "ps") ?? cat.zones[0];
  return (game.why === "calm" ? [...pcs].sort((a, b) => a.hour - b.hour) : [...pcs].sort((a, b) => b.hz - a.hz || b.hour - a.hour))[0] ?? cat.zones[0];
}

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const shelf = (keep: boolean) => { const memory = new Map<string, string>(); return { getItem: (key: string) => (keep ? read(key) : null) ?? memory.get(key) ?? null, setItem: (key: string, value: string) => { memory.set(key, value); if (keep) try { localStorage.setItem(key, value); } catch { /* xotira yopiq */ } } }; };
let count = 0;

export function KlubSite({ site, live: shipped, onText }: { site: Site; live?: boolean; onText?: (id: string, text: string) => void }) {
  const shop = useShop();
  const editing = Boolean(onText), live = Boolean(shipped && shop && !editing), slug = shop?.slug ?? "", withShop = Boolean(shop), demo = Boolean(shop?.demo), local = !shop || shop.local;
  const facts = useMemo(() => factsOf(site), [site]), cat = useMemo(() => { const club = klubOf(site.style, site.products, placeOf(site.sections)); return club && { ...club, zones: club.zones.filter((zone) => zone.hour > 0) }; }, [site.style, site.products, site.sections]);
  const root = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), drawn = useRef<Drawn | null>(null);
  const now = useRef({ cat, facts, texts: site.style.texts ?? {}, onText });
  const works = Boolean(cat?.zones.length);
  useEffect(() => {
    const old = now.current;
    now.current = { cat, facts, texts: site.style.texts ?? {}, onText };
    if (drawn.current && (old.cat !== cat || old.facts !== facts)) { const at = document.activeElement; if (!(at instanceof HTMLElement && box.current?.contains(at) && at.isContentEditable)) drawn.current.again(); }
  });

  const known = Boolean(cat?.known), logo = facts.logo, name = facts.name;
  useEffect(() => {
    const node = root.current, place = box.current;
    if (!node || !place || !works) return;
    let gone = false;
    const offs: (() => void)[] = [], off = (fn: () => void) => { offs.push(fn); }, end = () => { while (offs.length) offs.pop()!(); };
    const key = `saytstudio-klub-${slug || "namuna"}-`, keep = shelf(live), first = () => now.current.cat!;
    const api: Api = local || demo || !live ? browserApi(first, live && !demo ? localKey(slug) : "") : serverApi(slug);
    /* the address keeps the pages on the site itself, so "back" works; in a preview they are only remembered */
    const inner = ["#/"], heard = new Set<() => void>(), tellAll = () => heard.forEach((fn) => fn());
    const toTop = () => { if (node.getBoundingClientRect().top < 0) node.scrollIntoView({ block: "start" }); };
    const nav = live
      ? { now: () => window.location.hash, go: (to: string) => { window.location.hash = to; }, swap: (to: string) => window.location.replace(to), set: (to: string) => window.history.replaceState(window.history.state, "", to), back: () => window.history.back(), top: () => window.scrollTo(0, 0), at: () => window.scrollY, to: (y: number) => window.scrollTo(0, y), on: (fn: () => void) => { window.addEventListener("hashchange", fn); const old = window.history.scrollRestoration; window.history.scrollRestoration = "manual"; off(() => { window.removeEventListener("hashchange", fn); window.history.scrollRestoration = old; }); } }
      : { now: () => inner[inner.length - 1], go: (to: string) => { if (editing) return; inner.push(to); tellAll(); }, swap: (to: string) => { inner[inner.length - 1] = to; tellAll(); }, set: (to: string) => { inner[inner.length - 1] = to; }, back: () => { if (inner.length > 1) inner.pop(); tellAll(); }, top: toTop, at: () => 0, to: (_: number, same: boolean) => { if (!same) toTop(); }, on: (fn: () => void) => { heard.add(fn); off(() => heard.delete(fn)); } };
    const guard = (event: Event) => {
      const link = (event.target as Element).closest?.("a");
      if (!link) return;
      const to = link.getAttribute("href") ?? "";
      if (editing) { event.preventDefault(); return; }
      if (live || !to.startsWith("#/")) return;
      const stopped = event.defaultPrevented;
      event.preventDefault();
      if (!stopped) nav.go(to);
    };
    node.addEventListener("click", guard); off(() => node.removeEventListener("click", guard));
    const lang = read(`${key}til`);
    const env = {
      root: node, get out() { return node.querySelector(".kl-out")!; }, no: ++count, live, editing, flat: !withShop, known, name, key, box: keep, keep: live ? (() => { try { return window.sessionStorage; } catch { return keep; } })() : keep, nav, api, off, end, gone: () => gone,
      lang: editing || !live ? "uz" : lang ?? (known && /^ru/.test(navigator.language) ? "ru" : "uz"), setLang: (to: string) => { node.lang = to; keep.setItem(`${key}til`, to); },
      words: known ? undefined : ownerWords(first(), ""), cat: () => ({ ...now.current.cat!, zones: now.current.cat!.zones.length ? now.current.cat!.zones : first().zones }),
      get tg() { return now.current.facts.telegram; }, get ig() { return now.current.facts.instagram; },
      mark: (size: number) => (known ? `<img src="/klub/logo.webp" alt="" width="${size}" height="${Math.round(size * 1.02)}">` : logo ? `<img class="own" src="${html(logo)}" alt="">` : size === 54 ? "" : `<b class="wm">${html(name)}</b>`),
      board: () => (known ? "/klub/logo.webp" : boardOf(name, logo)), pics: known ? { seat: "/klub/app-seat.webp", home: "/klub/app-home.webp" } : { seat: "/klub/ilova-joy.webp", home: "/klub/ilova-bosh.webp" },
      stops: () => stopsOf(now.current.cat!), stopText: (id: string, zone: Zone, t: (key: string, ...args: unknown[]) => string) => (known ? t(`stop.${id}`, zone) : hallLine(zone, node.lang === "ru" ? "ru" : "uz")), zoneFor: (game: { zone: string; why: string }) => hallFor(now.current.cat!, game),
      say: (id: string, text: string) => html(now.current.texts[id] ?? text), foot: (t: (key: string) => string) => (known ? t("footer") : name), install: askInstall,
      note: () => (demo || (!live && !editing) ? (node.lang === "ru" ? "Это пример: бронь никому не отправлена." : "Bu namuna: bron hech kimga yuborilmaydi.") : local ? "Bu sinov: sayt hali internetga chiqmagan. Bron shu qurilmadagi panelingizga tushadi." : ""),
      painted: (view: HTMLElement) => { if (editing) view.querySelectorAll<HTMLElement>("[data-say]").forEach((one) => { const was = one.textContent ?? ""; one.contentEditable = "true"; one.spellcheck = false; one.classList.add("edit"); one.onblur = () => { const text = one.textContent?.replace(/\s+/g, " ").trim() ?? ""; if (text !== was.trim()) now.current.onText?.(one.dataset.say!, text); }; }); },
    };
    node.lang = env.lang;
    void import("@/lib/klub/visitor").then(({ mountKlub }) => { if (!gone) drawn.current = mountKlub(env) as Drawn; });
    return () => { gone = true; drawn.current = null; end(); node.querySelectorAll("dialog").forEach((one) => one.remove()); document.documentElement.classList.remove("kl-lock"); node.classList.remove("scrolled"); };
  }, [works, live, editing, withShop, slug, local, demo, known, name, logo]);

  const primary = /^#[0-9a-f]{6}$/i.test(site.style.primary) ? site.style.primary : ORANGE;
  return (
    <div ref={root} className={cn("kl-all", live && "live")} data-view="home" data-own={known ? undefined : ""} data-flat={withShop ? undefined : ""} data-hue={primary}>
      <style>{KLUB_CSS}</style>
      <div className="kl-in" style={paintOf(primary)}>
        <div className="edge" aria-hidden="true" />
        <header id="top" />
        {/* The pages are drawn here by the club's own code; React keeps its hands off. */}
        <Shell box={box} empty={works ? "" : "Zallar hali kiritilmagan. Panelda zal qo‘shing, shu yerda chiqadi."} />
        <div id="dock" />
        <div className="kl-out" />
        <div id="toast" className="glass" role="status" aria-live="polite" />
      </div>
    </div>
  );
}

function Shell({ box, empty }: { box: React.RefObject<HTMLDivElement | null>; empty: string }) {
  const inside = useMemo(() => ({ __html: empty ? `<main id="view"><section class="band tix"><h1>${html(empty)}</h1></section></main>` : `<main id="view" style="min-height:100svh"></main>` }), [empty]);
  return <div ref={box} dangerouslySetInnerHTML={inside} />;
}
