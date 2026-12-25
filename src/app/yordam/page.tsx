import { SupportForm } from "@/components/support-form";
import { MarketingShell, TeamContact } from "@/components/marketing";

const items = [
  { q: "Saytni qanday yarataman?", a: "\"Boshlash\" tugmasini bosing va 6 ta oddiy savolga javob bering. Keyin matn, rasm va ranglarni o'zgartirasiz." },
  { q: "Domen qanday ulanadi?", a: "Domenni o'z nomingizga sotib olasiz, saytingizga uni biz ulab beramiz. Buning uchun bizga yozing yoki qo'ng'iroq qiling." },
  { q: "Buyurtmalar qayerga keladi?", a: "Kabinetdagi Buyurtmalar bo'limiga. Sozlamalarda \"Telefonga xabar\"ni yoqsangiz, panel yopiq bo'lsa ham telefoningizga xabar keladi." },
  { q: "To'lovni qanday qilaman?", a: "Onlayn to'lov tez orada ulanadi. Hozircha tarif bo'yicha pastda bizga yozing." },
];

export default function HelpPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-[760px] px-6 py-14">
        <h1 className="text-[36px] font-bold tracking-tight text-ink">Yordam</h1>
        <p className="mt-2 text-body">Qo&apos;ng&apos;iroq qiling, Telegramda yozing yoki pastdagi javoblarni o&apos;qing.</p>
        <TeamContact className="mt-5" />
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
