"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Check, ChevronDown, Crown, Globe, Globe2, Rocket, Send, ShoppingCart, Store } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { PLANS, som, yearlyPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useApp } from "@/lib/data/store";

const faqs = [
  { q: "Tarifni keyinroq o'zgartira olamanmi?", a: "Ha. Kabinetdagi Tarif bo'limidan istalgan vaqtda o'tasiz." },
  { q: "O'z domenimni ulash qanday ishlaydi?", a: "Biznes va Pro da DNS yozuvlarini qo'yasiz. SSL avtomatik ulanadi." },
  { q: "Hozir to'lov qilish kerakmi?", a: "Yo'q. Onlayn to'lov (Click, Payme) hali ulanmagan: saytni yaratish, sinab ko'rish va internetga chiqarish hozir bepul. To'lov ulangach, tanlagan tarifingiz uchun to'lov so'raladi." },
  { q: "Saytni necha kunda ishga tushiraman?", a: "Shablon va ma'lumotlar tayyor bo'lsa, o'sha kuniyoq." },
  { q: "Texnik yordam ko'rsatasizmi?", a: "Ha, chat va Telegram orqali." },
];

const icons = [Rocket, Store, Crown];
const blurbs = ["Kichik biznes uchun qulay yechim", "Ko'pchilik bizneslar uchun eng maqbul", "Katta bizneslar uchun to'liq imkoniyat"];

const compare = [
  { icon: Globe, label: "Saytlar soni", cells: ["1 ta", "3 ta", "10 ta"] },
  { icon: Box, label: "Mahsulotlar (yoki xizmatlar)", cells: ["50 tagacha", "500 tagacha", "Cheksiz"] },
  { icon: Globe2, label: "O'z domeni ulash", cells: [false, true, true] },
  { icon: ShoppingCart, label: "Buyurtmalar paneli", cells: [true, true, true] },
  { icon: Send, label: "Telegram xabarnoma (tez orada)", cells: [false, true, true] },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const router = useRouter();
  const { setPlan } = useApp();

  return (
    <MarketingShell>
      <div className="mx-auto max-w-[1210px] px-5 pb-5 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4 px-3">
          <div>
            <h1 className="text-[36px] font-extrabold leading-tight text-ink">Tariflar</h1>
            <p className="text-[14.5px] text-muted">Biznesingiz ehtiyojiga mos tarifni tanlang va o&apos;z saytingizni bugunoq ishga tushiring.</p>
            <p className="mt-1 text-[14px] font-semibold text-success">Hozir bepul: onlayn to&apos;lov hali ulanmagan, sayt yaratish va chiqarish uchun pul olinmaydi.</p>
          </div>
          <div className="inline-flex items-center gap-1">
            <button onClick={() => setYearly(false)} className={cn("h-[33px] rounded-[11px] px-7 text-[13.5px] font-semibold", !yearly ? "bg-primary text-white" : "border border-line bg-white text-ink")}>Oylik</button>
            <button onClick={() => setYearly(true)} className={cn("h-[33px] rounded-[11px] px-7 text-[13.5px] font-semibold", yearly ? "bg-primary text-white" : "border border-line bg-white text-ink")}>Yillik</button>
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-[12px] font-bold text-emerald-700">−20%</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
          {PLANS.map((plan, index) => {
            const price = yearly ? yearlyPrice(plan.monthly) : plan.monthly;
            const Icon = icons[index];
            const features: { bold: string; text: string; off?: boolean }[] = [
              { bold: plan.sites.split(" ")[0], text: plan.popular ? "tagacha sayt" : "ta sayt" },
              { bold: plan.products.split(" ")[0], text: plan.products.startsWith("Cheksiz") ? "mahsulot (yoki xizmat)" : "tagacha mahsulot (yoki xizmat)" },
              { bold: "O'z domeni", text: plan.domain ? "(bepul ulash)" : "— Biznes tarifidan", off: !plan.domain },
              { bold: plan.id === "pro" ? "Kengaytirilgan" : "Buyurtmalar", text: plan.id === "pro" ? "buyurtmalar paneli" : "paneli" },
              { bold: "Telegram", text: plan.telegram ? "xabarnoma (tez orada)" : "xabarnoma — Biznes tarifidan", off: !plan.telegram },
            ];
            return (
              <article
                key={plan.id}
                className={cn(
                  "relative rounded-[18px] border bg-white p-5 pb-[18px]",
                  plan.popular ? "border-primary bg-[linear-gradient(180deg,#fff,#eef4ff)] shadow-[0_14px_36px_rgba(0,96,255,0.12)]" : "border-line shadow-sm",
                )}
              >
                {plan.popular ? <span className="absolute right-4 top-3.5 rounded-full bg-[linear-gradient(180deg,#1f7bff,#0052ee)] px-3 py-1 text-[12px] font-semibold text-white">Ommabop</span> : null}
                <div className="flex items-center gap-4">
                  <span className="grid size-[46px] shrink-0 place-items-center rounded-[12px] bg-[#e6efff] text-primary"><Icon className="size-6" /></span>
                  <div>
                    <h2 className="text-[18px] font-bold text-ink">{plan.name}</h2>
                    <p className="text-[12.5px] text-muted">{blurbs[index]}</p>
                  </div>
                </div>
                <div className="mt-3 text-[28px] font-extrabold tracking-tight text-ink">
                  {som(price, false)} so&apos;m <span className="text-[15px] font-medium text-muted">/ oy</span>
                </div>
                <ul className="mt-2.5 space-y-[9px] text-[13.5px] text-body">
                  {features.map((feature) => (
                    <li key={feature.bold} className={cn("flex items-center gap-3.5", feature.off && "text-slate-400")}>
                      {feature.off ? <span className="w-4 text-center">—</span> : <Check className="size-4 text-success" strokeWidth={3} />}
                      <span><b className={cn("font-semibold", !feature.off && "text-ink")}>{feature.bold}</b> {feature.text}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setPlan(plan.id);
                    router.push("/boshlash");
                  }}
                  className={cn("mt-4 h-[38px] w-full rounded-[9px] text-[14.5px] font-semibold", plan.popular ? "bg-primary text-white" : "border border-[#bccadf] bg-white text-ink hover:bg-slate-50")}
                >
                  Tanlash
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.22fr_1fr]">
          <section className="rounded-[18px] border border-line bg-white p-5 shadow-sm">
            <h2 className="text-[18px] font-bold text-ink">Tariflar taqqoslanishi</h2>
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full min-w-[460px] text-[13px]">
                <thead>
                  <tr className="bg-[#f3f6fd] text-ink">
                    <th className="rounded-l-lg px-3 py-2 text-left font-semibold">Imkoniyatlar</th>
                    {PLANS.map((plan) => (
                      <th key={plan.id} className={cn("w-[19%] py-2 text-center font-semibold last:rounded-r-lg", plan.popular && "bg-[#e0ecff] text-primary")}>{plan.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compare.map((row) => (
                    <tr key={row.label} className="border-b border-[#eaf0f8] last:border-0">
                      <td className="px-3 py-[9px] text-ink"><span className="inline-flex items-center gap-3"><row.icon className="size-4 text-body" /> {row.label}</span></td>
                      {row.cells.map((cell, index) => (
                        <td key={index} className={cn("text-center font-medium text-ink", index === 1 && "bg-[#edf4ff]")}>
                          {cell === true ? <Check className="mx-auto size-4 text-success" strokeWidth={3} /> : cell === false ? <span className="text-slate-300">—</span> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="rounded-[18px] border border-line bg-white p-5 shadow-sm">
            <h2 className="text-[18px] font-bold text-ink">Ko&apos;p beriladigan savollar (FAQ)</h2>
            <div className="mt-3 space-y-1.5">
              {faqs.map((item, index) => (
                <button key={item.q} onClick={() => setOpen(open === index ? null : index)} className="block w-full rounded-[9px] border border-line bg-white px-4 py-[8.5px] text-left hover:border-[#bccadf]">
                  <span className="flex items-center justify-between text-[13.5px] font-medium text-ink">
                    {item.q} <ChevronDown className={cn("size-4 transition", open === index && "rotate-180")} />
                  </span>
                  {open === index ? <span className="mt-1 block text-[13px] text-muted">{item.a}</span> : null}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MarketingShell>
  );
}
