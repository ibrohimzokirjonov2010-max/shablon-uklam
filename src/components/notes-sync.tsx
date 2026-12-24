"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/lib/data/store";
import { atirStore } from "@/lib/atir";
import { clinicStore } from "@/lib/clinic";
import { deviceStore, guestStore, moneyStore, planStore } from "@/lib/device";
import { digest } from "@/lib/owner-copy";
import { salonStore } from "@/lib/salon";
import { hallStore, rideStore, teamStore } from "@/lib/team";

/**
 * The panel's notebooks (customers, money, staff, clinic, salon, stock history) go to the server by themselves and come to the owner's
 * other devices. What two devices wrote at once is joined, so nothing typed in is lost.
 */
type Any = Record<string, unknown>;
type Box = { read: () => Record<string, unknown>; write: (next: Record<string, never>) => boolean };
const BOXES: Record<string, [string, Box]> = {
  mijozlar: ["saytstudio-mijozlar-v1", guestStore as unknown as Box],
  moliya: ["saytstudio-moliya-v1", moneyStore as unknown as Box],
  kontent: ["saytstudio-kontent-v1", planStore as unknown as Box],
  xodimlar: ["saytstudio-xodimlar-v1", teamStore as unknown as Box],
  stollar: ["saytstudio-stollar-v1", hallStore as unknown as Box],
  yetkazish: ["saytstudio-yetkazish-v1", rideStore as unknown as Box],
  salon: ["saytstudio-salon-v1", salonStore as unknown as Box],
  klinika: ["saytstudio-klinika-v1", clinicStore as unknown as Box],
  dokon: ["saytstudio-dokon-v1", deviceStore<Any>("saytstudio-dokon-v1", {}) as unknown as Box],
  atir: ["saytstudio-atir-v1", atirStore as unknown as Box],
};
type Mark = { at: string; sum: string };
const marks = deviceStore<Record<string, Record<string, Mark>>>("saytstudio-daftar-v1", {});

const isMap = (value: unknown): value is Any => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const nameOf = (value: unknown) => (isMap(value) ? value.id ?? value.phone : undefined);
/** Joins two versions; where both say something different about one thing, `first` wins. */
export function join(first: unknown, second: unknown): unknown {
  if (Array.isArray(first) && Array.isArray(second)) {
    if (![...first, ...second].every((one) => nameOf(one) !== undefined)) return first.length ? first : second;
    const rest = second.filter((one) => !first.some((other) => nameOf(other) === nameOf(one)));
    return [...first.map((one) => { const other = second.find((two) => nameOf(two) === nameOf(one)); return other ? join(one, other) : one; }), ...rest];
  }
  if (isMap(first) && isMap(second)) return Object.fromEntries([...new Set([...Object.keys(second), ...Object.keys(first)])].map((key) => [key, key in first ? (key in second ? join(first[key], second[key]) : first[key]) : second[key]]));
  return first ?? second;
}

export function NotesSync() {
  const { own, online, token, activeSiteId: site, customers, upsertNote } = useApp();
  const live = own && online && Boolean(token);
  const now = useRef({ token, site, customers, upsertNote });
  const running = useRef(false);
  const again = useRef(false);
  const run = useRef<() => void>(() => {});
  useEffect(() => { now.current = { token, site, customers, upsertNote }; });

  useEffect(() => {
    if (!live) return;
    const sync = async (): Promise<void> => {
      if (document.hidden || !now.current.token) return;
      if (running.current) { again.current = true; return; }
      running.current = true;
      const { token: key, site: id } = now.current;
      const same = () => now.current.token === key && now.current.site === id;
      const mine = (box: string) => (box === "eslatma" ? Object.fromEntries(now.current.customers.filter((one) => one.note).map((one) => [one.id, one.note])) : BOXES[box][1].read()[id]);
      const put = (box: string, value: unknown) => {
        if (box === "eslatma") { const old = mine(box) as Any; for (const [who, note] of Object.entries(value as Record<string, string>)) if (old[who] !== note) now.current.upsertNote(who, note); return true; }
        return BOXES[box][1].write({ ...BOXES[box][1].read(), [id]: value } as Record<string, never>);
      };
      const mark = (box: string, at: string, value: unknown) => marks.write({ ...marks.read(), [id]: { ...marks.read()[id], [box]: { at, sum: digest(value) } } });
      try {
        const get = async (brief: boolean) => {
          const response = await fetch(`/api/daftar${brief ? "?faqat=vaqt" : ""}`, { headers: { "x-sayt-token": key } }).catch(() => null);
          return response?.ok ? ((await response.json()) as { notes: { key: string; updated_at: string; data?: unknown }[] }).notes : null;
        };
        const times = await get(true);
        if (!times || !same()) return;
        const news = times.some((one) => marks.read()[id]?.[one.key]?.at !== one.updated_at);
        const full = news ? await get(false) : times;
        if (!full || !same()) return;
        for (const box of ["eslatma", ...Object.keys(BOXES)]) {
          const theirs = full.find((one) => one.key === box);
          const seen = marks.read()[id]?.[box];
          const here = mine(box);
          const empty = here === undefined || digest(here) === digest({}) || digest(here) === digest([]);
          const changed = !empty && digest(here) !== seen?.sum;
          let next = here;
          if (theirs && theirs.updated_at !== seen?.at) {
            // Bu qurilmada yangi yozuv bo'lmasa, serverdagisi olinadi; ikkalasi ham o'zgargan bo'lsa, birlashadi.
            next = empty || !changed ? theirs.data : seen ? join(here, theirs.data) : join(theirs.data, here);
            if (digest(next) !== digest(here) && !put(box, next)) continue;
            if (digest(next) === digest(theirs.data)) { mark(box, theirs.updated_at, next); continue; }
          } else if (!changed) continue;
          const response = await fetch("/api/daftar", { method: "PUT", headers: { "Content-Type": "application/json", "x-sayt-token": key }, body: JSON.stringify({ key: box, data: next, seen: theirs?.updated_at }) }).catch(() => null);
          if (!same()) return;
          if (response?.ok) mark(box, ((await response.json()) as { at: string }).at, next);
          else if (response?.status === 412) again.current = true;
          else if (!response || response.status === 403 || response.status === 429) return;
        }
      } finally {
        running.current = false;
        if (again.current) { again.current = false; window.setTimeout(() => void sync(), 1500); }
      }
    };
    run.current = () => void sync();
    let wait = 0;
    const soon = () => { window.clearTimeout(wait); wait = window.setTimeout(() => void sync(), 2500); };
    const show = () => void sync();
    const first = window.setTimeout(show, 900);
    const timer = window.setInterval(show, 30_000);
    const names = Object.values(BOXES).map(([name]) => name);
    for (const name of names) window.addEventListener(name, soon);
    document.addEventListener("visibilitychange", show);
    return () => { window.clearTimeout(wait); window.clearTimeout(first); window.clearInterval(timer); for (const name of names) window.removeEventListener(name, soon); document.removeEventListener("visibilitychange", show); };
  }, [live, token, site]);
  useEffect(() => {
    if (!live || !customers.length) return;
    const timer = window.setTimeout(() => run.current(), 2500);
    return () => window.clearTimeout(timer);
  }, [live, customers]);
  return null;
}
