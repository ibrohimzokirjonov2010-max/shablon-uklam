"use client";

import { BellRing, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/lib/data/store";
import { alertStore } from "@/lib/device";
import { useWords } from "@/lib/own";
import { pushKeep, pushOff, pushOn, pushState, type PushState } from "@/lib/push-client";
import { InstallHint } from "./install";

/** The switch "Telefonga xabar" of every settings page. */
export function usePush() {
  const { own, online, token, toast } = useApp();
  const saved = alertStore.use();
  const [state, setState] = useState<PushState>("off");
  const [busy, setBusy] = useState(false);
  useEffect(() => { const timer = window.setTimeout(() => setState(pushState()), 0); return () => window.clearTimeout(timer); }, [saved.browser]);
  const set = useCallback(async (on: boolean) => {
    if (busy) return;
    setBusy(true);
    const said = on ? await pushOn(token, own && online) : (await pushOff(token), "");
    setBusy(false);
    setState(pushState());
    if (said) toast("error", said);
    else toast("success", on ? "Yoqildi. Sinov xabari yuborildi" : "Telefonga xabar o'chirildi");
    return !said;
  }, [busy, own, online, token, toast]);
  return { on: state === "on", state, busy, set: (on: boolean) => void set(on), turn: set };
}

const KEY = "ss-xabar-keyin";
/** On the panel: offers messages first, the app next, keeps this device on the list and opens the shop a message came from. */
export function PanelHints() {
  const { own, online, token, sites, slug, activeSiteId, openSite, orders } = useApp();
  const words = useWords();
  const push = usePush();
  const path = usePathname();
  const router = useRouter();
  const asked = useSearchParams().get("sayt");
  const [show, setShow] = useState(false);
  const live = own && online && Boolean(token);
  const target = own && asked ? sites.find((one) => one.slug === asked)?.id : undefined;
  useEffect(() => {
    if (!asked || !own) return;
    if (target && target !== activeSiteId) openSite(target);
    router.replace(path, { scroll: false });
  }, [asked, own, target, activeSiteId, openSite, router, path]);
  useEffect(() => { if (live) void pushKeep(token); }, [live, token, push.state]);
  const fresh = own ? orders.filter((order) => order.status === "yangi").length : 0;
  useEffect(() => {
    if (!live) return;
    const set = () => { if (!document.hidden) void (fresh ? navigator.setAppBadge?.(fresh) : navigator.clearAppBadge?.())?.catch(() => null); };
    set();
    document.addEventListener("visibilitychange", set);
    return () => document.removeEventListener("visibilitychange", set);
  }, [live, fresh, slug]);
  useEffect(() => {
    if (!live) return;
    const timer = window.setTimeout(() => {
      let later = 0;
      try { later = Number(localStorage.getItem(KEY)) || 0; } catch { /* xotira yopiq */ }
      setShow(pushState() === "off" && Date.now() > later);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [live]);
  const close = () => { setShow(false); try { localStorage.setItem(KEY, String(Date.now() + 14 * 86_400_000)); } catch { /* xotira yopiq */ } };
  const offer = live && show && push.state === "off";
  return (
    <>
      {offer ? (
        <aside aria-label="Telefonga xabar" data-xabar-taklif className="fixed inset-x-3 bottom-[calc(96px+env(safe-area-inset-bottom))] z-[45] rounded-[22px] border border-[#E3DAF5] bg-white p-4 text-[#18123F] shadow-[0_20px_50px_rgba(30,10,90,.24)] md:inset-x-auto md:bottom-6 md:right-6 md:w-[380px]">
          <div className="flex items-center gap-3.5 pr-9"><span className="grid size-[52px] shrink-0 place-items-center rounded-[14px] bg-[#FFC93C]"><BellRing className="size-7" strokeWidth={2} /></span><b className="text-[18px] font-extrabold leading-[1.22] tracking-[-0.03em]">{!words.service ? "Buyurtma kelsa" : words.list === "Arizalar" ? "Ariza kelsa" : `${words.person} yozilsa`}, telefoningizga xabar beraylikmi?</b></div>
          <button type="button" onClick={close} aria-label="Yopish" className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-[#4E4682] hover:bg-[#F3ECFF]"><X className="size-5" /></button>
          <button type="button" disabled={push.busy} onClick={async () => { await push.turn(true); if (pushState() !== "off") setShow(false); }} className="mt-3.5 flex h-[50px] w-full items-center justify-center rounded-[14px] bg-[#5312CC] text-[17px] font-bold text-white hover:brightness-110 disabled:opacity-60">{push.busy ? "Yoqilmoqda..." : "Ha, xabar bering"}</button>
        </aside>
      ) : null}
      <InstallHint hold={offer} />
    </>
  );
}
