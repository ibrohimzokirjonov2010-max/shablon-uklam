"use client";

import { useSyncExternalStore } from "react";

/** Whether owners can already pay Sayt Studio by card. Asked once; false until known. */
let on = false;
let asked = false;
const subs = new Set<() => void>();
function subscribe(callback: () => void) {
  subs.add(callback);
  if (!asked) {
    asked = true;
    void fetch("/api/tolov").then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer: { on?: boolean } | null) => { on = Boolean(answer?.on); subs.forEach((one) => one()); });
  }
  return () => { subs.delete(callback); };
}
export const usePayOn = () => useSyncExternalStore(subscribe, () => on, () => false);

export const PAY_LATER = "Boshlash bepul. To'lovni saytingiz tayyor bo'lgach, internetga chiqarishdan oldin HUMO yoki UZCARD karta bilan qilasiz.";

/** While paying by card is off: the price holds, the money is agreed with the team. */
export const PAY_BY_TEAM = "Yasab ko'rish bepul. Saytni internetga chiqarishdan oldin to'laysiz. Karta orqali to'lov hali yoqilmagan, hozircha jamoamiz bilan kelishasiz.";

/** The label above the "Tarif" link of the panels. */
export const usePlanLabel = (): [string, string] => (usePayOn() ? ["Tarif", "To'lash va muddat"] : ["Tarif", "Narxlarni ko'rish"]);
