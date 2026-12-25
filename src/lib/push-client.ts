"use client";

import { alertStore } from "@/lib/device";
import { inApp, isIos } from "@/lib/install";

/** Messages about new orders on this device, also when the panel is closed. */

export type PushState = "off" | "on" | "blocked" | "install" | "none";
export function pushState(): PushState {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return isIos() && !inApp() ? "install" : "none";
  if (Notification.permission === "denied") return "blocked";
  return Notification.permission === "granted" && alertStore.read().browser ? "on" : "off";
}
const SAY: Record<string, string> = {
  install: "iPhone'da xabar faqat o'rnatilgan ilovada keladi. Avval \"Ilova\" bo'limidan o'rnating",
  none: "Bu brauzer xabar ko'rsata olmaydi. Chrome yoki Safari'da oching",
  blocked: "Xabarga ruxsat yopilgan. Telefon yoki brauzer sozlamasidan Sayt Studio uchun yoqing",
  asked: "Ruxsat berilmadi. Yoqish uchun \"Ruxsat berish\"ni tanlang",
  net: "Yoqilmadi. Internetni tekshirib qayta bosing",
  draft: "Avval saytni internetga chiqaring, keyin xabar keladi",
};

const bytes = (key: string) => Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (one) => one.charCodeAt(0));
const worker = () => Promise.race([navigator.serviceWorker.ready, new Promise<never>((_, no) => setTimeout(() => no(new Error("sw")), 10_000))]);

async function join(token: string, hello: boolean) {
  const answer = await fetch("/api/xabar");
  if (!answer.ok) throw new Error("kalit");
  const { key } = (await answer.json()) as { key: string };
  const { pushManager } = await worker();
  let sub = await pushManager.getSubscription();
  const had = sub?.options.applicationServerKey;
  const want = bytes(key);
  if (sub && had && new Uint8Array(had).some((one, at) => one !== want[at])) { await sub.unsubscribe(); sub = null; }
  sub ??= await pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
  const done = await fetch("/api/xabar", { method: "POST", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ sub, hello }) });
  if (!done.ok) throw new Error(String(done.status));
}

const DAY = "ss-xabar-kun";
/** Call it straight from the press: browsers ask for permission only then. Returns what to tell the owner, or "" when it is on. */
export async function pushOn(token: string, online: boolean) {
  const state = pushState();
  if (state === "install" || state === "none" || state === "blocked") return SAY[state];
  if ((await Notification.requestPermission()) !== "granted") return SAY.asked;
  if (!online || !token) return SAY.draft;
  try { await join(token, true); } catch { return SAY.net; }
  alertStore.write({ ...alertStore.read(), browser: true });
  return "";
}
export async function pushOff(token: string) {
  alertStore.write({ ...alertStore.read(), browser: false });
  try { localStorage.removeItem(DAY); } catch { /* xotira yopiq */ }
  const sub = await navigator.serviceWorker?.getRegistration().then((one) => one?.pushManager?.getSubscription()).catch(() => null);
  if (!sub) return;
  if (token) await fetch("/api/xabar", { method: "DELETE", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ endpoint: sub.endpoint }) }).catch(() => null);
  await sub.unsubscribe().catch(() => null);
}
/** Once a day and for each of the owner's sites: the browser may have changed the address. */
export async function pushKeep(token: string) {
  if (pushState() !== "on") return;
  const mark = `${token.slice(0, 8)}:${new Date().toISOString().slice(0, 10)}`;
  try {
    const seen = (localStorage.getItem(DAY) ?? "").split(",");
    if (seen.includes(mark)) return;
    await join(token, false);
    localStorage.setItem(DAY, [mark, ...seen].slice(0, 12).join(","));
  } catch { /* keyingi ochilishda yana urinadi */ }
}
