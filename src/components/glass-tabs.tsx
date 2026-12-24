"use client";

import { useEffect, useRef, useState, type CSSProperties, type ComponentType, type PointerEvent as Touch } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * The phone's bottom menu of every panel: a floating capsule of "liquid glass".
 * A drop of glass marks the open section. It runs to the tapped one like water, stretching on the way,
 * and can be dragged with a finger: the section under it opens on release.
 */

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;
export type GlassTab = { href: string; label: string; icon: Icon; on: boolean; count?: number };
type More = { label: string; icon: Icon; on: boolean; open?: boolean; click: () => void; controls?: string };

/** Panels draw a new menu for some pages; the drop then sets off from where the old one left it. */
let lastAt: number | null = null;

/** The drop's four edges, in shares of the row so page zoom never matters. `lift` is 1 under a finger. */
function shape(at: number, count: number, speed: number, lift: number) {
  const pull = Math.min(0.42, Math.abs(speed) * 0.034);
  const half = (1.06 + pull + lift * 0.16) / 2;
  const flat = pull * 13 - lift * 7;
  return { "--l": `${((at + 0.5 - half) / count) * 100}%`, "--r": `${(1 - (at + 0.5 + half) / count) * 100}%`, "--y": `${flat}px`, "--lift": String(lift) };
}

export function GlassTabs({ tabs, more, tone, mark, dark, className }: { tabs: GlassTab[]; more: More; /** Colour of the open section. */ tone: string; /** Colour of the counters. */ mark?: string; /** The page behind is dark (the kitchen screen). */ dark?: boolean; className?: string }) {
  const router = useRouter();
  const nav = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const count = tabs.length + 1;
  const open = more.on || more.open ? count - 1 : Math.max(0, tabs.findIndex((tab) => tab.on));
  const [first] = useState(() => shape(open, count, 0, 0) as CSSProperties);
  // The tapped section takes the drop at once; the page behind it may need a moment.
  const [asked, setAsked] = useState<number | null>(null);
  const [seen, setSeen] = useState(open);
  if (seen !== open) { setSeen(open); setAsked(null); }
  const target = asked ?? open;
  const move = useRef({ at: open, speed: 0, lift: 0, to: open, up: 0, frame: 0, last: 0 });
  const drag = useRef<{ x: number; on: boolean; near: number } | null>(null);
  const dragged = useRef(false);

  function run() {
    const m = move.current;
    if (m.frame) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    m.last = performance.now();
    const step = (now: number) => {
      let left = Math.min(0.05, (now - m.last) / 1000);
      m.last = now;
      if (calm) { m.at = m.to; m.speed = 0; m.lift = 0; left = 0; }
      for (; left > 0; left -= 0.004) {
        const dt = Math.min(0.004, left);
        m.speed += ((m.to - m.at) * 330 - m.speed * 27) * dt;
        m.at += m.speed * dt;
        m.lift += (m.up - m.lift) * Math.min(1, dt * 16);
      }
      const rest = Math.abs(m.to - m.at) < 0.002 && Math.abs(m.speed) < 0.02 && Math.abs(m.up - m.lift) < 0.01;
      if (rest) { m.at = m.to; m.speed = 0; m.lift = m.up; }
      for (const [name, value] of Object.entries(shape(m.at, count, m.speed, m.lift))) row.current?.style.setProperty(name, value);
      lastAt = m.at;
      m.frame = rest ? 0 : requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }

  useEffect(() => {
    const m = move.current;
    if (lastAt !== null && lastAt <= count - 1) m.at = lastAt;
    return () => { cancelAnimationFrame(m.frame); m.frame = 0; };
  }, [count]);
  useEffect(() => {
    if (drag.current?.on) return;
    move.current.to = target;
    run();
    // `run` reads refs only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  // A page that refused to open (or "Yana" closed again) gives the drop back.
  useEffect(() => {
    if (asked === null) return;
    const timer = setTimeout(() => setAsked(null), 4000);
    return () => clearTimeout(timer);
  }, [asked]);

  const place = (event: Touch) => {
    const box = row.current!.getBoundingClientRect();
    return Math.max(-0.12, Math.min(count - 0.88, ((event.clientX - box.left) / box.width) * count - 0.5));
  };
  function down(event: Touch<HTMLElement>) {
    if (event.button) return;
    dragged.current = false;
    drag.current = { x: event.clientX, on: false, near: target };
    move.current.up = 1;
    run();
  }
  function slide(event: Touch<HTMLElement>) {
    const held = drag.current;
    if (!held) return;
    if (!held.on) {
      if (Math.abs(event.clientX - held.x) < 8) return;
      held.on = true;
      dragged.current = true;
      nav.current?.setPointerCapture(event.pointerId);
    }
    const at = place(event);
    const near = Math.round(Math.max(0, Math.min(count - 1, at)));
    if (near !== held.near) { held.near = near; navigator.vibrate?.(6); }
    move.current.to = at;
    run();
  }
  function lift(event: Touch<HTMLElement>) {
    const held = drag.current;
    drag.current = null;
    move.current.up = 0;
    if (held?.on) {
      const kept = event.type === "pointerup" ? held.near : target;
      move.current.to = kept;
      if (kept !== target || kept === count - 1) go(kept);
    }
    run();
  }
  function go(index: number) {
    if (index === count - 1) more.click();
    else { setAsked(index); router.push(tabs[index].href); }
  }

  const face = (Glyph: Icon, label: string, badge = 0) => (
    <>
      <span className="gl-icon"><Glyph className="size-[24px]" strokeWidth={1.9} />{badge ? <span className="sr-only">{badge} ta yangi</span> : null}</span>
      <span className={label.length > 10 ? "gl-label gl-long" : "gl-label"}>{label}</span>
    </>
  );
  return (
    <div className={`gl md:hidden ${dark ? "gl-dark" : ""} ${className ?? ""}`} style={{ "--gl": dark ? "#ffb21f" : tone } as CSSProperties}>
      <nav
        ref={nav}
        aria-label="Asosiy bo'limlar"
        className="gl-bar"
        onPointerDown={down}
        onPointerMove={slide}
        onPointerUp={lift}
        onPointerCancel={lift}
        onPointerLeave={(event) => { if (!drag.current?.on) lift(event); }}
        onClickCapture={(event) => { if (dragged.current) { dragged.current = false; event.preventDefault(); event.stopPropagation(); } }}
        onDragStart={(event) => event.preventDefault()}
        onContextMenu={(event) => event.preventDefault()}
      >
        <div ref={row} className="gl-row" style={first}>
          <span aria-hidden className="gl-drop" />
          <div className="gl-cells gl-rest">
            {tabs.map((tab, index) => (
              <Link key={tab.href} href={tab.href} draggable={false} aria-current={tab.on ? "page" : undefined} onClick={() => { if (!tab.on) setAsked(index); }} className="gl-tab">{face(tab.icon, tab.label, tab.count)}</Link>
            ))}
            <button type="button" data-drawer={more.controls ? "" : undefined} aria-controls={more.controls} aria-expanded={more.open ?? false} onClick={more.click} className="gl-tab">{face(more.icon, more.label)}</button>
          </div>
          {/* The same signs in the panel's colour, seen only through the drop. */}
          <div aria-hidden className="gl-cells gl-lit">
            {tabs.map((tab) => <span key={tab.href} className="gl-tab">{face(tab.icon, tab.label, tab.count)}</span>)}
            <span className="gl-tab">{face(more.icon, more.label)}</span>
          </div>
          {/* Counters lie above the glass, so the passing drop never cuts them. */}
          <div aria-hidden className="gl-cells gl-counts">
            {[...tabs.map((tab) => tab.count ?? 0), 0].map((badge, index) => <span key={index} className="relative">{badge ? <span className="gl-count" style={mark ? { background: mark } : undefined}>{badge > 99 ? "99+" : badge}</span> : null}</span>)}
          </div>
        </div>
      </nav>
    </div>
  );
}
