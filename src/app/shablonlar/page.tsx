"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Check, Coffee, Plus, Scissors, Search, Shirt, Sparkles, Stethoscope } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { MiniStore } from "@/components/site-preview";
import { templates } from "@/lib/data/seed";
import { cn } from "@/lib/cn";

const chips = [
  { id: "hammasi", label: "Hammasi", icon: Sparkles },
  { id: "Kiyim", label: "Kiyim", icon: Shirt },
  { id: "Atir", label: "Atir", icon: Sparkles },
  { id: "Kafe", label: "Kafe / Fast-food", icon: Coffee },
  { id: "Klinika", label: "Klinika", icon: Stethoscope },
  { id: "Salon", label: "Salon", icon: Scissors },
];

function Gallery() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("soha");
  const map: Record<string, string> = { kiyim: "Kiyim", atir: "Atir", kafe: "Kafe", klinika: "Klinika", salon: "Salon" };
  const [chip, setChip] = useState(initial && map[initial] ? map[initial] : "hammasi");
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
      <div className="mx-auto max-w-[1180px] px-6 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-[40px] font-bold tracking-tight text-ink">Shablonlar</h1>
            <p className="mt-1 text-body">Biznesingizga mos tayyor sayt shablonlaridan birini tanlang.</p>
          </div>
          <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-line bg-white px-3 md:w-[280px]">
            <Search className="size-4 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Shablon nomi bo'yicha qidiring..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {chips.map((item) => {
            const Icon = item.icon;
            const active = chip === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setChip(item.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium",
                  active ? "bg-primary text-white" : "border border-line bg-white text-body hover:bg-slate-50",
                )}
              >
                <Icon className="size-4" /> {item.label}
              </button>
            );
          })}
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {list.map((template) => (
            <article
              key={template.id}
              onMouseEnter={() => setHover(template.id)}
              className={cn(
                "grid grid-cols-[1.15fr_0.85fr] gap-3 rounded-2xl border bg-white p-3 shadow-sm",
                hover === template.id ? "border-primary shadow-md" : "border-line",
              )}
            >
              <MiniStore
                name={template.name}
                title={template.title}
                text={template.text}
                image={template.image}
                dark={template.tone === "dark"}
              />
              <div className="flex flex-col justify-center">
                <div className="text-lg font-semibold text-ink">{template.name}</div>
                <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-body">
                  <Plus className="size-3" /> {template.niche}
                </div>
                <Link href={`/shablonlar/${template.id}`} className="mt-4 inline-flex h-9 items-center justify-center rounded-[10px] border border-line text-sm font-medium">
                  Ko&apos;rish
                </Link>
                <button
                  onClick={() => router.push(`/boshlash?shablon=${template.id}`)}
                  className="mt-2 inline-flex h-9 items-center justify-center gap-1 rounded-[10px] bg-primary text-sm font-medium text-white"
                >
                  <Check className="size-4" /> Tanlash
                </button>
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
