import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing";
import { TEAM } from "@/lib/contact";

export const metadata: Metadata = { title: "Maxfiylik siyosati: Sayt Studio", description: "Sayt Studio qaysi ma'lumotlarni oladi, nima uchun va ularni qanday o'chirtirish mumkin." };

const PARTS: [string, string[]][] = [
  ["Google bilan kirganingizda", [
    "Google bizga ismingiz, pochtangiz va Google hisobingizning raqamini beradi. Ularni faqat sizni tanish va saytlaringizni istalgan qurilmada ochib berish uchun ishlatamiz.",
    "Google parolingizni, xatlaringizni, kontaktlaringizni va fayllaringizni ko'rmaymiz va so'ramaymiz.",
    "Google'dan olingan ma'lumotni sotmaymiz, reklama uchun ishlatmaymiz.",
  ]],
  ["Sayt ochganingizda", [
    "Siz kiritgan narsalarni saqlaymiz: ism, telefon, biznes nomi, manzil, mahsulotlar, narxlar va rasmlar. Internetga chiqargan saytingizdagi ma'lumotni hamma ko'radi.",
    "Hali chiqarilmagan saytingiz ham yo'qolib qolmasligi uchun saqlanadi. Uni hech kimga ko'rsatmaymiz.",
    "Muhim amallar tarixini yozib boramiz: ro'yxatdan o'tish, sayt yaratish, mahsulot, narx va buyurtma holatini o'zgartirish. Bu xatoni topish va sizga yordam berish uchun kerak. Uni Sayt Studio jamoasi ko'radi.",
  ]],
  ["Mijoz buyurtma berganda", [
    "Mijozning ismi, telefoni, manzili, izohi va buyurtmasini saqlaymiz. Uni do'kon egasi ko'radi, chunki buyurtmani u bajaradi. Texnik yordam uchun Sayt Studio jamoasi ham ko'rishi mumkin.",
  ]],
  ["Telefonga xabarni yoqsangiz", [
    "Buyurtma kelganini bildirish uchun qurilmangizning xabar manzilini saqlaymiz. Xabar shifrlangan holda Google, Apple, Microsoft yoki Mozilla xabar xizmati orqali boradi. Sozlamalarda o'chirsangiz, manzil ham o'chadi.",
  ]],
  ["Panelda yozgan daftarlaringiz", [
    "Mijozlar daftari, moliya, xodimlar, salon va klinika yozuvlari serverda saqlanadi, shunda ular hamma qurilmangizda ochiladi. Klinika yozuvlarida bemorning davolanishi haqida ma'lumot bo'lishi mumkin.",
    "Bu daftarlarning ichi Sayt Studio admin panelida ko'rinmaydi. Mijoz va bemorlaringizdan ma'lumot yozish uchun ruxsat olish sizning zimmangizda.",
  ]],
  ["Tarif uchun to'laganingizda", [
    "To'lov turi, summasi, vaqti va qaysi saytga tegishli ekanini saqlaymiz. Kartangiz raqamini so'ramaymiz va ko'rmaymiz: pulni o'z bank ilovangizdan o'tkazasiz.",
    "Pul tushganini HamyonAPI xizmati aniqlaydi. Unga faqat to'lov raqami va summasi yuboriladi, ismingiz va telefoningiz yuborilmaydi.",
  ]],
  ["Boshqa dasturni ulaganingizda", [
    "HamyonAPI, BILLZ, amoCRM yoki Bitrix24'ni faqat o'zingiz ulaysiz va oldin qaysi ma'lumot o'tishini ko'rib, rozilik berasiz. Bergan kalitingiz bazada shifrlangan holda turadi, uzganingizda o'chiriladi.",
    "BILLZ'dan tovar, narx va son olinadi, saytdagi buyurtma esa unga otlojka bo'lib yoziladi: raqami, tovarlari, mijozning ismi va telefoni bilan. amoCRM va Bitrix24'ga mijozning ismi, telefoni, manzili va buyurtmasi yuboriladi. HamyonAPI'ga to'lov summasi va raqami yuboriladi.",
    "Mijoz karta orqali to'lasa, pul to'g'ri do'kon egasining kartasiga tushadi. Mijozning karta raqamini so'ramaymiz va ko'rmaymiz.",
  ]],
  ["Yordamga yozganingizda", [
    "Ismingiz, telefoningiz va xabaringizni javob berish uchun saqlaymiz.",
  ]],
  ["Kimlar yordam beradi", [
    "Sayt Vercel serverlarida, ma'lumotlar bazasi Supabase'da ishlaydi. Shuning uchun ma'lumot O'zbekistondan tashqarida saqlanishi mumkin.",
    "Yordamchi sun'iy intellektdan foydalansangiz, yozgan so'rovingiz va saytingiz mazmuni javob tayyorlash uchun Anthropic xizmatiga yuborilishi mumkin.",
  ]],
  ["Cookie", [
    "Bitta zarur cookie ishlatamiz: u hisobingizga kirganingizni eslab turadi. Reklama cookie'lari yo'q. Google tugmasi chiqqan sahifada Google o'z cookie'sini qo'yishi mumkin.",
  ]],
  ["O'chirish va savollar", [
    "Hisobingiz, saytingiz yoki buyurtmangiz ma'lumotini ko'rish, tuzatish yoki o'chirish uchun bizga yozing.",
  ]],
];

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <article className="mx-auto w-full max-w-[760px] px-5 py-12 text-[#14201A] sm:py-20">
        <h1 className="text-[38px] dsp font-black leading-[1.08] tracking-[-0.045em] sm:text-[54px]">Maxfiylik siyosati</h1>
        <p className="mt-4 text-[18px] font-medium leading-relaxed text-[#6C7C75]">Sayt Studio qaysi ma&apos;lumotni oladi va u bilan nima qiladi. Yangilangan sana: 2026-yil 25-dekabr.</p>
        {PARTS.map(([title, lines]) => (
          <section key={title} className="mt-10">
            <h2 className="text-[24px] font-extrabold tracking-[-0.03em]">{title}</h2>
            {lines.map((line) => <p key={line} className="mt-3 text-[17.5px] leading-[1.65] text-[#404F48]">{line}</p>)}
          </section>
        ))}
        <p className="mt-4 text-[17.5px] leading-[1.65]">Telefon: <a className="font-bold text-[#084830] underline" href={TEAM.tel}>{TEAM.phone}</a>. Telegram: <a className="font-bold text-[#084830] underline" href={TEAM.telegramUrl} target="_blank" rel="noreferrer">{TEAM.telegram}</a>.</p>
      </article>
    </MarketingShell>
  );
}
