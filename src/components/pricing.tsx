"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PANEL, PLANS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import type { PlanId } from "@/lib/data/types";
import { PAY_LATER, usePayOn } from "@/lib/pay-on";
import { PayPanel } from "./pay-panel";
import { cn } from "@/lib/cn";

/**
 * Two different things are paid for, so they are shown apart: the site is bought once, the panel works
 * every month. The till receipt on the right adds them up, so nobody has to do the sum in their head.
 */

const soft = "text-[#5C6C65]";

export function Pricing({ start }: { start: (plan: PlanId) => void }) {
  const [plan, setPlan] = useState<PlanId>("biznes");
  const [yearly, setYearly] = useState(false);
  const payOn = usePayOn();
  const site = PLANS.find((one) => one.id === plan)!;
  const line = "flex items-baseline justify-between gap-4";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 max-lg:max-w-[720px] lg:gap-y-12 lg:grid-cols-[minmax(0,1fr)_400px]">
        <fieldset className="min-w-0">
          <legend className="dsp text-[29px] font-black sm:text-[36px]">Sayt: bir marta to&apos;laysiz</legend>
          <div className="mt-5 grid gap-3">
            {PLANS.map((one) => {
              const on = plan === one.id;
              return (
                <label key={one.id} className={cn("block cursor-pointer rounded-[10px] border-2 px-4 py-5 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-[#0B5A3C] sm:p-6", on ? "border-[#0B5A3C] bg-[#F6F9F8]" : "border-[#E3EDE8] bg-white hover:border-[#BFD4CA]")}>
                  <input type="radio" name="sayt-turi" value={one.id} checked={on} onChange={() => setPlan(one.id)} className="sr-only" />
                  <span className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                    <span className="flex items-center gap-3 self-center"><span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-2", on ? "border-[#0B5A3C] bg-[#0B5A3C] text-white" : "border-[#C0CDC7]")}>{on ? <Check className="size-4" strokeWidth={4} /> : null}</span><b className="dsp text-[28px] font-black sm:text-[32px]">{one.name}</b></span>
                    <b className="whitespace-nowrap dsp text-[28px] font-black sm:text-[32px] tabular-nums">{som(one.once)}</b>
                  </span>
                  <span className={cn("mt-2 block text-[17.5px] font-medium leading-[1.4]", soft)}>{one.text}</span>
                  <span className={cn("mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2", !on && "max-sm:hidden")}>
                    {one.list.map((text) => <span key={text} className="flex gap-2.5 text-[16.5px] font-semibold leading-[1.35]"><Check className="mt-0.5 size-[18px] shrink-0 text-[#0B5A3C]" strokeWidth={3.5} />{text}</span>)}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <section className="order-last min-w-0 lg:order-none lg:col-start-1">
          <h3 className="dsp text-[29px] font-black sm:text-[36px]">Boshqaruv paneli: har oy to&apos;laysiz</h3>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1"><b className="dsp text-[42px] font-black leading-none tabular-nums text-[#0B5A3C] sm:text-[54px]">{som(PANEL.monthly)} / oy</b><span className="text-[17.5px] font-semibold">yiliga bir marta to&apos;lansa {som(PANEL.yearly)} / oy</span></p>
          <p className={cn("mt-2 max-w-[620px] text-[17.5px] font-medium leading-[1.45]", soft)}>Buyurtma yoki qabul oladigan saytlar uchun. Narxi bitta, hamma imkoniyat ichida.</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 border-t-2 border-[#14201A] sm:gap-x-8">
            {PANEL.list.map(([title, text]) => <li key={title} className="border-b border-[#DDE6E2] py-3 sm:py-4"><b className="block text-[17px] font-extrabold leading-tight sm:text-[18.5px]">{title}</b><span className={cn("mt-0.5 block text-[16.5px] max-sm:hidden font-medium leading-[1.4]", soft)}>{text}</span></li>)}
          </ul>
          <p className="mt-5 max-w-[640px] border-l-4 border-[#FFC93C] sm:mt-6 pl-5 text-[17px] font-medium leading-[1.45]"><b className="font-extrabold">Panelni to&apos;xtatsangiz, saytingiz yopilmaydi.</b> <span className="max-sm:hidden">Mijoz narxlarni ko&apos;radi va qo&apos;ng&apos;iroq qiladi.</span> Saytdan buyurtma olish, mijozlar ro&apos;yxati va hisobot esa to&apos;xtab turadi.</p>
        </section>

      <aside className="max-lg:order-2 lg:sticky lg:top-[92px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <div className="lp-shadow"><div className="lp-receipt bg-[#FFFDF6] px-5 pb-9 pt-8 min-[380px]:px-6 sm:px-7">
          <h3 className="text-center text-[22px] dsp font-black">Sizning hisobingiz</h3>
          {site.panel ? (
            <div role="group" aria-label="Panel uchun to'lov" className="mt-5 grid grid-cols-2 gap-1 rounded-[8px] bg-[#F2F7F5] p-1">
              {([[false, "Oyma-oy"], [true, "Yiliga bir marta"]] as const).map(([value, label]) => <button key={label} type="button" aria-pressed={yearly === value} onClick={() => setYearly(value)} className={cn("min-h-11 rounded-[6px] px-1 text-[14.5px] min-[380px]:text-[15.5px] font-bold", yearly === value ? "bg-[#0B5A3C] text-white" : "text-[#5C6C65] hover:bg-white/70")}>{label}</button>)}
            </div>
          ) : null}
          <div aria-live="polite" className="mt-6 space-y-3 text-[17px] font-semibold tabular-nums">
            <p className={line}><span>&quot;{site.name}&quot; sayti</span><span className="whitespace-nowrap">{som(site.once)}</span></p>
            {site.panel ? <p className={line}><span>Panel, 1-oy</span><span className="whitespace-nowrap font-extrabold text-[#12652F]">sovg&apos;a</span></p> : null}
            {site.panel && yearly ? <p className={line}><span>Panel, 12 oy</span><span className="whitespace-nowrap">{som(PANEL.yearly * 12)}</span></p> : null}
            <p className={cn(line, "border-t-2 border-dashed border-[#D0DDD7] pt-4 text-[20px] dsp font-black")}><span>Boshida jami</span><span className="whitespace-nowrap">{som(site.once + (site.panel && yearly ? PANEL.yearly * 12 : 0))}</span></p>
            <p className={cn(line, soft)}>{!site.panel ? <span>Keyin oylik to&apos;lov yo&apos;q</span> : yearly ? <span>Oyiga {som(PANEL.yearly)} dan tushadi</span> : <><span>2-oydan boshlab</span><span className="whitespace-nowrap">{som(PANEL.monthly)} / oy</span></>}</p>
          </div>
          {site.panel && !yearly ? <p className={cn("mt-4 text-[15.5px] font-medium leading-[1.4]", soft)}>Yiliga bir marta to&apos;lasangiz, oyiga {som(PANEL.yearly)} dan tushadi: yilda {som((PANEL.monthly - PANEL.yearly) * 12)} tejaysiz.</p> : null}
          <div className="mt-6 rounded-[8px] bg-[#DDF5E4] px-5 py-4 text-[#0F4F25]"><b className="block text-[21px] dsp font-black">Hozir: 0 so&apos;m</b><span className="text-[16px] font-medium leading-[1.4]">{payOn ? PAY_LATER : "Onlayn to'lov hali ulanmagan. Bu narxlar ulangandan keyin ishlaydi."}</span></div>
          <button type="button" onClick={() => start(plan)} className="mt-4 min-h-[58px] w-full rounded-[8px] bg-[#FFC93C] px-6 text-[18px] font-extrabold text-[#14201A] hover:brightness-105">Bepul boshlash</button>
        </div></div>
      </aside>
    </div>
  );
}

/** "Tarif" of every panel: paying by card, or the coming prices while payments are not connected. */
export function PanelBilling() {
  const { account } = useApp();
  const payOn = usePayOn();
  const site = PLANS.find((one) => one.id === account.plan) ?? PLANS[0];
  const row = "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[#E6E9F2] py-4";
  if (payOn) return <div className="mx-auto max-w-[720px] px-4 py-6 text-[#141833] sm:px-6"><h1 className="text-[30px] dsp font-black">Tarif</h1><PayPanel /></div>;
  return (
    <div className="mx-auto max-w-[820px] px-4 py-6 text-[#141833] sm:px-6">
      <h1 className="text-[30px] dsp font-black">Tarif</h1>
      <section className="mt-4 rounded-[10px] bg-[#DDF5E4] p-5 text-[#0F4F25] sm:p-6"><b className="block text-[24px] dsp font-black">Hozir hammasi bepul</b><p className="mt-1 text-[17px] font-medium leading-[1.45]">Onlayn to&apos;lov hali ulanmagan. Sayt ham, boshqaruv paneli ham to&apos;lovsiz ishlaydi.</p></section>
      <section className="mt-4 rounded-[10px] bg-white p-5 shadow-[0_3px_16px_rgba(30,50,120,.07)] sm:p-6">
        <h2 className="text-[20px] font-extrabold">To&apos;lov ulangandan keyingi narxlar</h2>
        <div className={cn(row, "mt-1")}><span className="text-[17px]"><b>&quot;{site.name}&quot; sayti</b><span className="block text-[15.5px] text-[#4A5170]">Bir marta to&apos;lanadi</span></span><b className="text-[20px] tabular-nums">{som(site.once)}</b></div>
        {site.panel ? <div className={row}><span className="text-[17px]"><b>Boshqaruv paneli</b><span className="block text-[15.5px] text-[#4A5170]">Birinchi oyi sovg&apos;a. Yiliga bir marta to&apos;lansa, oyiga {som(PANEL.yearly)}</span></span><b className="text-[20px] tabular-nums">{som(PANEL.monthly)} / oy</b></div> : <p className="py-4 text-[16.5px] text-[#4A5170]">Bu tur uchun oylik to&apos;lov yo&apos;q. Saytdan buyurtma olmoqchi bo&apos;lsangiz, &quot;{PLANS[1].name}&quot; turiga o&apos;tasiz.</p>}
        <Link href="/tariflar" className="mt-5 inline-flex min-h-[50px] items-center rounded-[8px] bg-[#EFF5F2] px-6 text-[16.5px] font-bold text-[#1D7C50]">Narxlarni solishtirish</Link>
      </section>
    </div>
  );
}
