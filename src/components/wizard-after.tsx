"use client";

import { CardBrands } from "./brand";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BellRing,
  ArrowRight, Bell, Briefcase, CalendarDays, Check, ChevronDown, ChevronUp, ClipboardList, Copy, Crown, ExternalLink, Globe, LayoutGrid, LoaderCircle, Maximize2, Minus, Monitor, Palette, Pencil, Plus, Redo2,
  Rocket, Save, SendHorizontal, ShieldCheck, ShoppingBag, Smartphone, ListChecks, Tablet, Undo2, Zap, ImageIcon,
} from "lucide-react";
import { Brand, BrowserBar, MiniSite, PhoneStep, ScrollPad, UserChip, W, mainBtn, softBtn } from "./wizard-ui";
import { BookingTimes, whenWords, type Book, type When } from "./booking-times";
import { bookingOf, hoursIn, lengthOf, whenLine, whenOf, type Taken } from "@/lib/booking";
import { useApp } from "@/lib/data/store";
import { addressOf, useWords } from "@/lib/own";
import { SITES_ROOT } from "@/lib/shop-host";
import { publishSite, useOrderStatus } from "@/lib/online";
import { PANEL, PLANS, som } from "@/lib/format";
import { cleanPhone } from "@/lib/phone";
import { TeamContact } from "./marketing";
import { GoogleKeep } from "./google-keep";
import { usePush } from "./push";
import { PAY_BY_TEAM, PAY_LATER, usePayOn } from "@/lib/pay-on";
import { priceOf, type PayState } from "@/lib/pay-items";
import { PayWindow, type Open } from "./pay-panel";
import { cn } from "@/lib/cn";
import { askStudio } from "@/lib/wizard-ai";
import { applyOps, ruleEdit, snapshotOf, type Proposal, type Site } from "@/lib/editor-ops";
import { BLANK, fromAppNiche, NICHES, nicheOf, patchWizard, qaOf, useWizard, wizardNow, type Wiz } from "@/lib/wizard";
import type { PlanId } from "@/lib/data/types";

/* ------------------------------------------------------------ frame */

const NAV = [{ href: "/panel", label: "Mening saytlarim", icon: Briefcase }, { href: "/shablonlar", label: "Shablonlar", icon: LayoutGrid }, { href: "/boshlash/tarif", label: "Tariflar", icon: Crown }];

export function AfterShell({ title, sub, back, progress, children }: { title: string; sub?: string; back: string; progress?: number; children: React.ReactNode }) {
  return (
    <div className="brend min-h-screen pb-28 lg:pb-10" style={{ background: W.page, color: W.ink }}>
      <div className="ss-fit">
      <header className="flex items-center justify-between gap-4 px-5 pt-4 sm:px-8 lg:px-10">
        <div className="flex items-center gap-8"><Brand /><nav className="hidden gap-2 xl:flex">{NAV.map((item) => <Link key={item.href} href={item.href} className="inline-flex h-[44px] items-center gap-2.5 rounded-[12px] px-4 text-[16px] font-bold hover:bg-[#F1F6F4]" style={{ color: W.ink }}><item.icon className="size-5" style={{ color: W.muted }} />{item.label}</Link>)}</nav></div>
        <div className="flex items-center gap-4"><Bell className="hidden size-6 sm:block" style={{ color: W.ink }} /><UserChip /></div>
      </header>
      <PhoneStep label={title} sub={sub} back={back} />
      {progress !== undefined ? <div className="mx-5 mt-3 h-[9px] overflow-hidden rounded-full bg-[#E6EFEB] sm:mx-8 lg:hidden"><div className="h-full rounded-full bg-[#0B5A3C]" style={{ width: `${progress}%` }} /></div> : null}
      <main className="ss-step mx-auto mt-4 max-w-[1480px] px-4 sm:px-8 lg:mt-7 lg:px-6">{children}</main>
      </div>
    </div>
  );
}

/** These screens work on the open site, whether it was made a minute ago or opened from the panel. Without a site they send the owner to start. */
function useMade() {
  const last = useWizard();
  const app = useApp();
  const router = useRouter();
  const card = app.own ? app.sites.find((site) => site.id === app.activeSiteId) : undefined;
  const design = app.style.design;
  const wiz = useMemo((): Wiz => {
    if (!card || last.created?.siteId === card.id) return last;
    // The questions belong to another site: only what the open one says about itself is used.
    const drawn = NICHES.find((one) => design?.startsWith(`${one.id}-`))?.id;
    return { ...BLANK, plan: last.plan, testOrder: last.testOrder, name: card.name, niche: drawn ?? fromAppNiche(card.niche, card.template), created: { siteId: card.id, slug: card.slug, at: "" } };
  }, [last, card, design]);
  useEffect(() => {
    if (app.own) return;
    const timer = window.setTimeout(() => { if (!localStorage.getItem("saytstudio-mening-saytim")) router.replace("/boshlash"); }, 900);
    return () => window.clearTimeout(timer);
  }, [app.own, router]);
  return { wiz, app, card, ready: Boolean(card) };
}

function Frame({ slug, mode, stamp }: { slug: string; mode: "desktop" | "tablet" | "phone"; stamp: number }) {
  const page = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState("");
  const host = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const box = host.current;
    if (!box) return;
    const watch = new ResizeObserver(() => setRoom(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, []);
  const width = mode === "desktop" ? 1280 : mode === "tablet" ? 820 : 390;
  const shown = mode === "desktop" ? room : Math.min(room - 14, mode === "tablet" ? 560 : 330);
  const scale = shown / width;
  const height = mode === "phone" ? 640 : Math.min(600, Math.max(380, room * 0.9));
  return (
    <div className="flex items-center gap-2 sm:gap-3"><div ref={host} className="min-w-0 flex-1">
      <div className={cn("mx-auto overflow-hidden bg-white", mode === "phone" && "rounded-[30px] border-[7px] border-[#212724]", mode === "tablet" && "rounded-[18px] border-[6px] border-[#212724]")} style={{ width: mode === "desktop" ? undefined : shown + (mode === "phone" ? 14 : 12), height }}>
        {room ? <iframe key={`${stamp}-${mode}`} title="Sayt" onLoad={(event) => { page.current = (event.currentTarget.contentDocument?.scrollingElement as HTMLDivElement | null) ?? null; setLoaded(`${stamp}-${mode}`); }} src={`/s/${slug}`} style={{ width, height: height / scale, transform: `scale(${scale})`, transformOrigin: "0 0", border: 0 }} /> : null}
      </div>
    </div><ScrollPad of={page} watch={loaded} /></div>
  );
}

function CopyBox({ text }: { text: string }) {
  const { toast } = useApp();
  return (
    <button type="button" onClick={() => { void navigator.clipboard?.writeText(`https://${text}`).then(() => toast("success", "Havola nusxalandi"), () => toast("error", "Nusxalab bo'lmadi")); }} className="flex w-full items-center justify-between gap-3 rounded-[16px] bg-[#F1F6F4] px-4 py-3.5 text-left">
      <span className="min-w-0 truncate text-[18px] font-extrabold" style={{ color: W.primary }}>{text}</span><Copy className="size-6 shrink-0" style={{ color: W.primary }} />
    </button>
  );
}

/* ------------------------------------------------------------ Tayyor sayt */

export function SiteReady() {
  const trial = useTrial();
  const { wiz, app, ready } = useMade();
  const router = useRouter();
  const narrow = useSyncExternalStore((fn) => { window.addEventListener("resize", fn); return () => window.removeEventListener("resize", fn); }, () => window.innerWidth < 1024, () => false);
  const [picked, setMode] = useState<"desktop" | "phone" | null>(null);
  const mode = picked ?? (narrow ? "phone" : "desktop");
  if (!ready) return <Waiting />;
  const address = addressOf(app.slug);
  return (
    <AfterShell title="Saytingiz tayyor!" sub="Telefon va kompyuterda ko'ring" back="/boshlash?savol=tekshirish" progress={75}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <section className="rounded-[26px] border bg-white p-3 shadow-[0_14px_40px_rgba(29,124,80,.07)] sm:p-4" style={{ borderColor: W.line }}>
          <div className="mb-3 flex items-center gap-2 rounded-[16px] bg-[#F3F6F5] px-3 py-2 max-sm:justify-center sm:gap-3">
            <span className="flex gap-1.5 max-sm:hidden">{["#FF5F57", "#FEBC2E", "#28C840"].map((color) => <span key={color} className="size-3 rounded-full" style={{ background: color }} />)}</span>
            <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1.5 text-[15px] font-bold max-sm:hidden">{address}</span>
            {([["desktop", Monitor, "Kompyuter"], ["phone", Smartphone, "Telefon"]] as const).map(([value, Icon, label]) => <button key={value} type="button" aria-label={label} aria-pressed={mode === value} onClick={() => setMode(value)} className={cn("flex h-10 shrink-0 items-center gap-2 rounded-full px-3 text-[15px] font-bold sm:px-4", mode === value ? "bg-[#14201A] text-white" : "bg-white text-[#14201A]")}><Icon className="size-[18px]" />{label}</button>)}
            <a href={`/s/${app.slug}`} target="_blank" rel="noreferrer" aria-label="To'liq ekranda ochish" className="grid size-9 place-items-center rounded-[10px] text-[#939E99] hover:text-[#0B5A3C]"><Maximize2 className="size-5" /></a>
          </div>
          <Frame slug={app.slug} mode={mode} stamp={0} />
        </section>
        <aside className="rounded-[26px] border bg-white p-5 text-center shadow-[0_14px_40px_rgba(29,124,80,.06)] sm:p-7" style={{ borderColor: W.line }}>
          <span className="mx-auto hidden size-[86px] place-items-center rounded-full bg-[#16A34A] text-white lg:grid shadow-[0_10px_26px_rgba(22,163,74,.3)]"><Check className="size-12" strokeWidth={3} /></span>
          <h1 className="text-[34px] dsp font-black tracking-[-0.05em] max-lg:sr-only lg:mt-4">Saytingiz tayyor!</h1>
          <p className="max-lg:hidden mt-2 text-[17px] font-semibold leading-snug" style={{ color: W.muted }}>{wiz.name} sayti tayyor. Telefon va kompyuterda ko&apos;ring, yoqsa, internetga chiqaring.</p>
          <div className="max-lg:hidden">
          <div className="my-5 h-px bg-[#EDF3F0]" />
          <div className="mb-2 flex items-center gap-2 text-left text-[16px] font-extrabold"><Globe className="size-5" style={{ color: W.muted }} />Sizning manzilingiz</div>
          <CopyBox text={address} />
          <p className="mt-2 text-left text-[13px] font-semibold" style={{ color: W.muted }}>Internetga chiqarmaguningizcha sayt faqat sizga ko&apos;rinadi.</p>
          </div>
          <div className="space-y-3 lg:mt-5">
            <div className="max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:border-t max-lg:border-[#E3EDE8] max-lg:bg-white/95 max-lg:px-4 max-lg:pb-[calc(12px+env(safe-area-inset-bottom))] max-lg:pt-3"><button type="button" onClick={() => router.push("/boshlash/tarif")} className={cn(mainBtn, "h-[60px] w-full text-[19px]")}><Rocket className="size-6" /> Internetga chiqarish <ArrowRight className="size-5" /></button></div>
            <button type="button" onClick={() => router.push("/boshlash/sinov")} className={cn(softBtn, "h-[58px] w-full text-[18px]")}><ClipboardList className="size-5" /> {trial.title}</button>
            <button type="button" onClick={() => router.push("/boshlash/ai-editor")} className="mx-auto inline-flex min-h-11 items-center gap-2 text-[17px] font-bold" style={{ color: W.primary }}><Pencil className="size-5" /> AI bilan tahrirlash</button>
          </div>
        </aside>
      </div>
    </AfterShell>
  );
}

function Waiting() {
  return <div className="grid min-h-screen place-items-center text-[17px] font-semibold" style={{ background: W.page, color: W.muted }}>Sayt ochilmoqda...</div>;
}

/* ------------------------------------------------------------ AI Editor */

type Turn = { id: string; request: string; proposal: Proposal | null; state: "thinking" | "shown" | "applied" | "dropped"; ai: boolean };

export function AiEditor() {
  const { wiz, app, ready } = useMade();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(true);
  const [saving, setSaving] = useState(false);
  const site: Site = { sections: app.sections, style: app.style, products: app.products };
  const pending = turns.find((turn) => turn.state === "shown" && turn.proposal?.status === "ready");
  const preview = useMemo(() => (pending?.proposal ? applyOps({ sections: app.sections, style: app.style, products: app.products }, pending.proposal.operations).site : null), [pending, app.sections, app.style, app.products]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [turns.length]);
  if (!ready) return <Waiting />;

  async function send(text: string) {
    const request = text.trim();
    if (!request) return;
    setDraft("");
    const id = app.newId("t");
    setTurns((old) => [...old.map((turn) => (turn.state === "shown" ? { ...turn, state: "dropped" as const } : turn)), { id, request, proposal: null, state: "thinking", ai: true }]);
    const answer = await askStudio<Proposal>("tahrir", { request, site: snapshotOf(site) }, 60_000);
    const proposal = answer ?? ruleEdit(request, site);
    setTurns((old) => old.map((turn) => (turn.id === id ? { ...turn, proposal, state: "shown", ai: Boolean(answer) } : turn)));
  }

  function apply(turn: Turn) {
    if (!turn.proposal) return;
    const { site: next, skipped } = applyOps(site, turn.proposal.operations);
    app.setSite(next);
    setTurns((old) => old.map((one) => (one.id === turn.id ? { ...one, state: "applied" } : one)));
    app.toast(skipped.length ? "info" : "success", skipped.length ? "O'zgarish qo'llandi, bir qismi bajarilmadi" : "O'zgarish qo'llandi");
  }

  async function save() {
    if (!app.online) { app.toast("success", "Saqlandi. Nashr qilganingizda saytga chiqadi"); return; }
    setSaving(true);
    const result = await publishSite(app, app.slug, wiz.name || app.sites.find((one) => one.id === app.activeSiteId)?.name || "Sayt");
    setSaving(false);
    if ("token" in result) { app.publish(app.slug, { online: result.state === "online", token: result.token }); app.toast("success", "Saqlandi va saytda yangilandi"); }
    else app.toast("error", result.state === "newer" ? "Boshqa qurilmada yangiroq nusxa bor. Boshqaruv panelini oching va qaysi biri qolishini tanlang" : "Saytga chiqmadi. Internetni tekshirib qayta bosing");
  }

  const quick = [
    { icon: ImageIcon, text: "Bosh sahifa matnini o'zgartir", ask: "Bosh sahifadagi sarlavha va matnni qisqaroq va jozibali qilib qayta yoz" },
    { icon: Palette, text: "Rang va uslubni o'zgartir", ask: "Ranglarni qora va sariq qil" },
    { icon: LayoutGrid, text: `${nicheOf(wiz.niche).panel === "restaurant" ? "Menyu" : "Katalog"} ko'rinishini yaxshila`, ask: `${app.products[0]?.category ?? "Mahsulot"}larni birinchi o'ringa chiqar` },
  ];
  return (
    <AfterShell title="AI Editor" sub="Saytingizni AI yordamida tez tahrirlang" back="/boshlash/sayt-tayyor">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className="rounded-[26px] border bg-white p-3 sm:p-4" style={{ borderColor: W.line }}>
          <div className="mb-3 flex items-center gap-2.5">
            <Link href="/boshlash/sayt-tayyor" aria-label="Orqaga" className={cn(softBtn, "size-[50px] max-lg:hidden")}><ArrowRight className="size-5 rotate-180" /></Link>
            <button type="button" aria-label="Orqaga qaytarish" onClick={app.undo} className={cn(softBtn, "size-[50px]")}><Undo2 className="size-5" /></button>
            <button type="button" aria-label="Qayta qo'llash" onClick={app.redo} className={cn(softBtn, "size-[50px]")}><Redo2 className="size-5" /></button>
            <button type="button" onClick={save} disabled={saving} className={cn(mainBtn, "ml-auto h-[50px] px-6 text-[18px]")}>{saving ? <LoaderCircle className="size-5 ss-spin" /> : <Save className="size-5" />} Saqlash</button>
          </div>
          <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 rounded-[16px] px-2 py-2 text-left">
            <span className="grid size-[50px] place-items-center rounded-[14px] bg-[#F0F5F3]" style={{ color: W.primary }}><Monitor className="size-6" /></span>
            <span className="min-w-0 flex-1"><span className="block text-[19px] font-extrabold">{preview ? "Taklif ko'rinishi" : "Sayt preview"}</span><span className="block truncate text-[14.5px] font-semibold" style={{ color: W.muted }}>{addressOf(app.slug)}</span></span>
            {open ? <ChevronUp className="size-6" /> : <ChevronDown className="size-6" />}
          </button>
          {open ? (
            <div className={cn("mt-2 overflow-hidden rounded-[16px] border", preview && "ring-4 ring-[#D7E6DF]")} style={{ borderColor: W.line }}>
              {preview ? <div className="bg-[#0B5A3C] px-4 py-2 text-center text-[14px] font-bold text-white">Taklif: hali saqlanmagan. Pastda &quot;Qo&apos;llash&quot;ni bosing.</div> : null}
              <MiniSite site={preview ?? site} height={460} className="max-sm:hidden" />
              <MiniSite site={preview ?? site} width={390} height={520} className="sm:hidden" />
            </div>
          ) : null}
        </section>
        <section className="rounded-[26px] border bg-white p-4 sm:p-5" style={{ borderColor: W.line }}>
          <div className="mb-3 flex items-center gap-2.5 text-[21px] font-extrabold"><ListChecks className="size-6" style={{ color: W.primary }} />Tezkor buyruqlar</div>
          <div className="grid grid-cols-3 gap-2.5">{quick.map((item) => <button key={item.text} type="button" onClick={() => send(item.ask)} className="flex items-center gap-2 rounded-[14px] border bg-white p-2.5 text-left text-[13.5px] font-bold leading-tight hover:bg-[#FBFCFC]" style={{ borderColor: W.line }}><item.icon className="size-5 shrink-0" style={{ color: W.primary }} />{item.text}</button>)}</div>
          <div className="mt-4 max-h-[480px] space-y-3 overflow-y-auto">
            {!turns.length ? <p className="rounded-[14px] bg-[#F7FAF9] p-4 text-[15px] font-semibold leading-snug" style={{ color: "#5C6C65" }}>Oddiy gap bilan yozing, masalan: &quot;Ranglarni qora va sariq qil&quot;, &quot;Burgerlarni birinchi o&apos;ringa chiqar&quot;, &quot;Buyurtma tugmasini Hoziroq buyurtma qil&quot;. AI taklif qiladi, siz tasdiqlaganingizdan keyin saqlanadi.</p> : null}
            {turns.map((turn) => (
              <div key={turn.id} className="space-y-2">
                <div className="ml-auto w-fit max-w-[85%] rounded-[16px] rounded-br-[5px] px-4 py-2.5 text-[15.5px] font-bold text-white" style={{ background: W.primary }}>{turn.request}</div>
                <div className="max-w-[92%] rounded-[16px] rounded-bl-[5px] bg-[#F6F9F8] px-4 py-3 text-[15px] font-semibold" style={{ color: "#4C5C55" }}>
                  {turn.state === "thinking" ? <span className="flex items-center gap-2"><LoaderCircle className="size-4 ss-spin" />AI o&apos;ylayapti...</span> : turn.proposal?.status === "ready" ? (
                    <>
                      <div className="mb-1 text-[13px] font-extrabold" style={{ color: W.primary }}>{turn.ai ? "AI taklifi" : "Qoida bo'yicha taklif"}</div>
                      <ul className="space-y-1">{turn.proposal.summary_uz.map((line) => <li key={line} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-[#16A34A]" strokeWidth={3} />{line}</li>)}</ul>
                      {turn.state === "shown" ? <div className="mt-3 flex gap-2"><button type="button" onClick={() => apply(turn)} className={cn(mainBtn, "h-10 px-4 text-[15px]")}>Qo&apos;llash</button><button type="button" onClick={() => setTurns((old) => old.map((one) => (one.id === turn.id ? { ...one, state: "dropped" } : one)))} className={cn(softBtn, "h-10 px-4 text-[15px]")}>Bekor qilish</button></div> : <div className="mt-2 text-[13px] font-bold" style={{ color: turn.state === "applied" ? "#15803D" : W.muted }}>{turn.state === "applied" ? "Qo'llandi" : "Bekor qilindi"}</div>}
                    </>
                  ) : (
                    <>
                      <p>{turn.proposal?.question_uz || "Bu o'zgarishni hozir qila olmayman."}</p>
                      {turn.proposal?.options_uz.length ? <div className="mt-2 flex flex-wrap gap-2">{turn.proposal.options_uz.map((option) => <button key={option} type="button" onClick={() => send(`${turn.request}. ${option}`)} className="rounded-full border bg-white px-3 py-1.5 text-[14px] font-bold" style={{ borderColor: W.line, color: W.primary }}>{option}</button>)}</div> : null}
                    </>
                  )}
                </div>
              </div>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={(event) => { event.preventDefault(); void send(draft); }} className="mt-4 flex items-center gap-2 rounded-[18px] border-2 bg-white p-1.5 pl-3 focus-within:border-[#A1C1B2]" style={{ borderColor: "#EBF1EE" }}>
            <ListChecks className="size-6 shrink-0" style={{ color: W.primary }} />
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="AI ga topshiriq yozing..." className="min-w-0 flex-1 bg-transparent text-[16.5px] font-semibold outline-none placeholder:text-[#B1BCB7]" />
            <button type="submit" aria-label="Yuborish" disabled={!draft.trim()} className={cn(mainBtn, "size-[50px] rounded-[14px]")}><SendHorizontal className="size-5" /></button>
          </form>
        </section>
      </div>
    </AfterShell>
  );
}

/* ------------------------------------------------------------ Sinov: buyurtma, qabul yoki ariza */

/** A clinic's patient books a visit, a shop's customer orders: the trial says and does what the owner's own site will. */
const TRIAL = {
  buyurtma: { title: "Buyurtmani sinab ko'ring", sub: "Mijoz bo'lib buyurtma bering, keyin uni qabul qiling", first: "1. Buyurtma bering", pick: "Mahsulot tanlang", send: "Buyurtma berish", second: "2. Panelda qabul qiling", empty: "Mahsulot tanlab, buyurtma bering. U shu yerda chiqadi.", note: "Bu sizning haqiqiy panelingiz. Sayt ochilgach, mijozlar buyurtmasi ham shu yerga tushadi.", done: "Buyurtma saytdan panelga yetib keldi va siz uni qabul qildingiz.", who: "Sinov mijozi", drop: "Sinov buyurtmasini o'chirish", dropped: "Sinov buyurtmasi o'chirildi" },
  qabul: { title: "Qabulni sinab ko'ring", sub: "Bemor bo'lib yoziling, keyin qabulni tasdiqlang", first: "1. Qabulga yoziling", pick: "Xizmat tanlang", send: "Qabulga yozilish", second: "2. Qabulni tasdiqlang", empty: "Xizmat, kun va vaqtni tanlab yoziling. Qabul shu yerda chiqadi.", note: "Bu sizning haqiqiy panelingiz. Sayt ochilgach, qabulga yozilgan bemorlar ham shu yerga tushadi.", done: "Bemor saytdan yozildi va siz qabulni tasdiqladingiz.", who: "Sinov bemori", drop: "Sinov qabulini o'chirish", dropped: "Sinov qabuli o'chirildi" },
  yozilish: { title: "Yozilishni sinab ko'ring", sub: "Mijoz bo'lib yoziling, keyin uni tasdiqlang", first: "1. Saytdan yoziling", pick: "Xizmat tanlang", send: "Yozilish", second: "2. Yozilishni tasdiqlang", empty: "Xizmat, kun va vaqtni tanlab yoziling. Yozilish shu yerda chiqadi.", note: "Bu sizning haqiqiy panelingiz. Sayt ochilgach, yozilgan mijozlar ham shu yerga tushadi.", done: "Mijoz saytdan yozildi va siz uni tasdiqladingiz.", who: "Sinov mijozi", drop: "Sinov yozilishini o'chirish", dropped: "Sinov yozilishi o'chirildi" },
  bron: { title: "Bronni sinab ko'ring", sub: "Mijoz bo'lib joy band qiling, keyin uni tasdiqlang", first: "1. Joy band qiling", pick: "Joy tanlang", send: "Band qilish", second: "2. Panelda tasdiqlang", empty: "Joy tanlab, band qiling. Bron shu yerda chiqadi.", note: "Bu sizning haqiqiy panelingiz.", done: "Bron panelingizga tushadi.", who: "Sinov mijozi", drop: "Sinov bronini bekor qilish", dropped: "Sinov broni bekor qilindi" },
  ariza: { title: "Arizani sinab ko'ring", sub: "Mijoz bo'lib ariza qoldiring, keyin uni ishga oling", first: "1. Ariza qoldiring", pick: "Xizmat tanlang", send: "Ariza qoldirish", second: "2. Arizani ishga oling", empty: "Xizmat tanlab, ariza qoldiring. U shu yerda chiqadi.", note: "Bu sizning haqiqiy panelingiz. Sayt ochilgach, mijozlar arizasi ham shu yerga tushadi.", done: "Ariza saytdan panelga yetib keldi va siz uni ishga oldingiz.", who: "Sinov mijozi", drop: "Sinov arizasini o'chirish", dropped: "Sinov arizasi o'chirildi" },
};
function useTrial() {
  const words = useWords();
  return TRIAL[!words.service ? "buyurtma" : words.list === "Qabullar" ? "qabul" : words.list === "Yozilishlar" ? "yozilish" : words.list === "Bronlar" ? "bron" : "ariza"];
}
/** Is the site's own colour light enough to need dark letters? */
function isLight(color: string) {
  const hex = /^#([0-9a-f]{6})$/i.exec(color)?.[1];
  if (!hex) return false;
  const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 140;
}

export function AdminTest() {
  const { wiz, app, ready } = useMade();
  const router = useRouter();
  const words = useWords();
  const t = useTrial();
  const setStatus = useOrderStatus();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [when, setWhen] = useState<When>({ date: "", time: "" });
  const [filter, setFilter] = useState<"all" | "new" | "done">("all");
  const [sent, setSent] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const test = app.orders.find((order) => order.id === wiz.testOrder);
  const accepted = Boolean(test && test.status !== "yangi");
  // On a phone the next step is below the screen, so it is brought to the owner.
  useEffect(() => { if (sent) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [sent]);
  useEffect(() => { if (sent && accepted) result.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, [sent, accepted]);
  if (!ready) return <Waiting />;
  const goods = app.products.filter((product) => product.active && (!words.service || product.kind !== "mahsulot")).slice(0, 6);
  const lines = goods.filter((product) => counts[product.id]);
  const list = app.orders.filter((order) => (filter === "all" ? true : filter === "new" ? order.status === "yangi" : order.status !== "yangi"));
  const next = words.next.yangi;
  const minutesIn = (names: string[]) => lengthOf(names.map((name) => app.products.find((product) => product.name === name)));
  const book: Book | null = words.service && app.style.booking?.on ? {
    rules: bookingOf(app.style, hoursIn(app.sections)),
    taken: async (date) => app.orders.flatMap((order): Taken => {
      const at = order.status === "bekor" ? null : whenOf(order.note ?? "");
      return at?.date === date ? [[at.time, minutesIn(order.items.map((item) => item.name))]] : [];
    }),
  } : null;
  const full = lines.length > 0 && (!book || Boolean(when.time));
  const hero = app.style.heroColor && app.style.heroColor !== "#FAFAF7" ? app.style.heroColor : "";
  const light = words.service ? !hero || isLight(hero) : isLight(hero);
  const count = (id: string, by: number) => setCounts((old) => ({ ...old, [id]: Math.max(0, (old[id] ?? 0) + by) }));
  // Bottles, watches and shoes are shown whole on a light plate, with room around the ones cut out of their background; food, clothes and services fill it.
  const whole = ["atir", "soat", "krossovka", "elektronika", "taqinchoq", "uy", "boshqa"].includes(wiz.niche ?? "");
  const photo = (src: string, small = false) => <img src={src} alt="" loading="lazy" className={cn("size-full", whole ? cn("object-contain", /^(\/aziz\/|data:image\/png)/.test(src) && (small ? "p-1" : "p-4")) : cn("object-cover", wiz.niche === "kiyim" && "object-top"))} />;
  const tile = (picked: boolean) => ({ className: cn("relative flex flex-col overflow-hidden rounded-[16px] text-left transition", light ? "bg-white shadow-[0_1px_0_rgba(20,32,26,.08),0_6px_18px_rgba(20,32,26,.06)]" : "bg-white/10"), style: picked ? { boxShadow: "0 0 0 3px #94B8A7" } : undefined });
  const face = (product: (typeof goods)[number]) => (
    <>
      <span className={cn("block w-full shrink-0 overflow-hidden bg-[#F4F2F7]", words.service ? "aspect-[4/3]" : wiz.niche === "kiyim" ? "aspect-[4/5]" : "aspect-square")}>{product.image ? photo(product.image) : <span className="grid size-full place-items-center text-[34px] dsp font-black text-[#939E99]">{product.name[0]}</span>}</span>
      <span className="line-clamp-2 min-h-[2.4em] px-3 pt-2.5 text-[15.5px] font-extrabold leading-[1.2] [overflow-wrap:anywhere]">{product.name}</span>
      <span className={cn("block px-3 pt-1 text-[15px] font-bold tabular-nums", words.service && "pb-3", light ? "text-[#5C6C65]" : "text-white/85")}>{product.hidePrice || !product.price ? "Narxini so'rang" : som(product.price)}</span>
    </>
  );
  const sum = lines.reduce((all, product) => all + (product.hidePrice ? 0 : product.price) * counts[product.id], 0);
  const order = () => {
    const id = app.newId("o");
    app.addOrder({
      id, number: `TB-${String(app.orders.length + 1).padStart(4, "0")}`, customer: t.who, phone: cleanPhone(app.account.phone) ? app.account.phone : "Sinov", address: "", note: book ? `${whenLine(when.date, when.time)} Sinov` : "Sinov",
      payment: "naqd", status: "yangi", time: "", at: new Date().toISOString(), total: sum,
      items: lines.map((product) => ({ name: product.name, qty: counts[product.id], price: product.hidePrice ? 0 : product.price, image: product.image, meta: "" })),
    });
    patchWizard({ testOrder: id });
    setCounts({});
    setWhen({ date: "", time: "" });
    setFilter("all");
    setSent((old) => old + 1);
  };
  const chosen = lines.length ? lines.map((product) => (words.service ? product.name : `${product.name} × ${counts[product.id]}`)).join(", ") : t.pick;
  return (
    <AfterShell title={t.title} sub={t.sub} back="/boshlash/sayt-tayyor" progress={accepted ? 70 : 55}>
      <div className="mb-5 hidden items-center gap-4 lg:flex">
        <span className="grid size-[56px] place-items-center rounded-[16px] text-white" style={{ background: "#0B5A3C" }}><ShieldCheck className="size-7" /></span>
        <div><h1 className="text-[34px] dsp font-black tracking-[-0.05em]">{t.title}</h1><p className="text-[17px] font-semibold" style={{ color: W.muted }}>{t.sub}.{app.online ? "" : " Sayt hali internetga chiqmagan."}</p></div>
      </div>
      {test && accepted ? (
        <div ref={result} role="status" className="mb-5 rounded-[24px] border border-[#BFE8CC] bg-[#EAF8EF] p-5 text-center">
          <span className="mx-auto grid size-[64px] place-items-center rounded-full bg-[#16A34A] text-white"><Check className="size-9" strokeWidth={3} /></span>
          <div className="mt-2 text-[28px] dsp font-black tracking-[-0.04em] text-[#146C35]">Hammasi ishlayapti!</div>
          <p className="text-[16.5px] font-semibold" style={{ color: "#4A6B55" }}>{t.done}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => router.push("/boshlash/tarif")} className={cn(mainBtn, "h-[54px] px-7 text-[18px]")}>Sayt turini tanlash <ArrowRight className="size-5" /></button>
            <Link href="/kabinet/buyurtmalar" className={cn(softBtn, "h-[54px] px-6 text-[17px]")}><ExternalLink className="size-5" /> Panelda ko&apos;rish</Link>
          </div>
          <button type="button" onClick={() => { app.removeOrder(test.id); patchWizard({ testOrder: null }); app.toast("info", t.dropped); }} className="mt-3 min-h-11 text-[14.5px] font-bold underline" style={{ color: W.muted }}>{t.drop}</button>
        </div>
      ) : null}
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section className="rounded-[26px] border bg-white p-4 sm:p-5" style={{ borderColor: W.line }}>
          <h2 className="mb-3 flex w-fit items-center gap-2.5 rounded-[14px] bg-[#F1F6F4] px-4 py-2.5 text-[18px] font-extrabold leading-tight">{words.service ? <CalendarDays className="size-5 shrink-0" style={{ color: W.primary }} /> : <ShoppingBag className="size-5 shrink-0" style={{ color: W.primary }} />}{t.first}</h2>
          <div className={cn("overflow-hidden rounded-[20px] p-4", light ? "text-[#14201A]" : "text-white")} style={{ background: light ? `linear-gradient(160deg, ${hero || "#EAF3FB"}, #F6F8FC)` : `linear-gradient(160deg, ${hero || "#3A0B0B"}, #160606)` }}>
            <div className="mb-3 flex items-center gap-2 text-[17px] font-extrabold">{wiz.logo ? <img src={wiz.logo} alt="" className="size-9 rounded-full bg-white object-contain" /> : null}{wiz.name}</div>
            <div className="text-[28px] dsp font-black tracking-[-0.04em]">{words.service ? "Xizmatlar" : nicheOf(wiz.niche).panel === "restaurant" ? "Menyu" : "Katalog"}</div>
            {goods.length ? (
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {goods.map((product) => words.service ? (
                  <button key={product.id} type="button" data-trial aria-pressed={Boolean(counts[product.id])} onClick={() => { setCounts((old) => ({ ...old, [product.id]: old[product.id] ? 0 : 1 })); setWhen((old) => ({ ...old, time: "" })); }} className={tile(false).className} style={tile(Boolean(counts[product.id])).style}>
                    {face(product)}
                    {counts[product.id] ? <span className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-[#1D7C50] text-white"><Check className="size-4" strokeWidth={3.5} /></span> : null}
                  </button>
                ) : (
                  <div key={product.id} {...tile(Boolean(counts[product.id]))}>
                    {face(product)}
                    <div className="mt-auto p-3">
                      {counts[product.id] ? (
                        <div className={cn("flex h-11 items-center justify-between rounded-[12px]", light ? "bg-[#F1F6F4]" : "bg-white/14")}>
                          <button type="button" aria-label={`${product.name}: kamaytirish`} onClick={() => count(product.id, -1)} className="grid size-11 place-items-center rounded-[12px]"><Minus className="size-5" /></button>
                          <span aria-live="polite" className="text-[17px] font-extrabold tabular-nums">{counts[product.id]}</span>
                          <button type="button" aria-label={`${product.name}: ko'paytirish`} onClick={() => count(product.id, 1)} className="grid size-11 place-items-center rounded-[12px]"><Plus className="size-5" /></button>
                        </div>
                      ) : <button type="button" aria-label={`${product.name}: ko'paytirish`} onClick={() => count(product.id, 1)} className={cn("flex h-11 w-full items-center justify-center gap-1.5 rounded-[12px] text-[15.5px] font-bold transition", light ? "bg-[#F1F6F4] text-[#084830] hover:bg-[#E7EFEB]" : "bg-white text-[#14201A] hover:bg-[#EFF4F2]")}><Plus className="size-5" />Qo&apos;shish</button>}
                    </div>
                  </div>
                ))}
              </div>
            ) : <p className="mt-3 text-[15px] font-semibold opacity-85">{words.service ? "Hali xizmat yo'q: avval xizmat qo'shing." : "Hali mahsulot yo'q: avval mahsulot qo'shing."}</p>}
            <div className="mt-4 rounded-[16px] bg-white p-3.5 text-[#14201A] shadow-[0_2px_12px_rgba(20,32,26,.06)]">
              {book && lines.length ? <div className="mb-3 border-b border-[#EDF3F0] pb-4"><BookingTimes book={book} minutes={minutesIn(lines.map((product) => product.name))} value={when} set={setWhen} main={{ background: W.primary, borderColor: W.primary, color: "#fff" }} again={sent} /></div> : null}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1"><div className="line-clamp-2 text-[15.5px] font-extrabold">{chosen}</div>{!book && sum ? <div className="text-[19px] dsp font-black tabular-nums tracking-[-0.02em]">{som(sum)}</div> : null}{book ? <div className="text-[14.5px] font-semibold" style={{ color: W.muted }}>{when.time ? whenWords(when) : lines.length ? "Kun va vaqtni tanlang" : "So'ng kun va vaqt chiqadi"}</div> : null}</div>
                <button type="button" data-trial-send disabled={!full} onClick={order} className={cn(mainBtn, "h-[52px] px-6 text-[16.5px] max-sm:w-full")}>{words.service ? <CalendarDays className="size-5" /> : <SendHorizontal className="size-5" />} {t.send}</button>
              </div>
            </div>
          </div>
        </section>
        <section ref={panel} className="scroll-mt-4 rounded-[26px] lg:sticky lg:top-5 border bg-white p-4 sm:p-5" style={{ borderColor: W.line }}>
          <h2 className="mb-3 flex w-fit items-center gap-2.5 rounded-[14px] bg-[#F1F6F4] px-4 py-2.5 text-[18px] font-extrabold leading-tight"><Monitor className="size-5 shrink-0" style={{ color: W.primary }} />{t.second}</h2>
          <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">{([["all", "Barchasi", app.orders.length], ["new", "Yangi", app.orders.filter((one) => one.status === "yangi").length], ["done", words.status.jarayonda, app.orders.filter((one) => one.status !== "yangi").length]] as const).map(([key, label, count]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={cn("inline-flex h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[15px] font-bold", filter === key ? "text-white" : "bg-[#F3F6F5]")} style={filter === key ? { background: W.primary } : { color: W.ink }}>{label}{count ? <span className={cn("grid min-w-6 place-items-center rounded-full px-1.5 text-[12.5px]", filter === key ? "bg-white/25" : "bg-white")}>{count}</span> : null}</button>)}</div>
          {list.length ? list.slice(0, 5).map((one) => {
            const at = whenOf(one.note ?? "");
            return (
              <div key={one.id} data-trial-card className="mb-3 rounded-[18px] border-2 p-4" style={{ borderColor: one.id === wiz.testOrder ? "#B5CDC2" : "#EEF4F1" }}>
                <div className="flex items-start justify-between gap-3"><div><div className="text-[19px] font-extrabold">{one.customer}</div><div className="text-[14.5px] font-bold" style={{ color: W.muted }}>№{one.number}</div></div>{at ? null : <div className="text-[14px] font-bold" style={{ color: W.muted }}>{one.at ? `Bugun, ${new Date(one.at).toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit", hour12: false })}` : one.time}</div>}</div>
                {at ? <div className="mt-2 flex items-center gap-2.5 rounded-[12px] bg-[#F1F6F4] px-3 py-2.5 text-[16px] font-extrabold"><CalendarDays className="size-5 shrink-0" style={{ color: W.primary }} />{whenWords(at)}</div> : null}
                <div className="mt-2 space-y-1">{one.items.map((item) => <div key={item.name} className="flex items-center gap-3 rounded-[12px] bg-[#F8FBFA] p-2 text-[16px] font-extrabold">{item.image ? <span className="size-14 shrink-0 overflow-hidden rounded-[10px] bg-white">{photo(item.image, true)}</span> : null}{item.name}{words.service ? "" : ` × ${item.qty}`}</div>)}</div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#EFF4F2] px-4 py-2 text-[15px] font-bold text-[#0B5A3C]">{words.status[one.status]}</span>
                  {one.status === "yangi" && next ? <button type="button" data-trial-next onClick={() => void setStatus(one.id, next[0])} className="inline-flex h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#15803D] px-5 text-[16px] font-extrabold text-white hover:bg-[#126B33]"><Check className="size-5" strokeWidth={3} />{next[1]}</button> : null}
                </div>
              </div>
            );
          }) : <div className="flex flex-col items-center justify-center rounded-[18px] bg-[#F8FBFA] px-6 py-10 text-center text-[16.5px] font-semibold lg:min-h-[320px]" style={{ color: W.muted }}><span className="mb-4 grid size-[68px] place-items-center rounded-[20px] bg-white" style={{ color: W.primary }}><ClipboardList className="size-8" /></span><span className="max-w-[340px] leading-snug">{t.empty}</span></div>}
          <p className="mt-2 text-[14px] font-semibold" style={{ color: W.muted }}>{t.note}</p>
        </section>
      </div>
    </AfterShell>
  );
}

/* ------------------------------------------------------------ Tarif */

const PLAN_ICON = { start: Zap, biznes: Briefcase, pro: Rocket };

export function Plans() {
  const payOn = usePayOn();
  const { wiz, app } = useMade();
  const router = useRouter();
  const [chosen, setChosen] = useState<PlanId>(wiz.plan ?? (app.account.plan === "start" ? "biznes" : app.account.plan));
  const [open, setOpen] = useState<PlanId | null>(null);
  const go = () => { app.setPlan(chosen); patchWizard({ plan: chosen }); router.push("/boshlash/tolov"); };
  return (
    <AfterShell title="Sayt turi" sub="O'zingizga mosini tanlang" back="/boshlash/sayt-tayyor" progress={82}>
      <div className="mb-6 hidden text-center lg:block"><h1 className="text-[44px] dsp font-black tracking-[-0.05em]">Saytingiz nima qilishi kerak?</h1><p className="text-[19px] font-semibold" style={{ color: W.muted }}>Sayt uchun bir marta, boshqaruv paneli uchun oyma-oy to&apos;lanadi.</p></div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const PlanIcon = PLAN_ICON[plan.id];
          const on = chosen === plan.id;
          const show = open === plan.id || on;
          return (
            <div key={plan.id} role="button" tabIndex={0} onClick={() => setChosen(plan.id)} onKeyDown={(event) => { if (event.key === "Enter") setChosen(plan.id); }} className={cn("relative cursor-pointer rounded-[26px] border-2 bg-white p-5 transition", plan.popular && "lg:-mt-1")} style={{ borderColor: on ? "#0B5A3C" : "#EDF3F0", boxShadow: on ? "0 16px 40px rgba(29,124,80,.14)" : undefined }}>
              {plan.popular ? <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-bold text-white" style={{ background: W.primary }}><Crown className="size-4" />Tavsiya etiladi</span> : null}
              <div className="flex items-start gap-3.5">
                <span className="grid size-[60px] shrink-0 place-items-center rounded-[16px] bg-[#F3F8F6]" style={{ color: W.primary }}><PlanIcon className="size-8" strokeWidth={1.8} /></span>
                <div className="min-w-0 flex-1"><div className="text-[28px] dsp font-black tracking-[-0.04em]">{plan.name}</div><div className="text-[15px] font-semibold" style={{ color: W.muted }}>{plan.text}</div></div>
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full border-2", on && "border-transparent")} style={on ? { background: W.primary } : { borderColor: "#D2DCD7" }}>{on ? <span className="size-3 rounded-full bg-white" /> : null}</span>
              </div>
              <div className="mt-3 text-[34px] dsp font-black tracking-[-0.04em]">{som(plan.once, false)} <span className="text-[19px] font-bold">so&apos;m</span> <span className="text-[17px] font-bold" style={{ color: W.muted }}>bir marta</span></div>
              <div className="mt-1 text-[15.5px] font-bold" style={{ color: W.muted }}>{plan.panel ? `Panel: 1-oy sovg'a, keyin ${som(PANEL.monthly)} / oy` : "Oylik to'lov yo'q"}</div>
              <button type="button" onClick={(event) => { event.stopPropagation(); setOpen(open === plan.id ? null : plan.id); }} className="mt-3 flex w-full items-center gap-2.5 rounded-[14px] bg-[#F3F8F6] px-4 py-2.5 text-[16px] font-bold lg:hidden"><ListChecks className="size-5" style={{ color: W.primary }} />Nimalar kiradi?<ChevronDown className={cn("ml-auto size-5 transition", show && "rotate-180")} /></button>
              <ul className={cn("mt-3 space-y-2", !show && "max-lg:hidden")}>
                {plan.list.map((line) => <li key={line} className="flex items-center gap-2.5 px-1 text-[15.5px] font-semibold"><Check className="size-5 shrink-0" style={{ color: W.primary }} strokeWidth={3} />{line}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="text-[18px] font-extrabold">To&apos;lov usuli:</span>
        <CardBrands height={22} />
      </div>
      <p className="mx-auto mt-3 max-w-[720px] text-center text-[14.5px] font-semibold" style={{ color: W.muted }}>{payOn ? PAY_LATER : PAY_BY_TEAM}</p>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white/95 px-4 py-3 backdrop-blur lg:sticky lg:mt-4 lg:flex lg:justify-center lg:border-0 lg:bg-transparent lg:px-0 lg:py-3 lg:backdrop-blur-none" style={{ borderColor: W.line }}>
        <button type="button" onClick={go} className={cn(mainBtn, "h-[60px] w-full text-[20px] lg:w-[420px]")}>Davom etish <ArrowRight className="size-5" /></button>
      </div>
    </AfterShell>
  );
}

/* ------------------------------------------------------------ To'lov */

/** The site on both devices, scrolled by hand or with the buttons beside it. */
export function BothViews({ site, address, height = 480 }: { site: Site; address: string; height?: number }) {
  const roll = useRef<HTMLDivElement>(null);
  const [phone, setPhone] = useState(false);
  return (
    <div>
      <div className="mb-3 mr-14 flex justify-end gap-2">{([[false, Monitor, "Kompyuter"], [true, Smartphone, "Telefon"]] as const).map(([value, Icon, label]) => <button key={label} type="button" aria-pressed={phone === value} onClick={() => setPhone(value)} className={cn("inline-flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-bold", phone === value ? "bg-[#14201A] text-white" : "bg-white")}><Icon className="size-4" />{label}</button>)}</div>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1"><div className={cn("overflow-hidden bg-white shadow-[0_24px_60px_rgba(29,124,80,.16)]", phone ? "mx-auto w-full max-w-[300px] rounded-[36px] border-[8px] border-[#14201A]" : "rounded-[18px]")}>{phone ? null : <BrowserBar address={address} />}<MiniSite key={phone ? "p" : "d"} site={site} width={phone ? 390 : 1280} height={height} scroll={roll} /></div></div>
        <ScrollPad of={roll} watch={phone ? "p" : "d"} />
      </div>
    </div>
  );
}

/** The site is ready and seen; now it is paid for, and only then it opens to everybody. While card payments are not connected, the step says so and lets the owner go on for free. */
export function Payment() {
  const app = useApp();
  const wiz = useWizard();
  const router = useRouter();
  const [state, setState] = useState<PayState | "off" | "bad" | null>(null);
  const [open, setOpen] = useState<Open | null>(null);
  const [busy, setBusy] = useState(false);
  const site = app.sites.find((one) => one.id === app.activeSiteId);
  const name = site?.name || wiz.name || "Sayt";
  const plan = PLANS.find((one) => one.id === (wiz.plan ?? app.account.plan)) ?? PLANS[1];
  const after = "/boshlash/nashr";
  const token = app.token;
  useEffect(() => { if (app.own) return; const timer = window.setTimeout(() => { if (!localStorage.getItem("saytstudio-mening-saytim")) router.replace("/boshlash"); }, 900); return () => window.clearTimeout(timer); }, [app.own, router]);
  const load = useCallback(async () => {
    const response = await fetch("/api/tolov", { headers: token ? { "x-sayt-token": token } : {} }).catch(() => null);
    // The key of a site that has not reached the server yet is not an owner's key there.
    if (response?.status === 403) { const plain = (await fetch("/api/tolov").then((one) => (one.ok ? one.json() : null)).catch(() => null)) as PayState | null; setState(plain ? (plain.on ? plain : "off") : "bad"); return; }
    const answer = response?.ok ? ((await response.json()) as PayState) : null;
    setState(answer ? (answer.on ? answer : "off") : "bad");
  }, [token]);
  useEffect(() => { const timer = window.setTimeout(() => void load(), 0); return () => window.clearTimeout(timer); }, [load]);
  if (!app.own || !site) return <Waiting />;
  const paid = typeof state === "object" && state !== null && (Boolean(state.plan) || app.online);
  const sum = priceOf(`sayt-${plan.id}`, null);

  /** The site goes to the server closed, so that the payment belongs to it. */
  async function put(): Promise<string | null> {
    if (app.token && typeof state === "object" && state?.until) return app.token;
    const base = app.slug.slice(0, 34).replace(/-+$/, "") || "sayt";
    for (const slug of [app.slug, `${base}-uz`, `${base}-2`, `${base}-${Date.now().toString(36).slice(-4)}`]) {
      const result = await publishSite(app, slug, name);
      if (result.state === "band") continue;
      if (result.state === "pay") { app.hold(slug, result.wait); return result.wait; }
      if (result.state === "online") { app.publish(slug, { online: true, token: result.token }); router.push(after); return null; }
      app.toast("error", result.state === "big" ? "Rasmlar juda katta: bir nechtasini kichraytiring" : "Ulanib bo'lmadi. Internetni tekshirib qayta bosing");
      return null;
    }
    app.toast("error", "Manzil band. Orqaga qaytib, nomini o'zgartiring");
    return null;
  }
  async function pay() {
    setBusy(true);
    const key = await put();
    if (key) {
      const response = await fetch("/api/tolov", { method: "POST", headers: { "Content-Type": "application/json", "x-sayt-token": key }, body: JSON.stringify({ item: `sayt-${plan.id}` }) }).catch(() => null);
      if (response?.ok) setOpen((await response.json()) as Open);
      else if (response?.status === 409) { app.toast("success", "Bu to'lov qabul qilingan"); router.push(after); }
      else app.toast("error", response?.status === 429 ? "Juda ko'p urinish. Birozdan keyin qayta bosing" : "To'lov ochilmadi. Bir ozdan keyin qayta bosing");
    }
    setBusy(false);
  }
  const line = "flex items-baseline justify-between gap-4 border-b border-[#EDF3F0] py-3.5 text-[17px] font-semibold";
  return (
    <AfterShell title="To'lov" sub="Keyin sayt internetga chiqadi" back="/boshlash/tarif" progress={90}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10">
        <section data-tolov className="rounded-[26px] bg-white p-5 shadow-[0_14px_40px_rgba(29,124,80,.08)] sm:p-7">
          <h1 className="text-balance text-[30px] dsp font-black leading-[1.06] tracking-[-0.05em] sm:text-[38px]">{app.online ? "Saytingiz internetda" : paid ? "To'lov qabul qilingan" : "Saytni ochish uchun to'lov"}</h1>
          <div className="mt-4">
            <p className={line}><span>{name}</span><span className="max-sm:hidden" style={{ color: W.muted }}>{addressOf(app.slug)}</span></p>
            <p className={line}><span>&quot;{plan.name}&quot; sayti, bir marta</span><b className="shrink-0 tabular-nums">{som(sum)}</b></p>
            {plan.panel ? <p className={line}><span>Boshqaruv paneli, birinchi oy</span><b className="shrink-0 text-[#12652F]">sovg&apos;a</b></p> : null}
            <p className="flex items-baseline justify-between gap-4 pt-4 text-[19px] font-extrabold"><span>Jami</span><b className="shrink-0 text-[30px] dsp font-black tabular-nums tracking-[-0.04em]">{paid ? "0 so'm" : som(sum)}</b></p>
          </div>
          {!paid ? <Link href="/boshlash/tarif" className="mt-1 inline-flex min-h-11 items-center text-[16px] font-bold" style={{ color: W.primary }}>Boshqa turini tanlash</Link> : null}
          {state === null ? <div className="mt-4 flex h-[60px] items-center justify-center rounded-[16px] bg-[#F3F6F5]"><LoaderCircle className="size-6 ss-spin" style={{ color: W.primary }} /></div>
            : state === "bad" ? <div role="alert" className="mt-4"><p className="text-[17px] font-semibold">To&apos;lov oynasi ochilmadi. Internetni tekshiring.</p><button type="button" onClick={() => { setState(null); void load(); }} className={cn(mainBtn, "mt-3 h-[60px] w-full text-[19px]")}>Qayta urinish</button></div>
            : state === "off" ? <><p className="mt-4 rounded-[16px] bg-[#DDF5E4] px-4 py-3.5 text-[16.5px] font-semibold leading-snug text-[#0F4F25]">Karta orqali to&apos;lov hali yoqilmagan. To&apos;lovni jamoamiz bilan kelishasiz.</p><TeamContact className="mt-3" /><button type="button" data-keyingi onClick={() => router.push(after)} className={cn(mainBtn, "mt-4 h-[60px] w-full text-[20px]")}>Davom etish <ArrowRight className="size-5" /></button></>
            : paid ? <button type="button" data-keyingi onClick={() => router.push(after)} className={cn(mainBtn, "mt-5 h-[60px] w-full text-[20px]")}><Rocket className="size-6" /> Internetga chiqarish</button>
            : <>
                <button type="button" data-tolash disabled={busy} onClick={() => void pay()} className={cn(mainBtn, "mt-4 h-[60px] w-full text-[20px]")}>{busy ? <LoaderCircle className="size-6 ss-spin" /> : <ShieldCheck className="size-6" />} {som(sum)} to&apos;lash</button>
                <CardBrands height={20} className="mt-4 justify-center" />
                <ol className="mt-5 space-y-3 text-[16.5px] font-semibold leading-snug">{["Karta raqami va aniq summa chiqadi", "Payme, Click yoki bank ilovangizdan o'tkazasiz", "Pul tushishi bilan keyingi qadam o'zi ochiladi"].map((text, index) => <li key={text} className="flex items-center gap-3"><span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F0F5F3] text-[15px] font-extrabold" style={{ color: W.deep }}>{index + 1}</span>{text}</li>)}</ol>
              </>}
        </section>
        <BothViews site={{ sections: app.sections, style: app.style, products: app.products }} address={addressOf(app.slug)} />
      </div>
      {open ? <PayWindow pay={open} token={app.token} again={() => { setOpen(null); void pay(); }} close={() => { setOpen(null); void load(); }} next={() => router.push(after)} /> : null}
    </AfterShell>
  );
}

/* ------------------------------------------------------------ Nashr */

const PAPERS = ["#FFC93C", "#0B5A3C", "#FFFFFF", "#FF7A59", "#6FE09A"];
/** Falls once, after the owner presses the button. */
function Confetti() {
  return <span aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">{Array.from({ length: 44 }, (_, index) => <i key={index} className="ss-paper" style={{ left: `${(index * 37) % 100}%`, background: PAPERS[index % PAPERS.length], animationDelay: `${(index % 11) * 70}ms`, "--sway": `${((index * 53) % 160) - 80}px`, "--turn": `${360 + ((index * 97) % 540)}deg` } as React.CSSProperties} />)}</span>;
}

export function Publish() {
  const words = useWords();
  const { wiz, app, ready } = useMade();
  const router = useRouter();
  const [typed, setValue] = useState<string | null>(null);
  const [remote, setRemote] = useState<{ slug: string; state: "free" | "taken" | "off" } | null>(null);
  const [busy, setBusy] = useState(false);
  const [party, setParty] = useState(false);
  const push = usePush();
  const payOn = usePayOn();
  const plan = PLANS.find((one) => one.id === (wiz.plan ?? app.account.plan)) ?? PLANS[1];
  const value = typed ?? app.slug;
  const slug = value.toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/^-+/, "").slice(0, 40);
  const own = (app.online || Boolean(app.token)) && slug === app.slug;
  useEffect(() => {
    if (slug.length < 3 || own) return;
    const timer = window.setTimeout(() => {
      fetch(`/api/sayt?slug=${encodeURIComponent(slug)}`).then((response) => setRemote({ slug, state: response.status === 200 ? "taken" : response.status === 503 ? "off" : "free" })).catch(() => setRemote({ slug, state: "free" }));
    }, 450);
    return () => window.clearTimeout(timer);
  }, [slug, own]);
  const state: "idle" | "checking" | "free" | "taken" | "short" | "off" = !slug ? "idle" : slug.length < 3 ? "short" : own ? "free" : remote?.slug === slug ? remote.state : "checking";
  if (!ready) return <Waiting />;
  const checks = qaOf({ name: wiz.name, slug: app.slug, niche: app.sites.find((one) => one.id === app.activeSiteId)?.niche ?? "boshqa", template: "", sections: app.sections, style: app.style, products: app.products, phone: "" }, wiz);
  const done = app.published && app.slug === slug;
  async function publish() {
    setBusy(true);
    const result = await publishSite(app, slug, wiz.name || "Sayt");
    setBusy(false);
    if (result.state === "band") { setRemote({ slug, state: "taken" }); app.toast("error", "Bu manzil band, boshqasini yozing"); return; }
    if (result.state === "big") { app.toast("error", "Rasmlar juda katta: bir nechtasini kichraytiring"); return; }
    if (result.state === "newer") { app.toast("error", "Boshqa qurilmada yangiroq nusxa bor. Boshqaruv panelini oching va qaysi biri qolishini tanlang"); return; }
    if (result.state === "pay") { app.hold(slug, result.wait); router.push("/boshlash/tolov"); return; }
    if (!("token" in result)) { app.toast("error", "Chiqarilmadi. Internetni tekshirib qayta bosing"); return; }
    app.publish(slug, { online: result.state === "online", token: result.token });
    { const made = wizardNow().created; if (made?.siteId === app.activeSiteId) patchWizard({ created: { ...made, slug } }); }
    if (result.state !== "online") app.toast("success", "Saqlandi, lekin baza ulanmagan");
    setParty(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const address = addressOf(slug || app.slug);
  return (
    <AfterShell title="Internetga chiqarish" back="/boshlash/tolov" progress={done ? 100 : 95}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <section className={cn("rounded-[26px] border bg-white p-4 sm:p-6", done && "order-last lg:order-none")} style={{ borderColor: W.line }}>
          <div className="mb-4 flex items-center gap-4"><span className="grid size-[64px] shrink-0 place-items-center rounded-[18px] bg-[#F0F5F3]" style={{ color: W.primary }}><Rocket className="size-8" /></span><div><h1 className="text-[26px] dsp font-black leading-tight tracking-[-0.045em] sm:text-[32px]">{done ? "Manzil va qayta chiqarish" : "Saytingizni internetga chiqaring"}</h1><p className="text-[16px] font-semibold" style={{ color: W.muted }}>{done ? "O'zgartirish kiritsangiz, shu yerdan yangilaysiz." : "Bitta tugma: shundan keyin havolani mijozlarga yuborasiz."}</p></div></div>
          <div className="mb-2 text-[18px] font-extrabold">Sayt manzilini tanlang</div>
          <div className="flex flex-wrap items-stretch gap-2">
            <div className="flex min-w-0 flex-1 overflow-hidden rounded-[14px] border-2" style={{ borderColor: state === "taken" || state === "short" ? "#E5484D" : "#E3EDE8" }}>
              {SITES_ROOT ? null : <span className="flex items-center bg-[#F4F7F6] px-3 text-[14px] font-bold max-sm:hidden" style={{ color: W.muted }}>{addressOf("")}</span>}
              <input value={value} onChange={(event) => setValue(event.target.value)} aria-label="Sayt manzili" className="min-w-0 flex-1 px-3 py-3 text-[19px] font-extrabold outline-none" />
              {SITES_ROOT ? <span className="flex items-center bg-[#F4F7F6] px-3 text-[14px] font-bold" style={{ color: W.muted }}>.{SITES_ROOT}</span> : null}
            </div>
            <span className={cn("inline-flex items-center gap-2 rounded-[14px] px-4 text-[16px] font-extrabold", state === "free" ? "bg-[#E6F7EC] text-[#15803D]" : state === "checking" || state === "idle" ? "bg-[#F3F6F5] text-[#939E99]" : state === "off" ? "bg-[#FFF5DE] text-[#A86400]" : "bg-[#FFEDEC] text-[#C2412D]")}>{state === "checking" ? <LoaderCircle className="size-5 ss-spin" /> : state === "free" ? <Check className="size-5" strokeWidth={3} /> : null}{{ idle: "...", checking: "Tekshirilmoqda", free: own ? "Sizniki" : "Bo'sh", taken: "Band", short: "Juda qisqa", off: "Tekshirib bo'lmadi" }[state]}</span>
          </div>
          <p className="mt-2 text-[14px] font-semibold" style={{ color: state === "taken" || state === "short" ? "#C2412D" : W.muted }}>{state === "taken" ? "Bu nom band. Quyidagidan birini bosing yoki boshqasini yozing." : state === "short" ? "Kamida 3 ta harf yoki raqam." : state === "off" ? "Baza ulanmagan: sayt faqat shu brauzerda saqlanadi." : own ? "Bu manzil sizniki. O'zgartirsangiz, eski havola ishlamay qolishi mumkin." : "Shu nom bo'sh. Faqat lotin harflari, raqam va chiziqcha."}</p>
          {state === "taken" ? <div className="mt-2 flex flex-wrap gap-2">{["uz", "shop", "2"].map((tail) => { const next = `${slug.slice(0, 34).replace(/-+$/, "")}-${tail}`; return <button key={tail} type="button" onClick={() => setValue(next)} className="h-[44px] rounded-[12px] bg-[#F0F5F3] px-4 text-[16px] font-extrabold" style={{ color: W.deep }}>{next}</button>; })}</div> : null}
          {!done && !app.online ? <div data-narx className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-[16px] bg-[#F3F8F6] px-4 py-3.5 text-[17px] font-bold"><span>&quot;{plan.name}&quot; sayti, bir marta</span><b className="tabular-nums">{som(priceOf(`sayt-${plan.id}`, null))}</b><span className="w-full text-[15px] font-semibold leading-snug" style={{ color: W.muted }}>{payOn ? "To'lov tushgach, sayt shu tugma bilan ochiladi." : "Karta orqali to'lov hali yoqilmagan, jamoamiz bilan kelishasiz."} <Link href="/boshlash/tarif" className="font-bold underline underline-offset-4" style={{ color: W.primary }}>Boshqa turini tanlash</Link></span></div> : null}
          <button type="button" disabled={busy || !(state === "free" || state === "off")} onClick={publish} className={cn(mainBtn, "mt-4 h-[60px] w-full text-[20px]")}>{busy ? <LoaderCircle className="size-6 ss-spin" /> : <Rocket className="size-6" />} {done ? "Qayta chiqarish" : "Internetga chiqarish"} <ArrowRight className="size-5" /></button>
          <details open={checks.some((check) => !check.ok) || undefined} className="mt-5 rounded-[18px] bg-[#F7FAF9] p-4">
            <summary className="flex cursor-pointer list-none items-center gap-2.5 text-[17px] font-extrabold [&::-webkit-details-marker]:hidden"><span className={cn("grid size-6 place-items-center rounded-full text-white", checks.every((check) => check.ok) ? "bg-[#16A34A]" : "bg-[#E8A317]")}>{checks.every((check) => check.ok) ? <Check className="size-4" strokeWidth={3} /> : "!"}</span>{checks.every((check) => check.ok) ? "Tekshirdik, hammasi joyida" : "Shularni ko'rib chiqing"}<ChevronDown className="ml-auto size-5" /></summary>
            <div className="mt-3">
            {checks.map((check) => <div key={check.label} className="flex items-start gap-2 py-0.5 text-[14.5px] font-bold"><span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white", check.ok ? "bg-[#16A34A]" : "bg-[#E8A317]")}>{check.ok ? <Check className="size-3.5" strokeWidth={3} /> : "!"}</span>{check.label}</div>)}
            </div>
          </details>
          <p className="mt-3 text-[15px] font-semibold" style={{ color: W.muted }}>Sayt chiqqach, <b style={{ color: W.ink }}>nomingiz.uz</b> kabi o&apos;z domeningizni paneldagi &quot;Domen&quot; bo&apos;limida ulaysiz.</p>
        </section>
        <section className="flex flex-col gap-4">
          <div className="order-2"><BothViews site={{ sections: app.sections, style: app.style, products: app.products }} address={address} height={360} /></div>
          {done ? (
            <div className="relative order-1 rounded-[26px] bg-[#0F6B35] p-5 text-white sm:p-7">
              {party && app.online ? <Confetti /> : null}
              <h2 className="text-balance text-[32px] dsp font-black leading-[1.05] tracking-[-0.05em] sm:text-[42px]">{app.online ? `${wiz.name} endi internetda!` : "Saqlandi"}</h2>
              <p className="mt-2 text-[17.5px] font-semibold leading-snug text-white/90">{app.online ? `Havolani mijozlaringizga yuboring. ${words.list} panelingizga tushadi.` : "Baza ulanmagani uchun sayt faqat shu brauzerda ochiladi."}</p>
              <div className="mt-5"><CopyBox text={address} /></div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {app.online ? <a href={`https://t.me/share/url?url=${encodeURIComponent(`https://${address}`)}&text=${encodeURIComponent(`${wiz.name} sayti ochildi`)}`} target="_blank" rel="noreferrer" className="flex min-h-[56px] items-center justify-center gap-2.5 rounded-[16px] bg-[#FFC93C] px-5 text-[18px] font-extrabold text-[#14201A]"><SendHorizontal className="size-5" /> Telegramda ulashish</a> : null}
                <a href={`/s/${slug}`} target="_blank" rel="noreferrer" className="flex min-h-[56px] items-center justify-center gap-2.5 rounded-[16px] bg-white px-5 text-[18px] font-extrabold text-[#0F4F25]"><ExternalLink className="size-5" /> Saytni ochish</a>
              </div>
              {app.online && push.state !== "none" ? (
                <div data-xabar className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[18px] bg-white p-4 text-[#14201A]">
                  <BellRing className="size-7 shrink-0" style={{ color: W.primary }} />
                  <p className="min-w-[180px] flex-1 text-[17px] font-bold leading-snug">{push.on ? "Yangi buyurtma kelsa, telefoningiz xabar beradi." : push.state === "install" ? "iPhone'da xabar uchun avval ilovani o'rnating." : push.state === "blocked" ? "Xabarga ruxsat yopilgan. Brauzer sozlamasidan Sayt Studio uchun yoqing." : "Yangi buyurtmani bilmay qolmang: telefoningizga xabar kelsin."}</p>
                  {push.on ? <Check className="size-7" strokeWidth={3} style={{ color: "#16A34A" }} /> : push.state === "install" ? <Link href="/ilova" className={cn(mainBtn, "h-[50px] px-6 text-[17px]")}>O&apos;rnatish</Link> : push.state === "off" ? <button type="button" disabled={push.busy} onClick={() => push.set(true)} className={cn(mainBtn, "h-[50px] px-6 text-[17px]")}>Yoqish</button> : null}
                </div>
              ) : null}
              {app.online ? <GoogleKeep className="mt-3" /> : null}
              <h3 className="mt-7 text-[20px] font-extrabold tracking-[-0.03em]">Birinchi mijoz uchun uchta ish</h3>
              <ol className="mt-2 text-[17px] font-semibold leading-snug">
                {["Havolani Instagram profilingizga qo'ying", "Uni Telegramdagi doimiy mijozlaringizga yuboring", "Qolgan mahsulot, xizmat va rasmlarni paneldan qo'shing"].map((line, index) => <li key={line} className="flex gap-3 border-b border-white/25 py-3 last:border-0"><b className="tabular-nums text-[#FFC93C]">{index + 1}</b>{line}</li>)}
              </ol>
              <button type="button" onClick={() => router.push("/kabinet")} className="mt-3 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-[16px] border-2 border-white/60 px-5 text-[18px] font-extrabold hover:bg-white/10">Boshqaruv panelini ochish</button>
            </div>
          ) : null}
        </section>
      </div>
    </AfterShell>
  );
}

