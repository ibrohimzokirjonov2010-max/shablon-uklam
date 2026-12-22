import Link from "next/link";
import Image from "next/image";
import {
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bold,
  CircleCheck,
  CirclePlay,
  CirclePlus,
  Cloud,
  File,
  Hexagon,
  Image as ImageIcon,
  Italic,
  LayoutGrid,
  MessageSquare,
  Monitor,
  Palette,
  Pencil,
  Redo2,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  SquareStack,
  Trash2,
  Type,
  Underline,
  Undo2,
  Zap,
} from "lucide-react";
import { MarketingShell } from "@/components/marketing";
import { Brush, HangerIcon, NicheIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { niches } from "@/lib/data/seed";

const steps = [
  { n: "1", title: "Soha tanlang", text: "Biznesingizga mos shablonni tanlang.", icon: LayoutGrid },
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

const shortTitle: Record<string, string> = { kafe: "Kafe", klinika: "Klinika", salon: "Salon" };

const rail = [
  { label: "Bo'limlar", icon: SquareStack, on: true },
  { label: "Sahifalar", icon: File },
  { label: "Dizayn", icon: Palette },
  { label: "Matn", icon: Type },
  { label: "Rasmlar", icon: ImageIcon },
  { label: "Tugmalar", icon: MessageSquare },
  { label: "Sozlamalar", icon: Hexagon },
];

const corners = [
  "left-0 top-0",
  "left-1/2 top-0",
  "left-full top-0",
  "left-0 top-1/2",
  "left-full top-1/2",
  "left-0 top-full",
  "left-1/2 top-full",
  "left-full top-full",
];

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 pb-6 pt-5 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e0ecff] px-3 py-1.5 text-[13px] font-medium text-primary">
            <Zap className="size-4" />
            Kichik bizneslar uchun sayt konstruktori
          </div>
          <h1 className="mt-3 text-[34px] font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[46px]">
            Biznesingiz uchun
            <br />
            sayt — <Brush>10 daqiqada</Brush>
          </h1>
          <p className="mt-5 max-w-[430px] text-[16.5px] leading-[1.35] text-muted">
            Dasturchisiz. Shablonni tanlang, ma&apos;lumotlarni kiriting, chop eting.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/boshlash" className="inline-flex h-[44px] items-center gap-2.5 rounded-[11px] bg-primary px-7 text-[15px] font-semibold text-white">
              <CirclePlus className="size-5" /> Bepul boshlash <ArrowRight className="size-4" />
            </Link>
            <Link href="/shablonlar" className="inline-flex h-[44px] items-center gap-2.5 rounded-[11px] border border-[#cfd9ea] bg-white px-6 text-[15px] font-semibold text-ink hover:bg-slate-50">
              <CirclePlay className="size-5" /> Shablonlarni ko&apos;rish
            </Link>
          </div>
          <p className="mt-3 text-[13.5px] text-muted">Sayt yaratish va chiqarish hozir bepul: onlayn to&apos;lov hali ulanmagan, karta so&apos;ralmaydi.</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-ink">
            <span className="inline-flex items-center gap-2"><CircleCheck className="size-5 text-primary" /> Texnik bilim kerak emas</span>
            <span className="inline-flex items-center gap-2"><Zap className="size-5 text-primary" /> Tez va oson</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /> Ishonchli va xavfsiz</span>
          </div>
        </div>

        <div className="hidden overflow-hidden rounded-[18px] border-[6px] border-[#d9e3f4] bg-white shadow-[0_20px_50px_rgba(22,45,106,0.16)] md:block">
          <div className="grid grid-cols-[118px_1fr]">
            <div className="border-r border-line">
              <div className="px-3 py-3"><Logo size={18} className="!gap-1.5 [&>span]:!text-[12px]" /></div>
              <div className="space-y-1 px-2 py-1.5 text-[11px] font-medium text-body">
                {rail.map((item) => (
                  <div key={item.label} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-[7px] ${item.on ? "bg-primary-soft text-primary" : ""}`}>
                    <item.icon className="size-[14px]" /> {item.label}
                  </div>
                ))}
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex h-[44px] items-center gap-2 border-b border-line px-4 text-[11px] font-medium text-ink">
                Mening saytim
                <span className="ml-auto flex items-center rounded-lg bg-slate-100 p-0.5">
                  <span className="grid h-6 w-7 place-items-center rounded-md bg-white shadow-sm"><Monitor className="size-3.5" /></span>
                  <span className="grid h-6 w-7 place-items-center"><Smartphone className="size-3.5" /></span>
                </span>
                <Undo2 className="ml-auto size-3.5" />
                <Redo2 className="size-3.5" />
                <span className="ml-2 inline-flex items-center gap-1"><Cloud className="size-3.5 text-primary" /> Saqlash</span>
                <span className="ml-1 rounded-lg bg-[linear-gradient(180deg,#1f7bff,#0052ee)] px-3.5 py-1.5 font-semibold text-white">Chop etish</span>
              </div>
              <div className="bg-[#dfe7f3] p-4 pb-0">
                <div className="overflow-hidden rounded-t-lg bg-white">
                  <div className="flex items-center gap-4 px-6 py-3 text-[9.5px] font-medium text-ink">
                    <span className="mr-auto inline-flex items-center gap-1.5 text-[13px] font-bold"><HangerIcon className="size-4" /> ModaShop</span>
                    <span>Bosh sahifa</span>
                    <span>Mahsulotlar</span>
                    <span>Aksiyalar</span>
                    <span>Biz haqimizda</span>
                    <span>Aloqa</span>
                    <ShoppingCart className="size-3.5" />
                  </div>
                  <div className="relative h-[212px] bg-[#f6f3f0]">
                    <div className="absolute inset-y-0 right-0 w-[48%]">
                      <Image src="/design/rack-plant.jpg" alt="Paltolar" fill priority className="object-cover" sizes="520px" />
                      <div className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,#f6f3f0,transparent)]" />
                    </div>
                    <div className="absolute left-[18%] top-0.5 flex items-center gap-4 rounded-xl bg-white px-4 py-1.5 text-ink shadow-[0_8px_22px_rgba(22,45,106,0.16)]">
                      <Bold className="size-3.5" /><Italic className="size-3.5" /><Underline className="size-3.5" /><AlignLeft className="size-3.5" /><AlignRight className="size-3.5" /><Trash2 className="size-3.5 text-red-500" />
                    </div>
                    <div className="absolute left-4 top-[38px]">
                      <div className="relative border border-dashed border-primary px-3.5 py-1">
                        {corners.map((spot) => <span key={spot} className={`absolute size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-primary ${spot}`} />)}
                        <div className="text-[23px] font-extrabold leading-[1.16] tracking-tight text-ink">Zamonaviy<br />kiyimlar do&apos;koni</div>
                      </div>
                      <p className="mt-2 pl-3.5 text-[11px] leading-snug text-muted">Ayollar va erkaklar uchun sifatli<br />va zamonaviy kiyimlar</p>
                      <span className="ml-3.5 mt-3 inline-flex items-center gap-2 rounded-md bg-[#1c2739] px-3.5 py-1.5 text-[10.5px] font-medium text-white">Xarid qilish <ArrowRight className="size-3" /></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white/60">
        <section id="qanday" className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center">
          <h2 className="shrink-0 pr-6 text-[26px] font-extrabold text-ink">Qanday ishlaydi?</h2>
          <div className="flex flex-1 flex-col items-stretch gap-3 md:flex-row md:items-center">
            {steps.map((step, index) => (
              <div key={step.n} className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex min-h-[70px] min-w-0 flex-1 items-center gap-3 rounded-2xl border border-line bg-white px-3.5 shadow-sm">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e0ecff] text-[16px] font-bold text-primary">{step.n}</span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f0f5ff] text-primary"><step.icon className="size-[22px]" strokeWidth={1.8} /></span>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-ink">{step.title}</div>
                    <p className="text-[12px] leading-[1.25] text-muted">{step.text}</p>
                  </div>
                </div>
                {index < steps.length - 1 ? <ArrowRight className="hidden size-5 shrink-0 text-primary md:block" /> : null}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-[1200px] px-5 pb-6 pt-4">
        <div className="mb-3 flex items-end max-sm:flex-wrap justify-between gap-3">
          <h2 className="text-[25px] font-extrabold leading-tight text-ink">Biznesingizga mos shablonlarni tanlang</h2>
          <Link href="/shablonlar" className="inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-primary">
            Barcha shablonlarni ko&apos;rish <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {niches.map((niche) => (
            <Link key={niche.id} href={`/shablonlar?soha=${niche.id}`} className="overflow-hidden rounded-[14px] border border-line bg-white shadow-sm transition hover:border-primary hover:shadow-md">
              <div className="relative h-[70px]">
                <Image src={industryPhotos[niche.id]} alt="" fill className="object-cover" sizes="260px" />
              </div>
              <div className="flex items-end gap-2 p-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
                    <NicheIcon id={niche.id} className="size-5 shrink-0 text-primary" /> <span className="truncate">{shortTitle[niche.id] ?? niche.title}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-[1.3] text-muted">{niche.text}</p>
                </div>
                <span className="mb-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#e0ecff] text-primary"><ArrowRight className="size-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
