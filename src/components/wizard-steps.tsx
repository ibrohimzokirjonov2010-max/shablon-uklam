"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bot, Building2, Check, Clock, Eye, Footprints, Headphones, CookingPot, Gamepad2, Gem, Grid2x2, Hamburger, Info, MapPin, Pencil, Phone, Scissors, Send, Shirt, Sparkles, SprayCan, Store, Target, Watch, X,
  type LucideIcon,
} from "lucide-react";
import { AsideRow, AsideTitle, BizCard, NavButtons, OptionRow, Split, StepHead, W, WizShell } from "./wizard-ui";
import { InstagramIcon } from "./brand-icons";
import { useApp } from "@/lib/data/store";
import { addressOf } from "@/lib/own";
import { cleanPhone, phoneField } from "@/lib/phone";
import { cn } from "@/lib/cn";
import { askStudio } from "@/lib/wizard-ai";
import {
  NICHES, catalogOf, cap, defaultAnswers, fromAppNiche, goalsFor, nicheOf, patchWizard, questionsFor, resetWizard, samplePhoto, slugOf, splitProducts, suggestFeatures, suggestGoals, useWizard,
  type Question, type Wiz, type WizNiche,
} from "@/lib/wizard";

const EXAMPLE_NAME: Record<WizNiche, string> = { fastfood: "Pablito Fast Food", stomatologiya: "Tabassum stomatologiya klinikasi", kiyim: "Moda kiyim do'koni", atir: "Aroma atirlar do'koni", soat: "Vaqt soatlar do'koni", salon: "Lola go'zallik saloni", sartarosh: "Usta Sardor sartaroshxonasi", krossovka: "Qadam krossovka do'koni", elektronika: "Smart gadjetlar do'koni", taqinchoq: "Nur Kumush taqinchoqlari", uy: "Uy Bekasi uy-ro'zg'or do'koni", klub: "Arena Gaming", boshqa: "Mening do'konim" };
const NICHE_ICON: Record<WizNiche, LucideIcon> = { fastfood: Hamburger, stomatologiya: Building2, kiyim: Shirt, atir: SprayCan, soat: Watch, salon: Scissors, sartarosh: Scissors, krossovka: Footprints, elektronika: Headphones, taqinchoq: Gem, uy: CookingPot, klub: Gamepad2, boshqa: Grid2x2 };

/** Up to three products with their picture: the owner's photo, a marked sample, or the first letter. */
export function ProductTiles({ wiz, title }: { wiz: Wiz; title?: string }) {
  const list = catalogOf(wiz).slice(0, 3);
  if (!list.length) return null;
  return (
    <div className="rounded-[20px] bg-[#F5F8F7] p-4">
      <div className="mb-3 flex items-center gap-2.5 text-[18px] font-extrabold tracking-[-0.03em]" style={{ color: W.ink }}><Store className="size-5" style={{ color: W.muted }} />{title ?? (nicheOf(wiz.niche).panel === "restaurant" ? "Asosiy mahsulotlar" : `Asosiy ${nicheOf(wiz.niche).word}`)}</div>
      <div className="grid grid-cols-3 gap-3">
        {list.map((item) => (
          <div key={item.id} className="flex flex-col items-center rounded-[16px] bg-white p-2.5 text-center shadow-sm">
            {item.image ? <img src={item.image} alt="" className="h-[64px] w-full rounded-[10px] object-cover" /> : <span className="grid h-[64px] w-full place-items-center rounded-[10px] bg-[#F3F8F6] text-[26px] font-extrabold" style={{ color: W.primary }}>{item.name[0]}</span>}
            <span className="mt-2 w-full truncate rounded-full bg-[#F6F9F8] px-2 py-1 text-[14.5px] font-bold" style={{ color: W.ink }}>{item.name}</span>
          </div>
        ))}
      </div>
      {list.some((item) => item.imageFrom === "namuna") ? <p className="mt-2.5 text-[12.5px] font-semibold" style={{ color: W.muted }}>Rasmlar namuna: o&apos;zingiznikini Kontent qadamida qo&apos;yasiz.</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------ 1. Yo'nalish */

export function StepNiche() {
  const wiz = useWizard();
  const { onboarding } = useApp();
  const router = useRouter();
  const info = wiz.niche ? nicheOf(wiz.niche) : null;
  // Shablonlar sahifasidan kelgan yo'nalish oldindan belgilanadi.
  useEffect(() => {
    if (!wiz.niche && !wiz.created && onboarding.niche) patchWizard({ niche: fromAppNiche(onboarding.niche, onboarding.template) });
  }, [wiz.niche, wiz.created, onboarding.niche, onboarding.template]);
  const pick = (id: WizNiche) => {
    if (wiz.created) resetWizard();
    if (id === wiz.niche) return;
    patchWizard({ niche: id, answers: {}, questions: null, summary: null, goals: [], features: [], copy: null, items: wiz.items.filter((item) => item.imageFrom === "client") });
  };
  const preview = (
    <>
      <div className="flex items-center gap-4">
        <span className="grid size-[56px] place-items-center rounded-[16px] bg-[#F0F5F3]" style={{ color: W.primary }}><Eye className="size-7" /></span>
        <div>
          <div className="text-[21px] font-extrabold tracking-[-0.035em]">Sizning saytingiz qanday ko&apos;rinadi?</div>
          <div className="text-[15.5px] font-semibold" style={{ color: W.muted }}>Tanlangan yo&apos;nalish bo&apos;yicha namuna. Sizniki o&apos;z ma&apos;lumotlaringiz bilan quriladi.</div>
        </div>
      </div>
      {info ? (
        <>
          <div className="relative overflow-hidden rounded-[18px] border shadow-sm" style={{ borderColor: W.line }}>
            <img src={info.sample.image} alt={info.sample.name} className="aspect-[16/9.5] w-full object-cover object-top" />
            <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[13px] font-bold text-white">Namuna</span>
          </div>
          <div className="flex items-center gap-3 rounded-[16px] bg-[#F3F8F6] px-4 py-3">
            <MapPin className="size-5 shrink-0" style={{ color: W.primary }} />
            <div className="min-w-0"><div className="text-[13.5px] font-bold" style={{ color: W.muted }}>Saytingiz manzili shunday bo&apos;ladi</div><div className="truncate text-[17px] font-extrabold" style={{ color: W.primary }}>{addressOf("biznes-nomi")}</div></div>
          </div>
          <div className="rounded-[16px] border bg-white p-4" style={{ borderColor: "#EEF4F1" }}>
            <div className="text-[16px] font-extrabold">Saytda bo&apos;ladigan {info.word} (namuna)</div>
            <div className="mt-2.5 flex flex-wrap gap-2">{info.sample.chips.map((chip) => <span key={chip} className="rounded-full border bg-[#FBFDFC] px-3.5 py-1.5 text-[15px] font-bold" style={{ borderColor: W.line }}>{chip}</span>)}</div>
          </div>
        </>
      ) : <div className="grid h-[300px] place-items-center rounded-[18px] border-2 border-dashed text-center text-[17px] font-semibold" style={{ borderColor: W.line, color: W.muted }}>Yo&apos;nalishni tanlang: namuna shu yerda chiqadi</div>}
    </>
  );
  return (
    <WizShell step={1}>
      {wiz.created ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border bg-white px-5 py-3.5 text-[16px] font-semibold" style={{ borderColor: W.line }}>
          <span><b>{wiz.name}</b> sayti yaratilgan. Yo&apos;nalishni tanlasangiz, yangi sayt boshlanadi.</span>
          <Link href="/panel" className="font-bold" style={{ color: W.primary }}>Shaxsiy panelga o&apos;tish</Link>
        </div>
      ) : null}
      <Split wide aside={<div className="space-y-4">{preview}</div>}>
        <StepHead icon={Store} title="Biznes yo'nalishingizni tanlang" text="Saytingiz qaysi sohada faoliyat yuritishini tanlang." />
        <div className="grid gap-3 sm:grid-cols-2">
          {NICHES.map((niche) => {
            const Icon = NICHE_ICON[niche.id];
            const on = niche.id === wiz.niche && !wiz.created;
            return (
              <button key={niche.id} type="button" onClick={() => pick(niche.id)} aria-pressed={on} className="relative flex items-center gap-3.5 rounded-[18px] border-2 bg-white p-3.5 text-left transition hover:border-[#D6E5DE] sm:p-4" style={{ borderColor: on ? "#97BAAA" : "#EDF3F0", background: on ? "#FAFCFB" : undefined, boxShadow: on ? "0 10px 26px rgba(29,124,80,.12)" : undefined }}>
                <span className="grid size-[56px] shrink-0 place-items-center rounded-[15px] bg-[#F3F8F6] sm:size-[64px]" style={{ color: W.primary }}><Icon className="size-8" strokeWidth={1.8} /></span>
                <span className="min-w-0">
                  <span className="block text-[20px] font-extrabold tracking-[-0.035em]">{niche.title}</span>
                  <span className="mt-0.5 block text-[14.5px] font-semibold leading-snug" style={{ color: W.muted }}>{niche.text}</span>
                </span>
                {on ? <span className="absolute right-3 top-3 grid size-7 place-items-center rounded-full text-white" style={{ background: W.primary }}><Check className="size-4" strokeWidth={3} /></span> : null}
              </button>
            );
          })}
        </div>
        <div className="mt-5 space-y-4 lg:hidden">{preview}</div>
        <NavButtons back="/" disabled={!wiz.niche || Boolean(wiz.created)} onNext={() => router.push("/boshlash/malumot")} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 2. Ma'lumotlar */

function Field({ icon: Icon, label, value, onChange, hint, required, area, phone, error, placeholder }: { icon: LucideIcon; label: string; value: string; onChange: (value: string) => void; hint?: string; required?: boolean; area?: boolean; phone?: boolean; error?: string; placeholder?: string }) {
  const tel = phone ? phoneField(value, onChange) : null;
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-2 text-[16px] font-extrabold" style={{ color: W.ink }}>{label}{required ? <span className="text-[#E5484D]">*</span> : <span className="text-[13.5px] font-semibold" style={{ color: W.muted }}>(ixtiyoriy)</span>}</span>
      <span className={cn("flex gap-3 rounded-[14px] border-2 bg-white px-4 focus-within:border-[#A1C1B2]", area ? "items-start py-3" : "h-[54px] items-center")} style={{ borderColor: error ? "#E5484D" : "#EBF1EE" }}>
        <Icon className={cn("size-5 shrink-0", area && "mt-0.5")} style={{ color: W.muted }} />
        {area
          ? <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} placeholder={placeholder} className="w-full resize-none bg-transparent text-[16.5px] font-semibold outline-none placeholder:font-medium placeholder:text-[#B8C2BD]" />
          : <input value={value} onChange={(event) => onChange(event.target.value)} {...tel} onBlur={() => tel?.onBlur()} placeholder={placeholder} className="w-full min-w-0 bg-transparent text-[16.5px] font-semibold outline-none placeholder:font-medium placeholder:text-[#B8C2BD]" />}
      </span>
      {error ? <span role="alert" className="mt-1 block text-[14px] font-semibold text-[#D93036]">{error}</span> : hint ? <span className="mt-1 block text-[13.5px] font-semibold" style={{ color: W.muted }}>{hint}</span> : null}
    </label>
  );
}

function ProductInput({ wiz }: { wiz: Wiz }) {
  const [draft, setDraft] = useState("");
  const info = nicheOf(wiz.niche);
  const add = (text: string) => {
    const names = splitProducts(text);
    if (names.length) patchWizard({ products: [...new Set([...wiz.products, ...names])].slice(0, 30), questions: null });
    setDraft("");
  };
  return (
    <div>
      <span className="mb-1.5 flex items-baseline gap-2 text-[16px] font-extrabold">Qaysi {info.word}ni sotasiz? <span className="text-[13.5px] font-semibold" style={{ color: W.muted }}>(ixtiyoriy)</span></span>
      <div className="flex min-h-[54px] flex-wrap items-center gap-2 rounded-[14px] border-2 bg-white px-3 py-2 focus-within:border-[#A1C1B2]" style={{ borderColor: "#EBF1EE" }}>
        {wiz.products.map((name) => (
          <span key={name} className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6F4] py-1 pl-3 pr-1.5 text-[15px] font-bold" style={{ color: W.primary }}>{name}<button type="button" aria-label={`${name}ni olib tashlash`} onClick={() => patchWizard({ products: wiz.products.filter((one) => one !== name), questions: null })} className="grid size-5 place-items-center rounded-full bg-white/70"><X className="size-3.5" /></button></span>
        ))}
        <input value={draft} onChange={(event) => { if (/[,;\n]$/.test(event.target.value)) add(event.target.value); else setDraft(event.target.value); }} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); add(draft); } }} onBlur={() => add(draft)} placeholder={wiz.products.length ? "Yana qo'shing..." : info.examples} className="min-w-[160px] flex-1 bg-transparent px-1 text-[16.5px] font-semibold outline-none placeholder:font-medium placeholder:text-[#B8C2BD]" />
      </div>
      <span className="mt-1 block text-[13.5px] font-semibold" style={{ color: W.muted }}>Vergul yoki Enter bilan ajrating. Narxlarni keyin qo&apos;shasiz.</span>
    </div>
  );
}

export function StepInfo() {
  const wiz = useWizard();
  const router = useRouter();
  const { patchAccount, account, own } = useApp();
  const [tried, setTried] = useState(false);
  useEffect(() => { if (!wiz.niche) router.replace("/boshlash"); }, [wiz.niche, router]);
  const phoneBad = Boolean(wiz.phone.trim()) && !cleanPhone(wiz.phone);
  const set = (key: keyof Wiz) => (value: string) => patchWizard({ [key]: value } as Partial<Wiz>);
  const rows: [LucideIcon, string, string][] = [
    [Store, "Biznes nomi", wiz.name], [Pencil, "Qisqacha ma'lumot", wiz.about], [nicheOf(wiz.niche).panel === "restaurant" ? Hamburger : wiz.niche ? NICHE_ICON[wiz.niche] : Store, nicheOf(wiz.niche).panel === "restaurant" ? "Taomlar" : cap(nicheOf(wiz.niche).word), wiz.products.join(", ")],
    [Phone, "Telefon", cleanPhone(wiz.phone) ? wiz.phone : ""], [InstagramIcon as LucideIcon, "Instagram", wiz.instagram], [Send, "Telegram", wiz.telegram], [MapPin, "Manzil", wiz.address], [Clock, "Ish vaqti", wiz.hours],
  ];
  return (
    <WizShell step={2}>
      <Split aside={(
        <>
          <BizCard wiz={wiz} />
          <AsideTitle>Kiritilgan ma&apos;lumotlar</AsideTitle>
          <div className="space-y-2">{rows.map(([icon, label, value]) => <AsideRow key={label} icon={icon} label={value ? `${label}: ${value}` : label} right={value ? undefined : <span className="text-[13px] font-semibold" style={{ color: W.muted }}>Bo&apos;sh</span>} />)}</div>
          <div className="flex gap-3 rounded-[16px] bg-[#F5F8F7] p-4 text-[14.5px] font-semibold leading-snug" style={{ color: "#5C6C65" }}><Info className="size-5 shrink-0" />Bilmagan maydonlarni o&apos;tkazib yuboring. Saytga faqat siz yozgan ma&apos;lumot chiqadi: AI telefon, narx yoki manzilni o&apos;zidan qo&apos;shmaydi.</div>
        </>
      )}>
        <StepHead icon={Store} title="Biznesingiz haqida" text="Oddiy savollar: bilganlaringizni yozing, qolganini keyin qo'shasiz." />
        <div className="space-y-4">
          <Field icon={Store} label="Biznes nomi" required value={wiz.name} onChange={set("name")} placeholder={`Masalan: ${EXAMPLE_NAME[wiz.niche ?? "boshqa"]}`} error={tried && !wiz.name.trim() ? "Biznes nomini yozing" : ""} />
          <Field icon={Pencil} label="Biznesingiz haqida qisqacha" area value={wiz.about} onChange={set("about")} placeholder="1–2 gap: nima qilasiz, nimasi bilan farq qilasiz" />
          <ProductInput wiz={wiz} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field icon={Phone} label="Telefon raqam" phone value={wiz.phone} onChange={set("phone")} placeholder="+998 90 123 45 67" error={tried && phoneBad ? "Raqamni to'liq yozing: +998 90 123 45 67" : ""} />
            <Field icon={Clock} label="Ish vaqti" value={wiz.hours} onChange={set("hours")} placeholder="Masalan: Har kuni 10:00–23:00" />
            <Field icon={InstagramIcon as LucideIcon} label="Instagram" value={wiz.instagram} onChange={set("instagram")} placeholder="@sahifangiz yoki havola" />
            <Field icon={Send} label="Telegram" value={wiz.telegram} onChange={set("telegram")} placeholder="@kanal yoki havola" />
          </div>
          <Field icon={MapPin} label="Manzil yoki Google Maps havolasi" value={wiz.address} onChange={set("address")} placeholder="Masalan: Toshkent, Chilonzor, 7-mavze" />
        </div>
        <NavButtons back="/boshlash" note={!wiz.name.trim() ? "Davom etish uchun biznes nomini yozing" : undefined} onNext={() => {
          setTried(true);
          if (!wiz.name.trim() || phoneBad) return;
          if (!own || !account.phone) patchAccount({ phone: cleanPhone(wiz.phone) ? wiz.phone : account.phone });
          router.push("/boshlash/savollar");
        }} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 3. AI savollari */

type Analysis = { summary_uz: string; goal: string; features: string[]; missing: string[] };
type Phrased = { questions: { field: string; text_uz: string; hint_uz: string; options: { key: string; label_uz: string }[] }[] };

const clock = () => new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", hour12: false });

function rulesSummary(wiz: Wiz) {
  const info = nicheOf(wiz.niche);
  const goods = wiz.products.slice(0, 4).join(", ").toLowerCase();
  const system = { restaurant: "restoran paneli (buyurtmalar, menyu, oshxona)", clinic: "klinika paneli (bemorlar, uchrashuvlar)", salon: "salon paneli (kalendar, yozilishlar)", shop: "do'kon paneli (buyurtmalar, mahsulotlar)", klub: "klub paneli (zal xaritasi, bronlar)" }[info.panel];
  return `${wiz.name || "Biznesingiz"}: ${info.short.toLowerCase()}${goods ? `, ${goods}` : ""}. Sayt uchun ${system} tayyorlanadi.`;
}

function Bubble({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-[50px] shrink-0 place-items-center rounded-[16px] bg-[#EEF0FF] text-[#43564D] sm:size-[58px]"><Bot className="size-7" /></span>
      <div className="relative max-w-[640px] rounded-[18px] rounded-tl-[6px] border bg-[#F8FBFA] px-4 py-3 pr-14 text-[17px] font-bold leading-snug" style={{ borderColor: "#EDF3F0" }}>
        {children}
        <span className="absolute bottom-2 right-3 text-[12.5px] font-semibold" style={{ color: W.muted }}>{time}</span>
      </div>
    </div>
  );
}

function Answer({ question, value, onChange, niche }: { question: Question; value: string | string[] | undefined; onChange: (value: string | string[]) => void; niche: WizNiche | null }) {
  if (question.type === "text") return <input value={typeof value === "string" ? value : ""} onChange={(event) => onChange(event.target.value)} placeholder={question.hint} className="ml-[62px] h-[54px] w-[calc(100%-62px)] rounded-[14px] border-2 bg-white px-4 text-[16.5px] font-semibold outline-none focus:border-[#A1C1B2] sm:ml-[70px] sm:w-[calc(100%-70px)]" style={{ borderColor: "#EBF1EE" }} />;
  const many = question.type === "multi";
  const list = Array.isArray(value) ? value : [];
  return (
    <div className={cn("gap-2.5 sm:ml-[70px]", many ? "flex flex-wrap" : "grid grid-cols-2")}>
      {question.options.map((option) => {
        const on = many ? list.includes(option.key) : value === option.key;
        const food = many ? samplePhoto(option.key, niche, question.options.indexOf(option)) : undefined;
        return (
          <button key={option.key} type="button" aria-pressed={on} onClick={() => onChange(many ? (on ? list.filter((one) => one !== option.key) : [...list, option.key]) : option.key)} className={cn("flex min-h-[58px] items-center gap-3 rounded-[15px] border-2 bg-white px-3.5 py-2 text-left text-[16.5px] font-extrabold leading-tight transition", many && "min-w-[140px] max-w-full")} style={{ borderColor: on ? "#A1C1B2" : "#EDF3F0", background: on ? "#F7FAF9" : undefined, color: on ? W.primary : W.ink }}>
            {food ? <img src={food} alt="" className="size-9 rounded-[9px] object-cover" /> : null}
            <span className="min-w-0 flex-1">{option.label}</span>
            {on ? <span className="grid size-7 shrink-0 place-items-center rounded-full text-white" style={{ background: W.primary }}><Check className="size-4" strokeWidth={3} /></span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function StepQuestions() {
  const wiz = useWizard();
  const router = useRouter();
  const rules = useMemo(() => questionsFor(wiz), [wiz]);
  const [busy, setBusy] = useState(!wiz.questions);
  const [time] = useState(clock);
  const started = useRef(false);
  useEffect(() => { if (!wiz.niche || !wiz.name.trim()) router.replace(wiz.niche ? "/boshlash/malumot" : "/boshlash"); }, [wiz.niche, wiz.name, router]);
  useEffect(() => {
    if (started.current || wiz.questions || !wiz.niche) return;
    started.current = true;
    const info = nicheOf(wiz.niche);
    const input = { niche: info.id, answers: { name: wiz.name, description: wiz.about, products: wiz.products.join(", "), instagram: wiz.instagram, telegram: wiz.telegram, phone: wiz.phone, maps: wiz.address, hours: wiz.hours }, skipped: ["about", "instagram", "telegram", "phone", "address", "hours"].filter((key) => !String((wiz as unknown as Record<string, unknown>)[key === "about" ? "about" : key] ?? "").trim()) };
    const fields = rules.map((question) => ({ field: question.field, answer_type: question.type === "yes_no" ? "yes_no" : question.type === "multi" ? "multi" : question.type === "text" ? "text" : "single_choice", text: question.text, options: question.options.map((option) => option.key) }));
    void Promise.all([
      askStudio<Analysis>("tahlil", { input }),
      askStudio<Phrased>("savollar", { input: { business_name: wiz.name, niche: info.id, fields } }),
    ]).then(([analysis, phrased]) => {
      // AI faqat so'zlarni o'zgartiradi: savollar ro'yxati va javob kalitlari qoidadan keladi.
      const questions = rules.map((question) => {
        const better = phrased?.questions.find((one) => one.field === question.field);
        if (!better?.text_uz.trim()) return question;
        const options = question.type === "yes_no" || question.type === "choice" ? question.options.map((option) => ({ ...option, label: better.options.find((one) => one.key === option.key)?.label_uz.trim() || option.label })) : question.options;
        return { ...question, text: better.text_uz.trim(), hint: better.hint_uz.trim() || question.hint, options };
      });
      patchWizard((old) => ({ questions, summary: analysis?.summary_uz.trim() ? { text: analysis.summary_uz.trim(), ai: true } : { text: rulesSummary(old), ai: false }, answers: defaultAnswers(old) }));
      setBusy(false);
    });
  }, [wiz, rules]);
  const questions = wiz.questions ?? rules;
  const answers = wiz.answers;
  const ready = questions.every((question) => question.type === "text" || (question.type === "multi" ? (answers[question.field] as string[] | undefined)?.length : answers[question.field]));
  const label = (question: Question) => {
    const value = answers[question.field];
    if (Array.isArray(value)) return value.join(", ");
    return question.options.find((option) => option.key === value)?.key === "ha" ? "Ha" : value === "yoq" ? "Yo'q" : String(value ?? "");
  };
  return (
    <WizShell step={3}>
      <Split aside={(
        <>
          <BizCard wiz={wiz} />
          {wiz.summary ? (
            <div className="rounded-[18px] border bg-white p-4" style={{ borderColor: "#EEF4F1" }}>
              <div className="mb-1.5 flex items-center gap-2 text-[15px] font-extrabold" style={{ color: W.primary }}><Sparkles className="size-4" />{wiz.summary.ai ? "AI biznesingizni shunday tushundi" : "Biznesingiz haqida"}</div>
              <p className="text-[15.5px] font-semibold leading-snug" style={{ color: "#4C5C55" }}>{wiz.summary.text}</p>
              {wiz.summary.ai ? <p className="mt-1.5 text-[12.5px] font-semibold" style={{ color: W.muted }}>AI yozgan xulosa. Noto&apos;g&apos;ri bo&apos;lsa, 2-qadamda tuzating.</p> : null}
            </div>
          ) : null}
          <AsideTitle>Sizning javoblaringiz</AsideTitle>
          <div className="space-y-2">{questions.map((question) => <AsideRow key={question.field} label={question.field === "products" || question.field === "products_text" ? "Asosiy mahsulotlar" : question.text.replace(/\?$/, "")} right={label(question) ? <span className={cn("max-w-[55%] truncate rounded-full px-3 py-1 text-[14px] font-bold", label(question) === "Yo'q" ? "bg-[#FFF0EE] text-[#C2412D]" : question.type === "multi" || question.type === "text" ? "bg-[#F1F6F4] text-[#0B5A3C]" : "bg-[#E4F7E9] text-[#15803D]")}>{label(question)}</span> : <span className="text-[13px] font-semibold" style={{ color: W.muted }}>Javob kutilmoqda</span>} />)}</div>
          <div className="flex gap-3 rounded-[16px] bg-[#F5F8F7] p-4 text-[14.5px] font-semibold leading-snug" style={{ color: "#5C6C65" }}><Info className="size-5 shrink-0" />Ushbu javoblar asosida {wiz.name || "saytingiz"} tuzilmasi va funksiyalari moslashtiriladi.</div>
        </>
      )}>
        <StepHead icon={Sparkles} title="AI qo'shimcha savollari" text="Saytingizni yanada mos qilish uchun bir nechta savolga javob bering." />
        {busy ? (
          <div className="flex items-center gap-4 rounded-[18px] bg-[#F6FAF8] p-5 text-[17px] font-bold" style={{ color: W.primary }}>
            <span className="size-7 rounded-full border-[3px] border-[#C8DAD2] border-t-transparent ss-spin" />AI biznesingizni o&apos;rganyapti...
          </div>
        ) : (
          <div className="space-y-4">
            <Bubble time={time}>Salom! {wiz.name} saytini yaxshiroq sozlash uchun {questions.length} ta qo&apos;shimcha savol beraman.</Bubble>
            {questions.map((question, index) => (
              <div key={question.field} className="space-y-2.5">
                <Bubble time={time}>{index + 1}. {question.text}{question.hint ? <span className="mt-1 block text-[14px] font-semibold" style={{ color: W.muted }}>{question.hint}</span> : null}</Bubble>
                <Answer niche={wiz.niche} question={question} value={answers[question.field]} onChange={(value) => patchWizard((old) => ({ answers: { ...old.answers, [question.field]: value } }))} />
              </div>
            ))}
          </div>
        )}
        <NavButtons back="/boshlash/malumot" disabled={busy || !ready} note={!busy && !ready ? "Har bir savolga javob bering" : undefined} onNext={() => {
          patchWizard((old) => {
            const text = typeof old.answers.products_text === "string" ? splitProducts(old.answers.products_text) : [];
            const products = text.length ? [...new Set([...old.products, ...text])] : old.products;
            const next = { ...old, products, answers: text.length ? { ...old.answers, products } : old.answers };
            return { products, answers: next.answers, goals: old.goals.length ? old.goals : suggestGoals(next), features: old.features.length ? old.features : suggestFeatures(next) };
          });
          router.push("/boshlash/maqsad");
        }} />
      </Split>
    </WizShell>
  );
}

/* ------------------------------------------------------------ 4. Maqsad */

export function StepGoals() {
  const wiz = useWizard();
  const router = useRouter();
  useEffect(() => { if (!wiz.niche || !wiz.name.trim()) router.replace("/boshlash"); }, [wiz.niche, wiz.name, router]);
  const goals = goalsFor(wiz);
  const toggle = (key: string) => patchWizard((old) => ({ goals: old.goals.includes(key) ? old.goals.filter((one) => one !== key) : [...old.goals, key].sort((a, b) => goals.findIndex((g) => g.key === a) - goals.findIndex((g) => g.key === b)) }));
  return (
    <WizShell step={4}>
      <Split aside={(
        <>
          <BizCard wiz={wiz} />
          <AsideTitle>Tanlangan maqsadlar</AsideTitle>
          <div className="space-y-2">{goals.filter((goal) => wiz.goals.includes(goal.key)).map((goal) => <AsideRow key={goal.key} label={goal.title} />)}</div>
          {wiz.goals[0] ? <p className="text-[14px] font-semibold" style={{ color: W.muted }}>Birinchi maqsad saytning asosiy tugmasini belgilaydi: <b style={{ color: W.ink }}>{goals.find((goal) => goal.key === wiz.goals[0])?.title}</b>.</p> : null}
          <ProductTiles wiz={wiz} />
        </>
      )}>
        <StepHead icon={Target} title="Sayt maqsadini tanlang" text="Saytingiz nimalarga xizmat qilishini belgilang." />
        <div className="mb-3 flex items-center gap-3 rounded-[14px] bg-[#F5F8F7] px-4 py-3 text-[16px] font-bold" style={{ color: "#5C6C65" }}><Info className="size-5" />Bir nechtasini tanlashingiz mumkin.</div>
        <div className="space-y-3">{goals.map((goal) => <OptionRow key={goal.key} icon={goal.icon} title={goal.title} text={goal.text} on={wiz.goals.includes(goal.key)} onClick={() => toggle(goal.key)} />)}</div>
        <NavButtons back="/boshlash/savollar" disabled={!wiz.goals.length} note={!wiz.goals.length ? "Kamida bitta maqsad tanlang" : undefined} onNext={() => router.push("/boshlash/funksiyalar")} />
      </Split>
    </WizShell>
  );
}

