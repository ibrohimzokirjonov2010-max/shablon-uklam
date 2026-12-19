"use client";

import { useMemo, useState } from "react";
import { AppLayer, useApp, type Store } from "@/lib/data/store";
import { guestStore, moneyStore, planStore } from "@/lib/device";
import { EMPTY, readKitchen, writeKitchen } from "@/lib/kitchen";
import { SAMPLE, sampleBookings, sampleCosts, sampleGuests, sampleOrders, samplePosts, samplePromos, sampleRides, sampleWorkers } from "@/lib/sample";
import { hallStore, rideStore, sampleStore, teamStore } from "@/lib/team";
import type { OrderStatus, Product, Promo } from "@/lib/data/types";

/** True while the cabinet shows made-up orders instead of the real ones. */
export function useSample() {
  const { activeSiteId } = useApp();
  return Boolean(sampleStore.use()[activeSiteId]);
}

/** The key under which this device keeps guests, money, staff: the sample has its own, so real notes are never mixed with it. */
export function useShopId() {
  const { activeSiteId } = useApp();
  return useSample() ? `${SAMPLE}-${activeSiteId}` : activeSiteId;
}

const without = <T,>(all: Record<string, T>, key: string) => Object.fromEntries(Object.entries(all).filter(([one]) => one !== key)) as Record<string, T>;

export function setSample(site: string, on: boolean, products: Product[]) {
  const key = `${SAMPLE}-${site}`;
  const now = Date.now();
  const marks = Object.fromEntries(Object.entries(readKitchen().marks).filter(([id]) => !id.startsWith(SAMPLE)));
  if (on) {
    const orders = sampleOrders(products, now);
    guestStore.write({ ...guestStore.read(), [key]: sampleGuests(now) });
    moneyStore.write({ ...moneyStore.read(), [key]: { costs: sampleCosts(now), start: { naqd: 1500000, click: 800000 } } });
    planStore.write({ ...planStore.read(), [key]: samplePosts(now) });
    teamStore.write({ ...teamStore.read(), [key]: sampleWorkers() });
    hallStore.write({ ...hallStore.read(), [key]: { tables: 12, list: sampleBookings(now) } });
    rideStore.write({ ...rideStore.read(), [key]: sampleRides(orders) });
    for (const [index, order] of orders.slice(0, 32).entries()) {
      const came = new Date(order.at!).getTime();
      if (order.status === "jarayonda") marks[order.id] = { start: came + 60_000, done: order.items.filter((item) => item.price > 0 && item.name !== "Yetkazib berish").length > 1 ? [0] : [] };
      if (order.status === "tayyor") marks[order.id] = { start: came + 60_000, ready: came + 9 * 60_000, packed: index % 2 === 0 };
      if (order.status === "yakunlangan") marks[order.id] = { start: came + 60_000, ready: came + (7 + (index % 5)) * 60_000 };
    }
  } else {
    guestStore.write(without(guestStore.read(), key));
    moneyStore.write(without(moneyStore.read(), key));
    planStore.write(without(planStore.read(), key));
    teamStore.write(without(teamStore.read(), key));
    hallStore.write(without(hallStore.read(), key));
    rideStore.write(without(rideStore.read(), key));
  }
  writeKitchen({ ...EMPTY, ...readKitchen(), marks });
  sampleStore.write(on ? { ...sampleStore.read(), [site]: true } : without(sampleStore.read(), site));
}

/** Puts the sample orders in front of every cabinet screen. Nothing done here reaches the site, the server or the saved state. */
export function SampleLayer({ children }: { children: React.ReactNode }) {
  const on = useSample();
  const { activeSiteId } = useApp();
  return on ? <Sample key={activeSiteId}>{children}</Sample> : <>{children}</>;
}

function Sample({ children }: { children: React.ReactNode }) {
  const { products } = useApp();
  const [now] = useState(() => Date.now());
  const [moved, setMoved] = useState<Record<string, OrderStatus>>({});
  const [promos, setPromos] = useState<Promo[]>(() => samplePromos(now));
  const made = useMemo(() => sampleOrders(products, now), [products, now]);
  const patch = useMemo<Partial<Store>>(() => ({
    orders: made.map((order) => (moved[order.id] ? { ...order, status: moved[order.id] } : order)),
    customers: [],
    promos,
    setOrderStatus: (id, status) => setMoved((old) => ({ ...old, [id]: status })),
    upsertPromo: (promo) => setPromos((old) => [promo, ...old.filter((one) => one.id !== promo.id)]),
    removePromo: (id) => setPromos((old) => old.filter((one) => one.id !== id)),
    togglePromo: (id) => setPromos((old) => old.map((one) => (one.id === id ? { ...one, active: !one.active } : one))),
    upsertNote: () => undefined,
    addOrder: () => undefined,
    setOrders: () => undefined,
  }), [made, moved, promos]);
  return <AppLayer patch={patch}>{children}</AppLayer>;
}
