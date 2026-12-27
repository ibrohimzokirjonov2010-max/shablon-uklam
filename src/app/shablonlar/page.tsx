"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import type { NicheId } from "@/lib/data/types";
import { startWith } from "@/lib/wizard";
import { cn } from "@/lib/cn";

const chips: { id: string; label: string; niche?: NicheId }[] = [
  { id: "hammasi", label: "Hammasi" },
  { id: "Kiyim", label: "Kiyim", niche: "kiyim" },
  { id: "Soat", label: "Soat" },
  { id: "Elektronika", label: "Elektronika" },
  { id: "Taqinchoq", label: "Taqinchoq" },
  { id: "Uy-ro'zg'or", label: "Uy-ro'zg'or" },
  { id: "Krossovka", label: "Krossovka" },
  { id: "Kompyuter xona", label: "Kompyuter xona", niche: "klub" },
  { id: "Atir", label: "Atir", niche: "atir" },
  { id: "Kafe", label: "Kafe / Fast-food", niche: "kafe" },
  { id: "Klinika", label: "Klinika", niche: "klinika" },
  { id: "Salon", label: "Salon", niche: "salon" },
  { id: "Sartaroshxona", label: "Sartaroshxona" },
];

/** Drawn after real businesses: they come first and get the large pictures. */
const REAL = ["homebeka", "sartaroshumar", "soulwatch", "almazsilver", "bezone", "watchesuzb", "applebox", "fortime", "medium", "burger505", "sadaf", "alibi", "azizparfums", "beautystudio", "denta", "pablo"];
const place = (id: string) => (REAL.includes(id) ? REAL.indexOf(id) : REAL.length);

function Gallery() {
  const params = useSearchParams();
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const initial = params.get("soha");
  const [chip, setChip] = useState(chips.find((item) => item.niche === initial)?.id ?? "hammasi");
  const [query, setQuery] = useState("");

  const list = useMemo(
    () =>
      templates.filter((template) => {
        const byChip = chip === "hammasi" || template.niche.startsWith(chip);
        const byQuery = template.name.toLowerCase().includes(query.toLowerCase());
        return byChip && byQuery;
      }).sort((a, b) => place(a.id) - place(b.id)),
    [chip, query],
  );

  return (
    <MarketingShell>
      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-10 text-[#14201A] sm:px-8 sm:pb-28 sm:pt-16">
        <h1 className="dsp text-[50px] font-black leading-[0.96] sm:text-[84px]">Shablonlar</h1>
        <p className="mt-4 max-w-[560px] text-[18px] font-medium leading-[1.45] text-[#55635B]">Biznesingizga yaqinini oching va mijoz ko&apos;zi bilan qarang. Nomi, narxi va rasmlarini keyin o&apos;zingiznikiga almashtirasiz.</p>
        <div className="relative mt-8 flex flex-col gap-4 border-b-2 border-[#14201A] pb-3">
          <div role="group" aria-label="Yo'nalish" className="-mx-5 flex gap-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {chips.map((item) => <button key={item.id} type="button" aria-pressed={chip === item.id} onClick={() => setChip(item.id)} className={cn("h-11 shrink-0 whitespace-nowrap text-[17px] font-semibold", chip === item.id ? "text-[#14201A] underline decoration-[#FFC93C] decoration-4 underline-offset-[9px]" : "text-[#55635B] hover:text-[#14201A]")}>{item.label}</button>)}
          </div>
          <label className="flex h-11 w-full items-center gap-2.5 rounded-[8px] bg-[#EEF1EE] px-4 focus-within:outline-2 focus-within:outline-[#0B5A3C] lg:absolute lg:-top-[76px] lg:right-0 lg:w-[300px]">
            <Search className="size-[18px] shrink-0" />
            <input aria-label="Shablon qidirish" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nomi bo'yicha qidirish" className="w-full bg-transparent text-[16px] outline-none placeholder:text-[#55635B]" />
          </label>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {list.map((template, index) => (
            <article key={template.id} className={chip === "hammasi" && !query && index > 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <Link href={`/shablonlar/${template.id}`} tabIndex={-1} aria-hidden className="group relative block aspect-[1.7] overflow-hidden rounded-[6px] bg-[#EEF1EE] ring-1 ring-[#14201A]/12">
                <Image src={template.preview} alt="" fill className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" sizes="(min-width: 1024px) 600px, 94vw" />
              </Link>
              <div className="mt-3.5 flex items-start justify-between gap-3">
                <div className="min-w-0"><h2 className="dsp text-[27px] font-black leading-none">{template.name}</h2><p className="mt-1.5 text-[15.5px] text-[#55635B]">{template.niche}</p></div>
                <div className="flex shrink-0 items-center gap-1">
                  <Link href={`/shablonlar/${template.id}`} aria-label={`${template.name}: ko'rish`} className="flex h-11 items-center px-3 text-[16px] font-semibold underline decoration-2 underline-offset-4 hover:text-[#0B5A3C]">Ko&apos;rish</Link>
                  <button type="button" aria-label={`${template.name}: tanlash`} onClick={() => { startWith(template.id, template.nicheId); router.push("/boshlash?savol=nom"); }} className="h-11 rounded-[8px] bg-[#0B5A3C] px-4 text-[16px] font-semibold text-white hover:bg-[#084830]">Tanlash</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {list.length === 0 ? <p className="mt-10 text-[18px]">Shablon topilmadi. Boshqa so&apos;z bilan qidiring.</p> : null}
      </div>
    </MarketingShell>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense>
      <Gallery />
    </Suspense>
  );
}
