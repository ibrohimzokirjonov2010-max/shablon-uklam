"use client";

import { fetchPart, type Part } from "./parts";

/** The owner's own panel is fetched before React asks for it; its other pages follow when the phone is idle, so every tab opens at once. */
type Loads = Part[];
const NICHE: Record<string, [Loads, Loads]> = {
  kafe: [["food-admin", "food-kit"], ["food-orders", "food-menu", "food-stats", "food-guests", "food-settings", "food-kitchen", "food-money", "food-marketing", "food-team", "food-categories", "food-site"]],
  salon: [["salon-admin", "food-kit"], ["salon-calendar", "salon-guests", "salon-services", "salon-stats", "salon-settings", "salon-marketing"]],
  klinika: [["clinic-kit", "clinic-home", "food-kit"], ["clinic-visits", "clinic-patients", "clinic-services", "clinic-settings", "clinic-site"]],
  atir: [["atir-kit", "atir-sites", "food-kit"], ["atir-orders", "atir-goods", "atir-people", "atir-stats", "atir-account", "atir-marketing"]],
  klub: [["klub-panel", "food-kit"], ["shop-settings", "shop-help"]],
  dokon: [["shop-shell", "shop-home", "food-kit"], ["shop-orders", "shop-goods", "shop-people", "shop-stats", "shop-settings", "shop-stock", "shop-deals", "shop-cats", "shop-help"]],
};
const KEY = "ss-yonalish";
const keyOf = (niche: string) => (niche === "kiyim" || niche === "boshqa" ? "dokon" : niche);
const done = new Set<string>();
const run = (loads: Loads) => Promise.all(loads.map((part) => fetchPart(part).catch(() => null)));

export function warm(niche: string) {
  const key = keyOf(niche);
  try { localStorage.setItem(KEY, key); } catch { /* xotira yopiq */ }
  if (done.has(key) || !NICHE[key]) return;
  done.add(key);
  void run([...NICHE[key][0], "owner-sync"]).then(() => {
    // Internet tejash rejimida qolgan bo'limlar faqat bosilganda yuklanadi.
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const rest: Loads = [...NICHE[key][1], "connectors", "pricing"];
    const step = () => { const next = rest.splice(0, 2); if (next.length) void run(next).then(() => idle(step)); };
    idle(step);
  });
}
const idle = (fn: () => void) => { if ("requestIdleCallback" in window) window.requestIdleCallback(fn, { timeout: 2500 }); else setTimeout(fn, 200); };

/** Known from the last visit; the very first time it is read from the saved site itself. */
function known() {
  const last = localStorage.getItem(KEY);
  if (last) return last;
  const text = sessionStorage.getItem("saytstudio-state-v5") ?? localStorage.getItem("saytstudio-mening-saytim");
  if (!text) return "";
  const { own, sites, activeSiteId } = JSON.parse(text) as { own?: boolean; activeSiteId?: string; sites?: { id: string; niche: string }[] };
  return own ? keyOf(sites?.find((site) => site.id === activeSiteId)?.niche ?? "") : "";
}
if (typeof window !== "undefined" && window.location.pathname.startsWith("/kabinet")) {
  try {
    const key = known();
    const tab = window.location.pathname.split("/")[2] ?? "";
    // Ochilayotgan bo'limning fayli ham shu zahoti so'raladi.
    const open: Record<string, Record<string, Part>> = {
      klinika: { kalendar: "clinic-visits", buyurtmalar: "clinic-visits", mijozlar: "clinic-patients", menyu: "clinic-services", sozlamalar: "clinic-settings" },
      salon: { kalendar: "salon-calendar", buyurtmalar: "salon-calendar", mijozlar: "salon-guests", menyu: "salon-services", sozlamalar: "salon-settings" },
      kafe: { buyurtmalar: "food-orders", menyu: "food-menu", mijozlar: "food-guests", sozlamalar: "food-settings", oshxona: "food-kitchen" },
      atir: { buyurtmalar: "atir-orders", mahsulotlar: "atir-goods", mijozlar: "atir-people", sozlamalar: "atir-account" },
      dokon: { buyurtmalar: "shop-orders", mahsulotlar: "shop-goods", mijozlar: "shop-people", sozlamalar: "shop-settings", ombor: "shop-stock" },
    };
    const page = open[key]?.[tab];
    if (NICHE[key]) void run([...NICHE[key][0], ...(page ? [page] : [])]);
  } catch { /* xotira yopiq yoki eski yozuv */ }
}
