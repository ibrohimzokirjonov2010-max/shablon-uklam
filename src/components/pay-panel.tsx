"use client";

import { CardBrands } from "./brand";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, CreditCard, LoaderCircle, X } from "lucide-react";
import { PANEL, PLANS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import { TEAM } from "@/lib/contact";
import { itemName, priceOf, type PayItem, type PayState } from "@/lib/pay-items";
import type { PlanId } from "@/lib/data/types";
import { cn } from "@/lib/cn";

export type Open = { id: string; number: number; item: PayItem; amount: number; card: string; expire: number };
const box = "mt-4 rounded-[22px] bg-white p-5 shadow-[0_3px_16px_rgba(30,50,120,.07)] sm:p-6";
const main = "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-[#5A16C9] px-6 text-[17px] font-bold text-white hover:brightness-110 disabled:opacity-60";
const soft = "text-[#4A5170]";
const date = (iso: string) => { const at = new Date(iso); return `${String(at.getDate()).padStart(2, "0")}.${String(at.getMonth() + 1).padStart(2, "0")}.${at.getFullYear()}`; };
const cardText = (card: string) => card.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1 ") || card;

/** Paying Sayt Studio by card: what is paid already, and what can be paid now. */
export function PayPanel() {
  const { token, online, account, setPlan, toast } = useApp();
  const [state, setState] = useState<PayState | null>(null);
  const [failed, setFailed] = useState(false);
  const [pick, setPick] = useState<PlanId>(account.plan === "start" || account.plan === "pro" ? account.plan : "biznes");
  const [yearly, setYearly] = useState(false);
  const [busy, setBusy] = useState<PayItem | "">("");
  const [open, setOpen] = useState<Open | null>(null);
  const [now] = useState(() => Date.now());

  const load = useCallback(() => fetch("/api/tolov", { headers: online && token ? { "x-sayt-token": token } : {} }).then(async (response) => { if (!response.ok) throw new Error(); setState((await response.json()) as PayState); setFailed(false); }).catch(() => setFailed(true)), [online, token]);
  useEffect(() => { const timer = window.setTimeout(load, 0); return () => window.clearTimeout(timer); }, [load]);

  const pay = async (item: PayItem) => {
    setBusy(item);
    const response = await fetch("/api/tolov", { method: "POST", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ item }) }).catch(() => null);
    setBusy("");
    if (response?.ok) { setOpen((await response.json()) as Open); return; }
    if (response?.status === 409) { toast("success", "Bu to'lov qabul qilingan"); void load(); return; }
    toast("error", response?.status === 429 ? "Juda ko'p urinish. Birozdan keyin qayta bosing" : "To'lov ochilmadi. Bir ozdan keyin qayta bosing");
  };

  if (!state) return <div className={box}><p className={cn("text-[17px]", soft)}>{failed ? "Tarif o'qilmadi. Internetni tekshiring." : "O'qilmoqda..."}</p>{failed ? <button type="button" onClick={() => void load()} className={cn(main, "mt-4")}>Qayta urinish</button> : null}</div>;
  const left = state.until ? Math.ceil((Date.parse(state.until) - now) / 86_400_000) : 0;
  const plan = PLANS.find((one) => one.id === state.plan);
  const better = PLANS.filter((one) => priceOf(`sayt-${one.id}`, state.plan) > 0);
  const chosen = better.find((one) => one.id === pick) ?? better[0];
  const panel: PayItem = yearly ? "panel-yil" : "panel-oy";
  return (
    <>
      {!online || !token ? <p className="mt-4 rounded-[18px] bg-[#FFF3CF] px-5 py-4 text-[17px] font-medium leading-[1.45] text-[#4A3200]">Sayt puli internetga chiqarishdan oldin to&apos;lanadi. <Link href="/boshlash/tolov" className="font-bold underline underline-offset-4">To&apos;lovga o&apos;tish</Link></p> : null}
      <section className={box}>
        <h2 className="text-[21px] font-extrabold tracking-[-0.03em]">Sayt</h2>
        {plan ? <p className="mt-2 flex items-center gap-2 text-[17px] font-semibold text-[#12652F]"><Check className="size-5" strokeWidth={3} />&quot;{plan.name}&quot; sayti to&apos;langan</p> : <p className={cn("mt-1 text-[16.5px]", soft)}>Bir marta to&apos;laysiz.</p>}
        {chosen ? (
          <>
            {plan ? <p className={cn("mt-4 text-[16.5px]", soft)}>Kattasiga o&apos;tsangiz, faqat orasidagi farqni to&apos;laysiz.</p> : null}
            <fieldset className="mt-4 grid gap-2.5"><legend className="sr-only">Sayt turi</legend>{better.map((one) => (
              <label key={one.id} className={cn("flex cursor-pointer items-center gap-3.5 rounded-[16px] border-2 px-4 py-3.5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#5A16C9]", chosen.id === one.id ? "border-[#5A16C9] bg-[#F7F2FF]" : "border-[#E3E6F0]")}>
                <input type="radio" name="tolov-tur" checked={chosen.id === one.id} onChange={() => { setPick(one.id); setPlan(one.id); }} className="sr-only" />
                <span aria-hidden className={cn("grid size-6 shrink-0 place-items-center rounded-full border-2", chosen.id === one.id ? "border-[#5A16C9] bg-[#5A16C9] text-white" : "border-[#B9BED1]")}>{chosen.id === one.id ? <Check className="size-3.5" strokeWidth={4} /> : null}</span>
                <span className="min-w-0 flex-1 leading-snug"><b className="block text-[18px]">{one.name}</b><span className={cn("text-[15.5px]", soft)}>{one.goods}</span></span>
                <b className="shrink-0 text-[17px] tabular-nums">{som(priceOf(`sayt-${one.id}`, state.plan))}</b>
              </label>
            ))}</fieldset>
            <button type="button" disabled={!online || busy !== ""} onClick={() => void pay(`sayt-${chosen.id}`)} className={cn(main, "mt-4 w-full sm:w-auto")}>{busy.startsWith("sayt") ? <LoaderCircle className="size-5 ss-spin" /> : <CreditCard className="size-5" />}{som(priceOf(`sayt-${chosen.id}`, state.plan))} to&apos;lash</button>
          </>
        ) : null}
      </section>
      {(plan ?? chosen)?.panel ? (
        <section className={box}>
          <h2 className="text-[21px] font-extrabold tracking-[-0.03em]">Boshqaruv paneli</h2>
          {online ? <p className={cn("mt-1 text-[16.5px]", left > 0 ? soft : "font-semibold text-[#A3230F]")}>{left > 0 ? `${date(state.until!)} gacha ochiq, ${left} kun qoldi.` : `Muddati ${state.until ? date(state.until) : ""} da tugagan.`}</p> : <p className={cn("mt-1 text-[16.5px]", soft)}>Birinchi oyi sovg&apos;a.</p>}
          <div role="group" aria-label="Panel muddati" className="mt-4 grid grid-cols-2 gap-1 rounded-[16px] bg-[#F0ECFA] p-1">{([[false, "1 oy", som(PANEL.monthly)], [true, "12 oy", som(PANEL.yearly * 12)]] as const).map(([value, label, price]) => <button key={label} type="button" aria-pressed={yearly === value} onClick={() => setYearly(value)} className={cn("min-h-[58px] rounded-[13px] px-2 leading-tight", yearly === value ? "bg-white shadow-[0_2px_8px_rgba(40,20,90,.14)]" : soft)}><b className="block text-[17px]">{label}</b><span className="text-[15px] tabular-nums">{price}</span></button>)}</div>
          <p className={cn("mt-3 text-[15.5px]", soft)}>12 oyga birdan to&apos;lasangiz, {som((PANEL.monthly - PANEL.yearly) * 12)} tejaysiz.</p>
          <button type="button" disabled={!online || busy !== ""} onClick={() => void pay(panel)} className={cn(main, "mt-4 w-full sm:w-auto")}>{busy.startsWith("panel") ? <LoaderCircle className="size-5 ss-spin" /> : <CreditCard className="size-5" />}{som(priceOf(panel, null))} to&apos;lash</button>
        </section>
      ) : null}
      {state.paid.length ? <section className={box}><h2 className="text-[21px] font-extrabold tracking-[-0.03em]">To&apos;lovlaringiz</h2><ul className="mt-2 divide-y divide-[#E6E9F2]">{state.paid.map((one) => <li key={one.number} className="flex items-baseline justify-between gap-4 py-3.5"><span className="leading-snug"><b className="text-[16.5px]">{itemName(one.item)}</b><span className={cn("block text-[15px]", soft)}>№{one.number}, {date(one.paid_at)}</span></span><b className="shrink-0 text-[16.5px] tabular-nums">{som(one.amount)}</b></li>)}</ul></section> : null}
      {open ? <PayWindow pay={open} token={token} again={() => void pay(open.item)} close={() => { setOpen(null); void load(); }} /> : null}
    </>
  );
}

/** The card, the exact sum and the clock. It closes itself when the money has come. */
export function PayWindow({ pay, token, again, close, next }: { pay: Open; token: string; again: () => void; close: () => void; /** In the start flow: when the money has come, the owner is taken to the next step. */ next?: () => void }) {
  const { toast } = useApp();
  const [status, setStatus] = useState<{ id: string; now: "pending" | "paid" | "cancel" }>({ id: pay.id, now: "pending" });
  const [time, setTime] = useState(() => Date.now());
  const now = status.id === pay.id ? status.now : "pending";
  const left = Math.max(0, Math.ceil((pay.expire - time) / 1000));
  useEffect(() => {
    if (now !== "pending") return;
    let alive = true;
    const look = () => { if (!document.hidden) void fetch(`/api/tolov?id=${pay.id}`, { headers: { "x-sayt-token": token } }).then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer: { status: "pending" | "paid" | "cancel" } | null) => { if (alive && answer && answer.status !== "pending") setStatus({ id: pay.id, now: answer.status }); }); };
    const clock = window.setInterval(() => setTime(Date.now()), 1000);
    const timer = window.setInterval(look, 4000);
    document.addEventListener("visibilitychange", look);
    return () => { alive = false; window.clearInterval(clock); window.clearInterval(timer); document.removeEventListener("visibilitychange", look); };
  }, [pay.id, token, now]);
  const go = useRef(next);
  useEffect(() => { go.current = next; });
  useEffect(() => {
    if (now !== "paid" || !go.current) return;
    const timer = window.setTimeout(() => go.current?.(), 2200);
    return () => window.clearTimeout(timer);
  }, [now]);
  const copy = (text: string, said: string) => void navigator.clipboard?.writeText(text).then(() => toast("success", said), () => toast("error", "Nusxalab bo'lmadi"));
  const leave = () => {
    if (now === "pending") void fetch("/api/tolov", { method: "DELETE", headers: { "Content-Type": "application/json", "x-sayt-token": token }, body: JSON.stringify({ id: pay.id }) }).catch(() => null).then(close);
    else close();
  };
  const row = "flex min-h-[68px] w-full items-center justify-between gap-3 rounded-[16px] bg-[#F4F1FB] px-4 py-2.5 text-left";
  // Drawn over the whole page: a moving step around it would hold it inside.
  return createPortal(
    <div role="dialog" aria-modal="true" aria-labelledby="tolov-nomi" className="fixed inset-0 z-[70] grid items-end bg-[#120A2B]/60 sm:place-items-center sm:p-5">
      <div className="max-h-[94dvh] w-full overflow-y-auto rounded-t-[26px] bg-white p-5 pb-[calc(20px+env(safe-area-inset-bottom))] text-[#141833] sm:max-w-[460px] sm:rounded-[26px] sm:p-7">
        <div className="flex items-start justify-between gap-3"><h2 id="tolov-nomi" className="text-[24px] font-extrabold leading-tight tracking-[-0.035em]">{now === "paid" ? "To'lov qabul qilindi" : now === "cancel" ? "To'lov topilmadi" : "Kartaga o'tkazing"}</h2><button type="button" aria-label="Yopish" onClick={leave} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#F4F1FB]"><X className="size-5" /></button></div>
        {now === "pending" ? (
          <>
            <p className={cn("mt-1 text-[16.5px]", soft)}>{itemName(pay.item)}, to&apos;lov №{pay.number}</p>
            <div className="mt-5 grid gap-2.5">
              <button type="button" onClick={() => copy(pay.card.replace(/\D/g, ""), "Karta raqami nusxalandi")} className={row}><span><span className={cn("block text-[14.5px]", soft)}>Karta raqami</span><b className="text-[20px] tabular-nums tracking-[0.01em]">{cardText(pay.card)}</b></span><Copy aria-label="Nusxalash" className="size-5 shrink-0 text-[#5A16C9]" /></button>
              <button type="button" onClick={() => copy(String(pay.amount), "Summa nusxalandi")} className={row}><span><span className={cn("block text-[14.5px]", soft)}>Aniq summa</span><b className="text-[24px] tabular-nums tracking-[-0.02em]">{som(pay.amount)}</b></span><Copy aria-label="Nusxalash" className="size-5 shrink-0 text-[#5A16C9]" /></button>
            </div>
            <p className="mt-4 rounded-[14px] bg-[#FFF3CF] px-4 py-3 text-[16px] font-medium leading-[1.4] text-[#4A3200]">Aynan shu summani o&apos;tkazing. Bir so&apos;m farq qilsa ham, to&apos;lov o&apos;zi topilmaydi.</p>
            <CardBrands height={16} className="mt-4" />
            <p role="timer" className="mt-4 flex items-center justify-between text-[17px] font-semibold"><span className="flex items-center gap-2.5"><LoaderCircle className="size-5 text-[#5A16C9] ss-spin" />{left ? "To'lov kutilmoqda" : "Oxirgi marta tekshirilmoqda"}</span><b className={cn("text-[20px] tabular-nums", left < 60 && "text-[#A3230F]")}>{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</b></p>
            <p className={cn("mt-2 text-[15.5px] leading-[1.4]", soft)}>Payme, Click yoki bank ilovangizdan o&apos;tkazing va shu oynaga qayting. Pul tushsa, oyna o&apos;zi yangilanadi.</p>
          </>
        ) : now === "paid" ? (
          <><div className="mt-5 flex items-center gap-4 rounded-[16px] bg-[#DDF5E4] px-4 py-4 text-[#0F4F25]"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#1B9A4B] text-white"><Check className="size-7" strokeWidth={3} /></span><span className="text-[17px] leading-snug"><b className="block">{som(pay.amount)}</b>{itemName(pay.item)}</span></div><button type="button" onClick={next ?? close} className={cn(main, "mt-5 w-full")}>{next ? "Saytni internetga chiqarish" : "Tayyor"}</button></>
        ) : (
          <><p className="mt-3 text-[17px] leading-[1.45]">Belgilangan vaqtda kartaga bu summa tushmadi. O&apos;tkazmagan bo&apos;lsangiz, qayta oching.</p><p className={cn("mt-3 text-[16.5px] leading-[1.45]", soft)}>Pul yechilgan bo&apos;lsa, qayta to&apos;lamang. Bizga №{pay.number} raqamini va chekni yuboring, o&apos;zimiz belgilaymiz.</p><div className="mt-5 grid gap-2.5"><button type="button" onClick={again} className={cn(main, "w-full")}>Yangi to&apos;lov ochish</button><a href={TEAM.telegramUrl} target="_blank" rel="noopener" className="flex min-h-[52px] items-center justify-center rounded-[14px] border-2 border-[#DCD3EE] text-[17px] font-bold">Chekni Telegramga yuborish</a></div></>
        )}
      </div>
    </div>,
    document.body,
  );
}
