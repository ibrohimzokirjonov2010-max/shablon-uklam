import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Monitor, Play, Plus, Redo2, Shield, Smartphone, Sparkles, Undo2, Zap } from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { Logo } from "@/components/logo";
import { photos, niches } from "@/lib/data/seed";

const steps = [
  { n: "1", title: "Soha tanlang", text: "Biznesingizga mos shablonni tanlang.", icon: "grid" },
  { n: "2", title: "Ma'lumot kiriting", text: "Logo, matn va rasmlaringizni qo'shing.", icon: "pen" },
  { n: "3", title: "Chop eting", text: "Saytingizni bir tugma bilan ishga tushiring.", icon: "rocket" },
];

const industryPhotos: Record<string, string> = {
  kiyim: photos.rack,
  atir: photos.perfume,
  kafe: photos.coffee,
  klinika: photos.doctor,
  salon: photos.spa,
  boshqa: photos.woman,
};

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-6 pb-8 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-3 py-1.5 text-[13px] font-medium text-primary">
            <Sparkles className="size-3.5" />
            Kichik bizneslar uchun sayt konstruktori
          </div>
          <h1 className="mt-5 max-w-[560px] text-[42px] font-bold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[56px]">
            Biznesingiz uchun sayt — <span className="text-primary underline decoration-[3px] underline-offset-[6px]">10 daqiqada</span>
          </h1>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-body">
            Dasturchisiz. Shablonni tanlang, ma&apos;lumotlarni kiriting, chop eting.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/boshlash" className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-primary px-5 text-[15px] font-semibold text-white shadow-sm hover:bg-primary-hover">
              <Plus className="size-4" /> Bepul boshlash <ArrowRight className="size-4" />
            </Link>
            <Link href="/shablonlar" className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-line bg-white px-5 text-[15px] font-semibold text-ink hover:bg-slate-50">
              <Play className="size-4 fill-ink" /> Shablonlarni ko&apos;rish
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-body">
            <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-primary" /> Texnik bilim kerak emas</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="size-4 text-primary" /> Tez va oson</span>
            <span className="inline-flex items-center gap-1.5"><Shield className="size-4 text-primary" /> Ishonchli va xavfsiz</span>
          </div>
        </div>

        <div className="rounded-[22px] border border-line bg-white p-3 shadow-md">
          <div className="flex items-center gap-2 rounded-t-2xl border-b border-line bg-[#f8fafc] px-3 py-2">
            <Logo size={22} compact />
            <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-muted shadow-sm">Mening saytim</span>
            <span className="ml-auto flex items-center gap-1.5 text-muted">
              <Monitor className="size-3.5" />
              <Smartphone className="size-3.5" />
              <Undo2 className="size-3.5" />
              <Redo2 className="size-3.5" />
            </span>
            <span className="rounded-md border border-line bg-white px-2 py-1 text-[11px]">Saqlash</span>
            <span className="rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-white">Chop etish</span>
          </div>
          <div className="grid grid-cols-[92px_1fr]">
            <div className="space-y-1 border-r border-line p-2 text-[10px] text-muted">
              {["Bo'limlar", "Sahifalar", "Dizayn", "Matn", "Rasmlar", "Tugmalar", "Sozlamalar"].map((item, index) => (
                <div key={item} className={`rounded-md px-2 py-1.5 ${index === 0 ? "bg-primary-soft font-medium text-primary" : ""}`}>
                  {item}
                </div>
              ))}
            </div>
            <div className="p-3">
              <div className="overflow-hidden rounded-xl border border-line bg-white">
                <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-[10px]">
                  <span className="font-semibold text-ink">ModaShop</span>
                  <span className="text-muted">Bosh sahifa · Mahsulotlar · Aloqalar</span>
                </div>
                <div className="grid grid-cols-2 items-center gap-2 p-3">
                  <div>
                    <div className="text-[15px] font-bold leading-tight text-ink">Zamonaviy kiyimlar do&apos;koni</div>
                    <p className="mt-1 text-[9px] text-muted">Ayollar va erkaklar uchun sifatli va zamonaviy kiyimlar</p>
                    <span className="mt-2 inline-flex rounded-md bg-ink px-2 py-1 text-[9px] text-white">Xarid qilish →</span>
                  </div>
                  <div className="relative h-[110px] overflow-hidden rounded-lg">
                    <Image src={photos.rack} alt="Kiyim do'koni" fill className="object-cover" sizes="240px" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="qanday" className="mx-auto max-w-[1180px] px-6 py-12">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-[32px] font-bold tracking-tight text-ink">Qanday ishlaydi?</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
              <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">{step.n}</span>
              <div>
                <div className="font-semibold text-ink">{step.title}</div>
                <p className="text-[13px] text-muted">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 pb-16">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-[28px] font-bold tracking-tight text-ink">Biznesingizga mos shablonlarni tanlang</h2>
          <Link href="/shablonlar" className="text-sm font-medium text-primary">
            Barcha shablonlarni ko&apos;rish →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {niches.map((niche) => (
            <Link key={niche.id} href={`/shablonlar?soha=${niche.id}`} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="relative h-36">
                <Image src={industryPhotos[niche.id]} alt="" fill className="object-cover" sizes="360px" />
              </div>
              <div className="p-4">
                <div className="font-semibold text-ink">{niche.title}</div>
                <p className="mt-1 text-[13px] text-muted">{niche.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Ko&apos;rish <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
