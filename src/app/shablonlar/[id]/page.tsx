"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, Monitor, Smartphone } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { BLANK } from "@/components/onboarding";
import { NicheIcon } from "@/components/icons";
import { Storefront } from "@/components/storefront";
import { templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { buildTemplate } from "@/lib/templates";
import { cn } from "@/lib/cn";

const views = [{ id: "desk", label: "Kompyuter", icon: Monitor }, { id: "phone", label: "Telefon", icon: Smartphone }] as const;

export default function TemplatePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { patchOnboarding } = useApp();
  const [view, setView] = useState<"desk" | "phone">("desk");
  const template = templates.find((item) => item.id === params.id) ?? templates[0];
  const site = useMemo(() => buildTemplate(template.id), [template.id]);
  const goods = site.sections.find((section) => section.type === "products")?.label ?? "Mahsulotlar";
  const choose = () => {
    patchOnboarding({ niche: template.nicheId, template: template.id, color: "shablon", ...BLANK });
    router.push("/boshlash/malumot");
  };
  return (
    <MarketingShell>
      <div className="mx-auto grid max-w-[1245px] items-start gap-6 px-5 pb-10 pt-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Link href="/shablonlar" className="inline-flex h-[37px] items-center gap-2 rounded-[11px] border border-line bg-white px-4 text-[14px] font-semibold text-ink hover:bg-slate-50"><ArrowLeft className="size-4" /> Shablonlar</Link>
            <div className="flex rounded-[12px] border border-line bg-white p-1">
              {views.map((item) => <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={cn("inline-flex h-[31px] items-center gap-2 rounded-[9px] px-3.5 text-[13px] font-semibold", view === item.id ? "bg-primary text-white" : "text-ink hover:bg-slate-50")}><item.icon className="size-4" /> {item.label}</button>)}
            </div>
          </div>
          <div className={cn("overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_16px_44px_rgba(22,45,106,0.12)]", view === "phone" && "mx-auto max-w-[390px]")}>
            <div className="flex h-[34px] items-center gap-[7px] border-b border-line bg-[#f5f8fe] px-4"><span className="size-[10px] rounded-full bg-[#ff6159]" /><span className="size-[10px] rounded-full bg-[#ffbd2e]" /><span className="size-[10px] rounded-full bg-[#28c941]" /><span className="ml-3 truncate text-[12px] text-muted">{template.id}.saytstudio.uz</span></div>
            <Storefront key={`${template.id}-${view}`} site={site} selectedId={null} rich />
          </div>
        </div>
        <aside className="rounded-[18px] border border-line bg-white p-5 shadow-sm lg:sticky lg:top-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#edf3ff] px-3 py-1 text-[12.5px] font-medium text-ink"><NicheIcon id={template.nicheId} className="size-4 text-primary" /> {template.niche}</div>
          <h1 className="mt-3 text-[28px] font-extrabold leading-tight text-ink">{template.name}</h1>
          <p className="mt-1 text-[14.5px] leading-relaxed text-body">{template.text}.</p>
          <ul className="mt-4 space-y-2.5 text-[14px] text-ink">
            {[`${goods}: ${site.products.length} ta namuna`, `${site.sections.length} ta bo'lim, hammasi tahrirlanadi`, "Telefon va kompyuterga mos", "Rang, shrift va rasmlar o'zgaradi"].map((item) => <li key={item} className="flex gap-2.5"><Check className="mt-[2px] size-4 shrink-0 text-primary" strokeWidth={2.6} /> {item}</li>)}
          </ul>
          <button type="button" onClick={choose} className="mt-5 flex h-[46px] w-full items-center justify-center gap-2 rounded-[12px] bg-primary text-[15px] font-semibold text-white hover:bg-primary-hover"><Check className="size-5" /> Shu shablonni tanlash</button>
          <p className="mt-3 text-[12.5px] leading-snug text-muted">Mahsulot va narxlar namuna. Tanlagandan keyin o&apos;zingiznikini yozasiz.</p>
        </aside>
      </div>
    </MarketingShell>
  );
}
