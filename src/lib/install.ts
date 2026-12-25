"use client";

import { useSyncExternalStore } from "react";

/** Installing Sayt Studio as an app. Chrome and Edge give a ready question; on iPhone the owner adds it from the share menu. */

type Ask = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
declare global { interface Window { ssInstall?: Ask | null } }
export type InstallState = "wait" | "app" | "ready" | "ios" | "hand";

const subscribe = (fn: () => void) => {
  const mode = window.matchMedia("(display-mode: standalone)");
  const done = () => { window.ssInstall = null; fn(); };
  window.addEventListener("ss-install", fn); window.addEventListener("appinstalled", done); mode.addEventListener("change", fn);
  return () => { window.removeEventListener("ss-install", fn); window.removeEventListener("appinstalled", done); mode.removeEventListener("change", fn); };
};
export const inApp = () => window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const read = (): InstallState => {
  if (inApp()) return "app";
  if (window.ssInstall) return "ready";
  return isIos() ? "ios" : "hand";
};
export const useInstall = () => useSyncExternalStore(subscribe, read, () => "wait" as InstallState);

/** True when the owner agreed. The browser lets a question be used once. */
export async function askInstall() {
  const ask = window.ssInstall;
  if (!ask) return false;
  await ask.prompt();
  const { outcome } = await ask.userChoice;
  window.ssInstall = null;
  window.dispatchEvent(new Event("ss-install"));
  return outcome === "accepted";
}
