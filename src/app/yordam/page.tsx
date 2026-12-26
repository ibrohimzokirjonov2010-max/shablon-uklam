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
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-10 text-[#14201A] sm:px-8 sm:pb-28 sm:pt-16">
        <h1 className="dsp text-[50px] font-black leading-[0.96] sm:text-[84px]">Yordam</h1>
        <p className="mt-4 max-w-[560px] text-[18px] font-medium leading-[1.45] text-[#55635B]">Qo&apos;ng&apos;iroq qiling, Telegramda yozing yoki pastdagi javoblarni o&apos;qing.</p>
        <TeamContact className="mt-6" />
        <div className="mt-12 grid gap-x-16 border-t-2 border-[#14201A] md:grid-cols-2">
          {items.map((item) => (
            <article key={item.q} className="border-b border-[#DCE3DF] py-6">
              <h2 className="text-[20px] font-bold leading-tight">{item.q}</h2>
              <p className="mt-2 max-w-[520px] text-[17px] leading-[1.5] text-[#55635B]">{item.a}</p>
            </article>
          ))}
        </div>
        <div className="max-w-[760px]"><SupportForm /></div>
      </div>
    </MarketingShell>
  );
}
