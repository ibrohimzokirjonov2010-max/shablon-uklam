"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, Eye, LayoutGrid, Search } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { NicheIcon } from "@/components/icons";
import { templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import type { NicheId } from "@/lib/data/types";
import { BLANK } from "@/components/onboarding";
import { cn } from "@/lib/cn";

const chips: { id: string; label: string; niche?: NicheId }[] = [
  { id: "hammasi", label: "Hammasi" },
  { id: "Kiyim", label: "Kiyim", niche: "kiyim" },
  { id: "Atir", label: "Atir", niche: "atir" },
  { id: "Kafe", label: "Kafe / Fast-food", niche: "kafe" },
  { id: "Klinika", label: "Klinika", niche: "klinika" },
  { id: "Salon", label: "Salon", niche: "salon" },
];

function Gallery() {
  const params = useSearchParams();
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const initial = params.get("soha");
  const [chip, setChip] = useState(chips.find((item) => item.niche === initial)?.id ?? "hammasi");
  const [query, setQuery] = useState("");
  const [hover, setHover] = useState("aromalux");

  const list = useMemo(
    () =>
      templates.filter((template) => {
        const byChip = chip === "hammasi" || template.niche.startsWith(chip);
        const byQuery = template.name.toLowerCase().includes(query.toLowerCase());
        return byChip && byQuery;
      }),
    [chip, query],
  );

  return (
    <MarketingShell>
      <div className="mx-auto max-w-[1245px] px-5 pb-6 pt-4">
        <div className="flex flex-col gap-3 px-2 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h1 className="text-[38px] font-extrabold leading-tight text-ink">Shablonlar</h1>
            <p className="text-[16px] text-muted">Biznesingizga mos tayyor sayt shablonlaridan birini tanlang.</p>
          </div>
          <label className="flex h-[42px] w-full items-center gap-3 rounded-[11px] border border-[#cfd9ea] bg-white px-4 focus-within:border-primary md:w-[305px]">
            <Search className="size-[18px] text-ink" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Shablon nomi bo'yicha qidirish..."
              className="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-muted"
            />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 px-2 lg:px-8">
          {chips.map((item) => {
            const active = chip === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setChip(item.id)}
                className={cn(
                  "inline-flex h-[37px] items-center gap-2.5 rounded-[12px] px-5 text-[14px] font-semibold",
                  active ? "bg-primary text-white" : "border border-line bg-white text-ink hover:bg-slate-50",
                )}
              >
                {item.niche ? <NicheIcon id={item.niche} className="size-[18px]" /> : <LayoutGrid className="size-[18px]" />} {item.label}
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {list.map((template) => (
            <article
              key={template.id}
              onMouseEnter={() => setHover(template.id)}
              className={cn(
                "grid grid-cols-[1fr_104px] gap-3.5 rounded-[16px] border bg-white p-3 transition",
                hover === template.id ? "border-primary shadow-[0_10px_30px_rgba(0,96,255,0.14)]" : "border-line shadow-sm",
              )}
            >
              <div className="relative aspect-[1.7] self-center overflow-hidden rounded-[10px] ring-1 ring-black/5">
                <Image src={template.preview} alt={`${template.name} shabloni`} fill className="object-cover object-top" sizes="420px" />
              </div>
              <div className="flex min-w-0 flex-col justify-between py-1">
                <div>
                  <div className="truncate text-[15.5px] font-bold text-ink">{template.name}</div>
                  <div className="mt-1.5 inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full bg-[#edf3ff] px-2 py-1 text-[11px] font-medium text-ink">
                    <NicheIcon id={template.nicheId} className="size-4 shrink-0 text-primary" /> <span className="truncate">{template.niche}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Link href={`/shablonlar/${template.id}`} className="flex h-[30px] items-center justify-center gap-2 rounded-[8px] border border-[#cfd9ea] bg-white text-[13px] font-semibold text-ink hover:bg-slate-50">
                    <Eye className="size-4" /> Ko&apos;rish
                  </Link>
                  <button
                    onClick={() => { patchOnboarding({ niche: template.nicheId, template: template.id, color: "shablon", ...BLANK }); router.push("/boshlash/malumot"); }}
                    className="flex h-[30px] w-full items-center justify-center gap-2 rounded-[8px] bg-primary text-[13px] font-semibold text-white"
                  >
                    <Check className="size-4" /> Tanlash
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {list.length === 0 ? <p className="mt-10 text-center text-muted">Shablon topilmadi. Boshqa so&apos;z bilan qidiring.</p> : null}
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
