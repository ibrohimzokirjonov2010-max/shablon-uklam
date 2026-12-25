"use client";

import { useMemo } from "react";
import { useApp } from "@/lib/data/store";
import { isTrial, type Order, type OrderStatus, type Product, type Variant } from "@/lib/data/types";
import { dishesOf } from "@/lib/checkout";
import { deviceStore, guestStore, type Guest } from "@/lib/device";
import { cleanPhone, showPhone } from "@/lib/phone";
import { useOrderStatus } from "@/lib/online";
import { useSample, useShopId } from "@/lib/sample-mode";
import { useTouch } from "@/components/food-kit";

/**
 * What the shop panel keeps besides the site itself: every change of the stock, which orders were taken out of it,
 * which are paid, and when each order moved on. Kept on this device, one record per site.
 */

export type Move = { id: string; at: string; name: string; image: string; variant: string; qty: number; why: string };
type Kept = { moves: Move[]; taken: Record<string, [string, number, number][]>; paid: Record<string, string>; steps: Record<string, { status: OrderStatus; at: string }[]>; notes: Record<string, string> };
const EMPTY: Kept = { moves: [], taken: {}, paid: {}, steps: {}, notes: {} };
const store = deviceStore<Record<string, Kept>>("saytstudio-dokon-v1", {});

export const LOW = 5;
export const variantName = (one: Pick<Variant, "size" | "color">) => [one.size, one.color].filter(Boolean).join(" / ");
export const lowOf = (product: Product) => product.minStock ?? LOW;
export type Level = "bor" | "kam" | "yoq";
export const levelOf = (count: number, low: number): Level => (count <= 0 ? "yoq" : count <= low ? "kam" : "bor");
const uid = () => `m-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** True for the shops without a panel of their own: clothes, shoes, watches and the rest. */
export function useShopPanel() {
  const { own, sites, activeSiteId } = useApp();
  const niche = sites.find((site) => site.id === activeSiteId)?.niche;
  return own && (niche === "kiyim" || niche === "boshqa");
}

/** The variant an order line speaks of, by its "O'lcham: L, Rang: Qora". */
function lineVariant(product: Product, meta: string) {
  if (!product.variants?.length) return -1;
  const size = /O'lcham: ([^,]+)/.exec(meta)?.[1] ?? "";
  const color = /Rang: ([^,]+)/.exec(meta)?.[1] ?? "";
  const fits = product.variants.map((one, index) => ({ one, index })).filter(({ one }) => (!size || one.size === size) && (!color || one.color === color));
  return (fits.find(({ one }) => one.stock > 0) ?? fits[0])?.index ?? -1;
}

/** The product with its count changed by `qty`; never below zero. */
function counted(product: Product, index: number, qty: number): Product {
  const variants = product.variants?.map((one, at) => (at === index ? { ...one, stock: Math.max(0, one.stock + qty) } : one));
  const stock = variants?.length && index >= 0 ? variants.reduce((sum, one) => sum + one.stock, 0) : Math.max(0, product.stock + qty);
  const gone = product.autoOut && stock <= 0;
  return { ...product, ...(variants ? { variants } : {}), stock, active: gone ? false : product.active };
}

export type Client = { id: string; name: string; phone: string; list: Order[]; count: number; sum: number; first: string; last: string; vip: boolean; note: string; address: string; birthday: string; typed: boolean };

export function useShopData() {
  const app = useApp();
  const shop = useShopId();
  const sample = useSample();
  const all = store.use();
  const kept = useMemo<Kept>(() => ({ ...EMPTY, ...all[shop] }), [all, shop]);
  const guests = guestStore.use()[shop];
  const send = useOrderStatus();
  const touch = useTouch();
  const write = (change: (now: Kept) => Kept) => { const read = store.read(); return store.write({ ...read, [shop]: change({ ...EMPTY, ...read[shop] }) }); };
  const log = (moves: Omit<Move, "id" | "at">[]) => write((now) => ({ ...now, moves: [...moves.map((move) => ({ ...move, id: uid(), at: new Date().toISOString() })), ...now.moves].slice(0, 400) }));

  const clients = useMemo<Client[]>(() => {
    const map = new Map<string, Client>();
    for (const guest of guests ?? []) map.set(cleanPhone(guest.phone) || guest.phone, { id: cleanPhone(guest.phone) || guest.phone, name: guest.name, phone: showPhone(cleanPhone(guest.phone)) || guest.phone, list: [], count: 0, sum: 0, first: guest.added, last: "", vip: guest.level === "vip", note: guest.note, address: guest.address, birthday: guest.birthday, typed: true });
    for (const order of app.orders) {
      const id = cleanPhone(order.phone) || order.phone;
      const old = map.get(id) ?? { id, name: order.customer, phone: order.phone, list: [], count: 0, sum: 0, first: "", last: "", vip: false, note: "", address: "", birthday: "", typed: false };
      const real = order.status !== "bekor";
      const at = order.at ?? "";
      map.set(id, { ...old, list: [...old.list, order], count: old.count + (real ? 1 : 0), sum: old.sum + (real ? order.total : 0), first: !old.first || (at && at < old.first) ? at : old.first, last: at > old.last ? at : old.last, address: old.address || order.address });
    }
    return [...map.values()].sort((a, b) => (b.last || b.first).localeCompare(a.last || a.first));
  }, [app.orders, guests]);

  /** Adds or takes away pieces by hand. */
  const setStock = (product: Product, index: number, qty: number, why: string) => {
    const next = counted(product, index, qty);
    const done = index >= 0 && product.variants ? next.variants![index].stock - product.variants[index].stock : next.stock - product.stock;
    if (!done) return 0;
    app.upsertProduct(next);
    if (next.active !== product.active) touch();
    log([{ name: product.name, image: product.image, variant: index >= 0 && product.variants ? variantName(product.variants[index]) : "", qty: done, why }]);
    return done;
  };

  /** Moves the order on; its goods leave the stock once it is confirmed and come back when it is cancelled. */
  const move = async (order: Order, status: OrderStatus) => {
    if (order.status === status) return;
    const read = store.read()[shop] ?? EMPTY;
    const taken = read.taken?.[order.id];
    const sold = status !== "yangi" && status !== "bekor";
    // Another device may have confirmed this order: its goods have left the stock already.
    const before = Boolean(taken) || (order.status !== "yangi" && order.status !== "bekor");
    if (!sample && !isTrial(order) && !order.taken) {
      const moves: Omit<Move, "id" | "at">[] = [];
      const lines: [string, number, number][] = [];
      const fresh = new Map(app.products.map((product) => [product.id, product]));
      if (sold && !before) {
        for (const item of dishesOf(order)) {
          const product = [...fresh.values()].find((one) => one.name === item.name);
          if (!product) continue;
          const index = lineVariant(product, item.meta);
          const next = counted(product, index, -item.qty);
          const gone = index >= 0 ? product.variants![index].stock - next.variants![index].stock : product.stock - next.stock;
          fresh.set(product.id, next);
          if (!gone) continue;
          lines.push([product.id, index, gone]);
          moves.push({ name: product.name, image: product.image, variant: index >= 0 ? variantName(product.variants![index]) : "", qty: -gone, why: `Buyurtma №${order.number}` });
        }
        write((now) => ({ ...now, taken: { ...now.taken, [order.id]: lines } }));
      } else if (!sold && before) {
        const back: [string, number, number][] = taken ?? dishesOf(order).flatMap((item) => {
          const product = app.products.find((one) => one.name === item.name);
          return product ? [[product.id, lineVariant(product, item.meta), item.qty] as [string, number, number]] : [];
        });
        for (const [id, index, qty] of back) {
          const product = fresh.get(id);
          if (!product) continue;
          fresh.set(id, counted(product, index < (product.variants?.length ?? 0) ? index : -1, qty));
          moves.push({ name: product.name, image: product.image, variant: product.variants?.[index] ? variantName(product.variants[index]) : "", qty, why: `№${order.number} bekor qilindi` });
        }
        write((now) => { const rest = { ...now.taken }; delete rest[order.id]; return { ...now, taken: rest }; });
      }
      for (const product of app.products) {
        const next = fresh.get(product.id)!;
        if (next === product) continue;
        app.upsertProduct(next);
        if (next.active !== product.active) touch();
      }
      if (moves.length) log(moves);
    }
    write((now) => ({ ...now, steps: { ...now.steps, [order.id]: [...(now.steps[order.id] ?? []).filter((step) => step.status !== status), { status, at: new Date().toISOString() }] } }));
    await send(order.id, status);
  };

  const saveGuest = (guest: Partial<Guest> & { phone: string }) => {
    const id = cleanPhone(guest.phone) || guest.phone;
    const read = guestStore.read();
    const list = read[shop] ?? [];
    const old = list.find((one) => (cleanPhone(one.phone) || one.phone) === id);
    const blank: Guest = { name: "", phone: showPhone(id), birthday: "", sex: "", address: "", note: "", level: "oddiy", bonus: 0, discount: 0, news: false, added: new Date().toISOString() };
    guestStore.write({ ...read, [shop]: [{ ...blank, ...old, ...guest, phone: showPhone(id) }, ...list.filter((one) => one !== old)] });
  };
  const dropGuest = (id: string) => { const read = guestStore.read(); guestStore.write({ ...read, [shop]: (read[shop] ?? []).filter((one) => (cleanPhone(one.phone) || one.phone) !== id) }); };

  /** Sales the server took out of the stock by itself stand in the history among the owner's own changes. */
  const moves = useMemo<Move[]>(() => {
    const sold = app.orders.flatMap((order) => (order.taken ?? []).flatMap((one, index): Move[] => {
      const product = app.products.find((item) => item.id === one.id);
      const line = { name: product?.name ?? "O'chirilgan mahsulot", image: product?.image ?? "", variant: variantName(one) };
      const back = kept.steps[order.id]?.find((step) => step.status === "bekor")?.at ?? order.at ?? "";
      return [
        { ...line, id: `${order.id}-${index}`, at: order.at ?? "", qty: -one.qty, why: `Buyurtma №${order.number}` },
        ...(order.status === "bekor" ? [{ ...line, id: `${order.id}-${index}-q`, at: back, qty: one.qty, why: `№${order.number} bekor qilindi` }] : []),
      ];
    }));
    return [...kept.moves, ...sold].sort((a, b) => b.at.localeCompare(a.at));
  }, [app.orders, app.products, kept]);

  return {
    ...app, sample, shop, kept, clients, moves, touch, setStock, move, saveGuest, dropGuest,
    setPaid: (id: string, on: boolean) => write((now) => { const paid = { ...now.paid }; if (on) paid[id] = new Date().toISOString(); else delete paid[id]; return { ...now, paid }; }),
    setNote: (id: string, note: string) => write((now) => ({ ...now, notes: { ...now.notes, [id]: note } })),
    logNew: (product: Product) => { if (product.stock > 0) log([{ name: product.name, image: product.image, variant: "", qty: product.stock, why: "Yangi mahsulot" }]); },
  };
}
export type ShopData = ReturnType<typeof useShopData>;

/* ------------------------------------------------------------ days and sums */

export const DAY = 86_400_000;
const two = (value: number) => String(value).padStart(2, "0");
export const dayKey = (date: Date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
export const dayLabel = (date: Date) => `${date.getDate()}-${MONTHS[date.getMonth()]}`;
export function whenText(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const time = `${two(date.getHours())}:${two(date.getMinutes())}`;
  if (dayKey(date) === dayKey(new Date())) return `Bugun, ${time}`;
  if (dayKey(date) === dayKey(new Date(Date.now() - DAY))) return `Kecha, ${time}`;
  return `${two(date.getDate())}.${two(date.getMonth() + 1)}.${date.getFullYear()}, ${time}`;
}
export const sold = (orders: Order[]) => orders.filter((order) => order.status !== "bekor" && !isTrial(order));
export const sumOf = (orders: Order[]) => orders.reduce((sum, order) => sum + order.total, 0);
export const growOf = (now: number, before: number) => (before ? ((now - before) / before) * 100 : null);

/** The orders of the last `days` calendar days, and of the same time before them. */
export function periodOf(orders: Order[], days: number, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1).getTime();
  const before = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days * 2 + 1).getTime();
  const live = sold(orders).filter((order) => order.at);
  const at = (order: Order) => Date.parse(order.at!);
  return { start, now: live.filter((order) => at(order) >= start), before: live.filter((order) => at(order) >= before && at(order) < start) };
}
export type Point = { label: string; sum: number; count: number; people: number };
export function pointsOf(orders: Order[], days: number, now = new Date()): Point[] {
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days + 1 + index);
    const list = orders.filter((order) => order.at && dayKey(new Date(order.at)) === dayKey(date));
    return { label: dayLabel(date), sum: sumOf(list), count: list.length, people: new Set(list.map((order) => cleanPhone(order.phone) || order.phone)).size };
  });
}
/** Best sellers and what each category brought. */
export function salesOf(orders: Order[], products: Product[]) {
  const goods = new Map<string, { name: string; image: string; category: string; qty: number; sum: number }>();
  for (const order of orders) for (const item of dishesOf(order)) {
    if (!item.price) continue;
    const product = products.find((one) => one.name === item.name);
    const old = goods.get(item.name) ?? { name: item.name, image: product?.image || item.image, category: product?.category || "Boshqa", qty: 0, sum: 0 };
    goods.set(item.name, { ...old, qty: old.qty + item.qty, sum: old.sum + item.price * item.qty });
  }
  const best = [...goods.values()].sort((a, b) => b.qty - a.qty || b.sum - a.sum);
  const cats = new Map<string, number>();
  for (const one of best) cats.set(one.category, (cats.get(one.category) ?? 0) + one.sum);
  return { best, cats: [...cats].sort((a, b) => b[1] - a[1]) };
}
