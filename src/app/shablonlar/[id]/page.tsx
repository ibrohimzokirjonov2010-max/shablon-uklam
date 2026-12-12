"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { MarketingShell } from "@/components/marketing";
import { MiniStore } from "@/components/site-preview";
import { templates } from "@/lib/data/seed";

export default function TemplatePage() {
  const params = useParams<{ id: string }>();
  const template = templates.find((item) => item.id === params.id) ?? templates[0];
  return (
    <MarketingShell>
      <div className="mx-auto grid max-w-[1000px] items-start gap-8 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr]">
        <MiniStore name={template.name} title={template.title} text={template.text} image={template.image} dark={template.tone === "dark"} className="shadow-md" />
        <div>
          <div className="text-sm text-muted">{template.niche}</div>
          <h1 className="mt-1 text-3xl font-bold text-ink">{template.name}</h1>
          <p className="mt-3 text-body">{template.text}. Shablonni tanlasangiz, onboardingda biznes ma&apos;lumotlaringiz shu ko&apos;rinishga tushadi.</p>
          <div className="mt-6 flex gap-2">
            <Link href={`/boshlash?shablon=${template.id}`} className="inline-flex h-11 items-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white">Tanlash</Link>
            <Link href="/shablonlar" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-sm font-medium">Orqaga</Link>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
