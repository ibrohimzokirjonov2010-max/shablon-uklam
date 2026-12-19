"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Eye,
  Heart,
  Keyboard,
  Layers,
  Mic,
  Pencil,
  Phone,
  Plus,
  RotateCw,
  Tag,
  Trash2,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { EditorTop } from "./editor-shell";
import { Advisor, MiniWave, Orb, SiteBar, Spark, hush, say, speaking, StageContacts, StageFrame, StageHero, useSpeech, Waves } from "./voice-kit";
import { LogoDialog } from "./site-logo";
import { SectionView, siteVars } from "./storefront";
import { useApp } from "@/lib/data/store";
import type { Section } from "@/lib/data/types";
import { askAi } from "@/lib/answer-ai";
import { allKnown, fixAnswer, needsCheck, readPayments } from "@/lib/answer-fix";
import { defaultColumns, defaultFaqs, defaultFeatures, readJson, type FaqItem, type FeatureItem, type FooterColumn } from "@/lib/section-presets";
import { som } from "@/lib/format";
import { cn } from "@/lib/cn";

type VoiceStep = { id: string; title: string; ask: string; hint: string; skipped?: boolean; picks?: string[] };

const STEPS: VoiceStep[] = [
  { id: "name", title: "Biznes nomi", ask: "Biznesingiz nomi nima?", hint: "ModaUZ" },
  { id: "sell", title: "Nima sotasiz", ask: "Nima sotasiz?", hint: "Kiyim, aksessuarlar" },
  { id: "phone", title: "Telefon", ask: "Telefon raqamingiz qanday?", hint: "+998 90 123 45 67" },
  { id: "address", title: "Manzil", ask: "Do'koningiz qayerda? Tuman, ko'cha, mo'ljal.", hint: "Chilonzor tumani, 9-kvartal, Makro yonida" },
  { id: "hours", title: "Ish vaqti", ask: "Ish vaqtingiz qanday?", hint: "Har kuni 09:00 dan 21:00 gacha" },
  { id: "logo", title: "Logo", ask: "Logotipingiz bormi?", hint: "Bor", picks: ["Bor, yuklayman", "Hozircha yo'q"] },
  { id: "color", title: "Rang", ask: "Saytingiz qanday rangda bo'lsin?", hint: "Ko'k rang", picks: ["Ko'k", "Yashil", "Qizil", "Pushti", "Qora"] },
  { id: "delivery", title: "Yetkazish", ask: "Yetkazib berish qanday ishlaydi?", hint: "Toshkent bo'ylab bepul", picks: ["Toshkent bo'ylab", "Butun O'zbekiston", "Olib ketish"] },
  { id: "pay", title: "To'lov", ask: "Qanday to'lov qabul qilasiz?", hint: "Click, Payme va naqd", picks: ["Click, Payme va naqd", "Karta va naqd", "Faqat naqd"] },
  { id: "products", title: "Mahsulotlar", ask: "Mahsulotlarni keyinroq qo'shamizmi?", hint: "Keyinroq qo'shaman", skipped: true, picks: ["Hozir qo'shaman", "Keyinroq"] },
];

const TOTAL = STEPS.length;

/** Colours the owner may name, as the main colour of the site. */
const COLORS: [RegExp, string][] = [
  [/to['‘’ʻ`]?q sariq|olovrang/i, "#F26A00"], [/ko['‘’ʻ`]?k|moviy|havorang/i, "#0060FF"], [/yashil/i, "#0A9F45"], [/qizil/i, "#E11D2E"], [/sariq|oltin/i, "#D99A00"],
  [/pushti/i, "#E8438C"], [/binafsha|siyoh/i, "#7A3FF2"], [/jigar/i, "#8A5A34"], [/qora/i, "#0B1220"],
];

/** Answers given so far live next to the site data, so a reload keeps them. */
function readAnswers(raw: unknown): Record<string, string> {
  try { return raw ? JSON.parse(String(raw)) as Record<string, string> : {}; } catch { return {}; }
}

/** Writes one answer into the sections of the site where a visitor looks for it. */
function siteChanges(id: string, value: string, answers: Record<string, string>, sections: Section[]): [string, Section["data"]][] {
  const data = (section: string) => sections.find((item) => item.id === section)?.data ?? {};
  const features = (icon: string, title: string) => JSON.stringify(readJson<FeatureItem[]>(data("features").items, defaultFeatures).map((item) => (item.icon === icon ? { ...item, title, text: value } : item)));
  // Shablonda shu mavzudagi savol bo'lmasa, yangi savol qo'shiladi: javob yo'qolib ketmasin.
  const faqs = (topic: RegExp, ask: string) => {
    const list = readJson<FaqItem[]>(data("faq").items, defaultFaqs);
    return JSON.stringify(list.some((item) => topic.test(item.q)) ? list.map((item) => (topic.test(item.q) ? { ...item, a: value } : item)) : [...list, { q: ask, a: value }]);
  };
  const footer = (start: string, link: { label: string; href: string }) => JSON.stringify(readJson<FooterColumn[]>(data("footer").columns, defaultColumns).map((column) => ({ ...column, links: column.links.map((item) => (item.href.startsWith(start) ? link : item)) })));
  if (id === "name" || id === "sell") {
    const name = id === "name" ? value : answers.name ?? String(data("header").logoText ?? "");
    const sell = id === "sell" ? value : answers.sell;
    const changes: [string, Section["data"]][] = [
      ["header", { logoText: name }],
      ["footer", { copyright: `© ${new Date().getFullYear()} ${name}. Barcha huquqlar himoyalangan.`, ...(sell ? { text: `${name} — ${sell}` } : {}) }],
      // Namunadagi "12 000+ mijoz" kabi raqamlar haqiqiy do'kon nomi bilan chiqmasin.
      ["about", { title: `${name} haqida`, text: sell ? `${name} — ${sell}. Buyurtma va savollar uchun biz bilan bog'laning.` : `${name} haqida qisqacha yozing.`, showStats: false }],
    ];
    if (sell) changes.push(["hero", { title: sell, text: `${name}: onlayn buyurtma bering` }]);
    return changes;
  }
  if (id === "phone") return [["contact", { phone: value }], ["header", { phone: value }], ["footer", { columns: footer("tel:", { label: value, href: `tel:${value.replace(/\s/g, "")}` }) }]];
  if (id === "address") return [["contact", { voiceAddress: value, address: value }], ["footer", { columns: footer("/manzil", { label: value, href: "/manzil" }) }]];
  if (id === "hours") return [["contact", { voiceHours: value, hours: value }]];
  if (id === "delivery") return [["features", { items: features("truck", "Yetkazib berish") }], ["faq", { items: faqs(/yetkaz/i, "Yetkazib berish bormi?") }]];
  if (id === "pay") return [["footer", { payments: readPayments(value).join("|") }], ["features", { items: features("card", "To'lov") }], ["faq", { items: faqs(/to.lov/i, "To'lovni qanday qilsa bo'ladi?") }]];
  return [];
}

/** Free-text answers: the rules fix known words, the AI takes the rest. */
const FREE = ["sell", "address", "delivery"];

const AGAIN: Record<string, string> = {
  phone: "Kechirasiz, raqam to'liq emas. Masalan: 90 123 45 67",
  hours: "Kechirasiz, soatlarni tushunmadim. Masalan: 9 dan 21 gacha",
  pay: "Iltimos, to'lov turini ayting. Masalan: Click, Payme va naqd",
  color: "Kechirasiz, bu rangni tanimadim. Masalan: ko'k, yashil, pushti, qora",
};

const STAGE = "bg-[radial-gradient(circle_at_50%_30%,#f8faff,#edf3ff_75%)]";

/** Contacts as the stage shows them. Sample address until the owner answers. */
function useContacts() {
  const app = useApp();
  const data = app.sections.find((section) => section.id === "contact")?.data ?? {};
  return { ...app, phone: String(data.phone ?? "+998 90 123 45 67"), address: String(data.voiceAddress || "Toshkent sh., Chilonzor tumani, 9-kvartal, Makro yonida"), hours: String(data.voiceHours || "Har kuni: 09:00 – 21:00") };
}

const pill = "inline-flex items-center justify-center rounded-full border border-[#9fb9f0] bg-white font-medium text-[#0a3fd0]";

/* ------------------------------------------------------------------ 46 */

export function VoiceStart() {
  const { patchSection, sections, toast } = useApp();
  const router = useRouter();
  const [typing, setTyping] = useState(false);
  const [name, setName] = useState("");
  const question = "Assalomu alaykum! Biznesingiz nomi nima?";
  const answer = (value: string) => {
    const text = fixAnswer("name", value);
    if (!text) { toast("info", "Biznes nomini yozing"); return; }
    siteChanges("name", text, {}, sections).forEach(([id, data]) => patchSection(id, data));
    patchSection("header", { voiceAnswers: JSON.stringify({ name: text }), voiceTyping: typing });
    toast("success", `Yozib oldim: ${text}`);
    router.push("/ovoz/savol");
  };
  const speech = useSpeech(answer);
  return (
    <div className={cn("relative flex min-h-screen flex-col overflow-hidden tracking-[-0.035em] text-ink", STAGE)}>
      <svg viewBox="0 0 1400 330" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] w-full" aria-hidden>
        <defs><linearGradient id="vw1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#cfe2ff" stopOpacity=".8" /><stop offset="1" stopColor="#f3f7ff" stopOpacity=".2" /></linearGradient><linearGradient id="vw2" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#bcd6ff" stopOpacity=".9" /><stop offset="1" stopColor="#f3f7ff" stopOpacity=".2" /></linearGradient></defs>
        <path d="M0 45c140 20 200 150 330 230 60 35 120 50 190 55H0z" fill="url(#vw1)" /><path d="M0 195c120-10 190 70 290 135H0z" fill="url(#vw2)" opacity=".7" /><path d="M1400 115c-130 30-190 130-320 190-40 15-80 22-120 25h440z" fill="url(#vw1)" /><path d="M1400 195c-90 20-150 90-230 135h230z" fill="url(#vw2)" opacity=".8" />
      </svg>
      <EditorTop onSave={() => toast("success", "O'zgarishlar saqlandi")} />
      <div className="relative flex flex-1 flex-col items-center px-4 pb-[18px] pt-[25px]">
        <Link href="/studio" className="absolute left-4 top-[25px] flex h-[35px] items-center gap-[11px] rounded-[10px] border border-line/70 bg-white/80 px-[18px] text-[14px] font-medium shadow-[0_2px_8px_rgba(20,50,120,.04)] lg:left-[28px]"><ArrowLeft className="size-[19px]" /> Orqaga</Link>
        <div className="ml-24 flex h-[35px] items-center rounded-[11px] bg-white/85 px-[20px] text-[14.5px] font-semibold shadow-[0_2px_12px_rgba(20,50,120,.06)] md:ml-0">Savol 1 / {TOTAL}<span className="ml-[25px] hidden items-center gap-[16px] md:flex"><span className="size-[15px] rounded-full bg-[#1f8fff]" />{Array.from({ length: TOTAL - 1 }, (_, index) => <span key={index} className="size-[8px] rounded-full bg-[#c3cee9]" />)}</span></div>
        <h1 className="relative mt-[22px] text-center text-[38px] font-bold leading-[1.2] tracking-[-0.05em] sm:text-[56px]">Gapirib sayt yarating<span className="absolute -right-[46px] top-[6px] hidden text-[#0a4bf0] sm:block"><Spark className="size-[22px]" /><Spark className="ml-[15px] -mt-[9px] size-[29px] text-[#15b9ee]" /></span></h1>
        <p className="mt-[5px] text-center text-[16px] text-body sm:text-[19px]">Savollarga ovoz bilan javob bering — saytingizni o&apos;zimiz to&apos;ldiramiz. Taxminan 5 daqiqa.</p>
        <div className="mt-[46px] flex items-center justify-center gap-[94px]">
          <Waves count={26} height={80} gap={5.5} fade="left" moving={speech.listening} className="hidden md:inline-flex" />
          <Orb size={141} rings={3} active={speech.listening} onHold={speech.start} onRelease={speech.stop} label="Bosing va gapiring" />
          <Waves count={26} height={80} gap={5.5} fade="right" moving={speech.listening} className="hidden md:inline-flex" />
        </div>
        <div className="relative mt-[15px] flex h-[39px] items-center rounded-full border border-white/80 bg-[#dbe8ff] px-[23px] text-[17.5px] font-medium text-[#0a3fd0]">{speech.listening ? speech.live || (speech.ready ? "Tinglayapman..." : "Mikrofonga ruxsat bering") : "Bosing va gapiring"}</div>
        <div className="mt-[9px] flex items-center gap-[20px]">
          <Advisor size={130} />
          <div className="relative w-[min(60vw,505px)] rounded-[18px] border border-line/60 bg-white/85 p-[13px_30px_14px] shadow-[0_5px_22px_rgba(20,50,120,.07)]"><span className="absolute -left-[15px] bottom-[14px] h-[22px] w-[24px] bg-white/85 [clip-path:polygon(100%_0,100%_100%,0_100%)]" /><div className="text-[18px] font-semibold sm:text-[21px]">{question}</div><button type="button" onClick={async () => { if (!(await say("start"))) toast("info", "Bu brauzerda o'zbekcha ovoz yo'q. Microsoft Edge'da eshitiladi"); }} className="mt-[7px] flex h-[31px] items-center gap-[14px] rounded-full border border-[#c9dafa] bg-[#eaf1ff] px-[15px] text-[14px] font-medium text-[#0a3fd0]"><Volume2 className="size-[21px]" strokeWidth={1.7} /> Qayta eshitish</button></div>
        </div>
        {typing ? (
          <form onSubmit={(event) => { event.preventDefault(); answer(name); }} className="mt-[12px] flex gap-2"><input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Masalan: ModaUZ" aria-label="Biznes nomi" className="h-[41px] w-[230px] rounded-full border border-primary bg-white px-5 text-[15px] outline-none" /><button type="submit" className="h-[41px] rounded-full bg-primary px-6 text-[15px] font-medium text-white">Davom etish</button></form>
        ) : <button type="button" onClick={() => setTyping(true)} className={cn(pill, "mt-[10px] h-[41px] gap-[15px] px-[40px] text-[16px]")}><Keyboard className="size-[28px]" strokeWidth={1.6} /> Yozib javob berish</button>}
        <div className="mt-[17px] flex h-[32px] items-center gap-[12px] rounded-full bg-[#e8effd] px-[20px] text-[14px]"><Mic className="size-[19px]" strokeWidth={1.8} /> Mikrofonga ruxsat so&apos;raladi</div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- 47, 48 */

function QuestionsPanel({ active, progress, answers, showValue, onPick }: { active: number; progress: number; answers: Record<string, string>; showValue?: boolean; onPick?: (index: number) => void }) {
  return (
    <aside className="hidden h-full w-[280px] shrink-0 flex-col overflow-auto rounded-[15px] bg-white p-[13px_17px_15px_20px] text-ink shadow-[0_4px_20px_rgba(20,50,120,.07)] lg:flex">
      <div className="flex items-center gap-[11px]"><span className="-ml-[4px] grid size-[29px] place-items-center rounded-full bg-[#e0ebff] text-primary"><Mic className="size-[20px]" strokeWidth={1.8} /></span><h1 className="text-[21.5px] font-bold leading-none tracking-[-0.055em]">Savollar</h1></div>
      <p className="mt-[7px] border-b border-line/70 pb-[13px] pl-[35px] text-[11.5px] leading-[1.3] text-body">Ovozli yordamchi bilan sayt ma&apos;lumotlarini bosqichma-bosqich to&apos;ldiramiz.</p>
      {STEPS.map((step, index) => {
        const done = index !== active && Boolean(answers[step.id]);
        const now = index === active;
        const value = answers[step.id];
        return (
          <button key={step.id} type="button" onClick={() => onPick?.(index)} aria-current={now} className={cn("flex shrink-0 items-center text-left", now ? "-mx-[9px] my-[7px] h-[41px] rounded-[9px] bg-[#dfeaff] px-[9px]" : "border-b border-line/60", done ? "h-[48.5px]" : !now && "h-[39px]")}>
            {done ? <span className="grid size-[24px] shrink-0 place-items-center rounded-full bg-[#09b23c] text-white"><Check className="size-[15px]" strokeWidth={2.8} /></span> : now ? <span className="ml-[1px] grid size-[20px] shrink-0 place-items-center rounded-full border-[2px] border-primary"><span className="size-[10px] rounded-full bg-primary" /></span> : <span className="ml-[3px] size-[18px] shrink-0 rounded-full border-[1.5px] border-[#b5c0da]" />}
            <span className="ml-[16px] min-w-0 flex-1 tracking-[-0.045em]"><span className={cn("block text-[15.5px] font-semibold leading-[1.2]", now && "text-[#0a3fd0]")}>{step.title}</span>{done || (now && showValue && value) ? <span className="block truncate text-[13px] leading-[1.25] text-[#33416b]">{value}</span> : null}</span>
            {now ? <MiniWave className="mr-[8px]" /> : null}
            {step.skipped && !now ? <span className="rounded-[10px] bg-[#e8eefb] px-[11px] py-[3px] text-[12.5px] font-medium">Keyinroq</span> : null}
          </button>
        );
      })}
      <div className="mt-auto border-t border-line/70 pt-[8px] text-[13.5px] font-medium">Jarayon: {progress} / 10<div className="mt-[7px] flex items-center gap-[10px]"><span className="h-[10px] flex-1 overflow-hidden rounded-full bg-[#dfe6f5]"><span className="block h-full rounded-full bg-[linear-gradient(90deg,#2a8bff,#0a5cff)]" style={{ width: `${progress * 10}%` }} /></span>{progress * 10}%</div></div>
    </aside>
  );
}

function Shell({ panel, children }: { panel?: React.ReactNode; children: React.ReactNode }) {
  const { toast } = useApp();
  return (
    <div className={cn("flex h-screen flex-col overflow-hidden tracking-[-0.035em] text-ink", STAGE)}>
      <EditorTop onSave={() => toast("success", "O'zgarishlar saqlandi")} />
      <div className="flex min-h-0 flex-1 gap-[12px] p-[8px_10px_17px_9px]">{panel}{children}</div>
    </div>
  );
}

function Picks({ step, small, onPick }: { step: VoiceStep; small?: boolean; onPick: (pick: string) => void }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center", small ? "mt-[7px] gap-[6px]" : "mt-[14px] gap-[9px]")}>
      {step.picks?.map((pick) => <button key={pick} type="button" onClick={() => onPick(pick)} className={cn("flex items-center gap-[8px] whitespace-nowrap rounded-full border border-[#9fb9f0] bg-white font-medium text-[#0a3fd0] hover:bg-[#eaf1ff]", small ? "h-[26px] px-[12px] text-[12.5px]" : "h-[36px] px-[18px] text-[14.5px]")}>{step.id === "color" ? <span className="size-[13px] rounded-full" style={{ background: COLORS.find(([words]) => words.test(pick))?.[1] }} /> : null}{pick}</button>)}
    </div>
  );
}

export function VoiceQuestions() {
  const { phone, address, hours, sections, style, patchSection, patchStyle, toast } = useContacts();
  const stage = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const header = sections.find((section) => section.id === "header")?.data ?? {};
  const answers = readAnswers(header.voiceAnswers);
  const [current, setCurrent] = useState(() => {
    const next = STEPS.findIndex((item) => !answers[item.id]);
    return next < 0 ? TOTAL - 1 : next;
  });
  const [last, setLast] = useState("");
  const [upload, setUpload] = useState(false);
  const [sound, setSound] = useState(true);
  const [busy, setBusy] = useState(false);
  const request = useRef(0);
  const refused = useRef("");
  useEffect(() => () => { request.current += 1; }, []);
  const [check, setCheck] = useState<{ said: string; fixed: string } | null>(null);
  const [typing, setTyping] = useState(Boolean(header.voiceTyping));
  const [typed, setTyped] = useState("");
  const step = STEPS[current];
  const go = (index: number) => { request.current += 1; setBusy(false); setCurrent(index); setCheck(null); setLast(""); setTyped(answers[STEPS[index].id] ?? ""); };
  const record = (value: string, extra: Record<string, string> = {}) => {
    const all = { ...answers, [step.id]: value };
    siteChanges(step.id, value, all, sections).forEach(([id, data]) => patchSection(id, data));
    patchSection("header", { voiceAnswers: JSON.stringify(all), voiceTyping: typing, ...extra });
    const next = STEPS.findIndex((item, index) => index > current && !all[item.id]);
    const target = next < 0 ? TOTAL - 1 : next;
    setLast(step.id);
    setTyped(all[STEPS[target].id] ?? "");
    toast("success", "Yozib oldim");
    setCurrent(target);
  };
  const accept = (value: string) => {
    setCheck(null);
    if (step.id === "color") patchStyle({ primary: COLORS.find(([words]) => words.test(value))?.[1] ?? "#0060FF" });
    record(value);
  };
  /** `exact`: a ready-made choice, nothing to tidy. */
  const commit = async (raw: string, exact = false) => {
    if (busy) return;
    const said = raw.trim();
    if (!said) { toast("info", "Javobni yozing yoki o'tkazib yuboring"); return; }
    if (check) {
      if (/^(ha|xa|to.?g.?ri)(?![a-z])/i.test(said)) { accept(check.fixed); return; }
      if (/^yo.?q(?![a-z])/i.test(said)) { edit(); return; }
    }
    if (step.id === "products") {
      const later = /^(ha|xa|keyin)/i.test(said);
      toast("success", later ? "Tayyor! Mahsulotlarni keyin qo'shasiz" : "Endi mahsulotlarni qo'shamiz");
      router.push(later ? "/studio" : "/ovoz/mahsulot");
      return;
    }
    if (step.id === "logo" && /^(ha|xa|bor)(?![a-z])/i.test(said)) { setTyped(""); setUpload(true); return; }
    const usable = (value: string) => Boolean(value) && (step.id !== "color" || COLORS.some(([words]) => words.test(value)));
    const free = FREE.includes(step.id);
    let fixed = fixAnswer(step.id, said);
    let unclear = !usable(fixed);
    if (!exact && !["name", "phone", "hours"].includes(step.id) && (unclear || (free && !allKnown(fixed)))) {
      const mine = (request.current += 1);
      setCheck(null);
      setBusy(true);
      const better = await askAi(step.id, said);
      if (mine !== request.current) return;
      setBusy(false);
      if (better?.clear) {
        const value = free ? better.value : fixAnswer(step.id, better.value);
        if (usable(value)) { fixed = value; unclear = false; }
      } else if (better && free && refused.current !== said) {
        // Ikkinchi marta xuddi shunday yozilsa, egasining aytgani bo'ladi.
        refused.current = said;
        unclear = true;
      }
    }
    if (unclear) {
      setCheck(null); setTyping(true); setTyped(said);
      toast("info", AGAIN[step.id] ?? "Kechirasiz, tushunolmadim. Iltimos, boshqacharoq yozib ko'ring");
      if (sound) void say("again");
      return;
    }
    if (!exact && needsCheck(step.id, said, fixed)) { setCheck({ said, fixed }); return; }
    accept(fixed);
  };
  const edit = () => { setTyped(check?.fixed ?? ""); setCheck(null); setTyping(true); };
  const speech = useSpeech(commit);
  // O'zgargan joy ko'rinib tursin.
  const place = ["delivery", "pay", "color"].includes(step.id) || ["delivery", "pay"].includes(last) ? "features" : "";
  useEffect(() => {
    const box = stage.current;
    if (!box) return;
    const target = place ? box.querySelector<HTMLElement>(`#stage-${place}`) : null;
    box.scrollTo({ top: target ? target.offsetTop - box.offsetTop : 0, behavior: "smooth" });
  }, [place]);
  const line = check ? "check" : step.id;
  const words = check ? `Men shunday yozib oldim: ${check.fixed}. To'g'rimi?` : undefined;
  useEffect(() => {
    if (sound) void say(line, words);
    return hush;
  }, [line, words, sound]);
  const listening = speech.listening;
  return (
    <Shell panel={<QuestionsPanel active={current} progress={Object.keys(answers).length} answers={answers} onPick={go} />}>
      <div className="panel-scroll voice-bar relative min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full min-w-[900px] flex-col">
          <SiteBar phone={phone} active="Aloqa" />
          <div ref={stage} className="panel-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden pb-[14px]">
          <StageHero />
          <StageFrame label="Aloqa" className="mx-[17px]"><StageContacts phone={phone} address={address} hours={hours} added={last === "phone" || last === "address" || last === "hours" ? last : undefined} /></StageFrame>
          {sections.filter((section) => ["features", "footer"].includes(section.id)).map((section) => (
            <div key={section.id} id={`stage-${section.id}`} style={siteVars(style)} className={cn("@container mx-[17px] mt-[16px] rounded-[12px] border-[2px]", section.id === "features" && "bg-white/80", section.id === "features" && ["delivery", "pay"].includes(last) ? "border-[#1bb84c]" : "border-transparent")}>
              <SectionView section={section} header={sections.find((item) => item.id === "header")} products={[]} style={style} selected={false} short={false} peek={false} compact={false} teaser={false} />
            </div>
          ))}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); commit(typed); }} className="mx-[3px] mt-[6px] flex h-[132px] shrink-0 items-center rounded-[58px] border border-white bg-white/95 pl-[22px] pr-[25px] shadow-[0_8px_30px_rgba(30,80,180,.14)]">
            <Advisor size={97} />
            <span className="ml-[20px] h-[68px] w-px bg-[#cfd9ec]" />
            <div className="flex min-w-0 flex-1 flex-col items-center px-[14px]">
              <div className="text-center text-[17px] font-semibold leading-tight"><span className="mr-[8px] font-medium text-[#0a3fd0]">{current + 1}/{TOTAL}</span>{busy ? "Bir soniya, tekshiryapman..." : check ? "Shunday yozdim, to'g'rimi?" : step.ask}<button type="button" aria-label={sound ? "Savolni o'qishni o'chirish" : "Savolni ovoz chiqarib o'qish"} aria-pressed={sound} onClick={async () => { if (sound && !speaking()) { if (!(await say(line, words))) toast("info", "Bu brauzerda o'zbekcha ovoz yo'q. Microsoft Edge'da eshitiladi"); return; } setSound(!sound); }} className={cn("ml-[10px] inline-grid size-[26px] place-items-center rounded-full align-middle", sound ? "bg-[#e3edff] text-primary" : "bg-[#eef1f7] text-[#8b96b3]")}>{sound ? <Volume2 className="size-[16px]" /> : <VolumeX className="size-[16px]" />}</button></div>
              {busy ? <span role="status" className="mt-[12px] flex h-[38px] items-center gap-[14px] rounded-full bg-[#eaf1ff] px-[22px] text-[14.5px] text-[#0a3fd0]"><MiniWave className="ss-wave" /><span className="max-w-[340px] truncate">{typed || speech.live}</span></span> : check ? (
                <div className="mt-[8px] flex max-w-full flex-col items-center gap-[8px]">
                  <div className="flex max-w-full items-center gap-[10px] text-[14px]"><span className="max-w-[240px] truncate text-[#8b96b3] line-through">{check.said}</span><ArrowRight className="size-[15px] shrink-0 text-[#8b96b3]" /><b className="max-w-[360px] truncate rounded-[9px] bg-[#e3fbea] px-[12px] py-[4px] text-[15.5px] font-semibold text-[#067a3c]">{check.fixed}</b></div>
                  <div className="flex gap-[9px] text-[14px] font-medium">
                    <button type="button" onClick={() => accept(check.fixed)} className="flex h-[33px] items-center gap-[7px] rounded-full bg-primary px-[18px] text-white"><Check className="size-[16px]" /> Ha, to&apos;g&apos;ri</button>
                    <button type="button" onClick={edit} className="flex h-[33px] items-center gap-[7px] rounded-full border border-[#9fb9f0] px-[16px] text-[#0a3fd0]"><Pencil className="size-[14px]" /> Tuzatish</button>
                    {FREE.includes(step.id) ? <button type="button" onClick={() => accept(check.said)} className="h-[33px] rounded-full border border-[#bccbe8] px-[16px]">O&apos;zim yozgandek</button> : null}
                  </div>
                </div>
              ) : typing && !listening ? (
                <>
                  <input autoFocus value={typed} onChange={(event) => setTyped(event.target.value)} placeholder={step.hint} aria-label="Javob" className="mt-[9px] h-[36px] w-full max-w-[380px] rounded-full border border-primary bg-white px-5 text-[14.5px] outline-none" />
                  {step.picks ? <Picks step={step} small onPick={(pick) => commit(pick, true)} /> : null}
                </>
              ) : step.picks && !listening ? <Picks step={step} onPick={(pick) => commit(pick, true)} /> : <><Waves count={43} height={38} gap={3.6} width={3} fade="both" tone="#3f8dff" moving={speech.listening} className="mt-[7px]" /><p className="mt-[5px] max-w-full truncate text-[14.5px] italic text-[#33416b]">{speech.live && speech.listening ? `“${speech.live}”` : answers[step.id] ? `Javobingiz: “${answers[step.id]}”` : `Masalan: “${step.hint}”`}</p></>}
            </div>
            <div className="flex w-[145px] shrink-0 flex-col items-center"><Orb size={61} red={listening} rings={2} active={speech.listening} onClick={() => { if (speech.listening) { speech.stop(); return; } setTyping(false); speech.start(); }} label="Ovoz bilan javob berish" /><span className={cn("mt-[17px] flex items-center gap-[8px] whitespace-nowrap text-[14px] font-medium", listening ? "text-[#f3142f]" : "text-[#0a3fd0]")}>{listening ? <span className="size-[11px] rounded-full bg-[#f3142f]" /> : null}{listening ? (speech.ready ? "Tinglayapman..." : "Ruxsat bering") : "Bosib gapiring"}</span></div>
            <span className="mx-[14px] h-[46px] w-px bg-[#b9c7e2]" />
            <button type={typing ? "submit" : "button"} onClick={typing ? undefined : () => go(Math.min(STEPS.length - 1, current + 1))} className="h-[35px] whitespace-nowrap rounded-full border border-[#bccbe8] bg-white px-[26px] text-[14px] font-medium">{typing ? "Yuborish" : "O'tkazib yuborish"}</button>
            <button type="button" aria-label="Yozib javob berish" aria-pressed={typing} onClick={() => setTyping(!typing)} className={cn("ml-[12px] grid h-[40px] w-[65px] shrink-0 place-items-center rounded-[16px] border bg-white", typing ? "border-primary text-primary" : "border-[#bccbe8]")}><Keyboard className="size-[28px]" strokeWidth={1.6} /></button>
          </form>
        </div>
      </div>
      <LogoDialog open={upload} onClose={() => setUpload(false)} onDone={(image) => { setUpload(false); record("Yuklandi", { logoImage: image }); }} />
    </Shell>
  );
}

export function VoiceConfirm() {
  const { phone: saved, address, hours, patchSection, toast } = useContacts();
  const [phone, setPhone] = useState("+998 91 123 45 67");
  const [editing, setEditing] = useState(false);
  const [choice, setChoice] = useState("350 000 so'm");
  const [note, setNote] = useState(true);
  const confirm = () => {
    if (phone.replace(/\D/g, "").length !== 12) { toast("error", "Raqam +998 bilan 12 ta raqamdan iborat bo'lsin"); return; }
    patchSection("contact", { phone });
    setEditing(false);
    toast("success", "Telefon yozildi");
  };
  const speech = useSpeech((text) => {
    const digits = text.replace(/\D/g, "");
    if (/^\s*ha\b/i.test(text)) confirm();
    else if (digits.length >= 2 && digits.length <= 4) { setPhone((value) => value.slice(0, -2) + digits.slice(-2)); setEditing(true); toast("info", "Oxirgi raqamlar o'zgartirildi, tekshiring"); }
    else { setEditing(true); toast("info", `Eshitildi: “${text}”. Raqamni tekshiring`); }
  });
  return (
    <Shell panel={<QuestionsPanel active={3} progress={4} showValue answers={{ name: "ModaUZ", sell: "Kiyim, aksessuarlar", phone, address: "Chilonzor tumani, ..." }} />}>
      <div className="panel-scroll relative min-w-0 flex-1 overflow-auto">
        <div className="relative min-h-[650px] min-w-[700px]">
          <SiteBar phone={saved} active="Aloqa" />
          <StageHero />
          <div className="pointer-events-none select-none opacity-75 blur-[1.2px]"><StageFrame label="Manzil" className="mx-[17px]"><StageContacts phone={saved} address={address} hours={hours} added="phone" /></StageFrame></div>

          {note ? <div className="absolute right-[7px] top-[62px] z-30 flex h-[46px] items-center gap-[11px] rounded-[11px] border border-[#8fe3aa] bg-[#e9fcf0] pl-[14px] pr-[14px] text-[14.5px] font-medium shadow-[0_6px_20px_rgba(20,90,50,.12)]"><span className="grid size-[22px] place-items-center rounded-full bg-[#0aa63a] text-white"><Check className="size-[14px]" strokeWidth={2.8} /></span> Manzil yozildi <span>·</span> <button type="button" onClick={() => { patchSection("contact", { voiceAddress: "" }); setNote(false); toast("info", "Manzil qaytarildi"); }} className="text-[#0a3fd0]">Orqaga qaytarish</button><button type="button" aria-label="Yopish" onClick={() => setNote(false)} className="ml-[16px]"><X className="size-[19px]" /></button></div> : null}

          <div className="absolute left-[188px] top-[118px] z-20 w-[406px] rounded-[22px] bg-white p-[14px_15px_18px] shadow-[0_14px_40px_rgba(20,50,130,.2)]">
            <div className="flex items-center justify-end gap-[8px]"><span className="flex h-[35px] items-center gap-[10px] rounded-full bg-[#e4edff] px-[16px] text-[14.5px] font-medium"><MiniWave className="h-[18px]" /> 350 ming</span><span className="grid size-[36px] place-items-end justify-center overflow-hidden rounded-full bg-[#ccdaf8] text-white"><UserRound className="size-[30px] fill-white" strokeWidth={1} /></span></div>
            <div className="mt-[16px] flex items-center gap-[10px]"><Advisor size={59} badge={false} /><div className="flex-1"><div className="flex h-[35px] items-center justify-center rounded-full border border-line/70 text-[14.5px] font-semibold tracking-[-0.045em]">350 000 so&apos;mmi yoki 3 500 000 so&apos;mmi?</div><div className="mt-[7px] grid grid-cols-2 gap-[10px]">{["350 000 so'm", "3 500 000 so'm"].map((label) => <button key={label} type="button" aria-pressed={choice === label} onClick={() => { setChoice(label); toast("success", `${label} deb yozildi`); }} className={cn("h-[35px] rounded-full border text-[14.5px] font-medium", choice === label ? "border-transparent bg-[#d8e6ff] text-[#0a3fd0]" : "border-[#aebfe4]")}>{label}</button>)}</div></div></div>
          </div>

          <div className="absolute left-[84px] top-[294px] z-20 w-[643px] rounded-[26px] bg-white p-[25px_31px_23px_18px] shadow-[0_18px_50px_rgba(30,70,190,.25)]">
            <div className="flex gap-[15px]">
              <Advisor size={107} />
              <span className="mt-[5px] h-[104px] w-px bg-[#b8c9ea]" />
              <div className="flex-1 text-center">
                <p className="text-[18px] font-semibold leading-tight tracking-[-0.05em]">Telefon raqamingiz: {phone} — to&apos;g&apos;rimi?</p>
                {editing ? <input autoFocus value={phone} onChange={(event) => setPhone(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") confirm(); }} aria-label="Telefon raqami" className="ml-[30px] mt-[12px] h-[54px] w-[425px] rounded-[12px] border border-primary bg-[#eef4ff] text-center text-[29px] font-bold text-[#0b0b66] outline-none" /> : <div className="ml-[30px] mt-[12px] flex h-[54px] items-center justify-center gap-[33px] rounded-[12px] bg-[#e8f0ff] text-[31px] font-bold tracking-[-0.055em] text-[#0b0b66]"><Phone className="size-[31px]" strokeWidth={1.6} /> {phone}</div>}
              </div>
            </div>
            <div className="ml-[144px] mt-[16px] grid grid-cols-[222px_1fr] gap-[14px] text-[17px] font-medium"><button type="button" onClick={confirm} className="flex h-[46px] items-center justify-center gap-[15px] rounded-[18px] bg-primary text-white"><Check className="size-[23px]" /> Ha, to&apos;g&apos;ri</button><button type="button" onClick={() => setEditing(!editing)} className="flex h-[46px] items-center justify-center gap-[15px] rounded-[18px] border border-[#9fb9f0]"><Pencil className="size-[21px] text-[#0a3fd0]" strokeWidth={1.7} /> Tuzatish</button></div>
            <div className="mx-auto mt-[16px] flex h-[31px] w-fit items-center gap-[12px] rounded-full bg-[#edf3ff] px-[20px] text-[14.5px]"><Mic className="size-[19px] text-[#0a3fd0]" /> {speech.listening ? speech.live || "Tinglayapman..." : <span>Yoki ovoz bilan ayting: <b className="font-semibold">“ha”</b> yoki <b className="font-semibold">“yo&apos;q, oxiri 68”</b></span>}</div>
            <div className="mt-[26px] flex items-center justify-center gap-[33px]"><Waves count={22} height={42} gap={4} fade="left" tone="#6fb2fb" moving={speech.listening} /><Orb size={70} rings={1} active={speech.listening} onClick={speech.listening ? speech.stop : speech.start} label="Ovoz bilan tasdiqlash" /><Waves count={22} height={42} gap={4} fade="right" tone="#6fb2fb" moving={speech.listening} /></div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ 49 */

type Added = { id: string; name: string; price: number; image: string; description: string; sizes: string[]; category: string };
const DRAFT_TEXT = "Zamonaviy qora kechki ko'ylak. Elegant dizayn, tanaga chiroyli o'tiradi. To'y, tadbir va maxsus kechalar uchun mukammal tanlov. O'lchamlar: S, M, L.";
const START: Added[] = [
  { id: "voice-1", name: "Qora kechki ko'ylak", price: 350000, image: "/design/st/v-dress.jpg", description: DRAFT_TEXT, sizes: ["S", "M", "L"], category: "Ko'ylaklar" },
  { id: "voice-2", name: "Palto (klassik)", price: 890000, image: "/design/st/v-coat.jpg", description: "Klassik bej palto, kuz-qish mavsumi uchun.", sizes: ["S", "M"], category: "Kostyumlar" },
  { id: "voice-3", name: "Sviter", price: 290000, image: "/design/st/v-sweater.jpg", description: "Yumshoq trikotaj sviter.", sizes: ["M", "L"], category: "Ko'ylaklar" },
];
const LAST: Added = { id: "voice-4", name: "Ko'ylak", price: 420000, image: "/design/st/v-shirt.jpg", description: "", sizes: ["M", "L"], category: "Ko'ylaklar" };

/** "Qora ko'ylak, 350 ming, S, M" → draft fields. */
function parseProduct(text: string) {
  const price = /(\d[\d\s]*)\s*(ming|mln|million)?/i.exec(text);
  const unit = price?.[2]?.toLowerCase();
  const value = price ? Number(price[1].replace(/\s/g, "")) * (unit === "ming" ? 1000 : unit ? 1000000 : 1) : 0;
  const name = (price ? text.slice(0, price.index) : text).replace(/[,\s]+$/, "").trim();
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"].filter((size) => new RegExp(`(^|[\\s,])${size}(?=$|[\\s,.])`, "i").test(price ? text.slice(price.index + price[0].length) : ""));
  return { name: name ? name[0].toUpperCase() + name.slice(1) : "", price: value, sizes };
}

export function VoiceProduct() {
  const { upsertProduct, removeProduct, newId, toast, sections } = useApp();
  const phone = String(sections.find((section) => section.id === "contact")?.data.phone ?? "+998 90 123 45 67");
  const [open, setOpen] = useState(true);
  const [added, setAdded] = useState(START);
  const [editing, setEditing] = useState<string | null>(START[0].id);
  const [draft, setDraft] = useState({ name: START[0].name, price: som(START[0].price), sizes: START[0].sizes, category: START[0].category, description: DRAFT_TEXT, image: "" });
  const [liked, setLiked] = useState<string[]>([]);
  const [said, setSaid] = useState("");
  const [seconds, setSeconds] = useState(0);
  const text = useRef<HTMLTextAreaElement>(null);
  const blank = () => { setEditing(null); setDraft({ name: "", price: "", sizes: ["S", "M", "L"], category: "Ko'ylaklar", description: "", image: "" }); setOpen(true); };
  const load = (item: Added) => { setEditing(item.id); setDraft({ name: item.name, price: som(item.price), sizes: item.sizes, category: item.category, description: item.description, image: item.image.startsWith("data:") ? item.image : "" }); setOpen(true); };
  const speech = useSpeech((heard) => {
    setSaid(heard);
    if (/bo['‘’ʻ]?ldi/i.test(heard)) { toast("success", "Mahsulotlar saqlandi"); return; }
    const parsed = parseProduct(heard);
    setEditing(null);
    setOpen(true);
    setDraft({ name: parsed.name, price: parsed.price ? som(parsed.price) : "", sizes: parsed.sizes, category: "Ko'ylaklar", description: "", image: "" });
    toast("info", "Ovozdan to'ldirildi. Tekshirib, saqlang");
  });
  const listening = speech.listening;
  useEffect(() => {
    if (!listening) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [listening]);
  const listen = () => { if (listening) speech.stop(); else { setSeconds(0); speech.start(); } };
  const save = () => {
    const price = Number(draft.price.replace(/\D/g, ""));
    if (!draft.name.trim() || !price) { toast("error", "Mahsulot nomi va narxini kiriting"); return; }
    const id = editing ?? newId("p");
    const image = draft.image || added.find((item) => item.id === id)?.image || "/design/p/hoodie.jpg";
    upsertProduct({ id, name: draft.name.trim(), sku: "MD-VOICE", category: draft.category, price, stock: 3, active: true, image, description: draft.description, sizes: draft.sizes, colors: ["Qora"] });
    const row: Added = { id, name: draft.name.trim(), price, image, description: draft.description, sizes: draft.sizes, category: draft.category };
    setAdded(added.some((item) => item.id === id) ? added.map((item) => (item.id === id ? row : item)) : [row, ...added]);
    setEditing(id);
    toast("success", "Mahsulot saqlandi");
  };
  const upload = (file?: File) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast("error", "Rasm 10 MB dan oshmasin"); return; }
    const reader = new FileReader();
    reader.onload = () => setDraft((value) => ({ ...value, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };
  const box = "h-[32px] w-full min-w-0 rounded-[8px] border border-[#cdd9f0] bg-white px-[9px] text-[12.5px] tracking-[-0.045em] outline-none focus:border-primary";
  const showcase = [...added, LAST].slice(0, 4);
  return (
    <Shell>
      <div className="panel-scroll relative min-w-0 flex-1 overflow-auto">
        <div className="flex h-full min-h-[650px] min-w-[780px] flex-col">
          <SiteBar phone={phone} narrow />
          <StageHero narrow />
          <StageFrame label="Mahsulotlar" className="mx-[13px] ml-[19px]">
            <div className="p-[15px_23px_17px_27px]">
              <div className="flex items-center justify-between"><h3 className="text-[21px] font-bold leading-none tracking-[-0.055em]">Ommabop mahsulotlar</h3><Link href="/studio/mahsulotlar" className="flex items-center gap-[8px] text-[13.5px] font-medium text-[#0a3fd0]">Barchasini ko&apos;rish <ArrowRight className="size-[16px]" /></Link></div>
              <div className="mt-[17px] grid grid-cols-[165fr_143fr_131fr_141fr_138fr] gap-[16px]">
                {showcase.map((item) => <article key={item.id}><div className="relative h-[113px] overflow-hidden rounded-[10px] bg-[#efedec]"><img src={item.image} alt="" className="size-full object-cover" /><button type="button" aria-label="Yoqtirish" onClick={() => setLiked(liked.includes(item.id) ? liked.filter((id) => id !== item.id) : [...liked, item.id])} className="absolute right-[6px] top-[5px] grid size-[24px] place-items-center rounded-[7px] bg-white/85"><Heart className={cn("size-[19px]", liked.includes(item.id) && "fill-[#e11d2e] text-[#e11d2e]")} strokeWidth={1.8} /></button></div><div className="mt-[7px] truncate text-[13.5px] font-semibold leading-tight">{item.name}</div><div className="text-[13.5px]">{som(item.price)}</div></article>)}
                <button type="button" onClick={blank} className="flex h-[157px] flex-col items-center justify-center gap-[10px] rounded-[10px] border-[1.4px] border-dashed border-[#7fa8f7] text-[13.5px] font-medium leading-[1.3]"><Plus className="size-[24px] text-primary" /><span className="max-w-[90px]">Yangi mahsulot qo&apos;shish</span></button>
              </div>
            </div>
          </StageFrame>
          <div className="mt-auto flex items-center gap-[15px] pl-[52px]"><Advisor size={78} /><div className="relative -mt-[16px] rounded-[18px] border border-line/60 bg-white px-[19px] py-[9px] text-[16px] leading-[1.35] shadow-[0_5px_20px_rgba(20,50,120,.08)]"><b className="font-semibold">Qo&apos;shdim. Rasmini yuklaysizmi?</b><br />Keyingisini ayting yoki <b className="font-semibold">“bo&apos;ldi”</b> deng.</div></div>
          <div className="mx-[13px] mt-[-2px] flex h-[65px] shrink-0 items-center rounded-full border border-white bg-white/95 pl-[19px] pr-[20px] shadow-[0_8px_30px_rgba(30,80,180,.14)]"><span className="grid h-[34px] w-[44px] place-items-center rounded-full bg-[#eaf1ff]"><MiniWave className="h-[21px]" /></span><p className="ml-[14px] min-w-0 flex-1 truncate text-[14.5px] italic tracking-[-0.05em]">{listening && speech.live ? `“${speech.live}”` : said ? `“${said}”` : "Masalan: “Qora kechki ko'ylak, 350 ming, o'lchamlari S, M, L”"}</p><Waves count={26} height={32} gap={2.6} width={2.6} fade="both" tone="#3f97ff" moving={listening} className="mx-[16px]" /><Orb size={54} rings={1} active={listening} onClick={listen} label="Mahsulotni ovoz bilan aytish" /><span className={cn("ml-[25px] flex w-[110px] items-center gap-[7px] whitespace-nowrap text-[14px] font-medium", listening ? "text-[#f3142f]" : "text-[#0a3fd0]")}>{listening ? <span className="size-[10px] rounded-full bg-[#f3142f]" /> : null}{listening ? "Tinglayapman..." : "Bosib gapiring"}</span><span className="ml-[12px] text-[14px] font-medium tabular-nums">0:{String(seconds % 60).padStart(2, "0")}</span></div>
          {!open ? <button type="button" onClick={() => setOpen(true)} className="absolute right-3 top-[64px] z-30 h-[34px] rounded-[9px] bg-white px-4 text-[13px] font-medium text-primary shadow-lg">Yangi mahsulot</button> : null}
        </div>
      </div>

      {open ? (
        <aside className="panel-scroll w-[412px] shrink-0 overflow-auto">
          <section className="rounded-[13px] bg-white p-[11px_12px_14px] shadow-[0_4px_20px_rgba(20,50,120,.07)]">
            <div className="flex items-center border-b border-line/60 pb-[12px] pl-[5px]"><Tag className="size-[25px] text-[#0b2a8a]" strokeWidth={1.6} /><h2 className="ml-[17px] text-[17.5px] font-bold tracking-[-0.055em]">Yangi mahsulot (ovozdan)</h2><button type="button" aria-label="Yopish" onClick={() => setOpen(false)} className="ml-auto mr-[5px]"><X className="size-[20px]" strokeWidth={1.7} /></button></div>
            <div className="mt-[12px] grid grid-cols-[128px_1fr] gap-[14px]">
              <label className="relative grid h-[148px] cursor-pointer place-items-center overflow-hidden rounded-[11px] border-[1.5px] border-dashed border-[#5d8cf5] bg-[#edf3ff] text-center">{draft.image ? <img src={draft.image} alt="" className="absolute inset-0 size-full object-cover" /> : <span className="pt-[18px]"><Camera className="mx-auto size-[28px] text-[#0a3fd0]" strokeWidth={1.6} /><span className="mt-[7px] block text-[14px] font-medium text-[#0a3fd0]">Rasm yuklash</span><span className="mt-[7px] block text-[10.5px] text-body">JPG, PNG (maks. 10 MB)</span></span>}<input type="file" accept="image/jpeg,image/png" className="hidden" onChange={(event) => upload(event.target.files?.[0])} /></label>
              <div className="grid grid-cols-[1.32fr_1fr] content-start gap-x-[13px] gap-y-[13px] text-[11.5px] font-medium tracking-[-0.045em]">
                <label>Mahsulot nomi<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className={cn(box, "mt-[4px]")} /></label>
                <label>Narx<input value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} className={cn(box, "mt-[4px]")} /></label>
                <div>O&apos;lchamlar<div className="mt-[4px] flex min-h-[32px] flex-wrap items-center gap-[4px] rounded-[8px] border border-[#cdd9f0] p-[3px_4px]">{draft.sizes.map((size) => <button key={size} type="button" aria-label={`${size} ni olib tashlash`} onClick={() => setDraft({ ...draft, sizes: draft.sizes.filter((item) => item !== size) })} className="flex h-[22px] items-center gap-[2px] rounded-[6px] bg-[#eaf1ff] px-[5px] text-[12px]">{size}<X className="size-[11px]" /></button>)}<button type="button" aria-label="O'lcham qo'shish" onClick={() => { const next = ["XS", "S", "M", "L", "XL", "XXL"].find((size) => !draft.sizes.includes(size)); if (next) setDraft({ ...draft, sizes: [...draft.sizes, next] }); }} className="ml-auto grid size-[18px] place-items-center"><Plus className="size-[14px]" /></button></div></div>
                <label>Kategoriya<span className="relative mt-[4px] block"><select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className={cn(box, "appearance-none pr-[22px]")}>{["Ko'ylaklar", "Kostyumlar", "Aksessuar", "Sumkalar"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown className="pointer-events-none absolute right-[6px] top-[8px] size-[16px]" /></span></label>
              </div>
            </div>
            <div className="mt-[7px] flex items-end justify-between"><label htmlFor="voice-text" className="pl-[2px] text-[13px] font-medium">Mahsulot tavsifi</label><span className="flex h-[25px] items-center gap-[9px] rounded-full bg-[#f0eaff] px-[12px] text-[12px] font-medium tracking-[-0.045em] text-[#3223c5]"><Spark className="size-[14px]" /> AI yozdi — tahrirlash mumkin</span></div>
            <div className="relative mt-[5px]"><textarea id="voice-text" ref={text} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="block h-[73px] w-full resize-none rounded-[10px] border border-[#cdd9f0] py-[8px] pl-[13px] pr-[36px] text-[12.5px] leading-[1.37] outline-none focus:border-primary" /><button type="button" aria-label="Tavsifni tahrirlash" onClick={() => text.current?.focus()} className="absolute right-[10px] top-[9px]"><Pencil className="size-[15px]" strokeWidth={1.7} /></button></div>
            <div className="mt-[14px] grid grid-cols-[1.1fr_1fr] gap-[11px] text-[15px] font-medium"><button type="button" onClick={save} className="flex h-[36px] items-center justify-center gap-[12px] rounded-[9px] bg-primary text-white"><Check className="size-[20px]" /> Saqlash</button><button type="button" onClick={() => load(added[0] ?? START[0])} className="flex h-[36px] items-center justify-center gap-[12px] rounded-[9px] border border-[#9fb9f0]"><X className="size-[19px]" /> Bekor qilish</button></div>
          </section>
          <section className="mt-[7px] min-h-[269px] rounded-[13px] bg-white p-[13px_12px_14px] shadow-[0_4px_20px_rgba(20,50,120,.07)]">
            <div className="flex items-center pl-[2px]"><Layers className="size-[24px]" strokeWidth={1.6} /><h3 className="ml-[11px] text-[16px] font-bold tracking-[-0.055em]">Qo&apos;shilgan mahsulotlar ({added.length})</h3><Link href="/studio/mahsulotlar" className="ml-auto flex items-center gap-[6px] text-[12.5px] font-medium text-[#0a3fd0]">Barchasini ko&apos;rish <ArrowRight className="size-[14px]" /></Link></div>
            <div className="mt-[10px]">{added.map((item) => <div key={item.id} className="flex h-[58.5px] items-center border-b border-line/60 text-[13px] font-medium"><img src={item.image} alt="" className="h-[45px] w-[59px] rounded-[8px] bg-[#efedec] object-cover" /><span className="ml-[13px] min-w-0 flex-1 truncate">{item.name}</span><span className="w-[84px]">{som(item.price)}</span><button type="button" aria-label="Tahrirlash" onClick={() => load(item)} className="ml-[26px]"><Pencil className="size-[19px]" strokeWidth={1.7} /></button><button type="button" aria-label="O'chirish" onClick={() => { removeProduct(item.id); setAdded(added.filter((row) => row.id !== item.id)); if (editing === item.id) blank(); toast("success", "Mahsulot o'chirildi"); }} className="ml-[17px] text-[#e0182f]"><Trash2 className="size-[19px]" strokeWidth={1.7} /></button></div>)}</div>
          </section>
        </aside>
      ) : null}
    </Shell>
  );
}

/* ------------------------------------------------------------------ 51 */

function StateCard({ n, title, className, children }: { n: number; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("flex min-h-[286px] flex-col rounded-[22px] border border-white bg-white/90 p-[10px_26px_18px] max-sm:px-[14px] shadow-[0_5px_24px_rgba(40,90,190,.1)]", className)}>
      <h2 className="flex items-center gap-[16px] text-[21px] font-bold tracking-[-0.05em]"><span className="grid size-[31px] place-items-center rounded-full bg-[linear-gradient(135deg,#0a9bff,#3b21f0)] text-[17px] font-semibold text-white">{n}</span>{title}</h2>
      {children}
    </section>
  );
}

const solid = "flex h-[42px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full bg-primary px-[14px] text-[15.5px] font-medium text-white";
const line = "flex h-[42px] items-center justify-center gap-[10px] whitespace-nowrap rounded-full border border-[#9fb9f0] bg-white px-[14px] text-[15px] font-medium text-[#0a3fd0]";

export function VoiceStates() {
  const { toast } = useApp();
  const [access, setAccess] = useState<"ask" | "yes" | "no">("ask");
  const [writing, setWriting] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [heard, setHeard] = useState("");
  const speech = useSpeech((text) => { setHeard(text); toast("success", `Eshitildi: “${text}”`); });
  const allow = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setAccess("yes");
      toast("success", "Mikrofonga ruxsat berildi");
    } catch {
      setAccess("no");
      toast("error", "Brauzer mikrofonga ruxsat bermadi");
    }
  };
  const write = (id: string) => writing === id ? <form onSubmit={(event) => { event.preventDefault(); if (!note.trim()) return; toast("success", "Javob yozildi"); setNote(""); setWriting(null); }} className="mt-[10px] flex gap-2"><input autoFocus value={note} onChange={(event) => setNote(event.target.value)} placeholder="Javobingizni yozing" aria-label="Javob" className="h-[38px] min-w-0 flex-1 rounded-full border border-primary bg-white px-4 text-[14px] outline-none" /><button type="submit" className="rounded-full bg-primary px-4 text-[14px] font-medium text-white">Yuborish</button></form> : null;
  const again = (id: string) => <div className="mt-auto"><div className="grid grid-cols-[1.06fr_1fr] max-sm:grid-cols-1 gap-[12px]"><button type="button" onClick={speech.listening ? speech.stop : speech.start} className={solid}><RotateCw className="size-[20px]" strokeWidth={1.8} /> {speech.listening ? "Tinglayapman" : "Qayta gapirish"}</button><button type="button" onClick={() => setWriting(writing === id ? null : id)} className={line}><Keyboard className="size-[25px]" strokeWidth={1.6} /> Yozib yuborish</button></div>{write(id)}</div>;
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_50%_100%,#d3e3fe,transparent_45%),linear-gradient(180deg,#f0f5ff,#e6eeff)] px-4 pb-[40px] pt-[6px] tracking-[-0.035em] text-ink lg:px-[12px]">
      <div className="flex items-center justify-center text-center text-[17px] text-body sm:text-[20px]"><Link href="/ovoz" aria-label="Orqaga" className="absolute left-4 top-[8px] grid size-[30px] place-items-center rounded-full bg-white/70 text-ink"><ArrowLeft className="size-[17px]" /></Link>Ovozli rejimda uchraydigan asosiy holatlar va foydalanuvchi ko&apos;radigan ekranlar.</div>
      <div className="mt-[20px] grid grid-cols-[minmax(0,1fr)] gap-[16px] md:grid-cols-2 xl:grid-cols-[438fr_396fr_420fr]">
        <StateCard n={1} title="Mikrofonga ruxsat">
          <div className="mt-[18px] flex gap-[11px] max-sm:flex-wrap">
            <div className="w-[243px] shrink-0 max-sm:w-full overflow-hidden rounded-[10px] border border-line/60 bg-white shadow-[0_4px_16px_rgba(20,50,120,.1)]"><div className="flex h-[24px] items-center gap-[6px] bg-[#dfe8fb] px-[14px]">{["#ff3b30", "#ffbd16", "#25b34b"].map((color) => <span key={color} className="size-[9px] rounded-full" style={{ background: color }} />)}</div><div className="relative p-[3px_8px_8px] text-center text-[13.5px] font-medium leading-[1.22]"><span className="mx-auto mb-[3px] grid size-[29px] place-items-center rounded-full bg-[#eaf1ff] text-primary"><Mic className="size-[19px]" /></span>{access === "yes" ? "Mikrofondan foydalanishga ruxsat berildi" : access === "no" ? "Mikrofon bloklandi. Brauzer sozlamasidan oching" : <>saytstudio.uz sizning<br />mikrofoningizdan<br />foydalanmoqchi</>}<svg viewBox="0 0 30 24" className="absolute right-[14px] top-[12px] w-[25px]" stroke="#0a5cff" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="m5 11 5 8M15 4l3 12M27 17l-8 3" /></svg><div className="mt-[8px] grid grid-cols-2 gap-[8px] text-[13px]"><button type="button" onClick={() => setAccess("no")} className="h-[27px] rounded-[6px] bg-[#eef3fd]">Bloklash</button><button type="button" onClick={allow} className="h-[27px] rounded-[6px] bg-primary text-white">Ruxsat berish</button></div></div></div>
            <div className="border-l border-line/70 pl-[17px] text-[15px] max-sm:border-0 max-sm:pl-0 leading-[1.22]"><b className="font-semibold">Ovoz bilan javob berish uchun mikrofonga ruxsat bering.</b><p className="mt-[8px] text-[14px] text-body">Bu faqat sizning javobingizni eshitish uchun kerak.</p></div>
          </div>
          <div className="mt-[15px] grid grid-cols-2 gap-[13px] max-sm:grid-cols-1"><button type="button" onClick={allow} className={solid}><Check className="size-[20px]" /> {access === "yes" ? "Ruxsat berildi" : "Ruxsat berish"}</button><button type="button" onClick={() => setWriting(writing === "access" ? null : "access")} className={cn(line, "text-[14.5px]")}><Keyboard className="size-[25px]" strokeWidth={1.6} /> Yozib javob berish</button></div>{write("access")}
        </StateCard>
        <StateCard n={2} title="Tinglayapman"><div className="flex flex-1 flex-col items-center justify-center"><div className="flex items-center gap-[31px]"><Waves count={12} height={55} gap={4.6} fade="left" tone="#2f8fff" moving={speech.listening} /><Orb size={108} rings={2} active={speech.listening} onClick={speech.listening ? speech.stop : speech.start} label="Tinglashni boshlash" /><Waves count={12} height={55} gap={4.6} fade="right" tone="#2f8fff" moving={speech.listening} /></div><div className="mt-[28px] flex h-[43px] max-w-full items-center gap-[17px] truncate rounded-full bg-[#ffe4e9] px-[28px] text-[19px] font-medium text-[#f3142f]"><span className="size-[15px] shrink-0 rounded-full bg-[#f3142f]" /> {speech.live && speech.listening ? speech.live : heard || "Tinglayapman..."}</div></div></StateCard>
        <StateCard n={3} title="O'ylayapman"><div className="flex flex-1 flex-col items-center justify-center pb-[26px]"><div className="flex items-center gap-[18px]"><Advisor size={121} /><span className="relative flex h-[46px] items-center gap-[8px] rounded-[18px] bg-white px-[24px] shadow-[0_5px_18px_rgba(40,90,190,.13)]"><span className="absolute -left-[9px] bottom-[-3px] h-[14px] w-[18px] bg-white [clip-path:polygon(100%_0,100%_100%,0_100%)]" />{[0.65, 1, 1].map((value, index) => <span key={index} className="ss-dot size-[10px] rounded-full bg-primary" style={{ opacity: value, animationDelay: `${index * 160}ms` }} />)}</span></div><div className="mt-[17px] flex h-[38px] items-center rounded-full bg-[#e6eefd] px-[32px] text-[18px] text-body">Javobingizni yozyapman...</div></div></StateCard>
        <StateCard n={4} title="Tushunmadim" className="min-h-[318px] pb-[34px]"><div className="mt-[30px] flex items-center gap-[15px]"><Advisor size={119} /><div className="relative rounded-[17px] bg-white p-[12px_16px_12px_20px] text-[18px] font-semibold leading-[1.28] shadow-[0_5px_20px_rgba(40,90,190,.1)]"><span className="absolute -left-[13px] bottom-[12px] h-[18px] w-[20px] bg-white [clip-path:polygon(100%_0,100%_100%,0_100%)]" />Kechirasiz, yaxshi eshitmadim. Yana bir bor ayta olasizmi?</div></div>{again("miss")}</StateCard>
        <StateCard n={5} title="Shovqin ko'p" className="min-h-[318px] bg-[linear-gradient(180deg,#fefaf2,#fbf5ea)] px-[17px] pb-[34px]"><div className="flex flex-1 flex-col items-center pt-[4px] text-center"><div className="relative grid size-[104px] place-items-center rounded-full bg-[#ffedc1]"><Waves count={9} height={56} gap={4.5} width={5} fade="none" tone="#f9a60c" /><svg viewBox="0 0 40 36" className="absolute -bottom-[2px] -right-[7px] w-[41px]" aria-hidden><path d="M17 3.5a3.5 3.5 0 0 1 6 0l15 26a3.5 3.5 0 0 1-3 5.2H5a3.5 3.5 0 0 1-3-5.2z" fill="#f9a60c" /><path d="M20 12v10M20 27.5v.2" stroke="#2a1c00" strokeWidth="4" strokeLinecap="round" /></svg><svg viewBox="0 0 30 26" className="absolute -right-[22px] -top-[6px] w-[27px]" stroke="#f9a60c" strokeWidth="3.4" strokeLinecap="round" aria-hidden><path d="M6 14 12 3M14 22l12-6" /></svg></div><p className="mt-[9px] text-[19.5px] font-semibold leading-[1.28] tracking-[-0.05em]">Atrofda shovqin ko&apos;p — tinchroq joyda gapiring yoki yozib yuboring.</p></div>{again("noise")}</StateCard>
        <StateCard n={6} title="Tugadi" className="min-h-[318px] bg-[linear-gradient(170deg,#fbfffc,#e9faf3)] px-[17px] pb-[34px]"><div className="flex flex-1 flex-col items-center pt-[14px] text-center"><div className="relative grid size-[63px] place-items-center rounded-full bg-[linear-gradient(180deg,#14c832,#05a91c)] text-white shadow-[0_0_0_11px_rgba(30,200,80,.2),0_0_0_24px_rgba(30,200,80,.1)]"><Check className="size-[40px]" strokeWidth={3} /><svg viewBox="0 0 180 60" className="absolute -left-[59px] -top-[14px] w-[181px] max-w-none" stroke="#12b53a" strokeWidth="4" strokeLinecap="round" aria-hidden><path d="m3 40 10 4M4 57l9-2M160 14l5-11M167 24l11-6" /></svg></div><h3 className="mt-[21px] text-[26px] font-bold leading-tight tracking-[-0.05em]">Saytingiz tayyor!</h3><p className="mt-[7px] text-[18px] text-body">12 ta savolga javob berildi, 2 tasi qoldi.</p></div><div className="mt-auto grid grid-cols-[1fr_1.2fr] gap-[12px] max-sm:grid-cols-1"><Link href="/studio/korish" className={solid}><Eye className="size-[23px]" strokeWidth={1.8} /> Ko&apos;rib chiqish</Link><Link href="/ovoz/savol" className={cn(line, "text-[14.5px]")}><ArrowRight className="size-[21px]" /> Qolganlarini to&apos;ldirish</Link></div></StateCard>
      </div>
    </div>
  );
}
