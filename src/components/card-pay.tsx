"use client";

import { CardBrands } from "./brand";
import { useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, LoaderCircle } from "lucide-react";
import { som } from "@/lib/format";

/** A customer of the shop pays by card: the shop's card, the exact sum and the clock. */
export type CardPay = { id: string; amount: number; card: string; expire: number };
type State = "pending" | "paid" | "cancel";
const spaced = (card: string) => card.replace(/[^\d*]/g, "").replace(/(.{4})(?=.)/g, "$1 ") || card;
const row = "flex min-h-[66px] w-full items-center justify-between gap-3 rounded-[14px] bg-[#f3f5f9] px-4 py-2.5 text-left";

export function PayByCard({ first, number, word, main, close }: { first: CardPay; number: string; /** "Buyurtma" or "Yozilish". */ word: string; main: React.CSSProperties; close: () => void }) {
  const [pay, setPay] = useState(first);
  const [now, setNow] = useState<State>("pending");
  const [time, setTime] = useState(() => Date.now());
  const [said, setSaid] = useState("");
  const [busy, setBusy] = useState(false);
  const left = Math.max(0, Math.ceil((pay.expire - time) / 1000));
  useEffect(() => {
    if (now !== "pending") return;
    let alive = true;
    const look = () => { if (!document.hidden) void fetch(`/api/ulanish/tolov?id=${pay.id}`).then((response) => (response.ok ? response.json() : null)).catch(() => null).then((answer: { status: State } | null) => { if (alive && answer && answer.status !== "pending") setNow(answer.status); }); };
    const clock = window.setInterval(() => setTime(Date.now()), 1000);
    const timer = window.setInterval(look, 4000);
    document.addEventListener("visibilitychange", look);
    return () => { alive = false; window.clearInterval(clock); window.clearInterval(timer); document.removeEventListener("visibilitychange", look); };
  }, [pay.id, now]);
  const copy = (text: string, what: string) => void navigator.clipboard?.writeText(text).then(() => setSaid(`${what} nusxalandi`), () => setSaid("Nusxalab bo'lmadi, qo'lda yozing"));
  const again = async () => {
    setBusy(true);
    const answer = (await fetch("/api/ulanish/tolov", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: pay.id }) }).then((response) => response.json(), () => null).catch(() => null)) as { pay?: CardPay; status?: State } | null;
    setBusy(false);
    if (answer?.status === "paid") setNow("paid");
    else if (answer?.pay) { setPay(answer.pay); setTime(Date.now()); setSaid(""); setNow("pending"); }
    else setSaid("To'lov ochilmadi. Do'konga telefon qiling, buyurtmangiz qabul qilingan.");
  };
  if (now === "paid") return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
      <CheckCircle2 className="size-16 text-[#0f9d4c]" /><p className="mt-4 text-[22px] font-bold">To&apos;lov qabul qilindi</p><p className="mt-2 text-[17px] leading-relaxed text-[#4a5468]">{word} №{number}, {som(pay.amount)}</p>
      <button type="button" onClick={close} className="mt-6 h-[50px] w-full rounded-[13px] text-[17px] font-semibold" style={main}>Yopish</button>
    </div>
  );
  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
      <p className="flex items-center gap-2.5 text-[16.5px] font-semibold text-[#0f6b35]"><Check className="size-5" strokeWidth={3} />{word} №{number} qabul qilindi</p>
      {now === "pending" ? (
        <>
          <h3 className="mt-4 text-[22px] font-bold leading-tight tracking-[-0.02em]">Shu kartaga o&apos;tkazing</h3>
          <div className="mt-4 grid gap-2.5">
            <button type="button" onClick={() => copy(pay.card.replace(/\D/g, ""), "Karta raqami")} className={row}><span><span className="block text-[14.5px] text-[#4a5468]">Karta raqami</span><b className="text-[20px] tabular-nums">{spaced(pay.card)}</b></span><Copy aria-label="Nusxalash" className="size-5 shrink-0" /></button>
            <button type="button" onClick={() => copy(String(pay.amount), "Summa")} className={row}><span><span className="block text-[14.5px] text-[#4a5468]">Aniq summa</span><b className="text-[24px] tabular-nums tracking-[-0.02em]">{som(pay.amount)}</b></span><Copy aria-label="Nusxalash" className="size-5 shrink-0" /></button>
          </div>
          <p className="mt-3 rounded-[12px] bg-[#fff3d9] px-4 py-3 text-[15.5px] font-medium leading-snug text-[#5c3900]">Aynan shu summani o&apos;tkazing, bir so&apos;m ham farq qilmasin.</p>
          <CardBrands height={15} className="mt-4" />
          <p role="timer" className="mt-4 flex items-center justify-between text-[16.5px] font-semibold"><span className="flex items-center gap-2.5"><LoaderCircle className="size-5 ss-spin" />{left ? "To'lov kutilmoqda" : "Oxirgi marta tekshirilmoqda"}</span><b className="text-[20px] tabular-nums">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</b></p>
          <p className="mt-2 text-[15.5px] leading-snug text-[#4a5468]">Payme, Click yoki bank ilovangizdan o&apos;tkazib, shu sahifaga qayting. Oyna o&apos;zi yangilanadi.</p>
        </>
      ) : (
        <><h3 className="mt-4 text-[22px] font-bold leading-tight">To&apos;lov topilmadi</h3><p className="mt-2 text-[16.5px] leading-snug">Vaqt ichida kartaga bu summa tushmadi. Pul yechilgan bo&apos;lsa, qayta to&apos;lamang: do&apos;konga №{number} raqamini va chekni ko&apos;rsating.</p><button type="button" disabled={busy} onClick={() => void again()} className="mt-5 h-[52px] w-full rounded-[13px] text-[17px] font-semibold disabled:opacity-60" style={main}>{busy ? "Ochilmoqda..." : "Qayta to'lash"}</button><button type="button" onClick={close} className="mt-2.5 h-[52px] w-full rounded-[13px] border border-[#cfd6e4] text-[17px] font-semibold">Keyin to&apos;layman</button></>
      )}
      {said ? <p role="status" className="mt-3 text-[15.5px] font-semibold">{said}</p> : null}
    </div>
  );
}
