"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Crown } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { PLANS, som, yearlyPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";

const faqs = [
  { q: "Tarifni keyin o'zgartira olamanmi?", a: "Ha. Kabinetdagi Tarif bo'limidan istalgan vaqtda yuqori yoki past tarifga o'tasiz. Farq keyingi to'lovda hisoblanadi." },
  { q: "Bepul sinov bormi?", a: "Ha, 14 kun. Karta bog'lash shart emas — sinov tugagach o'zingiz tanlaysiz." },
  { q: "O'z domenimni ulash mumkinmi?", a: "Biznes va Pro tariflarida. DNS yozuvlarini qo'yasiz, SSL avtomatik ulanadi." },
  { q: "To'lov qanday o'tadi?", a: "Click, Payme yoki Uzum. Chek kabinetingizda saqlanadi." },
  { q: "Mahsulot limiti tugasa-chi?", a: "Yangi mahsulot qo'shish to'xtaydi, mavjud sayt ishlayveradi. Tarifni yangilasangiz davom etasiz." },
];

const rows = [
  ["Saytlar", "1", "3", "10"],
  ["Mahsulotlar", "50", "500", "Cheksiz"],
  ["O'z domeni", "—", "Ha", "Ha"],
  ["Buyurtmalar paneli", "Ha", "Ha", "Ha"],
  ["Telegram xabarnoma", "—", "Ha", "Ha"],
  ["Jamoa", "1", "3", "10"],
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState(0);
  const router = useRouter();
  const { setPlan } = useApp();

  return (
    <MarketingShell>
      <div className="mx-auto max-w-[1100px] px-6 py-12">
        <div className="text-center">
          <h1 className="text-[40px] font-bold tracking-tight text-ink">Tariflar</h1>
          <p className="mt-2 text-body">Oylik yoki yillik. Yillik to&apos;lovda 2 oy tekinga.</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white p-1">
            <button onClick={() => setYearly(false)} className={cn("h-9 rounded-full px-4 text-sm font-medium", !yearly ? "bg-primary text-white" : "text-body")}>Oylik</button>
            <button onClick={() => setYearly(true)} className={cn("h-9 rounded-full px-4 text-sm font-medium", yearly ? "bg-primary text-white" : "text-body")}>Yillik</button>
            <span className="mr-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">−20%</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = yearly ? yearlyPrice(plan.monthly) : plan.monthly;
            return (
              <article
                key={plan.id}
                className={cn(
                  "relative rounded-2xl border bg-white p-6 shadow-sm",
                  plan.popular ? "border-primary shadow-md ring-1 ring-primary" : "border-line",
                )}
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    <Crown className="size-3" /> Ommabop
                  </span>
                ) : null}
                <h2 className="text-xl font-semibold text-ink">{plan.name}</h2>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-[32px] font-bold tracking-tight text-ink">{som(price, false)}</span>
                  <span className="mb-1 text-sm text-muted">so&apos;m / oy</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-body">
                  {[plan.sites, plan.products, plan.domain ? "O'z domeni" : "Sayt Studio manzili", "Buyurtmalar paneli", plan.telegram ? "Telegram xabarnoma" : "Telegram — keyingi tarifda"].map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" /> {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setPlan(plan.id);
                    router.push("/boshlash");
                  }}
                  className={cn(
                    "mt-6 h-11 w-full rounded-[10px] text-sm font-semibold",
                    plan.popular ? "bg-primary text-white" : "border border-line bg-white text-ink",
                  )}
                >
                  Tanlash
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-ink">
              <tr>
                <th className="px-5 py-3 font-semibold">Imkoniyat</th>
                {PLANS.map((plan) => (
                  <th key={plan.id} className={cn("px-5 py-3 font-semibold", plan.popular && "bg-primary-soft")}>{plan.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t border-line">
                  {row.map((cell, index) => (
                    <td key={index} className={cn("px-5 py-3", index === 2 && "bg-primary-soft/60", index === 0 && "font-medium text-ink")}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mx-auto mt-12 max-w-[760px]">
          <h2 className="mb-4 text-center text-2xl font-bold text-ink">Savol-javob</h2>
          {faqs.map((item, index) => (
            <button
              key={item.q}
              onClick={() => setOpen(open === index ? -1 : index)}
              className="block w-full border-b border-line py-4 text-left"
            >
              <div className="flex items-center justify-between gap-4 font-medium text-ink">
                {item.q}
                <ChevronDown className={cn("size-4 text-muted transition", open === index && "rotate-180")} />
              </div>
              {open === index ? <p className="mt-2 text-sm leading-relaxed text-body">{item.a}</p> : null}
            </button>
          ))}
        </div>
      </div>
    </MarketingShell>
  );
}
