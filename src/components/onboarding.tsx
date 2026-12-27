"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CloudUpload,
  Eye,
  MapPin,
  Mic,
  Pencil,
  Phone,
  Repeat2,
  ShieldCheck,
  Store,
  Truck,
  X,
} from "lucide-react";
import { Logo } from "./logo";
import { InstagramIcon } from "./brand-icons";
import { Laptop, NicheIcon } from "./icons";
import { StorePreview } from "./site-preview";
import { photos, templates } from "@/lib/data/seed";
import { isTemplate, templateColor, templateOf } from "@/lib/templates";
import { cleanPhone, phoneField } from "@/lib/phone";
import { shrinkImage } from "@/lib/image";
import { useApp } from "@/lib/data/store";
import { cn } from "@/lib/cn";
import type { NicheId } from "@/lib/data/types";

const niches: { id: NicheId; title: string; text: string }[] = [
  { id: "kiyim", title: "Kiyim do'koni", text: "Erkaklar, ayollar va bolalar kiyimlari uchun sayt." },
  { id: "atir", title: "Atir do'koni", text: "Parfyumeriya va atir mahsulotlari uchun onlayn do'kon." },
  { id: "kafe", title: "Kafe / Fast-food", text: "Kafe, restoran yoki tez ovqat uchun sayt." },
  { id: "klinika", title: "Klinika / Shifokor", text: "Tibbiy xizmatlar va onlayn qabul uchun sayt." },
  { id: "salon", title: "Go'zallik saloni", text: "Sartaroshlik, kosmetologiya va go'zallik xizmatlari uchun sayt." },
  { id: "klub", title: "Kompyuter xona", text: "Kompyuter klubi, PlayStation va kinozal uchun sayt." },
  { id: "boshqa", title: "Boshqa", text: "Yuqoridagilardan boshqa biznes yo'nalishi." },
];

/** The owner fills in their own details, not the ones of the sample shop. */
export const BLANK = { name: "", about: "", phone: "", social: "", address: "" };

/** Logo, progress and headline shared by the three onboarding steps. */
function Shell({ step, title, text, children }: { step: 1 | 2 | 3 | 4; title?: string; text?: string; children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden px-5 pb-5 pt-3">
      <div className="flex flex-col items-center">
        <Link href="/"><Logo size={40} className="[&>span]:text-[27px]" /></Link>
        {step < 4 ? (
          <div className="mt-3 flex w-full max-w-[470px] items-center gap-5 text-[15px] font-semibold text-ink">
            <span className="whitespace-nowrap">{step} / 3</span>
            <div className="h-[16px] flex-1 overflow-hidden rounded-full bg-[#dfe5f1]">
              <div className="h-full rounded-full bg-[linear-gradient(180deg,#1f7bff,#0052ee)]" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
          </div>
        ) : null}
        {title ? <h1 className="mt-4 text-center text-[30px] font-extrabold leading-tight text-ink sm:text-[46px]">{title}</h1> : null}
        {text ? <p className="text-center text-[17px] text-muted sm:text-[22px]">{text}</p> : null}
      </div>
      {children}
    </div>
  );
}

function StepNav({ back, next, disabled, label = "Davom etish" }: { back: string; next: () => void; disabled?: boolean; label?: string }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      <Link href={back} className="inline-flex h-[54px] w-[212px] items-center justify-center gap-4 rounded-[13px] border border-[#cfd9ea] bg-white text-[19px] font-semibold text-ink shadow-sm hover:bg-slate-50">
        <ArrowLeft className="size-5" /> Orqaga
      </Link>
      <button disabled={disabled} onClick={next} className="inline-flex h-[54px] w-[286px] items-center justify-center gap-4 rounded-[13px] bg-primary text-[19px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
        {label} <ArrowRight className="size-5" />
      </button>
    </div>
  );
}

export function StepNiche() {
  const { onboarding, patchOnboarding } = useApp();
  const router = useRouter();
  return (
    <Shell step={1} title="Biznesingiz qaysi sohada?" text="Sizga mos shablon va bo'limlarni tayyorlaymiz.">
      <div className="mx-auto mt-9 max-w-[1135px]">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {niches.map((niche) => {
            const selected = onboarding.niche === niche.id;
            return (
              <button
                key={niche.id}
                onClick={() => patchOnboarding({ niche: niche.id, template: templateOf(niche.id), color: "shablon", ...(onboarding.name === "AromaLux" ? BLANK : {}) })}
                className={cn(
                  "relative flex min-h-[194px] flex-col items-center justify-center rounded-[20px] border bg-white px-8 text-center transition",
                  selected ? "border-primary bg-[linear-gradient(180deg,#f8fbff,#edf3ff)] shadow-[0_14px_36px_rgba(0,96,255,0.12)] ring-1 ring-primary" : "border-line shadow-sm hover:border-[#b9cbee]",
                )}
              >
                {selected ? (
                  <span className="absolute right-4 top-4 grid size-[34px] place-items-center rounded-full bg-primary text-white"><Check className="size-5" strokeWidth={2.6} /></span>
                ) : null}
                <span className="grid h-[60px] w-[76px] place-items-center rounded-[17px] bg-[#e6efff] text-primary"><NicheIcon id={niche.id} className="size-10" /></span>
                <span className="mt-2.5 text-[23px] font-bold tracking-tight text-ink">{niche.title}</span>
                <span className="mt-1 max-w-[270px] text-[17px] leading-[1.35] text-muted">{niche.text}</span>
              </button>
            );
          })}
        </div>
        <StepNav back="/" disabled={!onboarding.niche} next={() => { if (!isTemplate(onboarding.template)) patchOnboarding({ template: templateOf(onboarding.niche), color: "shablon" }); router.push("/boshlash/malumot"); }} />
      </div>
    </Shell>
  );
}

const previewFor: Record<NicheId, { image: string; title: string; dark?: boolean; nav: string[]; cta: string }> = {
  atir: { image: "/design/site/aroma.jpg", title: "Original atirlar", dark: true, nav: [], cta: "" },
  kiyim: { image: "/design/site/moda.jpg", title: "Zamonaviy kiyimlar", nav: [], cta: "" },
  kafe: { image: "/design/site/coffee.jpg", title: "Mazali taomlar", nav: [], cta: "" },
  klinika: { image: "/design/site/med.jpg", title: "Salomatlik", nav: [], cta: "" },
  salon: { image: "/design/site/beauty.jpg", title: "Go'zallik", nav: [], cta: "" },
  klub: { image: "/klub/zal-1.webp", title: "Kompyuter xona", dark: true, nav: [], cta: "" },
  boshqa: { image: "/design/site/moda.jpg", title: "Yangi sayt", nav: [], cta: "" },
};

export function StepInfo() {
  const { onboarding, patchOnboarding, applyTemplate, toast } = useApp();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const logo = onboarding.logo || null;
  const [phoneSeen, setPhoneSeen] = useState(false);
  const phoneBad = Boolean(onboarding.phone) && !cleanPhone(onboarding.phone);
  const [showLogo, setShowLogo] = useState(true);
  const missing = [
    onboarding.name.trim() ? "" : "biznes nomi",
    onboarding.about.trim() ? "" : "qisqacha tavsif",
    cleanPhone(onboarding.phone) ? "" : "to'liq telefon raqam",
    onboarding.address.trim() ? "" : "manzil",
  ].filter(Boolean);
  const invalid = missing.length > 0;
  const niche = onboarding.niche ?? "kiyim";
  const untouched = niche === "atir" && onboarding.name === "AromaLux";

  async function takeLogo(file?: File) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast("error", "Fayl 5 MB dan katta");
      return;
    }
    try {
      patchOnboarding({ logo: await shrinkImage(file, 400, "image/png") });
      setShowLogo(true);
    } catch {
      toast("error", "Bu rasm ochilmadi, boshqasini tanlang");
    }
  }

  return (
    <Shell step={2} title="Biznesingiz haqida" text="Keyin hammasini o'zgartirish mumkin.">
      <div className="mx-auto mt-5 grid max-w-[1180px] items-start gap-7 lg:grid-cols-[1.14fr_1fr]">
        <div className="relative rounded-[22px] border border-line bg-white p-6 pt-5 shadow-sm">
          <Link href="/ovoz" onClick={() => { if (isTemplate(onboarding.template)) applyTemplate(onboarding.template, templates.find((item) => item.id === onboarding.template)?.name ?? "Shablon", onboarding); }} className="absolute right-6 top-[13px] inline-flex h-[30px] items-center gap-2 rounded-full bg-[#e6efff] px-3.5 text-[13px] font-semibold text-primary hover:bg-[#d7e6ff]"><Mic className="size-4" /> Ovoz bilan to&apos;ldirish</Link>
          <div className="space-y-3.5">
            <Field icon={<Store className="size-5" />} label="Biznes nomi" required value={onboarding.name} onChange={(name) => patchOnboarding({ name })} />
            <Field icon={<Pencil className="size-5" />} label="Qisqacha tavsif (1 gap)" required value={onboarding.about} onChange={(about) => patchOnboarding({ about })} />
            <div className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              <Field icon={<Phone className="size-5" />} label="Telefon raqam" required value={onboarding.phone} onChange={(phone) => patchOnboarding({ phone })} phone error={phoneBad && phoneSeen ? "Raqamni to'liq yozing: +998 90 123 45 67" : ""} onLeave={() => setPhoneSeen(true)} />
              <Field icon={<InstagramIcon className="size-5" />} label="Telegram / Instagram" optional value={onboarding.social} onChange={(social) => patchOnboarding({ social })} />
            </div>
            <Field icon={<MapPin className="size-5" />} label="Manzil" required value={onboarding.address} onChange={(address) => patchOnboarding({ address })} />
            <div>
              <div className="mb-2 text-[15px] font-semibold text-ink">Logotipni yuklang</div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    takeLogo(event.dataTransfer.files[0]);
                  }}
                  className="flex h-[108px] flex-1 flex-col items-center justify-center rounded-[14px] border-2 border-dashed border-[#d3dced] text-[14px] text-body hover:border-primary/50 hover:bg-primary-soft/30"
                >
                  <CloudUpload className="mb-1.5 size-9 text-primary" strokeWidth={1.7} />
                  <span>Logotipni bu yerga sudrab tashlang yoki <b className="text-primary">tanlang</b></span>
                  <span className="mt-1 text-[12.5px] text-muted">PNG, JPG yoki SVG &nbsp;•&nbsp; Maksimal 5 MB</span>
                </button>
                <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/svg+xml" hidden onChange={(event) => takeLogo(event.target.files?.[0])} />
                {showLogo && onboarding.name ? (
                  <div className="relative grid size-[100px] shrink-0 place-items-center rounded-[14px] bg-[#0d0d10] text-center text-[#f3c78a]">
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logo} alt="Logotip" className="size-full rounded-[14px] object-contain p-2" />
                    ) : (
                      <span>
                        <NicheIcon id={niche} className="mx-auto size-10" />
                        <span className="mt-1 block max-w-[92px] truncate px-1 text-[15px] font-semibold text-white">{onboarding.name}</span>
                      </span>
                    )}
                    <button type="button" aria-label="Logotipni olib tashlash" onClick={() => { patchOnboarding({ logo: undefined }); setShowLogo(false); }} className="absolute -right-2.5 -top-2.5 grid size-7 place-items-center rounded-full bg-[#dfe6f5] text-ink shadow-sm"><X className="size-4" /></button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <aside className="rounded-[22px] border border-[#e0e9fb] bg-[linear-gradient(180deg,#eef4ff,#e6eeff)] p-5 pb-7">
          <div className="flex items-center gap-4">
            <span className="grid size-[46px] place-items-center rounded-[13px] bg-white text-primary shadow-sm"><Eye className="size-6" /></span>
            <div>
              <div className="text-[19px] font-bold text-ink">Saytingiz ko&apos;rinishi (oldindan)</div>
              <div className="text-[15px] text-muted">Siz kiritgan ma&apos;lumotlar asosida tayyor sahifa.</div>
            </div>
          </div>
          <div className="mt-7 overflow-hidden rounded-[14px] bg-white shadow-[0_16px_40px_rgba(22,45,106,0.16)]">
            {untouched ? (
              <Image src={previewFor.atir.image} alt="AromaLux sayti" width={900} height={560} className="h-auto w-full" />
            ) : (
              <StorePreview
                name={onboarding.name || "Biznes nomi"}
                title={onboarding.name || "Biznes nomi"}
                text={onboarding.about || "Qisqacha tavsif shu yerda chiqadi"}
                image={niche === "atir" ? photos.perfume : niche === "klinika" ? photos.doctor : niche === "salon" ? photos.spa : niche === "kafe" ? photos.coffee : photos.couple}
                dark={niche === "atir"}
                cta="Ko'rish"
                niche={niche}
              />
            )}
            <div className="h-4 bg-white" />
          </div>
        </aside>
      </div>
      {invalid ? <p className="mt-5 text-center text-[15.5px] text-body">Davom etish uchun to&apos;ldiring: <b className="font-semibold text-ink">{missing.join(", ")}</b></p> : null}
      <StepNav back="/boshlash" disabled={invalid} next={() => router.push("/boshlash/shablon")} />
    </Shell>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  required,
  optional,
  phone,
  error,
  onLeave,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  optional?: boolean;
  /** Writes the number in the standard form while it is typed. */
  phone?: boolean;
  error?: string;
  onLeave?: () => void;
}) {
  const tel = phone ? phoneField(value, onChange) : null;
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[15px] font-semibold text-ink">
        {label} {required ? <span className="text-red-500">*</span> : null}
        {optional ? <span className="font-normal text-muted">(ixtiyoriy)</span> : null}
      </span>
      <span className={cn("flex h-[41px] items-center gap-3.5 rounded-[11px] border bg-white px-4 focus-within:ring-2", error ? "border-danger focus-within:ring-danger/20" : "border-[#cfd9ea] focus-within:border-primary focus-within:ring-primary/20")}>
        <span className="text-ink">{icon}</span>
        <input value={value} onChange={(event) => onChange(event.target.value)} {...tel} required={required} aria-invalid={error ? true : undefined} onBlur={() => { tel?.onBlur(); onLeave?.(); }} className="w-full min-w-0 bg-transparent text-[15px] text-ink outline-none" />
      </span>
      {error ? <span role="alert" className="mt-1 block text-[13.5px] font-medium text-danger">{error}</span> : null}
    </label>
  );
}

const styles = [
  { id: "zamonaviy", name: "Zamonaviy", text: "Trend dizayn, zamonaviy yechim va yorqin ko'rinish.", image: "/design/site/moda.jpg", strip: true },
  { id: "nafis", name: "Nafis", text: "Elegant va premium ko'rinishdagi dizayn.", image: "/design/tpl/nafis.jpg" },
  { id: "minimal", name: "Minimal", text: "Sodda, toza va e'tiborni mahsulotga qaratadigan dizayn.", image: "/design/tpl/minimal.jpg" },
];

const colors = [
  { id: "kok", name: "Ko'k", value: "#0060FF" },
  { id: "firuza", name: "Firuza", value: "#0E9FA8" },
  { id: "binafsha", name: "Binafsha", value: "#7C22F0" },
  { id: "qizil", name: "Qizil", value: "#FF5B5F" },
  { id: "qora", name: "Qora", value: "#272C3A" },
];

const promises = [
  { icon: Truck, text: "Tez yetkazib berish" },
  { icon: ShieldCheck, text: "Sifat kafolati" },
  { icon: Repeat2, text: "Qulay qaytarish" },
];

export function StepTemplate() {
  const { onboarding, patchOnboarding, patchStyle, addSite, applyTemplate, toast } = useApp();
  const ready = isTemplate(onboarding.template);
  const own = ready ? templates.filter((item) => item.nicheId === onboarding.niche) : [];
  const cards: { id: string; name: string; text: string; image: string; strip?: boolean }[] = own.length ? own.map((item) => ({ id: item.id, name: item.name, text: item.text, image: item.preview })) : ready ? [{ id: "umumiy", name: "Universal", text: "Har qanday biznes uchun sodda va toza sahifa.", image: "/design/site/moda.jpg" }] : styles;
  const tones = ready ? [{ id: "shablon", name: "Shablon rangi", value: templateColor(onboarding.template) }, ...colors] : colors;
  const router = useRouter();
  const mark = <span className="absolute -right-2 -top-2 z-10 grid size-[30px] place-items-center rounded-full bg-primary text-white"><Check className="size-4" strokeWidth={2.8} /></span>;
  return (
    <Shell step={3} title="Shablonni tanlang" text="Biznesingizga mos dizayn va uslubni tanlang.">
      <div className="mx-auto mt-6 max-w-[1205px]">
        <div className={cn("grid gap-4", cards.length === 3 ? "md:grid-cols-3" : cards.length === 2 ? "mx-auto max-w-[800px] md:grid-cols-2" : "mx-auto max-w-[400px]")}>
          {cards.map((style) => {
            const selected = onboarding.template === style.id;
            return (
              <button
                key={style.id}
                onClick={() => patchOnboarding({ template: style.id })}
                className={cn("relative rounded-[20px] border bg-white p-3.5 pb-4 text-left transition", selected ? "border-primary bg-[#f5f9ff] shadow-[0_14px_36px_rgba(0,96,255,0.12)] ring-1 ring-primary" : "border-line shadow-sm hover:border-[#b9cbee]")}
              >
                {selected ? <span className="absolute right-5 top-5">{mark}</span> : null}
                <div className="h-[256px] overflow-hidden rounded-[12px] bg-white ring-1 ring-black/5">
                  <Image src={style.image} alt={`${style.name} dizayn`} width={860} height={540} className="w-full" />
                  {style.strip ? (
                    <div className="flex h-[40px] items-center justify-around px-2 text-[10.5px] font-medium text-ink">
                      {promises.map((item) => <span key={item.text} className="inline-flex items-center gap-1.5"><item.icon className="size-4" /> {item.text}</span>)}
                    </div>
                  ) : null}
                </div>
                <div className="mt-3 px-1 text-[18px] font-bold text-ink">{style.name}</div>
                <p className="px-1 text-[14px] text-muted">{style.text}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-6 text-center text-[21px] font-bold tracking-tight text-ink">Rang tanlang</div>
        <div className="mt-3 flex flex-wrap justify-center gap-3.5">
          {tones.map((color) => {
            const selected = onboarding.color === color.id;
            return (
              <button
                key={color.id}
                onClick={() => patchOnboarding({ color: color.id })}
                className={cn("relative flex h-[94px] w-[105px] flex-col items-center justify-center gap-2 rounded-[14px] border bg-white text-[14.5px] text-ink", selected ? "border-primary font-bold ring-1 ring-primary" : "border-line shadow-sm")}
              >
                {selected ? mark : null}
                <span className="size-[43px] rounded-full" style={{ background: color.value }} />
                {color.name}
              </button>
            );
          })}
        </div>
        <StepNav
          back="/boshlash/malumot"
          label="Saytni yaratish"
          next={() => {
            const color = colors.find((item) => item.id === onboarding.color)?.value;
            if (ready) {
              applyTemplate(onboarding.template, cards.find((item) => item.id === onboarding.template)?.name ?? "Shablon", onboarding, color);
            } else {
              patchStyle({ primary: color ?? "#0060FF" });
              addSite(onboarding.niche ?? "kiyim", onboarding.name || "Yangi sayt");
            }
            toast("info", "Sayt yaratilmoqda");
            router.push("/boshlash/tayyor");
          }}
        />
      </div>
    </Shell>
  );
}

const handles = ["left-0 top-0", "left-full top-0", "left-0 top-full", "left-full top-full"];

function Dashed({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("absolute border-2 border-dashed border-primary bg-white/60", className)}>
      {handles.map((spot) => <span key={spot} className={cn("absolute size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-[3px] border-2 border-primary bg-white", spot)} />)}
      {children}
    </div>
  );
}

const BUILD = [["Shablon o'rnatilmoqda...", "Shablon o'rnatildi"], ["Ma'lumotlar joylanmoqda...", "Ma'lumotlar joylandi"], ["Ranglar sozlanmoqda...", "Ranglar sozlandi"], ["Telefon versiyasi tekshirilmoqda...", "Telefon versiyasi tayyor"]];

export function StepBuilding() {
  const router = useRouter();
  const [done, setDone] = useState(0);
  const ready = done >= BUILD.length;
  // Qadamlar o'zi tugaydi va muharrir o'zi ochiladi, hech narsa bosish shart emas.
  useEffect(() => { router.prefetch("/studio"); }, [router]);
  useEffect(() => {
    const timer = window.setTimeout(() => { if (ready) router.replace("/studio"); else setDone(done + 1); }, ready ? 900 : 650);
    return () => window.clearTimeout(timer);
  }, [done, ready, router]);
  const { onboarding } = useApp();
  const picked = templates.find((item) => item.id === onboarding.template);
  return (
    <Shell step={4}>
      <div className="mx-auto max-w-[960px] text-center">
        <div className="relative mx-auto mt-3 w-[573px] max-w-full">
          <svg viewBox="0 0 1000 340" className="pointer-events-none absolute -inset-x-[200px] top-0 h-full" style={{ maskImage: "linear-gradient(black 55%,transparent)", WebkitMaskImage: "linear-gradient(black 55%,transparent)" }} aria-hidden>
            <path d="M0 320C80 160 200 160 260 240S700 60 800 20S960 10 1000 40V340H0Z" fill="#dfe9ff" opacity="0.55" />
          </svg>
          <div className="hidden lg:block">
            <svg viewBox="0 0 40 40" className="absolute -left-[150px] top-[42px] size-14 text-primary" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden><path d="M2 24l10 3M11 9l8 11M28 4v12" /></svg>
            <Dashed className="-left-[100px] top-[82px] z-10 h-[134px] w-[134px] -rotate-6">
              <svg viewBox="0 0 120 120" className="size-full p-3" aria-hidden>
                <rect width="120" height="72" rx="8" fill="#e6efff" />
                <circle cx="84" cy="24" r="11" fill="#5b95ff" />
                <path d="M4 66 36 30l24 26 14-14 42 24a8 8 0 0 1-8 6H12a8 8 0 0 1-8-6z" fill="#8db5ff" />
                <rect y="86" width="52" height="9" rx="4.5" fill="#cdd6ea" />
                <rect y="102" width="66" height="9" rx="4.5" fill="#cdd6ea" />
              </svg>
            </Dashed>
            <div className="absolute -right-[170px] top-[52px] flex rotate-6 gap-2 rounded-[18px] bg-white p-4 shadow-[0_16px_40px_rgba(22,45,106,0.14)]">
              {["#0060FF", "#0b1233", "#9aa8cb", "#e9effb"].map((color, index) => <span key={color} className="grid size-9 place-items-center rounded-[9px] text-white" style={{ background: color }}>{index === 0 ? <Check className="size-5" strokeWidth={3} /> : null}</span>)}
            </div>
            <Dashed className="-right-[94px] top-[166px] grid h-[86px] w-[98px] rotate-[9deg] place-items-center"><span className="text-[42px] font-semibold text-ink">Aa</span></Dashed>
          </div>
          <Laptop>
            {picked ? <Image src={picked.preview} alt={`${picked.name} shabloni`} width={900} height={529} className="w-full" /> : <StorePreview name="ModaWear" title={"Zamonaviy\nkiyimlar to'plami"} text="Ayollar va erkaklar uchun sifatli kiyimlar" image="/design/rack-plant.jpg" cta="Katalogni ko'rish" tint />}
            <div className="grid grid-cols-3 gap-2 px-5 py-2.5">
              {promises.map((item) => <span key={item.text} className="flex items-center justify-center gap-2 rounded-lg bg-[#f2f6ff] px-2 py-2 text-left text-[10px] font-medium leading-tight text-ink"><item.icon className="size-5 shrink-0" /> {item.text}</span>)}
            </div>
          </Laptop>
        </div>
        <h1 className="mt-2 text-[30px] font-extrabold text-ink sm:text-[46px]">{ready ? "Saytingiz tayyor!" : "Saytingiz tayyorlanmoqda..."}</h1>
        <div className="mx-auto mt-3 flex max-w-[770px] items-center gap-4">
          <div className="h-[18px] flex-1 overflow-hidden rounded-full bg-[#dfe5f1]">
            <div className="h-full rounded-full bg-[linear-gradient(180deg,#1f7bff,#0052ee)] transition-[width] duration-500" style={{ width: `${5 + (done / BUILD.length) * 95}%` }} />
          </div>
          <span className="w-[58px] text-right text-[21px] font-semibold tabular-nums text-ink">{Math.round(5 + (done / BUILD.length) * 95)}%</span>
        </div>
        <div className="mx-auto mt-5 max-w-[552px] rounded-[26px] border border-line bg-white px-6 py-4 text-left shadow-sm sm:px-10">
          {BUILD.map(([doing, finished], index) => (
            <div key={finished} className={cn("flex items-center gap-5 py-2 text-[19px] font-medium sm:text-[22px]", index > done ? "text-muted" : "text-ink")}>
              {index < done ? <span className="grid size-[29px] place-items-center rounded-full bg-[#0f9d4c] text-white"><Check className="size-4" strokeWidth={3} /></span> : <span className={cn("size-[29px] rounded-full border-[3.5px]", index === done ? "border-primary border-t-transparent ss-spin" : "border-[#dfe5f1]")} />}
              {index < done ? finished : doing}
            </div>
          ))}
        </div>
        <p role="status" className="mt-4 text-[15px] font-medium text-muted">{ready ? "Muharrir ochilmoqda..." : "Muharrir o'zi ochiladi, kutib turing"}</p>
      </div>
    </Shell>
  );
}
