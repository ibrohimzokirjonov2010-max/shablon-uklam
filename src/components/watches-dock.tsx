"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The "liquid glass" menu of the Watches UZB design, as the shop's own site has it.
 * Chromium bends the light at the edge (an SVG displacement map); Safari and Firefox get frosted glass with a bright rim.
 */
export type DockTab = "home" | "katalog" | "savat" | "aloqa";
type Look = { bezel: number; scale: number; blur: number; sat: number; zoom?: number };

export const canRefract = () => { const ua = navigator.userAgent; return /Chrome\/|Chromium/.test(ua) && !/CriOS|FxiOS/.test(ua) && CSS.supports("backdrop-filter", "url(#a)"); };

/** Near the edge the light goes inwards, in the middle it may be enlarged. */
function lensMap(width: number, height: number, edge: number, zoom: number) {
  const q = Math.min(3, Math.max(2, Math.ceil(devicePixelRatio || 1))), w = Math.round(width * q), h = Math.round(height * q), bezel = edge * q;
  const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  const ink = canvas.getContext("2d");
  if (!ink) return "";
  const image = ink.createImageData(w, h), r = h / 2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2, qx = Math.max(0, Math.abs(px) - (w / 2 - r)) * Math.sign(px);
    const len = Math.hypot(qx, py) || 1, d = r - len, t = Math.min(1, Math.max(0, 1 - d / bezel));
    const m = d < 0 ? 0 : Math.min(1, t * t * (0.55 + 0.45 * t));
    const dx = -(qx / len) * m - (px / (w / 2)) * zoom, dy = -(py / len) * m - (py / (h / 2)) * zoom, i = (y * w + x) * 4;
    image.data[i] = 128 + Math.max(-1, Math.min(1, dx)) * 127; image.data[i + 1] = 128 + Math.max(-1, Math.min(1, dy)) * 127; image.data[i + 2] = 128; image.data[i + 3] = 255;
  }
  ink.putImageData(image, 0, 0);
  return canvas.toDataURL();
}
function setFilter(defs: SVGDefsElement, id: string, w: number, h: number, { bezel, scale, blur, sat, zoom = 0 }: Look) {
  if (!w || !h) return;
  defs.querySelector(`#${id}`)?.remove();
  const box = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  box.innerHTML = `<filter id="${id}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feImage href="${lensMap(w, h, bezel, zoom)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/><feDisplacementMap in="b" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="0.3" result="s"/><feColorMatrix in="s" type="saturate" values="${sat}"/></filter>`;
  if (box.firstChild) defs.append(box.firstChild);
}

/** The lens over the chosen tab: it slides on a spring and can be dragged with a finger. */
function startDock(dock: HTMLElement, bar: HTMLElement, lens: HTMLElement, orb: HTMLElement, defs: SVGDefsElement, pick: (tab: DockTab) => void) {
  const refracts = canRefract(), calm = window.matchMedia("(prefers-reduced-motion:reduce)"), tabs = [...bar.querySelectorAll<HTMLElement>("button")];
  let active = 0, x = 0, v = 0, goal = 0, lift = 0, liftGoal = 0, raf = 0, last = 0, cw = 0, ready = false;
  let down: { id: number; left: number; z: number; x0: number; near: number } | null = null;
  const pos = (index: number) => tabs[index].offsetLeft - 1;
  const paint = () => {
    const s = 1 + lift * 0.17, st = Math.min(0.32, Math.abs(v) / 4200) * lift;
    lens.style.transform = `translate3d(${x}px,0,0) scale(${s + st},${s - st * 0.55})`;
    lens.style.setProperty("--lift", lift.toFixed(3));
  };
  const measure = () => {
    if (!bar.offsetWidth) return;
    cw = tabs[0].offsetWidth;
    const h = bar.offsetHeight, lw = cw + 2, lh = h - 8;
    lens.style.width = `${lw}px`; lens.style.height = `${lh}px`;
    if (refracts) {
      setFilter(defs, "wz-bar", bar.offsetWidth, h, { bezel: 20, scale: 62, blur: 6.5, sat: 1.8 });
      setFilter(defs, "wz-orb", orb.offsetWidth, orb.offsetHeight, { bezel: 22, scale: 62, blur: 6.5, sat: 1.8 });
      setFilter(defs, "wz-lens", lw, lh, { bezel: 18, scale: 15, blur: 0, sat: 1.1, zoom: 0.42 });
    }
    goal = pos(active);
    if (!ready) { x = goal; ready = true; }
    paint();
  };
  const step = (time: number) => {
    const dt = Math.min(0.032, (time - last) / 1000 || 0.016); last = time;
    const k = down ? 900 : 420, c = down ? 52 : 30;
    v += ((goal - x) * k - v * c) * dt; x += v * dt; lift += (liftGoal - lift) * (1 - Math.exp(-dt * 16));
    if (!down && Math.abs(goal - x) < cw * 0.35) liftGoal = 0;
    lens.classList.toggle("live", lift > 0.04);
    if (!down && Math.abs(goal - x) < 0.2 && Math.abs(v) < 4 && lift < 0.01) { x = goal; v = lift = 0; lens.classList.remove("live"); paint(); raf = 0; return; }
    paint(); raf = requestAnimationFrame(step);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const select = (name: string) => {
    const index = tabs.findIndex((one) => one.dataset.tab === name);
    if (index < 0) return;
    active = index;
    if (!cw) return;
    goal = pos(index);
    if (calm.matches) { x = goal; v = lift = 0; paint(); return; }
    if (Math.abs(goal - x) > 2) liftGoal = 1;
    wake();
  };
  const move = (event: PointerEvent) => {
    if (!down) return;
    const lx = (event.clientX - down.left) / down.z;
    goal = Math.min(pos(tabs.length - 1) + 5, Math.max(pos(0) - 5, lx - cw / 2));
    const near = tabs.reduce((best, _, index) => (Math.abs(pos(index) - goal) < Math.abs(pos(best) - goal) ? index : best), 0);
    if (near !== down.near) { down.near = near; navigator.vibrate?.(6); }
  };
  const up = (event: PointerEvent, go: boolean) => {
    if (!down || event.pointerId !== down.id) return;
    const index = go ? down.near : active;
    down = null; goal = pos(index); wake();
    if (go) { active = index; pick(tabs[index].dataset.tab as DockTab); }
  };
  const stop = new AbortController(), on = { signal: stop.signal };
  bar.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    const box = bar.getBoundingClientRect();
    down = { id: event.pointerId, left: box.left, z: box.width / bar.offsetWidth, x0: event.clientX, near: active };
    bar.setPointerCapture(event.pointerId); move(event);
    if (!calm.matches) liftGoal = 1;
    wake();
  }, on);
  bar.addEventListener("pointermove", (event) => { if (down && event.pointerId === down.id) { move(event); wake(); } }, on);
  bar.addEventListener("pointerup", (event) => up(event, true), on);
  bar.addEventListener("pointercancel", (event) => up(event, false), on);
  // A finger or a mouse is answered on "pointerup"; the keyboard gives a plain click.
  bar.addEventListener("click", (event) => { if (event.detail) return; const tab = (event.target as HTMLElement).closest<HTMLElement>("button")?.dataset.tab; if (tab) pick(tab as DockTab); }, on);
  let sy = window.scrollY, acc = 0;
  window.addEventListener("scroll", () => {
    const y = Math.max(0, window.scrollY), d = y - sy; sy = y; acc = Math.sign(d) === Math.sign(acc) ? acc + d : d;
    if (acc > 60 && y > 200) dock.classList.add("mini"); else if (acc < -24 || y < 120) dock.classList.remove("mini");
    dock.style.setProperty("--glint", `${((y * 0.12) % 360).toFixed(1)}deg`);
  }, { passive: true, ...on });
  const watch = new ResizeObserver(measure);
  watch.observe(bar);
  void document.fonts?.ready.then(() => { if (!stop.signal.aborted) measure(); });
  return { select, stop: () => { stop.abort(); watch.disconnect(); cancelAnimationFrame(raf); } };
}

export function Dock({ at, labels, count, find, icons, pick, search }: { at: string; labels: Record<DockTab, string>; count: number; find: string; icons: Record<DockTab, ReactNode> & { search: ReactNode }; pick: (tab: DockTab) => void; search: () => void }) {
  const dock = useRef<HTMLElement>(null), bar = useRef<HTMLDivElement>(null), lens = useRef<HTMLDivElement>(null), orb = useRef<HTMLButtonElement>(null), defs = useRef<SVGDefsElement>(null);
  const engine = useRef<ReturnType<typeof startDock> | null>(null), latest = useRef(pick);
  useEffect(() => { latest.current = pick; });
  useEffect(() => {
    if (!dock.current || !bar.current || !lens.current || !orb.current || !defs.current) return;
    const run = startDock(dock.current, bar.current, lens.current, orb.current, defs.current, (tab) => latest.current(tab));
    engine.current = run;
    return () => { run.stop(); engine.current = null; };
  }, []);
  useEffect(() => { engine.current?.select(at); }, [at]);
  return (
    <nav className="dock" ref={dock} aria-label="Menyu">
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden><defs ref={defs} /></svg>
      <div className="tabs">
        <div className="glass bar" ref={bar}>{(["home", "katalog", "savat", "aloqa"] as const).map((tab) => <button key={tab} type="button" data-tab={tab} aria-current={at === tab ? "page" : undefined}>{icons[tab]}<span>{labels[tab]}</span>{tab === "savat" && count ? <b className="badge">{count}</b> : null}</button>)}</div>
        <div className="lens" ref={lens} aria-hidden />
      </div>
      <button className="glass orb" type="button" ref={orb} aria-label={find} onClick={search}>{icons.search}</button>
    </nav>
  );
}
