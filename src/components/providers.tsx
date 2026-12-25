"use client";

import { isShopHost } from "@/lib/shop-host";
import { AppStoreProvider, useApp } from "@/lib/data/store";
import { X } from "lucide-react";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

function Toasts() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;
  const tones = {
    success: "bg-emerald-600",
    error: "bg-red-600",
    info: "bg-primary",
  };
  return (
    <div className="ss-toasts pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[320px] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm text-white shadow-lg ${tones[toast.tone]}`}
        >
          <span>{toast.text}</span>
          <button className="pointer-events-auto" onClick={() => dismissToast(toast.id)} aria-label="Yopish">
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

const Track = lazy(() => import("@/components/track").then((part) => ({ default: part.Track })));
/** The owner's history is written down after the page is on the screen; a shop's customers never load it. */
function LateTrack() {
  const path = usePathname();
  const [go, setGo] = useState(false);
  useEffect(() => { const timer = window.setTimeout(() => setGo(true), 1500); return () => window.clearTimeout(timer); }, []);
  return go && !path.startsWith("/s/") && !isShopHost(window.location.host) ? <Track /> : null;
}

/** Lets the browser install the site as an app and shows a clear page when there is no internet. */
function AppWorker() {
  useEffect(() => { if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => null); }, []);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppStoreProvider>
      {children}
      <Toasts />
      <AppWorker />
      <Suspense fallback={null}><LateTrack /></Suspense>
    </AppStoreProvider>
  );
}
