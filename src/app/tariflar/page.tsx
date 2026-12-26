"use client";

import { useRouter } from "next/navigation";
import { Check, Minus, Plus } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { Pricing } from "@/components/pricing";
import { PLANS, som } from "@/lib/format";
import { useApp } from "@/lib/data/store";
import type { PlanId } from "@/lib/data/types";
import { patchWizard } from "@/lib/wizard";
import { PAY_LATER, usePayOn } from "@/lib/pay-on";
import { cn } from "@/lib/cn";

const ROWS: [string, (string | boolean)[]][] = [
  ["Mahsulot yoki xizmat", ["30 tagacha", "300 tagacha", "Cheksiz"]],
  ["Yo'nalishga mos tayyor dizaynlar", [true, true, true]],
  ["Telefon, manzil, ish vaqti, ijtimoiy tarmoqlar", [true, true, true]],
  ["Himoyalangan havola (https)", [true, true, true]],
  ["Savat va buyurtma yoki kun va soatga yozilish", [false, true, true]],
  ["O'lcham, hajm va porsiya tanlash", [false, true, true]],
  ["Yetkazib berish hududi va narxi", [false, true, true]],
  ["Aksiya va promokodlar", [false, true, true]],
  ["Boshqaruv panelining birinchi oyi", [false, "Sovg'a", "Sovg'a"]],
  ["100 tagacha mahsulotni biz kiritamiz", [false, false, true]],
  ["O'z domeningizni biz ulab beramiz", [false, false, true]],
  ["Panelni ishlatishni o'rgatamiz", [false, false, true]],
];

const FAQ: [string, string][] = [
  ["Keyin boshqa turga o'ta olamanmi?", "Ha. Kichigidan kattasiga o'tsangiz, faqat orasidagi farqni to'laysiz."],
  ["Panelsiz ishlatsam bo'ladimi?", "Ha. Vizitka turida panel kerak emas, oylik to'lov ham yo'q. Mijoz sizga qo'ng'iroq qiladi."],
  ["Oylik to'lovni to'xtatsam nima bo'ladi?", "Sayt ochiq qoladi, mijoz narxlarni ko'radi va qo'ng'iroq qiladi. Saytdan buyurtma olish, mijozlar ro'yxati va hisobot to'xtab turadi."],
  ["Domen narxi kiradimi?", "Yo'q. Domenni o'z nomingizga alohida sotib olasiz, biz saytingizga ulab beramiz. Domensiz ham saytingizning o'z havolasi bo'ladi."],
  ["Hozir pul to'laymanmi?", "Yo'q. Onlayn to'lov hali ulanmagan, shuning uchun hammasi bepul. Narxlar to'lov ulangandan keyin ishlaydi."],
];

export default function PricingPage() {
  const router = useRouter();
  const { own, setPlan } = useApp();
  const payOn = usePayOn();
  const start = (plan: PlanId) => { setPlan(plan); patchWizard({ plan }); router.push(own ? "/boshlash" : "/royxatdan-otish"); };
  const h2 = "text-balance dsp text-[37px] font-black leading-[1.02] sm:text-[56px]";
  return (
    <MarketingShell>
      <div className="lp brend bg-white text-[#14201A]">
        <div className="mx-auto w-full max-w-[1240px] px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
          <h1 className="max-w-[820px] text-balance dsp text-[50px] font-black leading-[0.96] sm:text-[84px]">Saytni bir marta olasiz, panelni oyma-oy yuritasiz</h1>
          <p className="mb-12 mt-4 max-w-[640px] text-[19px] font-medium leading-[1.45] text-[#5C6C65]">Turini tanlang, qancha to&apos;lashingiz chekda chiqadi.</p>
          <Pricing start={start} />

          <h2 className={cn(h2, "mt-24")}>Uch tur yonma-yon</h2>
          <div className="relative mt-8">
            <table className="w-full border-collapse text-[17px] max-sm:block">
              <thead className="max-sm:block"><tr className="max-sm:grid max-sm:grid-cols-3 border-b-2 border-[#14201A] text-left align-bottom"><th scope="col" className="pb-4 pr-4 font-bold max-sm:hidden">Saytda nima bor</th>{PLANS.map((plan) => <th key={plan.id} scope="col" className="w-[19%] pb-4 dsp font-black max-sm:w-auto sm:pl-3"><span className="block text-[21px]">{plan.name}</span><span className="text-[14px] font-semibold tabular-nums sm:text-[15.5px] text-[#5C6C65]">{som(plan.once)}</span></th>)}</tr></thead>
              <tbody className="max-sm:block">{ROWS.map(([label, cells]) => <tr key={label} className="max-sm:grid max-sm:grid-cols-3 border-b border-[#DDE6E2]"><th scope="row" className="pr-4 pt-4 text-left font-semibold max-sm:col-span-3 sm:py-4">{label}</th>{cells.map((cell, index) => <td key={index} className="pb-4 pt-2 font-bold sm:py-4 sm:pl-3">{cell === true ? <><Check aria-hidden className="size-6 text-[#0B5A3C]" strokeWidth={3} /><span className="sr-only">bor</span></> : cell === false ? <><Minus aria-hidden className="size-5 text-[#ABB7B1]" /><span className="sr-only">yo&apos;q</span></> : cell}</td>)}</tr>)}</tbody>
            </table>
          </div>

          <div className="mt-24 grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
            <h2 className={h2}>To&apos;lov haqida savollar</h2>
            <div className="border-t-2 border-[#14201A]">
              {FAQ.map(([q, text]) => [q, payOn && q.startsWith("Hozir pul") ? PAY_LATER : text]).map(([q, a]) => <details key={q} className="group border-b border-[#D0DDD7]"><summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[20px] font-extrabold [&::-webkit-details-marker]:hidden">{q}<Plus className="size-6 shrink-0 text-[#0B5A3C] transition-transform group-open:rotate-45" strokeWidth={2.5} /></summary><p className="max-w-[660px] pb-6 text-[18px] font-medium leading-[1.5] text-[#5C6C65]">{a}</p></details>)}
            </div>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
