"use client";

import Link from "next/link";
import { MoreHorizontal, Pencil, Plus } from "lucide-react";
import { CabinetShell } from "@/components/cabinet";
import { MiniStore } from "@/components/site-preview";
import { Badge } from "@/components/ui";
import { photos } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { useState } from "react";

const thumbs: Record<string, { image: string; title: string; text: string; dark?: boolean }> = {
  kiyim: { image: photos.woman, title: "Zamonaviy kiyimlar to'plami", text: "Ayollar va erkaklar uchun sifatli kiyimlar" },
  atir: { image: photos.perfume, title: "Original atirlar va parfyumeriya", text: "Jahon brendlarining original atirlari", dark: true },
  kafe: { image: photos.coffee, title: "Kofe, tatli va mazali taomlar", text: "Do'stlar bilan yoqimli muhitda vaqt o'tkazing." },
  klinika: { image: photos.doctor, title: "Sizning salomatligingiz — bizning ustuvor maqsadimiz", text: "Tajribali shifokorlar" },
  salon: { image: photos.spa, title: "Go'zalligingiz bizning parvarishimizda", text: "Soch, tana, yuz parvarishi" },
  boshqa: { image: photos.rack, title: "Yangi sayt", text: "Shablonni tanlang" },
};

export default function SitesPage() {
  const { sites } = useApp();
  const [menu, setMenu] = useState<string | null>(null);
  return (
    <CabinetShell>
      <div className="px-8 py-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-bold tracking-tight text-ink">Saytlarim</h1>
            <p className="mt-1 text-sm text-muted">Barcha saytlaringiz shu yerda. Tahrirlang, statistikani ko&apos;ring yoki yangi sayt yarating.</p>
          </div>
          <Link href="/boshlash" className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-primary px-4 text-sm font-semibold text-white">
            <Plus className="size-4" /> Yangi sayt
          </Link>
        </div>
        <div className="mt-6 grid gap-4 xl:grid-cols-3">
          {sites.map((site) => {
            const thumb = thumbs[site.niche];
            return (
              <article key={site.id} className="rounded-2xl border border-line bg-white p-3 shadow-sm">
                <MiniStore name={site.name} title={thumb.title} text={thumb.text} image={thumb.image} dark={thumb.dark} />
                <div className="mt-3 flex items-start justify-between px-1">
                  <div>
                    <div className="font-semibold text-ink">{site.name}</div>
                    <div className="text-[13px] text-primary">{site.slug}.saytstudio.uz</div>
                  </div>
                  <Badge tone={site.status === "published" ? "green" : "gray"} dot>
                    {site.status === "published" ? "Chop etilgan" : "Qoralama"}
                  </Badge>
                </div>
                <div className="mt-3 flex gap-2">
                  <Link href={`/studio?site=${site.id}`} className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-primary-soft text-sm font-medium text-primary">
                    <Pencil className="size-4" /> Tahrirlash
                  </Link>
                  <button onClick={() => setMenu(menu === site.id ? null : site.id)} className="relative grid size-10 place-items-center rounded-[10px] border border-line" aria-label="Yana">
                    <MoreHorizontal className="size-4" />
                    {menu === site.id ? (
                      <span className="absolute right-0 top-11 z-10 w-40 rounded-xl border border-line bg-white p-1 text-left text-sm shadow-md">
                        <Link href={`/kabinet/${site.id}`} className="block rounded-lg px-3 py-2 hover:bg-slate-50">Statistika</Link>
                        <Link href={`/s/${site.slug}`} className="block rounded-lg px-3 py-2 hover:bg-slate-50">Saytni ochish</Link>
                      </span>
                    ) : null}
                  </button>
                </div>
              </article>
            );
          })}
          <Link href="/boshlash" className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary"><Plus /></span>
            <div className="mt-3 font-semibold text-ink">Yangi sayt yaratish</div>
            <p className="mt-1 max-w-[220px] text-[13px] text-muted">Shablon tanlang, ma&apos;lumotlaringizni kiriting va 10 daqiqada saytga ega bo&apos;ling.</p>
          </Link>
        </div>
      </div>
    </CabinetShell>
  );
}
