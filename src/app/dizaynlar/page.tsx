"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Storefront } from "@/components/storefront";
import { buildPack, conceptsFor, NICHES, samplePhoto, type Wiz, type WizNiche } from "@/lib/wizard";

/** Every ready design filled with a sample business, to look them over on a computer and a phone. */

const GOODS: Record<WizNiche, [string, string, number][]> = {
  fastfood: [["Klassik burger", "Burgerlar", 32000], ["Chizburger", "Burgerlar", 36000], ["Tovuqli lavash", "Lavash", 30000], ["Hot-dog", "Hot-dog", 18000], ["Kartoshka fri", "Gazaklar", 14000], ["Limonad", "Ichimliklar", 12000]],
  stomatologiya: [["Ko'rik va maslahat", "Terapiya", 0], ["Professional tozalash", "Gigiyena", 350000], ["Plomba", "Terapiya", 400000], ["Tish oqartirish", "Estetika", 1200000], ["Implant", "Jarrohlik", 0], ["Breket", "Ortodontiya", 0]],
  kiyim: [["Jun palto", "Ayollar", 1450000], ["Klassik ko'ylak", "Erkaklar", 320000], ["Trikotaj sviter", "Ayollar", 410000], ["Jinsi shim", "Erkaklar", 380000], ["Kurtka", "Erkaklar", 890000], ["Ipak ro'mol", "Aksessuar", 150000]],
  atir: [["Oud Royal", "Erkaklar", 1290000], ["Atirgul Tongi", "Ayollar", 890000], ["Bergamot Choy", "Uniseks", 740000], ["Kedr Tuni", "Erkaklar", 1050000], ["Vanil Bulut", "Ayollar", 690000], ["Sovg'a to'plami", "Sovg'alar", 450000]],
  soat: [["Klassik qo'l soati", "Erkaklar", 2400000], ["Aqlli soat", "Aqlli", 1800000], ["Xronograf", "Erkaklar", 3100000], ["Ayollar soati", "Ayollar", 1650000], ["Sport soat", "Sport", 990000], ["Charm tasma", "Aksessuar", 180000]],
  salon: [["Soch turmagi", "Soch", 150000], ["Soch bo'yash", "Soch", 450000], ["Manikyur + gel-lak", "Tirnoq", 180000], ["Pedikyur", "Tirnoq", 200000], ["Qosh arxitekturasi", "Yuz", 120000], ["Makiyaj", "Yuz", 300000]],
  sartarosh: [["Soch olish", "Soch", 80000], ["Soch va soqol", "Soch", 120000], ["Soqol", "Soqol", 50000], ["Bolalar soch olish", "Soch", 60000], ["Yuz tozalash", "Yuz", 70000], ["Kuyov obrazi", "Soch", 300000]],
  krossovka: [["Yugurish krossovkasi", "Erkaklar", 890000], ["Oq keda", "Ayollar", 650000], ["Basketbol krossovkasi", "Erkaklar", 1290000], ["Kundalik krossovka", "Ayollar", 720000], ["Bolalar krossovkasi", "Bolalar", 390000], ["Sport paypoq", "Aksessuar", 45000]],
  elektronika: [["Powerbank", "Quvvat", 299000], ["Simsiz quloqchin", "Audio", 190000], ["Smart soat", "Soat va uzuk", 499000], ["iPhone chexoli", "Chexol", 120000], ["Avtoholder", "Avto", 130000], ["Simsiz klaviatura", "Qurilmalar", 299000]],
  taqinchoq: [["Bir toshli uzuk", "Uzuk", 420000], ["Ism yozilgan uzuk", "Ism yozilgan", 350000], ["Juftlik uzuklari", "Nikoh uzuklari", 560000], ["Kulon", "Zanjir va kulon", 280000], ["Kuba braslet", "Braslet", 640000], ["Silliq uzuk", "Uzuk", 240000]],
  uy: [["Cho'yan qozon", "Oshxona", 0], ["Choynak va piyolalar", "Dasturxon", 0], ["Shisha idishlar", "Saqlash", 0], ["Chelak", "Tozalash", 0], ["Paxta sochiqlar", "Hammom", 0], ["Yog'och kubiklar", "Bolalar", 0]],
  klub: [["Asosiy zal", "Kompyuter zallari", 12000], ["VIP zal", "Kompyuter zallari", 20000], ["PlayStation 5", "PlayStation", 60000]],
  boshqa: [["Choynak", "Oshxona", 240000], ["Yostiq", "Yotoqxona", 120000], ["Stol chirog'i", "Dekor", 310000], ["Sochiq to'plami", "Hammom", 180000], ["Konstruktor", "O'yinchoqlar", 260000], ["Gul tuvagi", "Dekor", 95000]],
};

function sampleWiz(niche: WizNiche, concept: string): Wiz {
  const info = NICHES.find((one) => one.id === niche)!;
  const service = info.panel === "clinic" || info.panel === "salon" || info.panel === "klub";
  return {
    v: 1, niche, name: `Namuna ${info.short.toLowerCase()}`, about: "", products: GOODS[niche].map(([name]) => name),
    instagram: "namuna_sayt", telegram: "namuna_sayt", phone: "+998901234567", address: "Toshkent, Chilonzor 9-kvartal", hours: "Har kuni 09:00–21:00",
    answers: { delivery: "ha", prices: "ha" }, questions: null, summary: null,
    goals: [service ? "booking" : "online_order", "call", "brand"], features: service ? ["booking", "prices"] : ["cart", "delivery", "prices"],
    items: GOODS[niche].map(([name, category, price], index) => ({ id: `s-${index}`, name, category, price: price || null, image: samplePhoto(name, niche, index) || undefined, imageFrom: "namuna" })),
    audience: "", segment: "", concept, copy: null, created: null, testOrder: null, plan: null,
  };
}

/** All five designs of one direction side by side, drawn small: to spot broken places at a glance. */
function Grid({ niche, phone }: { niche: WizNiche; phone: boolean }) {
  const packs = useMemo(() => conceptsFor(niche).map((concept) => buildPack(sampleWiz(niche, concept.id))), [niche]);
  const width = phone ? 390 : 1440;
  const scale = phone ? 0.68 : 0.185;
  return (
    <div className="no-ui-zoom flex items-start gap-3 bg-[#eef1f6] p-2" role="img" aria-label="dizaynlar">
      {packs.map((pack, index) => (
        <div key={index} className="shrink-0 overflow-hidden bg-white" style={{ width: width * scale }}>
          <div style={{ width, zoom: scale }}><Storefront site={pack} live /></div>
        </div>
      ))}
    </div>
  );
}

function Gallery() {
  const params = useSearchParams();
  const grid = params.get("grid") as WizNiche | null;
  if (grid === ("tur" as WizNiche)) return <Tour />;
  if (grid) return <Grid niche={grid} phone={params.get("w") === "phone"} />;
  return <One />;
}

/** All directions one after another: the "n" key shows the next one, without opening a new page. */
function Tour() {
  const [step, setStep] = useState(-1);
  const params = useSearchParams();
  const every = Number(params.get("t") ?? 0);
  const from = Number(params.get("s") ?? 0);
  useEffect(() => {
    if (!every) return;
    const first = window.setTimeout(() => setStep(from), 4000);
    const timer = window.setInterval(() => setStep((old) => (old < 0 ? from : old + 1)), every * 1000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, [every, from]);
  useEffect(() => {
    const next = (event: KeyboardEvent) => { if (event.key === "n") setStep((old) => old + 1); if (event.key === "p") setStep((old) => Math.max(0, old - 1)); };
    window.addEventListener("keydown", next);
    return () => window.removeEventListener("keydown", next);
  }, []);
  const views = NICHES.flatMap((info) => [[info.id, false], [info.id, true]] as [WizNiche, boolean][]);
  if (step < 0) return <p className="p-4 text-[13px]">n</p>;
  const [niche, phone] = views[step % views.length];
  return <><p className="px-2 pt-1 text-[12px]" aria-hidden>{step}: {niche} {phone ? "telefon" : "kompyuter"}</p><Grid key={step} niche={niche} phone={phone} /></>;
}

function One() {
  const params = useSearchParams();
  const id = params.get("d") ?? "stomatologiya-c1";
  const phone = params.get("w") === "phone";
  const bare = params.get("bare") === "1";
  const [raw, kind] = id.split("-") as [WizNiche, string];
  const niche = NICHES.some((info) => info.id === raw) ? raw : "stomatologiya";
  const pack = useMemo(() => buildPack(sampleWiz(niche, kind)), [niche, kind]);
  return (
    <div className="no-ui-zoom min-h-screen bg-[#eef1f6]">
      <div className={bare ? "hidden" : "sticky top-0 z-50 flex flex-wrap items-center gap-2 border-b border-line bg-white px-4 py-2 text-[13px]"}>
        <b className="mr-2">Dizaynlar (namuna ma&apos;lumotlar bilan)</b>
        {NICHES.map((info) => (
          <span key={info.id} className="flex items-center gap-1">
            <span className="text-muted">{info.short}:</span>
            {conceptsFor(info.id).map((concept) => {
              const one = `${info.id}-${concept.id}`;
              return <Link key={one} href={`/dizaynlar?d=${one}${phone ? "&w=phone" : ""}`} className={one === id ? "rounded bg-primary px-1.5 text-white" : "px-1 text-primary"}>{concept.id.slice(1)}</Link>;
            })}
          </span>
        ))}
        <Link href={`/dizaynlar?d=${id}${phone ? "" : "&w=phone"}`} className="ml-auto rounded border border-line px-2 py-0.5">{phone ? "Kompyuter" : "Telefon"}</Link>
      </div>
      <div className={phone ? "mx-auto my-4 w-[390px] bg-white shadow-lg" : "w-full"}>
        <Storefront site={pack} live />
      </div>
    </div>
  );
}

export default function DesignsPage() {
  return <Suspense fallback={null}><Gallery /></Suspense>;
}
