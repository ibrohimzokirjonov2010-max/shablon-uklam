"use client";

import { useEffect, useRef, useState } from "react";
import type { WizNiche } from "@/lib/wizard";

/** A direction's own 3D model. A light still picture stands first; the strip of drawn turns takes its place when it has come, and moving it is only a transform, so the page stays smooth. */
export function NicheArt({ id }: { id: WizNiche }) {
  const strip = useRef<HTMLImageElement>(null);
  const [go, setGo] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    // On a slow or saving connection the still picture is enough.
    if (net?.saveData || /2g|3g/.test(net?.effectiveType ?? "") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setGo(true), 300);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <span aria-hidden className="ss-3d" data-live={live || undefined}>
      {live ? null : <img src={`/design/3d/${id}.webp`} alt="" />}
      {go ? <img ref={strip} className="ss-3d-yol" src={`/design/3d/${id}-yol.webp`} alt="" onLoad={() => { const one = strip.current; if (one) void one.decode().catch(() => null).then(() => setLive(true)); }} /> : null}
    </span>
  );
}
