"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleCheck, Link2, MoreHorizontal, Pencil, Plus, Rocket } from "lucide-react";
import { sitePreviews, templates } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { addressOf } from "@/lib/own";
import type { NicheId } from "@/lib/data/types";

const byNiche: Record<NicheId, string> = {
  kiyim: sitePreviews.moda,
  atir: sitePreviews.aroma,
  kafe: sitePreviews.coffee,
  klinika: sitePreviews.med,
  salon: sitePreviews.beauty,
  boshqa: sitePreviews.moda,
};

export function SitesPage() {
  const { sites: all, own, deleteSite, toast, activeSiteId, openSite, style, saved, sections } = useApp();
  const router = useRouter();
  // Faqat shu foydalanuvchining o'z saytlari, namunalar chiqmaydi.
  const sites = own ? all : [];
  const cover = (id: string) => String((id === activeSiteId ? sections : saved[id]?.sections ?? []).find((section) => section.type === "hero")?.data.image || "");
  const colorOf = (id: string) => (id === activeSiteId ? style : saved[id]?.style)?.heroColor;
  const [menu, setMenu] = useState<string | null>(null);
  return (
    <>
      <div className="px-4 py-6 md:px-[26px] md:pb-8 md:pt-[26px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[40px] font-extrabold leading-tight text-ink">Saytlarim</h1>
            <p className="text-[17px] text-muted">Barcha saytlaringiz shu yerda. Tahrirlang, statistikani ko&apos;ring yoki yangi sayt yarating.</p>
          </div>
          <Link href="/boshlash" className="inline-flex h-[51px] items-center gap-4 rounded-[13px] bg-primary px-7 text-[19px] font-semibold text-white">
            <Plus className="size-5" /> Yangi sayt
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sites.map((site) => {
            const live = site.status === "published";
            return (
              <article key={site.id} className="rounded-[18px] border border-line bg-white p-3 shadow-sm">
                <Link href={`/kabinet/${site.id}`} className="block overflow-hidden rounded-[11px] ring-1 ring-black/5">
                  {own && cover(site.id) ? <img src={cover(site.id)} alt={`${site.name} sayti`} className="aspect-[1.6] w-full object-cover" style={{ background: colorOf(site.id) }} /> : <Image src={sitePreviews[site.id] ?? templates.find((item) => item.name === site.template)?.preview ?? byNiche[site.niche]} alt={`${site.name} sayti`} width={760} height={470} className="aspect-[1.6] w-full object-cover object-top" />}
                </Link>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Link href={`/kabinet/${site.id}`} className="truncate text-[17.5px] font-bold text-ink">{site.name}</Link>
                  <span className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-1 text-[13px] font-medium ${live ? "bg-[#e2f8ea] text-[#0c8a41]" : "bg-slate-100 text-ink"}`}>
                    {live ? <CircleCheck className="size-4 fill-[#0f9d4c] text-white" /> : <Pencil className="size-4" />}
                    {live ? "Chop etilgan" : "Qoralama"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[14px] text-muted"><Link2 className="size-4 -rotate-45" /> <span className="truncate">{own ? addressOf(site.slug) : `${site.slug}.saytstudio.uz`}</span></div>
                <div className="mt-2.5 flex gap-2">
                  <Link href={`/studio?site=${site.id}`} onClick={(event) => { if (!own) return; event.preventDefault(); openSite(site.id); router.push("/studio"); }} className="inline-flex h-[36px] flex-1 items-center justify-center gap-3 rounded-[9px] bg-[#e3edff] text-[15.5px] font-semibold text-primary hover:bg-[#d5e4ff]">
                    <Pencil className="size-[18px]" /> Tahrirlash
                  </Link>
                  {own && !live ? <button type="button" aria-label="Saytni internetga chiqarish" onClick={() => { openSite(site.id); router.push("/studio/chop-etish"); }} className="inline-flex h-[36px] flex-1 items-center justify-center gap-2 rounded-[9px] bg-primary text-[15.5px] font-semibold text-white">
                    <Rocket className="size-[18px]" /> Chiqarish
                  </button> : null}
                  <div className="relative">
                    <button onClick={() => setMenu(menu === site.id ? null : site.id)} className="grid h-[36px] w-[48px] place-items-center rounded-[9px] border border-line text-ink hover:bg-slate-50" aria-label="Yana" aria-expanded={menu === site.id}>
                      <MoreHorizontal className="size-5" />
                    </button>
                    {menu === site.id ? (
                      <span className="absolute bottom-11 right-0 z-10 w-44 rounded-xl border border-line bg-white p-1 text-left text-sm shadow-md">
                        <Link href={`/kabinet/${site.id}`} className="block rounded-lg px-3 py-2 hover:bg-slate-50">Statistika</Link>
                        <Link href={`/s/${site.slug}`} className="block rounded-lg px-3 py-2 hover:bg-slate-50">Saytni ochish</Link>
                        {site.status === "draft" ? <button type="button" onClick={() => { setMenu(null); if (!window.confirm(`"${site.name}" qoralamasi o'chirilsinmi? Uni qaytarib bo'lmaydi.`)) return; deleteSite(site.id); toast("success", "Qoralama o'chirildi"); }} className="block w-full rounded-lg px-3 py-2 text-left text-danger hover:bg-red-50">O&apos;chirish</button> : null}
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
          <Link href="/boshlash" className="flex min-h-[290px] flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#a9c4f5] bg-[#f6faff] p-6 text-center hover:bg-[#edf4ff]">
            <span className="grid h-[58px] w-[64px] place-items-center rounded-[14px] bg-[#dfeaff] text-primary"><Plus className="size-8" /></span>
            <span className="mt-4 text-[21px] font-bold tracking-tight text-ink">Yangi sayt yaratish</span>
            <span className="mt-2 max-w-[280px] text-[15px] leading-snug text-muted">Shablon tanlang, ma&apos;lumotlaringizni kiriting va 10 daqiqada saytga ega bo&apos;ling.</span>
          </Link>
        </div>
      </div>
    </>
  );
}
