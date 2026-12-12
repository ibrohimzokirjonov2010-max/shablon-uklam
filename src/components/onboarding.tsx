"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Coffee, MapPin, Phone, Plus, Scissors, Shirt, Sparkles, Stethoscope, Upload, X } from "lucide-react";
import { Logo } from "./logo";
import { photos, palettes } from "@/lib/data/seed";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import { MiniStore } from "./site-preview";
import type { NicheId } from "@/lib/data/types";

const niches: { id: NicheId; title: string; text: string; icon: typeof Shirt }[] = [
  { id: "kiyim", title: "Kiyim do'koni", text: "Onlayn va oflayn savdo uchun sayt", icon: Shirt },
  { id: "atir", title: "Atir do'koni", text: "Parfyumeriya va kosmetika uchun zamonaviy sayt", icon: Sparkles },
  { id: "kafe", title: "Kafe / Fast-food", text: "Menyu, buyurtma va yetkazib berish", icon: Coffee },
  { id: "klinika", title: "Klinika / Shifokor", text: "Xizmatlar, shifokorlar va qabul yozuvi", icon: Stethoscope },
  { id: "salon", title: "Go'zallik saloni", text: "Go'zallik xizmatlari va onlayn yozuv", icon: Scissors },
  { id: "boshqa", title: "Boshqa", text: "Boshqa sohalar uchun universal shablonlar", icon: Plus },
];

function Shell({ step, children }: { step: 1 | 2 | 3 | 4; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between px-6 py-5">
        <Link href="/"><Logo size={32} /></Link>
        {step < 4 ? (
          <div className="flex items-center gap-3 text-sm text-muted">
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full bg-primary" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
            <span className="font-medium text-ink">{step} / 3</span>
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function StepNiche() {
  const { onboarding, patchOnboarding } = useApp();
  const router = useRouter();
  return (
    <Shell step={1}>
      <div className="mx-auto max-w-[920px] px-6 pb-16">
        <h1 className="text-center text-[36px] font-bold tracking-tight text-ink">Biznesingiz qaysi sohada?</h1>
        <p className="mt-2 text-center text-body">Sizga mos shablon va bo&apos;limlarni tayyorlaymiz</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {niches.map((niche) => {
            const selected = onboarding.niche === niche.id;
            const Icon = niche.icon;
            return (
              <button
                key={niche.id}
                onClick={() => patchOnboarding({ niche: niche.id })}
                className={cn(
                  "relative rounded-2xl border bg-white p-5 text-left shadow-sm",
                  selected ? "border-primary bg-primary-soft/40 ring-1 ring-primary" : "border-line hover:border-slate-300",
                )}
              >
                {selected ? (
                  <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-primary text-white">
                    <Check className="size-3.5" />
                  </span>
                ) : null}
                <span className={cn("grid size-11 place-items-center rounded-xl", selected ? "bg-primary text-white" : "bg-primary-soft text-primary")}>
                  <Icon className="size-5" />
                </span>
                <div className="mt-3 font-semibold text-ink">{niche.title}</div>
                <p className="mt-1 text-[13px] text-muted">{niche.text}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-8 flex justify-between">
          <Link href="/" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-sm font-medium">Orqaga</Link>
          <button
            disabled={!onboarding.niche}
            onClick={() => router.push("/boshlash/malumot")}
            className="h-11 rounded-[10px] bg-primary px-5 text-sm font-semibold text-white disabled:opacity-50"
          >
            Davom etish
          </button>
        </div>
      </div>
    </Shell>
  );
}

export function StepInfo() {
  const { onboarding, patchOnboarding } = useApp();
  const router = useRouter();
  const invalid = !onboarding.name || !onboarding.about || !onboarding.phone || !onboarding.address;
  return (
    <Shell step={2}>
      <div className="mx-auto grid max-w-[1000px] gap-6 px-6 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <h1 className="text-[28px] font-bold tracking-tight text-ink">Biznesingiz haqida</h1>
          <p className="mt-1 text-sm text-muted">Keyin hammasini o&apos;zgartirish mumkin</p>
          <div className="mt-5 space-y-3">
            <Field icon={<Shirt className="size-4" />} label="Biznes nomi" value={onboarding.name} onChange={(name) => patchOnboarding({ name })} />
            <Field icon={<Sparkles className="size-4" />} label="Qisqacha tavsif (1 gap)" value={onboarding.about} onChange={(about) => patchOnboarding({ about })} />
            <Field icon={<Phone className="size-4" />} label="Telefon raqam" value={onboarding.phone} onChange={(phone) => patchOnboarding({ phone })} />
            <Field icon={<Sparkles className="size-4" />} label="Telegram / Instagram (ixtiyoriy)" value={onboarding.social} onChange={(social) => patchOnboarding({ social })} />
            <Field icon={<MapPin className="size-4" />} label="Manzil" value={onboarding.address} onChange={(address) => patchOnboarding({ address })} />
            <div>
              <div className="mb-1.5 text-[13px] font-medium text-ink">Logotip</div>
              <button
                onClick={() => patchOnboarding({ social: onboarding.social || "@logo" })}
                className="flex h-28 w-full flex-col items-center justify-center rounded-xl border border-dashed border-line text-sm text-muted hover:bg-slate-50"
              >
                <Upload className="mb-1 size-5" /> Logotipni yuklang
              </button>
              {onboarding.name ? (
                <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-line px-2 py-1 text-xs">
                  <span className="grid size-7 place-items-center rounded bg-primary text-white">{onboarding.name.slice(0, 1)}</span>
                  {onboarding.name}.png
                  <X className="size-3" />
                </div>
              ) : null}
            </div>
          </div>
          <div className="mt-6 flex justify-between">
            <Link href="/boshlash" className="inline-flex h-11 items-center rounded-[10px] border border-line px-5 text-sm font-medium">Orqaga</Link>
            <button disabled={invalid} onClick={() => router.push("/boshlash/shablon")} className="h-11 rounded-[10px] bg-primary px-5 text-sm font-semibold text-white disabled:opacity-50">
              Davom etish
            </button>
          </div>
        </div>
        <aside>
          <div className="text-sm font-medium text-muted">Saytingiz ko&apos;rinishi (oldindan)</div>
          <div className="mt-3 rounded-2xl border border-line bg-white p-3 shadow-sm">
            <MiniStore
              name={onboarding.name || "AromaLux"}
              title={onboarding.name || "Biznes nomi"}
              text={onboarding.about || "Qisqacha tavsif shu yerda chiqadi"}
              image={photos.perfume}
              dark
              cta="Ko'rish"
            />
          </div>
        </aside>
      </div>
    </Shell>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      <span className="flex h-11 items-center gap-2 rounded-[10px] border border-line px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
        <span className="text-muted">{icon}</span>
        <input value={value} onChange={(event) => onChange(event.target.value)} className="w-full bg-transparent text-sm outline-none" />
      </span>
    </label>
  );
}

const styles = [
  { id: "zamonaviy", name: "Zamonaviy", text: "Katta surat va aniq tugma", image: photos.woman },
  { id: "nafis", name: "Nafis", text: "Yumshoq ranglar va serif shrift", image: photos.perfume },
  { id: "minimal", name: "Minimal", text: "Ko'p bo'sh joy, oddiy katalog", image: photos.rack },
];

export function StepTemplate() {
  const { onboarding, patchOnboarding, addSite, toast } = useApp();
  const router = useRouter();
  return (
    <Shell step={3}>
      <div className="mx-auto max-w-[980px] px-6 pb-16">
        <h1 className="text-center text-[34px] font-bold tracking-tight text-ink">Shablonni tanlang</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {styles.map((style) => {
            const selected = onboarding.template === style.id;
            return (
              <button
                key={style.id}
                onClick={() => patchOnboarding({ template: style.id })}
                className={cn("overflow-hidden rounded-2xl border bg-white text-left shadow-sm", selected ? "border-primary ring-1 ring-primary" : "border-line")}
              >
                <div className="relative h-40">
                  <img src={style.image} alt="" className="size-full object-cover" />
                  {selected ? <span className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-primary text-white"><Check className="size-3.5" /></span> : null}
                </div>
                <div className="p-4">
                  <div className="font-semibold text-ink">{style.name}</div>
                  <p className="text-[13px] text-muted">{style.text}</p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-6 text-sm font-medium text-ink">Rang tanlang</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {palettes.slice(0, 5).map((palette) => (
            <button
              key={palette.id}
              onClick={() => patchOnboarding({ color: palette.id })}
              className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-sm", onboarding.color === palette.id ? "border-primary bg-primary-soft" : "border-line bg-white")}
            >
              <span className="size-5 rounded-full" style={{ background: palette.colors[0] }} />
              {palette.name.split(" ")[0]}
            </button>
          ))}
        </div>
        <div className="mt-8 flex justify-between">
          <Link href="/boshlash/malumot" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-sm font-medium">Orqaga</Link>
          <button
            onClick={() => {
              addSite(onboarding.niche ?? "kiyim", onboarding.name || "Yangi sayt");
              toast("info", "Sayt yaratilmoqda");
              router.push("/boshlash/tayyor");
            }}
            className="h-11 rounded-[10px] bg-primary px-5 text-sm font-semibold text-white"
          >
            Saytni yaratish →
          </button>
        </div>
      </div>
    </Shell>
  );
}

export function StepBuilding() {
  const router = useRouter();
  return (
    <Shell step={4}>
      <div className="mx-auto max-w-[520px] px-6 pb-20 pt-6 text-center">
        <div className="relative mx-auto h-40 w-56">
          <div className="absolute inset-x-6 top-6 h-28 rounded-xl border border-line bg-white shadow-md" />
          <img src={photos.woman} alt="" className="absolute left-0 top-0 h-16 w-20 rounded-lg object-cover shadow" />
          <div className="absolute bottom-0 right-0 rounded-lg bg-primary px-2 py-1 text-[10px] text-white">Aa</div>
        </div>
        <h1 className="mt-6 text-[32px] font-bold tracking-tight text-ink">Saytingiz tayyorlanmoqda...</h1>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[80%] rounded-full bg-primary" />
          </div>
          <span className="text-sm font-medium text-ink">80%</span>
        </div>
        <div className="mt-5 rounded-2xl border border-line bg-white p-4 text-left shadow-sm">
          {["Shablon o'rnatildi", "Ma'lumotlar joylandi", "Ranglar sozlandi"].map((item) => (
            <div key={item} className="flex items-center gap-2 py-1.5 text-sm text-ink">
              <Check className="size-4 text-success" /> {item}
            </div>
          ))}
          <div className="flex items-center gap-2 py-1.5 text-sm text-body">
            <span className="size-4 rounded-full border-2 border-primary border-t-transparent ss-spin" />
            Telefon versiyasi tekshirilmoqda...
          </div>
        </div>
        <button onClick={() => router.push("/studio")} className="mt-6 h-11 rounded-[10px] bg-primary px-5 text-sm font-semibold text-white">
          Muharrirga o&apos;tish
        </button>
      </div>
    </Shell>
  );
}
