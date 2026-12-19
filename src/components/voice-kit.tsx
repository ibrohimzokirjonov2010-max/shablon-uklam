"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Copy,
  EyeOff,
  Heart,
  MapPin,
  MoreHorizontal,
  Phone,
  Send,
  Settings,
  ShoppingCart,
  Trash2,
  User,
} from "lucide-react";
import { InstagramIcon } from "./brand-icons";
import { SiteMark } from "./site-logo";
import { useApp } from "@/lib/data/store";
import { LINES } from "@/lib/voice-lines";
import { cn } from "@/lib/cn";

/* ---------------------------------------------------------------- speech */

type SpeechResult = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
type Recognizer = { lang: string; interimResults: boolean; continuous: boolean; start: () => void; stop: () => void; abort: () => void; onstart: (() => void) | null; onresult: ((event: SpeechResult) => void) | null; onerror: ((event: { error: string }) => void) | null; onend: (() => void) | null };

const PROBLEMS: Record<string, string> = {
  "not-allowed": "Mikrofonga ruxsat yo'q. Manzil satridagi belgini bosib, mikrofonga ruxsat bering",
  "service-not-allowed": "Brauzer ovozni tanishga ruxsat bermadi. Chrome yoki Edge'da oching",
  "audio-capture": "Mikrofon topilmadi. Mikrofonni ulab, qayta urinib ko'ring",
  "no-speech": "Ovoz eshitilmadi. Mikrofonni bosib, qayta ayting",
  network: "Ovozni tanish xizmatiga ulanib bo'lmadi. Internetni tekshiring yoki javobni yozing",
  "language-not-supported": "Bu brauzer o'zbekchani tanimaydi. Chrome yoki Edge'da oching",
};

/** Browser speech recognition in Uzbek. `onText` gets the final sentence. Works in Chrome and Edge.
    A short tap keeps listening until the speaker pauses; holding the button stops on release. */
export function useSpeech(onText: (text: string) => void) {
  const { toast } = useApp();
  const [listening, setListening] = useState(false);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState("");
  const recognizer = useRef<Recognizer | null>(null);
  /** When the microphone really opened; 0 while the permission question is on screen. */
  const opened = useRef(0);
  const done = useRef(onText);
  useEffect(() => { done.current = onText; });
  useEffect(() => () => { const engine = recognizer.current; recognizer.current = null; engine?.abort(); }, []);

  const start = useCallback(() => {
    const scope = window as unknown as { SpeechRecognition?: new () => Recognizer; webkitSpeechRecognition?: new () => Recognizer };
    const Engine = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
    if (!Engine) {
      toast("info", "Bu brauzer ovozni tanimaydi. Javobni yozib yuboring yoki Chrome'da oching");
      return;
    }
    const previous = recognizer.current;
    recognizer.current = null;
    previous?.abort();
    hush();
    const engine = new Engine();
    let heard = "";
    let failed = false;
    engine.lang = "uz-UZ";
    engine.interimResults = true;
    engine.continuous = false;
    engine.onstart = () => {
      if (recognizer.current !== engine) return;
      opened.current = Date.now();
      setReady(true);
    };
    engine.onresult = (event) => {
      if (recognizer.current !== engine) return;
      heard = Array.from(event.results).map((result) => result[0].transcript).join(" ");
      setLive(heard);
    };
    engine.onerror = (event) => {
      if (recognizer.current !== engine || event.error === "aborted") return;
      failed = true;
      toast("error", PROBLEMS[event.error] ?? "Ovozni tanib bo'lmadi, javobni yozib yuboring");
    };
    engine.onend = () => {
      if (recognizer.current !== engine) return;
      recognizer.current = null;
      setListening(false);
      setReady(false);
      if (heard.trim()) done.current(heard.trim());
      else if (!failed) toast("info", PROBLEMS["no-speech"]);
    };
    recognizer.current = engine;
    opened.current = 0;
    setLive("");
    setReady(false);
    setListening(true);
    try {
      engine.start();
    } catch {
      recognizer.current = null;
      setListening(false);
      toast("error", "Mikrofonni ochib bo'lmadi, qayta urinib ko'ring");
    }
  }, [toast]);

  const stop = useCallback(() => {
    if (!opened.current || Date.now() - opened.current < 700) return;
    recognizer.current?.stop();
  }, []);
  return { listening, ready, live, start, stop };
}

/** Reads the text aloud. False when the computer has no Uzbek voice (Edge has one). */
async function uzbekVoice() {
  if (!("speechSynthesis" in window)) return undefined;
  const synth = window.speechSynthesis;
  if (!synth.getVoices().length) {
    await new Promise<void>((resolve) => {
      synth.addEventListener("voiceschanged", () => resolve(), { once: true });
      window.setTimeout(resolve, 1500);
    });
  }
  const voices = synth.getVoices().filter((item) => item.lang.toLowerCase().startsWith("uz"));
  return voices.find((item) => /madina/i.test(item.name)) ?? voices[0];
}

const hasVoice = async () => Boolean(await uzbekVoice());

export async function speak(text: string) {
  const voice = await uzbekVoice();
  if (!voice) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const phrase = new SpeechSynthesisUtterance(text);
  phrase.voice = voice;
  phrase.lang = voice.lang;
  phrase.rate = 0.95;
  synth.speak(phrase);
  return true;
}

let player: HTMLAudioElement | null = null;
let serverVoice = true;
let turn = 0;

/** Stops whatever the assistant is saying. */
export function hush() {
  turn += 1;
  player?.pause();
  player = null;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

export const speaking = () => Boolean(player && !player.paused) || ("speechSynthesis" in window && window.speechSynthesis.speaking);

/** Says one of the assistant's lines: the free voice of the browser first, then the recorded one. */
export async function say(line: string, text = LINES[line]) {
  hush();
  const mine = turn;
  if (await hasVoice()) return mine !== turn || speak(text);
  if (!serverVoice || mine !== turn) return mine !== turn;
  const audio = new Audio(`/api/ovoz?id=${line}`);
  player = audio;
  try {
    await audio.play();
    return true;
  } catch (error) {
    if (mine !== turn) return true;
    player = null;
    // Brauzer bosilmaguncha ovoz chiqartirmasligi mumkin; bu xizmat yo'qligini bildirmaydi.
    if (!(error instanceof DOMException && error.name === "NotAllowedError")) serverVoice = false;
    return false;
  }
}

/* ----------------------------------------------------------------- marks */

export function MicMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="8.2" y="2.5" width="7.6" height="12" rx="3.8" fill="currentColor" />
      <path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 18v3.4M8.8 21.4h6.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function Spark({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M12 1.5c1.1 6 4.5 9.4 10.5 10.5C16.5 13.1 13.1 16.5 12 22.5 10.9 16.5 7.5 13.1 1.5 12 7.5 10.9 10.9 7.5 12 1.5z" /></svg>;
}

export function Advisor({ size = 100, badge = true }: { size?: number; badge?: boolean }) {
  const mark = Math.max(17, size * 0.19);
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }} aria-hidden>
      <img src="/design/st/advisor.jpg" alt="" className="size-full rounded-full object-cover shadow-[0_5px_18px_rgba(30,80,180,.2)] ring-2 ring-white" />
      {badge ? <span className="absolute grid place-items-center rounded-full bg-[linear-gradient(160deg,#2a9bff,#0a5cff)] text-white" style={{ width: mark, height: mark, right: size * 0.005, top: size * 0.005 }}><Spark className="size-[62%]" /></span> : null}
    </span>
  );
}

const shape = [0.1, 0.14, 0.12, 0.2, 0.3, 0.24, 0.46, 0.7, 0.4, 0.62, 0.26, 0.14, 0.3, 0.52, 0.36, 0.66, 0.44, 0.78, 1, 0.6, 0.42, 0.3];

/** Sound wave. Fades towards `fade`; `both` is the centred one of the answer bar. */
export function Waves({ count = 22, height = 84, gap = 5, width = 3.4, fade = "left", tone = "#8cc1fb", moving, className }: { count?: number; height?: number; gap?: number; width?: number; fade?: "left" | "right" | "both" | "none"; tone?: string; moving?: boolean; className?: string }) {
  const base = Array.from({ length: count }, (_, index) => shape[Math.round((index / Math.max(1, count - 1)) * (shape.length - 1))]);
  const half = Math.ceil(count / 2);
  const bars = fade === "right" ? [...base].reverse() : fade === "both" ? [...base.slice(-half).map((_, index) => shape[Math.round((index / (half - 1)) * (shape.length - 1))]), ...Array.from({ length: count - half }, (_, index) => shape[Math.round(((half - 1 - index) / (half - 1)) * (shape.length - 1))])] : base;
  const mask = fade === "left" ? "linear-gradient(to right, transparent, black 75%)" : fade === "right" ? "linear-gradient(to left, transparent, black 75%)" : fade === "both" ? "linear-gradient(to right, rgba(0,0,0,.35), black 35%, black 65%, rgba(0,0,0,.35))" : undefined;
  return (
    <span className={cn("inline-flex items-center", className)} style={{ height, gap, maskImage: mask, WebkitMaskImage: mask }} aria-hidden>
      {bars.map((value, index) => <span key={index} className={cn("shrink-0 rounded-full", moving && "ss-wave")} style={{ width, height: Math.max(width, value * height), background: tone, animationDelay: `${(index % 7) * 90}ms` }} />)}
    </span>
  );
}

export function MiniWave({ className }: { className?: string }) {
  return <span className={cn("inline-flex h-[24px] items-center gap-[3px] text-primary", className)} aria-hidden>{[0.25, 0.6, 1, 0.75, 0.45, 0.25].map((value, index) => <span key={index} className="w-[2.5px] rounded-full bg-current" style={{ height: `${value * 100}%` }} />)}</span>;
}

/** Round microphone button with soft rings. */
export function Orb({ size, red, rings = 2, active, onClick, onHold, onRelease, label }: { size: number; red?: boolean; rings?: number; active?: boolean; onClick?: () => void; onHold?: () => void; onRelease?: () => void; label: string }) {
  const glow = red ? "255,70,90" : "40,150,255";
  const step = size * 0.13;
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={(event) => {
        if (onClick) onClick();
        else if (event.detail === 0) (active ? onRelease : onHold)?.();
      }}
      onPointerDown={active ? onRelease : onHold}
      onPointerUp={onRelease}
      className={cn("relative grid shrink-0 touch-none select-none place-items-center rounded-full border-[3px] border-white/70 text-white", active && "ss-orb")}
      style={{
        width: size,
        height: size,
        background: red ? "linear-gradient(165deg,#ff6b7c,#ee1f3c)" : "linear-gradient(170deg,#06a6ff,#0063ff 48%,#0046f5)",
        boxShadow: Array.from({ length: rings }, (_, index) => `0 0 0 ${step * (index + 1)}px rgba(${glow},${0.17 - index * 0.045})`).join(","),
      }}
    >
      <MicMark className="size-[50%]" />
    </button>
  );
}

/* ------------------------------------------------------- site on the stage */

export function SiteBar({ phone, active, narrow }: { phone: string; active?: string; narrow?: boolean }) {
  const { sections } = useApp();
  const header = sections.find((section) => section.id === "header")?.data;
  const name = String(header?.logoText || "ModaUZ");
  return (
    <div className={cn("flex h-[51px] shrink-0 items-center bg-white/90 text-[12.5px] font-medium tracking-[-0.035em] text-ink shadow-[0_2px_12px_rgba(20,50,120,.05)]", narrow ? "rounded-t-[13px] pl-[30px] pr-[26px]" : "pl-[47px] pr-[59px]")}>
      <span className="flex items-center gap-[12px] text-[20px] font-bold tracking-[-0.055em]"><SiteMark image={header?.logoImage} size={28} /> <span className="max-w-[230px] truncate">{name}</span></span>
      <nav className={cn("hidden items-center xl:flex", narrow ? "ml-[40px] gap-[12px]" : "ml-[41px] gap-[10px]")}>
        {["Bosh sahifa", "Katalog", "Biz haqimizda", "Aksiyalar", "Aloqa"].map((item) => <span key={item} className={cn("flex h-[28px] items-center gap-[5px] whitespace-nowrap rounded-[8px] px-[11px]", item === active && "bg-[#dce8ff] text-[#0a3fd0]")}>{item}{item === "Katalog" ? <ChevronDown className="size-[13px]" /> : null}</span>)}
      </nav>
      <span className="ml-auto flex items-center gap-[9px] whitespace-nowrap"><Phone className="size-[18px]" strokeWidth={1.7} /> {phone}</span>
      <Heart className={cn("size-[21px] shrink-0", narrow ? "ml-[19px]" : "ml-[38px]")} strokeWidth={1.7} />
      <span className={cn("relative", narrow ? "ml-[22px]" : "ml-[35px]")}><ShoppingCart className="size-[23px]" strokeWidth={1.7} /><span className="absolute -right-[8px] -top-[9px] grid size-[14px] place-items-center rounded-full bg-primary text-[9px] text-white">2</span></span>
    </div>
  );
}

export function StageHero({ narrow }: { narrow?: boolean }) {
  const hero = useApp().sections.find((section) => section.id === "hero")?.data;
  return (
    <div className={cn("relative mt-[7px] h-[170px] shrink-0 overflow-hidden rounded-[8px] bg-[#274665] text-white tracking-[-0.035em]", narrow ? "mx-[9px]" : "mx-[11px]")}>
      <img src="/design/hero-clean.jpg" alt="" className="absolute inset-0 size-full object-cover object-[center_22%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,18,32,.4),rgba(11,18,32,.1)_50%,transparent)]" />
      <div className={cn("relative pt-[12px]", narrow ? "pl-[68px]" : "pl-[65px]")}>
        <div className="text-[29px] font-bold leading-[1.02] tracking-[-0.045em] line-clamp-2 max-w-[330px]">{String(hero?.title ?? "")}</div>
        <p className="mt-[7px] text-[14px] leading-[1.35] text-white/90 line-clamp-2 max-w-[235px]">{String(hero?.text ?? "")}</p>
        <span className="mt-[8px] inline-flex h-[32px] items-center gap-[8px] rounded-full bg-white px-[25px] text-[13.5px] font-medium text-ink">Katalogni ko&apos;rish <ArrowRight className="size-[16px]" /></span>
      </div>
      <div className="absolute bottom-[18px] left-[44%] flex gap-[7px]">{[1, 0.55, 0.45].map((value, index) => <span key={index} className="size-[10px] rounded-full bg-white" style={{ opacity: value }} />)}</div>
    </div>
  );
}

const corners = [[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]];

export function StageFrame({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  const { toast } = useApp();
  const item = "flex items-center gap-[7px] whitespace-nowrap hover:text-primary";
  return (
    <div className={cn("relative mt-[40px] border-[2.2px] border-primary bg-white/70", className)}>
      <span className="absolute -top-[28px] left-[7px] flex h-[27px] items-center rounded-t-[8px] bg-[linear-gradient(180deg,#1f86ff,#005df9)] px-[23px] text-[12.5px] font-medium tracking-[-0.03em] text-white">{label}</span>
      <div className="absolute -top-[33px] left-1/2 z-10 flex h-[29px] -translate-x-[46%] items-center gap-[18px] rounded-[8px] bg-white px-[11px] text-[11.5px] font-medium tracking-[-0.045em] text-ink shadow-[0_4px_16px_rgba(20,50,120,.13)]">
        <button type="button" className={item} onClick={() => toast("info", "Bo'lim sozlamalari chap menyuda, studiyada ochiladi")}><Settings className="size-[16px]" strokeWidth={1.7} /> Sozlash</button>
        <button type="button" className={item} onClick={() => toast("success", "Bo'lim nusxalandi")}><Copy className="size-[15px]" strokeWidth={1.7} /> Nusxa</button>
        <button type="button" className={item} onClick={() => toast("info", "Bo'lim yashirildi")}><EyeOff className="size-[16px]" strokeWidth={1.7} /> Yashirish</button>
        <button type="button" className={item} onClick={() => toast("error", "Ovozli so'rov vaqtida bo'lim o'chirilmaydi")}><Trash2 className="size-[15px] text-[#e0182f]" strokeWidth={1.7} /> O&apos;chirish</button>
        <MoreHorizontal className="size-[16px]" />
      </div>
      {corners.map(([x, y]) => <span key={`${x}-${y}`} className="absolute z-10 size-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white bg-primary" style={{ left: `${x}%`, top: `${y}%` }} />)}
      {children}
    </div>
  );
}

export function StageMap({ label }: { label: string }) {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="relative h-[203px] overflow-hidden rounded-[10px] bg-[#eceef2]">
      <svg viewBox="0 0 310 203" preserveAspectRatio="xMidYMid slice" className="size-full" style={{ transform: `scale(${zoom})` }} aria-hidden>
        <rect width="310" height="203" fill="#eaecf1" />
        <g fill="#bfe8b4"><path d="m250 12 28 22-30 24-28-24zM66 78l32 22-26 38-34-30zM98 184l14 19H84z" /></g>
        <g stroke="#fff" strokeWidth="5" fill="none"><path d="M-20 66 60-30M-20 140 130-30M0 220 220-30M70 220 310-60M150 220 330 10M-20 30l200 190M30-20l230 230M100-20l220 200M170-20l160 140M230-20l100 80" /></g>
        <g stroke="#d7dae2" strokeWidth="1.5" fill="none"><path d="M20 203 200-10M110 203 280-10M-10 90l130 120M130-10l190 170" /></g>
        <path d="M140 210 320 50" stroke="#fbe08c" strokeWidth="11" /><path d="M140 210 320 50" stroke="#f9d56a" strokeWidth="2" />
      </svg>
      <div className="pointer-events-none absolute left-1/2 top-[43px] w-[146px] -translate-x-1/2 rounded-[9px] bg-white px-[13px] py-[7px] text-[11.5px] font-medium leading-[1.2] tracking-[-0.03em] text-ink shadow-[0_4px_14px_rgba(20,50,120,.18)]">{label}<span className="absolute -bottom-[4px] left-1/2 size-[9px] -translate-x-1/2 rotate-45 bg-white" /></div>
      <svg viewBox="0 0 24 34" className="absolute left-1/2 top-[94px] h-[35px] -translate-x-1/2" aria-hidden><path fill="#0060FF" d="M12 0C5.4 0 0 5.3 0 11.8 0 20 12 34 12 34s12-14 12-22.2C24 5.3 18.6 0 12 0z" /><circle cx="12" cy="11.8" r="4.6" fill="#fff" /></svg>
      <div className="absolute bottom-[9px] right-[10px] w-[26px] overflow-hidden rounded-[9px] bg-white text-[17px] leading-none text-ink shadow-[0_3px_10px_rgba(20,50,120,.18)]"><button type="button" aria-label="Yaqinlashtirish" onClick={() => setZoom(Math.min(1.6, zoom + 0.15))} className="grid h-[24px] w-full place-items-center">+</button><button type="button" aria-label="Uzoqlashtirish" onClick={() => setZoom(Math.max(1, zoom - 0.15))} className="grid h-[24px] w-full place-items-center">−</button></div>
    </div>
  );
}

export function StageContacts({ phone, address, hours, added }: { phone: string; address: string; hours: string; added?: "phone" | "address" | "hours" }) {
  const { toast } = useApp();
  const [form, setForm] = useState({ name: "", phone: "" });
  const rows: [React.ReactNode, string][] = [
    [<Send key="t" className="size-[18px]" strokeWidth={1.7} />, "@modauz_uz"],
    [<InstagramIcon key="i" className="size-[19px]" />, "@modauz"],
    [<MapPin key="m" className="size-[19px]" strokeWidth={1.7} />, address],
    [<Clock key="c" className="size-[19px]" strokeWidth={1.7} />, hours],
  ];
  return (
    <div className="grid grid-cols-[297px_minmax(200px,1fr)_279px] gap-[18px] px-[14px] pb-[13px] pl-[21px] pt-[17px] tracking-[-0.035em] text-ink">
      <div>
        <h3 className="pl-[10px] text-[21px] font-bold leading-none tracking-[-0.05em]">Aloqa</h3>
        <div className={cn("relative mt-[13px] flex h-[34px] items-center rounded-[9px] pl-[19px] text-[14px] font-medium", added === "phone" && "bg-[linear-gradient(90deg,#d8f9e1,#e2fbe9)]")}>
          <Phone className="mr-[18px] size-[19px]" strokeWidth={1.7} /> {phone}
          {added === "phone" ? <><span className="ml-auto mr-[14px] flex h-[20px] items-center rounded-full bg-[linear-gradient(90deg,#1bb84c,#08a03a)] px-[8px] text-[11px] font-medium text-white">✓ Hozir qo&apos;shildi</span><svg viewBox="0 0 30 22" className="absolute -top-[22px] right-[7px] w-[27px]" stroke="#1bb84c" strokeWidth="2.6" strokeLinecap="round" aria-hidden><path d="m3 9 5 8M14 2l-1 12M26 10l-9 6" /></svg></> : null}
        </div>
        {rows.map(([icon, text], index) => <div key={index} className={cn("flex items-center border-b border-line/60 pl-[19px] text-[13px] leading-[1.25] last:border-0", index === 2 ? "h-[42px]" : "h-[32px]", ((index === 2 && added === "address") || (index === 3 && added === "hours")) && "rounded-[9px] bg-[linear-gradient(90deg,#d8f9e1,#e2fbe9)]")}><span className="mr-[23px]">{icon}</span><span className="line-clamp-2 max-w-[190px]">{text}</span></div>)}
      </div>
      <StageMap label={address.replace(/^Toshkent sh\.,\s*/, "").slice(0, 48)} />
      <form
        className="rounded-[12px] border border-line/60 bg-white p-[8px_15px_10px_16px] shadow-[0_3px_14px_rgba(20,50,120,.06)]"
        onSubmit={(event) => {
          event.preventDefault();
          if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 9) { toast("error", "Ism va telefon raqamni kiriting"); return; }
          setForm({ name: "", phone: "" });
          toast("success", "So'rov qabul qilindi (namuna)");
        }}
      >
        <h3 className="text-[19px] font-bold tracking-[-0.055em]">Qayta qo&apos;ng&apos;iroq</h3>
        <p className="mt-[3px] text-[12px] leading-[1.3] text-body">Ma&apos;lumot qoldiring, biz sizga tez orada qo&apos;ng&apos;iroq qilamiz.</p>
        {([["name", "Ismingiz", User], ["phone", "Telefon raqamingiz", Phone]] as const).map(([key, hint, Icon], index) => <label key={key} className={cn("flex h-[31px] items-center gap-[12px] rounded-[8px] border border-line px-[12px] text-[12px]", index ? "mt-[8px]" : "mt-[12px]")}><Icon className="size-[16px]" strokeWidth={1.7} /><input value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} placeholder={hint} className="w-full min-w-0 bg-transparent outline-none placeholder:text-body" /></label>)}
        <button type="submit" className="mt-[9px] flex h-[34px] w-full items-center justify-center gap-[10px] rounded-[8px] bg-primary text-[14px] font-medium text-white">Yuborish <ArrowRight className="size-[17px]" /></button>
      </form>
    </div>
  );
}
