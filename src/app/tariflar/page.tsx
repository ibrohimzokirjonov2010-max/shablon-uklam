"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Crown, Rocket, Store } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { PLANS, som, yearlyPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";

const faqs = [
  { q: "Tarifni keyinroq o'zgartira olamanmi?", a: "Ha. Kabinetdagi Tarif bo'limidan istalgan vaqtda o'tasiz." },
  { q: "O'z domenimni ulash qanday ishlaydi?", a: "Biznes va Pro da DNS yozuvlarini qo'yasiz. SSL avtomatik ulanadi." },
  { q: "To'lovni qanday amalga oshirish mumkin?", a: "Click, Payme yoki Uzum." },
  { q: "Saytni necha kunda ishga tushiraman?", a: "Shablon va ma'lumotlar tayyor bo'lsa, o'sha kuniyoq." },
  { q: "Texnik yordam ko'rsatasizmi?", a: "Ha, chat va Telegram orqali." },
];

const icons = [Rocket, Store, Crown];
const blurbs = [
  "Kichik biznes uchun qulay yechim",
  "Ko'pchilik bizneslar uchun eng maqbul",
  "Katta bizneslar uchun to'liq imkoniyat",
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const router = useRouter();
  const { setPlan } = useApp();

  return (
    <MarketingShell>
      <div className="mx-auto max-w-[1120px] px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[40px] font-bold tracking-tight text-ink">Tariflar</h1>
            <p className="mt-1 text-body">Biznesingiz ehtiyojiga mos tarifni tanlang va o&apos;z saytingizni bugunoq ishga tushiring.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
            <button onClick={() => setYearly(false)} className={cn("h-9 rounded-full px-4 text-sm font-medium", !yearly && "bg-primary text-white")}>Oylik</button>
            <button onClick={() => setYearly(true)} className={cn("h-9 rounded-full px-4 text-sm font-medium", yearly && "bg-primary text-white")}>Yillik</button>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">−20%</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan, index) => {
            const price = yearly ? yearlyPrice(plan.monthly) : plan.monthly;
            const Icon = icons[index];
            return (
              <article key={plan.id} className={cn("relative rounded-[20px] border bg-white p-6 shadow-sm", plan.popular ? "border-primary bg-primary-soft/40 shadow-md" : "border-line")}>
                {plan.popular ? <span className="absolute right-4 top-4 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-primary shadow-sm">Ommabop</span> : null}
                <Icon className={cn("size-6", plan.popular ? "text-primary" : "text-ink")} />
                <h2 className="mt-3 text-xl font-bold text-ink">{plan.name}</h2>
                <p className="text-sm text-muted">{blurbs[index]}</p>
                <div className="mt-4 text-[28px] font-bold tracking-tight text-ink">{som(price, false)} <span className="text-sm font-medium text-muted">so&apos;m / oy</span></div>
                <ul className="mt-4 space-y-2 text-sm text-body">
                  {[plan.sites, plan.products, plan.domain ? "O'z domeni (bepul ulash)" : "O'z domeni (keyingi tarif)", "Buyurtmalar paneli", plan.telegram ? "Telegram xabarnoma" : "Telegram xabarnoma"].map((feature) => (
                    <li key={feature} className="flex items-center gap-2"><Check className="size-4 text-success" /> {feature}</li>
                  ))}
                </ul>
                <button
                  onClick={() => { setPlan(plan.id); router.push("/boshlash"); }}
                  className={cn("mt-6 h-11 w-full rounded-xl text-sm font-semibold", plan.popular ? "bg-primary text-white" : "border border-line bg-white")}
                >
                  Tanlash
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <section className="rounded-[20px] border border-line bg-white p-5">
            <h2 className="font-semibold text-ink">Tariflar taqqoslanishi</h2>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-muted">
                  <th className="py-2">Imkoniyatlar</th>
                  {PLANS.map((plan) => <th key={plan.id} className={cn("py-2", plan.popular && "text-primary")}>{plan.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Saytlar soni", "1 ta", "3 ta", "10 ta"],
                  ["Mahsulotlar", "50 tagacha", "500 tagacha", "Cheksiz"],
                  ["O'z domeni", "—", "✓", "✓"],
                  ["Buyurtmalar paneli", "✓", "✓", "✓"],
                  ["Telegram xabarnoma", "—", "✓", "✓"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-line">
                    {row.map((cell, i) => <td key={i} className={cn("py-2.5", i === 2 && "bg-primary-soft/50")}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="rounded-[20px] border border-line bg-white p-5">
            <h2 className="font-semibold text-ink">Ko&apos;p beriladigan savollar (FAQ)</h2>
            <div className="mt-2">
              {faqs.map((item, index) => (
                <button key={item.q} onClick={() => setOpen(open === index ? null : index)} className="block w-full border-b border-line py-3 text-left">
                  <span className="flex items-center justify-between text-sm font-medium text-ink">{item.q} <ChevronDown className={cn("size-4 text-muted", open === index && "rotate-180")} /></span>
                  {open === index ? <span className="mt-1 block text-sm text-muted">{item.a}</span> : null}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MarketingShell>
  );
}
