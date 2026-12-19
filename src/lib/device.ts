"use client";

import { useSyncExternalStore } from "react";
import type { PaymentMethod } from "@/lib/data/types";

/** A small note kept on this device (localStorage), shared by all open screens. */
export function deviceStore<T extends object>(key: string, empty: T) {
  let cache: [string | null, T] = [null, empty];
  const read = (): T => {
    const raw = window.localStorage.getItem(key);
    if (raw === cache[0]) return cache[1];
    let value = empty;
    try { value = raw ? { ...empty, ...(JSON.parse(raw) as Partial<T>) } : empty; } catch { value = empty; }
    cache = [raw, value];
    return value;
  };
  /** False when the browser has no room left. */
  const write = (next: T) => {
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch { return false; }
    window.dispatchEvent(new Event(key));
    return true;
  };
  const subscribe = (callback: () => void) => {
    window.addEventListener(key, callback);
    window.addEventListener("storage", callback);
    return () => { window.removeEventListener(key, callback); window.removeEventListener("storage", callback); };
  };
  return { read, write, use: () => useSyncExternalStore(subscribe, read, () => empty) };
}

/** Customers the owner typed in, by site. */
export type Guest = { name: string; phone: string; birthday: string; sex: "" | "erkak" | "ayol"; address: string; note: string; level: "oddiy" | "vip" | "xususiy"; bonus: number; discount: number; news: boolean; added: string };
export const guestStore = deviceStore<Record<string, Guest[]>>("saytstudio-mijozlar-v1", {});

/** Sites whose menu changed after the last publish. */
export const changedStore = deviceStore<Record<string, boolean>>("saytstudio-menyu-ozgardi-v1", {});

/** Saves a table that Excel opens as is. */
export function downloadTable(name: string, rows: (string | number)[][]) {
  const cell = (value: string | number) => {
    // A leading = + - @ would run as a formula in Excel.
    const text = typeof value === "string" && /^[=+\-@]/.test(value) && !/^\+998[\d ]+$/.test(value) ? `'${value}` : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  };
  const url = URL.createObjectURL(new Blob([`\uFEFF${rows.map((row) => row.map(cell).join(";")).join("\r\n")}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Money the owner writes down: spendings and what each till held at the start. */
export const COSTS = [["xomashyo", "Mahsulotlar (xom ashyo)", "#ef2b2b"], ["ishhaqi", "Ish haqi", "#ff8a1f"], ["ijara", "Ijara va kommunal", "#f6c417"], ["reklama", "Marketing va reklama", "#3d8bf7"], ["yetkazish", "Yetkazib berish", "#a35cf6"], ["boshqa", "Boshqa xarajatlar", "#b9bdcc"]] as const;
export type CostKind = (typeof COSTS)[number][0];
export type Cost = { id: string; date: string; kind: CostKind; sum: number; note: string; from: PaymentMethod };
export type Money = { costs: Cost[]; start: Partial<Record<PaymentMethod, number>> };
export const moneyStore = deviceStore<Record<string, Money>>("saytstudio-moliya-v1", {});

/** Posts the owner plans for social networks. */
export type Post = { id: string; date: string; title: string; kind: "Reels" | "Post" | "Story"; place: "Instagram" | "Telegram"; done: boolean };
export const planStore = deviceStore<Record<string, Post[]>>("saytstudio-kontent-v1", {});

/** How this device tells about a new order. */
export const alertStore = deviceStore<{ sound: boolean; browser: boolean }>("saytstudio-xabar-v1", { sound: true, browser: false });

/** Two short notes, made by the browser itself. */
export function ring() {
  try {
    const audio = new AudioContext();
    [880, 1175].forEach((pitch, index) => {
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      const at = audio.currentTime + index * 0.18;
      tone.frequency.value = pitch;
      gain.gain.setValueAtTime(0.25, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.35);
      tone.connect(gain).connect(audio.destination);
      tone.start(at);
      tone.stop(at + 0.36);
    });
    window.setTimeout(() => void audio.close(), 1200);
  } catch { /* ovoz yoqilmagan qurilma */ }
}
