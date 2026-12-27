"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check, Monitor, Smartphone } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { startWith } from "@/lib/wizard";
import { ShopProvider } from "@/components/shop";
import { Storefront } from "@/components/storefront";
import { templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { buildTemplate } from "@/lib/templates";
import { slugOf } from "@/lib/wizard";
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
    startWith(template.id, template.nicheId);
    router.push("/boshlash?savol=nom");
  };
  return (
    <MarketingShell>
      <div className="mx-auto grid max-w-[1245px] items-start gap-6 px-5 pb-10 pt-4 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Link href="/shablonlar" className="inline-flex h-[37px] items-center gap-2 rounded-[8px] px-1 text-[16px] font-semibold text-ink hover:bg-slate-50"><ArrowLeft className="size-4" /> Shablonlar</Link>
            <div className="flex rounded-[8px] bg-[#EEF1EE] p-1">
              {views.map((item) => <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={cn("inline-flex h-[31px] items-center gap-2 rounded-[6px] px-3.5 text-[14.5px] font-semibold", view === item.id ? "bg-primary text-white" : "text-ink hover:bg-slate-50")}><item.icon className="size-4" /> {item.label}</button>)}
            </div>
          </div>
          <div className={cn(site.style.design === "klub-c1" || site.style.design === "uy-c1" ? "overflow-clip" : "overflow-hidden", "rounded-[8px] border border-[#CBD4CF] bg-white", view === "phone" && "mx-auto max-w-[390px]")}>
            <div className="flex h-[34px] items-center gap-[7px] border-b border-line bg-[#EEF1EE] px-4"><span className="size-[10px] rounded-full bg-[#ff6159]" /><span className="size-[10px] rounded-full bg-[#ffbd2e]" /><span className="size-[10px] rounded-full bg-[#28c941]" /><span className="ml-3 truncate text-[12px] text-muted">{slugOf(template.name)}.saytstudio.uz</span></div>
            <ShopProvider key={`${template.id}-${view}`} site={site} slug={`namuna-${template.id}`} local demo><Storefront site={site} selectedId={null} rich /></ShopProvider>
          </div>
        </div>
        <aside className="border-t-2 border-[#14201A] pt-5 text-[#14201A] lg:sticky lg:top-[90px]">
          <p className="text-[16px] text-[#55635B]">{template.niche}</p>
          <h1 className="dsp mt-1 text-[44px] font-black leading-[0.98]">{template.name}</h1>
          <p className="mt-1 mt-2 text-[17px] leading-[1.45] text-[#55635B]">{template.text}.</p>
          <ul className="mt-4 space-y-2.5 text-[16px]">
            {[`${goods}: ${site.products.length} ta namuna`, `${site.sections.length} ta bo'lim, hammasi tahrirlanadi`, "Telefon va kompyuterga mos", "Rang, shrift va rasmlar o'zgaradi"].map((item) => <li key={item} className="flex gap-2.5"><Check className="mt-[2px] size-4 shrink-0 text-primary" strokeWidth={2.6} /> {item}</li>)}
          </ul>
          <button type="button" onClick={choose} className="mt-5 flex h-[46px] w-full items-center justify-center gap-2 rounded-[8px] bg-primary text-[17px] font-semibold text-white hover:bg-primary-hover"><Check className="size-5" /> Shu shablonni tanlash</button>
          <p className="mt-3 text-[15px] leading-snug text-[#55635B]">Mahsulot va narxlar namuna. Tanlagandan keyin o&apos;zingiznikini yozasiz.</p>
        </aside>
      </div>
    </MarketingShell>
  );
}
