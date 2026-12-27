"use client";

import { BrandTile, type BrandId } from "./brand";
import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CalendarDays, Clock3, MapPin, Plus } from "lucide-react";
import { BrowserBar, MiniSite, W } from "./wizard-ui";
import { previewOf, screensOf } from "./start-flow";
import { useApp } from "@/lib/data/store";
import { addressOf } from "@/lib/own";
import { som } from "@/lib/format";
import type { PlanId } from "@/lib/data/types";
import { Pricing } from "./pricing";
import { TeamContact } from "./marketing";
import { dentaGoods } from "@/lib/denta";
import { sadafGoods } from "@/lib/sadaf";
import { BLANK, conceptsFor, NICHES, patchWizard, sameThing, slugOf, withShow, wizardNow, type WizNiche } from "@/lib/wizard";
import { PAY_BY_TEAM, PAY_LATER, usePayOn } from "@/lib/pay-on";
import { cn } from "@/lib/cn";

/**
 * The front page. Instead of describing the product it lets the owner use it: a name and a direction
 * give a real site at once, and every example below speaks about that same business.
 */

type Story = { hint: string; title: string; ask: [string, string, string]; who: string; what: string; where: string; visit?: boolean; sum: number; act: string; done: string; points: [string, string][] };

const SHOP: [string, string][] = [
  ["Bitta tugma bilan qabul qilasiz", "Yangi buyurtma alohida turadi: kim, nima, qayerga. Yonida qo'ng'iroq tugmasi."],
  ["Mahsulotni telefondan qo'shasiz", "Rasmga olasiz, narxini yozasiz, saytga chiqarasiz."],
  ["Mijozlar yo'qolmaydi", "Kim necha marta va qancha xarid qilgani o'zi yig'ilib boradi."],
];
const STORY: Record<WizNiche, Story> = {
  fastfood: {
    hint: "Pablo Burger", title: "Mijoz menyuni so'rab yozmaydi, o'zi buyurtma beradi", ask: ["Menyu tashlang", "Lavash qancha?", "Chilonzorga yetkazasizmi?"],
    who: "Bekzod", what: "2 ta lavash, 1 ta burger", where: "Chilonzor, 9-kvartal", sum: 96_000, act: "Oshxonaga berish", done: "Oshxonada",
    points: [["Buyurtma oshxonaga o'zi yetadi", "Bitta tugma bosasiz, oshpaz ekranida chiqadi."], ["Tugagan taomni yashirasiz", "Bir bosishda menyudan olinadi, mijoz uni buyurtma qilolmaydi."], ["Kuryer qayerdaligini bilasiz", "Tayyorlanmoqda, kuryerda, yetkazildi: har buyurtmaning holati ko'rinadi."]],
  },
  stomatologiya: {
    hint: "Oq Tish", title: "Bemor vaqt so'rab yozmaydi, bo'sh soatga o'zi yoziladi", ask: ["Ertaga joy bormi?", "Plomba qancha turadi?", "Soat 15:00 bo'ladimi?"],
    who: "Aziza Karimova", what: "Ko'rik va maslahat", where: "Ertaga, soat 15:00", visit: true, sum: 120_000, act: "Tasdiqlash", done: "Tasdiqlandi",
    points: [["Band soat o'zi yopiladi", "Ikki bemor bitta vaqtga yozilib qolmaydi."], ["Kunlik jadval bitta ekranda", "Kim, qachon, qaysi xizmatga kelishini ertalab ko'rasiz."], ["Har bemorning kartasi bor", "Tashriflari, tish xaritasi va izohlaringiz saqlanadi."]],
  },
  salon: {
    hint: "Nafis Studio", title: "Mijoz yozishib o'tirmaydi, bo'sh soatni o'zi tanlaydi", ask: ["Bugun joy bormi?", "Soch olish qancha?", "18:00 ga yozib qo'ying"],
    who: "Otabek", what: "Soch olish", where: "Bugun, soat 18:00", visit: true, sum: 120_000, act: "Tasdiqlash", done: "Tasdiqlandi",
    points: [["Band soat o'zi yopiladi", "Bir ustaga ikki kishi bir vaqtda yozilib qolmaydi."], ["Kalendar ustalar bo'yicha", "Qaysi ustaga kim kelishini kunma-kun ko'rasiz."], ["Mijozlar bazasi o'zi yig'iladi", "Kim necha marta kelgani va qancha to'lagani qoladi."]],
  },
  sartarosh: {
    hint: "Usta Sardor", title: "Mijoz joy bormi deb yozmaydi, bo'sh vaqtga o'zi yoziladi", ask: ["Bugun joy bormi?", "Soch va soqol qancha?", "19:00 ga yozib qo'ying"],
    who: "Jamshid", what: "Soch va soqol", where: "Bugun, soat 19:00", visit: true, sum: 120_000, act: "Tasdiqlash", done: "Tasdiqlandi",
    points: [["Eng yaqin bo'sh vaqt ko'rinib turadi", "Mijoz saytni ochadi va shu zahoti yoziladi."], ["Band soat o'zi yopiladi", "Soch va soqol 1,5 soat olsa, shuncha vaqt yopiladi."], ["Kelolmasa, o'zi bekor qiladi", "Vaqt darrov bo'shaydi, sizga xabar keladi."]],
  },
  atir: {
    hint: "Dilnoza Parfum", title: "Mijoz narx so'rab yozmaydi, hajmini tanlab buyurtma beradi", ask: ["100 ml bormi?", "Razlivi qancha?", "Yetkazib berasizmi?"],
    who: "Kamola", what: "Ayollar atiri, 20 ml", where: "Yunusobod, 4-mavze", sum: 160_000, act: "Qabul qilish", done: "Qabul qilindi",
    points: [["Flakon va razliv alohida narxda", "Mijoz 10, 20 yoki 30 ml ni o'zi tanlaydi."], ...SHOP.slice(0, 1), ["Qolmagan atirni yashirasiz", "Bir bosishda saytdan olinadi, qayta kelganda yoqasiz."]],
  },
  kiyim: {
    hint: "Bolajon", title: "Mijoz razmer so'rab yozmaydi, o'zi tanlab buyurtma beradi", ask: ["M razmer qoldimi?", "Narxi qancha?", "Sergeliga olib borasizmi?"],
    who: "Dilfuza", what: "Ko'ylak, M o'lcham", where: "Sergeli, 7-daha", sum: 240_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  krossovka: {
    hint: "Qadam Sport", title: "Mijoz razmer so'rab yozmaydi, o'zi tanlab buyurtma beradi", ask: ["42 razmer bormi?", "Narxi qancha?", "Bugun olib kelasizmi?"],
    who: "Islom", what: "Yugurish krossovkasi, 42", where: "Chilonzor, 9-kvartal", sum: 420_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  soat: {
    hint: "Vaqt Uyi", title: "Mijoz narx so'rab yozmaydi, ko'rib turib buyurtma beradi", ask: ["Narxi qancha?", "Boshqa rangi bormi?", "Yetkazib berasizmi?"],
    who: "Farrux", what: "Qo'l soati, qora tasma", where: "Mirzo Ulug'bek tumani", sum: 650_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  elektronika: {
    hint: "Smart Market", title: "Mijoz narx so'rab yozmaydi, ko'rib turib buyurtma beradi", ask: ["Powerbank qancha?", "iPhone 17 ga chexol bormi?", "Yetkazib berasizmi?"],
    who: "Jasur", what: "Simsiz quloqchin", where: "Chilonzor, 9-kvartal", sum: 190_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  taqinchoq: {
    hint: "Nur Kumush", title: "Mijoz o'lcham va yozuvni o'zi kiritadi, sizga tayyor buyurtma keladi", ask: ["17 o'lcham bormi?", "Ism yozib berasizmi?", "Narxi qancha?"],
    who: "Aziza", what: "Ism yozilgan uzuk, 17", where: "Yunusobod, 4-mavze", sum: 350_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  uy: {
    hint: "Uy Bekasi", title: "Mijoz rangini va borligini so'rab yozmaydi, o'zi tanlab buyurtma beradi", ask: ["Qizil rangi bormi?", "Qozon necha litr?", "Yetkazib berasizmi?"],
    who: "Malika", what: "Emal kostryulka, krem rang", where: "Yashnobod, 7-mavze", sum: 310_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
  klub: {
    hint: "Arena Gaming", title: "Mijoz joy bormi deb so'ramaydi, zaldan o'zi tanlaydi", ask: ["Bugun joy bormi?", "1 soati qancha?", "5 kishiga yonma-yon joy bormi?"],
    who: "Sardor", what: "VIP zal, 5 ta joy, 3 soat", where: "Bugun, soat 19:00", visit: true, sum: 300_000, act: "Tasdiqlash", done: "Tasdiqlandi",
    points: [["Bitta joy ikki kishiga sotilmaydi", "Band kompyuter xaritada o'zi yopiladi."], ["Zal ekranda ko'rinadi", "Kim qaysi joyda, qachon tugaydi, kim hali to'lamagan."], ["Mijoz sizni joyidan chaqiradi", "Naushnik kerak yoki vaqtni uzaytirmoqchi: joy raqami bilan panelga keladi."]],
  },
  boshqa: {
    hint: "Uy Bozori", title: "Mijoz bir xil savol bermaydi, hammasini saytdan ko'radi", ask: ["Narxi qancha?", "Qayerdasiz?", "Bugun ochiqmisiz?"],
    who: "Gulnora", what: "Choyshab to'plami", where: "Yunusobod, 4-mavze", sum: 280_000, act: "Qabul qilish", done: "Qabul qilindi", points: SHOP,
  },
};

/** Clinic services cost what they cost in the clinic template, not a number by turn. */
const TEETH = [...sadafGoods(true), ...dentaGoods(true)].filter((one) => one.price);
const priceFor = (niche: WizNiche, name: string, index: number) => (niche === "stomatologiya" ? TEETH.find((one) => sameThing(one.name, name)) ?? TEETH.find((one) => one.name.toLowerCase().includes(name.toLowerCase().split(" ")[0])) : undefined)?.price ?? PRICES[niche][index % 4];
const PRICES: Record<WizNiche, number[]> = {
  fastfood: [32_000, 28_000, 24_000, 38_000], stomatologiya: [120_000, 250_000, 300_000, 900_000], salon: [120_000, 90_000, 200_000, 150_000], sartarosh: [80_000, 120_000, 50_000, 60_000], atir: [450_000, 380_000, 520_000, 290_000],
  kiyim: [240_000, 180_000, 420_000, 210_000], krossovka: [420_000, 380_000, 560_000, 340_000], soat: [650_000, 480_000, 1_200_000, 390_000], elektronika: [299_000, 190_000, 499_000, 130_000], taqinchoq: [350_000, 420_000, 280_000, 560_000], uy: [310_000, 120_000, 420_000, 58_000], klub: [12_000, 20_000, 60_000, 25_000], boshqa: [120_000, 280_000, 90_000, 160_000],
};

/** The customer's way through a shoe shop, photographed from the product itself (the "Alibi" design, sample name and goods). */
const WAY: [file: string, title: string, text: string][] = [
  ["dokon", "Do'koningizni ochadi", "Havola Instagram profilingizda turadi."],
  ["mahsulot", "Krossovkani ko'radi", "Rasmi, narxi va 3D ko'rinishi bitta sahifada."],
  ["razmer", "Razmerini tanlaydi", "Qaysi razmer qolganini sizdan so'ramaydi."],
  ["savat", "Buyurtma beradi", "Ismi, telefoni va manzilini o'zi yozadi."],
];

const STEPS: [string, string][] = [
  ["Yo'nalishingiz", "O'n uchtadan bittasini bosasiz. Savollar va panel shunga moslashadi."],
  ["Nomi va ish tartibi", "Biznesingiz nomi, ish vaqti, o'lcham yoki yozilish usuli."],
  ["Logo va sahifalaringiz", "Logongiz yo'q bo'lsa, nomingiz chiroyli yoziladi."],
  ["Dizayn", "Tayyor ko'rinishlardan yoqqanini tanlaysiz. Keyin almashtirish mumkin."],
  ["Mahsulot yoki xizmatlar", "Boshlash uchun uchtasi yetadi. Rasm yo'q bo'lsa, namunasini qo'yamiz."],
  ["Telefon va manzil", "Mijoz sizni topishi uchun. Shundan keyin sayt quriladi."],
];

const LATER: [string, string][] = [["Click va Payme", "Hozircha mijoz bilan to'lovni o'zingiz kelishasiz, masalan naqd."], ["Telegram bot", "Hozircha yangi buyurtma telefoningizga ilova xabari bo'lib keladi."], ["SMS orqali kirish", "Hozircha telefon raqamingiz bilan kirasiz."]];

const LINKS: [BrandId, string, string][] = [["hamyon", "HamyonAPI", "Mijoz saytda HUMO yoki UZCARD bilan to'laydi"], ["billz", "BILLZ", "Tovar, narx va son kassa bilan bir xil turadi"], ["amocrm", "amoCRM", "Buyurtma bitim bo'lib tushadi"], ["bitrix24", "Bitrix24", "Buyurtma bitim bo'lib tushadi"]];

const FAQ: [string, string][] = [
  ["Instagramim bor. Sayt nega kerak?", "Instagram odamni qiziqtiradi, lekin har kimga narx va bo'sh vaqtni alohida yozasiz. Saytda bular ko'rinib turadi, buyurtma esa bitta ro'yxatga tushadi. Havolasini Instagram profilingizga qo'yasiz."],
  ["Kompyuterim yo'q. Telefondan qila olamanmi?", "Ha. Sayt yaratish ham, buyurtmalarni boshqarish ham telefonda ishlaydi."],
  ["Hozir pul to'laymanmi?", PAY_BY_TEAM],
  ["Nega sayt bir marta, panel har oy?", "Sayt bir marta quriladi, shuning uchun bir marta to'laysiz. Panel esa har kuni ishlaydi: buyurtmalarni qabul qiladi, mijozlaringizni saqlaydi, server va yordam shu narx ichida."],
  ["Oylik to'lovni to'xtatsam, sayt o'chadimi?", "Yo'q. Sayt ochiq qoladi: mijoz narxlarni ko'radi va qo'ng'iroq qiladi. Saytdan buyurtma olish, mijozlar ro'yxati va hisobot to'xtab turadi. To'lovni davom ettirsangiz, yana ishlaydi."],
  ["Keyin o'zgartira olamanmi?", "Ha. Matn, rasm, rang, narx va mahsulotlarni istalgan payt o'zgartirasiz. \"Saytga chiqarish\" tugmasini bossangiz, mijozlar yangisini ko'radi."],
  ["Buyurtma kelganini qanday bilaman?", "Telefoningizga xabar keladi, panel yopiq bo'lsa ham. Uni panelda bir marta yoqasiz. iPhone'da avval ilovani o'rnatish kerak."],
  ["Adashib qolsam, kim yordam beradi?", "Bizga qo'ng'iroq qiling yoki Telegramda yozing. Yordam bo'limidan yozsangiz, javob panelingizga ham keladi."],
];

/** The design shown first: one drawn after a real business, where the direction has it. */
const FIRST: Partial<Record<WizNiche, string>> = { fastfood: "c7", stomatologiya: "c7", atir: "c6", salon: "c6", krossovka: "c6", kiyim: "c6", soat: "c6" };
const firstOf = (niche: WizNiche) => FIRST[niche] ?? "c1";

const wide = "(min-width: 768px)";
const useWide = () => useSyncExternalStore((fn) => { const query = window.matchMedia(wide); query.addEventListener("change", fn); return () => query.removeEventListener("change", fn); }, () => window.matchMedia(wide).matches, () => null);

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const h2 = "dsp text-balance text-[37px] font-black leading-[1.02] sm:text-[56px]";
const cta = "inline-flex min-h-[60px] items-center justify-center rounded-[8px] px-8 text-center text-[19px] font-bold transition-[filter,transform] hover:brightness-125 active:scale-[0.985]";

export function Landing() {
  const router = useRouter();
  const { own, setPlan } = useApp();
  const payOn = usePayOn();
  const isWide = useWide();
  const [niche, setNiche] = useState<WizNiche>("stomatologiya");
  const [name, setName] = useState("");
  const [concept, setConcept] = useState(firstOf("stomatologiya"));
  const [taken, setTaken] = useState("");
  const story = STORY[niche];
  const concepts = conceptsFor(niche);
  const site = useMemo(() => {
    const pack = previewOf(withShow({ ...BLANK, niche, name, concept }));
    // Sample goods get sample prices: a page full of "ask for the price" would hide what a site is good for.
    return pack && { ...pack, products: pack.products.map((one, index) => (one.price && !one.hidePrice ? one : { ...one, hidePrice: false, price: priceFor(niche, one.name, index) })) };
  }, [niche, name, concept]);
  const typed = name.trim();
  const choose = (id: WizNiche) => { setNiche(id); setConcept(firstOf(id)); setTaken(""); };

  /** What was tried here goes on into the real flow, so nothing is asked twice. */
  function start(plan?: PlanId) {
    if (plan) { setPlan(plan); patchWizard({ plan }); }
    if (typed) {
      const old = wizardNow();
      const same = old.niche === niche && !old.created;
      patchWizard({ ...(same ? {} : { ...BLANK, plan: plan ?? old.plan }), niche, name: typed, concept, answers: { ...(same ? old.answers : {}), dizayn: concept } });
    }
    const list = screensOf(niche);
    router.push(!own ? "/royxatdan-otish" : typed ? `/boshlash?savol=${list[list.indexOf("nom") + 1]}` : "/boshlash");
  }

  return (
    <div className="lp brend overflow-x-clip" style={{ color: W.ink }}>
      {/* The first screen is the product itself. */}
      <section className="bg-[#0B5A3C] text-white">
        <div className={cn(wrap, "lp-hero", "grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-7 pt-7 sm:gap-y-9 sm:pt-14 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:pt-16")}>
          <div className="lg:pb-16">
            <h1 className="dsp text-balance text-[52px] font-black leading-[0.94] sm:text-[84px]">Nomini yozing, saytingizni hozir ko&apos;ring</h1>
            <p className="mt-4 max-w-[440px] text-pretty text-[17.5px] font-medium leading-[1.42] text-white/90 sm:text-[19px]">Biznesingizga sayt va buyurtmalar paneli. Dasturchi kerak emas, telefoningizdan ham qilasiz.</p>
            {/* A price tag from the bazaar: the owner writes his name on it, and it hangs on the site beside. */}
            <form className="lp-tag mt-6 bg-[#FFC93C] px-5 pb-5 pt-4 text-[#14201A] sm:mt-8 sm:px-7 sm:pb-6" onSubmit={(event) => { event.preventDefault(); start(); }}>
              <label className="block pr-12">
                <span className="block text-[15.5px] font-semibold">Biznesingiz nomi</span>
                <input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} autoComplete="organization" placeholder={story.hint} className="dsp h-[58px] w-full rounded-none border-0 border-b-[3px] border-[#14201A] bg-transparent px-0 text-[36px] font-black leading-none outline-none placeholder:text-[#14201A]/40 sm:text-[42px]" />
              </label>
              <fieldset className="mt-4 min-w-0">
                <legend className="mb-2 text-[15.5px] font-semibold">Yo&apos;nalishi</legend>
                <div className="flex flex-wrap gap-1.5">
                  {NICHES.map((one) => <button key={one.id} type="button" aria-pressed={niche === one.id} onClick={() => choose(one.id)} className={cn("h-11 shrink-0 whitespace-nowrap rounded-[6px] border-[1.5px] border-[#14201A] px-3 text-[15.5px] font-semibold", niche === one.id ? "bg-[#14201A] text-white" : "hover:bg-[#14201A]/10")}>{one.title}</button>)}
                </div>
              </fieldset>
              <button type="submit" className={cn(cta, "mt-5 w-full bg-[#14201A] text-white")}>{typed ? "Shu saytni davom ettirish" : "Saytimni boshlash"}</button>
              <p className="mt-3 text-[15.5px] font-semibold">Yasab ko&apos;rish bepul. Internetga chiqarishdan oldin to&apos;laysiz.</p>
            </form>
          </div>

          <div className="relative -mb-16 min-w-0 self-end sm:-mb-24 lg:self-start">
            <p className="sr-only" aria-live="polite">{`${NICHES.find((one) => one.id === niche)?.title} uchun namuna sayt ko'rsatilmoqda`}</p>
            <div className="-mx-2 mb-3 flex flex-wrap items-center gap-x-1" role="group" aria-label="Dizayn">
              {concepts.map((one) => <button key={one.id} type="button" aria-pressed={concept === one.id} onClick={() => setConcept(one.id)} className={cn("h-11 shrink-0 px-3 text-[16px] font-semibold", concept === one.id ? "text-white underline decoration-[#FFC93C] decoration-[3px] underline-offset-[9px]" : "text-white/75 hover:text-white")}>{one.name}</button>)}
            </div>
            <div className="hidden overflow-hidden rounded-[10px] bg-white shadow-[0_24px_50px_rgba(4,30,18,.35)] md:block">
              <BrowserBar address={addressOf(slugOf(typed) || slugOf(story.hint))} />
              <div className="h-[clamp(400px,50vw,690px)] bg-white">{isWide && site ? <MiniSite key={`d-${niche}-${concept}`} site={site} width={1280} height={690} /> : null}</div>
            </div>
            <div className="mx-auto w-[300px] overflow-hidden rounded-[42px] border-[8px] border-[#14201A] bg-white shadow-[0_18px_40px_rgba(4,30,18,.4)] md:absolute md:-bottom-8 md:-right-3 md:w-[186px] md:rounded-[30px] md:border-[6px] xl:-right-10">
              <div className="h-[370px] bg-white md:h-[336px]">{isWide !== null && site ? <MiniSite key={`p-${niche}-${concept}`} site={site} width={390} height={isWide ? 336 : 470} /> : null}</div>
            </div>
          </div>
        </div>
      </section>

      {/* What changes in the owner's day: the same customer in a chat and on the panel. */}
      <section className="bg-white pb-14 pt-28 sm:pb-28 sm:pt-44">
        <div className={wrap}>
          <h2 className={cn(h2, "max-w-[860px]")}>{story.title}</h2>
          <div className="mt-7 grid items-stretch gap-7 sm:mt-10 sm:gap-10 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col">
              <h3 className="text-[21px] font-extrabold">Hozir: har kimga alohida javob</h3>
              <div className="mt-4 flex flex-1 flex-col justify-end gap-2.5 rounded-[10px] bg-[#E9EDF2] p-5 sm:p-7">
                {story.ask.map((line, index) => <p key={line} className={cn("w-fit max-w-[80%] rounded-[10px] rounded-bl-[6px] bg-white px-4 py-2.5 text-[17px] font-medium", index === 1 && "max-sm:hidden")}>{line}<span className="ml-3 text-[13px] text-[#5E677A]">{["09:12", "09:13", "11:40"][index]}</span></p>)}
                <p className="ml-auto w-fit max-w-[84%] rounded-[10px] rounded-br-[6px] bg-[#CFE9C4] px-4 py-2.5 text-[17px] font-medium">Kechirasiz, endi ko&apos;rdim<span className="ml-3 text-[13px] text-[#3F5E35]">14:05</span></p>
                <p className="w-fit max-w-[80%] rounded-[10px] rounded-bl-[6px] bg-white px-4 py-2.5 text-[17px] font-medium">Rahmat, boshqa joydan oldim<span className="ml-3 text-[13px] text-[#5E677A]">14:09</span></p>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="text-[21px] font-extrabold">Sayt bilan: {story.visit ? "tayyor yozilish keladi" : "tayyor buyurtma keladi"}</h3>
              <div className="lp-shadow mt-4 flex flex-1 flex-col"><div className="lp-receipt flex flex-1 flex-col bg-[#FFFDF6] px-5 pb-10 pt-5 sm:px-8 sm:pt-7">
                <div className="flex items-baseline justify-between gap-3 border-b-2 border-dashed border-[#14201A]/30 pb-4"><b className="dsp text-[34px] font-black leading-none">{story.who}</b><span className="whitespace-nowrap text-[16px] font-bold text-[#0B5A3C]">{taken === niche ? story.done : story.visit ? "Yangi yozilish" : "Yangi buyurtma"}</span></div>
                <p className="mt-4 text-[19px] font-semibold">{story.what}</p>
                <p className="mt-1.5 flex items-center gap-2 text-[17px]">{story.visit ? <CalendarDays className="size-5" /> : <MapPin className="size-5" />}{story.where}</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-7">
                  <b className="dsp text-[38px] font-black leading-none tabular-nums">{som(story.sum)}</b>
                  <button type="button" disabled={taken === niche} onClick={() => setTaken(niche)} className="inline-flex h-[50px] items-center gap-2 rounded-[8px] bg-[#0B5A3C] px-6 text-[17px] font-bold text-white disabled:bg-transparent disabled:px-0 disabled:text-[#0B5A3C]"><Check className="size-5" strokeWidth={3} />{taken === niche ? story.done : story.act}</button>
                </div>
              </div></div>
            </div>
          </div>
          {niche === "krossovka" ? (
            <div className="mt-14 sm:mt-24">
              <h3 className="dsp max-w-[760px] text-balance text-[31px] font-black leading-[1.05] sm:text-[42px]">Mijoz telefonida shunday buyurtma beradi</h3>
              <ol className="-mx-5 mt-7 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:mt-10 sm:gap-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0" tabIndex={0} aria-label="Buyurtma berish qadamlari">
                {WAY.map(([file, title, text], index) => (
                  <li key={file} className="w-[248px] shrink-0 snap-center lg:w-auto">
                    <div className="overflow-hidden rounded-[36px] border-[8px] border-[#14201A] bg-white"><img src={`/design/krossovka/${file}.webp`} width={780} height={1580} alt={`${index + 1}-ekran: ${title.toLowerCase()}`} loading="lazy" className="block h-auto w-full" /></div>
                    <h4 className="mt-5 text-[20px] font-extrabold leading-tight">{title}</h4>
                    <p className="mt-1.5 text-[16.5px] font-medium leading-[1.4]" style={{ color: "#5C6C65" }}>{text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[14px] font-medium" style={{ color: "#6C7C75" }}>Do&apos;kon nomi, narxlar va mijoz ma&apos;lumoti namuna. 3D model: Shopify, CC BY 4.0.</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* The panel, photographed from the product, one per direction. */}
      <section className="bg-[#F2F7F5]">
        <div className={cn(wrap, "grid grid-cols-[minmax(0,1fr)] items-end gap-x-12 gap-y-7 pt-14 sm:gap-y-10 sm:pt-28 lg:grid-cols-[250px_340px_minmax(0,1fr)]")}>
          <div className="lg:col-span-3"><h2 className={cn(h2, "max-w-[760px]")}>Boshqaruv paneli ham sizning ishingiz tilida</h2><p className="mt-4 max-w-[600px] text-[19px] font-medium leading-[1.45]" style={{ color: "#5C6C65" }}>Klinikaga savat, do&apos;konga qabul jadvali kerak emas. Shuning uchun har yo&apos;nalishning paneli alohida.</p></div>
          <div role="group" aria-label="Panelni ko'rish" className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:self-center lg:px-0">
            {NICHES.map((one) => <button key={one.id} type="button" aria-pressed={niche === one.id} onClick={() => choose(one.id)} className={cn("min-h-[46px] shrink-0 whitespace-nowrap rounded-full px-4 text-left text-[18px] font-extrabold lg:rounded-none lg:px-0 lg:text-[25px]", niche === one.id ? "text-[#0B5A3C] max-lg:bg-white" : "text-[#64766E] hover:text-[#14201A]")}>{one.title}</button>)}
          </div>
          <div className="order-last mx-auto h-[340px] w-[320px] overflow-hidden lg:h-auto rounded-t-[46px] border-x-[9px] border-t-[9px] border-[#14201A] bg-white lg:order-none lg:w-[340px]">
            <img key={niche} src={`/design/panel/${niche}.webp`} width={644} height={1080} alt={`${NICHES.find((one) => one.id === niche)?.title}: telefondagi boshqaruv paneli`} loading="lazy" className="block w-full" />
          </div>
          <dl className="space-y-5 sm:space-y-7 lg:self-center lg:pb-12">
            {story.points.map(([title, text]) => <div key={title}><dt className="text-[23px] font-extrabold">{title}</dt><dd className="mt-1.5 max-w-[440px] text-[18px] font-medium leading-[1.45]" style={{ color: "#5C6C65" }}>{text}</dd></div>)}
            <p className="text-[15px] font-medium" style={{ color: "#6C7C75" }}>Sahifadagi ismlar, narxlar va summalar namuna.</p>
          </dl>
        </div>
      </section>

      {/* Programs the owner already works with; each one is connected by himself on the panel. */}
      <section className="bg-white pt-14 sm:pt-28">
        <div className={cn(wrap, "grid gap-x-20 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]")}>
          <div><h2 className={h2}>Ishlatayotgan dasturingizni ulang</h2><p className="mt-4 max-w-[440px] text-[18px] font-medium leading-[1.45]" style={{ color: "#5C6C65" }}>Paneldagi Connector bo&apos;limida o&apos;z hisobingizni ulaysiz, qolganini tizim o&apos;zi yuboradi.</p></div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {LINKS.filter(([id]) => id !== "billz" || niche !== "stomatologiya").map(([id, title, text]) => <li key={id} className="flex items-center gap-4"><BrandTile id={id} size={64} /><span className="min-w-0"><b className="block text-[20px] font-extrabold">{title}</b><span className="block text-[16.5px] font-medium leading-snug" style={{ color: "#5C6C65" }}>{text}</span></span></li>)}
          </ul>
        </div>
      </section>

      <section id="qanday" className="scroll-mt-20 bg-white py-14 sm:py-28">
        <div className={cn(wrap, "grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]")}>
          <div>
            <h2 className={h2}>Olti qadam, keyin sayt tayyor</h2>
            <div className="mt-6 rounded-[10px] bg-[#FFF3CF] p-5 sm:mt-8 sm:p-7">
              <h3 className="text-[21px] font-extrabold">Boshlashdan oldin tayyorlab qo&apos;ying</h3>
              <ul className="mt-3 space-y-2 text-[18px] font-medium">{["biznesingiz nomi", "telefon raqamingiz", "uchta mahsulot yoki xizmat va narxi"].map((line) => <li key={line} className="flex gap-3"><Check className="mt-1 size-5 shrink-0" strokeWidth={3} />{line}</li>)}</ul>
            </div>
            <p className="mt-6 max-w-[460px] text-[18px] max-sm:hidden font-medium leading-[1.5]" style={{ color: "#5C6C65" }}>Sayt darrov ommaga chiqmaydi. Avval o&apos;zingiz mijoz bo&apos;lib sinaysiz, yoqsa, keyin chiqarasiz.</p>
          </div>
          <ol className="border-t-2 border-[#14201A]">
            {STEPS.map(([title, text], index) => <li key={title} className="grid grid-cols-[46px_minmax(0,1fr)] gap-x-3 border-b border-[#DDE6E2] py-3 max-sm:items-center sm:grid-cols-[72px_minmax(0,1fr)] sm:py-5"><span className="text-[40px] dsp font-black leading-none text-[#0B5A3C] sm:text-[56px]">{index + 1}</span><div><h3 className="text-[21px] font-extrabold">{title}</h3><p className="mt-1 text-[17px] font-medium leading-[1.45] max-sm:hidden" style={{ color: "#5C6C65" }}>{text}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section id="narxlar" className="scroll-mt-20 bg-[#EEF1EE] py-14 sm:py-28">
        <div className={wrap}>
          <h2 className={cn(h2, "max-w-[820px]")}>Saytni bir marta olasiz, panelni oyma-oy yuritasiz</h2>
          <p className="mb-8 mt-4 max-w-[640px] sm:mb-12 text-[19px] font-medium leading-[1.45]" style={{ color: "#5C6C65" }}>Turini tanlang, qancha to&apos;lashingiz chekda chiqadi.</p>
          <Pricing start={start} />
          <Link href="/tariflar" className="mt-8 inline-flex min-h-11 items-center text-[18px] font-bold text-[#084830] underline decoration-2 underline-offset-4">Uch turni jadvalda solishtirish</Link>
        </div>
      </section>

      <section className="bg-[#F2F7F5] py-14 sm:py-28">
        <div className={cn(wrap, "grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]")}>
          <div>
            <h2 className={h2}>Savolingiz bormi? Bizga yozing</h2>
            <p className="mt-4 max-w-[440px] text-[18px] font-medium leading-[1.45]" style={{ color: "#5C6C65" }}>Qo&apos;ng&apos;iroq qiling yoki Telegramda yozing, jamoamiz javob beradi.</p>
            <TeamContact className="mt-6" />
            <div className="mt-6 rounded-[10px] bg-white p-5 sm:mt-8 sm:p-6">
              <h3 className="flex items-center gap-2.5 text-[19px] font-extrabold"><Clock3 className="size-5 shrink-0 text-[#8A5A00]" />Hali ulanmagan</h3>
              <ul className="mt-3 space-y-2.5 text-[16.5px] font-medium leading-[1.4]" style={{ color: "#5C6C65" }}>{LATER.map(([title, text]) => <li key={title}><b className="font-extrabold text-[#14201A]">{title}.</b> {text}</li>)}</ul>
            </div>
          </div>
          <div className="border-t-2 border-[#14201A]">
            {FAQ.map(([q, text]) => [q, payOn && q.startsWith("Hozir pul") ? PAY_LATER : text]).map(([q, a]) => <details key={q} className="group border-b border-[#D0DDD7]"><summary className="flex min-h-[58px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[18px] leading-[1.25] sm:min-h-[68px] sm:py-4 sm:text-[20px] font-extrabold [&::-webkit-details-marker]:hidden">{q}<Plus className="size-6 shrink-0 text-[#0B5A3C] transition-transform group-open:rotate-45" strokeWidth={2.5} /></summary><p className="max-w-[660px] pb-6 text-[18px] font-medium leading-[1.5]" style={{ color: "#5C6C65" }}>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="bg-[#FFC93C] py-14 text-[#14201A] sm:py-24">
        <div className={cn(wrap, "flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between")}>
          <h2 className="dsp max-w-[820px] text-balance break-words text-[50px] font-black leading-[0.96] sm:text-[88px]">{typed ? `${typed} sayti sizni kutyapti` : "Biznesingizni internetga bugun chiqaring"}</h2>
          <div className="w-full shrink-0 lg:w-auto"><button type="button" onClick={() => start()} className={cn(cta, "w-full bg-[#14201A] text-white lg:w-auto lg:px-12")}>{typed ? "Shu saytni davom ettirish" : "Saytimni boshlash"}</button><p className="mt-3 text-[16px] font-semibold ">Yasab ko&apos;rish bepul. Internetga chiqarishdan oldin to&apos;laysiz.</p></div>
        </div>
      </section>
    </div>
  );
}
