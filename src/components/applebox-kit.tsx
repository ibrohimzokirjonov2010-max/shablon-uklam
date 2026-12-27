"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

/** The moving parts of the "Apple Box" design: liquid glass, the box icon, the menu of a phone, things flying into the box. */

/* ------------------------------------------------- liquid glass */

let sheet: SVGSVGElement | undefined, serial = 0;
/** A map of how the edge of a glass bends the light (Snell's law, n = 1.5). */
function lensMap(w: number, h: number, round: number, edge: number) {
  const canvas = document.createElement("canvas"), x = canvas.getContext("2d");
  if (!x) return "";
  canvas.width = w; canvas.height = h;
  const image = x.createImageData(w, h), d = image.data, hw = w / 2, hh = h / 2, r = Math.min(round, hw, hh), bezel = Math.min(edge, hh), prof = new Float32Array(257);
  for (let i = 0; i <= 256; i++) { const t = Math.max(i / 256, 0.004), k = 1 - t, slope = k ** 3 / (1 - k ** 4) ** 0.75, a = Math.atan(slope * 1.15), b = Math.asin(Math.sin(a) / 1.5); prof[i] = Math.tan(a - b) / 0.9; }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const px = i + 0.5 - hw, py = j + 0.5 - hh, qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
    let nx = 0, ny = 0, dist: number;
    if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; dist = r - l; nx = (-Math.sign(px) * qx) / l; ny = (-Math.sign(py) * qy) / l; }
    else if (qx > qy) { dist = r - qx; nx = -Math.sign(px); } else { dist = r - qy; ny = -Math.sign(py); }
    const m = dist >= bezel || dist < 0 ? 0 : Math.min(1, prof[Math.round((dist / bezel) * 256)]), o = (j * w + i) * 4;
    d[o] = 127.5 + nx * m * 127.5; d[o + 1] = 127.5 + ny * m * 127.5; d[o + 2] = 128; d[o + 3] = 255;
  }
  x.putImageData(image, 0, 0);
  return canvas.toDataURL();
}
const refracts = () => /Chrome\//.test(navigator.userAgent) && !/CriOS|FxiOS/.test(navigator.userAgent) && !window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
const never = () => () => undefined;
/** Chromium bends what lies behind the glass; elsewhere the layered glass of the stylesheet works. */
export const useRefracts = () => useSyncExternalStore(never, refracts, () => false);

type Lens = { bezel?: number; scale?: number; blur?: number; chroma?: number; sat?: number };
/** The glass itself: its parent has a position and round corners. */
export function Glass({ className = "", bezel = 22, scale = 46, blur = 3, chroma = 0.1, sat = 1.7 }: Lens & { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current, ns = "http://www.w3.org/2000/svg";
    if (!el || !refracts()) return;
    if (!sheet) { sheet = document.createElementNS(ns, "svg"); sheet.setAttribute("aria-hidden", "true"); sheet.style.cssText = "position:absolute;width:0;height:0;pointer-events:none"; document.body.append(sheet); }
    const f = document.createElementNS(ns, "filter"); f.id = `ab-lens${++serial}`; sheet.append(f);
    let wait = 0, last = "";
    const size = () => `${Math.round(el.offsetWidth)}x${Math.round(el.offsetHeight)}`;
    const build = () => {
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      if (size() !== last) {
        last = size();
        for (const [key, value] of Object.entries({ x: "0", y: "0", width: `${w}`, height: `${h}`, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" })) f.setAttribute(key, value);
        const part = (n: string, s: number, m: string) => `<feDisplacementMap in="b" in2="m" scale="${s}" xChannelSelector="R" yChannelSelector="G" result="d${n}"/><feColorMatrix in="d${n}" values="${m}" result="c${n}"/>`;
        f.innerHTML = `<feImage href="${lensMap(w, h, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, bezel)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/>`
          + part("r", scale * (1 + chroma), "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0") + part("g", scale, "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0") + part("b", scale * (1 - chroma), "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0")
          + `<feBlend in="cr" in2="cg" mode="screen" result="rg"/><feBlend in="rg" in2="cb" mode="screen" result="rgb"/><feColorMatrix in="rgb" type="saturate" values="${sat}"/>`;
      }
      el.style.setProperty("--lens", `url(#${f.id})`);
    };
    // While the size is moving the glass is plain; a new lens is ground when it stops.
    const watch = new ResizeObserver(() => { if (size() === last) return; if (last) el.style.removeProperty("--lens"); window.clearTimeout(wait); wait = window.setTimeout(build, last ? 120 : 0); });
    watch.observe(el);
    return () => { watch.disconnect(); window.clearTimeout(wait); f.remove(); };
  }, [bezel, scale, blur, chroma, sat]);
  return <span ref={ref} className={cn("g", className)} aria-hidden />;
}
/** The shine on the edge turns while the page is scrolled; only the glasses are written to. */
export function useSheen(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const turn = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; const angle = `${Math.round(window.scrollY * 0.12) % 360}deg`; document.querySelectorAll<HTMLElement>(".ab-all :is(.bar,.acc,.gbtn,.desk-in)>.g").forEach((one) => one.style.setProperty("--sheen", angle)); }); };
    window.addEventListener("scroll", turn, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", turn); };
  }, [on]);
}

/* ------------------------------------------------- icons */

const S = ({ children, fill }: { children: ReactNode; fill?: boolean }) => <svg className="i" viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={fill ? 0 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>;
export const Icon = {
  home: <S><path d="M4 10.6 12 4l8 6.6V18a2 2 0 0 1-2 2h-3.6v-5.4H9.6V20H6a2 2 0 0 1-2-2z" /></S>,
  homeF: <S fill><path d="M12.9 3.2a1.4 1.4 0 0 0-1.8 0l-7.4 6.1a1.9 1.9 0 0 0-.7 1.5V18a3 3 0 0 0 3 3h2.9a1 1 0 0 0 1-1v-3.8a2.1 2.1 0 0 1 4.2 0V20a1 1 0 0 0 1 1H18a3 3 0 0 0 3-3v-7.2a1.9 1.9 0 0 0-.7-1.5z" /></S>,
  grid: <S><rect x="4" y="4" width="6.6" height="6.6" rx="2" /><rect x="13.4" y="4" width="6.6" height="6.6" rx="2" /><rect x="4" y="13.4" width="6.6" height="6.6" rx="2" /><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="2" /></S>,
  gridF: <S fill><rect x="3" y="3" width="8.2" height="8.2" rx="2.6" /><rect x="12.8" y="3" width="8.2" height="8.2" rx="2.6" /><rect x="3" y="12.8" width="8.2" height="8.2" rx="2.6" /><rect x="12.8" y="12.8" width="8.2" height="8.2" rx="2.6" /></S>,
  search: <S><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.6 15.6 4.6 4.6" /></S>,
  searchF: <svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.9" strokeLinecap="round" aria-hidden><circle cx="10.8" cy="10.8" r="6.1" /><path d="m15.7 15.7 4.4 4.4" /></svg>,
  user: <S><circle cx="12" cy="8.2" r="3.9" /><path d="M4.6 19.6c.8-3.6 3.8-5.4 7.4-5.4s6.600 1.800 7.400 5.400" /></S>,
  userF: <S fill><circle cx="12" cy="7.8" r="4.8" /><path d="M12 13.800c-4.700 0-8 2.300-8.700 5.700a1.300 1.300 0 0 0 1.300 1.600h14.800a1.300 1.300 0 0 0 1.300-1.600c-.7-3.400-4-5.700-8.700-5.700z" /></S>,
  heart: <S><path d="M12 19.700S4 15.200 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300c0 5.900-8 10.400-8 10.400z" /></S>,
  heartF: <S fill><path d="M12 20.800S3 15.900 3 9.300A5.300 5.300 0 0 1 12 5.500a5.300 5.300 0 0 1 9 3.800c0 6.600-9 11.500-9 11.500z" /></S>,
  phone: <S><path d="M6.700 4h2.200l1.500 4-1.900 1.400a11 11 0 0 0 5.100 5.100l1.400-1.900 4 1.500v2.200c0 1.500-1.200 2.700-2.700 2.700A12.300 12.300 0 0 1 4 6.700C4 5.200 5.200 4 6.700 4z" /></S>,
  back: <S><path d="m14.500 5-7 7 7 7" /></S>,
  next: <S><path d="m9.500 5 7 7-7 7" /></S>,
  plus: <S><path d="M12 5.500v13M5.500 12h13" /></S>,
  minus: <S><path d="M5.500 12h13" /></S>,
  close: <S><path d="m6.500 6.500 11 11M17.500 6.500l-11 11" /></S>,
  check: <S><path d="m5 12.700 4.600 4.600L19 7.500" /></S>,
  trash: <S><path d="M5 7h14M9.500 7V5h5v2M7 7l.8 12h8.400L17 7M10.300 10.500v5M13.700 10.500v5" /></S>,
  pin: <S><path d="M12 20.500s6.500-5.600 6.500-10.500a6.500 6.500 0 1 0-13 0c0 4.900 6.500 10.500 6.500 10.500z" /><circle cx="12" cy="10" r="2.300" /></S>,
  play: <S fill><path d="M8 5.700v12.600a1 1 0 0 0 1.500.9l10.300-6.300a1 1 0 0 0 0-1.800L9.500 4.800A1 1 0 0 0 8 5.700z" /></S>,
  gift: <S><path d="M4.500 11h15v7.500a1.500 1.500 0 0 1-1.500 1.500H6a1.500 1.500 0 0 1-1.500-1.500zM3.500 7.500h17V11h-17zM12 7.500V20M12 7.500S10.800 4 8.700 4a1.750 1.750 0 0 0 0 3.500zM12 7.500S13.200 4 15.300 4a1.750 1.750 0 0 1 0 3.500z" /></S>,
  truck: <S><path d="M3 6.500h11v10H3zM14 10h3.700l3.300 3.300v3.200h-7z" /><circle cx="7.500" cy="17.500" r="1.900" /><circle cx="17" cy="17.500" r="1.900" /></S>,
  send: <S fill><path d="M20.700 4.200 3.300 11c-1 .4-.9 1.700.1 2l4.300 1.300 1.700 5.200c.3.900 1.400 1.100 2 .4l2.400-2.500 4.400 3.200c.700.500 1.700.1 1.900-.7l2.500-14.300c.200-1-.900-1.800-1.900-1.400zM9.400 14.200l7.900-6.300-6.300 7.300-.500 2.700z" /></S>,
  copy: <S><rect x="8.500" y="8.500" width="11" height="11" rx="2.500" /><path d="M15.500 8.500V7A2.500 2.500 0 0 0 13 4.500H7A2.500 2.500 0 0 0 4.500 7v6A2.500 2.500 0 0 0 7 15.500h1.500" /></S>,
  locate: <S><circle cx="12" cy="12" r="6.500" /><circle cx="12" cy="12" r="2" /><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3" /></S>,
  share: <S><path d="M12 14.500V3.800M8.300 7.200 12 3.500l3.700 3.700M8 10.500H6.500a1.500 1.500 0 0 0-1.500 1.500v6.500A1.500 1.500 0 0 0 6.500 20h11a1.500 1.500 0 0 0 1.500-1.500V12a1.500 1.500 0 0 0-1.500-1.500H16" /></S>,
};
export function BoxIcon({ open, solid }: { open?: boolean; solid?: boolean }) {
  return (
    <svg className={cn("i boxi", open && "open", solid && "solid")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
      <g className="shut"><path className="f" d="M4 8.200 12 4l8 4.200v8L12 20.400 4 16.200z" /><path className="l" d="M4 8.200l8 4.200 8-4.200M12 12.400v8M8 6.100l8 4.200" /></g>
      <g className="ajar"><path className="f" d="M4.500 11.500v5.200l7.500 3.900 7.500-3.900v-5.200L12 15.300z" /><path d="M4.500 9 12 12.800 9.700 15.600 2.200 11.700zM19.500 9 12 12.800l2.300 2.800 7.500-3.900zM4.500 9 12 5.200 9.700 2.800 2.200 6.500zM19.500 9 12 5.200l2.300-2.400 7.500 3.700zM12 15.300v5.300" /></g>
    </svg>
  );
}
export const Logo = () => (
  <span className="logo" role="img" aria-label="Apple Box">
    <span aria-hidden>APPLE&nbsp;B</span>
    <svg viewBox="0 0 40 42" aria-hidden><g stroke="#17171c" strokeWidth="2.600" strokeLinejoin="round"><path fill="#fff" d="M5 16v16.500L20 40l15-7.500V16L20 23.500z" /><path fill="#17171c" d="M5 14.500 20 7l15 7.500L20 22z" /><path fill="#fff" d="M5 14.500 20 22l-4.600 6L1.500 21zM35 14.500 20 22l4.600 6 13.900-7zM5 14.500 20 7l-4.600-5.200L1.500 8.700zM35 14.500 20 7l4.600-5.200 13.900 6.900z" /><path d="M20 23v16.500" /></g></svg>
    <span aria-hidden>X</span>
  </span>
);

/* ------------------------------------------------- things that fly */

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const bump = () => window.dispatchEvent(new Event("ab:bump"));
/** On very wide screens the whole page is drawn larger; a place on the screen is turned back into the page's own pixels. */
const zoomed = () => Number(getComputedStyle(document.documentElement).zoom) || 1;
function flyer(src: string, box: { left: number; top: number; width: number; height: number }) {
  const el = document.createElement("img"); el.src = src; el.alt = ""; el.className = "flyer";
  for (const key of ["left", "top", "width", "height"] as const) el.style[key] = `${box[key] / zoomed()}px`;
  document.querySelector(".ab-out")?.append(el);
  return el;
}
/** The picture of a thing jumps into the box of the menu. */
export function flyToCart(from: Element | null | undefined) {
  const to = [...document.querySelectorAll<HTMLElement>("[data-cart-target]")].find((one) => one.getClientRects().length), img = from?.querySelector("img");
  if (!img || !to || calm()) { bump(); return; }
  const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), s = Math.min(a.width, 220), z = zoomed();
  const el = flyer(img.currentSrc, { left: a.left + (a.width - s) / 2, top: a.top + (a.height - s) / 2, width: s, height: s });
  const dx = (b.left + b.width / 2 - (a.left + a.width / 2)) / z, dy = (b.top + b.height / 2 - (a.top + a.height / 2)) / z, up = Math.min(-60, dy * 0.12 - 60), N = 18;
  const frames = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, e = t * t * (3 - 2 * t); return { transform: `translate(${dx * e}px, ${2 * (1 - t) * t * up + t * t * dy}px) scale(${1 - 0.88 * t}) rotate(${t * 14}deg)`, opacity: t > 0.9 ? 0.4 : 1 }; });
  window.dispatchEvent(new Event("ab:open"));
  el.animate(frames, { duration: 620, easing: "linear" }).onfinish = () => { el.remove(); bump(); };
}
let flight: { src: string; rect: DOMRect; id: string } | null = null;
/** The picture of a card travels to the page of the thing. */
export const depart = (id: string, el: Element | null) => { const img = el?.querySelector("img"); flight = img && !calm() ? { src: img.currentSrc, rect: img.getBoundingClientRect(), id } : null; };
export function land(id: string, target: HTMLElement | null) {
  const f = flight; flight = null;
  if (!f || f.id !== id || !target) return;
  const b = target.getBoundingClientRect(), z = zoomed(), el = flyer(f.src, b);
  el.style.transformOrigin = "0 0"; target.style.opacity = "0";
  el.animate([{ transform: `translate(${(f.rect.left - b.left) / z}px,${(f.rect.top - b.top) / z}px) scale(${f.rect.width / b.width})` }, { transform: "none" }], { duration: 440, easing: "cubic-bezier(.2,.9,.25,1)" }).onfinish = () => { target.style.opacity = ""; el.remove(); };
}
/** The box of the menu opens while something is falling into it. */
export function useBoxOpen() {
  const [open, set] = useState(false);
  useEffect(() => {
    let wait = 0;
    const up = () => set(true), hit = () => { set(true); window.clearTimeout(wait); wait = window.setTimeout(() => set(false), 520); };
    window.addEventListener("ab:open", up); window.addEventListener("ab:bump", hit);
    return () => { window.removeEventListener("ab:open", up); window.removeEventListener("ab:bump", hit); window.clearTimeout(wait); };
  }, []);
  return open;
}

/* ------------------------------------------------- the menu of a phone */

export type Tab = "home" | "katalog" | "qidiruv" | "savat" | "kabinet";
const TABS: { to: Tab; label: string; icon: ReactNode; on: ReactNode }[] = [
  { to: "home", label: "Asosiy", icon: Icon.home, on: Icon.homeF }, { to: "katalog", label: "Katalog", icon: Icon.grid, on: Icon.gridF }, { to: "qidiruv", label: "Qidiruv", icon: Icon.search, on: Icon.searchF },
  { to: "savat", label: "Savat", icon: null, on: null }, { to: "kabinet", label: "Kabinet", icon: Icon.user, on: Icon.userF },
];
/** What a page puts beside the menu: the price and the button. */
export function Beside({ children }: { children: ReactNode }) {
  const slot = useSyncExternalStore(never, () => document.getElementById("ab-acc"), () => null);
  return slot ? createPortal(<div className="acc-in">{children}</div>, slot) : null;
}

export function Dock({ at, beside, count, place, go }: { at: Tab; beside: boolean; count: number; place: string; go: (tab: Tab) => void }) {
  const active = TABS.findIndex((one) => one.to === at), boxOpen = useBoxOpen();
  const [shrunk, setShrunk] = useState({ on: false, place });
  const root = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null), lens = useRef<HTMLDivElement>(null), hot = useRef<HTMLDivElement>(null), base = useRef<HTMLDivElement>(null);
  const S = useRef({ x: 0, v: 0, tx: 0, p: 0, pv: 0, tp: 0, raf: 0, t: 0, drag: false, near: active, active, moved: false, ready: false });
  // Scrolling down folds the menu, the button of the page comes down beside it.
  useEffect(() => {
    let y = window.scrollY;
    const look = () => { const d = window.scrollY - y; if (Math.abs(d) < 7) return; setShrunk({ on: d > 0 && window.scrollY > 80 && window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 30, place }); y = window.scrollY; };
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, [place]);
  const mini = shrunk.on && shrunk.place === place && beside;
  // Over a dark block the glass turns dark too.
  useEffect(() => {
    let frame = 0;
    const hit = (node: Element | null | undefined) => { if (!node) return; const r = node.getBoundingClientRect(), y = r.top + r.height / 2; node.classList.toggle("dark", [...document.querySelectorAll(".ab-all [data-dark]")].some((one) => { const q = one.getBoundingClientRect(); return q.top < y && q.bottom > y && q.width > window.innerWidth * 0.6; })); };
    const look = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; hit(root.current?.querySelector(".bar")); hit(root.current?.querySelector(".acc")); }); };
    look(); const wait = window.setTimeout(look, 500);
    window.addEventListener("scroll", look, { passive: true }); window.addEventListener("resize", look);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(wait); window.removeEventListener("scroll", look); window.removeEventListener("resize", look); };
  }, [place, mini, beside]);

  // The drop: a spring that stretches with speed and swells under a finger.
  const engine = useRef({ kick: () => {}, jump: () => {} }), choose = useRef(go);
  useLayoutEffect(() => { choose.current = go; });
  useLayoutEffect(() => {
    const s = S.current, PAD = 4, el = bar.current!, count = TABS.length;
    const geo = () => { const w = el.clientWidth, h = el.clientHeight, tw = (w - PAD * 2) / count; return { w, h, tw, at: (i: number) => PAD + tw * (i + 0.5) }; };
    const draw = () => {
      if (!lens.current || !hot.current || !base.current) return;
      const { w: W, h: H, tw } = geo(), sp = Math.min(1, Math.abs(s.v) / 2600), w = tw * (1 + 0.2 * s.p + 0.3 * sp), h = (H - PAD * 2) * (1 + 0.3 * s.p - 0.1 * sp), l = s.x - w / 2, t = (H - h) / 2, r = h / 2, m = 1 + 0.16 * s.p;
      const L = lens.current.style; L.width = `${w}px`; L.height = `${h}px`; L.transform = `translate3d(${l}px,${t}px,0)`; L.setProperty("--p", s.p.toFixed(3));
      const hw = w / 2 / m, hh = h / 2 / m, hx = s.x, cy = H / 2, q = hot.current.style; q.transformOrigin = `${hx}px ${cy}px`; q.transform = `scale(${m})`; q.clipPath = `inset(${cy - hh}px ${W - hx - hw}px ${cy - hh}px ${hx - hw}px round ${r / m}px)`;
      base.current.style.clipPath = `path(evenodd,"M-20 -40H${W + 20}V${H + 40}H-20ZM${l + r} ${t}H${l + w - r}A${r} ${r} 0 0 1 ${l + w - r} ${t + h}H${l + r}A${r} ${r} 0 0 1 ${l + r} ${t}Z")`;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - s.t) / 1000 || 0.016), k = s.drag ? 900 : 330, c = s.drag ? 52 : 25; s.t = now;
      for (let i = 0; i < 4; i++) { const h = dt / 4; s.v += ((s.tx - s.x) * k - s.v * c) * h; s.x += s.v * h; s.pv += ((s.tp - s.p) * 420 - s.pv * 26) * h; s.p += s.pv * h; }
      draw();
      if (s.drag || Math.abs(s.tx - s.x) > 0.2 || Math.abs(s.v) > 4 || Math.abs(s.tp - s.p) > 0.004 || Math.abs(s.pv) > 0.02) s.raf = requestAnimationFrame(tick); else { s.x = s.tx; s.p = s.tp; s.v = s.pv = 0; s.raf = 0; draw(); }
    };
    engine.current.kick = () => { if (calm() && !s.drag) { s.x = s.tx; s.p = s.tp; s.v = 0; draw(); return; } if (!s.raf) { s.t = performance.now(); s.raf = requestAnimationFrame(tick); } };
    engine.current.jump = () => { s.tx = s.x = geo().at(s.active); s.v = 0; draw(); };
    const watch = new ResizeObserver(() => { if (el.clientWidth > 200) engine.current.jump(); }); watch.observe(el);
    let x0 = 0;
    const px = (event: PointerEvent) => event.clientX - el.getBoundingClientRect().left;
    const track = (x: number) => { const g = geo(), i = Math.max(0, Math.min(count - 1, Math.floor((x - PAD) / g.tw))); s.tx = Math.max(g.at(0), Math.min(g.at(count - 1), s.moved ? x : g.at(i))); if (i !== s.near) { s.near = i; navigator.vibrate?.(6); } };
    const down = (event: PointerEvent) => { if (event.button || el.dataset.min === "1") return; el.setPointerCapture(event.pointerId); x0 = px(event); s.drag = true; s.moved = false; s.near = -1; s.tp = 1; track(x0); engine.current.kick(); };
    const move = (event: PointerEvent) => { if (!s.drag) return; const x = px(event); if (Math.abs(x - x0) > 6) s.moved = true; track(x); };
    const up = (event: PointerEvent) => { if (!s.drag) return; s.drag = false; s.tp = 0; const lost = event.type === "pointercancel", i = lost ? s.active : s.near; s.tx = geo().at(i); engine.current.kick(); if (!lost) choose.current(TABS[i].to); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => { watch.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0; el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, []);
  useLayoutEffect(() => { const s = S.current, w = bar.current!.clientWidth; s.active = active; if (w < 200) return; s.tx = 4 + ((w - 8) / TABS.length) * (active + 0.5); if (!s.ready) { s.ready = true; engine.current.jump(); } else engine.current.kick(); }, [active, place]);

  const cell = (tab: (typeof TABS)[number], index: number, on: boolean) => <span className="cell" key={tab.to}><span className="ic">{tab.icon ? (on ? tab.on : tab.icon) : <BoxIcon solid={on} open={boxOpen} />}{index === 3 && count ? <b className="badge">{count}</b> : null}</span><span className="lb">{tab.label}</span></span>;
  return (
    <div ref={root} className={cn("dock", beside && "has-acc", mini && "mini")}>
      {beside ? <div className="acc"><Glass bezel={20} scale={40} blur={3.5} /><div id="ab-acc" style={{ display: "contents" } as CSSProperties} /></div> : null}
      <nav className="bar" ref={bar} data-min={mini ? 1 : 0} aria-label="Asosiy menyu">
        <Glass bezel={24} scale={58} blur={3} chroma={0.14} />
        <div className="row base" ref={base}>{TABS.map((tab, index) => <button key={tab.to} type="button" aria-current={index === active ? "page" : undefined} aria-label={index === 3 && count ? `Savat, ${count} ta mahsulot` : tab.label} data-tab={tab.to} data-cart-target={index === 3 ? "" : undefined} onClick={(event) => { if (event.detail === 0) go(tab.to); }}>{cell(tab, index, false)}</button>)}</div>
        <div className="lens" ref={lens} aria-hidden><Glass className="drop" bezel={16} scale={30} blur={0} sat={1.2} /><i /></div>
        <div className="row hot" ref={hot} aria-hidden>{TABS.map((tab, index) => cell(tab, index, true))}</div>
        <button type="button" className="expand" tabIndex={mini ? 0 : -1} aria-label="Menyuni ochish" onClick={() => setShrunk({ on: false, place })}>{active === 3 ? <BoxIcon solid /> : TABS[active].on}</button>
      </nav>
    </div>
  );
}
