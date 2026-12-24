import { SupportForm } from "@/components/support-form";
import { MarketingShell } from "@/components/marketing";

const items = [
  { q: "Saytni qanday yarataman?", a: "\"Bepul boshlash\" tugmasini bosing va 6 ta oddiy savolga javob bering. Keyin matn, rasm va ranglarni o'zgartirasiz." },
  { q: "Domen qanday ulanadi?", a: "Chop etish oynasida o'z domeningizni yozasiz. A yozuvi 76.76.21.21 va CNAME www → cname.saytstudio.uz." },
  { q: "Buyurtmalar qayerga keladi?", a: "Kabinetdagi Buyurtmalar bo'limiga. Telegram bot tez orada ulanadi." },
  { q: "To'lovni qanday qilaman?", a: "Onlayn to'lov tez orada ulanadi. Hozircha tarif bo'yicha pastda bizga yozing." },
];

export default function HelpPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-[760px] px-6 py-14">
        <h1 className="text-[36px] font-bold tracking-tight text-ink">Yordam</h1>
        <p className="mt-2 text-body">Qisqa javoblar. Topmasangiz, pastda bizga yozing.</p>
        <div className="mt-8 space-y-3">
          {items.map((item) => (
            <article key={item.q} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-ink">{item.q}</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">{item.a}</p>
            </article>
          ))}
        </div>
        <SupportForm />
      </div>
    </MarketingShell>
  );
}
