"use client";

import { Check, Download, Plus, Share, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";
import { askInstall, useInstall } from "@/lib/install";
import { LogoMark } from "./logo";

const big = "inline-flex min-h-[60px] items-center justify-center gap-3 rounded-[16px] px-8 text-[19px] font-extrabold tracking-[-0.02em] transition-[filter] hover:brightness-110";
const soft = { color: "#5C6C65" };
const HOW: [string, string[]][] = [
  ["iPhone va iPad", ["Bu sahifani Safari'da oching.", "Pastdagi \"Ulashish\" belgisini bosing: kvadratdan chiqqan strelka.", "\"Bosh ekranga qo'shish\" (Add to Home Screen), keyin \"Qo'shish\"ni bosing."]],
  ["Android", ["Bu sahifani Chrome'da oching.", "O'ng yuqoridagi uch nuqtani bosing.", "\"Ilovani o'rnatish\" yoki \"Bosh ekranga qo'shish\"ni tanlang."]],
  ["Kompyuter", ["Bu sahifani Chrome yoki Edge'da oching.", "Manzil qatorining o'ng chetidagi o'rnatish belgisini bosing.", "\"O'rnatish\"ni tasdiqlang. Ilova ish stolida turadi."]],
];

export function InstallPage() {
  const state = useInstall();
  const [no, setNo] = useState(false);
  const { own } = useApp();
  return (
    <div className="text-[#14201A]">
      <section className="bg-[#0B5A3C] text-white">
        <div className="mx-auto grid max-w-[1240px] items-end gap-x-16 gap-y-9 px-5 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="lg:pb-24">
            <span className="inline-block rounded-[25px] shadow-[0_18px_44px_rgba(25,41,34,.4)] ring-1 ring-white/25"><LogoMark size={92} /></span>
            <h1 className="mt-6 max-w-[620px] text-balance text-[40px] dsp font-black leading-[1.03] tracking-[-0.05em] sm:text-[58px]">Sayt Studio endi ilova bo&apos;lib turadi</h1>
            <p className="mt-4 max-w-[480px] text-[18px] font-medium leading-[1.45] text-white/90 sm:text-[20px]">Bosh ekrandagi belgini bosasiz, panel to&apos;liq oynada ochiladi. Xotiradan deyarli joy olmaydi va o&apos;zi yangilanadi.</p>
            <div className="mt-7" aria-live="polite">
              {state === "app" ? <><p className="flex items-center gap-3 text-[19px] font-bold"><span className="grid size-9 place-items-center rounded-full bg-[#FFC93C] text-[#14201A]"><Check className="size-5" strokeWidth={3} /></span>Ilova o&apos;rnatilgan</p><Link href={own ? "/kabinet" : "/kirish"} className={cn(big, "mt-5 bg-[#FFC93C] text-[#14201A]")}>Panelni ochish</Link></>
                : state === "ready" ? <button type="button" data-ornat onClick={async () => setNo(!(await askInstall()))} className={cn(big, "w-full bg-[#FFC93C] text-[#14201A] sm:w-auto")}><Download className="size-6" />Ilovani o&apos;rnatish</button>
                : <a href="#qanday" className={cn(big, "w-full bg-[#FFC93C] text-[#14201A] sm:w-auto")}>{state === "ios" ? "iPhone'ga qo'shish yo'li" : "O'rnatish yo'li"}</a>}
              {no && state !== "app" ? <p className="mt-4 max-w-[440px] text-[16.5px] font-semibold text-white/90">Bekor qilindi. Keyin fikringiz o&apos;zgarsa, pastdagi yo&apos;l bilan ham o&apos;rnatasiz.</p> : null}
            </div>
          </div>
          <div className="mx-auto h-[330px] w-[300px] overflow-hidden rounded-t-[46px] border-x-[9px] border-t-[9px] border-[#14201A] bg-white lg:h-[520px] lg:w-[340px]"><img src="/design/panel/kiyim.webp" width={644} height={1080} alt="Telefondagi buyurtmalar paneli" className="block w-full" /></div>
        </div>
      </section>
      <section id="qanday" className="scroll-mt-20 bg-white py-14 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 className="text-[31px] dsp font-black tracking-[-0.045em] sm:text-[42px]">Qurilmangizga qarab o&apos;rnating</h2>
          <div className="mt-7 grid gap-x-12 gap-y-9 md:grid-cols-3">
            {HOW.map(([name, steps]) => <div key={name}><h3 className="border-b-2 border-[#14201A] pb-3 text-[22px] font-extrabold tracking-[-0.03em]">{name}</h3><ol className="mt-1">{steps.map((step, index) => <li key={step} className="grid grid-cols-[34px_minmax(0,1fr)] border-b border-[#E3ECE8] py-3.5 text-[17.5px] font-medium leading-[1.42]"><b className="text-[22px] dsp font-black leading-[1.2] text-[#0B5A3C]">{index + 1}</b><span>{step}</span></li>)}</ol></div>)}
          </div>
          <p className="mt-9 max-w-[720px] text-[17px] font-medium leading-[1.5]" style={soft}>Havola Telegram yoki Instagram ichida ochilgan bo&apos;lsa, avval uni Safari yoki Chrome&apos;da oching. iPhone&apos;da ilovani birinchi marta ochganda hisobingizga yana bir marta kirasiz.</p>
        </div>
      </section>
    </div>
  );
}

const KEY = "ss-ilova-keyin";
/** One quiet offer on the panel; closed once, it stays away for a month. */
export function InstallHint({ hold }: { hold?: boolean }) {
  const state = useInstall();
  const { own, online } = useApp();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (hold || !own || !online || (state !== "ready" && state !== "ios")) return;
    let later = 0;
    try { later = Number(localStorage.getItem(KEY)) || 0; } catch { /* xotira yopiq */ }
    if (Date.now() < later) return;
    const timer = window.setTimeout(() => setShow(true), 4000);
    return () => window.clearTimeout(timer);
  }, [own, online, state, hold]);
  const close = () => { setShow(false); try { localStorage.setItem(KEY, String(Date.now() + 30 * 86_400_000)); } catch { /* xotira yopiq */ } };
  if (hold || !show || (state !== "ready" && state !== "ios")) return null;
  return (
    <aside aria-label="Ilovani o'rnatish" data-ilova-taklif className="fixed inset-x-3 bottom-[calc(96px+env(safe-area-inset-bottom))] z-[45] rounded-[22px] border border-[#E3ECE8] bg-white p-4 text-[#14201A] shadow-[0_20px_50px_rgba(19,81,52,.24)] md:inset-x-auto md:bottom-6 md:right-6 md:w-[380px]">
      <div className="flex items-start gap-3.5">
        <LogoMark size={52} />
        <div className="min-w-0 flex-1 pr-8"><b className="block text-[18px] font-extrabold leading-tight tracking-[-0.03em]">Panelni ilova qilib qo&apos;ying</b>
          {state === "ios" ? <p className="mt-1.5 text-[15.5px] font-medium leading-[1.5]" style={soft}>Safari&apos;da <Share aria-label="Ulashish" className="mx-0.5 inline size-[18px] -translate-y-0.5" /> ni, keyin <span className="whitespace-nowrap"><Plus aria-hidden className="mr-0.5 inline size-[16px] -translate-y-px" />Bosh ekranga qo&apos;shish</span>ni bosing. Shunda buyurtma kelsa, telefoningizga xabar boradi.</p> : <p className="mt-1 text-[15.5px] font-medium leading-snug" style={soft}>Bosh ekrandan bir bosishda ochiladi.</p>}
        </div>
      </div>
      <button type="button" onClick={close} aria-label="Yopish" className="absolute right-2 top-2 grid size-11 place-items-center rounded-full text-[#5C6C65] hover:bg-[#F3F8F6]"><X className="size-5" /></button>
      {state === "ready" ? <button type="button" data-ornat onClick={async () => { await askInstall(); close(); }} className="mt-3.5 flex h-[50px] w-full items-center justify-center gap-2.5 rounded-[14px] bg-[#0B5A3C] text-[17px] font-bold text-white hover:brightness-110"><Download className="size-5" />O&apos;rnatish</button> : null}
    </aside>
  );
}

/** Inside the app there is no browser "back", so the owner's own site gets a way back to the panel. */
export function AppBack() {
  const state = useInstall();
  const { own } = useApp();
  return state === "app" && own ? <Link href="/kabinet" className="fixed left-3 top-[calc(12px+env(safe-area-inset-top))] z-[70] flex h-11 items-center rounded-full bg-[#14201A] px-4 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(25,41,34,.35)]">Panelga qaytish</Link> : null;
}
