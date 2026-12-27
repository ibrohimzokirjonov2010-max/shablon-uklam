"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Camera, FileSpreadsheet, Monitor, Plus, Rocket, Send, Smartphone, Trash2, Truck } from "lucide-react";
import { InstagramIcon } from "./brand-icons";
import { NicheArt } from "./niche-art";
import { Brand, BrowserBar, MiniSite, ScrollPad, W, mainBtn } from "./wizard-ui";
import { useApp } from "@/lib/data/store";
import { SAMPLE_OWNER } from "@/lib/data/seed";
import { addressOf } from "@/lib/own";
import { shrinkImage } from "@/lib/image";
import { cleanPhone, phoneField, typePhone } from "@/lib/phone";
import { money } from "@/lib/format";
import { cn } from "@/lib/cn";
import {
  bringsGoods, isService, wordOf, buildPack, cap, categoryGuess, conceptsFor, newItemId, NICHES, nicheOf, patchWizard, readPrice, samplePhoto, slugOf, suggestFeatures, suggestGoals, useWizard, wizardNow,
  type Item, type Wiz, type WizNiche, withShow, startAnew, sameThing, READY,
} from "@/lib/wizard";
import { AZIZ_PHOTO } from "@/lib/aziz";
import { ALMAZ_COUNT, ALMAZ_PHOTO } from "@/lib/almaz";
import { HB_COUNT, HB_PHOTO } from "@/lib/homebeka";
import { BOX_COUNT, SHOT as BOX_SHOT } from "@/lib/applebox";
import { FORTIME_READY, fortimeGoods } from "@/lib/fortime";
import { SOUL_COUNT, SOUL_PHOTO } from "@/lib/soul";
import { UMAR_COUNT, UMAR_PHOTO } from "@/lib/umar";
import { WATCHES_COUNT, watchesGoods } from "@/lib/watches";
import { MEDIUM_COUNT, mediumGoods } from "@/lib/medium";
import { ALIBI_COUNT, ALIBI_MODELS, alibiGoods } from "@/lib/alibi";
import { DENTA_COUNT } from "@/lib/denta";
import { SADAF_COUNT } from "@/lib/sadaf";
import { BURGER_COUNT, BURGER_PHOTO } from "@/lib/burger";
import { BEAUTY_COUNT, BEAUTY_PHOTO } from "@/lib/beauty";
import { PABLO_COUNT, PABLO_PHOTO } from "@/lib/pablo";
import { askOf, choicesOf, daySets, lastEnd, departmentOf, hoursLine, hoursStart, nicheScreens, pickedOf, readyGoods, TIMES, type NicheScreen } from "@/lib/niche-questions";

/**
 * "Saytimni yaratish": one question on the screen at a time. An answer is confirmed with a drawn tick, the site
 * on the right takes it in, and the next question slides in by itself. Six steps; some hold two or three questions.
 */

type Screen = NicheScreen | "yonalish" | "nom" | "narx" | "logo" | "tarmoq" | "dizayn" | "mahsulot" | "tekshirish";
const STEP: Record<Screen, number> = { yonalish: 1, nom: 2, tur: 2, kimga: 2, olish: 2, razliv: 2, olcham: 2, turlar: 2, yozilish: 2, vaqt: 2, oyinlar: 2, qulaylik: 2, narx: 2, logo: 3, tarmoq: 3, dizayn: 4, mahsulot: 5, tekshirish: 6 };
const STEP_NAME = ["Yo'nalish", "Biznesingiz", "Logo va sahifalar", "Dizayn", "Mahsulotlar", "Tekshirish"];
export const screensOf = (niche: WizNiche | null): Screen[] => ["yonalish", "nom", ...nicheScreens(niche), "narx", "logo", "tarmoq", "dizayn", "mahsulot", "tekshirish"];

/** The price range only picks the first design; whoever chose one on the front page is not asked. */
const screensFor = (wiz: Wiz) => screensOf(wiz.niche).filter((one) => one !== "narx" || (!wiz.answers.dizayn && wiz.niche !== "klub"));

const RANGE = [["hamyonbop", "Hamyonbop", "Arzon va ommabop"], ["orta", "O'rta", "Sifat va narx muvozanati"], ["premium", "Premium", "Qimmatbaho, tanlangan"]] as const;
/** Which designs come first for the owner's price range. */
const FIRST: Record<string, string[]> = { premium: ["c6", "c8", "c3", "c1"], orta: ["c6", "c8", "c1", "c2"], hamyonbop: ["c7", "c5", "c4", "c2"] };
/** Children's shops start from the bright design; a barber from the one without women's photos. */
const orderOf = (wiz: Wiz, segment = wiz.segment) => [...(wiz.audience === "bola" ? ["c5"] : wiz.niche === "salon" && wiz.audience === "erkak" ? ["c2", "c4"] : []), ...(wiz.niche === "elektronika" || wiz.niche === "taqinchoq" || wiz.niche === "sartarosh" || wiz.niche === "uy" ? ["c1"] : []), ...(FIRST[segment] ?? [])];

/** The department of new goods: a known name decides, then "Kimga sotasiz?"; the names are those of the shop's panel. */
const categoryFor = (wiz: Wiz, name: string) => {
  const known = departmentOf(wiz, name);
  if (known) return known;
  if (wiz.niche === "atir") {
    if (/to'?plam|sovg/i.test(name)) return "Sovg'a to'plamlari";
    return { ayol: "Ayol atirlari", erkak: "Erkak atirlari", hamma: "Uniseks atirlar" }[wiz.audience] ?? categoryGuess(name, wiz.niche);
  }
  return categoryGuess(name, wiz.niche);
};

/** The site as it is known so far; before real goods there are samples, so the page is never bare. */
export function previewOf(wiz: Wiz) {
  if (!wiz.niche) return null;
  const items: Item[] = wiz.items.length ? wiz.items : (readyGoods(wiz).length ? readyGoods(wiz).slice(0, 4) : nicheOf(wiz.niche).sample.chips.map((name): [string, string] => [name, "Mahsulotlar"])).map(([name, category], index) => ({ id: `namuna-${index}`, name, category, price: null, image: samplePhoto(name, wiz.niche, index), imageFrom: "namuna" }));
  const full = { ...wiz, items, name: wiz.name.trim() || "Sizning biznesingiz", answers: { online_order: "ha", booking: "ha", prices: "ha", delivery: "ha", ...wiz.answers } };
  return buildPack({ ...full, goals: suggestGoals(full), features: suggestFeatures(full) });
}

const TICK = <svg viewBox="0 0 24 24" className="size-full" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path className="sf-tick" pathLength={1} d="m5 12.500 4.500 4.500L19 7.500" /></svg>;
const field = "h-[60px] w-full rounded-[16px] border-2 border-[#E3EDE8] bg-white px-5 text-[19px] font-semibold outline-none transition placeholder:font-medium placeholder:text-[#939E99] focus:border-[#0B5A3C] focus:shadow-[0_0_0_4px_#EFF4F2]";
const quick = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function StartFlow() {
  const wiz = useWizard();
  const router = useRouter();
  const { account, toast } = useApp();
  const [at, setAt] = useState<Screen>("yonalish");
  const [move, setMove] = useState<"in" | "out" | "back">("in");
  const [picked, setPicked] = useState("");
  const [phone, setPhone] = useState(false);
  const [error, setError] = useState("");
  const [beat, setBeat] = useState(0);
  const wideBox = useRef<HTMLDivElement>(null), smallBox = useRef<HTMLDivElement>(null);
  const wideRoll = useRef<HTMLDivElement>(null), smallRoll = useRef<HTMLDivElement>(null);
  // The frame answers with one beat; the site inside stays where the owner has scrolled it.
  useEffect(() => {
    if (!beat || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const box of [wideBox, smallBox]) box.current?.animate([{}, { transform: "scale(0.985)", boxShadow: "0 0 0 5px #C9DFD5, 0 30px 70px rgba(29,124,80,.18)", offset: 0.4 }, {}], { duration: 600, easing: "ease-out" });
  }, [beat]);
  const heading = useRef<HTMLHeadingElement>(null);
  const screens = screensFor(wiz);
  const step = STEP[at];
  const inStep = screens.filter((one) => STEP[one] === step);
  const info = nicheOf(wiz.niche);

  const show = (next: Screen, way: "in" | "back") => {
    setAt(next);
    setMove(way);
    setPicked("");
    setError("");
    window.scrollTo({ top: 0 });
  };

  // The new question is read out and the keyboard starts from it; a field with autoFocus keeps the focus.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!document.activeElement || document.activeElement === document.body) heading.current?.focus({ preventScroll: true });
  }, [at]);

  // The address remembers the question, so the phone's own "back" goes one question back, not out of the flow.
  useEffect(() => {
    const read = () => new URLSearchParams(window.location.search).get("savol") as Screen | null;
    const sync = () => {
      const want = read();
      const now = wizardNow();
      const ok = want && screensFor(now).includes(want) && (want === "yonalish" || (now.niche && (want === "nom" || now.name.trim())));
      show(ok ? want : "yonalish", "back");
    };
    // Opened anew after a site was made: the next site starts empty, the last one stays as it is.
    const timer = window.setTimeout(() => { if (read()) sync(); else if (wizardNow().created) startAnew(); }, 0);
    window.addEventListener("popstate", sync);
    return () => { window.clearTimeout(timer); window.removeEventListener("popstate", sync); };
  }, []);

  /** Tick, then the question leaves and the next one comes. */
  const answer = (mark: string, save?: () => void) => {
    if (picked) return;
    save?.();
    setPicked(mark);
    setBeat((old) => old + 1);
    const list = screensFor(wizardNow());
    const next = list[list.indexOf(at) + 1];
    const calm = quick();
    window.setTimeout(() => {
      setMove("out");
      window.setTimeout(() => {
        if (!next) { router.push("/boshlash/yaratish"); return; }
        window.history.pushState(null, "", `/boshlash?savol=${next}`);
        show(next, "in");
      }, calm ? 0 : 230);
    }, calm ? 150 : 620);
  };
  const back = () => {
    const index = screens.indexOf(at);
    if (picked) return;
    if (!index) { router.push("/"); return; }
    window.history.pushState(null, "", `/boshlash?savol=${screens[index - 1]}`);
    show(screens[index - 1], "back");
  };

  const preview = useMemo(() => previewOf(at === "mahsulot" || at === "tekshirish" ? wiz : withShow(wiz)), [at, wiz]);
  const concepts = useMemo(() => {
    const order = orderOf(wiz);
    const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : 9);
    return [...conceptsFor(wiz.niche)].sort((a, b) => rank(a.id) - rank(b.id));
  }, [wiz]);
  const packs = useMemo(() => (at === "dizayn" ? Object.fromEntries(concepts.map((one) => [one.id, previewOf(withShow({ ...wiz, concept: one.id }))!])) : {}), [at, concepts, wiz]);

  const takeLogo = async (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setError("Fayl 5 MB dan katta. Kichikrog'ini tanlang."); return; }
    try { const logo = await shrinkImage(file, 400, "image/png"); answer("logo", () => patchWizard({ logo })); }
    catch { setError("Bu rasm ochilmadi. PNG yoki JPG tanlang."); }
  };

  const finish = () => {
    if (wiz.phone.trim() && !cleanPhone(wiz.phone)) { setError("Raqamni to'liq yozing: +998 90 123 45 67"); return; }
    answer("ok", () => patchWizard((old) => {
      const answers = { online_order: "ha", booking: "ha", prices: "ha", delivery: "ha", ...old.answers };
      const full = { ...old, answers, copy: null };
      return { answers, copy: null, created: old.created, goals: suggestGoals(full), features: suggestFeatures(full) };
    }));
  };

  const go = (label: string, props: { mark?: string; disabled?: boolean; onClick?: () => void; icon?: ReactNode } = {}) => (
    <button type={props.onClick ? "button" : "submit"} disabled={props.disabled} onClick={props.onClick} className={cn(mainBtn, "sf-go h-[60px] w-full text-[19px]", picked === (props.mark ?? "ok") && "sf-done")}>
      {picked === (props.mark ?? "ok") ? <span className="size-8">{TICK}</span> : <>{label} {props.icon ?? <ArrowRight className="size-5" />}</>}
    </button>
  );
  const later = (label: string, save?: () => void) => <button type="button" onClick={() => answer("keyin", save)} className="mx-auto mt-3 flex h-[48px] items-center rounded-[12px] px-5 text-[17px] font-bold hover:bg-[#F1F6F4]" style={{ color: W.primary }}>{label}</button>;
  const tile = (id: string, on: boolean, body: ReactNode, onClick: () => void, className?: string) => (
    <button key={id} type="button" aria-pressed={on} onClick={onClick} data-pick={picked ? (picked === id ? "yes" : "no") : ""} className={cn("sf-tile relative rounded-[12px] border-2 bg-white text-left", on && !picked ? "border-[#A1C1B2] bg-[#FAFCFB]" : "border-[#EAF1EE]", className)}>
      {body}
      {picked === id ? <span className="sf-badge absolute -right-2 -top-2 grid size-[38px] place-items-center rounded-full bg-[#16A34A] p-2 text-white shadow-[0_6px_16px_rgba(22,163,74,.35)]">{TICK}</span> : null}
    </button>
  );

  const owner = account.name && account.name !== SAMPLE_OWNER ? account.name.split(" ")[0] : "";
  const ask = (screen: NicheScreen): [string, string] => { const one = askOf(screen, wiz.niche); return [one.title, one.text]; };
  const HEAD: Record<Screen, [string, string]> = {
    tur: ask("tur"), kimga: ask("kimga"), olish: ask("olish"), razliv: ask("razliv"), olcham: ask("olcham"), turlar: ask("turlar"), yozilish: ask("yozilish"), vaqt: ask("vaqt"), oyinlar: ask("oyinlar"), qulaylik: ask("qulaylik"),
    yonalish: [owner ? `${owner}, biznesingiz qaysi yo'nalishda?` : "Biznesingiz qaysi yo'nalishda?", "Bittasini bosing, sayt shunga moslashadi."],
    nom: ["Biznesingiz nomi nima?", "Sayt tepasida va manzilida shu nom turadi."],
    narx: ["Narxlaringiz qaysi toifada?", "Sizga mos dizaynni birinchi qo'yamiz."],
    logo: ["Logongiz bormi?", "Bo'lmasa, nomingiz chiroyli yoziladi."],
    tarmoq: ["Mijozlar sizni qayerda topadi?", "Saytga havola bo'lib chiqadi. Birini yozsangiz ham bo'ladi."],
    dizayn: ["Mana, saytingiz!", "Yoqqanini tanlang. Keyin istalgan payt almashtirasiz."],
    mahsulot: [{ fastfood: "Menyuda nima bor?", atir: "Qaysi atirlar bor?", kiyim: "Qaysi kiyimlar bor?", krossovka: "Qaysi modellar bor?", soat: "Qaysi soatlar bor?", elektronika: "Qaysi mahsulotlar bor?", taqinchoq: "Qaysi taqinchoqlar bor?", uy: "Qaysi buyumlar bor?", klub: "Qaysi zallar bor?" }[wiz.niche as string] ?? (wordOf(wiz) === "xizmatlar" ? "Qaysi xizmatlaringiz bor?" : "Nima sotasiz?"), wiz.niche === "klub" ? "Har zalning 1 soatlik narxi va nechta joyi borligini yozing. Paket va tungi narxni keyin panelda qo'shasiz." : "Boshlash uchun 3 ta yetarli. Rasm va narxni keyin qo'shsangiz ham bo'ladi."],
    tekshirish: ["Hammasi to'g'rimi?", "Oxirgi qadam. Keyin sayt o'zi quriladi."],
  };

  const tiles = (screen: NicheScreen, save: (id: string) => void, now = wiz.answers[screen]) => (
    <div className="grid gap-3">{askOf(screen, wiz.niche).tiles?.map(([id, title, text]) => tile(id, now === id, <span className={cn("block px-6", text ? "py-4" : "py-5")}><b className="block text-[22px] font-extrabold tracking-[-0.03em]">{title}</b>{text ? <span className="text-[16px] font-semibold" style={{ color: W.muted }}>{text}</span> : null}</span>, () => answer(id, () => save(id))))}</div>
  );
  /** Several answers at once: sizes, kinds of goods. */
  const many = (screen: NicheScreen) => {
    const on = pickedOf(wiz, screen);
    const all = choicesOf(screen, wiz);
    const set = (list: string[]) => { patchWizard((old) => ({ answers: { ...old.answers, [screen]: all.filter((one) => list.includes(one)) } })); setBeat((old) => old + 1); };
    return (
      <div>
        <div className="flex flex-wrap gap-2.5">
          {all.map((one) => <button key={one} type="button" aria-pressed={on.includes(one)} onClick={() => set(on.includes(one) ? on.filter((item) => item !== one) : [...on, one])} className={cn("sf-tile h-[58px] min-w-[62px] rounded-[16px] border-2 px-4 text-[19px] font-extrabold tracking-[-0.02em]", on.includes(one) ? "border-[#0B5A3C] bg-[#0B5A3C] text-white" : "border-[#E3EDE8] bg-white")}>{one}</button>)}
        </div>
        <button type="button" onClick={() => set(on.length === all.length ? [] : all)} className="mb-6 mt-3 h-[44px] rounded-[12px] px-3 text-[16px] font-bold hover:bg-[#F1F6F4]" style={{ color: W.primary }}>{on.length === all.length ? "Tanlovni tozalash" : "Hammasini tanlash"}</button>
        {go("Davom etish", { disabled: !on.length, onClick: () => answer("ok") })}
        {later("Keyinroq tanlayman", () => patchWizard((old) => ({ answers: { ...old.answers, [screen]: [] } })))}
      </div>
    );
  };
  const body: Record<Screen, () => ReactNode> = {
    yonalish: () => (
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {NICHES.map((one) => tile(one.id, wiz.niche === one.id, (
          <span className="flex items-center gap-3 p-2 pr-3 max-sm:flex-col max-sm:gap-1 max-sm:p-2 max-sm:pb-3 max-sm:text-center">
            <NicheArt id={one.id} />
            <span className="min-w-0 text-[18px] font-extrabold leading-tight tracking-[-0.03em] max-sm:text-[17px]">{one.title}</span>
          </span>
        ), () => answer(one.id, () => patchWizard((old) => (old.niche === one.id && !old.created ? {} : { niche: one.id, items: [], products: [], concept: "c1", audience: "", segment: "", hours: "", answers: {}, about: "", copy: null, created: null, testOrder: null, menuFile: undefined, currency: undefined, ...(old.created ? { name: "", logo: undefined, instagram: "", telegram: "", address: "" } : {}) })))))}
      </div>
    ),
    nom: () => (
      <form onSubmit={(event) => { event.preventDefault(); if (!wiz.name.trim()) { setError("Biznesingiz nomini yozing"); return; } answer("ok"); }}>
        <input autoFocus aria-label="Biznes nomi" autoComplete="organization" maxLength={60} value={wiz.name} onChange={(event) => { patchWizard({ name: event.target.value }); setError(""); }} placeholder={{ atir: "Dilnoza Parfum", kiyim: "Libos Uyi", fastfood: "Oltin Lavash", stomatologiya: "Oq Marvarid", salon: "Nafis Salon", sartarosh: "Usta Sardor", klub: "Arena Gaming", taqinchoq: "Nur Kumush", uy: "Uy Bekasi" }[wiz.niche as string] ?? "Biznesingiz nomi"} className={cn(field, "h-[72px] text-[24px] font-extrabold tracking-[-0.03em]")} />
        <p className="mb-6 mt-3 truncate text-[16px] font-semibold" style={{ color: W.muted }}>Manzil: <b style={{ color: W.primary }}>{addressOf(slugOf(wiz.name) || "sizning-nomingiz")}</b></p>
        {go("Davom etish", { disabled: !wiz.name.trim() })}
      </form>
    ),
    tur: () => tiles("tur", (id) => patchWizard((old) => ({ answers: { ...old.answers, tur: id, delivery: id === "xizmat" ? "yoq" : "ha" } }))),
    kimga: () => tiles("kimga", (id) => patchWizard((old) => (old.audience === id ? {} : { audience: id, answers: { ...old.answers, olcham: [] } })), wiz.audience),
    olish: () => tiles("olish", (id) => patchWizard((old) => ({ answers: { ...old.answers, olish: id, delivery: id === "olib" ? "yoq" : "ha" } }))),
    razliv: () => tiles("razliv", (id) => patchWizard((old) => ({ answers: { ...old.answers, razliv: id } }))),
    yozilish: () => tiles("yozilish", (id) => patchWizard((old) => ({ answers: { ...old.answers, yozilish: id, booking: id } }))),
    olcham: () => many("olcham"),
    turlar: () => many("turlar"),
    oyinlar: () => many("oyinlar"),
    qulaylik: () => many("qulaylik"),
    vaqt: () => <Hours key={wiz.niche} wiz={wiz} next={(line) => go("Davom etish", { onClick: () => answer("ok", () => patchWizard({ hours: line })) })} />,
    narx: () => <div className="grid gap-3">{RANGE.map(([id, name, text]) => tile(id, wiz.segment === id, <span className="block px-6 py-4"><b className="block text-[22px] font-extrabold tracking-[-0.03em]">{name}</b><span className="text-[16px] font-semibold" style={{ color: W.muted }}>{text}</span></span>, () => answer(id, () => patchWizard({ segment: id, concept: orderOf(wizardNow(), id).find((one) => conceptsFor(wizardNow().niche).some((concept) => concept.id === one)) ?? "c1" }))))}</div>,
    logo: () => (
      <div>
        <label className="sf-tile relative flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-[#CADBD3] bg-white p-5 text-center focus-within:border-[#0B5A3C] hover:bg-[#FAFCFB]">
          {wiz.logo ? <img src={wiz.logo} alt="Logongiz" className="h-[110px] max-w-[220px] object-contain" /> : <span className="grid size-[76px] place-items-center rounded-[22px] bg-[#F0F5F3]" style={{ color: W.primary }}><Camera className="size-9" strokeWidth={1.8} /></span>}
          <b className="mt-3 text-[20px] font-extrabold tracking-[-0.03em]">{wiz.logo ? "Boshqa logo tanlash" : "Logoni yuklash"}</b>
          <span className="text-[15px] font-semibold" style={{ color: W.muted }}>PNG yoki JPG, 5 MB gacha</span>
          <input type="file" accept="image/*" className="sr-only" onChange={(event) => { void takeLogo(event.target.files?.[0]); event.target.value = ""; }} />
          {picked === "logo" ? <span className="sf-badge absolute right-4 top-4 grid size-[44px] place-items-center rounded-full bg-[#16A34A] p-2.5 text-white">{TICK}</span> : null}
        </label>
        <div className="mt-5">{wiz.logo ? go("Shu logo bilan davom etish", { onClick: () => answer("ok") }) : go("Logom yo'q, nomim yozilsin", { onClick: () => answer("ok") })}</div>
        {wiz.logo ? later("Logoni olib tashlash", () => patchWizard({ logo: undefined })) : null}
      </div>
    ),
    tarmoq: () => (
      <form onSubmit={(event) => { event.preventDefault(); answer("ok"); }}>
        <div className="mb-6 grid gap-3">
          {([["instagram", "Instagram", InstagramIcon, "@sahifangiz"], ["telegram", "Telegram", Send, "@kanal yoki profil"]] as const).map(([key, name, Icon, hint], index) => (
            <label key={key} className="relative block"><span className="sr-only">{name}</span><Icon className="pointer-events-none absolute left-5 top-[18px] size-6" /><input autoFocus={!index} autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-label={name} value={wiz[key]} onChange={(event) => patchWizard({ [key]: event.target.value })} placeholder={hint} className={cn(field, "pl-[58px]")} /></label>
          ))}
        </div>
        {go("Saytimni ko'rsat", { disabled: !wiz.instagram.trim() && !wiz.telegram.trim() })}
        {later("Keyinroq qo'shaman")}
      </form>
    ),
    dizayn: () => (
      <div>
        <div key={wiz.concept} className="sf-swap mx-auto mb-4 w-[258px] overflow-hidden rounded-[30px] border-[6px] border-[#14201A] lg:hidden">{packs[wiz.concept] ? <MiniSite site={packs[wiz.concept]} width={390} height={400} /> : null}</div>
        <div className="mb-6 flex snap-x gap-3 overflow-x-auto px-1 py-1.5 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {concepts.map((one, index) => {
            const on = one.id === wiz.concept;
            return (
              <button key={one.id} type="button" aria-pressed={on} onClick={() => { patchWizard({ concept: one.id }); setBeat((old) => old + 1); }} className={cn("sf-tile w-[150px] shrink-0 snap-start rounded-[18px] border-2 bg-white p-2 text-left lg:w-auto", on ? "border-[#0B5A3C] shadow-[0_10px_26px_rgba(29,124,80,.16)]" : "border-[#EAF1EE]")}>
                <span className="relative block overflow-hidden rounded-[11px]"><MiniSite site={packs[one.id]} height={112} />{!index && wiz.segment ? <span className="absolute bottom-1.5 left-1.5 rounded-full bg-[#E4F7E9] px-2.5 py-0.5 text-[13px] font-bold text-[#12703A] shadow">Sizga mos</span> : null}</span>
                <span className="mt-2 flex items-center gap-2 px-1 text-[16px] font-extrabold tracking-[-0.02em]">{one.name}{on ? <span className="ml-auto grid size-6 place-items-center rounded-full p-1 text-white" style={{ background: W.primary }}>{TICK}</span> : null}</span>
              </button>
            );
          })}
        </div>
        <div className="sf-stick">{go("Shu menga yoqdi", { onClick: () => answer("ok") })}</div>
      </div>
    ),
    mahsulot: () => <Goods wiz={wiz} beat={() => setBeat((old) => old + 1)} fail={(text) => toast("error", text)} next={wiz.items.length || bringsGoods(wiz) ? <div className="sf-stick">{go("Davom etish", { onClick: () => answer("ok") })}</div> : later("Keyinroq qo'shaman")} />,
    tekshirish: () => (
      <form onSubmit={(event) => { event.preventDefault(); finish(); }} className="grid gap-3">
        <label className="block"><span className="mb-1.5 block text-[16px] font-extrabold">Telefon</span><input aria-label="Telefon" autoComplete="tel" {...phoneField(wiz.phone, (value) => { patchWizard({ phone: value }); setError(""); })} className={field} /></label>
        <label className="block"><span className="mb-1.5 block text-[16px] font-extrabold">Manzil <span className="font-semibold" style={{ color: W.muted }}>(ixtiyoriy)</span></span><input aria-label="Manzil" autoComplete="street-address" value={wiz.address} onChange={(event) => patchWizard({ address: event.target.value })} placeholder="Toshkent, Chilonzor" className={field} /></label>
        {info.panel === "shop" && !isService(wiz) ? (
          <button type="button" role="switch" aria-checked={wiz.answers.delivery !== "yoq"} onClick={() => patchWizard((old) => ({ answers: { ...old.answers, delivery: old.answers.delivery === "yoq" ? "ha" : "yoq" } }))} className="flex h-[64px] items-center gap-4 rounded-[16px] border-2 border-[#E3EDE8] bg-white px-5 text-left text-[18px] font-extrabold">
            <Truck className="size-6" style={{ color: W.primary }} /><span className="flex-1">Yetkazib beramiz</span>
            <span className={cn("relative h-[32px] w-[56px] rounded-full transition-colors duration-200", wiz.answers.delivery !== "yoq" ? "bg-[#0B5A3C]" : "bg-[#BDC6C2]")}><span className={cn("absolute left-1 top-1 size-6 rounded-full bg-white shadow transition-transform duration-200", wiz.answers.delivery !== "yoq" && "translate-x-6")} /></span>
          </button>
        ) : null}
        <p className="mb-2 mt-1 text-[16px] font-semibold leading-relaxed" style={{ color: W.muted }}><b style={{ color: W.ink }}>{wiz.name}</b>, {info.short.toLowerCase()}. Dizayn: {concepts.find((one) => one.id === wiz.concept)?.name}. {cap(wordOf(wiz))}: {(bringsGoods(wiz) ? preview?.products.length : wiz.items.length) || "hali yo'q"}.</p>
        {go("Saytimni yaratish", { icon: <Rocket className="size-5" /> })}
      </form>
    ),
  };

  // The number from sign-up is offered on the last step instead of being asked again.
  useEffect(() => {
    if (at === "tekshirish" && !wizardNow().phone && account.name !== SAMPLE_OWNER && cleanPhone(account.phone)) patchWizard({ phone: typePhone(account.phone) });
  }, [at, account.name, account.phone]);

  return (
    <div className="sf brend overflow-x-clip" style={{ background: W.page, color: W.ink }}>
      <header className="flex items-center justify-between px-4 pt-4 sm:px-8"><Brand small /><Link href="/yordam" className="flex h-11 items-center px-2 text-[16px] font-bold">Yordam</Link></header>
      <div className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] items-start gap-10 px-4 pb-14 pt-4 sm:px-8 lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] lg:gap-16 lg:pt-8">
        <main>
          <div className="mb-7 flex items-center gap-3 lg:mb-10">
            <button type="button" aria-label="Orqaga" onClick={back} className="grid size-[46px] shrink-0 place-items-center rounded-[14px] bg-white shadow-[0_2px_10px_rgba(29,124,80,.1)] hover:bg-[#F3F8F6]"><ArrowLeft className="size-5" /></button>
            <div role="progressbar" aria-label="Qadam" aria-valuemin={1} aria-valuemax={6} aria-valuenow={step} aria-valuetext={`${step}/6, ${STEP_NAME[step - 1]}${inStep.length > 1 ? `, ${inStep.indexOf(at) + 1}-savol, jami ${inStep.length}` : ""}`} className="grid flex-1 grid-cols-6 gap-1.5">
              {STEP_NAME.map((name, index) => {
                const part = index + 1 < step ? 1 : index + 1 > step ? 0 : (inStep.indexOf(at) + (picked ? 1 : 0.35)) / inStep.length;
                return <span key={name} className="h-[8px] overflow-hidden rounded-full bg-[#E3ECE8]"><span className="block h-full origin-left rounded-full bg-[#0B5A3C] transition-transform duration-500 ease-out" style={{ transform: `scaleX(${Math.min(1, part)})` }} /></span>;
              })}
            </div>
            <span className="whitespace-nowrap text-right text-[16px] font-extrabold leading-tight tabular-nums">{step}/6{inStep.length > 1 ? <span className="block text-[13px] font-semibold" style={{ color: W.muted }}>{inStep.indexOf(at) + 1}-savol, {inStep.length} tadan</span> : null}</span>
          </div>
          <div key={at} className={cn("sf-screen", move === "out" ? "sf-out" : move === "back" ? "sf-back" : "sf-in")}>
            <h1 ref={heading} tabIndex={-1} className="text-[34px] dsp font-black leading-[1.06] tracking-[-0.045em] outline-none [text-wrap:balance] sm:text-[46px]">{HEAD[at][0]}</h1>
            <p className="mb-6 mt-2.5 text-[17px] font-semibold leading-snug sm:mb-8 sm:text-[19px]" style={{ color: W.muted }}>{HEAD[at][1]}</p>
            {error ? <p role="alert" className="mb-4 rounded-[13px] bg-[#FDECEE] px-4 py-3 text-[16px] font-semibold text-[#A01525]">{error}</p> : null}
            <div className="sf-body">{body[at]()}</div>
          </div>
          {/* On a phone the site stays in sight between questions, so every answer is seen to change something. */}
          {preview && at !== "yonalish" && at !== "dizayn" && at !== "mahsulot" ? (
            <div className="mt-9 lg:hidden">
              <p className="mb-3 text-center text-[15px] font-semibold" style={{ color: W.muted }}>Saytingiz hozir shunday</p>
              <div className="flex items-center justify-center gap-3 pl-14">
                <div ref={smallBox} className="w-[248px] shrink-0 overflow-hidden rounded-[32px] border-[7px] border-[#14201A] bg-white shadow-[0_22px_50px_rgba(29,124,80,.2)]"><MiniSite site={preview} width={390} height={380} scroll={smallRoll} /></div>
                <ScrollPad of={smallRoll} />
              </div>
            </div>
          ) : null}
        </main>
        <aside aria-label="Saytingiz ko'rinishi" className="sticky top-8 hidden lg:block">
          <div className="mb-3 mr-[60px] flex justify-end gap-2">
            {([[false, Monitor, "Kompyuter"], [true, Smartphone, "Telefon"]] as const).map(([value, Icon, label]) => <button key={label} type="button" aria-pressed={phone === value} onClick={() => setPhone(value)} className={cn("inline-flex h-10 items-center gap-2 rounded-full px-4 text-[15px] font-bold", phone === value ? "bg-[#14201A] text-white" : "bg-white")}><Icon className="size-4" />{label}</button>)}
          </div>
          <div className="flex items-center gap-4">
            <div className="min-w-0 flex-1">
              <div ref={wideBox} className={cn("overflow-hidden bg-white shadow-[0_30px_70px_rgba(29,124,80,.18)]", phone ? "mx-auto w-[318px] rounded-[38px] border-[8px] border-[#14201A]" : "rounded-[18px]")}>
                {phone ? null : <BrowserBar address={addressOf(slugOf(wiz.name) || "sizning-nomingiz")} />}
                {preview ? <MiniSite key={phone ? "p" : "d"} site={preview} width={phone ? 390 : 1280} height={phone ? 580 : 560} scroll={wideRoll} /> : <Bones phone={phone} />}
              </div>
            </div>
            {preview ? <ScrollPad of={wideRoll} watch={phone ? "p" : "d"} /> : <span className="w-11 shrink-0" />}
          </div>
          <p className="mr-[60px] mt-4 text-center text-[15px] font-semibold" style={{ color: W.muted }}>{!preview ? "Yo'nalishni tanlang, saytingiz shu yerda paydo bo'ladi." : wiz.items.length ? "Saytingiz har javobdan keyin yangilanadi." : "Rasm va mahsulotlar hozircha namuna."}</p>
        </aside>
      </div>
    </div>
  );
}

/** The empty page before the first answer. */
function Bones({ phone }: { phone: boolean }) {
  const bone = "rounded-[10px] bg-[#EEF4F1]";
  return (
    <div className={cn("p-7", phone ? "h-[580px]" : "h-[560px]")}>
      <div className="flex items-center justify-between"><span className={cn(bone, "h-6 w-28")} /><span className={cn(bone, "h-6 w-40", phone && "w-8")} /></div>
      <div className={cn(bone, "mt-6 h-[230px] rounded-[18px]")} />
      <div className={cn("mt-6 grid gap-4", phone ? "grid-cols-2" : "grid-cols-4")}>{[0, 1, 2, 3].slice(0, phone ? 2 : 4).map((one) => <div key={one}><div className={cn(bone, "h-[130px]")} /><div className={cn(bone, "mt-3 h-4 w-4/5")} /><div className={cn(bone, "mt-2 h-4 w-1/2")} /></div>)}</div>
    </div>
  );
}

const POURS = ["10 ml", "20 ml", "30 ml"];

/** Working days and hours: three taps instead of typing. */
function Hours({ wiz, next }: { wiz: Wiz; next: (line: string) => ReactNode }) {
  const start = hoursStart(wiz.niche);
  const [days, setDays] = useState(/24 soat/.test(wiz.hours) ? "24" : /Dush–Shan/.test(wiz.hours) ? "6" : /Dush–Jum/.test(wiz.hours) ? "5" : wiz.hours ? "7" : start[0]);
  const saved = /(\d\d:\d\d) – (\d\d:\d\d)/.exec(wiz.hours);
  const [from, setFrom] = useState(saved?.[1] ?? start[1]);
  const [to, setTo] = useState(saved?.[2] ?? start[2]);
  const line = hoursLine(days, from, to);
  const ends = TIMES(wiz.niche, true).filter((one) => one > from || one < lastEnd(wiz.niche));
  const select = cn(field, "appearance-none text-center text-[24px] font-extrabold tabular-nums");
  return (
    <div>
      <div role="group" aria-label="Ish kunlari" className={cn("grid gap-2.5", wiz.niche === "klub" ? "grid-cols-2" : "grid-cols-3")}>{daySets(wiz.niche).map(([id, title]) => <button key={id} type="button" aria-pressed={days === id} onClick={() => setDays(id)} className={cn("sf-tile h-[58px] rounded-[16px] border-2 text-[17px] font-extrabold tracking-[-0.02em]", days === id ? "border-[#0B5A3C] bg-[#0B5A3C] text-white" : "border-[#E3EDE8] bg-white")}>{title}</button>)}</div>
      <div className={cn("mt-4 grid grid-cols-2 gap-2.5", days === "24" && "hidden")}>
        <label className="text-[16px] font-extrabold">Ochilish<select value={from} onChange={(event) => { setFrom(event.target.value); if (to > lastEnd(wiz.niche) && to <= event.target.value) setTo(TIMES(wiz.niche, false).find((one) => one > event.target.value) ?? "23:30"); }} className={cn(select, "mt-1.5")}>{TIMES(wiz.niche, false).slice(0, -1).map((one) => <option key={one}>{one}</option>)}</select></label>
        <label className="text-[16px] font-extrabold">Yopilish<select value={to} onChange={(event) => setTo(event.target.value)} className={cn(select, "mt-1.5")}>{ends.map((one) => <option key={one}>{one}</option>)}</select></label>
      </div>
      <p className="mb-6 mt-4 text-[17px] font-bold" style={{ color: W.muted }}>Saytda: <span style={{ color: W.ink }}>{line}</span></p>
      {next(line)}
    </div>
  );
}

/** Goods are added one by one: photo, name, price. */
function Goods({ wiz, next, beat, fail }: { wiz: Wiz; next: ReactNode; beat: () => void; fail: (text: string) => void }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState("");
  const usd = wiz.currency === "usd";
  // One site has one currency: prices already written are counted over, never just renamed.
  const [swap, setSwap] = useState<string | null>(null);
  const club = wiz.niche === "klub";
  const turn = () => { if (club) return; if (wiz.items.some((item) => item.price || item.portions?.length)) setSwap(""); else patchWizard({ currency: usd ? "uzs" : "usd" }); };
  const count = () => {
    const rate = Number((swap ?? "").replace(/\D/g, ""));
    if (rate < 1000) return;
    const over = (sum: number) => (usd ? Math.round((sum * rate) / 1000) * 1000 : Math.max(1, Math.round(sum / rate)));
    patchWizard((old) => ({ currency: usd ? "uzs" : "usd", items: old.items.map((item) => ({ ...item, price: item.price ? over(item.price) : item.price, ...(item.portions ? { portions: item.portions.map((one) => ({ ...one, price: over(one.price) })) } : {}) })) }));
    setSwap(null); setPrice(""); setPoured({});
    beat();
  };
  const [from, setFrom] = useState(false);
  const perfume = wiz.niche === "atir";
  const counted = nicheOf(wiz.niche).panel === "shop" && !isService(wiz) || club;
  const [pieces, setPieces] = useState("10");
  const pours = perfume && wiz.answers.razliv === "ha";
  const [volume, setVolume] = useState("100 ml");
  const [poured, setPoured] = useState<Record<string, string>>({});
  const mine = bringsGoods(wiz) ? READY[`${wiz.niche}-${wiz.concept}`]?.goods() ?? [] : [];
  const ready = readyGoods(wiz).filter(([title]) => !wiz.items.some((item) => item.name === title) && !mine.some((item) => sameThing(item.name, title)));
  const nameBox = useRef<HTMLInputElement>(null);
  const priceBox = useRef<HTMLInputElement>(null);
  const add = () => {
    const title = cap(name.trim().replace(/\s+/g, " "));
    if (!title) { nameBox.current?.focus(); return; }
    if (club && !readPrice(price)) { priceBox.current?.focus(); fail("Shu zalning 1 soatlik narxini yozing"); return; }
    const image = photo || samplePhoto(title, wiz.niche, wiz.items.length);
    const portions = pours ? POURS.flatMap((name) => { const cost = Number((poured[name] ?? "").replace(/\D/g, "")) || null; return cost ? [{ name, price: cost }] : []; }) : [];
    patchWizard((old) => ({ items: [...old.items, { id: newItemId(), name: title, category: categoryFor(old, title), price: usd ? Number(price.replace(/\D/g, "")) || null : readPrice(price), ...(from && price ? { from: true } : {}), image, imageFrom: photo ? "client" : image ? "namuna" : undefined, ...(counted ? { count: Number(pieces) || 0 } : {}), ...(perfume && !/plam/i.test(title) ? { volume, ...(portions.length ? { portions } : {}) } : {}) }] }));
    setName(""); setPrice(""); setPhoto(""); setPoured({});
    beat();
    nameBox.current?.focus();
  };
  const take = async (file?: File) => {
    if (!file) return;
    try { setPhoto(await shrinkImage(file, 900, "image/jpeg")); } catch { fail("Bu rasm ochilmadi, boshqasini tanlang"); }
  };
  const digits = (value: string) => value.replace(/\D/g, "").slice(0, 9).replace(/\B(?=(\d{3})+$)/g, " ");
  const stocked = club ? { photo: "/klub/zal-1.webp", title: "3 ta tayyor zal", text: "Asosiy zal 20 joy, VIP zal 10 joy, PlayStation 5 ikkita konsol. Nomi, narxi va joylarini keyin panelda o'zgartirasiz." } : wiz.niche === "fastfood" && wiz.concept === "c7" ? { photo: BURGER_PHOTO("burger-classic"), title: `${BURGER_COUNT} ta tayyor taom`, text: "Burger, hot-dog, lavash, gazak va ichimliklar. Narxini o'zgartirish yoki o'chirish keyin panelda." }
    : wiz.niche === "stomatologiya" && wiz.concept === "c7" ? { photo: "/design/art/tish-korik.svg", title: `${SADAF_COUNT} ta tayyor xizmat`, text: "Tish xaritasi shu xizmatlarni taklif qiladi. Narxini panelda o'zingiz yozasiz." }
    : wiz.niche === "uy" && wiz.concept === "c1" ? { photo: HB_PHOTO("qozon"), title: `Tayyor katalog: ${HB_COUNT} buyum`, text: "Oshxona, dasturxon, saqlash, tozalash, hammom va bolalar uchun, rasmi va tavsifi bilan. Narxini keyin panelda o'zingiz yozasiz, yo'qlarini o'chirasiz." }
    : wiz.niche === "taqinchoq" && wiz.concept === "c1" ? { photo: ALMAZ_PHOTO("solitaire"), title: `Tayyor katalog: ${ALMAZ_COUNT} taqinchoq`, text: "Uzuk, braslet va kulonlar, o'lchamlari bilan. Rasmlar 3D namuna: o'z suratlaringiz va narxni keyin panelda qo'yasiz." }
    : wiz.niche === "elektronika" && wiz.concept === "c1" ? { photo: BOX_SHOT("powerbank-165"), title: `Tayyor katalog: ${BOX_COUNT} gadjet`, text: "Powerbank, quloqchin, smart soat, chexol va boshqalar. Shu mahsulotlar o'zingizda bo'lsagina yoqing." }
    : wiz.niche === "soat" && wiz.concept === "c8" ? { photo: SOUL_PHOTO("nafis-pushti-s"), title: `Tayyor katalog: ${SOUL_COUNT} soat`, text: "Ayollar, erkaklar va juftlik uchun, 26 xil rangda. Rasmlar chizilgan namuna: o'z suratlaringiz va narxni keyin panelda qo'yasiz." }
    : wiz.niche === "soat" && wiz.concept === "c7" ? { photo: watchesGoods()[0].image, title: `Tayyor katalog: ${WATCHES_COUNT} model`, text: "Casio, Seronis, Oristar va boshqalar, erkaklar va ayollar uchun, o'zbek va rus tilida. Shu soatlar o'zingizda bo'lsagina yoqing." }
    : wiz.niche === "sartarosh" && wiz.concept === "c1" ? { photo: UMAR_PHOTO("asboblar"), title: `${UMAR_COUNT} ta tayyor xizmat`, text: "Soch, soqol, yuz tozalash va kuyov obrazi, davomiyligi bilan. Narxini keyin panelda yozasiz." }
    : wiz.concept !== "c6" ? null : perfume ? { photo: AZIZ_PHOTO(1388), title: "30 ta tayyor atir", text: "Rasmi, narxi va notalari bilan. Sizda yo'qlarini keyin panelda o'chirasiz." }
    : wiz.niche === "fastfood" ? { photo: PABLO_PHOTO("e00101a2"), title: `${PABLO_COUNT} ta tayyor taom`, text: "Rasmi, narxi va tarkibi bilan. Narxini o'zgartirish yoki o'chirish keyin panelda." }
    : wiz.niche === "salon" ? { photo: BEAUTY_PHOTO("ish-12"), title: `${BEAUTY_COUNT} ta tayyor xizmat`, text: "Soch, tirnoq, vizaj va qosh. Suratlari namuna: o'z ishlaringizni keyin panelda qo'yasiz." }
    : wiz.niche === "stomatologiya" ? { photo: "/design/art/tish-korik.svg", title: `${DENTA_COUNT} ta tayyor xizmat`, text: "Konsultatsiyadan implantgacha, davomiyligi bilan. Narxini panelda o'zingiz yozasiz." }
    : wiz.niche === "krossovka" ? { photo: alibiGoods()[0].image, title: `Tayyor katalog: ${ALIBI_MODELS} model, ${ALIBI_COUNT} rang`, text: "Nike, Jordan, New Balance va boshqalar. Shu juftliklar o'zingizda bo'lsagina yoqing." }
    : wiz.niche === "kiyim" ? { photo: mediumGoods()[0].image, title: `Tayyor katalog: ${MEDIUM_COUNT} kiyim, 12 obraz`, text: "Erkaklar kurtkasi, dvoyka, shim va oyoq kiyim. Shu kiyimlar o'zingizda bo'lsagina yoqing." }
    : wiz.niche === "soat" ? { photo: fortimeGoods()[0].image, title: `Tayyor katalog: ${FORTIME_READY} model`, text: "Casio, Seronis, Al Fajr va boshqalar, rasmi va xususiyatlari bilan. Shu soatlar o'zingizda bo'lsagina yoqing." } : null;
  const full = bringsGoods(wiz);
  return (
    <div>
      {stocked ? (
        <label className="mb-4 flex cursor-pointer items-center gap-4 rounded-[20px] bg-white p-4 shadow-[0_10px_30px_rgba(29,124,80,.08)]">
          <img src={stocked.photo} alt="" className="h-[72px] w-[60px] shrink-0 object-contain" />
          <span className="min-w-0 flex-1 leading-snug"><b className="block text-[18px] font-extrabold">{stocked.title}</b><span className="text-[15px] font-semibold" style={{ color: W.muted }}>{stocked.text}</span></span>
          <input type="checkbox" checked={full} onChange={(event) => { const on = event.target.checked; patchWizard((old) => ({ answers: { ...old.answers, tayyor: on ? "ha" : "yoq" } })); beat(); }} className="size-7 shrink-0" style={{ accentColor: W.primary }} />
        </label>
      ) : null}
      <form onSubmit={(event) => { event.preventDefault(); add(); }} className="grid grid-cols-[104px_minmax(0,1fr)] gap-3 rounded-[22px] bg-white p-3.5 shadow-[0_10px_30px_rgba(29,124,80,.08)]">
        <label className="row-span-2 grid cursor-pointer place-items-center overflow-hidden rounded-[15px] border-2 border-dashed border-[#CADBD3] text-center text-[14.5px] font-bold focus-within:border-[#0B5A3C]" style={{ color: W.primary }}>
          {photo ? <img src={photo} alt="Tanlangan rasm" className="sf-pop size-full object-cover" /> : <span><Camera className="mx-auto mb-1 size-7" strokeWidth={1.8} />Rasm</span>}
          <input type="file" accept="image/*" className="sr-only" onChange={(event) => { void take(event.target.files?.[0]); event.target.value = ""; }} />
        </label>
        <input ref={nameBox} aria-label="Nomi" value={name} onChange={(event) => setName(event.target.value)} placeholder={nicheOf(wiz.niche).sample.chips[0]} className={cn(field, "h-[54px] px-4 text-[17px]")} />
        <div className="relative"><input ref={priceBox} aria-label="Narxi, so'm" inputMode="numeric" value={price} onChange={(event) => { if (event.target.value.includes("$") && !usd) { turn(); if (wiz.items.some((item) => item.price)) return; } setPrice(digits(event.target.value)); }} placeholder={club ? "1 soat narxi" : perfume ? "Flakon narxi" : "Narxi"} className={cn(field, "h-[54px] px-4 pr-[64px] text-[17px] tabular-nums")} /><button type="button" aria-label={usd ? "Narx dollarda. So'mga o'tkazish" : "Narx so'mda. Dollarga o'tkazish"} onClick={turn} className="absolute right-1.5 top-[5px] h-[44px] min-w-[52px] rounded-[11px] px-2 text-[16px] font-bold hover:bg-[#F1F6F4]" style={{ color: W.primary }}>{usd ? "$" : "so'm"}</button></div>
        {swap !== null ? (
          <div role="group" aria-label="Valyutani almashtirish" className="col-span-2 rounded-[14px] bg-[#FFF5DE] p-3.5">
            <p className="text-[16px] font-bold leading-snug">{usd ? "Hamma narx so'mga o'tadi" : "Hamma narx dollarga o'tadi"}. 1 dollar necha so&apos;m?</p>
            <div className="mt-2.5 flex flex-wrap gap-2"><input autoFocus aria-label="1 dollar necha so'm" inputMode="numeric" value={swap} onChange={(event) => setSwap(digits(event.target.value))} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); count(); } }} placeholder="Bugungi kurs" className={cn(field, "h-[50px] min-w-0 flex-1 px-3 text-[17px] tabular-nums")} /><button type="button" disabled={Number(swap.replace(/\D/g, "")) < 1000} onClick={count} className="h-[50px] rounded-[13px] bg-[#14201A] px-5 text-[16px] font-bold text-white disabled:opacity-45">O&apos;tkazish</button><button type="button" onClick={() => setSwap(null)} className="h-[50px] rounded-[13px] px-3 text-[16px] font-bold">Bekor</button></div>
          </div>
        ) : null}
        {isService(wiz) && !club ? <label className="col-span-2 flex min-h-[44px] cursor-pointer items-center gap-3 px-1 text-[16px] font-semibold"><input type="checkbox" checked={from} onChange={(event) => setFrom(event.target.checked)} className="size-5" style={{ accentColor: W.primary }} />Boshlang&apos;ich narx (&quot;dan&quot; deb yoziladi)</label> : null}
        {perfume ? (
          <div className="col-span-2 grid gap-2.5">
            <div role="group" aria-label="Flakon hajmi" className="flex items-center gap-2 text-[15px] font-bold"><span className="mr-auto" style={{ color: W.muted }}>Flakon</span>{["50 ml", "75 ml", "100 ml"].map((one) => <button key={one} type="button" aria-pressed={volume === one} onClick={() => setVolume(one)} className={cn("h-[44px] rounded-[12px] border-2 px-3", volume === one ? "border-[#0B5A3C] bg-[#F3F8F6]" : "border-[#E3EDE8]")}>{one}</button>)}</div>
            {pours ? <div className="grid grid-cols-3 gap-2">{POURS.map((one) => <label key={one} className="text-[14.5px] font-bold" style={{ color: W.muted }}>{one}, {usd ? "$" : "so'm"}<input aria-label={`${one} razliv narxi`} inputMode="numeric" value={poured[one] ?? ""} onChange={(event) => { const value = digits(event.target.value); setPoured((old) => ({ ...old, [one]: value })); }} className={cn(field, "mt-1 h-[50px] px-3 text-[16px] tabular-nums")} style={{ color: W.ink }} /></label>)}</div> : null}
          </div>
        ) : null}
        {counted ? <label className="col-span-2 flex items-center gap-3 px-1 text-[16px] font-bold"><span className="mr-auto">{club ? "Nechta joy bor?" : "Omborda nechta bor?"}</span><input name="soni" inputMode="numeric" value={pieces} onChange={(event) => setPieces(event.target.value.replace(/\D/g, "").slice(0, 5))} className={cn(field, "h-[50px] !w-[112px] px-3 text-center text-[17px] tabular-nums")} /></label> : null}
        <button type="submit" disabled={!name.trim()} className="col-span-2 flex h-[52px] items-center justify-center gap-2 rounded-[14px] bg-[#EFF4F2] text-[17px] font-extrabold transition-opacity disabled:opacity-55" style={{ color: W.deep }}><Plus className="size-5" />Saytga qo&apos;shish</button>
      </form>
      {ready.length ? (
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] lg:flex-wrap" role="group" aria-label="Tayyor nomlar">
          {ready.map(([title]) => <button key={title} type="button" onClick={() => { setName(title); priceBox.current?.focus(); }} className="h-[44px] shrink-0 rounded-full border-2 border-[#E3EDE8] bg-white px-4 text-[16px] font-bold hover:border-[#A1C1B2]">{title}</button>)}
        </div>
      ) : null}
      <ul className="my-5 grid gap-2.5">
        {wiz.items.map((item) => (
          <li key={item.id} className="sf-pop flex items-center gap-3.5 rounded-[16px] bg-white p-2 pr-2.5 shadow-[0_2px_10px_rgba(29,124,80,.07)]">
            {item.image ? <img src={item.image} alt="" className="size-[56px] rounded-[11px] object-cover" /> : <span className="grid size-[56px] place-items-center rounded-[11px] bg-[#F3F8F6] text-[22px] font-extrabold">{item.name[0]}</span>}
            <span className="min-w-0 flex-1"><b className="block truncate text-[17px] font-extrabold">{item.name}</b><span className="text-[15px] font-semibold" style={{ color: W.muted }}>{item.price ? `${money(item.price, wiz.currency)}${item.from ? " dan" : ""}` : item.portions?.length ? `${money(Math.min(...item.portions.map((one) => one.price)), wiz.currency)}dan` : "Narxini so'rang"}{item.portions?.length ? ", razliv" : ""}{item.count === undefined ? "" : `, ${item.count} ta${club ? " joy" : ""}`}{item.imageFrom === "namuna" ? ", rasm namuna" : ""}</span></span>
            <button type="button" aria-label={`${item.name}: olib tashlash`} onClick={() => patchWizard((old) => ({ items: old.items.filter((one) => one.id !== item.id) }))} className="grid size-11 place-items-center rounded-full text-[#A01525] hover:bg-[#FDECEE]"><Trash2 className="size-5" /></button>
          </li>
        ))}
      </ul>
      {next}
      {club ? null : <Link href="/boshlash/kontent" className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-[12px] px-4 py-3 text-[16px] font-bold hover:bg-[#F1F6F4]" style={{ color: W.primary }}><FileSpreadsheet className="size-5" />Ro&apos;yxatni Excel yoki rasmdan yuklash</Link>}
    </div>
  );
}
