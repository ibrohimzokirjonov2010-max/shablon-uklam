import Link from "next/link";
import { MarketingShell } from "@/components/marketing";

const items = [
  { q: "Saytni qanday yarataman?", a: "Bepul boshlash tugmasini bosing, soha va shablonni tanlang. Muharrirda matn, rasm va ranglarni o'zgartirasiz." },
  { q: "Domen qanday ulanadi?", a: "Chop etish oynasida o'z domeningizni yozasiz. A yozuvi 76.76.21.21 va CNAME www → cname.saytstudio.uz." },
  { q: "Buyurtmalar qayerga keladi?", a: "Kabinetdagi Buyurtmalar bo'limiga va, xohlasangiz, Telegram botingizga." },
  { q: "To'lovni qanday qilaman?", a: "Click, Payme yoki Uzum. Tarif bo'limida chek saqlanadi." },
];

export default function HelpPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-[760px] px-6 py-14">
        <h1 className="text-[36px] font-bold tracking-tight text-ink">Yordam</h1>
        <p className="mt-2 text-body">Qisqa javoblar. Kerak bo&apos;lsa operator bilan bog&apos;laning.</p>
        <div className="mt-8 space-y-3">
          {items.map((item) => (
            <article key={item.q} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-ink">{item.q}</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">{item.a}</p>
            </article>
          ))}
        </div>
        <Link href="/studio/yordam" className="mt-6 inline-flex h-11 items-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white">
          Yordamchi bilan yozishish
        </Link>
      </div>
    </MarketingShell>
  );
}
