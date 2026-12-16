import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bold,
  Check,
  Grid2x2,
  Italic,
  LayoutGrid,
  List,
  Monitor,
  Palette,
  Pencil,
  Play,
  Plus,
  Redo2,
  Rocket,
  Shield,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  Underline,
  Undo2,
  Zap,
} from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { Logo } from "@/components/logo";
import { niches } from "@/lib/data/seed";

const steps = [
  { n: "1", title: "Soha tanlang", text: "Biznesingizga mos shablonni tanlang.", icon: Grid2x2 },
  { n: "2", title: "Ma'lumot kiriting", text: "Logo, matn va rasmlaringizni qo'shing.", icon: Pencil },
  { n: "3", title: "Chop eting", text: "Saytingizni bir tugma bilan ishga tushiring.", icon: Rocket },
];

const industryPhotos: Record<string, string> = {
  kiyim: "/design/kiyim.jpg",
  atir: "/design/atir.jpg",
  kafe: "/design/kafe.jpg",
  klinika: "/design/klinika.jpg",
  salon: "/design/salon.jpg",
  boshqa: "/design/boshqa.jpg",
};

const rail = [
  { label: "Bo'limlar", icon: LayoutGrid, on: true },
  { label: "Sahifalar", icon: LayoutGrid },
  { label: "Dizayn", icon: Palette },
  { label: "Matn", icon: Type },
  { label: "Rasmlar", icon: Grid2x2 },
  { label: "Tugmalar", icon: Plus },
  { label: "Sozlamalar", icon: Shield },
];

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-6 pb-2 pt-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-3 py-1 text-[13px] font-medium text-primary">
            <Sparkles className="size-3.5" />
            Kichik bizneslar uchun sayt konstruktori
          </div>
          <h1 className="mt-4 max-w-[520px] text-[40px] font-bold leading-[1.08] tracking-[-0.03em] text-ink lg:text-[44px]">
            Biznesingiz uchun<br />sayt — <span className="text-primary underline decoration-[3px] underline-offset-[5px]">10 daqiqada</span>
          </h1>
          <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-body">
            Dasturchisiz. Shablonni tanlang, ma&apos;lumotlarni kiriting, chop eting.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/boshlash" className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-white shadow-sm hover:bg-primary-hover">
              <span className="grid size-5 place-items-center rounded-full border border-white/80"><Plus className="size-3" /></span>
              Bepul boshlash <ArrowRight className="size-4" />
            </Link>
            <Link href="/shablonlar" className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-[15px] font-semibold text-ink hover:bg-slate-50">
              <Play className="size-4 fill-ink" /> Shablonlarni ko&apos;rish
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-body">
            <span className="inline-flex items-center gap-1.5"><Check className="size-4 text-primary" /> Texnik bilim kerak emas</span>
            <span className="inline-flex items-center gap-1.5"><Zap className="size-4 text-primary" /> Tez va oson</span>
            <span className="inline-flex items-center gap-1.5"><Shield className="size-4 text-primary" /> Ishonchli va xavfsiz</span>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#e6ebf2] bg-white p-2.5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-2 rounded-xl bg-[#f8fafc] px-2.5 py-1.5">
            <Logo size={20} compact />
            <span className="rounded-md bg-white px-2 py-1 text-[10px] font-medium text-muted shadow-sm">Mening saytim</span>
            <span className="ml-auto flex items-center gap-1.5 text-muted">
              <Monitor className="size-3.5 text-ink" />
              <Smartphone className="size-3.5" />
              <Undo2 className="size-3.5" />
              <Redo2 className="size-3.5" />
            </span>
            <span className="rounded-md border border-line bg-white px-2 py-1 text-[10px]">Saqlash</span>
            <span className="rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-white">Chop etish</span>
          </div>
          <div className="mt-2 grid grid-cols-[108px_1fr] overflow-hidden rounded-xl border border-line">
            <div className="space-y-0.5 border-r border-line bg-white p-1.5 text-[10px] text-muted">
              {rail.map((item) => (
                <div key={item.label} className={`flex items-center gap-1.5 rounded-md px-1.5 py-1.5 ${item.on ? "bg-primary-soft font-semibold text-primary" : ""}`}>
                  <item.icon className="size-3" /> {item.label}
                </div>
              ))}
            </div>
            <div className="bg-[#f8fafc] p-2.5">
              <div className="overflow-hidden rounded-lg border border-line bg-white">
                <div className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[10px]">
                  <ShoppingBag className="size-3" />
                  <span className="font-semibold text-ink">ModaShop</span>
                  <span className="text-muted">Bosh sahifa</span>
                  <span className="text-muted">Mahsulotlar</span>
                  <span className="text-muted">Aloqalar</span>
                  <span className="text-muted">Biz haqimizda</span>
                  <span className="text-muted">Aloqa</span>
                  <ShoppingBag className="ml-auto size-3" />
                </div>
                <div className="relative grid grid-cols-[1fr_1.05fr] items-center">
                  <div className="relative z-10 p-3 pt-5">
                    <div className="absolute -top-1 left-6 z-20 flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[11px] shadow-md ring-1 ring-slate-200">
                      <Bold className="size-3.5" /><Italic className="size-3.5" /><Underline className="size-3.5" /><List className="size-3.5" /><Trash2 className="size-3.5 text-red-500" />
                    </div>
                    <div className="rounded-md border-2 border-solid border-primary px-1.5 py-1">
                      <div className="text-[15px] font-bold leading-tight text-ink">Zamonaviy kiyimlar do&apos;koni</div>
                    </div>
                    <p className="mt-1 text-[9px] leading-snug text-muted">Ayollar va erkaklar uchun sifatli va zamonaviy kiyimlar</p>
                    <span className="mt-2 inline-flex rounded-md bg-ink px-2 py-1 text-[9px] text-white">Xarid qilish →</span>
                  </div>
                  <div className="relative h-[168px] bg-white">
                    <Image src="/design/coats.jpg" alt="Paltolar" fill className="object-cover object-left" sizes="320px" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="qanday" className="mx-auto flex max-w-[1180px] items-center gap-3 px-6 py-6">
        <h2 className="shrink-0 text-[26px] font-bold tracking-tight text-ink">Qanday ishlaydi?</h2>
        <div className="flex flex-1 items-center gap-2">
          {steps.map((step, index) => (
            <div key={step.n} className="flex min-w-0 flex-1 items-center gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-line bg-white px-3 py-3.5 shadow-sm">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8f1ff] px-2.5 py-2 text-primary">
                  <span className="text-sm font-bold leading-none">{step.n}</span>
                  <step.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink">{step.title}</div>
                  <p className="text-[12px] leading-snug text-muted">{step.text}</p>
                </div>
              </div>
              {index < steps.length - 1 ? <ArrowRight className="size-5 shrink-0 text-slate-400" /> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 pb-6">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-[26px] font-bold tracking-tight text-ink">Biznesingizga mos shablonlarni tanlang</h2>
          <Link href="/shablonlar" className="text-sm font-medium text-primary">Barcha shablonlarni ko&apos;rish →</Link>
        </div>
        <div className="grid grid-cols-6 gap-3">
          {niches.map((niche) => (
            <Link key={niche.id} href={`/shablonlar?soha=${niche.id}`} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <div className="relative h-[118px]">
                <Image src={industryPhotos[niche.id]} alt="" fill className="object-cover" sizes="180px" />
              </div>
              <div className="flex items-start gap-2 p-2.5">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><LayoutGrid className="size-3.5" /></span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold text-ink">{niche.title.replace(" do'koni", " do'koni").replace(" / Fast-food", "").replace(" / Shifokor", "")}</div>
                  <p className="line-clamp-2 text-[11px] leading-snug text-muted">{niche.text}</p>
                </div>
                <ArrowRight className="ml-auto mt-1 size-3.5 shrink-0 text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
