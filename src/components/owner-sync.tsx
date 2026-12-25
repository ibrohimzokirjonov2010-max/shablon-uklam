"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Info as InfoIcon, Smartphone, Unplug } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Ask, Card, Info, Sheet, Title, lineBtn, mainBtn, muted, softBtn } from "./shop-kit";
import { NEWER } from "./food-kit";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { changedStore } from "@/lib/device";
import { publishSite, STOCK } from "@/lib/online";
import { driftOf, markCopy, moveMark, newToken, onlyCounted, readCopy, seenAt, withCounts, sameCore } from "@/lib/owner-copy";
import { useSite } from "@/lib/own";

/** Keeps the open shop the same on the owner's phone and computer. Counts go up by themselves; the owner's edits wait for "Saytga chiqarish". */
export function OwnerSync() {
  const app = useApp();
  const site = useSite();
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const now = useRef({ app, name: site.name });
  const running = useRef(false);
  const told = useRef("");
  useEffect(() => { now.current = { app, name: site.name }; });
  const live = app.own && app.online && Boolean(app.token);

  /** "merged": the other device only counted goods, so the edits made here stay. */
  const meet = useCallback(async (): Promise<"merged" | "ask" | "fail"> => {
    const copy = await readCopy(now.current.app.token);
    const { app: at } = now.current;
    if (!copy || copy === "owner" || copy.token !== at.token) return "fail";
    const { sections, style, products, promos = [] } = copy.data;
    const part = { sections: sections!, style: style!, products: products!, promos };
    if (!onlyCounted(at.token, part) || copy.slug !== at.slug) return "ask";
    at.setSite({ sections: at.sections, style: at.style, products: withCounts(at.token, at.products, products!) });
    const edited = driftOf(at) === "edited";
    markCopy(at.token, copy.updated_at, part);
    if (edited) changedStore.write({ ...changedStore.read(), [at.activeSiteId]: true });
    return "merged";
  }, []);

  const take = useCallback(async () => {
    const { app: at } = now.current;
    const copy = await readCopy(at.token);
    if (!copy || copy === "owner" || now.current.app.token !== at.token) return false;
    const { sections, style, products, promos = [] } = copy.data;
    at.setSite({ sections: sections!, style: style!, products: products!, promos });
    if (copy.name !== now.current.name) at.renameSite(copy.name);
    if (copy.slug !== at.slug) at.publish(copy.slug, { online: true, token: at.token });
    markCopy(at.token, copy.updated_at, { sections: sections!, style: style!, products: products!, promos });
    changedStore.write({ ...changedStore.read(), [at.activeSiteId]: false });
    return true;
  }, []);

  const check = useCallback(async () => {
    const { app: at } = now.current;
    if (running.current || document.hidden || !at.token || !at.online) return;
    running.current = true;
    try {
      const response = await fetch("/api/sayt/ega?faqat=vaqt", { headers: { "x-sayt-token": at.token } }).catch(() => null);
      const { app: mine, name } = now.current;
      if (mine.token !== at.token) return;
      if (response?.status === 403 && told.current !== at.token) { told.current = at.token; mine.toast("error", "Bu qurilma do'kondan uzilgan. Boshqa qurilmadagi kodni qayta skanerlang"); }
      if (!response?.ok) return;
      const { updated_at } = (await response.json()) as { updated_at: string };
      const drift = driftOf(mine);
      if (drift === "new") { markCopy(mine.token, updated_at, mine); return; }
      if (Date.parse(updated_at) !== seenAt(mine.token)) {
        // Buyurtma yoki kassa faqat sonni o'zgartirgan bo'lsa, indamay olinadi.
        if (drift !== "same") { if ((await meet()) === "ask") setAsk(true); }
        else {
          const before = sameCore(mine);
          if ((await take()) && !before()) now.current.app.toast("info", "Boshqa qurilmadagi o'zgarishlar olindi");
        }
      } else if (drift === "stock") {
        const result = await publishSite(mine, mine.slug, name);
        if (result.state === "online") changedStore.write({ ...changedStore.read(), [mine.activeSiteId]: false });
      }
    } finally { running.current = false; }
  }, [take, meet]);

  useEffect(() => {
    if (!live) return;
    const show = () => void check();
    // "Saytga chiqarish" bosilganda boshqa qurilma ulgurgan bo'lsa.
    const open = async () => {
      if ((await meet()) !== "merged") { setAsk(true); return; }
      window.setTimeout(async () => {
        const { app: mine, name } = now.current;
        const result = await publishSite(mine, mine.slug, name);
        if (result.state === "online") { changedStore.write({ ...changedStore.read(), [mine.activeSiteId]: false }); mine.toast("success", "O'zgarishlar saytga chiqdi"); }
        else mine.toast("error", "Yuborilmadi. Qayta bosing");
      }, 300);
    };
    const first = window.setTimeout(show, 1200);
    const timer = window.setInterval(show, 30_000);
    document.addEventListener("visibilitychange", show);
    window.addEventListener(NEWER, open);
    window.addEventListener(STOCK, show);
    return () => { window.clearTimeout(first); window.clearInterval(timer); document.removeEventListener("visibilitychange", show); window.removeEventListener(NEWER, open); window.removeEventListener(STOCK, show); };
  }, [live, app.token, check, meet]);
  // Ombor soni o'zgarsa, bir ozdan keyin serverga ham yoziladi.
  useEffect(() => {
    if (!live) return;
    const timer = window.setTimeout(() => void check(), 2500);
    return () => window.clearTimeout(timer);
  }, [live, app.products, check]);

  if (!ask) return null;
  const keep = async () => {
    setBusy(true);
    const result = await publishSite(app, app.slug, site.name, true);
    setBusy(false);
    if (!("token" in result)) { app.toast("error", "Yuborilmadi. Internetni tekshirib qayta bosing"); return; }
    changedStore.write({ ...changedStore.read(), [app.activeSiteId]: false });
    setAsk(false);
    app.toast("success", "Shu qurilmadagi nusxa saytga chiqdi");
  };
  const other = async () => {
    setBusy(true);
    const done = await take();
    setBusy(false);
    if (!done) { app.toast("error", "Olinmadi. Internetni tekshirib qayta bosing"); return; }
    setAsk(false);
    app.toast("success", "Yangi nusxa olindi");
  };
  return (
    <Sheet title="Qaysi nusxa qolsin?" close={() => setAsk(false)}>
      <p className="text-[16.5px] leading-snug">Do&apos;kon boshqa qurilmada ham o&apos;zgartirilib, saytga chiqarilgan. Bu yerda ham chiqarilmagan o&apos;zgarishlar bor. Faqat bittasi qoladi.</p>
      <div className="mt-5 grid gap-2.5">
        <button type="button" disabled={busy} onClick={() => void other()} className={cn(mainBtn, "h-[54px] text-[16.5px]")}>Boshqa qurilmadagisi</button>
        <button type="button" disabled={busy} onClick={() => void keep()} className={cn(lineBtn, "h-[54px] text-[16.5px]")}>Shu qurilmadagisi</button>
      </div>
    </Sheet>
  );
}

/** The code that opens this shop's panel on the owner's other phone or computer. */
export function DeviceCard() {
  const { online, token, slug, toast, publish } = useApp();
  const [show, setShow] = useState(false);
  const [cut, setCut] = useState(false);
  const link = show ? `${window.location.origin}/ulash#${token}` : "";
  const cutOthers = async () => {
    setCut(false);
    const next = newToken();
    const response = await fetch("/api/sayt/ega", { method: "PATCH", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ token: next }) }).catch(() => null);
    if (!response?.ok) { toast("error", "Uzilmadi. Internetni tekshirib qayta bosing"); return; }
    moveMark(token, next);
    publish(slug, { online: true, token: next });
    setShow(false);
    toast("success", "Endi do'kon faqat shu qurilmada ochiq");
  };
  return (
    <Card className="p-4 md:p-5">
      <Title sub="Bitta do'konni telefonda ham, kompyuterda ham boshqaring">Boshqa qurilmada ochish</Title>
      {!online || !token ? <div className="mt-4"><Info icon={InfoIcon}>Avval saytni internetga chiqaring. Shundan keyin do&apos;kon boshqa qurilmada ham ochiladi.</Info></div> : (
        <>
          {show ? (
            <div className="mt-4 flex flex-col items-center gap-4 rounded-[16px] bg-[#F3F0FB] p-5 text-center">
              <span className="rounded-[14px] bg-white p-3"><QRCodeSVG value={link} size={196} title="Ulash kodi" /></span>
              <p className="max-w-[360px] text-[16px] leading-snug"><b>Telefon kamerasini shu kodga tuting</b> va chiqqan havolani oching.</p>
              <button type="button" onClick={() => void navigator.clipboard?.writeText(link).then(() => toast("success", "Havola nusxalandi"), () => toast("error", "Nusxalab bo'lmadi"))} className={cn(softBtn, "h-12 px-5 text-[15.5px]")}><Copy className="size-5" />Havolani nusxalash</button>
              <p className={cn("max-w-[380px] text-[15px] leading-snug", muted)}>Kod do&apos;kon kalitidir. Uni ko&apos;rgan odam buyurtma va mijozlarni ko&apos;ra oladi, shuning uchun hech kimga yubormang.</p>
            </div>
          ) : <button type="button" onClick={() => setShow(true)} className={cn(mainBtn, "mt-4 h-[52px] w-full px-5 text-[16.5px]")}><Smartphone className="size-5" />Kodni ko&apos;rsatish</button>}
          <button type="button" onClick={() => setCut(true)} className="mt-3 inline-flex min-h-11 items-center gap-2 text-[15.5px] font-bold text-[#C4131F]"><Unplug className="size-5" />Boshqa qurilmalarni uzish</button>
        </>
      )}
      {cut ? <Ask title="Boshqa qurilmalar uzilsinmi?" text="Do'kon paneli faqat shu qurilmada qoladi. Telefon yo'qolsa yoki kodni begona ko'rsa, shuni bosing." yes="Ha, uzish" act={() => void cutOthers()} close={() => setCut(false)} /> : null}
    </Card>
  );
}
