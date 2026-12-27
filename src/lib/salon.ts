"use client";

import { useMemo, useState } from "react";
import { clock, doctorOf, mins, WHEN } from "@/lib/booking";
import { useApp } from "@/lib/data/store";
import { deviceStore, guestStore, type Guest } from "@/lib/device";
import { useOrderStatus } from "@/lib/online";
import { SAMPLE } from "@/lib/sample";
import { useSample, useShopId } from "@/lib/sample-mode";
import { sampleStore } from "@/lib/team";
import type { Order, Product } from "@/lib/data/types";

/** The beauty salon: visits, masters and rooms. The owner writes them here; bookings from the site arrive as orders. */
export type VisitState = "kutilmoqda" | "keldi" | "kelmadi" | "bekor";
export type Channel = "telegram" | "sms" | "whatsapp";
export const SOURCES = ["Telefon", "Instagram", "Telegram", "Sayt", "Tanish orqali"] as const;
export type Source = (typeof SOURCES)[number];
export type Visit = {
  id: string; date: string; time: string; minutes: number; master: string;
  parts: { name: string; price: number }[]; price: number;
  name: string; phone: string; note: string; state: VisitState; source: Source; remind: Channel[]; reminded?: boolean; made: string;
  /** Came from the site and nobody has looked at it yet. */
  fresh?: boolean; number?: string;
};
export type Master = { id: string; name: string; job: string; phone: string; from: string; to: string; lunch: string; on: boolean };
/** What the owner adds to a booking that came from the site. */
type Slot = { date?: string; time?: string; minutes?: number; master?: string; price?: number; note?: string; missed?: boolean; remind?: Channel[]; reminded?: boolean };
export type Salon = { visits: Visit[]; slots: Record<string, Slot>; masters: Master[]; rooms: string[]; auto: { remind: boolean; birthday: boolean; back: boolean }; loyal: { every: number; percent: number } };
export const EMPTY: Salon = { visits: [], slots: {}, masters: [], rooms: [], auto: { remind: true, birthday: true, back: false }, loyal: { every: 0, percent: 10 } };
export const salonStore = deviceStore<Record<string, Salon>>("saytstudio-salon-v1", {});

export { clock, mins };

export const JOBS = ["Soch ustasi", "Sartarosh", "Manikyur ustasi", "Kosmetolog", "Kiprik ustasi", "Vizajist", "Massajchi", "Administrator"];
export const DAY = 86_400_000;
const two = (value: number) => String(value).padStart(2, "0");
export const isoOf = (date: Date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
export const dateOf = (iso: string) => new Date(`${iso}T00:00:00`);
export const shift = (iso: string, days: number) => { const date = dateOf(iso); date.setDate(date.getDate() + days); return isoOf(date); };
export const until = (visit: Pick<Visit, "time" | "minutes">) => clock(mins(visit.time) + visit.minutes);
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
export const WEEK = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
export const shortDate = (iso: string) => `${dateOf(iso).getDate()}-${MONTHS[dateOf(iso).getMonth()]}`;
export const fullDate = (iso: string) => `${shortDate(iso)}, ${iso.slice(0, 4)} (${WEEK[dateOf(iso).getDay()]})`;
export const dayName = (iso: string, today: string) => (iso === today ? "Bugun" : iso === shift(today, 1) ? "Ertaga" : iso === shift(today, -1) ? "Kecha" : shortDate(iso));
export const longTime = (minutes: number) => [Math.floor(minutes / 60) ? `${Math.floor(minutes / 60)} soat` : "", minutes % 60 ? `${minutes % 60} daqiqa` : ""].filter(Boolean).join(" ") || "0 daqiqa";
export const minutesOf = (product: Pick<Product, "minutes"> | undefined) => product?.minutes || 60;
export const priceNow = (product: Product) => product.salePrice || product.price;
export const nameOf = (visit: Visit) => visit.parts.map((part) => part.name).join(", ") || "Xizmat tanlanmagan";
export const money = (list: Visit[]) => list.reduce((sum, visit) => sum + (visit.state === "keldi" ? visit.price : 0), 0);

function fromOrder(order: Order, slot: Slot = {}, products: Product[], doctors?: { id: string; name: string }[]): Visit {
  const found = WHEN.exec(order.note ?? "");
  const items = order.items.filter((item) => item.price > 0 || !/^Qayta qo'ng'iroq/.test(item.name));
  return {
    id: order.id, number: order.number, name: order.customer, phone: order.phone,
    date: slot.date ?? (found ? `${found[3]}-${found[2]}-${found[1]}` : ""), time: slot.time ?? found?.[4] ?? "",
    minutes: slot.minutes ?? (items.reduce((sum, item) => sum + minutesOf(products.find((one) => one.name === item.name)), 0) || 60),
    master: slot.master ?? doctorOf(order.note ?? "", doctors)?.id ?? "", parts: (items.length ? items : order.items).map((item) => ({ name: item.name.replace(/ so'rovi$/, ""), price: item.price * item.qty })), price: slot.price ?? order.total,
    note: slot.note ?? (order.note ?? "").replace(WHEN, ""), source: "Sayt", remind: slot.remind ?? ["telegram"], reminded: slot.reminded, made: order.at ?? "",
    state: order.status === "bekor" ? (slot.missed ? "kelmadi" : "bekor") : order.status === "yolda" || order.status === "yakunlangan" ? "keldi" : "kutilmoqda",
    fresh: order.status === "yangi",
  };
}

/** Everything the salon screens need, from the site, the device and the made-up month. */
export function useSalonData() {
  const { orders, products, newId, style } = useApp();
  const doctors = style.people?.doctors;
  const shop = useShopId();
  const sample = useSample();
  const kept = salonStore.use()[shop];
  const salon = useMemo(() => ({ ...EMPTY, ...kept }), [kept]);
  const setStatus = useOrderStatus();
  const [now] = useState(() => Date.now());
  const today = isoOf(new Date(now));
  const visits = useMemo(() => {
    const online = sample ? [] : orders.map((order) => fromOrder(order, salon.slots[order.id], products, doctors));
    return [...online, ...salon.visits].sort((a, b) => (b.date || "9").localeCompare(a.date || "9") || b.time.localeCompare(a.time));
  }, [orders, products, salon, sample, doctors]);
  const write = (patch: Partial<Salon>) => salonStore.write({ ...salonStore.read(), [shop]: { ...EMPTY, ...salonStore.read()[shop], ...patch } });
  const read = () => ({ ...EMPTY, ...salonStore.read()[shop] });

  /** Adds a visit or changes one; a booking from the site keeps its order. */
  const save = (visit: Visit) => {
    if (orders.some((order) => order.id === visit.id) && !sample) {
      const { date, time, minutes, master, price, note, remind, reminded } = visit;
      const ok = write({ slots: { ...read().slots, [visit.id]: { ...read().slots[visit.id], date, time, minutes, master, price, note, remind, reminded } } });
      if (visit.fresh) void setStatus(visit.id, "jarayonda");
      return ok;
    }
    return write({ visits: [visit, ...read().visits.filter((one) => one.id !== visit.id)] });
  };
  const move = (visit: Visit, state: VisitState) => {
    if (orders.some((order) => order.id === visit.id) && !sample) {
      write({ slots: { ...read().slots, [visit.id]: { ...read().slots[visit.id], missed: state === "kelmadi" } } });
      void setStatus(visit.id, state === "keldi" ? "yakunlangan" : state === "kutilmoqda" ? "jarayonda" : "bekor");
      return;
    }
    write({ visits: read().visits.map((one) => (one.id === visit.id ? { ...one, state } : one)) });
  };
  const remove = (id: string) => write({ visits: read().visits.filter((one) => one.id !== id) });
  /** The visit that already takes this time of the master. */
  const busy = (visit: Pick<Visit, "id" | "master" | "date" | "time" | "minutes">) => {
    if (!visit.master || !visit.date || !visit.time) return undefined;
    const from = mins(visit.time);
    return visits.find((one) => one.id !== visit.id && one.master === visit.master && one.date === visit.date && one.time && (one.state === "kutilmoqda" || one.state === "keldi") && mins(one.time) < from + visit.minutes && from < mins(one.time) + one.minutes);
  };
  const services = products.filter((product) => product.kind !== "mahsulot");
  const goods = products.filter((product) => product.kind === "mahsulot");
  return { salon, visits, now, today, sample, services, goods, products, masters: salon.masters, write, save, move, remove, busy, newId };
}

export type Level = "VIP" | "Doimiy" | "Yangi" | "Faolsiz" | "Oddiy";
export type Client = Guest & { list: Visit[]; came: Visit[]; spent: number; next?: Visit; last?: Visit; segment: Level };
const PLAIN: Guest = { name: "", phone: "", birthday: "", sex: "", address: "", note: "", level: "oddiy", bonus: 0, discount: 0, news: false, added: "" };

/** Everyone who has booked, joined by phone with those the owner typed in. */
export function useClients(visits: Visit[], today: string) {
  const shop = useShopId();
  const typed = guestStore.use()[shop];
  const rows = useMemo(() => {
    const map = new Map<string, Guest>();
    for (const visit of visits) if (visit.phone && !map.has(visit.phone)) map.set(visit.phone, { ...PLAIN, name: visit.name, phone: visit.phone, added: visit.made });
    for (const guest of typed ?? []) map.set(guest.phone, { ...PLAIN, ...guest });
    const by = new Map<string, Visit[]>();
    for (const visit of visits) by.set(visit.phone, [...(by.get(visit.phone) ?? []), visit]);
    const month = shift(today, -30);
    const quiet = shift(today, -60);
    return [...map.values()].map((guest): Client => {
      const list = by.get(guest.phone) ?? [];
      const came = list.filter((visit) => visit.state === "keldi");
      const next = list.filter((visit) => visit.state === "kutilmoqda" && visit.date >= today).at(-1);
      const first = list.filter((visit) => visit.date).at(-1)?.date ?? guest.added.slice(0, 10);
      const latest = list.find((visit) => visit.date)?.date ?? "";
      const segment: Level = guest.level === "vip" ? "VIP" : latest && latest < quiet ? "Faolsiz" : came.length > 1 ? "Doimiy" : first >= month ? "Yangi" : "Oddiy";
      return { ...guest, list, came, spent: money(came), next, last: came[0], segment };
    });
  }, [typed, visits, today]);
  const save = (guest: Guest, old?: string) => guestStore.write({ ...guestStore.read(), [shop]: [{ ...PLAIN, ...guest }, ...(guestStore.read()[shop] ?? []).filter((one) => one.phone !== guest.phone && one.phone !== old)] });
  const remove = (phone: string) => guestStore.write({ ...guestStore.read(), [shop]: (guestStore.read()[shop] ?? []).filter((one) => one.phone !== phone) });
  return { rows, save, remove };
}

/** A ready message opens in the chosen app; the owner presses "send" there. */
export function messageLink(channel: Channel, phone: string, text: string) {
  const number = phone.replace(/\D/g, "");
  if (channel === "sms") return `sms:+${number}?body=${encodeURIComponent(text)}`;
  if (channel === "whatsapp") return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  return `https://t.me/+${number}?text=${encodeURIComponent(text)}`;
}

// ---- Namuna ----
const FIRST = ["Madina", "Dildora", "Aziza", "Marjona", "Gulnoza", "Nilufar", "Kamila", "Munisa", "Sarvinoz", "Mohira", "Nodira", "Lola", "Shahnoza", "Dilafruz", "Maftuna", "Zarina"];
const MEN = ["Jamshid", "Otabek", "Sherzod", "Aziz", "Bobur", "Ulug'bek", "Doston", "Jasur", "Farrux", "Shohruh", "Nodir", "Sanjar", "Diyor", "Akmal", "Temur", "Rustam"];
const LAST = ["Karimova", "Aliyeva", "Tursunova", "Akramova", "Abduvaliyeva", "Xolova", "Ergasheva", "Qodirova", "Hayitova", "Raximova", "Ismoilova", "Yusupova"];
const person = (index: number) => `${FIRST[index % 16]} ${LAST[(index * 5 + Math.floor(index / 16)) % 12]}`;
const number = (index: number) => `+998 90 000 ${two(Math.floor((index + 1) / 100))} ${two((index + 1) % 100)}`;

/** Made-up month of a busy salon. Always labelled on the screen, never sent anywhere. */
export function setSalonSample(site: string, on: boolean, products: Product[], barber = false) {
  const key = `${SAMPLE}-${site}`;
  const drop = <T,>(all: Record<string, T>, name: string) => Object.fromEntries(Object.entries(all).filter(([one]) => one !== name)) as Record<string, T>;
  if (!on) {
    salonStore.write(drop(salonStore.read(), key));
    guestStore.write(drop(guestStore.read(), key));
    sampleStore.write(drop(sampleStore.read(), site));
    return;
  }
  const menu = products.filter((product) => product.active && product.kind !== "mahsulot" && product.price);
  const now = new Date();
  const today = isoOf(now);
  const at = now.getHours() * 60 + now.getMinutes();
  let seed = 20261;
  const roll = (limit: number) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * limit); };
  const men = (index: number) => `${MEN[index % 16]} ${LAST[(index * 5 + Math.floor(index / 16)) % 12].slice(0, -1)}`, called = barber ? men : person;
  const masters: Master[] = (barber ? [["Sardor", "Sartarosh"], ["Bekzod", "Sartarosh"], ["Islom", "Soqol ustasi"]] : [["Sevara", "Soch ustasi"], ["Dilnoza", "Manikyur ustasi"], ["Malika", "Kosmetolog"], ["Aziza", "Kiprik ustasi"]]).map(([name, job], index) => ({ id: `${SAMPLE}-m${index}`, name, job, phone: number(900 + index), from: "09:00", to: "19:00", lunch: index ? "" : "13:00", on: true }));
  const visits: Visit[] = [];
  if (menu.length) for (let day = -59; day <= 6; day += 1) {
    const date = shift(today, day);
    const known = Math.min(192, 120 + day + 10);
    for (const [index, master] of masters.entries()) {
      let time = 540 + [0, 60, 30, 90][index] + roll(2) * 30;
      for (let turn = 0; turn < (day > 0 ? 2 : 4) && time < 1080; turn += 1) {
        if (master.lunch && time < 840 && time + 60 > 780) time = 840;
        const product = menu[(index + (roll(3) ? 0 : roll(menu.length))) % menu.length];
        const minutes = Math.min(120, minutesOf(product));
        if (day > -30 || roll(4)) {
          const who = roll(3) ? roll(70) : Math.max(0, known - roll(12));
          const past = day < 0 || (day === 0 && time + minutes <= at);
          visits.push({ id: `${SAMPLE}-v${visits.length}`, date, time: clock(time), minutes, master: master.id, parts: [{ name: product.name, price: priceNow(product) }], price: priceNow(product), name: called(who), phone: number(who), note: "", state: past ? (roll(9) ? "keldi" : "kelmadi") : "kutilmoqda", source: SOURCES[[0, 1, 1, 1, 2, 2, 3, 3, 4][roll(9)]], remind: ["telegram"], made: new Date(now.getTime() + (Math.min(day, 1) - 1 - roll(3)) * DAY - roll(600) * 60_000).toISOString() });
        }
        time += minutes + 30 + roll(3) * 30;
      }
    }
  }
  salonStore.write({ ...salonStore.read(), [key]: { ...EMPTY, visits, masters, rooms: ["Asosiy zal"], loyal: { every: 5, percent: 10 } } });
  const soon = (days: number) => `1998${shift(today, days).slice(4)}`;
  guestStore.write({ ...guestStore.read(), [key]: Array.from({ length: 14 }, (_, index) => ({ ...PLAIN, name: called(index), phone: number(index), sex: barber ? ("erkak" as const) : ("ayol" as const), level: "vip" as const, birthday: index < 2 ? soon(index + 1) : "", note: index ? "" : "Sochlari och rangda. Allergiyasi yo'q.", added: new Date(now.getTime() - 50 * DAY).toISOString() })) });
  sampleStore.write({ ...sampleStore.read(), [site]: true });
}
