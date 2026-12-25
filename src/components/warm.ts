"use client";

/** The owner's own panel is fetched before React asks for it; its other pages follow when the phone is idle, so every tab opens at once. */
type Loads = (() => Promise<unknown>)[];
const NICHE: Record<string, [Loads, Loads]> = {
  kafe: [[() => import("./food-admin"), () => import("./food-kit")], [() => import("./food-orders"), () => import("./food-menu"), () => import("./food-stats"), () => import("./food-guests"), () => import("./food-settings"), () => import("./food-kitchen"), () => import("./food-money"), () => import("./food-marketing"), () => import("./food-team"), () => import("./food-categories"), () => import("./food-site")]],
  salon: [[() => import("./salon-admin"), () => import("./food-kit")], [() => import("./salon-calendar"), () => import("./salon-guests"), () => import("./salon-services"), () => import("./salon-stats"), () => import("./salon-settings"), () => import("./salon-marketing")]],
  klinika: [[() => import("./clinic-kit"), () => import("./clinic-home"), () => import("./food-kit")], [() => import("./clinic-visits"), () => import("./clinic-patients"), () => import("./clinic-services"), () => import("./clinic-settings"), () => import("./clinic-site")]],
  atir: [[() => import("./atir-kit"), () => import("./atir-sites"), () => import("./food-kit")], [() => import("./atir-orders"), () => import("./atir-goods"), () => import("./atir-people"), () => import("./atir-stats"), () => import("./atir-account"), () => import("./atir-marketing")]],
  dokon: [[() => import("./shop-shell"), () => import("./shop-home"), () => import("./food-kit")], [() => import("./shop-orders"), () => import("./shop-goods"), () => import("./shop-people"), () => import("./shop-stats"), () => import("./shop-settings"), () => import("./shop-stock"), () => import("./shop-deals"), () => import("./shop-cats"), () => import("./shop-help")]],
};
const KEY = "ss-yonalish";
const keyOf = (niche: string) => (niche === "kiyim" || niche === "boshqa" ? "dokon" : niche);
const done = new Set<string>();
const run = (loads: Loads) => Promise.all(loads.map((load) => load().catch(() => null)));

export function warm(niche: string) {
  const key = keyOf(niche);
  try { localStorage.setItem(KEY, key); } catch { /* xotira yopiq */ }
  if (done.has(key) || !NICHE[key]) return;
  done.add(key);
  void run([...NICHE[key][0], () => import("./owner-sync")]).then(() => {
    // Internet tejash rejimida qolgan bo'limlar faqat bosilganda yuklanadi.
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const rest = [...NICHE[key][1], () => import("./connectors"), () => import("./pricing")];
    const step = () => { const next = rest.splice(0, 2); if (next.length) void run(next).then(() => idle(step)); };
    idle(step);
  });
}
const idle = (fn: () => void) => { if ("requestIdleCallback" in window) window.requestIdleCallback(fn, { timeout: 2500 }); else setTimeout(fn, 200); };

if (typeof window !== "undefined" && window.location.pathname.startsWith("/kabinet")) {
  try { const known = localStorage.getItem(KEY); if (known) void run(NICHE[known]?.[0] ?? []); } catch { /* xotira yopiq */ }
}
